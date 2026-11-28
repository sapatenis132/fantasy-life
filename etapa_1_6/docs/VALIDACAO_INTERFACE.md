# Interface e publicação — Água e Vozes

28/11/2026. **255 casos atuais e 14 históricos aprovados**, incluindo 61 casos novos. Sete trajetórias usam ações e recursos iniciais normais. VM/DOM mede estado e interação, sem substituir layout ou sessões humanas.

## Navegador remoto observado

A revisão isolada `/revisao-0-7/` foi carregada no Chrome remoto após o Pages concluir o commit `b3ff5e70c05e14f690db6c7992e188b3a3e7d599`. A primeira consulta durante a publicação ainda devolveu 404; após o deployment completar, o endereço carregou a revisão 0.7.0. [Execução bem-sucedida do Pages](https://github.com/sapatenis132/fantasy-life/actions/runs/46199929092), duração observada de 31 segundos.

| Moldura CSS | Área útil observada | Final do texto inicial | Necessidades |
|---|---|---|---|
| 320×568 | 305 px | y=302,02 | Quatro alvos de 44 px |
| 360×640 | 345 px | y=321,13 | Quatro alvos de 44 px |
| 412×915 | 412 px | y=321,13 | Quatro alvos de 44 px |
| 1280×800 | 1280 px | y=193,98 | Cabeçalho móvel recolhido |

Sem rolagem horizontal em todas as medidas. Narrativa inicial inteiramente na primeira tela. O mapa Várzeas foi medido nas três molduras móveis: três alvos sem sobreposição, com altura mínima observada de 45,44 px. O modal ficou dentro da moldura e manteve rolagem de conteúdo.

Percurso por controles reais: criação (seed 42, recursos iniciais) → praça → oficina → aula → canais → nível e pressão → reparo → horta → relato a Sabela → mapa → reload. O relógio marcou 11:15 e o saldo 22 moedas. Estado, cena da horta reparada e medidores persistiram. Depois, visita a Tule, conversa com Nara e aprendizagem de Ponte de conversa.

Esse percurso detectou uma lacuna: às 12:55, a negociação de 30 minutos ainda aparecia disponível, embora Nara deixasse o pátio às 13h. A correção 0.7.1 verifica a janela antes de cobrar, sem mudar catálogo/fingerprint ou remigrar saves 0.7.0. Há duas novas regressões e a bateria completa voltou a passar. A correção foi confirmada na revisão pública 0.7.1: mesmo personagem e saldo de 22 moedas às 12:55; opções incompatíveis recolhidas e desativadas com motivo, sem cobrança. Ao seguir para a praça, Nara estava disponível; o acordo terminou às 13:40, com 19 moedas, e a agenda marcou o dia seguinte 19–20h. Recarregar preservou esse estado. O CSS do patch é idêntico ao usado nas medidas anteriores.

Evidência numérica: `../evidencias/interface/VALIDACAO_REMOTA.json`. Captura da escolha: `../evidencias/interface/escolhas-agua.jpg`. Personagem de revisão separado da chave principal. Apresentação em execução e pagamentos musicais têm cobertura automatizada; não são apresentados como percurso remoto se não foram executados nele.

## Limites de ambiente

O Chromium local não iniciou: wrapper apontava para binário ausente; o download recebeu 403. `scripts/validar-browser.mjs` fica pronto para ambiente com Chromium, mas não conta como teste local passado. A verificação de layout acima veio do navegador remoto.

Android físico, leitor de tela, zoom ampliado, sessões humanas prolongadas e cinquenta horas não foram demonstrados.

## Publicação confirmada e limites adicionais

A entrada principal exibiu **Fantasy Life 0.7.1** em Arquivos, sem criar ou substituir personagem na chave principal. Commit `e44f9fa00260c9848aa2a72941198109b4125c29`; [Pages concluído com sucesso](https://github.com/sapatenis132/fantasy-life/actions/runs/46200611762). A página principal foi deixada disponível para revisão.

O botão de exportação do personagem de teste foi acionado, mas a captura do evento de download pela automação expirou; não obtivemos esse artefato remoto. Isso não é contado como exportação validada em navegador ou como prova de falha do jogo. Os sete saves importáveis produzidos pelas trajetórias do motor continuam disponíveis, e o percurso real observado está registrado no relatório e na captura.
