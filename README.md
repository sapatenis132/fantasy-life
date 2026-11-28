# Fantasy Life

RPG de fantasia medieval textual em português, com exploração, aprendizado, relações, calendário e escolhas com consequências. Interface simples no celular, com cena em destaque e quatro necessidades compactas. Course of Temptation orienta as mecânicas de vida e deslocamento, sem seu cenário ou conteúdo adulto; BitLife deixou de orientar o projeto.

**[Jogar Fantasy Life](https://sapatenis132.github.io/fantasy-life/)**

Versão **0.7.1 — Água e Vozes**, primeira fatia da etapa 1.6. A distribuição de água muda a produção e os caminhos da vila. Um espetáculo precisa conciliar repertório, pagamento e repouso: mudar o palco, fazer sessão curta ou negociar outro horário tem efeitos próprios. O evento ocorre mesmo sem o jogador; participar é opcional. Habilidades e relações oferecem maneiras de agir, sem missão principal obrigatória.

São 15 lugares jogáveis, quatro moradores novos, duas situações novas e três técnicas aprendidas antes de domínio. Mãos livres, Calço invisível e Ponte de conversa ligam formação a usos concretos. O Calço usa uma pequena reserva de Foco consultada em Habilidades. Combate tático, equipamento por slots e o catálogo inteiro de capacidades ainda estão no plano.

O Moinho Afogado continua disponível com suas rotas e quatro finais preservados. Saves anteriores migram automaticamente, mantendo ações, inventário, aprendizado e compromissos. O navegador guarda o backup anterior à 0.7; [recuperação 0.6](https://sapatenis132.github.io/fantasy-life/legado-0-6/) usa cópia de trabalho própria. [0.5.2](https://sapatenis132.github.io/fantasy-life/legado-0-5/) e [laboratório anterior](https://sapatenis132.github.io/fantasy-life/legado/) continuam acessíveis. Exporte o personagem para transferir entre aparelhos.

## Mundo e direção

Terastera tem cinco países apresentados pelo autor e expansão aberta. A [base autoral](mundo/TERASTERA.md) distingue fatos, rumores e questões reservadas. A [fundação do presente](mundo/FUNDACAO_ATUAL_INDICE.md) desenvolve magia, vida dos reinos, natureza e região inicial. Ponteclara foi situada como proposta de trabalho no Vale das Várzeas, sul fértil de Shasmoe. **O passado permanece adiado por pedido do autor.**

A [expansão dos povos](mundo/POVOS_CONVIVENCIA_E_DESIGN.md) tem 54 fichas e demografia de trabalho. A criação ainda oferece os três povos originais; os novos moradores ampliam presença de povos no recorte sem implementar todas as opções ou alterar o censo raro. Lore, números e duração realista nunca devem substituir escolhas, fantasia e diversão.

A [história aprofundada — A Travessia das Lanternas](mundo/HISTORIA_A_TRAVESSIA_DAS_LANTERNAS.md) acrescenta um arco regional de resgate, exploração e disputa por rotas, com desejos e mudanças dos moradores. Há [cenas preparadas](mundo/CENAS_PONTECLARA_1_1.md) e [resumo da história](mundo/RESUMO_DA_HISTORIA.md). É roteiro futuro, ainda fora da versão 0.7.1.

## Desenvolver

```sh
node etapa_1_6/verificar.mjs
node scripts/preparar-pages.mjs
```

Leia [etapa 1.6](etapa_1_6/README.md), `DOCUMENTO_MESTRE.md` e `PLANO_DE_CONTINUIDADE.md`. São 255 casos atuais e 14 históricos separados; sete trajetórias reprodutíveis sem inserir recursos. VM/DOM não mede layout, diversão ou cinquenta horas. Evidência de navegador e limites ficam em `etapa_1_6/docs/VALIDACAO_INTERFACE.md`.

Código e HTML das etapas anteriores continuam congelados para validar migração. O comando de publicação agora gera a 0.7.1; não executar builds antigos como gate atual, pois eles regeneram entradas históricas. Repositório específico: `sapatenis132/fantasy-life`.
