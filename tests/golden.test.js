import { describe, it, expect } from 'vitest';
import { avaliar } from '../src/lib/core.js';
import { EXEMPLO } from '../src/lib/dados.js';
describe('golden do exemplo', () => {
  it('titulo, veredito e contadores estaveis', () => {
    const r = avaliar(EXEMPLO, '2026-12-31');
    expect(r.titulo).toContain("PREPARAR A CASA HOJE");
    expect(r.metricas.map((m) => m.rotulo)).toMatchSnapshot();
    expect(r.sinais.map((s) => s.nivel)).toMatchSnapshot();
  });
});
