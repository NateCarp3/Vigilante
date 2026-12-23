"use strict";(()=>{var Ke=[{id:"spectrum",name:"Spectrum",about:"A ribbed diffraction foil: rainbow pillars that sweep with the tilt."},{id:"cosmos",name:"Cosmos",about:"A nebula in the film, with star layers floating at different depths."},{id:"radiant",name:"Radiant",about:"A diamond crosshatch; every cell flashes on its own diagonal."},{id:"ice",name:"Cracked Ice",about:"Hard shards, each with its own grating, flashing in and out."},{id:"chrome",name:"Chrome",about:"Liquid mirror metal reflecting the studio's softboxes."},{id:"gold",name:"Gold Leaf",about:"Crinkled warm leaf with hot, broken highlights."},{id:"prism",name:"Prism",about:"Faceted triangles that split the light into separate colours."},{id:"pearl",name:"Pearl",about:"A soft thin film: pastel, angle-led, with fine mica."},{id:"glitter",name:"Glitter",about:"A dense flake bed; each flake glints at its own angle."},{id:"disc",name:"Disc",about:"Circular grooves: the bow-tie rainbow of a compact disc."},{id:"silk",name:"Silk",about:"Slow liquid folds with an oil-film sheen."},{id:"guilloche",name:"Guilloche",about:"Banknote rosette lines, lit like a security hologram."}],te=e=>Ke.findIndex(t=>t.id===e);var D=(e,t,i)=>{let r={radius:t,thickness:i};switch(e){case"membership":return{...r,width:1,height:.63};case"ticket":return{...r,width:1,height:.44,notch:{x:.24,radius:.026}};case"badge":return{...r,width:.72,height:1,slot:{y:.445,width:.13,height:.03}};default:return{...r,width:5/7,height:1}}},de=(e,t)=>{let i=D(e,0,0),r=D(t,0,0);return i.width===r.width&&i.height===r.height&&!i.notch==!r.notch&&!i.slot==!r.slot};var B=(e,t,i,r,o,a=!1)=>{let s=r-t,l=o-i,f=Math.hypot(s,l)||1,c=l/f,h=-s/f;for(let u=a?1:0;u<6;u++){let m=u/6;e.push({x:t+s*m,y:i+l*m,nx:c,ny:h})}},Z=(e,t,i,r,o)=>{for(let a=0;a<14;a++){let n=o+a/14*(Math.PI/2),s=Math.cos(n),l=Math.sin(n);e.push({x:t+s*r,y:i+l*r,nx:s,ny:l})}},ge=(e,t,i,r,o)=>{for(let n=0;n<=28;n++){let s=o-n/28*Math.PI,l=Math.cos(s),f=Math.sin(s);e.push({x:t+l*r,y:i+f*r,nx:-l,ny:-f,bite:{cx:t,cy:i,r,side:Math.sign(i)}})}},Ve=e=>{let t=e.width/2,i=e.height/2,r=Math.min(e.radius,t,i),o=[],a=e.notch;return a?(B(o,-t+r,-i,a.x-a.radius,-i),ge(o,a.x,-i,a.radius,Math.PI),B(o,a.x+a.radius,-i,t-r,-i,!0)):B(o,-t+r,-i,t-r,-i),Z(o,t-r,-i+r,r,-Math.PI/2),B(o,t,-i+r,t,i-r),Z(o,t-r,i-r,r,0),a?(B(o,t-r,i,a.x+a.radius,i),ge(o,a.x,i,a.radius,0),B(o,a.x-a.radius,i,-t+r,i,!0)):B(o,t-r,i,-t+r,i),Z(o,-t+r,i-r,r,Math.PI/2),B(o,-t,i-r,-t,-i+r),Z(o,-t+r,-i+r,r,Math.PI),o},qe=e=>{let t=e.width/2,i=e.height/2,r=[],o=14,a=(n,s)=>{for(let l=0;l<=o;l++){let f=s-l/o*Math.PI,c=Math.cos(f),h=Math.sin(f);r.push({x:n+c*i,y:e.y+h*i,nx:-c,ny:-h})}};return a(t-i,Math.PI/2),a(-t+i,-Math.PI/2),r},re=(e,t)=>{let i=e.x-e.nx*t,r=e.y-e.ny*t;if(!e.bite||t<=0)return{x:i,y:r};let{cx:o,cy:a,r:n,side:s}=e.bite,l=a-s*t;if(s>0?r<l:r>l)return{x:i,y:r};let f=Math.sqrt(Math.max(0,(n+t)**2-t*t));return{x:o+Math.sign(e.x-o)*f,y:l}},pe=(e,t)=>e.map(i=>({...re(i,t),nx:i.nx,ny:i.ny})),J=(e,t,i)=>(t.x-e.x)*(i.y-e.y)-(t.y-e.y)*(i.x-e.x),Ye=e=>{let t=e.map((a,n)=>n),i=[],r=e.length*e.length,o=1e-12;for(;t.length>3&&r-- >0;){let a=!1;for(let n=0;n<t.length;n++){let s=t[(n+t.length-1)%t.length],l=t[n],f=t[(n+1)%t.length],c=e[s],h=e[l],u=e[f],m=J(c,h,u);if(Math.abs(m)<=o&&(h.x-c.x)*(u.x-h.x)+(h.y-c.y)*(u.y-h.y)>=0){t.splice(n,1),a=!0;break}if(m<=o)continue;let p=!1;for(let d of t){if(d===s||d===l||d===f)continue;let g=e[d],v=x=>Math.abs(g.x-x.x)<1e-7&&Math.abs(g.y-x.y)<1e-7;if(!(v(c)||v(h)||v(u))&&J(c,h,g)>o&&J(h,u,g)>o&&J(u,c,g)>o){p=!0;break}}if(!p){i.push(s,l,f),t.splice(n,1),a=!0;break}}if(!a)break}return t.length===3&&i.push(t[0],t[1],t[2]),i},je=(e,t)=>{let i=0;t.forEach((n,s)=>{n.y>t[i].y&&(i=s)});let r=0,o=1/0;e.forEach((n,s)=>{if(n.y<t[i].y)return;let l=Math.hypot(n.x-t[i].x,n.y-t[i].y);l<o&&(o=l,r=s)});let a=[...t.slice(i),...t.slice(0,i)];return[...e.slice(0,r+1),...a,a[0],e[r],...e.slice(r+1)]};var oe=[{inset:1,depth:0,out:0},{inset:.62,depth:.1,out:.42},{inset:.26,depth:.42,out:.8},{inset:0,depth:1,out:1}],be=e=>{let t=e.thickness/2,i=Math.min(e.thickness*.9,t*.92,e.radius*.8),r=Ve(e),o=e.slot?qe(e.slot):null,a=o?[r,o]:[r],n=[],s={front:[],back:[],edge:[]},l=0,f=(b,y,w,M,C,k,U,T)=>(n.push(b,y,w,M,C,k,U,T),l++),c=b=>b/e.width+.5,h=b=>.5-b/e.width,u=b=>b/e.height+.5,m=pe(r,i),p=o?je(m,pe(o,i)):m,d=Ye(p),g=l;for(let b of p)f(b.x,b.y,t,0,0,1,c(b.x),u(b.y));for(let b of d)s.front.push(g+b);let v=l;for(let b of p)f(b.x,b.y,-t,0,0,-1,h(b.x),u(b.y));for(let b=0;b<d.length;b+=3)s.back.push(v+d[b],v+d[b+2],v+d[b+1]);let x=(b,y,w,M,C)=>{for(let k=0;k<w;k++){let U=(k+1)%w,T=[b+k,b+U,y+U,y+k];C?M.push(T[0],T[2],T[1],T[0],T[3],T[2]):M.push(T[0],T[1],T[2],T[0],T[2],T[3])}};for(let b of a){let y=b.length,w=b===o,M=[],C=[];for(let T of oe){let P=l;M.push(P);for(let F of b){let{x:z,y:X}=re(F,i*T.inset),G=Math.hypot(T.out,1-T.out)||1;f(z,X,t-i*T.depth,F.nx*T.out/G,F.ny*T.out/G,(1-T.out)/G,c(z),u(X))}}for(let T of oe){let P=l;C.push(P);for(let F of b){let{x:z,y:X}=re(F,i*T.inset),G=Math.hypot(T.out,1-T.out)||1;f(z,X,-t+i*T.depth,F.nx*T.out/G,F.ny*T.out/G,-(1-T.out)/G,h(z),u(X))}}for(let T=0;T<oe.length-1;T++)x(M[T],M[T+1],y,s.front,w),x(C[T],C[T+1],y,s.back,!w);let k=l;for(let T of b)f(T.x,T.y,t-i,T.nx,T.ny,0,0,1);let U=l;for(let T of b)f(T.x,T.y,-t+i,T.nx,T.ny,0,0,0);x(U,k,y,s.edge,w)}let S=new Uint32Array(s.front.length+s.back.length+s.edge.length);return S.set(s.front,0),S.set(s.back,s.front.length),S.set(s.edge,s.front.length+s.back.length),{vertices:new Float32Array(n),indices:S,ranges:{front:{first:0,count:s.front.length},back:{first:s.front.length,count:s.back.length},edge:{first:s.front.length+s.back.length,count:s.edge.length}}}};var ie=`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aUv;
uniform mat3 uRot;
uniform vec3 uOffset;
uniform float uScale;
uniform vec2 uFocal;
uniform float uCam;
out vec3 vP;
out vec3 vN;
out vec2 vUv;
out vec3 vLocal;
void main() {
  vec3 world = uRot * (aPos * uScale) + uOffset;
  vP = world;
  vN = uRot * aNormal;
  vUv = aUv;
  vLocal = aPos;
  float vz = world.z - uCam;
  const float n = 0.5;
  float f = uCam + 3.0;
  gl_Position = vec4(world.x * uFocal.x, world.y * uFocal.y,
    -(f + n) / (f - n) * vz - 2.0 * f * n / (f - n), -vz);
}`,Qe=`
uvec3 pcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 hash3(vec2 p) {
  ivec2 i = ivec2(floor(p));
  return vec3(pcg3(uvec3(uint(i.x + 40000), uint(i.y + 40000), 7u))) / 4294967295.0;
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash3(i).x;
  float b = hash3(i + vec2(1.0, 0.0)).x;
  float c = hash3(i + vec2(0.0, 1.0)).x;
  float d = hash3(i + vec2(1.0, 1.0)).x;
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p = mat2(1.62, 1.18, -1.18, 1.62) * p + 11.3;
    a *= 0.5;
  }
  return s;
}
`,ve=`#version 300 es
precision highp float;
precision highp int;
in vec3 vP;
in vec3 vN;
in vec2 vUv;
in vec3 vLocal;
out vec4 outColor;

uniform sampler2D uAlbA, uMapA, uAlbB, uMapB;
uniform float uSheetMix;   // 0 = A, 1 = B
uniform int uFoilA, uFoilB;
uniform float uFoilMix;
uniform int uPart;         // 0 front, 1 back, 2 edge
uniform mat3 uRot;
uniform float uCam;
uniform vec2 uCardSize;    // width, height (long edge = 1)
uniform vec2 uTexel;       // one map texel in uv
uniform vec2 uKey;         // the key light on the plane z = 1
uniform vec3 uKeyColor;
uniform vec3 uFoilTint;
uniform vec3 uEdgeColor;
uniform float uFoilGain, uFoilScale, uHue, uChroma, uSparkle, uArtFoil, uFrameFoil;
uniform float uGlare, uSoft, uAmbient, uRelief, uMotion;
${Qe}
const float TAU = 6.2831853;
const float BOW = 0.3;

// \u2500\u2500 Light \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

float softbox(vec2 q, vec2 c, vec2 hs, float s) {
  // A rounded box: its soft edge has no corners to read as a diamond.
  vec2 d = abs(q - c) - hs;
  float sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  return smoothstep(s, -s * 0.6, sd);
}

/** The studio, as seen in a reflection: a dim room and four softboxes. */
vec3 studio(vec3 r, float rough) {
  float up = r.y * 0.5 + 0.5;
  vec3 c = mix(vec3(0.012, 0.013, 0.022), vec3(0.11, 0.12, 0.155), smoothstep(0.1, 1.0, up));
  if (r.z > 0.02) {
    vec2 q = r.xy / r.z;
    float s = 0.012 + rough * 0.42;
    // The key is a wide, soft pool rather than a box: a hot softbox read as
    // a white rectangle mirrored in the middle of the card (owner,
    // 2026-11-15). About the same light, with no shape to it. The strips
    // only come round at a real tilt, as long streaks.
    vec2 kd = (q - uKey) / (0.3 + rough * 0.35);
    c += uKeyColor * 0.55 * exp(-dot(kd, kd));
    c += vec3(1.0, 0.9, 0.8) * 0.9 * softbox(q, vec2(-0.82, 0.25), vec2(0.07, 0.8), s);
    c += vec3(0.68, 0.8, 1.0) * 0.8 * softbox(q, vec2(0.86, -0.1), vec2(0.09, 0.75), s);
    c += vec3(0.9) * 0.4 * softbox(q, vec2(0.0, 1.05), vec2(1.1, 0.07), s);
  }
  return c;
}

// \u2500\u2500 Colour from physics \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

float bump(float x, float c, float w) {
  float t = (x - c) / w;
  return exp(-t * t);
}
/** A wavelength in nm \u2192 linear RGB (zero outside the visible range). */
vec3 spectral(float nm) {
  return vec3(
    bump(nm, 608.0, 52.0) + 0.3 * bump(nm, 442.0, 22.0),
    bump(nm, 536.0, 44.0),
    bump(nm, 456.0, 34.0)
  );
}
/** One grating lit by one light. hv: half vector in the tangent frame. */
vec3 grating(vec2 hv, vec2 dir, float pitch, float sharp) {
  float u = abs(dot(hv, dir)) * pitch;
  float across = dot(hv, vec2(-dir.y, dir.x));
  float lobe = exp(-across * across * sharp);
  return (spectral(u) + 0.55 * spectral(u * 0.5) + 0.3 * spectral(u / 3.0)) * lobe;
}
/** Thin-film interference for a film nm thick: soft, pastel, angle-led. */
vec3 film(float nm) {
  vec3 phase = TAU * 2.0 * nm / vec3(640.0, 535.0, 455.0);
  return 0.5 - 0.5 * cos(phase);
}

// \u2500\u2500 Shared per-fragment state \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

vec2 gP;      // card plane, long edge = 1, scaled by uFoilScale
vec2 gTl;     // reflection in the card's tangent frame
vec3 gR;      // world reflection
vec3 gT, gB;  // tangent frame
float gNoV;
vec2 gKeyT;   // the key light's direction in the tangent frame
vec2 gFill1, gFill2;

vec2 toTangent(vec3 d) { return vec2(dot(d, gT), dot(d, gB)); }

/** A grating under the whole rig. */
vec3 rig(vec2 tl, vec2 dir, float pitch, float sharp) {
  vec3 c = grating((tl - gKeyT) * 0.5, dir, pitch, sharp)
    + grating((tl - gFill1) * 0.5, dir, pitch, sharp) * 0.34
    + grating((tl - gFill2) * 0.5, dir, pitch, sharp) * 0.3;
  // Overlapping orders wash to white; real foil stays a clean saturated band.
  return max(c - vec3(min(c.r, min(c.g, c.b))) * 0.72, vec3(0.0));
}

/** The flake bed at one scale. */
vec3 flakeLayer(vec2 p, float scale, float spread, float sharp, float keep) {
  vec2 q = p * scale;
  float aa = max(fwidth(q.x), 0.001);
  vec2 cell = floor(q);
  vec3 r = hash3(cell);
  if (r.x > keep) return vec3(0.0);
  vec3 r2 = hash3(cell + 91.7);
  vec2 f = fract(q) - 0.5 - (r2.xy - 0.5) * 0.55;
  float size = mix(0.2, 0.42, r2.z);
  float core = smoothstep(size + aa, size - aa, length(f));
  if (core <= 0.0) return vec3(0.0);
  vec2 n = (vec2(r.y, r.z) - 0.5) * spread;
  vec2 a = gTl - n * 2.0;
  float lit = exp(-dot(a - gKeyT, a - gKeyT) * sharp)
    + 0.45 * exp(-dot(a - gFill1, a - gFill1) * sharp)
    + 0.4 * exp(-dot(a - gFill2, a - gFill2) * sharp);
  vec3 tint = mix(vec3(1.0), spectral(410.0 + 280.0 * r2.x) * 1.6, 0.72);
  return tint * core * lit;
}

vec3 flakes(float density) {
  vec2 p = gP * uFoilScale;
  return flakeLayer(p, 150.0, 1.5, 34.0, density) * 2.6
    + flakeLayer(p + 3.7, 330.0, 1.7, 26.0, density) * 1.7;
}

// \u2500\u2500 The foils \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

vec3 foilSpectrum() {
  float w = noise(gP * vec2(1.5, 2.2) + 7.0) * 0.7 + noise(gP * vec2(3.1, 4.4) + 3.0) * 0.3;
  vec2 dir = normalize(vec2(1.0, 0.2));
  vec2 t = gTl + (w - 0.5) * vec2(0.32, 0.12);
  float along = dot(gP, dir);
  float ribs = sin(along * 330.0);
  t += dir * ribs * 0.012;
  vec3 c = rig(t, dir, 3000.0, 2.4);
  float pillars = 0.2 + 0.8 * pow(0.5 + 0.5 * cos(TAU * (along * 3.2 + t.x * 1.15)), 2.2);
  return c * pillars * (0.82 + 0.18 * ribs) * 1.9 + studio(gR, 0.3) * 0.06;
}

float stars(vec2 p, float scale, float keep) {
  vec2 q = p * scale;
  float aa = max(fwidth(q.x), 0.001);
  vec3 r = hash3(floor(q));
  if (r.x > keep) return 0.0;
  vec3 r2 = hash3(floor(q) + 13.1);
  vec2 f = fract(q) - 0.5 - (r2.xy - 0.5) * 0.7;
  float d = length(f);
  float core = smoothstep(0.1 + aa, 0.02, d) * (0.3 + r.y * 0.9);
  float glint = exp(-dot(gTl - (r2.yz - 0.5) * 1.5, gTl - (r2.yz - 0.5) * 1.5) * 9.0);
  return core * (0.25 + 3.2 * glint);
}

vec3 foilCosmos() {
  vec2 q = gP * 1.8 + gTl * 0.09;
  float warp = fbm(q * 1.5 + 3.0);
  float n = fbm(q + warp * 1.45);
  float n2 = fbm(q * 2.4 + 21.0 + warp);
  float cloud = smoothstep(0.32, 0.78, n);
  float angle = dot(gTl - gKeyT * 0.5, vec2(0.75, 0.55));
  vec3 neb = film(300.0 + 720.0 * n + 560.0 * angle);
  vec3 deep = vec3(0.012, 0.012, 0.04);
  vec3 c = deep + neb * neb * cloud * (0.3 + 1.5 * n2) * 1.35;
  c += rig(gTl + (n - 0.5) * 0.5, normalize(vec2(0.6, 0.8)), 2500.0, 1.5) * cloud * 0.42;
  c += vec3(0.9, 0.95, 1.0) * stars(gP + gTl * 0.022, 42.0, 0.3);
  c += vec3(1.0, 0.93, 0.85) * stars(gP + gTl * 0.05 + 4.0, 76.0, 0.26) * 0.8;
  c += vec3(0.82, 0.9, 1.0) * stars(gP + gTl * 0.1 + 9.0, 130.0, 0.2) * 0.5;
  return c;
}

vec3 foilRadiant() {
  const float C = 0.7071068;
  vec2 q = mat2(C, C, -C, C) * gP * 34.0;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float odd = mod(id.x + id.y, 2.0);
  vec2 dir = odd < 0.5 ? vec2(C, C) : vec2(-C, C);
  // Each diamond is a shallow pyramid: four facets.
  vec2 facet = (abs(f.x) > abs(f.y) ? vec2(sign(f.x), 0.0) : vec2(0.0, sign(f.y))) * 0.09;
  facet = mat2(C, -C, C, C) * facet;
  float w = fbm(gP * 1.6 + 3.0);
  vec2 t = gTl - facet + (w - 0.5) * 0.28;
  vec3 c = rig(t, dir, 2600.0, 3.2) * 1.9;
  float web = smoothstep(0.5, 0.44, max(abs(f.x), abs(f.y)));
  float streak = pow(max(0.0, 1.0 - abs(dot(t - gKeyT, dir)) * 2.2), 5.0);
  c += vec3(1.0, 0.97, 0.92) * streak * 0.55 * web;
  return c * (0.42 + 0.58 * web) + studio(gR, 0.5) * 0.16;
}

void voronoi(vec2 p, out vec2 cell, out float edge) {
  vec2 n = floor(p);
  vec2 f = p - n;
  float best = 9.0;
  vec2 bestV = vec2(0.0);
  vec2 bestCell = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 v = g + hash3(n + g).xy - f;
      float d = dot(v, v);
      if (d < best) {
        best = d;
        bestV = v;
        bestCell = n + g;
      }
    }
  }
  float e = 9.0;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 v = g + hash3(n + g).xy - f;
      vec2 diff = v - bestV;
      if (dot(diff, diff) > 1e-5) e = min(e, dot(0.5 * (bestV + v), normalize(diff)));
    }
  }
  cell = bestCell;
  edge = e;
}

vec3 foilIce() {
  vec2 warp = (vec2(noise(gP * 5.0), noise(gP * 5.0 + 17.0)) - 0.5) * 0.09;
  vec2 cell;
  float edge;
  voronoi((gP + warp) * 13.0, cell, edge);
  vec3 r = hash3(cell + 4.0);
  float a = r.x * TAU;
  vec2 dir = vec2(cos(a), sin(a));
  vec2 n = (r.yz - 0.5) * 1.1;
  // Inside a shard the angle drifts a little, as a broken plane would.
  float grain = fbm(gP * 26.0 + r.xy * 40.0);
  vec2 t = gTl - n + (grain - 0.5) * 0.16;
  vec3 c = rig(t, dir, 2300.0, 7.0) * 1.2;
  c = mix(c, vec3(dot(c, vec3(0.33))) * vec3(0.8, 0.92, 1.0), 0.4);
  float flash = exp(-dot(t - gKeyT, t - gKeyT) * 34.0) * (0.45 + 1.1 * grain);
  c += mix(vec3(0.86, 0.94, 1.0), film(320.0 + 900.0 * r.x), 0.55) * flash * 1.9;
  float crack = smoothstep(0.03, 0.0, edge);
  return c * (1.0 - crack * 0.6) + studio(gR, 0.3) * (0.05 + 0.7 * crack);
}

vec3 foilChrome() {
  vec2 p = gP * 2.2;
  const float e = 0.02;
  float h0 = fbm(p);
  vec2 g = vec2(fbm(p + vec2(e, 0.0)) - h0, fbm(p + vec2(0.0, e)) - h0) / e;
  float brush = noise(gP * vec2(5.0, 620.0)) - 0.5;
  vec3 n = normalize(cross(gT, gB) + (gT * g.x + gB * g.y) * 0.05 + gT * brush * 0.012);
  vec3 v = normalize(vec3(0.0, 0.0, uCam) - vP);
  vec3 r = reflect(-v, n);
  float soft = uSoft * 0.42;
  vec3 s = vec3(0.012, 0.0, -0.012);
  vec3 c = vec3(
    studio(normalize(r + vec3(s.x, s.x, 0.0)), soft).r,
    studio(r, soft).g,
    studio(normalize(r + vec3(s.z, s.z, 0.0)), soft).b
  );
  vec3 horizon = vec3(0.1, 0.11, 0.16) * smoothstep(0.018, 0.0, abs(r.y + 0.08));
  // Mirror metal sees the key at full power: hold it just past white.
  c = c / (1.0 + c * 0.32);
  return (c + horizon) * vec3(0.96, 0.97, 1.0) * 1.3 + film(280.0 + 420.0 * dot(r.xy, vec2(0.7, 0.7))) * 0.07;
}

vec3 foilGold() {
  vec2 p = gP * 11.0;
  const float e = 0.03;
  float h = abs(fbm(p) - 0.5);
  vec2 g = vec2(abs(fbm(p + vec2(e, 0.0)) - 0.5) - h, abs(fbm(p + vec2(0.0, e)) - 0.5) - h) / e;
  float seam = smoothstep(0.04, 0.0, h);
  vec3 n = normalize(cross(gT, gB) + (gT * g.x + gB * g.y) * 0.1);
  vec3 v = normalize(vec3(0.0, 0.0, uCam) - vP);
  vec3 r = reflect(-v, n);
  vec3 env = studio(r, 0.1 + uSoft * 0.42);
  float micro = 0.72 + 0.56 * noise(gP * 170.0);
  // Leaf catches the key hard, but must not burn out into plain white.
  env = env / (1.0 + env * 0.45);
  vec3 c = env * micro * 1.5 + vec3(0.13, 0.115, 0.095);
  c *= 1.0 - seam * 0.3;
  c += rig(toTangent(r), normalize(vec2(1.0, 0.45)), 2500.0, 3.0) * 0.14;
  return c;
}

vec3 foilPrism() {
  // Equilateral triangles.
  const float K = 0.8660254;
  vec2 q = gP * 12.0;
  vec2 s = vec2(q.x - q.y / (2.0 * K), q.y / K);
  vec2 id = floor(s);
  vec2 f = s - id;
  float up = step(f.x + f.y, 1.0);
  vec3 r = hash3(id * 2.0 + up);
  float a = r.x * TAU;
  vec2 dir = vec2(cos(a), sin(a));
  vec2 n = (r.yz - 0.5) * 0.72;
  vec2 t = gTl - n;
  // Dispersion: each channel leaves the facet at a slightly different angle.
  vec3 c = vec3(
    rig(t + dir * 0.03, dir, 1900.0, 1.2).r,
    rig(t, dir, 1900.0, 1.2).g,
    rig(t - dir * 0.03, dir, 1900.0, 1.2).b
  ) * 2.3;
  float flash = exp(-dot(t - gKeyT, t - gKeyT) * 8.0);
  vec3 tl = vec3(f.x, f.y, 1.0 - f.x - f.y);
  float e = min(abs(tl.x), min(abs(tl.y), abs(tl.z)));
  float line = smoothstep(0.0, 0.035, e);
  c += vec3(1.0) * flash * 1.5;
  return c * (0.55 + 0.45 * line) + studio(gR, 0.35) * 0.14 + vec3(0.8, 0.86, 1.0) * (1.0 - line) * 0.1;
}

vec3 foilPearl() {
  float w = fbm(gP * 2.1 + 5.0);
  float graze = 1.0 - gNoV;
  float thick = 330.0 + 240.0 * w + 620.0 * graze + 300.0 * dot(gTl, vec2(0.6, 0.4));
  vec3 f = film(thick);
  vec3 soft = mix(vec3(dot(f, vec3(0.33))), f, 0.72);
  float mica = noise(gP * 300.0);
  float sheen = exp(-dot(gTl - gKeyT, gTl - gKeyT) * 1.3);
  return soft * (0.42 + 0.95 * sheen) * (0.9 + 0.2 * mica) + vec3(1.0, 0.98, 0.96) * sheen * 0.32;
}

vec3 foilGlitter() {
  vec2 p = gP;
  vec3 c = flakeLayer(p, 110.0, 2.2, 17.0, 0.95) * 4.2
    + flakeLayer(p + 2.3, 190.0, 2.4, 15.0, 0.95) * 3.4
    + flakeLayer(p + 5.1, 340.0, 2.6, 13.0, 0.95) * 2.6;
  float w = fbm(gP * 2.0);
  c += rig(gTl + (w - 0.5) * 0.45, normalize(vec2(0.5, 0.86)), 2400.0, 1.1) * 0.26;
  return c + studio(gR, 0.7) * 0.2;
}

vec3 foilDisc() {
  vec2 d = gP;
  float len = length(d) + 1e-4;
  vec2 dir = d / len;
  float rings = sin(len * 760.0);
  vec2 t = gTl + dir * rings * 0.006;
  vec3 c = rig(t, dir, 3600.0, 16.0) * 2.5;
  // The bow-tie: the white streak through the centre.
  float streak = exp(-pow(dot(t - gKeyT, vec2(-dir.y, dir.x)), 2.0) * 70.0)
    * exp(-dot(t - gKeyT, t - gKeyT) * 0.9);
  c += vec3(1.0, 0.98, 0.95) * streak * 1.3;
  float track = 0.86 + 0.14 * sin(len * 62.0);
  return c * track + studio(gR, 0.55) * 0.2;
}

vec3 foilSilk() {
  vec2 q = gP * 2.3;
  float wa = fbm(q + 3.0);
  float wb = fbm(q * 1.2 + 11.0);
  vec2 warp = q + vec2(wa, wb) * 2.1;
  float fold = sin(warp.x * 3.1 + warp.y * 1.8);
  float fold2 = cos(warp.x * 1.4 - warp.y * 2.7);
  vec2 tilt = vec2(fold, fold2) * 0.34;
  vec2 t = gTl + tilt;
  float along = dot(t, vec2(0.8, 0.6));
  vec3 f = film(360.0 + 520.0 * along + 200.0 * wa);
  float lit = exp(-dot(t - gKeyT, t - gKeyT) * 0.9);
  vec3 c = f * f * (0.3 + 1.7 * lit) * 1.3;
  c += vec3(1.0, 0.96, 1.0) * pow(lit, 8.0) * 1.0;
  return c + studio(gR, 0.6) * 0.14;
}

vec3 foilGuilloche() {
  vec2 d = gP;
  float r = length(d);
  float th = atan(d.y, d.x);
  float a = sin(r * 92.0 + 4.0 * sin(th * 12.0 + r * 8.0));
  float b = sin(r * 92.0 - 4.0 * sin(th * 12.0 - r * 8.0));
  float aa = max(fwidth(r) * 92.0, 0.01);
  float line = max(smoothstep(0.14 + aa, 0.0, abs(a)), smoothstep(0.14 + aa, 0.0, abs(b)));
  vec2 dir = normalize(vec2(cos(th * 3.0), sin(th * 3.0)) + vec2(0.001));
  vec3 c = rig(gTl + dir * 0.05 * a, dir, 2800.0, 1.0) * 2.5;
  return c * (0.14 + 0.86 * line) + studio(gR, 0.45) * (0.08 + 0.24 * line);
}

vec3 foilById(int id) {
  if (id == 0) return foilSpectrum();
  if (id == 1) return foilCosmos();
  if (id == 2) return foilRadiant();
  if (id == 3) return foilIce();
  if (id == 4) return foilChrome();
  if (id == 5) return foilGold();
  if (id == 6) return foilPrism();
  if (id == 7) return foilPearl();
  if (id == 8) return foilGlitter();
  if (id == 9) return foilDisc();
  if (id == 10) return foilSilk();
  return foilGuilloche();
}

vec3 hueChroma(vec3 c) {
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (uHue != 0.0) {
    // Rotate around the grey axis.
    float a = uHue;
    vec3 k = vec3(0.57735);
    c = c * cos(a) + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - cos(a));
    c = max(c, vec3(0.0));
  }
  return max(mix(vec3(lum), c, uChroma), vec3(0.0));
}

// \u2500\u2500 Materials \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

/** Height of the embossing at uv: the drawn map, plus a little from the art. */
float heightAt(sampler2D maps, sampler2D alb, vec2 uv) {
  float drawn = textureLod(maps, uv, 1.1).g;
  vec3 art = textureLod(alb, uv, 3.2).rgb;
  return drawn + dot(art, vec3(0.33)) * 0.22;
}

vec3 shadeFace(sampler2D alb, sampler2D maps, vec3 n0, vec3 v, vec3 foilColor, out vec3 nOut) {
  vec3 albedo = texture(alb, vUv).rgb;
  vec4 m = texture(maps, vUv);
  float h0 = heightAt(maps, alb, vUv);
  float hx = heightAt(maps, alb, vUv + vec2(uTexel.x * 2.0, 0.0));
  float hy = heightAt(maps, alb, vUv + vec2(0.0, uTexel.y * 2.0));
  float side = uPart == 1 ? -1.0 : 1.0;
  vec2 grad = vec2(hx - h0, hy - h0) * uRelief * 0.8;
  vec3 n = normalize(n0 - gT * grad.x - gB * grad.y);
  nOut = n;

  float bare = m.r * uFrameFoil;
  float through = m.b * uArtFoil;

  vec3 r = reflect(-v, n);
  float noV = max(dot(n, v), 0.0);
  float keyLit = max(dot(n, normalize(vec3(uKey, 1.0))), 0.0);
  float hemi = 0.5 + 0.5 * n.y;

  // The print: lit paper, dimmed where metal replaces it.
  float metal = clamp(bare * 0.88 + through * 0.26, 0.0, 0.92);
  vec3 diffuse = albedo * (uAmbient * (0.82 + 0.18 * hemi) + 0.22 * keyLit * uKeyColor);
  vec3 c = diffuse * (1.0 - metal);

  // Bare foil takes the hue of what's painted there, never its darkness.
  float top = max(albedo.r, max(albedo.g, albedo.b));
  vec3 hueOf = albedo / max(top, 0.05);
  vec3 stamped = mix(vec3(1.0), hueOf, smoothstep(0.08, 0.5, top) * 0.82);
  // Metal never goes fully dark: a silver floor under the colour.
  c += (foilColor + vec3(0.075) + studio(r, 0.8) * 0.07) * stamped * bare;
  // Through ink: dark ink stops the foil, light ink lets it past, and the
  // art's own colour survives at the highlights (the classic dodge look).
  float lum = dot(albedo, vec3(0.2126, 0.7152, 0.0722));
  vec3 ink = pow(albedo, vec3(0.8)) * 1.25;
  c += foilColor * ink * through;
  c += albedo * dot(foilColor, vec3(0.33)) * through * (0.2 + lum * 0.6);

  // Clear coat.
  float fres = 0.96 * pow(1.0 - noV, 5.0);
  vec3 coat = studio(r, 0.02 + uSoft * 0.25);
  // Over black ink a wide coat reads as grey fog: there it stays a small,
  // defined reflection, and leans on the lit print everywhere else.
  float coatGain = uGlare * (fres + 0.075 * mix(0.2, 1.0, smoothstep(0.0, 0.5, lum + bare)));
  c += coat * coatGain;
  return c;
}

void main() {
  vec3 v = normalize(vec3(0.0, 0.0, uCam) - vP);
  // No card is dead flat: a slight bow spreads the reflection across the face,
  // so a glare and a rainbow fit on it instead of filling or missing it.
  vec3 n0 = normalize(vN);
  gT = uRot * vec3(uPart == 1 ? -1.0 : 1.0, 0.0, 0.0);
  gB = uRot * vec3(0.0, 1.0, 0.0);

  if (uPart == 2) {
    // The side wall: a laminate \u2014 sheet, core, sheet.
    vec3 r = reflect(-v, n0);
    float band = abs(vUv.y - 0.5) * 2.0;
    float sheet = smoothstep(0.42, 0.56, band);
    vec3 paper = mix(uEdgeColor, vec3(1.0), 0.28);
    vec3 base = mix(uEdgeColor, paper, sheet);
    float noV = max(dot(n0, v), 0.0);
    vec3 c = base * (0.32 * uAmbient + 0.3 * max(dot(n0, normalize(vec3(uKey, 1.0))), 0.0));
    c += studio(r, 0.3) * (0.35 + 0.65 * pow(1.0 - noV, 3.0));
    c += film(380.0 + 500.0 * noV) * 0.09;
    outColor = vec4(c, 1.0);
    return;
  }

  vec2 local = vLocal.xy;
  n0 = normalize(n0 + (gT * (uPart == 1 ? -local.x : local.x) + gB * local.y) * BOW);
  gP = (uPart == 1 ? vec2(-local.x, local.y) : local) / uFoilScale;

  // Everything the foils read is derived from the (embossed) normal.
  vec3 keyDir = normalize(vec3(uKey, 1.0));
  gKeyT = toTangent(keyDir);
  gFill1 = toTangent(normalize(vec3(-0.62, 0.42, 1.0)));
  gFill2 = toTangent(normalize(vec3(0.68, -0.34, 1.0)));

  // First the emboss for the foil too \u2014 from the sheet shown most.
  float hA = textureLod(uMapB, vUv, 1.1).g;
  float hxB = textureLod(uMapB, vUv + vec2(uTexel.x * 2.0, 0.0), 1.1).g;
  float hyB = textureLod(uMapB, vUv + vec2(0.0, uTexel.y * 2.0), 1.1).g;
  vec3 nFoil = normalize(n0 - (gT * (hxB - hA) + gB * (hyB - hA)) * uRelief * 0.8);
  gR = reflect(-v, nFoil);
  gNoV = max(dot(nFoil, v), 0.0);
  gTl = toTangent(gR);

  vec3 foilC = foilById(uFoilB);
  if (uFoilMix < 0.999) foilC = mix(foilById(uFoilA), foilC, uFoilMix);
  // Flakes live on the flat face: on the bevel the normal sweeps through
  // every angle and they would read as a string of beads.
  float face = smoothstep(0.86, 0.995, dot(normalize(vN), cross(gT, gB)) * (uPart == 1 ? -1.0 : 1.0));
  foilC += flakes(0.62) * uSparkle * (0.7 + uMotion * 1.1) * face;
  // The bevel keeps the coat's clean rim light, with only a trace of the foil.
  foilC *= mix(0.2, 1.0, face);
  foilC = hueChroma(foilC) * uFoilGain * uFoilTint;
  foilC *= 0.9 + uMotion * 0.45;

  vec3 n;
  vec3 c = shadeFace(uAlbB, uMapB, n0, v, foilC, n);
  if (uSheetMix < 0.999) {
    vec3 prev = shadeFace(uAlbA, uMapA, n0, v, foilC, n);
    c = mix(prev, c, smoothstep(0.0, 1.0, uSheetMix));
  }
  outColor = vec4(c, 1.0);
}`,N=`#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,xe=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uAlb;
uniform float uWeight;    // 1 / the pyramid's levels: the sum stays under 1
void main() {
  vec3 art = textureLod(uAlb, vUv, 6.0).rgb;
  outColor = vec4(art, 1.0) * uWeight;
}`,ye=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform vec3 uStage;
uniform vec3 uGlowColor;
uniform float uGlow;
uniform float uTransparent;
uniform sampler2D uMask;  // the blurred silhouette: rgb the print's colour, a about 1 inside
uniform vec2 uDrop;       // how far below the card its shadow falls, in uv
void main() {
  vec4 near = texture(uMask, vUv);
  vec4 low = texture(uMask, vUv + uDrop);
  float cover = clamp(near.a, 0.0, 1.0);
  // The print's hue at full brightness, leaning to the glow colour where the
  // art is dark or grey (no hue worth spilling there).
  vec3 art = near.rgb / max(near.a, 1e-4);
  float top = max(art.r, max(art.g, art.b));
  vec3 hue = art / max(top, 1e-4);
  float sat = top > 1e-3 ? 1.0 - min(art.r, min(art.g, art.b)) / top : 0.0;
  float glowLum = max(uGlowColor.r, max(uGlowColor.g, uGlowColor.b));
  vec3 tint = mix(uGlowColor, hue * glowLum, smoothstep(0.1, 0.5, sat) * smoothstep(0.004, 0.04, top) * 0.7);
  // A thin light hugging the outline, and a wide, faint spill around it.
  float hug = pow(cover, 2.2);
  float spill = cover * (1.0 - cover * 0.35);
  vec3 glow = tint * (hug * 0.14 + spill * 0.11) * uGlow;
  // Light from above throws the shadow a little down: soft, never a band.
  float shadow = pow(clamp(low.a, 0.0, 1.0), 1.4) * 0.55;
  float vig = 1.0 - 0.42 * smoothstep(0.35, 1.6, length(vUv * 2.0 - 1.0));
  vec3 stage = uStage * vig * (1.0 - shadow);
  if (uTransparent > 0.5) {
    float a = clamp(max(glow.r, max(glow.g, glow.b)), 0.0, 1.0);
    outColor = vec4(glow, a);
    return;
  }
  outColor = vec4(stage + glow, 1.0);
}`,Te=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform float uThreshold;
void main() {
  vec3 c = texture(uTex, vUv).rgb;
  float b = max(c.r, max(c.g, c.b));
  float knee = uThreshold * 0.5;
  float soft = clamp(b - uThreshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee + 1e-4);
  float w = max(soft, b - uThreshold) / max(b, 1e-4);
  outColor = vec4(min(c * w, vec3(12.0)), 1.0);
}`,we=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uStep;
void main() {
  vec4 c = texture(uTex, vUv) * 0.25;
  c += texture(uTex, vUv + uStep * vec2(-1.0, -1.0)) * 0.1875;
  c += texture(uTex, vUv + uStep * vec2(1.0, -1.0)) * 0.1875;
  c += texture(uTex, vUv + uStep * vec2(-1.0, 1.0)) * 0.1875;
  c += texture(uTex, vUv + uStep * vec2(1.0, 1.0)) * 0.1875;
  outColor = c;
}`,Se=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uStep;
void main() {
  vec4 c = texture(uTex, vUv) * 4.0;
  c += texture(uTex, vUv + uStep * vec2(-1.0, 0.0)) * 2.0;
  c += texture(uTex, vUv + uStep * vec2(1.0, 0.0)) * 2.0;
  c += texture(uTex, vUv + uStep * vec2(0.0, -1.0)) * 2.0;
  c += texture(uTex, vUv + uStep * vec2(0.0, 1.0)) * 2.0;
  c += texture(uTex, vUv + uStep * vec2(-1.0, -1.0));
  c += texture(uTex, vUv + uStep * vec2(1.0, -1.0));
  c += texture(uTex, vUv + uStep * vec2(-1.0, 1.0));
  c += texture(uTex, vUv + uStep * vec2(1.0, 1.0));
  outColor = c / 16.0;
}`,Ee=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform sampler2D uBloom;
uniform float uBloomGain;
vec3 neutral(vec3 c) {
  const float start = 0.76;
  const float desat = 0.16;
  float x = min(c.r, min(c.g, c.b));
  float off = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c -= off;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < start) return c;
  float d = 1.0 - start;
  float np = 1.0 - d * d / (peak + d - start);
  c *= np / peak;
  float g = 1.0 - 1.0 / (desat * (peak - np) + 1.0);
  return mix(c, vec3(np), g);
}
vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
void main() {
  vec4 src = texture(uTex, vUv);
  vec3 bloom = texture(uBloom, vUv).rgb * uBloomGain;
  vec3 c = neutral(src.rgb + bloom);
  float a = clamp(max(src.a, max(bloom.r, max(bloom.g, bloom.b))), 0.0, 1.0);
  // Premultiplied: colour stays as rendered, alpha only where stage is off.
  vec3 s = toSrgb(c) + (ign(gl_FragCoord.xy) - 0.5) / 255.0;
  outColor = vec4(s, a);
}`;var O=4.33,Me=1.2,Je=4,et=6,tt=.045,ot=["uRot","uOffset","uScale","uFocal","uCam","uAlbA","uMapA","uAlbB","uMapB","uSheetMix","uFoilA","uFoilB","uFoilMix","uPart","uCardSize","uTexel","uKey","uKeyColor","uFoilTint","uEdgeColor","uFoilGain","uFoilScale","uHue","uChroma","uSparkle","uArtFoil","uFrameFoil","uGlare","uSoft","uAmbient","uRelief","uMotion"];var ee=class{constructor(t){this.mesh=null;this.shape=null;this.lastSheets=null;this.lastSize={w:2,h:2};this.msaaFbo=null;this.msaaColor=null;this.msaaDepth=null;this.scene=null;this.chain=[];this.maskChain=[];this.hdrFormat=34842;this.hdrType=5131;this.samples=4;this.width=2;this.height=2;this.phase="waiting";this.waitFrames=0;this.fence=null;this.parallel=null;this.warmTarget=null;this.sheetsQueued=!1;this.inFlight=[];this.canvas=t;let i={alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"},r=t.getContext("webgl2",{...i,failIfMajorPerformanceCaveat:!0});if(this.software=!r,r??(r=t.getContext("webgl2",i)),!r)throw new Error("WebGL2 is not available.");this.gl=r,this.setup()}setup(){let t=this.gl;t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")||(this.hdrFormat=t.RGBA8,this.hdrType=t.UNSIGNED_BYTE),this.samples=this.software?0:Math.min(4,t.getParameter(t.MAX_SAMPLES)),this.parallel=t.getExtension("KHR_parallel_shader_compile"),this.phase="waiting",this.waitFrames=0,this.inFlight=[],this.fence=null,this.warmTarget=null;let r=t.createVertexArray(),o=t.createVertexArray(),a=t.createBuffer(),n=t.createBuffer();if(!r||!o||!a||!n)throw new Error("Couldn't create the card's buffers.");this.emptyVao=r,this.meshVao=o,this.meshBuffer=a,t.bindVertexArray(o),t.bindBuffer(t.ARRAY_BUFFER,a),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n);let s=32;t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,s,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,s,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,s,24),t.bindVertexArray(null);let l=()=>({albedo:this.texture(),maps:this.texture()});this.slots=[{width:1,height:1,front:l(),back:l()},{width:1,height:1,front:l(),back:l()}],t.disable(t.BLEND),t.disable(t.CULL_FACE),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),this.scene=null,this.chain=[],this.maskChain=[],this.msaaFbo=null,this.msaaColor=null,this.msaaDepth=null,this.allocate(this.lastSize.w,this.lastSize.h),this.shape&&this.setShape(this.shape),this.sheetsQueued=this.lastSheets!==null}get contextLost(){return this.gl.isContextLost()}setShape(t){this.shape=t;let i=this.gl;this.mesh=be(t),i.bindVertexArray(this.meshVao),i.bindBuffer(i.ARRAY_BUFFER,this.meshBuffer),i.bufferData(i.ARRAY_BUFFER,this.mesh.vertices,i.STATIC_DRAW),i.bufferData(i.ELEMENT_ARRAY_BUFFER,this.mesh.indices,i.STATIC_DRAW),i.bindVertexArray(null)}setSheets(t){if(this.phase!=="ready")return this.queueSheets(t);let[i,r]=this.slots;this.slots=[r,i],this.uploadSlot(1,t),this.lastSheets=t}setSheetsNoFade(t){if(this.phase!=="ready")return this.queueSheets(t);this.uploadSlot(0,t),this.uploadSlot(1,t),this.lastSheets=t}queueSheets(t){this.lastSheets=t,this.sheetsQueued=!0}uploadQueued(){!this.sheetsQueued||!this.lastSheets||(this.sheetsQueued=!1,this.uploadSlot(0,this.lastSheets),this.uploadSlot(1,this.lastSheets))}resize(t,i){let r=Math.max(2,Math.round(t)),o=Math.max(2,Math.round(i));r===this.width&&o===this.height&&this.scene||(this.phase==="ready"&&this.sizeCanvas(r,o),this.allocate(r,o))}fitDistance(t,i){return O*Math.max(t.height/2*Me,t.width/2*Me/i)}get ready(){return this.phase==="ready"}draw(t,i){return!this.mesh||!this.shape||!this.scene||this.gl.isContextLost()||this.phase!=="ready"&&!this.advance(t,i)?!1:(this.sizeCanvas(this.width,this.height),this.render(t,i,null),!0)}drawPaced(t,i){let r=this.gl;if(this.inFlight.length>=2){let a=this.inFlight[0];if(!r.isContextLost()&&r.getSyncParameter(a,r.SYNC_STATUS)!==r.SIGNALED)return!1;r.isContextLost()||r.deleteSync(a),this.inFlight.shift()}if(!this.draw(t,i))return!1;let o=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);return o&&this.inFlight.push(o),!0}sizeCanvas(t,i){this.canvas.width!==t&&(this.canvas.width=t),this.canvas.height!==i&&(this.canvas.height=i)}finishNow(){let t=this.gl;this.phase==="ready"||this.phase==="failed"||t.isContextLost()||(this.phase==="waiting"&&this.startLinks(),!(this.phase==="linking"&&!this.link())&&(this.dropFence(),this.dropWarmTarget(),this.phase="ready",this.uploadQueued()))}whenReady(t,i){return new Promise(r=>{let o=()=>{if(this.phase==="failed"||this.gl.isContextLost())return r(!1);if(this.phase==="ready"||this.mesh&&this.scene&&this.advance(t,i))return r(!0);requestAnimationFrame(o)};o()})}get programs(){return[this.card,this.stage,this.mask,this.bright,this.down,this.up,this.composite]}startLinks(){let t=this.gl;this.card=this.program(ie,ve,ot),this.stage=this.program(N,ye,["uStage","uGlowColor","uGlow","uTransparent","uMask","uDrop"]),this.mask=this.program(ie,xe,["uRot","uOffset","uScale","uFocal","uCam","uAlb","uWeight"]),this.bright=this.program(N,Te,["uTex","uThreshold"]),this.down=this.program(N,we,["uTex","uStep"]),this.up=this.program(N,Se,["uTex","uStep"]),this.composite=this.program(N,Ee,["uTex","uBloom","uBloomGain"]),this.parallel||(this.fence=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush()),this.phase="linking"}advance(t,i){let r=this.gl;if(this.phase==="failed")return!1;if(this.phase==="waiting")return++this.waitFrames>=2&&this.startLinks(),!1;if(this.phase==="linking"){let o=this.parallel;if(o){for(let a of this.programs)if(!r.getProgramParameter(a.program,o.COMPLETION_STATUS_KHR))return!1}else if(this.fence){if(r.getSyncParameter(this.fence,r.SYNC_STATUS)!==r.SIGNALED)return!1;this.dropFence()}return this.link()&&(this.uploadQueued(),this.warmTarget=this.makeWarmTarget(),this.render(t,i,this.warmTarget?.fbo??null),this.fence=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),r.flush(),this.phase="warming"),!1}if(this.phase==="warming"){if(this.fence&&r.getSyncParameter(this.fence,r.SYNC_STATUS)!==r.SIGNALED)return!1;this.dropFence(),this.dropWarmTarget(),this.phase="ready",this.uploadQueued()}return!0}link(){let t=this.gl;for(let i of this.programs){if(!t.getProgramParameter(i.program,t.LINK_STATUS)&&!t.isContextLost()){let r=(t.getAttachedShaders(i.program)??[]).map(o=>t.getShaderInfoLog(o)).filter(Boolean);return console.error(`Holo Card program failed to link: ${t.getProgramInfoLog(i.program)??""}
${r.join(`
`)}`),this.phase="failed",!1}for(let r of i.names)i.u[r]=t.getUniformLocation(i.program,r)}return!0}dropWarmTarget(){this.warmTarget&&(this.gl.deleteFramebuffer(this.warmTarget.fbo),this.gl.deleteTexture(this.warmTarget.tex),this.warmTarget=null)}dropFence(){this.fence&&this.gl.deleteSync(this.fence),this.fence=null}makeWarmTarget(){let t=this.gl,i=t.createTexture(),r=t.createFramebuffer();return!i||!r?null:(t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,4,4,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),t.bindFramebuffer(t.FRAMEBUFFER,null),{fbo:r,tex:i})}render(t,i,r){let o=this.gl;if(!this.mesh||!this.shape||!this.scene)return;let{width:a,height:n}=this,s=a/n,l=rt(t.yaw,t.pitch,t.roll),f=this.chain,c=(y,w,M)=>{o.bindFramebuffer(o.FRAMEBUFFER,w.fbo),o.viewport(0,0,w.w,w.h),o.useProgram(y.program),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,M),o.uniform1i(y.u.uTex,0)},h=y=>{for(let w=1;w<y.length;w++)c(this.down,y[w],y[w-1].tex),o.uniform2f(this.down.u.uStep,1/y[w-1].w,1/y[w-1].h),o.drawArrays(o.TRIANGLES,0,3);o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE);for(let w=y.length-1;w>0;w--)c(this.up,y[w-1],y[w].tex),o.uniform2f(this.up.u.uStep,1/y[w].w,1/y[w].h),o.drawArrays(o.TRIANGLES,0,3);o.disable(o.BLEND)},u=this.maskChain;if(u.length){o.bindFramebuffer(o.FRAMEBUFFER,u[0].fbo),o.viewport(0,0,u[0].w,u[0].h),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(this.mask.program);let y=this.mask.u;o.uniformMatrix3fv(y.uRot,!1,l),o.uniform3f(y.uOffset,0,0,0),o.uniform1f(y.uScale,t.scale),o.uniform2f(y.uFocal,O/s,O),o.uniform1f(y.uCam,i),o.uniform1f(y.uWeight,1/u.length),o.uniform1i(y.uAlb,0),o.activeTexture(o.TEXTURE0),o.bindVertexArray(this.meshVao);let{ranges:w}=this.mesh,M=this.slots[1];o.enable(o.CULL_FACE),o.cullFace(o.BACK),o.bindTexture(o.TEXTURE_2D,M.front.albedo),o.drawElements(o.TRIANGLES,w.front.count,o.UNSIGNED_INT,w.front.first*4),o.drawElements(o.TRIANGLES,w.edge.count,o.UNSIGNED_INT,w.edge.first*4),o.bindTexture(o.TEXTURE_2D,M.back.albedo),o.drawElements(o.TRIANGLES,w.back.count,o.UNSIGNED_INT,w.back.first*4),o.disable(o.CULL_FACE),o.bindVertexArray(this.emptyVao),h(u)}o.bindFramebuffer(o.FRAMEBUFFER,this.msaaFbo??this.scene.fbo),o.viewport(0,0,a,n),o.clearColor(0,0,0,0),o.clearDepth(1),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),o.disable(o.DEPTH_TEST),o.bindVertexArray(this.emptyVao),o.useProgram(this.stage.program);let m=this.stage.u;o.uniform3fv(m.uStage,t.colors.background),o.uniform3fv(m.uGlowColor,t.colors.glow),o.uniform1f(m.uGlow,t.knobs.glow),o.uniform1f(m.uTransparent,t.transparent?1:0),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,u[0]?.tex??null),o.uniform1i(m.uMask,0);let p=this.shape.height*t.scale*O/i/2;o.uniform2f(m.uDrop,0,p*tt),o.drawArrays(o.TRIANGLES,0,3),o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.enable(o.CULL_FACE),o.cullFace(o.BACK),o.useProgram(this.card.program);let d=this.card.u;o.uniformMatrix3fv(d.uRot,!1,l),o.uniform3f(d.uOffset,0,0,0),o.uniform1f(d.uScale,t.scale),o.uniform2f(d.uFocal,O/s,O),o.uniform1f(d.uCam,i),o.uniform1f(d.uSheetMix,t.sheetMix),o.uniform1i(d.uFoilA,t.foilA),o.uniform1i(d.uFoilB,t.foilB),o.uniform1f(d.uFoilMix,t.foilMix),o.uniform2f(d.uCardSize,this.shape.width,this.shape.height),o.uniform2f(d.uTexel,1/this.slots[1].width,1/this.slots[1].height),o.uniform2f(d.uKey,t.keyX,t.keyY),o.uniform3fv(d.uKeyColor,t.colors.light),o.uniform3fv(d.uFoilTint,t.colors.foilTint),o.uniform3fv(d.uEdgeColor,t.colors.edge);let g=t.knobs;o.uniform1f(d.uFoilGain,g.foilGain),o.uniform1f(d.uFoilScale,g.foilScale),o.uniform1f(d.uHue,g.hue*Math.PI/180),o.uniform1f(d.uChroma,g.chroma),o.uniform1f(d.uSparkle,g.sparkle),o.uniform1f(d.uArtFoil,g.artFoil),o.uniform1f(d.uFrameFoil,g.frameFoil),o.uniform1f(d.uGlare,g.glare),o.uniform1f(d.uSoft,g.softness),o.uniform1f(d.uAmbient,g.ambient),o.uniform1f(d.uRelief,g.relief),o.uniform1f(d.uMotion,t.motion),o.uniform1i(d.uAlbA,0),o.uniform1i(d.uMapA,1),o.uniform1i(d.uAlbB,2),o.uniform1i(d.uMapB,3),o.bindVertexArray(this.meshVao);let v=(y,w,M,C,k)=>{o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,w.albedo),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,w.maps),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,M.albedo),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,M.maps),o.uniform1i(d.uPart,y),o.drawElements(o.TRIANGLES,k,o.UNSIGNED_INT,C*4)},{ranges:x}=this.mesh,[S,b]=this.slots;v(0,S.front,b.front,x.front.first,x.front.count),v(1,S.back,b.back,x.back.first,x.back.count),v(2,S.front,b.front,x.edge.first,x.edge.count),o.bindVertexArray(this.emptyVao),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),this.msaaFbo&&(o.bindFramebuffer(o.READ_FRAMEBUFFER,this.msaaFbo),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,this.scene.fbo),o.blitFramebuffer(0,0,a,n,0,0,a,n,o.COLOR_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null)),f.length&&(c(this.bright,f[0],this.scene.tex),o.uniform1f(this.bright.u.uThreshold,this.hdrType===o.UNSIGNED_BYTE?.88:1),o.drawArrays(o.TRIANGLES,0,3),h(f)),o.bindFramebuffer(o.FRAMEBUFFER,r),r?o.viewport(0,0,4,4):o.viewport(0,0,a,n),o.useProgram(this.composite.program),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.scene.tex),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,f[0]?.tex??this.scene.tex),o.uniform1i(this.composite.u.uTex,0),o.uniform1i(this.composite.u.uBloom,1),o.uniform1f(this.composite.u.uBloomGain,f.length?t.knobs.bloom*.55:0),o.drawArrays(o.TRIANGLES,0,3),o.bindVertexArray(null)}dispose(){this.gl.getExtension("WEBGL_lose_context")?.loseContext()}program(t,i,r){let o=this.gl,a=(f,c)=>{let h=o.createShader(f);if(!h)throw new Error("Couldn't create a shader.");return o.shaderSource(h,c),o.compileShader(h),h},n=o.createProgram();if(!n)throw new Error("Couldn't create a program.");let s=a(o.VERTEX_SHADER,t),l=a(o.FRAGMENT_SHADER,i);return o.attachShader(n,s),o.attachShader(n,l),o.linkProgram(n),o.deleteShader(s),o.deleteShader(l),{program:n,u:{},names:r}}texture(){let t=this.gl,i=t.createTexture();if(!i)throw new Error("Couldn't create a texture.");return t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),i}uploadSide(t,i){let r=this.gl,o=r.getExtension("EXT_texture_filter_anisotropic"),a=(n,s,l)=>{r.bindTexture(r.TEXTURE_2D,n),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,s,r.RGBA,r.UNSIGNED_BYTE,l),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),o&&r.texParameterf(r.TEXTURE_2D,o.TEXTURE_MAX_ANISOTROPY_EXT,8),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1)};a(t.albedo,r.SRGB8_ALPHA8,i.albedo),a(t.maps,r.RGBA8,i.maps)}uploadSlot(t,i){let r=this.slots[t];r.width=i.front.maps.width,r.height=i.front.maps.height,this.uploadSide(r.front,i.front),this.uploadSide(r.back,i.back)}target(t,i){let r=this.gl,o=r.createTexture(),a=r.createFramebuffer();if(!o||!a)throw new Error("Couldn't create a render target.");return r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,this.hdrFormat,t,i,0,r.RGBA,this.hdrType,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0),{fbo:a,tex:o,w:t,h:i}}allocate(t,i){let r=this.gl;this.width=t,this.height=i,this.lastSize={w:t,h:i};let o=c=>{r.deleteTexture(c.tex),r.deleteFramebuffer(c.fbo)};this.scene&&o(this.scene),this.chain.forEach(o),this.maskChain.forEach(o),this.msaaFbo&&r.deleteFramebuffer(this.msaaFbo),this.msaaColor&&r.deleteRenderbuffer(this.msaaColor),this.msaaDepth&&r.deleteRenderbuffer(this.msaaDepth),this.msaaFbo=null,this.msaaColor=null,this.msaaDepth=null,this.scene=this.target(t,i),this.chain=[];let a=Math.max(2,t>>2),n=Math.max(2,i>>2);for(let c=0;c<Je;c++)this.chain.push(this.target(a,n)),a=Math.max(2,a>>1),n=Math.max(2,n>>1);this.maskChain=[],a=Math.max(2,t>>2),n=Math.max(2,i>>2);for(let c=0;c<et;c++)this.maskChain.push(this.target(a,n)),a=Math.max(2,a>>1),n=Math.max(2,n>>1);let s=r.createFramebuffer(),l=r.createRenderbuffer(),f=r.createRenderbuffer();!s||!l||!f||(r.bindRenderbuffer(r.RENDERBUFFER,l),r.renderbufferStorageMultisample(r.RENDERBUFFER,this.samples,this.hdrFormat,t,i),r.bindRenderbuffer(r.RENDERBUFFER,f),r.renderbufferStorageMultisample(r.RENDERBUFFER,this.samples,r.DEPTH_COMPONENT24,t,i),r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,l),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,f),r.bindFramebuffer(r.FRAMEBUFFER,null),this.msaaFbo=s,this.msaaColor=l,this.msaaDepth=f)}},rt=(e,t,i)=>{let r=Math.cos(e),o=Math.sin(e),a=Math.cos(t),n=Math.sin(t),s=Math.cos(i),l=Math.sin(i),f=r*s,c=-r*l,h=o,u=n*o*s+a*l,m=-n*o*l+a*s,p=-n*r,d=-a*o*s+n*l,g=a*o*l+n*s,v=a*r;return new Float32Array([f,u,d,c,m,g,h,p,v])};var ae=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,$=e=>[ae(parseInt(e.slice(1,3),16)/255),ae(parseInt(e.slice(3,5),16)/255),ae(parseInt(e.slice(5,7),16)/255)],Ce=e=>({foilGain:e.foilGain,foilScale:e.foilScale,hue:e.hue,chroma:e.chroma,sparkle:e.sparkle,artFoil:e.artFoil,frameFoil:e.frameFoil,glare:e.glare,softness:e.softness,ambient:e.ambient,bloom:e.bloom,relief:e.relief,glow:e.glow}),ke=e=>({foilTint:$(e.foilTint),light:$(e.lightColor),edge:$(e.edge),background:$(e.background),glow:$(e.glowColor)}),it=2,at=42e5,ne=1/240,nt=1.1,Re=.3,st=5,L=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i,e[2]+(t[2]-e[2])*i],Ae=e=>e*e*(3-2*e),lt=(e,t)=>{let r=Math.cos(t),o=Math.sin(t),a=(e[0]+e[1]+e[2])*.57735*(1-r);return[Math.max(0,e[0]*r+(.57735*e[2]-.57735*e[1])*o+.57735*a),Math.max(0,e[1]*r+(.57735*e[0]-.57735*e[2])*o+.57735*a),Math.max(0,e[2]*r+(.57735*e[1]-.57735*e[0])*o+.57735*a)]},K=class{constructor(t,i,r,o=!1,a){this.shapeKey="";this.yaw={x:0,v:0};this.pitch={x:0,v:0};this.flip={x:0,v:0};this.pop={x:1,v:0};this.flipTarget=0;this.motion=0;this.idleClock=0;this.pointer={x:0,y:0,over:!1,lastMove:-1e9};this.aim={x:.15,y:.4};this.drag=null;this.gyro=null;this.gyroAsked=!1;this.gyroAim={x:0,y:0};this.held=null;this.fade=null;this.foilMix=1;this.foilFadeFrom=0;this.sheetMix=1;this.sheetFade=null;this.pending=null;this.raf=0;this.last=performance.now();this.lastDrawn=0;this.visible=!0;this.disposed=!1;this.camera=3;this.cameraTarget=3;this.width=1;this.height=1;this.dpr=1;this.adaptive=1;this.frameTimes=0;this.frameCount=0;this.neverPrinted=!0;this.resize=()=>{let t=this.container.getBoundingClientRect();this.width=Math.max(1,t.width),this.height=Math.max(1,t.height);let i=Math.min(window.devicePixelRatio||1,it,Math.sqrt(at/(this.width*this.height)));this.dpr=Math.max(.75,i*this.adaptive),this.renderer.resize(this.width*this.dpr,this.height*this.dpr),this.updateCamera(),this.camera===3&&(this.camera=this.cameraTarget),this.renderNow(),this.wake()};this.onMove=t=>{let i=this.cardRelative(t.clientX,t.clientY);if(this.pointer.x=i.x,this.pointer.y=i.y,this.pointer.over=!0,this.pointer.lastMove=performance.now(),this.drag&&t.pointerId===this.drag.id){let r=t.clientX-this.drag.startX;if(Math.abs(r)>st&&(this.drag.moved=!0),this.drag.moved){let a=4.33*(this.container.getBoundingClientRect().height/2)/this.camera,n=this.shape.width*a;this.flipTarget=this.drag.startFlip+r/(n*nt)*Math.PI}}this.wake()};this.onDown=t=>{this.askGyro();let i=this.cardRelative(t.clientX,t.clientY);Math.abs(i.x)>1.06||Math.abs(i.y)>1.06||(this.drag={id:t.pointerId,startX:t.clientX,startFlip:this.flipTarget,moved:!1},this.container.setPointerCapture?.(t.pointerId),this.pop.v-=.9,this.wake())};this.onUp=t=>{let i=this.drag;if(!(!i||t.pointerId!==i.id)){if(this.drag=null,this.container.releasePointerCapture?.(t.pointerId),i.moved){let r=this.flipTarget+this.flip.v*.09;this.flipTarget=Math.round(r/Math.PI)*Math.PI}else this.yaw.v+=this.pointer.x*3.2,this.pitch.v-=this.pointer.y*3.2;this.wake()}};this.onLeave=()=>{this.drag||(this.pointer.over=!1,this.pointer.lastMove=performance.now(),this.wake())};this.onOrientation=t=>{if(t.beta===null||t.gamma===null||!this.settings.gyro)return;this.gyro||(this.gyro={x:0,y:0,baseBeta:t.beta,baseGamma:t.gamma});let i=this.gyro.baseBeta??t.beta;this.gyroAim.x=Math.max(-1,Math.min(1,(t.gamma-this.gyro.baseGamma)/24)),this.gyroAim.y=Math.max(-1,Math.min(1,-(t.beta-i)/24)),this.gyro.x=this.gyroAim.x,this.gyro.y=this.gyroAim.y,this.wake()};this.onLost=t=>{t.preventDefault(),cancelAnimationFrame(this.raf),this.raf=0};this.onRestored=()=>{this.renderer.setup(),this.wake()};this.tick=t=>{if(this.raf=0,this.disposed||!this.visible||this.renderer.contextLost)return;let i=Math.min(.05,Math.max(.001,(t-this.last)/1e3));this.last=t,this.stepPhysics(i),this.stepLook(t,i);let r=this.renderer.drawPaced(this.frameState(!1),this.camera);r&&(this.watchFrameRate(this.lastDrawn?Math.min(.25,(t-this.lastDrawn)/1e3):i),this.lastDrawn=t),(!r||!this.settled())&&(this.raf=requestAnimationFrame(this.tick))};this.container=t,this.canvas=i,this.settings=r,this.isStatic=o,this.template=r.template,this.shape=D(r.template,r.radius,r.thickness),this.knobs=Ce(r),this.colors=ke(r),this.foilA=te(r.foil),this.foilB=this.foilA,this.reducedMotion=a??window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,this.renderer=new ee(i),this.renderer.software&&(this.adaptive=.5),this.renderer.setShape(this.shape),this.shapeKey=this.keyOf(r),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("pointerleave",this.onLeave),i.addEventListener("webglcontextlost",this.onLost),i.addEventListener("webglcontextrestored",this.onRestored),this.reducedMotion||window.addEventListener("deviceorientation",this.onOrientation),this.resizeObserver=new ResizeObserver(this.resize),this.resizeObserver.observe(t),this.intersectionObserver=new IntersectionObserver(([n])=>{this.visible=n.isIntersecting,this.wake()}),this.intersectionObserver.observe(t),this.resize(),this.camera=this.cameraTarget,this.wake()}setSettings(t){this.settings=t;let i=te(t.foil);i!==this.foilB&&(this.foilA=this.foilMix>=.5?this.foilB:this.foilA,this.foilB=i,this.foilMix=0,this.foilFadeFrom=performance.now());let r=this.keyOf(t);r!==this.shapeKey&&!this.pending&&t.template===this.template&&(this.shape=D(t.template,t.radius,t.thickness),this.shapeKey=r,this.renderer.setShape(this.shape),this.updateCamera()),this.wake()}fadeLook(t){this.fade={start:performance.now(),dur:Math.max(1,t*1e3),knobs:{...this.knobs},colors:{...this.colors}},this.wake()}setSheets(t,i){let r=i.settings.template,o=D(r,i.settings.radius,i.settings.thickness);if(!de(this.template,r)&&!this.reducedMotion&&!this.isStatic&&!this.neverPrinted){this.pending?this.pending={...this.pending,sheets:t,shape:o,template:r}:(this.pending={sheets:t,shape:o,template:r,at:this.flipTarget+Math.PI/2},this.flipTarget+=Math.PI*2,this.flip.v+=7),this.wake();return}this.pending=null,this.printNow(t,o,r,this.neverPrinted?0:i.fade),this.neverPrinted=!1,this.wake()}printNow(t,i,r,o){this.template=r,this.shape=i,this.shapeKey=this.keyOf(this.settings),this.renderer.setShape(i),o>0?(this.renderer.setSheets(t),this.sheetMix=0,this.sheetFade={start:performance.now(),dur:o*1e3}):(this.renderer.setSheetsNoFade(t),this.sheetMix=1,this.sheetFade=null),this.updateCamera()}flipOver(){this.flipTarget+=Math.PI,this.wake()}holdPose(t){this.held=t,this.wake()}get software(){return this.renderer.software}capture(t,i,r,o){let a=this.renderer;a.finishNow();let n={w:this.canvas.width,h:this.canvas.height};a.resize(t,i);let s=a.fitDistance(this.shape,t/i);a.draw(this.frameState(o),s),r.drawImage(this.canvas,0,0,r.canvas.width,r.canvas.height),a.resize(n.w,n.h),this.renderNow()}renderNow(){this.renderer.draw(this.frameState(!1),this.camera)}dispose(){this.disposed=!0,this.visible=!1,cancelAnimationFrame(this.raf),this.raf=0,this.resizeObserver.disconnect(),this.intersectionObserver.disconnect();let t=this.container;t.removeEventListener("pointermove",this.onMove),t.removeEventListener("pointerdown",this.onDown),t.removeEventListener("pointerup",this.onUp),t.removeEventListener("pointercancel",this.onUp),t.removeEventListener("pointerleave",this.onLeave),this.canvas.removeEventListener("webglcontextlost",this.onLost),this.canvas.removeEventListener("webglcontextrestored",this.onRestored),window.removeEventListener("deviceorientation",this.onOrientation),this.renderer.dispose()}keyOf(t){return`${t.template}:${t.radius}:${t.thickness}`}wake(){this.disposed||this.raf||!this.visible||(this.last=performance.now(),this.raf=requestAnimationFrame(this.tick))}updateCamera(){this.cameraTarget=this.renderer.fitDistance(this.shape,this.width/this.height)}cardRelative(t,i){let r=this.container.getBoundingClientRect(),o=t-r.left-r.width/2,a=-(i-r.top-r.height/2),n=4.33*(r.height/2)/this.camera;return{x:o/(this.shape.width/2*n),y:a/(this.shape.height/2*n)}}askGyro(){if(this.gyroAsked||this.reducedMotion||!this.settings.gyro)return;this.gyroAsked=!0;let t=window.DeviceOrientationEvent?.requestPermission;t&&t().catch(()=>"denied")}integrate(t,i,r,o){let a=-2*o*r*t.v-r*r*(t.x-i);t.v+=a*ne,t.x+=t.v*ne}stepPhysics(t){let i=this.settings,r=i.tilt*Math.PI/180,o=!this.pointer.over&&!this.drag,a=performance.now()-this.pointer.lastMove,n=0,s=0,l=!this.reducedMotion&&!this.isStatic;if(this.held)n=this.held.yaw/(r||1),s=this.held.pitch/(r||1);else if(!o)n=Math.max(-1.25,Math.min(1.25,this.pointer.x)),s=Math.max(-1.25,Math.min(1.25,this.pointer.y));else if(this.gyro&&i.gyro)n=this.gyroAim.x,s=this.gyroAim.y;else if(l&&i.sway>0&&a>500){this.idleClock+=t;let b=this.idleClock,y=Math.min(1,(a-500)/1400);n=Math.sin(b*.62)*.8*i.sway*y,s=Math.sin(b*.94+1.1)*.7*i.sway*y}let f=1-Math.exp(-t*9);this.aim.x+=(n-this.aim.x)*f,this.aim.y+=(s-this.aim.y)*f;let c=l?i.bounce:0,h=.98-c*.72,u=13-c*3,m=Math.min(40,Math.round(t/ne)),p=n*r,d=s*r,g=this.pointer.over||this.drag?1.035:1,v=this.drag?.moved??!1;for(let b=0;b<m;b++)this.integrate(this.yaw,p,u,h),this.integrate(this.pitch,d,u,h),this.integrate(this.flip,this.flipTarget,v?22:8.5,v?.9:Math.max(.5,h)),this.integrate(this.pop,g,16,.5+(1-c)*.4);let x=Math.hypot(this.yaw.v,this.pitch.v)+Math.abs(this.flip.v)*.4,S=Math.min(1,x*.5);if(this.motion+=(S-this.motion)*(1-Math.exp(-t*(S>this.motion?14:3))),this.pending&&this.flip.x>=this.pending.at){let b=this.pending;this.pending=null,this.printNow(b.sheets,b.shape,b.template,0)}}stepLook(t,i){let r=Ce(this.settings),o=ke(this.settings);if(this.fade){let a=Math.min(1,(t-this.fade.start)/this.fade.dur),n=Ae(a);for(let s of Object.keys(r))this.knobs[s]=this.fade.knobs[s]+(r[s]-this.fade.knobs[s])*n;this.colors={foilTint:L(this.fade.colors.foilTint,o.foilTint,n),light:L(this.fade.colors.light,o.light,n),edge:L(this.fade.colors.edge,o.edge,n),background:L(this.fade.colors.background,o.background,n),glow:L(this.fade.colors.glow,o.glow,n)},a>=1&&(this.fade=null)}else{let a=1-Math.exp(-i*16);for(let n of Object.keys(r))this.knobs[n]+=(r[n]-this.knobs[n])*a;this.colors={foilTint:L(this.colors.foilTint,o.foilTint,a),light:L(this.colors.light,o.light,a),edge:L(this.colors.edge,o.edge,a),background:L(this.colors.background,o.background,a),glow:L(this.colors.glow,o.glow,a)}}if(this.foilMix<1){let a=Math.min(1,(t-this.foilFadeFrom)/700);this.foilMix=Ae(a),a>=1&&(this.foilMix=1,this.foilA=this.foilB)}if(this.sheetFade){let a=Math.min(1,(t-this.sheetFade.start)/this.sheetFade.dur);this.sheetMix=a,a>=1&&(this.sheetFade=null)}this.camera+=(this.cameraTarget-this.camera)*(1-Math.exp(-i*6))}frameState(t){let i=this.yaw.x+this.flip.x,r=-this.pitch.x,o=Math.tan(this.yaw.x),a=Math.tan(this.pitch.x),n=Math.max(.5,this.camera),s=this.aim.x*(this.shape.width/2),l=this.aim.y*(this.shape.height/2),f=2*o+s*(1/n+2*Re),c=2*a+l*(1/n+2*Re),h=(this.yaw.x+this.pitch.x*.7)*.8,u=lt(this.colors.glow,h*Math.min(1,this.knobs.chroma)),m={...this.colors,glow:u};return{yaw:i,pitch:r,roll:0,scale:this.pop.x,keyX:f,keyY:c,motion:this.motion,foilA:this.foilA,foilB:this.foilB,foilMix:this.foilMix,sheetMix:this.sheetMix,knobs:this.knobs,colors:m,transparent:t}}watchFrameRate(t){if(this.adaptive<=.5||(this.frameTimes+=t,this.frameCount++,this.frameCount<45))return;let i=this.frameTimes/this.frameCount;this.frameTimes=0,this.frameCount=0,i>1/34&&(this.adaptive=Math.max(.5,this.adaptive*.8),this.resize())}settled(){let t=Math.abs(this.yaw.v)<.002&&Math.abs(this.pitch.v)<.002&&Math.abs(this.flip.v)<.002&&Math.abs(this.flip.x-this.flipTarget)<5e-4&&Math.abs(this.pop.v)<.002&&this.motion<.002,i=!this.fade&&this.foilMix>=1&&!this.sheetFade&&!this.pending,r=this.reducedMotion||this.isStatic||this.settings.sway<=0;return t&&i&&r&&Math.abs(this.camera-this.cameraTarget)<.001}};var V=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},E=e=>{let t=Math.round(Math.min(1,Math.max(0,e))*255);return`rgb(${t},${t},${t})`},R=(e,t,i)=>{e.fillStyle=i,e.fillRect(t.x,t.y,t.w,t.h)},q=(e,t,i)=>{let r=e.createLinearGradient(0,t.y,0,t.y+t.h);for(let[o,a]of i)r.addColorStop(o,a);return r},A=(e,t,i,r,o)=>{let a=e.createRadialGradient(t,i,0,t,i,r);for(let[n,s]of o)a.addColorStop(n,s);return a},_=e=>Math.min(e.w,e.h),ct=e=>{let{color:t,foil:i}=e,r=_(e),o=e.x+e.w/2,a=e.y+e.h*.42,n=r*.26,s=V(11);R(t,e,q(t,e,[[0,"#07051a"],[.42,"#2a0f4a"],[.72,"#a22a5e"],[.88,"#ff7a3d"],[1,"#ffc36b"]])),R(i,e,E(.42)),t.fillStyle="#fff";for(let c=0;c<180;c++){let h=e.x+s()*e.w,u=e.y+s()*e.h*.55;t.globalAlpha=s()*.8;let m=(.4+s())*r*.0024;t.fillRect(h,u,m,m)}t.globalAlpha=1,t.globalCompositeOperation="lighter",t.fillStyle=A(t,o,a,n*3.3,[[.25,"rgba(255,190,130,0.85)"],[.42,"rgba(255,92,120,0.34)"],[1,"rgba(120,40,200,0)"]]),t.fillRect(e.x,e.y,e.w,e.h),i.fillStyle=A(i,o,a,n*2.6,[[.3,E(1)],[1,E(.42)]]),i.fillRect(e.x,e.y,e.w,e.h);let l=300;for(let c=0;c<l;c++){let h=c/l*Math.PI*2+s()*.012,u=.5+.5*Math.sin(h*7+1.3)*Math.sin(h*3),m=n*(1.06+.5*u+s()*s()*1.6);t.strokeStyle=`rgba(255,${190+s()*60},${150+s()*90},${.1+s()*.42})`,t.lineWidth=r*.0016,t.beginPath(),t.moveTo(o+Math.cos(h)*n,a+Math.sin(h)*n),t.lineTo(o+Math.cos(h)*m,a+Math.sin(h)*m),t.stroke()}t.globalCompositeOperation="source-over";for(let c=0;c<3;c++){let h=n*(1.62+c*.52);t.strokeStyle=`rgba(255,230,210,${.32-c*.08})`,t.lineWidth=r*.0018,t.beginPath(),t.arc(o,a,h,0,Math.PI*2),t.stroke(),i.strokeStyle=E(1),i.lineWidth=r*.003,i.beginPath(),i.arc(o,a,h,0,Math.PI*2),i.stroke()}t.fillStyle="#020106",t.beginPath(),t.arc(o,a,n,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,240,220,0.95)",t.lineWidth=r*.004,t.stroke(),i.fillStyle=E(0),i.beginPath(),i.arc(o,a,n,0,Math.PI*2),i.fill();let f=(c,h,u,m,p)=>{let d=new Path2D;d.moveTo(e.x,e.y+e.h);for(let g=0;g<=80;g++){let v=g/80,x=e.y+e.h*c+Math.sin(v*9+p)*h*e.h+Math.sin(v*23+p*2)*h*.3*e.h;d.lineTo(e.x+v*e.w,x)}d.lineTo(e.x+e.w,e.y+e.h),d.closePath(),t.fillStyle=u,t.fill(d),i.fillStyle=E(m),i.fill(d)};f(.84,.014,"#3b0d2b",.18,1.2),f(.9,.012,"#0b0410",.05,3.4)},ht=[{p:[18,8,15,42,30,34],c:"#ee7b2c",f:.55},{p:[18,8,30,34,38,30],c:"#b5461a",f:.25},{p:[22,21,29,32,22,36],c:"#2c1319",f:0},{p:[38,30,50,34,42,48],c:"#f48d3c",f:.9},{p:[50,34,50,57,42,48],c:"#d9651f",f:.35},{p:[30,34,38,30,42,48],c:"#e8742a",f:.6},{p:[15,42,30,34,42,48],c:"#f79a48",f:1},{p:[15,42,42,48,28,58],c:"#d45f1e",f:.3},{p:[15,42,28,58,6,63],c:"#fdeeda",f:.85},{p:[6,63,28,58,30,73],c:"#f4d6b2",f:.55},{p:[28,58,42,48,40,66],c:"#b84d1a",f:.15},{p:[28,58,40,66,30,73],c:"#fff5e8",f:1},{p:[30,73,40,66,50,89],c:"#f3d5b0",f:.5},{p:[40,66,50,57,50,81],c:"#ea7a2c",f:.65},{p:[42,48,50,57,40,66],c:"#a84316",f:.1},{p:[40,66,50,81,50,89],c:"#fff5e8",f:.9},{p:[30,73,50,89,50,97],c:"#d6bb98",f:.3}],ft=e=>{let{color:t,foil:i}=e,r=_(e)*.86,o=e.x+(e.w-r)/2,a=e.y+(e.h-r)/2+r*.01,n=e.x+e.w/2,s=e.y+e.h*.52,l=Math.hypot(e.w,e.h)*.62;R(t,e,A(t,n,s,l,[[0,"#7c3bb5"],[.4,"#35206e"],[1,"#0a0a24"]])),R(i,e,E(.85));let f=24;t.save();for(let h=0;h<f;h++){if(h%2)continue;let u=h/f*Math.PI*2-.1,m=(h+1)/f*Math.PI*2-.1,p=new Path2D;p.moveTo(n,s),p.lineTo(n+Math.cos(u)*l,s+Math.sin(u)*l),p.lineTo(n+Math.cos(m)*l,s+Math.sin(m)*l),p.closePath(),t.fillStyle="rgba(255,160,220,0.08)",t.fill(p),i.fillStyle=E(1),i.fill(p)}t.restore(),t.fillStyle=A(t,n,s,r*.5,[[0,"rgba(255,170,100,0.55)"],[1,"rgba(255,120,120,0)"]]),t.fillRect(e.x,e.y,e.w,e.h);let c=(h,u,m,p)=>{let d=v=>o+(p?100-v:v)*.01*r,g=v=>a+v*.01*r;h.fillStyle=u,h.strokeStyle=u,h.lineWidth=Math.max(1,r*.0014),h.beginPath(),h.moveTo(d(m[0]),g(m[1])),h.lineTo(d(m[2]),g(m[3])),h.lineTo(d(m[4]),g(m[5])),h.closePath(),h.fill(),h.stroke()};for(let h of[!1,!0]){for(let u of ht)c(t,u.c,u.p,h),c(i,E(u.f*(h?.75:1)),u.p,h);c(t,"#110814",[29,49,41,53,35,57],h),c(i,E(0),[29,49,41,53,35,57],h),c(t,"#ffe29a",[31.6,50.6,36,52,33.6,53.6],h),c(i,E(1),[31.6,50.6,36,52,33.6,53.6],h)}c(t,"#160a10",[45,80,55,80,50,88],!1),c(i,E(0),[45,80,55,80,50,88],!1)},ut=e=>{let{color:t,foil:i}=e,r=_(e),o=e.x+e.w/2,a=e.y+e.h*.44,n=r*.34;R(t,e,q(t,e,[[0,"#0a0d24"],[.55,"#1b2460"],[.74,"#5a2c86"],[.78,"#090a16"],[1,"#020208"]])),R(i,e,E(.92)),t.fillStyle=A(t,o,a,n*2.3,[[.4,"rgba(120,160,255,0.38)"],[1,"rgba(80,60,200,0)"]]),t.fillRect(e.x,e.y,e.w,e.h),t.save(),t.beginPath(),t.rect(e.x,e.y+e.h*.78,e.w,e.h*.22),t.clip(),t.translate(o,e.y+e.h*.78),t.scale(1,.42),t.fillStyle=A(t,0,n*.75,n*1.05,[[0,"rgba(180,200,255,0.5)"],[1,"rgba(60,60,140,0)"]]),t.fillRect(-e.w,-e.h,e.w*2,e.h*2),t.restore(),t.save();let s=new Path2D;s.arc(o,a,n,0,Math.PI*2),t.clip(s);let l=t.createLinearGradient(0,a-n,0,a+n);l.addColorStop(0,"#f7f9ff"),l.addColorStop(.3,"#a9bdf0"),l.addColorStop(.47,"#3b4b9a"),l.addColorStop(.51,"#05060f"),l.addColorStop(.62,"#1a163c"),l.addColorStop(.82,"#c55bb4"),l.addColorStop(1,"#ffe0c2"),t.fillStyle=l,t.fillRect(o-n,a-n,n*2,n*2),t.fillStyle=A(t,o,a,n,[[.62,"rgba(0,0,0,0)"],[1,"rgba(0,0,10,0.82)"]]),t.fillRect(o-n,a-n,n*2,n*2),t.fillStyle=A(t,o-n*.38,a-n*.48,n*.5,[[0,"rgba(255,255,255,0.98)"],[1,"rgba(255,255,255,0)"]]),t.fillRect(o-n,a-n,n*2,n*2),t.restore(),i.fillStyle=A(i,o,a,n,[[0,E(.45)],[.8,E(.75)],[1,E(.2)]]),i.fill(s),t.strokeStyle="rgba(255,255,255,0.75)",t.lineWidth=r*.003,t.beginPath(),t.ellipse(o,a+n*.05,n*1.42,n*.34,-.24,.12,Math.PI+.1),t.stroke(),i.strokeStyle=E(1),i.lineWidth=r*.005,i.beginPath(),i.ellipse(o,a+n*.05,n*1.42,n*.34,-.24,.12,Math.PI+.1),i.stroke()},mt=(e,t)=>{let i=V(t),r=new Float32Array(e*e);for(let o=0;o<r.length;o++)r[o]=i();return(o,a)=>{let n=Math.floor(o),s=Math.floor(a),l=o-n,f=a-s,c=l*l*(3-2*l),h=f*f*(3-2*f),u=(d,g)=>r[(g&e-1)*e+(d&e-1)|0],m=u(n,s)*(1-c)+u(n+1,s)*c,p=u(n,s+1)*(1-c)+u(n+1,s+1)*c;return m*(1-h)+p*h}},dt=e=>{let{color:t,foil:i}=e,r=260,o=Math.max(2,Math.round(r*e.h/e.w)),a=document.createElement("canvas");a.width=r,a.height=o;let n=a.getContext("2d");if(!n)return;let s=document.createElement("canvas");s.width=r,s.height=o;let l=s.getContext("2d");if(!l)return;let f=n.createImageData(r,o),c=l.createImageData(r,o),h=mt(256,5),u=(g,v)=>{let x=0,S=.5;for(let b=0;b<5;b++){x+=S*h(g,v);let y=g*1.75+v*1.1+13;v=v*1.75-g*1.1+7,g=y,S*=.5}return x},m=(g,v,x)=>g+(v-g)*x;for(let g=0;g<o;g++)for(let v=0;v<r;v++){let x=v/r*3.1,S=g/r*3.1,b=u(x+2,S+7),y=u(x+b*2.2,S+b*1.6),w=u(x*1.4+30,S*1.4-y*1.6),M=Math.pow(Math.max(0,y-.3)*2,2),C=Math.pow(Math.max(0,w-.4)*2.4,2.4)*M*3,k=m(5,255,Math.min(1,M*.8+C)),U=m(8,90,M)+C*180,T=m(30,220,Math.min(1,M*1.2))+C*70,P=(g*r+v)*4;f.data[P]=Math.min(255,k),f.data[P+1]=Math.min(255,U),f.data[P+2]=Math.min(255,T),f.data[P+3]=255;let F=Math.min(255,40+M*280+C*240);c.data[P]=F,c.data[P+1]=F,c.data[P+2]=F,c.data[P+3]=255}n.putImageData(f,0,0),l.putImageData(c,0,0),t.imageSmoothingQuality="high",i.imageSmoothingQuality="high",t.drawImage(a,e.x,e.y,e.w,e.h),i.drawImage(s,e.x,e.y,e.w,e.h);let p=V(77),d=_(e);for(let g=0;g<240;g++){let v=e.x+p()*e.w,x=e.y+p()*e.h,S=(.3+p()*p()*2.2)*d*.0022;t.fillStyle=`rgba(255,${230+p()*25},${220+p()*35},${.4+p()*.6})`,t.beginPath(),t.arc(v,x,S,0,Math.PI*2),t.fill(),i.fillStyle=E(1),i.beginPath(),i.arc(v,x,S,0,Math.PI*2),i.fill()}},gt=e=>{let{color:t,foil:i}=e,r=_(e),o=e.x+e.w*.62,a=e.y+e.h*.42;R(t,e,q(t,e,[[0,"#231546"],[.3,"#7a2f6b"],[.55,"#f06a4f"],[.72,"#ffc677"]])),R(i,e,E(.5)),t.fillStyle=A(t,o,a,r*.72,[[.15,"rgba(255,226,170,0.9)"],[1,"rgba(255,150,90,0)"]]),t.fillRect(e.x,e.y,e.w,e.h),t.fillStyle="#fff4d2",t.beginPath(),t.arc(o,a,r*.13,0,Math.PI*2),t.fill(),i.fillStyle=E(1),i.beginPath(),i.arc(o,a,r*.13,0,Math.PI*2),i.fill();let n=6;for(let s=0;s<n;s++){let l=s/(n-1),f=.5+l*.42,c=.06-l*.012,h=1.7+s*2.3,u=new Path2D,m=[];u.moveTo(e.x,e.y+e.h);for(let x=0;x<=60;x++){let S=x/60,b=e.y+e.h*f+Math.sin(S*(2.3+s*.4)*Math.PI+h)*c*e.h+Math.sin(S*9+h*1.4)*c*.22*e.h,y=e.x+S*e.w;u.lineTo(y,b),m.push([y,b])}u.lineTo(e.x+e.w,e.y+e.h),u.closePath();let p=t.createLinearGradient(0,e.y+e.h*(f-c),0,e.y+e.h*(f+.26)),d=Math.round(235-l*200),g=Math.round(100-l*84),v=Math.round(84-l*56);p.addColorStop(0,`rgb(${d},${g},${v})`),p.addColorStop(1,`rgb(${Math.round(d*.26)},${Math.round(g*.22)},${Math.round(v*.5)})`),t.fillStyle=p,t.fill(u),i.fillStyle=E(.42-l*.3),i.fill(u),t.strokeStyle=`rgba(255,226,180,${.5-l*.3})`,t.lineWidth=r*.0024,i.strokeStyle=E(1),i.lineWidth=r*.004;for(let x of[t,i])x.beginPath(),m.forEach(([S,b],y)=>y?x.lineTo(S,b):x.moveTo(S,b)),x.stroke()}},pt=e=>{let{color:t,foil:i}=e,r=_(e),o=e.x+e.w*(e.w>e.h*1.2?.7:.5),a=e.y+e.h/2,n=r*.46;R(t,e,A(t,o,a,Math.hypot(e.w,e.h)*.6,[[0,"#1a1712"],[1,"#050505"]])),R(i,e,E(.05));let s=(u,m)=>{t.strokeStyle="#f4dcae",t.lineWidth=m,i.strokeStyle=E(1),i.lineWidth=m*1.2;for(let p of[t,i])p.beginPath(),u(p),p.stroke()},l=(u,m)=>s(p=>p.arc(o,a,u,0,Math.PI*2),m),f=(u,m,p,d,g=1)=>s(v=>{for(let x=0;x<=u;x++){let S=p+x*g*Math.PI*2/u,b=o+Math.cos(S)*m,y=a+Math.sin(S)*m;x?v.lineTo(b,y):v.moveTo(b,y)}},d),c=r*.0026,h=r*.0042;l(n,h),l(n*.965,c),l(n*.62,c),l(n*.27,h),f(12,n*.965,-Math.PI/2,c,5),f(6,n*.62,-Math.PI/2,h),f(6,n*.62,-Math.PI/2,c,2),f(3,n*.27,-Math.PI/2,c),f(3,n*.27,Math.PI/2,c);for(let u=0;u<72;u++){let m=u/72*Math.PI*2,p=u%6===0;s(d=>{d.moveTo(o+Math.cos(m)*n*(p?1.03:1.015),a+Math.sin(m)*n*(p?1.03:1.015)),d.lineTo(o+Math.cos(m)*n*1.06,a+Math.sin(m)*n*1.06)},c)}for(let u=0;u<12;u++){let m=u/12*Math.PI*2;s(p=>p.arc(o+Math.cos(m)*n*.445,a+Math.sin(m)*n*.445,n*.175,0,Math.PI*2),c*.8)}t.fillStyle="#f4dcae",i.fillStyle=E(1);for(let u of[t,i])u.beginPath(),u.arc(o,a,n*.05,0,Math.PI*2),u.fill()},bt=e=>{let{color:t,foil:i}=e;R(t,e,"#160f3a"),R(i,e,E(.72));let r=[[.18,.18,.9,"rgba(255,70,170,0.95)",.95],[.88,.12,.8,"rgba(255,170,70,0.9)",1],[.8,.72,.92,"rgba(50,110,255,0.95)",.8],[.12,.92,.8,"rgba(40,240,210,0.85)",1],[.52,.48,.5,"rgba(255,255,255,0.7)",.6]],o=Math.max(e.w,e.h);for(let[n,s,l,f,c]of r){let h=e.x+e.w*n,u=e.y+e.h*s,m=f.replace(/[\d.]+\)$/,"0)");t.fillStyle=A(t,h,u,o*l*.72,[[0,f],[1,m]]),t.fillRect(e.x,e.y,e.w,e.h),i.fillStyle=A(i,h,u,o*l*.5,[[0,`rgba(255,255,255,${c*.4})`],[1,"rgba(255,255,255,0)"]]),i.fillRect(e.x,e.y,e.w,e.h)}let a=_(e);t.strokeStyle="rgba(255,255,255,0.12)",t.lineWidth=a*.0018,i.strokeStyle=E(1),i.lineWidth=a*.003;for(let n=1;n<14;n++){let s=o*.075*n;for(let l of[t,i])l.beginPath(),l.ellipse(e.x+e.w*.5,e.y+e.h*.5,s,s*.86,.5,0,Math.PI*2),l.stroke()}},vt=e=>{let{color:t,foil:i}=e,r=_(e),o=V(23);R(t,e,q(t,e,[[0,"#050a1e"],[.45,"#123059"],[.68,"#4a9bb0"],[.82,"#b7efd9"]])),R(i,e,E(.6)),t.globalCompositeOperation="lighter";for(let n=0;n<90;n++){let s=n/90,l=e.x+s*e.w,f=e.y+e.h*(.2+.1*Math.sin(s*6.4+.6)+.04*Math.sin(s*21)),c=e.h*(.22+.16*Math.sin(s*9+2)),h=t.createLinearGradient(0,f,0,f+c);h.addColorStop(0,"rgba(160,70,255,0)"),h.addColorStop(.5,"rgba(90,255,190,0.17)"),h.addColorStop(1,"rgba(60,255,180,0)"),t.fillStyle=h,t.fillRect(l,f,e.w/70,c)}t.globalCompositeOperation="source-over";for(let n=0;n<120;n++){let s=(.4+o()*o()*1.6)*r*.002;t.fillStyle=`rgba(255,255,255,${.3+o()*.6})`,t.beginPath(),t.arc(e.x+o()*e.w,e.y+o()*e.h*.5,s,0,Math.PI*2),t.fill()}let a=(n,s,l,f,c,h,u)=>{let m=V(h),p=[];for(let g=0;g<=l;g++){let v=(m()-.5)*(e.w/l)*.55,x=e.x+g/l*e.w+v,S=e.y+e.h*(n-(g%2?s*(.55+m()*.75):s*m()*.12));p.push([x,S])}let d=new Path2D;d.moveTo(e.x,e.y+e.h);for(let[g,v]of p)d.lineTo(g,v);d.lineTo(e.x+e.w,e.y+e.h),d.closePath(),t.fillStyle=f,t.fill(d),i.fillStyle=E(u*.35),i.fill(d);for(let g=1;g<p.length-1;g+=2){let[v,x]=p[g],[S,b]=p[g-1],[y,w]=p[g+1],M=new Path2D;M.moveTo(v,x),M.lineTo(S,b),M.lineTo(v-(v-S)*.12,Math.max(b,w)+e.h*.05),M.closePath(),t.fillStyle=c,t.fill(M),i.fillStyle=E(u),i.fill(M);let C=new Path2D,k=.22;C.moveTo(v,x),C.lineTo(v+(y-v)*k,x+(w-x)*k),C.lineTo(v+(y-v)*k*.25,x+(w-x)*k*1.25),C.lineTo(v+(S-v)*k,x+(b-x)*k),C.closePath(),t.fillStyle="rgba(255,255,255,0.86)",t.fill(C),i.fillStyle=E(1),i.fill(C)}};a(.72,.26,7,"#2b4f76","rgba(173,220,240,0.65)",3,.75),a(.84,.28,9,"#142a4a","rgba(120,170,205,0.6)",8,.55),a(.97,.26,7,"#060e20","rgba(60,96,132,0.65)",14,.3)},xt=e=>{let{color:t,foil:i}=e,r=_(e);R(t,e,q(t,e,[[0,"#191208"],[1,"#050403"]])),R(i,e,E(.06)),t.strokeStyle="rgba(220,180,110,0.1)",t.lineWidth=r*.0018,i.strokeStyle=E(.5),i.lineWidth=r*.0018;let o=e.w+e.h;for(let c=-30;c<60;c++){let h=e.x+c/40*o;for(let u of[t,i])u.beginPath(),u.moveTo(h,e.y),u.lineTo(h-e.h,e.y+e.h),u.stroke()}let a=e.w>e.h*1.2,s=`700 ${a?e.h*.82:e.h*.8}px ${e.fontFamily}`,l=e.x+e.w*(a?.86:.56),f=e.y+e.h*(a?.34:.42);for(let c of[t,i])c.save(),c.beginPath(),c.rect(e.x,e.y,e.w,e.h),c.clip(),c.font=s,c.textAlign="center",c.textBaseline="middle",c===t?(c.fillStyle="#c79c52",c.fillText(e.letter,l,f)):(c.fillStyle=E(1),c.fillText(e.letter,l,f)),c.restore()},yt=e=>{R(e.foil,e,E(1))},se={eclipse:ct,fox:ft,orb:ut,nebula:dt,dunes:gt,sigil:pt,aura:bt,peaks:vt,monogram:xt,none:yt};var Tt=1400,le='"Helvetica Neue", Arial, sans-serif',wt='ui-monospace, "SF Mono", Menlo, Consolas, monospace',Le=()=>{if(typeof document>"u")return le;let e=getComputedStyle(document.body).getPropertyValue("--font-general").trim();return e?`${e}, ${le}`:le},Ie=async()=>{if(typeof document>"u"||!document.fonts)return;let e=Le();await Promise.all([400,500,600,700].map(t=>document.fonts.load(`${t} 40px ${e}`).catch(()=>[])))},Pe=new Map,Y=(e,t,i)=>{let r=`${e}:${t}x${i}`,o=Pe.get(r);return o||(o=document.createElement("canvas"),o.width=t,o.height=i,Pe.set(r,o)),o},j=e=>{let t=e.getContext("2d",{alpha:!1});if(!t)throw new Error("Couldn't create a drawing surface.");return t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",t},ce=class{constructor(t,i,r,o){this.w=i,this.h=r,this.u=i/100,this.settings=o,this.family=Le();let a=n=>{let s=j(Y(`${t}-${n}`,i,r));return s.fillStyle="#000",s.fillRect(0,0,i,r),s};this.color=a("color"),this.bare=a("bare"),this.height=a("height"),this.through=a("through"),this.color.fillStyle=o.stock,this.color.fillRect(0,0,i,r)}get all(){return[this.color,this.bare,this.height,this.through]}text(t,i,r,o){if(!t)return;let a=o.mono?wt:this.family,n=o.size,s=o.finish??this.settings.finish,l=h=>{h.font=`${o.weight??600} ${n}px ${a}`,h.textAlign=o.align??"left",h.textBaseline=o.baseline??"alphabetic","letterSpacing"in h&&(h.letterSpacing=`${(o.tracking??0)*n}px`)};if(l(this.color),o.maxWidth){let h=this.color.measureText(t).width;h>o.maxWidth&&(n=n*o.maxWidth/h)}let f=o.color??this.settings.ink,c=(h,u,m=1)=>{h.save(),l(h),h.globalAlpha=m,h.fillStyle=u,o.rotate?(h.translate(i,r),h.rotate(o.rotate),h.fillText(t,0,0)):h.fillText(t,i,r),h.restore()};s==="foil"?(c(this.color,f,o.alpha??1),c(this.bare,"#fff",o.alpha??1),c(this.through,"#000"),c(this.height,"#bbb")):s==="emboss"?(c(this.color,f,(o.alpha??1)*.92),c(this.through,"#000"),c(this.height,"#fff")):(c(this.color,f,o.alpha??1),c(this.through,"#000"),c(this.bare,"#000"),c(this.height,"#333"))}hairline(t,i,r,o,a,n,s=1){let l=new Path2D;l.roundRect(t,i,r,o,a),this.color.strokeStyle=this.settings.ink,this.color.globalAlpha=s,this.color.lineWidth=n,this.color.stroke(l),this.color.globalAlpha=1,this.bare.strokeStyle="#fff",this.bare.lineWidth=n,this.bare.stroke(l),this.height.strokeStyle="#999",this.height.lineWidth=n*1.4,this.height.stroke(l)}},St=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],he=(e,t)=>{let[i,r,o]=St(e);return`rgba(${i},${r},${o},${t})`},Et=(e,t)=>{e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,t.r??0),e.clip()},W=(e,t,i)=>{let{settings:r,text:o,upload:a}=t,n=r.artZoom,s=i.w*n,l=i.h*n,f=i.x+(i.w-s)*(.5+r.artX*.5),c=i.y+(i.h-l)*(.5+r.artY*.5);for(let h of[e.color,e.bare,e.height,e.through])h.save(),Et(h,i);if(a){let h=Mt(a),u=Math.max(s/h.w,l/h.h),m=h.w*u,p=h.h*u,d=f+(s-m)/2,g=c+(l-p)/2;e.bare.fillStyle="#fff",e.bare.fillRect(i.x,i.y,i.w,i.h);let v=Ct(a,Math.round(m),Math.round(p));e.bare.globalCompositeOperation="multiply",e.bare.drawImage(v.inverse,d,g,m,p),e.bare.globalCompositeOperation="source-over",e.color.drawImage(a,d,g,m,p),e.through.drawImage(v.luma,d,g,m,p)}else{let h=se[r.art]??se.none,u={color:e.color,foil:e.through,x:f,y:c,w:s,h:l,letter:((o.title||o.eyebrow||"A").trim()[0]??"A").toUpperCase(),fontFamily:e.family};r.art!=="none"?h(u):(e.bare.fillStyle="#fff",e.bare.fillRect(i.x,i.y,i.w,i.h))}for(let h of[e.color,e.bare,e.height,e.through])h.restore()},Mt=e=>{if(e instanceof HTMLImageElement)return{w:e.naturalWidth,h:e.naturalHeight};if(e instanceof HTMLVideoElement)return{w:e.videoWidth,h:e.videoHeight};let t=e;return{w:Number(t.width)||1,h:Number(t.height)||1}},Ct=(e,t,i)=>{let r=Math.max(2,Math.min(t,1400)),o=Math.max(2,Math.min(i,1400)),a=document.createElement("canvas");a.width=r,a.height=o;let n=a.getContext("2d"),s=Y("upload-inverse",r,o),l=Y("upload-luma",r,o),f=j(s),c=j(l);return n?(n.drawImage(e,0,0,r,o),n.globalCompositeOperation="source-in",n.fillStyle="#000",n.fillRect(0,0,r,o),f.fillStyle="#fff",f.fillRect(0,0,r,o),f.drawImage(a,0,0),c.fillStyle="#000",c.fillRect(0,0,r,o),c.drawImage(e,0,0,r,o),c.globalCompositeOperation="saturation",c.fillStyle="#000",c.fillRect(0,0,r,o),c.globalCompositeOperation="lighter",c.fillStyle="#262626",c.fillRect(0,0,r,o),{inverse:s,luma:l}):{inverse:s,luma:l}},H=(e,t,i,r,o,a,n={x:0,y:0,w:e.w,h:e.h})=>{let s=(l,f)=>{let c=l.createLinearGradient(t,i,r,o);return c.addColorStop(0,f(0)),c.addColorStop(.5,f(a*.62)),c.addColorStop(1,f(a)),c};e.color.fillStyle=s(e.color,l=>he(e.settings.stock,l)),e.color.fillRect(n.x,n.y,n.w,n.h),e.through.fillStyle=s(e.through,l=>`rgba(0,0,0,${l})`),e.through.fillRect(n.x,n.y,n.w,n.h),e.bare.fillStyle=s(e.bare,l=>`rgba(0,0,0,${l})`),e.bare.fillRect(n.x,n.y,n.w,n.h)},_e=(e,t,i)=>{let r=[];for(let o of t.split(`
`)){let a="";for(let n of o.split(/\s+/)){let s=a?`${a} ${n}`:n;e.measureText(s).width>i&&a?(r.push(a),a=n):a=s}a&&r.push(a)}return r},kt=(e,t,i,r,o)=>{let a=o*.16,n=new Path2D;n.roundRect(t,i,r,o,a),e.color.fillStyle="#e4c98e",e.color.fill(n),e.bare.fillStyle="#fff",e.bare.fill(n),e.through.fillStyle="#000",e.through.fill(n),e.height.fillStyle="#777",e.height.fill(n);let s=Math.max(1,o*.03),l=new Path2D;l.moveTo(t,i+o*.34),l.lineTo(t+r*.3,i+o*.34),l.moveTo(t,i+o*.66),l.lineTo(t+r*.3,i+o*.66),l.moveTo(t+r,i+o*.34),l.lineTo(t+r*.7,i+o*.34),l.moveTo(t+r,i+o*.66),l.lineTo(t+r*.7,i+o*.66),l.moveTo(t+r*.5,i),l.lineTo(t+r*.5,i+o*.26),l.moveTo(t+r*.5,i+o),l.lineTo(t+r*.5,i+o*.74),l.roundRect(t+r*.3,i+o*.26,r*.4,o*.48,o*.1),e.color.strokeStyle="rgba(60,40,10,0.65)",e.color.lineWidth=s,e.color.stroke(l),e.height.strokeStyle="#222",e.height.lineWidth=s*1.6,e.height.stroke(l)},Rt=(e,t,i,r,o)=>{let a=new Path2D;a.roundRect(t,i,r,o,o*.14),e.color.fillStyle="#e9edf4",e.color.fill(a),e.bare.fillStyle="#fff",e.bare.fill(a),e.through.fillStyle="#000",e.through.fill(a),e.height.save(),e.height.clip(a),e.height.strokeStyle="#aaa",e.height.lineWidth=Math.max(1,o*.012);let n=t+r/2,s=i+o/2;for(let l=0;l<36;l++){let f=l/36*Math.PI;e.height.beginPath(),e.height.ellipse(n,s,r*.62,o*.22,f,0,Math.PI*2),e.height.stroke()}e.height.restore()},Ue=(e,t,i,r,o,a,n=!1)=>{let s=7;for(let h=0;h<a.length;h++)s=s*31+a.charCodeAt(h)|0;let l=()=>(s=s*1664525+1013904223|0,(s>>>8&65535)/65535),f=n?o:r,c=0;for(;c<f;){let h=f*(.006+l()*.02),u=f*(.006+l()*.014),m=n?{x:t,y:i+c,w:r,h:Math.min(h,f-c)}:{x:t+c,y:i,w:Math.min(h,f-c),h:o};e.color.fillStyle=e.settings.ink,e.color.fillRect(m.x,m.y,m.w,m.h),e.bare.fillStyle="#fff",e.bare.fillRect(m.x,m.y,m.w,m.h),e.through.fillStyle="#000",e.through.fillRect(m.x,m.y,m.w,m.h),c+=h+u}},De=(e,t,i)=>{let r=new Path2D;r.roundRect(t.x,t.y,t.w,t.h,t.r??0),e.color.fillStyle=e.settings.stock,e.color.fill(r),e.bare.fillStyle=`rgb(${i*255},${i*255},${i*255})`,e.bare.fill(r),e.through.fillStyle="#000",e.through.fill(r)},At=(e,t)=>{let{text:i}=t,{w:r,h:o,u:a}=e;e.color.fillStyle=e.settings.ink,e.color.fillRect(0,0,r,o),e.bare.fillStyle="#fff",e.bare.fillRect(0,0,r,o);let n=3.4*a;De(e,{x:n,y:n,w:r-n*2,h:o-n*2,r:3.2*a},.035),e.text(i.title,7.5*a,14.2*a,{size:7.8*a,weight:600,maxWidth:62*a,tracking:-.01}),e.text(i.number,r-7.5*a,13.8*a,{size:2.9*a,weight:500,align:"right",mono:!0,finish:"ink",alpha:.75});let s={x:7.5*a,y:18*a,w:85*a,h:76*a,r:2*a};W(e,t,s),e.hairline(s.x,s.y,s.w,s.h,s.r??0,.32*a),e.text(i.eyebrow.toUpperCase(),7.5*a,101*a,{size:2.5*a,weight:600,tracking:.14,maxWidth:85*a}),e.color.font=`400 ${3.6*a}px ${e.family}`,_e(e.color,i.subtitle.replace(/\n/g," "),85*a).slice(0,4).forEach((c,h)=>{e.text(c,7.5*a,(107.2+h*5.2)*a,{size:3.6*a,weight:400,finish:"ink",alpha:.82})});let f=129.4*a;e.color.fillStyle=he(e.settings.ink,.35),e.color.fillRect(7.5*a,f,85*a,.22*a),e.bare.fillStyle="#fff",e.bare.fillRect(7.5*a,f,85*a,.22*a),e.text(`${i.number}`,7.5*a,133.6*a,{size:2*a,mono:!0,weight:500,finish:"ink",alpha:.6}),e.text("HOLO",r-7.5*a,133.6*a,{size:2.1*a,weight:700,align:"right",tracking:.2,finish:"foil"})},Pt=(e,t)=>{let{text:i}=t,{w:r,h:o,u:a}=e;W(e,t,{x:0,y:0,w:r,h:o}),H(e,0,o*.5,0,o,.9),H(e,0,o*.18,0,0,.5);let n=3*a;e.hairline(n,n,r-n*2,o-n*2,3.4*a,.3*a),e.text(i.eyebrow.toUpperCase(),8*a,10.8*a,{size:2.7*a,weight:600,tracking:.14,maxWidth:60*a}),e.text(i.number,r-8*a,10.8*a,{size:2.7*a,mono:!0,weight:500,align:"right",finish:"ink",alpha:.85}),e.color.font=`400 ${3.6*a}px ${e.family}`;let s=_e(e.color,i.subtitle.replace(/\n/g," "),82*a).slice(0,2),l=o-8.4*a;s.forEach((f,c)=>{e.text(f,8*a,l-(s.length-1-c)*5*a,{size:3.6*a,weight:400,finish:"ink",alpha:.86})}),e.text(i.title,8*a,l-s.length*5*a-1.4*a,{size:12*a,weight:600,maxWidth:84*a,tracking:-.015})},Ft=(e,t)=>{let{text:i}=t,{w:r,h:o,u:a}=e;W(e,t,{x:0,y:0,w:r,h:o}),H(e,r*.55,0,0,0,.72),H(e,0,o*.3,0,o,.92),e.text(i.eyebrow.toUpperCase(),6.5*a,9.4*a,{size:3.1*a,weight:600,tracking:.18,maxWidth:60*a}),kt(e,6.5*a,17*a,11.2*a,8.6*a),e.text(i.number,6.5*a,39*a,{size:5.6*a,mono:!0,weight:500,tracking:.04,maxWidth:87*a,finish:"emboss"}),e.text(i.title.toUpperCase(),6.5*a,54.8*a,{size:3.3*a,weight:600,tracking:.12,maxWidth:58*a}),e.text(i.subtitle.split(`
`)[0],6.5*a,48.2*a,{size:2.4*a,weight:500,finish:"ink",alpha:.72,maxWidth:58*a}),Rt(e,r-18.5*a,o-14*a,12*a,8.4*a)},Lt=(e,t)=>{let{text:i}=t,{w:r,h:o,u:a}=e;W(e,t,{x:0,y:0,w:r,h:o*.62}),H(e,0,o*.18,0,o*.62,1,{x:0,y:0,w:r,h:o*.62+1});let n=3*a;e.hairline(n,n,r-n*2,o-n*2,3.4*a,.3*a),e.text(i.eyebrow.toUpperCase(),9*a,12*a,{size:3*a,weight:700,tracking:.2,maxWidth:50*a}),e.text(i.number,r-9*a,12*a,{size:2.6*a,weight:500,align:"right",finish:"ink",alpha:.8,maxWidth:34*a}),e.text(i.title,9*a,76*a,{size:25*a,weight:600,tracking:-.03,maxWidth:82*a}),i.subtitle.split(`
`).filter(Boolean).slice(0,5).forEach((l,f)=>{let c=(88+(f?3.4:0)+f*7.8)*a;if(f===0){e.text(l,9*a,c,{size:3.6*a,weight:500,finish:"ink",alpha:.72,maxWidth:82*a});return}let h=new Path2D,u=1.3*a;h.moveTo(9*a,c-u*.7),h.lineTo(9*a+u*.8,c),h.lineTo(9*a+u*2.2,c-u*1.7),e.color.strokeStyle=e.settings.ink,e.color.lineWidth=.42*a,e.color.lineCap="round",e.color.stroke(h),e.bare.strokeStyle="#fff",e.bare.lineWidth=.42*a,e.bare.lineCap="round",e.bare.stroke(h),e.text(l,14*a,c,{size:4*a,weight:500,finish:"ink",alpha:.95,maxWidth:76*a})})},It=(e,t)=>{let{text:i}=t,{w:r,h:o,u:a}=e,n=74*a;W(e,t,{x:0,y:0,w:n,h:o}),H(e,0,o*.2,0,o,.88,{x:0,y:0,w:n,h:o}),De(e,{x:n,y:0,w:r-n,h:o},.1);let s=15;for(let l=0;l<=s;l++){let f=l/s*o,c=.42*a;for(let h of[e.color,e.bare,e.through,e.height])h.fillStyle="#000",h.beginPath(),h.arc(n,f,c,0,Math.PI*2),h.fill()}e.text(i.eyebrow,5.5*a,8.6*a,{size:2.6*a,weight:500,tracking:.04,finish:"ink",alpha:.9,maxWidth:62*a}),e.text(i.title,5.5*a,33.2*a,{size:9.6*a,weight:600,tracking:-.02,maxWidth:64*a}),e.text(i.subtitle.split(`
`)[0],5.5*a,38.6*a,{size:2.7*a,weight:500,finish:"ink",alpha:.85,maxWidth:64*a}),e.text(i.number,80*a,o-4*a,{size:3.6*a,weight:600,mono:!0,rotate:-Math.PI/2,maxWidth:35*a}),Ue(e,85.5*a,4*a,9*a,o-8*a,i.number||"holo",!0)},_t=(e,t)=>{let{text:i}=t,{w:r,u:o}=e,a=22*o;e.color.fillStyle=e.settings.ink,e.color.fillRect(0,0,r,a),e.bare.fillStyle="#fff",e.bare.fillRect(0,0,r,a),e.height.fillStyle="#222",e.height.fillRect(0,a-.2*o,r,.4*o),e.text(i.eyebrow.toUpperCase(),r/2,a-4.4*o,{size:3.4*o,weight:700,align:"center",tracking:.24,finish:"ink",color:e.settings.stock,maxWidth:84*o});let n={x:12*o,y:28*o,w:76*o,h:62*o,r:3*o};W(e,t,n),e.hairline(n.x,n.y,n.w,n.h,n.r??0,.34*o),e.text(i.title,r/2,103*o,{size:9.6*o,weight:600,align:"center",tracking:-.01,maxWidth:86*o}),e.text(i.subtitle.split(`
`)[0],r/2,110*o,{size:4*o,weight:500,align:"center",finish:"ink",alpha:.82,maxWidth:86*o}),Ue(e,12*o,117*o,52*o,13*o,i.number||"holo"),e.text(i.number,r-12*o,130*o,{size:2.8*o,mono:!0,weight:500,align:"right",finish:"ink",alpha:.75,maxWidth:22*o})},Ut={trading:At,fullart:Pt,membership:Ft,pricing:Lt,ticket:It,badge:_t},Dt=(e,t)=>{let{text:i}=t,{w:r,h:o,u:a}=e,n=Math.min(r,o);e.bare.fillStyle="#cfcfcf",e.bare.fillRect(0,0,r,o);let s=r/2,l=o/2,f=n*.42,c=54;e.height.strokeStyle="#999",e.height.lineWidth=Math.max(1,n*.0016),e.color.strokeStyle=he(e.settings.ink,.26),e.color.lineWidth=Math.max(1,n*.0012);for(let d=0;d<c;d++){let g=d/c*Math.PI*2;for(let v of[e.height,e.color]){v.beginPath();for(let x=0;x<=120;x++){let S=x/120*Math.PI*2,b=f*(.6+.4*Math.sin(5*S)),y=s+Math.cos(S+g)*b,w=l+Math.sin(S+g)*b;x?v.lineTo(y,w):v.moveTo(y,w)}v.stroke()}}let h=f*.34,u=new Path2D;u.arc(s,l,h,0,Math.PI*2),e.color.fillStyle=e.settings.stock,e.color.fill(u),e.bare.fillStyle="#222",e.bare.fill(u),e.height.fillStyle="#000",e.height.fill(u),e.hairline(s-h,l-h,h*2,h*2,h,Math.max(1,n*.003));let m=((i.title||i.eyebrow||"A").trim()[0]??"A").toUpperCase();e.text(m,s,l+h*.03,{size:h*1.05,weight:600,align:"center",baseline:"middle",finish:"foil"});let p=4*a;e.hairline(p,p,r-p*2,o-p*2,3*a,Math.max(1,.26*a)),e.text(i.eyebrow.toUpperCase(),s,p+n*.07,{size:n*.024,weight:600,align:"center",tracking:.22,finish:"foil",maxWidth:r*.8}),e.text(i.number,s,o-p-n*.045,{size:n*.022,mono:!0,weight:500,align:"center",finish:"foil",maxWidth:r*.8})},Bt=(e,t,i,r,o,a)=>{let n=Y(`${e}-maps`,t,i),s=j(n);s.fillStyle="#000",s.fillRect(0,0,t,i);let l=Y(`${e}-scratch`,t,i),f=j(l),c=(h,u)=>{f.globalCompositeOperation="source-over",f.drawImage(h,0,0),f.globalCompositeOperation="multiply",f.fillStyle=u,f.fillRect(0,0,t,i),s.globalCompositeOperation="lighter",s.drawImage(l,0,0)};return c(r,"#f00"),c(o,"#0f0"),c(a,"#00f"),s.globalCompositeOperation="source-over",n},Fe=(e,t,i,r,o)=>{let a=new ce(e,t,i,r.settings);return o(a,r),{albedo:a.color.canvas,maps:Bt(e,t,i,a.bare.canvas,a.height.canvas,a.through.canvas)}},fe=(e,t)=>{let i=e.longEdge??Tt,r=Math.max(16,Math.round(t.width*i)),o=Math.max(16,Math.round(t.height*i)),a=Fe("front",r,o,e,Ut[e.settings.template]);return{front:a,back:e.frontOnly?a:Fe("back",r,o,e,Dt)}};var I={template:"trading",art:"fox",foil:"spectrum",foilGain:1,foilScale:1,hue:0,chroma:1,sparkle:.7,artFoil:.35,frameFoil:1,foilTint:"#ffffff",glare:1,softness:.5,ambient:.9,bloom:.7,lightColor:"#ffffff",tilt:22,bounce:.55,sway:.6,gyro:!0,stock:"#141019",ink:"#fff1dc",edge:"#2a1a22",finish:"foil",radius:.042,thickness:.016,relief:1,artZoom:1,artX:0,artY:0,background:"#0b0b10",glowColor:"#e3242b",glow:.8},Oe=D(I.template,I.radius,I.thickness),Gt=85/76,ue=null,He=()=>(ue||(document.body.style.setProperty("--font-general",'"Inter"'),ue=Ie()),ue),Be=new Map,me=e=>{let t=Be.get(e);return t||(t=new Promise((i,r)=>{let o=new Image;o.decoding="async",o.onload=()=>i(o),o.onerror=()=>r(new Error(`Couldn't load ${e}`)),o.src=e}),Be.set(e,t)),t},We=e=>{let i=Math.round(1100/Gt),r=document.createElement("canvas");r.width=1100,r.height=i;let o=r.getContext("2d");if(!o)return r;let a=.07,n=Math.min(1100*(1-a*2)/e.naturalWidth,i*(1-a*2)/e.naturalHeight),s=e.naturalWidth*n,l=e.naturalHeight*n;return o.imageSmoothingQuality="high",o.drawImage(e,(1100-s)/2,(i-l)/2,s,l),r},ze=e=>({eyebrow:e.eyebrow,title:e.title,subtitle:e.subtitle,number:e.number}),Xe=e=>({src:e.dataset.holoSrc??"",title:e.dataset.holoTitle??"",eyebrow:e.dataset.holoEyebrow??"",subtitle:e.dataset.holoSub??"",number:e.dataset.holoNumber??""}),Nt=async e=>{let t=Xe(e);await He();let i=await me(t.src),r=document.createElement("canvas");r.className="holo-canvas",r.style.cssText="position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:pan-y",e.appendChild(r);let o;try{o=new K(e,r,I)}catch{r.remove();return}let a=(n,s)=>{let l=fe({settings:I,text:ze(t),upload:We(n)},Oe);o.setSheets(l,{settings:I,fade:s})};a(i,0),e.classList.add("holo-live"),e.addEventListener("holo:art",n=>{let s=n.detail;me(s).then(l=>a(l,.45))})},Q=null,Ge=Promise.resolve(),$e=(e,t=700,i={yaw:.2,pitch:.1})=>{let r=Ge.then(async()=>{await He();let o=await me(e.src);if(!Q||Q.size!==t){let c=document.createElement("div");c.style.cssText=`position:fixed;left:-${t*3}px;top:0;width:${t}px;height:${t}px;pointer-events:none`,document.body.appendChild(c);let h=document.createElement("canvas");c.appendChild(h),Q={card:new K(c,h,I,!0,!0),size:t}}let{card:a}=Q,n=fe({settings:I,text:ze(e),upload:We(o),frontOnly:!0,longEdge:1200},Oe);a.setSheets(n,{settings:I,fade:0});let s=a;s.yaw.x=i.yaw,s.yaw.v=0,s.pitch.x=i.pitch,s.pitch.v=0,s.aim.x=.25,s.aim.y=.45;let l=document.createElement("canvas");l.width=t,l.height=t;let f=l.getContext("2d");if(!f)throw new Error("No 2D canvas.");return a.capture(t,t,f,!0),new Promise((c,h)=>l.toBlob(u=>u?c(u):h(new Error("Still failed.")),"image/png"))});return Ge=r.catch(()=>{}),r},Ot=async()=>{let e=Array.from(document.querySelectorAll("img[data-holo-pending]"));if(e.length)for(let t of e)try{if(Q?.card.software)return;let i=await $e(Xe(t));t.src=URL.createObjectURL(i),t.removeAttribute("data-holo-pending"),t.classList.add("holo-still")}catch{return}},Ne=()=>{document.querySelectorAll("[data-holo-live]").forEach(t=>{Nt(t).catch(i=>console.error("Holo card:",i))}),(window.requestIdleCallback??(t=>setTimeout(t,300)))(()=>void Ot())};window.VigiHolo={renderStill:$e,SETTINGS:I};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ne):Ne();})();
