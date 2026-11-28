# Etapa 1.6 · Água e Vozes — primeira fatia

28/11/2026 · Versão **0.7.1**, catálogo 3, dados de vida revisão 3. Continua o kernel 1.3 e os capítulos 1.4–1.5, preservados como fontes de migração. Esta é a primeira implementação da fundação do presente; combate tático e passado do mundo continuam fora desta entrega.

## O que jogar

**Água:** praça → Horta das Cobertas, onde Sabela atende 07–12 e 15–18 → Partilha dos Canais, onde Vessa está 07–12. Investigar medidas, pressão e desvio dá pistas; qualquer par permite agir. Reparar com Mãos livres e kit, usar Calço invisível, combinar turnos com os dois usuários ou abrir desvio produz resultados materiais diferentes. Mãos livres é ensinada gratuitamente por Maíra; o Calço pode ser aprendido com Vessa ou pelo livro no quarto. Os moradores adotam racionamento após duas jornadas desde o primeiro envolvimento; é possível rever o problema depois, sem promessa automática ou punição social.

**Música:** Nara fica no pátio 10–13, praça 13–18 e taverna 18–21, salvo apresentação. Tule está na Casa dos Cuidados 08–12 e 14–17. Ouça interesses e permissões; combine para o dia seguinte palco na praça às 18h, sessão curta no pátio às 18h ou repertório completo depois do repouso, às 19h. Participar não é obrigatório. Ajudar por vinte minutos paga uma vez, conforme o repertório; também é possível apenas ouvir.

Maíra e o moinho continuam acessíveis. Os novos projetos não exigem o núcleo. A criação permanece com três povos jogáveis; quatro novos NPCs introduzem humanos, kobolds, leshys e halflings no recorte, sem implementar o catálogo inteiro de 54 ancestralidades ou alterar censo raro.

## Verificar e gerar

```sh
node etapa_1_6/verificar.mjs
node scripts/preparar-pages.mjs
```

255 casos atuais e 14 históricos separados; sete trajetórias com ações e recursos iniciais normais, salvas em `evidencias/vidas/`. Contagens incluem regressões equivalentes das versões anteriores, não 255 situações narrativas novas. São 61 casos novos nesta fatia (43 de comunidade e 18 de interface), sobre os 194 anteriores.

`scripts/validar-browser.mjs` é uma bateria opcional de Chromium/Playwright. Requer um Chromium funcional no executor; aceita `FANTASY_LIFE_CHROMIUM` para indicar o binário. O wrapper local encontrado nesta sessão não possuía o executável, e o download foi bloqueado pela rede. Isso não conta como teste de layout aprovado; a revisão remota foi executada e está registrada separadamente em `docs/VALIDACAO_INTERFACE.md`.

## Organização

- `world.mjs`: três lugares e quatro ligações novas; agendas e corpos dos moradores; desvio altera uma aresta, sem fechar toda a região.
- `content.mjs`: extensão do catálogo 2, cujas opções permanecem idênticas. Conteúdo declarativo, sem comandos arbitrários em saves.
- `community.mjs`: consentimentos e notícias por fonte, prazos, evento musical, Foco e consequências.
- `life.mjs`: integração de hooks, migração validada e visão pública sem notícia distante automática.
- `ui.mjs` / `template.html`: cena central, quatro necessidades, até três atividades em destaque e restante recolhido; agenda e técnicas em consulta.
- `build.mjs`: jogo autocontido, recuperação 0.6 e revisão isolada em `/revisao-0-7/`.

## Limites

É uma fatia de situações e aprendizado, não implementação de todo o design. São 15 lugares jogáveis, não os 18 planejados; quatro dos cinco novos moradores preparados foram incluídos. Só há três técnicas novas e uma aplicação mágica com Foco. Não há novas raças selecionáveis, combate tático, slots de equipamento, panteão, história antiga, sistema completo de idiomas ou prova de cinquenta horas.

Ler `docs/DESIGN_E_IMPLEMENTACAO.md` e `docs/MIGRACAO.md`. As auditorias documentais da fundação 1.0 continuam registros da época da 0.6.0: executar seu cheque de build contra a entrada 0.7 acusa a atualização planejada. A bateria 1.6 verifica os originais e os snapshots, sem alterar o manifesto antigo para esconder diferenças.
