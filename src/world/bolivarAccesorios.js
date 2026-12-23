// Relieve a escala de calle. Coordenadas de la fachada: el eje positivo
// de las abscisas va hacia la izquierda del observador.
import { HIERRO } from './materia'
export { lantern } from './lantern'
const metal = HIERRO | 0x3a3933
const { sin, cos, PI } = Math

export function cockade(q, x, y, d, r) {
  const p = (j, a) => [
    x + r * a * sin((j * PI) / 14),
    y + r * a * cos((j * PI) / 14),
    d + (j % 2 ? 0.027 : 0) + 0.046 * (1 - a),
  ]
  for (let j = 0; j < 28; j++) {
    const palette = j % 2 ? [0x215b45, 0xe4ac43, 0xac3333] : [0x278559, 0xfbd459, 0xd64c40]
    for (let i = 0; i < 3; i++) {
      const a = i === 0 ? 0 : 0.221 + i * 0.259,
        b = 0.221 + (i + 1) * 0.259
      q(p(j, a), p(j + 1, a), p(j + 1, b), p(j, b), palette[i])
    }
  }
  for (const k of [-1, 1])
    q(
      [x, y - r * 0.6, d - 0.006],
      [x + k * r * 0.244, y - r * 0.7, d - 0.006],
      [x + k * r * 0.462, y - r * 1.71, d + 0.081],
      [x + k * r * 0.132, y - r * 1.523, d + 0.05],
      k > 0 ? 0x3d795f : 0xc83837,
    )
}

// Toldo curvo de una sola bahía, con faldón festoneado.
// `falda` es el vuelo que cuelga, `borde` su color y `gajo` cuántos listones
// lleva cada paño de color; `alza` achata la cúpula de los toldos anchos.
export function hood(q, x, y, r, c1, c2, { falda = 0.163, borde, gajo = 1, alza = 0.79 } = {}) {
  const pt = (i, j, h = 0) => [
    x + r * cos((i * PI) / 14) * cos((j * PI) / 10),
    y + alza * r * sin((j * PI) / 10) - h,
    0.242 + Math.min(1.22, r) * sin((i * PI) / 14) * cos((j * PI) / 10),
  ]
  for (let i = 0; i < 14; i++) {
    const tint = Math.floor(i / gajo) % 2 ? c2 : c1, vuelo = borde ?? tint
    for (let j = 0; j < 5; j++) q(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), tint)
    q(pt(i, 0), pt(i + 1, 0), pt(i + 1, 0, falda), pt(i, 0, falda), vuelo)
    q(pt(i, 0, falda), pt(i + 1, 0, falda), pt(i + 0.7, 0, falda + 0.058), pt(i + 0.3, 0, falda + 0.058), vuelo)
  }
}

export function parasol(box, q, x, d, y, color, edge) {
  box(x, y * 0.5, d, 0.023, y, 0.023, 0x857871)
  const pt = (i, r, h) => [x + r * cos((i * PI) / 6), y + h, d + r * sin((i * PI) / 6)]
  for (let i = 0; i < 12; i++) {
    const c = i % 2 ? color : edge
    q(pt(i, 0, 0.139), pt(i + 1, 0, 0.139), pt(i + 1, 0.491, 0.018), pt(i, 0.491, 0.018), c)
    q(pt(i, 0.491, 0.018), pt(i + 1, 0.491, 0.018), pt(i + 1, 0.756, -0.162), pt(i, 0.756, -0.162), c)
    q(
      pt(i, 0.756, -0.162),
      pt(i + 1, 0.756, -0.162),
      pt(i + 1, 0.756, -0.211),
      pt(i, 0.756, -0.211),
      0xe1d5c3,
    )
  }
}

// Empalmes y bucles del cableado antiguo, adosados al muro.
export function wiring(box, q, x, h, d = 0.472) {
  box(x, h / 2, 0.231, 0.053, h, 0.069, 0x64594e)
  box(x, h - 0.121, d - 0.129, 0.323, 0.274, 0.208, 0x534a40)
  const curve = (i, j, v) => {
    const angle = (i * PI) / 7
    return [
      x + 0.038 * j + (0.264 - j * 0.027) * cos(angle) + v,
      h - 0.31 + j * 0.049 + 0.379 * sin(angle),
      d + j * 0.012,
    ]
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 14; i++)
      q(curve(i, j, 0), curve(i + 1, j, 0), curve(i + 1, j, 0.022), curve(i, j, 0.022), 0x292627)
}
