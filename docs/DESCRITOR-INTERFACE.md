# Descritor de interface do Virada Sem Fuga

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

```json
{
  "nome": "virada-sem-fuga",
  "tipo_interface": "Web/PWA",
  "secoes": ["noite-topo", "formulario", "plano-horario", "resultado", "salvos", "fontes"],
  "header_nav": "marca-centro",
  "cards": {"geometria": "cartao-noite", "raio": "20px", "sombra": "brilho", "colunas": 2},
  "tipografia": {"display": "Georgia, 'Times New Roman', serif", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "score-risco",
  "rolagem": "rolagem-secoes"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
