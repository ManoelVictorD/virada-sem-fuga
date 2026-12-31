// fuzz.mjs - fuzzing das funções puras (baseline A46), semente fixa.
// Invariantes: entrada qualquer nunca lança exceção; resultado
// valido sempre tem sinal com fonte e contadores que somam.
import { avaliar } from '../src/lib/core.js';
import { normalizarEntrada } from '../src/lib/validators.js';
import { importarCasos } from '../src/lib/store.js';
import { EXEMPLO, CAMPOS } from '../src/lib/dados.js';

let semente = 20261231;
function aleatorio() {
  semente = (semente * 1103515245 + 12345) % 2147483648;
  return semente / 2147483648;
}
const escolher = (lista) => lista[Math.floor(aleatorio() * lista.length)];
const ITERACOES = 4000;
for (let i = 0; i < ITERACOES; i++) {
  const entrada = { ...EXEMPLO };
  for (const campo of CAMPOS) {
    if (aleatorio() > 0.6) continue;
    if (campo.opcoes) entrada[campo.nome] = escolher([...campo.opcoes.map((o) => o.valor), '', null, 'x']);
    else if (campo.tipo === 'numero') entrada[campo.nome] = escolher([0, -1, 1, 999999, NaN, null, 'x']);
    else if (campo.tipo === 'checkbox') entrada[campo.nome] = escolher([true, false, 'sim', null]);
    else entrada[campo.nome] = escolher(['', 'lixo', '<img onerror>', 'x'.repeat(90), null, EXEMPLO[campo.nome]]);
  }
  const r = avaliar(entrada, escolher(['2026-12-31', '2027-01-15', '2027-03-31']));
  if (r.ok) {
    const soma = r.contadores.graves + r.contadores.impeditivos + r.contadores.atencoes + r.contadores.ok;
    if (soma !== r.sinais.length) throw new Error('invariante: contadores não somam');
    for (const s of r.sinais) if (!s.fonte || !s.dataFonte) throw new Error('invariante: sinal sem fonte');
  }
  normalizarEntrada(entrada);
  importarCasos(JSON.stringify({ app: 'virada-sem-fuga', casos: [{ entrada }] }));
  importarCasos(escolher(['', 'lixo', '{}', '[]', null]));
}
console.log(`Fuzz OK: ${ITERACOES} iterações, invariantes mantidas.`);
