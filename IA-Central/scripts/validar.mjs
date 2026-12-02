#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import os from 'node:os';
import crypto from 'node:crypto';
import {kiroSkillsDir,cfg as skillsCfg} from './lib-skills-kiro.mjs';
import {enrutar} from './enrutar-ux.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../');
const read=(p)=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
let failures=0;
function test(label,fn){try{fn();console.log('OK',label);}catch(e){failures++;console.error('ERROR',label,':',e.message);}}
const m=read('IA-Central/agentes/manifest.json');
test('12 agentes únicos',()=>{if(m.length!==12 || new Set(m.map(x=>x.slug)).size!==12)throw Error('Requiere exactamente 12 agentes diferentes');if(m.filter(a=>a.principal).length!==1||!m.find(a=>a.principal&&a.slug==='compensar-orquestador'))throw Error('compensar-orquestador debe ser el único coordinador');});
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
  const pwOk=!!(pw.kiro.servidor&&pw.kiro.autorizado===true);
  if(!pwOk&&(k.tools.some(t=>/playwright/i.test(t))||k.mcpServers))throw Error(a.slug+' (Kiro) recibe Playwright pendiente de autorización');
  if(pwOk){
   const kp=k.tools.filter(t=>t.startsWith('@'+pw.kiro.servidor+'/'));
   if(a.permisos.playwright!==true){if(kp.length||(k.mcpServers&&k.mcpServers[pw.kiro.servidor]))throw Error(a.slug+' (Kiro) tiene Playwright sin permisos.playwright');}
   else{const falta=[...pw.lectura,...pw.con_aprobacion].filter(t=>!kp.includes('@'+pw.kiro.servidor+'/'+t));if(falta.length)throw Error(a.slug+' (Kiro) sin '+falta.join(', '));
    if(kp.some(t=>pw.bloqueadas.some(b=>t.endsWith('/'+b))))throw Error(a.slug+' (Kiro) tiene herramienta Playwright bloqueada');
    const srv=k.mcpServers&&k.mcpServers[pw.kiro.servidor];if(!srv||srv.command!==pw.kiro.comando||JSON.stringify(srv.args)!==JSON.stringify(pw.kiro.args))throw Error(a.slug+' (Kiro) sin servidor Playwright declarado en su perfil');
    if(!k.permissions.rules.some(r=>r.capability==='mcp'&&r.effect==='ask'&&r.match.includes(pw.kiro.servidor+'/browser_evaluate')))throw Error(a.slug+' (Kiro) browser_evaluate sin ask');}
  }
 }
});
test('Kiro: solo skills corporativas OneClickUX (externas no autorizadas excluidas)',()=>{
 const ext=skillsCfg();if(ext.autorizado===true)throw Error('skills-kiro.json autorizado=true requiere decisión registrada; revisar validador');
 const ruta=read('IA-Central/agentes/ux-enrutamiento.json');
 const instaladas=fs.existsSync(kiroSkillsDir)?fs.readdirSync(kiroSkillsDir):null;
 const restringidas=n=>!n.startsWith('oneclick-ux-');
 for(const a of m){const k=read('.kiro/agents/'+a.slug+'.json');
  const glob=k.resources.filter(r=>r.startsWith('skill://~/'));
  for(const r of glob){const n=r.split('/').slice(-2,-1)[0];
   if(restringidas(n))throw Error(a.slug+' (Kiro) carga la skill no autorizada '+n);
   if(instaladas&&!instaladas.includes(n))throw Error(a.slug+' (Kiro): '+n+' no está instalada');}
  const esperado=a.slug==='compensar-orquestador'?[]:[...new Set(ruta.disciplinas.filter(d=>d.agente===a.slug).flatMap(d=>[...d.kiro.principales,...d.kiro.complementarias]))].sort();
  if(JSON.stringify(glob)!==JSON.stringify(esperado.map(n=>'skill://~/.kiro/skills/'+n+'/SKILL.md')))throw Error(a.slug+' (Kiro): skills distintas de la matriz UX');
  if(k.tools.some(t=>/skill/i.test(t)))throw Error(a.slug+' (Kiro) no debe recibir herramientas de habilidades Claude');
  if(!k.resources.includes('file://IA-Central/contexto/ONECLICKUX-KIRO.md'))throw Error(a.slug+' (Kiro) sin ONECLICKUX-KIRO.md');}
 if(!instaladas)console.warn('AVISO no se encontró ~/.kiro/skills; no se comprobó la instalación de OneClickUX');
});
test('Matriz UX: disciplinas, skills y workflows reales, agentes existentes',()=>{
 const ruta=read('IA-Central/agentes/ux-enrutamiento.json');const slugs=new Set(m.map(a=>a.slug));
 if(ruta.disciplinas.length!==23||new Set(ruta.disciplinas.map(d=>d.id)).size!==23)throw Error('se esperan 23 disciplinas únicas (22 solicitadas; Handoff y DesignOps separados)');
 const bloq=Object.keys(ruta.bloqueadas_kiro||{});for(const b of ['oneclick-ux-research','oneclick-ux-discovery','oneclick-ux-modeling'])if(!bloq.includes(b))throw Error(b+' debe figurar en bloqueadas_kiro');
 for(const d of ruta.disciplinas)for(const n of [...d.kiro.principales,...d.kiro.complementarias])if(bloq.includes(n))throw Error(d.id+' asigna la skill bloqueada '+n);
 for(const a of m)for(const r of read('.kiro/agents/'+a.slug+'.json').resources)if(bloq.some(b=>r.includes('/'+b+'/')))throw Error(a.slug+' (Kiro) carga skill bloqueada');
 const dueno=(id)=>ruta.disciplinas.find(d=>d.id===id).agente;
 for(const id of ['investigacion','entrevistas-encuestas','benchmarking','pruebas-usabilidad','maze','sintesis','metricas'])if(dueno(id)!=='compensar-ux-research')throw Error(id+' debe ser de compensar-ux-research');
 {const pr=ruta.disciplinas.find(d=>d.id==='presentacion');if(pr.agente!=='compensar-ux-ui'||pr.apoyo[0]!=='compensar-ux-research'||!/evidencia y los hallazgos/.test(pr.metodologia))throw Error('presentación: evidencia de compensar-ux-research y narrativa de compensar-ux-ui');}
 if(dueno('designops')!=='compensar-conocimiento'||!ruta.disciplinas.find(d=>d.id==='designops').apoyo.includes('compensar-entregas'))throw Error('DesignOps: compensar-conocimiento con compensar-entregas');
 const wfFile=path.join(os.homedir(),'.kiro/steering/oneclick-ux-design-workflows.md');
 const wfs=fs.existsSync(wfFile)?new Set((fs.readFileSync(wfFile,'utf8').match(/^### (WF-\d+)/gm)||[]).map(x=>x.slice(4))):null;
 const instaladas=fs.existsSync(kiroSkillsDir)?new Set(fs.readdirSync(kiroSkillsDir)):null;
 for(const d of ruta.disciplinas){
  for(const k of ['nombre','metodologia','agente','informacion','entregables','calidad','aprobaciones','limitaciones','ejemplos','senales','fuertes','claude'])if(d[k]===undefined)throw Error(d.id+' sin '+k);
  if(!d.kiro.principales.length)throw Error(d.id+' sin skills principales');
  for(const ag of [d.agente,...d.apoyo])if(!slugs.has(ag))throw Error(d.id+': agente inexistente '+ag);
  for(const n of [...d.kiro.principales,...d.kiro.complementarias]){if(!n.startsWith('oneclick-ux-'))throw Error(d.id+': '+n+' no es corporativa');if(instaladas&&!instaladas.has(n))throw Error(d.id+': skill inexistente '+n);}
  for(const w of d.kiro.workflows)if(wfs&&!wfs.has(w))throw Error(d.id+': workflow inexistente '+w);
  for(const e of d.ejemplos){const r=enrutar(e,ruta);if(!r.length||r[0].id!==d.id)throw Error('ejemplo de '+d.id+' enruta a '+(r[0]?r[0].id:'nada')+': '+e);}
 }
 if(ruta.escenarios.length<10)throw Error('faltan escenarios');
 for(const e of ruta.escenarios){const r=enrutar(e.solicitud,ruta);if(!r.length||r[0].id!==e.esperado)throw Error('escenario «'+e.solicitud+'» → '+(r[0]?r[0].id:'nada')+' (esperado '+e.esperado+')');}
 for(const f of ['IA-Central/contexto/UX-PROCESO.md','IA-Central/contexto/ONECLICKUX-KIRO.md','IA-Central/contexto/UX-ENRUTAMIENTO.md'])if(!fs.existsSync(path.join(root,f)))throw Error('falta '+f);
 const orq=read('.kiro/agents/compensar-orquestador.json').resources;for(const f of ['UX-PROCESO.md','ONECLICKUX-KIRO.md','UX-ENRUTAMIENTO.md'])if(!orq.includes('file://IA-Central/contexto/'+f))throw Error('orquestador Kiro sin '+f);
 const proc=fs.readFileSync(path.join(root,'IA-Central/contexto/UX-PROCESO.md'),'utf8');
 for(const x of ['No inventar','[HECHO]','[HIPÓTESIS]','[SUPUESTO]','[RECOMENDACIÓN]','Evaluación experta por IA','Simulaciones','información clínica','Servicios externos'])if(!proc.includes(x))throw Error('UX-PROCESO.md sin regla: '+x);
});
test('Plataformas diferenciadas: Claude sin OneClickUX, conocimiento UX compartido, research sin escritura',()=>{
 const ruta=read('IA-Central/agentes/ux-enrutamiento.json');
 const impl=a=>a.slug==='compensar-orquestador'||ruta.disciplinas.some(d=>d.agente===a.slug||d.apoyo.includes(a.slug));
 for(const a of m){
  const md=fs.readFileSync(path.join(root,'.claude/agents',a.slug+'.md'),'utf8');
  if(/oneclick-ux-|ONECLICKUX-KIRO/.test(md))throw Error(a.slug+' (Claude) recibe herramientas o reglas de OneClickUX');
  if(impl(a)&&!(md.includes('UX-PROCESO.md')&&md.includes('UX-ENRUTAMIENTO.md')))throw Error(a.slug+' (Claude) sin conocimiento UX compartido');
  const k=read('.kiro/agents/'+a.slug+'.json');
  if(impl(a)&&!k.resources.includes('file://IA-Central/contexto/UX-PROCESO.md'))throw Error(a.slug+' (Kiro) sin UX-PROCESO.md');
 }
 const r=m.find(a=>a.slug==='compensar-ux-research');
 if(r.permisos.escritura.length||r.permisos.tools.some(t=>t==='Write'||t==='Edit')||r.permisos.figma!=='lectura'||r.permisos.playwright||r.permisos.skills_claude)throw Error('compensar-ux-research debe ser sin escritura, Figma lectura, sin Playwright ni skills');
 const kr=read('.kiro/agents/compensar-ux-research.json');if(kr.tools.includes('write'))throw Error('compensar-ux-research (Kiro) con escritura');
 const cr=fs.readFileSync(path.join(root,'.claude/agents/compensar-ux-research.md'),'utf8');if(/^tools:.*\b(Write|Edit|Skill)\b/m.test(cr))throw Error('compensar-ux-research (Claude) con escritura o Skill');
 if(fs.existsSync(path.join(root,'Documentacion')))throw Error('Documentacion/ no debe crearse sin aprobación');
});
test('Inventario OneClickUX al día',()=>{
 const inv=fs.readFileSync(path.join(root,'IA-Central/contexto/ONECLICKUX-INVENTARIO.md'),'utf8');
 const listadas=new Set((inv.match(/^\| `(oneclick-ux-[a-z0-9-]+)`/gm)||[]).map(x=>x.slice(3,-1)));
 if(!fs.existsSync(kiroSkillsDir)){console.warn('AVISO sin ~/.kiro/skills; inventario no comparado');return;}
 const inst=fs.readdirSync(kiroSkillsDir).filter(n=>n.startsWith('oneclick-ux-'));
 const falta=inst.filter(n=>!listadas.has(n)),sobra=[...listadas].filter(n=>!inst.includes(n));
 if(falta.length||sobra.length)throw Error('inventario desactualizado: faltan '+falta.join(',')+' sobran '+sobra.join(','));
 for(let i=1;i<=27;i++)if(!inv.includes('| WF-'+String(i).padStart(2,'0')+':'))throw Error('inventario sin WF-'+i);
});
test('Design Hook de Kiro (solo detección, solo Compensar, excepción Roboto)',()=>{
 const h=read('.kiro/hooks/compensar-design-hook.json').hooks[0];
 if(h.enabled!==(skillsCfg().design_hook.autorizado===true))throw Error('el Design Hook de Kiro debe estar desactivado mientras no esté autorizado');
 if(h.trigger!=='PostToolUse'||h.matcher!=='write'||h.action.type!=='command'||!h.action.command.includes('design-hook-kiro.mjs'))throw Error('definición del hook incorrecta');
 if(/--fix|--write/.test(fs.readFileSync(path.join(root,'IA-Central/scripts/design-hook-kiro.mjs'),'utf8').replace(/\/\/.*$/gm,'')))throw Error('el hook no debe corregir archivos');
 const cfgI=read('.impeccable/config.json');const ign=(cfgI.detector&&cfgI.detector.ignoreValues)||[];
 if(ign.length!==1||ign[0].rule!=='overused-font'||String(ign[0].value).toLowerCase()!=='roboto'||(cfgI.detector.ignoreRules||[]).length||(cfgI.detector.ignoreFiles||[]).length)throw Error('.impeccable/config.json debe tener solo la excepción aprobada overused-font=roboto');
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'compensar-hook-'));
 try{
  const roboto=path.join(tmp,'roboto.html'),malo=path.join(tmp,'malo.html'),css=path.join(tmp,'malo.css');
  fs.writeFileSync(roboto,'<!doctype html><html lang="es"><body><h1 style="font-family:Roboto,sans-serif">Hola</h1></body></html>');
  fs.writeFileSync(malo,'<html><body><p style="background:linear-gradient(90deg,#7c3aed,#2563eb);-webkit-background-clip:text;color:transparent">x</p></body></html>');
  fs.writeFileSync(css,'p{color:red}');
  const run=(file,env,cwd)=>spawnSync(process.execPath,[path.join(root,'IA-Central/scripts/design-hook-kiro.mjs')],{cwd:cwd||root,input:JSON.stringify({tool_name:'fs_write',tool_input:{path:file}}),encoding:'utf8',env:{...process.env,...env}});
  const antes=fs.readFileSync(malo,'utf8');
  let r=run(roboto,{COMPENSAR_DESIGN_HOOK_PRUEBA:'1'});if(r.status!==0||r.stdout.trim())throw Error('Roboto debe quedar en silencio: '+r.stdout.slice(0,200));
  r=run(malo,{COMPENSAR_DESIGN_HOOK_PRUEBA:'1'});if(r.status!==0||!/gradient-text/.test(r.stdout)||!/SOLO DETECCIÓN/.test(r.stdout))throw Error('no reportó el degradado de prueba');
  if(fs.readFileSync(malo,'utf8')!==antes)throw Error('el hook modificó el archivo');
  r=run(malo,{});if(r.stdout.trim())throw Error('un archivo fuera del repositorio no debe analizarse fuera del modo de prueba');
  r=run(malo,{COMPENSAR_DESIGN_HOOK_PRUEBA:'1'},tmp);if(r.stdout.trim())throw Error('fuera del repositorio Compensar el hook debe callar');
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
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
