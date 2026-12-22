const $ = id => document.getElementById(id);
const $$ = s => [...document.querySelectorAll(s)];

/* 1. Agenda interativa do início (dados fictícios) */
{
  const pacientes = [
    { id: 'renato', hora: '08:30', nome: 'Renato Vilela', iniciais: 'RV', tipo: 'Retorno', status: 'Atendido', cor: 'text-muted', idade: '54 anos, paciente desde 2022', alergia: 'Nenhuma', ultima: '04 nov 2025', nota: 'Exames laboratoriais revisados. Próximo acompanhamento em 90 dias.', envio: 'Bom dia, Renato. Obrigado pela presença hoje. Enviamos seu resumo de orientações por aqui.', resposta: 'Recebido, muito obrigado pelo cuidado!', situacao: 'Atendimento concluído' },
    { id: 'livia', hora: '09:15', nome: 'Lívia Prado', iniciais: 'LP', tipo: 'Primeira consulta', status: 'Em sala', cor: 'text-brassInk', idade: '31 anos, nova paciente', alergia: 'Penicilina', ultima: 'Hoje', nota: 'Anamnese digital preenchida antes da chegada. Termo de consentimento assinado.', envio: 'Olá, Lívia! Seja bem-vinda. Seu cadastro e anamnese já foram recebidos pela equipe.', resposta: 'Perfeito, já estou na recepção!', situacao: 'Em atendimento' },
    { id: 'helena', hora: '10:30', nome: 'Helena Duarte', iniciais: 'HD', tipo: 'Avaliação anual', status: 'Confirmada', cor: 'text-pine', idade: '42 anos, paciente desde 2021', alergia: 'Dipirona', ultima: '16 jan 2026', nota: 'Quadro estável. Exames de controle solicitados para a consulta de hoje.', envio: 'Olá, Helena. Podemos confirmar sua consulta de quinta, às 10h30?', resposta: 'Confirmado, obrigada!', situacao: 'Agenda atualizada' },
    { id: 'caio', hora: '14:00', nome: 'Caio Menezes', iniciais: 'CM', tipo: 'Procedimento', status: 'Confirmada', cor: 'text-pine', idade: '38 anos, paciente desde 2023', alergia: 'Nenhuma', ultima: '12 dez 2025', nota: 'Preparo pré-procedimento enviado automaticamente 24h antes.', envio: 'Olá, Caio. Seguem as orientações para o procedimento de hoje, às 14h.', resposta: 'Tudo certo, estarei aí no horário.', situacao: 'Termo assinado' },
    { id: 'teresa', hora: '15:30', nome: 'Teresa Lobo', iniciais: 'TL', tipo: 'Retorno', status: 'Aguardando', cor: 'text-muted', idade: '61 anos, paciente desde 2020', alergia: 'Iodo', ultima: '03 out 2025', nota: 'Lembrete de confirmação enviado pela automação às 8h.', envio: 'Olá, Teresa. Passando para confirmar seu retorno hoje, às 15h30. Podemos manter?', resposta: '', situacao: 'Aguardando resposta' },
  ];
  let ativo = 'helena';
  const lista = $('patient-list');
  const campo = (rotulo, valor) => `
    <div class="bg-white border border-hairline rounded-md p-2">
      <p class="text-[11px] text-muted">${rotulo}</p>
      <p class="font-medium text-ink mt-0.5">${valor}</p>
    </div>`;

  const desenhar = () => {
    lista.innerHTML = pacientes.map(p => `
      <button type="button" role="option" aria-selected="${p.id === ativo}" data-patient="${p.id}"
        class="w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-2 transition-colors border ${p.id === ativo ? 'bg-pine/10 border-pine/25' : 'hover:bg-canvas border-transparent'}">
        <span class="min-w-0">
          <span class="flex items-center gap-2"><span class="mono-label text-muted">${p.hora}</span><span class="text-xs font-semibold text-ink truncate">${p.nome}</span></span>
          <span class="block text-[11px] text-muted truncate pl-12">${p.tipo}</span>
        </span>
        <span class="text-[11px] font-medium shrink-0 ${p.cor}">${p.status}</span>
      </button>`).join('');

    const p = pacientes.find(x => x.id === ativo);
    $('patient-detail').innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-pine text-white text-xs font-semibold flex items-center justify-center shrink-0">${p.iniciais}</div>
        <div><p class="text-sm font-semibold text-ink leading-tight">${p.nome}</p><p class="text-[11px] text-muted">${p.idade}</p></div>
      </div>
      <div class="grid grid-cols-3 gap-2 pt-1 text-[11px]">${campo('Alergias', p.alergia)}${campo('Última visita', p.ultima)}${campo('Tipo', 'Particular')}</div>
      <div class="bg-white border border-hairline rounded-md p-2.5">
        <p class="text-[11px] font-semibold text-ink">Última evolução</p>
        <p class="text-[11.5px] text-muted mt-0.5 leading-snug">${p.nota}</p>
      </div>`;
    $('wa-outgoing').textContent = p.envio;
    $('wa-reply').textContent = p.resposta;
    $('wa-reply').classList.toggle('hidden', !p.resposta);
    $('wa-status').textContent = p.situacao;
  };
  lista.addEventListener('click', e => {
    const b = e.target.closest('[data-patient]');
    if (!b) return;
    ativo = b.dataset.patient;
    desenhar();
    lista.querySelector(`[data-patient="${ativo}"]`).focus({ preventScroll: true });
  });
  desenhar();

  const verSemana = sim => {
    $('hero-day-view').classList.toggle('hidden', sim);
    $('hero-week-view').classList.toggle('hidden', !sim);
    $('agenda-date-label').textContent = sim ? 'Semana de 11 a 15 de janeiro' : 'Quinta, 14 de janeiro';
    for (const [b, on] of [[$('view-dia'), !sim], [$('view-semana'), sim]]) {
      b.className = 'px-3 py-1 rounded-full transition-colors ' + (on ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink');
      b.setAttribute('aria-selected', on);
    }
  };
  $('view-dia').addEventListener('click', () => verSemana(false));
  $('view-semana').addEventListener('click', () => verSemana(true));
}

/* 2. Momento da clínica: destaca o nível indicado */
$$('.stage-btn').forEach(botao => botao.addEventListener('click', () => {
  $$('.stage-btn').forEach(b => {
    const on = b === botao;
    b.className = 'stage-btn text-sm font-medium px-4 min-h-[44px] rounded-full border transition-all ' + (on ? 'border-pine bg-pine text-white' : 'border-hairline bg-white text-muted hover:text-ink');
    b.setAttribute('aria-pressed', on);
  });
  for (const nivel of ['basico', 'intermediario', 'altopadrao']) {
    const on = nivel === botao.dataset.stage, cartao = $('card-' + nivel);
    cartao.classList.toggle(nivel === 'altopadrao' ? 'tier-highlight-dark' : 'tier-highlight', on);
    cartao.querySelector('[data-badge]').classList.toggle('hidden', !on);
  }
}));

/* 3. Interesse e contato */
{
  const form = $('contact-form');
  const interesse = () => new FormData(form).get('interesse');
  const marcar = valor => {
    const r = [...form.elements.interesse].find(x => x.value === valor);
    if (r) r.checked = true;
  };
  $$('[data-select-interest]').forEach(b => b.addEventListener('click', () => {
    marcar(b.dataset.selectInterest);
    $('contato').scrollIntoView();
  }));
  // Vindo de uma demonstração: ?interesse=Intermediário#contato
  marcar(new URLSearchParams(location.search).get('interesse'));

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
  $('direct-wa-btn').addEventListener('click', () =>
    enviar(`Olá, Miguel! Vim pelo site da Alidade e gostaria de ver em funcionamento: ${interesse()}.`));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    enviar(`Olá, Miguel! Sou ${d.nome.trim()}, da ${d.clinica.trim()}. Tenho interesse em: ${d.interesse}. Meu WhatsApp de retorno é ${d.whatsapp.trim()}. Podemos agendar uma apresentação?`);
  });
}

/* 4. Dúvidas: uma aberta por vez */
$$('.faq-trigger').forEach(t => t.addEventListener('click', () => {
  const abrir = t.closest('.faq-item').dataset.open !== 'true';
  $$('.faq-item').forEach(i => {
    i.dataset.open = false;
    i.querySelector('.faq-trigger').setAttribute('aria-expanded', false);
  });
  t.closest('.faq-item').dataset.open = abrir;
  t.setAttribute('aria-expanded', abrir);
}));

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

/* 6. Entrada suave ao rolar */
{
  const alvos = $$('.reveal');
  if (!('IntersectionObserver' in window)) alvos.forEach(el => el.classList.add('visible'));
  else {
    const obs = new IntersectionObserver(entradas => entradas.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) { target.classList.add('visible'); obs.unobserve(target); }
    }), { threshold: .05 });
    alvos.forEach(el => obs.observe(el));
  }
}
