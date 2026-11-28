import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../../',import.meta.url);
const d=JSON.parse(readFileSync(new URL('mundo/POVOS_EXPANSAO.json',root),'utf8'));
const nRare=d.profiles.filter(p=>p.rarityInSource==='rara'&&p.initialNPCPopulation<=10).length;
const lines=['# Povos de Terastera — catálogo desenvolvido 1.0','','28/11/2026. Expansão do bloco 2 criada a pedido do autor. Base factual de Pathfinder 2e consultada nas páginas ligadas a cada ficha; vida social, vínculos e situações abaixo são nossa adaptação para Terastera. O catálogo não é uma transcrição de regras. Os nomes em português são rótulos de trabalho, com o nome original para conferência.','',`As contagens raras são propostas iniciais para NPCs de Terastera inteira, excluindo o jogador. ${nRare} das 23 ficam na escala de até dez. Não são limites mágicos permanentes, percentuais de sorteio ou informação pública. Registros mudam por acontecimentos explícitos. Esta versão permanece documentação de design, sem alterar o protótipo 0.6.0.`,'','Ver `POVOS_CONVIVENCIA_E_DESIGN.md` para assentamentos, idiomas, heranças, relações e situações conectadas. Os dados estruturados estão em `POVOS_EXPANSAO.json`.'];
for(const[r,title]of[['comum','Comuns'],['incomum','Incomuns'],['rara','Raras']]){
 lines.push('',`## ${title}`);
 for(const p of d.profiles.filter(p=>p.rarityInSource===r)){
  lines.push('',`### ${p.label} — ${p.name}`,'',`**Base de referência:** ${p.pathfinderBasis} [Página consultada](${p.source}).`,'',`**Vida em Terastera:** ${p.terasteraLife}`,'',`**Possibilidades de jogo:** ${p.possibilities.join(' ')}`,'',`**Cuidados e limites:** ${p.careOrLimit}`,'',`**Situação inicial:** ${p.storySeed}`,'',`**Vínculos de contexto:** ${p.connections.join('; ')}.`);
  if(p.community){const c=d.communities.find(c=>c.id===p.community);if(!c)throw Error(`Comunidade ausente: ${p.community}`);lines.push(`**Comunidade de referência:** ${c.name}; os moradores dessa ancestralidade são parte do povoado, não seu único povo.`);}
  if(p.initialNPCPopulation!==null)lines.push(`**População inicial proposta:** ${p.initialNPCPopulation} NPCs; o jogador fica fora da contagem.`);
 }
}
writeFileSync(new URL('mundo/POVOS_CATALOGO_DESENVOLVIDO.md',root),lines.join('\n')+'\n');
console.log(`Catálogo documental: ${d.profiles.length} fichas, geradas sem alterar o jogo.`);
