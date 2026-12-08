(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ARROW = '<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7"/></svg>';
  const PLAY = '<svg viewBox="0 0 16 16"><path d="M5 3.5v9l7-4.5z" fill="currentColor" stroke="none"/></svg>';

  /* ── Portfólio ───────────────────────────────────────── */
  const data = window.PORTFOLIO || [];
  const tabs = $('#clientTabs');
  const list = $('#clients');
  let ph = 0;

  data.forEach((client, i) => {
    const id = 'cliente-' + (i + 1);
    const n = client.projects?.length || 0;

    tabs.insertAdjacentHTML('beforeend',
      `<a href="#${id}" class="client-tab${i === 0 ? ' is-active' : ''}" data-client="${id}">${esc(client.name)} <small>${pad(n)}</small></a>`);

    const cards = (client.projects || []).map((p) => {
      const media = p.thumb
        ? `<img src="${esc(p.thumb)}" alt="${esc(p.title)}" loading="lazy">`
        : `<div class="work-ph ph-${(ph++ % 6) + 1}" data-type="${esc(p.type || '')}"></div>`;
      const vid = p.video ? `<video src="${esc(p.video)}" muted loop playsinline preload="none"></video>` : '';
      const playable = p.youtube || p.video;
      const attrs = [
        p.youtube ? `data-youtube="${esc(p.youtube)}"` : '',
        p.video ? `data-video="${esc(p.video)}"` : '',
        p.link ? `data-link="${esc(p.link)}"` : '',
        p.vertical ? 'data-vertical' : '',
      ].join(' ');
      const sub = [p.type, p.year].filter(Boolean).map(esc).join(' · ');
      return `
        <button class="work" type="button" ${attrs}>
          <div class="work-thumb">${media}${vid}${playable ? `<span class="work-play">${PLAY}</span>` : ''}</div>
          <div class="work-info">
            <div><h4 class="work-title">${esc(p.title)}</h4><p class="work-sub">${sub}</p></div>
            <span class="work-arrow">${ARROW}</span>
          </div>
        </button>`;
    }).join('');

    list.insertAdjacentHTML('beforeend', `
      <article class="client" id="${id}">
        <header class="client-head" data-reveal>
          <span class="client-idx">${pad(i + 1)}</span>
          <h3 class="client-name">${esc(client.name)}</h3>
          <div class="client-meta">
            ${client.segment ? `<span class="chip">${esc(client.segment)}</span>` : ''}
            ${client.since ? `<span class="chip">${esc(client.since)}</span>` : ''}
            <span class="chip chip--accent">${pad(n)} projeto${n === 1 ? '' : 's'}</span>
          </div>
        </header>
        <div class="work-grid">${cards}</div>
      </article>`);
  });

  if (data.length < 2) tabs.remove();

  // Revela os cards em cascata
  $$('.work-grid').forEach((g) => $$('.work', g).forEach((w, i) => {
    w.setAttribute('data-reveal', '');
    w.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
  }));

  // Vídeo no hover
  $$('.work video').forEach((v) => {
    const card = v.closest('.work');
    v.addEventListener('canplay', () => v.classList.add('ready'), { once: true });
    card.addEventListener('mouseenter', () => { v.preload = 'auto'; v.play().catch(() => {}); });
    card.addEventListener('mouseleave', () => { v.pause(); v.currentTime = 0; });
  });

  // Clique: YouTube / vídeo / link
  const player = $('#player');
  const frame = $('#playerFrame');
  const openPlayer = (html, vertical) => {
    frame.innerHTML = html;
    frame.classList.toggle('is-vertical', !!vertical);
    player.classList.add('open');
    player.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closePlayer = () => {
    player.classList.remove('open');
    player.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => (frame.innerHTML = ''), 400);
  };
  list.addEventListener('click', (e) => {
    const w = e.target.closest('.work');
    if (!w) return;
    const { youtube, video, link } = w.dataset;
    const vertical = w.hasAttribute('data-vertical');
    if (youtube) openPlayer(`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtube)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`, vertical);
    else if (video) openPlayer(`<video src="${esc(video)}" controls autoplay playsinline></video>`, vertical);
    else if (link) window.open(link, '_blank', 'noopener');
  });
  player.addEventListener('click', (e) => { if (e.target === player || e.target.closest('.player-close')) closePlayer(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && player.classList.contains('open')) closePlayer(); });

  /* ── Nav ─────────────────────────────────────────────── */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('.nav-burger');
  const menu = $('#mobileMenu');
  const toggleMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));

  // Seção ativa
  const pills = $$('.nav-pill');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id === 'contato' ? 'sobre' : en.target.id;
      pills.forEach((p) => p.classList.toggle('is-active', p.dataset.nav === id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['inicio', 'portfolio', 'servicos', 'sobre', 'contato'].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  // Cliente ativo nas abas
  if (tabs.isConnected) {
    const tabEls = $$('.client-tab', tabs);
    const cspy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        tabEls.forEach((t) => {
          const on = t.dataset.client === en.target.id;
          t.classList.toggle('is-active', on);
          if (on) tabs.scrollTo({ left: t.offsetLeft - 6, behavior: 'smooth' });
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('.client').forEach((c) => cspy.observe(c));
  }

  /* ── Reveal ──────────────────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('revealed'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach((el) => io.observe(el));

  /* ── Brilho do cursor ────────────────────────────────── */
  const glow = $('.cursor-glow');
  if (matchMedia('(pointer: fine)').matches) {
    let x = 0, y = 0, tx = 0, ty = 0, raf;
    addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      document.body.classList.add('has-cursor');
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    function tick() {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      glow.style.transform = `translate(${x}px, ${y}px)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : null;
    }
  }

  $('#year').textContent = new Date().getFullYear();
})();
