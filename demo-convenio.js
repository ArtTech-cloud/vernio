/* Saída real do agente de glosas para um demonstrativo FICTÍCIO (aurora_01), conferida com o gabarito.
   Operadora, clínica e pacientes não existem. Valores em centavos. Não editar à mão. */
const CONVENIO = {
  "operadora": "Operadora Aurora",
  "emissao": "01/10/2026",
  "prazo": "31/10/2026",
  "itens": [
    {
      "guia": "789111932",
      "data": "05/09/2026",
      "descricao": "Consulta em consultório",
      "linha": 7,
      "apresentado": 13500,
      "glosado": 0,
      "pago": 13500
    },
    {
      "guia": "789111932",
      "data": "05/09/2026",
      "descricao": "Hemograma com contagem de plaquetas",
      "linha": 8,
      "apresentado": 1850,
      "glosado": 0,
      "pago": 1850
    },
    {
      "guia": "921582057",
      "data": "08/09/2026",
      "descricao": "Consulta em consultório",
      "linha": 9,
      "apresentado": 13500,
      "glosado": 13500,
      "pago": 0,
      "glosa": {
        "codigo": "1509",
        "motivo": "CÓDIGO CID INVÁLIDO",
        "decisao": "recorrer",
        "justificativa": "A glosa 1509 (CÓDIGO CID INVÁLIDO) é recorrível pelo critério de demonstração: erro de preenchimento corrigível, com reapresentação da guia com o CID correto. O documento não mostra que a glosa procede, pois não traz nenhuma evidência de que o CID informado esteja correto. Confira o CID da guia 921582057 antes de reapresentar.",
        "documentos": [
          "Guia 921582057 corrigida com o CID válido",
          "Relatório médico, se houver"
        ]
      },
      "recurso": "Recurso de glosa — guia 921582057\n\nOperadora: OPERADORA AURORA\nProtocolo do lote: 2026100114\nGuia: 921582057\nData do atendimento: 08/09/2026\nBeneficiário: CART-8b014d86\nProcedimento: 10101012 – Consulta em consultório\nCódigo da glosa: 1509 – CÓDIGO CID INVÁLIDO [DESCRIÇÃO OFICIAL A CONFIRMAR NA TABELA 38]\nValor apresentado: R$ 135,00\nValor glosado: R$ 135,00\n\nPedido:\nSolicitamos a revisão da glosa e o pagamento do valor glosado, R$ 135,00.\n\nArgumentação:\nA glosa 1509 aponta CID inválido na guia 921582057, referente à consulta realizada em 08/09/2026. Trata-se de erro de preenchimento, passível de correção.\n\nApós conferência, a clínica informa o CID correto: [CID CORRETO A PREENCHER PELO FATURISTA]. A guia corrigida segue anexa para reanálise.\n\nPedimos que, reconhecida a correção, a glosa seja revista e o valor de R$ 135,00 seja pago.\n\nFundamento normativo: [FUNDAMENTO A CONFIRMAR]\n\nDocumentos anexos:\n- Guia 921582057 corrigida com o CID válido\n- Relatório médico (se houver)\n\nProtocolo do recurso: [A PREENCHER]\nAssinatura do responsável: [A PREENCHER]"
    },
    {
      "guia": "921582057",
      "data": "08/09/2026",
      "descricao": "Glicose",
      "linha": 10,
      "apresentado": 690,
      "glosado": 690,
      "pago": 0,
      "glosa": {
        "codigo": "3170",
        "motivo": "ASSINATURA/CARIMBO DO PROFISSIONAL SOLICITANTE INEXISTENTE",
        "decisao": "recorrer",
        "justificativa": "A glosa 3170 (ASSINATURA/CARIMBO DO PROFISSIONAL SOLICITANTE INEXISTENTE) é falha formal sanável pelo critério de demonstração, com anexação da guia assinada e carimbada. O documento não mostra que a glosa procede, pois não há evidência de que a assinatura e o carimbo estejam presentes. Esta glosa refere-se à mesma guia 921582057 do item 2.",
        "documentos": [
          "Guia 921582057 com assinatura e carimbo do profissional solicitante"
        ]
      },
      "recurso": "Recurso de glosa — guia 921582057\n\nOperadora: OPERADORA AURORA\nProtocolo do lote: 2026100114\nGuia: 921582057\nData do atendimento: 08/09/2026\nBeneficiário: CART-8b014d86\nProcedimento: 40302040 – Glicose\nCódigo da glosa: 3170 – ASSINATURA/CARIMBO DO PROFISSIONAL SOLICITANTE INEXISTENTE [DESCRIÇÃO OFICIAL A CONFIRMAR NA TABELA 38]\nValor apresentado: R$ 6,90\nValor glosado: R$ 6,90\n\nPedido:\nSolicitamos a revisão da glosa e o pagamento do valor glosado, R$ 6,90.\n\nArgumentação:\nA glosa 3170 indica ausência de assinatura e carimbo do profissional solicitante na guia 921582057, referente ao procedimento 40302040 – Glicose realizado em 08/09/2026. Esta glosa refere-se à mesma guia do recurso relativo ao item de consulta (procedimento 10101012).\n\nA guia com assinatura e carimbo do profissional solicitante segue anexa para reanálise. [CONFIRMAR antes do envio que a guia anexa contém assinatura e carimbo legíveis]\n\nPedimos que, constatada a regularidade formal da guia, a glosa seja revista e o valor de R$ 6,90 seja pago.\n\nFundamento normativo: [FUNDAMENTO A CONFIRMAR]\n\nDocumentos anexos:\n- Guia 921582057 com assinatura e carimbo do profissional solicitante\n\nProtocolo do recurso: [A PREENCHER]\nAssinatura do responsável: [A PREENCHER]"
    },
    {
      "guia": "543156427",
      "data": "10/09/2026",
      "descricao": "Consulta em consultório",
      "linha": 11,
      "apresentado": 13500,
      "glosado": 13500,
      "pago": 0,
      "glosa": {
        "codigo": "1006",
        "motivo": "ATENDIMENTO APÓS O DESLIGAMENTO DO BENEFICIÁRIO",
        "decisao": "nao_recorrer",
        "justificativa": "A glosa 1006 (ATENDIMENTO APÓS O DESLIGAMENTO DO BENEFICIÁRIO) não é recorrível pelo critério de demonstração, pois indica que o beneficiário já estava desligado na data do atendimento. O documento não traz evidência explícita de que a glosa está errada: o token CART-ab2db251 aparece apenas nesta guia 543156427. Não há documentos típicos para anexar a este recurso.",
        "documentos": []
      }
    },
    {
      "guia": "543156427",
      "data": "10/09/2026",
      "descricao": "Tireoestimulante, hormônio",
      "linha": 12,
      "apresentado": 3240,
      "glosado": 3240,
      "pago": 0,
      "glosa": {
        "codigo": "1006",
        "motivo": "ATENDIMENTO APÓS O DESLIGAMENTO DO BENEFICIÁRIO",
        "decisao": "nao_recorrer",
        "justificativa": "A glosa 1006 (ATENDIMENTO APÓS O DESLIGAMENTO DO BENEFICIÁRIO) aplica-se a este item da mesma guia 543156427, com o mesmo beneficiário CART-ab2db251. O documento não traz evidência explícita de que a glosa está errada, e o critério indica que a cobrança cabe ao paciente ou a outra fonte. Não há documentos típicos para anexar.",
        "documentos": []
      }
    }
  ]
};
