# Fantasy Life — documento mestre de design

Versão jogável 0.7.1 · Atualizado em 28/11/2026. Nome de trabalho. Estado e decisões atuais prevalecem sobre GDDs históricos.

## Identidade e prioridades

RPG de fantasia medieval textual, com exploração, evolução do personagem, relações e liberdade de trajetória. O jogador acompanha as experiências de uma pessoa por situações e escolhas, decide quais objetivos perseguir e pode consultar suas lembranças no diário. Há espaço para aventura, magia, ofícios, vínculos e vida cotidiana, sem classe definitiva ou herói obrigatório.

**BitLife deixa de ser referência ativa de design.** Menções anteriores pertencem ao histórico do projeto. Course of Temptation passa a ser a referência estrutural principal para calendário, agendas, relações, necessidades, treino e deslocamento entre lugares, adaptados ao RPG de fantasia. Life in Adventure e 1 in 8 Billion podem continuar como referências secundárias de escolhas e diversidade de personagens.

1. **Liberdade e escolhas significativas.** Iniciativa, consequências e meios diferentes para perseguir objetivos. A simulação serve às escolhas.
2. **Variedade profunda.** Meta: mesmo após 50 horas, não sentir a mesma experiência. Variar conflitos, abordagens, relações, oportunidades e consequências; textos cosméticos e contagem de eventos não comprovam a meta.
3. **Interface simples no celular.** A história deve aparecer primeiro. Complexidade no motor, sistemas secundários sob demanda e nenhuma lista enorme de obrigações no primeiro instante.

Escolhas e liberdade > consequências/variedade > profundidade sistêmica > gerenciamento. Qualidade, criatividade e profundidade têm prioridade sobre volume ou velocidade.

## Tom, trajetórias e ritmo — base recebida em 27/11/2026

O tom acompanha as escolhas e a trajetória do jogador: o mundo deve comportar experiências como uma campanha slasher ou uma vida mais tranquila. Essas trajetórias não ficam vinculadas obrigatoriamente a um reino; o contexto e as reações locais continuam coerentes. A aventura é o foco, com liberdade para construir outras formas de viver. As pessoas e os lugares preservam coerência e reações plausíveis às ações do personagem.

**O tempo deve favorecer diversão e escolhas.** Aprender uma língua, por exemplo, não deve exigir consumir um ano inteiro de calendário por imitação da vida real. Durações e curvas de aprendizado precisam oferecer utilidade perceptível e evitar sensação de obrigação. Valores exatos e soluções ainda serão projetados; a diretriz não foi implementada como um novo sistema na 0.6.0. Ler `mundo/TOM_POSSIBILIDADES_E_TEMPO.md`, que distingue a base do autor das aplicações propostas.

## Fundação narrativa vigente — Terastera

O cenário passa a ter como base **Terastera**, o grande continente apresentado pelo autor, com regiões frias, desérticas e tropicais. Os cinco países-reinos fornecidos são Shasmoe, Lorick, InverséeMonte, Utopía de Ralph e RegalisFundios; outros podem ser desenvolvidos depois. Ler `mundo/TERASTERA.md` para os fatos estabelecidos, rumores e questões abertas, `mundo/ROTEIRO_DO_AUTOR.md` para os blocos que o autor pode apresentar, e `mundo/PREPARACAO_NARRATIVA.md` para o trabalho de expansão. O autor fornece os pilares; o assistente desenvolve os detalhes depois. Priorizar tom, vidas possíveis, povos e magia antes de aprofundar lendas.

**Estado atual: design dos blocos 3–6 preparado e primeira fatia implementada na 0.7.0.** Ler `mundo/FUNDACAO_ATUAL_INDICE.md` e `etapa_1_6/README.md`. Ponteclara foi localizada como proposta no Vale das Várzeas, sul fértil de Shasmoe. S03 (água) e S10 (música/repouso) já têm escolhas e consequências executáveis; a preparação restante continua em design. O autor pediu explicitamente para não mexer no passado: bloco 7 adiado, sem causas, cronologia ou lendas novas. Calendário e idades do protótipo não fixam história do mundo. A versão 0.6.0 permanece congelada para migração e recuperação.

Fatos fornecidos pelo autor prevalecem sobre propostas do assistente. Rumores sobre demônios em RegalisFundios não confirmam sua presença. A versão lendária da Guerra dos 3 foi definida em 27/11/2026: Sol, Lua e Rei lutaram; a Tempestade venceu. A verdade histórica, as identidades e as causas dos demais mistérios permanecem abertas. Ler `mundo/LENDAS_E_MEMORIAS.md`. Documentar uma possibilidade não a torna cânone, nem autoriza expor informação secreta ao personagem.

## Povos — base recebida em 27/11/2026

O autor definiu usar as raças de Pathfinder, das comuns às raras, como base para os povos. A consulta de trabalho usa Pathfinder 2e e inclui comuns, incomuns e raras; a edição ainda não foi explicitada pelo autor. O índice consultado reúne 54 ancestralidades (8 comuns, 23 incomuns, 23 raras), registradas em `mundo/POVOS_PATHFINDER.md` e no inventário de referência associado.

Essa decisão orienta o catálogo a adaptar. Em 28/11/2026, o autor definiu a escala populacional: muitas raças raras têm até dez indivíduos da própria raça, além do jogador; algumas incomuns possuem pequenos povoados. Não universalizar o limite de dez nem atribuir números a cada raça sem desenvolvimento. Quantidades específicas, distribuição geográfica, história, culturas, heranças, características e regras jogáveis ainda serão desenvolvidas. Raridade da fonte não fixa porcentagem de encontros nem disponibilidade na criação. A versão 0.6.0 continua com os três povos originais do protótipo; não houve implementação das novas opções. O bloco de magia e capacidades recebeu expansão de design em `mundo/MAGIA_HABILIDADES_E_DONS.md`; não exige nova base do autor para começar a próxima fatia.

### Expansão dos povos 1.0 — 28/11/2026

O autor delegou o restante do desenvolvimento dos povos, levando Pathfinder em conta. A expansão de design está em `mundo/POVOS_CONVIVENCIA_E_DESIGN.md`, com 54 fichas em `mundo/POVOS_CATALOGO_DESENVOLVIDO.md` e dados em `mundo/POVOS_EXPANSAO.json`. Inclui 18 direções de herança, 16 comunidades mistas, oito personagens de referência, idiomas/contextos de comunicação e 12 situações abertas.

A proposta inicial de população adota Terastera inteira como escopo e exclui o jogador: 293 NPCs de ancestralidades raras, com 16 das 23 ancestralidades em até dez por povo. São números da expansão criada pelo assistente, não uma afirmação anterior do autor ou máximos permanentes. O censo não é público, e apenas oito indivíduos têm fichas de âncora. O registro futuro deve preservar identidades; revelar uma pessoa não gera uma nova cópia.

A integração respeita o fechamento de Lorick e as questões não resolvidas do cenário. Corpos e afinidades mudam maneiras de agir; formação, cultura, personalidade e conhecimento continuam distintos. A auditoria documental está em `mundo/evidencias/POVOS_AUDITORIA_1_0.json`; ela não testa nem implementa comportamentos no jogo. O protótipo segue 0.6.0.

## Expansão do presente 1.0 — 28/11/2026

O autor delegou desenvolver as demais etapas levando Pathfinder em conta e reservou o passado para depois. Foram preparados 18 disciplinas em seis grupos, quatro tradições, 24 efeitos originais, seis ritos, 12 talentos, oito traços e oito dons. São propostas com usos, limites e aprendizado útil cedo, sem classes obrigatórias ou longos períodos de obrigação. O potencial latente permanece um estado, não mais um dom cumulativo.

Os cinco reinos receberam cotidiano, oportunidades e grupos presentes; Lorick e RegalisFundios são desenvolvidos pelo exterior sem revelar seus interiores. Há seis ambientes e 18 famílias de encontro, incluindo perigos e descobertas. Ponteclara tem seis lugares novos planejados sobre os 12 publicados, cinco novas fichas de moradores sobre as cinco existentes (Iria/Nilo exclusivos) e dez situações novas sobre poço e moinho. Nenhum caminho de progresso depende de entregar o núcleo único.

Dados e relações: `mundo/FUNDACAO_ATUAL_1_0.json`. Verificar com `node mundo/scripts/verificar_fundacao.mjs --self-test --write-report`: 71 condições documentais, 99 arquivos anteriores idênticos e seis controles negativos. Essa evidência não executa sistemas novos nem comprova cinquenta horas. S03 (água) e S10 (palco) foram implementadas na 0.7.0, com migração e testes próprios; S07 (horta/confronto opcional) é a próxima fatia.

## Implementado agora — 0.7.0, Água e Vozes

Primeira fatia da 1.6 sobre o kernel existente, catálogo 3 e vida revisão 3. São 15 lugares (12 preservados e três novos: horta, canais e cuidados), quatro moradores com agendas (Sabela, Vessa, Tule, Nara), duas situações abertas e três técnicas. A criação mantém três povos; novas identidades de NPC incluem kobold, leshy e halfling. Não se altera demografia rara ou se implementa o catálogo de 54 raças por completo.

A água admite reparo com apoio e kit, reparo mágico com Calço, turnos consentidos ou desvio. Produção, renda posterior e caminho oficina–canais mudam; passarela é um projeto de retorno. A apresentação combina praça às 18h, sessão curta no pátio às 18h ou repertório completo às 19h, depois do repouso. O evento acontece sem exigir presença do jogador. Apoio tem trabalho, janela e pagamento único; relatos transmitem somente a decisão contada.

Mãos livres e Calço oferecem primeiro uso antes de domínio 60; Ponte de conversa nasce de ouvir interesses. Foco tem capacidade 2 nesta fatia e recuperação explícita de dez minutos em lugar seguro, sem cura, renda ou XP. Aparece só na consulta e nas opções pertinentes. Até três atividades ficam em destaque, com restantes recolhidas; cena, diário separado e quatro necessidades persistentes são mantidos.

Migração valida o catálogo anterior antes de converter. Mantém RNG, tempo, posses, escolhas e ações pagas interrompidas; nenhum kit retroativo. Backup antes da 0.7 e cópia 0.6 em chave própria. A bateria tem 255 casos atuais, 14 históricos e sete trajetórias; não demonstra cinquenta horas ou Android físico. Próxima fatia: S07 (horta/javali), decisões táticas, equipamento e retirada. Passado continua reservado.

## Aprofundamento narrativo — A Travessia das Lanternas

A pedido do autor, a história presente recebeu um arco regional em `mundo/HISTORIA_A_TRAVESSIA_DAS_LANTERNAS.md`, seis cenas em `mundo/CENAS_PONTECLARA_1_1.md` e resumo em `mundo/RESUMO_DA_HISTORIA.md`. Uma caravana atrasada leva a resgate e exploração, enquanto Adélia Varn usa a insegurança para ampliar controle comercial. Acidente, predador e abuso de acesso têm causas distintas; o poço, o frio e a comporta não se tornam peças de uma conspiração retroativa.

Moradores têm desejos, limites, mudanças e vidas próprias. Seis NPCs novos comuns foram preparados, sem alterar o censo raro. Aventura, relações, trabalho, descoberta e partida oferecem participações diferentes; não há herói obrigatório. Os quatro finais do moinho geram contextos de retorno sem reescrever flags, exigir núcleo único ou expor conhecimento privado.

É roteiro futuro, ainda não implementação. Código e build continuam 0.7.1. O passado do mundo segue reservado, incluindo causas dos mistérios e origem da presença. S07 continua a próxima fatia técnica; o arco da caravana aproveita depois o que for validado em risco, equipamento e retirada.

## Direção atual: viver um RPG pelo diário

Criar um personagem → escolher um objetivo → explorar lugares e conhecer pessoas → agir com os recursos e capacidades disponíveis → lidar com resultados → acompanhar a evolução pelo diário. Ações, deslocamentos, descanso e treino movem um calendário. O tempo não passa durante leitura ou navegação.

Exploração, desafios, combate, aprendizado, equipamentos, magia e relações precisam alimentar uns aos outros. Rotina cria encontros, oportunidades e decisões de preparo; necessidades influenciam a forma de se aventurar e devem ter soluções acessíveis. Evitar que comer, dormir e treinar se tornem a atividade dominante por repetição. O diário registra a experiência do personagem.

Nascimento, infância, envelhecimento até a morte e sucessão deixam de ser requisitos centrais ou etapas obrigatórias de desenvolvimento. Idade, origem e família continuam disponíveis como contexto e possíveis relações quando enriquecerem o RPG. O início adulto atual é uma base válida para desenvolver a experiência principal.

Course of Temptation orienta as mecânicas de relações, agendas, calendário, necessidades, treino e navegação por lugares. Nenhum cenário ou conteúdo adulto dessa referência faz parte do projeto. Habilidades, traços, talentos, povos e dons singulares devem produzir soluções e trajetórias de fantasia, não apenas números.

Aleatoriedade é parte do gameplay: encontrar circunstâncias inesperadas, lidar com informação incompleta e avaliar risco. Preparo, capacidade, relações e decisões mudam as alternativas e seus resultados. Não sortear novamente ao abrir menus; não usar surpresa como desculpa para ignorar intenção ou consequências.

## Regras de escolhas, pessoas e continuidade

Situações modulares ligadas ao estado persistente. Separar fatos, propostas e iniciativas. Cada opção precisa de intenção compreensível, condições, custos e resultados plausíveis. Consequências podem mudar acesso, recursos, conhecimento, relações, saúde e oportunidades posteriores. Recusar, investigar, negociar, guardar para depois e não interferir devem existir quando fizerem sentido. Fracasso pode custar algo e ensinar ou mudar a situação; não precisa ser uma tela vazia nem uma recompensa garantida.

NPCs têm identidades estáveis, conhecimento individual e relações direcionais. Não sabem automaticamente o que o jogador fez. Uma pessoa que foi embora não pode concluir uma conversa como se ainda estivesse presente. Não automatizar amizade, romance, crimes ou compromissos importantes. O mundo deve progredir também sem o protagonista, com profundidade proporcional à relevância.

## Interface e tempo vigentes

- **Cena central e painel do personagem.** Lugar, pessoas, ações e saídas ficam na área de jogo. Hora, condições e atalhos ficam na lateral em telas largas e em um painel recolhível no celular.
- Criar nome e origem primeiro; personalização adicional recolhida.
- Iniciativas locais e saídas aparecem junto da descrição. Pessoas presentes abrem a interação correspondente. Opções bloqueadas ficam em “Outras possibilidades”, com requisitos explicados.
- No celular, quatro medidores compactos de necessidades permanecem no cabeçalho durante a gameplay. Tocar neles abre os cuidados do lugar, com condições e custo antes de agir. A faixa acompanha a rolagem e não ocupa a área da narrativa.
- O painel reúne barras compactas de necessidades; Ficha/Habilidades/Mochila, Pessoas, Mapa, Agenda, Diário e Arquivos abrem janelas próprias. O painel recolhido preserva a leitura no celular.
- A sala mostra a situação atual; o resultado do último comando ocupa uma passagem breve. O diário reúne lembranças em janela separada e nunca substitui automaticamente a descrição do lugar.
- O mapa mostra lugares conectados e duração do caminho antes de viajar. Uma decisão interrompe o trecho e preserva sua duração restante.
- Retomar ou abandonar exige iniciativa. Nunca simular offline por padrão ou escolher pelo jogador.
- O kernel suporta perfis temporais. O legado permanece em dias; Ponteclara opera em minutos. O botão anual e as rotinas passivas antigas não definem a direção atual.
- Rotinas repetidas e períodos longos precisarão de automação opcional e resumos. Não expandir o jogo como uma lista infinita de tarefas de manutenção.

## Fundação implementada e preservada — 0.6.0

A arquitetura 1.3 foi preservada e estendida. A fatia 1.4 entrega criação de jovem adulto, identidade reutilizável, oito lugares em Ponteclara, calendário, três moradores com agendas, necessidades com recuperação, relações direcionais e amizade, cinco habilidades com técnicas aos 60 pontos, três traços, talentos por habilidade, três povos, dois dons despertos e um potencial latente que pode despertar.

Treino, trabalho e projetos ocupam tempo dedicado. Uma aula marcada tem horário e janela de chegada. Oportunidades são selecionadas em marcos fixos com contexto e intervalo; o resultado oculto do reagente é persistido. Exemplos conectados incluem livro, poço, passagem, lanterna, coleta noturna, descoberta compartilhada, encomenda especializada e devolução ou venda de um pacote encontrado. Resolver problemas com outro conhecimento ou dom muda o que o personagem aprende e faz depois.

O jogo está em [sapatenis132.github.io/fantasy-life](https://sapatenis132.github.io/fantasy-life/), no repositório separado [sapatenis132/fantasy-life](https://github.com/sapatenis132/fantasy-life). `docs/index.html` é o build autocontido atual. A versão 0.4.1 permanece em `/legado/`. A chave de save do laboratório 0.4.1 é separada; a transferência desse legado é explícita e recusa compromissos ainda ativos. A base original não foi alterada.

A etapa 1.5 amplia a região para doze lugares com a expedição opcional **O Moinho Afogado**. Três interesses podem ser acompanhados no diário sem contrato obrigatório. Origem fornece equipamentos iniciais diferentes; provisões e curativos tornam o preparo útil. A margem muda conforme a cheia; dois contatos possíveis são fixados pela seed e conservam identidade, agenda e memória individual. Um único contato está ativo por personagem.

O guardião aceita soluções por galeria, ferramentas/ofício, conhecimento mágico/dom, técnica de esgrima e confronto. Existe uma rota sem ouro e sem luta para todas as origens. A decisão na câmara tem quatro desfechos exclusivos: manter a roda e o vínculo, libertar a presença, extrair o núcleo ou preparar um novo pacto. Mudam trabalho, caminho curto, cuidados na margem, artefato utilizável e reação após relato. Maíra não sabe sua escolha até ouvi-la; o livreiro só conhece o núcleo quando o compra. Não há transmissão geral de rumores nesta versão.

Catálogo 2 com migração de 0.5 validada pelo catálogo anterior congelado. Preserva tempo, RNG, bens, compromissos, projetos, escolhas e trabalhos em andamento. Backup automático anterior à gravação, arquivo 0.5.2 independente em `/legado-0-5/`, legado 0.4.1 mantido em `/legado/`. A chave principal continua `fantasy-life-vida-1.4`; o backup usa o sufixo `-antes-0.6`.

Verificação: **194 casos do conjunto atual** (71 de arquitetura, 43 de vida, 28 de HUD, 41 do capítulo e 11 da interface nova), outros 71 da fundação 0.5.2 e 14 históricos. As regressões das duas versões têm casos equivalentes; não somar como funcionalidades distintas. Inclui 100 expedições e comparação de 200 confrontos, quatro trajetórias jogadas sem inserção de recursos e inspeção de três viewports CSS. Não comprovam diversão, equilíbrio ou 50 horas. Evidências em `etapa_1_5/evidencias/`; HUD anterior preservada em `etapa_1_4/docs/REVISAO_HUD_0_5_2.md`.

## Limites e próximos blocos

A primeira aventura conecta a vila aos arredores; o volume de conteúdo continua pequeno. Combate completo, equipamentos aprofundados, magia variada, explorações extensas, facções e mundo amplo ainda precisam ser desenvolvidos. NPCs têm uma base de agenda e vínculo; objetivos, personalidade reativa e desenvolvimento autônomo ainda precisam de profundidade. Economia, curva de aprendizado e raridade de dons são provisórias. Contexto familiar e origens variadas podem ser ampliados conforme a utilidade para o RPG; nascimento e simulação geracional ficam como possibilidades sem prioridade definida.

A direção permanece: ampliar combinações e consequências antes de despejar centenas de eventos. Trabalho imediato: **fundação narrativa de Terastera e revisão da região inicial**. Depois, retomar a **1.6 — aprofundar a primeira região e o risco**, com combate de decisões táticas, equipamento, magia e consequências tardias. O roadmap deve aprofundar o que o personagem pode viver e fazer. Veja `PLANO_DE_CONTINUIDADE.md` e `etapa_1_5/docs/DESIGN_E_IMPLEMENTACAO.md`.
