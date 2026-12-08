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

  /* ── Split de texto ──────────────────────────────────── */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Quebra o texto em palavras (e letras, se pedido), mantendo <br> e <em>
  const split = (el, mode) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.append(' '); return; }
            const wd = document.createElement('span');
            if (mode === 'chars') {
              wd.className = 'wd';
              [...w].forEach((c) => {
                const ch = document.createElement('span');
                ch.className = 'ch'; ch.textContent = c; ch.style.setProperty('--i', i++);
                wd.append(ch);
              });
            } else if (mode === 'words') {
              wd.className = 'wd';
              const wi = document.createElement('span');
              wi.className = 'wi'; wi.textContent = w; wi.style.setProperty('--i', i++);
              wd.append(wi);
            } else {
              wd.className = 'sw'; wd.textContent = w;
            }
            frag.append(wd);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          n.classList.add('is-split');
          walk(n);
        }
      });
    };
    walk(el);
    el.classList.add('is-split');
  };
  $$('[data-chars]').forEach((el) => {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    split(el, 'chars');
    el.style.setProperty('--base', (el.dataset.chars || 0) + 's');
  });
  $$('[data-words]').forEach((el) => split(el, 'words'));
  $$('[data-scrub]').forEach((el) => split(el, 'scrub'));

  /* ── Reveal ──────────────────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add(en.target.hasAttribute('data-words') ? 'in' : 'revealed');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal], [data-words]').forEach((el) => io.observe(el));

  /* ── Scroll suave ────────────────────────────────────── */
  const lenis = window.Lenis && !reduce ? new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 }) : null;
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const target = id === 'inicio' ? 0 : el;
    if (lenis) lenis.scrollTo(target, { duration: 1.8, easing: easeInOut });
    else if (target === 0) scrollTo({ top: 0, behavior: 'smooth' });
    else el.scrollIntoView({ behavior: 'smooth' });
  });

  /* ── Hero interativo + transições por scroll ─────────── */
  const hero = $('#inicio');
  const about = $('#sobre');
  const cta = $('#contato');
  const services = $('#servicos');
  const statement = $('[data-scrub]');
  const words = statement ? $$('.sw', statement) : [];
  const glow = $('.cursor-glow');
  const fine = matchMedia('(pointer: fine)').matches;

  let mx = 0, my = 0, tmx = 0, tmy = 0;                          // cursor normalizado (-1..1)
  let lx = innerWidth / 2, ly = innerHeight * 0.4, tlx = lx, tly = ly; // cursor em px
  let gx = lx, gy = ly;
  let pmx = 0, pmy = 0, speed = 0;
  window.heroState = { mx: 0, my: 0, speed: 0, hp: 0 };

  if (fine && !reduce) {
    addEventListener('mousemove', (e) => {
      tmx = (e.clientX / innerWidth) * 2 - 1;
      tmy = (e.clientY / innerHeight) * 2 - 1;
      tlx = e.clientX; tly = e.clientY;
      document.body.classList.add('has-cursor');
    }, { passive: true });
  } else if (!reduce) {
    // Celular: a inclinação do aparelho mexe a cena
    addEventListener('deviceorientation', (e) => {
      if (e.gamma == null) return;
      tmx = Math.max(-1, Math.min(1, e.gamma / 25));
      tmy = Math.max(-1, Math.min(1, (e.beta - 45) / 25));
    }, { passive: true });
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  // 0 quando o topo da seção entra pela base da tela, 1 quando sobe até "stop" da altura
  const enter = (el, stop) => clamp01((innerHeight - el.getBoundingClientRect().top) / (innerHeight * (1 - stop)));
  const through = (el) => {
    const r = el.getBoundingClientRect();
    return clamp01((innerHeight - r.top) / (innerHeight + r.height));
  };

  const loop = (t) => {
    if (lenis) lenis.raf(t);

    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    // velocidade do cursor (alimenta o giro do fundo)
    speed += (Math.hypot(tmx - pmx, tmy - pmy) - speed) * 0.2;
    pmx = tmx; pmy = tmy;
    lx += (tlx - lx) * 0.1; ly += (tly - ly) * 0.1;

    const hp = clamp01(scrollY / innerHeight);
    if (hp < 1) {
      hero.style.setProperty('--mx', mx.toFixed(4));
      hero.style.setProperty('--my', my.toFixed(4));
      hero.style.setProperty('--lx', lx.toFixed(1) + 'px');
      hero.style.setProperty('--ly', ly.toFixed(1) + 'px');
    }
    hero.style.setProperty('--hp', hp.toFixed(4));
    // fora da tela, o início some de vez: nada dele aparece por trás das outras seções
    hero.style.visibility = hp >= 1 ? 'hidden' : '';
    // texto do início: só pixels inteiros, senão a fonte fica borrada
    hero.style.setProperty('--tx', Math.round(mx * 10) + 'px');
    hero.style.setProperty('--ty', Math.round(my * 7 - hp * innerHeight * 0.14) + 'px');
    Object.assign(window.heroState, { mx, my, speed, hp });

    if (!reduce) {
      about.style.setProperty('--ap', enter(about, 0.25).toFixed(4));
      cta.style.setProperty('--cp', enter(cta, 0.3).toFixed(4));
      cta.style.setProperty('--cw', through(cta).toFixed(4));
      services.style.setProperty('--sp', through(services).toFixed(4));
      if (words.length) {
        const r = statement.getBoundingClientRect();
        const n = clamp01((innerHeight * 0.85 - r.top) / (innerHeight * 0.55)) * words.length;
        words.forEach((w, i) => w.style.setProperty('--o', (0.16 + 0.84 * clamp01(n - i)).toFixed(3)));
      }
    }

    if (glow && fine) {
      gx += (tlx - gx) * 0.12; gy += (tly - gy) * 0.12;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* ── Preloader ───────────────────────────────────────── */
  const loader = $('#loader');
  const count = $('#loaderCount');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  if (lenis) lenis.stop();

  const MIN = reduce ? 300 : 3800;
  const t0 = performance.now();
  let loaded = false, p = 0;
  const img = $('#heroImg');
  const imgReady = img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; });
  Promise.race([
    Promise.all([imgReady, document.fonts ? document.fonts.ready : null]),
    new Promise((r) => setTimeout(r, 6000)),
  ]).then(() => { loaded = true; });

  // Abertura: o logo vira uma janela (multiply: branco = transparente)
  // e dá um zoom gigante para dentro da letra "I", revelando o site.
  const open = () => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    if (lenis) lenis.start();
  };
  const finish = () => {
    loader.classList.add('done');
    if (reduce) { open(); loader.hidden = true; return; }
    setTimeout(() => {
      // Calcula o ponto do zoom (centro do "I"); se falhar, usa o centro do logo
      try {
        const logo = $('.loader-logo', loader);
        const lr = logo.getBoundingClientRect();
        const ir = ($('.loader-i', loader) || logo).getBoundingClientRect();
        const ox = ir.left + ir.width / 2 - lr.left;
        const oy = ir.top + ir.height * 0.52 - lr.top;
        const stem = Math.max(ir.width * 0.42, 4);
        logo.style.transformOrigin = `${ox}px ${oy}px`;
        loader.style.setProperty('--zoom', Math.min(Math.ceil((Math.max(innerWidth, innerHeight) * 2.4) / stem), 400));
      } catch (err) { console.warn(err); }
      loader.classList.add('reveal');
      open();
      setTimeout(() => loader.classList.add('gone'), 1900);
      setTimeout(() => { loader.hidden = true; }, 2500);
    }, 650);
  };
  const tickLoader = (now) => {
    const time = clamp01((now - t0) / MIN);
    const target = loaded ? time : Math.min(time, 0.86);
    p += (target - p) * 0.08;
    if (target >= 1 && p > 0.995) p = 1;
    loader.style.setProperty('--p', p.toFixed(4));
    count.textContent = String(Math.round(p * 100)).padStart(3, '0');
    if (p >= 1) finish(); else requestAnimationFrame(tickLoader);
  };
  requestAnimationFrame(tickLoader);

  $('#year').textContent = new Date().getFullYear();
})();
