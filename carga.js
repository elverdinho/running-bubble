// Transizioni di caricamento, una per ogni passaggio.  await CARGA.entra(tipo, dati) = schermo coperto · CARGA.barra(0..1) · CARGA.sale()
(() => {
  const e = document.getElementById('car'), P = 'carga/', fijo = /[?&]fijo/.test(location.search);
  const COL = { pueblo: '#ff3b52', sol: '#1593c4', granada: '#c4502e', mancha: '#d68400', feria: '#e0307a', fallas: '#ea5f1e', madrid: '#4a55c8', costa: '#1b7fd0', barcelona: '#0a8f9b', pirineos: '#4577c2', norte: '#2a9145', canarias: '#e2521a' };
  const ENTRA = { abre: 0, mapa: 720, nivel: 640, otra: 420, sigue: 640, vuelve: 520 }, SALE = { abre: 680, mapa: 600, nivel: 680, otra: 500, sigue: 680, vuelve: 500 }, MIN = { nivel: 1500, sigue: 2000, mapa: 60, otra: 0, vuelve: 70, abre: 0 };
  const bu = c => `<div class="bu ${c || ''}"><i><img src="${P}corre.webp" alt=""></i></div>`, pl = '<div class="pl a"></div><div class="pl b"></div><div class="pl c"></div>';
  const HAZ = {
    abre: () => `${pl}<div class="k"><div class="t">Running <span>Bubble</span></div><div class="n"><span id="cp">0</span><sup>%</sup></div><div class="tr"></div><div class="via"><i></i></div><div class="conv"><img class="tv" src="${P}rojo.webp" alt="">${bu()}</div></div>`,
    mapa: () => `<div class="bus"><strong>¿Adónde<br>vamos?</strong><img src="${P}lado.webp" alt=""></div>`,
    nivel: d => `${pl}<div class="k"><div class="nu">${d.n}</div><div class="tx"><strong>${d.nombre}</strong><span>${d.tema[0]}</span><small>${d.tema[1]}</small></div><div class="tr"></div><div class="via"><i></i></div><div class="corredor"><img class="valla" src="${P}valla.webp" alt=""><div class="sube">${bu('co')}<div class="bu sa"><img src="${P}salta.webp" alt=""></div></div></div></div>`,
    otra: () => `<div class="di"></div><img src="${P}tuffo.webp" alt=""><div class="iris"></div>`,
    sigue: d => `${pl}<div class="nuevo"></div><div class="k"><div class="giro"><b>${d.de.n}</b><b>${d.n}</b></div><div class="via"><i></i></div><div class="par" style="left:16vw"></div><div class="par x" style="left:84vw"></div><div class="nom" style="left:16vw">${d.de.nombre}</div><div class="nom" style="left:84vw">${d.nombre}</div><div class="corredor">${bu()}</div></div>`,
    vuelve: () => '<div class="iris"></div>'
  };
  let tipo = 'abre', t0 = performance.now(), turno = 0, v = 0, vis = 0, raf = 0;
  const espera = ms => new Promise(r => setTimeout(r, fijo ? 0 : Math.max(0, ms)));
  const cuenta = () => { raf = 0; const c = document.getElementById('cp'); if (!c) return; vis += Math.max(.4, (v * 100 - vis) * .16); if (vis > v * 100) vis = v * 100; c.textContent = Math.round(vis); if (vis < v * 100) raf = requestAnimationFrame(cuenta); };
  const monta = (t, d) => { tipo = t; v = vis = 0; e.innerHTML = HAZ[t](d); const c = { abre: ['#ffc52e', '#ff3b52'], mapa: ['#2fae62'], otra: ['#1f86ee'], vuelve: ['#ffc52e'] }[t], b = t === 'sigue' ? COL[d.de.id] : d && COL[d.id]; e.style.setProperty('--c', c ? c[0] : b); e.style.setProperty('--c2', c ? c[1] || '#fff' : `color-mix(in srgb,${b} 62%,#1a1240)`); if (t === 'sigue') e.style.setProperty('--cn', COL[d.id]); };
  window.CARGA = {
    TIPOS: { abre: 'Apertura', mapa: 'Menú → niveles', nivel: 'Nivel elegido', otra: 'Otra vez', sigue: 'Siguiente nivel', vuelve: 'Volver al menú' },
    async entra(t, d, p) { turno++; t0 = performance.now(); monta(t, d); if (p) { const i = e.querySelector('.iris'); i && (i.style.setProperty('--x', p.x + '%'), i.style.setProperty('--y', p.y + '%')); } e.className = t + (fijo ? '' : ' in'); await espera(ENTRA[t]); },
    barra(x) { v = Math.max(v, Math.min(1, x)); const l = e.querySelector('.via i'), c = e.querySelector('.conv'); if (l) l.style.transform = `scaleX(${v})`; if (c) c.style.transform = `translateX(calc((100vw - var(--b)) * ${v}))`; if (tipo === 'abre' && !raf) raf = requestAnimationFrame(cuenta); },
    // quanto manca perché la scena si legga, se il caricamento è stato più svelto
    minimo: () => espera(ENTRA[tipo] + MIN[tipo] - (performance.now() - t0)),
    async sale() { const m = ++turno; e.className = tipo + ' out ya'; await espera(SALE[tipo]); if (m === turno) { e.className = 'ya fin'; e.innerHTML = ''; } },
    error() { e.classList.add('err'); },
    // le immagini delle altre transizioni si scaricano a gioco aperto
    prepara() { for (const n of ['lado', 'salta', 'valla', 'tuffo', 'corre']) { const i = new Image(); i.src = P + n + '.webp'; i.decode().catch(() => { }); (CARGA.im ||= []).push(i); } }
  };
  monta('abre'); e.className = 'abre';
})();
