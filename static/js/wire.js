"use strict";(()=>{var q=(n,e,t,r,l)=>{let o=0;t[0]=0,r[0]=-1e20,r[1]=1e20;for(let i=1;i<l;i++){let a=(n[i]+i*i-(n[t[o]]+t[o]*t[o]))/(2*i-2*t[o]);for(;a<=r[o];)o--,a=(n[i]+i*i-(n[t[o]]+t[o]*t[o]))/(2*i-2*t[o]);o++,t[o]=i,r[o]=a,r[o+1]=1e20}o=0;for(let i=0;i<l;i++){for(;r[o+1]<i;)o++;e[i]=(i-t[o])*(i-t[o])+n[t[o]]}},V=(n,e,t)=>{let r=Math.max(e,t),l=new Float64Array(r),o=new Float64Array(r),i=new Int32Array(r),a=new Float64Array(r+1);for(let f=0;f<e;f++){for(let m=0;m<t;m++)l[m]=n[m*e+f];q(l,o,i,a,t);for(let m=0;m<t;m++)n[m*e+f]=o[m]}for(let f=0;f<t;f++){for(let m=0;m<e;m++)l[m]=n[f*e+m];q(l,o,i,a,e);for(let m=0;m<e;m++)n[f*e+m]=o[m]}},K=(n,e,t,r,l,o)=>{let i=1/(2*o+1),a=0;for(let f=0;f<=o&&f<l;f++)a+=n[t+f*r];for(let f=0;f<l;f++)e[t+f*r]=a*i,f+o+1<l&&(a+=n[t+(f+o+1)*r]),f-o>=0&&(a-=n[t+(f-o)*r])},Y=(n,e,t,r)=>{let l=new Float32Array(e*t);for(let o=0;o<3;o++){for(let i=0;i<t;i++)K(n,l,i*e,1,e,r);for(let i=0;i<e;i++)K(l,n,i,e,t,r)}},he=(n,e,t)=>{let r=new Float32Array(e*t),l=0;for(let c=0;c<e*t;c++)n[c*4+3]<250&&l++;if(l>e*t*.01){for(let c=0;c<e*t;c++)r[c]=n[c*4+3]/255;return r}let o=0,i=0,a=0,f=0,m=c=>{o+=n[c*4],i+=n[c*4+1],a+=n[c*4+2],f++};for(let c=0;c<e;c++)m(c),m((t-1)*e+c);for(let c=0;c<t;c++)m(c*e),m(c*e+e-1);o/=f,i/=f,a/=f;for(let c=0;c<e*t;c++){let p=Math.max(Math.abs(n[c*4]-o),Math.abs(n[c*4+1]-i),Math.abs(n[c*4+2]-a));r[c]=Math.min(1,Math.max(0,(p-24)/48))}return r},J=(n,e,t)=>{let{field:r,width:l,height:o}=n,i=Math.min(Math.max(e,.5),l-.5),a=Math.min(Math.max(t,.5),o-.5),f=Math.min(Math.floor(i-.5),l-2),m=Math.min(Math.floor(a-.5),o-2),c=i-.5-f,p=a-.5-m,v=m*l+f,u=r[v]+(r[v+1]-r[v])*c,w=r[v+l]+(r[v+l+1]-r[v+l])*c;return u+(w-u)*p+Math.hypot(e-i,t-a)},fe=n=>{let e=n.naturalWidth||n.width,t=n.naturalHeight||n.height;if(!e||!t)return null;let r=560/Math.max(e,t),l=Math.max(2,Math.round(e*r)),o=Math.max(2,Math.round(t*r)),i=document.createElement("canvas");i.width=l,i.height=o;let a=i.getContext("2d",{willReadFrequently:!0});return a?(a.drawImage(n,0,0,l,o),a.getImageData(0,0,l,o)):null},Q=n=>{let e=fe(n);return e?me(e.data,e.width,e.height):null},me=(n,e,t)=>{let r=he(n,e,t),l=e,o=t,i=-1,a=-1;for(let s=0;s<t;s++)for(let h=0;h<e;h++)r[s*e+h]<=.01||(h<l&&(l=h),h>i&&(i=h),s<o&&(o=s),s>a&&(a=s));if(i<0)return null;let f=i-l+1,m=a-o+1,c=Math.ceil(Math.max(f,m)*.25)+2,p=f+c*2,v=m+c*2,u=new Float32Array(p*v),w=new Float32Array(p*v);for(let s=0;s<v;s++)for(let h=0;h<p;h++){let M=h-c+l,k=s-c+o,P=M>=0&&k>=0&&M<e&&k<t?r[k*e+M]:0,E=s*p+h;if(P>=1)u[E]=0,w[E]=1e20;else if(P<=0)u[E]=1e20,w[E]=0;else{let d=.5-P;u[E]=d>0?d*d:0,w[E]=d<0?d*d:0}}V(u,p,v),V(w,p,v);let x=new Float32Array(p*v);for(let s=0;s<p*v;s++)x[s]=Math.sqrt(u[s])-Math.sqrt(w[s]);let F=[];for(let s=1;s<v-1;s++)for(let h=1;h<p-1;h++){let M=s*p+h,k=x[M];if(k>0||x[M-1]<=0&&x[M+1]<=0&&x[M-p]<=0&&x[M+p]<=0)continue;let P=x[M+1]-x[M-1],E=x[M+p]-x[M-p],d=Math.hypot(P,E)||1;F.push(h+.5-k*P/d,s+.5-k*E/d)}let y=Math.max(1,Math.ceil(F.length/2/3e3))*2,L=[];for(let s=0;s<F.length;s+=y)L.push(F[s],F[s+1]);let T=Math.max(f,m),G=Math.ceil(T*.7/4),S=Math.ceil(f/4)+G*2,A=Math.ceil(m/4)+G*2,z=new Float32Array(S*A);for(let s=0;s<v;s++){let h=Math.floor((s-c)/4)+G;for(let M=0;M<p;M++){let k=Math.floor((M-c)/4)+G;z[h*S+k]+=Math.exp(-Math.abs(x[s*p+M])/1.5)/16}}let U=z.slice(),_=Math.max(1,Math.round(T*.035/4)),W=Math.max(2,Math.round(T*.13/4));Y(z,S,A,_),Y(U,S,A,W);let j=Math.sqrt(2*Math.PI*(_*_+_))*4/3,B=Math.sqrt(2*Math.PI*(W*W+W))*4/3,C=new Float32Array(S*A*2);for(let s=0;s<S*A;s++)C[s*2]=z[s]*j,C[s*2+1]=U[s]*B;return{field:x,edges:L,width:p,height:v,pad:c,logoWidth:f,logoHeight:m,glow:C,glowWidth:S,glowHeight:A,glowOffset:c-G*4}},N=(n,e,t)=>{let{edges:r,logoWidth:l,logoHeight:o}=n,i=r.length/2;if(i<2)return null;let a=Math.max(l,o),f=Math.floor(Math.random()*i);if(t){let p=!1;for(let v=0;v<40&&!p;v++){let u=Math.floor(Math.random()*i);Math.hypot(r[u*2]-t.x,r[u*2+1]-t.y)<t.radius&&(f=u,p=!0)}if(!p)return null}let m=r[f*2],c=r[f*2+1];for(let p=0;p<24;p++){let v=Math.floor(Math.random()*i),u=r[v*2],w=r[v*2+1],x=Math.hypot(u-m,w-c);if(x<a*.08||x>a*.3)continue;let F=-(w-c)/x,y=(u-m)/x,L=x*(.2+Math.random()*.3),T=(m+u)/2,G=(c+w)/2,S=J(n,T+F*L,G+y*L),A=J(n,T-F*L,G-y*L);if(!(Math.max(S,A)<=0))return{ax:m,ay:c,bx:u,by:w,bow:S>=A?L:-L,seed:1+Math.random()*60,born:e,life:.35+Math.random()*.45}}return null};var I=5,H=3,Z=`#version 300 es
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
uniform vec4 uPulses[${H}];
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
uniform vec4 uArcEnds[${I}];
uniform vec4 uArcShape[${I}];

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
  for (int i = 0; i < ${H}; i++) {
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

  for (int i = 0; i < ${I}; i++) addArc(pr, uArcEnds[i], uArcShape[i], t, light, energy, hot);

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
`;var pe=4e6,ve=.6,O=45,ge=19,be=10,X=class{constructor(e){this.scale=1;this.gaps=new Float32Array(O);this.count=0;this.skip=30;this.ceiling=1;this.calm=0;this.floor=e}sample(e){if(!(e>0&&e<1e3))return!1;if(this.skip>0)return this.skip--,!1;if(this.gaps[this.count++]=e,this.count<O)return!1;this.count=0;let t=0,r=0;for(let i=0;i<O;i++){let a=this.gaps[i];r+=a,a>ge&&t++}let l=r/O,o=this.scale;return t>O/10?(this.ceiling=this.scale,o=this.scale*Math.max(.7,Math.min(.9,Math.sqrt(14/l))),this.calm=0):t<=1&&this.scale<this.ceiling&&++this.calm>=be&&(o=Math.min(this.ceiling*.95,this.scale*1.08),this.calm=0),o=Math.round(Math.min(1,Math.max(this.floor,o))*40)/40,o===this.scale?!1:(this.scale=o,this.skip=10,!0)}reset(){this.count=0,this.skip=30,this.calm=0,this.ceiling=1}},te=["intensity","glow","thickness","bend","crackle","fill"],re=n=>{let e=String(n||"").replace("#","");e.length===3&&(e=e.replace(/./g,r=>r+r));let t=parseInt(e.slice(0,6),16);return Number.isNaN(t)?[1,1,1]:[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},xe=["tFieldFrom","tGlowFrom","tFieldTo","tGlowTo","uMapFrom","uSizeFrom","uMapTo","uSizeTo","uMorph","uResolution","uUnit","uTime","uPresence","uHover","uHoverRadius","uPulses","uPulseBoost","uFlash","uColor","uGlowColor","uIntensity","uGlow","uThickness","uStrands","uBend","uCrackle","uFlicker","uFill","uInk","uArcEnds","uArcShape"],oe=(n,e,t)=>{let r=n.createShader(e);if(!r)throw new Error("Couldn't create a shader.");if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS)&&!n.isContextLost()){let l=n.getShaderInfoLog(r);throw n.deleteShader(r),new Error(`Live Wire shader failed to compile: ${l??""}`)}return r},ie=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},$=class{constructor(e,t,r,l={}){this.buffers=[];this.arcEnds=new Float32Array(I*4);this.arcShape=new Float32Array(I*4);this.pulseData=new Float32Array(H*4);this.pointer={x:0,y:0,over:!1};this.hover={x:0,y:0,vx:0,vy:0,power:0};this.sparks=[];this.pulses=[];this.hues=[[1,1,1],[1,1,1]];this.shown={intensity:0,glow:0,thickness:0,bend:0,crackle:0,fill:0};this.fade=null;this.incoming=null;this.target=0;this.pending=null;this.morph=1;this.burst=null;this.progress=0;this.ink=0;this.settled=!1;this.time=0;this.width=1;this.height=1;this.raf=0;this.last=performance.now();this.visible=!0;this.disposed=!1;this.lost=!1;this.budget=new X(ve);this.rescale=!1;this.onLost=e=>{e.preventDefault(),this.lost=!0,cancelAnimationFrame(this.raf),this.raf=0};this.onRestored=()=>{this.disposed||(this.lost=!1,this.initGL(),this.start())};this.resize=(e=this.budget.scale)=>{this.width=Math.max(1,this.container.clientWidth),this.height=Math.max(1,this.container.clientHeight);let t=Math.min(window.devicePixelRatio||1,2,Math.sqrt(pe/(this.width*this.height)))*e;this.canvas.width=Math.round(this.width*t),this.canvas.height=Math.round(this.height*t)};this.frame=e=>{this.raf=0;let t=e-this.last,r=Math.min(.05,Math.max(0,t/1e3));this.last=e,this.rescale&&(this.rescale=!1,this.resize()),this.draw(e,r),this.morph>=1&&this.budget.sample(t)&&(this.rescale=!0),this.visible&&!this.disposed&&!this.lost&&(this.raf=requestAnimationFrame(this.frame))};this.onMove=e=>{let t=this.container.getBoundingClientRect();this.pointer.x=e.clientX-t.left,this.pointer.y=e.clientY-t.top,this.pointer.over=!0};this.onDown=e=>{this.onMove(e),!(!this.params.interactive||this.reducedMotion)&&(this.pulses.push({x:this.pointer.x,y:this.pointer.y,born:performance.now()}),this.pulses.length>H&&this.pulses.shift(),this.burst={x:this.pointer.x,y:this.pointer.y})};this.onLeave=()=>{this.pointer.over=!1};this.container=e,this.canvas=t,this.params=r;let o=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!o)throw new Error("WebGL2 is not available.");this.gl=o,this.initGL(),this.reducedMotion=l.reducedMotion??window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,t.addEventListener("webglcontextlost",this.onLost),t.addEventListener("webglcontextrestored",this.onRestored),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointerleave",this.onLeave),e.addEventListener("pointercancel",this.onLeave),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.intersectionObserver=new IntersectionObserver(([i])=>{this.visible=i.isIntersecting,this.start()}),this.intersectionObserver.observe(e),this.resize(),this.start()}setParams(e){this.params=e}fadeLook(e){this.settled&&(this.fade={start:performance.now(),dur:Math.max(1,e*1e3),hues:[[...this.hues[0]],[...this.hues[1]]],knobs:{...this.shown}},this.budget.reset())}setShape(e){this.incoming=e,this.budget.reset()}get aspect(){return this.width/this.height}renderNow(){this.budget.scale<1&&(this.resize(1),this.rescale=!0),this.draw(this.last,0)}dispose(){this.disposed=!0,this.visible=!1,cancelAnimationFrame(this.raf),this.raf=0,this.resizeObserver.disconnect(),this.intersectionObserver.disconnect();let e=this.container;if(e.removeEventListener("pointermove",this.onMove),e.removeEventListener("pointerdown",this.onDown),e.removeEventListener("pointerleave",this.onLeave),e.removeEventListener("pointercancel",this.onLeave),this.canvas.removeEventListener("webglcontextlost",this.onLost),this.canvas.removeEventListener("webglcontextrestored",this.onRestored),this.lost)return;let t=this.gl;for(let r of this.slots)t.deleteTexture(r.field),t.deleteTexture(r.glow);for(let r of this.buffers)t.deleteBuffer(r);t.deleteVertexArray(this.vao),t.deleteProgram(this.program),t.getExtension("WEBGL_lose_context")?.loseContext()}initGL(){let e=this.gl;e.clearColor(0,0,0,0),e.disable(e.DEPTH_TEST),e.disable(e.BLEND);let t=e.createProgram();if(!t)throw new Error("Couldn't create a program.");let r=oe(e,e.VERTEX_SHADER,Z),l=oe(e,e.FRAGMENT_SHADER,ee);if(e.attachShader(t,r),e.attachShader(t,l),e.linkProgram(t),e.deleteShader(r),e.deleteShader(l),!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw new Error(`Live Wire program failed to link: ${e.getProgramInfoLog(t)??""}`);this.program=t;let o=e.createVertexArray();if(!o)throw new Error("Couldn't create a vertex array.");this.vao=o,e.bindVertexArray(o);let i=(c,p)=>{let v=e.createBuffer();if(!v)throw new Error("Couldn't create a buffer.");e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferData(e.ARRAY_BUFFER,new Float32Array(p),e.STATIC_DRAW);let u=e.getAttribLocation(t,c);return u>=0&&(e.enableVertexAttribArray(u),e.vertexAttribPointer(u,2,e.FLOAT,!1,0,0)),v};this.buffers=[i("position",[-1,-1,3,-1,-1,3]),i("uv",[0,0,2,0,0,2])],e.bindVertexArray(null);let a={};for(let c of xe)a[c]=e.getUniformLocation(t,c);this.loc=a;let f=()=>({shape:null,field:this.makeTexture(e.R16F,e.RED,1,1,new Float32Array([1e3])),glow:this.makeTexture(e.RG16F,e.RG,1,1,new Float32Array([0,0]))}),m=this.slots?[this.slots[0].shape,this.slots[1].shape]:[null,null];this.slots=[f(),f()],this.slots.forEach((c,p)=>{let v=m[p];v&&this.load(c,v)})}makeTexture(e,t,r,l,o){let i=this.gl,a=i.createTexture();if(!a)throw new Error("Couldn't create a texture.");return i.bindTexture(i.TEXTURE_2D,a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),this.upload(a,e,t,r,l,o),a}upload(e,t,r,l,o,i){let a=this.gl;a.bindTexture(a.TEXTURE_2D,e),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,t,l,o,0,r,a.FLOAT,i)}load(e,t){let r=this.gl;e.shape=t,this.upload(e.field,r.R16F,r.RED,t.width,t.height,t.field),this.upload(e.glow,r.RG16F,r.RG,t.glowWidth,t.glowHeight,t.glow)}place(e){let t=this.params,{width:r,height:l}=this,o=Math.max(1e-4,Math.min(r*t.scale/e.logoWidth,l*t.scale/e.logoHeight));return{fit:o,ox:r/2-(e.pad+e.logoWidth/2)*o,oy:l/2-(e.pad+e.logoHeight/2)*o,unit:Math.max(e.logoWidth,e.logoHeight)*o/100}}start(){this.raf||!this.visible||this.disposed||this.lost||(this.last=performance.now(),this.budget.reset(),this.raf=requestAnimationFrame(this.frame))}draw(e,t){let r=this.params,{slots:l,sparks:o,pulses:i,hover:a,pointer:f,arcEnds:m,arcShape:c,pulseData:p}=this,v=this.incoming;v&&v!==l[this.target].shape&&(this.pending=v),this.pending&&this.morph>=1&&(l[this.target].shape&&(this.target=1-this.target,this.morph=0,o.length=0),this.load(l[this.target],this.pending),this.pending=null),this.morph<1&&(this.morph=Math.min(1,this.morph+t/(this.pending?.3:1.6)));let u=l[this.target].shape,w=this.morph<1?l[1-this.target].shape:null;u&&(this.progress=Math.min(1,this.progress+t/1.4));let x=this.progress,F=x*x*(3-2*x);if(!u)return;let y=this.place(u),L=w?this.place(w):y,T=this.morph,G=T*T*(3-2*T),S=L.unit+(y.unit-L.unit)*G,A=r.interactive&&f.over;A&&a.power<.01&&(a.x=f.x,a.y=f.y,a.vx=0,a.vy=0),a.vx+=((f.x-a.x)*120-a.vx*19)*t,a.vy+=((f.y-a.y)*120-a.vy*19)*t,a.x+=a.vx*t,a.y+=a.vy*t,a.power+=((A?1:0)-a.power)*(1-Math.exp(-t/(A?.3:.55)));let z=this.reducedMotion?.2:1;this.time+=t*r.speed*z;let U=this.time;for(let d=o.length-1;d>=0;d--)U-o[d].born>o[d].life&&o.splice(d,1);let _=d=>({x:(d.x-y.ox)/y.fit,y:(d.y-y.oy)/y.fit,radius:Math.max(1,r.cursorRadius)/y.fit});if(this.burst&&T>=1&&r.arcs>0)for(let d=0;d<3&&o.length<I;d++){let g=N(u,U,_(this.burst));g&&o.push(g)}if(this.burst=null,!this.reducedMotion&&F>.8&&T>=1&&o.length<I){let d=t*r.speed*r.arcs;if(Math.random()<d*6*a.power*r.cursorIntensity){let g=N(u,U,_(a));g&&o.push(g)}else if(Math.random()<d*2.2){let g=N(u,U,null);g&&o.push(g)}}for(let d=0;d<I;d++){let g=d*4,b=o[d];if(!b){c[g+1]=0;continue}let R=(U-b.born)/b.life;m[g]=y.ox+b.ax*y.fit,m[g+1]=y.oy+b.ay*y.fit,m[g+2]=y.ox+b.bx*y.fit,m[g+3]=y.oy+b.by*y.fit,c[g]=b.bow*y.fit,c[g+1]=Math.sin(Math.PI*Math.min(1,Math.max(0,R)))*F,c[g+2]=b.seed}let W=0,j=0;for(let d=i.length-1;d>=0;d--)(e-i[d].born)/1e3>2&&i.splice(d,1);for(let d=0;d<H;d++){let g=d*4,b=i[d];if(!b){p[g+3]=0;continue}let R=(e-b.born)/1e3;p[g]=b.x,p[g+1]=b.y,p[g+2]=R,p[g+3]=1,W=Math.max(W,Math.exp(-R*1.7)),j+=Math.exp(-R*7)}let B=[re(r.color),re(r.glowColor)],C=this.fade;if(C){let d=Math.min(1,(e-C.start)/C.dur),g=d*d*(3-2*d);for(let b=0;b<2;b++)for(let R=0;R<3;R++)this.hues[b][R]=C.hues[b][R]+(B[b][R]-C.hues[b][R])*g;for(let b of te)this.shown[b]=C.knobs[b]+(r[b]-C.knobs[b])*g;d>=1&&(this.fade=null)}else{let d=this.settled?1-Math.exp(-t/.35):1;for(let g=0;g<2;g++)for(let b=0;b<3;b++)this.hues[g][b]+=(B[g][b]-this.hues[g][b])*d;for(let g of te)this.shown[g]=r[g]}this.settled=!0,this.ink+=((r.theme==="light"?1:0)-this.ink)*(1-Math.exp(-t/.25));let s=this.gl,h=this.loc;s.viewport(0,0,this.canvas.width,this.canvas.height),s.clear(s.COLOR_BUFFER_BIT),s.useProgram(this.program);let M=l[1-this.target],k=l[this.target],P=(d,g,b)=>{s.activeTexture(s.TEXTURE0+d),s.bindTexture(s.TEXTURE_2D,g),s.uniform1i(b,d)};P(0,M.field,h.tFieldFrom),P(1,M.glow,h.tGlowFrom),P(2,k.field,h.tFieldTo),P(3,k.glow,h.tGlowTo),s.uniform4f(h.uMapTo,y.ox,y.oy,y.fit,u.glowOffset),s.uniform4f(h.uSizeTo,u.width,u.height,u.glowWidth,u.glowHeight),w?(s.uniform4f(h.uMapFrom,L.ox,L.oy,L.fit,w.glowOffset),s.uniform4f(h.uSizeFrom,w.width,w.height,w.glowWidth,w.glowHeight)):(s.uniform4f(h.uMapFrom,0,0,1,0),s.uniform4f(h.uSizeFrom,1,1,1,1)),s.uniform1f(h.uMorph,T),s.uniform2f(h.uResolution,this.width,this.height),s.uniform1f(h.uUnit,S),s.uniform1f(h.uTime,U),s.uniform1f(h.uPresence,F),s.uniform3f(h.uHover,a.x,a.y,a.power*Math.max(0,r.cursorIntensity)),s.uniform1f(h.uHoverRadius,Math.max(1,r.cursorRadius)),s.uniform4fv(h.uPulses,p),s.uniform1f(h.uPulseBoost,W),s.uniform1f(h.uFlash,j),s.uniform3fv(h.uColor,this.hues[0]),s.uniform3fv(h.uGlowColor,this.hues[1]);let E=this.shown;s.uniform1f(h.uIntensity,E.intensity),s.uniform1f(h.uGlow,E.glow),s.uniform1f(h.uThickness,E.thickness),s.uniform1f(h.uStrands,Math.max(1,Math.min(6,Math.round(r.strands)))),s.uniform1f(h.uBend,E.bend),s.uniform1f(h.uCrackle,E.crackle),s.uniform1f(h.uFlicker,this.reducedMotion?0:r.flicker),s.uniform1f(h.uFill,E.fill),s.uniform1f(h.uInk,this.ink),s.uniform4fv(h.uArcEnds,m),s.uniform4fv(h.uArcShape,c),s.bindVertexArray(this.vao),s.drawArrays(s.TRIANGLES,0,3),s.bindVertexArray(null)}};var we={color:"#e3242b",glowColor:"#ff5a5f",theme:"light",interactive:!0,scale:.7,intensity:1,glow:1,fill:0,thickness:1.8,strands:2,bend:.35,crackle:.6,arcs:.4,flicker:.35,speed:1.6,cursorIntensity:.75,cursorRadius:100},ue=60,ye=window.matchMedia?.("(max-width: 760px)").matches?6:10,D=new Map,ne=new Map,Me=(n,e,t)=>{let r=Math.round(Math.max(n,e)*.08);return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${n+r*2}" height="${e+r*2}" viewBox="0 0 ${n+r*2} ${e+r*2}"><rect x="${r}" y="${r}" width="${n}" height="${e}" rx="${t}" ry="${t}" fill="#fff"/></svg>`)},ae=(n,e,t)=>{let r=`${n}x${e}r${t}`,l=ne.get(r);return l||(l=new Promise(o=>{let i=new Image;i.decoding="async",i.onload=()=>o(Q(i)),i.onerror=()=>o(null),i.src=Me(n,e,t)}),ne.set(r,l)),l},se=n=>{let e=Math.round(n.offsetWidth/4)*4,t=Math.round(n.offsetHeight/4)*4,r=Math.round(parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);return{w:Math.max(8,e),h:Math.max(8,t),r}},le=(n,e)=>{let t=Math.max(n,e);return{...we,scale:t/(t+ue*2)}},Ee=n=>{if(D.has(n))return!0;if(D.size>=ye)return!1;let e=n.querySelector(".card");if(!e)return!0;let t=document.createElement("div");t.className="card-wire",t.setAttribute("aria-hidden","true"),t.style.inset=`-${ue}px`;let r=document.createElement("canvas");r.style.cssText="display:block;width:100%;height:100%",t.appendChild(r),n.appendChild(t);let{w:l,h:o,r:i}=se(e),a;try{a=new $(t,r,le(l,o))}catch{return t.remove(),!0}let f=u=>{u.target!==t&&t.dispatchEvent(new PointerEvent(u.type,{clientX:u.clientX,clientY:u.clientY,pointerId:u.pointerId,button:u.button,bubbles:!1}))},m=["pointermove","pointerdown","pointerleave","pointercancel"];m.forEach(u=>n.addEventListener(u,f));let c=`${l}x${o}r${i}`,p=new ResizeObserver(()=>{let u=se(e),w=`${u.w}x${u.h}r${u.r}`;w!==c&&(c=w,a.setParams(le(u.w,u.h)),ae(u.w,u.h,u.r).then(x=>x&&a.setShape(x)))});p.observe(e);let v={engine:a,canvas:r,box:t,key:c,forget:()=>{p.disconnect(),m.forEach(u=>n.removeEventListener(u,f))}};return D.set(n,v),n.classList.add("wired"),ae(l,o,i).then(u=>{u&&D.get(n)===v&&a.setShape(u)}),!0},Le=n=>{let e=D.get(n);e&&(D.delete(n),e.forget(),e.engine.dispose(),e.box.remove(),n.classList.remove("wired"))},ce=()=>{let n=Array.from(document.querySelectorAll(".card-wrap"));if(!n.length||!ie())return;let e=new Set,t=0,r=()=>{t=0;let o=n.find(i=>e.has(i));!o||!Ee(o)||(e.delete(o),e.size&&(t=window.setTimeout(r,60)))},l=new IntersectionObserver(o=>{for(let i of o){let a=i.target;i.isIntersecting?e.add(a):(e.delete(a),Le(a))}e.size&&!t&&(t=window.setTimeout(r,0))},{rootMargin:"150px 0px"});n.forEach(o=>l.observe(o))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ce):ce();})();
