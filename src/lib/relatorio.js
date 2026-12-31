
// relatorio.js - resumo em texto puro, para copiar, imprimir ou
// guardar. Texto puro de proposito: cola em qualquer lugar.
import { FRESCOR, NOME } from './dados.js';
import { formatarData } from './core.js';

const NIVEL = { grave: 'GRAVE', impeditivo: 'BLOQUEIA', atencao: 'CONFERIR', ok: 'A FAVOR' };
export function montarRelatorio(entrada, resultado) {
  if (!resultado?.ok) return '';
  const linhas = [`${NOME.toUpperCase()} - resumo`, `Veredito: ${resultado.rotulo}`,
    resultado.resumo, ''];
  if (resultado.metricas.length) {
    linhas.push('Números do caso:');
    for (const m of resultado.metricas) linhas.push(`- ${m.rotulo}: ${m.valor}${m.contexto ? ` (${m.contexto})` : ''}`);
    linhas.push('');
  }
  linhas.push('Sinal por sinal, com fonte e data:');
  for (const s of resultado.sinais) {
    linhas.push(`- [${NIVEL[s.nivel]}] ${s.titulo}: ${s.detalhe} [${s.fonte}; fonte de ${formatarData(s.dataFonte)}]`);
  }
  if (resultado.listaConferencia.length) {
    linhas.push('', 'Lista de conferência:');
    for (const item of resultado.listaConferencia) linhas.push(`- ${item}`);
  }
  if (resultado.roteiro.length) {
    linhas.push('', 'Roteiro:');
    resultado.roteiro.forEach((passo, i) => linhas.push(`${i + 1}. ${passo}`));
  }
  if (resultado.textoPronto) linhas.push('', 'Texto pronto:', resultado.textoPronto);
  if (resultado.alertas.length) {
    linhas.push('', 'Alertas:', ...resultado.alertas.map((a) => `- ${a}`));
  }
  linhas.push('', `Ferramenta educativa e local. Não pede senha, CPF ou cartão. Dados conferidos em ${formatarData(FRESCOR.atualizadoEm)}, válidos até ${formatarData(FRESCOR.validoAte)}.`);
  return linhas.join('\n');
}
