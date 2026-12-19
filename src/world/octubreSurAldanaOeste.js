import { vano, garabato } from './potosiNorteCasas'
import { cal, blanco, pino, hierro, lados, vidrios, revestir, rombo } from './octubreNortePiezas'
import { humo, puerta, medidor, ventanaBaja } from './octubreSurOficios'

// Lado de la acera oeste. Aquí se alternan edificios nuevos, tapias
// de adobe de una planta y una obra abierta de cinco niveles.
function broncePotosiSur(g, detalle) {
  const { W, H, box, panel } = g,
    rojo = 0x994c3d,
    ocre = 0xc17e48
  if (!detalle) {
    panel(W / 2, 1.74, 0.017, W, 3.302, 0xc78e5e, 'cemento')
    box(0.214 * W, 9.983, -2.461, 0.424 * W, 12.656, 5.947, 0xe8ccb0)
    box(0.311 * W, 9.817, 0.352, 0.227 * W, 13.268, 0.772, ocre)
    box(0.712 * W, 8.542, 0.123, 0.573 * W, 10.506, 0.274, 0xe2c19e)
    box(0.946 * W, 8.489, 0.168, 0.108 * W, 10.493, 0.381, ocre)
    box(0.585 * W, 8.472, 0.462, 0.321 * W, 10.337, 0.519, 0xe1c3a5)
    box(0.214 * W, 16.581, -2.342, 0.441 * W, 0.217, 6.417, 0xeab882)
    box(0.585 * W, H - 0.743, 0.513, 0.351 * W, 0.907, 0.854, 0xe6c8aa)
    box(0.585 * W, H - 0.233, 0.512, 0.356 * W, 0.146, 1.037, rojo)
    for (let x of [0.063, 0.764, 0.946]) box(x * W, 1.792, 0.057, 0.311, 3.378, 0.137, 0xdfc5a1)
  }
  // Los dos primeros pisos tienen lunas espejadas. En la parte superior
  // las cortinas son rojizas detrás de las mismas carpinterías.
  for (let i = 0; i < 4; i++) {
    const y = 5.596 + i * 3.103
    for (let [t, b, d, n] of [
      [0.094, 0.18, 0.565, 5],
      [0.318, 0.132, 0.766, 4],
      [0.582, 0.31, 0.761, 8],
      [0.857, 0.072, 0.322, 2],
    ]) {
      if (i === 3 && t > 0.42) continue
      const x = W * t,
        m = W * b,
        h = i === 3 ? 1.237 : 1.665
      vidrios(g, detalle, x, y, m, h, d, i < 1 ? 0xa9baba : 0x8498a6, i > 1, n, 0x593a38)
      if (!detalle) box(x, y - h / 2 - 0.061, d + 0.042, m + 0.186, 0.114, 0.167, rojo)
    }
    if (i === 3) continue
    if (!detalle) {
      const x = 0.781 * W
      panel(x, y + 0.324, 0.312, 0.069 * W, 0.49, 0x84969a, 'espejo')
      box(x, y + 0.019, 0.319, 0.069 * W, 0.098, 0.156, rojo)
      for (let [x, b, d] of [
        [0.094, 0.19, 0.559],
        [0.318, 0.232, 0.768],
        [0.583, 0.324, 0.736],
        [0.82, 0.145, 0.271],
      ]) {
        panel(x * W, y - 1.26, d + 0.012, b * W, 0.047, rojo)
      }
    }
    const lateral = g.plano(0.747 * W, 0.728, 0.747 * W, 0.238)
    vidrios(lateral, detalle, 0.248, y, 0.47, 1.677, 0.027, 0xb3bac3, i > 1, 1)
  }
  for (let [x, b] of [
    [0.122, 0.186],
    [0.343, 0.173],
    [0.615, 0.276],
    [0.842, 0.113],
  ]) {
    vidrios(g, detalle, x * W, 1.793, b * W, 2.815, 0.083, 0x90968b, false, 5, 0x827564)
  }
  if (detalle) {
    for (let i = 0; i < 6; i++) {
      const x = (0.082 + i * 0.163) * W
      g.railing(x, 0.124, 0.517, W * 0.162, 2.113, 0xc5c1ab)
      box(i * 0.163 * W + 0.027, 1.264, 0.521, 0.067, 2.301, 0.082, 0xd1ceba)
    }
    for (let x of [0.333, 0.679]) {
      box(x * W, 2.71, 0.542, 0.113, 0.124, 0.272, hierro)
      box(x * W, 2.65, 0.737, 0.166, 0.163, 0.367, 0xe1dcca, -0.413)
    }
  }
}

function rombosPotosiSur(g, detalle) {
  const { W, H, box, band, panel, line } = g
  if (!detalle) {
    band(H - 0.067, 0.168, 0.22, 0x87422c)
    panel(W / 2, 2.41, 0.021, W, 4.821, 0xb46854, 'cemento')
    box(W - 0.314, H / 2, 0.026, 0.559, H, 0.079, 0x854235)
    revestir(g, 0.481, 0x9e896f)
  } else {
    const a = 0.404
    for (let i = 0; i < 10; i++) {
      const y = 0.82 + i * a
      for (let t = 0.414 + (i % 2) * a; t < W - 0.678; t += 2 * a) {
        if (y < 2.68 && (t < W * 0.43 || Math.abs(t - W * 0.689) < 0.99)) continue
        const da = Math.abs(t - W * 0.256) + Math.abs(y - 4.156)
        const db = Math.abs(t - W * 0.636) + Math.abs(y - 3.897)
        const claro = da < 1.187 || db < 0.732 || (i === 5 && t > 0.336 * W && t < 0.546 * W)
        const c = claro ? (g.r() < 0.5 ? 0xa5ada1 : 0xc8bbaa) : g.r() < 0.5 ? 0xa66353 : 0xad6855
        rombo(g, t, y, 0.791, 0.791, 0.032, c)
      }
    }
    for (let y of [2.751, 3.423]) {
      line(0, y, W - 0.364, y, 0.047, 0.124, 0x855749)
      for (let t = 0.126; t < W - 0.429; t += 0.256) rombo(g, t, y, 0.225, 0.12, 0.056, 0xbf9464)
    }
    medidor(g, 0.429 * W, 0.741)
  }
  puerta(g, detalle, W * 0.206, W * 0.326, 2.499, 0xa26a43, 0x985435, 0.053)
  puerta(g, detalle, W * 0.701, W * 0.193, 2.429, 0x8d5936, 0xa76550, 0.064)
}

function internetPotosiSur(g, detalle) {
  const { W, H, box, panel, label } = g
  if (!detalle) {
    revestir(g, 0.762, 0x9a8471)
    g.band(H - 0.129, 0.139, 0.189, 0xc19375)
    panel(W * 0.485, 1.315, 0.041, 1.286, 2.419, 0x392d29)
    panel(W * 0.47, 1.286, 0.066, 0.878, 2.196, 0x8a8376, 'oficina')
    box(W * 0.673, 2.847, 0.216, 0.311, 1.46, 0.475, 0x28393f)
  } else {
    const x = W * 0.669
    for (let [t, j] of [
      ['INTERNET', 0.061],
      ['JUEGOS', -0.067],
    ]) {
      for (let i = 0; i < t.length; i++)
        label(t[i], x + j, 3.443 - i * 0.159, 0.473, 0.106, 0.134, j > 0 ? blanco : 0x27aa78)
    }
    medidor(g, x, 1.813)
    medidor(g, x, 1.314)
    panel(W * 0.537, 1.733, 0.106, 0.473, 0.584, cal, 'afiches')
    for (let i = 0; i < 4; i++)
      box(W * 0.353 + i * 0.032, 1.348, 0.111, 0.022, 2.551, 0.081, hierro)
  }
  vano(g, detalle, 0.853 * W, 0.786, 2.433, 0x835448, 'metal', 0x8f4348)
}

function revoquePotosiSur(g, detalle) {
  const { W, H, band, panel } = g
  if (!detalle) {
    revestir(g, 0.651, 0xa59680)
    panel(0.523 * W, 2.701, 0.011, 0.947 * W, 4.021, 0xe7dcca, 'estuco')
    band(H - 0.134, 0.116, 0.223, 0xd8c6b0)
  } else {
    garabato(g, W * 0.279, 0.421 * W, 1.277, 0x343231)
    garabato(g, W * 0.292, 0.407 * W, 0.97, 0x556f62)
    medidor(g, W * 0.609, 0.676)
    g.box(W * 0.359, 2.75, 0.071, 0.027, 4.497, 0.032, 0x6d5c49)
  }
  puerta(g, detalle, W * 0.164, 1.242, 2.787, pino, 0xbb9b7d, 0.054)
  puerta(g, detalle, W * 0.509, 1.452, 2.776, 0x845031, 0xd9cbb6, 0.046)
  ventanaBaja(g, detalle, 0.747 * W, 1.625, 2.051, 1.525, 0x79543a)
}

function muroPintadoSur(g, detalle) {
  const { W, H, band, panel, arch, label, line } = g
  if (!detalle) {
    for (let i = 0; i < 3; i++)
      panel(((i + 0.5) * W) / 3, H / 2, 0.013, W / 3, H, 0xb8917d, 'estuco')
    revestir(g, 0.659, 0x928472, 'piedra', 0.125, 0.023)
    band(H - 0.123, 0.137, 0.193, 0xa68063)
    arch(0.326 * W, 2.618, 0.076, 0.686, 0.139, 0.054, 0x7d6552, 0x4b4c49, 8, 0.037)
    panel(0.326 * W, 1.379, 0.062, 1.355, 2.521, 0x5e6461, 'metal')
    panel(0.557 * W, H - 0.396, 0.016, 0.857 * W, 0.608, 0xa88d72, 'cemento')
  } else {
    for (let i of [-4, -3, -2, -1, 0, 1, 2, 3, 4])
      panel(0.326 * W + i * 0.133, 1.371, 0.074, 0.017, 2.48, 0x464748)
    label('MNR', W * 0.483, 2.265, 0.033, 1.421, 0.667, 0x413736)
    label('2002', W * 0.751, 2.271, 0.034, 1.513, 0.689, 0x3a322b)
    for (let j = 0; j < 5; j++)
      line(0.572 * W + 0.119 * j, 1.857, 0.577 * W + 0.12 * j, 2.603, 0.027, 0.071, 0x9a5541)
    garabato(g, 0.697, 0.216 * W, 2.161, 0x446249)
    garabato(g, W * 0.849, 0.993 * W, 0.961, 0x633e34)
    medidor(g, 0.218 * W, 1.521)
    for (let i = 0; i < 3; i++) {
      const x = W * (0.291 + 0.217 * i)
      for (let j = 0; j < 13; j++) {
        const y = 0.74 + j * 0.286
        line(x + 0.053 * (j % 2), y, x + 0.053 * ((j + 1) % 2), y + 0.287, 0.021, 0.018, 0x7d6856)
      }
    }
  }
  puerta(g, detalle, 0.081 * W, 1.021, 2.841, 0x8b4839, 0xc6ac88, 0.14)
  ventanaBaja(g, detalle, W * 0.925, W * 0.117, 2.104, 1.224, humo)
}

// Los vanos de la obra se dejan abiertos. Las vigas que se ven desde
// abajo continúan hasta los tabiques interiores. El último forjado
// mantiene los listones y puntales de madera sobre la estructura.
function obraPotosiSur(g, detalle) {
  const { W, H, box, panel, plano } = g
  const viga = 0x9d9080,
    zeta = 0x694836
  const ladrillo = (fachada, a, b, y, h, d) => {
    if (!detalle) {
      fachada.box((a + b) / 2, y + h / 2, d - 0.083, b - a, h, 0.166, 0xb9654d)
      return
    }
    const m = Math.ceil((b - a) / 2.21),
      n = Math.ceil(h / 2.67)
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        fachada.panel(
          a + ((b - a) * (i + 0.5)) / m,
          y + (h * (j + 0.5)) / n,
          d + 0.007,
          (b - a) / m,
          h / n,
          0xe5c3ab,
          'ladrillo',
        )
      }
  }
  if (!detalle) {
    box(W / 2, H / 2, -7.082, W, H, 0.276, 0x893f31)
    for (const t of [0.038, 0.594, 0.95]) {
      box(t * W, H / 2, -0.718, 0.257, H, 0.291, viga)
      box(t * W, H / 2, -4.338, 0.292, H, 0.258, 0x796b5f)
    }
    for (let i = 0; i < 6; i++) {
      const x = ((i + 0.5) * W) / 6
      const h = 2.423 + (i % 3) * 0.055
      panel(x, 0.116 + h / 2, 0.096, W / 6, h, 0xb7bcc3, 'cortinaMetal')
    }
  } else {
    for (let i = 0; i < 11; i++) {
      const x = (W * (i + 0.5)) / 11
      const f = 0.164 + g.r() * 0.573
      panel(x, 1.142 + f, 0.118, 0.628, 0.586, 0xb0acc7, 'afiches')
      panel(x, 0.451 + f, 0.119, 0.677, 0.572, 0x96a2b9, 'afiches')
      for (let j = 0; j < 5; j++) panel(x - 0.319 + j * 0.148, 1.355, 0.136, 0.024, 2.476, 0x8c9397)
    }
  }
  for (const s of lados) {
    const x = W * (s < 0 ? 0 : 1)
    const cara = plano(x, -3.429 + s * 3.586, x, -3.429 - s * 3.586)
    ladrillo(cara, 0, 7.169, 0.143, H - 0.346, 0)
    if (!detalle) for (const d of [-0.113, -3.112, -6.914]) box(x, H / 2, d, 0.108, H, 0.202, viga)
  }
  for (let i = 0; i < 5; i++) {
    const y = 3.394 + i * 3.115
    const x0 = 0.54 * W
    if (!detalle) {
      box(W / 2, y, -3.45, W + 0.123, 0.236, 7.282, viga)
      box(W / 2, y - 0.161, 0.095, W, 0.437, 0.276, viga)
      box(x0, y - 0.109, 0.226, W * 0.188, 0.383, 0.474, 0xb0a090)
      box(W * 0.762, y - 1.317, -5.341, 0.147, 2.637, 3.147, 0x80442e)
      box(W * 0.294, y - 1.317, -5.627, 0.192, 2.639, 2.926, 0x8e4837)
      for (let d of [-6.876, -3.114]) box(W / 2, y - 0.211, d, W, 0.306, 0.287, 0x857263)
    }
    if (detalle)
      for (let k = 0; k < 17; k++)
        box(((k + 0.5) * W) / 17, y - 0.139, -3.295, 0.097, 0.068, 6.812, 0x998572)
    if (i === 4) break
    const lo = y + 0.115,
      alto = 2.709
    if (i < 3) {
      ladrillo(g, 0, 0.147 * W, lo, alto, 0.148)
      ladrillo(g, 0.91 * W, W, lo, alto, 0.149)
      ladrillo(g, 0.147 * W, 0.485 * W, lo, 0.922, 0.137)
      ladrillo(g, 0.653 * W, 0.91 * W, lo, 0.693, 0.134)
      ladrillo(g, 0.485 * W, 0.653 * W, lo, 0.168, 0.219)
      if (!detalle) box(W * 0.597, y + 1.584, -0.078, 0.371, 2.951, 0.321, viga)
    } else {
      for (let j = 0; j < 15; j++) {
        const x = ((j + 0.5) * W) / 15
        if (!detalle) box(x, y + 1.439, 0.259, 0.089, 2.859, 0.099, zeta)
        else g.line(x - 0.426, y + 0.146, x + 0.309, y + 2.82, 0.275, 0.049, 0x955d33)
      }
      if (!detalle)
        for (let j = 0; j < 3; j++)
          box(
            W / 2,
            y + 2.832 - 0.145 * j,
            0.257,
            W + 0.152,
            0.147,
            0.244,
            j % 2 ? 0x7c5134 : 0xb3805d,
          )
    }
  }
}

export const potosiAldanaOeste = {
  obraPotosiSur,
  broncePotosiSur,
  rombosPotosiSur,
  internetPotosiSur,
  revoquePotosiSur,
  muroPintadoSur,
}
