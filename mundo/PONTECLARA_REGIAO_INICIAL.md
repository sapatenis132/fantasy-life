# Ponteclara e o Vale das Várzeas — expansão 1.0

28/11/2026 · Bloco 6, preparação original 1.0. **A 0.7.1 já implementa S03/S10 e parte dos lugares e moradores abaixo; o restante continua em design.** Aprofundamento posterior de história: `HISTORIA_A_TRAVESSIA_DAS_LANTERNAS.md`, `CENAS_PONTECLARA_1_1.md` e `RESUMO_DA_HISTORIA.md`. O autor delegou o desenvolvimento e pediu para deixar o passado do mundo para depois. Esta expansão trabalha relações, condições presentes e situações abertas. Não inventa a origem do moinho, da presença, da vila ou dos conflitos continentais.

## Uma região para escolher uma vida

**Decisão de trabalho desta expansão:** Ponteclara fica no **Vale das Várzeas, faixa fértil meridional de Shasmoe**. O lugar é uma vila de passagem e trabalho, com campos, bosque, canais e um rio. O frio moderado chega em noites irregulares; as plantações produtivas atraem comércio e disputa. A vila não resume toda Shasmoe nem é isolada de seu poder: contratos de terra, abastecimento e escravidão existem na região mais ampla. A primeira fatia não começa impondo uma missão política ou propriedade de outra pessoa ao protagonista.

A população total e sua composição exata ficam abertas até o mapa de habitação; os moradores abaixo não são um censo da vila. A paisagem dá contraste: telhados úmidos, vozes do mercado, cobertura de hortas, reflexos azuis no rio e um bosque que escurece antes da praça. O jogador pode passar a noite conversando, aceitar trabalho de manhã e explorar quando tiver um motivo. Não existe obrigação de resolver o moinho antes de cozinhar, estudar ou sair da região.

O personagem adulto tem um quarto e uma origem de trabalho conforme o protótipo. Nascimento, família, dívida e vínculos anteriores serão escolhas opcionais, não biografia imposta. Nenhuma raça rara é obrigada a ser celebridade, última sobrevivente ou alvo de captura. Reações dependem de quem reconhece o que vê e do contexto.

## O primeiro contato com o jogo

Na futura revisão de entrada, a cena começa com o lugar e um detalhe presente, sem mural de tarefas. Exemplo de direção textual, ainda não substituindo a 0.6.0:

> Pela janela, você vê a praça ganhar suas primeiras bancas. Uma carroça espera perto do poço; alguém pendurou uma lanterna apagada na oficina. Você tem a manhã livre.

Três entradas visíveis: **ir à praça**, **consultar o que trouxe**, **escolher um interesse**. A terceira é opcional e oferece conhecer pessoas, aprender algo ou explorar, sem atribuir contrato. Não abrir criação de família, ficha completa, calendário e tutorial simultaneamente. A faixa de necessidades continua pequena e sempre acessível; o diário guarda acontecimentos quando o jogador quiser consultá-lo.

Ao chegar a cada lugar, mostrar no máximo três ações de destaque e as saídas pertinentes; ações complementares ficam em uma lista acessível. A seleção prioriza a situação atual e a intenção acompanhada pelo jogador. Não esconder ajuda essencial por ela não ter sido escolhida como interesse.

## Lugares e caminhos

Os **12 IDs publicados permanecem**: `casa`, `praca`, `mercado`, `taverna`, `oficina`, `patio`, `bosque`, `poco`, `margem`, `mirante`, `moinho`, `camara`. A casa continua o quarto do personagem; poço e margem não são o mesmo lugar. Os caminhos, minutos e requisitos da 0.6.0 continuam sendo a verdade do jogo até uma migração.

| Novo lugar proposto | Ligação local / duração proposta | O que permite fazer |
|---|---|---|
| Horta das Cobertas (`horta`) | Praça, 15 min; canais, 10 min | Cultivar, discutir uso de água, aprender Natureza, observar rastros |
| Cozinha do Pátio (`cozinha`) | Taverna, 5 min; praça, 10 min | Cozinhar, fazer serviço, comer, organizar refeição e ouvir quem está presente |
| Partilha dos Canais (`canais`) | Oficina, 15 min; horta, 10 min | Inspecionar comportas, reparar, negociar turnos e enfrentar limo num tanque separado |
| Casa dos Cuidados (`casa_cuidados`) | Praça, 10 min | Curativos, Medicina, repouso assistido e convivência com consentimento |
| Pouso das Esteiras (`pouso`) | Mercado, 10 min | Contratos de transporte, hospedagem e notícias com fonte identificada |
| Pedreira Clara (`pedreira`) | Pátio, 25 min; bosque, 20 min | Obter material, experimentar ancoragem e escolher uma rota alta de carga |

Estas ligações ampliam para **18 lugares planejados**, sem desbloquear os caminhos condicionais do moinho. A pedreira tem uma área de trabalho segura e bordas sinalizadas; não é uma armadilha letal na primeira visita. O mapa regional posterior pode ligar Ponteclara ao Entreposto dos Muitos Bolsos, já proposto para as estradas de Shasmoe. Não se fixa distância nacional antes do mapa.

## Pessoas que vivem mesmo quando não oferecem missão

Horários abaixo são propostas para novos comportamentos; os já publicados são preservados. A agenda dá localização provável, mas encontros, necessidades ou compromissos podem mudar uma pessoa de lugar. Mudanças precisam de motivo e registro. Nenhum NPC acompanha permanentemente o jogador por ter recebido um presente.

| Pessoa / presença | Desejo, voz e contradição | O que sabe e o que não sabe |
|---|---|---|
| **Maíra**, anã, oficina; horários atuais mantidos | Quer peças confiáveis e tempo para um trabalho próprio. Fala por observações concretas, gosta de ensinar e se irrita quando transformam ajuda em obrigação | Conhece sua oficina, encomendas e relatos que recebeu. Não conhece o desfecho do moinho antes de testemunhar ou ouvir o jogador |
| **Livreiro**, humano, mercado e taverna; agenda atual | Quer vender e ser levado a sério como leitor. Faz perguntas curtas sobre uso do livro; aceita dizer que não conhece um texto | Sabe estoque, procedência declarada e negociações próprias. Não lê carta selada ou identifica autor pelo brilho mágico |
| **Breno**, elfo, pátio de manhã e taverna à noite | Quer uma prática de combate útil sem humilhar iniciantes. Usa humor seco; competitivo, pode demorar a admitir que alguém encontrou outra solução | Conhece técnicas que pratica e o que presencia. Ser elfo não lhe dá notícias atuais do interior de Lorick |
| **Iria OU Nilo**, margem, conforme seed atual | Iria prioriza segurança e cobra planos concretos; Nilo prioriza caminho e ferramentas, pesa esforço contra utilidade. Cada um aceita discordância por razões diferentes | Só o contato ativo ocupa a pauta. Conhece sua margem e conversas. Não é substituído pelo outro se morrer ou se afastar |
| **Sabela**, humana, horta 07–11 e 15–18, cozinha ao meio-dia | Quer escolher o que plantar e vender sem perder acesso à água. Fala com calma até alguém tratar seu tempo como gratuito. Ama experiências com sabores, mas teme perder a safra útil | Sabe seus turnos, plantas e o acordo que assinou. Não conhece contas privadas dos vizinhos nem a causa do frio |
| **Daro**, orc, cozinha 06–09 e 16–21, mercado 10–12 | Quer servir uma boa refeição e montar reservas para dias fracos. Fala em porções e pessoas concretas; é generoso e controla demais a ajuda recebida | Sabe seus fornecedores e refeições servidas. Ouvir um rumor numa mesa não comprova a alegação |
| **Tule**, leshy, Casa dos Cuidados 08–12 e 14–17, horta ao entardecer | Quer tratar com consentimento e aprender condições que não vive em seu próprio corpo. Voz direta, humor sobre instrumentos; recusa ser tratado como planta decorativa | Sabe sinais examinados e história que cada paciente contou. Não sente a saúde da vila inteira nem conhece diagnósticos pelo nome |
| **Vessa**, kobold, canais 07–12, oficina 14–17 | Quer reconhecimento pelo projeto de distribuição. Desenha para explicar e odeia ter de repetir; pode defender uma solução elegante demais para os recursos disponíveis | Sabe peças inspecionadas e medições registradas. Não conhece intenção de quem alterou uma alavanca sem prova |
| **Nara**, halfling, pouso 10–13, taverna 18–21 | Quer compor uma apresentação que acolha iniciantes e também pagar o próprio trabalho. Responde com exemplos sonoros; teme ser vista apenas como entretenimento gratuito | Conhece seus acordos, repertório e conversas. Não conhece Ralph pessoalmente por ser halfling nem transmite sorte dele |

**Visitante opcional:** Crispa do Fio Claro usa a identidade `anadi_01` já registrada em `POVOS_EXPANSAO.json`. Uma encomenda pode levá-la ao pouso numa visita previamente estabelecida, sem duplicá-la ou somar outra anadi ao censo. A versão inicial não precisa dessa visita para nenhum caminho essencial. Sua forma verdadeira e quem a conhece seguem consentimento e memória individual. Os outros sete personagens raros de âncora permanecem onde suas fichas permitem; não são todos reunidos para decorar a vila.

### Relações com várias direções

Maíra respeita a precisão de Vessa, mas não promete financiar todo projeto; Vessa interpreta um pedido de orçamento como falta de confiança. Daro compra de Sabela e prefere estabilidade a uma variedade que possa faltar. Sabela gosta das ideias de Nara para feira e não quer perder uma manhã inteira preparando palco. Tule quer espaço silencioso para repouso; Nara pode adaptar o espetáculo, se alguém explicar a necessidade em vez de mandar que pare de tocar.

Esses vínculos não exigem que todos odeiem alguém. Um almoço, uma aula e um reparo podem revelar lados diferentes. Amizade requer iniciativa e resposta; romance, se futuramente implementado, envolve adultos, interesse recíproco e possibilidade de recusa, sem barra de presentes que compra consentimento. Mentoria, rivalidade e parceria de trabalho têm valor independente.

O registro futuro de informação usa `observador`, `fato`, `fonte`, `quando`, `certeza` e `permissao_de_compartilhar`. Um relato falso recebido é uma crença do ouvinte, não a verdade do narrador. Um segredo confiado não é liberado para toda a rede de relações.

## Doze situações abertas e conectadas

São situações de presente, não uma ordem de campanha. **As duas primeiras existem no protótipo; as outras dez são preparação.** Nem todas começam simultaneamente. Na entrada futura, apenas uma oportunidade civil está em destaque; os demais assuntos surgem por presença, observação, relação ou iniciativa. Nenhum relógio começa por apenas abrir o diário.

### S01 · O poço e a passagem — existente

**Vontade de envolvimento:** conseguir água, aprender ou ajudar alguém. Preservar todas as condições, soluções por técnica/dom e consequências publicadas. **Abordagens:** investigar marcas por Observador ou Ofício 30; conduzir as runas por Arcanismo 30; ouvir a presença por Eco espiritual. Também é possível buscar formação e voltar ou deixar o problema enquanto usa os cuidados alternativos existentes. Não inventar doença ou sabotagem para transformar esse conteúdo em outra missão.

**Conhecimento e retorno:** o personagem aprende o que examinou; Maíra só reage ao que viu ou recebeu em relato. Resolução pode alimentar uma conversa sobre cuidado de estruturas, sem gerar pagamento repetido ou acesso automático ao moinho. Fonte de verdade: código 0.6.0.

### S02 · O Moinho Afogado — existente

**Interesses atuais:** ferramentas, voz ou travessia; o jogador pode seguir qualquer um ou nenhum. **Abordagens de acesso:** reconhecer/contornar o guardião, desativar por ferramenta ou conhecimento, usar os caminhos de magia/dom existentes, ou confrontar aceitando risco. Preservar acesso gratuito sem luta e os requisitos de cada rota.

**Quatro decisões exclusivas, sem reescrita de saves:** reparar mantém a presença vinculada e abre manutenção; libertar interrompe a roda, libera a presença, caminho e coleta; extrair retira o núcleo e mantém suas consequências atuais de uso ou venda; renovar requer preparação e estabelece cooperação voluntária com benefícios próprios. Não mudar valores publicados ou cobrar manutenção retroativa. A renovação pode ser aprofundada depois com consentimento e cuidado compartilhado, sem transformar os outros finais em erro de jogo.

**Conhecimento e retorno:** a presença só fala do que percebe; o contato da margem e Maíra precisam de relato ou presença. Não definir quem fez o vínculo, época ou função antiga. Retornos novos devem aceitar os quatro finais: sem moinho funcionando, pode haver trabalho de transporte e horta; sem núcleo, outro projeto não pode exigi-lo como item único obrigatório.

### S03 · Água de quem chega primeiro

**Gancho:** Sabela recebe menos água durante seu turno; Vessa pede uma medição conjunta. **Verdade atual:** uma comporta empena sob carga e perde água para um desvio aberto; não há sabotador definido. **Pistas independentes:** diferença entre marca de nível e registro de Vessa; ruído da peça sob pressão; um trecho úmido onde a água deveria estar baixa. Ver o desvio prova vazamento, não intenção.

**Escolhas:** reparar com peça da oficina, gastando tempo de trabalho e obtendo fluxo estável; negociar turnos menores para todos, com aceitação e produção reduzida; abrir canal temporário e preservar a horta agora, ocupando a passagem de carroças até a recomposição. Ameaçar alguém pode impor uma distribuição por pouco tempo e causar denúncia, sem consertar vazamento.

**Sem intervenção:** depois de duas jornadas de irrigação efetivamente simuladas, os usuários combinam racionamento. A horta continua acessível; alguns produtos ficam mais caros. **Sabem:** Vessa conhece medição; Sabela conhece sua perda; Maíra avalia peça quando a examina. **Retorno:** escolher quem mantém a solução, serviço remunerado ou associação. Não transformar o jogador em zelador diário obrigatório.

### S04 · Sementes para esta noite

**Gancho:** uma entrega chega com duas caixas úmidas e uma previsão local de geada, feita por observação e explicitamente incerta. **Verdade:** nem todas as sementes cabem sob cobertura. **Pistas:** contagem aberta, tecido disponível e temperatura medida na horta; três fontes mostram o problema sem adivinhar o clima continental.

**Escolhas:** priorizar alimento de ciclo curto, reduzindo variedade; construir cobertura com materiais que seriam usados em outro projeto; compartilhar guarda em casas voluntárias, expondo a carga a mais deslocamento e confiança. Comprar capacidade extra é possível se houver recurso, sem ser a única saída.

**Prazo:** só após aceitar acompanhar a entrega, mostrar o entardecer como limite e opção de delegar. Recusar faz Sabela escolher produção segura. A geada é sorteada e salva antes do compromisso, não quando se escolhe a caixa. **Retorno:** sabor novo, produção estável ou relação de colaboração, conforme a escolha. Sabela não garante resultado e não pune quem avisou que não ajudaria.

### S05 · A carga com duas etiquetas

**Gancho:** no pouso, um embrulho tem destinatários diferentes no exterior e na nota interna apresentada pelo transportador. **Verdade atual:** uma etiqueta de outra carga foi colada por engano nesta remessa; não é prova de trama internacional. **Pistas:** número de volume, peso registrado e recebedor que reconhece o conteúdo ao vê-lo com autorização.

**Escolhas:** mediar conferência com ambos e atrasar partida; entregar segundo contrato externo e deixar disputa formal registrada; guardar a carga com recibo e cobrar apenas custódia acordada. Abrir sem autorização produz informação e quebra de confiança; furtar cria lesado e evidência concreta.

**Sem intervenção:** o transportador retém a carga e perde a janela de partida; há outro trabalho depois. **Sabem:** Livreiro entende sua nota se consultado, Daro reconhece apenas seu pedido, transportador conhece o trecho que fez. **Retorno:** contrato de transporte, reputação com uma pessoa ou obrigação de reparação. Ninguém descobre o caso em outro país sem fonte.

### S06 · Luz onde alguém precisa passar

**Gancho:** uma pessoa quase cai num trecho entre cuidados e praça. **Verdade atual:** a iluminação está mal distribuída, não encantada. **Pistas:** sombra sob o beiral, relato de quem caiu e teste de visibilidade realizado ao escurecer.

**Escolhas:** instalar a lanterna com técnicas e projeto já conhecidos, custando material e beneficiando o trecho; combinar escolta em horários determinados, usando disponibilidade real de voluntários; mudar o percurso e marcar o desnível, adicionando cinco minutos à rota noturna. Lume arcano ajuda uma pessoa por vez, não substitui iluminação pública permanente.

**Sem intervenção:** Tule marca o trecho e pede que pacientes usem a rota mais longa. **Sabem:** Tule conhece o relato; Maíra conhece o suporte; quem ficou em casa não presenciou a queda. **Retorno:** serviço de instalação ou percurso seguro. O projeto de lanterna publicado não é alterado retroativamente; uso público novo requer uma encomenda própria.

### S07 · A horta pisada

**Gancho:** sulcos surgem perto das cobertas. **Verdade atual:** um javali-couraça atravessa à procura de raízes acessíveis. **Pistas:** pegadas, cerca empurrada de fora e observação ao entardecer; nenhuma acusa automaticamente um vizinho.

**Escolhas:** redirecionar passagem e proteger canteiros, usando espaço cultivável; montar barreira e afastar, com trabalho e possível retorno do animal; caçar, com perigo e decisão sobre aproveitamento, eliminando aquele indivíduo. Uma pessoa pode preferir não participar da caça.

**Pressão:** avança por duas visitas de campo relevantes, anunciando marcas novas; não por abrir menus. Sem ajuda, Sabela protege as variedades principais e perde parte da colheita. **Retorno:** mudança de caminho, renda com serviço ou alimento finito. O mesmo javali não reaparece para novo pagamento; um novo animal exigiria contexto distinto e intervalo.

### S08 · A carroça do barranco

**Gancho:** uma roda fica presa na borda da pedreira; há um carregador machucado e uma carga que pesa demais para a ancoragem. **Verdade:** a corda está segura para a pessoa, não para toda a carroça. **Pistas:** fibra cedendo sob carga, posição do eixo e avaliação de Breno ou Maíra se presentes.

**Escolhas:** retirar a pessoa primeiro e abandonar parte da carga; montar outra ancoragem com ferramenta e tempo, mantendo alguém em proteção; desmontar e repartir o peso, consumindo a janela de entrega. Magia pode sustentar parte por três ações; não apaga diferença de peso.

**Urgência:** a cena só entra em risco ativo quando o jogador chega e vê a condição; cada ação longa mostra o estado da ancoragem antes de confirmar. Chamar ajuda é uma opção, com tempo conhecido. **Retorno:** recuperar mercadoria, tratar ferimento, negociar pagamento perdido. Não exigir perfeição para salvar a pessoa, e não equiparar perda de barril a morte inevitável.

### S09 · Uma notícia que custa caro

**Gancho:** alguém no pouso vende uma suposta resposta recente vinda de Lorick. **Verdade atual:** o vendedor copiou uma mensagem que estava em custódia externa; não cruzou a fronteira. **Pistas:** frase presente na cópia depositada, data incompatível com a própria viagem declarada e compra de papel testemunhada localmente. As três podem ser obtidas por vias independentes e nenhuma revela interior de Lorick.

**Escolhas:** mostrar provas em privado e exigir restituição; denunciar com testemunhas e expor o comprador a publicidade; advertir apenas quem pediu ajuda, preservando privacidade e deixando risco a outros. Extorquir o vendedor é possível como ação assumida, com efeitos sobre vítima e prova.

**Sem intervenção:** a oferta continua até uma pessoa contestar ou o vendedor partir, por agenda local. Breno pode comentar o efeito da espera sem ter notícias secretas. **Retorno:** serviço de conferência ou conflito com o vendedor, não acesso a Lorick. Uma carta sem autenticação continua alegação no diário.

### S10 · Um palco e uma janela aberta

**Gancho:** Nara quer apresentar música no pátio; Tule tem pacientes que precisam de repouso perto dali. **Verdade:** ambos têm pedidos legítimos, com horários parcialmente sobrepostos. **Pistas:** agenda aberta da apresentação, janela da casa e conversa com pacientes que consentem em opinar.

**Escolhas:** mudar o palco para cozinha ou praça, com menos recursos de som; fazer sessão menor e reservar outra noite para o repertório completo; combinar horário e proteção acústica com ajuda, dividindo custo e ocupação. Ocultar o som por magia deixa o espetáculo dependente de uma pessoa e afeta o que os músicos ouvem.

**Sem intervenção:** Nara faz uma sessão curta, guarda a peça principal e paga menos participantes. **Retorno:** tocar, construir suporte, convidar alguém ou compor com sons do bosque. Não transformar toda festa em investigação sinistra. O conflito pode terminar em amizade e experiência agradável, sem traidor secreto.

### S11 · Cuidado não é silêncio comprado

**Gancho:** um trabalhador com ferimento pede tratamento e não quer que o contratante conheça seus detalhes. **Verdade:** precisa descansar e teme perder a próxima diária; não há diagnóstico secreto predefinido de ancestralidade. **Pistas:** exame consentido, relato da pessoa e descrição das exigências do próximo serviço.

**Escolhas:** pagar ou trabalhar para custear repouso, preservando privacidade; negociar substituição com informação mínima autorizada; adaptar tarefa com a própria pessoa, aceitando recuperação mais lenta e limite claro de esforço. Revelar o ferimento sem permissão pode obter ajuda e quebrar confiança; é uma decisão com consequência, não um atalho gratuito.

**Pressão:** antes de confirmar trabalho, informar risco do esforço. Recusar a pauta não bloqueia atendimento básico oferecido por Tule; cuidado avançado depende de recursos locais. **Retorno:** aprender Medicina acompanhada, criar fundo de cuidado ou amizade, sem cobrar gratidão ou romance como prêmio. Cura mágica pode estabilizar, não eliminar a escolha laboral.

### S12 · Bancada para mais de uma pessoa

**Gancho:** Maíra recebe pedidos demais para uma bancada e Vessa quer um horário para seu protótipo. **Verdade:** espaço e supervisão são limitados; ferramenta cara não resolve sozinha. **Pistas:** agenda de trabalho, medição de espaço e projetos mostrados pelos próprios responsáveis.

**Escolhas:** reservar turnos de aprendizagem, reduzindo encomendas remuneradas; construir bancada coletiva com contribuição e regras de uso; contratar apoio para serviços simples, com divisão de renda e responsabilidade. Apropriar-se de ferramenta ou excluir alguém por conveniência também deixa memória e possibilidade de contestação.

**Sem intervenção:** Maíra atende parte das encomendas e deixa o protótipo para depois, sem punir o protagonista por não ser gestor da vila. **Retorno:** mentoria, trabalho especializado ou projeto próprio. O objetivo é abrir vida de ofício interessante, não obrigar o aventureiro a administrar uma planilha de produção.

## Pressão e autonomia sem transformar lazer em dívida

Uma situação pode estar **latente, conhecida, assumida, em mudança, resolvida ou deixada aos envolvidos**. Conhecer não equivale a aceitar. Compromisso só existe após escolha explícita, com prazo visível, local e possibilidade de avisar ou delegar. Recusar permite que NPCs decidam; não precisa converter tudo em catástrofe.

Três escalas bastam no primeiro recorte: ações dentro de uma cena urgente; jornadas locais com situação assumida; retornos após viagens. Guardar fatos e próximos acontecimentos relevantes, sem simular cada morador por minuto. Saltos longos apresentam antes os compromissos conhecidos. Não há progressão offline automática.

Agendas autônomas geram acontecimentos pequenos: Vessa mede canal, Daro muda fornecedor, Nara ensaia, Sabela protege parte da horta. O jogador pode ver, ouvir depois por uma fonte ou nunca saber. O motor não precisa narrar toda ação invisível no diário.

## Três trajetórias para verificar agência

**Explorador:** começa por margem e moinho; volta ferido ou com descoberta; conhece Tule; aceita a carroça do barranco porque já tem corda; decide se mantém trabalho local ou segue viagem. Pode nunca participar do palco ou resolver a oficina.

**Artesão:** aprende com Maíra; faz lanterna; conhece Vessa; escolhe entre remuneração e bancada coletiva; prepara reparo da água. Pode abordar o moinho por ofício ou ignorá-lo sem ficar sem progressão.

**Personagem de relações e cuidados:** ajuda numa refeição, resolve horário da música, aprende idiomas com visitantes, cuida de alguém e investiga a mensagem falsa se convidado. Competências sociais oferecem resultados próprios, sem transformar toda interação em aumentar confiança até liberar luta.

Estas são **sequências de ensaio, não histórias obrigatórias**. Na implementação, comparar dinheiro, informação, vínculos, tempo de rotina e alternativas abertas. Se todas exigirem o mesmo item e terminarem no mesmo final, a preparação falhou em produzir agência.

## Contrato de integração com a 0.6.0

1. Preservar os 12 lugares, identidades, condições de caminho, cinco habilidades, escolhas, flags e pagamentos únicos. Iria/Nilo seguem a seed salva; morte ou ausência não autoriza substituição conveniente.
2. Preservar os quatro finais do moinho e não cobrar custos novos em saves já resolvidos. Nenhuma nova situação exige o núcleo único para continuar a campanha.
3. Manter alterações propostas fora do catálogo publicado até existir migrador. Eventos anteriores continuam registrados como vividos; novas falas não fingem presença no passado.
4. Implementar primeiro S03 e S10 junto a uma técnica, dando contraste entre problema material e convivência. Usar S07 depois para o primeiro confronto tático opcional. Não lançar todas as dez situações novas junto com seis menus novos.
5. Auditar rumores, participantes, fontes, custos e retomada de ações. Testar um personagem sem dom e cada um dos quatro finais já salvo. Repetição e cinquenta horas exigem sessões humanas posteriores.

O passado do continente permanece reservado ao autor. Este recorte já permite avançar a preparação e planejar a 1.6 sem escrever outra guerra, profecia, origem de monstro ou explicação antiga do moinho.
