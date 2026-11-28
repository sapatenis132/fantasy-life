import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../../',import.meta.url),read=p=>readFileSync(new URL(p,root),'utf8');
const reference=JSON.parse(read('mundo/POVOS_PATHFINDER_REFERENCIA.json'));
const data=JSON.parse(read('mundo/POVOS_EXPANSAO.json'));
const catalog=read('mundo/POVOS_CATALOGO_DESENVOLVIDO.md');
const design=read('mundo/POVOS_CONVIVENCIA_E_DESIGN.md');
const people=data.profiles,settlements=data.communities,anchors=data.anchorCharacters;
const unique=(rows,key)=>assert.equal(new Set(rows.map(x=>x[key])).size,rows.length,`Duplicação de ${key}`);
assert.equal(data.metadata.implementedInGame,false);
assert.equal(data.metadata.population.playerCounted,false);
assert.equal(people.length,reference.ancestries.length);unique(people,'id');unique(people,'name');
assert.deepEqual(new Set(people.map(x=>x.name)),new Set(reference.ancestries.map(x=>x.name)));
const byName=new Map(people.map(p=>[p.name,p]));
const rarity=Object.fromEntries(reference.ancestries.map(p=>[p.name,p.rarityInSource]));
const byCommunity=new Map(settlements.map(c=>[c.id,c]));
for(const p of people){
 assert.equal(p.rarityInSource,rarity[p.name],p.name);
 assert.match(p.id,/^[a-z][a-z0-9_]+$/);
 assert.match(p.source,/^https:\/\/2e\.aonprd\.com\/Ancestries\.aspx\?ID=\d+$/);
 for(const key of ['label','pathfinderBasis','terasteraLife','careOrLimit','storySeed'])assert.ok(typeof p[key]==='string'&&p[key].trim(),`${p.name}: ${key}`);
 assert.ok(p.possibilities.length>=2&&p.possibilities.every(x=>typeof x==='string'&&x.trim()));
 assert.ok(p.connections.length>0);
 if(p.community){assert.ok(byCommunity.has(p.community));assert.ok(byCommunity.get(p.community).composition[p.name]>0);}
 if(p.rarityInSource==='rara')assert.ok(Number.isSafeInteger(p.initialNPCPopulation)&&p.initialNPCPopulation>0,p.name);
 else assert.equal(p.initialNPCPopulation,null,`Sem inventar censo continental completo de ${p.name}`);
}
unique(settlements,'id');unique(settlements,'name');
const allocatedResidents={};
for(const c of settlements){
 assert.ok(Number.isSafeInteger(c.residents)&&c.residents>0);
 let sum=0;
 for(const[name,n]of Object.entries(c.composition)){assert.ok(byName.has(name),`${c.name}: ${name}`);assert.ok(Number.isSafeInteger(n)&&n>0);sum+=n;allocatedResidents[name]=(allocatedResidents[name]||0)+n;}
 assert.equal(sum,c.residents,c.name);
 for(const k of ['region','ordinaryLife','tension','access'])assert.ok(c[k]?.trim());
}
unique(anchors,'id');unique(anchors,'name');
const anchorCounts={};
for(const p of anchors){assert.ok(byName.has(p.ancestry));assert.equal(byName.get(p.ancestry).rarityInSource,'rara');anchorCounts[p.ancestry]=(anchorCounts[p.ancestry]||0)+1;assert.ok(p.wants&&p.lifeBeyondConflict&&p.knows.length&&p.doesNotKnow.length);}
const rare=people.filter(p=>p.rarityInSource==='rara');
for(const p of rare){assert.ok((allocatedResidents[p.name]||0)<=p.initialNPCPopulation,`Moradores excedem ${p.name}`);assert.ok((anchorCounts[p.name]||0)<=p.initialNPCPopulation,`Âncoras excedem ${p.name}`);}
assert.equal((catalog.match(/^### /gm)||[]).length,people.length,'Uma ficha por ancestralidade, sem repetição por seção');
for(const p of people)assert.equal(catalog.split(`### ${p.label} — ${p.name}\n`).length-1,1,p.name);
const countByRarity=Object.fromEntries(['comum','incomum','rara'].map(r=>[r,people.filter(p=>p.rarityInSource===r).length]));
const withinTen=rare.filter(p=>p.initialNPCPopulation<=10).length;
assert.ok(withinTen>rare.length/2,'A maior parte das raras segue a escala indicada pelo autor');
for(const p of rare)assert.ok(design.includes(`| ${p.name} | ${p.initialNPCPopulation} |`),`Censo textual diverge de ${p.name}`);
for(const c of settlements)assert.ok(design.includes(`| ${c.name} |`),`Comunidade ausente do documento: ${c.name}`);
assert.equal(data.heritageReferences.length,18);unique(data.heritageReferences,'heritage');
for(const h of data.heritageReferences){assert.match(h.url,/^https:\/\/2e\.aonprd\.com\/Ancestries\.aspx\?ID=\d+$/);assert.ok(design.includes(`[${h.heritage}](${h.url})`));}
const current=readFileSync(new URL('docs/index.html',root)),generated=readFileSync(new URL('etapa_1_5/Fantasy_Life_Moinho.html',root));
assert.deepEqual(current,generated,'A expansão documental não deve substituir o build');
const report={date:'2026-11-28',result:'aprovado',scope:'auditoria estrutural e de consistência da expansão documental',profiles:people.length,rarityCounts:countByRarity,individualAncestrySources:new Set(people.map(x=>x.source)).size,heritageSources:data.heritageReferences.length,communities:settlements.length,communityResidents:settlements.reduce((n,c)=>n+c.residents,0),anchorCharacters:anchors.length,rareAncestriesWithinTen:withinTen,rareNPCsAtStart:rare.reduce((n,p)=>n+p.initialNPCPopulation,0),playerExcluded:true,rarePopulationScope:data.metadata.population.scope,uniqueCatalogEntries:true,communityCompositionsMatch:true,rareResidentsAndAnchorsWithinProposedCounts:true,prototypeVersion:'0.6.0',prototypeSHA256:createHash('sha256').update(current).digest('hex'),newPovosImplemented:false,limits:['Contagens são propostas de design, não censo confirmado pelo autor.','Âncoras não são fichas de toda a população rara.','Auditoria documental não testa o comportamento do jogo, diversão, equilíbrio ou 50h de variedade.']};
writeFileSync(new URL('mundo/evidencias/POVOS_AUDITORIA_1_0.json',root),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
