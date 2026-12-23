import { fondoDe, rubroDe } from './pagador'
import { FRANJA } from './mercadoLamina'
import { enPercha } from './generoMercado'
import { CHAPA, HIERRO, MADERA, MOLDURA, TELA } from './materia'

// Cruce de Velasco Galvarro. El perímetro de las cubiertas y los usos
// se leen desde arriba. Ventanas, colores y alturas son estimaciones.
// En Bolívar se ve el remate de la torre desde ambos extremos de la cuadra.
export function velascoFront({ m, dist, side, u }) {
  if (m < 1594 || m > 1653 || dist > 65) return
  const cross = Math.abs(u) < 0.6
  let k, h, col
  if (side === 1) {
    if (cross && m < 1596 && dist > 16 && dist < 36) {
      k = 'surBajo'
      h = 4.066
      col = 0xdbb573
    } else if ((cross && m > 1607 && m < 1611.5 && dist < 29) || (!cross && m > 1612 && m < 1620)) {
      k = 'torre'
      h = 22.17
      col = 0xb77053
    } else if (!cross && m > 1620 && dist < 7) {
      k = m < 1632 ? 'modas' : m < 1645 ? 'especias' : 'galpon'
      h = k === 'galpon' ? 6.087 : 4.437
      col = k === 'especias' ? 0xe6b982 : k === 'modas' ? 0xc98763 : 0xb86b49
    }
  } else if (cross && m < 1598) {
    k = 'longitudinal'
    h = 5.44
    col = 0xb6a06c
  }
  if (k)
    return {
      pagador: 'velasco',
      study: k,
      market: true,
      warehouse: true,
      customRoof: true,
      plainRoof: true,
      h,
      color: col,
    }
}
const tin = CHAPA | 0x99918a,
  stone = MOLDURA | 0xaf9781,
  white = 0xf5e7d0,
  steel = HIERRO | 0x42454a,
  black = 0x272732
export function crossroads({ w, b, beam, surface, display, quad, mesa, genero }) {
  const { width: W, h, m, dist } = w,
    k = w.front.study,
    S = W / 2,
    along = Math.abs(w.u) > 0.8
  const taller = k === 'torre'
  function lamps(x, y, z) {
    beam([x, y, 0.051], [x, y + 0.228, z], 0.033, 0.042, steel)
    b(x, y + 0.216, z, 0.289, 0.085, 0.153, steel)
    b(x, y + 0.163, z, 0.239, 0.026, 0.13, white)
  }
  function awning(x, width, paint, z) {
    const panel = (u, t) => [
      x + width * (u - 0.5),
      3.102 - 0.381 * t - 0.063 * Math.sin(t * 3.142) + 0.024 * Math.cos(17 * u),
      0.08 + z * t,
    ]
    for (let j = 0; j < 9; j++) {
      const a = j / 9,
        f = (j + 1) / 9
      for (let l = 0; l < 2; l++) {
        const lo = l * 0.5,
          hi = lo + 0.5
        quad(panel(a, lo), panel(f, lo), panel(f, hi), panel(a, hi), TELA | paint)
      }
      const p = panel(a, 1),
        q = panel(f, 1)
      quad(
        p,
        q,
        [q[0], q[1] - 0.177, z + 0.087],
        [p[0], p[1] - 0.177, z + 0.087],
        TELA | (j % 2 ? paint : 0xe4d1ae),
      )
    }
    for (const d of [-1, 1]) {
      const u = x + d * (width / 2 - 0.077)
      beam([u, 2.149, 0.09], [u, 2.697, z + 0.078], 0.033, 0.035, steel)
    }
  }
  const count = taller ? 4 : Math.round(W / 3.046),
    span = W / count
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5) * span - S
    const shut =
      (k === 'longitudinal' && j === 1) || (k === 'galpon' && j === 2) || (dist > 21 && j === 0)
    const food = k === 'especias' || k === 'longitudinal'
    const id = shut ? 4 : food ? (j % 3 === 1 ? 11 : 21) : k === 'modas' || taller ? [12, 14, 9, 15][(w.seed + j) % 4] : fondoDe(w, j)
    display(x, span - 0.174, id, 2.963)
    b(x - span / 2 + 0.076, 1.633, 0.106, 0.174, 3.152, 0.227, stone)
    b(x, 2.921, 0.177, span - 0.109, 0.163, 0.089, tin)
    for (let i = 0; i < 4; i++) b(x, 2.691 + i * 0.048, 0.162, span - 0.161, 0.021, 0.047, steel)
    if (shut) {
      b(x, 0.295, 0.134, 0.121, 0.16, 0.088, black)
      b(x, 1.309, 0.152, 0.202, 0.042, 0.046, steel)
      continue
    }
    if (j % 2 === 0) {
      mesa(rubroDe[id], x, Math.min(span - 0.5, 2.28), j, 0.42, 0.66)
      if (!food) {
        for (const d of [-1, 1]) b(x + d * (span / 2 - 0.188), 2.355, 0.26, 0.042, 0.054, 0.488, steel)
      }
    }
    if (genero && !(j === 1 && taller)) enPercha(genero, rubroDe[id], x - span / 2 + 0.2, x + span / 2 - 0.2, 2.35, 0.48, w.seed + j)
    if (j === 1 && taller) {
      b(x, 0.199, 0.266, 2.381, 0.131, 0.476, 0x806f5f)
      b(x, 1.42, 0.111, 1.922, 2.6, 0.101, 0x252132)
      for (const l of [-1, 1]) {
        // Hoja con zócalo de tablero, vidrio esmerilado y tirador.
        const t = x + l * 0.47
        for (const o of [-1, 1]) b(t + o * 0.4, 1.42, 0.185, 0.11, 2.36, 0.05, MADERA | 0x7a4a2e)
        for (const [y, alto] of [[0.42, 0.2], [1.12, 0.12], [2.52, 0.16]]) b(t, y, 0.185, 0.72, alto, 0.05, MADERA | 0x7a4a2e)
        b(t, 0.79, 0.172, 0.7, 0.56, 0.03, MADERA | 0x693c25)
        b(t, 0.79, 0.194, 0.5, 0.36, 0.02, MADERA | 0x83502f)
        b(t, 1.8, 0.168, 0.7, 1.28, 0.02, 0x51666b)
        for (const o of [-0.17, 0.17]) b(t + o, 1.8, 0.186, 0.025, 1.28, 0.02, HIERRO | 0x33363a)
        b(x + l * 0.09, 1.25, 0.225, 0.03, 0.3, 0.035, 0xb99548)
      }
      b(x, 2.637, 0.18, 1.93, 0.142, 0.174, steel)
      for (let i = 0; i < 4; i++)
        b(x, 0.248 + i * 0.067, 0.176, 1.92, 0.068, 0.27 - 0.061 * i, 0xa39078)
    }
    awning(
      x,
      span - 0.086,
      [0x902f49, 0x395876, 0xc48748, 0xefe1c7, 0x865664, 0x2f6866, 0xad2e35][(w.seed + j) % 7],
      0.927 + 0.362 * ((Math.sin(w.seed * 1.7 + j * 2.3) + 1) / 2),
    )
    lamps(x, 3.87, 0.749)
  }
  const sign = (id, x, width) => {
    b(x, 3.512, 0.139, width + 0.072, 0.731, 0.312, steel)
    surface(id, x, 3.17, 0.304, width, 0.681)
  }
  if (k === 'especias') sign(FRANJA + 1, 0.087, 4.027)
  if (taller && along) sign(FRANJA, -S + 3.301, 5.748)
  if (taller && !along && dist > 19) sign(FRANJA + 2, -0.52, 4.36)
  if (k === 'longitudinal' && dist < 22) sign(FRANJA + 3, 0.831, 2.78)
  for (let i = 0; i < 6; i++) {
    const start = [-S, 4.044 + i * 0.05, 0.447]
    const mid = [-0.61, 3.788 + i * 0.059, 0.474]
    beam(start, mid, 0.016, 0.018, 0x39302a)
    beam(mid, [S, 4.019 + i * 0.049, 0.458], 0.016, 0.018, 0x39302a)
  }
  if (taller) {
    const step = 3.005
    for (let i = 0; i < 6; i++) {
      const y = 4.02 + i * step
      surface(23, 0, y, 0.015, W, step)
      b(0, y, 0.089, W, 0.198, 0.367, stone)
      for (let j = 0; j < 4; j++) {
        const x = span * (j + 0.5) - S
        const balcony = (along && j === 2) || (!along && j === (dist > 20 ? 1 : 3))
        const d = balcony ? 0.667 : 0.188
        b(x - span * 0.5 + 0.061, y + step * 0.51, 0.099, 0.14, step, 0.271, 0x9a8475)
        b(x, y + 1.576, 0.075, span - 0.728, 1.922, 0.177, 0x554434)
        surface(20, x, y + 0.697, 0.169, span - 0.883, 1.71)
        b(x, y + 2.531, 0.157, span - 0.539, 0.107, 0.399, 0xdbba96)
        b(x, y + 0.633, d * 0.489, span - 0.386, 0.119, d * 1.474, 0xcfb292)
        b(x, y + 1.956, 0.179, span - 0.778, 0.041, 0.047, black)
        for (let l = -1; l < 2; l++)
          b(x + l * (span - 0.89) * 0.25, y + 1.542, 0.174, 0.046, 1.809, 0.049, black)
        if (balcony) {
          b(x, y + 1.621, d, span - 0.363, 0.062, 0.062, steel)
          for (let j = -5; j <= 5; j++)
            b(x + (j * (span - 0.425)) / 10, y + 1.127, d, 0.033, 0.957, 0.033, steel)
          for (const l of [-1, 1])
            b(x + (l * (span - 0.411)) / 2, y + 1.619, d * 0.5, 0.046, 0.052, d, steel)
        }
      }
    }
    b(0, h, -3.654, W, 0.205, 7.696, 0xbda992)
    b(0, h + 0.259, -0.066, W, 0.543, 0.233, 0xd6ba98)
    if (along) {
      b(0.347, h + 0.719, -4.071, 3.424, 1.582, 3.117, 0xbfb6ab)
      b(0.347, h + 1.53, -4.071, 3.686, 0.098, 3.51, 0xc0b7ae)
      b(0.354, h + 1.863, -4.072, 1.509, 0.598, 1.389, 0x595958)
    }
    return
  }
  if (k === 'longitudinal') {
    b(0, 4.442, 0.235, W, 0.644, 0.458, 0x927659)
    for (let i = 0; i < 16; i++)
      b(-S + 0.397 + 0.755 * i, 4.49, 0.484, 0.598, 0.46, 0.092, 0x54493e)
    b(0, h + 0.159, -4.08, W, 0.158, 9.583, CHAPA | 0xa29c91, -0.115)
    for (let j = 0; j < 46; j++)
      b(-S + ((j + 0.5) * W) / 46, h + 0.251, -4.08, 0.055, 0.051, 9.584, CHAPA | 0xc2bcb2, -0.115)
    b(0, 4.784, 0.704, W, 0.163, 0.184, 0x887663)
    return
  }
  const red = k === 'modas' || k === 'especias'
  b(0, 3.096, 0.056, W, 0.158, 0.397, stone)
  b(0, h - 0.34, 0.073, W, 0.153, 0.285, 0xe1d4ae)
  for (let j = 0; j < 4; j++) {
    const t = -S + ((j + 0.5) * W) / 4
    b(t, h - 0.176, 0.132, W / 4 - 0.192, 0.13, 0.129, 0x7c5c43)
  }
  if (k === 'galpon') surface(22, 0, 4.124, 0.014, W, 1.556)
  b(0, h + 0.127, -3.498, W, 0.102, 8.345, CHAPA | (red ? 0xa45035 : 0x99918a), -0.104)
  for (let j = 0; j < 36; j++)
    b(
      -S + ((j + 0.5) * W) / 36,
      h + 0.186,
      -3.498,
      0.035,
      0.04,
      8.348,
      CHAPA | (red ? 0xc7875d : 0xbeb2a3),
      -0.104,
    )
}
