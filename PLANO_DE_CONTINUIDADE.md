# Plano de continuidade — Fantasy Life

Versão jogável 0.6.0 · Diretrizes narrativas atualizadas em 28/11/2026.

## Ponto de retomada

**1.3 e 1.4 preservadas; 1.5 implementada na primeira expedição conectada.** A direção foi revista por solicitação do usuário: diário vivido, calendário por ações, necessidades, lugares, relações e capacidades de fantasia. A orientação mais recente retira BitLife das referências ativas: desenvolver um RPG de fantasia com as mecânicas de calendário, relações, necessidades, treino e lugares de Course of Temptation, sem seu cenário ou conteúdo adulto. O começo atual é um jovem adulto em Ponteclara e serve como base para o RPG principal.

Ler `DOCUMENTO_MESTRE.md`, `etapa_1_5/README.md`, `etapa_1_5/docs/DESIGN_E_IMPLEMENTACAO.md` e evidências atuais. Executar `node etapa_1_5/verificar.mjs`. Publicar com `node scripts/preparar-pages.mjs`; enviar código, documentação e build juntos ao repositório **sapatenis132/fantasy-life**, branch `main`, Pages `/docs`.

## Estado atual — fundação do presente 1.0

O autor delegou desenvolver as outras etapas do roteiro com Pathfinder como referência e pediu para **não mexer no passado do mundo ainda**. Os blocos 3–6 têm primeira versão desenvolvida em `mundo/FUNDACAO_ATUAL_INDICE.md`. Bloco 7 adiado; `mundo/LENDAS_E_MEMORIAS.md` preservado integralmente. Não criar causas do frio, fechamento de Lorick, crise anã, origem do moinho ou segredos de RegalisFundios para preencher lacunas.

1. Ler `mundo/MAGIA_HABILIDADES_E_DONS.md`: 18 disciplinas agrupadas, quatro tradições, 24 efeitos, seis ritos, talentos, traços e dons; números são propostas de ritmo para teste. Manter habilidades e valores publicados até migração.
2. Ler `mundo/REINOS_VIDA_ATUAL.md`: os cinco reinos têm recortes presentes; Lorick continua fechado e RegalisFundios permanece exteriormente desconhecido. Não importar cosmologia ou história de Golarion.
3. Ler `mundo/NATUREZA_E_AVENTURA.md`: seis ambientes, 18 famílias, risco legível e aleatoriedade com memória. Não usar população rara como encontro descartável.
4. Ler `mundo/PONTECLARA_REGIAO_INICIAL.md`: localização proposta no Vale das Várzeas, sul fértil de Shasmoe; 12 lugares preservados e seis planejados; dez fichas de moradores com Iria/Nilo exclusivos; 12 situações, duas existentes e dez novas.
5. Próxima implementação: planejar migrador de catálogo, S03 (água) e S10 (palco), uma técnica material, uma mágica e um uso social. Depois S07 (horta) introduz confronto opcional. Não implementar todos os sistemas ou lotar a HUD numa única fatia.

A expansão dos povos 1.0 continua em `mundo/POVOS_CONVIVENCIA_E_DESIGN.md` e `mundo/POVOS_CATALOGO_DESENVOLVIDO.md`, com 54 fichas, 16 comunidades, oito âncoras e proposta de 293 NPCs raros em Terastera, além do jogador. É proposta do assistente, não limite biológico ou conhecimento público. A visita opcional de Crispa reutiliza `anadi_01`, sem acrescentar outra pessoa.

Verificação desta entrega: `node mundo/scripts/verificar_fundacao.mjs --self-test --write-report` e `node mundo/scripts/verificar_povos.mjs`. Manifesto em `mundo/FUNDACAO_ATUAL_1_0.json`; 71 condições de integridade/referências, 99 arquivos preservados e seis controles negativos. Não são testes de execução dos sistemas planejados. Código, build e saves continuam 0.6.0. Os quatro finais do moinho e suas recompensas são preservados, sem nova cobrança retroativa. Calendário de 614 e idades continuam parâmetros do protótipo, sem construir passado do mundo.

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

## Bloco posterior à preparação narrativa: 1.6 — aprofundar a região e o risco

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
| 1.6 Primeira região aprofundada | Depois da preparação narrativa: combate com decisões táticas, equipamento, magia e consequências tardias |
| Blocos posteriores | Mundo, relações profundas, ofícios/economia, magia, aventura/combate, facções, justiça, conteúdo, arte/UI, balanceamento e Android; reavaliar etapas antigas segundo a identidade de RPG |

Trabalhar por fatias jogáveis; preservar código/histórico; registrar o que foi testado e o que ainda não existe. Qualidade, criatividade e agência acima do volume de sistemas.
