import { medido } from './piezasAyacuchoMercado'
import { trapecio } from './piezasMontesMercado'
import { barrotes, blanco, cartela, flanco, gradas, tinte, tono } from './piezasLinaresMercado'

// Linares, acera este, de Ayacucho (s=0) a Junín. Abscisas de los alzados
// rectificados de agosto de 2015, corregidas por triangulación. Al norte de
// la casa roja sólo hay vistas oblicuas desde el sur.

// ----------------------------------------------- edificio de Ayacucho (A)
// Bajo y cinco pisos de fajas malva volados sobre los locales. Las dos
// calles comparten cornisa, fajas y alturas. ejes: [s0, s1, hojas].
export function torreAyacucho(e, a, b, { bajo, ejes, sur }) {
  const malva = 0xa58d8b, cre = 0xd9b796, H = 16.6, y0 = 3.55, piso = 2.56, v = .6, fondo = 9
  e.caja(a + .05, b - .05, -.3, H, -fondo, -.02, 0x8f9281)
  // Medianera sur: revoque verdoso con juntas y las ventanas que doblan.
  if (sur) e.derecha(b - .05, fondo, 0, (m) => {
    m.pano(0, fondo, 3, H, 0x92957f, .012); for (let j = 1; j < 5; j++) m.pano(0, fondo, y0 + j * piso + .9, y0 + j * piso + .96, 0x6f6a60, .02); for (const s of [2.1, 4.6, 7]) m.pano(s, s + .06, 3, H, 0x6f6a60, .02)
    m.pano(4.1, 5.1, 13.6, 15.2, 0x2f2c2a, .024); m.pano(4.55, 4.9, 13.7, 14.9, 0x7a7064, .03)
    for (let j = 0; j < 5; j++) { const y = y0 + j * piso; m.pano(0, .95, y + 1, y + 2.3, 0x4a4458, .03, 'espejo'); if (j < 2) m.pano(0, .95, y, y + 1, 0x6f5f56, .026) }
  })
  e.pano(a, b, 0, y0, 0xc3b5a6, 0); e.zocalo(.45, 0x8f8779, 'liso')
  for (let j = 0; j < 5; j++) {
    const y = y0 + j * piso
    e.caja(a, b, y - (j ? .22 : .1), y + .92, 0, v, j % 2 ? tinte(malva, 1.06) : malva); e.caja(a, b, y + .88, y + 1, 0, v + .08, cre); e.caja(a, b, y - .3, y - .18, 0, v + .05, cre)
    // Molduras claras cortas, en diagonal suave sobre cada faja.
    for (const [p, q] of ejes) e.fino(() => { e.linea(p + .2, y + .2, q - .4, y + .38, .07, 0xe6d3bd, v + .012); e.linea(p + .9, y + .52, q - .1, y + .66, .07, 0xe6d3bd, v + .012) })
    for (const [p, q, n] of ejes) { e.pano(p, q, y + 1, y + 2.3, 0x4d5f86, .34, 'espejo'); e.reticula(p, q, y + 1, y + 2.3, n, [y + 1.9], 0x3a3438, .36, .055) }
  }
  const cortes = ejes.slice(1).map(([p], i) => (ejes[i][1] + p) / 2)
  for (const [p, q] of [[a, ejes[0][0]], ...cortes.map((s, i) => [ejes[i][1], ejes[i + 1][0]]), [ejes.at(-1)[1], b]]) e.caja(p, q, y0, H - .1, 0, v - .1, tinte(malva, .86))
  e.caja(a, b, H - .3, H + .55, -.3, v, malva); e.caja(a, b, H + .5, H + .64, -.35, v + .1, cre); e.caja(a + .05, b - .05, H - .02, H + .04, -fondo, -.3, 0x8f8c82); e.caja(a + .1, b - .1, H, H + .6, -fondo, -fondo + .2, 0x8f9281)
  bajo()
}
// Locales iguales en las dos calles: machones, persianas y acera con gradas.
export function localesAyacucho(e, a, b, vanos) {
  for (const [p, q] of vanos) { e.persiana(p, q, 3.1, 0x9fa39c, .5); gradas(e, p - .1, q + .1, .48, 3, .56) }
  let s = a; for (const [p, q] of [...vanos, [b, b]]) { if (p - s > .12) e.caja(s, p, 0, 3.35, 0, .2, 0xb3a497); s = q }
}
const torreAyacuchoLinM = medido(0, 18.2, (e) => torreAyacucho(e, 0, 18.2, {
  sur: true, ejes: [[.7, 4.4, 4], [4.9, 8.8, 4], [9.3, 13.2, 4], [13.7, 18, 4]],
  bajo() {
    localesAyacucho(e, 0, 18.2, [[3.1, 6], [6.8, 9.8], [10.6, 13.6], [14.4, 17.4]])
    e.puerta(1.1, 2.2, 2.9, 0x5a3528, { y0: .5, montante: .4 }); gradas(e, 1, 2.3, .48, 3, .56)
    e.cara([[8.9, 3.2, .62], [10.8, 3.2, .62], [10.8, 3.5, .1], [8.9, 3.5, .1]], 0x3f4a52)
    // Letrero colgante oscuro con la imagen de una Virgen; el texto no se lee.
    e.banderola(1.7, 5.6, 6.9, .75, 2.75, 0x23283c, [], { marco: 0x5a5a5e })
    e.fino(() => { for (const k of [-1, 1]) { const x = e.X(1.7) + k * .085, m = e.g.plano(x, k > 0 ? 2.75 : .75, x, k > 0 ? .75 : 2.75), c = k > 0 ? 1.62 : .38; m.quad([c - .26, 5.65, .01], [c + .26, 5.65, .01], [c + .14, 6.55, .01], [c - .14, 6.55, .01], 0x8a5a6a); m.ring(c, 6.42, .016, 0, 0, .15, 0xd9b49a, 12); m.line(c - .2, 6.66, c + .2, 6.66, .012, .05, 0xc9a94a); m.panel(1, 6.1, .012, 1.0, .05, 0x8f93a6); m.panel(1, 5.9, .012, .8, .05, 0x8f93a6) } })
  },
}))

// (B) Casa roja y rosa con el piso alto volado sobre bajos de azulejo.
const volumenRojoLinM = medido(18.2, 26.55, (e) => {
  const rojo = 0xa8393c, rosa = 0xd9a59a, gran = 0x6a2a2a, v = .9, H = 5.95
  e.caja(18.3, 26.5, 2.75, 5.35, 0, v, rojo); e.caja(18.25, 26.55, 5.3, 5.45, 0, v + .12, gran)
  e.caja(18.3, 26.5, 5.45, H, v - .16, v, 0xf0ece4); e.caja(18.3, 26.5, 5.4, 5.5, 0, v, 0xb0a99c); e.caja(18.25, 26.55, H - .06, H + .06, v - .2, v + .05, 0xf6f3ec)
  for (const a of [18.3, 26.34]) e.caja(a, a + .16, 5.45, H, 0, v, 0xf0ece4)
  e.en(v, (m) => {
    for (const [a, b, n] of [[18.8, 21.3, 5], [21.9, 23.3, 3], [23.8, 26.1, 5]]) { m.marco(a, b, 3.55, 4.95, .12, blanco, .08, true); m.ventana(a, b, 3.55, 4.95, 0xe6e1d6, { hojas: n, tile: 'visillo' }); barrotes(m, a, b, 3.55, 4.95, 0xe9e6de, .13, .2) }
    m.pano(18.3, 26.5, 2.78, 3.05, gran, .012)
  })
  // Bajos de baldosa rosa.
  e.pano(18.2, 26.55, .04, 2.75, rosa, .01); e.fino(() => { for (let y = .9; y < 2.7; y += .3) e.pano(18.2, 26.55, y, y + .015, tinte(rosa, .82), .016); for (let s = 18.5; s < 26.5; s += .4) e.pano(s, s + .015, .65, 2.7, tinte(rosa, .82), .016) })
  e.zocalo(.62, 0x8f7f72, 'mamposteria')
  e.puerta(18.75, 20.85, 2.4, 0xe9e6dd, { hojas: 4, marco: 0xd9d4c8 }); e.puerta(21.3, 22, 2.35, 0xe0dbd0, { hojas: 1, marco: 0xc9c2b4 })
  for (const [a, b] of [[22.5, 23.9], [24.4, 25.9]]) { e.ventana(a, b, 1.05, 2.2, 0xe9e6dd, { hojas: 3, tile: 'visillo' }); barrotes(e, a, b, 1.05, 2.2, 0xf1efe8, .14) }
  e.base(() => e.g.box(e.X(22.7), 5.9, v + .15, .04, 1.4, .04, 0xc9c4b8)); e.fino(() => e.g.flag(e.X(22.7), 6.45, v + .16, .8, .62, [0xc22b32, 0xf2c230, 0x1e7d4b]))
  for (const y of [5.36]) e.caja(18.25, 26.55, y, y + .06, 0, v + .16, gran)
})

// (C) Tapia rosa de pilastras blancas; detrás asoma un tinglado de ladrillo.
const tapiaRosaLinM = medido(26.55, 34.4, (e) => {
  const rosa = 0xdab0a4, claro = 0xefe9df
  e.caja(26.55, 34.4, -.2, 2.55, -.28, 0, rosa); e.caja(26.55, 34.4, 2.55, 2.72, -.34, .06, claro); e.pano(26.55, 34.4, .02, .4, 0xb9a294)
  for (const s of [26.75, 28.75, 30.5, 32.3, 34.2]) { e.caja(s - .15, s + .15, 0, 2.72, 0, .07, claro); e.caja(s - .19, s + .19, 2.7, 2.86, -.32, .11, claro) }
  e.puerta(27.2, 28.35, 2.3, 0x6f2a2e, { hojas: 1, marco: 0x4a2022 })
  e.fino(() => { for (const [y, d] of [[3, -.12], [3.14, -.02], [3.27, .06]]) e.linea(26.6, y, 34.35, y - .03, .014, 0x8d8f8e, d); for (const s of [27, 29.6, 32, 34.2]) e.linea(s, 2.75, s + .06, 3.34, .03, 0x7d7f7e, -.02) })
  // Tinglado del fondo, con su hastial y la chapa.
  e.caja(26.7, 34.3, -.2, 5.1, -10, -5.4, 0x8a5f4e); e.trama(26.7, 34.3, 1, 5.1, tono(0xa87862, 'ladrillo'), 'ladrillo', 2, 1.6, -5.38)
  e.cara([[26.6, 5.1, -5.2], [34.4, 5.1, -5.2], [34.4, 5.9, -7.8], [26.6, 5.9, -7.8]], 0x8c7a70); e.cara([[34.4, 5.1, -10.2], [26.6, 5.1, -10.2], [26.6, 5.9, -7.8], [34.4, 5.9, -7.8]], 0x7a6a60)
  for (const s of [26.72, 34.28]) e.cara([[s, 5.05, -5.4], [s, 5.05, -10], [s, 5.88, -7.8], [s, 5.88, -7.8]], 0x8a5f4e)
  e.caja(26.6, 34.35, -.05, .02, -5.4, -.28, 0x9a8f80)
})

// (D) Torre crema: dos machones almohadillados, muro cortina hundido entre
// ellos y miradores escalonados en los costados.
const torreCremaLinM = medido(34.4, 43, (e) => {
  const cre = 0xe9dcb4, claro = 0xf3efe4, vid = 0x54463f, H = 16.9, fondo = 8.4, v = .75, gran = 0x9d9a94
  e.caja(34.45, 42.35, -.3, H - 2, -fondo, -.4, 0xcfc2a0); e.izquierda(34.45, fondo, -.4, (m) => m.pano(0, 8, 3, H - 2, 0xd9d0b8, .012)); e.derecha(42.35, fondo, -.4, (m) => { m.trama(1.4, 8.4, 3, H - 2, tono(0xb0755f, 'ladrillo'), 'ladrillo', 2, 1.8); m.pano(0, 1.4, 3, H - 2, 0xcf9d3a, .012) })
  e.caja(34.45, 42.35, 0, 3.4, -.42, 0, 0xb9b2a4)
  // Bajos: persianas, portal de granito y ventanucos sobre la losa.
  for (const [a, b] of [[35, 37.45], [40.2, 41.95]]) { e.persiana(a, b, 2.72, 0xc9bf9a, .25); e.pano(a, b, 2.85, 3.2, 0x39434a, .02, 'cristal') }
  e.marco(37.98, 39.85, .1, 2.75, .3, gran, .2); e.pano(37.98, 39.85, .1, 2.75, 0x35383a, .03); e.pano(38.1, 38.75, .2, 2.6, 0x8f9a98, .04, 'cristal')
  e.fino(() => { for (let s = 38.8; s < 39.85; s += .12) e.pano(s - .013, s + .013, .15, 2.72, 0xf1efe8, .12); for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const s = 38.8 + i * .25, y = .3 + j * .3; e.linea(s, y, s + .25, y + .3, .018, 0xf1efe8, .125); e.linea(s + .25, y, s, y + .3, .018, 0xf1efe8, .125) } e.pano(38.85, 39.1, 2.98, 3.2, 0x4a4438, .22) })
  e.caja(37.6, 40.2, 0, .14, 0, .45, 0x8d8a84); e.zocalo(.28, 0x8f8b84, 'liso')
  e.caja(34.45, 42.35, 3.28, 3.62, -.4, v, 0xd9b46a); e.caja(34.45, 42.35, 3.55, 3.66, -.4, v + .04, cre)
  // Miradores laterales, cada planta con su antepecho quebrado.
  for (const [a, b, lado] of [[34.45, 35.35, 0], [41.45, 42.35, 1]]) {
    e.caja(a, b, 3.6, H - 2.4, -.4, .06, vid)
    for (let j = 0; j < 3; j++) {
      const y = 3.6 + j * 3.3
      e.caja(a, b, y, y + 1, -.4, .5, claro); e.caja(a - .03, b + .03, y + .92, y + 1.05, -.4, .58, claro); e.caja(a, b, y + 2.95, y + 3.3, -.4, .42, claro)
      const [p, r] = lado ? [b, a + .1] : [a, b - .1], pts = lado ? [[r, .46], [p, .1]] : [[p, .1], [r, .46]]
      e.pliegue(pts[0][0], pts[0][1], pts[1][0], pts[1][1], (m) => { m.pano(m.s0, m.s1, y + 1.03, y + 2.96, 0x5b5560, .01, 'espejo'); m.reticula(m.s0, m.s1, y + 1.03, y + 2.96, 2, [y + 2.4], 0x2f2a28, .02, .05) })
    }
  }
  for (const [a, b] of [[35.3, 36.75], [40.3, 41.75]]) {
    e.caja(a, b, 3.6, H - .15, -.4, v, cre); e.caja(a - .06, b + .06, H - .2, H, -.45, v + .08, claro); e.caja(a - .04, b + .04, 14.65, 14.78, -.4, v + .05, tinte(cre, .85))
    e.pano(a, b, 14.8, H - .2, claro, v + .012)
    e.fino(() => { for (let y = 4.55; y < 14.6; y += .92) e.pano(a, b, y - .018, y + .018, tinte(cre, .72), v + .008) })
  }
  // Muro cortina: dos franjas laterales y el paño central más hondo.
  for (const [a, b, d, n] of [[36.75, 37.6, .22, 1], [37.6, 39.45, -.16, 2], [39.45, 40.3, .22, 1]]) {
    e.caja(a, b, 3.62, 14.2, -.4, d, 0x3a322e)
    for (let k = 0; k < 9; k++) { const y = 3.68 + k * 1.16; e.pano(a, b, y, y + 1.12, k % 3 === 1 ? 0x8a97a0 : k % 3 ? 0x6a564a : 0x7a6354, d + .012, k % 3 === 1 ? 'espejo' : 'cortina') }
    e.reticula(a, b, 3.66, 14.16, n, Array.from({ length: 8 }, (_, k) => 4.82 + k * 1.16), 0x1f1d1d, d + .03, .06)
  }
  e.caja(36.75, 40.3, 14.2, 15.9, -.4, .25, claro); e.caja(36.7, 40.35, 15.8, 15.95, -.45, .34, claro); e.caja(36.75, 40.3, 14.05, 14.22, -.4, .3, 0xb9ad96)
  for (const [a, b] of [[34.45, 35.3], [41.75, 42.35]]) { e.caja(a, b, H - 2.6, H - 1.35, -.4, .34, claro); e.caja(a - .04, b + .04, H - 1.4, H - 1.28, -.45, .42, claro) }
  // Franja gris medianera con su puerta granate.
  e.caja(42.35, 43, -.2, 10, -5, -.12, 0xa9a69c); e.puerta(42.38, 42.98, 1.75, 0x5a2a2e, { hojas: 1, d: -.08 }); e.pano(42.35, 43, 9.6, 10, 0xc9c5ba, -.1)
})

// (E) Casa de vidrio oscuro: dos miradores facetados y terraza de barandas rojas.
const miradorOscuroLinM = medido(43, 48.95, (e) => {
  const beige = 0xcfc0a8, vid = 0x3b4750, H = 9.15, fondo = 7
  e.caja(43.05, 48.9, -.3, H, -fondo, -.02, 0xb9ab95); e.pano(43, 48.95, .02, 2.45, 0xb8a88f, 0); e.fino(() => { for (let y = .4; y < 2.4; y += .4) e.pano(43, 48.95, y, y + .015, 0x9c8d76, .008); for (let s = 43.3; s < 48.9; s += .4) e.pano(s, s + .015, .02, 2.42, 0x9c8d76, .008) })
  for (const [a, b, n] of [[43.4, 45.15, 4], [45.5, 46.3, 1], [46.65, 48.6, 4]]) e.puerta(a, b, 2.1, 0x9a5a2a, { hojas: n, marco: 0x7a4a26 })
  e.caja(43.1, 43.35, .45, .95, 0, .1, 0xb9c0c0)
  // Bandas beige que siguen el facetado y vidrio entre ellas.
  for (const [a, b] of [[43, 45.35], [46.35, 48.95]]) {
    for (const [y0, y1, c] of [[2.45, 3.15, beige], [5.6, 6.2, beige], [8.85, H, blanco]]) trapecio(e, a, b, .55, .25, .85, y0, y1, c)
    for (const [y0, y1] of [[3.15, 5.6], [6.2, 8.85]]) trapecio(e, a, b, .55, .22, .8, y0, y1, vid, (m, p, q, i) => { m.pano(p, q, y0 + .02, y1 - .02, 0x55666f, .012, 'espejo'); m.reticula(p, q, y0, y1, i === 1 ? 3 : 1, [], 0x20262b, .02, .045); if (i === 1) m.fino(() => { const s = (p + q) / 2; m.marco(s - .28, s + .28, y0 + .75, y0 + 1.55, .035, 0x171b1e, .03, true) }) })
  }
  for (const [y0, y1, c, d] of [[2.45, 3.15, beige, .28], [5.6, 6.2, beige, .28], [8.85, H, blanco, .3]]) e.caja(45.35, 46.35, y0, y1, 0, d, c)
  for (const [y0, y1] of [[3.15, 5.6], [6.2, 8.85]]) { e.pano(45.35, 46.35, y0, y1, 0x8a9aa4, .16, 'espejo'); e.reticula(45.35, 46.35, y0, y1, 1, [], 0x20262b, .18, .05) }
  // Terraza: baranda roja que repite la planta y macetas.
  const rojo = 0xb5524a, plan = [[43.05, .25], [43.6, .8], [44.85, .8], [45.4, .3], [46.3, .3], [46.9, .8], [48.4, .8], [48.9, .25]]
  e.fino(() => { for (let i = 1; i < plan.length; i++) e.pliegue(plan[i - 1][0], plan[i - 1][1], plan[i][0], plan[i][1], (m) => { for (const y of [.12, .42, .72, 1.02]) m.pano(m.s0, m.s1, H + y - .025, H + y + .025, rojo, 0) }) })
  for (const [s, d] of plan) e.caja(s - .03, s + .03, H, H + 1.05, d - .03, d + .03, rojo)
  e.fino(() => { const r = e.g.r; for (let i = 0; i < 46; i++) { const s = 44.3 + 3.4 * r(), y = H + .05 + .6 * r() * r(), k = .1 + .12 * r(), t = r() * 3; e.cara([[s - k * Math.cos(t), y - k * .4, .2 + .3 * r()], [s, y - k, .3], [s + k * Math.cos(t), y + k * .4, .2 + .3 * r()], [s, y + k, .3]], [0x4f6a38, 0x64803f, 0x3f5a30][i % 3]) } })
  e.pano(43.05, 48.9, H, H + .04, 0x9c958a, -.5)
})

// (F) Edificio blanco: columna de ventanas, mirador curvo y antepechos de
// rombos de colores sobre alféizares de terracota.
const curvoBlancoLinM = medido(48.95, 57.1, (e) => {
  const c = 0xefeeea, terra = 0xb5745c, H = 18.9, y0 = 3.2, piso = 3.02, v = .6, fondo = 9
  e.caja(49, 57.05, -.3, H - .4, -fondo, -.02, 0xd9d6ce)
  e.izquierda(49, fondo, 0, (m) => flanco(m, 0, fondo, 8.5, H - .4)); e.derecha(57.05, fondo, 0, (m) => flanco(m, 0, fondo, 5, H - 1.6, { piso: 3 }))
  // Rombos de color entre dos molduras.
  const friso = (m, a, b, y) => { m.pano(a, b, y, y + .42, 0xf4f1ea, .02); m.fino(() => { for (const q of [-.06, .46]) m.pano(a, b, y + q, y + q + .03, 0xc9c2b6, .022); const n = Math.max(3, Math.round((b - a) / .3)), w = (b - a) / n; for (let i = 0; i < n; i++) for (const [q, dy, k] of [[.5, .21, 0], [1, .11, 1], [1, .31, 2]]) { const s = a + (i + q) * w, h = k ? .085 : .17; if (s < b - .05) m.cara([[s - w * (k ? .2 : .36), y + dy, .03], [s, y + dy - h, .03], [s + w * (k ? .2 : .36), y + dy, .03], [s, y + dy + h, .03]], [0x8fa39e, 0xc9a08e, 0xc4bfb2, 0xa39384][(i * 2 + k) % 4]) } }) }
  // Machones almohadillados.
  for (const [a, b, d, y1] of [[48.95, 49.55, v, H], [51.45, 52.35, v + .06, H], [55.7, 57.1, v + .06, H - 1.35]]) { e.caja(a, b, y0, y1, 0, d, c); e.fino(() => { for (let y = y0 + .75; y < y1; y += 1) e.pano(a, b, y - .016, y + .016, 0xb5aca4, d + .008) }) }
  for (let j = 0; j < 5; j++) {
    const y = y0 + j * piso
    e.caja(49.55, 51.45, y, y + 1.18, 0, v - .1, c); e.caja(49.45, 51.55, y + 1.14, y + 1.28, 0, v + .06, terra); e.caja(49.55, 51.45, y + 2.72, y + piso, 0, v - .1, c)
    e.en(v - .1, (m) => friso(m, 49.6, 51.4, y + .45))
    e.pano(49.55, 51.45, y + 1.28, y + 2.72, 0xf0e6d2, .28, 'visillo'); e.reticula(49.55, 51.45, y + 1.28, y + 2.72, 3, [], 0x2f3330, .3, .06)
    // Mirador curvo de cinco paños.
    const arco = (d, k = 0) => Array.from({ length: 6 }, (_, i) => { const t = i / 5; return [52.35 - k + (3.35 + 2 * k) * t, d + .5 * Math.sin(Math.PI * t)] })
    const tira = (p, z0, z1, col, tile) => { for (let i = 1; i < p.length; i++) e.pliegue(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], (m) => { m.pano(m.s0, m.s1, z0, z1, col, 0, tile); if (tile) m.reticula(m.s0, m.s1, z0, z1, 1, [], 0x2f3330, .012, .06) }) }
    const losa = (p, z, col) => { for (let i = 1; i < p.length; i++) { const [a, d] = p[i - 1], [b, q] = p[i]; e.cara([[a, z, 0], [b, z, 0], [b, z, q], [a, z, d]], col); e.cara([[a, z, d], [b, z, q], [b, z, 0], [a, z, 0]], col) } }
    const muro = arco(v - .15), sill = arco(v - .02, .03)
    tira(muro, y, y + 1.16, c); tira(sill, y + 1.12, y + 1.28, terra); losa(sill, y + 1.28, terra); losa(sill, y + 1.12, tinte(terra, .8)); tira(arco(v - .22), y + 1.28, y + 2.74, 0xf0e6d2, 'visillo'); tira(muro, y + 2.72, y + piso, c); losa(muro, y + 2.73, tinte(c, .86)); if (!j) losa(muro, y, tinte(c, .8))
    for (let i = 1; i < 6; i++) e.pliegue(muro[i - 1][0], muro[i - 1][1], muro[i][0], muro[i][1], (m) => friso(m, m.s0, m.s1, y + .45))
  }
  e.caja(48.95, 52.4, H - .6, H, -.4, v + .1, c); e.caja(48.9, 52.45, H - .08, H + .06, -.45, v + .16, tinte(c, .92))
  // Pretil inclinado sobre el mirador.
  trapecio(e, 52.35, 57.1, 1.5, v - .1, v + .55, H - .65, H + .05, c); e.caja(52.35, 57.1, H - 1.2, H - .6, 0, v, c)
  // Cubierta amarilla traslúcida de la terraza.
  for (const s of [49.2, 52.3]) e.caja(s - .05, s + .05, H, H + 1.5, -.5, -.4, 0xb9b2a4)
  e.cara([[48.9, H + 1.3, .7], [52.9, H + 1.3, .7], [52.9, H + 2.1, -6], [48.9, H + 2.1, -6]], 0xe0a83a); e.cara([[52.9, H + 1.28, .7], [48.9, H + 1.28, .7], [48.9, H + 2.08, -6], [52.9, H + 2.08, -6]], 0xc98f2e); e.fino(() => { for (let s = 49; s < 52.9; s += .3) e.cara([[s, H + 1.32, .7], [s + .1, H + 1.32, .7], [s + .1, H + 2.12, -6], [s, H + 2.12, -6]], 0xc08a2c) })
  // Bajos: persianas y portal de arco con columnas.
  e.pano(48.95, 57.1, 0, y0, tinte(c, .95), 0); e.caja(48.95, 57.1, y0 - .12, y0 + .02, 0, v, c); e.zocalo(.35, 0xb5b0a4, 'liso')
  for (const [a, b] of [[50, 52], [54.7, 56.25]]) { e.persiana(a, b, 2.72, 0xb3bcc0, .45); e.pano(a, b, 2.75, 3.05, 0x6f6a5a, .02, 'cristal'); gradas(e, a - .1, b + .1, .42, 3, .5) }
  e.arco(52.8, 53.95, .45, 2.95, { rim: .22, marco: 0xe6e2d6, fondo: 0x4a3a30, reja: 0x2a2826, abanico: true, d: .3 })
  for (const s of [52.45, 54.3]) { e.base(() => { e.g.round(e.X(s), .8, 2.25, .36, .14, 0xe6e2d6, .12, 10); e.g.box(e.X(s), .6, .36, .4, .42, .4, 0xdcd7ca); e.g.box(e.X(s), 2.32, .36, .42, .16, .42, 0xe6e2d6) }); e.caja(s - .3, s + .3, 2.4, 2.55, 0, .56, 0xe6e2d6) }
  gradas(e, 52.2, 54.55, .44, 3, .58)
})

// Paso hundido de la casa rosa, con sus cartelas.
const casaCartelasLinM = medido(57.1, 68.6, (e) => {
  const rosa = 0xb56a70, cre = 0xe3cfa4, v = .4, H = 7, beige = 0xc9a56c
  e.caja(57.15, 58.5, -.2, 5.6, -6, -.05, rosa); e.caja(57.15, 58.5, 5.55, 5.68, -.4, .05, cre); e.ventana(57.35, 58.3, 3.85, 4.85, 0xe9e4d6, { tile: 'cristal' }); cartela(e, 57.25, 58.4, 5.1, 5.4); cartela(e, 57.25, 58.4, 3.1, 3.4)
  e.fino(() => { for (const y of [.12, .35]) e.pano(57.15, 60.6, y, y + .025, 0xe9e0d6, .02); for (let s = 57.6; s < 60.5; s += .7) e.pano(s, s + .025, .12, .36, 0xe9e0d6, .02) })
  e.caja(58.5, 68.6, -.2, H - .1, -6.5, 0, rosa); e.caja(58.5, 68.6, 2.42, 6.75, 0, v, rosa); e.caja(58.45, 68.65, 6.72, H, -.4, v + .12, cre); e.caja(58.5, 68.6, 2.36, 2.48, 0, v + .05, blanco); e.caja(58.55, 68.55, H - .06, H, -6.5, -.3, 0x8f857c)
  for (const [a, b] of [[58.5, 58.8], [64.5, 64.78]]) e.caja(a, b, 2.5, 6.72, 0, v + .06, 0xf0ebe2)
  e.en(v, (m) => {
    for (const [a, b, n, t] of [[60.2, 63.4, 6, 'visillo'], [65.5, 67.7, 5, 'visillo']]) { m.marco(a, b, 3.85, 5.1, .1, blanco, .07, true); m.ventana(a, b, 3.85, 5.1, 0xc9a050, { hojas: n, tile: t }); m.caja(a - .2, b + .2, 3.66, 3.78, 0, .16, blanco); cartela(m, a - .15, b + .15, 5.65, 6.25); cartela(m, a - .15, b + .15, 2.85, 3.4) }
  })
  e.puerta(60.7, 62.4, 2.25, beige, { hojas: 4, marco: 0xa9854e }); e.ventana(63.5, 64.65, 1.25, 2.3, 0xc9a050, { hojas: 3, tile: 'visillo' }); barrotes(e, 63.5, 64.65, 1.25, 2.3, 0xd2b46a); e.puerta(65.8, 67.2, 2.3, beige, { hojas: 2, montante: .3, marco: 0xa9854e }); gradas(e, 65.6, 67.4, .16, 1, .4)
  e.caja(62.9, 63.25, .4, .95, 0, .1, 0xcfd6d8); e.fino(() => { e.pano(62.97, 63.18, .5, .85, 0x5a7f9a, .106); e.garabato(66.9, 67.6, .5, 0xa9b9bd); e.numero(62.62, 2.02, '1375', .02) })
})

// (H) Torre roja, blanca y de vidrio.
const virgenSocavonLinM = medido(68.6, 75.35, (e) => {
  const rojo = 0xbf5c52, cre = 0xf1efe9, H = 18.5, v = .55, fondo = 11, y0 = 2.62, piso = 2.96
  e.caja(68.65, 75.3, -.3, H - 1.5, -fondo, -.02, 0xb0705a)
  e.izquierda(68.65, fondo, 0, (m) => { flanco(m, 0, fondo - 2.2, 6.6, H - 1.5, { piso: 2.96, desde: 2.4 }); m.pano(fondo - 2.2, fondo, 6.4, H - 1.4, 0xb5ccc2, .02) })
  e.derecha(75.3, fondo, 0, (m) => flanco(m, 0, fondo, 3.4, H - 1.5, { piso: 2.96, desde: .4 }))
  // Columna de ventanas con antepechos blancos de borde quebrado.
  e.caja(68.65, 71.45, y0 + .2, H - 1.2, 0, v, rojo)
  e.en(v, (m) => {
    for (let j = 0; j < 5; j++) {
      const y = y0 + .28 + j * piso
      m.pano(68.9, 71.2, y, y + .72, cre, .02); m.pano(69.9, 71.2, y + .68, y + .92, cre, .02); m.cara([[69.7, y + .7, .02], [69.92, y + .7, .02], [69.92, y + .92, .02], [69.9, y + .92, .02]], cre)
      m.fino(() => { m.linea(68.9, y + .74, 69.7, y + .74, .05, 0xc99a8a, .03); m.linea(69.7, y + .74, 69.9, y + .94, .05, 0xc99a8a, .03); m.linea(69.9, y + .94, 71.2, y + .94, .05, 0xc99a8a, .03); m.pano(70.75, 70.9, y + .3, y + .45, 0x5a4a40, .03) })
      m.pano(68.85, 71.25, y + 1.12, y + 2.42, 0xa39a86, .015, 'visillo'); m.reticula(68.85, 71.25, y + 1.12, y + 2.42, 4, [], 0x2a2a2a, .03, .06)
    }
  })
  // Muro cortina de lamas tostadas tras el vidrio.
  e.caja(71.45, 75.2, y0 + .28, H - 1.2, 0, v - .1, 0x3a302a)
  e.en(v - .08, (m) => { for (let j = 0; j < 10; j++) { const y = y0 + .32 + j * 1.48; m.pano(71.5, 75.15, y, y + 1.44, j % 3 ? 0xa3835c : 0x7a838c, 0, j % 3 ? 'visillo' : 'espejo') } m.reticula(71.5, 75.15, y0 + .32, H - 1.25, 5, Array.from({ length: 19 }, (_, j) => y0 + 1.06 + j * .74), 0x4a4a4c, .015, .035) })
  e.caja(75.15, 75.35, y0 + .2, H - 1.2, 0, v - .06, cre); e.caja(75.12, 75.36, y0 + .1, y0 + .3, 0, v + .02, rojo); e.derecha(75.34, 0, v - .08, (m) => { for (let j = 0; j < 5; j++) m.pano(.04, v - .12, y0 + 1.4 + j * piso, y0 + 2.7 + j * piso, 0x4a453e, .02, 'cristal') }); e.caja(68.6, 75.35, H - 1.3, H, -.4, v + .08, cre); e.caja(68.6, 71.5, H - .02, H + .28, -.4, v + .08, cre); e.caja(68.55, 75.4, H - .06, H + .04, -.45, v + .14, rojo); e.caja(68.65, 75.3, H - 1.52, H - 1.46, -fondo, -.3, 0x9a9488)
  e.fino(() => { for (const s of [70, 71.6, 73]) { e.linea(s, H, s, H + 1.1, .04, 0x8d8f8e, -.2); e.linea(s - .5, H + 1, s + .5, H + 1.1, .03, 0x8d8f8e, -.2) } })
  // Bajos blancos de fajas grises, puerta abierta y ventana de reja.
  e.pano(68.6, 75.35, .02, y0 + .25, cre, 0); e.fino(() => { for (const y of [.6, 1.1, 1.6, 2.1]) e.pano(71.2, 75.35, y, y + .03, 0x8a8f90, .012) }); e.pano(68.6, 75.35, .02, .3, 0xa84a44, .014)
  e.pano(68.6, 71, .1, 2.25, 0x2f3a30, .016); e.pano(69.25, 70.3, .1, 2.2, 0x6f7f62, .02); for (const [a, b] of [[68.62, 69.25], [70.3, 70.95]]) e.puerta(a, b, 2.2, 0xc9a266, { hojas: 1, marco: 0x9a7a48, d: .05 }); e.caja(68.5, 71.1, 0, .1, 0, .35, 0xa8a49a)
  e.caja(71.45, 72.15, .25, 1.55, 0, .06, 0xc6cac6); e.fino(() => e.marco(71.45, 72.15, .25, 1.55, .025, 0x8f9493, .075, true))
  e.ventana(73.45, 75.1, 1.05, 2.3, 0x2c2a2a, { hojas: 3, tile: 'visillo' }); e.fino(() => { const r = e.g.r; for (let i = 0; i < 46; i++) { const s = 73.52 + 1.5 * r(), y = 1.1 + 1.12 * r(), k = .03 + .02 * r(); e.cara([[s - k, y, .105], [s, y - k, .105], [s + k, y, .105], [s, y + k, .105]], [0xb85a7a, 0x7a86b0, 0xd592a4, 0x8a6a8e][i % 4]) } }); barrotes(e, 73.45, 75.1, 1.05, 2.3, 0x1f1e1e)
  e.rotulo(68.6, 71, 2.35, 3.1, 0x2f7a4a, [], v + .1); for (const [texto, y, alto, c] of [['CENTRO', 3.01, .1, blanco], ['“VIRGEN DEL SOCAVÓN”', 2.88, .14, 0xf4f0da], ['FISIOTERAPIA Y KINESIOLOGIA', 2.74, .07, blanco]]) e.texto(texto, 68.68, 70.6, y, alto, c, v + .115)
  e.fino(() => { e.numero(69.75, 2.32, '1371', .06); e.pano(70.63, 70.97, 2.4, 3.05, 0xb9cfc0, v + .115); e.cara([[70.68, 2.42, v + .125], [70.92, 2.42, v + .125], [70.84, 2.95, v + .125], [70.76, 2.95, v + .125]], 0x4a6fa0); for (const y of [2.6, 2.48]) e.pano(68.9, 70.3, y - .02, y + .02, 0xcfe0cc, v + .115) })
})

// (I) Tapia gris de la esquina de Junín. Detrás se ven los flancos ciegos de
// los edificios de Junín, que dibujan sus propios estilos.
const tapiaGrisLinM = medido(75.35, 86.13, (e) => {
  const gris = 0xa5a199, turq = 0xa9c6bd, H = 3.4
  e.caja(75.35, 86.13, -.3, H, -.35, 0, gris); e.pano(75.35, 81.3, 2.55, 3.25, turq, .014); e.pano(81.3, 86.13, 2.62, 3.1, 0xe6e2d9, .014); e.pano(81.3, 86.13, 1.9, 2.55, 0xb9a48f, .012)
  e.caja(75.35, 81.2, 3.25, H + .04, -.4, .12, 0x7d766c); e.caja(81.2, 86.13, 3.2, H, -.4, .14, 0x8b7f72); e.caja(75.35, 86.13, 2.42, 2.52, 0, .05, 0x8f8b84); e.pano(81.15, 81.32, .1, 3.3, 0x7f7a72, .02)
  e.fino(() => {
    const r = e.g.r, mancha = (n, a, b, y0, y1, cols, k) => { for (let i = 0; i < n; i++) { const s = a + (b - a) * r(), y = y0 + (y1 - y0) * r(), w = k * (.4 + r()), h = k * (.2 + .5 * r()); e.cara([[Math.max(a, s - w), y - h * .6, .02], [s + w * .3, y - h, .02], [Math.min(b, s + w), y + h * .3, .02], [s - w * .4, y + h, .02]], cols[i % cols.length]) } }
    mancha(16, 75.5, 81, 2.7, 3.15, [0xd8d5cc, 0x93b5ad, 0xc4d2ca], .2); mancha(12, 81.5, 86, 2, 3, [0xc6b09a, 0xc4bdb0, 0xb9b2a6], .28); mancha(22, 75.5, 86, .5, 2.3, [0x9d9991, 0xaca8a0, 0x9f9c96], .4); mancha(8, 75.5, 80, 2.1, 2.5, [0xc8c4bb], .3)
    for (const [a, b, y] of [[76.2, 77.4, 1.2], [78.3, 79.7, 1.25], [78.4, 79.6, .85]]) e.garabato(a, b, y, 0xe6e4dd, .03)
    e.pano(76.6, 77, 1.6, 2, 0xdedcd4, .02); for (let i = 0; i < 9; i++) e.pano(76.64 + .12 * (i % 3), 76.72 + .12 * (i % 3), 1.66 + .12 * Math.floor(i / 3), 1.74 + .12 * Math.floor(i / 3), 0x2c2b2a, .026)
  })
  e.zocalo(.32, 0x8c867c, 'mamposteria')
  // Suelo del patio.
  e.caja(75.4, 86, -.05, .02, -6, -.35, 0x8f867a)
})

export const fachadasLinaresEste = {
  torreAyacuchoLinM, volumenRojoLinM, tapiaRosaLinM, torreCremaLinM, miradorOscuroLinM, curvoBlancoLinM, casaCartelasLinM, virgenSocavonLinM, tapiaGrisLinM,
}
