// Las burbujas en 3D para todos los juegos: un cuerpo, diez colores, accesorios que se suman. Delante = +Z (three.js), suela en y=0, alto 1.45
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
export const PIEL = { roja: '#ee1c1c', naranja: '#ff9312', marron: '#a9520f', verde: '#2fbf2a', rosa: '#ff3f9f', lima: '#b4dc14', azul: '#1c9cff', amarilla: '#ffbe12', morada: '#8b3ff0', turquesa: '#10c4d6' };
const FAM = { deportes: ['roja', 'cinta'], arte: ['naranja', 'boina'], campo: ['marron', 'gorra'], ciencia: ['verde', 'cinta'], entretenimiento: ['rosa', 'gorra_rosa'], tradicion: ['lima', 'auriculares'], gente: ['lima', 'gorra'], geografia: ['azul', 'gorra'], historia: ['amarilla', 'gorra'], jolly: ['morada', 'corona', 'capa'], oficios: ['turquesa', 'cinta'] };
export const traje = id => FAM[id.split('-')[0]] || FAM.geografia;
const L = new GLTFLoader(), TL = new THREE.TextureLoader(), mem = {};
const una = (k, f) => mem[k] || (mem[k] = f());
export function crea3d(base, gz) { // gz: función que trae el archivo comprimido
  const glb = n => una(n, () => gz ? gz(base + n + '.glb').then(b => L.parseAsync(b, base)) : L.loadAsync(base + n + '.glb'));
  const tex = (c, l) => una('t' + c + l, () => TL.loadAsync(`${base}colores/${c}${l}.webp`).then(t => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }));
  return async function burbuja([color, ...acc], { alto = 1.3, ligera = true, tono = true } = {}) {
    const l = ligera ? '_l' : '', [g, t, ...as] = await Promise.all([glb('bubble' + l), tex(color, l), ...acc.map(a => glb('accesorios/' + a + l))]);
    const o = clone(g.scene), k = alto / 1.45; o.scale.setScalar(k); const w = new THREE.Group(); w.add(o);
    const fuera = []; o.traverse(m => { if (!m.isMesh) return; if (/^(Parpado|Pestana)/.test(m.material.name)) { fuera.push(m); return; } m.castShadow = true; m.frustumCulled = false; m.material = m.material.clone(); m.material.toneMapped = tono; if (m.material.name.startsWith('Piel')) m.material.map = t; }); fuera.forEach(m => m.removeFromParent()); // ojos siempre abiertos: sin párpados
    const an = o.getObjectByName('Accesorio'), al = g.scene.getObjectByName('Accesorio');
    let i = 0; const n2 = acc; for (const a of as) { const q = a.scene.clone(true); q.traverse(m => { if (m.isMesh) { m.castShadow = true; if (!tono) { m.material = m.material.clone(); m.material.toneMapped = false; } } }); if (n2[i].startsWith('gorra')) q.rotation.x = -.24; an.add(q); i++; }
    const mx = new THREE.AnimationMixer(o), A = {}; for (const c of g.animations) A[c.name] = mx.clipAction(c);
    for (const n of ['salta', 'aterriza', 'golpe', 'saluda']) if (A[n]) { A[n].setLoop(THREE.LoopOnce); A[n].clampWhenFinished = true; }
    let act = null; const pon = (n, mezcla = .14, vel = 1) => { const a = A[n]; if (!a) return; a.timeScale = vel; if (act === a) return; a.reset().setEffectiveWeight(1).play(); if (act) act.crossFadeTo(a, mezcla, false); act = a; };
    pon('reposo', 0); mx.setTime(Math.random() * 3);
    // mira: inclina solo la bola hacia una cámara alta (los pies quedan en el suelo)
    const cen = o.getObjectByName('Centro'), qx = new THREE.Quaternion(), ex = new THREE.Vector3(1, 0, 0);
    const mira = r => { cen.quaternion.premultiply(qx.setFromAxisAngle(ex, -r)); };
    return { mira, obj: w, cuerpo: o, mixer: mx, pon, A, get nombre() { return act && act.getClip().name; } };
  };
}
