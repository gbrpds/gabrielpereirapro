/* ═══════════════════════════════════════════════════════════
   Carrossel 3D de vídeos atrás do Gabriel (seção de início)

   Um anel de telas visto por dentro: as do centro ficam longe,
   as das pontas se aproximam e dobram na direção de quem vê.
   Usa as prévias de 4 s (sem som) de assets/media.
   Só tocam os vídeos que estão de frente; os de trás ficam
   escondidos e pausados. Tudo para quando o início sai da tela.
   Para trocar os vídeos, edite a lista ITEMS:
     [slug do cliente, nome do arquivo, 'v' vertical | 'h' horizontal]
   ═══════════════════════════════════════════════════════════ */
(() => {
  const root = document.getElementById('heroReel');
  if (!root) return;

  const ITEMS = [
    ['byd', 'premio-cabore', 'v'],
    ['denza', 'sasha-denza', 'v'],
    ['dr-mauro-deos', 'video-9', 'v'],
    ['byd', 'byd-de-volta-para-o-futuro-versao-final', 'h'],
    ['saberes-a-mesa', '1', 'v'],
    ['celo-brokers', 'video-1-dinamico-reels', 'v'],
    ['byd', 'sergio-habib-flash-charging-ajustado-2', 'v'],
    ['dr-felipe-massignant', '1', 'v'],
    ['celo-brokers', 'imovel-2-apresentacao-pdf', 'h'],
    ['vida-italiana', 'concurso-publico', 'v'],
    ['denza', 'inauguracao-denza', 'v'],
    ['byd', 'video-byd-psg-legendado', 'v'],
    ['vida-italiana', 'inverno', 'v'],
    ['celo-brokers', 'imovel-3-apresentacao-ajustado-2', 'h'],
    ['byd', 'corte-2-esferacast-ajustado-2', 'v'],
    ['denza', 'denza-curitiba', 'v'],
    ['byd', 'byd-king-habib-ajustado-1', 'v'],
  ];
  const M = 'assets/media/';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ring = document.createElement('div');
  ring.className = 'reel3d-ring';
  root.appendChild(ring);

  const cards = ITEMS.map(([slug, name, o]) => {
    const a = document.createElement('a');
    a.className = 'reel3d-card' + (o === 'h' ? ' is-h' : '');
    a.href = `projeto.html?c=${slug}`;
    a.tabIndex = -1;
    a.draggable = false;
    const v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.preload = 'none';
    v.poster = `${M}${slug}/${name}.webp`;
    a.appendChild(v);
    ring.appendChild(a);
    return { a, v, o, src: `${M}${slug}/${name}-preview.mp4`, ang: 0, vis: null };
  });

  // Geometria: perímetro do anel = soma das larguras; raio sai dele
  let R = 0, P = 0, C = 0, LIMIT = 70;
  const layout = () => {
    const H = root.clientHeight * 0.66;   // a área é maior que as telas: sobra espaço para o degradê
    const gap = H * 0.07;
    let total = 0;
    cards.forEach((c) => { c.w = c.o === 'h' ? H * 16 / 9 : H * 9 / 16; total += c.w + gap; });
    R = total / (2 * Math.PI);
    P = R * 1.05;             // perspectiva
    C = R * 0.42;             // câmera um pouco atrás do centro do anel
    // a tela só aparece enquanto o centro dela cabe na largura da tela (+ folga)
    const half = root.clientWidth * 0.62;
    LIMIT = 10;
    for (let a = 10; a < 88; a++) {
      const r = a * Math.PI / 180, depth = C + R * Math.cos(r);
      if (depth <= 0 || R * Math.sin(r) * P / depth > half) break;
      LIMIT = a;
    }
    root.style.perspective = P + 'px';
    let acc = 0;
    cards.forEach((c) => {
      c.ang = ((acc + c.w / 2) / R) * 180 / Math.PI;
      acc += c.w + gap;
      Object.assign(c.a.style, {
        width: c.w + 'px', height: H + 'px', marginLeft: -c.w / 2 + 'px', marginTop: -H / 2 + 'px',
        transform: `rotateY(${c.ang}deg) translateZ(${-R}px)`,
      });
    });
  };
  layout();
  addEventListener('resize', () => { layout(); }, { passive: true });

  // Rotação: automática + arrastar com inércia + leve reação ao mouse
  const AUTO = reduce ? 0 : -3.2;   // graus por segundo
  let rot = 0, vel = AUTO, drag = null, moved = 0;
  let tiltX = 0, tiltY = 0;

  root.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, t: performance.now() };
    moved = 0;
    root.classList.add('is-drag');
  });
  addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const now = performance.now();
    const deg = dx * 0.12;
    rot += deg;
    moved += Math.abs(dx);
    vel = deg / Math.max(1, now - drag.t) * 1000;
    drag.x = e.clientX; drag.t = now;
  }, { passive: true });
  const up = () => { if (!drag) return; drag = null; root.classList.remove('is-drag'); };
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  // um arrasto não vira clique
  root.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);

  // Pausa tudo quando o início sai da tela ou a aba fica oculta
  let inView = true, ready = document.body.classList.contains('is-ready');
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(true); }, { threshold: 0.02 })
    .observe(root.closest('.hero') || root);
  document.addEventListener('visibilitychange', () => sync(true));
  // os vídeos só começam a baixar depois que a abertura terminou
  new MutationObserver(() => {
    if (!ready && document.body.classList.contains('is-ready')) { ready = true; sync(true); }
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  const norm = (a) => ((a % 360) + 540) % 360 - 180;
  function sync(force) {
    const playing = ready && inView && !document.hidden;
    cards.forEach((c) => {
      const a = norm(c.ang + rot);
      const vis = Math.abs(a) < LIMIT;
      if (vis !== c.vis || force) {
        c.vis = vis;
        c.a.style.visibility = vis ? '' : 'hidden';
      }
      const want = vis && playing;
      if (want && c.v.paused) {
        if (!c.v.src) c.v.src = c.src;
        c.v.play().catch(() => {});
      } else if (!want && !c.v.paused) c.v.pause();
    });
  }

  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (inView && !document.hidden) {
      if (!drag) {
        vel += (AUTO - vel) * Math.min(1, dt * 1.6);   // inércia volta ao giro automático
        rot += vel * dt;
      }
      const s = window.heroState || { mx: 0, my: 0 };
      tiltX += (s.my * -3 - tiltX) * 0.06;
      tiltY += (s.mx * 6 - tiltY) * 0.06;
      ring.style.transform = `translateZ(${P - C}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${(rot + tiltY).toFixed(2)}deg)`;
      sync(false);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
