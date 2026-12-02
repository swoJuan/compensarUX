#!/usr/bin/env node
// Design Hook de Compensar para Kiro (equivalente al hook de Impeccable en Claude Code).
// Se ejecuta como hook PostToolUse de escritura (.kiro/hooks/compensar-design-hook.json). Recibe el evento por STDIN.
// Solo DETECTA: ejecuta `impeccable detect` sobre los archivos de interfaz modificados y devuelve los hallazgos al agente.
// Nunca modifica archivos, nunca añade ignores y siempre termina con código 0 (no bloquea).
// Respeta .impeccable/config.json (excepción aprobada: overused-font=roboto) y DESIGN.md porque el detector los lee del proyecto.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const EXT=new Set(['.html','.css','.scss','.sass','.less','.js','.ts','.tsx','.jsx','.vue','.svelte','.astro']);
const EXCLUIDOS=['Nara/','_respaldo-repos/','node_modules/','.git/','sitio/','Flujos/versiones/','Flujos/prototipos/shared/vendor/','Flujos/prototipos/shared/icons/','/dist/','.playwright-mcp/','.impeccable/'];
const salir=()=>process.exit(0);

function esCompensar(root){
 try{
  if(!fs.existsSync(path.join(root,'IA-Central/agentes/manifest.json')))return false;
  return /Compensar Medicina Prepagada/.test(fs.readFileSync(path.join(root,'AGENTS.md'),'utf8'));
 }catch{return false;}
}
function rutasDe(v,out){
 if(typeof v==='string'){if(EXT.has(path.extname(v).toLowerCase()))out.add(v);}
 else if(Array.isArray(v))v.forEach(x=>rutasDe(x,out));
 else if(v&&typeof v==='object')Object.values(v).forEach(x=>rutasDe(x,out));
}
function localizarImpeccable(){
 const h=os.homedir();
 return [path.join(h,'.kiro/skills/impeccable/scripts/impeccable'),path.join(h,'.claude/skills/impeccable/scripts/impeccable')].find(p=>fs.existsSync(p))||null;
}

let entrada='';
try{entrada=fs.readFileSync(0,'utf8');}catch{}
let evento={};try{evento=entrada.trim()?JSON.parse(entrada):{};}catch{}

const root=fs.realpathSync(process.cwd());
if(!esCompensar(root))salir(); // Solo en el repositorio Compensar.

const prueba=process.env.COMPENSAR_DESIGN_HOOK_PRUEBA==='1'; // Solo validación: permite archivos temporales fuera del repositorio.
const candidatos=new Set();
rutasDe(evento.tool_input||evento.toolInput||{},candidatos);
process.argv.slice(2).forEach(a=>{if(EXT.has(path.extname(a).toLowerCase()))candidatos.add(a);});

const archivos=[];
for(const c of candidatos){
 const abs=path.resolve(root,c);
 if(!fs.existsSync(abs)||!fs.statSync(abs).isFile())continue;
 const real=fs.realpathSync(abs);
 const rel=path.relative(root,real);
 const dentro=!rel.startsWith('..')&&!path.isAbsolute(rel);
 if(!dentro&&!prueba)continue;
 if(dentro&&EXCLUIDOS.some(x=>('/'+rel).includes(x.startsWith('/')?x:'/'+x)))continue;
 archivos.push(real);
}
if(!archivos.length)salir();

const bin=localizarImpeccable();
if(!bin){process.stdout.write('[Design Hook Compensar] no disponible: no se encontró el CLI de Impeccable (~/.kiro/skills/impeccable). No se realizó la detección.\n');salir();}

let cfg={};try{cfg=JSON.parse(fs.readFileSync(path.join(root,'.impeccable/config.json'),'utf8'));}catch{}
const lim=(cfg.hook&&cfg.hook.limits)||{};
const maxF=lim.maxFindings||5, maxC=lim.maxChars||8000;

const r=spawnSync(bin,['detect','--json',...archivos],{cwd:root,encoding:'utf8',timeout:25000,maxBuffer:8*1024*1024});
if(r.error||(r.status!==0&&r.status!==2&&!r.stdout)){process.stdout.write('[Design Hook Compensar] la detección no se pudo ejecutar ('+(r.error?r.error.message:'código '+r.status)+'). Verificación visual no realizada.\n');salir();}
let hallazgos=[];try{hallazgos=JSON.parse(r.stdout||'[]');}catch{process.stdout.write('[Design Hook Compensar] salida del detector no interpretable; detección no realizada.\n');salir();}
if(!Array.isArray(hallazgos)||!hallazgos.length)salir(); // Sin hallazgos: silencio.

const vistos=new Set();const lineas=[];
for(const h of hallazgos){
 const rr=path.relative(root,h.file||'');const rel=rr.startsWith('..')?h.file:rr;
 const clave=[h.antipattern,rel,h.line,h.snippet].join('|');
 if(vistos.has(clave))continue;vistos.add(clave);
 lineas.push('- ['+(h.severity||'aviso')+'] '+h.antipattern+' ('+rel+(h.line?':'+h.line:'')+'): '+(h.snippet||h.name||'')+(h.description?' — '+h.description:''));
}
let cuerpo=lineas.slice(0,maxF).join('\n');
if(lineas.length>maxF)cuerpo+='\n(+'+(lineas.length-maxF)+' hallazgos más; ejecuta `impeccable detect <archivo>` para verlos).';
let msg='[Design Hook Compensar — SOLO DETECCIÓN] Impeccable detectó posibles problemas en archivos de interfaz modificados:\n'+cuerpo+'\n'+
'Instrucciones: informa estos hallazgos al usuario en tu respuesta. NO los corrijas automáticamente; corrige solo lo que esté dentro del alcance autorizado de la tarea actual. '+
'No añadas reglas de ignorar ni nuevas excepciones sin aprobación del usuario (la única excepción aprobada es overused-font=roboto). '+
'Respeta DEC-001/DEC-002 y las Inconsistencias conocidas (I-01…I-16) de DESIGN.md: se reportan, no se corrigen.\n';
if(msg.length>maxC)msg=msg.slice(0,maxC-3)+'...';
process.stdout.write(msg);
salir();
