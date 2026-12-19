import { rombo, cal, gris, blanco, hierro, rojo, lados, kiosco } from './octubreNortePiezas'

const guinda = 0x73342c,
  marfil = 0xe6c799,
  adoquin = 0x9e8873,
  ocre = 0x87573e
const azul = 0x28689d

function guirnalda(g, a, b, h, caida, n) {
  const { quad } = g
  const punto = (i, l = 0, t = 0) => {
    const s = i / n,
      u = 0.5 - s
    return [a[0] + s * (b[0] - a[0]), h - caida * (1 - 4 * u * u) - l, a[1] + (b[1] - a[1]) * s + t]
  }
  for (let i = 0; i < n; i++) {
    const color = [rojo, cal, 0x709aba, blanco][i % 4]
    quad(punto(i), punto(i + 1), punto(i + 1, 0.016), punto(i, 0.016), hierro)
    const f = punto(i + 0.52, 0.266 + 0.069 * Math.cos(i), 0.061 * Math.sin(i))
    quad(punto(i + 0.049), punto(i + 0.971), f, f, color)
  }
}

function rejaDalence(g, detalle, centro) {
  const { W, box, quad, panel, line } = g,
    hierroViejo = 0x513535,
    luz = 1.194
  for (const [a, b] of [
    [0, centro - luz],
    [centro + luz, W],
  ]) {
    const n = Math.round((b - a) / 3.371),
      paso = (b - a) / n
    if (!detalle) {
      box((a + b) / 2, 0.503, -0.089, b - a, 0.736, 0.241, adoquin)
      box((a + b) / 2, 0.891, -0.074, b - a, 0.117, 0.344, marfil)
      for (let j = 0; j <= n; j++) {
        const x = a + 0.123 + (b - a - 0.246) * (j / n)
        box(x, 1.372, -0.087, 0.293, 2.532, 0.364, marfil)
        box(x, 2.637, -0.083, 0.368, 0.075, 0.413, guinda)
        const ps = [
          [-1, 1],
          [1, 1],
          [1, -1],
          [-1, -1],
        ].map(([s, v]) => [x + 0.211 * s, 2.665, -0.082 + v * 0.23])
        for (let k = 0; k < 4; k++)
          quad(ps[k], ps[(k + 1) % 4], [x, 2.829, -0.084], [x, 2.829, -0.084], guinda)
      }
      for (const y of [1.057, 2.303]) box((a + b) / 2, y, -0.013, b - a, 0.041, 0.047, hierroViejo)
    } else {
      for (let j = 0; j < n; j++) {
        const x = a + paso * j
        panel(x + paso / 2, 0.495, 0.043, paso - 0.136, 0.673, 0xc4a487, 'piedra')
        for (let k = 0; k < 15; k++) {
          const p = x + 0.208 + (k * (paso - 0.407)) / 14
          panel(p, 1.714, -0.019, 0.028, 1.585, hierroViejo)
          rombo(g, p, 1.719, 0.078, 0.146, -0.012, hierroViejo)
          if (k % 2 === 0) g.ring(p, 2.208, 0.002, 0.087, 0.082, 0.017, hierroViejo, 8)
        }
        for (let k = 0; k < 5; k++) {
          const p = x + ((k + 0.492) * paso) / 5
          const off = 0.081 * Math.sin(k + j)
          line(p, 0.182, p + off, 0.524, 0.057, 0.031, 0x833d29)
          line(p + 0.272, 0.539, p + 0.327, 0.808, 0.057, 0.033, 0x833d29)
          line(x + (k * paso) / 5, 0.526, x + ((k + 1) * paso) / 5, 0.531, 0.059, 0.03, 0x833d29)
        }
      }
    }
  }
  for (const s of lados) {
    // Las hojas quedan abiertas hacia el patio.
    const x = centro + luz * s,
      t = g.plano(x - s * 0.124, -0.035, x - s * 0.656, -0.891)
    if (!detalle) {
      t.band(0.617, 0.886, 0.064, hierroViejo)
      for (const y of [1.054, 2.284]) t.band(y, 0.043, 0.066, hierroViejo)
    } else
      for (let i = 0; i < 6; i++) t.box((t.W * i) / 5, 1.244, 0.03, 0.038, 2.246, 0.05, hierroViejo)
  }
  if (detalle) {
    const a = centro + 2.387
    box(a, 1.076, 0.152, 0.183, 1.894, 0.147, gris)
    box(a, 1.416, 0.217, 0.384, 0.573, 0.246, 0xbfb4a0)
    panel(a, 1.459, 0.349, 0.278, 0.372, 0x403b33)
    panel(a, 1.544, 0.356, 0.181, 0.077, 0x709080)
    for (let k = 0; k < 9; k++)
      panel(a + ((k % 3) - 1) * 0.052, 1.467 - Math.floor(k / 3) * 0.048, 0.359, 0.031, 0.024, cal)
    box(a, 1.748, 0.244, 0.461, 0.079, 0.419, 0xcfc4b3)
  }
}

function aula(g, detalle, x, b, d, y, h) {
  const { box, panel } = g
  if (!detalle) {
    panel(x, y, d + 0.044, b + 0.068, h + 0.081, guinda)
    panel(x, y, d + 0.058, b, h, 0xd0b4a5, 'visillo')
    box(x, y - h / 2 - 0.074, d + 0.056, b + 0.123, 0.111, 0.127, guinda)
  } else {
    for (let j = -2; j <= 2; j++) panel(x + (j * b) / 5, y, d + 0.086, 0.038, h, guinda)
    for (const f of [-0.284, 0.277]) panel(x, y + h * f, d + 0.088, b, 0.041, guinda)
    g.grille(x, y, d + 0.091, b, h, 0.241, 0x6a5442)
  }
}

export function liceoDalence(g, detalle) {
  const { W, H, panel, box, label } = g
  const d = -5.28,
    centro = 7.616,
    entrada = 5.377
  if (!detalle) {
    box(W / 2, H / 2, d - 3.616, W, H, 7.231, marfil)
    box(W / 2, 0.13, d / 2, W, 0.196, -d, 0xbdb0a0)
    box(W / 2, 0.522, d + 0.057, W, 0.608, 0.147, 0x976049)
    box(W / 2, 3.561, d + 0.082, W, 0.112, 0.17, guinda)
    box(W / 2, H - 0.29, d + 0.171, W, 0.594, 0.547, marfil)
    box(entrada * 0.5, H / 2, d + 0.271, entrada, H, 0.645, 0xe3c89e)
    panel(centro, 1.701, d + 0.082, 1.578, 2.966, 0x472c24, 'porton')
    panel(centro + 0.191, 1.615, d + 0.119, 0.771, 2.764, 0x282627)
    box(centro, 0.326, d + 0.241, 1.908, 0.211, 0.397, 0xa0927a)
    box(centro + 1.228, 2.679, d + 0.165, 0.568, 0.354, 0.114, 0x405c6b)
    for (const s of lados) box(centro + s * 1.777, H / 2, d + 0.126, 0.098, H, 0.227, guinda)
  }
  aula(g, detalle, entrada * 0.493, 3.206, d + 0.561, 4.816, 2.644)
  const fin = centro + 1.778,
    paso = (W - fin) / 10
  for (let j = -1; j < 10; j++) {
    const x = j < 0 ? centro : fin + paso * (j + 0.502)
    if (!detalle) {
      box(x + paso * 0.478, H * 0.461, d + 0.137, 0.102, H * 0.918, 0.192, guinda)
      panel(x, 4.179, d + 0.058, paso * 0.829, 1.234, 0xf6cfba, 'ladrillo')
      if (j >= 0) panel(x, 1.223, d + 0.09, paso * 0.834, 0.541, 0xf4cbb4, 'ladrillo')
    }
    if (detalle) {
      const ancho = paso * 0.833
      for (let k = 0; k < 7; k++) {
        const y = 3.682 + k * 0.158
        panel(x, y, d + 0.112, ancho, 0.021, 0xe8d9c6)
        for (let i = 0; i < 7; i++)
          panel(
            x + ancho * ((i + 0.24 + 0.5 * (k % 2)) / 7 - 0.5),
            y + 0.073,
            d + 0.111,
            0.018,
            0.138,
            0xd9c3bd,
          )
      }
    }
    aula(g, detalle, x, paso * 0.819, d + 0.057, 5.531, 1.451)
    if (j >= 0) aula(g, detalle, x, paso * 0.837, d + 0.061, 2.291, 1.416)
  }
  if (detalle) {
    const a = centro + 1.752
    box(a, 5.411, d + 0.363, 3.797, 1.523, 0.121, 0x629fbc)
    panel(a, 4.793, d + 0.433, 3.784, 0.244, rojo)
    label('LICEO PANTALEÓN DALENCE', a, 5.91, d + 0.442, 3.676, 0.198, 0x234660)
    label('FUNDADO EN 1922', a, 4.796, d + 0.446, 2.09, 0.153, blanco)
    g.ring(a, 5.34, d + 0.456, 0.312, 0.348, 0.076, rojo, 10)
    label('LPD', a, 5.324, d + 0.477, 0.568, 0.187, 0x822d34)
    g.flag(a + 0.774, 5.338, d + 0.482, 0.873, 0.449, [blanco, rojo, azul])
    g.ring(a - 1.167, 5.356, d + 0.475, 0.012, 0.013, 0.317, 0xe8c687, 14)
    g.ring(a - 1.167, 5.379, d + 0.478, 0.002, 0.003, 0.229, 0xa38e74, 14)
    // Tirantes entre los postes y los edificios situados enfrente.
    for (const x of [1.105, 3.715]) {
      box(x, 2.637, 0.063, 0.034, 5.272, 0.044, hierro)
      box(x, 5.205, 0.259, 0.044, 0.044, 0.457, hierro)
    }
    guirnalda(g, [centro + 0.351, d + 0.624], [17.056, 15.866], 5.914, 0.843, 59)
    guirnalda(g, [3.715, 0.417], [9.173, 15.794], 5.215, 0.573, 42)
    guirnalda(g, [1.105, 0.153], [W * 0.659, 2.531], 5.074, 1.064, 73)
  }
  rejaDalence(g, detalle, centro)
  for (const [i, f] of [0.595, 0.673, 0.81, 0.948].entries()) {
    if (i === 0 || i === 3)
      kiosco(g, detalle, W * f, 0.413, i ? 0x22658e : ocre, i ? 0x428baf : 0x4879ab)
    else {
      const x = W * f
      if (!detalle) {
        box(x, 0.534, 0.404, 1.47, 0.814, 0.883, azul)
        box(x, 1.94, 0.495, 1.78, 0.078, 1.1, i === 1 ? blanco : azul, -0.172)
        for (const s of lados) box(x + s * 0.672, 1.417, 0.133, 0.053, 1.025, 0.061, gris)
      } else {
        panel(x, 0.589, 0.867, 1.352, 0.596, cal, 'abarrotes')
        for (let j = 0; j < 7; j++)
          box(x + (j - 3) * 0.17, 1.096, 0.459, 0.154, 0.307, 0.276, [rojo, azul, 0xf2d371][j % 3])
      }
    }
  }
}
