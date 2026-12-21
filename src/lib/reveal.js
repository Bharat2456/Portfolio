// Water-ripple reveal. Touch or move over the crown and ripples spread out;
// every touch spreads like a ripple in water and shows your photo (with no background) inside it,
// then fades away on its own. A sweep leaves a soft, short-lived trail.
const holo = document.querySelector('[data-holo]');
const stage = document.querySelector('[data-orbit]');
const canvas = holo?.querySelector('canvas');
const gl = canvas?.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });

if (holo && stage && gl) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX = 10, LIFE = 4.6;
  const ripples = new Float32Array(MAX * 3).fill(-1000);
  let next = 0, ready = false, dirty = true, visible = true;
  const start = performance.now();
  let band = 0, last = start;

  const vertex = `attribute vec2 a; varying vec2 vUv; void main(){ vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`;
  const fragment = `precision highp float;
    varying vec2 vUv;
    uniform sampler2D uCrown, uMe, uMask;
    uniform float uT, uBand, uAspect, uLines;
    uniform vec3 uR[${MAX}];
    uniform vec4 uRect;
    void main() {
      vec2 uv = vUv; vec2 off = vec2(0.0); float mask = 0.0; float glint = 0.0;
      for (int i = 0; i < ${MAX}; i++) {
        vec3 r = uR[i]; float age = uT - r.z;
        if (age > 0.0 && age < ${LIFE.toFixed(1)}) {
          vec2 d = (uv - r.xy) * vec2(uAspect, 1.0); float dist = length(d);
          float front = age * 0.32; float x = dist - front;
          float wave = sin(x * 60.0) * exp(-x * x * 180.0) * exp(-age * 0.9);
          off += (d / (dist + 0.001)) * wave * 0.012 * vec2(1.0 / uAspect, 1.0);
          glint += abs(wave);
        }
      }
      mask = smoothstep(0.04, 0.55, texture2D(uMask, uv).r);
      vec2 suv = uv + off;
      vec4 crown = texture2D(uCrown, suv);
      vec2 pu = (suv - uRect.xy) / uRect.zw;
      vec4 me = texture2D(uMe, clamp(pu, 0.0, 1.0));
      me *= step(0.0, pu.x) * step(pu.x, 1.0) * step(0.0, pu.y) * step(pu.y, 1.0);
      // melt the photo's cut edges (bottom and sides) into the dark
      me *= smoothstep(0.0, 0.2, pu.y) * smoothstep(0.0, 0.08, pu.x) * smoothstep(0.0, 0.08, 1.0 - pu.x);
      vec4 col = me * mask + crown * (1.0 - mask * me.a);
      // hologram look: fine scan lines and a slow bright band, kept off the photo
      float holo = 1.0 - mask * me.a * 0.85;
      float scan = 1.0 - 0.1 * (0.5 + 0.5 * sin(uv.y * uLines)) * holo;
      float b = smoothstep(0.07, 0.0, abs(fract(uBand * 0.12) - uv.y));
      col.rgb *= scan;
      col.rgb += vec3(1.0, 0.62, 0.2) * b * 0.2 * col.a * holo;
      col.rgb += vec3(1.0, 0.7, 0.35) * glint * 0.12 * col.a;
      gl_FragColor = col;
    }`;

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  };
  const load = (src) => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
  const texture = (unit, image) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  };

  // The reveal itself is painted into a small picture that remembers where you have been.
  const MW = 96, MH = 100, SHOW = 1.9; // each ripple lives about 2 seconds
  const mc = document.createElement('canvas'); mc.width = MW; mc.height = MH;
  const mx = mc.getContext('2d');
  const blobs = [];
  let maskLive = false;
  const paint = (u, v) => {
    blobs.push({ u, v, t: performance.now() });
    if (blobs.length > 90) blobs.shift();
    maskLive = true; dirty = true;
  };
  // Every ripple grows from a small drop, holds for a moment, then fades on its own.
  const drawMask = (now) => {
    mx.globalCompositeOperation = 'source-over';
    mx.clearRect(0, 0, MW, MH);
    mx.globalCompositeOperation = 'lighter';
    for (let i = blobs.length - 1; i >= 0; i--) {
      const b = blobs[i], age = (now - b.t) / 1000;
      if (age > SHOW) { blobs.splice(i, 1); continue; }
      const grow = 1 - Math.pow(1 - Math.min(1, age / 0.7), 3);
      const k = age < 0.45 ? 1 : 1 - (age - 0.45) / (SHOW - 0.45);
      const alpha = k * k * (3 - 2 * k);
      const x = b.u * MW, y = (1 - b.v) * MH, r = MH * (0.1 + 0.2 * grow);
      const g = mx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${alpha})`);
      g.addColorStop(0.55, `rgba(255,255,255,${alpha * 0.7})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      mx.fillStyle = g; mx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    maskLive = blobs.length > 0;
  };
  const spawn = (u, v) => {
    paint(u, v);
    ripples.set([u, v, (performance.now() - start) / 1000], next * 3);
    next = (next + 1) % MAX;
    dirty = true;
  };
  const busy = () => {
    const now = (performance.now() - start) / 1000;
    for (let i = 0; i < MAX; i++) if (now - ripples[i * 3 + 2] < LIFE) return true;
    return false;
  };

  // Start after the page has loaded, so the first paint stays fast.
  const afterLoad = () => new Promise((go) => { const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 300)); document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true }); });
  afterLoad().then(() => Promise.all([load(canvas.dataset.crown), load(canvas.dataset.me)])).then(([crown, me]) => {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program); gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    texture(0, crown); texture(1, me);
    const maskTexture = texture(2, mc);
    gl.uniform1i(gl.getUniformLocation(program, 'uMask'), 2);
    const u = (name) => gl.getUniformLocation(program, name);
    gl.uniform1i(u('uCrown'), 0); gl.uniform1i(u('uMe'), 1);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    // Your photo fills the full height of the crown picture, centred.
    const rectWidth = (me.width / me.height) / (crown.width / crown.height);
    gl.uniform4f(u('uRect'), (1 - rectWidth) / 2, 0, rectWidth, 1);

    const resize = () => {
      const ratio = Math.min(1.5, devicePixelRatio || 1);
      const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
      if (!w || !h) return;
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform1f(u('uAspect'), w / h);
      gl.uniform1f(u('uLines'), canvas.clientHeight / 3.2 * Math.PI);
      dirty = true;
    };
    const draw = (now) => {
      const paused = reduced || document.documentElement.classList.contains('motion-paused');
      if (!paused) band += (now - last) / 1000;
      last = now;
      if (maskLive) { drawMask(performance.now()); dirty = true; }
      if (!visible || !(dirty || busy() || !paused)) return;
      if (dirty) {
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, maskTexture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mc);
      }
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u('uT'), (performance.now() - start) / 1000);
      gl.uniform1f(u('uBand'), band);
      gl.uniform3fv(u('uR'), ripples);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      dirty = false;
      if (!ready) { ready = true; holo.classList.add('ready'); }
    };
    new ResizeObserver(resize).observe(canvas);
    resize();
    const loop = (now) => { draw(now); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    if (!reduced) setTimeout(() => spawn(0.5, 0.76), 1500); // one hint ripple, over the face
  }).catch(() => { /* the plain crown picture stays */ });

  // Pointer: ripples where the cursor or finger is, and a gentle tilt for the hologram.
  let lastX = -99, lastY = -99, lastTime = 0, prev = null;
  const point = (event) => {
    const box = canvas.getBoundingClientRect();
    const u = (event.clientX - box.left) / box.width, v = 1 - (event.clientY - box.top) / box.height;
    return { u, v, inside: u >= 0 && u <= 1 && v >= 0 && v <= 1 };
  };
  stage.addEventListener('pointerdown', (event) => {
    const p = point(event);
    if (p.inside) spawn(p.u, p.v);
  });
  stage.addEventListener('pointermove', (event) => {
    const p = point(event);
    if (event.pointerType === 'mouse') {
      holo.style.setProperty('--ry', `${((p.u - 0.5) * 10).toFixed(2)}deg`);
      holo.style.setProperty('--rx', `${((p.v - 0.5) * 6).toFixed(2)}deg`);
    }
    if (!p.inside) { prev = null; return; }
    // Paint along the path, so a quick sweep leaves no gaps.
    if (prev) {
      const steps = Math.ceil(Math.hypot(p.u - prev.u, p.v - prev.v) / 0.05);
      for (let i = 1; i <= steps; i++) paint(prev.u + ((p.u - prev.u) * i) / steps, prev.v + ((p.v - prev.v) * i) / steps);
    } else paint(p.u, p.v);
    prev = { u: p.u, v: p.v };
    const now = performance.now();
    if (now - lastTime < 90 || Math.hypot(event.clientX - lastX, event.clientY - lastY) < 14) return;
    lastTime = now; lastX = event.clientX; lastY = event.clientY;
    spawn(p.u, p.v);
  });
  stage.addEventListener('pointerleave', () => {
    prev = null; holo.style.setProperty('--ry', '0deg'); holo.style.setProperty('--rx', '0deg'); });
  document.querySelector('[data-reveal-btn]')?.addEventListener('click', () => { spawn(0.5, 0.78); setTimeout(() => spawn(0.45, 0.6), 250); });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; dirty = true; }).observe(stage);
}
