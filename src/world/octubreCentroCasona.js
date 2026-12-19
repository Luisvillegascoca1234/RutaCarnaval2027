import { ventana } from './carpinteria'
import { cal, hierro, lados, revestir, vidrios } from './octubreNortePiezas'
import { medidor, puerta } from './octubreSurOficios'
import { cartel, negro, tienda } from './octubreCentroPiezas'

const caoba = 0x553b32,
  vino = 0x824544,
  piedra = 0x9a8c75,
  aluminio = 0x92918c,
  ocre = 0xa97151
function localEly(g, detalle) {
  const { W, box, panel, label } = g
  for (const a of [0.097, 0.215])
    tienda(g, detalle, a * W, W * 0.101, 2.687, 'cortinaMetal', 0xa45e59, vino)
  for (const a of [0.022, 0.322, 0.619]) {
    ventana(g, detalle, a * W, 1.995, 0.721, 1.679, caoba, 'visillo', 0.054, 2)
    if (detalle) g.railing(W * a, 1.14, 0.155, 0.779, 1.768, 0x7e3e3b)
  }
  tienda(g, detalle, W * 0.465, W * 0.183, 2.806, 'porton', 0xac6d6d, vino)
  tienda(g, detalle, W * 0.714, W * 0.129, 2.738, 'abarrotes', 0xe1c593, caoba)
  tienda(g, detalle, W * 0.868, W * 0.092, 2.637, 'cortinaMetal', 0xc6c7c7, aluminio)
  cartel(
    g,
    detalle,
    'TIENDA DOÑA ELY',
    W * 0.7,
    3.01,
    W * 0.192,
    0.457,
    0xb94631,
    cal,
    0.226,
    0.222,
  )
  if (!detalle) {
    panel(W * 0.963, 1.878, 0.079, W * 0.041, 1.129, 0xc4c4c2, 'cortinaMetal')
    return
  }
  const x = W * 0.595,
    d = 1.154
  box(x, 4.239, d, 0.139, 0.767, 1.862, 0x433638)
  for (const s of lados) {
    const t = g.plano(x + s * 0.078, d + s * 0.921, x + s * 0.078, d - s * 0.921)
    t.label('HUARI', 0.983, 4.406, 0.016, 1.168, 0.213, cal)
    t.label('TIENDA DOÑA ELY', 0.943, 4.012, 0.016, 1.59, 0.148, cal)
    for (const v of lados) t.line(0.197, 4.519, 0.197 + v * 0.126, 4.378, 0.015, 0.029, cal)
    for (const v of lados) t.line(0.197, 4.232, 0.197 + v * 0.126, 4.378, 0.015, 0.029, cal)
    box(x, 4.218 + s * 0.266, 0.345, 0.047, 0.043, 0.71, caoba)
  }
  medidor(g, W * 0.571, 1.763)
  label('SE ALQUILA', W * 0.096, 2.619, 0.208, 0.916, 0.149, 0xe3b551)
  for (let j = 0; j < 2; j++) box(W * 0.465, 1.589 + j * 0.287, 0.181, 0.194, 0.043, 0.051, negro)
}
function donaElySeis(g, detalle) {
  // Desde el cruce se distingue la ochava de tienda cerrada. El cartel
  // «Tienda Doña Ely» está un local más al este, por la calle Sucre.
  const { W, H, p, band, box, panel } = g,
    esquina = p.ochava,
    sucre = p.calle === 'SUCRE'
  if (!detalle) {
    revestir(g, 3.547, 0xab9787, 'piedra', 0.104, 0.02, 1.332)
    band(3.468, 0.146, 0.726, 0xf1dfc4)
    band(H - 0.205, 0.31, 0.691, 0xc78d6b)
    band(H - 0.113, 0.11, 0.732, cal)
    band(6.609, 0.069, 0.437, 0xe3d5bb)
    band(6.793, 0.045, 0.467, 0xbf9976)
  }
  const n = esquina ? 1 : sucre ? 4 : 1
  for (let j = 0; j < n; j++) {
    const b = W / n,
      x = b * (j + 0.5),
      d = sucre && j === 1 ? 0.106 : 0.392
    if (!detalle) {
      box(x, 6.857, d * 0.5 - 0.014, b, 6.594, d + 0.024, 0xe7d3ae)
      panel(x, 4.378, d + 0.014, b, 1.642, 0xe8ceab, 'estuco')
      panel(x, 3.135, 0.066, b - 0.147, 0.312, 0x6f5140, 'cristal')
    }
    for (let k = 0; k < 2; k++) {
      const y = 5.741 + k * 3.127,
        alto = k ? 1.491 : 1.457
      if (esquina) {
        vidrios(
          g,
          detalle,
          x,
          y,
          b - 0.239,
          alto,
          d + 0.026,
          k ? 0xc5cac0 : 0xd4cab8,
          true,
          4,
          0x755037,
        )
      } else
        for (let i = 0; i < 2; i++) {
          const a = x + b * (i ? 0.221 : -0.221)
          vidrios(
            g,
            detalle,
            a,
            y,
            b * 0.347,
            alto,
            d + 0.036,
            i ? 0xdad2c7 : 0xc6bdae,
            true,
            3,
            0x764634,
          )
        }
      if (!detalle) box(x, y - alto * 0.5 - 0.058, d + 0.079, b * 0.94, 0.113, 0.231, ocre)
    }
  }
  if (sucre) return localEly(g, detalle)
  if (esquina) {
    tienda(g, detalle, W * 0.481, W * 0.759, 2.662, 'cortinaMetal', 0xb2b6b9, aluminio)
    return
  }
  tienda(g, detalle, W * 0.47, W * 0.317, 2.662, 'cortinaMetal', 0xb0b3b1, aluminio)
  if (!detalle) {
    for (const a of [0.134, 0.768])
      panel(W * a, 1.798, 0.053, W * 0.154, 1.043, 0xadaeac, 'cortinaMetal')
    panel(W * 0.935, 1.635, 0.036, W * 0.12, 2.138, 0x208877)
  }
  if (detalle) {
    for (const a of [0.134, 0.768])
      g.frame(W * a, 1.798, 0.11, W * 0.153, 1.049, aluminio, 0.071, 0.102)
    box(W * 0.276, 5.155, 0.283, 0.082, 10.19, 0.286, 0x825c49)
  }
}

// Hoja de madera con montante en abanico. Se alternan portones bajos,
// ventanas pareadas y balcones de la casa de los números 1713 a 1721.
function arco(g, detalle, x, b, y, h, c, moldura, r) {
  const { arch, box, frame, panel, line } = g
  const alto = y + h
  if (!detalle) {
    arch(x, alto, 0.211, b / 2, r, 0.169, moldura, 0x302e2c, 14, 0.163)
    for (const s of lados) box(x + s * (b * 0.5 + 0.084), y + h / 2, 0.111, 0.168, h, 0.2, moldura)
    panel(x, y + h / 2, 0.059, b, h, 0x2e2826)
    box(x, y + h / 2, 0.083, b - 0.085, h - 0.085, 0.032, c)
    return
  }
  for (let i = 1; i < 8; i++) {
    const a = (i * Math.PI) / 8
    line(x, alto, x + b * 0.498 * Math.cos(a), alto + r * Math.sin(a), 0.133, 0.034, c)
  }
  const n = b > 1.7 ? 4 : 2
  for (let j = 0; j < n; j++) {
    const a = x + b * ((j + 0.5) / n - 0.5)
    panel(a - b / (2 * n) + 0.029, y + h / 2, 0.108, 0.047, h, c)
    for (let k = 0; k < 3; k++) {
      const v = y + (h * (k + 0.5)) / 3
      frame(a, v, 0.152, b / n - 0.154, h / 3 - 0.153, 0x382822, 0.024, 0.041)
      frame(a, v, 0.167, b / n - 0.216, h / 3 - 0.213, c, 0.037, 0.029)
      if (y > 3 && k > 0) panel(a, v, 0.111, b / n - 0.185, h / 3 - 0.181, 0xe6d9c2, 'visillo')
    }
  }
  box(x, y + 0.018, 0.141, b + 0.395, 0.116, 0.273, piedra)
}
function forja(g, detalle, x, b) {
  const { box, panel, line, ring } = g
  if (!detalle) {
    box(x, 4.104, 0.313, b + 0.153, 0.226, 0.729, 0xc9b89d)
    box(x, 3.929, 0.214, b - 0.137, 0.133, 0.449, 0xc9b89d)
    return
  }
  for (const s of lados) {
    box(x + s * b * 0.494, 4.741, 0.326, 0.052, 0.978, 0.639 * 0.075, hierro)
    box(x + s * b * 0.496, 5.155, 0.334, 0.045, 0.055, 0.681, caoba)
  }
  for (const y of [4.279, 5.091, 5.183]) box(x, y, 0.675, b, 0.043, 0.062, caoba)
  const n = Math.max(2, Math.round(b / 0.705))
  for (let i = 0; i < n; i++) {
    const a = x + b * ((i + 0.5) / n - 0.5)
    panel(a - b / (2 * n), 4.699, 0.674, 0.029, 0.841, hierro)
    for (const s of lados) {
      ring(a + s * 0.163, 4.688, 0.679, 0.131, 0.125, 0.021, hierro, 12)
      line(a, 4.292, a + s * 0.208, 4.568, 0.684, 0.024, hierro)
      line(a, 5.086, a + s * 0.208, 4.811, 0.684, 0.024, hierro)
    }
  }
}
function casona1713Seis(g, detalle) {
  const { W, H, band, panel, box } = g
  if (!detalle) {
    band(0.441, 0.638, 0.044, 0x766154)
    band(3.993, 0.198, 0.146, 0xdbcdb8)
    band(4.217, 0.092, 0.153, 0xe5d7c1)
    band(H - 0.176, 0.165, 0.581, 0x463126)
    band(H - 0.319, 0.118, 0.453, 0xcebca2)
    revestir(g, 3.941, 0xedece7, 'estuco', 0.739, 0.019, 3.572)
  }
  for (const [i, a] of [0.078, 0.427, 0.873].entries()) {
    const x = W * a,
      b = i ? 2.511 : 2.314
    const c = i ? piedra : 0x17886e
    arco(g, detalle, x, b, 0.207, 2.578, caoba, c, 0.543)
    if (!detalle) {
      for (const s of lados) box(x + s * (b * 0.5 + 0.091), 2.811, 0.196, 0.334, 0.123, 0.297, c)
    } else if (i) {
      for (let j = 1; j < 8; j++) {
        const t = (Math.PI * j) / 8
        box(
          x + (b * 0.5 + 0.088) * Math.cos(t),
          2.781 + 0.643 * Math.sin(t),
          0.209,
          0.134,
          0.166,
          0.075,
          c,
        )
      }
      g.ring(x - 0.105, 1.592, 0.212, 0.054, 0.085, 0.023, 0xc09e59)
    }
  }
  for (const f of [0.207, 0.291, 0.585, 0.68]) {
    const x = W * f
    arco(g, detalle, x, 1.249, 0.887, 1.895, caoba, cal, 0.578)
    if (detalle) g.railing(x, 0.927, 0.196, 1.247, 0.658, caoba, true)
  }
  for (const u of [0.075, 0.244, 0.427, 0.628, 0.866]) {
    const x = W * u
    arco(g, detalle, x, 1.241, 4.246, 1.873, caoba, 0xe5d8be, 0.333)
    forja(g, detalle, x, 1.954)
  }
  if (detalle) {
    for (const f of [0.162, 0.512, 0.769]) box(W * f, 5.981, 0.144, 0.087, 4.081, 0.087, 0x694434)
    panel(W * 0.152, 2.572, 0.14, 0.574, 0.731, 0x217e65)
    for (let j = 0; j < 6; j++)
      g.line(
        W * 0.152,
        2.606,
        W * 0.152 + 0.226 * Math.sin((j * Math.PI) / 3),
        2.606 + 0.284 * Math.cos((j * Math.PI) / 3),
        0.173,
        0.029,
        0xebbd42,
      )
    for (let x = 0.274; x < W; x += 0.654) panel(x, 0.455, 0.065, 0.016, 0.597, 0xcdc2b0)
  }
}

function mensulasSeis(g, detalle) {
  const { W, H, box, band, panel } = g
  if (!detalle) {
    band(0.532, 0.833, 0.052, 0xe6dad0)
    band(3.418, 0.107, 0.153, caoba)
    band(4.615, 0.108, 0.251, 0x8e785e)
    band(4.711, 0.129, 0.315, caoba)
    band(H - 0.111, 0.129, 0.199, piedra)
    revestir(g, 4.611, 0xc1ad90, 'estuco', 3.491, 0.036, 2.937)
    for (let m = 0; m < 3; m++)
      for (const s of lados) {
        const a = (W * (m + 0.5)) / 3 + s * 0.236
        box(a, 4.008, 0.082, 0.112, 0.889, 0.135, caoba)
        box(a, 4.426, 0.123, 0.184, 0.217, 0.224, 0x90765b)
        box(a, 4.265, 0.132, 0.144, 0.062, 0.183, caoba)
      }
    for (let x = 0.211; x < W; x += 0.489) box(x, 4.516, 0.163, 0.132, 0.143, 0.195, 0x755d48)
  }
  for (const [i, a] of [0.103, 0.317, 0.578, 0.858].entries()) {
    const x = a * W
    if (i < 2)
      puerta(g, detalle, x, i ? 1.288 : 2.157, 2.783, i ? caoba : 0x594335, 0xe5d9ca, 0.065)
    else ventana(g, detalle, x, 1.963, 1.208, 1.881, caoba, 'madera', 0.071, 2)
    if (!detalle) box(x, 3.176, 0.133, 0.098, 0.443, 0.185, caoba)
  }
  if (detalle) {
    medidor(g, W * 0.221)
    panel(W * 0.448, 2.107, 0.047, 0.394, 0.658, cal)
    g.label('GRAN', W * 0.448, 2.294, 0.065, 0.296, 0.083, hierro)
    g.label('MARIACHI', W * 0.448, 2.204, 0.065, 0.339, 0.073, hierro)
    for (let k = 0; k < 6; k++) panel(W * 0.448, 2.095 - k * 0.047, 0.061, 0.285, 0.009, hierro)
  }
}
function azulejosSeis(g, detalle) {
  const { W, H, band, panel, p, box } = g
  if (!detalle) {
    band(0.484, 0.728, 0.055, 0xa68d71)
    revestir(g, Math.min(4.579, H - 0.187), 0xd9d7ce, 'baldosa', 0.773, 0.035, 1.348)
    band(H - 0.18, 0.174, 0.242, 0xd9cbb5)
    band(H - 0.092, 0.072, 0.331, ocre)
  }
  if (p.patio) {
    puerta(g, detalle, W / 2, W * 0.622, 2.857, 0xe6e4de, 0xccc7bb, 0.113)
    if (!detalle) {
      box(W * 0.432, H + 0.843, -4.59, W, 4.423, 4.781, 0xe8ceb2)
      box(W * 0.483, H + 3.108, -4.561, W, 0.124, 4.963, piedra)
      panel(W * 0.452, H + 1.647, -2.159, W * 0.499, 1.296, 0xdacebd, 'visillo')
    } else medidor(g, W * 0.913)
    return
  }
  puerta(g, detalle, W * 0.208, W * 0.219, 2.711, 0xe1ded5, 0xcac3b6, 0.045)
  tienda(g, detalle, W * 0.713, W * 0.408, 2.674, 'cortinaMetal', 0xe3ddd4, 0xb7ab94)
  for (const [x, b] of [
    [0.218, 0.232],
    [0.706, 0.397],
  ]) {
    ventana(g, detalle, W * x, 5.718, W * b, 1.488, cal, 'visillo', 0.068, 3)
    if (detalle) g.frame(W * x, 5.718, 0.169, W * b, 1.489, cal, 0.071, 0.114)
  }
  ventana(g, detalle, W * 0.615, 8.661, W * 0.382, 1.295, cal, 'visillo', 0.077, 3)
  if (detalle) box(W * 0.33, 4.064, 0.149, 0.077, 7.899, 0.093, 0x897e66)
}
export const casonasCentroOctubre = { donaElySeis, casona1713Seis, mensulasSeis, azulejosSeis }
