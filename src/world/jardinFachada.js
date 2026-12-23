import { mezclaDe } from './jardineria'

// Las matas, los setos y el césped que se ven en los antejardines. Las
// fachadas los dibujan dos veces, de lejos y de cerca; las plantas llevan
// su propio detalle y se apuntan una sola vez.
const pardo = (c) => (c >> 16) >= ((c >> 8) & 255)

// Mata de pie en (x, y, d), de radio r y alto h. El color pardo da una mata
// seca y rala, y una mata baja con flor es un rosal o un macizo.
export function mataViva(g, x, y, d, r, h, c = 0x55703a, flor) {
  if (flor != null && h < 1.3) g.planta('flores', [[x, y, d]], r, h, flor, { rosas: h > 0.8 })
  else if (pardo(c) && h < 1.1) g.planta('mata', [[x, y, d]], h * 1.1, { paja: true, hojas: 12 })
  else g.planta('vaso', [[x, y, d]], h, { ancho: Math.min(r * 1.8, h * 1.5), ...(pardo(c) && { especie: 'tola', ralo: 0.35 }) })
}

// Lo que agarra en la grieta de un corte de roca o al borde de un talud: tola
// baja y redonda, sin tallo a la vista, con alguna mata de paja al lado.
export function mataRoca(g, x, y, d, r, k = 0) {
  const e = Math.sin(x * 7.1 + y * 3.3 + k)
  if (k % 3 !== 2) {
    g.planta('recortado', [[x, y - 0.12, d]], [r, r * (1.15 + 0.2 * e), r * 0.8], { especie: 'tola', forma: 1.9, giro: e * 3 })
    g.planta('recortado', [[x + r * 0.8 * (e > 0 ? 1 : -1), y - 0.2, d + 0.03]], [r * 0.62, r * 0.85, r * 0.55], { especie: 'tola', forma: 2, giro: e })
  }
  if (k % 3) g.planta('mata', [[x - r * (e > 0 ? 0.75 : -0.75), y - 0.06, d + 0.06]], 0.42 + 0.22 * Math.abs(e), { paja: k % 2 ? true : 'verde', hojas: 9 })
}

// Seto recortado entre a0 y a1, en tramos cortos de tijera desigual.
export function setoVivo(g, a0, a1, y, d, ancho, alto, op) {
  const n = Math.max(1, Math.round((a1 - a0) / 1.6)), b = (a1 - a0) / n
  for (let k = 0; k < n; k++) g.planta('seto', [[a0 + k * b - 0.04, y, d], [a0 + (k + 1) * b + 0.04, y, d]], ancho, alto * (0.97 + 0.05 * ((k * 7) % 4) / 3), op)
}

// Césped de un antejardín sobre su suelo liso, con el desgaste de su color.
// En un lote de esquina que no es a escuadra, `corte` recoge el fondo
// por el final o, si es negativo, por el principio.
export function cespedVivo(g, a0, a1, d0, d1, y, c, y1 = y, corte = 0) {
  g.planta('parche', [[a0, y + 0.02, d0], [a1, y + 0.02, d0], [a1 - Math.max(0, corte), y1 + 0.02, d1], [a0 - Math.min(0, corte), y1 + 0.02, d1]], { ...mezclaDe(c), densidad: 2, fleco: false })
}

// Mata que se descuelga sobre un muro hacia la calle.
export const colgante = (g, x, y, d, radio, largo) => g.planta('colgante', [[x, y, d]], radio, largo, [g.w.v, -g.w.u])
