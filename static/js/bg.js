/*
 * Vigilante — the intro's background behind the whole site.
 *
 * The same liquid-metal wave shader as the 3D intro (intro-src/intro.js), recoloured for a white
 * page (the crests become a red halo), plus rising sparks, drawn on one fixed canvas behind every page. Plain WebGL, no
 * libraries. It renders at reduced resolution (it is all soft), caps at 30 fps, pauses while the
 * intro covers the screen or the tab is hidden, and holds still for reduced motion.
 */
(function () {
  var canvas = document.createElement('canvas');
  canvas.className = 'site-bg';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  var gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl) { canvas.remove(); return; }

  var VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';
  var FRAG = [
    'precision highp float;',
    'uniform float uTime; uniform vec2 uResolution; uniform vec2 uMouse;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    // Embers: one per cell at most, drifting up and flickering.
    'float embers(vec2 uv, float scale, float speed, float keep){',
    '  vec2 q = uv * scale; q.y -= uTime * speed;',
    '  vec2 id = floor(q); vec2 f = fract(q) - 0.5;',
    '  float h = hash(id); if (h > keep) return 0.0;',
    '  vec2 at = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;',
    '  at.x += sin(uTime * 0.6 + h * 40.0) * 0.18;',
    '  float d = length(f - at * 0.7);',
    '  float flick = 0.55 + 0.45 * sin(uTime * (2.0 + h * 5.0) + h * 30.0);',
    '  return smoothstep(0.035, 0.0, d) * flick;',
    '}',
    'void main(){',
    '  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;',
    '  float aspect = uResolution.x / uResolution.y;',
    '  float time = uTime * 0.08;',
    // The intro's wave field, at its resting (scroll = 0) state.
    '  float a1 = 0.6, a2 = -0.7, a3 = 1.2; float f1 = 2.4, f2 = 3.2, f3 = 4.0;',
    '  vec2 w = uv;',
    '  w.x += sin(uv.y * 2.5 + time * 0.2) * 0.35;',
    '  w.y += cos(uv.x * 2.5 - time * 0.15) * 0.35;',
    '  w.x += sin(uv.y * 1.2 - time * 0.1) * 0.25;',
    '  w.y += cos(uv.x * 1.2 + time * 0.18) * 0.25;',
    '  w += vec2(uMouse.x * aspect * 0.05, uMouse.y * 0.05);',
    '  float w1 = sin(dot(w, vec2(cos(a1), sin(a1))) * f1 + time);',
    '  float w2 = cos(dot(w, vec2(cos(a2), sin(a2))) * f2 - time * 1.4 + w1 * 0.4);',
    '  float w3 = sin(dot(w, vec2(cos(a3), sin(a3))) * f3 + time * 1.8 + w2 * 0.5);',
    '  float field = w1 * 0.50 + w2 * 0.35 + w3 * 0.15;',
    '  float crest = pow(max(0.0, 1.0 - abs(field - 0.1)), 2.5) * 0.5 + pow(max(0.0, 1.0 - abs(field - 0.15)), 8.0) * 0.9;',
    // On white: a blush where the waves gather, and the crests as a Vigilante-red halo.
    '  float halo = pow(max(0.0, 1.0 - abs(field - 0.1)), 2.5);',
    '  float line = pow(max(0.0, 1.0 - abs(field - 0.15)), 8.0);',
    '  vec3 blush = vec3(1.0, 0.95, 0.95), pink = vec3(1.0, 0.78, 0.80), red = vec3(0.89, 0.14, 0.17);',
    '  vec3 col = vec3(1.0);',
    '  col = mix(col, blush, smoothstep(0.1, 0.9, field) * 0.6);',
    '  col = mix(col, pink, halo * 0.55);',
    '  col = mix(col, red, clamp(line * 0.9, 0.0, 0.85));',
    '  col *= 1.0 - dot(uv, uv) * 0.03;',
    '  float e = embers(uv, 9.0, 0.06, 0.08) + embers(uv + 4.3, 16.0, 0.1, 0.06) * 0.7;',
    '  col = mix(col, vec3(0.9, 0.16, 0.14), clamp(e, 0.0, 1.0) * 0.6);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }
  var prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(prog);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uTime = gl.getUniformLocation(prog, 'uTime');
  var uRes = gl.getUniformLocation(prog, 'uResolution');
  var uMouse = gl.getUniformLocation(prog, 'uMouse');

  var SCALE = 0.6; // backing pixels per CSS pixel
  function resize() {
    var w = Math.max(2, Math.round(window.innerWidth * SCALE));
    var h = Math.max(2, Math.round(window.innerHeight * SCALE));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    }
  }

  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', function (e) {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  var intro = document.getElementById('intro');
  function introCovers() {
    if (!intro) return false;
    var r = intro.getBoundingClientRect();
    return r.bottom >= window.innerHeight; // the intro's stage still fills the screen
  }

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var start = performance.now();
  var last = 0;
  function draw(now) {
    resize();
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    gl.uniform1f(uTime, reduced ? 12.0 : (now - start) / 1000);
    gl.uniform2f(uMouse, mouse.x, -mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || introCovers()) return;
    if (now - last < 33) return; // ~30 fps is plenty for a slow background
    last = now;
    draw(now);
  }
  draw(performance.now());
  if (!reduced) requestAnimationFrame(frame);
  else window.addEventListener('resize', function () { draw(performance.now()); });
})();
