// Vigilante cinematic intro — adapted from the "Bronze and Time" layer.
// A sticky full-screen stage at the top of the homepage: the camera orbits a metallic 3D mascot
// as you scroll, forge sparks rise, a liquid-metal wave shader shifts from Vigilante red to steel,
// and four text slides reveal letter by letter.
import {
  WebGLRenderer, Scene, Color, FogExp2, PerspectiveCamera, Group, Mesh, MeshStandardMaterial,
  ExtrudeGeometry, AmbientLight, SpotLight, DirectionalLight, BufferGeometry, BufferAttribute,
  PointsMaterial, Points, AdditiveBlending, CanvasTexture, ShaderMaterial, PlaneGeometry, Vector2,
  Vector3, Box3, Clock, ACESFilmicToneMapping, SRGBColorSpace
} from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

const root = document.getElementById('intro');
if (root) start();

function start() {
  const stage = root.querySelector('.cine-stage');
  const canvas = root.querySelector('.cine-canvas:not(.cine-front)');
  const frontCanvas = root.querySelector('.cine-front');
  const fibersEl = root.querySelector('.cine-fibers');
  const fallback = root.querySelector('.cine-fallback');
  const slides = Array.from(root.querySelectorAll('.cine-slide'));
  const fills = Array.from(root.querySelectorAll('.cine-dash-fill'));
  const dots = Array.from(root.querySelectorAll('.cine-dot'));
  const slidePics = Array.from(root.querySelectorAll('.cine-pics'));
  const cursorIn = root.querySelector('.cine-cursor-in');
  const cursorOut = root.querySelector('.cine-cursor-out');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const RANGES = [[-0.10, 0.18], [0.28, 0.44], [0.54, 0.70], [0.80, 1.10]];

  // ---- per-letter title split (keeps <br>) ----
  root.querySelectorAll('.cine-title').forEach((title) => {
    let html = '', n = 0;
    title.innerHTML.split(/(<br\s*\/?>)/i).forEach((part) => {
      if (/^<br/i.test(part)) { html += part; return; }
      const text = part.replace(/\s+/g, ' ');
      for (const ch of text) {
        if (ch === ' ') html += ' ';
        else html += `<span class="char" style="transition-delay:${(n++ * 0.035).toFixed(3)}s">${ch}</span>`;
      }
    });
    title.innerHTML = html;
  });

  // ---- scroll progress through the section (0 at top → 1 when the stage releases) ----
  const progressNow = () => {
    const r = root.getBoundingClientRect();
    const total = root.offsetHeight - window.innerHeight;
    return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
  };

  // ---- clean slide-to-slide stepping: one swipe / wheel / key press = one full slide ----
  // Stops sit inside each slide's text range; one more step forward leaves the intro for the store.
  const STOPS = [0];  // one stop: the intro screen. The next swipe goes straight to the store.
  (() => {
    const introTop = () => root.getBoundingClientRect().top + window.scrollY;
    const travel = () => root.offsetHeight - window.innerHeight;
    const stopY = (i) => introTop() + (i < STOPS.length ? STOPS[i] * travel() : root.offsetHeight);
    const lastStop = STOPS.length;                    // index STOPS.length = top of the store
    const inIntro = () => window.scrollY < stopY(lastStop) - 2;
    const nearest = () => {
      let best = 0, bd = Infinity;
      for (let i = 0; i <= lastStop; i++) { const d = Math.abs(window.scrollY - stopY(i)); if (d < bd) { bd = d; best = i; } }
      return best;
    };
    let animating = false, animEnd = 0, raf = 0;
    const DUR = reduced ? 250 : 950;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    function goTo(i) {
      i = Math.max(0, Math.min(lastStop, i));
      const from = window.scrollY, to = stopY(i);
      if (Math.abs(to - from) < 2) return;
      animating = true; cancelAnimationFrame(raf);
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / DUR);
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: 'instant' });
        if (t < 1) raf = requestAnimationFrame(step);
        else { animating = false; animEnd = performance.now(); }
      };
      raf = requestAnimationFrame(step);
    }
    // is this input inside the intro's stepping zone? (going up from the very top of the store counts too)
    const engaged = (dir) => inIntro() || (dir < 0 && Math.abs(window.scrollY - stopY(lastStop)) < 4);
    const stepFrom = (dir) => {
      const cur = nearest();
      goTo(cur + dir);
    };

    // wheel / trackpad: one gesture = one step, momentum after it is swallowed
    // After a step, the trackpad's momentum keeps sending events; we only re-arm once they go quiet
    // (a 220ms gap) or a clearly harder push starts a new flick.
    let lastWheel = 0, lastMag = 0, armed = true;
    window.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;                          // pinch-zoom
      const dir = Math.sign(e.deltaY);
      if (!dir || !engaged(dir)) return;
      e.preventDefault();
      const now = performance.now(), mag = Math.abs(e.deltaY);
      if (now - lastWheel > 220 || (mag > lastMag * 2 && mag > 24)) armed = true;
      lastWheel = now; lastMag = mag;
      if (!armed || animating) return;
      armed = false;
      stepFrom(dir);
    }, { passive: false });

    // touch: a swipe of 40px+ steps once
    let ty = null, tStartedIn = false;
    window.addEventListener('touchstart', (e) => { ty = e.touches[0].clientY; tStartedIn = inIntro() || Math.abs(window.scrollY - stopY(lastStop)) < 4; }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (ty === null || !tStartedIn) return;
      const dy = ty - e.touches[0].clientY;
      if (engaged(Math.sign(dy) || 1)) e.preventDefault();
    }, { passive: false });
    window.addEventListener('touchend', (e) => {
      if (ty === null || !tStartedIn) { ty = null; return; }
      const dy = ty - e.changedTouches[0].clientY; ty = null;
      const dir = Math.sign(dy);
      if (Math.abs(dy) < 40 || !engaged(dir) || animating) return;
      stepFrom(dir);
    }, { passive: true });

    // keyboard
    window.addEventListener('keydown', (e) => {
      if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
      const k = e.key;
      const dir = (k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) ? 1
        : (k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) ? -1 : 0;
      if (!dir || !engaged(dir)) return;
      e.preventDefault();
      if (!animating) stepFrom(dir);
    });

    // anything else (scrollbar drag, page reload mid-intro): settle onto the nearest slide
    let settleT = 0;
    window.addEventListener('scroll', () => {
      if (animating) return;
      clearTimeout(settleT);
      settleT = setTimeout(() => { if (!animating && inIntro()) goTo(nearest()); }, 220);
    }, { passive: true });
  })();

  function updateOverlay(p) {
    fills.forEach((f, i) => {
      const v = Math.max(0, Math.min(1, p));
      f.style.height = (v * 100) + '%';
    });
    slides.forEach((s, i) => s.classList.toggle('active', p >= RANGES[i][0] && p <= RANGES[i][1]));
    slidePics.forEach((el) => { const i = +el.dataset.slide; el.classList.toggle('active', p >= RANGES[i][0] && p <= RANGES[i][1]); });
    dots.forEach((dot, i) => {
      const startY = (i * 17) % 80 + 10;
      let speed = 90 + (i * 55) % 180;
      if (i % 2 === 0) speed = -speed;
      const y = (((startY + p * speed) % 100) + 100) % 100;
      dot.style.top = y + '%';
    });
  }

  // ---- custom cursor (only inside this section, only with a mouse) ----
  let cx = innerWidth / 2, cy = innerHeight / 2, ox = cx, oy = cy, mTx = 0, mTy = 0, mx = 0, my = 0;
  if (finePointer && cursorIn) root.classList.add('cine-has-cursor');
  stage.addEventListener('mousemove', (e) => {
    cx = e.clientX; cy = e.clientY;
    if (cursorIn) { cursorIn.style.left = cx + 'px'; cursorIn.style.top = cy + 'px'; }
    mTx = (e.clientX / innerWidth) * 2 - 1; mTy = (e.clientY / innerHeight) * 2 - 1;
  });
  stage.addEventListener('mouseleave', () => root.classList.remove('cine-hover'));
  stage.addEventListener('mouseenter', () => root.classList.add('cine-hover'));
  stage.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => root.classList.add('cine-cursor-big'));
    el.addEventListener('mouseleave', () => root.classList.remove('cine-cursor-big'));
  });

  // ---- WebGL ----
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (e) { renderer = null; }

  if (!renderer) {
    root.classList.add('cine-flat');
    const tick = () => { updateOverlay(progressNow()); requestAnimationFrame(tick); };
    tick();
    return;
  }

  const sizes = { w: stage.clientWidth, h: stage.clientHeight };
  const mobile = () => sizes.w < 760;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile() ? 1.5 : 2));
  renderer.setSize(sizes.w, sizes.h, false);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 2.2;

  // The mascot draws on a transparent canvas in front, so the Ghost Fibers layer can sit between
  // it and the red waves behind. If that second canvas can't start, everything draws on one canvas.
  let front = null;
  if (frontCanvas && fibersEl && window.GhostFibers) {
    try {
      front = new WebGLRenderer({ canvas: frontCanvas, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    } catch (e) { front = null; }
  }
  if (front) {
    front.setPixelRatio(renderer.getPixelRatio());
    front.setSize(sizes.w, sizes.h, false);
    front.setClearColor(0x000000, 0);
    front.outputColorSpace = SRGBColorSpace;
    front.toneMapping = ACESFilmicToneMapping;
    front.toneMappingExposure = 2.2;
    window.GhostFibers.mount(fibersEl, {
      glowColor: '#ff4d55',
      secondaryColor: '#ffab8f',
      lineColor: '#ffffff',
      gradient: 'depth',
      speed: 0.5,
      scale: 1,
      rotation: 18,
      threads: mobile() ? 48 : 72,
      density: mobile() ? 0.7 : 1,
      particles: 0.5,
      sparkle: 0.5,
      glow: 1,
      brightness: 1.5,
      vignette: 0.3,
      grain: 0.06,
      dpr: mobile() ? 1.25 : undefined
    });
  } else if (frontCanvas) {
    frontCanvas.remove();
  }

  const scene = new Scene();
  scene.background = new Color('#000000');
  scene.fog = new FogExp2('#000000', 0.01);
  const camera = new PerspectiveCamera(50, sizes.w / sizes.h, 0.1, 100);
  camera.position.set(0, 0.2, 3.0);
  scene.add(camera);
  // the mascot and its lights live in their own scene when there is a front canvas
  const fgScene = front ? new Scene() : scene;
  if (front) fgScene.fog = scene.fog;

  // liquid-metal wave background (child of the camera so it always fills the view)
  const uniforms = {
    uTime: { value: 0 }, uResolution: { value: new Vector2(sizes.w, sizes.h) },
    uMouse: { value: new Vector2(0, 0) }, uScroll: { value: 0 }
  };
  const bg = new Mesh(new PlaneGeometry(30, 30), new ShaderMaterial({
    uniforms, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      varying vec2 vUv; uniform float uTime; uniform vec2 uResolution; uniform vec2 uMouse; uniform float uScroll;
      void main(){
        vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
        float aspect = uResolution.x / uResolution.y;
        float time = uTime * 0.08; float scroll = uScroll;
        float a1 = 0.6, a2 = -0.7, a3 = 1.2; float f1 = 2.4, f2 = 3.2, f3 = 4.0;
        vec2 w = uv; float sd = scroll * 5.0;
        w.x += sin(uv.y * 2.5 + time * 0.2 + sd) * 0.35;
        w.y += cos(uv.x * 2.5 - time * 0.15 - sd * 0.8) * 0.35;
        w.x += sin(uv.y * 1.2 - time * 0.1 - sd * 1.5) * 0.25;
        w.y += cos(uv.x * 1.2 + time * 0.18 + sd * 1.2) * 0.25;
        w += vec2(scroll * 0.04, -scroll * 0.02) + vec2(uMouse.x * aspect * 0.05, uMouse.y * 0.05);
        float w1 = sin(dot(w, vec2(cos(a1), sin(a1))) * f1 + time);
        float w2 = cos(dot(w, vec2(cos(a2), sin(a2))) * f2 - time * 1.4 + w1 * 0.4);
        float w3 = sin(dot(w, vec2(cos(a3), sin(a3))) * f3 + time * 1.8 + w2 * 0.5);
        float field = w1 * 0.50 + w2 * 0.35 + w3 * 0.15;
        float crest = pow(max(0.0, 1.0 - abs(field - 0.1)), 2.5) * 0.5 + pow(max(0.0, 1.0 - abs(field - 0.15)), 8.0) * 0.9;
        // Vigilante palette: molten red (top) -> gunmetal steel (bottom)
        vec3 s0 = vec3(0.0012, 0.0002, 0.0002), a0 = vec3(0.05, 0.003, 0.004), b0 = vec3(0.028, 0.0015, 0.002), c0 = vec3(0.26, 0.028, 0.033);
        vec3 s1 = vec3(0.0006, 0.0006, 0.0008), a1c = vec3(0.035, 0.036, 0.042), b1 = vec3(0.018, 0.018, 0.022), c1 = vec3(0.34, 0.35, 0.40);
        float t = smoothstep(0.0, 1.0, scroll);
        vec3 col = mix(s0, s1, t);
        col = mix(col, mix(b0, b1, t), smoothstep(-0.6, 0.2, field));
        col = mix(col, mix(a0, a1c, t), smoothstep(0.0, 0.8, field));
        col += mix(c0, c1, t) * crest * 1.4;
        col *= 1.0 - dot(uv, uv) * 0.12;
        gl_FragColor = vec4(col, 1.0);
      }`
  }));
  bg.position.set(0, 0, -8); bg.renderOrder = -10; camera.add(bg);

  // chiaroscuro lighting
  fgScene.add(new AmbientLight('#ffffff', 0.1));
  const key = new SpotLight('#ffffff', 18.0); key.position.set(4, 6, 3); key.angle = Math.PI / 4; key.penumbra = 0.9; key.decay = 0; fgScene.add(key);
  const rim = new DirectionalLight('#ffe3e3', 10.0); rim.position.set(-5, 3, -4); fgScene.add(rim);
  const fill = new DirectionalLight('#fff3e6', 0.8); fill.position.set(-2, -4, 2); fgScene.add(fill);

  // forge sparks
  const sparkCount = reduced ? 0 : (mobile() ? 260 : 450);
  const sparkData = [];
  let sparks = null;
  if (sparkCount) {
    const sc = document.createElement('canvas'); sc.width = sc.height = 16;
    const g = sc.getContext('2d'); const gr = g.createRadialGradient(8, 8, 0, 8, 8, 8);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.85)');
    gr.addColorStop(0.6, 'rgba(255,255,255,0.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 16, 16);
    const geo = new BufferGeometry();
    const pos = new Float32Array(sparkCount * 3), col = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6.5; pos[i * 3 + 1] = (Math.random() - 0.5) * 5.0 - 0.5; pos[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
      if (Math.random() < 0.6) { col[i * 3] = 1.0; col[i * 3 + 1] = 0.12 + Math.random() * 0.15; col[i * 3 + 2] = 0.08 + Math.random() * 0.08; } // Vigilante red-orange
      else { col[i * 3] = 1.0; col[i * 3 + 1] = 0.92 + Math.random() * 0.08; col[i * 3 + 2] = 0.88 + Math.random() * 0.1; }               // hot white
      sparkData.push({ sx: (Math.random() - 0.5) * 0.4, sy: 0.15 + Math.random() * 0.3, sz: (Math.random() - 0.5) * 0.4,
        sway: 0.5 + Math.random() * 1.5, rad: 0.05 + Math.random() * 0.15, ph: Math.random() * Math.PI * 2 });
    }
    geo.setAttribute('position', new BufferAttribute(pos, 3));
    geo.setAttribute('color', new BufferAttribute(col, 3));
    sparks = new Points(geo, new PointsMaterial({ size: 0.025, vertexColors: true, transparent: true, opacity: 0.85,
      blending: AdditiveBlending, depthWrite: false, map: new CanvasTexture(sc) }));
    scene.add(sparks);
  }

  // the mascot, extruded from the logo outline into a thick metal sculpture
  const pivot = new Group(); fgScene.add(pivot);
  let ready = false;
  new SVGLoader().load(root.dataset.svg, (data) => {
    const body = new MeshStandardMaterial({ color: 0x9b1016, roughness: 0.42, metalness: 0.92 });
    const edge = new MeshStandardMaterial({ color: 0x5a0a0e, roughness: 0.35, metalness: 0.95 });
    const letters = new MeshStandardMaterial({ color: 0xd8d8d8, roughness: 0.3, metalness: 0.95 });
    const shapes = [];
    data.paths.forEach((path) => SVGLoader.createShapes(path).forEach((s) => shapes.push(s)));
    let minY = Infinity, maxY = -Infinity;
    const boxes = shapes.map((s) => {
      let a = Infinity, b = -Infinity;
      s.getPoints(4).forEach((p) => { if (p.y < a) a = p.y; if (p.y > b) b = p.y; });
      minY = Math.min(minY, a); maxY = Math.max(maxY, b); return [a, b];
    });
    const H = maxY - minY;
    const model = new Group();
    shapes.forEach((shape, i) => {
      const [a, b] = boxes[i]; const mid = ((a + b) / 2 - minY) / H;
      const isLetter = (b - a) < H * 0.2 && mid > 0.35 && mid < 0.7;
      const geo = new ExtrudeGeometry(shape, { depth: isLetter ? 250 : 200, bevelEnabled: true,
        bevelThickness: isLetter ? 10 : 18, bevelSize: isLetter ? 4 : 10, bevelSegments: 4, curveSegments: 10 });
      if (isLetter) geo.translate(0, 0, -25);
      model.add(new Mesh(geo, isLetter ? [letters, edge] : [body, edge]));
    });
    model.scale.set(1, -1, 1);
    // scale so the largest side is 3.5 units, then recenter inside the pivot
    let box = new Box3().setFromObject(model); const size = box.getSize(new Vector3());
    model.scale.multiplyScalar(2.5 / Math.max(size.x, size.y, size.z));
    model.updateMatrixWorld(true);
    box = new Box3().setFromObject(model);
    model.position.sub(box.getCenter(new Vector3()));
    pivot.add(model);
    pivot.position.y = -0.1;
    ready = true;
    root.classList.add('cine-3d');
  }, undefined, () => root.classList.add('cine-flat'));

  const resize = () => {
    sizes.w = stage.clientWidth; sizes.h = stage.clientHeight;
    camera.aspect = sizes.w / sizes.h; camera.updateProjectionMatrix();
    renderer.setSize(sizes.w, sizes.h, false);
    if (front) front.setSize(sizes.w, sizes.h, false);
    uniforms.uResolution.value.set(sizes.w * renderer.getPixelRatio(), sizes.h * renderer.getPixelRatio());
  };
  window.addEventListener('resize', resize);
  resize();

  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(root);

  const clock = new Clock();
  let cur = progressNow();
  const lookAt = new Vector3();
  const target = new Vector3();

  (function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible) return;
    const p = progressNow();
    cur += (p - cur) * (reduced ? 1 : 0.06);
    mx += (mTx - mx) * 0.05; my += (mTy - my) * 0.05;
    ox += (cx - ox) * 0.2; oy += (cy - oy) * 0.2;
    if (cursorOut) { cursorOut.style.left = ox + 'px'; cursorOut.style.top = oy + 'px'; }

    pivot.rotation.y = mx * 0.25; pivot.rotation.x = my * 0.15;

    if (sparks) {
      const arr = sparks.geometry.attributes.position.array; const t = clock.elapsedTime;
      const vel = Math.abs(p - cur); const speed = 1.0 + vel * 9.0; const turb = vel * 0.8;
      for (let i = 0; i < sparkCount; i++) {
        const k = i * 3, d = sparkData[i];
        arr[k] += d.sx * dt * speed; arr[k + 1] += d.sy * dt * speed; arr[k + 2] += d.sz * dt * speed;
        const sw = d.rad * (1 + turb * 4);
        arr[k] += Math.sin(t * d.sway + d.ph) * sw * dt; arr[k + 2] += Math.cos(t * d.sway + d.ph) * sw * dt;
        if (arr[k + 1] > 3.0 || Math.abs(arr[k]) > 3.5 || Math.abs(arr[k + 2]) > 3.5) {
          arr[k + 1] = -2.5; arr[k] = (Math.random() - 0.5) * 3.0; arr[k + 2] = (Math.random() - 0.5) * 3.0;
        }
      }
      sparks.geometry.attributes.position.needsUpdate = true;
    }

    // camera orbits 360° around the mascot as you scroll
    const phi = cur * Math.PI * 2;
    const y = 0.3 + Math.sin(cur * Math.PI) * 0.7;
    const mid = !mobile() && sizes.w < 1100;
    const radius = (mobile() ? 6.4 : mid ? 5.9 : 5.0) - Math.sin(cur * Math.PI) * 0.5;
    target.set(radius * Math.sin(phi), y, radius * Math.cos(phi));
    camera.position.lerp(target, reduced ? 1 : 0.06);
        // keep the mascot clear of the text the whole way: right side on desktop, upper half on phones
    // the offset is measured along the camera's own left-right axis, so it holds at every angle of the orbit
    const off = mobile() ? 0 : (mid ? 1.15 : 1.3);
    const ang = Math.atan2(camera.position.x, camera.position.z);
    lookAt.set(-Math.cos(ang) * off, mobile() ? -0.9 : -0.15, Math.sin(ang) * off);
    camera.lookAt(lookAt);

    uniforms.uTime.value = clock.elapsedTime;
    uniforms.uMouse.value.set(mx, -my);
    uniforms.uScroll.value = cur;
    updateOverlay(p);   // text follows the real scroll position; the camera glides behind it
    renderer.render(scene, camera);
    if (front) front.render(fgScene, camera);
  })();
}
