/* ═══════════════════════════════════════════════════════════
   SONS DO SITE · leve: sons digitais gerados na hora (0 KB)
   e wooshes opcionais em arquivo (assets/sfx/).

   Para usar seus próprios sons, coloque arquivos com estes nomes
   em assets/sfx/ e liste-os em FILES abaixo. Se o arquivo não
   existir, o site usa o som gerado no lugar.

   Os navegadores só liberam som depois do primeiro clique, toque
   ou tecla. Até lá, nada toca (isso vale para qualquer site).
   ═══════════════════════════════════════════════════════════ */
(() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  // Arquivos opcionais (deixe vazio para usar só os sons gerados)
  const FILES = {
    // whoosh: 'assets/sfx/whoosh.mp3',
    // swoosh: 'assets/sfx/swoosh.mp3',
    // rise:   'assets/sfx/rise.mp3',
    // hit:    'assets/sfx/hit.mp3',
  };

  const KEY = 'sfx';
  let on = localStorage.getItem(KEY) !== 'off'; // ligado por padrão
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = on ? 0.5 : 0;
  // compressor leve: nada estoura mesmo com vários sons juntos
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18; comp.ratio.value = 4;
  master.connect(comp).connect(ctx.destination);

  const ready = () => on && ctx.state === 'running';

  // Ruído branco (base dos wooshes), criado uma vez
  const noise = (() => {
    const len = ctx.sampleRate * 2, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return b;
  })();

  const buffers = {};
  let filesLoaded = false;
  const loadFiles = () => {
    if (filesLoaded) return; filesLoaded = true;
    Object.entries(FILES).forEach(([k, url]) => {
      fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
        .then((a) => ctx.decodeAudioData(a)).then((b) => { buffers[k] = b; }).catch(() => {});
    });
  };

  const playFile = (k, vol = 1) => {
    const b = buffers[k]; if (!b) return false;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = b; g.gain.value = vol; s.connect(g).connect(master); s.start();
    return true;
  };

  /* ── Sons gerados ─────────────────────────────────────── */
  // Tique digital curto (hover)
  const tick = (f = 2400, vol = 0.06) => {
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.04);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.06);
  };

  // Blip de clique: dois tons rápidos subindo
  const blip = (vol = 0.09) => {
    const t = ctx.currentTime;
    [[880, 0], [1320, 0.045]].forEach(([f, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      o.type = 'square'; o.frequency.value = f;
      lp.type = 'lowpass'; lp.frequency.value = 3200;
      g.gain.setValueAtTime(0.0001, t + d);
      g.gain.exponentialRampToValueAtTime(vol, t + d + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.07);
      o.connect(lp).connect(g).connect(master); o.start(t + d); o.stop(t + d + 0.08);
    });
  };

  // Woosh: ruído filtrado com varredura de frequência e panorâmica
  const whoosh = ({ dur = 0.9, from = 300, peak = 2600, to = 500, vol = 0.35, at = 0.45, pan = [-0.6, 0.6], q = 1.2 } = {}) => {
    const t = ctx.currentTime;
    const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; s.loop = true;
    bp.type = 'bandpass'; bp.Q.value = q;
    bp.frequency.setValueAtTime(from, t);
    bp.frequency.exponentialRampToValueAtTime(peak, t + dur * at);
    bp.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * at);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = s.connect(bp).connect(g);
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.setValueAtTime(pan[0], t); p.pan.linearRampToValueAtTime(pan[1], t + dur);
      node = node.connect(p);
    }
    node.connect(master);
    s.start(t, Math.random()); s.stop(t + dur + 0.05);
  };

  // Subida (abertura): ruído + tom subindo
  const rise = (dur = 1.4, vol = 0.18) => {
    const t = ctx.currentTime;
    whoosh({ dur, from: 200, peak: 4000, to: 4000, vol: vol * 1.4, at: 0.98, pan: [0, 0], q: 0.8 });
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(420, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.9);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.1);
  };

  // Impacto grave (fim da abertura)
  const hit = (vol = 0.45) => {
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.5);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.75);
  };

  const last = {};
  const throttle = (k, ms) => { const n = performance.now(); if (n - (last[k] || 0) < ms) return false; last[k] = n; return true; };

  // API usada pelas páginas
  const SFX = {
    hover() { if (ready() && throttle('hover', 70)) tick(2200 + Math.random() * 500); },
    click() { if (ready() && throttle('click', 60)) blip(); },
    whoosh() { if (ready() && throttle('whoosh', 250) && !playFile('whoosh', 0.8)) whoosh(); },
    swoosh() { if (ready() && throttle('swoosh', 400) && !playFile('swoosh', 0.6)) whoosh({ dur: 1.3, from: 180, peak: 1400, to: 260, vol: 0.22, at: 0.55, q: 0.9 }); },
    // brilho passando sobre a foto: longo, suave, da esquerda para a direita
    streak() { if (ready() && !playFile('swoosh', 0.45)) whoosh({ dur: 2.6, from: 220, peak: 1800, to: 300, vol: 0.16, at: 0.5, pan: [-0.8, 0.8], q: 0.7 }); },
    rise(d) { if (ready() && !playFile('rise', 0.7)) rise(d); },
    hit() { if (ready() && !playFile('hit', 0.8)) hit(); },
    get running() { return ready(); },
  };
  window.SFX = SFX;

  /* ── Liberação do som (primeiro gesto) ─────────────────── */
  const unlock = () => {
    if (ctx.state !== 'running') ctx.resume().then(() => { loadFiles(); document.dispatchEvent(new Event('sfx:ready')); });
    ['pointerdown', 'keydown', 'touchend'].forEach((e) => removeEventListener(e, unlock, true));
  };
  ctx.resume().then(() => { if (ctx.state === 'running') { loadFiles(); document.dispatchEvent(new Event('sfx:ready')); } }).catch(() => {});
  ['pointerdown', 'keydown', 'touchend'].forEach((e) => addEventListener(e, unlock, true));
  // aba em segundo plano: silencia
  document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); });

  /* ── Botão liga/desliga ────────────────────────────────── */
  const btns = document.querySelectorAll('.nav-sound');
  const paint = () => btns.forEach((b) => {
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', on ? 'Desligar sons' : 'Ligar sons');
  });
  btns.forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    on = !on;
    localStorage.setItem(KEY, on ? 'on' : 'off');
    master.gain.setTargetAtTime(on ? 0.5 : 0, ctx.currentTime, 0.05);
    if (on) ctx.resume().then(() => { loadFiles(); blip(); });
    paint();
  }));
  paint();

  /* ── Ligações automáticas ──────────────────────────────── */
  const SEL = 'a, button, .work, .feat, .mat, .service, [data-case]';
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let hovered = null;
  if (fine) {
    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest(SEL);
      if (el === hovered) return;
      hovered = el;
      if (el && !el.classList.contains('nav-sound')) SFX.hover();
    }, { passive: true });
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest(SEL);
    if (!el || el.classList.contains('nav-sound')) return;
    if (el.matches('a[data-case], a[href$=".html"], a[href*=".html#"], a[href*=".html?"]')) SFX.whoosh();
    else if (el.matches('a[href^="#"]')) { SFX.click(); setTimeout(SFX.swoosh, 80); }
    else SFX.click();
  });

  // Transições grandes de seção
  const big = document.querySelectorAll('#sobre, #contato, #portfolio, #servicos, .case-materials');
  if (big.length && 'IntersectionObserver' in window) {
    const seen = new WeakSet();
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (x.isIntersecting && !seen.has(x.target)) { seen.add(x.target); SFX.swoosh(); }
      else if (!x.isIntersecting && x.boundingClientRect.top > 0) seen.delete(x.target);
    }), { threshold: 0.18 });
    big.forEach((el) => io.observe(el));
  }

  // Brilho passando sobre a foto do início: woosh sincronizado
  const streak = document.querySelector('.leak-streak');
  if (streak) {
    const sync = () => setTimeout(() => {
      const hp = (window.heroState && window.heroState.hp) || 0;
      if (hp < 0.6 && !document.body.classList.contains('is-loading')) SFX.streak();
    }, 1500);
    streak.addEventListener('animationstart', sync);
    streak.addEventListener('animationiteration', sync);
  }
})();
