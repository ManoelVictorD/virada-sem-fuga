
// main.js - fiacao da interface. Tudo local: nenhuma requisição de
// rede com dado da pessoa, nenhum analytics, nenhuma telemetria.
import { avaliar } from './lib/core.js';
import { CAMPOS, EXEMPLO } from './lib/dados.js';
import { lerParametros, textoSeguro } from './lib/validators.js';
import { lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos } from './lib/store.js';
import { montarRelatorio } from './lib/relatorio.js';
import { montarResultado, montarVazio, montarErro, montarSalvos, montarCarregando } from './ui.js';
import { atualizarSelo, pedirPersistencia, registrarSyncPeriodico } from './lib/pwa.js';
import { montarExtra } from './ui.js';

const $ = (id) => /** @type {any} */ (document.getElementById(id));
const params = lerParametros(window.location.search);
function toast(mensagem) {
  const caixa = $('toast');
  caixa.textContent = mensagem;
  caixa.classList.add('visivel');
  window.setTimeout(() => caixa.classList.remove('visivel'), 3400);
}
function lerFormulario() {
  const entrada = {};
  for (const campo of CAMPOS) {
    const alvo = $(`campo-${campo.nome}`);
    if (!alvo) { entrada[campo.nome] = campo.tipo === 'checkbox' ? false : ''; continue; }
    if (campo.tipo === 'checkbox') entrada[campo.nome] = alvo.checked;
    else if (campo.tipo === 'numero') entrada[campo.nome] = alvo.value === '' ? NaN : Number(alvo.value);
    else if (campo.nome === 'chuvaMm') entrada[campo.nome] = Number(alvo.value);
    else entrada[campo.nome] = textoSeguro(alvo.value, campo.max || 20000);
  }
  return entrada;
}
function preencherFormulario(entrada) {
  for (const campo of CAMPOS) {
    const alvo = $(`campo-${campo.nome}`);
    if (!alvo) continue;
    if (campo.tipo === 'checkbox') alvo.checked = entrada[campo.nome] === true;
    else alvo.value = entrada[campo.nome] ?? '';
  }
}
function consultar(entrada) {
  const destino = $('resultado');
  const hojeISO = new Date().toISOString().slice(0, 10);
  const resultado = avaliar(entrada, hojeISO);
  destino.replaceChildren();
  if (!resultado.ok) { destino.append(montarErro(document, resultado.erros)); return; }
  destino.append(montarResultado(document, entrada, resultado, {
    onSalvar: () => {
      const r = salvarCaso(window.localStorage, {
        id: `caso-${Date.now()}`, rotulo: resultado.rotulo,
        salvoEm: new Date().toISOString(), entrada,
      });
      if (r.ok) {
        renderizarSalvos();
        toast('Salvo neste aparelho.');
        pedirPersistencia(navigator.storage).then((estado) => {
          if (estado === 'negada') toast('Salvo. Este navegador pode apagar dados locais sob pressao de espaco: exporte para guardar.');
        });
      } else mostrarErroSalvos(r.erro);
    },
    onCopiar: async () => {
      try { await navigator.clipboard.writeText(montarRelatorio(entrada, resultado)); toast('Resumo copiado.'); }
      catch { toast('Não consegui copiar automaticamente. Use Imprimir / PDF.'); }
    },
    onImprimir: () => window.print(),
  }, montarExtra));
}
function mostrarErroSalvos(mensagem) {
  const caixa = $('erro-salvos');
  caixa.textContent = mensagem;
  caixa.hidden = !mensagem;
}
function renderizarSalvos() {
  const casos = lerCasos(window.localStorage);
  atualizarSelo(navigator, casos.length);
  $('lista-salvos').replaceChildren(montarSalvos(document, casos, {
    onAbrir: (caso) => {
      preencherFormulario(caso.entrada);
      consultar(caso.entrada);
      document.getElementById('conferir').scrollIntoView({ behavior: 'smooth' });
    },
    onApagar: (caso) => {
      const r = apagarCaso(window.localStorage, caso.id);
      if (r.ok) { renderizarSalvos(); toast('Apagado deste aparelho.'); }
      else mostrarErroSalvos(r.erro);
    },
  }));
}
function iniciar() {
  $('resultado').replaceChildren(montarVazio(document));
  renderizarSalvos();
  $('form-conferencia').addEventListener('submit', (evento) => {
    evento.preventDefault();
    consultar(lerFormulario());
  });
  $('botao-exemplo').addEventListener('click', () => {
    preencherFormulario(EXEMPLO);
    consultar(EXEMPLO);
  });
  $('exportar').addEventListener('click', () => {
    const blob = new Blob([exportarCasos(lerCasos(window.localStorage))], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'virada-sem-fuga-salvos.json';
    link.click();
    URL.revokeObjectURL(url);
  });
  $('importar').addEventListener('change', async (evento) => {
    const arquivo = /** @type {any} */ (evento.target).files?.[0];
    if (!arquivo) return;
    if (arquivo.size > 200000) {
      mostrarErroSalvos('Arquivo grande demais para importar (limite de 200 mil caracteres).');
      /** @type {any} */ (evento.target).value = '';
      return;
    }
    const lista = $('lista-salvos');
    lista.setAttribute('aria-busy', 'true');
    lista.replaceChildren(montarCarregando(document, 'Carregando registros importados...'));
    const r = importarCasos(await arquivo.text());
    lista.setAttribute('aria-busy', 'false');
    if (!r.ok) { mostrarErroSalvos(r.erro); renderizarSalvos(); return; }
    mostrarErroSalvos('');
    for (const caso of r.casos) salvarCaso(window.localStorage, caso);
    renderizarSalvos();
    toast('Registros importados para este aparelho.');
    /** @type {any} */ (evento.target).value = '';
  });
  if (params.exemplo) $('botao-exemplo').click();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then((registro) => {
      registrarSyncPeriodico(registro, navigator.permissions);
    }).catch(() => {});
  }
}
iniciar();
