# Plano de continuidade — Fantasy Life

Versão jogável 0.7.1 · Atualizado em 28/11/2026.

## Ponto de retomada

**1.3 e 1.4 preservadas; 1.5 implementada na primeira expedição conectada.** A direção foi revista por solicitação do usuário: diário vivido, calendário por ações, necessidades, lugares, relações e capacidades de fantasia. A orientação mais recente retira BitLife das referências ativas: desenvolver um RPG de fantasia com as mecânicas de calendário, relações, necessidades, treino e lugares de Course of Temptation, sem seu cenário ou conteúdo adulto. O começo atual é um jovem adulto em Ponteclara e serve como base para o RPG principal.

Ler `DOCUMENTO_MESTRE.md`, `etapa_1_5/README.md`, `etapa_1_5/docs/DESIGN_E_IMPLEMENTACAO.md` e evidências atuais. Executar `node etapa_1_6/verificar.mjs`. Publicar com `node scripts/preparar-pages.mjs`; enviar código, documentação e build juntos ao repositório **sapatenis132/fantasy-life**, branch `main`, Pages `/docs`.

## Estado atual — Água e Vozes 0.7.0

A primeira fatia da etapa 1.6 implementa S03 (água) e S10 (palco/repouso) da fundação do presente. Ler `etapa_1_6/README.md`, seu design e `docs/MIGRACAO.md`. Há 15 lugares, quatro novos moradores, três técnicas e consequências sobre caminho, produção, horário e pagamento. Os 12 lugares e quatro finais do moinho permanecem. Nenhum projeto novo depende de obter o núcleo único.

O autor delegou a expansão com Pathfinder e reservou o passado. Os blocos 3–6 estão preparados em `mundo/FUNDACAO_ATUAL_INDICE.md`; bloco 7 adiado. Não criar causas do frio, fechamento de Lorick, crise anã, origem da magia/moinho ou segredos de RegalisFundios. A localização proposta de Ponteclara é o Vale das Várzeas, sul fértil de Shasmoe; não fecha o mapa do continente ou obriga origem do jogador.

1. Próxima fatia: S07, horta e javali, como confronto opcional com intenção, posição, preparo e retirada; equipamento e uma técnica marcial. Preservar alternativas para quem evita combate.
2. Dar aos novos vínculos reações e retornos ligados ao que cada pessoa sabe, sem aumentar tarefas diárias ou lançar todo o catálogo na HUD.
3. Medir duração e repetição em sessões humanas, incluindo quem vive de ofício ou relações. As sete trajetórias automatizadas não provam diversão ou cinquenta horas.
4. Manter migração do catálogo 3 antes de acrescentar conteúdo. Validar apresentação em curso, racionamento e desvio, além de finais antigos, ações pagas e compromissos. Foco não pode virar fonte infinita de cura, dinheiro ou XP.

A expansão dos povos continua preservada, com 54 fichas, 16 comunidades e oito âncoras. A proposta de 293 NPCs raros é continental, além do jogador; 16 raças em até dez. A 0.7 acrescenta NPCs comuns/incomuns e mantém três opções de povo na criação. Não confundir essa presença parcial com implementação de todas as raças, nem gerar raros descartáveis.

Verificação atual: `node etapa_1_6/verificar.mjs`: 255 casos atuais, 14 históricos e sete trajetórias sem inserir recursos. Os originais congelados da fundação são conferidos: 97 no lugar e dois snapshots antes da atualização do build. Não alterar o manifesto histórico para ocultar a troca intencional de entrada/comando. Relatórios de navegador são separados; Android físico e cinquenta horas seguem pendentes.

Catálogo 3, revisão de vida 3, chave atual `fantasy-life-vida-1.4`. Antes da primeira gravação, backup `fantasy-life-vida-1.4-antes-0.7`. Cópia 0.6 em `/legado-0-6/` tem chave de trabalho própria e não altera esse backup. Cópias 0.5/0.4 continuam. Falha de backup preserva o arquivo antigo mesmo após outras ações. Calendário de 614 e idades continuam parâmetros técnicos, sem desenvolver passado.

## Pedido narrativo mais recente — história aprofundada e resumo

O autor pediu aprofundar a história antes de receber um resumo. Ler `mundo/HISTORIA_A_TRAVESSIA_DAS_LANTERNAS.md`, `mundo/CENAS_PONTECLARA_1_1.md` e `mundo/RESUMO_DA_HISTORIA.md`. O arco regional liga a caravana atrasada ao desenvolvimento de moradores, resgate, mantícora, descoberta e disputa comercial presente. Os NPCs Adélia, Deman, Talda, Miri, Aren e Rovan estão preparados, ainda não no jogo.

Preservar: múltiplas entradas e resultados; ameaças distintas sem conspiração para tudo; fontes individuais; todas as escolhas anteriores do moinho; ausência de obrigação de ajudar, gerir a vila ou aceitar uma facção. A base histórica e a demografia não foram alteradas. Não adicionar o passado para explicar o fenômeno da chuva invertida ou o predador. A versão continua 0.7.1; resumo narrativo não significa aventura publicada.

Retomada de implementação permanece S07/risco/equipamento; depois, usar a caravana por fatias, sem despejar seis NPCs e todas as rotas numa única entrega. Diálogos preparados não autorizam conhecimento remoto ou presença fora de agenda.

## Entregue nesta fatia

- Identidade comum a jogador e moradores; origens, povos, traços, talentos e dons com usos concretos no jogador.
- Habilidades e domínio liberando técnicas; aprendizado por tempo dedicado.
- Necessidades com recuperação e saída viável para personagem sem comida/moedas.
- Mapa conectado, caminhos com custo, interrupção e retomada persistida.
- Agendas, presença, conhecimento individual, confiança direcional, amizade por iniciativa e um encontro entre NPCs sem depender do jogador.
- Calendário, aula combinada, chegada, cancelamento com aviso e atraso.
- Projetos e serviços sem renda durante sono/viagem; descobertas que abrem outras atividades quando compartilhadas.
- Oportunidades contextuais com aleatoriedade salva; exame de reagente usa conhecimento sem trocar a mercadoria.
- HUD 0.5.2: lugar e ações no centro, painel lateral/recolhível, diário separado e janelas de consulta. Save/importação/exportação e versão anterior preservados.

Ainda faltam aventuras e conflitos mais profundos, combate, equipamento, magia variada e NPCs com objetivos e personalidade reativa. A entrega atual é uma fundação conectada; o roadmap deve avançar sobre ela.

A crítica ao log foi tratada na HUD 0.5.1. A 0.5.2 mantém necessidades no cabeçalho móvel e acrescenta consultas/cuidados rápidos, sem alterar regras ou saves. Ler `etapa_1_4/docs/REVISAO_HUD_0_5_1.md` e `etapa_1_4/docs/REVISAO_HUD_0_5_2.md` antes de alterar a apresentação: não preencher a sala com a última entrada do histórico.

## Etapa 1.5 entregue — O Moinho Afogado

- Três interesses opcionais no diário; quatro lugares novos e rotas persistentes que precisam ser descobertas ou abertas.
- Origem com equipamento de preparo, compra de corda/kit/lâmina, provisões e curativos; blocos de treino de duas horas.
- Cheia, névoa ou calmaria persistidas; cheia altera travessia e risco, demais condições são ambientação neste recorte. Iria ou Nilo fixados por seed, com agenda, conselho, empréstimo/devolução e retorno com memória.
- Soluções por exploração, ofício, magia/dom, técnica e confronto. Nenhuma origem exige compra ou luta para terminar.
- Quatro decisões exclusivas com atividades e relações no retorno. Sem NPC onisciente nem pagamento repetido por relato/entrega.
- Migração automática da 0.5, inclusive ação paga interrompida e decisão pendente. Backups, HTML anterior e todos os registros preservados.
- 194 casos atuais, 71 de compatibilidade 0.5 e 14 históricos; quatro saves comparativos sem recursos inseridos. Inspeção móvel em Chrome remoto, sem equivaler a Android físico.

## Continuação da 1.6 — aprofundar a região e o risco

1. Evoluir o confronto de uma resolução para pequenas decisões táticas legíveis: intenção do inimigo, posição/preparo, atacar, técnica, magia, defesa e retirada. Custo e ferimento devem afetar o restante da expedição sem impor combate a todo perfil.
2. Equipar arma/ferramenta e descrever efeitos concretos. A lâmina atual funciona por posse; ainda não há slots, armadura ou inventário tático. Evitar planilha de itens.
3. Magia com efeitos distintos e limites compreensíveis; dons e técnicas devem oferecer estratégias, com soluções de exploração e conversa preservadas.
4. Dar retornos tardios ao moinho: trabalho e ambiente já mudam, mas moradores ainda não têm projetos autônomos, rumores ou conflitos continuados. Não inventar conhecimento fora da presença/relato.
5. Ampliar personalidade e habilidades próprias de Iria/Nilo e os vínculos existentes. Hoje há identidade fixa, pauta, agenda e lembranças explícitas; suas falas de conselho compartilham estrutura.
6. Medir repetição real em sessões humanas. Expandir situações combináveis e motivos de retorno antes de multiplicar mapas. A meta de 50h permanece distante.
7. Projetar automação opcional de rotina quando a duração de jornadas justificar. Blocos de treino já existem; ainda não há agenda automática.

Critérios: jogador escolhe se envolve, entende risco antes de agir, pode preparar/retirar e percebe consequência além de uma frase. Save/reload preserva intenção, fase, custo e participante. Definir migração do catálogo 2 antes de alterar opções publicadas.

Nascimento, infância, ciclo completo até a morte e sucessão deixam de ser a sequência obrigatória de entregas. Idade, origem e família podem enriquecer identidade, relações e conflitos. Propostas antigas permanecem como histórico ou possibilidades futuras, sem bloquear o aprofundamento do RPG.

## Pendências que não devem desaparecer do roadmap

- Sessões humanas de diversão e balanceamento; a meta de 50h está distante e não foi demonstrada.
- Android físico, leitor de tela, teclado, zoom e exportação/importação real em diferentes aparelhos. A integração VM não substitui esses testes.
- Objetivos e personalidade de NPCs, vínculos familiares, rumores com origem, memória social e consequências tardias mais variadas.
- Treino/trabalho por blocos são o recorte atual. Automatização opcional e resumo de rotinas conforme a duração das jornadas e objetivos.
- Dados de habilidade/condição dos NPCs ainda precisam do mesmo aprofundamento do jogador.
- Raridade de dons ainda não existe: a criação atual permite escolher para testar os caminhos do RPG. Balancear povos/talentos e evitar escolhas dominantes.
- Catálogo fixado por fingerprint, histórico crescente e migrações gerais; planejar migração antes de mudar o catálogo publicado.
- Transferência do legado só sem fila/atividades/decisão/avanço. Não apagar o arquivo anterior nem descartar compromissos para facilitar migração.

## Roadmap

| Etapa | Estado |
|---|---|
| 1.1 Identidade/GDD | Preservada e atualizada |
| 1.2 Tempo/diversidade | Base histórica preservada; perfil em minutos acrescentado |
| 1.3 Escolhas/agência | Implementada; 71 casos anteriores continuam passando |
| 1.4 Personagem e fatia de rotina | Implementada na 0.5.0, HUD revista na 0.5.2; aprofundamento social e das capacidades de fantasia continua no plano |
| 1.5 Ciclo de RPG e variedade de contextos | Implementada na 0.6.0: Moinho Afogado, preparo, exploração e retornos |
| Fundação narrativa de Terastera | Blocos 3–6 desenvolvidos em design 1.0; primeira região proposta; passado adiado pelo autor |
| 1.6 Primeira região aprofundada | Primeira fatia 0.7 implementada: água, palco, técnicas e migração; próximo recorte é S07/confronto, equipamento e retirada |
| Blocos posteriores | Mundo, relações profundas, ofícios/economia, magia, aventura/combate, facções, justiça, conteúdo, arte/UI, balanceamento e Android; reavaliar etapas antigas segundo a identidade de RPG |

Trabalhar por fatias jogáveis; preservar código/histórico; registrar o que foi testado e o que ainda não existe. Qualidade, criatividade e agência acima do volume de sistemas.
