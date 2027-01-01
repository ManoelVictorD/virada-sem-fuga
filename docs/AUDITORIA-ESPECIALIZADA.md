# Auditoria especializada do Virada Sem Fuga

Produto do tipo Web/PWA, lote de 31/12/2026, row 4006 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

Fogos do Réveillon fazem cães e gatos fugirem e se acidentarem, com risco maior para animal idoso, cardíaco ou epiléptico, e o tutor só prepara a casa na última hora (GDF/Secretaria de Proteção Animal do DF, dezembro/2026).

PWA com plano de Réveillon para cão e gato contra fuga por fogos: risco calculado, quarto seguro, identificação, horário passo a passo e texto para vizinhos, com orientação do GDF de dezembro de 2026.

## Fatos deste documento

- Campos de entrada: especie, idade, saude, reacao, comodo, identificado, companhia.
- Fontes com data: gdf (2026-12-28); saude (2026-12-28); identificacao (2026-12-28); lei-df (2026-12-28).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos de 31/12/2026

- AUD-01 PASSA design e personalidade: noite roxa, rosa e dourado com ceu de fogos em src/styles.css, identidade propria de Reveillon conferida contra vizinhos, sem gemeo de painel generico e semelhanca abaixo de 0,70.
- AUD-02 PASSA layout visual: screenshot desktop, tablet e mobile olhado na rubrica do gate visual, sem overflow da barra de risco, sem sobreposicao do toast e sem corte do plano nos 3 viewports.
- AUD-03 PASSA UX e navegacao: percurso exercitado de responder especie, idade, saude e reacao ate o roteiro da noite, foco visivel, teclado conferido por scripts/teclado-check.mjs e estados vazio e de erro nomeados.
- AUD-04 PASSA acessibilidade e performance: axe sem critical ou serious em scripts/axe-check.mjs, contraste AA da paleta noite, budget em scripts/performance-budget.mjs e bloco forced-colors na folha principal.
- AUD-05 PASSA front-end codigo e console: console silencioso no gate, innerHTML proibido por scripts/sem-innerhtml.mjs, estado local validado em src/lib/store.js e lint real em scripts/lint-real.mjs.
- AUD-08 PASSA arsenal aplicado: referencia Workbox sustentou o offline, referencia de componente acessivel sustentou rotulo e foco, referencia de identidade sustentou a noite propria, cadeia em docs/ARSENAL-APLICADO.md.
- AUD-09 PASSA cetico independente: segunda verificacao tentou refutar os PASSA e achou o canario em http, a faixa de controle literal em validators.js e o runbook sem rollback; os tres corrigidos nesta passada com teste.
