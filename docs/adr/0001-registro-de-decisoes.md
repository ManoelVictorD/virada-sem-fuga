# ADR 0001: nascimento local e sem servidor do Virada Sem Fuga

Decisão de 31/12/2026: produto estático e local, regras puras testáveis em `src/lib/core.js`, fontes com data em `src/lib/dados.js`, interface sem innerHTML e gates completos herdados do modelo provado, sem rebaixar nenhum.

Alternativas recusadas: servidor próprio sem necessidade, coleta de dado da pessoa e regra sem fonte. Consequência: custo zero, uso offline e limite honesto declarado quando a superfície pede aparelho, conta ou hospedagem aprovada.
