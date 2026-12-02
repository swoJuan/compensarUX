// Utilidades compartidas (generador, validador e instalador) para las skills de diseño en Kiro.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../');
export const cfgPath=path.join(root,'IA-Central/agentes/skills-kiro.json');
export const cfg=()=>JSON.parse(fs.readFileSync(cfgPath,'utf8'));
export const lockPath=path.join(root,'IA-Central/agentes/skills-kiro.lock.json');
export const kiroSkillsDir=process.env.COMPENSAR_KIRO_SKILLS_DIR||path.join(os.homedir(),'.kiro/skills');
// Nombre Claude Code -> nombre de skill en Kiro (null si no existe equivalente instalable).
export function nombreKiro(claude){
 if(claude.startsWith('figma:'))return null;
 if(claude==='frontend-design:frontend-design')return 'frontend-design';
 if(claude.startsWith('emil:'))return cfg().emil.prefijo+claude.slice(5).replace(/^emil-/,'');
 if(claude.includes(':'))return null;
 return claude;
}
export const skillsKiro=(p)=>[...new Set((Array.isArray(p.skills_claude)?p.skills_claude:[]).map(nombreKiro).filter(Boolean))];
export const recursoSkill=(n)=>'skill://~/.kiro/skills/'+n+'/SKILL.md';
