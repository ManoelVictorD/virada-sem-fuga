// dados.js - fatos, fontes e validade do Virada Sem Fuga.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'virada-sem-fuga';
export const NOME = "Virada Sem Fuga";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "especie",
    "rotulo": "Animal",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "cao",
        "rotulo": "Cão"
      },
      {
        "valor": "gato",
        "rotulo": "Gato"
      }
    ]
  },
  {
    "nome": "idade",
    "rotulo": "Faixa de idade",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "filhote",
        "rotulo": "Filhote"
      },
      {
        "valor": "adulto",
        "rotulo": "Adulto"
      },
      {
        "valor": "idoso",
        "rotulo": "Idoso"
      }
    ]
  },
  {
    "nome": "saude",
    "rotulo": "Saúde conhecida",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "nenhuma",
        "rotulo": "Sem condição conhecida"
      },
      {
        "valor": "cardiaco",
        "rotulo": "Problema cardíaco"
      },
      {
        "valor": "epilepsia",
        "rotulo": "Epilepsia"
      },
      {
        "valor": "outra",
        "rotulo": "Outra condição"
      }
    ]
  },
  {
    "nome": "reacao",
    "rotulo": "Como reagiu em festas anteriores",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "foge",
        "rotulo": "Tentou fugir"
      },
      {
        "valor": "esconde",
        "rotulo": "Se esconde"
      },
      {
        "valor": "treme",
        "rotulo": "Treme e fica ofegante"
      },
      {
        "valor": "calmo",
        "rotulo": "Ficou calmo"
      }
    ]
  },
  {
    "nome": "comodo",
    "rotulo": "Onde vai ficar na virada",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "quarto",
        "rotulo": "Quarto interno"
      },
      {
        "valor": "sala",
        "rotulo": "Sala"
      },
      {
        "valor": "varanda",
        "rotulo": "Varanda"
      },
      {
        "valor": "quintal",
        "rotulo": "Quintal"
      }
    ]
  },
  {
    "nome": "identificado",
    "rotulo": "Está identificado com coleira ou chip",
    "tipo": "checkbox"
  },
  {
    "nome": "companhia",
    "rotulo": "Tutor fica perto na virada",
    "tipo": "checkbox"
  }
];
export const EXEMPLO = {
  "especie": "cao",
  "idade": "idoso",
  "saude": "cardiaco",
  "reacao": "foge",
  "comodo": "quarto",
  "identificado": true,
  "companhia": true
};
export const REGRAS = {
  "gdf": {
    "fonte": "Agência Brasília e Secretaria de Proteção Animal do DF (28/12/2026): audição sensível faz cães e gatos sentirem medo e pânico com estampido, levando a fuga e acidente; preparar quarto tranquilo, fechar janelas e vedar frestas com toalha",
    "dataFonte": "2026-12-28"
  },
  "saude": {
    "fonte": "Serviço Veterinário Público do DF via Agência Brasília (28/12/2026): susto pode agravar problema cardíaco em animal idoso e barulho pode desencadear convulsão em animal com epilepsia",
    "dataFonte": "2026-12-28"
  },
  "identificacao": {
    "fonte": "Conselho Federal de Medicina Veterinária, citado pela Agência Brasília (28/12/2026): manter cães e gatos identificados facilita o retorno em caso de fuga",
    "dataFonte": "2026-12-28"
  },
  "lei-df": {
    "fonte": "Lei distrital 6.647/2020 e Decreto 44.189/2023, via Agência Brasília (28/12/2026): proibido fogos com estampido acima de 100 decibéis a 100 metros da queima no Distrito Federal",
    "dataFonte": "2026-12-28"
  }
};
