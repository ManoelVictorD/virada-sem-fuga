# Especialistas e vereditos do Virada Sem Fuga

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

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| GoogleChrome/workbox (PWA) | Plano da noite disponível offline, no aparelho, sem cadastro na hora do fogos | service worker do shell; registros locais em src/lib/store.js |
| heroui-inc/heroui-native (A108, 2026-12-31) | Componente acessível por padrao: foco visível, rótulo ligado ao campo e alvo de toque generoso | index.html com label/aria-describedby por campo e gate axe 0 critical/serious no CI |
| lobehub/lobe-ui (A108, 2026-12-31) | Identidade própria sem copiar biblioteca: noite roxa, rosa e dourado com hierarquia calma para tutor ansioso | src/styles.css layout noite e detector de semelhanca contra modelo e irmaos abaixo de 0,70 |
| microsoft/playwright (Testes) | Console silencioso e regressao visual: erro na tela na noite da virada e falha do produto, não do tutor | job de gate visual em .github/workflows/ci.yml |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
