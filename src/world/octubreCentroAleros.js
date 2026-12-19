import { cal, hierro, lados, revestir, vidrios } from './octubreNortePiezas'
import { medidor, nogal, puerta, sillar, ventanaBaja } from './octubreSurOficios'
import { rojo, sello, tienda } from './octubreCentroPiezas'

const beige = 0xc7b395,
  hormigon = 0xab9b89,
  verde = 0x719087,
  arcilla = 0xb5694b

// El extremo de las tejas y las chapas se recortan contra el cielo
// desde los dos cruces. Sólo las primeras dos hiladas tienen relieve.
export function bocaTeja(g, detalle, a = 0, b = g.W, zinc = false) {
  const { H, quad, box } = g
  const d = zinc ? 0.837 : 0.693
  const base = H + 0.037
  const punto = (x, t, dy = 0) => [x, base + 0.41 * (d - t) + dy, t]
  if (!detalle) {
    quad(punto(a, d), punto(b, d), punto(b, -0.21), punto(a, -0.21), zinc ? 0x8d9695 : 0x8f6854)
    box((a + b) / 2, H - 0.036, d - 0.093, b - a, 0.132, 0.107, zinc ? 0x7d5c44 : 0x805a42)
    return
  }
  if (zinc) {
    for (let x = a + 0.044; x < b - 0.012; x += 0.13)
      quad(
        punto(x - 0.024, d + 0.019),
        punto(x + 0.019, d + 0.019, 0.037),
        punto(x + 0.017, -0.196, 0.037),
        punto(x - 0.024, -0.196),
        0xa6b5bb,
      )
    for (let x = a + 0.293; x < b - 0.052; x += 0.774)
      box(x, H - 0.115, d * 0.513, 0.113, 0.177, d * 0.875, 0x73533b)
    return
  }
  const n = Math.ceil((b - a) / 0.253)
  for (let j = 0; j < n; j++) {
    const x = a + ((b - a) * (j + 0.5)) / n,
      r = ((b - a) * 0.424) / n,
      saliente = d + 0.061 + 0.02 * Math.sin(j * 4.446)
    const puntoTeja = (i, t) =>
      punto(x + r * Math.cos((i * Math.PI) / 4), t, 0.026 + r * 0.846 * Math.sin((i * Math.PI) / 4))
    const c = [0xba7c5b, 0xc69675, 0xab7252, 0xc78a6c, 0xb58c72][j % 5]
    for (let i = 0; i < 4; i++)
      quad(
        puntoTeja(i, saliente),
        puntoTeja(i + 1, saliente),
        puntoTeja(i + 1, -0.254),
        puntoTeja(i, -0.254),
        c,
      )
    g.arch(x, H + 0.041, saliente, r, r * 0.814, 0.018, 0xd2a689, 0x644232, 5, 0.058)
  }
}

// Dos puertas bajo chapa y el banderín perpendicular de El Diario.
// El texto se recompone juntando el inicio y el final visibles desde
// Murguía y Aldana, respectivamente.
function agenciaSeis(g, detalle) {
  const { W, H, box, panel } = g
  bocaTeja(g, detalle, 0, W, true)
  if (!detalle) {
    revestir(g, H - 0.217, 0xc8baa6, 'estuco')
    revestir(g, 0.675, 0x91836d, 'cemento', 0.134, 0.022)
    g.band(H - 0.22, 0.197, 0.277, beige)
  }
  puerta(g, detalle, W * 0.784, 1.265, 2.43, 0x8a735b, beige, 0.067)
  tienda(g, detalle, W * 0.321, 2.114, 2.512, 'libros', 0xaea695, nogal, false, 0.068)
  if (!detalle) return
  medidor(g, W * 0.639, 2.146)
  panel(W * 0.122, 1.515, 0.234, 0.451, 0.661, 0xe1cfaa, 'afiches')
  const x = W * 0.32,
    d = 1.567
  box(x, 3.478, d, 0.117, 0.66, 1.927, 0x544634)
  box(x, 3.818, 1.31, 0.065, 0.069, 2.568, hierro)
  for (const s of lados) {
    const t = g.plano(x + s * 0.065, d + s * 0.944, x + s * 0.065, d - s * 0.944)
    t.panel(0.942, 3.478, 0.011, 1.857, 0.595, 0xe6d8b7)
    sello(t, 0.48, 3.568, 0.027, 0.141, 0xe4b639)
    t.label('EL DIARIO', 0.941, 3.543, 0.044, 1.777, 0.254, 0x242726)
    t.label('Decano de la Prensa Nacional', 0.943, 3.283, 0.044, 1.668, 0.084, 0x73372a)
  }
}
function marcoObra(g, x, y, b, h, d) {
  g.panel(x, y, d, b + 0.129, h + 0.166, 0x47352d)
  g.panel(x, y, d + 0.015, b, h, 0x78695b, 'verde')
  g.frame(x, y, d + 0.089, b, h, 0x72503a, 0.043, 0.056)
}
function hiladas(g, a, b, base, d, tono) {
  const n = Math.max(1, Math.round((b - a) / 1.649))
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < n; i++)
      g.panel(
        a + ((b - a) * (i + 0.5)) / n,
        base + (k + 0.5) * 1.485,
        d,
        (b - a) / n,
        1.485,
        tono,
        'ladrillo',
      )
}
function voladizoSeis(g, detalle) {
  const { W, H, box } = g
  const a = W * 0.218,
    b = W * 0.761,
    vuelo = 1.073,
    base = 3.498,
    paso = 2.97
  // El volumen volado tiene una ventana en cada una de las dos caras
  // de retorno. Desde Murguía se ve de frente el paño norte.
  if (!detalle) {
    for (let j = 0; j < 3; j++) {
      hiladas(g, 0, W, base + (j - 1) * paso, 0.024, 0xe8cfbd)
      box(W * 0.499, base + j * paso, 0.054, W, 0.269, 0.174, hormigon)
    }
    box((a + b) / 2, base + paso, vuelo / 2, b - a, 2 * paso, vuelo, arcilla)
    for (let j = 0; j < 2; j++) hiladas(g, a, b, base + j * paso, vuelo + 0.017, 0xecd9bc)
    for (let j = 0; j <= 2; j++)
      box((a + b) / 2, base + j * paso, vuelo / 2, b - a + 0.103, 0.275, vuelo + 0.103, hormigon)
    for (const x of [a + 0.088, b - 0.088])
      box(x, base + paso, vuelo + 0.036, 0.172, 2 * paso, 0.059, 0xa18168)
    for (const x of [W * 0.017, W * 0.988])
      box(x, H * 0.487, 0.039, 0.232, H * 0.974, 0.116, hormigon)
    revestir(g, 0.667, 0x807368, 'cemento', 0.127, 0.036)
    for (const u of [0.307, 0.666]) {
      const x = W * u,
        r = W * 0.083
      g.arch(x, 2.142, 0.191, r, 0.738, 0.128, hormigon, 0x5c4338)
      for (const s of lados) box(x + s * (r + 0.07), 1.12, 0.086, 0.14, 2.027, 0.216, hormigon)
    }
    box(W * 0.439, H + 0.361, -2.947, W * 0.622, 0.737, 3.463, 0xb99573)
    box(W * 0.634, H + 0.896, -2.146, W * 0.278, 1.296, 2.973, 0x44846f)
    box(W * 0.642, H + 1.564, -2.167, W * 0.296, 0.121, 3.064, 0x285c4c)
  }
  puerta(g, detalle, W * 0.307, W * 0.162, 1.97, 0x754327, nogal, 0.036)
  tienda(g, detalle, W * 0.666, W * 0.161, 1.96, 'oficina', 0xac977d, nogal)
  ventanaBaja(g, detalle, W * 0.123, 1.571, 1.813, 1.441)
  ventanaBaja(g, detalle, W * 0.869, 1.784, 1.913, 1.295)
  for (let j = 0; j < 2; j++) {
    const y = base + paso * (j + 0.51)
    for (const s of lados) {
      const x = s === 1 ? b : a
      const t = g.plano(x, s === 1 ? vuelo : 0, x, s === 1 ? 0 : vuelo)
      if (!detalle) {
        hiladas(t, 0, vuelo, base + j * paso, 0.012, 0xf1d9bf)
        marcoObra(t, vuelo * 0.498, y, 0.614, 1.62, 0.024)
        marcoObra(g, W * (s === 1 ? 0.889 : 0.102), y, 1.192, 1.427, 0.051)
      }
      if (detalle) g.panel(W * (s === 1 ? 0.889 : 0.102), y, 0.153, 0.044, 1.479, nogal)
      vidrios(
        g,
        detalle,
        W * (0.49 + s * 0.131),
        y,
        W * 0.179,
        1.483,
        vuelo + 0.042,
        j ? 0xa49c88 : 0x91b3a2,
        false,
        3,
        nogal,
      )
    }
  }
  if (!detalle) return
  box(W * 0.818, H * 0.517, 0.155, 0.083, H * 1.037, 0.103, 0xa5a293)
  for (let j = 0; j < 4; j++)
    for (let k = 0; k < 2; k++)
      box(W * (0.036 + 0.296 * j) + k * 0.096, H + 0.424, -0.034, 0.031, 1.17, 0.034, 0x764334)
  for (const y of [H + 0.336, H + 0.904])
    box(W * 0.531, y, -0.05, W * 0.868, 0.037, 0.047, 0x704537)
  g.panel(W * 0.484, 2.387, 0.047, 0.853, 0.644, 0x94836f, 'afiches')
  medidor(g, W * 0.782)
}
function verdeAguaSeis(g, detalle) {
  const { H, W, panel, box } = g,
    alto = 3.968
  if (!detalle) {
    revestir(g, alto, 0xb8a995, 'estuco')
    revestir(g, 0.786, 0x958270, 'cemento', 0.138, 0.027)
    box(W / 2, (H + alto) / 2, 0.19, W, H - alto, 0.417, 0xb7bd93)
    for (const y of [4.096, 6.257, H - 0.139]) box(W / 2, y, 0.318, W, 0.117, 0.284, 0x9aa076)
    for (const a of [0.251, 0.73]) marcoObra(g, W * a, 5.201, W * 0.296, 1.38, 0.419)
    panel(W * 0.374, 1.504, 0.049, W * 0.497, 2.752, 0x73614f, 'cortinaMetal')
  } else {
    for (const a of [0.251, 0.73]) {
      panel(W * a, 5.212, 0.497, 0.061, 1.448, hierro)
      g.frame(W * a, 5.206, 0.506, W * 0.319, 1.511, verde, 0.077, 0.129)
    }
    for (const x of [0.114, 0.631]) box(W * x, 1.571, 0.084, 0.082, 2.916, 0.134, 0x6d6353)
    box(W * 0.371, 2.886, 0.081, W * 0.532, 0.155, 0.184, 0x685843)
    medidor(g, W * 0.707, 1.797)
  }
  puerta(g, detalle, W * 0.843, 1.028, 2.706, 0x775b4c, beige, 0.05)
}

// Letreros de cruz superpuestos. La imagen oblicua no permite
// distinguir el nombre del establecimiento impreso sobre el superior.
function cruces(g, x) {
  const { box, plano } = g
  const d = 1.347
  for (const y of [2.734, 3.945]) box(x, y, 0.771, 0.051, 0.053, 1.574, hierro)
  g.plano(x, 0, x, d).line(0, 3.832, d, 4.743, 0.004, 0.041, hierro)
  box(x, 3.874, d, 0.129, 1.913, 0.469, 0x958f84)
  box(x, 4.225, d, 0.131, 0.478, 1.461, 0xb7ad99)
  box(x, 2.601, d + 0.074, 0.1, 0.642, 0.623, cal)
  for (const s of lados) {
    const t = plano(x + s * 0.071, d + s * 0.761, x + s * 0.071, d - s * 0.761)
    t.panel(0.761, 4.226, 0.011, 1.378, 0.415, 0x355375)
    t.panel(0.761, 3.867, 0.018, 0.403, 1.831, 0x416786)
    for (let j = 0; j < 8; j++) t.panel(0.761, 4.533 - j * 0.177, 0.025, 0.243, 0.092, rojo)
    t.panel(0.761 - s * 0.074, 2.601, 0.018, 0.171, 0.63, 0x211d1b)
    t.panel(0.761 - s * 0.074, 2.601, 0.018, 0.618, 0.146, 0x211d1b)
  }
}
function dosCrucesSeis(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    revestir(g, H - 0.086, 0xb9a58c, 'estuco')
    g.band(H - 0.089, 0.188, 0.361, 0xb69b78)
    for (let k = 0; k < 6; k++)
      panel(W * (0.046 + k * 0.178), 0.737, 0.02, W * 0.092, 0.976, 0xb8987d, 'cemento')
  }
  sillar(g, detalle, 0.571, 0x897567, 0x84725b, 2, 0.498, 0.028)
  bocaTeja(g, detalle, 0, W * 0.683, true)
  bocaTeja(g, detalle, W * 0.683)
  for (const a of [0.134, 0.571, 0.887]) {
    puerta(g, detalle, W * a, 1.241, 2.654, a < 0.2 ? 0x887561 : 0x6d5345, beige, 0.027)
    if (detalle) box(W * a, 2.883, 0.158, 1.396, 0.058, 0.274, 0x93826e)
  }
  ventanaBaja(g, detalle, W * 0.348, 1.039, 1.849, 1.269)
  if (!detalle) return
  cruces(g, W * 0.231)
  g.panel(W * 0.735, 1.611, 0.104, 0.387, 0.477, 0xab8461, 'afiches')
  medidor(g, W * 0.737, 2.216)
}
function viejaQuintaSeis(g, detalle) {
  const { H, W, box, panel } = g
  const d = W * 0.551
  bocaTeja(g, detalle, 0, d)
  bocaTeja(g, detalle, d, W, true)
  if (!detalle) {
    revestir(g, H - 0.143, 0xc4a481, 'estuco')
    revestir(g, 0.588, 0x996f56, 'cemento', 0.116, 0.019)
    g.band(H - 0.083, 0.146, 0.317, 0xb18e65)
    panel(W * 0.244, 2.813, 0.051, 1.794, 0.544, 0xdec8a6)
  }
  puerta(g, detalle, W * 0.111, 1.214, 2.525, nogal, beige, 0.031)
  puerta(g, detalle, W * 0.463, 1.311, 2.494, 0x768585, beige, 0.036)
  ventanaBaja(g, detalle, W * 0.645, 1.043, 1.957, 1.379)
  puerta(g, detalle, W * 0.856, 2.065, 2.664, 0x80624c, beige, 0.055)
  tienda(g, detalle, W * 0.275, W * 0.12, 2.469, 'abarrotes', 0xb9a480, 0x9c805c)
  if (!detalle) return
  box(W * 0.354, 2.352, 0.354, 0.054, 0.056, 0.701, hierro)
  for (const s of lados) {
    const v = g.plano(
      W * 0.354 + s * 0.015,
      0.338 + s * 0.322,
      W * 0.354 + s * 0.015,
      0.338 - s * 0.322,
    )
    v.panel(0.32, 2.144, 0.004, 0.631, 0.394, 0xd3bf46)
    v.label('VIVA', 0.317, 2.15, 0.012, 0.481, 0.158, 0x52602e)
  }
  const x = W * 0.523
  g.line(x, 1.43, x + 0.109, 2.297, 0.276, 0.033, nogal)
  g.flag(x + 0.066, 2.179, 0.293, 0.355, 0.242, [rojo, 0xe3bd38, 0x267242])
}
export const alerosCentroOctubre = {
  agenciaSeis,
  voladizoSeis,
  verdeAguaSeis,
  dosCrucesSeis,
  viejaQuintaSeis,
}
