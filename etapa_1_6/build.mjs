import {readFile,writeFile,mkdir} from 'node:fs/promises';
const root=new URL('../',import.meta.url),read=p=>readFile(new URL(p,root),'utf8');
const modules=[
 ['contract','etapa_1_3/src/contrato.mjs','copy,integer,check,id,jsonData,compile,eligible,readStat,person,availableParticipants'],
 ['kernel','etapa_1_3/src/motor.mjs','createEngine'],
 ['legacy','etapa_1_3/content/fatia.mjs','catalog,newLife'],
 ['world14','etapa_1_4/src/world.mjs','PLACES,EDGES,SKILLS,ORIGINS,RACES,TRAITS,GIFTS,path,calendar,npcPlace'],
 ['content14','etapa_1_4/src/content.mjs','catalog'],
 ['life14','etapa_1_4/src/life.mjs','engine,load'],
 ['world15','etapa_1_5/src/world.mjs','PLACES,EDGES,SKILLS,ORIGINS,RACES,TRAITS,GIFTS,path,calendar,npcPlace,ACTORS,contextFor,edgeOpen'],
 ['content15','etapa_1_5/src/content.mjs','catalog'],
 ['life15','etapa_1_5/src/life.mjs','engine,load'],
 ['world','etapa_1_6/src/world.mjs','PLACES,EDGES,SKILLS,ORIGINS,RACES,TRAITS,GIFTS,path,calendar,npcPlace,ACTORS,contextFor,edgeOpen,COMMUNITY_NPCS,NPC_RACES,communityPlace'],
 ['content','etapa_1_6/src/content.mjs','catalog'],
 ['community','etapa_1_6/src/community.mjs','createCommunity,communityNPCs,validateCommunity,settleCommunity,communityBoundary,afterCommunityChoice,communityScene,communityView,participantWindowReason'],
 ['life','etapa_1_6/src/life.mjs','engine,legacyEngine,createLife,act,choose,travel,resume,stopRoute,abandon,wait,save,load,migrateLegacy,view,trackGoal'],
 ['ui','etapa_1_6/src/ui.mjs','']
];
const absolute={'./contrato.mjs':'contract','../../etapa_1_3/src/contrato.mjs':'contract','../../etapa_1_3/src/motor.mjs':'kernel','../../etapa_1_3/content/fatia.mjs':'legacy','../../etapa_1_4/src/world.mjs':'world14','../../etapa_1_4/src/content.mjs':'content14','../../etapa_1_4/src/life.mjs':'life14','../../etapa_1_5/src/world.mjs':'world15','../../etapa_1_5/src/content.mjs':'content15','../../etapa_1_5/src/life.mjs':'life15'};
let script="(()=>{'use strict';\n";
for(const[name,file,returns]of modules){
 const suffix=file.startsWith('etapa_1_4/')?'14':file.startsWith('etapa_1_5/')?'15':'';
 let s=await read(file);
 s=s.replace(/^import \{([^}]+)\} from '([^']+)';/gm,(_,names,path)=>{
  const target=absolute[path]||({'./world.mjs':'world'+suffix,'./content.mjs':'content'+suffix,'./life.mjs':'life'+suffix,'./community.mjs':'community'})[path];
  if(!target)throw Error(`Importação desconhecida: ${path}`);
  return `const {${names.replace(/\bas\b/g,':')}}=${target};`;
 }).replace(/^export \{[^}]+\};?$/gm,'').replace(/^export (?=(?:const|function)\b)/gm,'');
 script+=`const ${name}=(()=>{\n${s}\nreturn {${returns}};})();\n`;
}
script+='})();';if(/^(import|export) /m.test(script))throw Error('Módulo não empacotado.');
const html=(await read('etapa_1_6/template.html')).replace('<!--APP_SCRIPT-->',()=>`<script>\n${script.replace(/<\/script/gi,'<\\/script')}\n</script>`);
await writeFile(new URL('etapa_1_6/Fantasy_Life_Varzeas.html',root),html);
await mkdir(new URL('docs/legado-0-6/',root),{recursive:true});
const previous=(await read('etapa_1_5/Fantasy_Life_Moinho.html'))
 .replace("const KEY='fantasy-life-vida-1.4'","const KEY='fantasy-life-vida-1.4-legado-0.6'")
 .replace('const raw=localStorage.getItem(KEY);unreadRaw=raw;',"const raw=localStorage.getItem(KEY)||localStorage.getItem('fantasy-life-vida-1.4-antes-0.7');unreadRaw=raw;")
 .replaceAll('href="./legado/"','href="../legado/"').replaceAll('href="./legado-0-5/"','href="../legado-0-5/"');
await writeFile(new URL('docs/legado-0-6/index.html',root),previous);
await writeFile(new URL('docs/index.html',root),html);
await mkdir(new URL('docs/revisao-0-7/',root),{recursive:true});
const preview=html.replaceAll('fantasy-life-vida-1.4','fantasy-life-preview-1.6-varzeas').replaceAll('fantasy-life-agencia-1.3','fantasy-life-preview-legado-1.6').replaceAll('href="./legado','href="../legado');
await writeFile(new URL('docs/revisao-0-7/jogo.html',root),preview);
await writeFile(new URL('docs/revisao-0-7/index.html',root),'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fantasy Life — revisão 0.7.1</title><style>body{background:#eae5d8;color:#172522;font:15px system-ui;margin:16px}button{font:inherit;min-height:44px;padding:8px;margin:4px}iframe{border:2px solid #3e5747;background:#111b19;display:block;margin:12px 0}h1{font-size:20px}p{max-width:700px}</style><h1>Água e Vozes — revisão 0.7.1</h1><p>Personagem de teste separado do jogo principal. A moldura define pixels CSS; não emula o hardware de um celular.</p><button id="small">320 × 568</button><button id="medium">360 × 640</button><button id="large">412 × 915</button><button id="desktop">1280 × 800</button><a href="../">Abrir o jogo</a><iframe id="preview" title="Jogo em viewport de teste" width="360" height="640" src="jogo.html?v=0.7.1"></iframe><script>for(const[id,w,h]of[["small",320,568],["medium",360,640],["large",412,915],["desktop",1280,800]])document.getElementById(id).onclick=()=>{const f=document.getElementById("preview");f.width=w;f.height=h;};</script></html>');
console.log('Água e Vozes 0.7.1: build autocontido gerado; recuperação 0.6.0 em chave separada.');
