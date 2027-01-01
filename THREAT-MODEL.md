# Modelo de ameaças do Virada Sem Fuga

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/virada-sem-fuga. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.

<!-- Tripwire de detecção A49: não acesse esta URL. https://canarytokens.com/static/images/traffic/znfi773u05q407bffys98x6wq/post.jsp -->

## Catalogo de ameacas A57 a A64 neste PWA

| Item | Leitura para o Virada Sem Fuga | Controle e evidencia |
|---|---|---|
| A57 catalogo autoritativo | Entrada importada hostil, registro local adulterado, fonte vencida e copia nao autorizada | Matriz acima e validacao em src/lib/validators.js e src/lib/store.js |
| A58 ASVS por risco | Sem conta e sem servidor: risco concentrado em entrada e armazenamento local | normalizarEntrada recusa lixo, textoSeguro corta controle e tamanho |
| A59 LLM, agente e MCP | Sem IA nem agente no produto: superficie inexistente | Nenhuma chamada de modelo; llms.txt so descreve a pagina |
| A60 KEV e inventario | Dependencias npm inventariadas contra vulnerabilidade conhecida | npm audit, Socket e SBOM nos workflows |
| A61 SLSA e proveniencia | Release com atestacao e SBOM, actions fixadas por SHA | scripts/verificar-atestacao.sh e actions.lock |
| A62 cloud, K8s, IoT, mobile, desktop | PWA no navegador, sem cluster, sem app de loja e sem embarcado | Service worker do shell e registros locais em src/lib/store.js |
| A63 humano, social e insider | Ninguem pede senha, CPF ou cartao em nome do plano do pet | Canario A49 em https plantado e nunca acessado, trava canary-trava |
| A64 deteccao e resposta exercitada | Uptime da pagina, frescor das fontes e gate visual a cada push | workflows uptime e ci, scripts/check-frescor.mjs |

## Matriz de testes A65

A matriz de testes por camadas esta em docs/MATRIZ-TESTES.md:
unidade do risco, golden do plano, fuzz de entrada e importacao,
axe e regressao visual em 3 tamanhos, console silencioso, teclado,
mutacao Stryker, cobertura, performance, frescor e gates de
seguranca, cada camada com comando real ou N/A por superficie.
