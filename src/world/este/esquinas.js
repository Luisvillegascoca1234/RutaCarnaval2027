import { arcoEsquina, rotonda } from '../esquinaCircular'
import { ventana } from '../carpinteria'
import { rejas } from '../edificiosPagador'
import { vano, zocalo } from '../mierPetotPiezas'
import { LAD } from './casas'

// Esquinas curvas de la zona este, leídas en las panorámicas de julio y agosto
// de 2015. El vuelo de las plantas altas coincide con el `vu` de los predios
// contiguos, que siguen descritos en lote.js.
const lados = [-1, 1], cemento = 0xb3a797, negro = 0x2e2d2e
// Lienzo recto entre dos puntos del arco.
const cara = (g, { punto }, a, b, d) => g.plano(...punto(a, d), ...punto(b, d))

// Ladrillo visto de León y Raika Bakovic: bajo revocado y dos plantas con un
// mirador de tres caras.
export function curvaLadrilloEs(g, detalle) {
  const { H } = g, r = rotonda(g), base = 3.85, vu = .8, hp = (H - .8 - base) / 2
  if (!detalle) {
    r.losa(0, .45, .04, 0x9c9184)
    r.losa(base - .12, .26, vu, cemento)
    r.losa(H - .12, .12, vu, 0x9c6a56)
  }
  const bajo = cara(g, r, 3.2, 8.8, .2)
  vano(bajo, detalle, ['cortina', .5, bajo.W - .5, 3, 0x93989a, .1])
  if (!detalle) for (const s of lados) bajo.box(bajo.W / 2 + s * (bajo.W / 2 + .06), 1.9, -.06, .5, 3.8, .3, 0xd2cbb2)
  for (const [a, b] of [[0, 3.6], [3.6, 8.4], [8.4, 12]]) {
    const t = cara(g, r, a, b, vu - .02), w = t.W - .5
    if (!detalle) {
      t.mosaico(t.W / 2, (base + .14 + H) / 2, .02, t.W, H - base - .14, 0xf3e3d8, 'ladrillo', 2.3, 2.34)
      for (const y of [base + .95, base + hp + .9]) t.box(t.W / 2, y, .07, t.W + .06, .14, .14, cemento)
      t.box(t.W / 2, base + hp - .02, .04, t.W, .14, .08, cemento)
      for (const s of lados) t.box(t.W / 2 + s * (t.W / 2 - .02), (base + H) / 2, .06, .16, H - base, .12, LAD)
    }
    for (const [y, h] of [[base + 1.1, 1.75], [base + hp + 1.05, 1.65]]) ventana(t, detalle, t.W / 2, y + h / 2, w, h, negro, 'cristal', .05, w > 2 ? 3 : 2)
  }
}

// Blanco de Aroma y Raika Bakovic: cuatro plantas, la segunda metida bajo el
// vuelo y franjas celestes entre las ventanas.
const celeste = 0x8dbdd0, enjalbegado = 0xe3e1d9
export function curvaBlancaEs(g, detalle) {
  const { H } = g, r = rotonda(g), vu = .8
  if (!detalle) {
    r.losa(0, 2.35, .03, 0xd8d6cc)
    r.losa(2.42, .5, .12, 0x55719f)
    r.losa(2.92, .62, .06, celeste)
    r.losa(5.28, H - 5.28, vu, enjalbegado)
    r.losa(5.2, .14, vu + .05, 0x9fa19c)
    r.losa(H - .1, .16, vu + .06, 0xcfcdc5)
  }
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 2; i++) {
      const a = k * 4 + i * 2, bajo = cara(g, r, a, a + 2, .1), alto = cara(g, r, a, a + 2, vu + .08)
      const m = (t) => [i ? (t.W - .22) / 2 : (t.W + .22) / 2, t.W - .22]
      const [x0, w0] = m(bajo), [x1, w1] = m(alto)
      vano(bajo, detalle, ['cortina', x0 / bajo.W, w0, 2.15, 0x3c5f9c, .12])
      ventana(bajo, detalle, x0, 4.3, w0, 1.35, negro, 'cristal', .02, 2)
      if (!detalle) for (const y of [5.62]) alto.box(x1, y + .32, -.02, w1, .74, .06, celeste)
      ventana(alto, detalle, x1, 7.05, w1, 1.3, 0x4b4a4a, 'cortina', .02, 2)
      ventana(alto, detalle, x1, 9.9, w1, 1.3, 0x4b4a4a, 'visillo', .02, 2)
    }
  }
}

// Salmón de 21 de Enero y Brasil: zócalo de piedra, ventanas enrejadas y la
// planta alta volada con cornisa.
export function curvaSalmonEs(g, detalle) {
  const { H } = g, r = rotonda(g), vu = .5, salmon = 0xcf8a74
  if (!detalle) {
    r.losa(0, 1.15, .06, 0xc9b8a6)
    r.losa(3.7, H - 3.7, vu, salmon)
    r.losa(H - .28, .3, vu + .28, 0xc27d68)
  }
  for (const [a, b, w] of [[1, 4.6, 1.5], [7.4, 11, 1.2]]) {
    const bajo = cara(g, r, a, b, .16), alto = cara(g, r, a, b, vu + .12)
    ventana(bajo, detalle, bajo.W / 2, 2.05, w, 1.6, 0x7e3330, 'visillo', .02, 2)
    if (detalle) rejas(bajo, bajo.W / 2, 2.05, .14, w + .05, 1.64, 0x3a3937)
    ventana(alto, detalle, alto.W / 2, 5.6, w, 1.3, 0xd9d6cb, 'visillo', .02, 2)
  }
}

// Chaflán curvo corriente: bajo y altos de dos colores, y vanos centrados
// [tipo, centro en metros, ancho, alto, tono] pegados al arco.
export function curvaEs(g, detalle) {
  const { H, W, p } = g, r = rotonda(g), { radio, pasos } = arcoEsquina(W, p.curva), vu = p.vu ?? 0
  if (!detalle) {
    r.losa(0, p.base, .02, p.f)
    r.losa(p.base, H - p.base, vu + .03, p.ca)
    r.losa(H - .12, .16, vu + .1, 0x9d978b)
  }
  const giro = Math.acos(Math.min(.997, W / (2 * p.curva)))
  for (const [tipo, y, b, h, c] of p.vanos) {
    const u = Math.min(pasos / 2, b / (2 * radio * giro) * pasos * 1.12), alto = y > p.base ? vu : 0
    const t = cara(g, r, pasos / 2 - u, pasos / 2 + u, (radio + alto + .07) / Math.cos(giro * 2 * u / pasos) - radio)
    if (tipo === 'ventana') ventana(t, detalle, t.W / 2, y, b, h, c, 'visillo', .02, 3)
    else vano(t, detalle, [tipo, .5, b, h, c, y - h / 2])
  }
}
