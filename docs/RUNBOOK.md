# Caderno de plantao do Virada Sem Fuga

Quem cuida desta pagina cuida de uma noite especifica: a virada do
ano, com fogos, cao e gato em casa e tutor ansioso no celular. Este
caderno diz como a pagina entra no ar, como perceber que ela esta
bem, o que fazer quando o plano sai errado e quem acionar.

## Entrada no ar antes da festa

A publicacao acontece pelo Pages a cada push no main, depois do
build do Vite. Mudanca em src/lib/dados.js, onde moram os sinais e
as fontes do GDF, so entra com `npm run check:frescor` verde e
`npm test` inteiro passando, porque fonte vencida em dezembro vira
conselho errado justamente na semana em que o tutor monta o quarto
seguro. Perto do dia 31, congelar enfeite: so correcao de risco,
de texto do roteiro ou de quebra entra.

## Termometro da pagina

Pagina boa e pagina que abre offline depois da primeira visita,
calcula o risco sem travar e guarda o caso no aparelho. Os sinais
que olhamos: uptime respondendo, gate visual sem console sujo,
axe limpo, frescor dentro da validade ate 31/03/2027 e nenhum
alerta de dependencia ou CodeQL aberto. Se o tutor exporta o JSON
e importa de volta sem perder o caso, a persistencia esta sadia.

## Plano errado, pagina quebrada

Risco calculado diferente do esperado: reproduzir com especie,
idade, saude, reacao, comodo, identificado e companhia exatos, e
conferir a regra em src/lib/core.js contra a fonte citada em
dados.js. Importacao que quebra a tela: o arquivo hostil precisa
ser recusado por normalizarEntrada em validators.js, com erro
legivel. Pagina branca no celular: olhar o ultimo deploy e o
service worker, nessa ordem, e testar em janela anonima.

## Desfazer a ultima publicacao

Rollback aqui significa voltar a pagina para a versao anterior ao
defeito: reverter o commit ruim com um commit novo de reversao,
esperar o Pages republicar e refazer um plano completo de cao
idoso e cardiaco conferindo risco, quarto seguro e texto para
vizinhos. Registro salvo no aparelho do tutor nao e tocado pela
volta. Se a reversao nao bastar, a pagina anterior conhecida boa
e o ultimo commit com CI e uptime verdes, nunca uma versao
montada as pressas na noite da festa.

## Quem acorda quem

Escalacao: Manoel Victor Duarte, mantenedor, pelo repositorio
ManoelVictorD/virada-sem-fuga. Orientacao que possa colocar animal
em risco, como sedacao ou fuga facilitada, e urgencia maxima e a
correcao fura qualquer fila. Contato de seguranca pelo canal
privado do SECURITY.md, sem dado do tutor em issue publica. Ao
fechar o episodio, anotar no CHANGELOG a causa, o conserto e o
teste que passa a guardar aquela porta, para o proximo Reveillon
comecar com a licao ja incorporada.
