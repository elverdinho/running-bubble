// Aperture del gioco: crea(v, api) -> { paso(dt), quita() }. 1 Strike · 2 Caída · 3 A ritmo · 4 Persecución · 5 Burbuja
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), tr = (t, a, b) => cl((t - a) / (b - a)), mix = (a, b, u) => a + (b - a) * u;
const sal = u => 1 - (1 - u) ** 4, ent = u => u * u * u, es = u => u * u * (3 - 2 * u), exp = u => u >= 1 ? 1 : 1 - 2 ** (-10 * u), rem = u => { const c = 1.9, x = u - 1; return 1 + (c + 1) * x * x * x + c * x * x; };
const PAL = [['t_R', 't_U', 't_N', 't_N', 't_I', 't_N', 't_G'], ['t_B2', 't_U2', 't_B2', 't_B2', 't_L2', 't_E2']];
const NOTA = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21], tono = i => 2 ** (NOTA[i % 13] / 12);

export async function crea(v, A) {
  const { THREE, S, cam, MOD, pon, bub } = A, mios = new Set(), mallas = [], vivos = [];
  if (!MOD.t_R) A.abre(await A.gz('intro.bin'));
  const P = A.chico, V3 = THREE.Vector3, pos = new V3(), mira = new V3();
  const pone = (...a) => { const o = pon(...a); mios.add(o); return o; }, saca = o => { if (mios.delete(o)) A.quita(o); };
  const malla = m => { S.add(m); mallas.push(m); return m; };
  // ---- título: dos filas; en el móvil va más lejos y más grande para que quepa entero y la burbuja no se quede pequeña
  const ANC = n => MOD[n].hi[0] - MOD[n].lo[0], SEP = .07, largo = f => f.reduce((a, n) => a + ANC(n) + SEP, -SEP), asp = innerWidth / innerHeight;
  const F = P ? 58 : 46, D = P ? 5.6 : 5.3, ZT = P ? -3.2 : -1.7, CY = P ? 1.75 : 1.45, LY = P ? 2.0 : 1.98;
  const vis = 2 * (D - ZT) * Math.tan(F * Math.PI / 360) * asp, K = Math.min(P ? .8 : 1.02, vis * .9 / largo(PAL[0])), Y0 = P ? 3.45 : 2.12;
  const L = []; PAL.forEach((f, j) => { let x = -largo(f) / 2; f.forEach((n, i) => { const w = ANC(n); L.push({ n, f: j, i, k: L.length, x: (x + w / 2) * K, y: Y0 + (j ? 0 : 1.17 * K), z: ZT, w }); x += w + SEP; }); });
  L.forEach(l => { l.o = pone(l.n, 0, 0, 0, K, -90); l.o.visible = false; });
  const letra = (l, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx) => { const o = l.o; o.visible = true; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.set(K * sx, K * sy, K * sx); };
  const fija = (l, s = 1, dy = 0) => letra(l, l.x, l.y + dy, l.z, 0, 0, 0, s, 2 - s);
  // ---- cámara con sacudida; giro = inclinación
  let tem = 0; const camara = (x, y, z, lx, ly, lz, f, giro = 0) => { const s = tem * tem; cam.position.set(x + Math.sin(t * 83) * .22 * s, y + Math.sin(t * 97 + 1) * .26 * s, z); cam.lookAt(lx, ly, lz); if (giro) cam.rotateZ(giro); if (Math.abs(cam.fov - f) > .01) { cam.fov = f; cam.updateProjectionMatrix(); } };
  const final = (u = 1, de = null, giro = 0) => { const a = [0, CY, D, 0, LY, 0, F]; if (de) for (let i = 0; i < 7; i++) a[i] = mix(de[i], a[i], u); const e = (1 - u) * giro; camara(...a, e); };
  const B = (x, y, z, ry, c, m = .1, vel = 1) => { const b = bub(); b.obj.visible = true; b.obj.position.set(x, y, z); b.obj.rotation.set(0, ry, 0); b.pon(c, m, vel); };
  let sq = 0, sqv = 0; const aplasta = f => { sqv = f; }, goma = dt => { for (let i = 0; i < 2; i++) { sqv += (-sq * 240 - sqv * 15) * dt / 2; sq = cl(sq + sqv * dt / 2, -.38, .34); } bub().obj.scale.set(1 - sq * .55, 1 + sq, 1 - sq * .55); };
  const anillo = (x, y, z, n, f, r = .13) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283; A.trozo(x + Math.cos(a) * .4, y + .12, z + Math.sin(a) * .4, Math.cos(a) * f, .5, Math.sin(a) * f, r, .55, '#fff3dc', 0); } };
  // cada cosa pasa una vez, cuando toca
  let t = 0, dur = 4.6; const hechos = new Set(), una = (k, s, f) => { if (t >= s && !hechos.has(k)) { hechos.add(k); f(); } };
  const son = (n, vol, to) => { A.suena(n, vol, to); };
  const baila = (l, t0) => { const u = t - t0 - l.k * .035; return u > 0 && u < .34 ? Math.sin(u / .34 * Math.PI) * .22 : 0; };
  // salida: las letras saltan hacia arriba en orden y dejan sitio al menú
  const sale = t0 => { const u = t - t0; if (u < 0) return; for (const l of L) { const w = cl((u - l.k * .013) / .26); letra(l, l.x, l.y + ent(w) * 7, l.z, 0, 0, 0, 1 - w * .15, 1 + w * .5); } };
  const TX = new THREE.Color(); let paso = () => { };

  if (v === 1) { // ---------------- STRIKE: el título es un muro de bolos
    dur = 5; let zm0 = -28; const ZM = -.75, VM = z => { const d = z - zm0; zm0 = z; if (d > 0) A.avanza(d); return z; }, X0 = .4, TH = 1.02; A.curva.value.set(0, 0);
    let seed = 5; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647 * 2 - 1;
    for (const l of L) { l.p = [l.x, l.f ? 0 : 1.17 * K, ZM - .35 * l.f]; const d = l.x; l.ve = [d * 1.5 + r() * 1.3, 7.6 + Math.abs(r()) * 2.6 + (l.f ? 0 : 1.2), -5.5 - Math.abs(r()) * 3.5]; l.g = [-(3 + Math.abs(r()) * 5), r() * 3.5, -d * 1.3 + r() * 2]; }
    let lento = 0; paso = dt => {
      // la burbuja llega de carrera, un respiro justo antes del golpe
      const h = t - TH, z = 0, zm = VM(h < 0 ? mix(-28, ZM, (t / TH) ** 1.2) : ZM + 3.2 * exp(cl(h / .62)));
      if (h < 0) { B(X0, 0, z, Math.PI, 'corre', .05, 1.5); if (Math.floor(t * 14) !== Math.floor((t - dt) * 14)) A.trozo(X0, .1, z + .4, 0, .7, 5, .17, .4, '#fff3dc', 0); const u = es(tr(t, 0, TH)); camara(mix(P ? 1.1 : 2.3, X0 + (P ? .5 : 1.15), u), mix(.5, .8, u), z + mix(2.6, 3.5, u), X0 * .6, mix(.8, 1.45, u), z - 5, mix(P ? 74 : 62, P ? 66 : 52, u), -.07 * (1 - u)); for (const l of L) letra(l, l.p[0], l.p[1], zm - .35 * l.f); return; }
      una('golpe', TH, () => { son('golpe', .9, .85); son('caja', .7, .8); son('lanza', .6, .7); tem = 1; aplasta(-6); for (let i = 0; i < 4; i++) A.chispas((i - 1.5) * 1.3, 1.2, ZM, ['#ffc928', '#ffffff', '#ff3b52', '#fff6e2'][i], 9); });
      const fr = exp(cl(h / .62)), zb = 0, gira = es(tr(h, .12, .62)); if (h < 1.9 || h > 3) B(X0 * (1 - fr), h > 1.35 && h < 1.9 ? 0 : 0, zb, Math.PI * (1 - gira), h < .62 ? 'desliza' : h < 3 ? 'reposo' : 'celebra', .12);
      if (h < .55 && Math.floor(t * 26) !== Math.floor((t - dt) * 26)) A.polvo(1, 1.4), A.trozo(X0 * (1 - fr) + r() * .3, .1, zb, r() * 1.5, .8, -3, .2, .45, '#fff3dc', 0);
      final(sal(tr(h, .05, .85)), [X0 + (P ? .5 : 1.15), .8, 3.5, X0 * .6, 1.45, -5, P ? 66 : 52]);
      for (const l of L) { const vuelta = 1.12 + l.k * .075, u = tr(h, vuelta - .34, vuelta), g = 13.5, q = Math.min(h, vuelta - .34), x = l.p[0] + l.ve[0] * q, y = Math.max(.35, l.p[1] + l.ve[1] * q - g * q * q / 2), zz = l.p[2] + l.ve[2] * q;
        if (u <= 0) letra(l, x, y, zz, l.g[0] * q, l.g[1] * q, l.g[2] * q); else { const e = es(u), w = (1 - e); letra(l, mix(x, l.x, e), mix(y, l.y, e) + Math.sin(u * Math.PI) * 1.1, mix(zz, l.z, e), l.g[0] * q * w, l.g[1] * q * w, l.g[2] * q * w); if (u >= 1) { const a = h - vuelta, s = a < .3 ? Math.sin(a / .3 * Math.PI) * .16 * (1 - a / .3) : 0; fija(l, 1 + s, baila(l, 3.1)); una('c' + l.k, TH + vuelta, () => { son('elige', .4, tono(l.k) * .8); A.trozo(l.x, l.y + .1, l.z + .3, 0, 1, 1, .1, .3, '#ffffff', 0); }); } } }
      if (h > 1.9 && h < 3) { const w = h - 1.9; B(0, 0, 0, 0, 'reposo', .15); if (w > .3) bub().pon('celebra', .15); } una('fin', TH + 2.1, () => { son('acierto', .7); });
      sale(TH + 3.6);
    }; }

  else if (v === 2) { // ---------------- CAÍDA: salta de un globo y aterriza en la calle
    dur = 4.7; const H = 62, T1 = .72, T2 = 1.78, T3 = 2.06; A.curva.value.set(0, 0);
    const HG = MOD.globo.hi[1] * 1.5, gl = pone('globo', P ? -.25 : -.35, .5, .25, 1.5, H - .1 - HG + .06); const otros = [[7, H - 9, -22, 1.2], [-13, H - 20, -30, 1.3], [4.5, H - 34, -13, 1]].map(([x, y, z, k]) => { const o = pone('globo', x, 0, z, 0, k, y); return o; });
    const nub = [[-4, 18, -6, .45], [4.4, 25, -5, .45], [-3.6, 34, -4.5, .42], [4, 42, -5, .45], [-4.6, 49, -6, .5], [3.4, 54, -5, .4]].map(([x, y, z, k], i) => pone('nube' + (i % 2 + 1), x, z, 0, k, y, A.MAT.nube));
    const y0 = H - .1; let r = 0; paso = dt => {
      const b = bub().obj; if (t < T1) { // toma impulso y salta
        const u = tr(t, .22, .42), s = tr(t, .42, T1); una('a', .16, () => aplasta(-2.6)); gl.position.y = y0 - HG + .06 - .3 * Math.sin(cl((t - .16) / .5) * Math.PI) * (t < .66 ? 1 : 0); if (s <= 0) bub().obj.position.y = gl.position.y + HG - .06; una('b', .42, () => { aplasta(6); son('boing', .6, .9); son('lanza', .5, .8); }); B(mix(P ? -.25 : -.35, .55, s), s > 0 ? y0 + 1.7 * s - 1.5 * s * s : gl.position.y + HG - .06, .5 + s * .9, .35 * (1 - s), s > 0 ? 'salta' : 'reposo', .06, 1.6); const e = es(tr(t, 0, .6)); camara(mix(1.1, .5, e), y0 + mix(1.5, .75, e), mix(P ? 7 : 5.2, P ? 6.4 : 4.4, e), mix(-.5, .1, e), y0 + mix(1.0, .75, s), 0, P ? 60 : 50, .05 * (1 - e)); void u; return; }
      if (t < T2) { // cae hacia nosotros
        una('v', T1, () => { son('lanza', .7, .6); gl.position.z = -8.5; }); const u = tr(t, T1, T2), y = mix(y0 - 1, 13, u ** 1.35), z = 0; B(Math.sin(t * 7) * .18, y, z, Math.sin(t * 5) * .12, 'cae', .08, 1.5); b.rotation.x = .5 - .12 * Math.sin(t * 9); const c = mix(3.9, 2.25, ent(u) * .7 + u * .3) * (P ? 1.15 : 1); camara(.7 * (1 - u), y + .8 - c * .5, z + c * .87, .1 * (1 - u), y + .8, 0, mix(P ? 60 : 52, P ? 74 : 68, u), Math.sin(t * 4) * .13);
        if (Math.floor(t * 34) !== Math.floor((t - dt) * 34)) { r++; const a = r * 2.4; A.trozo(Math.cos(a) * 1.7, y - 1.5, Math.sin(a) * 1.1 - .6, 0, 9, 0, .05, .3, '#ffffff', 0); } return; }
      if (t < T3) { // de lado, llega abajo como un rayo
        const u = tr(t, T2, T3), y = 13 * (1 - u ** 1.5); B(0, y, 0, 0, 'cae', .05, 1.4); aplastaFija(.2); final(1, null); cam.position.y -= .55 * (1 - u); cam.lookAt(0, mix(4.4, LY, u), 0); return; }
      una('g', T3, () => { sq = -.34; sqv = 0; tem = 1.15; son('golpe', .95, .7); son('aterriza', .9, .8); son('caja', .5, .7); anillo(0, 0, 0, 22, 6.5, .2); anillo(0, 0, 0, 14, 3.5, .15); }); const h = t - T3; B(0, 0, 0, 0, h < .42 ? 'aterriza' : h < 1.5 ? 'reposo' : 'celebra', .1); final();
      for (const l of L) { const d = .05 + Math.abs(l.x) * .028 + (l.f ? 0 : .10), q = h - d; if (q < 0) continue; const T = .62, u = cl(q / T), y = u < 1 ? mix(-1.6, l.y, u) + Math.sin(u * Math.PI) * 1.7 : l.y; if (u < 1) letra(l, mix(l.x * .8, l.x, u), y, l.z, (1 - es(u)) * -2.4, 0, (1 - es(u)) * -l.x * .5, 1, 1 + (1 - u) * .25); else { const a = q - T, s = a < .28 ? Math.sin(a / .28 * Math.PI) * .17 : 0; fija(l, 1 + s, baila(l, T3 + 1.25)); }
        una('s' + l.k, T3 + d, () => { A.trozo(l.x * .8, .15, l.z, 0, 2, 1, .22, .4, '#fff3dc', 0); }); una('t' + l.k, T3 + d + T, () => son('elige', .3, tono(l.k) * .8)); }
      una('ok', T3 + 1.3, () => son('acierto', .7)); sale(T3 + 2.2);
    }; const aplastaFija = s => { sq = s; sqv = 0; }; void gl; void otros; void nub; }

  else if (v === 3) { // ---------------- A RITMO: primeros planos con RUN gigante, después la calle
    const BE = .46, N = 4; dur = BE * N + 2.75; const Y = 300, COL = ['#ff3b52', '#ffc21a', '#2b2350', '#16b98f'], SU = ['#e3283f', '#f2ad00', '#211a42', '#0fa37d'];
    const fo = malla(new THREE.Mesh(new THREE.SphereGeometry(40, 24, 12), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false }))), su = malla(new THREE.Mesh(new THREE.CircleGeometry(39, 40), new THREE.MeshBasicMaterial({ fog: false }))), om = malla(new THREE.Mesh(new THREE.CircleGeometry(.62, 28), new THREE.MeshBasicMaterial({ transparent: true, opacity: .28, color: '#000', depthWrite: false, fog: false }))); fo.position.y = Y; su.rotation.x = om.rotation.x = -Math.PI / 2; su.position.y = Y - .01; om.position.y = Y + .005;
    const gi = ['t_R', 't_U', 't_N'].map(n => { const o = pone(n, 0, 0, 0, 2.6, Y); o.visible = false; return o; });
    const RAY = [...Array(9)].map((_, i) => { const m = malla(new THREE.Mesh(new THREE.BoxGeometry(1, .05, .05), new THREE.MeshBasicMaterial({ color: '#fff', fog: false }))); m.visible = false; m.y = .25 + (i * .618 % 1) * 2.6; m.z = -3.5 - (i * .37 % 1) * 2.5; m.f = i * .29 % 1; return m; });
    paso = dt => { const i = Math.floor(t / BE), u = (t - i * BE) / BE, k = exp(u), en = i < N; fo.visible = su.visible = om.visible = en; gi.forEach((o, j) => { o.visible = i === j || i === 3; }); RAY.forEach(m => { m.visible = i === 3; });
      if (en) { A.curva.value.set(0, 0); una('x' + i, i * BE + .001, () => { fo.material.color.set(COL[i]); su.material.color.set(SU[i]); son(i === 0 ? 'golpe' : 'aterriza', .8, [.8, 1, 1.15, 1.3][i]); son('lanza', .45, .9 + i * .15); }); const e = u * .16 + k * .84, pf = P ? 1.3 : 1;
        if (i === 0) { // zapatillas que arrancan
          B(0, Y, 0, -.95, 'corre', 0, 1.5); gi[0].position.set(P ? -.1 : 1.0, Y + (P ? 2.2 : -.1), P ? -2.2 : -1.9); gi[0].scale.setScalar(P ? 1.5 : 1.7); gi[0].rotation.y = .2; camara(mix(1.5, .62, e), Y + .22, mix(2.6, 1.75, e) * (P ? 1.9 : 1), mix(.25, 0, e), Y + (P ? .85 : .36), 0, 46, -.12); if (Math.floor(t * 24) !== Math.floor((t - dt) * 24)) A.trozo(.2, Y + .1, 0, -3, .8, 0, .1, .13, '#ffffff', 0); }
        if (i === 1) { // la gorra, desde arriba
          B(0, Y, 0, mix(-1.7, -.35, k), 'reposo', 0); gi[1].position.set(P ? .1 : 1.75, Y + (P ? .75 : .1), P ? -2.2 : -1.5); gi[1].scale.setScalar(P ? 1.5 : 1.75); gi[1].rotation.y = -.15; camara(mix(-.9, -.35, e), Y + mix(2.7, 2.15, e), mix(2.3, 1.75, e) * pf, P ? 0 : .3, Y + 1.25, 0, 48, .1); }
        if (i === 2) { // los ojos: empujón hacia dentro
          B(0, Y, 0, 0, 'reposo', 0); gi[2].position.set(P ? .1 : 1.42, Y + (P ? 1.95 : .3), -1.6); gi[2].scale.setScalar(P ? 1.1 : 1.45); gi[2].rotation.y = -.12; camara(P ? 0 : .38, Y + 1.0, mix(2.6, 1.32, e) * (P ? 1.85 : 1), P ? 0 : .38, Y + (P ? 1.4 : 1.06), 0, 44, mix(.16, .05, e)); }
        if (i === 3) { // de lado, a toda velocidad
          B(mix(-1.5, .15, k), Y, 0, Math.PI / 2, 'corre', 0, 1.7); om.position.x = mix(-1.5, .15, k); gi.forEach((o, j) => { const q = P ? .92 : 2.15; o.position.set((j - 1) * 1.12 * q + (P ? .1 : .3), Y + (P ? 2.0 : .15), -3); o.scale.setScalar(q); o.rotation.y = 0; }); for (const m of RAY) { const w = (t * 2.6 + m.f) % 1; m.position.set(mix(7, -7, w), Y + m.y, m.z); m.scale.x = 1.4 + m.f * 1.6; } camara(.3, Y + .75, (P ? 5.4 : 3.7) - e * .25, .1, Y + .85, 0, 46, -.05); } else om.position.x = 0;
        return; }
      const h = t - BE * N; una('calle', BE * N, () => { A.curva.value.set(0, .0011); son('golpe', .9, .9); son('escudo', .4, 1.2); tem = .8; }); const c = sal(tr(h, 0, .8)), z = mix(-17, 0, h < .85 ? 1 - (1 - tr(h, 0, .85)) ** 2 : 1); B(0, 0, z, 0, h < .72 ? 'corre' : h < .95 ? 'desliza' : h < 1.7 ? 'reposo' : 'celebra', .12, 1.6); if (h < .85 && Math.floor(t * 22) !== Math.floor((t - dt) * 22)) A.trozo(0, .1, z - .3, 0, .7, -3, .17, .4, '#fff3dc', 0); una('fr', BE * N + .85, () => { aplasta(-4); son('aterriza', .5); });
      final(c, [P ? .5 : 1.5, .45, 5.6, 0, 1.2, -4, P ? 70 : 64], .1);
      for (const l of L) { const d = .5 + (l.f ? BE * .75 : 0) + l.i * .045, w = tr(h, d, d + .2); if (w <= 0) { l.o.visible = false; continue; } const a = h - d - .2; if (w < 1) letra(l, l.x, l.y, mix(4.4, l.z, ent(w) * .35 + w * .65), 0, 0, 0, mix(1.35, 1, w)); else fija(l, 1 + (a < .26 ? Math.sin(a / .26 * Math.PI) * .15 : 0), baila(l, BE * N + 1.65)); una('l' + l.k, BE * N + d + .2, () => { if (!l.i) { son('golpe', .5, l.f ? 1.2 : 1); tem = Math.max(tem, .35); } else son('elige', .25, tono(l.k) * .8); }); }
      una('ok', BE * N + 1.7, () => son('acierto', .7)); sale(BE * N + 2.35); }; }

  else if (v === 4) { // ---------------- PERSECUCIÓN: el tranvía le pisa los talones
    dur = 5.2; const TS = 1.98, Z0 = -44, ZC = 3.4, tram = pone('tram_rojo', 0, Z0 - 6, 0, .97), tram2 = pone('tram_verde', -2.2, -20, 0, .97), va = [[0, -10.6, 'valla2'], [2.2, -38, 'naranjas'], [-2.2, -36, 'valla2']].map(([x, z, n]) => pone(n, x, z, 0, .96));
    let listo = false; A.curva.value.set(0, 0); let r = 0; paso = dt => {
      if (t < TS + .262) { // carrera hacia la cámara
        const zb = mix(Z0, -2.4, tr(t, 0, TS)); const carril = t < .62 ? 0 : t < 1.02 ? mix(0, 2.2, es(tr(t, .62, .84))) : mix(2.2, 0, es(tr(t, 1.12, 1.34))), sj = [[1.36, .42]].reduce((y, [a, d]) => { const w = (t - a) / d; return w > 0 && w < 1 ? Math.sin(w * Math.PI) * 1.25 : y; }, 0); const salto = tr(t, TS - .12, TS + .225), ys = salto > 0 ? 1.15 * Math.sin(salto * Math.PI) + .12 * salto : 0; const zz = salto > 0 ? mix(mix(Z0, -2.4, tr(TS - .12, 0, TS)), ZC - .86, salto) : zb;
        B(carril, sj + ys, zz, Math.cos(0) * ((t > .62 && t < .84 ? .45 : t > 1.12 && t < 1.34 ? -.45 : 0)), sj || ys ? 'salta' : 'corre', .05, 1.6); if (ys) bub().obj.rotation.x = -.35 * salto;
        // el tranvía acelera, ella se aparta y pasa rozando
        tram.position.z = mix(Z0 - 5, 22, tr(t, 0, 1.52) ** 1.55); tram.visible = tram.position.z < 21; tram2.position.z = -20 - t * 3;
        una('p', .62, () => son('lanza', .6, 1.3)); una('ch', .30, () => son('choque_suave', .5, .7)); una('ro', .95, () => { son('lanza', .8, .55); tem = .7; }); una('sa', 1.36, () => { son('boing', .5); aplasta(5); }); una('at', 1.78, () => { son('aterriza', .5); aplasta(-4); anillo(carril, 0, zb, 9, 2.5); }); una('gs', TS - .12, () => { son('boing', .7, .8); son('lanza', .7, .7); aplasta(6); });
        if (!sj && !ys && Math.floor(t * 20) !== Math.floor((t - dt) * 20)) { r++; A.trozo(carril + (r % 2 ? .2 : -.2), .1, zz - .3, 0, .7, -3, .18, .42, '#fff3dc', 0); }
        const u = es(tr(t, TS - .12, TS + .26)), cz = Math.min(zb + mix(P ? 7 : 6, P ? 5.6 : 4.8, tr(t, .3, 1.5)), ZC), cx = mix(mix(.55, 2.75, es(tr(t, .5, .78))), 0, es(tr(t, 1.2, 1.62))); camara(cx, mix(.34, .95, u), cz, mix(carril, cx, .25), mix(1.0, .95 + ys * .8, u), cz - 5, mix(P ? 66 : 58, P ? 74 : 66, u), .06 * Math.sin(t * 2.4)); return; }
      // su cuerpo tapa la cámara: corte escondido, y la calle limpia
      if (!listo) { listo = true; [tram, tram2, ...va].forEach(o => { o.visible = false; }); A.curva.value.set(0, .0011); tem = .9; son('golpe', .8, .9); son('aterriza', .8); anillo(0, 0, 0, 16, 4.5, .17); sq = -.3; sqv = 0; } const h = t - TS - .262;
      const g = exp(cl(h / .6)); B(0, 0, mix(2.6, 0, g), mix(-2.9, 0, es(cl(h / .42))), h < .34 ? 'desliza' : h < 1.75 ? 'reposo' : 'celebra', .1); if (h < .4 && Math.floor(t * 30) !== Math.floor((t - dt) * 30)) A.trozo(0, .1, mix(2.6, 0, g), Math.sin(t * 60) * 2, .8, 2, .19, .45, '#fff3dc', 0); final(sal(cl(h / .75)), [0, .7, 3.75, 0, .95, 0, P ? 80 : 70], -.16);
      // las dos palabras llegan derrapando, una por cada lado
      for (const l of L) { const s = l.f ? 1 : -1, d = .42 + (l.f ? .22 : 0) + (l.f ? l.i : 6 - l.i) * .028, w = tr(h, d, d + .4), e = rem(w); if (w <= 0) { l.o.visible = false; continue; } const inc = (1 - w) * -s * .5 + (w < 1 ? 0 : Math.sin(cl((h - d - .4) / .3) * Math.PI) * s * .1); letra(l, l.x + s * 13 * (1 - e), l.y + baila(l, TS + 2.0), l.z, 0, 0, inc); }
      una('l1', TS + .3 + .45, () => son('lanza', .7, .9)); una('l2', TS + .3 + .68, () => son('lanza', .7, 1.1)); una('c1', TS + 1.12, () => { son('choque_suave', .7); tem = Math.max(tem, .4); }); una('c2', TS + 1.34, () => { son('choque_suave', .7, 1.2); tem = Math.max(tem, .4); }); una('ok', TS + 2.05, () => son('acierto', .7)); sale(TS + 2.85); }; }

  else { // ---------------- BURBUJA: baja en una pompa de jabón
    dur = 5.3; const pompa = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec3 n,e,p;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);p=position;gl_Position=projectionMatrix*m;}', fragmentShader: `uniform float t;varying vec3 n,e,p;void main(){float f=1.-abs(dot(n,e)),r=pow(f,2.6);float w=f*7.+p.y*2.2+sin(p.x*3.+t*1.3)*.6+t*.7;vec3 c=mix(vec3(.62,.93,1.),.62+.38*cos(vec3(0.,2.1,4.2)+w),.75);float b=smoothstep(.965,.985,dot(n,normalize(vec3(-.5,.62,.6)))),b2=smoothstep(.985,.993,dot(n,normalize(vec3(.55,-.5,.66)))),v=smoothstep(.90,.93,dot(n,normalize(vec3(-.5,.62,.6))))*smoothstep(.0,.25,sin(p.x*9.))*.0;gl_FragColor=vec4(mix(c,vec3(1.),max(b,b2)+v),  .13+r*1.05+max(b,b2*.7));\n#include <colorspace_fragment>\n}` }), G = new THREE.SphereGeometry(1, 48, 32), G2 = new THREE.SphereGeometry(1, 24, 16);
    const gr = malla(new THREE.Mesh(G, pompa)); gr.renderOrder = 6; L.forEach(l => { l.p = malla(new THREE.Mesh(G2, pompa)); l.p.visible = false; l.p.renderOrder = 7; });
    const R = 1.32, T1 = 1.32, T2 = 2.0, TP = 2.62; let es_ = 0, esv = 0, ult = 0; A.curva.value.set(0, .0011);
    const alt = t => t < T1 ? 11 * (1 - (t / T1) ** 1.7) : t < T2 ? Math.sin((t - T1) / (T2 - T1) * Math.PI) * 1.75 : .22 * sal(tr(t, T2, T2 + .4));
    paso = dt => { pompa.uniforms.t.value = t; const y = alt(t), x = t < T1 ? Math.sin(t * 3.4) * 1.5 * (1 - t / T1) : 0; una('b1', T1, () => { esv = -7; son('boing', .7, .7); son('burbuja', .3, .6); anillo(0, 0, 0, 14, 2.6); tem = .4; }); una('b2', T2, () => { esv = -4; son('boing', .5, .85); anillo(0, 0, 0, 9, 1.7, .1); });
      esv += (-es_ * 150 - esv * 8) * dt; es_ = cl(es_ + esv * dt, -.3, .3); const h = t - TP;
      if (h < 0) { const inf = tr(t, T2 + .24, TP), q = R * (1 + .34 * es(inf) + (inf > .55 ? Math.sin(t * 75) * .014 * inf : 0)); gr.visible = true; gr.scale.set(q * (1 - es_ * .5), q * (1 + es_), q * (1 - es_ * .5)); gr.position.set(x, y + q * (1 + es_), 0); const by = gr.position.y - .82; B(x, by, 0, Math.sin(t * 1.9) * .35 * (1 - inf), t < T1 ? 'cae' : 'aire', .2, .8); bub().obj.rotation.z = Math.sin(t * 3.1) * .16 * (1 - inf); una('inf', T2 + .24, () => son('burbuja', .4, .55)); ult = by;
        final(es(tr(t, T1 - .5, T1 + .3)), [P ? .8 : 2, 1.6 + y * .55, P ? 7.4 : 6.6, x * .6, 1.2 + y * .97, 0, P ? 62 : 52], .06); }
      else { una('pop', TP, () => { gr.visible = false; son('burbuja', .9, .9); son('aterriza', .5, 1.4); tem = .7; for (let i = 0; i < 26; i++) { const a = i * 2.4, c = 1 - 2 * (i + .5) / 26, s = Math.sqrt(1 - c * c); A.trozo(Math.cos(a) * s * 1.6, 1.6 + c * 1.5, Math.sin(a) * s * 1.6, Math.cos(a) * s * 5, c * 4 + 1.5, Math.sin(a) * s * 5, .05 + i % 3 * .025, .5, ['#ffffff', '#9fe6ff', '#ffc1ea'][i % 3], -9); } });
        const ca = Math.max(0, ult - 11 * h * h); una('at', TP + Math.sqrt(Math.max(0, ult) / 11), () => { aplasta(-6); son('aterriza', .6); anillo(0, 0, 0, 10, 2.4); }); B(0, ca, 0, 0, ca > 0 ? 'cae' : h < .5 ? 'aterriza' : h < 1.7 ? 'reposo' : 'celebra', .1); final(); }
      // las letras vienen dentro de pompas pequeñas: suben desde la calle y estallan en orden
      for (const l of L) { const sube = tr(t, T1 + .1 + l.k * .02, TP + .1 + l.k * .02), pop = TP + .3 + l.k * .062, q = K * .62, lx = l.x, ly = l.y + K * .5, y1 = mix(-1.2, ly, sal(sube)) + Math.sin(t * 3 + l.k * 1.7) * .05, x1 = lx * mix(.75, 1, sube) + Math.sin(t * 2.2 + l.k) * .12 * (1 - sube);
        if (t < pop) { l.p.visible = sube > 0; l.p.position.set(x1, y1, l.z); l.p.scale.setScalar(q * (.55 + .45 * sal(sube)) * (t > pop - .1 ? 1 + (t - pop + .1) * 2.4 : 1)); if (sube > 0) letra(l, x1, y1 - K * .5 * .52, l.z, 0, 0, Math.sin(t * 2.4 + l.k * 2) * .25, .52); else l.o.visible = false; }
        else { l.p.visible = false; una('p' + l.k, pop, () => { son('burbuja', .35, 1.1 + tono(l.k) * .35); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; A.trozo(lx + Math.cos(a) * q, ly + Math.sin(a) * q, l.z + .3, Math.cos(a) * 2.4, Math.sin(a) * 2.4, .6, .045, .32, '#ffffff', -5); } }); const u = tr(t, pop, pop + .3), s = mix(.52, 1, rem(u)); letra(l, lx, mix(ly - K * .26, l.y, sal(u)) + baila(l, TP + 1.75), l.z, 0, 0, 0, s); } }
      una('ok', TP + 1.72, () => son('acierto', .7)); sale(TP + 2.25); }; }

  let acabo = false; const api = {
    paso(dt) { if (acabo) return; t += dt; if (dt > 0) tem = Math.max(0, tem - dt * 2.6); if (t >= dur) { acabo = true; for (const l of L) l.o.visible = false; A.fin(); return; } goma(dt); paso(dt); bub().mixer.update(dt); },
    quita() { acabo = true; for (const o of [...mios]) saca(o); for (const m of mallas) { S.remove(m); m.geometry.dispose(); m.material.dispose(); } mallas.length = 0; const b = bub(); b.obj.rotation.set(0, 0, 0); b.obj.position.set(0, 0, 0); b.obj.scale.setScalar(1); b.obj.visible = true; }, dur };
  void pos; void mira; void vivos; void TX; void ent; api.paso(0); return api;
}
