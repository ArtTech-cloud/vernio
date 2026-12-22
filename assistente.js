/* Demonstração da Assistente Alidade. Tudo aqui é fictício, menos a análise das glosas
   (demo-convenio.js), que é a resposta real do agente para um demonstrativo inventado. */
{
  const reais = c => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const glosas = CONVENIO.itens.filter(i => i.glosa);
  const recorrer = glosas.filter(i => i.glosa.decisao === 'recorrer');
  const soma = (lista, campo) => lista.reduce((t, i) => t + i[campo], 0);
  const totalGlosado = reais(soma(glosas, 'glosado')), totalRecorrer = reais(soma(recorrer, 'glosado'));

  /* 1. Celular do médico (também aparece no início do site) */
  const PERGUNTAS = [
    ['E a glosa da Aurora?', `São ${glosas.length} glosas, ${totalGlosado} no total. Vale recorrer de ${recorrer.length}, que somam ${totalRecorrer}: CID inválido e falta de assinatura. As outras são de paciente já desligado do plano. O rascunho está pronto para o faturista revisar.`],
    ['E se o das 10h30 faltar?', 'Há dois pacientes na lista de encaixe com guia já autorizada. Se R.P. não responder até as 9h, deixo o convite pronto para a Paula aprovar.'],
    ['O que acha do exame de M.S.?', 'Exame é com você. Eu não interpreto resultado nem sugiro conduta. Posso pedir para a Paula ligar para a paciente.'],
  ];
  const balao = (html, meu) => `<div class="balao ${meu ? 'balao-meu' : ''}">${html}</div>`;
  document.querySelectorAll('[data-celular]').forEach(el => {
    el.innerHTML = `
      <div class="celular">
        <div class="celular-topo"><span class="celular-foto" aria-hidden="true">A</span><span><b>Assistente Alidade</b><small>para Dra. Marina</small></span><time>07:00</time></div>
        <div class="celular-conversa" role="log" aria-label="Conversa de demonstração" tabindex="0">
          ${balao(`Bom dia, Dra. Marina. Hoje são <b>14 pacientes</b>, 13 confirmados. Três coisas pedem atenção:`)}
          ${balao(`<ol><li><b>10h30, R.P.</b> ainda não confirmou.</li><li><b>14h, M.S.</b> tem ecocardiograma sem autorização do convênio.</li><li><b>Recurso da Aurora</b> vence sábado. ${totalRecorrer} para recuperar, rascunho pronto.</li></ol>`)}
          ${balao('A Paula já recebeu as pendências da recepção. Você não precisa fazer nada agora.')}
        </div>
        <div class="celular-perguntas" role="group" aria-label="Perguntar à assistente">${PERGUNTAS.map(([p], i) => `<button type="button" data-p="${i}">${p}</button>`).join('')}</div>
      </div>`;
    const conversa = el.querySelector('.celular-conversa');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-p]');
      if (!b) return;
      const [p, r] = PERGUNTAS[b.dataset.p];
      conversa.insertAdjacentHTML('beforeend', balao(p, true) + balao(r));
      b.remove();
      conversa.scrollTop = conversa.scrollHeight;
      conversa.focus({ preventScroll: true });
    });
  });

  /* 2. Fila da recepção */
  const fila = document.getElementById('fila');
  if (fila) {
    const PENDENCIAS = [
      { titulo: 'Confirmar Renata Prado, hoje às 10h30', porque: 'Não respondeu ao lembrete de ontem.', texto: 'Oi, Renata! Aqui é a Paula, da Clínica Ipê Amarelo. Sua consulta com a Dra. Marina é hoje, às 10h30. Você consegue vir? Se precisar, remarco por aqui.\n\nMensagem preparada com apoio de IA e revisada pela recepção.', acao: 'Aprovar e enviar', feito: 'Enviada pela Paula' },
      { titulo: 'Autorizar o ecocardiograma de Marta Sales, às 14h', porque: 'A guia está sem senha de autorização. Sem ela, o exame pode ser glosado.', acao: 'Já autorizei', feito: 'Autorização anotada' },
      { titulo: 'Colher a assinatura na guia de Caio Nunes', porque: 'Consulta de ontem. A guia precisa estar assinada antes de entrar no faturamento.', acao: 'Já assinou', feito: 'Guia completa' },
    ];
    const prontas = new Set();
    const desenhar = () => {
      fila.innerHTML = PENDENCIAS.map((p, i) => `
        <li class="py-6 ${prontas.has(i) ? 'opacity-60' : ''}">
          <h3 class="text-lg font-semibold text-ink">${p.titulo}</h3>
          <p class="mt-1 text-[15px] text-muted">${p.porque}</p>
          ${p.texto ? `<label class="sr-only" for="msg-${i}">Mensagem para a paciente</label><textarea id="msg-${i}" rows="7" ${prontas.has(i) ? 'readonly' : ''} class="mt-4 w-full rounded-lg border border-hairline bg-canvas p-4 text-base leading-relaxed text-ink focus:outline-none focus:border-pine focus:ring-1 focus:ring-pine">${esc(p.texto)}</textarea>` : ''}
          <div class="mt-4">${prontas.has(i)
            ? `<p class="font-medium text-pine min-h-[44px] flex items-center">${p.feito}</p>`
            : `<button type="button" data-feito="${i}" class="botao">${p.acao}</button>`}</div>
        </li>`).join('');
      const faltam = PENDENCIAS.length - prontas.size;
      document.getElementById('fila-estado').textContent = faltam
        ? `${faltam} ${faltam === 1 ? 'pendência' : 'pendências'} para hoje`
        : 'Fila vazia. A Dra. Marina recebe só o aviso de que está tudo resolvido.';
    };
    fila.addEventListener('click', e => {
      const b = e.target.closest('[data-feito]');
      if (!b) return;
      const i = +b.dataset.feito, campo = document.getElementById(`msg-${i}`);
      if (campo) PENDENCIAS[i].texto = campo.value;
      prontas.add(i);
      desenhar();
      (fila.querySelector('[data-feito]') || document.getElementById('fila-estado')).focus();
    });
    desenhar();
  }

  /* 3. Demonstrativo do convênio */
  const tabela = document.getElementById('demonstrativo');
  if (tabela) {
    const resultado = document.getElementById('resultado'), detalhe = document.getElementById('detalhe'), conferir = document.getElementById('conferir');
    let conferido = false, aberto = 2;
    const desenhar = () => {
      tabela.innerHTML = CONVENIO.itens.map((it, i) => {
        const g = conferido && it.glosa;
        const nome = `<span class="block font-medium">${esc(it.descricao)}</span><span class="block text-sm text-muted">Guia ${it.guia}</span>`;
        return `<tr class="border-t border-hairline ${g && i === aberto ? 'bg-pine/10' : ''}">
          <td class="py-3 pl-3 pr-2">${g ? `<button type="button" data-item="${i}" aria-pressed="${i === aberto}" class="text-left w-full min-h-[44px] underline decoration-pine/40 underline-offset-4">${nome}</button>` : nome}</td>
          <td class="py-3 px-2 text-right whitespace-nowrap">${reais(it.apresentado)}</td>
          <td class="py-3 pl-2 pr-3 text-right whitespace-nowrap ${it.glosado ? 'font-semibold' : 'text-muted'}">${reais(it.glosado)}${g ? `<span class="block text-sm font-medium ${it.glosa.decisao === 'recorrer' ? 'text-pine' : 'text-muted'}">${it.glosa.decisao === 'recorrer' ? 'Recorrer' : 'Não vale'}</span>` : ''}</td>
        </tr>`;
      }).join('');
      if (!conferido) return;
      const it = CONVENIO.itens[aberto], g = it.glosa;
      detalhe.innerHTML = `
        <h3 class="text-lg font-semibold text-ink">${g.decisao === 'recorrer' ? 'Vale recorrer' : 'Não vale recorrer'}: ${reais(it.glosado)}</h3>
        <p class="mt-1 text-sm text-muted">Motivo ${g.codigo}: ${esc(g.motivo.toLowerCase().replace('cid', 'CID'))}. Página 1, linha ${it.linha}.</p>
        <p class="mt-4 text-[15px] leading-relaxed text-ink">${esc(g.justificativa)}</p>
        ${it.recurso ? `<div class="mt-6 flex flex-wrap items-center justify-between gap-3"><h4 class="font-semibold text-ink">Rascunho do recurso</h4><button type="button" id="copiar" class="min-h-[44px] px-4 rounded-full border border-pine/40 hover:border-pine text-sm font-medium text-pine">Copiar texto</button></div>
        <p class="text-sm text-muted">O que está marcado, a pessoa do faturamento confere e completa.</p>
        <div tabindex="0" role="region" aria-label="Rascunho do recurso" class="mt-3 max-h-[340px] overflow-y-auto whitespace-pre-wrap rounded-lg border border-hairline bg-canvas p-4 text-sm leading-relaxed">${esc(it.recurso).replace(/\[[^\]]+\]/g, '<mark>$&</mark>')}</div>` : ''}`;
    };
    conferir.addEventListener('click', () => {
      conferido = true;
      conferir.closest('div').remove();
      document.getElementById('achado').innerHTML = `De ${totalGlosado} glosados, vale recorrer de <b>${totalRecorrer}</b>. O prazo termina em ${CONVENIO.prazo}.`;
      resultado.classList.remove('hidden');
      desenhar();
      document.getElementById('achado').focus({ preventScroll: true });
    });
    tabela.addEventListener('click', e => {
      const b = e.target.closest('[data-item]');
      if (!b) return;
      aberto = +b.dataset.item;
      desenhar();
      tabela.querySelector(`[data-item="${aberto}"]`).focus({ preventScroll: true });
      if (matchMedia('(max-width: 1023px)').matches) detalhe.scrollIntoView({ block: 'start' });
    });
    detalhe.addEventListener('click', async e => {
      if (e.target.id !== 'copiar') return;
      try { await navigator.clipboard.writeText(CONVENIO.itens[aberto].recurso); e.target.textContent = 'Copiado'; }
      catch { e.target.textContent = 'Selecione o texto e copie'; }
    });
    desenhar();
  }

  /* Troca de cena: assistente.html#medico, #recepcao, #convenio */
  const abas = [...document.querySelectorAll('[data-cena]')];
  if (abas.length) {
    const abrir = nome => {
      if (!abas.some(a => a.dataset.cena === nome)) nome = 'medico';
      abas.forEach(a => a.setAttribute('aria-pressed', a.dataset.cena === nome));
      document.querySelectorAll('[data-painel]').forEach(p => p.classList.toggle('hidden', p.dataset.painel !== nome));
    };
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-cena], [data-ir]');
      if (!a) return;
      const nome = a.dataset.cena || a.dataset.ir;
      history.replaceState(null, '', '#' + nome);
      abrir(nome);
      scrollTo({ top: 0 });
    });
    addEventListener('hashchange', () => abrir(location.hash.slice(1)));
    abrir(location.hash.slice(1));
  }
}
