# Fantasy Life — continuidade 0.6.0

28/11/2026. Ponteclara 0.6.0 é a fatia atual da etapa 1.5, construída sobre a arquitetura 1.3. Não reiniciar o projeto.

Jogo: https://sapatenis132.github.io/fantasy-life/

1. Ler `DOCUMENTO_MESTRE.md`, `PLANO_DE_CONTINUIDADE.md`, `mundo/TERASTERA.md`, `mundo/ROTEIRO_DO_AUTOR.md` e `mundo/PREPARACAO_NARRATIVA.md`.
2. Ler `etapa_1_5/README.md` e `docs/DESIGN_E_IMPLEMENTACAO.md` dentro da etapa.
3. Executar `node etapa_1_5/verificar.mjs`.
4. Ler `etapa_1_4/docs/REVISAO_HUD_0_5_1.md`: cena e diário são apresentações separadas.
5. Conferir `etapa_1_4/evidencias/` e o estado de publicação em `PUBLICACAO.md`.

A direção atual é **RPG de fantasia**, com diário, exploração, evolução do personagem, mapa, relações, calendário e necessidades. Course of Temptation é a referência estrutural para as mecânicas destacadas pelo usuário; seu cenário e conteúdo adulto não fazem parte do projeto. **BitLife deixou de ser referência ativa.** A versão atual começa em um contexto adulto fixo; a continuidade aprofunda o ciclo de RPG. Nascimento, infância e simulação geracional não são entregas obrigatórias. Prioridades: escolhas, variedade e interface simples.

A versão anterior está em `/legado/`; saves separados e transferência explícita. A base histórica permanece em `base_original/` e `historico/`. O repositório oficial específico é `sapatenis132/fantasy-life`.

A primeira expedição está em `etapa_1_5/`. Fundação do presente 1.0 desenvolvida nos blocos 3–6; ler `mundo/FUNDACAO_ATUAL_INDICE.md` antes de retomar a 1.6. Passado adiado pelo autor. Saves 0.5 são migrados automaticamente com backup e cópia anterior em `/legado-0-5/`; o legado 0.4 continua separado.

A base de Terastera foi fornecida pelo autor. Preservar os nomes e distinguir fatos, rumores e propostas. A lenda da Guerra dos 3 está em `mundo/LENDAS_E_MEMORIAS.md`: Sol, Lua e Rei lutaram; a Tempestade venceu. Sua verdade histórica e suas identidades permanecem abertas, assim como as causas dos demais mistérios. A expansão 1.0 propõe Ponteclara no Vale das Várzeas, sul fértil de Shasmoe; é decisão de trabalho do assistente, não localização fornecida pelo autor.

Bloco 1 recebido em 27/11/2026: `mundo/TOM_POSSIBILIDADES_E_TEMPO.md`. Tom pelas escolhas; aventura como foco com liberdade de outras trajetórias; aprendizado e tempo voltados à diversão, sem duração realista excessiva ou obrigação repetitiva. A base do catálogo de povos também foi recebida; magia e capacidades já receberam expansão de design no bloco 3. Nenhuma duração nova foi implementada.

Bloco 2: `mundo/POVOS_PATHFINDER.md`. O autor escolheu raças de Pathfinder das comuns às raras. Consulta em Pathfinder 2e, com edição ainda não explicitada; 54 ancestralidades comuns/incomuns/raras. A referência não altera os três povos jogáveis da 0.6.0. A correção de tom vale para todos os reinos: estilos de campanha não são exclusivos de um país.

Expansão dos povos 1.0, desenvolvida a pedido do autor: ler `mundo/POVOS_CONVIVENCIA_E_DESIGN.md` e consultar `mundo/POVOS_CATALOGO_DESENVOLVIDO.md`. Dados em `mundo/POVOS_EXPANSAO.json`; auditar com `node mundo/scripts/verificar_povos.mjs`. População inicial proposta: 293 NPCs raros em Terastera, excluindo o jogador, com 16 das 23 ancestralidades em até dez. Há oito fichas de âncora, não 293 personagens completamente escritos. O protótipo 0.6.0 não ganhou raças novas.

Entrega atual: `mundo/FUNDACAO_ATUAL_INDICE.md` organiza quatro documentos, manifesto e auditoria dos blocos 3–6. Verificar com `node mundo/scripts/verificar_fundacao.mjs --self-test --write-report`: 71 condições documentais, 99 arquivos anteriores preservados e seis controles negativos. Próxima fatia implementável: migração, S03 (água) e S10 (palco); depois S07 (horta/confronto). Não confundir design com implementação.
