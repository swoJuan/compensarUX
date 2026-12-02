#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../');
const read=(p)=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
let failures=0;
function test(label,fn){try{fn();console.log('OK',label);}catch(e){failures++;console.error('ERROR',label,':',e.message);}}
const m=read('IA-Central/agentes/manifest.json');
test('11 agentes únicos',()=>{if(m.length!==11 || new Set(m.map(x=>x.slug)).size!==11)throw Error('Requiere exactamente 11 agentes diferentes');});
for(const a of m){test('Fuente '+a.slug,()=>{const f=path.join(root,'IA-Central/agentes',a.slug+'.md');if(!fs.existsSync(f)||fs.statSync(f).size<100)throw Error('inexistente o vacía');});}
const reg=read('IA-Central/seguimiento/registro.json');
test('Registro central',()=>{for(const k of ['flujos','componentes','decisiones','pendientes','entregas','eventos'])if(!Array.isArray(reg[k]))throw Error(k+' no es lista');if(!reg.schemaVersion)throw Error('sin schemaVersion');});
test('Catálogo DS',()=>{const c=read('IA-Central/componentes/catalogo.json');if(!Array.isArray(c.componentes))throw Error('falta lista');});
test('Reglas de versiones de flujos (orquestador, entregas y herramientas)',()=>{
 const orq=fs.readFileSync(path.join(root,'IA-Central/agentes/compensar-orquestador.md'),'utf8');
 const ent=fs.readFileSync(path.join(root,'IA-Central/agentes/compensar-entregas.md'),'utf8');
 if(!orq.includes('¿Quieres guardar solamente el commit o también publicar una nueva versión navegable?'))throw Error('el orquestador no formula la pregunta commit/versión');
 if(!/Sin aprobación explícita/.test(orq)||!/Push y despliegue requieren su propia autorización/.test(orq))throw Error('el orquestador no exige aprobación ni separa push/despliegue');
 if(!/commits por flujo y versiones navegables/i.test(ent))throw Error('compensar-entregas no tiene la regla de commits y versiones');
 for(const s of ['guardar.mjs','version-propuesta.mjs','version-flujo.mjs','verificar-version.mjs','registrar-flujo.mjs'])if(!fs.existsSync(path.join(root,'Flujos/portal/scripts',s)))throw Error('falta el script '+s);
 const entrega=m.find(a=>a.slug==='compensar-entregas').permisos.escritura;
 if(!entrega.includes('Flujos/versiones/'))throw Error('compensar-entregas no puede escribir Flujos/versiones/');
 if(m.some(a=>a.slug!=='compensar-entregas'&&a.permisos.escritura.some(r=>r.startsWith('Flujos/versiones'))))throw Error('solo compensar-entregas escribe Flujos/versiones/');
 const r=spawnSync(process.execPath,[path.join(root,'Flujos/portal/scripts/versiones-verificar.mjs')],{cwd:path.join(root,'Flujos/portal'),encoding:'utf8'});
 if(r.status!==0)throw Error((r.stderr||r.stdout).trim());
});
const s=spawnSync(process.execPath,[path.join(root,'IA-Central/scripts/generar-adaptadores.mjs')],{cwd:root,encoding:'utf8'});
test('Adaptadores Claude + Kiro y skills',()=>{if(s.status!==0)throw Error((s.stderr||s.stdout).trim());});
test('Restricciones Figma MCP (nombres reales)',()=>{
 const f=read('IA-Central/agentes/figma-mcp.json');const pre=process.env.COMPENSAR_FIGMA_MCP_PREFIX||f.claude.prefijo;
 const W=[...f.escritura_con_aprobacion,...f.escritura_bloqueada];
 const st=read('.claude/settings.json').permissions;
 for(const t of f.escritura_bloqueada)if(!st.deny.includes(pre+t))throw Error('settings.json no bloquea '+pre+t);
 for(const t of f.escritura_con_aprobacion)if(!st.ask.includes(pre+t))throw Error('settings.json no pide aprobación para '+pre+t);
 if([...st.deny,...st.ask,...(st.allow||[])].some(r=>r.startsWith('mcp__Figma__')))throw Error('quedan reglas con el prefijo obsoleto mcp__Figma__');
 for(const a of m){
  const md=fs.readFileSync(path.join(root,'.claude/agents',a.slug+'.md'),'utf8');const tools=(md.match(/^tools: (.*)$/m)||[,''])[1].split(', ');
  const ws=tools.filter(t=>W.some(w=>t===pre+w));
  if(a.permisos.figma!=='escritura_con_aprobacion'&&ws.length)throw Error(a.slug+' tiene escritura Figma: '+ws.join(', '));
  if(tools.some(t=>f.escritura_bloqueada.some(w=>t===pre+w)))throw Error(a.slug+' tiene una herramienta Figma bloqueada');
  const k=read('.kiro/agents/'+a.slug+'.json');
  if(k.tools.includes('@mcp'))throw Error(a.slug+' (Kiro) aún usa @mcp');
  const kw=k.tools.filter(t=>W.some(w=>t==='@'+f.kiro.servidor+'/'+w));
  if(a.permisos.figma!=='escritura_con_aprobacion'&&kw.length)throw Error(a.slug+' (Kiro) tiene escritura Figma');
  if(kw.length&&!k.permissions.rules.some(r=>r.capability==='mcp'&&r.effect==='ask'&&kw.every(t=>r.match.includes(t.slice(1)))))throw Error(a.slug+' (Kiro) escritura Figma sin ask');
 }
 const fb=fs.readFileSync(path.join(root,'.claude/agents/compensar-figma-bridge.md'),'utf8');
 if(/^tools:.*\b(Bash|Write|Edit|Agent)\b/m.test(fb))throw Error('compensar-figma-bridge debe ser solo consulta');
});
test('Habilidades Claude (Skill) por agente',()=>{
 for(const a of m){
  const sk=Array.isArray(a.permisos.skills_claude)?a.permisos.skills_claude:[];
  const md=fs.readFileSync(path.join(root,'.claude/agents',a.slug+'.md'),'utf8');const tools=(md.match(/^tools: (.*)$/m)||[,''])[1].split(', ');
  if(sk.length&&!tools.includes('Skill'))throw Error(a.slug+' declara skills_claude pero no tiene la herramienta Skill');
  if(!sk.length&&tools.includes('Skill'))throw Error(a.slug+' tiene Skill sin declarar skills_claude');
  if(read('.kiro/agents/'+a.slug+'.json').tools.some(t=>/skill/i.test(t)))throw Error(a.slug+' (Kiro) no debe recibir herramientas de habilidades Claude');
  for(const s of sk){const f=skillFile(s);
   if(!f){console.warn('AVISO',a.slug+': no se encontró localmente la skill '+s+' (puede estar deshabilitada; el agente debe informar la limitación)');continue;}
   if(/^disable-model-invocation:\s*true/m.test(fs.readFileSync(f,'utf8')))throw Error(a.slug+': '+s+' solo la puede invocar el usuario; no es asignable a un agente');}
 }
});
// Localiza el SKILL.md real: skill de usuario (~/.claude/skills/<n>) o de plugin (<plugin>:<n>) en marketplaces o caché.
function skillFile(s){const home=process.env.HOME||'';const [plug,name]=s.includes(':')?s.split(':'):[null,s];
 if(!plug){const p=path.join(home,'.claude/skills',name,'SKILL.md');return fs.existsSync(p)?p:null;}
 const cands=[];const mk=path.join(home,'.claude/plugins/marketplaces');
 if(fs.existsSync(mk))for(const m of fs.readdirSync(mk)){cands.push(path.join(mk,m,'plugins',plug,'skills',name,'SKILL.md'),path.join(mk,m,'external_plugins',plug,'skills',name,'SKILL.md'),path.join(mk,m,'skills',name,'SKILL.md'));}
 const cache=path.join(home,'.claude/plugins/cache');
 if(fs.existsSync(cache))for(const m of fs.readdirSync(cache)){const pd=path.join(cache,m,plug);if(fs.existsSync(pd))for(const v of fs.readdirSync(pd))cands.push(path.join(pd,v,'skills',name,'SKILL.md'));}
 return cands.find(p=>fs.existsSync(p))||null;}
test('Restricciones Playwright MCP (solo agentes autorizados)',()=>{
 const pw=read('IA-Central/agentes/playwright-mcp.json');const pre=process.env.COMPENSAR_PLAYWRIGHT_MCP_PREFIX||pw.claude.prefijo;
 const st=read('.claude/settings.json').permissions;
 for(const t of pw.bloqueadas)if(!st.deny.includes(pre+t))throw Error('settings.json no bloquea '+pre+t);
 for(const t of pw.con_aprobacion)if(!st.ask.includes(pre+t))throw Error('settings.json no pide aprobación para '+pre+t);
 for(const a of m){
  const md=fs.readFileSync(path.join(root,'.claude/agents',a.slug+'.md'),'utf8');const tools=(md.match(/^tools: (.*)$/m)||[,''])[1].split(', ');
  const has=tools.filter(t=>t.startsWith(pre));
  if(a.permisos.playwright!==true&&has.length)throw Error(a.slug+' tiene Playwright sin permisos.playwright');
  if(a.permisos.playwright===true){
   const falta=[...pw.lectura,...pw.con_aprobacion].filter(t=>!tools.includes(pre+t));if(falta.length)throw Error(a.slug+' sin '+falta.join(', '));
   if(!tools.includes('ToolSearch'))throw Error(a.slug+' necesita ToolSearch para cargar Playwright');}
  if(tools.some(t=>pw.bloqueadas.some(b=>t===pre+b)))throw Error(a.slug+' tiene una herramienta Playwright bloqueada');
  const k=read('.kiro/agents/'+a.slug+'.json');
  if(!pw.kiro.servidor&&k.tools.some(t=>/playwright/i.test(t)))throw Error(a.slug+' (Kiro) recibe Playwright sin servidor configurado');
 }
});
test('Contexto de diseño (PRODUCT.md, DESIGN.md, matriz de herramientas)',()=>{
 for(const f of ['PRODUCT.md','DESIGN.md','IA-Central/contexto/HERRAMIENTAS-DISENO.md'])if(!fs.existsSync(path.join(root,f)))throw Error('falta '+f);
 const orq=fs.readFileSync(path.join(root,'IA-Central/agentes/compensar-orquestador.md'),'utf8');
 if(!orq.includes('HERRAMIENTAS-DISENO.md'))throw Error('el orquestador no aplica la matriz de herramientas de diseño');
 if(!fs.readFileSync(path.join(root,'AGENTS.md'),'utf8').includes('DESIGN.md'))throw Error('AGENTS.md no incluye DESIGN.md en el orden de lectura');
 for(const a of m){const p=a.permisos;if(!(Array.isArray(p.skills_claude)&&p.skills_claude.length)&&p.playwright!==true)continue;
  const md=fs.readFileSync(path.join(root,'.claude/agents',a.slug+'.md'),'utf8');if(!md.includes('HERRAMIENTAS-DISENO.md'))throw Error(a.slug+' (Claude) no referencia la matriz');
  const r=read('.kiro/agents/'+a.slug+'.json').resources;for(const x of ['file://DESIGN.md','file://PRODUCT.md','file://IA-Central/contexto/HERRAMIENTAS-DISENO.md'])if(!r.includes(x))throw Error(a.slug+' (Kiro) sin recurso '+x);}
});
console.log(`\n${failures?'FALLÓ':'APROBADO'}: ${failures} validaciones fallidas`);
process.exitCode=failures?1:0;
