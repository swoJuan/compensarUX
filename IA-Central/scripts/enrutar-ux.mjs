#!/usr/bin/env node
// Enrutador UX de apoyo al orquestador (solo lectura). Clasifica una solicitud en lenguaje natural
// según IA-Central/agentes/ux-enrutamiento.json y muestra disciplina, agente, skills y workflows
// de la plataforma activa. No ejecuta skills ni modifica archivos.
// Uso: node IA-Central/scripts/enrutar-ux.mjs [--plataforma kiro|claude] [--json] "<solicitud>"
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../');
export const matriz=()=>JSON.parse(fs.readFileSync(path.join(root,'IA-Central/agentes/ux-enrutamiento.json'),'utf8'));
export const normalizar=(t)=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9/ ]+/g,' ').replace(/\s+/g,' ').trim();
// Puntuación: cada señal encontrada (como palabra o prefijo de palabra) suma 1 + nº de palabras; las fuertes suman 6 adicionales.
export function enrutar(solicitud,m=matriz()){
 const t=' '+normalizar(solicitud)+' ';
 const res=m.disciplinas.map(d=>{
  const hits=[];let score=0;
  for(const [lista,extra] of [[d.fuertes||[],6],[d.senales||[],0]])for(const s of lista){
   const n=normalizar(s);if(!n)continue;
   if(t.includes(' '+n)){if(hits.some(h=>h.includes(n)))continue;hits.push(n);score+=1+n.split(' ').length+extra;}
  }
  return {id:d.id,score,hits};
 }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score);
 return res;
}
function main(){
 const args=process.argv.slice(2);
 const pi=args.indexOf('--plataforma');const plataforma=pi>=0?args.splice(pi,2)[1]:'kiro';
 const json=args.includes('--json');const texto=args.filter(a=>a!=='--json').join(' ');
 if(!texto){console.error('Uso: enrutar-ux.mjs [--plataforma kiro|claude] [--json] "<solicitud>"');process.exit(2);}
 const m=matriz();const r=enrutar(texto,m);
 if(!r.length){console.log(json?JSON.stringify({solicitud:texto,disciplina:null}):'Sin disciplina UX reconocida: el orquestador clasifica la solicitud por el frente (AGENTS.md) o pregunta.');return;}
 const d=m.disciplinas.find(x=>x.id===r[0].id);
 const alt=r.slice(1,3).filter(x=>x.score>=r[0].score*0.6).map(x=>x.id);
 const out={solicitud:texto,plataforma,disciplina:d.id,nombre:d.nombre,señales:r[0].hits,alternativas:alt,agente:d.agente,apoyo:d.apoyo,metodologia:d.metodologia,
  herramientas:plataforma==='kiro'?d.kiro:d.claude,informacion:d.informacion,entregables:d.entregables,calidad:d.calidad,aprobaciones:d.aprobaciones,limitaciones:d.limitaciones};
 if(json){console.log(JSON.stringify(out,null,2));return;}
 console.log(`Disciplina: ${d.nombre} (${d.id})${alt.length?' · también: '+alt.join(', '):''}\nAgente: ${d.agente}${d.apoyo.length?' · apoyo: '+d.apoyo.join(', '):''}\nMetodología: ${d.metodologia}`);
 if(plataforma==='kiro')console.log(`Skills (Kiro, OneClickUX): ${d.kiro.principales.join(', ')}${d.kiro.complementarias.length?' · complementarias: '+d.kiro.complementarias.join(', '):''}\nWorkflows: ${d.kiro.workflows.join(', ')||'—'}`);
 else console.log('Claude Code: '+d.claude);
 console.log(`Información necesaria: ${d.informacion.join('; ')}\nEntregables: ${d.entregables.join('; ')}\nAprobaciones: ${d.aprobaciones.join('; ')||'—'}\nLimitaciones: ${d.limitaciones.join('; ')||'—'}`);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))main();
