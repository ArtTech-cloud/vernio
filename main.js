const $ = id => document.getElementById(id);
const $$ = s => [...document.querySelectorAll(s)];

/* 1. Endereços antigos: estas seções agora moram em sistemas.html */
if (['#sistemas', '#demos', '#sites', '#ia', '#metodo'].includes(location.hash) && !document.querySelector(location.hash)) {
  location.replace('sistemas.html' + location.hash);
}

/* 2. Sistemas: a mesma clínica vista por cada pessoa */
$$('[data-tela]').forEach(botao => botao.addEventListener('click', () => {
  $$('[data-tela]').forEach(b => b.setAttribute('aria-pressed', b === botao));
  $$('[data-quadro]').forEach(q => q.classList.toggle('hidden', q.dataset.quadro !== botao.dataset.tela));
}));

/* 3. Conta: glosa estimada e o que cobre a mensalidade */
if ($('faturamento')) {
  const MENSALIDADE = 297, INDICE = 0.0345; // índice médio declarado pelo Ipasgo Saúde, jan. a set. de 2026
  const ler = id => +$(id).value.replace(/,\d{0,2}$/, '').replace(/\D/g, '');
  const reais = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const calcular = () => {
    const faturamento = ler('faturamento'), consulta = ler('consulta'), glosa = faturamento * INDICE;
    $('conta-glosa').textContent = faturamento ? reais(glosa) : 'R$ 0';
    if (!faturamento) { $('conta-texto').textContent = 'Preencha o faturamento para ver a conta.'; return; }
    const parte = Math.ceil(MENSALIDADE / glosa * 100);
    const faltas = consulta ? Math.ceil(MENSALIDADE / consulta) : 0;
    const porFalta = faltas ? ` Evitar ${faltas} ${faltas === 1 ? 'falta' : 'faltas'} no mês ${parte > 50 ? 'já' : 'também'} cobre o valor.` : '';
    $('conta-texto').textContent = (parte > 50
      ? `Só pela glosa, a assistente dificilmente se paga: ${parte > 100 ? 'a mensalidade é maior que a glosa estimada' : `seria preciso recuperar ${parte}% dela`}.`
      : `Recuperar ${parte}% disso já cobre os ${reais(MENSALIDADE)} da mensalidade.`) + porFalta;
  };
  for (const id of ['faturamento', 'consulta']) {
    $(id).addEventListener('input', calcular);
    $(id).addEventListener('blur', () => { const n = ler(id); $(id).value = n ? n.toLocaleString('pt-BR') : ''; });
  }
  calcular();
}

/* 4. Contato */
if ($('contact-form')) {
  const form = $('contact-form');
  // Vindo de sistemas.html ou de uma demonstração: ?interesse=Intermediário#contato
  const interesse = new URLSearchParams(location.search).get('interesse');
  if (interesse) {
    $('assunto').textContent = `Assunto: ${interesse}`;
    $('assunto').classList.remove('hidden');
  }
  const assunto = interesse ? `Tenho interesse em: ${interesse}.` : 'Quero conhecer a assistente para convênios.';

  let relogio;
  const avisar = (titulo, texto) => {
    $('toast-title').textContent = titulo;
    $('toast-body').textContent = texto;
    $('toast').classList.remove('hidden');
    clearTimeout(relogio);
    relogio = setTimeout(() => $('toast').classList.add('hidden'), 5000);
  };
  const enviar = texto => {
    const url = linkWhatsApp(texto);
    if (url) {
      avisar('Abrindo conversa com o Miguel', 'A mensagem já vai escrita. Falta só enviar por lá.');
      open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    $('aviso-titulo').textContent = 'O WhatsApp do Miguel ainda está sendo ativado. Esta mensagem não foi enviada:';
    $('aviso-texto').textContent = texto;
    $('aviso-envio').classList.remove('hidden');
    $('aviso-envio').scrollIntoView({ block: 'nearest' });
  };
  $('direct-wa-btn').addEventListener('click', () => enviar(`Olá, Miguel! Vim pelo site da Alidade. ${assunto}`));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form)), convenios = new FormData(form).getAll('convenio');
    enviar(`Olá, Miguel! Sou ${d.nome.trim()}, da ${d.clinica.trim()}. ${assunto}${convenios.length ? ` Convênios: ${convenios.join(', ')}.` : ''} Meu WhatsApp é ${d.whatsapp.trim()}.`);
  });
}

/* 5. Menu no celular */
{
  const botao = $('menu-toggle'), menu = $('mobile-menu');
  const abrir = sim => {
    menu.classList.toggle('hidden', !sim);
    botao.setAttribute('aria-expanded', sim);
    botao.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
  };
  botao.addEventListener('click', () => abrir(menu.classList.contains('hidden')));
  menu.addEventListener('click', e => e.target.closest('a') && abrir(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.classList.contains('hidden')) { abrir(false); botao.focus(); }
  });
}
