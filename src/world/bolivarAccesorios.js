// Relieve a escala de calle. Coordenadas de la fachada: el eje positivo
// de las abscisas va hacia la izquierda del observador.
const metal = 0x3a3933,
  brass = 0x917855
const { sin, cos, PI } = Math

// Farol de pared, ménsula de hierro con voluta y urna hexagonal.
export function lantern(box, q, x, y, d = 0.85) {
  box(x, y + 0.116, 0.24, 0.116, 0.653, 0.091, metal)
  box(x, y + 0.381, (d + 0.26) / 2, 0.053, 0.047, d - 0.19, metal, -0.098)
  const anchor = (i, h) => {
    const t = i * 0.371,
      r = 0.259 - 0.009 * i
    return [x, y + 0.163 - r * cos(t) + h, d - 0.393 + r * sin(t)]
  }
  for (let j = 0; j < 20; j++)
    q(anchor(j, 0), anchor(j + 1, 0), anchor(j + 1, 0.029), anchor(j, 0.029), metal)
  box(x, y + 0.289, d, 0.041, 0.279, 0.043, metal)
  const ring = (i, h, r) => [x + sin((i * PI) / 3) * r, y + h, d + cos((i * PI) / 3) * r]
  const layers = [
    [0.202, 0.031],
    [0.087, 0.222],
    [0.056, 0.219],
    [0.056, 0.164],
    [-0.317, 0.11],
    [-0.333, 0.127],
    [-0.39, 0.026],
  ]
  for (let i = 0; i < 6; i++) {
    for (let k = 1; k < layers.length; k++) {
      const a = layers[k - 1],
        b = layers[k]
      q(
        ring(i, ...a),
        ring(i + 1, ...a),
        ring(i + 1, ...b),
        ring(i, ...b),
        k === 4 ? [0xe1dabc, 0xcebf99, 0xaea47c][i % 3] : k === 2 ? brass : metal,
      )
    }
    q(
      ring(i, 0.056, 0.169),
      ring(i + 0.095, 0.056, 0.169),
      ring(i + 0.085, -0.317, 0.117),
      ring(i, -0.317, 0.117),
      brass,
    )
  }
}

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
export function hood(q, x, y, r, c1, c2) {
  const pt = (i, j, h = 0) => [
    x + r * cos((i * PI) / 14) * cos((j * PI) / 10),
    y + 0.79 * r * sin((j * PI) / 10) - h,
    0.242 + Math.min(1.22, r) * sin((i * PI) / 14) * cos((j * PI) / 10),
  ]
  for (let i = 0; i < 14; i++) {
    const tint = i % 2 ? c2 : c1
    for (let j = 0; j < 5; j++) q(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), tint)
    q(pt(i, 0), pt(i + 1, 0), pt(i + 1, 0, 0.163), pt(i, 0, 0.163), tint)
    q(pt(i, 0, 0.163), pt(i + 1, 0, 0.163), pt(i + 0.7, 0, 0.221), pt(i + 0.3, 0, 0.221), tint)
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
