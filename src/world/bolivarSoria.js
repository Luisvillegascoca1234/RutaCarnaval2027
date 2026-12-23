// Vanos entre la Soria Galvarro y la plaza, cuyas fachadas levanta
// laPlataStudies.js: aquí sólo va lo que se ve dentro de cada hueco, con las
// mismas piezas del atlas de la Bolívar. x crece hacia la derecha del que mira.
import { piezas } from './bolivarTiendas'

const PIE = 0.13, FONDO = 0.272, ALTO = 2.42
const aluminio = 0xc9ccc9, fierro = 0x4b4a48, madera = 0xa8683f
// [x, ancho, alto del hueco, paños [celda, ancho, recorte], { marco, tope,
// persiana, zocalo, fondo, pie }]. Sin marco cuando la fachada ya trae su
// perfilería.
const vanos = {
  2025: [
    [2.174, 2.203, 3.043, [['phoneIn', 2.203, { u: [0.2, 0.888] }]], { tope: 0x2b4a9c }],
    [4.071, 1.5, 2.5, [['shutB', 1.5]], { alto: 2.5, tinte: 0x747b82, tope: 0x666d74 }],
    [6.521, 1.57, 3.043, [['doorB', 1.4], ['liso', 0.17]], { tinte: 0x6f9a80, marco: 0x3f5f4c }],
  ],
  2037: [
    [-3.99, 2.834, 2.78, [['snacks', 1.234, { u: [0.02, 0.98] }], ['dinerIn', 1.6]], { marco: 0x2f6b4c, tope: 0x2f6b4c }],
    // Salón de vidrio: se ve hasta el travesaño, detrás de los montantes.
    [1.86, 7.76, 2.12, [['lobby', 1.52], ['dinerIn', 1.6], ['snacks', 1.52], ['dinerIn', 1.6], ['deskIn2', 1.52]], { fondo: 0.231, alto: 2.12, marco: 0xd4d8d6 }],
  ],
  2049: [
    [-3.22, 2.145, 2.78, [['pharmIn', 0.545, { u: [0, 0.17] }], ['pharmA', 1.6]], { marco: aluminio, tope: 0x8d9294 }],
    [0, 2.145, 2.78, [['pharmIn', 2.145, { u: [0.17, 0.84] }]], { tope: 0x8d9294 }],
    [3.22, 2.145, 2.78, [['pharmA', 1.07, { u: [0, 0.67] }], ['pharmA', 1.075, { u: [0.33, 1], espejo: true }]], { marco: aluminio, tope: 0x8d9294, zocalo: 0.66 }],
  ],
  2060: [
    [-4.31, 2.31, 2.78, [['pharmIn', 2.31, { u: [0.14, 0.862] }]], { marco: fierro }],
    [3.57, 2.93, 2.78, [['deskIn2', 1.465], ['deskIn', 1.465]], { fondo: 0.289, marco: 0, persiana: [0.86, 0xd8d3c6] }],
  ],
  2072: [
    [-4.138, 2.064, 2.78, [['bankIn', 1.6], ['deskIn2', 0.464, { u: [0.7, 0.99] }]], { marco: aluminio, tope: 0x9aa0a4 }],
    [-1.437, 1.72, 2.78, [['deskIn', 1.6], ['liso', 0.12]], { fondo: 0.289, marco: 0, persiana: [0.7, 0xcfc6b6] }],
  ],
  // Entel y el Multicentro: salas de atención tras el vidrio corrido.
  '-2043': [
    [-1.339, 2.33, 2.42, [['bankIn', 1.165, { u: [0.13, 0.86] }], ['phoneIn2', 1.165, { u: [0.6, 0.964] }]], { fondo: 0.289, marco: 0 }],
    [1.207, 2.33, 2.42, [['phoneIn2', 2.33, { u: [0.14, 0.868] }]], { fondo: 0.289, marco: 0 }],
    [3.753, 2.33, 2.42, [['deskIn2', 1.165, { u: [0.1, 0.83] }], ['phoneIn3', 1.165, { u: [0.12, 0.85] }]], { fondo: 0.289, marco: 0 }],
    // El mostrador del quiosco, con sus aparatos.
    [4.212, 1.18, 0.62, [['phoneA', 1.18, { u: [0.1, 0.84], v: [0.35, 0.608] }]], { fondo: 0.958, marco: 0, alto: 0.62, pie: 1.36 }],
  ],
  '-2037': [
    [-3.082, 2.82, 2.42, [['deskIn', 1.41, { u: [0.05, 0.93] }], ['bankIn', 1.41, { u: [0.06, 0.94] }]], { fondo: 0.289, marco: 0 }],
    [0, 2.82, 2.42, [['phoneIn', 2.82, { u: [0.06, 0.94] }]], { fondo: 0.289, marco: 0 }],
    [3.082, 2.82, 2.42, [['lobby', 1.41, { u: [0.06, 0.94] }], ['deskIn2', 1.41, { u: [0.06, 0.94] }]], { fondo: 0.289, marco: 0 }],
  ],
  '-2053': [
    [-3.414, 2.792, 2.78, [['phoneIn3', 1.6], ['phoneA', 1.192, { u: [0.12, 0.865] }]], { marco: fierro, tope: 0x9a7f45 }],
    [0.059, 3.222, 2.78, [['gallery', 1.611], ['lobby', 1.611]], { marco: madera }],
    [3.389, 2.876, 2.78, [['deskIn', 1.438], ['doorWood', 1.438]], { marco: madera }],
  ],
  '-2058': [
    [0, 7.48, 2.78, [['deskIn', 1.496], ['gallery', 1.496], ['bankIn', 1.496], ['lobby', 1.496], ['deskIn2', 1.496]], { marco: fierro, tope: 0x2d5f9a }],
  ],
}
export const enSoria = (m) => m in vanos

export function montarSoria(m, W, pon) {
  const { pano, canto, plano } = piezas(pon)
  for (const [x, b, h, panos, { fondo = FONDO, alto = ALTO, marco = aluminio, tope, persiana, zocalo = 0, pie = PIE, tinte = 0xffffff }] of vanos[m] ?? []) {
    // Un listón con sus dos cantos; en local, x positiva cae a la izquierda.
    const liston = (cx, y, l, t, d, color) => {
      pano('metal', -cx, y, d, l, t, color)
      if (t > l) for (const k of [-1, 1]) canto('metal', -cx + (k * l) / 2, y, t, fondo, d, k, color)
      else plano('metal', -cx, y, l, fondo, d, false, color)
    }
    let izq = x - b / 2
    for (const [s, w, corte = {}] of panos) {
      const v = corte.v ?? [0, alto / 2.4]
      const tono = s === 'liso' ? 0x15171a : tinte
      pano(s, -(izq + w / 2), pie + zocalo, fondo, w, alto - zocalo, tono, { ...corte, v: v.map((q, i) => Math.min(1, i ? q : q + zocalo / 2.4)) })
      if (marco && izq > x - b / 2 + 0.01) liston(izq, pie, 0.055, alto, fondo + 0.05, marco)
      izq += w
    }
    if (zocalo) {
      pano('madera', -x, pie, fondo + 0.05, b, zocalo, 0xb9c0be, { v: [0, 0.8] })
      plano('metal', -x, pie + zocalo, b, fondo, fondo + 0.05, true, 0xd9dcd9)
    }
    if (marco) for (const k of [-1, 1]) liston(x + k * (b / 2 - 0.02), pie, 0.05, h, fondo + 0.07, marco)
    // Encima del cielo de la tienda, sombra; y la cortina enrollada en su caja.
    const cima = pie + alto, resto = h - alto
    if (resto > 0.02) pano('liso', -x, cima, fondo, b, resto, 0x17191c)
    if (tope !== undefined) {
      const c = Math.max(0.24, Math.min(0.32, resto))
      pano('rollo', -x, pie + h - Math.max(resto, c), fondo + 0.085, b, c, tope)
      plano('liso', -x, pie + h - Math.max(resto, c), b, fondo, fondo + 0.085, false, 0x2d2a28)
    }
    if (persiana) {
      const [baja, color] = persiana
      for (const k of [-1, 1]) pano('shutA', -(x + (k * b) / 4), pie + h - baja, 0.348, b / 2, baja, color, { v: [0.01, baja / 2.4], espejo: k > 0 })
      plano('liso', -x, pie + h - baja, b, fondo, 0.348, false, 0x2d2a28)
    }
  }
}
