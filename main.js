/* ------------------------------------------------------------------
   CONFIGURAÇÃO
   whatsapp: número do Miguel, só dígitos, com país e DDD
             (ex.: '5562999999999').
   Vazio, os botões levam ao formulário, que monta a mensagem para copiar.
------------------------------------------------------------------- */
const CONTATO = { whatsapp: '' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const linkWhats = texto => `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`;

$('#ano').textContent = new Date().getFullYear();

/* Cabeçalho */
{
  const topo = $('.topo'), nav = $('#nav'), botao = $('#menu');
  const marcar = () => topo.classList.toggle('rolou', scrollY > 8);
  addEventListener('scroll', marcar, { passive: true });
  marcar();

  const abrir = sim => {
    nav.classList.toggle('aberto', sim);
    botao.setAttribute('aria-expanded', sim);
    botao.textContent = sim ? 'Fechar' : 'Menu';
  };
  botao.addEventListener('click', () => abrir(!nav.classList.contains('aberto')));
  nav.addEventListener('click', e => e.target.closest('a') && abrir(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('aberto')) { abrir(false); botao.focus(); }
  });
}

/* Contato */
{
  const form = $('#form-contato'), pronta = $('#pronta');

  const mostrar = (texto, aviso) => {
    $('#pronta-texto').textContent = texto;
    $('#pronta-aviso').textContent = aviso;
    pronta.hidden = false;
    pronta.scrollIntoView({ block: 'nearest' });
  };
  const SEM_CANAL = 'Sua mensagem está pronta, mas ainda não foi enviada. Copie o texto abaixo.';

  // Botões com mensagem própria: WhatsApp direto ou, sem número, formulário já marcado.
  $$('[data-mensagem]').forEach(a => {
    if (CONTATO.whatsapp) {
      a.href = linkWhats(a.dataset.mensagem);
      a.target = '_blank';
      a.rel = 'noopener';
      return;
    }
    a.addEventListener('click', e => {
      const opcao = $$('[name=interesse]', form).find(r => r.value === a.dataset.interesse);
      if (opcao) opcao.checked = true;
      else { e.preventDefault(); mostrar(a.dataset.mensagem, SEM_CANAL); }
    });
  });

  const whats = $('#f-whats');
  whats.addEventListener('blur', () => {
    const d = whats.value.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
    if (/^\d{10,11}$/.test(d)) whats.value = `(${d.slice(0, 2)}) ${d.slice(2, -4)}-${d.slice(-4)}`;
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const texto = `Olá, Miguel. Meu nome é ${d.nome.trim()}, da ${d.clinica.trim()}. Gostaria de agendar uma apresentação. Interesse: ${d.interesse}. Meu WhatsApp: ${d.whats.trim()}.`;
    if (CONTATO.whatsapp) {
      mostrar(texto, 'Abrimos o WhatsApp com a mensagem pronta. Falta só enviar por lá.');
      open(linkWhats(texto), '_blank', 'noopener');
    } else mostrar(texto, SEM_CANAL);
  });

  $('#copiar').addEventListener('click', async e => {
    const botao = e.currentTarget;
    try {
      await navigator.clipboard.writeText($('#pronta-texto').textContent);
      botao.textContent = 'Mensagem copiada';
    } catch {
      getSelection().selectAllChildren($('#pronta-texto'));
      botao.textContent = 'Texto selecionado para copiar';
    }
    setTimeout(() => { botao.textContent = 'Copiar mensagem'; }, 2500);
  });
}

/* Entradas suaves: só no que ainda está abaixo da tela */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const alvos = $$('.abertura, .nivel, .modelo, .resultados, .ia-abertura, .frentes li, .passos li, .pessoas article, .contato-texto, #form-contato')
    .filter(el => el.getBoundingClientRect().top > innerHeight);
  const observador = new IntersectionObserver(entradas => {
    for (const { isIntersecting, target } of entradas) {
      if (!isIntersecting) continue;
      target.classList.add('visivel');
      observador.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  alvos.forEach(el => { el.classList.add('entra'); observador.observe(el); });
}
