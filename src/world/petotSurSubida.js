import { seguirTrazado } from './seguirMuro'

// Arbolado y postes de Petot al sur de Murguía y la escalinata verde que sale
// al cerro en el eje de la calle. Se miran desde el cruce: el recorrido no
// llega hasta aquí (ver fuentes-centro.md).
const blanca = 0xf1f0ea, verde = 0x86a98a, verdeB = 0x95b699, madera = 0x7d6a56
const azar = (n) => { const q = Math.sin(n * 12.9898) * 43758.5453; return q - Math.floor(q) }

// Perfil del cerro en el eje, en metros desde la última manzana.
const perfil = [[0, 0], [12, 0], [16, .3], [20, 1.9], [24, 3.4], [28, 5], [32, 6.6], [36, 8.2], [40, 9.4], [44, 10.7], [48, 13], [52, 15.4], [56, 18], [60, 20.7], [64, 23.9], [68, 27.4], [73, 29.6]]
export const cotaEscalinata = (s) => { let i = 1; while (i < perfil.length - 1 && s > perfil[i][0]) i++; const [a, b] = perfil[i - 1], [c, d] = perfil[i]; return b + (d - b) * (s - a) / (c - a) }
const cota = cotaEscalinata

// s: metros desde Murguía; d: hacia el oeste desde la fachada oeste, así que
// las aceras quedan en -1,1 y -8,4. Las especies y la poda, de las fotos; más
// allá de los cuarenta metros, por las copas del satélite.
const arboles = [
  [3.4, -1.1, 6.6, 'bare'], [6.6, -1.1, 5.6, 'pruned'], [12.1, -1.1, 6.4, 'pruned'], [20.6, -1.1, 7, 'bare'], [28, -1.1, 6.2, 'pruned'], [34.6, -1.1, 6.8, 'pruned'], [41, -1.1, 6.4, 'copa'], [49.5, -1.1, 5.6, 'pruned'], [62.5, -1.1, 6, 'bare'], [69, -1.1, 6.6, 'bare'], [76, -1.1, 7, 'bare'],
  [4.8, -8.5, 5.9, 'pine'], [10.6, -8.5, 4, 'pine'], [16.6, -8.5, 4.5, 'pine'], [26, -8.5, 5.8, 'pruned'], [32.4, -8.5, 6.8, 'bare'], [36.8, -8.5, 5.2, 'pruned'], [41.6, -8.5, 6.4, 'bare'], [58, -8.5, 5.4, 'pruned'], [66, -8.5, 5.8, 'copa'],
]
// Jardín de la casa blanca: el arbusto de la esquina, el seto alto y oscuro
// y las matas del fondo.
const jardin = [[4.9, 3, 4.7, 'copa'], [12.8, 1.7, 3.9, 'pruned'], [30.4, 3, 7.4, 'pine'], [32.6, 3.6, 7.8, 'pine'], [34.6, 2.8, 5.6, 'copa'], [37.2, 2.4, 5, 'pruned']]
const postes = [[23.4, -8.6], [54.5, -8.6], [83, -8.6]]

export function arboladoPetotSur(conjunto) {
  conjunto(-1408.4, 1339.37, Math.atan2(.9533, -.3027), (disco, arbol) => {
    for (const a of [...arboles, ...jardin]) arbol(...a)
    for (const [s, d] of postes) disco(s, d, .25)
    return ({ caja, tubo, viga }) => {
      for (const [s, d] of arboles) caja(s, .1, d, 1, .06, 1, 0x7a6650)
      for (const [s, d] of postes) {
        tubo(s, 4.3, d, .12, 8.6, madera); caja(s, 8.1, d, .1, .12, 1.7, madera); caja(s, 7.4, d, .1, .1, 1.2, madera)
        for (const k of [-.7, 0, .7]) tubo(s, 8.25, d + k, .04, .18, 0x4f4a45)
        viga([s, 6.6, d], [s, 7.3, d + 1.7], .05, 0x9fa3a4); caja(s, 7.32, d + 1.95, .2, .1, .55, 0xd9dbda)
      }
      // Alcorque protegido con listones blancos, junto al cerco de calamina.
      for (const [a, b] of [[-.35, -.35], [.35, -.35], [-.35, .35], [.35, .35]]) tubo(16.6 + a, .6, -8.5 + b, .035, 1.2, blanca)
      for (const b of [-.35, .35]) caja(16.6, 1.18, -8.5 + b, .8, .07, .05, blanca)
    }
  })
}

// La escalinata se dibujó en un pasaje de 7,6 m, con los muros en d = -3,8 y 3,8.
// `lado` la lleva al de ahora: los bancales llegan a los muros y la escalera, entre
// d = 0 y 2, conserva su ancho.
const pie = [-1432.6, 1430.9], rumbo = Math.atan2(.944, -.3298)
const cabo = (s, d) => {
  const c = Math.cos(rumbo), n = Math.sin(rumbo), [x, z] = seguirTrazado(pie[0] + s * c - d * n, pie[1] + s * n + d * c)
  return (z - pie[1]) * c - (x - pie[0]) * n
}
const lado = (s, d) => {
  const m = cabo(s, 1)
  if (d >= 0 && d <= 2) return m + d - 1
  const [w, v, t] = d < 0 ? [cabo(s, -3.8), m - 1, d / 3.8 + 1] : [m + 1, cabo(s, 3.8), (d - 2) / 1.8]
  return w + (v - w) * t
}

export function escalinataPetot(conjunto) {
  conjunto(...pie, rumbo, (disco) => {
    for (let d = lado(17.4, -3.8); d <= lado(17.4, 3.8); d += .7) disco(17.4, d, .5)
    return ({ arbol, caja, globo, paño, viga, tubo, verde: plantas }) => {
      // Losa que sube del último tramo de calzada al pie del muro.
      const losa = [[8, .02, .02], [12, .12, .75], [16, .7, 1.2], [17.7, 1.1, 1.7]]
      for (let k = 1; k < 4; k++) { const [a, e, o] = losa[k - 1], [b, f, p] = losa[k]; paño([a, e, lado(a, -3.8)], [a, o, lado(a, 3.8)], [b, p, lado(b, 3.8)], [b, f, lado(b, -3.8)], 0x96938c) }
      // Muro blanco de contención a los lados del arranque.
      for (const [a, b, h] of [[-3.8, .1, 3.3], [1.9, 3.8, 3.4]]) { const d0 = lado(17.6, a), d1 = lado(17.6, b); caja(17.6, h / 2, (d0 + d1) / 2, .3, h, d1 - d0, blanca); caja(17.6, h + .05, (d0 + d1) / 2, .4, .1, d1 - d0 + .05, 0xdcdbd3) }
      for (let k = 0; k < 5; k++) caja(17.43, 1.7 + k * .2, lado(17.43, -1.6 - k * .16), .04, .16, 1.1, 0x7fa083)
      // Peldaños verdes entre zancas blancas, con un descanso cada cinco metros.
      const alto = (s) => cota(s) + .4, n = 130, s0 = 17, paso = .42
      for (let k = 0; k < n; k++) { const s = s0 + k * paso, y = s < 20.8 ? 1.4 + (s - s0) * .35 : alto(s); caja(s + paso / 2, y - .4, lado(s, 1), paso, .8, 1.6, k % 12 > 9 ? 0xb9c9b6 : k % 2 ? verde : verdeB) }
      for (let s = 20.8; s < 68; s += 4) for (const q of [.12, 1.88]) {
        const d = lado(s, q), e = lado(s + 4, q)
        viga([s, alto(s) + .1, d], [s + 4, alto(s + 4) + .1, e], .2, blanca); viga([s, alto(s) + .95, d], [s + 4, alto(s + 4) + .95, e], .06, blanca)
        for (const t of [0, 2]) tubo(s + t, alto(s + t) + .5, d + (e - d) * t / 4, .035, .95, blanca)
      }
      // Bancales: murete blanco, césped y matas a cada lado.
      for (let k = 0; k < 13; k++) {
        const s = 18 + k * 4, y = cota(s + 4) + .25, b = cota(s) - .3
        for (const [i0, i1] of [[-3.8, 0], [2, 3.8]]) {
          const d0 = lado(s, i0), d1 = lado(s, i1), e0 = lado(s + 4, i0), e1 = lado(s + 4, i1), m = (d0 + d1) / 2, l = d1 - d0
          plantas.lecho([[s + .1, y + .02, d0 + .02], [s + 4.05, y + .02, e0 + .02]], [[s + .1, y + .02, d1 - .02], [s + 4.05, y + .02, e1 - .02]], { desgaste: k % 3 === 2 ? .72 : .26 + .1 * (k % 4), seco: k % 3 === 2 ? .8 : .45, maleza: .04 })
          caja(s, (y + b) / 2, m, .22, y - b + .1, l, k % 4 === 1 ? 0x9fbf9f : blanca)
          viga([s, y + .75, d0], [s, y + .75, d1], .06, blanca); for (let d = d0 + .3; d < d1; d += .9) tubo(s, y + .4, d, .03, .75, blanca)
          for (let i = 0; i < 3; i++) { const q = k * 5 + i + i0; const p = [s + .9 + 2.4 * azar(q), y, d0 + .4 + (l - .8) * azar(q + 7)], h = .55 + .8 * azar(q + 9); i === 1 ? plantas.mata(...p, h * .8, { paja: 'verde' }) : plantas.vaso(...p, h) }
        }
      }
      // Dos árboles de copa oscura que dan sombra a los primeros bancales.
      for (const [s, d, r] of [[24.4, -2, 1.7], [33.5, 2.9, 1.3], [37.4, -2.2, 1.5]]) arbol(s, cota(s + 2), lado(s, d), 2.6 + r * 1.3, 'frondoso', { radio: r })
    }
  }, { sinAlza: true, entero: true })
}

// Coches junto a las dos aceras, como en agosto de 2015, y el que asoma
// atravesado al pie del muro. Todos
// miran calle abajo. [s, d, giro respecto a la calle, tipo, color].
const coches = [
  [8.9, -2.55, 0, 'hatch', 0xb3282c], [16.4, -2.6, 0, 'jeep', 0x6d1f2c], [22.2, -2.55, 0, 'wagon', 0x2c3138], [28.6, -2.6, 0, 'jeep', 0xc3c5c4], [40.4, -2.55, 0, 'sedan', 0xd9dbd9], [57, -2.55, 0, 'hatch', 0x8a2f2f], [72, -2.6, 0, 'jeep', 0x4a5257],
  [7.6, -6.95, 0, 'jeep', 0x47564b], [13.2, -6.9, 0, 'sedan', 0x1f2f55], [19.2, -6.95, 0, 'jeep', 0xeceeec], [25, -6.9, 0, 'jeep', 0x23272c], [31, -6.95, 0, 'sedan', 0xb9bfc2], [38, -6.95, 0, 'sedan', 0x2a2c2e], [53, -6.9, 0, 'jeep', 0x2f3a35], [95, -4.6, Math.PI / 2, 'jeep', 0x1d2747],
]
export function estacionarPetotSur(aparcado) {
  const giro = Math.atan2(.3027, -.9533)
  for (const [s, d, a, tipo, color] of coches)
    aparcado(...seguirTrazado(-1408.4 - .3027 * s - .9533 * d, 1339.37 + .9533 * s - .3027 * d), giro + a, tipo, color, color, 20000 + Math.floor(s / 28))
}
