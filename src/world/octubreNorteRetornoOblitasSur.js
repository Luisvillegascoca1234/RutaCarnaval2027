import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { mensula } from './octubreNorteOblitas'
import { espigas } from './octubreNorteRetornoOblitas'
import {
  cal,
  blanco,
  gris,
  hierro,
  lados,
  puertaVieja,
  revestir,
  rombo,
} from './octubreNortePiezas'

const arenisca = 0xa8947f,
  caoba = 0x61332b,
  pardo = 0x6e4632,
  marfil = 0xf3e9cd

function rosaVasquez(g, detalle) {
  const { W, H, p, band } = g
  if (!detalle) {
    revestir(g, 1.265, 0x998d7d, 'piedra')
    band(1.247, 0.092, 0.12, gris)
    band(H - 0.798, 0.219, 0.297, 0xc3aa95)
    band(H - 0.663, 0.057, 0.369, 0xefe2d8)
    band(H - 0.068, 0.116, 0.169, arenisca)
  }
  if (p.ochava) {
    puertaVieja(g, detalle, W * 0.496, 1.655, 2.86, 0x7d5633, 0.075, 3)
    return
  }
  const n = Math.max(1, Math.floor(W / 4.744))
  for (let i = 0; i < n; i++) {
    const x = (W * (i + 0.439)) / n,
      b = 1.753
    ventana(g, detalle, x, 2.258, b, 1.47, pardo, 'visillo', 0.052, 3)
    if (detalle) {
      for (const s of lados)
        for (let j = 0; j < 5; j++) {
          const a = x + b * ((j + 0.5) / 5 - 0.5)
          g.line(a - 0.172, 2.258 + s * 0.686, a + 0.172, 2.258 - s * 0.686, 0.164, 0.037, hierro)
        }
    }
  }
}

function ladrilloVasquez(g, detalle) {
  const { W, box, panel } = g
  const ladrillo = 0xcd876a
  if (!detalle) {
    for (let j = 0; j < 4; j++) box(W / 2, 0.161 + 3.137 * j, -4.064, W, 0.224, 8.061, gris)
    for (let k = 0; k < 3; k++) {
      const x = 0.144 + (W - 0.288) * k * 0.5
      box(x, 4.834, -0.179, 0.28, 9.353, 0.266, gris)
      if (k === 1) continue
      const a = ((k + 0.5) * W) / 2,
        w = W / 2 - 0.241
      for (const s of lados)
        box(a + s * (w / 2 - 0.052), 5.881, 0.082, 0.129, 5.654, 0.26, ladrillo)
      box(a, 4.765, -7.187, w + 0.193, 9.503, 1.993, ladrillo)
      for (let j = 0; j < 3; j++) {
        panel(a, 1.839 + j * 3.12, -5.994, w, 2.812, ladrillo, 'ladrillo')
        panel(a, 1.833 + j * 3.12, -5.961, 1.577, 1.418, 0x553a2f)
      }
      for (let j = 0; j < 2; j++) {
        const y = 4.907 + 3.135 * j
        for (const s of lados) {
          const h = s < 0 ? 0.801 : 0.517
          const base = y + s * (1.46 - h / 2)
          box(a, base, -0.125, w + 0.249, h, 0.351, ladrillo)
          panel(a, base, 0.067, w + 0.251, h, ladrillo, 'ladrillo')
          const b = w * 0.188
          box(a + (s * (w - b)) / 2, y, -0.132, b, 2.896, 0.339, ladrillo)
          panel(a + (s * (w - b)) / 2, y, 0.088, b, 2.896, ladrillo, 'ladrillo')
        }
        if (k === 1 && j === 0) box(a, y - 0.711, 0.216, w * 0.765, 0.092, 0.597, gris, -0.17)
      }
    }
    for (const s of lados) {
      box(W / 2 + s * (W / 2 - 0.069), 4.862, -4.013, 0.138, 9.471, 7.947, ladrillo)
      const t = g.plano(W / 2 + (s * W) / 2, -4 + s * 3.935, W / 2 + (s * W) / 2, -4 - s * 3.935)
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 2; i++)
          t.panel(
            ((i + 0.5) * t.W) / 2,
            1.844 + j * 3.123,
            0.021,
            t.W / 2,
            2.784,
            ladrillo,
            'ladrillo',
          )
    }
  } else {
    for (let j = 0; j < 9; j++)
      box(W * (0.05 + 0.112 * j), 9.941, -0.184, 0.027, 0.867, 0.027, hierro)
    for (const y of [4.196, 7.331])
      for (let k = 0; k < 2; k++)
        for (let i = -1; i <= 1; i++)
          box((W * (k + 0.525)) / 2 + i * 0.132, y, -0.998, 0.072, 0.118, 2.333, 0x8b664c, -0.174)
  }
  for (let k = 0; k < 7; k++) {
    const w = W / 7,
      x = w * (k + 0.5),
      h = [2.481, 2.521, 2.874, 2.903, 3.127, 3.243, 2.696][k]
    if (!detalle)
      panel(
        x,
        0.132 + h / 2,
        0.106,
        w + 0.025,
        h,
        k === 2 || k === 3 ? 0xc08367 : 0xa9aaa1,
        'metal',
      )
    else
      for (let j = -3; j <= 3; j++)
        panel(x + w * 0.144 * j, 0.132 + h / 2, 0.154, 0.024, h, 0x767877)
  }
}

function dosBlancasOblitas(g, detalle) {
  const { W, H, panel, box } = g
  if (!detalle) {
    revestir(g, 0.682, 0xb57861, 'baldosa')
    box(W * 0.314, 4.507, 0.342, W * 0.628, 3.186, 0.728, cal)
    box(W * 0.809, 4.972, 0.049, W * 0.382, 2.427, 0.114, 0xebcf9c)
    box(W / 2, H - 0.091, 0.255, W + 0.151, 0.156, 1.594, cal, -0.071)
    box(W * 0.649, 3.589, 0.157, 0.093, 4.732, 0.098, 0x78594d)
  }
  for (const f of [0.325, 0.807]) {
    const b = f < 0.5 ? W * 0.341 : 1.415
    ventana(g, detalle, W * f, 2.222, b, 1.316, caoba, 'visillo', 0.069, b > 2 ? 5 : 2)
    ventana(
      g,
      detalle,
      W * f,
      4.903,
      b,
      1.357,
      caoba,
      'visillo',
      f < 0.5 ? 0.773 : 0.164,
      b > 2 ? 4 : 3,
    )
    if (detalle) {
      const n = Math.round(b / 0.402)
      for (let j = 0; j < n; j++) {
        const x = W * f + b * ((j + 0.5) / n - 0.5)
        for (const s of lados)
          g.line(
            x - (b * 0.443) / n,
            2.222 + s * 0.619,
            x + (b * 0.443) / n,
            2.222 - s * 0.619,
            0.197,
            0.023,
            hierro,
          )
      }
      panel(W * f, 2.222, 0.209, b, 0.032, hierro)
    }
  }
}

function viaEuropa(g, detalle) {
  const { W, H, box, panel, line, label, ring, quad } = g
  const x = W * 0.401,
    b = W * 0.213,
    c = 0x9a4940,
    soporte = 0x8c483d
  if (!detalle) {
    revestir(g, H, 0xbcb2a5, 'cemento', 0.149, 0.038, 3.813)
    g.band(H - 0.04, 0.116, 0.176, 0xbc6949)
    box(W * 0.066, 4.378, -3.182, W * 0.137, 2.679, 6.343, 0xbc7958)
    panel(W * 0.067, 4.409, 0.039, W * 0.137, 2.57, 0xcf7752, 'ladrillo')
    box(x, 1.651, 0.077, b, 3.038, 0.086, c)
    box(W / 2, H + 0.942, -0.078, W, 0.065, 0.074, soporte)
    for (let j = 0; j <= 7; j++) {
      const p = W * (0.009 + j * 0.139)
      box(p, H + 0.442, -0.074, 0.046, 1.083, 0.048, soporte)
      box(p, H + 1.234, -3.834, 0.053, 0.061, 7.623, soporte, -0.074)
    }
    box(W / 2, 2.223, -13.061, W, 4.478, 3.162, gris)
    for (const s of lados)
      box(W / 2 + s * (W / 2 - 0.181), 2.379, -6.559, 0.361, 4.712, 13.128, gris)
  } else {
    for (let j = 1; j < 23; j++) panel(x + (j / 23 - 0.5) * b, 1.653, 0.135, 0.022, 2.944, 0x753c32)
    panel(x + 0.484, 2.638, 0.16, 0.653, 0.069, 0x402f29)
    box(x + 0.182, 1.321, 0.207, 0.107, 0.171, 0.087, 0x5c3831)
    // La cubierta de lona está hundida entre los travesaños.
    for (const [lo, hi] of [
      [0.33, 0.537],
      [0.537, 0.846],
    ]) {
      const p = (t, r) => [
        W * (lo + t * (hi - lo)),
        4.261 +
          r * 0.601 -
          (lo < 0.5 ? 0.694 : 0.414) * Math.sin(Math.PI * t) -
          0.241 * Math.sin(Math.PI * r),
        -0.221 - 6.476 * r,
      ]
      for (let j = 0; j < 24; j++)
        for (let k = 0; k < 3; k++) {
          quad(
            p(j / 24, k / 3),
            p((j + 1) / 24, k / 3),
            p((j + 1) / 24, (k + 1) / 3),
            p(j / 24, (k + 1) / 3),
            j % 2 ? 0xc2bba4 : 0x78846a,
          )
        }
    }
    const a = W * 0.205
    label('VIA EUROPA', a, 2.877, 0.077, 1.952, 0.173, 0x9b6e44)
    label('Escuela de Fútbol', a, 2.151, 0.085, 2.127, 0.201, 0x9b7142)
    g.frame(a, 2.527, 0.092, 0.461, 0.372, 0xa17a5e, 0.033, 0.044)
    ring(a, 2.526, 0.103, 0.114, 0.123, 0.028, caoba, 8)
    const f = W * 0.604,
      z = 0.094,
      color = 0x505854
    ring(f, 1.972, z, 0.452, 0.409, 0.037, color, 13)
    for (const s of lados) {
      ring(f + s * 0.438, 2.171, z, 0.131, 0.169, 0.036, color)
      ring(f + s * 0.107, 1.976, z, 0.027, 0.067, 0.031, color)
      ring(f + s * 0.509, 1.332, z, 0.161, 0.176, 0.041, color)
      ring(f + s * 0.279, 1.371, z, 0.364, 0.326, 0.039, color)
      line(f + s * 0.632, 1.2, f, 0.523, z, 0.041, color)
    }
    ring(f, 1.784, z, 0.09, 0.058, 0.034, color)
  }
}

function bajasOblitas(g, detalle) {
  const { W, H, p, box, panel } = g
  const dos = p.arcos
  if (!detalle) {
    revestir(g, dos ? 1.277 : 1.658, 0xb39b86, dos ? 'piedra' : 'cemento')
    box(W / 2, (H + 3.397) / 2, 0.306, W, H - 3.394, 0.665, 0xf3eedd)
    g.band(3.432, 0.202, 0.779, cal)
    g.band(H - 0.103, 0.222, 0.987, 0xccbea5)
    if (dos) {
      box(W * 0.286, (H + 6.414) / 2, 0.729, W * 0.548, H - 6.51, 0.337, 0xf8f5e8)
      box(W * 0.549, 6.711, 0.677, 0.325, 6.542, 0.284, 0xdbbd91)
    } else {
      for (const f of [0.149, 0.531, 0.938])
        box(W * f, (3.277 + H) / 2, 0.771, 0.218, H - 3.215, 0.281, cal)
    }
  }
  for (const [j, f] of (dos ? [0.231, 0.753] : [0.182, 0.443, 0.82]).entries()) {
    const x = W * f,
      b = W * (dos ? 0.339 : 0.183)
    for (let k = 0; k < 2; k++) {
      const y = 5.336 + 3.079 * k,
        d = dos && k && j === 0 ? 0.972 : 0.697
      ventana(g, detalle, x, y, b, 1.463, pardo, 'visillo', d, 3)
      if (!detalle && !dos) panel(x, y - 1.289, 0.689, b, 1.039, 0xd0ad7b, 'ladrillo')
      else if (detalle) {
        for (const s of lados)
          for (let k = -2; k <= 2; k++)
            panel(x + b * 0.339 * s, y + k * 0.256, d + 0.081, b * 0.328, 0.041, 0xbd854f)
      }
    }
  }
  if (dos) {
    for (const [f, b, puerta] of [
      [0.168, 0.203, false],
      [0.373, 0.122, true],
      [0.641, 0.212, false],
      [0.864, 0.178, true],
    ]) {
      const x = W * f,
        w = W * b,
        h = puerta ? 2.615 : 1.493,
        base = 2.896
      if (!detalle) {
        panel(
          x,
          base - h / 2,
          0.048,
          w,
          h,
          puerta ? 0xc28951 : 0xbea580,
          puerta ? 'madera' : 'visillo',
        )
        g.arch(x, base, 0.131, w / 2, 0.253, 0.097, cal, 0x604439, 14, 0.088)
        for (const s of lados) box(x + s * w * 0.527, base - h / 2, 0.094, 0.09, h, 0.103, cal)
        box(x, base - h - 0.07, 0.149, w + 0.174, 0.107, 0.309, gris)
      } else {
        for (let i = -5; i <= 5; i++) panel(x + w * i * 0.09, base - h / 2, 0.166, 0.034, h, pardo)
        if (!puerta) for (const k of [1, 2]) panel(x, base - (h * k) / 3, 0.171, w, 0.046, pardo)
        else box(x - 0.134, 1.147, 0.177, 0.142, 0.036, 0.051, gris)
      }
    }
  } else {
    const x = W * 0.911
    ventana(g, detalle, W * 0.432, 2.282, 2.31, 1.356, caoba, 'visillo', 0.077, 4)
    puertaVieja(g, detalle, x, 1.227, 2.771, pardo, 0.046, 3)
    if (detalle) {
      rejas(g, W * 0.432, 2.279, 0.229, 2.292, 1.371, caoba)
      rejas(g, x, 1.534, 0.556, 1.334, 2.739, hierro)
      for (let k = -2; k <= 2; k++)
        for (const s of lados)
          g.line(
            x + k * 0.203 - 0.147,
            1.57 + s * 1.316,
            x + k * 0.203 + 0.147,
            1.57 - s * 1.316,
            0.576,
            0.024,
            hierro,
          )
      for (let j = 0; j < 13; j++) {
        const x = W * 0.354 + j * 0.305,
          y = 0.608 + 0.274 * g.r()
        g.line(x, y, x + 0.201, y + 0.338, 0.084, 0.031, hierro)
        g.line(x + 0.201, y + 0.338, x + 0.281, y + 0.076, 0.084, 0.033, hierro)
      }
    }
  }
}

function ladrilloRosaOblitas(g, detalle) {
  const { W, H, box, panel, band } = g
  if (!detalle) {
    box(W / 2, (H + 3.209) / 2, 0.279, W, H - 3.201, 0.606, 0xdfb093)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 4; j++)
        panel(
          ((j + 0.5) * W) / 4,
          1.766 + i * 3.212,
          i ? 0.603 : 0.045,
          W / 4,
          3.231,
          0xe4ae94,
          'ladrillo',
        )
    for (const y of [3.315, 6.441, H - 0.126]) band(y, 0.236, 0.883, blanco)
    band(0.425, 0.549, 0.082, 0x45443f)
    for (const f of [0.024, 0.309, 0.464, 0.973])
      box(W * f, 1.754, 0.118, 0.231, 3.214, 0.213, blanco)
    for (const s of lados) {
      for (let j = 0; j < 15; j++) {
        const b = j % 2 ? 0.224 : 0.431
        box(W * 0.5 + (s * (W - b)) / 2, 3.621 + 0.396 * j, 0.655, b, 0.327, 0.181, blanco)
      }
    }
  }
  for (let i = 0; i < 3; i++)
    for (const f of i ? [0.241, 0.747] : [0.702]) {
      const x = W * f,
        y = 2.041 + 3.209 * i,
        d = i ? 0.667 : 0.144,
        b = W * (i ? 0.342 : 0.308)
      ventana(g, detalle, x, y, b, 1.894, blanco, 'visillo', d, 4)
      if (!detalle) box(x, y - 1.101, d + 0.057, b + 0.166, 0.102, 0.192, blanco)
      else {
        g.frame(x, y, d + 0.084, b, 1.891, cal, 0.053, 0.133)
        for (const s of lados)
          for (let j = -2; j <= 2; j++)
            panel(x + s * b * 0.376, y + j * 0.321, d + 0.103, b * 0.228, 0.032, cal)
        if (!i) g.railing(x, 1.023, 0.42, b + 0.087, 0.659, cal, true)
      }
    }
  for (const [f, b] of [
    [0.16, 0.264],
    [0.393, 0.116],
  ]) {
    const x = W * f
    espigas(g, detalle, x, W * b, 2.678, 0xe6e4d7, 0.127)
    if (!detalle) panel(x, 2.976, 0.121, b * W, 0.218, 0xa1988a, 'cristal')
    else g.frame(x, 2.977, 0.219, b * W, 0.222, blanco, 0.055, 0.08)
  }
  if (detalle) {
    g.label('557', W * 0.393, 2.482, 0.212, 0.292, 0.175, 0x664127)
    g.box(W * 0.537, 8.047, 0.877, 0.042, 1.662, 0.043, hierro)
    g.flag(W * 0.537, 8.387, 0.904, 0.88, 0.689, [0xc72226, 0xf1c530, 0x277646])
    panel(W * 0.164, 2.143, 0.224, 0.312, 0.406, cal)
    g.label('E', W * 0.164, 2.143, 0.231, 0.153, 0.19, hierro)
    g.ring(W * 0.164, 2.143, 0.249, 0.117, 0.132, 0.023, 0xa3262b)
    g.line(W * 0.164 - 0.104, 2.266, W * 0.164 + 0.121, 2.025, 0.254, 0.022, 0xa3262b)
  }
}

function friso(g, x, y, b, d) {
  const { panel } = g
  panel(x, y, d, b, 0.321, 0xc6ae91)
  for (let j = -5; j <= 5; j++) {
    const t = x + b * j * 0.084,
      r = j === 0 ? 0.71 : 0.252
    rombo(g, t, y, r, r, d + 0.011, 0x735c4e)
    rombo(g, t, y, r * 0.82, r * 0.829, d + 0.019, 0xe6d5b7)
    rombo(g, t, y, r * 0.578, r * 0.571, d + 0.027, j % 2 ? 0x996b5b : 0x987b64)
    if (j === 0)
      for (const s of lados) {
        rombo(g, t + s * 0.082, y, 0.128, 0.108, d + 0.033, 0xe0d7c8)
        rombo(g, t, y + s * 0.086, 0.132, 0.112, d + 0.033, 0x94a2a0)
      }
  }
}

function balconOblitas(g, detalle) {
  const { W, H, box, panel, band, round } = g
  const coral = 0xb3684f,
    piedra = 0xe6bd8f
  const a = W * 0.543,
    b = W - a
  if (!detalle) {
    box(W / 2, (H + 3.368) / 2, 0.43, W, H - 3.373, 0.94, piedra)
    box(a + b / 2, 5.036, 0.939, b, 3.426, 0.274, piedra)
    box(a + b / 2, 6.851, 1.019, b + 0.086, 0.275, 0.842, coral)
    box(a + b / 2, 7.609, 1.376, b + 0.109, 0.148, 0.171, cal)
    for (const s of lados)
      box(a + b / 2 + (s * (b - 0.171)) / 2, 8.221, 1.143, 0.233, 2.934, 0.443, coral)
    for (const x of [0.162, a - 0.191, a + 0.145, W - 0.111]) {
      const alto = x > a ? 3.264 : 6.43
      panel(x, 3.438 + alto / 2, x > a ? 1.087 : 0.913, 0.341, alto, 0xe7d7ba, 'ladrillo')
    }
    band(H - 0.162, 0.199, 1.479, marfil)
    band(H - 0.031, 0.083, 1.527, coral)
    band(0.181, 0.137, 1.014, 0xab9c8a)
    const t = g.plano(0, 0, a, 0)
    revestir(t, 1.302, 0xa59585, 'piedra')
    for (const x of [a, W - 0.106]) box(x, 1.769, 0.497, 0.227, 3.344, 0.985, coral)
  } else {
    friso(g, a / 2, 3.981, a - 0.631, 0.934)
    friso(g, a / 2, 7.196, a - 0.631, 0.934)
    friso(g, a + b / 2, 3.973, b - 0.563, 1.101)
    for (let j = 1; j <= 11; j++) {
      const x = a + 0.107 + ((b - 0.22) * j) / 12
      round(x, 6.956, 7.105, 1.359, 0.061, cal, 0.112, 7)
      round(x, 7.105, 7.381, 1.359, 0.112, cal, 0.041, 7)
      round(x, 7.381, 7.581, 1.359, 0.043, cal, 0.084, 7)
    }
    for (const f of [0.159, 0.427, 0.637, 0.919]) {
      box(W * f, 3.193, 0.741, 0.078, 0.297, 0.077, hierro)
      round(W * f, 2.978, 3.226, 0.763, 0.061, hierro, 0.116, 5)
    }
    for (const y of [0.269, 0.811, 2.406, 2.738, 3.193]) box(W / 2, y, 0.842, W, 0.045, 0.04, cal)
    const n = Math.round(W / 0.188)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) * W) / n
      panel(x, 1.545, 0.86, 0.028, 2.714, cal)
      for (const y of [0.58, 1.672, 2.562]) g.ring(x + 0.055, y, 0.878, 0.063, 0.069, 0.015, cal, 7)
      round(x, 2.764, 2.884, 0.856, 0.046, cal, 0, 4)
    }
  }
  for (const [x, w, d, y] of [
    [a / 2, a - 0.961, 0.994, 5.463],
    [a / 2, a - 0.961, 0.997, 8.669],
    [a + b / 2, b - 0.614, 1.177, 5.459],
    [a + b / 2, b - 0.693, 0.961, 8.462],
  ]) {
    ventana(g, detalle, x, y, w, 1.619, marfil, 'visillo', d, 4)
    if (!detalle) box(x, y - 0.923, d + 0.081, w + 0.143, 0.182, 0.241, 0xe7d6b4)
  }
  espigas(g, detalle, W * 0.776, b - 0.677, 2.782, 0x935635)
  puertaVieja(g, detalle, W * 0.286, 1.862, 2.842, 0xa76a47, 0.133, 3)
}

function fremacOblitas(g, detalle) {
  const { W, H, band, box, panel, label } = g,
    nogal = 0x563229
  const n = 7,
    b = W / n
  if (!detalle) {
    revestir(g, 1.006, 0xbaa893)
    band(1.016, 0.128, 0.031, 0xcaba9c)
    band(4.277, 0.137, 0.832, nogal)
    band(4.349, 0.071, 0.972, 0x88573e)
    band(4.433, 0.104, 1.016, nogal)
    band(H - 0.094, 0.163, 0.221, 0xc0824c)
  } else {
    for (let j = 0; j < W / 0.16; j++)
      box(j * 0.16, H - 0.044, 0.106, 0.083, 0.099, 0.277, 0x99563a)
    for (let j = 0; j < W / 0.37; j++) panel(0.143 + j * 0.37, 4.438, 1.029, 0.072, 0.043, 0xa87b4c)
  }
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * b,
      persiana = j === 3,
      puerta = j === 1 || j === 6
    const w = persiana ? 2.253 : 1.297,
      t = puerta || persiana ? 1.766 : 2.271,
      h = puerta || persiana ? 3.162 : 2.101
    ventana(
      g,
      detalle,
      x,
      5.307,
      j % 4 === 0 ? 0.846 : 1.852,
      1.598,
      0x5a4032,
      'visillo',
      0.063,
      j % 4 === 0 ? 2 : 4,
    )
    if (!detalle) {
      panel(x, t, 0.036, w + 0.068, h + 0.065, 0x40352e)
      panel(x, t, 0.064, w, h, 0x654339, persiana ? 'cortinaMetal' : 'madera')
      panel(x, 3.074, 0.081, w - 0.06, 0.451, 0x53443e, 'cristal')
      g.frame(x, t, 0.121, w + 0.128, h + 0.076, cal, 0.127, 0.214)
      g.quad(
        [x - 0.106, 3.453, 0.117],
        [x + 0.093, 3.453, 0.117],
        [x + 0.164, 4.266, 0.117],
        [x - 0.162, 4.266, 0.117],
        nogal,
      )
    } else {
      for (const s of lados) mensula(g, x + s * b * 0.386, 4.244, 0.863, 0.931, 0.258)
      if (!puerta && !persiana) {
        rejas(g, x, 2.269, 0.192, w, 1.968, nogal)
        for (const y of [1.56, 2.328]) {
          for (const s of lados) panel(x, y + s * 0.094, 0.207, w, 0.039, nogal)
          for (let k = -2; k <= 2; k++)
            g.ring(x + k * 0.236, y, 0.208, 0.071, 0.077, 0.021, pardo, 8)
        }
      }
      if (persiana) {
        panel(x, 2.657, 0.108, w, 0.216, 0x694133)
        panel(x, 2.641, 0.127, 0.152, 0.209, cal)
        g.ring(x, 2.641, 0.135, 0.053, 0.059, 0.011, 0xc22929)
      } else if (puerta) {
        for (let k = 0; k < 3; k++)
          for (const s of lados)
            g.frame(x + s * 0.309, 0.638 + k * 0.863, 0.121, 0.485, 0.613, 0x5e3a2e, 0.042, 0.095)
      }
      if (j === 2 || j === 4) {
        const a = x - b * 0.496
        box(a, 3.368, 0.369, 0.082, 1.659, 0.088, hierro)
        box(a, 2.542, 0.549, 0.083, 0.091, 0.456, hierro, -0.333)
      }
    }
  }
  if (detalle) {
    const x = b * 1.5
    box(x, 3.313, 0.466, 2.296, 0.987, 0.124, 0x253c72)
    panel(x, 2.914, 0.536, 2.299, 0.136, 0xd3b552)
    label('FREMAC', x - 0.481, 3.61, 0.558, 1.037, 0.151, 0xf6d568)
    label('SISTEMAS', x + 0.591, 3.621, 0.562, 0.708, 0.104, cal)
    label('DE VIGILANCIA', x + 0.534, 3.46, 0.562, 0.892, 0.099, cal)
    label('Y SEGURIDAD', x + 0.534, 3.284, 0.562, 0.896, 0.107, cal)
    label('CIRCUITO CERRADO', x - 0.393, 3.054, 0.56, 1.198, 0.081, cal)
    for (const [rx, ry, c] of [
      [0.42, 0.177, 0x89b2bb],
      [0.186, 0.169, cal],
      [0.099, 0.081, 0x5da1a9],
    ])
      g.ring(x - 0.534, 3.323, 0.571, rx, ry, 0.03, c, 18)
  }
}

export const casasOblitasSur = {
  rosaVasquez,
  ladrilloVasquez,
  dosBlancasOblitas,
  viaEuropa,
  bajasOblitas,
  ladrilloRosaOblitas,
  balconOblitas,
  fremacOblitas,
}
