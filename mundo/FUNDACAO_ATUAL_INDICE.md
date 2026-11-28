# Fundação do presente — Terastera 1.0

28/11/2026. O autor delegou o desenvolvimento das outras etapas do roteiro levando Pathfinder em conta e, em seguida, pediu para **não mexer no passado do mundo ainda**. Esta entrega desenvolve os **blocos 3 a 6**. O bloco 7 fica adiado. Tudo que foi acrescentado é expansão de trabalho do assistente sobre a base do autor; não é atribuído a ele como declaração anterior.

## Continuidade implementada — 0.7.0

S03 (água) e S10 (palco/repouso) foram implementadas na primeira fatia da 1.6. Ler `../etapa_1_6/README.md`. São 15 lugares jogáveis, quatro moradores novos e três técnicas; o restante deste catálogo continua em design. A 0.6 foi congelada e arquivada para migração. A auditoria 1.0 abaixo é evidência histórica; o gate atual é `node etapa_1_6/verificar.mjs`, que confere os originais e seus snapshots. O passado permanece adiado.

## História aprofundada — A Travessia das Lanternas

O autor pediu aprofundar a história e receber um resumo. A expansão narrativa está em [roteiro do arco](HISTORIA_A_TRAVESSIA_DAS_LANTERNAS.md), com [seis cenas de voz e convivência](CENAS_PONTECLARA_1_1.md) e [resumo para leitura](RESUMO_DA_HISTORIA.md). Uma caravana atrasada conecta aventura, vínculos e uma disputa presente pelo controle das rotas. São cenas futuras, ainda fora da 0.7.1; o passado permanece reservado e nenhum final do moinho foi reescrito.

## Ler por assunto

| Bloco | Documento | Resultado de design |
|---|---|---|
| 3 · Capacidades | [Magia, habilidades e dons](MAGIA_HABILIDADES_E_DONS.md) | Personagem sem classe obrigatória; 18 disciplinas agrupadas; quatro tradições; 24 efeitos originais; seis ritos; 12 talentos; oito traços e oito dons; aprendizado com usos iniciais rápidos |
| 4 · Vida presente | [Reinos, crenças e caminhos](REINOS_VIDA_ATUAL.md) | Cinco recortes com cotidiano, grupos, escolhas e celebrações; cinco práticas de devoção; geografia funcional sem fechar o mapa continental |
| 5 · Aventura | [Natureza e aventura](NATUREZA_E_AVENTURA.md) | Seis ambientes; 18 famílias, incluindo perigos e descobertas; preparo, retirada, objetivos e aleatoriedade com memória |
| 6 · Região inicial | [Ponteclara e o Vale das Várzeas](PONTECLARA_REGIAO_INICIAL.md) | Localização proposta em Shasmoe; 12 lugares preservados e seis novos; dez fichas de moradores, com Iria/Nilo exclusivos; uma visita rara opcional; 12 situações, das quais dez são novas |
| 7 · Passado | `LENDAS_E_MEMORIAS.md` | Adiado por pedido explícito. Arquivo preservado byte a byte |

Pathfinder 2e permanece a edição de trabalho, não uma preferência de edição explicitada pelo autor. Serve como referência de ancestralidades, competências, tradições e estrutura de capacidades. Não importamos Golarion, classes obrigatórias, panteão ou equilíbrio de grupo como verdades de Terastera. Efeitos e situações novos são criação para Fantasy Life; bibliografia está nos documentos.

## Decisões presentes que passam a orientar a próxima fatia

- **Ponteclara fica, nesta proposta, no Vale das Várzeas, sul fértil de Shasmoe.** Essa escolha não obriga o jogador a nascer ali nem define todas as fronteiras do continente. Textos anteriores que diziam não haver localização escolhida descrevem a preparação anterior a esta expansão; a base autoral continua distinguível desta decisão de trabalho.
- **Aprender gera verbos cedo.** Uma aula seguida de aplicação pode abrir o primeiro uso, em vez de aguardar domínio. Idioma permite comunicação parcial e novas relações antes de precisão; não exige um ano de calendário. Valores são para testar, ainda sem mudança na 0.6.0.
- **Conflitos têm resultados diferentes.** Resolver água pode significar reparar, repartir produção menor ou ocupar uma passagem com desvio. Música pode mudar de lugar, escala ou horário. Nem toda escolha precisa encontrar um culpado secreto ou terminar em combate.
- **O mundo continua limitado pelo conhecimento das pessoas.** Maíra precisa receber relato; Breno não sabe o interior de Lorick; um documento falso prova uma fraude específica. Pessoas raras não são criadas novamente em cada encontro.
- **Entrada simples, profundidade posterior.** Não lançar todas as situações e disciplinas na primeira tela. Cena e necessidades compactas continuam; ficha, mapa, pessoas e diário são consultas. Novos sistemas não acrescentam obrigações diárias compulsórias.

## Revisão editorial feita nesta entrega

Esta é revisão de design pelo assistente, não sessão humana de gameplay. Foram percorridos os seguintes casos de continuidade:

| Caso | Decisão de preparação |
|---|---|
| Personagem sem dom quer resolver o poço ou explorar o moinho | Preservar caminhos existentes por observação/ofício/arcanismo e rota sem luta; nenhum novo dom é exigido |
| Save com qualquer um dos quatro finais do moinho | Preservar flags, recompensas e acesso conquistado; situações novas não exigem núcleo nem moinho funcionando |
| Jogador só quer trabalhar e conhecer pessoas | S03, S06, S10 e S12 oferecem projetos, escolhas e retornos sem missão principal |
| Jogador escolhe caça ou combate | Risco, técnica, espaço e aproveitamento finito; não reaparece o mesmo animal para farm |
| Investigação aponta Lorick ou RegalisFundios | Verificar fonte externa; não atravessar fronteira fechada nem revelar interior por uma carta |
| Personagem raro encontra outro raro | Reusar identidade registrada, fonte de conhecimento e presença plausível; visita de Crispa é opcional |
| Jogador estuda ou viaja por dias | Exibir compromissos conhecidos antes; situações não assumidas são tratadas por envolvidos sem catástrofe automática |
| Todos os finais deveriam ter o mesmo valor? | Valor depende de intenção: produção, liberdade, recurso ou acordo preparado; não retirar resultados antigos para fabricar equilíbrio retroativo |

A renovação do moinho atualmente combina vários benefícios. O custo de preparo e a intenção do jogador a distinguem, mas sua dominância ainda precisa de sessão de balanceamento. Esta entrega não declara que esse problema já está resolvido nem cobra novo custo de quem já concluiu.

## Dados e verificação

`FUNDACAO_ATUAL_1_0.json` é um **manifesto de design**, fora do catálogo do jogo. Reúne IDs, referências, relações, estados e hashes de 99 arquivos anteriores. Não é uma tabela que a versão publicada carrega.

```sh
node mundo/scripts/verificar_fundacao.mjs --self-test --write-report
node mundo/scripts/verificar_povos.mjs
git diff --check
```

A auditoria da fundação verifica 71 condições documentais, integridade de 99 arquivos e seis controles negativos: efeito duplicado, abordagem removida, pessoa rara inventada, lugar desconectado, lenda modificada e build alterado. Nenhum controle escreve corrupção nos arquivos reais. Resultado em `evidencias/FUNDACAO_AUDITORIA_1_0.json`. Conexão topológica não abre um caminho condicionado no jogo.

**Limites da auditoria 1.0:** não testa diversão, cinquenta horas, combate, aprendizado ou novas relações em execução. Naquela entrega, o código permaneceu 0.6.0 e os 194 casos eram evidência anterior. A continuação 0.7.0 agora tem implementação e bateria próprias, descritas no início deste índice.

## Próximo trabalho concreto

S03 e S10 estão implementadas na 0.7.0, com migração e testes. Próxima fatia: **S07 (horta/javali)**, confronto opcional, equipamento e retirada; depois ampliar reatividade dos vínculos e retornos. O restante das capacidades segue em design, sem lançar todos os sistemas na primeira tela.

O calendário de 614 e parâmetros etários continuam técnicos, sem criar cronologia. O bloco do passado só será retomado quando o autor quiser.
