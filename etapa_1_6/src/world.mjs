import {PLACES as basePlaces,EDGES as baseEdges,SKILLS,ORIGINS,RACES,TRAITS,GIFTS,calendar,npcPlace,ACTORS,contextFor,edgeOpen as previousEdgeOpen} from '../../etapa_1_5/src/world.mjs';
export {SKILLS,ORIGINS,RACES,TRAITS,GIFTS,calendar,npcPlace,ACTORS,contextFor};
export const PLACES={...basePlaces,
 horta:{name:'Horta das Cobertas',x:23,y:20,region:'varzea',text:'Tecidos protegem os canteiros do frio. Um sulco chega às mudas; no quadro, Sabela marcou os turnos de água.'},
 canais:{name:'Partilha dos Canais',x:76,y:45,region:'varzea',text:'Uma comporta divide o fluxo. Há marcas de nível na pedra e um caminho de manutenção atrás de uma moita. Ferramentas de manutenção ficam junto ao tanque.'},
 casa_cuidados:{name:'Casa dos Cuidados',x:26,y:82,region:'varzea',text:'Uma janela aberta deixa o ar circular entre camas limpas. Um recado pede repouso entre 18 e 19 horas; o som do pátio chega até aqui.'}
};
export const EDGES=[...baseEdges,['praca','horta',15],['horta','canais',10],['oficina','canais',15],['praca','casa_cuidados',10]];
export function edgeOpen(s,a,b){
 if(!previousEdgeOpen(s,a,b))return false;
 return !s||[a,b].sort().join(':')!=='canais:oficina'||!s.flags.canal_desviado||!!s.flags.passarela_canais;
}
export function path(from,to,s){
 if(!Object.hasOwn(PLACES,from)||!Object.hasOwn(PLACES,to))throw Error('Lugar desconhecido.');
 const dist={[from]:0},routes={[from]:[]},todo=new Set(Object.keys(PLACES));
 while(todo.size){const here=[...todo].sort((a,b)=>(dist[a]??Infinity)-(dist[b]??Infinity))[0];if(dist[here]===undefined)break;todo.delete(here);if(here===to)return {minutes:dist[here],legs:routes[here]};
  for(const[a,b,n]of EDGES){const next=a===here?b:b===here?a:null;if(next&&todo.has(next)&&edgeOpen(s,here,next)&&dist[here]+n<(dist[next]??Infinity)){dist[next]=dist[here]+n;routes[next]=[...routes[here],{from:here,to:next,minutes:n}];}}
 }return null;
}
export const COMMUNITY_NPCS={
 sabela:{name:'Sabela',race:'humano',origin:'ervas',trait:'persistente',talent:'alquimia',gift:'latente',text:'Sabela ajeita as cobertas dos canteiros. Quer escolher o que plantar sem perder acesso à água; adora sabores novos, mas não arrisca toda a safra por uma experiência.',routine:'Horta 07–12 e 15–18.',wants:'Cultivar com autonomia e abastecimento previsível.'},
 vessa:{name:'Vessa',race:'kobold',origin:'artesao',trait:'observador',talent:'arcanismo',gift:'latente',text:'Vessa explica as coisas com desenhos e medidas. Quer que seu projeto seja levado a sério, embora às vezes complique uma solução que poderia ser simples.',routine:'Canais 07–12; oficina 14–17.',wants:'Dar à distribuição de água uma solução que os moradores consigam manter.'},
 tule:{name:'Tule',race:'leshy',origin:'ervas',trait:'observador',talent:'alquimia',gift:'latente',text:'Tule separa bandagens sem fazer alarde. Quer cuidar com consentimento e aprender sobre corpos diferentes do seu. “Minha folha não autoriza ninguém a me pôr num vaso.”',routine:'Cuidados 08–12 e 14–17; horta 17–18.',wants:'Cuidar das pessoas sem decidir sua vida por elas.'},
 nara:{name:'Nara',race:'halfling',origin:'viajante',trait:'sociavel',talent:'exploracao',gift:'latente',text:'Nara testa uma sequência de notas e escuta a resposta do lugar. Quer acolher iniciantes no espetáculo e receber por seu trabalho; simpatia não paga todo o ensaio.',routine:'Pátio 10–13; praça 13–18; taverna 18–21, salvo apresentação combinada.',wants:'Apresentar sua composição inteira e manter espaço para quem está começando.'}
};
export const NPC_RACES={...RACES,kobold:'Kobold',leshy:'Leshy',halfling:'Halfling'};
export function communityPlace(id,t,music){
 if(id==='nara'&&music?.plan&&['planned','playing'].includes(music.stage)&&t>=music.at&&t<music.end)return music.plan==='praca'?'praca':'patio';
 const h=(t%1440)/60;
 if(id==='sabela')return h>=7&&h<12||h>=15&&h<18?'horta':'moradia';
 if(id==='vessa')return h>=7&&h<12?'canais':h>=14&&h<17?'oficina':'moradia';
 if(id==='tule')return h>=8&&h<12||h>=14&&h<17?'casa_cuidados':h>=17&&h<18?'horta':'moradia';
 if(id==='nara')return h>=10&&h<13?'patio':h>=13&&h<18?'praca':h>=18&&h<21?'taverna':'moradia';
 return npcPlace(id,t);
}
