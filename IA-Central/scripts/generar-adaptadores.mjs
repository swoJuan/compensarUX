#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {cfg as externasKiroCfg} from './lib-skills-kiro.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here, '../../');
const core=path.join(root,'IA-Central');
const manifest=JSON.parse(fs.readFileSync(path.join(core,'agentes/manifest.json'),'utf8'));
const apply=process.argv.includes('--aplicar');
const skillNames=fs.readdirSync(path.join(core,'skills')).filter(n=>fs.existsSync(path.join(core,'skills',n,'SKILL.md'))).sort();
const errors=[];let checked=0,modified=0;
const sourceText=(p)=>fs.readFileSync(p,'utf8');
// Integración Figma MCP: fuente central en IA-Central/agentes/figma-mcp.json
const figmaCfg=JSON.parse(fs.readFileSync(path.join(core,'agentes/figma-mcp.json'),'utf8'));
const FIGMA_PREFIX=process.env.COMPENSAR_FIGMA_MCP_PREFIX||figmaCfg.claude.prefijo;
if(!/^mcp__[A-Za-z0-9_-]+__$/.test(FIGMA_PREFIX)){console.error('Prefijo Figma MCP inválido: '+FIGMA_PREFIX);process.exit(1);}
const KIRO_FIGMA=figmaCfg.kiro.servidor;
const lecturaF=figmaCfg.lectura, escrituraF=figmaCfg.escritura_con_aprobacion, bloqueadaF=figmaCfg.escritura_bloqueada;
{const all=[...lecturaF,...escrituraF,...bloqueadaF];const dup=all.filter((t,i)=>all.indexOf(t)!==i);if(dup.length){console.error('Herramienta Figma clasificada dos veces: '+dup.join(', '));process.exit(1);}}
// Integración Playwright MCP: fuente central en IA-Central/agentes/playwright-mcp.json (solo agentes con permisos.playwright)
const pwCfg=JSON.parse(fs.readFileSync(path.join(core,'agentes/playwright-mcp.json'),'utf8'));
const PW_PREFIX=process.env.COMPENSAR_PLAYWRIGHT_MCP_PREFIX||pwCfg.claude.prefijo;
if(!/^mcp__[A-Za-z0-9_-]+__$/.test(PW_PREFIX)){console.error('Prefijo Playwright MCP inválido: '+PW_PREFIX);process.exit(1);}
const KIRO_PW=pwCfg.kiro.servidor;
const KIRO_PW_OK=!!(KIRO_PW&&pwCfg.kiro.autorizado===true); // Playwright en Kiro: solo con autorización corporativa.
const kiroPwServer=(p)=>KIRO_PW_OK&&usaPlaywright(p)?{mcpServers:{[KIRO_PW]:{command:pwCfg.kiro.comando,args:pwCfg.kiro.args}}}:{};
const lecturaP=pwCfg.lectura, aprobP=pwCfg.con_aprobacion, bloqueadaP=pwCfg.bloqueadas;
{const all=[...lecturaP,...aprobP,...bloqueadaP];const dup=all.filter((t,i)=>all.indexOf(t)!==i);if(dup.length){console.error('Herramienta Playwright clasificada dos veces: '+dup.join(', '));process.exit(1);}}
const PW_R=lecturaP.map(t=>PW_PREFIX+t), PW_A=aprobP.map(t=>PW_PREFIX+t), PW_BLOCK=bloqueadaP.map(t=>PW_PREFIX+t);
const usaPlaywright=(p)=>p.playwright===true;
const MATRIZ='IA-Central/contexto/HERRAMIENTAS-DISENO.md';
// Kiro: capacidades corporativas OneClickUX asignadas por la matriz UX (IA-Central/agentes/ux-enrutamiento.json).
// No afecta a Claude Code: sus adaptadores siguen saliendo solo de manifest.json (skills_claude, playwright).
const uxRuta=JSON.parse(fs.readFileSync(path.join(core,'agentes/ux-enrutamiento.json'),'utf8'));
// Solo el agente responsable de cada disciplina carga sus skills; el orquestador enruta y no ejecuta skills.
const skillsOneClick=(slug)=>slug==='compensar-orquestador'?[]:[...new Set(uxRuta.disciplinas.filter(d=>d.agente===slug).flatMap(d=>[...d.kiro.principales,...d.kiro.complementarias]))].filter(n=>!bloqueadasKiro.includes(n)).sort();
const implicadoUX=(slug)=>slug==='compensar-orquestador'||uxRuta.disciplinas.some(d=>d.agente===slug||(d.apoyo||[]).includes(slug));
const duenoUX=(slug)=>uxRuta.disciplinas.some(d=>d.agente===slug);
const bloqueadasKiro=Object.keys(uxRuta.bloqueadas_kiro||{});
const recursoOneClick=(n)=>'skill://~/.kiro/skills/'+n+'/SKILL.md';
const cn=(t)=>FIGMA_PREFIX+t;
const FIGMA_R=lecturaF.map(cn), FIGMA_W=escrituraF.map(cn), FIGMA_BLOCK=bloqueadaF.map(cn);
const leeFigma=(p)=>p.figma==='lectura'||p.figma==='escritura_con_aprobacion';
const escribeFigma=(p)=>p.figma==='escritura_con_aprobacion';
// ToolSearch: necesario para cargar herramientas MCP diferidas; solo expone las del propio allowlist.
// Skill: solo para agentes que declaran skills_claude (habilidades/plugins de Claude Code). Kiro no las recibe.
const skillsClaude=(p)=>Array.isArray(p.skills_claude)?p.skills_claude:[];
const claudeTools=(p)=>[...new Set([...p.tools,...(skillsClaude(p).length?['Skill']:[]),...(leeFigma(p)||usaPlaywright(p)?['ToolSearch']:[]),...(leeFigma(p)?FIGMA_R:[]),...(escribeFigma(p)?FIGMA_W:[]),...(usaPlaywright(p)?[...PW_R,...PW_A]:[])])];
const esDiseno=(a)=>skillsClaude(a.permisos).length>0||usaPlaywright(a.permisos)||a.slug==='compensar-orquestador'||duenoUX(a.slug);
// Kiro: herramientas integradas según las herramientas Claude declaradas en el manifest
const kiroBuiltins=(p)=>['read',...(p.tools.some(t=>t==='Write'||t==='Edit')&&p.escritura.length?['write']:[]),...(p.tools.includes('Bash')?['shell']:[]),'web'];
const kiroFigmaTools=(p)=>[...(leeFigma(p)?lecturaF:[]),...(escribeFigma(p)?escrituraF:[])].map(t=>'@'+KIRO_FIGMA+'/'+t);
const kiroPwTools=(p)=>KIRO_PW_OK&&usaPlaywright(p)?[...lecturaP,...aprobP].map(t=>'@'+KIRO_PW+'/'+t):[];
const kiroRules=(p)=>[
 {capability:'fs_write',match:['*'],effect:'ask'},
 {capability:'shell',match:['*'],effect:'ask'},
 ...(leeFigma(p)?[{capability:'mcp',match:lecturaF.map(t=>KIRO_FIGMA+'/'+t),effect:'allow'}]:[]),
 ...(escribeFigma(p)?[{capability:'mcp',match:escrituraF.map(t=>KIRO_FIGMA+'/'+t),effect:'ask'}]:[]),
 ...(KIRO_PW_OK&&usaPlaywright(p)?[{capability:'mcp',match:lecturaP.map(t=>KIRO_PW+'/'+t),effect:'allow'},{capability:'mcp',match:aprobP.map(t=>KIRO_PW+'/'+t),effect:'ask'}]:[]),
 {capability:'mcp',match:['*'],effect:'ask'}
];
const textoUX=(slug)=>implicadoUX(slug)?'- Disciplinas UX (investigación, estrategia, evaluación, diseño, DesignOps): procedimiento y reglas de evidencia en IA-Central/contexto/UX-PROCESO.md; dueño, metodología y herramientas por disciplina en IA-Central/contexto/UX-ENRUTAMIENTO.md. Usa solo la columna de tu plataforma activa (UX-PROCESO.md §5).\n':'';
const permisosTexto=(p,slug)=>'## Permisos de este agente (generado desde manifest.json)\n- Rol: '+p.rol+'. Figma: '+p.figma+'.\n- Escritura local autorizada: '+(p.escritura.length?p.escritura.join(', '):'ninguna')+'. Fuera de esas rutas no modifiques archivos; propón el cambio al orquestador.\n'+(leeFigma(p)?'- Figma MCP: antes de leer un archivo llama a create_session (fileKey + descripción) y reutiliza el sessionId en cada consulta. '+(escribeFigma(p)?'Las herramientas de escritura piden aprobación del usuario.':'Solo consultas; no tienes herramientas de escritura en Figma.')+'\n':'')+(skillsClaude(p).length?'- Habilidades Claude Code habilitadas (herramienta Skill): '+skillsClaude(p).join(', ')+'. Invócalas con Skill solo cuando la tarea lo justifique; si la invocación falla o no aparece en la lista de skills, continúa sin ella e informa la limitación. Las figma:* (p. ej. figma-use antes de use_figma) siguen siendo obligatorias cuando aplique.\n':'')+(usaPlaywright(p)?'- Playwright MCP (verificación en navegador): '+lecturaP.length+' herramientas browser_* permitidas; browser_evaluate pide aprobación; '+bloqueadaP.join(' y ')+' bloqueadas. Sirve las páginas por localhost (file:// está bloqueado) y guarda evidencias fuera del repositorio.\n':'')+((skillsClaude(p).length||usaPlaywright(p))?'- Antes de usar estas herramientas lee PRODUCT.md y DESIGN.md (DS v2.5.0; sus Inconsistencias conocidas no se corrigen sin aprobación). Cuándo usar cada una y precedencia: '+MATRIZ+'.\n':'')+textoUX(slug)+'- Commits, push, despliegues, borrados y cambios en Figma requieren aprobación expresa del usuario.\n\n';
function compare(output,text){
 checked++;
 if(fs.existsSync(output) && sourceText(output)===text)return;
 if(!apply){errors.push('Desactualizado o ausente: '+path.relative(root,output));return;}
 fs.mkdirSync(path.dirname(output),{recursive:true});
 fs.writeFileSync(output,text,'utf8');modified++;
}
for(const agent of manifest){
 const content=sourceText(path.join(core,'agentes',agent.slug+'.md')).trim()+'\n';
 const cl= '---\nname: '+agent.slug+'\ndescription: '+JSON.stringify(agent.description)+'\ntools: '+claudeTools(agent.permisos).join(', ')+'\nmodel: sonnet\n---\n\n<!-- Generado desde IA-Central/agentes; no editar aquí. -->\n\n'+permisosTexto(agent.permisos,agent.slug)+content;
 compare(path.join(root,'.claude/agents',agent.slug+'.md'),cl);
 const isOrq=agent.slug==='compensar-orquestador';
 const allAgents=manifest.filter(x=>x.slug!==agent.slug).map(x=>'subagent/'+x.slug);
 const recursosDiseno=esDiseno(agent)?['file://'+MATRIZ,...(isOrq?[]:['file://PRODUCT.md','file://DESIGN.md'])]:[];
 const oc=skillsOneClick(agent.slug);
 const recursosUx=[...(implicadoUX(agent.slug)?['IA-Central/contexto/UX-PROCESO.md']:[]),'IA-Central/contexto/ONECLICKUX-KIRO.md',...(isOrq?['IA-Central/contexto/UX-ENRUTAMIENTO.md']:[])].map(f=>'file://'+f);
 const recursosSkills=oc.map(recursoOneClick);
 const kiro={name:agent.slug,description:agent.description,prompt:'file://../../IA-Central/agentes/'+agent.slug+'.md',tools:[...kiroBuiltins(agent.permisos),...kiroFigmaTools(agent.permisos),...kiroPwTools(agent.permisos),...(isOrq?allAgents:[])],includeMcpJson:true,...kiroPwServer(agent.permisos),resources:['file://AGENTS.md','file://IA-Central/contexto/CONTEXTO-BASE.md','file://IA-Central/decisiones/DECISIONES.md','file://IA-Central/seguimiento/README.md',...recursosDiseno,...recursosUx,'skill://.kiro/skills/*/SKILL.md',...recursosSkills],permissions:{rules:kiroRules(agent.permisos)}};
 compare(path.join(root,'.kiro/agents',agent.slug+'.json'),JSON.stringify(kiro,null,2)+'\n');
}
// Design Hook de Kiro (Impeccable no tiene integración nativa con Kiro): hook PostToolUse de escritura que solo detecta.
compare(path.join(root,'.kiro/hooks/compensar-design-hook.json'),JSON.stringify({version:'v1',hooks:[{name:'Compensar Design Hook (solo detección)',description:'PENDIENTE DE AUTORIZACIÓN CORPORATIVA (OneClickUX): desactivado. Ejecutaría impeccable detect sobre archivos de interfaz del proyecto Compensar y reportaría hallazgos sin corregirlos. Generado desde IA-Central/scripts/generar-adaptadores.mjs; se activa solo con design_hook.autorizado=true en skills-kiro.json.',trigger:'PostToolUse',matcher:'write',action:{type:'command',command:'node IA-Central/scripts/design-hook-kiro.mjs'},timeout:30,enabled:externasKiroCfg().design_hook.autorizado===true}]},null,2)+'\n');
// Vista generada de la matriz UX (fuente: ux-enrutamiento.json).
compare(path.join(root,'IA-Central/contexto/UX-ENRUTAMIENTO.md'),vistaEnrutamiento());
// Permisos de proyecto Claude Code: protege con nombres reales todas las herramientas Figma que escriben.
{
 const sp=path.join(root,'.claude/settings.json');
 const cur=fs.existsSync(sp)?JSON.parse(sourceText(sp)):{};
 const perms=cur.permissions||{};
 const esFigma=(r)=>/^mcp__Figma__/.test(r)||r.startsWith(FIGMA_PREFIX)||/^mcp__[^_]*figma/i.test(r);
 const esPlaywright=(r)=>r.startsWith(PW_PREFIX);
 const keep=(arr)=>(arr||[]).filter(r=>!esFigma(r)&&!esPlaywright(r));
 const next={...cur,permissions:{...perms,deny:[...keep(perms.deny),...FIGMA_BLOCK,...PW_BLOCK],ask:[...keep(perms.ask),...FIGMA_W,...PW_A]}};
 compare(sp,JSON.stringify(next,null,2)+'\n');
}
for(const name of skillNames){
 const source=sourceText(path.join(core,'skills',name,'SKILL.md'));
 compare(path.join(root,'.claude/skills',name,'SKILL.md'),source);
 compare(path.join(root,'.kiro/skills',name,'SKILL.md'),source);
}
if(errors.length){console.error(errors.join('\n')); console.error('Ejecuta: node IA-Central/scripts/generar-adaptadores.mjs --aplicar (solo tras revisar cambios).');process.exitCode=1;}
else console.log(`Adaptadores y skills: ${checked} comprobados, ${modified} generados/actualizados (${apply?'aplicar':'verificar'}).`);

function vistaEnrutamiento(){
 const c=(a)=>(a&&a.length)?a.join('; '):'—';const sk=(a)=>(a&&a.length)?a.map(x=>'`'+x+'`').join(', '):'—';
 const L=['# Matriz de enrutamiento UX (generada)','','<!-- Generado desde IA-Central/agentes/ux-enrutamiento.json por generar-adaptadores.mjs; no editar aquí. -->','',
 'Uso: el orquestador identifica la disciplina (señales y ejemplos), aplica el procedimiento de `UX-PROCESO.md` §1 y elige las herramientas de la **plataforma activa**: columna Kiro (OneClickUX) o columna Claude Code (remite a `HERRAMIENTAS-DISENO.md`). Enrutador de apoyo: `node IA-Central/scripts/enrutar-ux.mjs --plataforma kiro|claude "<solicitud>"`.','',
 '## Resumen','','| Disciplina | Agente (apoyo) | Kiro: skills principales | Workflows | Claude Code |','|---|---|---|---|---|'];
 for(const d of uxRuta.disciplinas)L.push('| '+d.nombre+' (`'+d.id+'`) | '+d.agente+(d.apoyo.length?' ('+d.apoyo.join(', ')+')':'')+' | '+sk(d.kiro.principales)+' | '+(d.kiro.workflows.join(', ')||'—')+' | '+d.claude+' |');
 for(const d of uxRuta.disciplinas){
  L.push('','## '+d.nombre+' (`'+d.id+'`)','','- **Ejemplos**: '+d.ejemplos.map(e=>'«'+e+'»').join(' · '),'- **Metodología**: '+d.metodologia,'- **Agente**: '+d.agente+(d.apoyo.length?' · apoyo: '+d.apoyo.join(', '):''),
  '- **Kiro (OneClickUX)**: principales '+sk(d.kiro.principales)+' · complementarias '+sk(d.kiro.complementarias)+' · workflows '+(d.kiro.workflows.join(', ')||'—'),'- **Claude Code**: '+d.claude,
  '- **Información necesaria**: '+c(d.informacion),'- **Entregables**: '+c(d.entregables),'- **Criterios de calidad**: '+c(d.calidad),'- **Restricciones y aprobaciones**: '+c(d.aprobaciones),'- **Limitaciones**: '+c(d.limitaciones),'- **No cubierto**: '+c(d.no_cubierto));
 }
 L.push('','## Escenarios de validación','','| Solicitud | Disciplina esperada |','|---|---|');
 for(const e of uxRuta.escenarios)L.push('| '+e.solicitud+' | `'+e.esperado+'` |');
 return L.join('\n')+'\n';
}
