
// ui.js - construcao do DOM so com createElement + textContent.
// Nenhum dado externo vira HTML (baseline A87).
function el(doc, tag, classe, texto) {
  const n = doc.createElement(tag);
  if (classe) n.className = classe;
  if (texto !== undefined) n.textContent = texto;
  return n;
}
export function montarVazio(doc) {
  const caixa = el(doc, 'div', 'estado-vazio');
  caixa.append(el(doc, 'p', 'estado-titulo', 'Nenhum resultado ainda'));
  caixa.append(el(doc, 'p', '', 'Preencha o formulário ou toque em ver exemplo. O resultado aparece aqui, com fonte e data em cada sinal.'));
  return caixa;
}
export function montarCarregando(doc, mensagem) {
  const caixa = el(doc, 'div', 'estado-carregando');
  caixa.setAttribute('role', 'status');
  caixa.append(el(doc, 'p', '', mensagem || 'Carregando...'));
  return caixa;
}
export function montarErro(doc, erros) {
  const caixa = el(doc, 'div', 'estado-erro');
  caixa.setAttribute('role', 'alert');
  caixa.append(el(doc, 'p', 'estado-titulo', 'Falta conferir o formulário'));
  const lista = el(doc, 'ul', 'lista-erros');
  for (const erro of erros) lista.append(el(doc, 'li', '', erro));
  caixa.append(lista);
  return caixa;
}
const ROTULO_NIVEL = { grave: 'Grave', impeditivo: 'Bloqueia', atencao: 'Conferir', ok: 'A favor' };
export function montarSinais(doc, sinais) {
  const lista = el(doc, 'ul', 'sinais');
  for (const s of sinais) {
    const item = el(doc, 'li', `sinal sinal-${s.nivel}`);
    const topo = el(doc, 'p', 'sinal-topo');
    topo.append(el(doc, 'span', 'sinal-nivel', ROTULO_NIVEL[s.nivel] || s.nivel));
    topo.append(el(doc, 'strong', '', s.titulo));
    item.append(topo, el(doc, 'p', '', s.detalhe),
      el(doc, 'p', 'sinal-fonte', `Fonte: ${s.fonte} (fonte de ${s.dataFonte.split('-').reverse().join('/')})`));
    lista.append(item);
  }
  return lista;
}
export function montarMetricas(doc, metricas) {
  const grade = el(doc, 'div', 'metricas');
  for (const m of metricas) {
    const cartao = el(doc, 'div', 'metrica');
    cartao.append(el(doc, 'p', 'metrica-rotulo', m.rotulo),
      el(doc, 'p', 'metrica-valor', String(m.valor)));
    if (m.contexto) cartao.append(el(doc, 'p', 'metrica-contexto', m.contexto));
    grade.append(cartao);
  }
  return grade;
}
export function montarLista(doc, titulo, itens, classe) {
  const secao = el(doc, 'section', classe || 'bloco-lista');
  secao.append(el(doc, 'h3', '', titulo));
  const lista = el(doc, 'ul', '');
  for (const item of itens) lista.append(el(doc, 'li', '', item));
  secao.append(lista);
  return secao;
}
export function montarAcoes(doc, acoes) {
  const barra = el(doc, 'div', 'acoes-resultado');
  for (const [rotulo, fn] of acoes) {
    const botao = el(doc, 'button', 'botao-secundario', rotulo);
    botao.type = 'button';
    botao.addEventListener('click', fn);
    barra.append(botao);
  }
  return barra;
}
export function montarResultado(doc, entrada, resultado, callbacks, extra) {
  const cartao = el(doc, 'article', `veredito-cartao veredito-${resultado.veredito}`);
  cartao.setAttribute('aria-live', 'polite');
  cartao.append(el(doc, 'p', 'veredito-kicker', resultado.rotulo));
  cartao.append(el(doc, 'h3', 'veredito-titulo', resultado.titulo));
  cartao.append(el(doc, 'p', 'veredito-resumo', resultado.resumo));
  if (resultado.metricas.length) cartao.append(montarMetricas(doc, resultado.metricas));
  if (extra) cartao.append(extra(doc, entrada, resultado));
  cartao.append(montarSinais(doc, resultado.sinais));
  if (resultado.listaConferencia.length) {
    cartao.append(montarLista(doc, 'Lista de conferência', resultado.listaConferencia));
  }
  if (resultado.roteiro.length) {
    const secao = el(doc, 'section', 'bloco-lista');
    secao.append(el(doc, 'h3', '', 'Roteiro passo a passo'));
    const lista = el(doc, 'ol', '');
    for (const passo of resultado.roteiro) lista.append(el(doc, 'li', '', passo));
    secao.append(lista);
    cartao.append(secao);
  }
  if (resultado.textoPronto) {
    const secao = el(doc, 'section', 'bloco-texto');
    secao.append(el(doc, 'h3', '', 'Texto pronto para usar'));
    secao.append(el(doc, 'p', 'texto-pronto', resultado.textoPronto));
    cartao.append(secao);
  }
  if (resultado.alertas.length) cartao.append(montarLista(doc, 'Alertas', resultado.alertas, 'bloco-alertas'));
  cartao.append(montarAcoes(doc, [
    ['Salvar esta conferência', callbacks.onSalvar],
    ['Copiar resumo', callbacks.onCopiar],
    ['Imprimir / PDF', callbacks.onImprimir],
  ]));
  return cartao;
}
export function montarSalvos(doc, casos, callbacks) {
  if (!casos.length) {
    const caixa = el(doc, 'div', 'estado-vazio');
    caixa.append(el(doc, 'p', '', 'Nada salvo neste aparelho ainda. Salve um resultado para reabrir depois, sem conta e sem nuvem.'));
    return caixa;
  }
  const lista = el(doc, 'ul', 'lista-salvos');
  for (const caso of casos) {
    const item = el(doc, 'li', 'salvo');
    item.append(el(doc, 'span', 'salvo-rotulo', caso.rotulo));
    const abrir = el(doc, 'button', 'botao-secundario', 'Abrir');
    abrir.type = 'button';
    abrir.addEventListener('click', () => callbacks.onAbrir(caso));
    const apagar = el(doc, 'button', 'botao-secundario', 'Apagar');
    apagar.type = 'button';
    apagar.addEventListener('click', () => callbacks.onApagar(caso));
    item.append(abrir, apagar);
    lista.append(item);
  }
  return lista;
}


export function montarExtra(doc, entrada, resultado) {
  const secao = el(doc, 'section', 'bloco-lista');
  secao.append(el(doc, 'h3', '', 'Horário da virada sem fuga'));
  const lista = el(doc, 'ol', '');
  for (const item of resultado.listaConferencia) lista.append(el(doc, 'li', '', item));
  secao.append(lista);
  return secao;
}
