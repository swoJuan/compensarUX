#!/usr/bin/env node
// Instala de forma global (~/.kiro/skills) las skills de diseño para Kiro definidas en
// IA-Central/agentes/skills-kiro.json. Sin --aplicar solo informa (no escribe nada).
// Fuentes: repositorios oficiales fijados por commit (Emil Kowalski, Anthropic) y la skill ux-ui-master de Claude Code (adaptada).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {cfg,lockPath,kiroSkillsDir} from './lib-skills-kiro.mjs';
const apply=process.argv.includes('--aplicar');
const c=cfg();
const home=os.homedir();
const sha=(p)=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const git=(args,cwd)=>{const r=spawnSync('git',args,{cwd,encoding:'utf8'});if(r.status!==0)throw Error('git '+args.join(' ')+': '+(r.stderr||r.stdout).trim());return r.stdout.trim();};
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'compensar-skills-'));
function traer(o){const d=path.join(tmp,o);fs.mkdirSync(d);git(['init','-q'],d);git(['fetch','-q','--depth','1',c.origenes[o].repo,c.origenes[o].ref],d);git(['checkout','-q','FETCH_HEAD'],d);return d;}
const lock=fs.existsSync(lockPath)?JSON.parse(fs.readFileSync(lockPath,'utf8')):{skills:{}};
const nuevo={_nota:'Generado por instalar-skills-kiro.mjs. Hash SHA-256 del SKILL.md instalado en ~/.kiro/skills; lo comprueba validar.mjs.',origenes:c.origenes,skills:{}};
const log=[];
function copiar(src,dest,transformarSkill){
 if(fs.existsSync(dest)&&!lock.skills[path.basename(dest)])throw Error('Ya existe '+dest+' y no lo gestiona este instalador. No se sobrescribe.');
 if(apply){fs.rmSync(dest,{recursive:true,force:true});fs.cpSync(src,dest,{recursive:true});
  const f=path.join(dest,'SKILL.md');fs.writeFileSync(f,transformarSkill(fs.readFileSync(f,'utf8')),'utf8');}
 log.push((apply?'instalada ':'por instalar ')+path.basename(dest));
}
function registrar(nombre,origen){const f=path.join(kiroSkillsDir,nombre,'SKILL.md');if(apply)nuevo.skills[nombre]={origen,sha256:sha(f)};else if(lock.skills[nombre])nuevo.skills[nombre]=lock.skills[nombre];}
try{
 // 1) Emil Kowalski: todas las skills del repositorio con prefijo emil-
 const e=traer('emil');const sdir=path.join(e,'skills');
 const nombres=fs.readdirSync(sdir).filter(n=>fs.existsSync(path.join(sdir,n,'SKILL.md'))&&!c.emil.excluir.includes(n));
 const destDe=(n)=>c.emil.prefijo+n.replace(/^emil-/,'');
 for(const n of nombres){
  const dest=path.join(kiroSkillsDir,destDe(n));
  copiar(path.join(sdir,n),dest,(t)=>{
   t=t.replace(/^name:\s*.*$/m,'name: '+destDe(n));
   for(const m of nombres)t=t.split('../'+m+'/').join('../'+destDe(m)+'/');
   return t;});
  if(apply&&fs.existsSync(path.join(e,c.origenes.emil.licencia)))fs.copyFileSync(path.join(e,c.origenes.emil.licencia),path.join(dest,'LICENSE'));
  registrar(destDe(n),'emil@'+c.origenes.emil.ref.slice(0,7));
 }
 // 2) Anthropic: Frontend Design
 const a=traer('anthropic');
 for(const s of c.anthropic){copiar(path.join(a,s.ruta),path.join(kiroSkillsDir,s.kiro),(t)=>t);registrar(s.kiro,'anthropic@'+c.origenes.anthropic.ref.slice(0,7));}
 // 3) Derivadas: UX/UI Master (Claude Code -> Kiro)
 for(const d of c.derivadas){
  const src=d.origen.replace(/^~/,home);if(!fs.existsSync(src))throw Error('No existe '+src);
  const dest=path.join(kiroSkillsDir,d.kiro);
  if(fs.existsSync(dest)&&!lock.skills[d.kiro])throw Error('Ya existe '+dest+' y no lo gestiona este instalador.');
  if(apply){fs.mkdirSync(dest,{recursive:true});fs.writeFileSync(path.join(dest,'SKILL.md'),adaptarUxUiMaster(fs.readFileSync(src,'utf8')),'utf8');}
  log.push((apply?'adaptada ':'por adaptar ')+d.kiro);registrar(d.kiro,'derivada de '+d.origen);
 }
 // 4) Verificadas (no se reinstalan)
 for(const v of c.verificadas){const f=path.join(v.ruta.replace(/^~/,home),'SKILL.md');if(!fs.existsSync(f))throw Error('Falta '+f+' ('+v.kiro+'). Instálala con npx impeccable install');log.push('verificada '+v.kiro);}
 if(apply)fs.writeFileSync(lockPath,JSON.stringify(nuevo,null,2)+'\n','utf8');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log(log.join('\n'));
console.log(apply?'Instalación completada. Reinicia Kiro para que cargue las skills nuevas.':'Simulación: no se escribió nada. Usa --aplicar.');

function adaptarUxUiMaster(t){
 t=t.replace(/frontend-design:frontend-design/g,'frontend-design')
  .replace(/emil:emil-design-eng/g,'emil-design-eng')
  .replace(/emil:\*/g,'emil-*')
  .replace(/emil:([a-z][a-z-]*)/g,'emil-$1')
  .replace(/Herramientas `mcp__plugin_playwright_playwright__browser_\*`/g,'Herramientas `@playwright/browser_*`')
  .replace(/ Si están diferidas, cárgalas con ToolSearch `\+playwright`\./g,'')
  .replace(/\*\*Playwright\*\* \(MCP del plugin\)/g,'**Playwright** (servidor MCP `playwright`)')
  .replace(/\.claude\/agents\//g,'.kiro/agents/')
  .replace(/\(p\. ej\. `\.claude\/launch\.json` → `preview_start`\)/g,'(p. ej. un servidor estático local con los puertos de `.claude/launch.json`)');
 const nota='\n> **Adaptación para Kiro** (generada por `IA-Central/scripts/instalar-skills-kiro.mjs` desde la skill de Claude Code; no editar a mano). Las skills se nombran `frontend-design` y `emil-<nombre>` y se activan por descripción o con `/nombre`. En el proyecto Compensar solo `compensar-qa` dispone de Playwright MCP: los demás agentes declaran la verificación en navegador como no ejecutada. El Design Hook de Kiro es `.kiro/hooks/compensar-design-hook.json` (solo detecta; no corrige).\n';
 return t.replace(/^(---\n[\s\S]*?\n---\n)/,'$1'+nota);
}
