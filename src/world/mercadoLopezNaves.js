import { tinte } from './piezasBolivarEste'
import { enSuSitio } from './oeste/esquinas'

// Interior de la manzana del mercado, según la imagen satelital reciente
// (teselas consultadas en diciembre de 2026) y las vistas desde los accesos:
// tres naves de calamina parda sobre pies de hierro, la cubierta blanca
// nueva, el callejón de puestos y los tejados de Santo Domingo y las casas
// de Montes. e crece al este desde Washington y s al sur desde Cochabamba.
const origen = enSuSitio([-1038.76, 840.31]), giro = Math.atan2(28.5, 83.04)
const manzana = [[-1065.49, 922.25], [-983.78, 952], [-955.72, 868.81], [-1038.76, 840.31]].map(enSuSitio)

// Descarta los volúmenes genéricos de roofs.js dentro de esta manzana.
export function enMercadoLopez(x, z) {
  return manzana.every(([a, b], i) => {
    const [c, d] = manzana[(i + 1) % 4]
    return (c - a) * (z - b) - (d - b) * (x - a) < 0
  })
}

const pardos = [0x9d836e, 0xa58b75, 0x967c67, 0xab927d, 0x927865]
const { min, round } = Math

// Los faldones se parten cada seis metros para seguir la rasante y dar a
// cada paño de calamina su propio grado de óxido.
function faldones(paño, e0, e1, h0, h1, s0, s1, tonos, semilla, claros = 0) {
  const n = round((s1 - s0) / 6)
  for (let i = 0; i < n; i++) {
    const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n
    paño([e0, h0, a], [e0, h0, b], [e1, h1, b], [e1, h1, a], tonos[(i * 3 + semilla) % tonos.length])
    // Plancha translúcida que da luz a los pasillos.
    if (claros && i % claros === semilla % claros) {
      const f = .3, g = .72, y = t => h0 + (h1 - h0) * t + .05, x = t => e0 + (e1 - e0) * t
      paño([x(f), y(f), a + 1.6], [x(f), y(f), a + 2.7], [x(g), y(g), a + 2.7], [x(g), y(g), a + 1.6], 0xdfe4e0)
    }
  }
}

// Cubierta a dos aguas con la cumbrera de norte a sur y sus dos hastiales.
function nave(t, e0, e1, s0, s1, alero, cumbre, tonos, semilla, { claros = 0, hastial = 0xb9a78a, muro } = {}) {
  const m = (e0 + e1) / 2
  faldones(t.paño, e0, m, alero, cumbre, s0, s1, tonos, semilla, claros)
  faldones(t.paño, m, e1, cumbre, alero, s0, s1, tonos, semilla + 2, claros)
  for (const s of [s0, s1]) t.paño([e0, alero, s], [e1, alero, s], [m, cumbre, s], [m, cumbre, s], hastial)
  if (muro != null) casco(t, e0, e1, s0, s1, alero, muro)
}
function casco({ paño }, e0, e1, s0, s1, h, c) {
  paño([e0, 0, s0], [e0, 0, s1], [e0, h, s1], [e0, h, s0], c)
  paño([e1, 0, s1], [e1, 0, s0], [e1, h, s0], [e1, h, s1], c)
  paño([e0, 0, s1], [e1, 0, s1], [e1, h, s1], [e0, h, s1], tinte(c, .92))
  paño([e1, 0, s0], [e0, 0, s0], [e0, h, s0], [e1, h, s0], tinte(c, .92))
}
// Tejado a cuatro aguas de las casas y del crucero de la iglesia.
function cuatro(t, e0, e1, s0, s1, h, alto, teja, muro) {
  const m = (e0 + e1) / 2, r = min((e1 - e0) / 2, (s1 - s0) / 2), a = s0 + r, b = s1 - r, y = h + alto, v = .3
  t.paño([e0 - v, h, s0], [e0 - v, h, s1], [m, y, b], [m, y, a], teja)
  t.paño([e1 + v, h, s1], [e1 + v, h, s0], [m, y, a], [m, y, b], tinte(teja, .93))
  t.paño([e1, h, s0 - v], [e0, h, s0 - v], [m, y, a], [m, y, a], tinte(teja, .97))
  t.paño([e0, h, s1 + v], [e1, h, s1 + v], [m, y, b], [m, y, b], tinte(teja, .97))
  casco(t, e0, e1, s0, s1, h, muro)
}

export function navesMercado(conjunto) {
  conjunto(...origen, giro, () => t => {
    const { caja, tubo, paño } = t
    // Suelo de cemento de los pasillos, en paños que siguen la pendiente.
    for (let i = 0; i < 10; i++) paño([8, .15, 8 + i * 7.3], [8, .15, 15.3 + i * 7.3], [64, .15, 15.3 + i * 7.3], [64, .15, 8 + i * 7.3], 0x8a837a)
    // Tres naves pardas. La oriental empieza cinco metros más al sur.
    nave(t, 13.4, 22, 20, 80.5, 6.1, 7.9, pardos, 0, { claros: 2 })
    nave(t, 22, 31, 19.6, 80.8, 6.1, 8.1, pardos, 1, { claros: 3 })
    nave(t, 31, 39.6, 25, 81.2, 6, 7.7, pardos, 3, { claros: 2 })
    // Pasillo de calamina gris contra la crujía de Washington.
    faldones(paño, 8, 13.4, 5.2, 5.9, 21, 81, [0xaeb2b2, 0x9fa5a6, 0xb9bcbb], 1)
    faldones(paño, 8, 39, 5.3, 5.7, 14.5, 20, [0x9c8069, 0xaa8e77], 1)
    for (const [e, k] of [[13.4, 0], [22, 1], [31, 2], [39.6, 0]]) for (let s = 24 + k * 2; s < 80; s += 7) { tubo(e, 3, s, .09, 6, 0x5b6660); caja(e, 5.9, s, .5, .18, .5, 0x5b6660) }
    // Puestos de obra bajo las naves, los que asoman desde los portales.
    for (let i = 0; i < 24; i++) {
      const e = [16.5, 19.2, 25, 28, 34, 37][i % 6], s = 26 + Math.floor(i / 6) * 14
      caja(e, 1, s, 1.5, 1.9, 9, [0x4c6f8b, 0x9a6a3e, 0x4f7f60, 0xb9ab90, 0x8d4a45][i % 5])
      caja(e, 2.5, s, 2, .08, 9.4, [0xd9d4c4, 0xc7683b, 0x8aa0ae][i % 3])
    }
    // Nave blanca nueva: arco rebajado de calamina con nervios marcados y
    // planchas translúcidas grises. A media longitud queda un tramo pardo.
    const perfil = [[41, 6.4], [44.5, 7.9], [48.7, 8.5], [52.9, 7.9], [57.4, 6.4]], paños = 20, S0 = 20.2, S1 = 82
    for (let i = 0; i < paños; i++) {
      const a = S0 + (S1 - S0) * i / paños, b = S0 + (S1 - S0) * (i + 1) / paños, viejo = i === 9 || i === 10
      for (let j = 0; j < 4; j++) {
        const [e0, h0] = perfil[j], [e1, h1] = perfil[j + 1]
        if (viejo && j > 1) { paño([e0, h0 - .5, a], [e0, h0 - .5, b], [e1, h1 - .5, b], [e1, h1 - .5, a], pardos[(i + j) % 5]); continue }
        paño([e0, h0, a], [e0, h0, b], [e1, h1, b], [e1, h1, a], i % 4 === 1 ? 0xbfc6c9 : (i + j) % 2 ? 0xf1f2ef : 0xe7e9e7)
      }
      for (let j = 0; j < 4; j++) { const [e0, h0] = perfil[j], [e1, h1] = perfil[j + 1]; paño([e0, h0 + .07, a - .09], [e0, h0 + .07, a + .09], [e1, h1 + .07, a + .09], [e1, h1 + .07, a - .09], 0xfafaf7) }
      if (i % 3 === 0) for (const e of [41, 57.4]) caja(e, 3.2, a, .22, 6.4, .22, 0x8f9698)
    }
    for (const s of [S0, S1]) for (let j = 0; j < 4; j++) { const [e0, h0] = perfil[j], [e1, h1] = perfil[j + 1]; paño([e0, 5.6, s], [e1, 5.6, s], [e1, h1, s], [e0, h0, s], 0xe4e6e3) }
    // Depósito de tejado pardo oscuro al norte de la nave blanca.
    nave(t, 42, 56.6, 8.4, 19.4, 5.6, 7.1, [0x6d5648, 0x7a6152, 0x644e42], 0, { muro: 0xc8b592 })
    // Callejón de puestos de norte a sur, entre la nave y las casas.
    for (let i = 0; i < 9; i++) for (const k of [0, 1]) {
      const s = 24.5 + i * 5.6 + k * 1.2, e = k ? 62.6 : 58.6, c = [0xece9df, 0xd7dfe4, 0xe2862f, 0xece9df, 0x5a83ad, 0xe8c95a][(i + k * 2) % 6]
      paño([e - 1.2, 2.5 + (k ? 0 : .35), s - 2.3], [e - 1.2, 2.5 + (k ? 0 : .35), s + 2.3], [e + 1.2, 2.85 - (k ? 0 : .35), s + 2.3], [e + 1.2, 2.85 - (k ? 0 : .35), s - 2.3], c)
      caja(e + (k ? .5 : -.5), .6, s, .9, .95, 4, [0x7d5b41, 0x4a6f8c, 0x5f7d50][(i + k) % 3])
    }
    // Santo Domingo: nave parda tras la torre y crucero de chapa verdosa.
    nave(t, 65, 74.4, 75, 81, 7.4, 9.6, [0x86695a, 0x93745f], 0, { muro: 0xc3ab80, hastial: 0xc3ab80 })
    cuatro(t, 64.6, 75.4, 63.6, 75, 8.2, 2.4, 0x7f8168, 0xc9b286)
    // Tejados rojos y patios de las casas que miran a Presidente Montes.
    nave(t, 70.5, 79, 46.5, 62.6, 5.4, 7.2, [0xa9553f, 0xb7634a, 0x9b4c39], 1, { muro: 0xd9c8a3, hastial: 0xd9c8a3 })
    nave(t, 65.4, 70.2, 40, 60, 3.6, 4.4, [0x9a8372, 0xa7907e], 0, { muro: 0xcbb999 })
    faldones(paño, 65, 79, 4.9, 5.4, 26, 36.5, [0x9da2a3, 0xaeb2b1], 0)
    casco(t, 65, 79, 26, 36.5, 4.9, 0xd5c7aa)
    cuatro(t, 65, 70, 9.4, 23.4, 5.6, 1.5, 0xad5a43, 0xdacba9)
    cuatro(t, 74.6, 79.4, 9.4, 23.4, 5.6, 1.5, 0xa75440, 0xdacba9)
    cuatro(t, 70, 74.6, 18.8, 23.4, 4.6, 1.2, 0xb2604a, 0xdacba9)
    // Depósitos de agua sobre las terrazas.
    for (const [e, s, h] of [[77, 40, 3.6], [68, 33, 5.2], [76.5, 66, 3.4]]) { tubo(e, h + .7, s, .62, 1.3, 0x3a4a63); tubo(e, h / 2, s, .1, h, 0x77736c) }
  })
}
