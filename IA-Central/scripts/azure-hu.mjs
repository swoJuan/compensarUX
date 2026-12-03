#!/usr/bin/env node
/**
 * Lectura de Historias de Usuario (HU) de Azure DevOps — SOLO LECTURA.
 * Agente dueño: compensar-integraciones. Configuración: IA-Central/agentes/integraciones.json.
 *
 * Uso:
 *   node IA-Central/scripts/azure-hu.mjs <id|url> [--json] [--sin-hijos] [--sin-comentarios]
 *   node IA-Central/scripts/azure-hu.mjs estado [<id>]   # ¿hay token? (y, con id, prueba de lectura)
 *
 * Token: variable AZURE_DEVOPS_PAT o Llavero de macOS (servicio compensar-azure-devops-pat).
 * Garantías: solo GET, solo el host y la organización configurados, sin redirecciones,
 * el token nunca se imprime ni se guarda. No escribe archivos.
 */
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(fs.readFileSync(path.join(here, '../agentes/integraciones.json'), 'utf8')).azure;
const ORG = cfg.organizacion, PROJECT = cfg.proyecto, API = cfg.apiVersion;
const BASE = `https://${cfg.host}/${encodeURIComponent(ORG)}`;

// ── Token ────────────────────────────────────────────────────────────────────
function origenToken() {
  if (process.env[cfg.token.variable]?.trim()) return {origen: 'variable ' + cfg.token.variable, valor: process.env[cfg.token.variable].trim()};
  if (process.platform === 'darwin') {
    try {
      const v = execFileSync('security', ['find-generic-password', '-s', cfg.token.llavero, '-w'], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim();
      if (v) return {origen: 'Llavero (' + cfg.token.llavero + ')', valor: v};
    } catch { /* no está en el Llavero */ }
  }
  return null;
}
const tok = origenToken();
const redact = (s) => (tok ? String(s).split(tok.valor).join('[REDACTED]') : String(s));

// ── Cliente HTTP de solo lectura ─────────────────────────────────────────────
async function get(url) {
  const u = new URL(url);
  if (u.protocol !== 'https:' || u.host !== cfg.host || !u.pathname.startsWith('/' + encodeURIComponent(ORG) + '/'))
    throw new Error('URL fuera de la lista blanca: ' + u.host + u.pathname);
  if (!tok) throw new Error(`No hay token. Guárdalo en el Llavero:\n  security add-generic-password -a "$USER" -s ${cfg.token.llavero} -w\no exporta ${cfg.token.variable}.`);
  const auth = 'Basic ' + Buffer.from(':' + tok.valor).toString('base64');
  let ultimo;
  for (let intento = 0; intento <= cfg.reintentos; intento++) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), cfg.timeoutMs);
    try {
      const r = await fetch(u, {method: 'GET', redirect: 'manual', signal: ctrl.signal, headers: {Authorization: auth, Accept: 'application/json'}});
      if (r.status === 200) return r.json();
      if (r.status >= 300 && r.status < 400) throw fatal('Azure respondió con una redirección (' + r.status + '): normalmente el token es inválido o venció.');
      if (r.status === 203 || r.status === 401) throw fatal('401: token inválido, vencido o sin acceso a la organización ' + ORG + '.');
      if (r.status === 403) throw fatal('403: el token no tiene permiso Work Items: Read sobre este proyecto.');
      if (r.status === 404) throw fatal('404: el work item no existe o el token no puede verlo.');
      if (r.status === 429 || r.status >= 500) { ultimo = new Error('HTTP ' + r.status); await espera(intento); continue; }
      throw fatal('HTTP ' + r.status + ' inesperado.');
    } catch (e) {
      if (e.fatal) throw e;
      ultimo = e.name === 'AbortError' ? new Error('Tiempo de espera agotado (' + cfg.timeoutMs + ' ms)') : e;
      await espera(intento);
    } finally { clearTimeout(t); }
  }
  throw ultimo;
}
const fatal = (m) => Object.assign(new Error(m), {fatal: true});
const espera = (i) => new Promise((r) => setTimeout(r, 500 * 2 ** i));

// ── Utilidades ───────────────────────────────────────────────────────────────
function parseId(arg) {
  const s = String(arg || '').trim();
  const m = s.match(/^#?(\d{1,9})$/) || s.match(/_workitems\/edit\/(\d+)/i) || s.match(/[?&]workitem=(\d+)/i) || s.match(/\/workItems\/(\d+)/i);
  if (!m) throw new Error('No reconozco el ID o URL de la HU: ' + s);
  return Number(m[1]);
}
function htmlATexto(html) {
  if (!html) return '';
  return String(html)
    .replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n').replace(/<li[^>]*>/gi, '• ')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, h, t) => (t.replace(/<[^>]+>/g, '').trim() === h ? h : `${t} (${h})`))
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
function clasificarUrls(textos) {
  const vistos = new Map();
  for (const u of (textos.join('\n').match(/https?:\/\/[^\s"'<>)\]]+/g) || []).map((x) => x.replace(/[.,;]+$/, '').replace(/&amp;/g, '&')))
    if (!vistos.has(u.toLowerCase())) vistos.set(u.toLowerCase(), u);
  const urls = [...vistos.values()];
  const tipo = (u) => /figma\.com/i.test(u) ? 'figma' : /dev\.azure\.com|visualstudio\.com/i.test(u) ? 'azure' : 'web';
  return urls.map((url) => ({tipo: tipo(url), url}));
}
const persona = (v) => (v && typeof v === 'object' ? v.displayName : v) || null;

// ── Lectura ──────────────────────────────────────────────────────────────────
async function leerHU(id, {hijos = true, comentarios = true} = {}) {
  const wi = await get(`${BASE}/_apis/wit/workitems/${id}?$expand=relations&api-version=${API}`);
  const f = wi.fields || {};
  const descripcion = htmlATexto(f['System.Description']);
  const criterios = htmlATexto(f[cfg.campoCriterios]);
  const personalizados = Object.fromEntries(Object.entries(f)
    .filter(([k, v]) => k.startsWith('Custom.') && v != null && v !== '')
    .map(([k, v]) => [k, typeof v === 'string' ? htmlATexto(v) : persona(v)]));
  const rels = wi.relations || [];
  const idsDe = (rel) => rels.filter((r) => r.rel === rel).map((r) => Number(r.url.split('/').pop()));
  const padre = idsDe('System.LinkTypes.Hierarchy-Reverse')[0] || null;
  const idsHijos = idsDe('System.LinkTypes.Hierarchy-Forward');
  const adjuntos = rels.filter((r) => r.rel === 'AttachedFile').map((r) => r.attributes?.name).filter(Boolean);

  let listaHijos = [];
  if (hijos && idsHijos.length) {
    const ids = idsHijos.slice(0, cfg.maxHijos).join(',');
    const campos = ['System.Id', 'System.WorkItemType', 'System.Title', 'System.State', 'System.AssignedTo'].join(',');
    const r = await get(`${BASE}/_apis/wit/workitems?ids=${ids}&fields=${campos}&api-version=${API}`);
    listaHijos = (r.value || []).map((h) => ({
      id: h.id, tipo: h.fields['System.WorkItemType'], titulo: h.fields['System.Title'],
      estado: h.fields['System.State'], asignado: persona(h.fields['System.AssignedTo']),
      relevante: cfg.tiposHijosRelevantes.some((t) => t.toLowerCase() === String(h.fields['System.WorkItemType']).toLowerCase()),
    }));
  }

  let listaComentarios = [];
  if (comentarios) {
    try {
      const proy = encodeURIComponent(f['System.TeamProject'] || PROJECT);
      const c = await get(`${BASE}/${proy}/_apis/wit/workItems/${id}/comments?$top=50&order=desc&api-version=${API}-preview.4`);
      listaComentarios = (c.comments || []).map((x) => ({autor: persona(x.createdBy), fecha: x.createdDate, texto: htmlATexto(x.text)}));
    } catch (e) { listaComentarios = [{error: 'No se pudieron leer los comentarios: ' + redact(e.message)}]; }
  }

  const urls = clasificarUrls([f['System.Description'] || '', f[cfg.campoCriterios] || '', ...Object.values(personalizados).map(String), ...listaComentarios.map((c) => c.texto || ''), ...rels.filter((r) => r.rel === 'Hyperlink').map((r) => r.url)]);
  return {
    id: wi.id, rev: wi.rev, tipo: f['System.WorkItemType'], titulo: f['System.Title'], estado: f['System.State'], razon: f['System.Reason'],
    asignado: persona(f['System.AssignedTo']), creadoPor: persona(f['System.CreatedBy']), creado: f['System.CreatedDate'], modificado: f['System.ChangedDate'],
    proyecto: f['System.TeamProject'], area: f['System.AreaPath'], iteracion: f['System.IterationPath'], etiquetas: f['System.Tags'] ? f['System.Tags'].split(';').map((s) => s.trim()) : [],
    puntos: f['Microsoft.VSTS.Scheduling.StoryPoints'] ?? null, prioridad: f['Microsoft.VSTS.Common.Priority'] ?? null,
    url: `${BASE}/${encodeURIComponent(f['System.TeamProject'] || PROJECT)}/_workitems/edit/${wi.id}`,
    descripcion, criterios, personalizados, padre, hijos: listaHijos, totalHijos: idsHijos.length, adjuntos, comentarios: listaComentarios, urls,
  };
}

function markdown(h) {
  const L = [`# HU-${h.id} · ${h.titulo}`, '', `- **Tipo / estado**: ${h.tipo} · ${h.estado}${h.razon ? ' (' + h.razon + ')' : ''}`, `- **Asignado**: ${h.asignado || '—'} · **Creó**: ${h.creadoPor || '—'}`,
    `- **Área / iteración**: ${h.area} · ${h.iteracion}`, `- **Modificado**: ${h.modificado || '—'} (rev ${h.rev})`, `- **Etiquetas**: ${h.etiquetas.join(', ') || '—'}${h.puntos != null ? ' · **Puntos**: ' + h.puntos : ''}`,
    `- **Padre**: ${h.padre || '—'} · **Enlace**: ${h.url}`, '', '## Descripción', '', h.descripcion || '_(vacía)_', '', '## Criterios de aceptación', '', h.criterios || '_(vacíos)_'];
  if (Object.keys(h.personalizados).length) { L.push('', '## Campos personalizados', ''); for (const [k, v] of Object.entries(h.personalizados)) L.push(`- **${k}**: ${String(v).replace(/\n/g, ' ')}`); }
  if (h.urls.length) { L.push('', '## Enlaces detectados', ''); for (const u of h.urls) L.push(`- [${u.tipo}] ${u.url}`); }
  L.push('', `## Hijos (${h.hijos.length}${h.totalHijos > h.hijos.length ? ' de ' + h.totalHijos : ''})`, '');
  if (!h.hijos.length) L.push(h.totalHijos ? '_(no consultados: --sin-hijos)_' : '_(ninguno)_');
  for (const c of h.hijos) L.push(`- ${c.tipo} ${c.id} · ${c.estado} · ${c.titulo}${c.asignado ? ' — ' + c.asignado : ''}`);
  if (h.adjuntos.length) L.push('', '## Adjuntos', '', ...h.adjuntos.map((a) => '- ' + a));
  L.push('', '## Comentarios (más recientes primero)', '');
  if (!h.comentarios.length) L.push('_(ninguno)_');
  { for (const c of h.comentarios) L.push(c.error ? '- ' + c.error : `- **${c.autor}** (${c.fecha}): ${c.texto.replace(/\n+/g, ' ')}`); }
  return L.join('\n') + '\n';
}

// ── CLI ──────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const pos = args.filter((a) => !a.startsWith('--'));
try {
  if (!pos.length) { console.error('Uso: node IA-Central/scripts/azure-hu.mjs <id|url> [--json] [--sin-hijos] [--sin-comentarios]\n     node IA-Central/scripts/azure-hu.mjs estado [<id>]'); process.exit(2); }
  if (pos[0] === 'estado') {
    console.log(`Azure DevOps (${cfg.modo}) · organización ${ORG}`);
    console.log('Token: ' + (tok ? 'encontrado en ' + tok.origen : 'NO configurado'));
    if (!tok) { console.log(`Guárdalo con:\n  security add-generic-password -a "$USER" -s ${cfg.token.llavero} -w`); process.exit(1); }
    if (pos[1]) { const h = await leerHU(parseId(pos[1]), {hijos: false, comentarios: false}); console.log(`Lectura OK: HU-${h.id} · ${h.titulo} · ${h.estado}`); }
    process.exit(0);
  }
  const hu = await leerHU(parseId(pos[0]), {hijos: !flag('--sin-hijos'), comentarios: !flag('--sin-comentarios')});
  process.stdout.write(flag('--json') ? JSON.stringify(hu, null, 2) + '\n' : markdown(hu));
} catch (e) {
  console.error('Error: ' + redact(e.message));
  process.exit(e.fatal ? 1 : 3);
}
