(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ARROW = '<svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7"/></svg>';
  const PLAY = '<svg viewBox="0 0 16 16"><path d="M5 3.5v9l7-4.5z" fill="currentColor" stroke="none"/></svg>';

  /* ── Portfólio ───────────────────────────────────────── */
  // Destaques (featured) viram banners horizontais; os demais, cards 3:4.
  // Cada um leva à página do case: projeto.html?c=slug
  const clients = window.CLIENTS || [];
  const featured = clients.filter((c) => c.featured);
  const others = clients.filter((c) => !c.featured);
  // Imagens locais (assets/) têm uma versão leve "-sm.webp" para telas pequenas
  const srcset = (u, ws, wl, sizes) => /^assets\/.+\.webp$/.test(u)
    ? ` srcset="${esc(u.replace(/\.webp$/, '-sm.webp'))} ${ws}w, ${esc(u)} ${wl}w" sizes="${sizes}" onerror="this.onerror=null;this.removeAttribute('srcset')"` : '';
  const caseUrl = (c) => `projeto.html?c=${encodeURIComponent(c.slug)}`;

  const featEl = $('#featured');
  featured.forEach((c, i) => {
    const media = c.cover
      ? `<img src="${esc(c.cover)}"${srcset(c.cover, 960, 1915, '(max-width: 900px) 100vw, 1200px')} alt="${esc(c.name)}" loading="lazy" decoding="async">`
      : `<div class="feat-ph feat-ph--${(i % 2) + 1}"><span>${esc(c.name)}</span></div>`;
    featEl.insertAdjacentHTML('beforeend', `
      <a class="feat" href="${caseUrl(c)}" data-reveal data-case>
        <div class="feat-media">${media}${c.logo ? `<img class="feat-logo" src="${esc(c.logo)}" alt="">` : ''}</div>
        <div class="feat-info">
          <div class="feat-l">
            <h3 class="feat-name">${esc(c.name)}</h3>
            <p class="feat-niche">${esc(c.niche || '')}</p>
          </div>
          <div class="feat-r">
            <span class="btn btn-light btn-sm">Ver case <span class="btn-ico btn-ico--accent">${ARROW}</span></span>
          </div>
        </div>
      </a>`);
  });

  const gridEl = $('#clientGrid');
  others.forEach((c, i) => {
    const img = c.coverCard || c.cover;
    const media = img
      ? `<img src="${esc(img)}"${srcset(img, 640, 1080, '(max-width: 720px) 50vw, (max-width: 1100px) 33vw, 400px')} alt="${esc(c.name)}" loading="lazy" decoding="async">`
      : `<div class="work-ph ph-${(i % 6) + 1}" data-type="${esc(c.name)}"></div>`;
    gridEl.insertAdjacentHTML('beforeend', `
      <a class="work" href="${caseUrl(c)}" data-case style="transition-delay:${Math.min(i, 6) * 70}ms" data-reveal>
        <div class="work-thumb">${media}</div>
        <div class="work-info">
          <div><h4 class="work-title">${esc(c.name)}</h4><p class="work-sub">${esc(c.niche || '')}</p></div>
          <span class="work-arrow">${ARROW}</span>
        </div>
      </a>`);
  });
  if (!others.length) $('#othersBlock')?.remove();

  // Transição de página: cortina laranja antes de abrir o case
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-case]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    sessionStorage.setItem('introSeen', '1');
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = a.href; }, 650);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('is-leaving'); });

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

  /* ── Serviços: acordeão horizontal ───────────────────── */
  const svcs = $$('.svc');
  if (svcs.length) {
    const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    let inView = false;
    const sync = () => svcs.forEach((s) => {
      const v = s.querySelector('video');
      if (!v) return;
      if (s.classList.contains('is-open') && inView && !reduce) { v.preload = 'auto'; v.play().catch(() => {}); }
      else v.pause();
    });
    const open = (el) => {
      if (el.classList.contains('is-open')) return;
      svcs.forEach((s) => { const on = s === el; s.classList.toggle('is-open', on); s.setAttribute('aria-expanded', on); });
      sync();
    };
    svcs.forEach((s) => {
      if (hover) s.addEventListener('mouseenter', () => open(s));
      s.addEventListener('click', () => open(s));
      s.addEventListener('focus', () => open(s));
      s.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(s); } });
    });
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.25 }).observe($('.svc-row'));
  }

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

  // Só escreve no estilo quando o valor muda (evita recalcular a página à toa)
  const memo = new WeakMap();
  const setVar = (el, k, v) => {
    let m = memo.get(el); if (!m) memo.set(el, (m = {}));
    if (m[k] !== v) { m[k] = v; el.style.setProperty(k, v); }
  };
  let heroHidden = false;

  const loop = (t) => {
    if (lenis) lenis.raf(t);

    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    // velocidade do cursor (alimenta o giro do fundo)
    speed += (Math.hypot(tmx - pmx, tmy - pmy) - speed) * 0.2;
    pmx = tmx; pmy = tmy;
    lx += (tlx - lx) * 0.1; ly += (tly - ly) * 0.1;

    // 1) Leituras de layout primeiro (sem misturar com escritas)
    const vh = innerHeight;
    const hp = clamp01(scrollY / vh);
    let ap, cp, cw, sp, n;
    if (!reduce) {
      ap = enter(about, 0.25); cp = enter(cta, 0.3); cw = through(cta); sp = through(services);
      if (words.length) {
        const r = statement.getBoundingClientRect();
        n = clamp01((vh * 0.85 - r.top) / (vh * 0.55)) * words.length;
      }
    }

    // 2) Escritas
    if (hp < 1) {
      setVar(hero, '--mx', mx.toFixed(3));
      setVar(hero, '--my', my.toFixed(3));
      setVar(hero, '--lx', lx.toFixed(0) + 'px');
      setVar(hero, '--ly', ly.toFixed(0) + 'px');
      setVar(hero, '--hp', hp.toFixed(4));
      // texto do início: só pixels inteiros, senão a fonte fica borrada
      setVar(hero, '--tx', Math.round(mx * 10) + 'px');
      setVar(hero, '--ty', Math.round(my * 7 - hp * vh * 0.14) + 'px');
    } else {
      setVar(hero, '--hp', '1.0000');
    }
    // fora da tela, o início some de vez: nada dele aparece por trás das outras seções
    if ((hp >= 1) !== heroHidden) { heroHidden = hp >= 1; hero.style.visibility = heroHidden ? 'hidden' : ''; }
    Object.assign(window.heroState, { mx, my, speed, hp });

    if (!reduce) {
      setVar(about, '--ap', ap.toFixed(4));
      setVar(cta, '--cp', cp.toFixed(4));
      setVar(cta, '--cw', cw.toFixed(4));
      setVar(services, '--sp', sp.toFixed(4));
      if (words.length) words.forEach((w, i) => setVar(w, '--o', (0.16 + 0.84 * clamp01(n - i)).toFixed(2)));
    }

    if (glow && fine) {
      gx += (tlx - gx) * 0.12; gy += (tly - gy) * 0.12;
      const g = `translate3d(${gx.toFixed(0)}px, ${gy.toFixed(0)}px, 0)`;
      if (glow._t !== g) { glow._t = g; glow.style.transform = g; }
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

  const MIN = reduce ? 300 : 1600;
  const t0 = performance.now();
  let loaded = false, p = 0;
  const img = $('#heroImg');
  const imgReady = img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; });
  Promise.race([
    Promise.all([imgReady, document.fonts ? document.fonts.ready : null]),
    new Promise((r) => setTimeout(r, 3000)),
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
      setTimeout(() => loader.classList.add('gone'), 950);
      setTimeout(() => { loader.hidden = true; }, 1250);
    }, 325);
  };
  const tickLoader = (now) => {
    const time = clamp01((now - t0) / MIN);
    const target = loaded ? time : Math.min(time, 0.86);
    p += (target - p) * 0.16;
    if (target >= 1 && p > 0.995) p = 1;
    loader.style.setProperty('--p', p.toFixed(4));
    count.textContent = String(Math.round(p * 100)).padStart(3, '0');
    if (p >= 1) finish(); else requestAnimationFrame(tickLoader);
  };
  // Voltando de um case (ex.: index.html#portfolio): sem tela de carregamento
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (sessionStorage.getItem('introSeen') && target) {
    loader.hidden = true;
    open();
    document.documentElement.classList.add('is-returning');
    requestAnimationFrame(() => (lenis ? lenis.scrollTo(target, { immediate: true, force: true }) : target.scrollIntoView()));
  } else {
    requestAnimationFrame(tickLoader);
  }

  $('#year').textContent = new Date().getFullYear();
})();
