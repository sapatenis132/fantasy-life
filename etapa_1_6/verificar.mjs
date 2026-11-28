import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),output=new URL('evidencias/resultado_testes.txt',import.meta.url);
let log=`Fantasy Life 0.7.0 — Água e Vozes\n${new Date().toISOString()}\nNode ${process.version}\n\n`;
const commands=[
 ['Build com migração e recuperação isolada',['etapa_1_6/build.mjs']],
 ['14 casos históricos originais',['base_original/etapa_1_2/testes.mjs']],
 ['14 regressões do kernel evoluído',['etapa_1_3/tests/regressao_1_2.mjs']],
 ['57 casos de agência e HTML da arquitetura',['--test','--test-reporter=spec','etapa_1_3/tests/agencia.test.mjs','etapa_1_3/tests/html.test.mjs']],
 ['182 casos da vida atual, moinho, comunidade e interface',['--test','--test-reporter=spec','etapa_1_6/tests/life-regression.test.mjs','etapa_1_6/tests/ui-regression.test.mjs','etapa_1_6/tests/chapter.test.mjs','etapa_1_6/tests/chapter-ui.test.mjs','etapa_1_6/tests/community.test.mjs','etapa_1_6/tests/community-ui.test.mjs']],
 ['Sete trajetórias sem conceder recursos de teste',['etapa_1_6/scripts/comparar.mjs']]
];
for(const[name,args]of commands){
 const result=spawnSync(process.execPath,args,{cwd:root,encoding:'utf8',env:{...process.env,NO_COLOR:'1'}});
 log+=`== ${name} ==\n${result.stdout||''}${result.stderr||''}\n`;writeFileSync(output,log);
 if(result.status!==0)throw Error(`Falhou: ${name}`);console.log(`OK — ${name}`);
}
if(readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')!==readFileSync(new URL('Fantasy_Life_Varzeas.html',import.meta.url),'utf8'))throw Error('Site difere do build da 0.7.0.');
log+='253 casos do conjunto atual (71 da arquitetura, 43 vida, 28 HUD, 41 moinho, 11 interface do moinho, 42 comunidade, 17 interface nova). Mais 14 casos históricos originais, executados separadamente.\nOs controles de preservação comparam 97 arquivos anteriores no local e dois snapshots originais (entrada 0.6 e comando antigo de build).\nSete trajetórias sem inserção de recursos. VM/DOM não mede layout; validação em navegador é evidência separada. Não comprova diversão ou cinquenta horas.\n';writeFileSync(output,log);
console.log('253 casos atuais + 14 históricos aprovados; sete trajetórias reprodutíveis.');
