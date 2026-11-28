# Continuidade técnica — 0.7.0

## Catálogos e validação

O catálogo 3 estende o catálogo 2 da 0.6.0 sem alterar suas decisões e opções. Vida passa de revisão 2 para 3 e acrescenta `community`: água, apresentação e Foco. Novos NPCs são adicionados por IDs estáveis. Corpo de NPC pode usar kobold, leshy ou halfling; criação do jogador mantém os três povos publicados, sem oferecer opções cujas regras ainda não existem.

`load` tenta validar a 0.7 diretamente. Só tenta migrar catálogos 1 ou 2 de Ponteclara após a falha, usando o carregador anterior com seu fingerprint original; ele próprio valida a 0.5 quando necessário. Um catálogo 3 adulterado não é tratado como um catálogo antigo aceitável. Colisão de ID novo com um morador anterior de outro nome é recusada, preservando o arquivo.

Dinheiro, itens, saúde, habilidades, RNG, filas, ações pagas, restante de viagem, compromissos e escolhas do moinho são mantidos. Não se concede kit de origem retroativamente. A nova reserva de Foco só tem utilidade depois de aprender o Calço. Relógios de situações novas começam latentes. Uma nota de migração registra a expansão, sem inventar presença em fatos anteriores.

## Armazenamento no navegador

- Atual: `fantasy-life-vida-1.4`, preservando o acesso automático aos personagens existentes.
- Antes de escrever a primeira migração 0.7: copiar os bytes de entrada para `fantasy-life-vida-1.4-antes-0.7`, caso ainda não exista. Migração desde catálogo 1 também conserva o backup anterior à 0.6.
- Se não for possível gravar backup, manter o personagem novo em memória e tentar novamente antes de salvar ações. Não sobrescrever o arquivo anterior quando só a escrita do backup falha. Exportação continua disponível.
- A cópia 0.6 em `/legado-0-6/` usa uma chave de trabalho própria, `fantasy-life-vida-1.4-legado-0.6`. Se ela não existir, lê o backup anterior à 0.7. Jogar ali não altera o personagem atual nem o backup original.
- `/legado-0-5/` e `/legado/` continuam preservados com seu comportamento anterior.
- `/revisao-0-7/` usa `fantasy-life-preview-1.6-varzeas`, separada do personagem principal.

Importar arquivo valida antes de substituir o personagem; o atual é guardado em backup. Criar outro personagem continua exigindo confirmação na criação. Nenhum save inválido é apagado para facilitar atualização.

## Originais e auditorias anteriores

O manifesto da fundação 1.0 continua intocado. Seus 99 hashes são verificados pela bateria atual: 97 arquivos no lugar; o antigo `docs/index.html` no HTML congelado da etapa 1.5; e o comando anterior de build em `baseline/preparar-pages-0.6.mjs`. A entrada e o comando foram atualizados intencionalmente para 0.7. Não se troca o hash histórico para fingir que não mudaram.

Os verificadores antigos que exigem `docs/index.html` da 0.6 são evidências históricas, não o gate de publicação atual. O comando de release passa a ser `node etapa_1_6/verificar.mjs`. Base autoral, lendas, 54 fichas, dados demográficos, código das etapas anteriores e seus saves de evidência permanecem preservados.

Cobertura específica: importação dos quatro saves reais dos finais do moinho; decisão e viagem interrompidas; aula paga interrompida; projeto e compromisso na cadeia 0.5→0.7; falha de backup; importação inválida; rejeição de fingerprints e estados novos incoerentes. Isso reduz risco técnico, sem provar ausência de todo problema possível em aparelhos reais.
