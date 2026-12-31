import { describe, it, expect } from 'vitest';
import { FRESCOR, REGRAS } from '../src/lib/dados.js';
describe('frescor dos dados', () => {
  it('validade declarada ainda não venceu na data de referência do nascimento', () => {
    expect(FRESCOR.validoAte >= '2026-12-31').toBe(true);
  });
  it('toda regra tem fonte nomeada e data valida', () => {
    for (const regra of Object.values(REGRAS)) {
      expect(regra.fonte.length).toBeGreaterThan(30);
      expect(regra.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
