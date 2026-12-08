/* ═══════════════════════════════════════════════════════════
   FUNDO DO INÍCIO · shader WebGL
   Fumaça laranja que gira devagar e acelera quando o cursor se mexe.
   Lê window.heroState { mx, my, speed, hp } atualizado pelo main.js.
   Sem WebGL, a foto original continua por baixo.
   ═══════════════════════════════════════════════════════════ */
(() => {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return;

  const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;
  const FRAG = `
    precision highp float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform float uSpin;
    uniform vec2 uMouse;
    uniform float uEnergy;

    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1,0)), u.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
    }
    float fbm(vec2 p){
      float v = 0.0, a = 0.5;
      mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
      for (int i = 0; i < 5; i++){ v += a * noise(p); p = m * p; a *= 0.5; }
      return v;
    }
    mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

    void main(){
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      vec2 m = vec2(uMouse.x, -uMouse.y);

      // Centro do redemoinho segue o cursor (atrás da cabeça)
      vec2 c = vec2(0.02, 0.12) + m * vec2(0.32, 0.22);
      vec2 d = p - c;
      float r = length(d);

      // Giro: mais forte perto do centro, acelera com o movimento do cursor
      float swirl = uSpin + (1.4 + uEnergy * 2.5) * exp(-r * 1.8);
      vec2 q = rot(swirl) * d;

      // Fumaça com distorção de domínio
      vec2 w = vec2(fbm(q * 1.7 + uTime * 0.04), fbm(q * 1.7 - uTime * 0.035 + 5.2));
      float n = fbm(q * 1.25 + 2.2 * w + m * 0.35);

      // Paleta: preto → vinho → laranja → âmbar
      vec3 col = mix(vec3(0.025, 0.010, 0.006), vec3(0.42, 0.06, 0.015), smoothstep(0.18, 0.62, n));
      col = mix(col, vec3(0.98, 0.36, 0.05), smoothstep(0.46, 0.86, n));
      col = mix(col, vec3(1.0, 0.72, 0.38), smoothstep(0.78, 1.05, n) * 0.55);

      // Luz principal (como na foto: quente à esquerda, vermelho à direita)
      vec2 lp = vec2(-0.32, -0.02) + m * 0.12;
      float key = exp(-dot(p - lp, p - lp) * 1.9);
      col *= 0.5 + 1.4 * key;
      col += vec3(0.55, 0.08, 0.03) * exp(-length(p - vec2(0.75, 0.25) - m * 0.1) * 2.2) * 0.55;

      // Raios finos girando (textura)
      float a = atan(q.y, q.x);
      float rays = pow(0.5 + 0.5 * sin(a * 7.0 + n * 7.0 - uSpin * 2.0), 10.0);
      col += vec3(1.0, 0.55, 0.2) * rays * 0.10 * exp(-r * 1.3) * (0.6 + uEnergy);

      // Brilho que segue o cursor
      col += vec3(1.0, 0.45, 0.12) * exp(-length(p - m * vec2(0.9, 0.5)) * 3.2) * (0.10 + 0.25 * uEnergy);

      // Vinheta + grão
      col *= smoothstep(1.45, 0.15, length(p * vec2(0.78, 1.0)));
      col += (hash(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * 0.045;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }`;

  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = (n) => gl.getUniformLocation(prog, n);
  const uRes = u('uRes'), uTime = u('uTime'), uSpin = u('uSpin'), uMouse = u('uMouse'), uEnergy = u('uEnergy');

  // Meia resolução: o efeito é suave, então fica leve sem perder qualidade
  const resize = () => {
    const scale = Math.min(devicePixelRatio || 1, 2) * 0.5;
    const w = Math.max(1, Math.round(canvas.clientWidth * scale));
    const h = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  };
  addEventListener('resize', resize);
  resize();

  let spin = 0, energy = 0, last = performance.now(), shown = false;
  const t0 = last;
  const draw = (now) => {
    requestAnimationFrame(draw);
    const s = window.heroState || { mx: 0, my: 0, speed: 0, hp: 0 };
    if (s.hp >= 1 || document.hidden) { last = now; return; }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    energy += (Math.min(s.speed * 6, 1.4) - energy) * 0.05;
    spin += dt * (0.07 + energy * 0.9);

    resize();
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (now - t0) / 1000);
    gl.uniform1f(uSpin, spin);
    gl.uniform2f(uMouse, s.mx, s.my);
    gl.uniform1f(uEnergy, energy);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!shown) { shown = true; canvas.classList.add('on'); }
  };
  requestAnimationFrame(draw);
})();
