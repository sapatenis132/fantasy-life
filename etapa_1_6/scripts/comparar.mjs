import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {life,go,task,until,waterEnding,musicReady} from '../tests/helpers.mjs';
const dir=new URL('../evidencias/vidas/',import.meta.url);mkdirSync(dir,{recursive:true});
const report={version:'0.7.0',seed:42,resourcesInserted:false,water:[],music:[]};
for(const method of ['reparar','calco','turnos','desviar']){
 const s=waterEnding(method);go(s,'horta');if(s.npcs.sabela.location!=='horta')until(s,900);task(s,'conversar_sabela','retorno');
 const raw=life.save(s);assert.equal(life.save(life.load(raw)),raw);writeFileSync(new URL(`agua-${method}.json`,dir),raw+'\n');
 report.water.push({method,ending:s.life.community.water.ending,day:s.day,money:s.money,skills:s.skills,focus:s.life.community.focus,items:s.items,npcsWhoKnow:Object.keys(s.knowledge).filter(id=>id!=='player'&&s.knowledge[id][`agua_solucao_${s.life.community.water.ending}`])});
}
for(const plan of ['praca','curta','acordo']){
 const s=musicReady(plan);go(s,plan==='praca'?'praca':'patio');until(s,s.life.community.music.at);const before=s.money;task(s,'palco_ajudar','apoio');
 const raw=life.save(s);assert.equal(life.save(life.load(raw)),raw);writeFileSync(new URL(`musica-${plan}.json`,dir),raw+'\n');
 report.music.push({plan,day:s.day,money:s.money,payment:s.money-before,stage:s.life.community.music.stage,at:s.life.community.music.at,end:s.life.community.music.end});
}
writeFileSync(new URL('../evidencias/TRAJETORIAS.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log('Sete trajetórias com ações reais e recursos iniciais: quatro abordagens da água e três planos musicais.');
