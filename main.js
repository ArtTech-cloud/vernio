/* ------------------------------------------------------------------
   CONFIGURAÇÃO: preencha um dos canais para o formulário enviar.
   whatsapp: só números, com país e DDD (ex.: "5562999999999")
   email:    endereço que recebe os pedidos
   Com os dois vazios, o formulário monta a mensagem para copiar.
------------------------------------------------------------------- */
const CONTATO = { whatsapp: '', email: '' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const num = (n, casas = 0) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
const reais = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');

$('#ano').textContent = new Date().getFullYear();

/* Menu no celular */
{
  const botao = $('#menu'), nav = $('#nav');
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

/* ------------------------------------------------------------------
   Paquímetro.
   A escala fixa tem 1 traço por mm. A do cursor tem N divisões de
   (2 - 1/N) mm. Quando a medida é n + k/N, só o traço k coincide.
------------------------------------------------------------------- */
{
  const svg = $('#paquimetro'), saida = $('#leitura');
  let g = null, passo = null, animacao = 0, tocado = false;

  function medidasDaTela() {
    const W = svg.clientWidth, compacto = W < 760;
    const lado = Math.max(W * 0.05, 20);
    const N = compacto ? 10 : 20;
    const s = compacto ? Math.min(W / 37, 16) : Math.min(Math.max(W / 110, 9.5), 17);
    const o = compacto
      ? { H: 258, topo: 74, base: 134, garra: 44, recuo: 18, aba: 48, moldura: 20, J: lado + 44 }
      : { H: 392, topo: 104, base: 188, garra: 96, recuo: 40, aba: 64, moldura: 30, J: lado + 96 };
    const L = o.recuo * 2 + N * (2 - 1 / N) * s;
    let limite = W - o.J - L - 14;
    const leitura = saida.parentElement;
    if (getComputedStyle(leitura).position === 'absolute') {
      // Leitura ao lado do paquímetro: a garra móvel para antes de cobri-la.
      saida.textContent = '00,00';
      limite = Math.min(limite, leitura.offsetLeft - 56 - o.J);
    }
    const max = Math.floor(limite / s);
    return { ...o, W, N, s, L, max: Math.max(max, 2), compacto, ponta: o.H - 14 };
  }

  function desenhar() {
    g = medidasDaTela();
    const { W, H, N, s, L, J, topo, base, garra, recuo, aba, moldura, ponta, compacto } = g;
    const dy = compacto ? .7 : 1, T = [];
    const zero = J + recuo, piso = base + aba, teto = topo - moldura;
    const letra = compacto ? 13 : 18, meio = compacto ? 11 : 15;

    let fixa = '', numeros = '';
    for (let mm = 0; zero + mm * s < W + s; mm++) {
      const x = zero + mm * s, h = (mm % 10 === 0 ? 34 : mm % 5 === 0 ? 27 : 18) * dy;
      fixa += `M${x} ${base}v${-h}`;
      if (mm % 10 === 0) numeros += `<text x="${x}" y="${base - 34 * dy - 6}">${mm / 10}</text>`;
    }
    let movel = '', numerosMovel = '';
    for (let k = 0; k <= N; k++) {
      const x = zero + k * (2 - 1 / N) * s, forte = N === 10 || k % 2 === 0;
      movel += `M${x} ${base}v${(forte ? 20 : 13) * dy}`;
      if (forte) numerosMovel += `<text data-k="${k}" x="${x}" y="${base + 20 * dy + meio + 4}">${N === 10 ? k : k / 2}</text>`;
    }
    const recartilho = Array.from({ length: 13 }, (_, i) => `M${J + L - 88 * dy + (i + 1) * 4 * dy} ${piso}v${13 * dy}`).join('');
    const jan = { x: J + 10, y: topo + 14 * dy, w: L - 20 };

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.height = H + 'px';
    svg.setAttribute('aria-valuemax', g.max);
    svg.innerHTML = `
      <defs>
        <linearGradient id="aco" gradientUnits="userSpaceOnUse" x1="0" y1="${topo}" x2="0" y2="${ponta}">
          <stop offset="0" stop-color="#E6E9EB"/><stop offset=".06" stop-color="#C3C9CE"/>
          <stop offset=".3" stop-color="#AEB5BC"/><stop offset="1" stop-color="#737A82"/>
        </linearGradient>
        <linearGradient id="tit" gradientUnits="userSpaceOnUse" x1="0" y1="${teto}" x2="0" y2="${ponta}">
          <stop offset="0" stop-color="#4A4F56"/><stop offset=".12" stop-color="#34383E"/>
          <stop offset=".55" stop-color="#292C31"/><stop offset="1" stop-color="#3A3E45"/>
        </linearGradient>
        <linearGradient id="sombra" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0D0E10" stop-opacity=".5"/><stop offset="1" stop-color="#0D0E10" stop-opacity="0"/>
        </linearGradient>
        <pattern id="escova" width="240" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 1.5h130M60 4.5h180" stroke="#fff" stroke-opacity=".13"/><path d="M20 3h200" stroke="#0D0E10" stroke-opacity=".05"/>
        </pattern>
        <pattern id="corte" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v9" stroke="#A8B0B9" stroke-width="1.2"/>
        </pattern>
      </defs>

      <g id="peca"><rect x="${J}" y="${piso + 28 * dy}" height="${ponta - piso - 38 * dy}" fill="url(#corte)" stroke="#A8B0B9"/></g>

      <path fill="url(#aco)" d="M${J - garra * .62} ${topo}L${J - 7} ${teto - 40 * dy}H${J - 1}V${topo}z"/>
      <path fill="url(#aco)" d="M${J - garra} ${topo + 4}q0-4 4-4H${W + 20}V${base}H${J}V${ponta}H${J - 9}Q${J - garra * .45} ${piso + 30 * dy} ${J - garra} ${piso - 6}z"/>
      <rect x="${J - garra}" y="${topo}" width="${W + garra}" height="${base - topo}" fill="url(#escova)"/>
      <path d="M${J - garra + 3} ${topo + .5}H${W}" stroke="#fff" stroke-opacity=".7"/>
      <path d="${fixa}" stroke="#0D0E10" stroke-width="1.3"/>
      <g fill="#0D0E10" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="${letra}">${numeros}</g>

      <g id="cursor">
        <rect x="${jan.x}" y="${jan.y}" width="${jan.w}" height="${11 * dy}" fill="url(#sombra)"/>
        <rect x="${J + L * .42}" y="${teto - 13 * dy}" width="${30 * dy}" height="${14 * dy}" rx="2" fill="#7C838B"/>
        <path fill="url(#tit)" d="M${J + 1} ${teto + 2}V${teto - 40 * dy}H${J + 7}L${J + garra * .5} ${teto + 2}z"/>
        <rect x="${J + L - 90 * dy}" y="${piso - 2}" width="${60 * dy}" height="${16 * dy}" rx="3" fill="#6A7078"/>
        <path d="${recartilho}" stroke="#23262B" stroke-width="1.6"/>
        <path class="corpo" fill="url(#tit)" fill-rule="evenodd" stroke="#6A7078" d="M${J} ${teto}H${J + L - 4}q4 0 4 4V${piso - 4}q0 4-4 4H${J + garra * .95}Q${J + garra * .42} ${piso + 26 * dy} ${J + 9} ${ponta}H${J}z
          M${jan.x} ${jan.y}V${base}h${jan.w}V${jan.y}z"/>
        <path d="M${jan.x} ${base + .5}h${jan.w}" stroke="#8A9199"/>
        <path d="${movel}" stroke="#F4F4F2" stroke-width="1.3"/>
        <g id="num-movel" fill="#F4F4F2" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="${meio}">${numerosMovel}</g>
        <g fill="#C6CBD1" font-family="IBM Plex Mono, monospace" font-size="${compacto ? 11 : 14}">
          <text x="${jan.x + 4}" y="${topo - (compacto ? 1 : 3)}" letter-spacing="2">VERNIO</text>
          <text x="${jan.x + jan.w - 4}" y="${topo - (compacto ? 1 : 3)}" text-anchor="end">${num(1 / N, compacto ? 1 : 2)} mm</text>
        </g>
      </g>
      <path id="coincide" d="M0 ${base - 38 * dy}V${base + 24 * dy}" stroke="#E85D2A" stroke-width="${compacto ? 2.6 : 3.2}"/>`;
  }

  // "passo" é a medida em unidades da resolução (1/N mm), sempre inteira.
  function posicionar(p) {
    const { N, s, J, recuo, max } = g;
    passo = Math.min(Math.max(Math.round(p), 0), max * N);
    const v = passo / N, k = passo % N;
    $('#cursor').setAttribute('transform', `translate(${v * s})`);
    $('#peca rect').setAttribute('width', v * s);
    $('#peca').style.visibility = passo ? '' : 'hidden';
    $('#coincide').setAttribute('transform', `translate(${J + recuo + (v + k * (2 - 1 / N)) * s})`);
    $$('#num-movel text').forEach(t => t.setAttribute('fill', +t.dataset.k === k ? '#FF7A47' : '#F4F4F2'));
    const texto = num(v, N === 10 ? 1 : 2);
    saida.innerHTML = texto.replace(',', '<span class="virgula">,</span>');
    svg.setAttribute('aria-valuenow', v);
    svg.setAttribute('aria-valuetext', texto.replace(',', ' vírgula ') + ' milímetros');
  }

  const inicial = () => (g.compacto ? Math.min(g.max - 1, 4) + .3 : Math.min(g.max - 1, 21) + .35) * g.N;

  desenhar();
  posicionar(inicial());

  if (!semMovimento.matches && !document.hidden) {
    const fim = passo, t0 = performance.now(), dura = 1500;
    const quadro = t => {
      const f = Math.min(Math.max((t - t0) / dura, 0), 1);
      posicionar(fim * (1 - (1 - f) ** 4));
      if (f < 1) animacao = requestAnimationFrame(quadro);
    };
    animacao = requestAnimationFrame(quadro);
  }

  let larguraAnterior = svg.clientWidth;
  const observador = new ResizeObserver(() => {
    if (svg.clientWidth === larguraAnterior) return;
    larguraAnterior = svg.clientWidth;
    cancelAnimationFrame(animacao);
    const v = passo / g.N;
    desenhar();
    posicionar(tocado ? v * g.N : inicial());
  });
  observador.observe(svg);

  let arrasto = null;
  svg.addEventListener('pointerdown', e => {
    if (e.button) return;
    cancelAnimationFrame(animacao);
    tocado = true;
    arrasto = { x: e.clientX, passo };
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', e => {
    if (arrasto) posicionar(arrasto.passo + (e.clientX - arrasto.x) / g.s * g.N);
  });
  for (const fim of ['pointerup', 'pointercancel']) svg.addEventListener(fim, () => { arrasto = null; });
  svg.addEventListener('keydown', e => {
    const salto = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: g.N, PageDown: -g.N, Home: -Infinity, End: Infinity }[e.key];
    if (salto === undefined) return;
    e.preventDefault();
    cancelAnimationFrame(animacao);
    tocado = true;
    posicionar(passo + salto);
  });
}

/* 01: caminho de um pedido, em minutos [manual, com sistema] */
{
  const etapas = [
    ['Receber o pedido', 6, 2],
    ['Conferir estoque', 12, 0],
    ['Digitar no ERP', 9, 0],
    ['Emitir a nota', 7, 1],
    ['Avisar o cliente', 5, 0],
  ];
  const caixa = $('#etapas');
  caixa.innerHTML = etapas.map(([nome]) => `<div class="etapa"><span>${nome}</span><div class="trilho"><i></i></div><span class="mono"></span></div>`).join('');
  const mostrar = c => {
    $$('.etapa', caixa).forEach((linha, i) => {
      const min = etapas[i][c + 1];
      linha.classList.toggle('auto', !min);
      $('i', linha).style.width = min / 12 * 100 + '%';
      $('.mono', linha).textContent = min ? min + ' min' : 'automático';
    });
    $('#total-etapas').textContent = etapas.reduce((soma, e) => soma + e[c + 1], 0) + ' min';
    $$('[data-cenario]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.cenario === c));
  };
  $$('[data-cenario]').forEach(b => b.addEventListener('click', () => mostrar(+b.dataset.cenario)));
  mostrar(0);
}

/* 02: medição real desta página */
{
  const medir = () => {
    const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
    const arquivos = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')];
    const bytes = arquivos.reduce((soma, a) => soma + (a.encodedBodySize || 0), 0);
    // Aba aberta em segundo plano não registra pintura: usa o fim da leitura do HTML.
    const tempo = fcp || performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd;
    if (!fcp) {
      $('#m-rotulo').textContent = 'até a página ficar pronta para uso';
      $('#m-limite').textContent = '1,8 s'; // o limite do Google vale só para a primeira pintura
    }
    $('#m-fcp').textContent = num(tempo / 1000, 2) + ' s';
    $('#m-ponteiro').style.left = Math.min(tempo / 1800, 1) * 100 + '%';
    $('#m-peso').textContent = num(bytes / 1024) + ' KB';
    $('#m-arquivos').textContent = arquivos.length;
  };
  const depois = () => setTimeout(medir, 600);
  document.readyState === 'complete' ? depois() : addEventListener('load', depois);
}

/* 03: custo da tarefa repetida */
const conta = {};
{
  const DIAS_UTEIS = 21;
  const calcular = () => {
    const pessoas = +$('#c-pessoas').value, minutos = +$('#c-minutos').value, custo = +$('#c-custo').value;
    const horas = pessoas * minutos / 60 * DIAS_UTEIS;
    Object.assign(conta, { pessoas, minutos, custo, horas, ano: horas * 12 * custo });
    $('#o-pessoas').textContent = pessoas;
    $('#o-minutos').textContent = minutos + ' min';
    $('#o-custo').textContent = reais(custo);
    $('#r-horas').textContent = num(horas) + ' h';
    $('#r-ano').textContent = reais(conta.ano);
  };
  $('#calculadora').addEventListener('input', calcular);
  $('#calculadora').addEventListener('submit', e => e.preventDefault());
  calcular();

  $('#levar').addEventListener('click', () => {
    const campo = $('#f-mensagem');
    const linha = `Tarefa repetida: ${conta.pessoas} ${conta.pessoas === 1 ? 'pessoa' : 'pessoas'}, ${conta.minutos} min por dia cada, ${reais(conta.custo)} por hora. São ${num(conta.horas)} h por mês e ${reais(conta.ano)} por ano.`;
    const resto = campo.value.replace(/^Tarefa repetida: .*\n*/, '');
    campo.value = linha + '\n\n' + resto;
    $('[name=assunto][value="IA e escala"]').checked = true;
  });
}

/* Contato */
{
  const form = $('#form-contato'), aviso = $('#pronta-aviso');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const texto = [
      'Pedido de diagnóstico: ' + d.assunto,
      'Nome: ' + d.nome.trim(),
      d.empresa.trim() ? 'Empresa: ' + d.empresa.trim() : null,
      'Retorno: ' + d.retorno.trim(),
      '',
      d.mensagem.trim(),
    ].filter(l => l !== null).join('\n');

    $('#pronta-texto').textContent = texto;
    $('#pronta').hidden = false;
    const codificado = encodeURIComponent(texto);
    if (CONTATO.whatsapp) {
      aviso.textContent = 'Abrimos o WhatsApp com a mensagem pronta. Falta só enviar por lá.';
      open(`https://wa.me/${CONTATO.whatsapp}?text=${codificado}`, '_blank', 'noopener');
    } else if (CONTATO.email) {
      aviso.textContent = 'Abrimos seu programa de e-mail com a mensagem pronta. Falta só enviar por lá.';
      location.href = `mailto:${CONTATO.email}?subject=${encodeURIComponent('Pedido de diagnóstico: ' + d.assunto)}&body=${codificado}`;
    } else {
      aviso.textContent = 'Sua mensagem está pronta, mas ainda não foi enviada. Copie o texto abaixo.';
    }
  });
  $('#copiar').addEventListener('click', async e => {
    const botao = e.currentTarget;
    try {
      await navigator.clipboard.writeText($('#pronta-texto').textContent);
      botao.textContent = 'Copiado';
    } catch {
      getSelection().selectAllChildren($('#pronta-texto'));
      botao.textContent = 'Texto selecionado: use Ctrl+C';
    }
    setTimeout(() => { botao.textContent = 'Copiar mensagem'; }, 2500);
  });
}
