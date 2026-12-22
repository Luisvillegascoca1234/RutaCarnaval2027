import { random } from '../path'
import { tinte } from '../piezasBolivarEste'

// Centro de la avenida Brasil: jardinera de ladrillo pintado con farolas de dos
// brazos, el cordón bajo de las cuadras del mercado, los puestos de lona junto a
// las veredas, las filas de minibuses y el monumento del cruce con Ejército.
// Panorámicas de julio y agosto de 2015. d crece al oeste desde la mitad de la
// calzada; s, de norte a sur.
const cuadras = [
  // x, z del extremo norte y del sur, ancho entre muros, jardinera alta,
  // tramos de puestos al oeste y al este, tramos de minibuses al oeste y al este
  [6.1, 833.5, -14.1, 905.9, 24, 1],
  [-21, 932.9, -51.9, 1048, 23.4, 1],
  [-58.2, 1071.5, -67, 1099.9, 21.6, 1],
  [-75.7, 1133.1, -104.1, 1242.3, 20, 1, [[84, 107]], [], [], [[60, 100]]],
  [-110.9, 1264, -128.9, 1330.5, 18.3, 0, [[4, 66]], [[10, 34]], [[14, 62]], []],
  [-135, 1352.8, -145.8, 1392.9, 17.2, 0, [[2, 39]], [[3, 16]], [[6, 38]], []],
  [-151, 1414.8, -172.2, 1492.2, 18.5, 0, [[3, 76]], [[6, 40]], [[8, 70]], []],
  [-177.5, 1513.5, -202.6, 1605.6, 18.6, 1, [[3, 52]], [], [], [[14, 90]]],
  [-206.4, 1620.7, -228.4, 1707.7, 20.5, 1],
  [-235.5, 1726.5, -257.5, 1812, 20, 1],
  [-263.2, 1832, -276.5, 1882, 22.7, 1],
]
const { hypot, atan2, round, max } = Math
const eje = -1.2, medio = .95
const ladrillo = 0xa85a47, junta = 0xd3b3a0, tierra = 0x6f5f48, cemento = 0xb7ad9b, poste = 0xc48b69
const lonas = [0xc94a45, 0xd98c88, 0xe08a48, 0xc94a45, 0xe6dfcd, 0xd97f86, 0x4b7fb0, 0xd8a24a]

function farola({ caja, tubo, viga }, s, y) {
  tubo(s, y + 4.4, eje, .075, 8.8, poste)
  tubo(s, y + .5, eje, .12, 1, tinte(poste, .8))
  for (const q of [-1, 1]) {
    viga([s, y + 8.6, eje], [s, y + 9.15, eje + q * .75], .065, poste)
    viga([s, y + 9.15, eje + q * .75], [s, y + 9.3, eje + q * 1.8], .06, poste)
    caja(s, y + 9.28, eje + q * 2.1, .26, .13, .7, 0xd9d6cc)
  }
}
function jardinera(g, a, b, verde) {
  const { caja, paño, globo, viga } = g, m = (a + b) / 2, L = b - a, r = random(round(a * 31 + b * 7))
  for (const q of [-1, 1]) {
    caja(m, .36, eje + q * medio, L, .5, .2, ladrillo)
    caja(m, .63, eje + q * medio, L, .06, .26, junta)
    for (let s = a + .6; s < b; s += 1.6) caja(s, .37, eje + q * (medio + .005), .07, .5, .21, junta)
    caja(q < 0 ? a : b, .41, eje, .24, .6, 2.1, ladrillo)
  }
  paño([a, .52, eje + medio], [b, .52, eje + medio], [b, .52, eje - medio], [a, .52, eje - medio], tierra)
  for (let s = a + 3; s < b - 2; s += 5 + r() * 7) {
    if (r() > verde) continue
    const h = .35 + r() * .5
    globo(s, .55 + h * .6, eje, .4 + r() * .3, r() < .5 ? 0x6f7a4a : 0x82844f, h)
    if (r() < .3) { viga([s + 1, .5, eje], [s + 1.1, 2.6, eje + .1], .07, 0x6b5a48); globo(s + 1.1, 2.9, eje + .1, .7, 0x74794c, .8) }
  }
}
function cordon({ caja, paño }, a, b) {
  for (const q of [-1, 1]) caja((a + b) / 2, .2, eje + q * .62, b - a, .2, .18, cemento)
  paño([a, .24, eje + .6], [b, .24, eje + .6], [b, .24, eje - .6], [a, .24, eje - .6], 0x9c8b72)
}

// Puesto de lona: patas, mesa y género. q orienta la boca hacia la calzada.
function puesto({ caja, paño, globo, tubo }, s, d, w, q, clase, r) {
  const m = w / 2, F = 1.05, lona = lonas[(r() * lonas.length) | 0], alto = 2.45 + r() * .2, bajo = 2.12, D = (v) => d + q * v
  if (clase !== 1) {
    for (const u of [-1, 1]) { caja(s + u * (m - .08), alto / 2, D(-F), .05, alto, .05, 0x7a7770); caja(s + u * (m - .08), bajo / 2, D(F), .05, bajo, .05, 0x7a7770) }
    paño([s - m - .15, alto, D(-F - .1)], [s + m + .15, alto, D(-F - .1)], [s + m + .15, bajo, D(F + .35)], [s - m - .15, bajo, D(F + .35)], lona)
    paño([s - m - .15, bajo, D(F + .35)], [s + m + .15, bajo, D(F + .35)], [s + m + .15, bajo - .2, D(F + .37)], [s - m - .15, bajo - .2, D(F + .37)], tinte(lona, .85))
  }
  if (clase === 0) { // fruta sobre cajones
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const x = s - m + w * (i + .5) / 3, k = [0xd9822b, 0xc23b30, 0xe0b83a, 0x9fae45, 0xd2602c][(r() * 5) | 0]
      caja(x, .3 + j * .16, D(.62 - j * .75), w / 3 - .08, .55 + j * .35, .68, 0xa98456)
      globo(x, .62 + j * .34, D(.62 - j * .75), w / 6.6, k, .2)
    }
  } else if (clase === 1) { // bultos cubiertos con plásticos
    const k = [0x3f6fa5, 0xc7683b, 0x5e6f63, 0x8a7a62][(r() * 4) | 0]
    caja(s, .62, D(0), w - .2, 1.15, 1.8, k); caja(s + .1, 1.35, D(-.15), w - .9, .4, 1.3, tinte(k, 1.12))
    caja(s, .62, D(.92), w - .5, .06, .03, 0xd9d2c0)
  } else if (clase === 2) { // ropa colgada
    for (let i = 0; i < 6; i++) caja(s - m + w * (i + .5) / 6, 1.45, D(-.75 + (i % 2) * .1), w / 6 - .05, 1.05, .12, [0x3f4f78, 0xb23a44, 0xe3dccb, 0x4f7f6a, 0x2f2f36, 0xc98a9a][i])
    caja(s, .5, D(.35), w - .3, .8, .9, 0x6f86a0); caja(s, .96, D(.35), w - .4, .16, .8, 0xd3b7a4)
  } else { // mesa de abarrotes
    caja(s, .48, D(.3), w - .25, .8, 1.1, 0x4a78a0)
    for (let i = 0; i < 5; i++) caja(s - m + .25 + (w - .5) * (i + .5) / 5, 1.02, D(.1 + (i % 2) * .4), w / 7, .3, .35, [0xe6c23a, 0xc94a45, 0xf0ece0, 0x3f8f5a, 0xd98a45][i])
    tubo(s + m - .4, .5, D(-.6), .2, .9, 0xd9d2c0)
  }
}

export function centroBrasil(conjunto) {
  cuadras.forEach(([x0, z0, x1, z1, ancho, alta, oeste = [], este = []], n) => {
    const L = hypot(x1 - x0, z1 - z0), giro = atan2(z1 - z0, x1 - x0), u = [(x1 - x0) / L, (z1 - z0) / L]
    // Tramos de unos 45 m, cada uno en su celda.
    const k = max(1, round(L / 45))
    for (let i = 0; i < k; i++) {
      const c = L * i / k, D = L / k
      conjunto(x0 + u[0] * c, z0 + u[1] * c, giro, (bloqueo) => {
        const a = i ? 0 : 1.5, b = i === k - 1 ? D - 1.5 : D, puestos = []
        for (let s = a + .5; s < b; s += 1.3) bloqueo(s, eje, alta ? .9 : .55)
        const r = random(701 + n * 17 + i)
        for (const [q, filas, fondo] of [[1, oeste, 1.35], [-1, este, 1.25]]) for (const [p, f] of filas) {
          const d = q * (ancho / 2 - 2.35 - fondo)
          for (let s = p, j = 0; s < f; j++) {
            const w = 2.5 + r() * 1.1
            if (s >= c && s < c + D && s + w < f + 1) { puestos.push([s + w / 2 - c, d, w, -q, [0, 1, 3, 0, 2, 0, 1][(r() * 7) | 0]]); bloqueo(s + w / 2 - c, d, 1.15) }
            s += w + (j % 3 === 2 ? 2.2 : .35)
          }
        }
        return (g) => {
          if (alta) jardinera(g, a, b, n < 2 ? .5 : .75); else cordon(g, a, b)
          for (let s = i ? 12 : 8; s < b; s += 34) farola(g, s, alta ? .5 : .2)
          const t = random(90 + n * 7 + i)
          for (const p of puestos) puesto(g, ...p, t)
          // Contenedores de basura junto al cruce de Junín.
          if (n === 4 && i === k - 1) for (const q of [0, 1.9]) { g.caja(b - 3 - q, .72, eje + 2, 1.5, 1.1, 1.05, 0x4a4b48); g.caja(b - 3 - q, 1.3, eje + 2, 1.6, .08, 1.15, 0x3a3b39) }
        }
      })
    }
  })
  // Monumento al marino en el cruce con Ejército.
  conjunto(-71.5, 1117.5, .265, (bloqueo) => {
    bloqueo(0, 0, 2.4)
    return ({ caja, tubo, globo, viga }) => {
      tubo(0, .3, 0, 2.3, .5, 0xc98a78); tubo(0, .57, 0, 2.05, .06, 0x74694c)
      for (const a of [-1, 1]) for (const b of [-1, 1]) {
        tubo(a * .75, 1.6, b * .75, .2, 2.1, 0x8a857c)
        caja(a * .75, 1.55, b * .28, .3, 1.9, .5, 0xa93a34); for (const y of [1, 1.6, 2.2]) caja(a * .75, y, b * .28, .32, .22, .2, 0xe6ddcc)
      }
      caja(0, 2.72, 0, 2.5, .26, 2.5, 0xd2c8b0); caja(0, 3.1, 0, 1.5, .5, 1.5, 0x9a938a); caja(0, 3.46, 0, 2.2, .24, 2.2, 0xa93a34); caja(0, 3.64, 0, 1.2, .12, 1.2, 0xd2c8b0)
      const bronce = 0x3b3a37
      for (const q of [-1, 1]) { viga([0, 3.7, q * .22], [0, 4.6, q * .13], .2, bronce); viga([0, 5.35, q * .3], [.12, 4.75, q * .48], .13, bronce) }
      caja(0, 5, 0, .32, .85, .52, bronce); globo(0, 5.66, 0, .17, bronce, .21); caja(.02, 5.82, 0, .36, .07, .36, bronce)
      viga([.4, 3.75, .6], [.1, 4.9, .55], .06, bronce); viga([.55, 3.9, .3], [.45, 3.9, .95], .07, bronce)
    }
  })
}

// Bandejas de Ejército y de Montesinos: cordón rojo de juntas blancas, tierra
// con césped a trechos y farolas; la de Montesinos, con arbustos recortados.
const bandejas = [
  [-155, 1094.8, -92, 1111.1, 1.4], [-54, 1119.7, 37, 1142.4, 1.4], [67, 1148.4, 150, 1167.7, 1.4],
  [2, 924.6, 46, 933.1, 1.7, 1], [50, 934, 88, 941.3, 3.3, 1],
]
export function bandejasAvenidas(conjunto) {
  bandejas.forEach(([x0, z0, x1, z1, m, jardin], n) => {
    const L = hypot(x1 - x0, z1 - z0), u = [(x1 - x0) / L, (z1 - z0) / L], k = max(1, round(L / 48)), D = L / k
    for (let i = 0; i < k; i++) conjunto(x0 + u[0] * D * i, z0 + u[1] * D * i, atan2(u[1], u[0]), (bloqueo, arbol) => {
      for (let s = m * .6; s < D; s += m * 1.3) bloqueo(s, 0, m)
      if (!jardin) for (let s = 10; s < D; s += 21) arbol(s, .3, 5.2, 'bare')
      else if (m > 2) for (let s = 6; s < D; s += 13) arbol(s, -1.2, 5, 'bare')
      return (g) => {
        const { caja, paño, tubo, globo } = g, r = random(311 + n * 5 + i), rojo = 0xb4685d
        for (const q of [-1, 1]) {
          caja(D / 2, .3, q * m, D, .38, .36, rojo); caja(D / 2, .5, q * m, D, .1, .22, tinte(rojo, 1.12))
          for (let s = .8; s < D; s += 1.5) caja(s, .32, q * m, .05, .39, .38, 0xe6ddd2)
        }
        for (const [s, si] of [[0, !i], [D, i === k - 1]]) if (si) caja(s, .3, 0, .36, .38, m * 2, rojo)
        for (let s = 0; s < D - .1; s += D / 6) paño([s, .42, m], [s + D / 6, .42, m], [s + D / 6, .42, -m], [s, .42, -m], r() < (jardin ? .85 : .45) ? 0x75824c : 0x857355)
        if (jardin) {
          for (let s = 2.4; s < D; s += 4.4) { tubo(s, .7, .5, .07, .7, 0x5d4a3a); globo(s, 1.4, .5, .78, r() < .5 ? 0x4f6336 : 0x5a6e3d, .62) }
          for (const q of [-1, 1]) { for (const y of [.62, .85]) caja(D / 2, y, q * (m - .3), D, .03, .03, 0x5f8f5a); for (let s = .5; s < D; s += 2.4) caja(s, .65, q * (m - .3), .03, .5, .03, 0x5f8f5a) }
          for (let s = 9; s < D; s += 24) { tubo(s, 2.6, -.4, .06, 4.5, 0xd9d9d2); globo(s, 5, -.4, .25, 0xf0eee4) }
        } else for (let s = 20; s < D; s += 34) {
          tubo(s, 4.7, 0, .08, 8.8, 0xb8343a)
          for (const q of [-1, 1]) { caja(s, 9.15, q * .9, .07, .07, 1.7, 0xb8343a); caja(s, 9.15, q * 2, .26, .13, .7, 0xd9d6cc) }
        }
      }
    })
  })
}

// Minibuses en fila junto a la jardinera.
export function filasBrasil(aparcado) {
  const franjas = [0x1b8257, 0x1b8257, 0x99382b, 0x2879ae, 0x1b8257]
  cuadras.forEach(([x0, z0, x1, z1, , , , , oeste = [], este = []], n) => {
    const L = hypot(x1 - x0, z1 - z0), u = [(x1 - x0) / L, (z1 - z0) / L], r = random(43 + n)
    for (const [q, filas] of [[1, oeste], [-1, este]]) for (const [p, f] of filas) for (let s = p; s < f; s += 6.1 + r() * 1.5) {
      const d = eje + q * 2.15
      aparcado(x0 + u[0] * s - u[1] * d, z0 + u[1] * s + u[0] * d, atan2(u[0], u[1]) + (q < 0 ? Math.PI : 0), 'micro', r() < .85 ? 0xf2f2ec : 0xd9dcd9, franjas[(r() * 5) | 0], 50010 + n * 2 + (q > 0 ? 1 : 0))
    }
  })
}
