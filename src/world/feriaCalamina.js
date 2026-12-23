// Puestos de calamina de la acera sur de la Bolívar, de la 6 de Agosto hacia el
// este: una fila de una planta con el techo caído hacia la calle. Medidas de las
// vistas a pie de calle de agosto de 2015 (alero a 2,45–2,6 m y cumbrera a unos
// 3 m) y de la ortofoto (algo menos de 5 m de fondo). Detrás hay un solar abierto.
import { CHAPA, HIERRO, PULIDO, TELA } from './materia'
import { lonaCorta, sobreMesa, tinte } from './generoMercado'
import { rotulosDe } from './bolivarRotulos'

export const ALTO = 3.05
const FONDO = 4.3, LOMO = -2.45, FRENTE = 0.2, VANO = 2.26
const oxido = 0x9a7460, gris = 0xb3b2aa, cielo = 0x7f9fae, pardo = 0x8a7566, claro = 0xcac7bc
const azul = 0x2f6d9c, verde = 0x3f7f73, plomo = 0x8d9a9c, turquesa = 0x3f8fa3
// Cada local, de izquierda a derecha y con el mismo reparto que su tienda pintada:
// fracción del frente, alero, vuelo, techo, chapa, toldo, vitrina de mostrador y
// lo que guarda.
const filas = {
  5001: [
    [0.42, 2.58, 0.5, gris, verde, [0x3f7d62, 2.5, 2.08, 1.3], [0.74, 1.5], 'perfumeria'],
    [0.3, 2.5, 0.42, gris, verde, null, null],
    [0.28, 2.62, 0.7, cielo, azul, null, null],
  ],
  5002: [
    [0.36, 2.5, 0.78, oxido, plomo, [0x9aa3c4, 2.4, 2.2, 1.05], [0.26, 1.3], 'perfumeria'],
    [0.3, 2.47, 0.8, pardo, verde, [0x8f9ac0, 2.38, 2.2, 1.05], null],
    [0.34, 2.52, 0.76, oxido, azul, [0x9aa3c4, 2.42, 2.22, 1.05], [0.7, 1.4], 'ferreteria'],
  ],
  5003: [
    [0.34, 2.56, 0.62, pardo, plomo, null, null],
    [0.36, 2.48, 0.7, oxido, turquesa, [0xd8d3c6, 2.38, 2.14, 1.2], [0.72, 1.3], 'gorras'],
    [0.3, 2.6, 0.5, claro, plomo, null, [0.3, 1.5], 'juguetes'],
  ],
  5004: [
    [0.33, 2.52, 0.72, oxido, plomo, null, [0.7, 1.2], 'zapatos'],
    [0.4, 2.6, 0.4, claro, azul, null, [0.28, 1.4], 'perfumeria'],
    [0.27, 2.47, 0.66, gris, azul, [0x6f7f9f, 2.36, 2.1, 1.25], null],
  ],
  5005: [
    [0.34, 2.54, 0.6, gris, turquesa, null, null],
    [0.28, 2.6, 0.45, claro, plomo, [0x8f4a4f, 2.44, 2.16, 1.15], [0.5, 1.5], 'golosinas'],
    [0.38, 2.48, 0.72, cielo, azul, [0x4c6fae, 2.38, 2.1, 1.3], null],
  ],
}

// `chapa` pinta con la calamina del atlas de techos: abajo-izquierda, abajo-derecha,
// arriba-derecha, arriba-izquierda, color y largo del paño a lo ancho.
export function puestosCalamina(w, box, quad, chapa) {
  const { clave } = w.front.feria, W = w.width, s = W / 2
  let t = 0
  filas[clave].forEach(([f, alero, vuelo, techo, muro, toldo, vitrina], i, fila) => {
    const a = s - W * t, b = a - W * f, largo = a - b, m = (a + b) / 2
    t += f
    const cumbre = ALTO - 0.05 + 0.07 * Math.sin(clave * 1.7 + i * 2.3)
    const sube = (d) => alero + ((cumbre - alero) * (vuelo - d)) / (vuelo - LOMO)
    const atras = cumbre - 0.34, cola = -FONDO - 0.16, claroMuro = tinte(muro, 1.25)
    // Los dos faldones, con el canto de la chapa a la vista.
    const la = a + 0.05, lb = b - 0.05
    chapa([la, alero, vuelo], [lb, alero, vuelo], [lb, cumbre, LOMO], [la, cumbre, LOMO], techo, largo)
    chapa([lb, atras, cola], [la, atras, cola], [la, cumbre, LOMO], [lb, cumbre, LOMO], tinte(techo, 0.93), largo)
    quad([la, alero - 0.045, vuelo], [lb, alero - 0.045, vuelo], [lb, alero, vuelo], [la, alero, vuelo], CHAPA | tinte(techo, 0.66))
    // Costados, fondo y la faja de calamina sobre el vano.
    for (const x of [a, b]) {
      chapa([x, 0, FRENTE], [x, 0, LOMO], [x, cumbre, LOMO], [x, sube(FRENTE), FRENTE], claroMuro, 2.65)
      chapa([x, 0, LOMO], [x, 0, -FONDO], [x, atras, -FONDO], [x, cumbre, LOMO], claroMuro, 1.85)
    }
    chapa([b, 0, -FONDO], [a, 0, -FONDO], [a, atras, -FONDO], [b, atras, -FONDO], tinte(muro, 0.95), largo)
    chapa([a, VANO, FRENTE], [b, VANO, FRENTE], [b, sube(FRENTE), FRENTE], [a, sube(FRENTE), FRENTE], muro, largo)
    // Largueros y pies del alero.
    box(m, sube(vuelo - 0.12) - 0.06, vuelo - 0.12, largo, 0.06, 0.05, HIERRO | 0x5a4a3c)
    for (const x of i ? [b + 0.05] : [a - 0.05, b + 0.05]) box(x, alero / 2, vuelo - 0.12, 0.05, alero - 0.1, 0.05, HIERRO | [0x3f5f7d, 0x6b5a48, 0x54585a][(clave + i) % 3])
    if (toldo) {
      const [lona, y0, y1, d1] = toldo
      lonaCorta(quad, b + 0.1, a - 0.1, y0, y1, 0.34, d1, TELA | lona, clave + i)
    }
    if (vitrina) mostrador(box, a - largo * vitrina[0], Math.min(vitrina[1], largo - 0.4), (clave * 3 + i) % 4)
    // Chapas sueltas y piedras que sujetan el techo.
    for (let k = 0; k < 3; k++) {
      const x = b + largo * (0.2 + 0.31 * k), d = -0.5 - ((k * 7 + i * 3 + clave) % 5) * 0.35
      box(x, sube(d) + 0.05, d, 0.2 + 0.06 * k, 0.1, 0.16, [0x9a8a78, 0x7f756c, 0xa56a4f][k])
    }
  })
  // Los letreros van sobre el techo o en el canto del toldo, no en un muro.
  for (const [, u, y, ancho, alto, d] of rotulosDe(clave)) {
    const x = W * (0.5 - u)
    if (alto < 0.36) continue
    box(x, y, d - 0.05, ancho + 0.03, alto + 0.03, 0.07, HIERRO | 0x676056)
    if (y > 2.7) for (const k of [-0.4, 0.4]) box(x + ancho * k, y - 0.1, d - 0.12, 0.05, alto + 0.42, 0.05, HIERRO | 0x615447)
  }
}

// Vitrina de mostrador: cajón pintado, vidrio inclinado apenas y repisa.
function mostrador(box, x, ancho, n) {
  const d = 0.56, tono = [0xd9d8d2, 0xb63a32, 0xe4e2da, 0x3f6f9c][n]
  box(x, 0.24, d, ancho, 0.28, 0.5, CHAPA | tono)
  box(x, 0.68, d - 0.21, ancho - 0.04, 0.6, 0.05, 0x4a5256)
  box(x, 0.71, d - 0.03, ancho - 0.04, 0.02, 0.4, PULIDO | 0xaeb8ba)
  box(x, 1, d, ancho, 0.035, 0.5, PULIDO | 0xc9cfd0)
  for (const s of [-1, 1]) {
    box(x + (s * (ancho - 0.03)) / 2, 0.68, d + 0.235, 0.03, 0.62, 0.03, PULIDO | 0xb9bfc0)
    box(x + (s * (ancho - 0.03)) / 2, 0.68, d, 0.02, 0.6, 0.44, PULIDO | 0x9fb0b4)
  }
}
// De cerca, lo que guarda cada vitrina: dos repisas llenas y algo encima.
export function vitrinasCalamina(w, genero) {
  const { clave } = w.front.feria, W = w.width
  let t = 0
  filas[clave].forEach(([f, , , , , , vitrina, rubro], i) => {
    const a = W * (0.5 - t), largo = W * f
    t += f
    if (!vitrina) return
    const x = a - largo * vitrina[0], m = Math.min(vitrina[1], largo - 0.4) / 2 - 0.06
    for (const [k, y] of [0.385, 0.725, 1.02].entries()) sobreMesa(genero, k > 1 ? 'golosinas' : rubro, x - m, x + m, y, 0.58, 0.34, clave * 5 + i * 11 + k)
  })
}
