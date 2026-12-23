"use strict";(()=>{var V=(l,e,t,o,c)=>{let i=0;t[0]=0,o[0]=-1e20,o[1]=1e20;for(let r=1;r<c;r++){let n=(l[r]+r*r-(l[t[i]]+t[i]*t[i]))/(2*r-2*t[i]);for(;n<=o[i];)i--,n=(l[r]+r*r-(l[t[i]]+t[i]*t[i]))/(2*r-2*t[i]);i++,t[i]=r,o[i]=n,o[i+1]=1e20}i=0;for(let r=0;r<c;r++){for(;o[i+1]<r;)i++;e[r]=(r-t[i])*(r-t[i])+l[t[i]]}},$=(l,e,t)=>{let o=Math.max(e,t),c=new Float64Array(o),i=new Float64Array(o),r=new Int32Array(o),n=new Float64Array(o+1);for(let h=0;h<e;h++){for(let u=0;u<t;u++)c[u]=l[u*e+h];V(c,i,r,n,t);for(let u=0;u<t;u++)l[u*e+h]=i[u]}for(let h=0;h<t;h++){for(let u=0;u<e;u++)c[u]=l[h*e+u];V(c,i,r,n,e);for(let u=0;u<e;u++)l[h*e+u]=i[u]}},K=(l,e,t,o,c,i)=>{let r=1/(2*i+1),n=0;for(let h=0;h<=i&&h<c;h++)n+=l[t+h*o];for(let h=0;h<c;h++)e[t+h*o]=n*r,h+i+1<c&&(n+=l[t+(h+i+1)*o]),h-i>=0&&(n-=l[t+(h-i)*o])},Y=(l,e,t,o)=>{let c=new Float32Array(e*t);for(let i=0;i<3;i++){for(let r=0;r<t;r++)K(l,c,r*e,1,e,o);for(let r=0;r<e;r++)K(c,l,r,e,t,o)}},se=(l,e,t)=>{let o=new Float32Array(e*t),c=0;for(let s=0;s<e*t;s++)l[s*4+3]<250&&c++;if(c>e*t*.01){for(let s=0;s<e*t;s++)o[s]=l[s*4+3]/255;return o}let i=0,r=0,n=0,h=0,u=s=>{i+=l[s*4],r+=l[s*4+1],n+=l[s*4+2],h++};for(let s=0;s<e;s++)u(s),u((t-1)*e+s);for(let s=0;s<t;s++)u(s*e),u(s*e+e-1);i/=h,r/=h,n/=h;for(let s=0;s<e*t;s++){let d=Math.max(Math.abs(l[s*4]-i),Math.abs(l[s*4+1]-r),Math.abs(l[s*4+2]-n));o[s]=Math.min(1,Math.max(0,(d-24)/48))}return o},J=(l,e,t)=>{let{field:o,width:c,height:i}=l,r=Math.min(Math.max(e,.5),c-.5),n=Math.min(Math.max(t,.5),i-.5),h=Math.min(Math.floor(r-.5),c-2),u=Math.min(Math.floor(n-.5),i-2),s=r-.5-h,d=n-.5-u,v=u*c+h,g=o[v]+(o[v+1]-o[v])*s,y=o[v+c]+(o[v+c+1]-o[v+c])*s;return g+(y-g)*d+Math.hypot(e-r,t-n)},le=l=>{let e=l.naturalWidth||l.width,t=l.naturalHeight||l.height;if(!e||!t)return null;let o=560/Math.max(e,t),c=Math.max(2,Math.round(e*o)),i=Math.max(2,Math.round(t*o)),r=document.createElement("canvas");r.width=c,r.height=i;let n=r.getContext("2d",{willReadFrequently:!0});return n?(n.drawImage(l,0,0,c,i),n.getImageData(0,0,c,i)):null},Q=l=>{let e=le(l);return e?ce(e.data,e.width,e.height):null},ce=(l,e,t)=>{let o=se(l,e,t),c=e,i=t,r=-1,n=-1;for(let a=0;a<t;a++)for(let f=0;f<e;f++)o[a*e+f]<=.01||(f<c&&(c=f),f>r&&(r=f),a<i&&(i=a),a>n&&(n=a));if(r<0)return null;let h=r-c+1,u=n-i+1,s=Math.ceil(Math.max(h,u)*.25)+2,d=h+s*2,v=u+s*2,g=new Float32Array(d*v),y=new Float32Array(d*v);for(let a=0;a<v;a++)for(let f=0;f<d;f++){let M=f-s+c,k=a-s+i,G=M>=0&&k>=0&&M<e&&k<t?o[k*e+M]:0,E=a*d+f;if(G>=1)g[E]=0,y[E]=1e20;else if(G<=0)g[E]=1e20,y[E]=0;else{let m=.5-G;g[E]=m>0?m*m:0,y[E]=m<0?m*m:0}}$(g,d,v),$(y,d,v);let w=new Float32Array(d*v);for(let a=0;a<d*v;a++)w[a]=Math.sqrt(g[a])-Math.sqrt(y[a]);let F=[];for(let a=1;a<v-1;a++)for(let f=1;f<d-1;f++){let M=a*d+f,k=w[M];if(k>0||w[M-1]<=0&&w[M+1]<=0&&w[M-d]<=0&&w[M+d]<=0)continue;let G=w[M+1]-w[M-1],E=w[M+d]-w[M-d],m=Math.hypot(G,E)||1;F.push(f+.5-k*G/m,a+.5-k*E/m)}let x=Math.max(1,Math.ceil(F.length/2/3e3))*2,L=[];for(let a=0;a<F.length;a+=x)L.push(F[a],F[a+1]);let A=Math.max(h,u),P=Math.ceil(A*.7/4),S=Math.ceil(h/4)+P*2,T=Math.ceil(u/4)+P*2,D=new Float32Array(S*T);for(let a=0;a<v;a++){let f=Math.floor((a-s)/4)+P;for(let M=0;M<d;M++){let k=Math.floor((M-s)/4)+P;D[f*S+k]+=Math.exp(-Math.abs(w[a*d+M])/1.5)/16}}let U=D.slice(),_=Math.max(1,Math.round(A*.035/4)),I=Math.max(2,Math.round(A*.13/4));Y(D,S,T,_),Y(U,S,T,I);let O=Math.sqrt(2*Math.PI*(_*_+_))*4/3,B=Math.sqrt(2*Math.PI*(I*I+I))*4/3,C=new Float32Array(S*T*2);for(let a=0;a<S*T;a++)C[a*2]=D[a]*O,C[a*2+1]=U[a]*B;return{field:w,edges:L,width:d,height:v,pad:s,logoWidth:h,logoHeight:u,glow:C,glowWidth:S,glowHeight:T,glowOffset:s-P*4}},N=(l,e,t)=>{let{edges:o,logoWidth:c,logoHeight:i}=l,r=o.length/2;if(r<2)return null;let n=Math.max(c,i),h=Math.floor(Math.random()*r);if(t){let d=!1;for(let v=0;v<40&&!d;v++){let g=Math.floor(Math.random()*r);Math.hypot(o[g*2]-t.x,o[g*2+1]-t.y)<t.radius&&(h=g,d=!0)}if(!d)return null}let u=o[h*2],s=o[h*2+1];for(let d=0;d<24;d++){let v=Math.floor(Math.random()*r),g=o[v*2],y=o[v*2+1],w=Math.hypot(g-u,y-s);if(w<n*.08||w>n*.3)continue;let F=-(y-s)/w,x=(g-u)/w,L=w*(.2+Math.random()*.3),A=(u+g)/2,P=(s+y)/2,S=J(l,A+F*L,P+x*L),T=J(l,A-F*L,P-x*L);if(!(Math.max(S,T)<=0))return{ax:u,ay:s,bx:g,by:y,bow:S>=T?L:-L,seed:1+Math.random()*60,born:e,life:.35+Math.random()*.45}}return null};var W=5,z=3,Z=`#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,ee=`#version 300 es
precision highp float;
precision highp int;

uniform sampler2D tFieldFrom;
uniform sampler2D tGlowFrom;
uniform sampler2D tFieldTo;
uniform sampler2D tGlowTo;
uniform vec4 uMapFrom;
uniform vec4 uSizeFrom;
uniform vec4 uMapTo;
uniform vec4 uSizeTo;
uniform float uMorph;
uniform vec2 uResolution;
uniform float uUnit;
uniform float uTime;
uniform float uPresence;
uniform vec3 uHover;
uniform float uHoverRadius;
uniform vec4 uPulses[${z}];
uniform float uPulseBoost;
uniform float uFlash;
uniform vec3 uColor;
uniform vec3 uGlowColor;
uniform float uIntensity;
uniform float uGlow;
uniform float uThickness;
uniform float uStrands;
uniform float uBend;
uniform float uCrackle;
uniform float uFlicker;
uniform float uFill;
uniform float uInk;
uniform vec4 uArcEnds[${W}];
uniform vec4 uArcShape[${W}];

in vec2 vUv;
out vec4 fragColor;

uint scramble(uint x) {
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return x;
}

float fieldAt(sampler2D tex, vec4 map, vec4 size, vec2 p) {
  vec2 f = (p - map.xy) / map.z;
  vec2 c = clamp(f, vec2(0.5), size.xy - 0.5);
  return (textureLod(tex, c / size.xy, 0.0).r + length(f - c)) * map.z;
}

vec2 glowAt(sampler2D tex, vec4 map, vec4 size, vec2 p) {
  vec2 f = (p - map.xy) / map.z - map.w;
  return textureLod(tex, f / (size.zw * ${4}.0), 0.0).rg;
}

float shape(vec2 p, float k) {
  float to = fieldAt(tFieldTo, uMapTo, uSizeTo, p);
  if (k >= 1.0) return to;
  return mix(fieldAt(tFieldFrom, uMapFrom, uSizeFrom, p), to, k);
}

vec2 aura(vec2 p, float k) {
  vec2 to = glowAt(tGlowTo, uMapTo, uSizeTo, p);
  if (k >= 1.0) return to;
  return mix(glowAt(tGlowFrom, uMapFrom, uSizeFrom, p), to, k);
}

vec4 corner(ivec2 c, uint seed) {
  uint h = scramble(uint(c.x) * 0x8da6b343u + uint(c.y) * 0xd8163841u + seed * 0xcb1ab31fu);
  return vec4(uvec4(h, h >> 8u, h >> 16u, h >> 24u) & 255u) / 127.5 - 1.0;
}

vec2 drift(vec2 p, uint seed, out mat2 jac) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  ivec2 c = ivec2(i);
  vec4 ga = corner(c, seed);
  vec4 gb = corner(c + ivec2(1, 0), seed);
  vec4 gc = corner(c + ivec2(0, 1), seed);
  vec4 gd = corner(c + ivec2(1, 1), seed);
  vec2 fb = f - vec2(1.0, 0.0);
  vec2 fc = f - vec2(0.0, 1.0);
  vec2 fd = f - vec2(1.0);
  vec2 va = vec2(dot(ga.xy, f), dot(ga.zw, f));
  vec2 vb = vec2(dot(gb.xy, fb), dot(gb.zw, fb));
  vec2 vc = vec2(dot(gc.xy, fc), dot(gc.zw, fc));
  vec2 vd = vec2(dot(gd.xy, fd), dot(gd.zw, fd));
  vec2 k = va - vb - vc + vd;
  vec4 g = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd);
  jac = mat2(
    g.xy + du * (u.yx * k.x + vec2(vb.x - va.x, vc.x - va.x)),
    g.zw + du * (u.yx * k.y + vec2(vb.y - va.y, vc.y - va.y))
  );
  return va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
}

float wobble(vec2 p, uint seed) {
  mat2 jac;
  return drift(p, seed, jac).x;
}

vec2 ripple(vec2 p, out float surge) {
  vec2 push = vec2(0.0);
  surge = 0.0;
  float width = uUnit * 10.0;
  for (int i = 0; i < ${z}; i++) {
    vec4 pulse = uPulses[i];
    if (pulse.w <= 0.0) continue;
    vec2 d = p - pulse.xy;
    float dist = length(d);
    float front = (dist - pulse.z * uUnit * 150.0) / width;
    float env = exp(-front * front) * pulse.w * exp(-pulse.z * 1.7) * smoothstep(0.0, uUnit * 8.0, dist);
    push += d / max(dist, 1.0) * env * cos(front * 2.2) * uUnit * 7.5;
    surge += env;
  }
  return push;
}

vec2 wander(vec2 p, float t, uint seed, float reachScale, out mat2 jac, out vec2 sway) {
  vec2 q = p / uUnit;
  mat2 ja;
  mat2 jb;
  mat2 jc;
  mat2 jd;
  vec2 a = drift(q * 0.028 + vec2(t * 0.29, t * 0.21), seed, ja);
  vec2 b = drift(q * 0.085 + a * 0.4 + vec2(t * 0.83, -t * 0.61) + 17.0, seed + 1u, jb);
  vec2 c = drift(p / 9.0 + b * 0.6 + vec2(t * 1.9, t * 1.3) + 5.0, seed + 2u, jc);
  vec2 d = drift(p / 4.1 + vec2(-t * 2.7, t * 2.2) + 11.0, seed + 3u, jd);
  float bendAmp = uBend * 8.0 * reachScale;
  float rippleAmp = uBend * 3.2 * reachScale;
  float crinkleAmp = uCrackle * 1.5 * reachScale;
  jac = ja * (0.028 * bendAmp) + jb * (0.085 * rippleAmp) + jc * (crinkleAmp / 9.0) + jd * (crinkleAmp * 0.35 / 4.1);
  sway = (a * bendAmp + b * rippleAmp) * uUnit;
  return sway + (c + d * 0.35) * crinkleAmp;
}

vec2 glowShape(float line, float spread, float w) {
  float x = abs(line);
  float y = abs(spread);
  return vec2(exp(-x * x / (w * w * 0.5)) + exp(-y / (w * 2.2)) * 0.6, exp(-y / (w * 4.5)) * 0.5);
}

void addArc(vec2 p, vec4 ends, vec4 info, float t, inout vec3 light, inout float energy, inout float hot) {
  if (info.y < 0.002) return;
  vec2 ab = ends.zw - ends.xy;
  float len = max(length(ab), 1.0);
  vec2 dir = ab / len;
  vec2 rel = p - ends.xy;
  float s = dot(rel, dir);
  float h = dot(rel, vec2(-dir.y, dir.x));
  float margin = abs(info.x) + uCrackle * (2.0 + len * 0.08) + uThickness * 12.0 + 10.0;
  if (s < -margin || s > len + margin || abs(h) > margin) return;
  float u = clamp(s / len, 0.0, 1.0);
  float taper = sin(3.14159265 * u);
  float bendSlope = s > 0.0 && s < len ? 3.14159265 / len * cos(3.14159265 * u) : 0.0;
  float beyond = max(-s, 0.0) + max(s - len, 0.0);
  for (int c = 0; c < 2; c++) {
    uint seed = uint(info.z * 131.0) + uint(c) * 29u + 7u;
    float jag = 0.0;
    float jagSlope = 0.0;
    float wave = max(len * 0.3, 14.0);
    float weight = uCrackle * (1.5 + len * 0.05) * (c == 0 ? 1.0 : 1.5);
    for (int o = 0; o < 3; o++) {
      mat2 jac;
      float n = drift(vec2(s / wave + info.z * 3.0, t * (1.4 + float(o) * 1.1)), seed + uint(o), jac).x;
      jag += n * weight;
      jagSlope += jac[0].x * weight / wave;
      wave *= 0.42;
      weight *= 0.4;
    }
    float offset = (info.x + jag) * taper;
    float offsetSlope = (info.x + jag) * bendSlope + jagSlope * taper;
    float across = (h - offset) / sqrt(1.0 + offsetSlope * offsetSlope);
    float gap = length(vec2(beyond, across));
    float w = uThickness * (c == 0 ? 0.9 : 0.6);
    vec2 g = glowShape(gap, gap, w);
    float k = info.y * (c == 0 ? 1.0 : 0.45);
    light += (uColor * g.x + uGlowColor * g.y * uGlow) * k;
    energy += (g.x + g.y * uGlow) * k;
    hot += exp(-gap * gap / (w * w * 0.16)) * k * (c == 0 ? 1.0 : 0.0);
  }
}

void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uResolution;
  float t = uTime;
  vec3 light = vec3(0.0);
  float energy = 0.0;
  float hot = 0.0;

  float surge;
  vec2 pr = p - ripple(p, surge);
  float k = uMorph >= 1.0 ? 1.0 : smoothstep(0.0, 1.0, clamp(uMorph * 1.7 - 0.35 + 0.35 * wobble(p / uUnit * 0.018, 41u), 0.0, 1.0));
  float transit = uMorph >= 1.0 ? 0.0 : sin(3.14159265 * uMorph);
  float base = shape(pr, k);

  vec2 toHover = p - uHover.xy;
  float heat = min(uHover.z * exp(-dot(toHover, toHover) / (uHoverRadius * uHoverRadius)) + surge * 1.4 + transit * 0.5, 2.0);
  float heatCap = min(uHover.z + uPulseBoost * 1.4 + transit * 0.5, 2.0);
  float breath = 1.0 + uFlicker * 0.6 * wobble(vec2(t * 2.1, 7.0), 3u);
  float grow = uPresence;

  float edge = abs(base);
  vec2 halo = aura(pr, k);
  float ink = uInk;
  float bloom = (halo.x * 0.16 + halo.y * 0.08) * (1.0 - ink * 0.65) * uGlow * (1.0 + heat * 1.2);
  float body = smoothstep(0.75, -0.75, base) * uFill * (0.06 + 1.2 * min(halo.x, 1.0)) * (1.0 + heat * 0.5);
  light += uGlowColor * bloom * grow * grow;
  energy += bloom * grow * grow;

  float reachScale = mix(0.15, 1.0, grow) * (1.0 + heat * 0.9);
  float reach = (uUnit * uBend * 16.0 + uCrackle * 3.0) * (1.0 + heatCap * 0.9) + uThickness * 20.0 + 8.0;
  if (edge < reach && grow > 0.0) {
    float fade = smoothstep(reach, reach * 0.55, edge);
    vec2 q = pr / uUnit;
    float count = min(uStrands + heat * 2.5, 6.0);
    float limit = min(uStrands + heatCap * 2.5, 6.0);
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      if (fi >= limit) break;
      float present = clamp(count - fi, 0.0, 1.0);
      if (present <= 0.0) continue;
      uint seed = uint(i) * 7u + 3u;
      mat2 jac;
      vec2 sway;
      float lead = i == 0 ? 1.0 : 0.0;
      vec2 warped = pr + wander(pr, t * (1.0 + fi * 0.19), seed, reachScale * mix(0.6 + fi * 0.2, 0.7, lead), jac, sway);
      float dw = shape(warped, k);
      vec2 slope = vec2(shape(warped + vec2(1.0, 0.0), k), shape(warped + vec2(0.0, 1.0), k)) - dw;
      float d = dw / max(length(slope + jac * slope), 0.3);
      float spread = shape(pr + sway, k);
      float swell = 0.5 + 0.5 * wobble(q * 0.06 + vec2(t * 0.9, fi * 5.1 - t * 0.6), seed + 8u);
      float w = uThickness * mix(0.5, 1.0, lead) * (0.5 + swell);
      float vis = mix(0.3 + 0.45 * smoothstep(-0.25, 0.2, wobble(q * 0.035 + vec2(t * 0.21, fi * 3.7), seed + 5u)), 1.0, lead);
      float spark = 1.0 - uFlicker * 0.3 * (0.5 + 0.5 * wobble(vec2(t * 6.0, fi * 2.3), seed + 6u));
      float weight = max(vis, heat * 0.85) * spark * fade * present * (0.7 + 0.6 * swell);
      vec2 g = glowShape(d, spread, w) * weight;
      float soft = mix(1.0, mix(0.5, 1.0, lead), ink);
      vec3 stroke = mix(uColor, uGlowColor, ink * (1.0 - lead) * 0.65);
      float haze = uGlow * (1.0 + heat) * (1.0 - ink * 0.7);
      light += stroke * g.x * soft + uGlowColor * g.y * haze;
      energy += g.x * soft + g.y * haze;
      hot += exp(-d * d / (w * w * 0.16)) * lead * weight;
    }
    light *= grow;
    energy *= grow;
  }

  for (int i = 0; i < ${W}; i++) addArc(pr, uArcEnds[i], uArcShape[i], t, light, energy, hot);

  float gain = uIntensity * breath * (1.0 + heat * 0.45) * (1.0 + uFlash * 0.3) * 1.4;
  float alpha = 1.0 - exp(-energy * gain);
  vec3 color = mix(1.0 - exp(-light * gain), alpha * light / max(energy, 1e-4), ink);
  color = mix(color, vec3(alpha), clamp(hot * grow, 0.0, 1.0) * ink * 0.85);
  float tint = (1.0 - exp(-body * gain * 1.2)) * grow * grow * (1.0 - ink * 0.82);
  color += uGlowColor * tint * (1.0 - alpha);
  alpha += tint * (1.0 - alpha);
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  alpha = clamp(alpha + grain, 0.0, 1.0);
  fragColor = vec4(clamp(color + grain, 0.0, alpha), alpha);
}
`;var he=4e6,fe=.6,H=45,de=19,me=10,X=class{constructor(e){this.scale=1;this.gaps=new Float32Array(H);this.count=0;this.skip=30;this.ceiling=1;this.calm=0;this.floor=e}sample(e){if(!(e>0&&e<1e3))return!1;if(this.skip>0)return this.skip--,!1;if(this.gaps[this.count++]=e,this.count<H)return!1;this.count=0;let t=0,o=0;for(let r=0;r<H;r++){let n=this.gaps[r];o+=n,n>de&&t++}let c=o/H,i=this.scale;return t>H/10?(this.ceiling=this.scale,i=this.scale*Math.max(.7,Math.min(.9,Math.sqrt(14/c))),this.calm=0):t<=1&&this.scale<this.ceiling&&++this.calm>=me&&(i=Math.min(this.ceiling*.95,this.scale*1.08),this.calm=0),i=Math.round(Math.min(1,Math.max(this.floor,i))*40)/40,i===this.scale?!1:(this.scale=i,this.skip=10,!0)}reset(){this.count=0,this.skip=30,this.calm=0,this.ceiling=1}},te=["intensity","glow","thickness","bend","crackle","fill"],oe=l=>{let e=String(l||"").replace("#","");e.length===3&&(e=e.replace(/./g,o=>o+o));let t=parseInt(e.slice(0,6),16);return Number.isNaN(t)?[1,1,1]:[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},pe=["tFieldFrom","tGlowFrom","tFieldTo","tGlowTo","uMapFrom","uSizeFrom","uMapTo","uSizeTo","uMorph","uResolution","uUnit","uTime","uPresence","uHover","uHoverRadius","uPulses","uPulseBoost","uFlash","uColor","uGlowColor","uIntensity","uGlow","uThickness","uStrands","uBend","uCrackle","uFlicker","uFill","uInk","uArcEnds","uArcShape"],re=(l,e,t)=>{let o=l.createShader(e);if(!o)throw new Error("Couldn't create a shader.");if(l.shaderSource(o,t),l.compileShader(o),!l.getShaderParameter(o,l.COMPILE_STATUS)&&!l.isContextLost()){let c=l.getShaderInfoLog(o);throw l.deleteShader(o),new Error(`Live Wire shader failed to compile: ${c??""}`)}return o},ie=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},q=class{constructor(e,t,o,c={}){this.buffers=[];this.arcEnds=new Float32Array(W*4);this.arcShape=new Float32Array(W*4);this.pulseData=new Float32Array(z*4);this.pointer={x:0,y:0,over:!1};this.hover={x:0,y:0,vx:0,vy:0,power:0};this.sparks=[];this.pulses=[];this.hues=[[1,1,1],[1,1,1]];this.shown={intensity:0,glow:0,thickness:0,bend:0,crackle:0,fill:0};this.fade=null;this.incoming=null;this.target=0;this.pending=null;this.morph=1;this.burst=null;this.progress=0;this.ink=0;this.settled=!1;this.time=0;this.width=1;this.height=1;this.raf=0;this.last=performance.now();this.visible=!0;this.disposed=!1;this.lost=!1;this.budget=new X(fe);this.rescale=!1;this.onLost=e=>{e.preventDefault(),this.lost=!0,cancelAnimationFrame(this.raf),this.raf=0};this.onRestored=()=>{this.disposed||(this.lost=!1,this.initGL(),this.start())};this.resize=(e=this.budget.scale)=>{this.width=Math.max(1,this.container.clientWidth),this.height=Math.max(1,this.container.clientHeight);let t=Math.min(window.devicePixelRatio||1,2,Math.sqrt(he/(this.width*this.height)))*e;this.canvas.width=Math.round(this.width*t),this.canvas.height=Math.round(this.height*t)};this.frame=e=>{this.raf=0;let t=e-this.last,o=Math.min(.05,Math.max(0,t/1e3));this.last=e,this.rescale&&(this.rescale=!1,this.resize()),this.draw(e,o),this.morph>=1&&this.budget.sample(t)&&(this.rescale=!0),this.visible&&!this.disposed&&!this.lost&&(this.raf=requestAnimationFrame(this.frame))};this.onMove=e=>{let t=this.container.getBoundingClientRect();this.pointer.x=e.clientX-t.left,this.pointer.y=e.clientY-t.top,this.pointer.over=!0};this.onDown=e=>{this.onMove(e),!(!this.params.interactive||this.reducedMotion)&&(this.pulses.push({x:this.pointer.x,y:this.pointer.y,born:performance.now()}),this.pulses.length>z&&this.pulses.shift(),this.burst={x:this.pointer.x,y:this.pointer.y})};this.onLeave=()=>{this.pointer.over=!1};this.container=e,this.canvas=t,this.params=o;let i=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!i)throw new Error("WebGL2 is not available.");this.gl=i,this.initGL(),this.reducedMotion=c.reducedMotion??window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,t.addEventListener("webglcontextlost",this.onLost),t.addEventListener("webglcontextrestored",this.onRestored),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointerleave",this.onLeave),e.addEventListener("pointercancel",this.onLeave),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.intersectionObserver=new IntersectionObserver(([r])=>{this.visible=r.isIntersecting,this.start()}),this.intersectionObserver.observe(e),this.resize(),this.start()}setParams(e){this.params=e}fadeLook(e){this.settled&&(this.fade={start:performance.now(),dur:Math.max(1,e*1e3),hues:[[...this.hues[0]],[...this.hues[1]]],knobs:{...this.shown}},this.budget.reset())}setShape(e){this.incoming=e,this.budget.reset()}get aspect(){return this.width/this.height}renderNow(){this.budget.scale<1&&(this.resize(1),this.rescale=!0),this.draw(this.last,0)}dispose(){this.disposed=!0,this.visible=!1,cancelAnimationFrame(this.raf),this.raf=0,this.resizeObserver.disconnect(),this.intersectionObserver.disconnect();let e=this.container;if(e.removeEventListener("pointermove",this.onMove),e.removeEventListener("pointerdown",this.onDown),e.removeEventListener("pointerleave",this.onLeave),e.removeEventListener("pointercancel",this.onLeave),this.canvas.removeEventListener("webglcontextlost",this.onLost),this.canvas.removeEventListener("webglcontextrestored",this.onRestored),this.lost)return;let t=this.gl;for(let o of this.slots)t.deleteTexture(o.field),t.deleteTexture(o.glow);for(let o of this.buffers)t.deleteBuffer(o);t.deleteVertexArray(this.vao),t.deleteProgram(this.program),t.getExtension("WEBGL_lose_context")?.loseContext()}initGL(){let e=this.gl;e.clearColor(0,0,0,0),e.disable(e.DEPTH_TEST),e.disable(e.BLEND);let t=e.createProgram();if(!t)throw new Error("Couldn't create a program.");let o=re(e,e.VERTEX_SHADER,Z),c=re(e,e.FRAGMENT_SHADER,ee);if(e.attachShader(t,o),e.attachShader(t,c),e.linkProgram(t),e.deleteShader(o),e.deleteShader(c),!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw new Error(`Live Wire program failed to link: ${e.getProgramInfoLog(t)??""}`);this.program=t;let i=e.createVertexArray();if(!i)throw new Error("Couldn't create a vertex array.");this.vao=i,e.bindVertexArray(i);let r=(s,d)=>{let v=e.createBuffer();if(!v)throw new Error("Couldn't create a buffer.");e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferData(e.ARRAY_BUFFER,new Float32Array(d),e.STATIC_DRAW);let g=e.getAttribLocation(t,s);return g>=0&&(e.enableVertexAttribArray(g),e.vertexAttribPointer(g,2,e.FLOAT,!1,0,0)),v};this.buffers=[r("position",[-1,-1,3,-1,-1,3]),r("uv",[0,0,2,0,0,2])],e.bindVertexArray(null);let n={};for(let s of pe)n[s]=e.getUniformLocation(t,s);this.loc=n;let h=()=>({shape:null,field:this.makeTexture(e.R16F,e.RED,1,1,new Float32Array([1e3])),glow:this.makeTexture(e.RG16F,e.RG,1,1,new Float32Array([0,0]))}),u=this.slots?[this.slots[0].shape,this.slots[1].shape]:[null,null];this.slots=[h(),h()],this.slots.forEach((s,d)=>{let v=u[d];v&&this.load(s,v)})}makeTexture(e,t,o,c,i){let r=this.gl,n=r.createTexture();if(!n)throw new Error("Couldn't create a texture.");return r.bindTexture(r.TEXTURE_2D,n),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),this.upload(n,e,t,o,c,i),n}upload(e,t,o,c,i,r){let n=this.gl;n.bindTexture(n.TEXTURE_2D,e),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,t,c,i,0,o,n.FLOAT,r)}load(e,t){let o=this.gl;e.shape=t,this.upload(e.field,o.R16F,o.RED,t.width,t.height,t.field),this.upload(e.glow,o.RG16F,o.RG,t.glowWidth,t.glowHeight,t.glow)}place(e){let t=this.params,{width:o,height:c}=this,i=Math.max(1e-4,Math.min(o*t.scale/e.logoWidth,c*t.scale/e.logoHeight));return{fit:i,ox:o/2-(e.pad+e.logoWidth/2)*i,oy:c/2-(e.pad+e.logoHeight/2)*i,unit:Math.max(e.logoWidth,e.logoHeight)*i/100}}start(){this.raf||!this.visible||this.disposed||this.lost||(this.last=performance.now(),this.budget.reset(),this.raf=requestAnimationFrame(this.frame))}draw(e,t){let o=this.params,{slots:c,sparks:i,pulses:r,hover:n,pointer:h,arcEnds:u,arcShape:s,pulseData:d}=this,v=this.incoming;v&&v!==c[this.target].shape&&(this.pending=v),this.pending&&this.morph>=1&&(c[this.target].shape&&(this.target=1-this.target,this.morph=0,i.length=0),this.load(c[this.target],this.pending),this.pending=null),this.morph<1&&(this.morph=Math.min(1,this.morph+t/(this.pending?.3:1.6)));let g=c[this.target].shape,y=this.morph<1?c[1-this.target].shape:null;g&&(this.progress=Math.min(1,this.progress+t/1.4));let w=this.progress,F=w*w*(3-2*w);if(!g)return;let x=this.place(g),L=y?this.place(y):x,A=this.morph,P=A*A*(3-2*A),S=L.unit+(x.unit-L.unit)*P,T=o.interactive&&h.over;T&&n.power<.01&&(n.x=h.x,n.y=h.y,n.vx=0,n.vy=0),n.vx+=((h.x-n.x)*120-n.vx*19)*t,n.vy+=((h.y-n.y)*120-n.vy*19)*t,n.x+=n.vx*t,n.y+=n.vy*t,n.power+=((T?1:0)-n.power)*(1-Math.exp(-t/(T?.3:.55)));let D=this.reducedMotion?.2:1;this.time+=t*o.speed*D;let U=this.time;for(let m=i.length-1;m>=0;m--)U-i[m].born>i[m].life&&i.splice(m,1);let _=m=>({x:(m.x-x.ox)/x.fit,y:(m.y-x.oy)/x.fit,radius:Math.max(1,o.cursorRadius)/x.fit});if(this.burst&&A>=1&&o.arcs>0)for(let m=0;m<3&&i.length<W;m++){let p=N(g,U,_(this.burst));p&&i.push(p)}if(this.burst=null,!this.reducedMotion&&F>.8&&A>=1&&i.length<W){let m=t*o.speed*o.arcs;if(Math.random()<m*6*n.power*o.cursorIntensity){let p=N(g,U,_(n));p&&i.push(p)}else if(Math.random()<m*2.2){let p=N(g,U,null);p&&i.push(p)}}for(let m=0;m<W;m++){let p=m*4,b=i[m];if(!b){s[p+1]=0;continue}let R=(U-b.born)/b.life;u[p]=x.ox+b.ax*x.fit,u[p+1]=x.oy+b.ay*x.fit,u[p+2]=x.ox+b.bx*x.fit,u[p+3]=x.oy+b.by*x.fit,s[p]=b.bow*x.fit,s[p+1]=Math.sin(Math.PI*Math.min(1,Math.max(0,R)))*F,s[p+2]=b.seed}let I=0,O=0;for(let m=r.length-1;m>=0;m--)(e-r[m].born)/1e3>2&&r.splice(m,1);for(let m=0;m<z;m++){let p=m*4,b=r[m];if(!b){d[p+3]=0;continue}let R=(e-b.born)/1e3;d[p]=b.x,d[p+1]=b.y,d[p+2]=R,d[p+3]=1,I=Math.max(I,Math.exp(-R*1.7)),O+=Math.exp(-R*7)}let B=[oe(o.color),oe(o.glowColor)],C=this.fade;if(C){let m=Math.min(1,(e-C.start)/C.dur),p=m*m*(3-2*m);for(let b=0;b<2;b++)for(let R=0;R<3;R++)this.hues[b][R]=C.hues[b][R]+(B[b][R]-C.hues[b][R])*p;for(let b of te)this.shown[b]=C.knobs[b]+(o[b]-C.knobs[b])*p;m>=1&&(this.fade=null)}else{let m=this.settled?1-Math.exp(-t/.35):1;for(let p=0;p<2;p++)for(let b=0;b<3;b++)this.hues[p][b]+=(B[p][b]-this.hues[p][b])*m;for(let p of te)this.shown[p]=o[p]}this.settled=!0,this.ink+=((o.theme==="light"?1:0)-this.ink)*(1-Math.exp(-t/.25));let a=this.gl,f=this.loc;a.viewport(0,0,this.canvas.width,this.canvas.height),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(this.program);let M=c[1-this.target],k=c[this.target],G=(m,p,b)=>{a.activeTexture(a.TEXTURE0+m),a.bindTexture(a.TEXTURE_2D,p),a.uniform1i(b,m)};G(0,M.field,f.tFieldFrom),G(1,M.glow,f.tGlowFrom),G(2,k.field,f.tFieldTo),G(3,k.glow,f.tGlowTo),a.uniform4f(f.uMapTo,x.ox,x.oy,x.fit,g.glowOffset),a.uniform4f(f.uSizeTo,g.width,g.height,g.glowWidth,g.glowHeight),y?(a.uniform4f(f.uMapFrom,L.ox,L.oy,L.fit,y.glowOffset),a.uniform4f(f.uSizeFrom,y.width,y.height,y.glowWidth,y.glowHeight)):(a.uniform4f(f.uMapFrom,0,0,1,0),a.uniform4f(f.uSizeFrom,1,1,1,1)),a.uniform1f(f.uMorph,A),a.uniform2f(f.uResolution,this.width,this.height),a.uniform1f(f.uUnit,S),a.uniform1f(f.uTime,U),a.uniform1f(f.uPresence,F),a.uniform3f(f.uHover,n.x,n.y,n.power*Math.max(0,o.cursorIntensity)),a.uniform1f(f.uHoverRadius,Math.max(1,o.cursorRadius)),a.uniform4fv(f.uPulses,d),a.uniform1f(f.uPulseBoost,I),a.uniform1f(f.uFlash,O),a.uniform3fv(f.uColor,this.hues[0]),a.uniform3fv(f.uGlowColor,this.hues[1]);let E=this.shown;a.uniform1f(f.uIntensity,E.intensity),a.uniform1f(f.uGlow,E.glow),a.uniform1f(f.uThickness,E.thickness),a.uniform1f(f.uStrands,Math.max(1,Math.min(6,Math.round(o.strands)))),a.uniform1f(f.uBend,E.bend),a.uniform1f(f.uCrackle,E.crackle),a.uniform1f(f.uFlicker,this.reducedMotion?0:o.flicker),a.uniform1f(f.uFill,E.fill),a.uniform1f(f.uInk,this.ink),a.uniform4fv(f.uArcEnds,u),a.uniform4fv(f.uArcShape,s),a.bindVertexArray(this.vao),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null)}};var ve={color:"#e3242b",glowColor:"#ff5a5f",theme:"light",interactive:!0,scale:.7,intensity:1,glow:1.4,fill:0,thickness:1.8,strands:2,bend:.35,crackle:.6,arcs:.4,flicker:.35,speed:1.6,cursorIntensity:.75,cursorRadius:100},j=28,ge=l=>{let t=Math.max(1,Math.round(200*l.naturalHeight/l.naturalWidth)),o=document.createElement("canvas");o.width=200,o.height=t;let c=o.getContext("2d",{willReadFrequently:!0});if(!c)return{x:0,y:0,w:1,h:1};c.drawImage(l,0,0,200,t);let i=c.getImageData(0,0,200,t).data,r=200,n=t,h=-1,u=-1;for(let s=0;s<t;s++)for(let d=0;d<200;d++)i[(s*200+d)*4+3]<8||(d<r&&(r=d),d>h&&(h=d),s<n&&(n=s),s>u&&(u=s));return h<0?{x:0,y:0,w:1,h:1}:{x:r/200,y:n/t,w:(h-r+1)/200,h:(u-n+1)/t}},ne=(l,e)=>{let t=document.createElement("div");t.className="logo-wire",t.setAttribute("aria-hidden","true");let o=document.createElement("canvas");o.style.cssText="display:block;width:100%;height:100%",t.appendChild(o),l.prepend(t);let c=ge(e),i=()=>{let u=e.offsetWidth*c.w,s=e.offsetHeight*c.h,d=e.offsetLeft+e.offsetWidth*c.x,v=e.offsetTop+e.offsetHeight*c.y;t.style.left=`${d-j}px`,t.style.top=`${v-j}px`,t.style.width=`${u+j*2}px`,t.style.height=`${s+j*2}px`;let g=Math.max(u,s,1);return{...ve,scale:g/(g+j*2)}},r;try{r=new q(t,o,i())}catch{t.remove();return}let n=u=>{u.target!==t&&t.dispatchEvent(new PointerEvent(u.type,{clientX:u.clientX,clientY:u.clientY,pointerId:u.pointerId,button:u.button,bubbles:!1}))};for(let u of["pointermove","pointerdown","pointerleave","pointercancel"])l.addEventListener(u,n);new ResizeObserver(()=>r.setParams(i())).observe(e);let h=Q(e);h&&r.setShape(h),l.classList.add("wired")},ae=()=>{let l=document.querySelector(".site-header .logo"),e=l?.querySelector("img");!l||!e||!ie()||(e.complete&&e.naturalWidth?ne(l,e):e.addEventListener("load",()=>ne(l,e),{once:!0}))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ae):ae();})();
