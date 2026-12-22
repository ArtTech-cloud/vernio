/* Visualizador: abre site ou plataforma de cada nível, com a barra da Alidade por cima.
   Endereços que o Miguel pode enviar: demo.html#intermediario/site, demo.html#alto-padrao/plataforma… */
const NIVEIS = {
  'basico': { nome: 'Dr. Lucas Barbosa', nivel: 'Básico', interesse: 'Sistema Básico', site: 'demos/dr-lucas/', plataforma: ALIDADE.demos + 'basico/plataforma/' },
  'intermediario': { nome: 'Clínica Lumen', nivel: 'Intermediário', interesse: 'Intermediário', site: ALIDADE.demos + 'intermediario/site/', plataforma: ALIDADE.demos + 'intermediario/plataforma/' },
  'alto-padrao': { nome: 'Instituto Alvor', nivel: 'Alto Padrão', interesse: 'Alto Padrão', site: ALIDADE.demos + 'premium/site/', plataforma: ALIDADE.demos + 'premium/plataforma/' },
};
const $ = s => document.querySelector(s);
const botoes = [...document.querySelectorAll('[data-tela]')];
let nivel, tela;

function marcar() {
  const n = NIVEIS[nivel];
  $('#nivel').value = nivel;
  botoes.forEach(b => b.setAttribute('aria-pressed', b.dataset.tela === tela));
  document.title = `${n.nome}, ${tela} | Demonstração Alidade`;
  history.replaceState(null, '', `#${nivel}/${tela}`);
  const direto = linkWhatsApp(`Olá, Miguel! Estou vendo a demonstração do nível ${n.nivel} (${n.nome}) e quero conversar sobre ele para a minha clínica.`);
  const falar = $('#falar');
  falar.href = direto || `./?interesse=${encodeURIComponent(n.interesse)}#contato`;
  if (direto) { falar.target = '_blank'; falar.rel = 'noopener'; }
}

function abrir(novoNivel, novaTela) {
  nivel = Object.hasOwn(NIVEIS, novoNivel) ? novoNivel : 'basico';
  tela = novaTela === 'site' ? 'site' : 'plataforma';
  marcar();
  const n = NIVEIS[nivel];
  $('#abrindo').textContent = `Abrindo ${tela === 'site' ? 'o site' : 'a plataforma'}: ${n.nome}…`;
  $('#palco iframe')?.remove();
  const quadro = document.createElement('iframe');
  quadro.title = `${n.nome}: ${tela} de demonstração`;
  quadro.className = 'absolute inset-0 w-full h-full border-0';
  quadro.addEventListener('load', () => ajustar(quadro));
  quadro.src = n[tela];
  $('#palco').append(quadro);
}

/* No mesmo domínio: tira a faixa própria da demo, que repetiria esta barra, e acompanha
   links internos entre site e plataforma. Em outro domínio, a demo só mantém a faixa dela. */
function ajustar(quadro) {
  let doc;
  try { doc = quadro.contentDocument; } catch { return; }
  if (!doc?.head) return;
  const estilo = doc.createElement('style');
  estilo.textContent = '.demo-strip, .demo { display: none !important; }'
    + (doc.querySelector('.site-header') ? ' .site-header { top: 0 !important; } body { padding-top: 0 !important; }' : '');
  doc.head.append(estilo);
  const caminho = quadro.contentWindow.location.pathname;
  const atual = caminho.includes('/plataforma/') ? 'plataforma' : 'site';
  if (atual !== tela) { tela = atual; marcar(); }
}

$('#nivel').addEventListener('change', e => abrir(e.target.value, tela));
botoes.forEach(b => b.addEventListener('click', () => abrir(nivel, b.dataset.tela)));
addEventListener('hashchange', () => abrir(...location.hash.slice(1).split('/')));
abrir(...location.hash.slice(1).split('/'));
