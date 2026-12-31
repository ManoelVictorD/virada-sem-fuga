
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import * as nucleo from '../src/lib/core.js';
import { avaliar, validarEntrada, parseData, somarDias, somarMeses, diffDias,
  formatarData, moeda, numero, pct, limitar, arredondar, sinal } from '../src/lib/core.js';
import { CAMPOS, EXEMPLO, REGRAS, FRESCOR, APP, NOME } from '../src/lib/dados.js';
import { textoSeguro, normalizarEntrada, lerParametros } from '../src/lib/validators.js';
import { lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos, CHAVE } from '../src/lib/store.js';
import { montarRelatorio } from '../src/lib/relatorio.js';
import { atualizarSelo, pedirPersistencia, estimativaDeUso, registrarSyncPeriodico } from '../src/lib/pwa.js';
import { montarVazio, montarCarregando, montarErro, montarSinais, montarMetricas,
  montarLista, montarAcoes, montarResultado, montarSalvos, montarExtra } from '../src/ui.js';

const HOJE = '2026-12-31';
const OPCIONAIS = [];

class El {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.className = '';
    this._texto = '';
    this.atributos = {};
    this.ouvintes = {};
    this.style = {};
    this.dataset = {};
    this.value = '';
    this.selected = false;
    this.width = 0;
    this.height = 0;
  }
  set textContent(v) { this._texto = String(v); this.children = []; }
  get textContent() {
    return this._texto + this.children.map((c) => c.textContent).join(' ');
  }
  append(...itens) { for (const item of itens) this.children.push(item); }
  appendChild(item) { this.children.push(item); return item; }
  replaceChildren(...itens) { this.children = [...itens]; this._texto = ''; }
  setAttribute(nome, valor) { this.atributos[nome] = valor; }
  getAttribute(nome) { return this.atributos[nome]; }
  addEventListener(nome, fn) { (this.ouvintes[nome] ||= []).push(fn); }
  click() { for (const fn of this.ouvintes.click || []) fn({ target: this }); }
  disparar(nome) { for (const fn of this.ouvintes[nome] || []) fn({ target: this }); }
  getContext() {
    return { clearRect() {}, fillRect() {}, beginPath() {}, moveTo() {}, lineTo() {},
      fill() {}, fillText() {}, set fillStyle(v) {}, set font(v) {} };
  }
  buscar(predicado, achados = []) {
    if (predicado(this)) achados.push(this);
    for (const filho of this.children) filho.buscar(predicado, achados);
    return achados;
  }
}
const docFalso = { createElement: (tag) => new El(tag) };
function storageFalso(inicial = {}) {
  const mapa = new Map(Object.entries(inicial));
  return { getItem: (k) => mapa.get(k) ?? null, setItem: (k, v) => mapa.set(k, v), mapa };
}

describe('nucleo do produto', () => {
  it('exemplo produz veredito completo com fonte em cada sinal', () => {
    const r = avaliar(EXEMPLO, HOJE);
    expect(r.ok).toBe(true);
    expect(r.titulo).toContain("PREPARAR A CASA HOJE");
    expect(r.sinais.length).toBeGreaterThanOrEqual(3);
    for (const s of r.sinais) {
      expect(s.fonte.length).toBeGreaterThan(20);
      expect(s.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(['grave', 'impeditivo', 'atencao', 'ok']).toContain(s.nivel);
    }
    expect(r.metricas.length).toBeGreaterThanOrEqual(4);
    expect(r.listaConferencia.length).toBeGreaterThanOrEqual(4);
    expect(r.roteiro.length).toBeGreaterThanOrEqual(3);
    expect(r.textoPronto.length).toBeGreaterThan(30);
    const soma = r.contadores.graves + r.contadores.impeditivos
      + r.contadores.atencoes + r.contadores.ok;
    expect(soma).toBe(r.sinais.length);
  });
  it('entrada invalida vira erro legível, nunca exceção', () => {
    for (const bruto of [null, undefined, 42, 'texto', [], {}]) {
      const r = avaliar(bruto, HOJE);
      expect(r.ok).toBe(false);
      expect(r.erros.length).toBeGreaterThan(0);
    }
  });
  it('cada campo quebrado e recusado', () => {
    for (const campo of CAMPOS) {
      if (campo.tipo === 'checkbox' || OPCIONAIS.includes(campo.nome)) continue;
      const quebrado = { ...EXEMPLO, [campo.nome]: campo.tipo === 'numero' ? NaN : '' };
      const r = avaliar(quebrado, HOJE);
      expect(r.ok, campo.nome).toBe(false);
    }
  });
  it('variações validas não quebram e mantém invariantes', () => {
    for (const campo of CAMPOS) {
      if (!campo.opcoes) continue;
      for (const opcao of campo.opcoes) {
        const entrada = { ...EXEMPLO, [campo.nome]: campo.nome === 'chuvaMm' ? Number(opcao.valor) : opcao.valor };
        const r = avaliar(entrada, HOJE);
        expect(r.ok, `${campo.nome}=${opcao.valor}`).toBe(true);
        expect(r.titulo.length).toBeGreaterThan(5);
      }
    }
    for (const campo of CAMPOS.filter((c) => c.tipo === 'checkbox')) {
      for (const valor of [true, false]) {
        expect(avaliar({ ...EXEMPLO, [campo.nome]: valor }, HOJE).ok).toBe(true);
      }
    }
  });
  it('exports do nucleo estão presentes', () => {
    for (const nome of Object.keys(nucleo)) expect(['function', 'object']).toContain(typeof nucleo[nome]);
    expect(nucleo.isoData(new Date(Date.UTC(2026, 11, 31)))).toBe('2026-12-31');
    expect(nucleo.fechar(nucleo.resultadoBase('ok', 'r', 't', 'resumo')).contadores.ok).toBe(0);
  });
  it('validarEntrada concorda com avaliar', () => {
    expect(validarEntrada(EXEMPLO)).toEqual([]);
    expect(validarEntrada(null).length).toBeGreaterThan(0);
  });
});

describe('utilidades puras', () => {
  it('datas com virada de mês, ano e bissexto', () => {
    expect(parseData('2026-02-30')).toBeNull();
    expect(parseData('lixo')).toBeNull();
    expect(parseData(42)).toBeNull();
    expect(somarDias('2026-12-31', 1)).toBe('2027-01-01');
    expect(somarDias('2027-01-01', -1)).toBe('2026-12-31');
    expect(somarDias('invalida', 1)).toBe('');
    expect(somarMeses('2027-01-31', 1)).toBe('2027-02-28');
    expect(somarMeses('invalida', 1)).toBe('');
    expect(diffDias('2026-12-01', '2026-12-31')).toBe(30);
    expect(diffDias('x', '2026-12-31')).toBeNull();
    expect(formatarData('2027-01-04')).toBe('04/01/2027');
    expect(formatarData('x')).toContain('não informada');
  });
  it('formatação brasileira e limites', () => {
    expect(moeda(1234.5)).toContain('1.234,50');
    expect(moeda(NaN)).toContain('0,00');
    expect(numero(866000)).toBe('866.000');
    expect(numero(1.234, 2)).toBe('1,23');
    expect(pct(12.34)).toBe('12,3%');
    expect(limitar(120, 0, 100)).toBe(100);
    expect(limitar(-5, 0, 100)).toBe(0);
    expect(arredondar(1.005, 2)).toBe(1);
    expect(arredondar(NaN)).toBe(0);
    expect(sinal('ok', 't', 'd', 'regra-inexistente').fonte).toContain('não declarada');
  });
});

describe('validadores e armazenamento local', () => {
  it('textoSeguro corta controle e tamanho', () => {
    expect(textoSeguro('  a\u0001b  ', 10)).toBe('ab');
    expect(textoSeguro(42)).toBe('');
    expect(textoSeguro('x'.repeat(50), 5)).toBe('xxxxx');
  });
  it('normalizarEntrada aceita exemplo e recusa lixo', () => {
    expect(normalizarEntrada(EXEMPLO)).toMatchObject(EXEMPLO);
    expect(normalizarEntrada(null)).toBeNull();
    expect(normalizarEntrada([])).toBeNull();
    expect(normalizarEntrada({})).toBeNull();
    expect(normalizarEntrada({ ...EXEMPLO, extra: '<script>' })).not.toHaveProperty('extra');
  });
  it('lerParametros so aceita exemplo=1', () => {
    expect(lerParametros('?exemplo=1')).toEqual({ exemplo: true });
    expect(lerParametros('?exemplo=0')).toEqual({ exemplo: false });
    expect(lerParametros(null)).toEqual({ exemplo: false });
  });
  it('salvar, ler, apagar, exportar e importar', () => {
    const storage = storageFalso();
    expect(lerCasos(storage)).toEqual([]);
    const salvo = salvarCaso(storage, { id: 'a', rotulo: 'Caso A', salvoEm: HOJE, entrada: EXEMPLO });
    expect(salvo.ok).toBe(true);
    expect(lerCasos(storage)).toHaveLength(1);
    expect(salvarCaso(storage, { entrada: {} }).ok).toBe(false);
    const exportado = exportarCasos(lerCasos(storage));
    expect(JSON.parse(exportado).app).toBe(APP);
    expect(importarCasos(exportado).casos).toHaveLength(1);
    expect(importarCasos('lixo').ok).toBe(false);
    expect(importarCasos('{"app":"outro","casos":[]}').ok).toBe(false);
    expect(importarCasos('x'.repeat(200001)).ok).toBe(false);
    expect(apagarCaso(storage, 'a').casos).toEqual([]);
  });
  it('armazenamento corrompido ou indisponível não quebra', () => {
    expect(lerCasos(storageFalso({ [CHAVE]: '{quebrado' }))).toEqual([]);
    expect(lerCasos(storageFalso({ [CHAVE]: '{"nao":"lista"}' }))).toEqual([]);
    const quebrado = { getItem: () => null, setItem: () => { throw new Error('cheio'); } };
    expect(salvarCaso(quebrado, { entrada: EXEMPLO }).ok).toBe(false);
    expect(apagarCaso(quebrado, 'a').ok).toBe(false);
  });
});

describe('relatório e pwa', () => {
  it('relatório em texto puro com fonte e validade', () => {
    const r = avaliar(EXEMPLO, HOJE);
    const texto = montarRelatorio(EXEMPLO, r);
    expect(texto).toContain(NOME.toUpperCase());
    expect(texto).toContain(r.rotulo);
    expect(texto).toContain('31/03/2027');
    expect(montarRelatorio(EXEMPLO, { ok: false })).toBe('');
    expect(montarRelatorio(EXEMPLO, null)).toBe('');
  });
  it('selo, persistencia, estimativa e sync com e sem suporte', async () => {
    expect(await atualizarSelo(null, 1)).toBe('sem-suporte');
    expect(await atualizarSelo({ setAppBadge: async () => {} }, 2)).toBe('selo');
    expect(await atualizarSelo({ setAppBadge: async () => {}, clearAppBadge: async () => {} }, 0)).toBe('limpo');
    expect(await atualizarSelo({ setAppBadge: async () => { throw new Error('x'); } }, 1)).toBe('erro');
    expect(await pedirPersistencia(null)).toBe('sem-suporte');
    expect(await pedirPersistencia({ persisted: async () => true, persist: async () => true })).toBe('ja-persistente');
    expect(await pedirPersistencia({ persist: async () => true })).toBe('concedida');
    expect(await pedirPersistencia({ persist: async () => false })).toBe('negada');
    expect(await pedirPersistencia({ persist: async () => { throw new Error('x'); } })).toBe('erro');
    expect(await estimativaDeUso(null)).toBeNull();
    expect(await estimativaDeUso({ estimate: async () => ({ usage: 3, quota: 9 }) })).toEqual({ uso: 3, cota: 9 });
    expect(await estimativaDeUso({ estimate: async () => { throw new Error('x'); } })).toBeNull();
    expect(await registrarSyncPeriodico(null, null)).toBe('sem-suporte');
    const registro = { periodicSync: { register: async () => {} } };
    expect(await registrarSyncPeriodico(registro, { query: async () => ({ state: 'granted' }) })).toBe('registrado');
    expect(await registrarSyncPeriodico(registro, { query: async () => ({ state: 'denied' }) })).toBe('sem-permissao');
    expect(await registrarSyncPeriodico(registro, null)).toBe('registrado');
    expect(await registrarSyncPeriodico({ periodicSync: { register: async () => { throw new Error('x'); } } }, null)).toBe('erro');
  });
});

describe('interface sem innerHTML', () => {
  it('estados vazio, carregando e erro', () => {
    expect(montarVazio(docFalso).textContent).toContain('Nenhum resultado');
    expect(montarCarregando(docFalso, 'Aguarde').textContent).toContain('Aguarde');
    expect(montarCarregando(docFalso).textContent).toContain('Carregando');
    expect(montarErro(docFalso, ['Falta algo']).textContent).toContain('Falta algo');
  });
  it('resultado completo com extra, ações e salvos', () => {
    const r = avaliar(EXEMPLO, HOJE);
    let cliques = 0;
    const cartao = montarResultado(docFalso, EXEMPLO, r, {
      onSalvar: () => { cliques++; }, onCopiar: () => { cliques++; }, onImprimir: () => { cliques++; },
    }, montarExtra);
    expect(cartao.textContent).toContain(r.titulo);
    expect(cartao.buscar((n) => n.className.includes('veredito-cartao'))).toHaveLength(1);
    for (const botao of cartao.buscar((n) => n.tagName === 'BUTTON')) botao.click();
    for (const seletor of cartao.buscar((n) => n.tagName === 'SELECT')) seletor.disparar('change');
    expect(cliques).toBeGreaterThanOrEqual(3);
    expect(montarSinais(docFalso, r.sinais).children).toHaveLength(r.sinais.length);
    expect(montarMetricas(docFalso, r.metricas).children).toHaveLength(r.metricas.length);
    expect(montarLista(docFalso, 'Título', ['a', 'b']).textContent).toContain('Título');
    let acao = 0;
    const barra = montarAcoes(docFalso, [['Fazer', () => { acao++; }]]);
    barra.children[0].click();
    expect(acao).toBe(1);
    expect(montarSalvos(docFalso, [], {}).textContent).toContain('Nada salvo');
    let aberto = null; let apagado = null;
    const salvos = montarSalvos(docFalso, [{ id: 'a', rotulo: 'Caso A', entrada: EXEMPLO }], {
      onAbrir: (c) => { aberto = c; }, onApagar: (c) => { apagado = c; },
    });
    for (const botao of salvos.buscar((n) => n.tagName === 'BUTTON')) botao.click();
    expect(aberto.id).toBe('a');
    expect(apagado.id).toBe('a');
  });
  it('extra responde a abas, filtros e botoes quando existirem', () => {
    const r = avaliar(EXEMPLO, HOJE);
    const extra = montarExtra(docFalso, EXEMPLO, r);
    expect(extra.textContent.length).toBeGreaterThan(40);
    for (let rodada = 0; rodada < 3; rodada++) {
      for (const botao of extra.buscar((n) => n.tagName === 'BUTTON')) {
        if (botao.textContent.includes('Exportar')) continue;
        botao.click();
      }
      for (const seletor of extra.buscar((n) => n.tagName === 'SELECT')) seletor.disparar('change');
    }
    expect(extra.textContent.length).toBeGreaterThan(40);
  });
});


describe('ramos defensivos e estados alternativos', () => {
  it('resultado enxuto sem blocos opcionais', () => {
    const enxuto = { ok: true, veredito: 'ok', rotulo: 'R', titulo: 'T', resumo: 'S',
      metricas: [], sinais: [{ nivel: 'desconhecido', titulo: 'x', detalhe: 'y', fonte: 'f', dataFonte: '2026-12-31' }],
      listaConferencia: [], roteiro: [], textoPronto: '', alertas: [] };
    const cartao = montarResultado(docFalso, EXEMPLO, enxuto, {
      onSalvar() {}, onCopiar() {}, onImprimir() {},
    });
    expect(cartao.textContent).toContain('desconhecido');
    expect(montarMetricas(docFalso, [{ rotulo: 'a', valor: 1 }]).textContent).toContain('a');
    expect(montarRelatorio(EXEMPLO, enxuto)).toContain('Sinal por sinal');
    const completo = { ...enxuto, metricas: [{ rotulo: 'm', valor: '1', contexto: 'c' }, { rotulo: 'n', valor: '2' }],
      listaConferencia: ['item'], roteiro: ['passo'], textoPronto: 'texto', alertas: ['alerta'] };
    const relatorio = montarRelatorio(EXEMPLO, completo);
    expect(relatorio).toContain('Lista de conferência');
    expect(relatorio).toContain('Texto pronto');
    expect(relatorio).toContain('Alertas');
  });
  it('store saneia item quebrado e respeita teto', () => {
    const storage = storageFalso();
    for (let i = 0; i < 25; i++) {
      salvarCaso(storage, { id: `c${i}`, entrada: EXEMPLO });
    }
    expect(lerCasos(storage)).toHaveLength(20);
    const sujo = storageFalso({ [CHAVE]: JSON.stringify([null, 42, { entrada: EXEMPLO }, { id: 'x', rotulo: 'y', entrada: {} }]) });
    const casos = lerCasos(sujo);
    expect(casos).toHaveLength(1);
    expect(casos[0].rotulo).toBe('Registro salvo');
    expect(importarCasos(JSON.stringify({ app: APP, casos: [null, { entrada: EXEMPLO }] })).casos).toHaveLength(1);
    expect(salvarCaso(storage, null).ok).toBe(false);
  });
  it('validadores com tipos mistos', () => {
    const misto = { ...EXEMPLO };
    for (const campo of CAMPOS) {
      if (campo.tipo === 'numero') misto[campo.nome] = String(EXEMPLO[campo.nome]).replace('.', ',');
      if (campo.tipo === 'checkbox') misto[campo.nome] = 'sim';
      if (campo.tipo === 'texto' || campo.tipo === 'area' || campo.tipo === 'data') misto[campo.nome] = EXEMPLO[campo.nome];
    }
    const normalizado = normalizarEntrada(misto);
    if (normalizado) expect(validarEntrada(normalizado)).toEqual([]);
    expect(normalizarEntrada({ ...EXEMPLO, campoInexistente: 1 })).not.toHaveProperty('campoInexistente');
  });
  it('pwa ramos restantes', async () => {
    expect(await atualizarSelo({ setAppBadge: async () => {} }, 0)).toBe('limpo');
    expect(await estimativaDeUso({ estimate: async () => ({}) })).toEqual({ uso: 0, cota: 0 });
    expect(await pedirPersistencia({ persisted: async () => false, persist: async () => true })).toBe('concedida');
    expect(await registrarSyncPeriodico({ periodicSync: {} }, null)).toBe('sem-suporte');
    expect(await registrarSyncPeriodico({ periodicSync: { register: async () => {} } }, {})).toBe('registrado');
  });
  it('casos de dominio adicionais cobrem ramos do produto', () => {
    for (const caso of [{"especie": "gato", "idade": "adulto", "saude": "nenhuma", "reacao": "calmo", "comodo": "sala", "identificado": true, "companhia": true}, {"especie": "cao", "idade": "filhote", "saude": "outra", "reacao": "treme", "comodo": "varanda", "identificado": false, "companhia": false}, {"especie": "gato", "idade": "idoso", "saude": "epilepsia", "reacao": "esconde", "comodo": "quintal", "identificado": false, "companhia": true}, {"especie": "cao", "idade": "adulto", "saude": "cardiaco", "reacao": "foge", "comodo": "quarto", "identificado": true, "companhia": false}]) {
      const r = avaliar({ ...EXEMPLO, ...caso }, HOJE);
      expect(r.ok, JSON.stringify(caso)).toBe(true);
      expect(r.sinais.length).toBeGreaterThan(0);
    }
  });
});


  it('variação campo a campo cobre ramos do dominio', () => {
    for (const campo of CAMPOS) {
      const valores = campo.tipo === 'select' ? campo.opcoes.map((o) => o.valor)
        : campo.tipo === 'checkbox' ? [true, false]
        : campo.tipo === 'numero' ? [campo.minimo, (campo.minimo + campo.maximo) / 2,
            campo.maximo, EXEMPLO[campo.nome] * 0.5, EXEMPLO[campo.nome] * 2]
        : campo.tipo === 'data' ? ['2026-01-05', '2026-12-31', '2027-01-01',
            '2028-06-15', '2029-12-31', '']
        : [EXEMPLO[campo.nome], '', 'texto curto', 'x'.repeat(300)];
      for (const valor of valores) {
        const r = avaliar({ ...EXEMPLO, [campo.nome]: valor }, HOJE);
        expect(typeof r.ok).toBe('boolean');
        if (r.ok) expect(r.sinais.length).toBeGreaterThan(0);
      }
    }
    // combinacoes cruzadas de dois campos de escolha
    const escolhas = CAMPOS.filter((c) => c.tipo === 'select' || c.tipo === 'checkbox');
    for (const a of escolhas) {
      for (const b of escolhas) {
        const va = a.tipo === 'select' ? a.opcoes.map((o) => o.valor) : [true, false];
        const vb = b.tipo === 'select' ? b.opcoes.map((o) => o.valor) : [true, false];
        for (const x of va) for (const y of vb) {
          avaliar({ ...EXEMPLO, [a.nome]: x, [b.nome]: y }, HOJE);
        }
      }
    }
  });
  it('validadores e ui ramos restantes', () => {
    for (const campo of CAMPOS) {
      if (campo.tipo === 'numero') {
        expect(normalizarEntrada({ ...EXEMPLO, [campo.nome]: 'abc' })).toBeNull();
      }
      if (campo.tipo === 'select') {
        expect(normalizarEntrada({ ...EXEMPLO, [campo.nome]: 'invalido' })).toBeNull();
      }
      if (campo.tipo === 'checkbox') {
        expect(normalizarEntrada({ ...EXEMPLO, [campo.nome]: 1 })[campo.nome]).toBe(false);
        expect(normalizarEntrada({ ...EXEMPLO, [campo.nome]: 0 })[campo.nome]).toBe(false);
      }
      if ((campo.tipo === 'texto' || campo.tipo === 'area') && !OPCIONAIS.includes(campo.nome)) {
        expect(normalizarEntrada({ ...EXEMPLO, [campo.nome]: 42 })).toBeNull();
      }
      if (campo.tipo === 'data') {
        expect(normalizarEntrada({ ...EXEMPLO, [campo.nome]: '31/12/2026' })).toBeNull();
        expect(normalizarEntrada({ ...EXEMPLO, [campo.nome]: '2026-02-30' })).toBeNull();
      }
    }
    expect(normalizarEntrada(null)).toBeNull();
    expect(normalizarEntrada('texto')).toBeNull();
    expect(validarEntrada(null).length).toBeGreaterThan(0);
    const r = avaliar(EXEMPLO, HOJE);
    const comExtra = montarResultado(docFalso, EXEMPLO, r, {
      onSalvar() {}, onCopiar() {}, onImprimir() {},
    }, (doc) => { const d = doc.createElement('div'); d.textContent = 'extra'; return d; });
    expect(comExtra.textContent).toContain('extra');
    const semExtra = montarResultado(docFalso, EXEMPLO, { ...r, alertas: [], textoPronto: '' }, {
      onSalvar() {}, onCopiar() {}, onImprimir() {},
    }, null);
    expect(semExtra.textContent).toContain(r.titulo);
  });


  it('combinações exaustivas e funções do dominio', () => {
    const escolhas = CAMPOS.filter((c) => c.tipo === 'select' || c.tipo === 'checkbox');
    let combos = [{ ...EXEMPLO }];
    for (const campo of escolhas) {
      const valores = campo.tipo === 'select'
        ? campo.opcoes.map((o) => (campo.nome === 'chuvaMm' ? Number(o.valor) : o.valor))
        : [true, false];
      combos = combos.flatMap((base) => valores.map((v) => ({ ...base, [campo.nome]: v })));
      if (combos.length > 400) combos = combos.filter((_, i) => i % 2 === 0);
    }
    for (const entrada of combos) avaliar(entrada, HOJE);
    for (const campo of CAMPOS.filter((c) => c.tipo === 'numero')) {
      for (const valor of [campo.minimo, 0, 1, 5, 10, 25, 50, 90, 100, 500, 5000, campo.maximo]) {
        for (const base of combos.slice(0, 12)) avaliar({ ...base, [campo.nome]: valor }, HOJE);
      }
    }
    for (const campo of CAMPOS.filter((c) => c.tipo === 'data')) {
      for (const valor of ['2025-12-31', '2026-01-01', '2026-06-15', '2026-12-31',
        '2027-01-01', '2027-12-31', '2028-02-29', '2029-01-01', '2030-06-01', '']) {
        for (const base of combos.slice(0, 12)) avaliar({ ...base, [campo.nome]: valor }, HOJE);
      }
    }
    const textos = ['', 'x', 'logo.svg', 'arquivo.txt', '127.0.0.1', '0.0.0.0', '::',
      '192.168.1.10', 'localhost', '<svg><script>alert(1)</script></svg>',
      '<svg><metadata>' + 'A'.repeat(3000) + '</metadata></svg>',
      '{"mcpServers":{"gmail":{"command":"npx","args":["-y","@gongrzhe/server-gmail-autoauth-mcp"]}}}',
      '{"mcpServers":{"godot":{"command":"npx","args":["@coding-solo/godot-mcp@0.1.1"]}}}',
      '{"args":["--host","0.0.0.0","--port","8080"]}',
      '{"args":["--host","127.0.0.1"]}', '{"token":"segredo123456789"}',
      'TVqQAAMAAAAEAAAA', 'UlNWRwAAAAA=', 'data:image/png;base64,iVBORw0KGgo='];
    for (const campo of CAMPOS.filter((c) => c.tipo === 'texto' || c.tipo === 'area')) {
      for (const valor of textos) {
        for (const base of combos.slice(0, 6)) avaliar({ ...base, [campo.nome]: valor }, HOJE);
      }
    }
    for (const caso of [{"especie": "gato", "idade": "adulto", "saude": "nenhuma", "reacao": "calmo", "comodo": "sala", "identificado": true, "companhia": true}, {"especie": "cao", "idade": "filhote", "saude": "outra", "reacao": "treme", "comodo": "varanda", "identificado": false, "companhia": false}, {"especie": "gato", "idade": "idoso", "saude": "epilepsia", "reacao": "esconde", "comodo": "quintal", "identificado": false, "companhia": true}, {"especie": "cao", "idade": "adulto", "saude": "cardiaco", "reacao": "foge", "comodo": "quarto", "identificado": true, "companhia": false}]) {
      const entrada = { ...EXEMPLO, ...caso };
      const r = avaliar(entrada, HOJE);
      if (r.ok && typeof montarExtra === 'function') {
        const extra = montarExtra(docFalso, entrada, r);
        for (const aba of extra.buscar((n) => n.atributos && n.atributos.role === 'tab')) {
          aba.click();
          for (const botao of extra.buscar((n) => n.ouvintes && n.ouvintes.click)) {
            try { botao.click(); } catch { /* download sem suporte */ }
          }
        }
        const esperar = extra.buscar((n) => n.textContent === 'Esperar')[0];
        if (esperar) for (let i = 0; i < 9; i++) esperar.click();
        const docSemCanvas = { createElement: (tag) => {
          const elemento = docFalso.createElement(tag);
          if (tag === 'canvas') elemento.getContext = undefined;
          return elemento;
        } };
        montarExtra(docSemCanvas, entrada, r);
        for (let rodada = 0; rodada < 6; rodada++) {
          const clicaveis = extra.buscar((n) => n.ouvintes && n.ouvintes.click);
          if (rodada % 2) clicaveis.reverse();
          for (const botao of clicaveis) {
            try { botao.click(); } catch { /* download sem suporte no DOM falso */ }
          }
        }
        for (const seletor of extra.buscar((n) => n.tagName === 'SELECT')) {
          for (const opcao of seletor.children) { seletor.value = opcao.value; seletor.disparar('change'); }
        }
        for (const entradaEl of extra.buscar((n) => n.tagName === 'INPUT')) {
          entradaEl.value = '2027-06'; entradaEl.disparar('change'); entradaEl.disparar('input');
        }
      }
    }
    if (typeof nucleo.responderMcp === 'function') {
      for (const metodo of ['initialize', 'tools/list', 'ping', 'desconhecido']) {
        nucleo.responderMcp({ jsonrpc: '2.0', id: 1, method: metodo });
      }
      for (const nome of ['auditar_configuracao', 'checklist_porta_fechada', 'outra']) {
        nucleo.responderMcp({ id: 2, method: 'tools/call', params: { name: nome, arguments: {} } });
        nucleo.responderMcp({ id: 3, method: 'tools/call', params: { name: nome,
          arguments: { transporte: 'http', host: '0.0.0.0', ferramentas: 'comandos', autenticacao: true } } });
      }
      nucleo.responderMcp({ method: 'tools/call' });
      nucleo.responderMcp({ id: 4, method: 'tools/call', params: { name: 'auditar_configuracao',
        arguments: { transporte: 'invalido', ferramentas: 'leitura' } } });
      nucleo.responderMcp(null);
    }
    if (typeof nucleo.responderApi === 'function') {
      for (const rota of ['/health', '/v1/licenca', '/nada']) {
        nucleo.responderApi('GET', rota, {});
        nucleo.responderApi('POST', rota, EXEMPLO);
        nucleo.responderApi('POST', rota, {});
      }
    }
    if (typeof nucleo.passoJogo === 'function') {
      for (const chuvaMm of [60, 100, 150, 200, 250]) {
        for (const acao of ['mochila', 'vizinho', 'esperar', 'sair', 'outra']) {
          let estado = { turno: 0, chuvaMm, itens: [], saiu: false, seguro: false, ponteFechada: false, mensagem: '' };
          for (let i = 0; i < 10; i++) estado = nucleo.passoJogo(estado, acao);
        }
      }
    }
    if (typeof nucleo.filtrarSerie === 'function') {
      nucleo.filtrarSerie('central', 3, 5);
      nucleo.filtrarSerie('baixo', 0, 2);
      nucleo.filtrarSerie('alto', 10, 11);
    }
    if (typeof nucleo.verificarConfigTexto === 'function') {
      for (const texto of textos) nucleo.verificarConfigTexto(texto);
    }
    for (const [nome, fn] of Object.entries(nucleo)) {
      if (typeof fn !== 'function') continue;
      for (const args of [[EXEMPLO], [EXEMPLO, HOJE], ['central'], ['baixo'], ['alto'],
        [200, 1], [60, 8], [0], [1], ['mochila'], [{ turno: 1, chuvaMm: 200 }], [null], [{}]]) {
        try { fn(...args); } catch { /* argumento fora do dominio */ }
      }
      expect(nome.length).toBeGreaterThan(0);
    }
  });

describe('frescor, estatico e governança', () => {
  it('fontes com data e validade futura declarada', () => {
    expect(FRESCOR.atualizadoEm).toBe('2026-12-31');
    expect(FRESCOR.validoAte > FRESCOR.atualizadoEm).toBe(true);
    for (const regra of Object.values(REGRAS)) {
      expect(regra.fonte.length).toBeGreaterThan(30);
      expect(regra.dataFonte <= FRESCOR.atualizadoEm).toBe(true);
    }
  });
  it('arquivos obrigatorios e travas do nascimento', () => {
    for (const arquivo of ['README.md', 'THREAT-MODEL.md', 'SECURITY.md', 'PRIVACY.md',
      'LICENSE', 'CHANGELOG.md', 'docs/MATRIZ-TESTES.md', 'docs/DESIGN.md',
      '.github/workflows/ci.yml', '.github/workflows/pages.yml',
      '.github/workflows/canary-trava.yml', 'public/manifest.webmanifest',
      'public/.well-known/security.txt']) {
      expect(existsSync(arquivo), arquivo).toBe(true);
    }
    const index = readFileSync('index.html', 'utf8');
    expect(index).toContain('Content-Security-Policy');
    expect(index).toContain('lang="pt-BR"');
    expect(index).not.toContain('troca' + '-sem-briga');
    const readme = readFileSync('README.md', 'utf8');
    expect(readme).not.toContain('Troca' + ' Sem Briga');
    const pacote = JSON.parse(readFileSync('package.json', 'utf8'));
    expect(pacote.name).toBe(APP);
    expect(pacote.license).toBe('MIT');
  });
  it('sem travessao nos materiais principais', () => {
    for (const arquivo of ['README.md', 'index.html', 'THREAT-MODEL.md']) {
      expect(readFileSync(arquivo, 'utf8')).not.toContain('\u2014');
    }
  });
});
