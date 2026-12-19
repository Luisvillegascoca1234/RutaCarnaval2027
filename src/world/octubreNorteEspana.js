import { rejas } from './edificiosPagador'
import { cal, blanco, gris, vino, lados } from './octubreNortePiezas'

const salmon = 0xc8855b,
  crema = 0xf4e4cf,
  patio = -5.45
const amarillo = 0xe6b138,
  azul = 0x3876ad,
  verde = 0x66a753

// Las alas están separadas por el descanso de la escalera. El aula de
// cada extremo abre al patio mediante dos grupos de marcos metálicos.
function aulas(g, detalle, a, b, h, d, ala) {
  const { box, panel, quad } = g
  const W = b - a,
    x = (a + b) / 2,
    luz = (W - 0.3) / 2
  if (!detalle) {
    box(x, h / 2, d - 3.22, W, h, 6.44, crema)
    for (let i = 0; i <= 2; i++) box(a + 0.12 + i * luz, h / 2, d + 0.061, 0.221, h, 0.183, salmon)
    for (let i = 1; i <= 3; i++) box(x, (i * h) / 3 - 0.066, d + 0.039, W, 0.126, 0.183, salmon)
    box(x, h + 0.462, d - 2.86, W + 0.08, 0.162, 6.68, 0xbdb7aa, -0.139)
  }
  if (detalle) {
    const n = Math.ceil(W / 0.388),
      paso = W / n
    for (let j = 0; j < n; j++) {
      const s = a + paso * j,
        m = s + paso / 2
      quad(
        [s, h - 0.176, d + 0.45],
        [m, h - 0.33, d + 0.45],
        [m, h - 0.33, d - 0.06],
        [s, h - 0.176, d - 0.06],
        0xc0ae99,
      )
      quad(
        [s + paso, h - 0.176, d + 0.45],
        [m, h - 0.33, d + 0.45],
        [m, h - 0.33, d - 0.06],
        [s + paso, h - 0.176, d - 0.06],
        0x9d907c,
      )
    }
  }
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 3; j++) {
      const cx = a + 0.12 + (i + 0.5) * luz,
        y = ((j + 0.581) * h) / 3,
        alto = (h / 3) * 0.587
      const color = ala && !i && j === 2 ? 0xba5659 : ala && !j ? 0xb59599 : 0xf8efe1
      if (!detalle) {
        panel(cx, y, d + 0.024, luz - 0.26, alto + 0.09, 0x392e29)
        box(cx, y - alto / 2 - 0.075, d + 0.106, luz - 0.206, 0.134, 0.236, salmon)
      }
      for (const s of lados) {
        const ox = cx + s * luz * 0.237,
          fondo = d + 0.04
        const ancho = luz * 0.446,
          parte = ancho / 5
        if (!detalle) {
          panel(ox, y, fondo, ancho, alto, color, 'visillo')
          if ((s === -1 && !i && j === 1) || (!ala && i && s === 1) || (ala && !i && j === 2)) {
            panel(
              ox + parte * (((i + j) % 3) - 1),
              y,
              fondo + 0.012,
              parte - 0.032,
              alto - 0.044,
              0x423b33,
            )
          }
          box(ox - (s * ancho) / 2, y, d + 0.069, 0.177, alto + 0.106, 0.148, crema)
        } else {
          for (let k = 0; k <= 5; k++)
            panel(ox + (k - 2.5) * parte, y, fondo + 0.042, 0.036, alto, vino)
          for (const k of [-0.496, -0.296, 0.31, 0.485])
            panel(ox, y + k * alto, fondo + 0.044, ancho, 0.038, vino)
        }
      }
    }
}

// Dos toboganes en sentidos opuestos con casetas de chapa, descansillos y
// escaleras de tubos. Los planos inclinados conservan el canto al girar.
function tobogan(g, detalle, x, d, signo, tono, techo) {
  const { box, quad, line } = g
  const a = x + signo * 0.434,
    b = a + signo * 2.32
  if (!detalle) {
    for (const s of lados)
      for (const t of lados) box(x + s * 0.392, 1.288, d + t * 0.392, 0.061, 2.34, 0.061, azul)
    box(x, 1.378, d, 0.957, 0.112, 0.953, tono)
    quad(
      [a, 1.42, d - 0.345],
      [a, 1.42, d + 0.345],
      [b, 0.395, d + 0.345],
      [b, 0.395, d - 0.345],
      tono,
    )
    box(b + signo * 0.202, 0.356, d, 0.443, 0.081, 0.693, tono)
    const puntos = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([s, t]) => [x + 0.68 * s, 2.427, d + 0.706 * t])
    for (let j = 0; j < 4; j++)
      quad(puntos[j], puntos[(j + 1) % 4], [x, 2.91, d], [x, 2.91, d], techo)
  } else {
    for (const s of lados) {
      line(a, 1.494, b, 0.451, d + s * 0.35, 0.211, tono)
      line(x - 0.416 * signo, 1.43, x - signo * 1.054, 0.156, d + s * 0.326, 0.07, azul)
      box(x, 2.137, d + s * 0.41, 0.855, 0.037, 0.049, amarillo)
    }
    for (let j = 1; j <= 5; j++)
      box(x - signo * (0.415 + j * 0.104), 1.42 - j * 0.208, d, 0.064, 0.042, 0.728, amarillo)
  }
}

function portonEspana(g, detalle) {
  const { W, box, panel, quad } = g,
    paso = (W - 0.23) / 9,
    c = W / 2
  for (let i = 0; i < 10; i++) {
    const a = 0.115 + paso * i
    if (!detalle) {
      box(a, 1.536, -0.074, 0.249, 2.893, 0.298, crema)
      box(a, 2.993, -0.067, 0.337, 0.116, 0.375, 0xf8dfa6)
      box(a, 3.075, -0.067, 0.226, 0.063, 0.274, cal)
    }
    if (i === 9) continue
    if (i === 4) {
      if (!detalle)
        for (const s of lados) {
          box(c + s * paso * 0.242, 0.635, -0.044, paso * 0.473, 0.964, 0.082, 0x9c5147)
          box(c + s * paso * 0.48, 1.445, -0.038, 0.086, 2.597, 0.13, vino)
        }
      if (detalle) {
        rejas(g, c, 1.876, 0.009, paso - 0.237, 1.856, vino)
        panel(c, 1.602, 0.022, 0.073, 2.216, vino)
      }
    } else {
      const n = 10,
        dx = paso / n
      if (!detalle) {
        box(a + paso / 2, 0.256, -0.115, paso, 0.248, 0.223, 0xb99d83)
        for (let k = 0; k < n; k++) {
          const z = (t) => 0.492 + 0.138 * Math.cos((4 * Math.PI * t) / n),
            x = a + k * dx
          const y = z(k),
            Y = z(k + 1)
          quad(
            [x, 0.284, 0.016],
            [x + dx, 0.284, 0.016],
            [x + dx, Y, 0.016],
            [x, y, 0.016],
            0xd8a679,
          )
          g.line(x, y, x + dx, Y, 0.031, 0.102, blanco)
        }
      } else {
        rejas(g, a + paso / 2, 1.601, -0.024, paso - 0.201, 2.373, vino)
        for (let j = 1; j <= 2; j++)
          panel(a + paso / 2, 0.263 + 0.079 * j, 0.033, paso, 0.013, gris)
      }
    }
  }
}

export function patioEspana(g, detalle) {
  const { W, H, box, panel, label, quad } = g
  const x = W * 0.473,
    r = 1.533,
    d = patio - 1.304
  aulas(g, detalle, 0, x - r, H, patio, false)
  aulas(g, detalle, x + r, W, H - 0.594, patio, true)
  if (!detalle) {
    box(W / 2, 0.085, patio * 0.649, W, 0.184, -patio * 1.314, 0xbfb8aa)
    box(x, 4.935, d - 3.058, 3.12, 9.871, 6.111, 0xe3b28b)
    box(x, 9.972, d - 0.961, 3.218, 0.164, 2.697, 0xae6944)
    for (const y of [5.396, 8.623]) {
      panel(x, y, d + 0.05, 2.877, 1.83, 0xd0b39b, 'visillo')
      box(x, y - 1.066, d + 0.084, 3.1, 0.189, 0.249, salmon)
    }
    panel(x, 1.68, d + 0.056, 2.931, 3.075, 0xf0e0d6, 'afiches')
    box(x, 1.575, d + 0.086, 1.568, 2.899, 0.109, 0x984d41)
    box(x, 3.162, d + 0.106, 3.042, 0.465, 0.145, crema)
    for (let j = 1; j <= 3; j++)
      box(x, 0.133 + j * 0.084, d + 1.52 - j * 0.355, 2.345, 0.127, 0.375, 0xd7c5ad)
    box(W - 0.074, 1.264, patio * 0.497, 0.17, 2.494, -patio, 0xb6a691)
  } else {
    for (const y of [5.396, 8.623])
      for (let i = -3; i <= 3; i++) panel(x + i * 0.392, y, d + 0.079, 0.044, 1.825, vino)
    label('NIVEL INICIAL', x, 3.157, d + 0.202, 2.822, 0.256, 0x8b5537)
    g.frame(x, 1.576, d + 0.193, 1.522, 2.875, vino)
    for (const s of lados) {
      box(x + s * 0.269, 1.231, d + 0.181, 0.062, 0.231, 0.063, amarillo)
      g.ring(x + s * 1.182, 1.763, d + 0.173, 0.018, 0.022, 0.177, 0xce9156)
      panel(x + s * 1.182, 1.328, d + 0.165, 0.387, 0.484, s === 1 ? amarillo : azul)
    }
  }
  // Voladizo de calamina pintada a lo largo del ala sur.
  const ancho = W - (x - r),
    n = Math.ceil(ancho / 0.479)
  for (let j = 0; j < n; j++) {
    const a = x - r + (ancho * j) / n,
      b = a + ancho / n,
      m = (a + b) / 2
    if (!detalle)
      quad(
        [a, 3.779, patio - 0.093],
        [a, 3.443, patio + 1.432],
        [b, 3.443, patio + 1.432],
        [b, 3.779, patio - 0.093],
        0xc57d69,
      )
    else
      quad(
        [a, 3.424, patio + 1.43],
        [m, 3.231, patio + 1.445],
        [b, 3.424, patio + 1.43],
        [m, 3.491, patio + 1.44],
        0xcb8971,
      )
  }
  tobogan(g, detalle, 5.723, -3.014, -1, verde, amarillo)
  tobogan(g, detalle, W - 4.664, -2.472, -1, amarillo, azul)
  if (detalle) {
    for (const s of lados) {
      const a = 9.371 + s * 1.027
      box(a, 0.845, -2.448, 0.05, 1.417, 0.05, azul)
      box(a, 1.455, -2.942, 0.052, 0.052, 1.039, verde)
    }
    for (let j = 0; j < 8; j++)
      box(9.371 + (j - 3.5) * 0.249, 1.43, -2.931, 0.044, 0.04, 1.066, amarillo)
    box(9.371, 1.455, -2.448, 2.116, 0.053, 0.054, verde)
  }
  portonEspana(g, detalle)
}
