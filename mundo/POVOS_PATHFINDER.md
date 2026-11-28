# Povos de Terastera — base de Pathfinder

27/11/2026. Base do catálogo de povos recebida do autor no bloco 2: “Vamos usar as raças de Pathfinder das comuns as raras”. Esta decisão orienta a expansão de Terastera; o protótipo 0.6.0 continua com suas três opções originais.

## Escopo e fonte

A consulta usa **Pathfinder 2e**, em que essas opções são chamadas de ancestralidades, e considera comuns, incomuns e raras. A edição não foi explicitada pelo autor: Pathfinder 2e é uma hipótese de trabalho desta consulta, separada da decisão de usar Pathfinder. Se outra edição for indicada, revisar esta referência sem apagar a base do autor.

Fonte consultada: [Archives of Nethys — Ancestries](https://2e.aonprd.com/Ancestries.aspx). O índice organiza as entradas nas três categorias. A contagem desta consulta é de **54 ancestralidades: 8 comuns, 23 incomuns e 23 raras**. Este é um retrato da referência consultada, não uma promessa de incluir automaticamente toda publicação futura. Nomes originais preservados para conferência; tradução e apresentação em português serão trabalhadas depois.

O catálogo estruturado está em `POVOS_PATHFINDER_REFERENCIA.json`. É um inventário de referência, separado do catálogo executável e dos saves do jogo. Não contém regras de personagem ou textos de descrição copiados da fonte.

## Comuns — 8

Dwarf, Elf, Gnome, Goblin, Halfling, Human, Leshy, Orc.

## Incomuns — 23

Athamaru, Azarketi, Bugbear, Catfolk, Centaur, Faun, Fetchling, Hobgoblin, Kholo, Kitsune, Kobold, Lizardfolk, Merfolk, Minotaur, Nagaji, Nymph, Ratfolk, Samsaran, Tanuki, Tengu, Tripkee, Vanara, Wayang.

## Raras — 23

Anadi, Android, Automaton, Awakened Animal, Conrasu, Dragonet, Fleshwarp, Ghoran, Goloma, Gremlin, Jotunborn, Kashrishi, Poppet, Sarangay, Shisk, Shoony, Skeleton, Sprite, Strix, Surki, Vishkanya, Yaksha, Yaoguai.

## Como integrar a Terastera

O catálogo de povos é a base escolhida pelo autor. A pedido dele, a versão 1.0 da expansão foi desenvolvida em `POVOS_CONVIVENCIA_E_DESIGN.md` e `POVOS_CATALOGO_DESENVOLVIDO.md`, com dados em `POVOS_EXPANSAO.json`. Essa versão propõe culturas, integração, comunidades, populações e situações para Terastera. Detalhes de mapa, magia e implementação continuam em preparação. A adoção das ancestralidades não estabelece que os países, guerras, deuses e acontecimentos de Golarion façam parte do nosso cenário.

As categorias da lista são as da fonte. O autor acrescentou uma diretriz própria de população em 28/11/2026, registrada abaixo. A distribuição por reino, as quantidades de cada povo, a frequência de encontros e os detalhes da criação ainda serão projetados. Uma categoria de referência não fornece uma porcentagem de nascimento ou sorteio.

Como diretriz proposta para a adaptação, a raridade deve orientar presença e particularidades de contexto; o equilíbrio deve permitir escolhas interessantes em todos os povos. Ainda não existem bônus novos, seleção rara automática, custos de desbloqueio ou diferenças numéricas implementadas.

Características como tamanho, corpo aquático, voo, forma construída ou condição de morto-vivo exigem soluções de exploração, convivência e cuidados compatíveis com o motor do jogo. Esses pontos serão detalhados na expansão e não são motivo para retirar silenciosamente opções do catálogo escolhido.

## População — base do autor em 28/11/2026

O autor propôs que, **além do jogador, muitas das raças raras não passam de dez indivíduos**. Algumas raças incomuns possuem pequenos povoados.

| Grupo | Diretriz recebida | O que ainda está em aberto |
|---|---|---|
| Raras | Muitas têm até dez indivíduos da própria raça, além do personagem do jogador | Quais raças seguem essa escala, exceções, números e distribuição de cada uma |
| Incomuns | Algumas possuem pequenos povoados | Quais povos, quantidade e tamanho dos povoados e outras formas de distribuição |
| Comuns | Não receberam novos números nesta definição | Quantidades e distribuição local |

“Até dez” se refere a muitas raças raras individualmente; não é uma soma de todas as raças raras. A formulação também não impõe esse limite a todas elas. O jogador é uma exceção possível e fica fora dessa contagem de NPCs; isso não estabelece que seja uma figura conhecida, escolhida ou destinada a uma missão.

A escala geográfica não foi explicitada pelo autor. A expansão 1.0 adotou Terastera inteira no início da campanha como hipótese de trabalho, sempre excluindo o jogador. A raridade deve ser percebida no cenário, sem fixar cotas independentes por cidade, encontro ou região que multipliquem artificialmente a população total. A localização de cada pessoa, as causas dessa escassez e as origens dos pequenos povoados ficam para a expansão.

### Implicações propostas para desenvolver depois

- Para raças de população mínima, preparar pessoas com identidade e continuidade próprias. Viagens, reaparições e mudanças de estado devem conservar quem essa pessoa é.
- Na futura geração de NPCs, respeitar o conjunto populacional definido, evitando produzir novos indivíduos raros sem controle a cada local ou encontro. O registro de existência e o aparecimento em cena são decisões diferentes.
- Povoados de povos incomuns podem criar presença local mais concentrada. Encontrar uma comunidade não transforma aquele povo em comum no restante do cenário.
- Distribuir conhecimento conforme a experiência de cada pessoa. Alguém pode nunca ter encontrado um membro de uma raça rara; identificação, curiosidade ou outras reações dependem do contexto. Não atribuir a todos o censo real ou a identidade do jogador.
- A raridade da população e as regras de escolha do personagem são questões distintas. Esta diretriz não cria sorteio obrigatório, custo de desbloqueio ou punição automática pela escolha de um povo raro.

A expansão 1.0 detalha essas diretrizes: 54 perfis, 16 comunidades e uma proposta de 293 NPCs raros, com 16 das 23 ancestralidades raras em até dez indivíduos por raça. Oito personagens têm fichas de âncora; as demais pessoas ainda precisam de individualização antes de entrar em cena. Os números são proposta desenvolvida pelo assistente a pedido do autor, não máximos biológicos nem informação pública. Nenhum gerador demográfico foi implementado no jogo.

## Ancestralidade e herança

A fonte distingue ancestralidades de [heranças versáteis](https://2e.aonprd.com/Ancestries.aspx?Versatile=true). Aiuvarin e Dromaar, por exemplo, aparecem no índice de heranças, assim como Nephilim em outra categoria de raridade. Essas opções não devem ser contadas como ancestralidades adicionais nesta lista de 54. Sua adaptação ganhou uma camada própria na expansão 1.0: 18 direções de herança, distintas do censo das 54 ancestralidades. Combinações, efeitos e acesso de criação ainda serão conciliados com magia e implementação.

## Convivência e continuidade

A apresentação dos reinos continua válida: governos e presenças predominantes não tornam toda população de um país exclusiva de um povo. Pessoas mantêm identidades, conhecimentos e vínculos próprios. Raça, nacionalidade, origem, profissão e personalidade são aspectos distintos.

A correção de tom feita pelo autor também permanece: trajetórias tranquilas, violentas, de horror ou exploração não ficam associadas obrigatoriamente a um país. As escolhas interagem com circunstâncias e reações locais coerentes.

O bloco 2 conta com uma expansão de design 1.0, desenvolvida sobre a base dos reinos. O próximo tema de base é magia, habilidades, talentos e dons. Os povos novos ainda não estão no jogo e não houve alteração de regras, calendário, HUD, criação ou saves.

## Ler e verificar a expansão

Começar por `POVOS_CONVIVENCIA_E_DESIGN.md`; consultar as fichas em `POVOS_CATALOGO_DESENVOLVIDO.md`. Cada ficha possui fonte e distingue referência de adaptação.

```sh
node mundo/scripts/gerar_catalogo_povos.mjs
node mundo/scripts/verificar_povos.mjs
```

O primeiro comando gera somente o catálogo documental a partir dos dados; o segundo audita cobertura, fontes, populações e comunidades. Evidência em `evidencias/POVOS_AUDITORIA_1_0.json`.
