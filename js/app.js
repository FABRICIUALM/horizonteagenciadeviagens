/* =====================================================================
   HORIZONTE AGÊNCIA DE VIAGENS — comportamento da página
   Tudo roda no navegador. Não há servidor, banco de dados nem cookies.
   Para trocar preços, datas e textos, edite js/dados.js (não este arquivo).
   ===================================================================== */
(function () {
  'use strict';

  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const icone = (nome, extra = '') =>
    `<svg class="icon ${extra}" aria-hidden="true"><use href="#i-${nome}"/></svg>`;

  /* encodeURIComponent deixa ! ' ( ) * sem codificar; aqui eles também são codificados (%21 etc.) */
  const linkWhats = (mensagem) =>
    `https://wa.me/${CONFIG.whatsappNumero}?text=` +
    encodeURIComponent(mensagem).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

  /* Estado temporário (só na memória da página — nada é salvo) */
  const estado = { embarque: null, filtro: 'todos' };

  /* ------------------------------------------------------------------
     Dinheiro: aceita número (199.95) ou texto ("199,95" / "1.999,50")
     e devolve null quando vazio/zero — assim nunca aparece R$ 0,00.
     ------------------------------------------------------------------ */
  function paraNumero(valor) {
    if (valor === '' || valor == null) return null;
    if (typeof valor === 'number') return Number.isFinite(valor) && valor > 0 ? valor : null;
    let s = String(valor).replace(/[R$\s\u00a0]/g, '');
    if (!s) return null;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    const n = parseFloat(s);
    return Number.isFinite(n) && n > 0 ? n : null;
  }
  const brl = (n) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n);

  /* ------------------------------------------------------------------
     Mensagens de WhatsApp de cada pacote
     ------------------------------------------------------------------ */
  function frasesEmbarque() {
    if (estado.embarque === 'moc') return CONFIG.embarque.moc;
    if (estado.embarque === 'outros') return CONFIG.embarque.outros;
    return '';
  }

  function mensagemPacote(d) {
    const interesse = d.textoInteresse || `na viagem para ${d.nome}`;
    const partes = [
      `Olá! Tenho interesse ${interesse}.`,
      'Gostaria de receber mais informações sobre os pacotes disponíveis, valores, datas e condições.',
      frasesEmbarque(),
      'Poderia me ajudar?',
    ];
    return partes.filter(Boolean).join(' ');
  }

  /* ------------------------------------------------------------------
     Carrossel genérico (fotos dos cards, avaliações e feedbacks)
     Estrutura esperada: .carousel > .carousel__track > .carousel__slide*
     ------------------------------------------------------------------ */
  const carrosseis = [];

  function criarCarrossel(raiz) {
    const trilho = $('.carousel__track', raiz);
    const slides = $$('.carousel__slide', trilho);

    raiz.insertAdjacentHTML(
      'beforeend',
      `<button type="button" class="carousel__seta carousel__seta--prev" aria-label="Anterior">${icone('left')}</button>
       <button type="button" class="carousel__seta carousel__seta--next" aria-label="Próximo">${icone('right')}</button>
       <div class="carousel__pontos"></div>`
    );
    const anterior = $('.carousel__seta--prev', raiz);
    const proximo = $('.carousel__seta--next', raiz);
    const pontosEl = $('.carousel__pontos', raiz);

    let paginasAtuais = 0;
    let pausado = false;
    let visivel = false;
    let ultimaInteracao = 0;

    const passo = () => (slides.length < 2 ? trilho.clientWidth : slides[1].offsetLeft - slides[0].offsetLeft);
    const porVista = () => {
      const p = passo();
      if (!p) return 1;
      const folga = p - slides[0].offsetWidth;
      return Math.max(1, Math.round((trilho.clientWidth + folga) / p));
    };
    const paginas = () => Math.max(1, slides.length - porVista() + 1);
    const indice = () => {
      const p = passo();
      return p ? Math.min(paginas() - 1, Math.max(0, Math.round(trilho.scrollLeft / p))) : 0;
    };

    function ir(i, { circular = true } = {}) {
      const p = passo();
      if (!p) return;
      const max = paginas() - 1;
      if (circular) i = i < 0 ? max : i > max ? 0 : i;
      else i = Math.min(max, Math.max(0, i));
      trilho.scrollTo({ left: i * p, behavior: semMovimento ? 'auto' : 'smooth' });
    }

    function montarPontos() {
      const n = paginas();
      raiz.classList.toggle('carousel--solo', n <= 1);
      if (n === paginasAtuais) return;
      paginasAtuais = n;
      pontosEl.innerHTML = Array.from(
        { length: n },
        (_, i) => `<button type="button" class="carousel__ponto" aria-label="Ir para ${i + 1} de ${n}"></button>`
      ).join('');
      $$('.carousel__ponto', pontosEl).forEach((b, i) => b.addEventListener('click', () => { ultimaInteracao = Date.now(); ir(i); }));
      marcarPonto();
    }
    function marcarPonto() {
      const atual = indice();
      $$('.carousel__ponto', pontosEl).forEach((b, i) => b.setAttribute('aria-current', String(i === atual)));
    }

    let quadro = 0;
    trilho.addEventListener('scroll', () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(marcarPonto);
    }, { passive: true });

    anterior.addEventListener('click', () => { ultimaInteracao = Date.now(); ir(indice() - 1); });
    proximo.addEventListener('click', () => { ultimaInteracao = Date.now(); ir(indice() + 1); });

    /* Arrastar com o mouse (no toque, a rolagem nativa já funciona) */
    let arrastando = false, moveu = false, x0 = 0, s0 = 0;
    trilho.addEventListener('pointerdown', (e) => {
      ultimaInteracao = Date.now();
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      arrastando = true; moveu = false; x0 = e.clientX; s0 = trilho.scrollLeft;
      document.addEventListener('pointermove', mover);
      document.addEventListener('pointerup', soltar);
      document.addEventListener('pointercancel', soltar);
    });
    function mover(e) {
      if (!arrastando) return;
      const dx = e.clientX - x0;
      if (!moveu && Math.abs(dx) > 5) { moveu = true; trilho.classList.add('is-dragging'); }
      if (moveu) trilho.scrollLeft = s0 - dx;
    }
    function soltar(e) {
      document.removeEventListener('pointermove', mover);
      document.removeEventListener('pointerup', soltar);
      document.removeEventListener('pointercancel', soltar);
      if (!arrastando) return;
      arrastando = false;
      if (!moveu) return;
      const dx = e.clientX - x0;
      const p = passo();
      const inicio = Math.round(s0 / p);
      const alvo = Math.abs(dx) > p * 0.12 ? inicio + (dx < 0 ? 1 : -1) : inicio;
      trilho.classList.remove('is-dragging');
      ir(alvo, { circular: false });
      setTimeout(() => { moveu = false; }, 0);
    }
    /* Depois de arrastar, não deixa o "clique" abrir nada por engano */
    trilho.addEventListener('click', (e) => { if (moveu) { e.preventDefault(); e.stopPropagation(); } }, true);

    /* Passagem automática lenta (5–7 s), independente em cada carrossel */
    raiz.addEventListener('mouseenter', () => { pausado = true; });
    raiz.addEventListener('mouseleave', () => { pausado = false; });
    raiz.addEventListener('focusin', () => { pausado = true; });
    raiz.addEventListener('focusout', () => { pausado = false; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((itens) => { visivel = itens[0].isIntersecting; }, { threshold: 0.35 }).observe(raiz);
    } else { visivel = true; }

    if (!semMovimento) {
      const [min, max] = CONFIG.intervaloCarrosselMs;
      const ms = min + Math.random() * (max - min);
      setInterval(() => {
        if (pausado || !visivel || document.hidden || arrastando) return;
        if (Date.now() - ultimaInteracao < 9000) return;
        if (paginas() <= 1) return;
        ir(indice() + 1);
      }, ms);
    }

    const api = { atualizar() { paginasAtuais = 0; montarPontos(); } };
    if ('ResizeObserver' in window) new ResizeObserver(() => api.atualizar()).observe(trilho);
    montarPontos();
    carrosseis.push(api);
    return api;
  }

  /* ------------------------------------------------------------------
     Cards de pacotes
     ------------------------------------------------------------------ */
  function blocoPreco(d) {
    const parcela = paraNumero(d.valorParcela);
    const nParcelas = parseInt(d.parcelas, 10);
    const vista = paraNumero(d.precoVista);
    const aPartirDe = paraNumero(d.precoPorPessoa);
    const tag = d.promocao ? `<span class="preco__tag">${esc(d.promocao)}</span>` : '';
    const condicao = d.condicaoPagamento ? ` ${esc(d.condicaoPagamento)}` : '';
    const linhaVista = (rotulo) => (vista ? `<p class="preco__alt">${rotulo} <strong>${brl(vista)}</strong> à vista</p>` : '');

    if (parcela && nParcelas >= 1) {
      return `<div class="preco">${tag}
        <p class="preco__lead">a partir de <strong>${nParcelas}x${condicao} de</strong></p>
        <p class="preco__valor"><strong>${brl(parcela)}</strong><span>por pessoa</span></p>
        ${linhaVista('ou')}
      </div>`;
    }
    if (aPartirDe) {
      return `<div class="preco">${tag}
        <p class="preco__lead">a partir de</p>
        <p class="preco__valor"><strong>${brl(aPartirDe)}</strong><span>por pessoa</span></p>
        ${nParcelas >= 1 ? `<p class="preco__alt">ou em até <strong>${nParcelas}x${condicao}</strong></p>` : ''}
        ${linhaVista('ou')}
      </div>`;
    }
    if (vista) {
      return `<div class="preco">${tag}
        <p class="preco__lead">valor à vista</p>
        <p class="preco__valor"><strong>${brl(vista)}</strong><span>por pessoa</span></p>
      </div>`;
    }
    return `<div class="preco">${tag}
      <p class="preco__consulta">Consulte o valor</p>
      <p class="preco__consulta-sub">Fale com a equipe e receba a cotação deste pacote.</p>
    </div>`;
  }

  function blocoInfo(d) {
    const rotuloCategoria = d.categoria === 'internacional' ? 'Internacional' : 'Nacional';
    const linhas = [];
    if (d.origem) {
      linhas.push(`<div class="info__linha info__linha--origem">
        <span>${icone('plane')}<span>Origem: <strong class="js-origem" data-padrao="${esc(d.origem)}">${esc(d.origem)}</strong></span></span>
        <span class="info__cat">${rotuloCategoria}</span></div>`);
    } else {
      linhas.push(`<div class="info__linha info__linha--origem"><span class="info__cat">${rotuloCategoria}</span></div>`);
    }
    if (d.dataIda) linhas.push(`<div class="info__linha">${icone('calendar')}<span>Ida: <strong>${esc(d.dataIda)}</strong></span></div>`);
    if (d.dataVolta) linhas.push(`<div class="info__linha">${icone('calendar')}<span>Volta: <strong>${esc(d.dataVolta)}</strong></span></div>`);
    if (d.outrasDatas) linhas.push(`<div class="info__linha info__nota">${icone('calendar')}<span>${esc(d.outrasDatas)}</span></div>`);
    if (!d.dataIda && !d.dataVolta && !d.outrasDatas) {
      linhas.push(`<div class="info__linha info__nota">${icone('calendar')}<span>Datas: consulte as opções disponíveis.</span></div>`);
    }
    return `<div class="card__info">${linhas.join('')}</div>`;
  }

  function htmlCard(d) {
    const titulo = d.complementoNome ? `${d.nome} - ${d.complementoNome}` : d.nome;
    const total = d.imagens.length;
    const slides = d.imagens
      .map((src, i) => `<div class="carousel__slide" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${total}">
          <img src="${esc(src)}" alt="${esc(d.nome)}, foto ${i + 1} de ${total}" width="1000" height="667" loading="lazy" decoding="async" draggable="false">
        </div>`)
      .join('');

    return `<article class="card" data-id="${esc(d.id)}" data-categoria="${esc(d.categoria)}" aria-labelledby="t-${esc(d.id)}">
      <div class="card__media carousel" role="region" aria-roledescription="carrossel" aria-label="Fotos de ${esc(d.nome)}">
        <div class="carousel__track">${slides}</div>
        ${d.etiquetaFoto ? `<span class="card__etiqueta">${esc(d.etiquetaFoto)}</span>` : ''}
      </div>
      <div class="card__corpo">
        <h3 class="card__titulo" id="t-${esc(d.id)}">${esc(titulo)}</h3>
        <p class="card__destino">${icone('pin')}<span>Destino: <strong>${esc(d.destino)}</strong></span></p>
        ${blocoInfo(d)}
        ${d.dataCotacao ? `<p class="card__cotacao">${icone('clock')}<span>Cotação em ${esc(d.dataCotacao)}</span></p>` : ''}
        ${blocoPreco(d)}
        <a class="btn btn--azul card__cta" href="#" target="_blank" rel="noopener noreferrer" data-id="${esc(d.id)}">
          Consultar pacote ${icone('out')}
        </a>
      </div>
    </article>`;
  }

  const grade = $('#grade');
  const mapaCarrosseis = new Map();

  function montarCards() {
    grade.innerHTML = DESTINOS.map(htmlCard).join('');
    $$('.card', grade).forEach((card) => mapaCarrosseis.set(card.dataset.id, criarCarrossel($('.carousel', card))));
    atualizarLinksPacotes();
    atualizarOrigens();
  }

  /* A linha "Origem" dos cards acompanha a escolha do embarque */
  function atualizarOrigens() {
    $$('.js-origem', grade).forEach((el) => {
      el.textContent = estado.embarque === 'outros' ? CONFIG.origemOutros : el.dataset.padrao;
    });
  }

  function atualizarLinksPacotes() {
    DESTINOS.forEach((d) => {
      const a = $(`.card__cta[data-id="${d.id}"]`, grade);
      if (a) a.href = linkWhats(mensagemPacote(d));
    });
  }

  /* ------------------------------------------------------------------
     Local de embarque (obrigatório) e filtros
     ------------------------------------------------------------------ */
  const caixaEmbarque = $('#embarque');
  const avisoEmbarque = $('#embarque-aviso');
  const vitrine = $('#vitrine');

  function mostrarVitrine() {
    const estavaOculta = vitrine.hidden;
    vitrine.hidden = false;
    mapaCarrosseis.forEach((c) => c.atualizar());
    if (estavaOculta) {
      const topo = vitrine.getBoundingClientRect().top;
      if (topo > window.innerHeight * 0.6) vitrine.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth', block: 'start' });
    }
  }

  const avisoOutros = $('#outros-aviso');

  $$('input[name="embarque"]').forEach((r) =>
    r.addEventListener('change', () => {
      estado.embarque = r.value;
      caixaEmbarque.classList.remove('is-alerta');
      caixaEmbarque.classList.add('is-feito');
      avisoEmbarque.textContent = '';

      if (r.value === 'outros') {
        /* Outros locais: não mostra os pacotes; destaca o aviso com o botão do WhatsApp */
        vitrine.hidden = true;
        $('#outros-whats').href = linkWhats(CONFIG.mensagemOutrosEmbarques);
        avisoOutros.hidden = false;
        avisoOutros.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth', block: 'nearest' });
        return;
      }
      /* Montes Claros: mostra os pacotes normalmente */
      avisoOutros.hidden = true;
      atualizarLinksPacotes();
      atualizarOrigens();
      mostrarVitrine();
    })
  );

  /* Se a vitrine ficar sempre visível, o clique em "Consultar pacote" exige o embarque */
  grade.addEventListener('click', (e) => {
    const a = e.target.closest('.card__cta');
    if (!a || estado.embarque) return;
    e.preventDefault();
    avisoEmbarque.textContent = 'Escolha de onde você deseja embarcar para consultar o pacote.';
    caixaEmbarque.classList.remove('is-feito');
    caixaEmbarque.classList.add('is-alerta');
    caixaEmbarque.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth', block: 'center' });
    const primeira = $('input[name="embarque"]');
    if (primeira) primeira.focus({ preventScroll: true });
  });

  const contagem = $('#contagem');
  function aplicarFiltro(filtro) {
    estado.filtro = filtro;
    $$('.filtro').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === filtro)));
    let n = 0;
    $$('.card', grade).forEach((card) => {
      const mostrar = filtro === 'todos' || card.dataset.categoria === filtro;
      card.hidden = !mostrar;
      if (mostrar) { n++; mapaCarrosseis.get(card.dataset.id)?.atualizar(); }
    });
    const sufixo = filtro === 'nacional' ? (n === 1 ? ' nacional' : ' nacionais') : filtro === 'internacional' ? (n === 1 ? ' internacional' : ' internacionais') : '';
    contagem.textContent = `${n} ${n === 1 ? 'pacote' : 'pacotes'}${sufixo}`;
  }
  $$('.filtro').forEach((b) => b.addEventListener('click', () => aplicarFiltro(b.dataset.filtro)));

  /* ------------------------------------------------------------------
     Avaliações e feedbacks
     ------------------------------------------------------------------ */
  function estrelas(nota) {
    return `<div class="estrelas" role="img" aria-label="Nota ${nota} de 5">${Array.from(
      { length: 5 },
      (_, i) => icone('star', i < nota ? '' : 'icon--vazia')
    ).join('')}</div>`;
  }

  function montarAvaliacoes() {
    const raiz = $('#carrossel-avaliacoes');
    const aviso = $('#aviso-ilustrativo');
    if (AVALIACOES_AVISO) { aviso.textContent = AVALIACOES_AVISO; aviso.hidden = false; }
    raiz.innerHTML = `<div class="carousel__track">${AVALIACOES.map((a) => `
      <div class="carousel__slide">
        <article class="avaliacao">
          <div class="avaliacao__nota"><span class="avaliacao__numero">${Number(a.nota).toFixed(1).replace('.', ',')}</span>${estrelas(a.nota)}</div>
          <p class="avaliacao__texto">${esc(a.comentario)}</p>
          <div class="avaliacao__rodape">
            <span class="avaliacao__nome">${esc(a.nome)}</span>
            ${a.ilustrativa ? '<span class="avaliacao__chip">Avaliação ilustrativa</span>' : ''}
          </div>
        </article>
      </div>`).join('')}</div>`;
    criarCarrossel(raiz);
  }

  const lightbox = $('#lightbox');
  function montarFeedbacks() {
    if (!Array.isArray(FEEDBACKS) || !FEEDBACKS.length) return;
    $('#feedbacks').hidden = false;
    const raiz = $('#carrossel-feedbacks');
    raiz.innerHTML = `<div class="carousel__track">${FEEDBACKS.map((f, i) => `
      <div class="carousel__slide">
        <button type="button" class="feedback" data-src="${esc(f.arquivo)}" data-alt="${esc(f.alt || 'Mensagem de cliente')}" aria-label="Ampliar mensagem ${i + 1} de ${FEEDBACKS.length}">
          <img src="${esc(f.arquivo)}" alt="${esc(f.alt || 'Mensagem de cliente')}" loading="lazy" decoding="async" draggable="false">
        </button>
      </div>`).join('')}</div>`;
    criarCarrossel(raiz);
    raiz.addEventListener('click', (e) => {
      const b = e.target.closest('.feedback');
      if (!b) return;
      $('#lightbox-img').src = b.dataset.src;
      $('#lightbox-img').alt = b.dataset.alt;
      lightbox.showModal();
    });
  }
  $('#lightbox-fechar').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });

  /* ------------------------------------------------------------------
     FAQ (sanfona: abre uma de cada vez)
     ------------------------------------------------------------------ */
  function montarFaq() {
    const lista = $('#faq-lista');
    lista.innerHTML = FAQ.map((q) => `
      <details class="pergunta">
        <summary>${esc(q.p)}${icone('down')}</summary>
        <p>${esc(q.r)}</p>
      </details>`).join('');
    lista.addEventListener('toggle', (e) => {
      if (e.target.open) $$('details', lista).forEach((d) => { if (d !== e.target) d.open = false; });
    }, true);
  }

  /* ------------------------------------------------------------------
     Links fixos (WhatsApp, Instagram, Cadastur)
     ------------------------------------------------------------------ */
  function montarLinksFixos() {
    $$('#cadastur-link, #rodape-cadastur').forEach((a) => { a.href = CONFIG.cadasturUrl; });

    const geral = linkWhats(CONFIG.mensagemGeral);
    $('#contato-whats').href = geral;
    $('#faq-whats').href = geral;
    $('#flutuante').href = linkWhats(CONFIG.mensagemFlutuante);

    $('#whats-exibicao').textContent = CONFIG.whatsappExibicao;
    const rw = $('#rodape-whats'); rw.href = geral; rw.textContent = CONFIG.whatsappExibicao;

    $('#insta-exibicao').textContent = CONFIG.instagramUsuario;
    $('#contato-insta').href = CONFIG.instagramUrl;
    const ri = $('#rodape-insta'); ri.href = CONFIG.instagramUrl; ri.textContent = CONFIG.instagramUsuario;
  }

  /* ------------------------------------------------------------------
     Menu: hambúrguer no celular e destaque da seção atual
     ------------------------------------------------------------------ */
  function montarMenu() {
    const botao = $('#menu-toggle');
    const menu = $('#menu');
    const fechar = () => { menu.classList.remove('is-open'); botao.setAttribute('aria-expanded', 'false'); botao.setAttribute('aria-label', 'Abrir menu'); };
    botao.addEventListener('click', () => {
      const abrir = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', abrir);
      botao.setAttribute('aria-expanded', String(abrir));
      botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    });
    $$('a', menu).forEach((a) => a.addEventListener('click', fechar));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fechar(); botao.focus(); } });
    document.addEventListener('click', (e) => { if (!e.target.closest('.header')) fechar(); });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', fechar);

    const links = $$('a', menu);
    const secoes = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((itens) => {
        itens.forEach((i) => {
          if (!i.isIntersecting) return;
          links.forEach((a) => {
            if (a.getAttribute('href') === `#${i.target.id}`) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      secoes.forEach((s) => obs.observe(s));
    }
  }

  /* ------------------------------------------------------------------
     Início
     ------------------------------------------------------------------ */
  montarLinksFixos();
  montarMenu();
  montarAvaliacoes();
  montarFeedbacks();
  montarFaq();

  montarCards();
  aplicarFiltro('todos');

  if (!CONFIG.exigirEmbarqueParaVerPacotes) {
    vitrine.hidden = false;
    mapaCarrosseis.forEach((c) => c.atualizar());
    avisoEmbarque.textContent = 'Escolha uma das opções para consultar os pacotes.';
  }
})();
