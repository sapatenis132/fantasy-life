# Preparação narrativa — fundação do presente 1.0

28/11/2026. O autor pediu preparação narrativa antes de mais mecânicas, forneceu a base de Terastera e delegou desenvolver o restante do roteiro levando Pathfinder em conta. A orientação mais recente é **não mexer no passado do mundo ainda**. O trabalho desenvolvido nesta entrega fica nos blocos 3–6; o bloco 7 permanece adiado.

## Onde está cada parte

O índice atual é `FUNDACAO_ATUAL_INDICE.md`. A base autoral continua em `TERASTERA.md`; o relato lendário em `LENDAS_E_MEMORIAS.md` não foi alterado. O roteiro `ROTEIRO_DO_AUTOR.md` registra o processo, sem exigir que o autor preencha todas as perguntas depois de delegar a expansão.

1. `TOM_POSSIBILIDADES_E_TEMPO.md`: tom pelas escolhas, aventura como foco, liberdade de outras vidas e aprendizado voltado à diversão.
2. `POVOS_CONVIVENCIA_E_DESIGN.md` e `POVOS_CATALOGO_DESENVOLVIDO.md`: expansão dos 54 povos, comunidades, heranças, oito âncoras e demografia de trabalho.
3. `MAGIA_HABILIDADES_E_DONS.md`: formas de agir, progressão, quatro tradições e efeitos com limites, dentro e fora de combate.
4. `REINOS_VIDA_ATUAL.md`: cotidiano, crenças, grupos e geografia funcional dos cinco reinos; interiores de Lorick e RegalisFundios não revelados.
5. `NATUREZA_E_AVENTURA.md`: ambientes, criaturas, fenômenos, preparo, retirada e variedade por objetivos e consequências.
6. `PONTECLARA_REGIAO_INICIAL.md`: proposta de localização e pessoas, conexões e 12 situações abertas. Dois conteúdos já existem; dez são novos em design.
7. Passado, lendas e segredos: **adiado**. Não se exige explicar uma guerra, a origem da magia ou do moinho para preparar cenas atuais.

## Decisões e limites

Esta expansão propõe Ponteclara no Vale das Várzeas, sul fértil de Shasmoe. O autor não havia fornecido essa localização; ela é uma decisão de trabalho delegada, separada da base autoral. Não fecha o mapa continental ou fixa origem do jogador. Comunidades já posicionadas e identidades raras são preservadas; Crispa é visita opcional com ID existente, não outra pessoa gerada.

O presente pode ter incerteza resolvível: uma comporta que perde água, uma carta copiada, dois horários que conflitam. Esses problemas não revelam causas de crises continentais. Não há nova cronologia, explicação da Guerra dos 3, causa do frio, motivo do fechamento de Lorick, causa da morte de Alberich ou informação verificada sobre demônios em RegalisFundios.

Cada situação tem motivo de envolvimento, informação com fonte, alternativas, custo, estado sem intervenção e retorno. Recusar não é aceitar dívida narrativa; NPCs podem assumir o problema. O protagonista não é escolhido ou salvador obrigatório. Rotina, ofício, convivência e aventura têm resultados próprios, sem vincular um tom inteiro a um reino.

## Integração antes de ampliar o catálogo

A base 0.6.0 continua congelada e arquivada: código, HTML publicado, calendário técnico, identidades, caminhos, flags e quatro finais do moinho. Documentação não equivale a conteúdo jogável. Auditar com `node mundo/scripts/verificar_fundacao.mjs --self-test --write-report` e `node mundo/scripts/verificar_povos.mjs`. A auditoria valida integridade e referências; não comprova diversão ou cinquenta horas.

A primeira fatia da 1.6 está implementada na **0.7.0 — Água e Vozes**: S03 e S10, três técnicas, três lugares e quatro moradores novos. O jogo mantém o conteúdo e os finais do moinho por migração validada. Gate atual: `node etapa_1_6/verificar.mjs`; auditorias da fundação 1.0 acima são registros históricos da preparação na 0.6. Próximo recorte: S07, horta e javali, com confronto opcional, equipamento e retirada. O bloco do passado continua reservado ao autor.

## Aprofundamento da história presente

Desenvolvido a pedido do autor: `HISTORIA_A_TRAVESSIA_DAS_LANTERNAS.md`, `CENAS_PONTECLARA_1_1.md` e `RESUMO_DA_HISTORIA.md`. O novo arco tem crise da caravana, moradores com desejos e contradições, antagonismo comercial verificável e aventura com resgate, terreno e criatura. As ligações continentais permanecem pelo presente dos cinco reinos; não há novas respostas históricas. Conteúdo futuro, sem alterar código, build ou saves da 0.7.1.
