import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, gris, oscuro, hierro, revestir, puertaVieja, vidrios } from './octubreNortePiezas'

const pardo = 0x5e4133,
  vino = 0x803a2e,
  verde = 0x336153,
  arce = 0x944f39

function blancaVasquez(g, detalle) {
  const { W, H, p, band, box } = g
  if (!detalle) {
    revestir(g, 1.019, 0x47463d)
    band(1.063, 0.095, 0.092, cal)
    band(H - 0.073, 0.186, 0.386, 0x624d3e)
    band(H - 0.212, 0.114, 0.316, 0xd4c9b7)
  }
  if (p.ochava) {
    for (const y of [1.936, 4.93])
      ventana(g, detalle, W / 2, y, W * 0.669, 1.296, pardo, 'visillo', 0.044, 5)
    if (detalle) rejas(g, W / 2, 1.936, 0.179, W * 0.661, 1.279, 0x362b25)
  } else {
    puertaVieja(g, detalle, W * 0.417, 1.267, 2.501, 0x512f1f, 0.135, 4)
    if (detalle) {
      for (let j = 0; j < 6; j++)
        g.line(
          W * 0.517 + 0.1 * j,
          H - 0.976 - 0.136 * j,
          W * 0.622 + 0.087 * j,
          H - 1.095 - 0.137 * j,
          0.028,
          0.022,
          gris,
        )
      box(W - 0.141, H * 0.477, 0.097, 0.062, H * 0.914, 0.067, 0x635643)
    }
  }
}

function terreroLira(g, detalle) {
  const { W, H, panel, box } = g
  if (!detalle) {
    revestir(g, 0.684, 0xba9f80)
    g.band(H - 0.024, 0.127, 0.238, 0x978b79)
    g.round(W * 0.194, H + 0.093, H + 1.315, -1.511, 0.724, hierro, 0.741)
    g.round(W * 0.194, H + 1.298, H + 1.413, -1.511, 0.574, hierro)
    for (let i = 0; i < 3; i++)
      box(W * (0.196 + i * 0.314), H + 0.174, -0.103, 0.185, 0.811, 0.192, gris)
  }
  puertaVieja(g, detalle, W * 0.528, 1.026, 2.192, pardo)
  for (const f of [0.229, 0.787]) {
    ventana(g, detalle, W * f, 1.82, 1.506, 1.116, gris, 'cortina', 0.042, 2)
    ventana(g, detalle, W * f, 4.815, 1.568, 1.077, pardo, 'visillo', 0.049, 3)
    if (detalle) {
      rejas(g, W * f, 1.819, 0.151, 1.487, 1.106, cal)
      for (let k = -2; k <= 2; k++) panel(W * f, 1.823 + k * 0.17, 0.169, 1.489, 0.037, cal)
    }
  }
}

function muroLira(g, detalle) {
  const { W, H, p, panel, band } = g
  if (p.chapa) {
    if (!detalle) {
      panel(W / 2, 1.798, 0.055, W - 0.296, 3.373, 0x983c31, 'cochera')
      band(3.546, 0.134, 0.298, 0x6d4437)
    }
    return
  }
  if (!detalle) {
    panel(W * 0.759, H - 0.431, 0.085, W * 0.481, 0.911, 0xc7835c, 'ladrillo')
    band(H - 0.067, 0.091, 0.154, 0x986745)
    g.box(W * 0.136, 1.317, 0.097, 0.391, 0.649, 0.183, 0xad977c)
  }
  puertaVieja(g, detalle, W * 0.751, 2.317, 2.908, 0x74452f, 0.064, 4)
}

function portonLira(g, detalle) {
  const { W, H, panel, band, box } = g
  if (!detalle) {
    revestir(g, 0.725, 0xaca194, 'baldosa')
    band(H - 0.062, 0.096, 0.201, gris)
    band(H - 1.188, 0.121, 0.178, 0xc6b49b)
    for (const f of [0.268, 0.49, 0.704]) {
      const b = f === 0.49 ? 2.817 : 1.183,
        h = f === 0.49 ? 3.03 : 2.64
      panel(W * f, 0.136 + h / 2, 0.081, b, h, 0x203b35)
      g.frame(W * f, 0.136 + h / 2, 0.169, b, h, cal, 0.161, 0.198)
      box(W * f, 0.196, 0.18, b + 0.212, 0.11, 0.407, gris)
    }
  } else {
    for (const f of [0.268, 0.49, 0.704]) {
      const b = f === 0.49 ? 2.817 : 1.183,
        h = f === 0.49 ? 3.03 : 2.64
      for (let i = -4; i <= 4; i++)
        panel(W * f + b * i * 0.102, 0.148 + h / 2, 0.092, 0.017, h, 0x1e2423)
      panel(W * f, 0.086 + h * 0.911, 0.096, b, 0.382, 0x594a36, 'cristal')
      rejas(g, W * f, 0.086 + h * 0.911, 0.119, b, 0.386, hierro)
      box(W * f + 0.486, 1.361, 0.117, 0.055, 0.153, 0.043, 0xb3975a)
    }
  }
  for (const f of [0.098, 0.868]) {
    ventana(g, detalle, W * f, 1.975, 1.221, 1.471, 0x2b4539, 'visillo', 0.051, 3)
    if (detalle) {
      g.frame(W * f, 1.975, 0.181, 1.412, 1.564, cal, 0.13, 0.153)
      rejas(g, W * f, 1.97, 0.185, 1.214, 1.486, 0x203a2f)
    }
  }
}

// Vivienda de cuatro niveles con cintas verdes y una sola pilastra
// de piezas vidriadas, entre los vanos y el mirador poligonal.
function miradorLiraSeis(g, detalle) {
  const { W, H, panel, box, band } = g
  if (!detalle) {
    revestir(g, 4.01, 0x9d917e, 'cemento')
    for (const [x, b, h] of [
      [0.155, 0.216, 2.613],
      [0.407, 0.207, 2.618],
      [0.802, 0.306, 2.953],
    ]) {
      panel(W * x, 1.51, 0.059, W * b, h, 0xe2dad0, 'cortinaMetal')
      panel(W * x, 3.687, 0.066, W * b, 0.923, 0x817568, 'cristal')
      g.frame(W * x, 1.51, 0.086, W * b, h, 0x837963, 0.065, 0.099)
      if (x > 0.5)
        for (let j = 1; j < 3; j++)
          panel(W * (x + b * (j / 3 - 0.5)), 1.392, 0.089, 0.046, 2.592, hierro)
    }
    box(W / 2, (H + 4.128) / 2, 0.262, W, H - 4.141, 0.569, 0xbb754e)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 5; j++)
        panel(((j + 0.5) * W) / 5, 5.859 + i * 3.081, 0.568, W / 5, 3.093, 0xc07350, 'ladrillo')
    for (let j = 0; j < 4; j++) band(4.292 + j * 3.075, 0.374, 0.651, verde)
    band(H - 0.059, 0.091, 0.702, 0x254b46)
  }
  const a = W * 0.314,
    b = W * 0.586
  const puntos = [
    [a - 0.413, 0.591],
    [a, 0.991],
    [b, 0.991],
    [b + 0.377, 0.591],
  ]
  for (let k = 0; k < 3; k++) {
    const t = g.plano(...puntos[k], ...puntos[k + 1]),
      f = t.W / 2
    if (!detalle) {
      t.box(f, (H + 4.095) / 2, -0.285, t.W + 0.033, H - 4.095, 0.594, 0xb87859)
      for (let j = 0; j < 4; j++) {
        t.band(4.273 + j * 3.076, 0.408, 0.096, verde)
        if (j < 3) t.panel(f, 6.803 + j * 3.071, 0.029, t.W, 0.766, 0xc27956, 'ladrillo')
      }
      t.band(H - 0.072, 0.108, 0.141, verde)
    }
    for (let j = 0; j < 3; j++)
      vidrios(
        t,
        detalle,
        f,
        5.586 + j * 3.068,
        t.W,
        1.792,
        0.079,
        0x8f857d,
        true,
        k === 1 ? 4 : 1,
        0x463326,
      )
  }
  for (let j = 0; j < 3; j++)
    for (const [f, b] of [
      [0.107, 0.198],
      [0.746, 0.198],
      [0.941, 0.101],
    ]) {
      const y = 5.57 + j * 3.076
      vidrios(g, detalle, f * W, y, b * W, 1.79, 0.649, 0x94857a, true, b > 0.15 ? 4 : 2, oscuro)
      if (!detalle) box(f * W, y - 0.939, 0.688, b * W + 0.059, 0.095, 0.207, verde)
      else
        for (let i = -1; i <= 1; i++)
          panel(f * W - b * W * 0.363, y + 0.419 * i, 0.706, b * W * 0.255, 0.048, pardo)
    }
  const x = W * 0.239
  if (!detalle) box(x, 8.943, 0.679, 0.694, 9.389, 0.122, 0xc6a075)
  else
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 54; j++) {
        const c = [0xaf773c, 0xe3b68b, 0x9c4d2d, 0x355249, 0x5f482f][Math.floor(g.r() * 5)]
        panel(x + (i - 1.5) * 0.167, 4.342 + j * 0.174, 0.751, 0.158, 0.169, c)
      }
}

function alaArce(g, detalle) {
  const { W, H, p, box, panel, band, line, quad } = g
  const fondo = p.hastial ? 0 : 0.684
  if (!detalle) {
    if (fondo) box(W / 2, 7.743, fondo / 2, W, 7.844, fondo, 0xe3c6a7)
    for (const y of [3.78, 7.484, 11.397]) band(y, 0.491, 0.139 + fondo, arce)
    band(H - 0.111, 0.198, 0.461 + fondo, cal)
    for (const f of p.hastial ? [0, 0.493, 1] : [0, 0.251, 0.498, 0.749, 1]) {
      const x = Math.max(0.133, Math.min(W - 0.132, W * f))
      box(x, 5.818, 0.066, 0.286, 11.571, 0.134, arce)
      if (fondo) box(x, 7.729, fondo / 2, 0.295, 7.672, fondo + 0.217, arce)
    }
    if (p.hastial) {
      quad(
        [0, H - 0.217, 0.119],
        [W, H - 0.217, 0.119],
        [0, H + 2.414, 0.119],
        [0, H + 2.414, 0.119],
        0xe0bd97,
      )
      line(0, H + 2.391, W, H - 0.104, 0.172, 0.193, cal)
      quad(
        [0, H + 2.438, 0.26],
        [W, H - 0.084, 0.26],
        [W, H - 0.084, -9.774],
        [0, H + 2.438, -9.774],
        0x988072,
      )
      quad(
        [0, H - 0.236, 0],
        [0, H + 2.438, 0],
        [0, H + 2.438, -9.774],
        [0, H - 0.236, -9.774],
        0xb67252,
      )
    } else band(H - 0.031, 0.119, 0.613 + fondo, vino)
  }
  if (p.hastial) {
    for (const y of [2.99, 6.778, 10.493]) {
      for (const f of [0.105, 0.267, 0.389, 0.588]) {
        const x = W * f,
          b = W * 0.112
        vidrios(g, detalle, x, y, b, 0.594, 0.129, 0x9a9487, false, 2, oscuro)
        if (!detalle) box(x, y - 0.34, 0.174, b + 0.121, 0.071, 0.175, vino)
        else if (y < 7) rejas(g, x, y, 0.208, b, 0.596, oscuro)
      }
      if (y > 3)
        vidrios(
          g,
          detalle,
          W * 0.839,
          y - 0.475,
          W * 0.259,
          1.324,
          0.124,
          0xa18668,
          true,
          4,
          oscuro,
        )
    }
    return
  }
  for (let j = 0; j < 4; j++)
    for (const [i, y] of [2.95, 6.596, 10.327].entries()) {
      if (i === 0 && j > 1) continue
      const x = ((j + 0.5) * W) / 4,
        b = W / 4 - 0.323,
        d = i === 0 ? 0.135 : fondo + 0.125,
        h = i ? 1.304 : 1.057
      vidrios(g, detalle, x, y, b, h, d, 0x947f66, i === 1, 5, vino)
      if (i !== 2 && detalle)
        for (let k = -2; k <= 2; k++) panel(x, y + k * 0.196, d + 0.061, b, 0.04, hierro)
    }
  const x = W * 0.872,
    b = W * 0.226
  if (!detalle) {
    panel(x, 1.846, 0.058, b, 3.303, 0xc38554, 'madera')
    g.frame(x, 1.846, 0.132, b, 3.303, vino, 0.122, 0.183)
  } else {
    for (let k = -5; k <= 5; k++) panel(x, 1.826 + 0.29 * k, 0.149, b, 0.067, oscuro)
    for (let k = -3; k <= 3; k++) panel(x + b * 0.155 * k, 1.826, 0.155, 0.046, 3.243, oscuro)
    for (let k = 0; k < 4; k++)
      g.line(
        W * 0.624 + k * 0.247,
        1.674,
        W * 0.621 + k * 0.272,
        2.004 - 0.238 * g.r(),
        0.051,
        0.039,
        0x54392a,
      )
  }
}

export const edificiosLiraNorte = {
  blancaVasquez,
  terreroLira,
  muroLira,
  portonLira,
  miradorLiraSeis,
  alaArce,
}
