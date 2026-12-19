import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import {
  cal,
  blanco,
  gris,
  hierro,
  oscuro,
  lados,
  rombo,
  revestir,
  puertaVieja,
} from './octubreNortePiezas'

const azul = 0x29416d,
  bordo = 0xa16249,
  petroleo = 0x557381
const granito = 0xc69d72,
  metal = 0xcdc6ae,
  cielo = 0x88b2ff

// El ochavado de vidrio azul tiene una segunda piel volada entre el
// segundo y el cuarto piso. Las ventanas laterales son de lamas.
function pañoAzul(g, detalle, x, y, d, b, h, n, m) {
  const { panel } = g
  if (!detalle) {
    panel(x, y, d, b, h, cielo, 'espejo')
    return
  }
  for (let i = 0; i <= n; i++) panel(x + b * (i / n - 0.5), y, d + 0.013, 0.021, h, azul)
  for (let i = 0; i <= m; i++) panel(x, y + h * (i / m - 0.5), d + 0.016, b, 0.026, azul)
}

function lamas(g, detalle, x, y, d, b, h, corta) {
  const { panel, box } = g,
    n = corta ? 2 : 4
  if (!detalle) {
    panel(x, y, d, b + 0.143, h + 0.137, 0x704939)
    panel(x, y, d + 0.021, b, h, cielo, 'espejo')
    box(x, y - h / 2 - 0.057, d + 0.016, b + 0.198, 0.134, 0.267, metal)
    return
  }
  for (let j = 0; j <= n; j++) panel(x + (j / n - 0.5) * b, y, d + 0.041, 0.055, h, metal)
  for (let j = 0; j <= (corta ? 2 : 5); j++) {
    const a = y + h * (j / (corta ? 2 : 5) - 0.5)
    for (const s of lados)
      if (!corta || s > 0) panel(x + s * b * (0.5 - 0.5 / n), a, d + 0.046, b / n, 0.049, metal)
  }
}

function fajaDePiedra(g, detalle, x, y, d, b) {
  if (!detalle) {
    g.panel(x, y, d, b, 0.423, petroleo)
    g.panel(x, y, d, b - 0.179, 0.604, petroleo)
    g.panel(x, y, d + 0.018, b - 0.294, 0.146, 0x7d8867)
  } else for (const s of lados) g.panel(x + s * b * 0.298, y, d + 0.037, 0.112, 0.086, 0xabb494)
}

// Banda continua de azulejo crema y azul en los tres frentes.
function plantaEspejo(g, detalle) {
  const { W, p, box, panel, band } = g
  if (!detalle) {
    revestir(g, 3.797, 0xf5ddc3, 'azulejos', 0.122, 0.021, 2.12)
    for (const y of [0.219, 1.012]) band(y, 0.228, 0.034, petroleo)
    band(2.867, 0.078, 0.038, bordo)
  }
  if (p.ochava) {
    if (!detalle) {
      panel(W / 2, 1.606, 0.057, W * 0.679, 2.946, 0x272522)
      panel(W / 2, 2.946, 0.087, W * 0.674, 0.38, 0x825488)
      panel(W * 0.431, 1.397, 0.091, W * 0.446, 1.849, 0x675957, 'abarrotes')
      panel(W * 0.141, 1.644, 0.076, 0.638, 1.338, cal, 'afiches')
      for (const s of lados) box(W / 2 + s * W * 0.34, 1.604, 0.081, 0.084, 2.948, 0.113, 0x815d4c)
      return
    }
    for (let j = 0; j < 8; j++) {
      const x = W * (0.208 + 0.083 * j)
      g.ring(x, 2.987, 0.096, 0.067, 0.078, 0.095, j % 2 ? 0xc7d47f : 0xaa6785)
    }
    for (let j = 0; j < 2; j++)
      g.ring(
        W * 0.092,
        3.094,
        0.068 + j * 0.009,
        0.041,
        0.051,
        j ? 0.092 : 0.219,
        j ? azul : 0x24448d,
      )
    g.label('tigo', W * 0.092, 3.09, 0.114, 0.409, 0.161, blanco)
  } else if (p.calle === '6 DE OCTUBRE') {
    if (!detalle) panel(W / 2, 1.911, 0.062, W * 0.714, 1.723, cal, 'verde')
    else {
      rejas(g, W / 2, 1.911, 0.155, W * 0.731, 1.786, oscuro)
      g.frame(W / 2, 1.911, 0.19, W * 0.731, 1.786, oscuro)
      box(W * 0.232, 3.614, 0.84, 0.194, 0.838, 1.639, 0xecdcb7)
      for (const s of lados)
        g.label(
          'INTERNET',
          W * 0.232 + s * 0.103,
          3.691,
          0.84,
          1.392,
          0.243,
          0x754933,
          (-s * Math.PI) / 2,
        )
      // Teléfono público entre el escaparate y la puerta de la esquina.
      box(W * 0.272, 1.006, 0.532, 0.621, 1.774, 0.623, 0xba5161)
      panel(W * 0.272, 1.359, 0.862, 0.553, 0.781, 0xb0867e, 'afiches')
      panel(W * 0.272, 0.517, 0.86, 0.459, 0.437, 0xe2969c)
      box(W * 0.272, 1.973, 0.577, 0.671, 0.159, 0.716, 0x914648)
    }
  } else if (g.H > 15) {
    for (const j of [0, 1, 2]) {
      const x = W * (0.196 + j * 0.291)
      if (!detalle) {
        panel(x, 1.951, 0.058, W * 0.257, 1.778, 0x3a5646)
        panel(x, 1.957, 0.066, W * 0.253, 1.772, 0xb19384, 'verde')
        for (const s of lados) panel(x + s * W * 0.13, 1.978, 0.046, 0.187, 1.877, petroleo)
      } else rejas(g, x, 1.951, 0.165, W * 0.257, 1.781, oscuro)
    }
  } else {
    puertaVieja(g, detalle, W * 0.367, W * 0.53, 3.141, 0x985727, 0.07, 3)
    puertaVieja(g, detalle, W * 0.815, W * 0.201, 3.141, 0x6e4634, 0.07, 3)
  }
}

function espejoSotomayorNorte(g, detalle) {
  const { W, H, p, box, panel, band } = g
  plantaEspejo(g, detalle)
  const vuelta = p.calle !== '6 DE OCTUBRE'
  if (H < 15) {
    if (!detalle) {
      box(W / 2, 8.629, 0.29, W, 10.847, 0.618, 0xabb398)
      for (let j = 0; j < 16; j++) band(3.567 + j * 0.693, 0.051, 0.647, metal)
      for (let i = 0; i < 3; i++)
        box(W * 0.198 + i * 0.202, 8.722, 0.738, 0.116, 11.373, 0.368, i % 2 ? petroleo : 0x82916f)
    }
    for (let i = 0; i < 3; i++) {
      const y = 5.426 + i * 3.263
      pañoAzul(g, detalle, W * 0.518, y, 0.698, W * 0.873, 1.715, 4, 1)
      if (!detalle) {
        box(W * 0.518, y - 0.931, 0.665, W * 0.904, 0.129, 0.189, cal)
        box(W * 0.624, y - 0.849, 0.704, W * 0.214, 0.241, 0.266, cal)
      }
    }
    return
  }
  if (p.ochava) {
    if (!detalle) {
      box(W / 2, 5.147, 0.126, W + 0.39, 3.519, 0.529, azul)
      box(W / 2, 11.874, 0.329, W + 0.694, 10.057, 1.32, azul)
      box(W / 2, 16.915, 0.477, W + 0.714, 0.83, 1.09, granito)
      box(W / 2, 17.343, 0.453, W + 0.827, 0.098, 1.206, 0x8e6c52)
    }
    pañoAzul(g, detalle, W / 2, 5.204, 0.398, W + 0.383, 3.296, 2, 1)
    pañoAzul(g, detalle, W / 2, 11.72, 1.004, W + 0.692, 9.597, 4, 7)
    if (!detalle)
      for (const s of lados) {
        const x = W / 2 + s * (W / 2 + 0.35)
        const t = g.plano(x, 0.389 + s * 0.597, x, 0.389 - s * 0.597)
        t.panel(0.597, 11.74, 0.006, 1.198, 9.592, cielo, 'espejo')
      }
    return
  }
  const n = vuelta ? 3 : 1,
    paso = W / n
  if (!detalle) {
    box(W / 2, 10.419, 0.15, W, 13.777, 0.324, granito)
    band(H, 0.107, 0.695, 0x94765c)
    for (let j = 0; j < 4; j++) band(3.547 + j * 3.257, 0.221, 0.412, petroleo)
    if (!vuelta) box(W / 2, 11.893, 0.326, W, 10.676, 0.646, granito)
    else {
      // Ático independiente que asoma sobre los dos tramos del este.
      box(W * 0.393, H + 1.218, -3.473, W * 0.759, 2.686, 5.526, granito)
      box(W * 0.393, H + 2.621, -3.564, W * 0.806, 0.169, 5.932, 0x925f47)
      lamas(g, false, W * 0.399, H + 1.219, -0.695, W * 0.617, 1.531, false)
    }
  }
  for (let j = 0; j < 4; j++) {
    const y = 5.42 + 3.252 * j,
      d = vuelta || j === 0 ? 0.421 : 0.733
    if (!detalle && !vuelta && j > 0) band(y - 1.811, 0.128, 0.697, petroleo)
    if (detalle) {
      const k = Math.round(W / 0.392)
      for (let i = 0; i < k; i++) {
        const a = (W * (i + 0.5)) / k
        for (let m = 0; m < 9; m++)
          rombo(
            g,
            a,
            y + 0.884 - m * 0.321,
            d - 0.07,
            0.15,
            0.168,
            g.r() < 0.482 ? 0xd6b186 : 0xe0bf94,
          )
      }
    }
    for (let i = 0; i < n; i++) {
      const x = paso * (i + (vuelta ? 0.394 : 0.5))
      const b = vuelta ? paso * 0.503 : W * 0.782
      lamas(g, detalle, x, y, d, b, 1.606, false)
      if (vuelta) lamas(g, detalle, paso * (i + 0.847), y + 0.349, d, paso * 0.236, 0.886, true)
      fajaDePiedra(g, detalle, x, y - 1.347, d + 0.004, b * 0.687)
      if (detalle) panel(x - b * 0.591, y - 0.341, d - 0.049, 0.029, 3.246, bordo)
      if (detalle && vuelta && i === 1 && j === 1) {
        panel(x, y, d + 0.065, 1.101, 1.141, cal)
        g.label('ARMUS', x, y, d + 0.089, 1.014, 0.22, azul)
      }
    }
  }
  if (vuelta && detalle) lamas(g, true, W * 0.399, H + 1.219, -0.695, W * 0.617, 1.531, false)
}

function odontologiaSotoNorte(g, detalle) {
  const { W, H, p, box, panel, band, label } = g
  const frente = p.calle === '6 DE OCTUBRE' && !p.ochava
  const n = p.ochava ? 1 : frente ? 3 : 6,
    b = W / n
  if (!detalle) {
    revestir(g, 1.057, gris)
    band(H - 0.149, 0.238, 0.461, 0xbead94)
    band(H - 0.049, 0.096, 0.584, 0x765449)
    if (frente) {
      box(W * 0.441, 7.934, -2.995, W * 0.713, 2, 4.445, 0xcbbeb3)
      box(W * 0.441, 8.991, -2.986, W * 0.76, 0.125, 4.744, 0x775e52)
      g.round(W * 0.574, 6.84, 9.141, 0.327, 0.037, hierro)
      g.flag(W * 0.574, 8.71, 0.326, 1.322, 0.772, [0xbb2721, 0xf5bf37, 0x1d7955])
    }
  }
  for (let i = 0; i < n; i++) {
    const x = b * (i + 0.5)
    ventana(g, detalle, x, 5.681, b * 0.728, 1.613, 0x5f4837, 'cortina', 0.086, 4)
    if (!detalle) {
      if (!p.ochava && i > 0) box(x - b / 2, 3.571, 0.046, 0.2, 6.873, 0.189, 0xac9e94)
      if (frente && i === 0) continue
      const tienda = frente && i === 1
      if (p.ochava || tienda || (frente && i === 2) || (!frente && i === 0) || i === n - 1) {
        const alta = (frente && i === 2) || (!frente && !p.ochava && i === 0)
        const a = tienda ? b * 0.966 : x,
          w = tienda ? b * 1.596 : b * 0.796
        panel(
          a,
          alta ? 2.243 : 1.576,
          0.12,
          w,
          alta ? 1.786 : 2.933,
          tienda ? 0x6a604a : 0x896d5c,
          tienda ? 'afiches' : 'cortinaMetal',
        )
      } else if (i === 2 || i === 3) panel(x, 2.503, 0.121, 1.062, 0.683, 0xbba797, 'cristal')
    }
  }
  if (detalle && frente) {
    const x = b * 1.002
    box(x, 3.786, 0.259, b * 1.659, 1.122, 0.273, 0x378978)
    panel(x + b * 0.569, 3.786, 0.409, b * 0.512, 1.117, 0x444383)
    label('Orgimar', x - b * 0.334, 3.872, 0.436, b * 0.634, 0.323, 0x153c4d)
    label('Net', x - b * 0.326, 3.518, 0.437, b * 0.337, 0.22, 0x153c4d)
    label('VIVA', x + b * 0.315, 3.841, 0.431, b * 0.723, 0.383, blanco)
    panel(x, 1.522, 0.167, b * 0.242, 2.743, oscuro)
    for (const s of lados) panel(x + s * b * 0.766, 1.174, 0.166, 0.328, 1.853, 0x54863c)
  } else if (detalle && p.ochava) {
    box(W / 2, 3.801, 0.222, W - 0.19, 1.448, 0.166, 0x216b99)
    panel(W / 2, 4.135, 0.317, W - 0.224, 0.733, cal)
    label('OdontoSalud', W / 2, 4.151, 0.342, W - 0.478, 0.341, 0x245c7b)
    label('ODONTOLOGÍA', W / 2, 3.551, 0.334, W - 0.927, 0.219, blanco)
    label('INTEGRAL', W / 2, 3.286, 0.334, W - 0.986, 0.171, blanco)
  }
}

export const sotomayorNorte = { espejoSotomayorNorte, odontologiaSotoNorte }
