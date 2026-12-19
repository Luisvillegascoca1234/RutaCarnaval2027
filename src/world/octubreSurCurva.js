import { ventana } from './carpinteria'
import { vano, garabato } from './potosiNorteCasas'
import { cal, pino, hierro, lados, puertaVieja, revestir, fronton } from './octubreNortePiezas'
import { nogal, puerta, medidor, ventanaBaja, sillar } from './octubreSurOficios'

// Casas en el paño corto, entre el cambio de dirección y Ballivián.
function portalPotosiSur(g, detalle) {
  const x = g.W / 2
  puertaVieja(g, detalle, x, 1.037, 2.483, pino)
  if (!detalle) {
    g.arch(x, 2.723, 0.156, 0.541, 0.491, 0.172, 0xd2bda4, 0x483b2c, 15, 0.103)
    for (const s of lados) g.box(x + s * 0.624, 1.431, 0.103, 0.165, 2.617, 0.188, 0xcfb399)
    g.band(3.689, 0.123, 0.208, 0xbda688)
  } else
    for (let i = 1; i < 6; i++) {
      const f = (i * Math.PI) / 6
      g.line(x, 2.73, x + 0.539 * Math.cos(f), 2.733 + 0.47 * Math.sin(f), 0.157, 0.034, pino)
    }
}

function piedraPotosiSur(g, detalle) {
  const { W, H, box, band } = g
  sillar(g, detalle, 3.081, 0xd1baa1, 0x69584c, 8, 0.639)
  if (!detalle) {
    box(0.5 * W, 4.95, 0.244, W, 3.521, 0.52, 0xe2ceaf)
    band(3.173, 0.132, 0.551, 0xb9b1a5)
    band(H - 0.136, 0.235, 0.715, 0xf6eed8)
    g.panel(0.191 * W, 1.86, 0.067, W * 0.245, 1.47, 0xc5c1b5, 'cortinaMetal')
  }
  for (let i of [0, 1]) {
    ventana(g, detalle, (0.26 + i * 0.482) * W, 5.011, 0.388 * W, 1.643, cal, 'visillo', 0.534, 4)
    puerta(g, detalle, (0.51 + i * 0.307) * W, W * 0.238, 2.711, 0x969590, 0xbaaa93, 0.072)
  }
}

function vitroPotosiSur(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    revestir(g, 0.728, 0x937e66)
    panel(0.102 * W, 3.78, 0.032, 0.859, 3.58, 0x948b7d, 'espejo')
    box(0.699 * W, 4.97, 0.215, 0.601 * W, 3.471, 0.461, 0xcbbda6)
    box(0.694 * W, H - 0.113, 0.203, 0.609 * W, 0.14, 0.677, 0xe9dfc9)
  } else {
    for (let i = 0; i <= 5; i++)
      panel(0.102 * W - 0.424 + i * 0.17, 3.78, 0.059, 0.023, 3.604, 0x7f7969)
    for (let i = 0; i <= 20; i++) panel(0.102 * W, 1.98 + i * 0.18, 0.062, 0.875, 0.024, 0x7f7969)
    garabato(g, 0.192 * W, 0.468 * W, 1.212, 0x746154)
    garabato(g, 0.345 * W, 0.502 * W, 1.052, 0x46737a)
    medidor(g, 0.766 * W)
  }
  for (let i = 0; i < 3; i++)
    ventana(g, detalle, (0.497 + 0.196 * i) * W, 5.056, 0.154 * W, 1.294, cal, 'visillo', 0.486, 2)
  ventanaBaja(g, detalle, 0.648 * W, W * 0.206, 1.941, 1.504)
  puerta(g, detalle, 0.885 * W, 1.078, 2.67, 0x8f352e, 0xe6d2b4, 0.087)
}

function rosaPotosiSur(g, detalle) {
  const { W, H, box, band } = g
  if (!detalle) {
    revestir(g, 0.697, 0xb69b81)
    band(H - 0.24, 0.362, 0.117, 0xc27372)
    band(H - 0.059, 0.114, 0.319, 0xd9b5ae)
    box(W * 0.561, 0.239, 0.124, 1.21, 0.269, 0.32, 0xafa193)
    g.panel(W * 0.561, 1.62, 0.039, 1.099, 2.586, 0x422f24)
    box(W * 0.561, 1.597, 0.081, 0.959, 2.517, 0.078, 0x793828)
  } else {
    for (let i = -4; i <= 4; i++)
      g.panel(W * 0.561 + i * 0.101, 1.586, 0.126, 0.019, 2.51, 0x582e24)
    medidor(g, 0.864 * W, 0.757)
    garabato(g, 0.039 * W, 0.376 * W, 1.166, 0x94403d)
  }
}

function dameroPotosiSur(g, detalle) {
  const { W, H, box, panel, band, grille } = g
  if (!detalle) {
    panel(W / 2, 2.41, 0.01, W, 4.81, 0xd9c1a8, 'cemento')
    panel(0.244 * W, 2.028, 0.013, 0.488 * W, 2.714, 0xd8c39f)
    revestir(g, 0.793, 0xa38d74)
    band(4.137, 1.563, 0.079, 0xdcd1b8)
    for (let x of [0.161, 0.846]) {
      box(x * W, H + 0.967, -1.23, 0.304 * W, 2.197, 2.615, 0x78916c)
      box(x * W, H + 2.06, -1.163, 0.312 * W, 0.136, 2.866, 0x636761)
    }
    panel(W * 0.348, 1.532, 0.066, 0.165 * W, 2.67, 0x644537, 'abarrotes')
    box(W * 0.362, 4.284, 0.671, 0.128, 0.884, 1.381, 0x342928)
  } else {
    for (let i = 0; i < 13; i++)
      for (let j = 0; j < 8; j++)
        if ((i + j) % 2 === 0)
          panel(
            ((i + 0.5) * W * 0.488) / 13,
            0.787 + (j + 0.5) * 0.326,
            0.042,
            (0.487 * W) / 13,
            0.321,
            0x965342,
          )
    grille(W * 0.348, 1.532, 0.169, 0.168 * W, 2.661, 0.353, 0xc1974e)
    for (let k = 0; k < 11; k++)
      panel(W * (0.264 + 0.0167 * k), 1.53, 0.177, 0.024, 2.683, 0xe3b868)
    medidor(g, 0.476 * W, 2.622)
    medidor(g, 0.717 * W, 2.438)
    for (const s of lados) {
      const lado = g.plano(0.362 * W, 0.672 - s * 0.628, 0.362 * W, 0.672 + s * 0.628)
      lado.panel(0.632, 4.288, 0.085, 1.232, 0.849, 0xc54c2b, 'gastronomia')
    }
  }
  for (const s of lados) {
    ventana(
      g,
      detalle,
      W * (0.5 + 0.243 * s),
      5.438,
      0.223 * W,
      1.089,
      0x884d2a,
      'visillo',
      0.057,
      4,
    )
    ventana(g, detalle, W * (0.503 + 0.342 * s), 8.548, 0.911, 0.739, pino, 'espejo', 0.111)
  }
  puertaVieja(g, detalle, 0.592 * W, 1.278, 2.683, 0x633528)
  puerta(g, detalle, 0.859 * W, 1.617, 2.728, 0x5a3726, 0xcab399, 0.107)
}

function grisPotosiSur(g, detalle) {
  const { W, H, box, band } = g
  if (!detalle) {
    revestir(g, 0.521, 0x9c8a78)
    band(H - 0.346, 0.503, 0.062, 0xf1e7d7)
    band(H - 0.131, 0.116, 0.23, 0xf9f0db)
    band(H - 0.434, 0.052, 0.144, 0xc7b298)
  }
  for (let i = 0; i < 4; i++) {
    const x = W * (0.125 + i * 0.25)
    if (i !== 1) puerta(g, detalle, x, 1.225, 2.71, i === 0 ? nogal : pino, cal, 0.137)
    else {
      vano(g, detalle, x, 1.523, 2.673, 0xe9e0cf, 'abarrotes', 0xa09181, 0.09)
      if (!detalle) g.frame(x, 1.518, 0.155, 1.572, 2.738, cal, 0.163, 0.138)
    }
    if (!detalle) box(x, 3.396, 0.033, 2.137, 1.039, 0.068, 0xe6e3dd)
    if (detalle && i < 3) box(x + 1.262, 2.231, 0.074, 0.059, 4.226, 0.117, 0xc2bfb6)
  }
}

function lilaPotosiSur(g, detalle) {
  const { W, H, box, band, frame } = g
  sillar(g, detalle, 0.835, 0x948c84, cal, 2, 0.632)
  if (!detalle) {
    band(H - 0.121, 0.12, 0.232, 0xf4e6d8)
    band(H - 0.362, 0.085, 0.141, 0xf0e1ce)
    band(5.441, 0.089, 0.076, cal)
    box(W * 0.459, 2.995, 0.414, 1.962, 0.094, 0.927, 0xa68a67)
    fronton(g, 0.459 * W, 3.041, 1.913, 0.34, cal, 0.827)
    for (const s of lados)
      g.quad(
        [W * 0.46, 3.416, 0.917],
        [W * 0.46 + s * 1.051, 3.034, 0.919],
        [W * 0.46 + s * 1.051, 3.034, 0.026],
        [W * 0.46, 3.416, 0.026],
        0xb7ab97,
      )
  }
  for (const [i, t] of [0.203, 0.621].entries()) {
    const x = t * W,
      w = 2.087
    ventana(g, detalle, x, 5.183, w, 1.198, 0xd0ccba, 'visillo', 0.082, 4)
    if (!detalle) frame(x, 5.183, 0.179, w + 0.096, 1.252, cal, 0.128, 0.116)
    const a = W * (i ? 0.622 : 0.314),
      y = i ? 2.372 : 1.967,
      h = i ? 0.912 : 1.745
    ventanaBaja(g, detalle, a, 1.388, y, h, 0xb5a694)
    if (!detalle) frame(a, y, 0.184, 1.453, h + 0.063, cal, 0.121, 0.134)
    else if (i) g.grille(a, y, 0.217, 1.391, h, 0.47, hierro)
  }
  for (let [i, t] of [0.156, 0.458, 0.781].entries())
    puerta(
      g,
      detalle,
      W * t,
      i === 1 ? 1.479 : 1.31,
      2.755,
      i === 2 ? 0x583d32 : 0x67382f,
      cal,
      0.127,
    )
  if (detalle) {
    medidor(g, W * 0.555, 1.807)
    garabato(g, 0.859 * W, 0.981 * W, 1.177, 0x4b5770)
  }
}

export const curvaPotosi = {
  portalPotosiSur,
  piedraPotosiSur,
  vitroPotosiSur,
  rosaPotosiSur,
  dameroPotosiSur,
  grisPotosiSur,
  lilaPotosiSur,
}
