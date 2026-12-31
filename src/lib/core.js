
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!['cao', 'gato'].includes(e.especie)) erros.push('Informe se e cão ou gato.');
  if (!['filhote', 'adulto', 'idoso'].includes(e.idade)) erros.push('Informe a faixa de idade.');
  if (!['nenhuma', 'cardiaco', 'epilepsia', 'outra'].includes(e.saude)) erros.push('Informe a condição de saúde conhecida.');
  if (!['foge', 'esconde', 'treme', 'calmo'].includes(e.reacao)) erros.push('Informe como o animal reagiu em festas anteriores.');
  if (!['quarto', 'sala', 'varanda', 'quintal'].includes(e.comodo)) erros.push('Informe onde o animal vai ficar na virada.');
  return erros;
}
export function pontuar(e) {
  let p = 0;
  if (e.reacao === 'foge') p += 35; else if (e.reacao === 'treme') p += 22;
  else if (e.reacao === 'esconde') p += 14;
  if (e.idade === 'idoso') p += 15; else if (e.idade === 'filhote') p += 8;
  if (e.saude === 'cardiaco' || e.saude === 'epilepsia') p += 25;
  else if (e.saude === 'outra') p += 10;
  if (e.comodo === 'varanda' || e.comodo === 'quintal') p += 20;
  if (!e.identificado) p += 12;
  if (!e.companhia) p += 10;
  return limitar(p, 0, 100);
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const pontos = pontuar(e);
  const nivel = pontos >= 55 ? 'alto' : pontos >= 30 ? 'moderado' : 'baixo';
  const nome = e.especie === 'cao' ? 'cao' : 'gato';
  const r = resultadoBase(nivel === 'alto' ? 'grave' : nivel === 'moderado' ? 'atencao' : 'ok',
    `Risco ${nivel}, ${pontos}/100`,
    nivel === 'alto' ? 'PREPARAR A CASA HOJE, NÃO NA ÚLTIMA HORA' : 'VIRADA SEM FUGA: PLANO PRONTO',
    `Plano para ${nome} ${e.idade}, reação conhecida de ${e.reacao}, saúde ${e.saude}, ficando em ${e.comodo}. Cães e gatos ouvem mais que a gente: medo, estresse e pânico com estampido levam a fuga e acidente. O plano abaixo começa a tarde, não a meia-noite.`);
  r.metricas = [
    { rotulo: 'Risco de fuga e acidente', valor: `${pontos}/100`, contexto: `nível ${nivel}` },
    { rotulo: 'Cômodo escolhido', valor: e.comodo, contexto: e.comodo === 'quarto' ? 'o mais protegido' : 'conferir a troca para quarto interno' },
    { rotulo: 'Identificação', valor: e.identificado ? 'Sim' : 'Não', contexto: e.identificado ? 'coleira ou chip conferidos' : 'providenciar hoje' },
    { rotulo: 'Companhia na virada', valor: e.companhia ? 'Tutor perto' : 'Sozinho', contexto: e.companhia ? 'presença acalma' : 'rever se der' },
    { rotulo: 'Saúde', valor: e.saude, contexto: e.saude === 'nenhuma' ? 'sem condição conhecida' : 'conversar com o veterinário antes' },
  ];
  if (e.reacao === 'foge') r.sinais.push(sinal('grave', 'Já tentou fugir antes', 'Animal que já tentou escapar precisa de quarto tranquilo preparado antes da queima, janelas fechadas e frestas vedadas com toalha para abafar o som.', 'gdf'));
  else if (e.reacao === 'treme' || e.reacao === 'esconde') r.sinais.push(sinal('atencao', 'Medo conhecido', 'Tremor, respiração ofegante e esconderijo são sinais de panico. Deixe o esconderijo seguro pronto, sem acesso a varanda, escada ou espaco estreito onde possa ficar preso.', 'gdf'));
  else r.sinais.push(sinal('ok', 'Historico calmo não dispensa preparo', 'Reação calma em festa anterior reduz o risco, mas a queima do Reveillon e mais longa e mais perto. Mantenha o plano basico.', 'gdf'));
  if (e.saude === 'cardiaco' || e.saude === 'epilepsia') r.sinais.push(sinal('grave', 'Saúde pede veterinário antes', e.saude === 'cardiaco' ? 'Em animal idoso ou cardíaco, o susto pode agravar problema do coracao.' : 'Em animal com epilepsia, o barulho pode desencadear convulsao.', 'saude'));
  if (e.comodo === 'varanda' || e.comodo === 'quintal') r.sinais.push(sinal('grave', 'Local exposto', 'Varanda e quintal aumentam risco de queda e fuga. Troque para quarto interno, longe da rua, com janela fechada e cortina.', 'gdf'));
  if (!e.identificado) r.sinais.push(sinal('atencao', 'Sem identificação', 'Se escapar, identificação e o que traz de volta. O Conselho Federal de Medicina Veterinaria recomenda cães e gatos identificados, com telefone atualizado.', 'identificacao'));
  r.sinais.push(sinal('ok', 'Fogos silenciosos protegem', 'No Distrito Federal e proibido fogos com estampido acima de 100 decibéis a 100 metros da queima, pela Lei 6.647/2020. Mesmo fogos de baixo ruido pedem reduzir o barulho perto do animal.', 'lei-df'));
  r.listaConferencia = [
    'Tarde: passeio e brincadeira para gastar energia, água fresca e caixa de areia limpa.',
    '18h: preparar o quarto, fechar janelas, vedar frestas com toalha e deixar a caminha no canto mais abafado.',
    '21h: conferir coleira com identificacao, fechar portões e avisar quem entra e sai da casa.',
    '23h: ficar perto, som ambiente baixo e constante, sem pegar no colo a força se o animal quiser se esconder.',
    'Depois da queima: procurar restos de fogos no chão antes de soltar o animal, por risco de queimadura e ingestao.',
  ];
  r.roteiro = [
    'Hoje: identificar o animal e escolher o quarto interno.',
    'Na tarde da virada: gastar energia e montar o cantinho seguro.',
    'Antes dos primeiros estampidos: fechar tudo e ficar por perto.',
    'Na manha seguinte: conferir patas, apetite e comportamento; qualquer sinal estranho, veterinario.',
  ];
  r.alertas = ['Não medique o animal por conta própria para acalmar. Sedativo sem orientação veterinaria pode fazer mais mal que o barulho.'];
  r.textoPronto = `Plano da virada para ${nome} ${e.idade}: risco ${nivel} (${pontos}/100), quarto interno preparado a tarde, identificação ${e.identificado ? 'conferida' : 'a providenciar'} e companhia ${e.companhia ? 'garantida' : 'a rever'}. Vizinhos: fogos silenciosos protegem animais, idosos e criancas.`;
  r.detalhe = { pontos, nivel };
  return fechar(r);
}
