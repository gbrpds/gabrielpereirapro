/* ═══════════════════════════════════════════════════════════
   PÁGINA DO CASE · projeto.html?c=slug
   Monta a página a partir de window.CLIENTS (js/projects.js).
   ═══════════════════════════════════════════════════════════ */
(() => {
  // Aceita o link do YouTube como vier (youtu.be, watch?v=, shorts, embed) ou só o código
  const ytId = (v) => {
    const m = String(v).trim().match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
    return m ? m[1] : String(v).trim();
  };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ARROW = '<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7"/></svg>';
  const PLAY = '<svg viewBox="0 0 16 16"><path d="M5 3.5v9l7-4.5z" fill="currentColor" stroke="none"/></svg>';
  const ZOOM = '<svg viewBox="0 0 16 16"><path d="M3 6V3h3M13 6V3h-3M3 10v3h3M13 10v3h-3"/></svg>';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Dados ───────────────────────────────────────────── */
  const clients = window.CLIENTS || [];
  const slug = new URLSearchParams(location.search).get('c');
  const idx = Math.max(0, clients.findIndex((c) => c.slug === slug));
  const c = clients[idx];
  if (!c) { location.replace('index.html#portfolio'); return; }

  document.title = `${c.name} · Gabriel Pereira`;

  /* ── Topo ────────────────────────────────────────────── */
  const heroImg = c.hero || c.cover;
  $('#caseBg').innerHTML = heroImg
    ? `<img src="${esc(heroImg)}" alt="">`
    : `<div class="feat-ph feat-ph--${(idx % 2) + 1}"><span>${esc(c.name)}</span></div>`;
  $('#caseEyebrow').textContent = [c.category, c.year].filter(Boolean).join(' · ');
  $('#caseTitle').textContent = c.name;
  $('#caseTagline').textContent = c.tagline || '';
  $('#caseTools').innerHTML = (c.tools || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('');
  $('#caseAbout').textContent = c.about || '';
  $('#caseClient').textContent = c.name;
  $('#caseNiche').textContent = c.niche || '';
  $('#caseCategory').textContent = c.category || '';
  $('#caseYear').textContent = c.year || '';
  $('#caseToolsList').textContent = (c.tools || []).join(', ');

  /* ── Materiais ───────────────────────────────────────── */
  const sections = [
    { key: 'reels', kicker: 'Vídeos verticais', title: 'Reels &amp; <em>Shorts</em>', grid: 'grid-reels', vertical: true },
    { key: 'videos', kicker: 'Vídeos horizontais', title: 'YouTube &amp; <em>Filmes</em>', grid: 'grid-videos' },
    { key: 'designs', kicker: 'Design gráfico', title: 'Artes &amp; <em>Peças</em>', grid: 'grid-designs', image: true },
  ];
  let ph = idx;
  $('#caseMaterials').innerHTML = sections.map((s) => {
    const items = c[s.key] || [];
    if (!items.length) return '';
    const cards = items.map((m, i) => {
      if (m.youtube) m.youtube = ytId(m.youtube);
      const empty = !m.thumb && !m.src && !m.video && !m.youtube;
      const thumb = m.thumb || (s.image ? m.src : '') || (m.youtube ? `https://i.ytimg.com/vi/${encodeURIComponent(m.youtube)}/hqdefault.jpg` : '');
      const media = thumb
        ? `<img src="${esc(thumb)}" alt="${esc(m.title || '')}" loading="lazy">`
        : `<div class="work-ph ph-${(ph++ % 6) + 1}"></div>`;
      // prévia leve no hover (preview); sem ela, usa o próprio vídeo
      const pv = m.preview || m.video;
      const vid = pv ? `<video src="${esc(pv)}" muted loop playsinline preload="none"></video>` : '';
      const attrs = [
        m.youtube ? `data-youtube="${esc(m.youtube)}"` : '',
        m.video ? `data-video="${esc(m.video)}"` : '',
        s.image && (m.src || m.thumb) ? `data-image="${esc(m.src || m.thumb)}"` : '',
        s.vertical ? 'data-vertical' : '',
      ].join(' ');
      const icon = s.image ? ZOOM : PLAY;
      return `
        <button class="mat" type="button" ${attrs} data-reveal style="transition-delay:${Math.min(i, 6) * 70}ms">
          <div class="mat-media">
            ${media}${vid}
            ${empty ? '<span class="mat-soon">Em breve</span>' : ''}
            <span class="mat-play">${icon}</span>
            <span class="mat-label">${esc(m.title || '')}</span>
          </div>
        </button>`;
    }).join('');
    return `
      <div class="case-section">
        <div class="case-section-head" data-reveal>
          <div>
            <span class="kicker"><svg viewBox="0 0 16 16" class="kicker-ico"><path d="M8 1 15 8 8 15 1 8Z"/></svg>${s.kicker}</span>
            <h2 class="section-title" data-words style="margin-top:16px">${s.title}</h2>
          </div>
          <span class="chip chip--accent">${pad(items.length)} ${items.length === 1 ? 'item' : 'itens'}</span>
        </div>
        <div class="${s.grid}">${cards}</div>
      </div>`;
  }).join('');

  // Próximo case (volta ao primeiro no fim da lista)
  const next = clients[(idx + 1) % clients.length];
  if (next && next !== c) {
    $('#caseNext').href = `projeto.html?c=${encodeURIComponent(next.slug)}`;
    $('#caseNextName').textContent = next.name;
  } else {
    $('#caseNext').remove();
  }

  /* ── Player / imagem ampliada ────────────────────────── */
  const player = $('#player');
  const pframe = $('#playerFrame');
  let lenis = null;
  const openPlayer = (html, mode) => {
    pframe.innerHTML = html;
    pframe.classList.toggle('is-vertical', mode === 'vertical');
    pframe.classList.toggle('is-image', mode === 'image');
    player.classList.add('open');
    player.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop();
  };
  const closePlayer = () => {
    player.classList.remove('open');
    player.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start();
    setTimeout(() => (pframe.innerHTML = ''), 400);
  };
  $('#caseMaterials').addEventListener('click', (e) => {
    const m = e.target.closest('.mat');
    if (!m) return;
    const { youtube, video, image } = m.dataset;
    const mode = m.hasAttribute('data-vertical') ? 'vertical' : '';
    if (youtube) openPlayer(`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtube)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`, mode);
    else if (video) openPlayer(`<video src="${esc(video)}" controls autoplay playsinline></video>`, mode);
    else if (image) openPlayer(`<img src="${esc(image)}" alt="">`, 'image');
  });
  player.addEventListener('click', (e) => { if (e.target === player || e.target.closest('.player-close')) closePlayer(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && player.classList.contains('open')) closePlayer(); });

  // Prévia do vídeo no hover
  $$('.mat video').forEach((v) => {
    const card = v.closest('.mat');
    v.addEventListener('canplay', () => v.classList.add('ready'), { once: true });
    card.addEventListener('mouseenter', () => { v.preload = 'auto'; v.play().catch(() => {}); });
    card.addEventListener('mouseleave', () => { v.pause(); v.currentTime = 0; });
  });

  /* ── Títulos palavra por palavra + reveal ────────────── */
  $$('[data-words]').forEach((el) => {
    let i = 0;
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.append(' '); return; }
          const wd = document.createElement('span'); wd.className = 'wd';
          const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = w; wi.style.setProperty('--i', i++);
          wd.append(wi); frag.append(wd);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  });
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add(en.target.hasAttribute('data-words') ? 'in' : 'revealed');
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal], [data-words]').forEach((el) => io.observe(el));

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

  /* ── Scroll suave + âncoras ──────────────────────────── */
  lenis = window.Lenis && !reduce ? new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 }) : null;
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const href = a.getAttribute('href');
    // âncora na própria página
    if (href.startsWith('#')) {
      const el = href.length > 1 && document.getElementById(href.slice(1));
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(href === '#topo' ? 0 : el, { duration: 1.6, easing: easeInOut });
      else el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    // outra página do site: cortina antes de sair
    if (reduce || a.target === '_blank' || !/^(index\.html|projeto\.html)/.test(href)) return;
    e.preventDefault();
    sessionStorage.setItem('introSeen', '1');
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = a.href; }, 650);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('is-leaving'); });

  /* ── Parallax leve do topo + brilho do cursor ────────── */
  const hero = $('#caseHero');
  const glow = $('.cursor-glow');
  const fine = matchMedia('(pointer: fine)').matches;
  let mx = 0, my = 0, tmx = 0, tmy = 0, gx = innerWidth / 2, gy = innerHeight / 2, tgx = gx, tgy = gy;
  if (fine && !reduce) {
    addEventListener('mousemove', (e) => {
      tmx = (e.clientX / innerWidth) * 2 - 1; tmy = (e.clientY / innerHeight) * 2 - 1;
      tgx = e.clientX; tgy = e.clientY;
      document.body.classList.add('has-cursor');
    }, { passive: true });
  }
  const loop = (t) => {
    if (lenis) lenis.raf(t);
    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    hero.style.setProperty('--mx', mx.toFixed(4));
    hero.style.setProperty('--my', my.toFixed(4));
    if (glow && fine) {
      gx += (tgx - gx) * 0.12; gy += (tgy - gy) * 0.12;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* ── Entrada ─────────────────────────────────────────── */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  requestAnimationFrame(() => { document.body.classList.add('is-ready'); });
  $('#year').textContent = new Date().getFullYear();
})();
