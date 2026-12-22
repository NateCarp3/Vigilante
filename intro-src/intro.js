// Vigilante 3D intro: the mascot logo as a solid, spinning 3D badge.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, ExtrudeGeometry,
  AmbientLight, DirectionalLight, PMREMGenerator, PlaneGeometry, MeshBasicMaterial, CanvasTexture,
  SRGBColorSpace, ACESFilmicToneMapping, Box3, Vector3, MathUtils
} from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const root = document.getElementById('intro');
if (root) start();

function start() {
  const html = document.documentElement;
  const canvas = root.querySelector('.intro-canvas');
  const fallback = root.querySelector('.intro-fallback');
  const enterBtns = root.querySelectorAll('[data-intro-enter]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer, raf = 0, exiting = false, exitStart = 0, ready = false;

  const showUI = () => root.classList.add('intro-ready');
  const finish = () => {
    cancelAnimationFrame(raf);
    root.remove();
    html.classList.remove('intro-on');
    if (renderer) { renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); }
    const main = document.getElementById('MainContent');
    if (main) main.focus({ preventScroll: true });
  };
  const exit = () => {
    if (exiting) return;
    exiting = true; exitStart = performance.now();
    root.classList.add('intro-leaving');
    setTimeout(finish, reduced || !ready ? 350 : 900);
  };
  enterBtns.forEach((b) => b.addEventListener('click', exit));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !exiting) exit(); });
  setTimeout(() => { const b = root.querySelector('.intro-enter'); b && b.focus({ preventScroll: true }); }, 50);

  const useFallback = () => { canvas.hidden = true; fallback.hidden = false; root.classList.add('intro-flat'); showUI(); };

  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { useFallback(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.12;
  const camera = new PerspectiveCamera(35, 1, 1, 5000);
  camera.position.set(0, 0, 1600);

  scene.add(new AmbientLight(0xffffff, 0.15));
  const key = new DirectionalLight(0xffffff, 1.4); key.position.set(500, 700, 900); scene.add(key);
  const rim = new DirectionalLight(0xffd6d6, 1.6); rim.position.set(-700, -200, -600); scene.add(rim);

  // soft round shadow under the badge
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const g2 = sc.getContext('2d'); const grad = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,0.55)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
  g2.fillStyle = grad; g2.fillRect(0, 0, 128, 128);
  const shadow = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: new CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; scene.add(shadow);

  const pivot = new Group(); scene.add(pivot);
  let logoH = 1000;

  const fit = () => {
    const w = root.clientWidth, h = root.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    // size so the badge takes ~58% of the height (or ~80% of the width on narrow screens)
    const visH = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const visW = visH * camera.aspect;
    const s = Math.min((visH * 0.56) / logoH, (visW * 0.82) / logoH);
    pivot.userData.base = s;
    pivot.scale.setScalar(s);
    pivot.userData.baseY = visH * 0.07;
    shadow.position.set(0, pivot.userData.baseY - (logoH * s) / 2 - 40, 0);
    shadow.scale.set(logoH * s * 0.9, logoH * s * 0.22, 1);
  };

  const url = root.dataset.svg;
  const timeout = setTimeout(() => { if (!ready) useFallback(); }, 6000);
  new SVGLoader().load(url, (data) => {
    if (root.classList.contains('intro-flat')) return;
    clearTimeout(timeout);
    const front = new MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.3, metalness: 0.35 });
    const side = new MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.22, metalness: 0.7 });
    const letterFront = new MeshStandardMaterial({ color: 0x111111, roughness: 0.18, metalness: 0.5 });
    const badge = new Group();
    const shapes = [];
    data.paths.forEach((path) => SVGLoader.createShapes(path).forEach((shape) => shapes.push(shape)));
    // find the overall size, then treat the short shapes in the middle band as the VIGILANTE letters
    let minY = Infinity, maxY = -Infinity;
    const boxes = shapes.map((sh) => {
      const pts = sh.getPoints(4); let a = Infinity, b = -Infinity;
      pts.forEach((p) => { if (p.y < a) a = p.y; if (p.y > b) b = p.y; });
      if (a < minY) minY = a; if (b > maxY) maxY = b;
      return [a, b];
    });
    const H = maxY - minY;
    shapes.forEach((shape, i) => {
      const [a, b] = boxes[i];
      const mid = ((a + b) / 2 - minY) / H;
      const isLetter = (b - a) < H * 0.2 && mid > 0.35 && mid < 0.7;
      const geo = new ExtrudeGeometry(shape, {
        depth: isLetter ? 105 : 70, bevelEnabled: true, bevelThickness: isLetter ? 7 : 10,
        bevelSize: isLetter ? 3 : 6, bevelSegments: 3, curveSegments: 8
      });
      badge.add(new Mesh(geo, isLetter ? [letterFront, side] : [front, side]));
    });
    badge.scale.y = -1; // SVG y points down
    const box = new Box3().setFromObject(badge); const c = box.getCenter(new Vector3()); const size = box.getSize(new Vector3());
    badge.position.set(-c.x, -c.y, -c.z);
    logoH = Math.max(size.x, size.y);
    pivot.add(badge);
    fit(); ready = true; root.classList.add('intro-3d');
    setTimeout(showUI, reduced ? 0 : 1100);
    loop();
  }, undefined, useFallback);

  window.addEventListener('resize', () => { if (ready) fit(); });

  // follow the pointer / finger
  const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  const onMove = (x, y) => { target.y = (x / window.innerWidth - 0.5) * 0.7; target.x = (y / window.innerHeight - 0.5) * 0.45; };
  window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY));
  window.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) onMove(t.clientX, t.clientY); }, { passive: true });

  const easeOutBack = (t) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  const easeInCubic = (t) => t * t * t;
  const t0 = performance.now();

  function loop() {
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    const t = (now - t0) / 1000;
    const baseY = pivot.userData.baseY || 0;
    cur.x += (target.x - cur.x) * 0.06; cur.y += (target.y - cur.y) * 0.06;

    let spin = 0, zoom = 1, lift = 0;
    if (!reduced) {
      const intro = Math.min(t / 1.5, 1);
      spin = (1 - easeOutBack(intro)) * Math.PI * 2.5;   // spins in 1.25 turns
      zoom = 0.35 + 0.65 * easeOutBack(intro);
      lift = Math.sin(t * 1.6) * 14;                       // idle float
    }
    if (exiting && !reduced) {
      const e = Math.min((now - exitStart) / 800, 1);
      spin -= easeInCubic(e) * Math.PI * 2;
      zoom *= 1 + easeInCubic(e) * 3.5;
    }
    pivot.scale.setScalar((pivot.userData.base || 1) * zoom);
    pivot.position.y = baseY + lift;
    pivot.rotation.set(cur.x + (reduced ? 0 : Math.sin(t * 0.9) * 0.04), cur.y + spin + (reduced ? 0 : Math.sin(t * 0.7) * 0.12), 0);
    shadow.material.opacity = Math.max(0, 1 - lift / 60) * (exiting ? 0.3 : 1);
    renderer.render(scene, camera);
  }
}
