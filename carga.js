// Transiciones hechas con las propias pantallas del juego.  await CARGA.entra(tipo, datos, punto) = pantalla cubierta · CARGA.barra(0..1) · CARGA.sale()
// CARGA.fuente = () => lienzo recién dibujado de la pantalla de ahora.  CARGA.tapa = true mientras cubre: el juego espera.
(() => {
  const e = document.getElementById('car'), fijo = /[?&]fijo/.test(location.search), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, raiz = document.documentElement;
  const COL = { pueblo: '#d8283c', sol: '#0f7fb0', granada: '#a83f22', mancha: '#b86a00', feria: '#b81f60', fallas: '#c24a12', madrid: '#333d9c', costa: '#1267ae', barcelona: '#087680', pirineos: '#33609f', norte: '#1f7534', canarias: '#b83c0e' };
  // m: dibujo · in: [p donde espera, ms] · out: ms · min: ms que se ve como poco
  const T = { abre: { m: 13, in: [0, 0], out: 1500, min: 0 }, mapa: { m: 3, in: [.10, 420], out: 1000, min: 0 }, nivel: { m: 6, in: [.22, 850], out: 1150, min: 2100 }, otra: { m: 10, in: [0, 0], out: 850, min: 0 }, sigue: { m: 13, in: [.5, 850], out: 850, min: 2100 }, vuelve: { m: 16, in: [0, 0], out: 1250, min: 0 } };
  const VS = '#version 300 es\nin vec2 P;out vec2 v;void main(){v=vec2(P.x*.5+.5,.5-P.y*.5);gl_Position=vec4(P,0,1);}';
  const FS = `#version 300 es
precision highp float;uniform sampler2D A,B,T;uniform float p,t,a,w0,os;uniform int M;uniform vec3 k;uniform vec2 c0;in vec2 v;out vec4 o;
float c01(float x){return clamp(x,0.,1.);}float io(float x){x=c01(x);return x<.5?4.*x*x*x:1.-pow(-2.*x+2.,3.)/2.;}float ou(float x){return 1.-pow(1.-c01(x),4.);}float r(float x,float y,float z){return c01((z-x)/(y-x));}
float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){return n(q)*.6+n(q*2.1+7.)*.28+n(q*4.3+3.)*.12;}
vec3 tx(sampler2D s,vec2 u){return texture(s,clamp(u,.001,.999)).rgb;}
vec3 bl(sampler2D s,vec2 u,float R){if(R<.0008)return tx(s,u);vec3 c=vec3(0);float w=0.,j=h(u*917.)*6.28;for(int i=0;i<18;i++){float f=sqrt((float(i)+.5)/18.),g=float(i)*2.39996+j;vec3 x=textureLod(s,clamp(u+vec2(cos(g)/a,sin(g))*f*R,.001,.999),max(0.,log2(R*190.))).rgb;c+=x;w+=1.;}return c/w;}
vec3 mb(sampler2D s,vec2 u,vec2 d){vec3 c=vec3(0);float j=h(u*531.);for(int i=0;i<14;i++)c+=tx(s,u+d*((float(i)+j)/14.-.5));return c/14.;}
float rb(vec2 q,vec2 b,float z){vec2 d=abs(q)-b+z;return length(max(d,0.))+min(max(d.x,d.y),0.)-z;}
float le(vec2 C){vec2 m=abs(C)+vec2(a,1.)*.5;return length(m);}
void main(){vec2 u=v,q=(u-.5)*vec2(a,1.);vec3 c;float mx=max(a,1.);
if(M==3){vec2 C=(c0-.5)*vec2(a,1.);float e=p*p*(1.9-.9*p);float F=e*(le(C)+.42)-.14;vec2 D=q-C;float d=length(D)+.05*(fb(q*2.2+t*.3)-.5);float w=.30,x=(d-F)/w;float s=exp(-x*x*5.);vec2 di=normalize(D+1e-5)/vec2(a,1.)*s*.13*sin(x*3.1);vec3 A1,B1;for(int i=0;i<3;i++){float f=1.+float(i)*.16;A1[i]=tx(A,u-di*f)[i];B1[i]=tx(B,u-di*f)[i];}c=mix(B1,A1,smoothstep(-.10,.10,x));c+=s*.10*smoothstep(.0,.5,x+.5)*smoothstep(0.,.08,p);}
else if(M==6){float i=io(r(0.,.20,p)),e=io(r(.72,1.,p));float wv=.5+.5*sin(u.x*5.2-t*2.6);float s=mix(1.,1.+1.9*wv,i*(1.-e));s=mix(s,7.5,e);vec2 w=vec2(.5+(u.x-.5)*mix(1.,.72,e),.5+(u.y-.5)/s);float k0=texture(T,w).r*step(abs(w.y-.5),.5);float g=max(fwidth(k0),.03);k0=smoothstep(.5-g,.5+g,k0);vec3 bg=mix(tx(A,u),k*(1.08-.35*u.y),i);vec3 im=tx(B,.5+(u-.5)*mix(.80,1.,e));vec3 lt=mix(vec3(1.,.985,.95),im,smoothstep(.70,.80,p));c=mix(bg,lt,k0*smoothstep(.02,.12,p));c=mix(c,im,smoothstep(.35,.95,e));}
else if(M==10){vec2 C=(c0-.5)*vec2(a,1.);float e=1.-pow(1.-p,2.1);float F=e*(le(C)+.30)-.10;vec2 D=q-C;float d=length(D),x=(d-F)/.16,s=exp(-x*x*3.);vec2 di=normalize(D+1e-5)/vec2(a,1.)*s*.075*(1.-p);vec3 A1,B1;for(int i=0;i<3;i++){float f=1.+float(i)*.14;A1[i]=tx(A,u-di*f)[i];B1[i]=tx(B,u-di*f)[i];}float g=dot(A1,vec3(.3,.6,.1));A1=mix(A1,vec3(g)*vec3(.80,.86,1.),ou(p*4.)*.75);c=mix(B1,A1,smoothstep(-.18,.05,x));c+=s*.16*(1.-p)*step(.001,p);}
else if(M==13){float e=io(p);float X=u.x+e*3.4;float ve=clamp(4.*pow(c01(p<.5?p:1.-p),2.),0.,1.);float ro=n(vec2(u.y*60.,2.))*.5+n(vec2(u.y*22.,5.))*.5;float s=smoothstep(.75,3.65,X+(ro-.5)*.5);vec3 st=mix(textureLod(A,vec2(.97-.12*ro,u.y),1.).rgb,textureLod(B,vec2(.03+.12*ro,u.y),1.).rgb,s);float X2=X+w0;st*=.86+.30*n(vec2(X2*3.*(.7+ro),u.y*80.));st=mix(st,st*st*(1.6-.4*st),.35);st*=1.-os*smoothstep(.0,.42,p<.5?p:1.-p);vec3 x=mb(A,vec2(min(X,1.),u.y),vec2(ve*.35,0.)),y=mb(B,vec2(max(X-3.4,0.),u.y),vec2(ve*.35,0.));c=mix(x,st,smoothstep(.72,1.02,X));c=mix(c,y,smoothstep(3.38,3.68,X));}
else if(M==16){float i=io(r(0.,.55,p)),e=io(r(.48,1.,p));vec2 b=mix(vec2(a*.5+.02,.52),vec2(a*.5,.5)*.66,i);vec2 C=vec2(0.,e*e*1.12);float ro=-.10*e;vec2 w=q-C;w=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*w;float d=rb(w,b,.045*i);vec3 bg=bl(B,.5+(u-.5)*mix(.80,1.,ou(r(.15,1.,p))),.05*(1.-ou(r(.3,1.,p))))*mix(.62,1.,e);bg*=1.-.5*exp(-max(rb(w-vec2(0.,.03),b,.05),0.)*11.)*(1.-e);c=mix(tx(A,.5+w/mix(1.,.66,i)/vec2(a,1.)),bg,smoothstep(-.001,.0015,d));}
else c=mix(tx(A,u),tx(B,u),smoothstep(0.,1.,p));
o=vec4(c+(h(v*991.+t)-.5)/200.,1.);}`;
  let gl, U = {}, Ta, Tb, Tt, cv, tc, tg, tipo = 'abre', dat = null, turno = 0, t0 = performance.now(), v = 0, vis = 0, p = 0, w0 = 0, raf = 0, ant = 0, plan = null, punto = [.5, .5], dedo = [.5, .7], texto = null, lista = false;
  addEventListener('pointerdown', x => { dedo = [x.clientX / innerWidth, x.clientY / innerHeight]; }, true);
  const espera = ms => new Promise(r => setTimeout(r, fijo ? 0 : Math.max(0, ms))), ou = x => 1 - (1 - Math.max(0, Math.min(1, x))) ** 4;
  function motor() {
    if (gl !== undefined) return gl; cv = document.createElement('canvas'); gl = cv.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: false }) || null; if (!gl) return gl;
    const s = (y, x) => { const q = gl.createShader(y); gl.shaderSource(q, x); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); return q; }, P = gl.createProgram();
    try { gl.attachShader(P, s(gl.VERTEX_SHADER, VS)); gl.attachShader(P, s(gl.FRAGMENT_SHADER, FS)); } catch (x) { console.error(x); return gl = null; } gl.bindAttribLocation(P, 0, 'P'); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['A', 'B', 'T', 'p', 't', 'a', 'w0', 'os', 'M', 'k', 'c0']) U[n] = gl.getUniformLocation(P, n); gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); gl.uniform1i(U.T, 2);
    const te = u => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); return x; };
    Ta = te(0); Tb = te(1); Tt = te(2); tc = document.createElement('canvas'); tg = tc.getContext('2d'); cv.addEventListener('webglcontextlost', x => { x.preventDefault(); gl = undefined; e.className = 'ya fin'; CARGA.tapa = false; }); return gl;
  }
  function sube(u, x, l) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, l); if (u < 2) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } }
  const mide = () => { const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(innerWidth * d), h = Math.round(innerHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); };
  // el nombre en grande: las líneas que hagan falta para que se lea también en vertical
  function letras(f) {
    const a = innerWidth / innerHeight, W = tc.width = a > 1 ? 1600 : 1000, H = tc.height = Math.round(W / a), pal = dat.nombre.toUpperCase().split(' '); let L = [pal.join(' ')];
    if (a < 1 && pal.length > 1) { L = []; for (const x of pal) L.length && (L.at(-1) + ' ' + x).length <= 7 || L.length && L.at(-1).length <= 3 ? L[L.length - 1] += ' ' + x : L.push(x); }
    tg.fillStyle = '#000'; tg.fillRect(0, 0, W, H); tg.font = '900 100px Unbounded'; const an = L.map(x => tg.measureText(x).width), cu = L.map(q => Math.min(W * .93 / q.length, 1e9)), al = Math.min(H * (a < 1 ? .40 : .30) / L.length / .78, ...an.map(x => 100 * W * .93 / x)); texto = { L, W, H, al, f: -1 }; pinta(f);
  }
  function pinta(f) { if (!texto || texto.f === f) return; texto.f = f; const { L, W, H, al } = texto; tg.fillStyle = '#000'; tg.fillRect(0, 0, W, H); tg.fillStyle = '#f00'; tg.font = `900 ${al}px Unbounded`; tg.textBaseline = 'alphabetic'; let j = 0; L.forEach((x, i) => { const y = H / 2 + (i - (L.length - 1) / 2) * al * .84 + al * .36; let X = W / 2 - tg.measureText(x).width / 2; for (const c of x) { const q = ou((f - .06 - j * .035) / .55), an = tg.measureText(c).width; tg.save(); tg.beginPath(); tg.rect(X - 9, y - al * .80, an + 18, al * .90); tg.clip(); tg.fillText(c, X, y + (1 - q) * al * .95); tg.restore(); X += an; j++; } }); sube(2, Tt, tc); }
  function dibuja(t) {
    mide(); const M = quieto ? 0 : T[tipo].m; if (M === 6) pinta(Math.min(1, p / .20)); gl.uniform1f(U.p, p); gl.uniform1f(U.t, t / 1000 % 1000); gl.uniform1f(U.a, innerWidth / innerHeight); gl.uniform1f(U.w0, w0); gl.uniform1f(U.os, tipo === 'sigue' ? .46 : 0); gl.uniform1i(U.M, M); gl.uniform2f(U.c0, ...punto); const c = COL[dat && dat.id] || '#1c5fd0'; gl.uniform3f(U.k, ...[1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255)); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function bucle(t) {
    raf = requestAnimationFrame(bucle); const dt = Math.min(.05, (t - ant) / 1000); ant = t; vis += (v - vis) * (1 - Math.exp(-dt * 7)); if (v > .995 && vis > .985) vis = 1; const n = e.querySelector('.num'), l = e.querySelector('.li i'); if (n) n.textContent = Math.round(vis * 100); if (l) l.style.transform = `scaleX(${vis})`;
    if (tipo === 'abre' && !plan) return; if (!gl) return;
    if (plan) { const u = Math.min(1, (t - plan.t) / plan.ms); p = plan.a + (plan.b - plan.a) * u; if (u >= 1) { const f = plan.fin; plan = null; f(); } } else { if (T[tipo].m === 6) p += (Math.min(.68, .22 + .46 * vis) - p) * Math.min(1, dt * 3); }
    if (T[tipo].m === 13) w0 += dt * 6 * (1 - Math.abs(p - .5) * 2); dibuja(t);
  }
  const va = (a, b, ms) => new Promise(fin => { if (fijo || !gl) { p = b; return fin(); } plan = { a, b, ms: quieto ? 260 : ms, t: performance.now(), fin }; if (!raf) { ant = performance.now(); raf = requestAnimationFrame(bucle); } });
  const para = () => { cancelAnimationFrame(raf); raf = 0; plan = null; };
  const riga = x => [...x].map((c, i) => `<i style="animation-delay:${i * 22}ms">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
  const HTML = { nivel: d => `<div class="pie"><span><b>${d.tema[0]}</b><small lang="uk">${d.tema[1]}</small></span><em><span class="num">0</span> %</em></div>`, sigue: d => `<div class="sig"><small>Siguiente parada</small><strong>${riga(d.nombre)}</strong><div class="li"><i></i></div></div>` };
  const video = e.querySelector('video'), APE = [...e.childNodes];
  // el vídeo recortado igual que en pantalla
  function fotoVideo() { const c = document.createElement('canvas'), W = c.width = Math.min(1280, innerWidth), H = c.height = Math.round(W * innerHeight / innerWidth), g = c.getContext('2d'), s = video && video.readyState >= 2 ? video : e.querySelector('.po'), a = s && (s.videoWidth || s.naturalWidth) || 16, b = s && (s.videoHeight || s.naturalHeight) || 9, k = Math.max(W / a, H / b); g.fillStyle = '#8fc0f5'; g.fillRect(0, 0, W, H); try { g.drawImage(s, (W - a * k) / 2, (H - b * k) / 2, a * k, b * k); } catch { } return c; }
  window.CARGA = {
    TIPOS: { abre: 'Apertura', mapa: 'Menú → niveles', nivel: 'Nivel elegido', otra: 'Otra vez', sigue: 'Siguiente nivel', vuelve: 'Volver al menú' }, tapa: true, fuente: null,
    async entra(t, d, q) {
      const m = ++turno; t0 = performance.now(); para(); tipo = t; dat = d; v = vis = 0; w0 = 0; p = 0; lista = false; if (t === 'abre') { e.replaceChildren(...APE); e.className = 'abre'; raiz.classList.add('tapa'); CARGA.tapa = true; if (video) video.play().catch(() => { }); return; } punto = q ? [q.x / 100, q.y / 100] : dedo;
      if (motor()) { sube(0, Ta, CARGA.fuente()); sube(1, Tb, CARGA.fuente.ultimo || new ImageData(1, 1)); if (T[t].m === 6) letras(0); if (T[t].m === 13) sube(1, Tb, colores(d)); e.replaceChildren(cv); dibuja(t0); } else e.replaceChildren();
      CARGA.tapa = true; e.className = 'fx ' + t; raiz.classList.add('tapa'); if (HTML[t]) { const x = document.createElement('div'); x.className = 'enc'; x.innerHTML = HTML[t](d); e.append(x); }
      const [h, ms] = T[t].in; if (ms) { const r = va(0, h, ms); if (T[t].m !== 3) await r; } else if (!fijo && gl) { ant = t0; } await new Promise(r => fijo ? r() : requestAnimationFrame(r));
    },
    barra(x) { v = Math.max(v, Math.min(1, x)); if (tipo === 'abre' && !raf && !fijo) { ant = performance.now(); raf = requestAnimationFrame(bucle); } },
    minimo: () => espera(T[tipo].min - (performance.now() - t0)),
    // la pantalla nueva ya está lista debajo: se fotografía y se descubre
    async sale() {
      if (e.classList.contains('ya')) { CARGA.tapa = false; return; } const m = turno; v = 1; if (tipo === 'abre') { await espera(260); if (motor()) sube(0, Ta, fotoVideo()); }
      if (gl) { sube(1, Tb, CARGA.fuente()); if (tipo === 'abre') { dibuja(performance.now()); e.prepend(cv); e.classList.add('sal'); } } e.classList.add('out');
      plan = null; await va(p, 1, T[tipo].out); if (m !== turno) return; para(); CARGA.tapa = false; e.className = 'ya fin'; raiz.classList.remove('tapa'); if (video) video.pause(); e.replaceChildren();
    },
    error() { e.classList.add('err'); }, prepara() { }, __pon(t, d, x, l) { tipo = t; dat = d; motor(); if (T[t].m === 6 && !texto) letras(0); p = x; dibuja(l || 0); return cv; }
  };
  // mientras carga el nivel siguiente, su cielo y su suelo ya dan color a la estela
  function colores(d) { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 64), k = COL[d && d.id] || '#1c5fd0'; l.addColorStop(0, '#5fb4f5'); l.addColorStop(.45, '#ffe9c8'); l.addColorStop(.55, k); l.addColorStop(1, '#6b6788'); g.fillStyle = l; g.fillRect(0, 0, 8, 64); return c; }
  if (video) { const s = innerWidth / innerHeight < .8 ? 'tel' : 'pc'; video.src = `carga/tren_${s}.mp4`; video.play().catch(() => { }); }
})();
