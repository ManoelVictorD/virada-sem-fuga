import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { pontuar } from "../src/lib/core.js";

// Ramificacoes (A204, ESP-14) de pontuar: cada sinal dos dois lados e
// o teto de 100, para o nivel de risco nao depender de caminho sem prova.
const calmo = { reacao: "calmo", idade: "adulto", saude: "nenhuma", comodo: "quarto", identificado: true, companhia: true };
describe("ramificacoes de pontuar", () => {
  it("animal calmo, adulto e acompanhado pontua zero", () => {
    expect(pontuar(calmo)).toBe(0);
  });
  it("reacao escala foge, treme, esconde e calmo", () => {
    expect(pontuar({ ...calmo, reacao: "foge" })).toBe(35);
    expect(pontuar({ ...calmo, reacao: "treme" })).toBe(22);
    expect(pontuar({ ...calmo, reacao: "esconde" })).toBe(14);
  });
  it("idade idoso pesa mais que filhote", () => {
    expect(pontuar({ ...calmo, idade: "idoso" })).toBe(15);
    expect(pontuar({ ...calmo, idade: "filhote" })).toBe(8);
  });
  it("saude cardiaco e epilepsia empatam, outra pesa menos", () => {
    expect(pontuar({ ...calmo, saude: "cardiaco" })).toBe(25);
    expect(pontuar({ ...calmo, saude: "epilepsia" })).toBe(25);
    expect(pontuar({ ...calmo, saude: "outra" })).toBe(10);
  });
  it("varanda e quintal expostos, quarto e sala nao somam", () => {
    expect(pontuar({ ...calmo, comodo: "varanda" })).toBe(20);
    expect(pontuar({ ...calmo, comodo: "quintal" })).toBe(20);
    expect(pontuar({ ...calmo, comodo: "sala" })).toBe(0);
  });
  it("sem identificacao e sem companhia somam, e o teto segura em 100", () => {
    expect(pontuar({ ...calmo, identificado: false })).toBe(12);
    expect(pontuar({ ...calmo, companhia: false })).toBe(10);
    const pior = { reacao: "foge", idade: "idoso", saude: "cardiaco", comodo: "quintal", identificado: false, companhia: false };
    expect(pontuar(pior)).toBe(100);
  });
  it("artefatos A204 nomeados", () => {
    expect(readFileSync("docs/REVISAO-DESENHO-SEGURANCA.md", "utf8")).toContain("PW.2");
    expect(readFileSync("docs/ESPECIALISTAS.md", "utf8")).toContain("2027-01-01");
  });
});
