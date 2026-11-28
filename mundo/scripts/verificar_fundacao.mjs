import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve, dirname} from 'node:path';
import {PLACES, EDGES, SKILLS} from '../../etapa_1_5/src/world.mjs';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const read=p=>readFileSync(resolve(root,p));
const json=p=>JSON.parse(read(p).toString('utf8'));
const manifest=json('mundo/FUNDACAO_ATUAL_1_0.json');
const peoples=json('mundo/POVOS_EXPANSAO.json');
const sha=b=>createHash('sha256').update(b).digest('hex');
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const unique=a=>new Set(a).size===a.length;

// Verifica integridade e relações documentais; não executa os sistemas propostos.
export function validate(data, reader=read){
 const errors=[], checks=[];
 const check=(name,condition)=>{checks.push(name);if(!condition)errors.push(name);};
 const text=p=>reader(p).toString('utf8');
 check('escopo: blocos 3–6 em design e bloco 7 adiado',same(data.roadmap,[3,4,5,6,7].map(block=>({block,status:block===7?'deferred_by_author':'developed_design'}))));
 check('sem história nova ou versão jogável anunciada',data.historyScope.newHistory===false&&data.runtimeVersionUnchanged==='0.6.0'&&data.status==='design_not_runtime_content');
 check('base de preservação explícita',data.baselineCommit==='0b2dbb1f67bd9f9d6e7bd94f04d86a3ca5550304'&&data.protectedFiles.length===99);
 const frozenFailures=data.protectedFiles.filter(f=>sha(reader(f.path))!==f.sha256);
 check('99 arquivos anteriores idênticos à base',frozenFailures.length===0);
 for(const f of frozenFailures)errors.push(`modificado: ${f.path}`);
 check('lendas, build e dados de povos incluídos na preservação',['mundo/LENDAS_E_MEMORIAS.md','mundo/TERASTERA.md','docs/index.html','mundo/POVOS_EXPANSAO.json','mundo/POVOS_PATHFINDER_REFERENCIA.json'].every(p=>data.protectedFiles.some(f=>f.path===p)));
 check('build publicado 0.6.0 preservado',sha(reader('docs/index.html'))==='25002a180c61a29eff3d57c26d61eefee82df81e19d6f00cfc9f039329cf799e');
 for(const d of data.documents)check(`documento: ${d.file}`,text(d.file).startsWith(`# ${d.heading}\n`));
 const magic=text(data.documents[0].file), kingdoms=text(data.documents[1].file), nature=text(data.documents[2].file), region=text(data.documents[3].file);
 const skills=Object.values(data.progression.groups).flat();
 check('18 disciplinas únicas em seis grupos',skills.length===18&&unique(skills)&&Object.keys(data.progression.groups).length===6);
 check('habilidades publicadas conservadas',same(Object.keys(SKILLS).sort(),[...data.progression.publishedSkills].sort())&&data.progression.resetPublishedValues===false&&data.progression.futureAliases.esgrima==='armas.esgrima');
 check('potencial latente é estado, não poder extra',data.latentPotentialIsAdditionalGift===false&&data.gifts.length===8&&unique(data.gifts));
 check('24 efeitos únicos e 6 por tradição',data.spells.length===24&&unique(data.spells.map(s=>s.id))&&['arcana','devocional','oculta','natural'].every(t=>data.spells.filter(s=>s.tradition===t).length===6));
 const spellIds=[...magic.matchAll(/^\| ([a-z]{2}_[a-z]+) \|/gm)].map(m=>m[1]);
 check('IDs e nomes dos efeitos iguais no documento e manifesto',same(spellIds,data.spells.map(s=>s.id))&&data.spells.every(s=>magic.includes(s.name)&&['A','F'].includes(s.cost)));
 for(const [key,n] of [['rituals',6],['talents',12],['traits',8],['gifts',8]])check(`${key}: cobertura documental`,data[key].length===n&&unique(data[key])&&data[key].every(name=>magic.includes(name)));
 check('cinco reinos com referências válidas',data.realms.length===5&&unique(data.realms.map(r=>r.id))&&data.realms.every(r=>kingdoms.includes(`## ${r.reference.heading}\n`)));
 check('Lorick e RegalisFundios sem interior jogável',data.realms.filter(r=>['lorick','regalis'].includes(r.id)).every(r=>r.interiorPlayable===false));
 check('localização de Ponteclara identificada como expansão',data.region.country==='Shasmoe'&&data.region.placementStatus==='assistant_working_expansion'&&region.includes('Decisão de trabalho desta expansão'));
 check('12 lugares publicados sem substituição',same(Object.keys(PLACES).sort(),[...data.region.existingPlaces].sort()));
 const added=data.region.proposedPlaces.map(p=>p.id), all=[...data.region.existingPlaces,...added];
 check('seis lugares novos sem colisão',added.length===6&&unique(all)&&added.every(id=>region.includes('`'+id+'`')));
 const edges=[...EDGES,...data.region.proposedEdges];
 check('arestas propostas com destino e duração válidos',data.region.proposedEdges.every(([a,b,n])=>a!==b&&all.includes(a)&&all.includes(b)&&Number.isInteger(n)&&n>0));
 const reachable=new Set(['praca']);
 for(let i=0;i<all.length;i++)for(const[a,b]of edges){if(reachable.has(a))reachable.add(b);if(reachable.has(b))reachable.add(a);}
 check('18 lugares conectados topologicamente, sem abrir requisitos de jogo',all.length===18&&all.every(p=>reachable.has(p)));
 const residents=data.region.residents;
 check('dez fichas residentes, cinco preservadas e cinco propostas',residents.length===10&&unique(residents.map(p=>p.id))&&residents.filter(p=>p.status==='proposed').length===5&&same(residents.filter(p=>p.status!=='proposed').map(p=>p.id).sort(),['breno','iria','maira','mercador','nilo']));
 check('Iria e Nilo permanecem mutuamente exclusivos',same(data.region.mutuallyExclusiveResidents,[['iria','nilo']]));
 check('visita rara reaproveita identidade existente e é opcional',data.region.optionalVisitors.length===1&&data.region.optionalVisitors.every(v=>peoples.anchorCharacters.some(a=>a.id===v.anchorId&&a.name===v.name)&&v.createsNewPerson===false&&v.requiredForProgress===false));
 const situations=data.region.situations, known=new Set(residents.map(p=>p.id));
 check('12 situações: duas publicadas, dez propostas',situations.length===12&&unique(situations.map(s=>s.id))&&situations.filter(s=>s.status==='existing').length===2&&situations.filter(s=>s.status==='proposed').length===10&&data.region.knowledgePolicy==='source_specific_not_shared_automatically');
 for(const s of situations){
  check(`${s.id}: seção correspondente`,region.includes(`### ${s.reference.heading}\n`));
  check(`${s.id}: três abordagens e consequências distintas`,s.approaches.length>=3&&unique(s.approaches)&&s.distinctConsequences.length>=3&&unique(s.distinctConsequences));
  check(`${s.id}: fontes e participantes referenciados`,s.clueSources.length>=3&&unique(s.clueSources)&&s.potentialSources.length>0&&s.potentialSources.every(p=>known.has(p))&&typeof s.pressure==='string'&&s.pressure.length>0);
 }
 check('quatro finais sem núcleo obrigatório para progredir',same(data.region.millEndings,['reparar','libertar','extrair','renovar'])&&data.region.requiresMillCoreForOtherProgress===false);
 const content=text('etapa_1_5/src/content.mjs');
 check('finais correspondem às opções publicadas',data.region.millEndings.every(id=>content.includes(`option('${id}'`)));
 check('18 famílias referenciadas sem usar censo de pessoas raras',data.encounterFamilies.length===18&&unique(data.encounterFamilies.map(c=>c.id))&&data.encounterFamilies.every(c=>c.person===false&&c.rarePopulationSource===false&&nature.includes(`### ${c.reference.heading} —`)));
 check('primeira fatia referencia situações e criaturas existentes',data.implementationNextSlice.situations.every(id=>situations.some(s=>s.id===id&&s.status==='proposed'))&&situations.some(s=>s.id===data.implementationNextSlice.combatLaterSituation)&&data.implementationNextSlice.creaturePilot.every(id=>data.encounterFamilies.some(c=>c.id===id))&&data.implementationNextSlice.catalogMigrationRequired===true);
 check('referências primárias e distinção de adaptação',data.sources.length>=6&&data.sources.every(s=>new URL(s.url).hostname==='2e.aonprd.com')&&magic.includes('adaptação própria')&&nature.includes('Não são fichas oficiais'));
 return {checks,errors};
}

const result=validate(manifest);
const negativeCases=[];
if(process.argv.includes('--self-test')){
 const reject=(name,mutate,reader=read)=>{
  const copy=structuredClone(manifest);mutate(copy);
  const detected=validate(copy,reader).errors.length>0;
  negativeCases.push({name,detected});if(!detected)result.errors.push(`controle negativo não detectado: ${name}`);
 };
 reject('efeito duplicado',d=>{d.spells[1].id=d.spells[0].id;});
 reject('situação sem terceira abordagem',d=>{d.region.situations[2].approaches.pop();});
 reject('pessoa rara inventada no lugar da âncora',d=>{d.region.optionalVisitors[0].anchorId='anadi_nova';});
 reject('novo lugar desconectado',d=>{d.region.proposedEdges=d.region.proposedEdges.filter(e=>!e.includes('pedreira'));});
 reject('lenda modificada',()=>{},p=>p==='mundo/LENDAS_E_MEMORIAS.md'?Buffer.concat([read(p),Buffer.from('\nnovo passado')]):read(p));
 reject('build modificado',()=>{},p=>p==='docs/index.html'?Buffer.concat([read(p),Buffer.from('\n<!-- mudança -->')]):read(p));
}
const report={date:manifest.date,designVersion:manifest.designVersion,baselineCommit:manifest.baselineCommit,type:'document_integrity_and_cross_references_not_gameplay_test',passed:result.errors.length===0,checks:result.checks.length,protectedFiles:manifest.protectedFiles.length,negativeCases,errors:result.errors,counts:{disciplines:Object.values(manifest.progression.groups).flat().length,effects:manifest.spells.length,rituals:manifest.rituals.length,talents:manifest.talents.length,gifts:manifest.gifts.length,realms:manifest.realms.length,encounterFamilies:manifest.encounterFamilies.length,plannedPlaces:manifest.region.existingPlaces.length+manifest.region.proposedPlaces.length,residentProfiles:manifest.region.residents.length,proposedSituations:manifest.region.situations.filter(s=>s.status==='proposed').length},limits:['Não testa diversão, balanceamento ou cinquenta horas.','Não executa sistemas novos; jogo e saves continuam 0.6.0.','Conectividade topológica não remove condições de caminho.','Conhecimento plausível e qualidade de escolhas exigem revisão editorial e sessões futuras.']};
if(process.argv.includes('--write-report'))writeFileSync(resolve(root,'mundo/evidencias/FUNDACAO_AUDITORIA_1_0.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(!report.passed)process.exitCode=1;
