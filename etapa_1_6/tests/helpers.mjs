import assert from 'node:assert/strict';
import * as life from '../src/life.mjs';
export {life};
export function settle(s){let guard=0;while(s.pending||s.target!==null||s.life.route.length){assert.ok(++guard<100,'Execução não convergiu.');if(s.pending)life.choose(s,s.pending.decision==='bosque_encontro'?'recuar':s.pending.decision==='aula_agendada'?'cancelar':'deixar');else life.resume(s);}return s;}
export function go(s,p){life.travel(s,p);return settle(s);}
export function task(s,d,o){life.act(s,d,o);return settle(s);}
export function until(s,t){if(t>s.day){life.wait(s,t-s.day);settle(s);}return s;}
export function inspect(s){go(s,'canais');task(s,'agua_investigar','nivel');task(s,'agua_investigar','pressao');return s;}
export function waterEnding(method,seed=42){
 const s=life.createLife(seed,{origin:method==='calco'?'viajante':'artesao',gift:'latente'});
 if(method==='reparar'){go(s,'oficina');task(s,'aprender_apoio','aprender');}
 if(method==='calco'){go(s,'canais');task(s,'conversar_vessa','calco');}
 if(method==='turnos'){go(s,'horta');task(s,'conversar_sabela','agua');go(s,'canais');task(s,'conversar_vessa','agua');}
 else inspect(s);
 task(s,'agua_solucao',method);return s;
}
export function musicReady(plan='acordo',seed=42){
 const s=life.createLife(seed,{gift:'latente'});
 go(s,'casa_cuidados');task(s,'conversar_tule','repouso');
 go(s,'patio');until(s,600);task(s,'conversar_nara','musica');
 if(plan==='acordo')task(s,'conversar_nara','resumir');
 task(s,'palco_planejar',plan);return s;
}
