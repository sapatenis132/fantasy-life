import {catalog as previousCatalog} from '../../etapa_1_5/src/content.mjs';
import {PLACES,EDGES,COMMUNITY_NPCS} from './world.mjs';
const all=(...c)=>({all:c}),any=(...c)=>({any:c}),not=c=>({not:c}),f=(flag,is=true)=>({flag,is}),at=p=>f(`at_${p}`),has=(item,min=1)=>({item,min}),knows=fact=>({knows:{who:'player',fact}}),who=id=>({person:id,alive:true,local:true});
const add=(stat,amount)=>({op:'add',stat,amount}),mark=(id,value=true)=>({op:'flag',id,value}),item=(id,amount)=>({op:'item',id,amount}),learn=(fact,who='player')=>({op:'learn',who,fact});
const result=(id,text,effects=[],when)=>({id,text,effects,weight:1,...(when?{when}:{})});
function option(id,label,minutes,text,effects=[],extra={}){return {id,label,intent:label,hint:'Tempo e recursos são gastos ao confirmar.',blockedReason:'Consulte a informação ou o preparo indicado.',cost:{money:0,days:minutes},effects:[],outcomes:[result('feito',text,effects)],...extra};}
function action(id,title,text,options,requires,extra={}){return {id,version:1,kind:'action',family:id,domain:'varzeas',title,text,repeat:{max:100000,cooldown:0},options,...(requires?{requires}:{}),...extra};}
const fit=all({stat:'need:food',op:'gte',value:10},{stat:'need:energy',op:'gte',value:12});
const c=JSON.parse(JSON.stringify(previousCatalog));c.version=3;
const push=(...d)=>c.decisions.push(...d);
for(const[a,b,n]of EDGES.filter(([a,b])=>!c.decisions.some(d=>d.id===`ir_${a}_${b}`)))for(const[from,to]of[[a,b],[b,a]]){
 const gate=[from,to].sort().join(':')==='canais:oficina'?any(not(f('canal_desviado')),f('passarela_canais')):null;
 push(action(`ir_${from}_${to}`,`Ir a ${PLACES[to].name}`,'Percorrer um trecho do vale.',[option('andar','Seguir pelo caminho',n,`Você chegou a ${PLACES[to].name}.`,[{op:'move',who:'player',to}],{travel:true})],gate?all(at(from),gate):at(from)));
}

// Conversas são fontes individuais. Uma pessoa não aprende o que foi dito a outra.
for(const[id,n]of Object.entries(COMMUNITY_NPCS)){
 const opts=[option('conhecer','Conhecer sua rotina',15,`${n.name} fala do trabalho e de onde costuma estar. ${n.wants}`,[learn(`contato_${id}`),learn(`rotina_${id}`),add(`trust:${id}:player`,3)],{requires:not(knows(`rotina_${id}`)),social:id})];
 if(id==='sabela')opts.push(
  option('agua','Ouvir o pedido de Sabela',15,'“Recebo menos água do que está marcado. Aceito turnos menores, se a distribuição for combinada com Vessa. Só não me peça para perder a horta em silêncio.”',[learn('agua_sabela'),learn('contato_sabela')],{requires:not(knows('agua_sabela')),noticeWater:true}),
  option('retorno','Contar o que fez nos canais',15,'Sabela escuta sua explicação e combina um serviço de colheita para quando você quiser trabalhar. Ela paga quatro moedas pela ajuda já prestada.',[mark('agua_recompensa'),add('money',4),learn('trabalho_horta'),learn('contato_sabela')],{requires:all(f('agua_resolvida'),not(f('agua_recompensa')),f('agua_intervencao_player')),reportWater:'sabela'}));
 if(id==='vessa')opts.push(
  option('agua','Conferir as anotações de Vessa',15,'Vessa mostra as marcas de nível. “A peça perde pressão e há água escapando pelo desvio. Aceito reduzir os turnos se Sabela concordar; reparar exige sustentar a comporta.”',[learn('agua_vessa'),learn('agua_nivel'),learn('contato_vessa')],{requires:not(knows('agua_vessa')),noticeWater:true}),
  option('calco','Aprender o Calço invisível com Vessa',45,'Você prepara o diagrama e sustenta uma peça leve sob supervisão. O Calço invisível pode segurar os encaixes críticos de um reparo; não levanta o rio inteiro.',[mark('tecnica_calco'),learn('contato_vessa')],{requires:all(not(f('tecnica_calco')),f('janela_vessa_45')),completionRequires:who('vessa'),practice:{skill:'arcanismo',base:6},detail:'Aula gratuita · 45 min. Aprende uma aplicação concreta e recebe 6 de prática arcana.',technique:'calco'}),
  option('retorno','Explicar a solução adotada',10,'Vessa acompanha a explicação e anota apenas a solução que você descreveu.',[learn('contato_vessa')],{requires:all(f('agua_resolvida'),not(knows('agua_contada_vessa'))),reportWater:'vessa'}));
 if(id==='tule')opts.push(
  option('repouso','Perguntar pelo horário de repouso',15,'“Entre dezoito e dezenove, peço silêncio. Um ensaio curto ainda atrapalha um pouco; na praça o som quase não chega. Depois das dezenove, um espetáculo normal funciona. Pode levar minha proposta a Nara.”',[learn('pedido_tule'),learn('contato_tule')],{requires:not(knows('pedido_tule'))}),
  option('retorno','Contar o acordo com Nara',10,'Tule escuta o plano que você combinou com Nara. Agora conhece a decisão e sua participação nela.',[learn('contato_tule')],{requires:all(f('palco_planejado'),not(knows('palco_contado_tule'))),reportMusic:'tule'}));
 if(id==='nara')opts.push(
  option('musica','Ouvir a proposta de apresentação',20,'“Posso tocar a peça inteira amanhã: às dezoito no pátio, ou às dezenove se combinarmos. Na praça dá para tocar às dezoito, mas o movimento engole parte do som. Uma sessão curta paga menos; não é a mesma apresentação.”',[learn('pedido_nara'),learn('contato_nara')],{requires:not(knows('pedido_nara')),noticeMusic:true}),
  option('resumir','Encontrar um interesse comum',15,'Você apresenta o pedido de repouso sem falar em nome dos pacientes. Nara quer tocar e ser paga; Tule quer preservar uma hora de silêncio. A proposta depois das dezenove atende aos dois interesses.',[mark('tecnica_ponte'),add('trust:nara:player',2)],{requires:all(knows('pedido_nara'),knows('pedido_tule'),not(f('tecnica_ponte'))),technique:'ponte',detail:'Aprende Ponte de conversa ao ouvir interesses reais, sem teste aleatório para convencer alguém.'}));
 push(action(`conversar_${id}`,`Conversar com ${n.name}`,n.text,opts,who(id),{participants:[{id,alive:true,local:true}]}));
}

push(action('aprender_apoio','Uma técnica de oficina','Maíra mostra como preparar um apoio, liberar as mãos e trabalhar sem segurar a peça pelo lado perigoso.',[
 option('aprender','Aprender Mãos livres com Maíra',45,'O apoio segura uma pequena carga enquanto você trabalha. Você aprendeu Mãos livres: pode sustentar a comporta com ferramentas e preparar um reparo seguro.',[mark('tecnica_maos_livres')],{requires:all(not(f('tecnica_maos_livres')),f('janela_maira_45')),completionRequires:who('maira'),practice:{skill:'oficio',base:6},technique:'maos_livres',detail:'Aula gratuita · 45 min. A técnica permite reparar a comporta com um kit, mesmo antes de atingir domínio.'})
],all(who('maira'),at('oficina'),not(f('tecnica_maos_livres'))),{participants:[{id:'maira',alive:true,local:true}]}));
push(action('estudar_calco','Uma aplicação do livro','Um diagrama descreve como fixar por instantes a posição de uma peça. O teste é pequeno e pode ser feito com segurança.',[
 option('aprender','Estudar e praticar o Calço invisível',60,'Você refaz o diagrama até sustentar uma peça leve. O Calço invisível está disponível para o reparo dos canais.',[mark('tecnica_calco')],{requires:all(has('grimorio'),not(f('tecnica_calco'))),completionRequires:all(at('casa'),has('grimorio')),practice:{skill:'arcanismo',base:6},technique:'calco'})
],all(at('casa'),f('agua_conhecida'),not(f('tecnica_calco')))));
push(action('recuperar_foco','Recuperar a concentração','Uma pausa num lugar seguro recupera um ponto de Foco. Isso não recupera comida, energia ou saúde.',[
 option('respirar','Concentrar-se por dez minutos',10,'Você reorganiza o pensamento e recupera um ponto de Foco.',[],{refocus:true})
],all(f('tecnica_calco'),not(f('foco_cheio')),any(at('casa'),at('casa_cuidados')))));

const waterActive=all(at('canais'),not(f('agua_resolvida')));
push(action('agua_investigar','Examinar a distribuição de água','Você pode verificar medidas, pressão e caminho da água. Investigar não cria contrato. Depois de duas jornadas locais, os usuários adotarão racionamento se nada mudar; ainda será possível rever a solução.',[
 option('nivel','Comparar as marcas de nível',15,'A marca de chegada fica abaixo do registro no quadro. A diferença é real, mesmo quando ninguém mexe no turno.',[learn('agua_nivel')],{requires:not(knows('agua_nivel')),noticeWater:true}),
 option('pressao','Ouvir a comporta sob pressão',10,'Quando a carga aumenta, a peça empena e deixa a água escapar. O som mostra o instante em que é preciso sustentar o encaixe.',[learn('agua_pressao')],{requires:not(knows('agua_pressao')),noticeWater:true}),
 option('desvio','Seguir o trecho úmido',20,'A água escorre por uma abertura para fora do canal útil. Você confirma o vazamento, sem concluir que alguém o provocou.',[learn('agua_desvio')],{requires:not(knows('agua_desvio')),noticeWater:true})
],waterActive));
const diagnosis=any(all(knows('agua_nivel'),knows('agua_pressao')),all(knows('agua_pressao'),knows('agua_desvio')),all(knows('agua_nivel'),knows('agua_desvio')));
push(action('agua_solucao','Escolher uma solução para os canais','Reparo preserva o fluxo. Turnos menores dividem a perda. Um desvio salva a horta agora, mas ocupa o caminho direto da oficina. Você pode deixar o assunto com os moradores e voltar depois.',[
 option('reparar','Reparar com um apoio de oficina',60,'Você monta o apoio, firma a peça e fecha o vazamento. A água volta aos canteiros, e o caminho continua livre.',[add('need:energy',-6)],{requires:all(fit,diagnosis,f('tecnica_maos_livres'),has('kit_ferramentas')),completionRequires:all(at('canais'),has('kit_ferramentas')),waterEnding:'reparo',practice:{skill:'oficio',base:6},detail:'Mãos livres + kit. Não consome o kit. Restaura o fluxo e preserva o caminho.'}),
 option('calco','Sustentar os encaixes com Calço invisível',45,'O preparo ocupa a maior parte do trabalho; o Calço segura os três encaixes finais. Você fecha o vazamento sem precisar de um kit.',[add('need:energy',-3)],{requires:all(fit,diagnosis,f('tecnica_calco'),f('foco_disponivel')),completionRequires:all(at('canais'),f('foco_disponivel')),waterEnding:'reparo',focusCost:1,practice:{skill:'arcanismo',base:6},detail:'1 Foco. Mesmo fluxo do reparo; usa magia para sustentar os encaixes, sem ferramenta comprada.'}),
 option('turnos','Firmar turnos menores com os dois usuários',30,'Com as permissões de Sabela e Vessa, você registra uma distribuição menor e previsível. A horta continua produzindo menos; o caminho fica livre.',[],{requires:all(knows('agua_sabela'),knows('agua_vessa'),{person:'sabela',alive:true},{person:'vessa',alive:true}),completionRequires:all(at('canais'),{person:'sabela',alive:true},{person:'vessa',alive:true}),waterEnding:'turnos',detail:'Sem custo em moedas ou dom. Exige ouvir e obter a concordância de Sabela e Vessa. Produção reduzida.'}),
 option('desviar','Abrir um desvio temporário até a horta',75,'Com as ferramentas do próprio canal, você redireciona parte da água. A horta recebe água; o caminho direto da oficina fica ocupado. A volta pela praça e pela horta continua aberta.',[add('need:energy',-8)],{requires:all(fit,diagnosis),completionRequires:at('canais'),waterEnding:'desvio',detail:'Sem compra ou técnica obrigatória. Ocupa a ligação oficina–canais; preserva a rota alternativa.'})
],all(waterActive,f('agua_conhecida'))));
push(action('agua_rever','Rever o racionamento','Os usuários adotaram uma distribuição reduzida. Ainda é possível voltar ao problema; ninguém lhe cobra uma promessa que você não fez.',[
 option('retomar','Retomar a inspeção',10,'Você confere o que mudou e decide procurar outra solução. O racionamento continua até que um novo trabalho seja concluído.',[],{reopenWater:true})
],all(at('canais'),f('agua_racionamento'))));
push(action('passarela_canais','Uma passagem sobre o desvio','O canal temporário ocupa o caminho. Uma passarela exige trabalho e uma corda; a rota pela praça continua gratuita.',[
 option('montar','Montar uma passarela com corda',60,'Você fixa os apoios e deixa a corda na passagem. O desvio continua levando água; a ligação com a oficina pode ser usada outra vez.',[item('corda',-1),mark('passarela_canais')],{requires:all(fit,has('corda')),completionRequires:all(at('canais'),has('corda'))})
],all(at('canais'),f('canal_desviado'),not(f('passarela_canais')))));
push(action('horta_servico','Colher e preparar provisões','Sabela combina o serviço antecipadamente: você pode trabalhar mesmo se ela precisar sair. O pagamento depende da produção que a solução dos canais permite.',[
 option('colher','Dedicar uma hora e meia à colheita',90,'Você prepara uma provisão e recebe a parte combinada.',[],{requires:fit,effects:[item('racao',1),add('need:energy',-6)],resolution:'first',outcomes:[
  result('fluxo','O fluxo estável permite colher variedade: uma provisão e quatro moedas.',[add('money',4)],f('agua_reparo')),
  result('desvio','O desvio mantém boa parte da produção: uma provisão e três moedas.',[add('money',3)],f('canal_desviado')),
  result('reduzido','A distribuição menor rende uma provisão e duas moedas.',[add('money',2)])
 ],detail:'1 provisão + 2–4 moedas. Sem XP por repetir a mesma tarefa; disponível uma vez por jornada.'})
],all(at('horta'),f('agua_resolvida'),knows('trabalho_horta')),{repeat:{max:100000,cooldown:1440}}));

push(action('palco_planejar','Uma apresentação e uma hora de repouso','Nara organiza para amanhã. Você pode ajudar a mudar o local, reduzir a sessão ou levar um acordo de horário. Só há compromisso de participar se você escolher ajudar na apresentação depois.',[
 option('praca','Preparar o palco na praça, às 18h',45,'Você ajuda Nara a adaptar o palco à praça. Amanhã, às dezoito, o repertório inteiro terá lugar ali; o som da rua engolirá algumas notas. Os cuidados ficam longe do ruído.',[add('need:energy',-4)],{requires:all(f('janela_nara_45')),completionRequires:who('nara'),musicPlan:'praca',detail:'45 min de preparo, sem moedas. Amanhã 18–19h, na praça. Repertório completo; lugar mais movimentado.'}),
 option('curta','Combinar uma sessão curta no pátio, às 18h',20,'Nara guarda a parte principal da composição e combina meia hora no pátio amanhã. O cachê de apoio será menor; ainda haverá algum som durante o repouso.',[],{musicPlan:'curta',detail:'Amanhã 18–18h30, no pátio. Repertório reduzido, apoio paga 3 moedas; interfere em parte do repouso.'}),
 option('acordo','Combinar o espetáculo depois do repouso, às 19h',30,'Você apresenta as permissões que ouviu e ajuda Nara a reorganizar os horários. Amanhã o pátio recebe a composição inteira depois do repouso. As três moedas pagam material e remarcação.',[],{cost:{money:3,days:30},requires:all(f('tecnica_ponte'),knows('pedido_tule'),{person:'tule',alive:true}),completionRequires:all(who('nara'),{person:'tule',alive:true}),musicPlan:'acordo',detail:'Ponte de conversa + 3 moedas. Amanhã 19–20h, no pátio. Repertório completo e repouso preservado.'})
],all(who('nara'),knows('pedido_nara'),not(f('palco_planejado'))),{participants:[{id:'nara',alive:true,local:true}]}));
push(action('palco_ajudar','Fazer parte da apresentação','Nara está tocando. Você pode ajudar a receber as pessoas e organizar os intervalos, ou apenas ouvir. O pagamento é por um serviço, uma única vez.',[
 option('apoio','Ajudar durante vinte minutos',20,'Você organiza a chegada e cuida do intervalo combinado.',[],{requires:all(f('janela_show_20'),not(f('palco_apoio_pago'))),completionRequires:who('nara'),effects:[mark('palco_apoio_pago'),learn('palco_participacao','nara')],resolution:'first',outcomes:[
  result('curta','A sessão curta termina com aplausos. Nara paga três moedas pelo apoio.',[add('money',3),add('trust:nara:player',4)],f('palco_curta')),
  result('inteira','A composição ganha seu último acorde. Nara paga seis moedas pelo apoio.',[add('money',6),add('trust:nara:player',4)])
 ],detail:'20 min. Recebe 3 moedas na sessão curta ou 6 no repertório completo; não repete pagamento.'}),
 option('ouvir','Ouvir uma parte sem assumir serviço',10,'Você acompanha a música sem precisar transformá-la em trabalho.',[add('need:mood',8)],{requires:all(not(knows('palco_ouvido')),f('janela_show_10')),completionRequires:who('nara'),effects:[learn('palco_ouvido')],outcomes:[result('feito','Você acompanha a música sem precisar transformá-la em trabalho.',[add('need:mood',8)])]})
],all(who('nara'),f('palco_em_curso')),{participants:[{id:'nara',alive:true,local:true}]}));
export const catalog=c;
