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

## Vereditos por disciplina em 31/12/2026

Referencia, decisao e evidencia por departamento; N/A somente por
superficie inexistente neste PWA, nomeada na propria linha.

- ESP-01 Produto PASSA: dor da fuga por fogos com fonte GDF de dezembro de 2026 e plano acionavel na noite da virada.
- ESP-02 Arquitetura PASSA: nucleo em src/lib/core.js e dados em src/lib/dados.js, interface em src/ui.js e persistencia isolada em src/lib/store.js.
- ESP-03 UX, UI e design system PASSA: identidade noite propria, tokens em src/styles.css e design-lint no CI.
- ESP-04 Front-end PASSA: PWA sem framework, console silencioso e estados conferidos no gate visual.
- ESP-05 Back-end e API N/A superficie: nao ha servidor nem API, tudo roda no aparelho do tutor.
- ESP-06 Dados e BI PASSA: painel de risco com filtros, abas e tabela ordenavel sobre os sinais do plano, fontes com data em dados.js.
- ESP-07 Mobile PASSA: PWA instalavel e responsivo, plano disponivel offline no celular na noite dos fogos.
- ESP-08 Desktop N/A superficie: nao ha aplicativo desktop nem Electron.
- ESP-09 IoT e embarcado N/A superficie: nao ha firmware nem aparelho conectado.
- ESP-10 Cloud, DevOps e SRE PASSA: Pages, uptime da pagina, release com atestacao e rollback por reversao de commit.
- ESP-11 Seguranca ofensiva PASSA: fuzz de entrada e importacao em scripts/fuzz.mjs e ZAP na pagina publicada.
- ESP-12 Defensiva e AppSec PASSA: CodeQL, Semgrep, segredos, dependencias auditadas e canario A49 em https nunca acessado.
- ESP-13 Privacidade, LGPD e governanca de IA PASSA: registro so no aparelho, exportacao por escolha do tutor, sem telemetria; sem IA no produto.
- ESP-14 QA todas as camadas PASSA: matriz A65 em docs/MATRIZ-TESTES.md, golden do plano e mutacao Stryker com piso.
- ESP-15 Performance PASSA: orcamento em scripts/performance-budget.mjs e fontes locais em woff2.
- ESP-16 Acessibilidade PASSA: axe, teclado, foco visivel, reduced-motion e forced-colors na folha principal.
- ESP-17 Codigo limpo PASSA: lint real, knip para codigo morto e modulos pequenos por responsabilidade.
- ESP-18 Documentacao e DX PASSA: README com uso e verificacao, llms.txt e docs por tema.
- ESP-19 Release e supply chain PASSA: SBOM, atestacao verificada por script e actions fixadas por SHA.
- ESP-20 Observabilidade e incidente PASSA: uptime abre alerta, runbook em docs/RUNBOOK.md com rollback e escalacao.
- ESP-21 Dados, ML e IA N/A superficie: risco calculado por regra declarada com fonte, sem modelo treinado.

## Passada ESP-08 a ESP-14 de 2027-01-01 (A204)

Em 2027-01-01, base 720e71711147, o plano de Réveillon para cão e gato contra fuga por fogos, com risco calculado e quarto seguro passou pelas sete práticas da A204. Vereditos e evidências a seguir.

| Disciplina | Veredito | Evidência |
| --- | --- | --- |
| ESP-08 desktop | N/A | PWA de navegador, sem janela desktop nem webview |
| ESP-09 IoT | N/A | sem firmware nem aparelho conectado; plano calculado localmente |
| ESP-10 cloud e SRE | N/A | 0 processos residentes, registro no aparelho, decisão em docs/SLO.md |
| ESP-11 ofensiva | N/A | sem conta do tutor, sem senha, sem login |
| ESP-12 defensiva e AppSec | PASSA | docs/REVISAO-DESENHO-SEGURANCA.md, PW.2 sobre listas fechadas e alerta contra sedativo |
| ESP-13 privacidade e LGPD | N/A | registro só no aparelho, fronteira em PRIVACY.md |
| ESP-14 QA | PASSA | teste de ramificações de pontuar sinal a sinal até o teto |

Decisão exercitada no ESP-14: pontuar em src/lib/core.js, que soma reação, idade, saúde, cômodo, identificação e companhia até o teto de 100. Cobertura de ramificações mede alcance do teste, nunca prova de correção nem de requisito presente; ramificação não exercitada desta decisão: nenhuma conhecida após a passada.
