import {COMMUNITY_NPCS,communityPlace} from './world.mjs';
const note=(s,type,text)=>s.history.push({day:s.day,type,text});
const learn=(s,who,fact)=>{(s.knowledge[who]??={})[fact]=true;};
const waterNames={reparo:'reparo da comporta',turnos:'turnos menores combinados',desvio:'desvio temporário',racionamento:'racionamento adotado pelos usuários'};
const plans={praca:{place:'praca',hour:18,duration:60,label:'Praça · repertório completo'},curta:{place:'patio',hour:18,duration:30,label:'Pátio · sessão curta'},acordo:{place:'patio',hour:19,duration:60,label:'Pátio · depois do repouso'}};
export function createCommunity(){return {version:1,focus:2,water:{discoveredAt:null,dueAt:null,ending:null,provisional:null},music:{known:false,plan:null,at:null,end:null,stage:'latent'}};}
export function communityNPCs(){return Object.fromEntries(Object.entries(COMMUNITY_NPCS).map(([id,n])=>[id,{name:n.name,alive:true,location:'moradia',identity:{id,name:n.name,race:n.race,origin:n.origin,trait:n.trait,talent:n.talent,gift:n.gift}}]));}
export function validateCommunity(s,check){
 const c=s.life.community,w=c?.water,m=c?.music;
 const int=n=>Number.isSafeInteger(n)&&n>=0;
 check(c?.version===1&&int(c.focus)&&c.focus<=2,'Dados de concentração inválidos.');
 check(w&&[null,...Object.keys(waterNames)].includes(w.ending)&&[null,'racionamento'].includes(w.provisional),'Distribuição de água inválida.');
 check(w.discoveredAt===null?w.dueAt===null&&w.ending===null&&w.provisional===null:int(w.discoveredAt)&&w.discoveredAt<=s.day&&(w.dueAt===null||int(w.dueAt)&&w.dueAt>w.discoveredAt),'Prazo dos canais inválido.');
 check(m&&typeof m.known==='boolean'&&['latent','known','planned','playing','finished','cancelled'].includes(m.stage),'Estado da apresentação inválido.');
 check(m.plan===null?m.at===null&&m.end===null&&['latent','known'].includes(m.stage)&&m.known===(m.stage==='known'):Object.hasOwn(plans,m.plan)&&m.known&&int(m.at)&&m.end===m.at+plans[m.plan].duration&&['planned','playing','finished','cancelled'].includes(m.stage),'Horário da apresentação inválido.');
 check(m.stage!=='planned'||s.day<m.at,'Apresentação planejada com horário já passado.');
 check(m.stage!=='playing'||s.day>=m.at&&s.day<m.end,'Apresentação em curso fora do horário.');
 check(m.stage!=='finished'||s.day>=m.end,'Apresentação encerrada antes do horário.');
 const endingFlags={agua_reparo:'reparo',agua_turnos:'turnos',canal_desviado:'desvio',agua_racionamento:'racionamento'};
 check(Object.entries(endingFlags).every(([key,value])=>!!s.flags[key]===(w.ending===value))&&!!s.flags.agua_resolvida===!!w.ending,'Consequência dos canais inconsistente.');
 check(!!s.flags.agua_conhecida===(w.discoveredAt!==null)&&!!s.flags.palco_planejado===(m.plan!==null),'Descoberta ou planejamento inconsistente.');
 check(!!s.flags.foco_disponivel===(c.focus>0)&&!!s.flags.foco_cheio===(c.focus===2),'Reserva de Foco inconsistente.');
}
function noticeWater(s){const w=s.life.community.water;if(w.discoveredAt===null){w.discoveredAt=s.day;w.dueAt=(Math.floor(s.day/1440)+2)*1440+1080;}}
function futurePlace(s,id,t){return communityPlace(id,t,s.life.community.music);}
function availableWindow(s,id,minutes){return !!s.npcs[id]?.alive&&s.npcs[id].location===s.location&&futurePlace(s,id,s.day+minutes)===s.location;}
export function participantWindowReason(s,d,o){
 if(d?.domain!=='varzeas'||!o?.cost.days)return null;
 for(const p of d.participants||[])if(p.local&&s.npcs[p.id]?.alive&&!availableWindow(s,p.id,o.cost.days))return `${s.npcs[p.id].name} sairá deste lugar antes de a ação terminar. Encontre a pessoa no próximo local ou horário; nenhum custo foi cobrado.`;
 return null;
}
export function settleCommunity(s){
 const c=s.life.community,w=c.water,m=c.music;
 if(w.dueAt!==null&&s.day>=w.dueAt&&w.ending===null)w.ending='racionamento';
 if(m.plan&&['planned','playing'].includes(m.stage)){
  if(!s.npcs.nara?.alive)m.stage='cancelled';
  else if(s.day>=m.end)m.stage='finished';
  else if(s.day>=m.at)m.stage='playing';
 }
 for(const id of Object.keys(COMMUNITY_NPCS))if(s.npcs[id]?.alive)s.npcs[id].location=futurePlace(s,id,s.day);
 s.flags.agua_conhecida=w.discoveredAt!==null;s.flags.agua_resolvida=w.ending!==null;
 for(const[key,value]of Object.entries({agua_reparo:'reparo',agua_turnos:'turnos',canal_desviado:'desvio',agua_racionamento:'racionamento'}))s.flags[key]=w.ending===value;
 s.flags.palco_planejado=m.plan!==null;s.flags.palco_em_curso=m.stage==='playing';s.flags.palco_curta=m.plan==='curta';
 s.flags.foco_disponivel=c.focus>0;s.flags.foco_cheio=c.focus===2;
 for(const id of ['maira','vessa','nara'])s.flags[`janela_${id}_45`]=availableWindow(s,id,45);
 s.flags.janela_show_20=m.stage==='playing'&&s.day+20<m.end;
 s.flags.janela_show_10=m.stage==='playing'&&s.day+10<m.end;
 // Só a presença cria testemunho. Resolver em outro lugar não injeta notícia no diário.
 if(w.discoveredAt!==null&&w.ending&&['horta','canais'].includes(s.location)&&!s.knowledge.player?.[`agua_vista_${w.ending}`]){
  learn(s,'player',`agua_vista_${w.ending}`);
  note(s,'witness',`Você confere a distribuição atual: ${waterNames[w.ending]}.`);
 }
 if(m.stage==='playing'&&s.location===plans[m.plan].place&&!s.knowledge.player?.palco_presenciado){
  learn(s,'player','palco_presenciado');note(s,'witness','Nara está se apresentando no local e no horário combinados. Você chegou a tempo de acompanhar.');
 }
 if(['finished','cancelled'].includes(m.stage)&&s.npcs.nara?.alive&&s.npcs.nara.location===s.location&&!s.knowledge.player?.palco_desfecho){
  learn(s,'player','palco_desfecho');note(s,'witness','Nara conta que a apresentação terminou. Você pode seguir outra atividade sem dever presença ou serviço.');
 }
}
export function communityBoundary(s){
 const {water:w,music:m}=s.life.community;
 return Math.min(w.ending===null&&w.dueAt!==null&&w.dueAt>s.day?w.dueAt:Infinity,m.stage==='planned'?m.at:m.stage==='playing'?m.end:Infinity);
}
export function afterCommunityChoice(s,{option:o}){
 const c=s.life.community,w=c.water,m=c.music;
 if(o.noticeWater)noticeWater(s);
 if(o.noticeMusic){m.known=true;if(m.stage==='latent')m.stage='known';}
 if(o.focusCost)c.focus-=o.focusCost;
 if(o.refocus)c.focus=Math.min(2,c.focus+1);
 if(o.waterEnding){w.ending=o.waterEnding;w.provisional=null;s.flags.agua_intervencao_player=true;learn(s,'player',`agua_vista_${w.ending}`);}
 if(o.reopenWater){w.ending=null;w.provisional='racionamento';w.dueAt=null;}
 if(o.reportWater){const who=o.reportWater;learn(s,who,`agua_solucao_${w.ending}`);learn(s,'player',`agua_contada_${who}`);}
 if(o.musicPlan){
  const p=plans[o.musicPlan];m.plan=o.musicPlan;m.stage='planned';m.known=true;m.at=(Math.floor(s.day/1440)+1)*1440+p.hour*60;m.end=m.at+p.duration;
  learn(s,'nara',`palco_${m.plan}`);learn(s,'nara','palco_organizado_player');
 }
 if(o.reportMusic){learn(s,o.reportMusic,`palco_${m.plan}`);learn(s,'player',`palco_contado_${o.reportMusic}`);}
}
export function communityScene(s){
 const {water:w,music:m}=s.life.community;
 let text='';
 if(['horta','canais'].includes(s.location)){
  const actual=w.ending||w.provisional;
  text=({reparo:'A comporta segura a pressão. Os canteiros recebem um fluxo regular, e a passagem da oficina está livre.',turnos:'O quadro divide turnos menores entre os usuários. A produção diminuiu, mas o caminho continua livre.',desvio:s.flags.passarela_canais?'Uma passarela cruza o desvio que leva água à horta. A ligação da oficina voltou a abrir.':'O canal temporário leva água à horta e ocupa a ligação direta com a oficina. O caminho pela praça continua aberto.',racionamento:'Os usuários adotaram racionamento. Há menos produção, mas a horta continua funcionando; a distribuição pode ser revista.'})[actual]||'A água chega abaixo do esperado. O rangido da comporta acompanha cada aumento de pressão.';
 }
 if(m.stage==='playing'&&s.location===plans[m.plan].place)text+=(text?'\n':'')+(m.plan==='curta'?'Nara toca uma sessão curta; parte da composição ficou guardada.':'Nara apresenta a composição inteira. Há lugar para ouvir ou ajudar no intervalo.');
 if(s.location==='casa_cuidados'&&m.stage==='playing')text+=(text?'\n':'')+(m.plan==='curta'?'O som do pátio alcança parte do horário de repouso.':m.plan==='praca'?'O som da praça chega baixo. As camas permanecem num canto tranquilo.':'O repouso das dezoito terminou antes de a música começar.');
 return text?'\n\n'+text:'';
}
export function communityView(s){
 const c=s.life.community,w=c.water,m=c.music;
 const seen=!!m.plan&&(s.knowledge.player?.palco_presenciado||s.knowledge.player?.palco_desfecho);
 return {
  focus:s.flags.tecnica_calco?{value:c.focus,max:2}:null,
  techniques:[['tecnica_maos_livres','Mãos livres','Apoia peças para reparar a comporta com kit.'],['tecnica_calco','Calço invisível','Sustenta os encaixes críticos do reparo; custa 1 Foco.'],['tecnica_ponte','Ponte de conversa','Permite propor um acordo após ouvir interesses e permissões.']].filter(([flag])=>s.flags[flag]).map(([,name,description])=>({name,description})),
  water:{known:w.discoveredAt!==null,ending:w.ending&&s.knowledge.player?.[`agua_vista_${w.ending}`]?w.ending:null,dueAt:w.ending===null?w.dueAt:null},
  music:{known:m.known,plan:m.plan,at:m.at,end:m.end,place:m.plan?plans[m.plan].place:null,label:m.plan?plans[m.plan].label:null,status:m.plan?(s.day<m.at?'Combinada':m.stage==='playing'&&s.location===plans[m.plan].place?'Em apresentação':seen&&s.day>=m.end?'Encerrada':'Horário combinado em curso ou já passado; confirme no local ou com Nara.'):null}
 };
}
