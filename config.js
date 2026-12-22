/* ------------------------------------------------------------------
   CONFIGURAÇÃO (vale para o site e para as demonstrações)

   whatsapp: número do Miguel, só dígitos, com 55 e DDD.
             Vazio, nada é enviado e o visitante é avisado disso.
             Não publique com número de exemplo: ele pode ser de alguém.
   demos:    onde estão publicadas as clínicas de demonstração.
------------------------------------------------------------------- */
const ALIDADE = {
  whatsapp: '',
  demos: 'https://arttech-cloud.github.io/pacotes-clinicas/',
};

const linkWhatsApp = texto =>
  ALIDADE.whatsapp && `https://wa.me/${ALIDADE.whatsapp}?text=${encodeURIComponent(texto)}`;
