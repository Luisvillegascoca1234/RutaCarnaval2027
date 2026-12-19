import { ventana, balcon } from './carpinteria'
import { banderola, toldo } from './localesCentro'
import { rejas } from './edificiosPagador'
import { autito } from './octubreNorteLeon'
import {
  cal,
  blanco,
  gris,
  oscuro,
  hierro,
  piedra,
  rojo,
  lados,
  revestir,
  puertaVieja,
  cajero,
} from './octubreNortePiezas'

// La farmacia y el abasto miran hacia el cruce de Aroma. Los dos
// retornos llevan la misma cornisa y la misma cota de zócalo.
function farmaciaAromaNorte(g, detalle) {
  const { W, H, p, band, panel, box, label, quad, line } = g
  const marco = 0x774b39,
    moldura = 0xe5c997,
    n = p.ochava ? 1 : 3
  const frente = p.calle === '6 DE OCTUBRE' && !p.ochava
  if (!detalle) {
    revestir(g, 0.637, 0xbfa67b)
    for (const y of [3.576, 6.699, H - 0.109]) band(y, 0.094, 0.122, moldura)
    for (let j = 0; j <= n; j++)
      box(Math.max(0.083, Math.min(W - 0.083, (j * W) / n)), H / 2, 0.073, 0.147, H, 0.137, moldura)
  }
  for (let j = 0; j < n; j++) {
    const x = (W * (j + 0.5)) / n,
      b = Math.min((W / n) * 0.675, 2.172)
    ventana(g, detalle, x, 5.125, b, 1.604, marco, 'visillo', 0.057, 3)
    if (detalle) g.frame(x, 5.131, 0.174, b + 0.142, 1.69, moldura, 0.105, 0.163)
    if (p.ochava) {
      if (!detalle) {
        panel(x, 1.645, 0.055, 1.494, 3.027, 0x74473e, 'cortinaMetal')
        panel(x, 2.985, 0.087, 1.515, 0.357, 0x453335)
        for (const s of lados) {
          const a = x + s * 0.97
          quad([a, 3.459, 0.69], [x, 4.134, 0.69], [x, 4.134, -0.042], [a, 3.459, -0.042], 0xad6b41)
          line(a, 3.458, x, 4.13, 0.715, 0.131, moldura)
          box(x + s * 0.824, 1.759, 0.114, 0.108, 3.208, 0.232, marco)
        }
      } else label('FARMACIA', x, 2.996, 0.104, 1.281, 0.184, cal)
    } else if (frente) {
      if (!detalle) {
        if (j === 2) panel(x, 1.879, 0.056, 1.458, 1.586, 0x854c3a, 'cortinaMetal')
        else panel(x, 1.466, 0.072, 1.862, 2.69, 0xb9b6ab, j ? 'abarrotes' : 'malla')
      } else if (j === 2) {
        label('FARMACIA', x, 2.54, 0.12, 1.242, 0.159, cal)
        banderola(g, W - 0.216, 5.47, 'FARMACIA', 'blanco', true, 0.59, 0.572)
        banderola(g, W - 0.216, 5.017, 'ORURO', 'blanco', true)
      }
    } else {
      const b = 1.391,
        h = 1.62
      ventana(g, detalle, x, 1.829, b, h, marco, 'cortina', 0.04, 2)
      if (detalle) rejas(g, x, 1.829, 0.163, b, h)
    }
  }
}

function tiendaAromaNorte(g, detalle) {
  const { W, H, p, band, box, panel, label } = g
  const esquina = p.ochava,
    tramo = p.calle === '6 DE OCTUBRE'
  if (!detalle) {
    revestir(g, 0.797, 0x908476)
    band(H - 0.278, 0.261, 0.337, 0xd8c7ab)
    band(H - 0.082, 0.149, 0.486, 0xb4a78f)
    for (let a = 0.237; a < W; a += 0.481) box(a, H - 0.326, 0.281, 0.115, 0.179, 0.463, 0x935b44)
  }
  if (esquina) {
    const x = W / 2,
      b = W * 0.532
    if (!detalle) {
      panel(x, 1.529, 0.043, b, 2.796, 0xb1a188, 'abarrotes')
      toldo(g, x, 3.163, b + 0.29, 0xd48661, false, 1.197)
      panel(x, 3.844, 0.07, W * 0.704, 0.33, cal)
      box(x - b * 0.653, 0.582, 0.579, 1.023, 0.865, 0.607, 0xbe4069)
      box(x + b * 0.572, 0.663, 0.384, 0.741, 1.094, 0.616, 0x2d577a)
    } else {
      g.ring(x, 3.845, 0.083, 0.006, 0.004, 0.297, 0x194c88)
      label('tigo', x, 3.853, 0.107, 0.416, 0.163, cal)
      panel(x + b * 0.571, 0.674, 0.713, 0.724, 0.791, cal, 'afiches')
      panel(x - b * 0.653, 0.581, 0.891, 0.845, 0.652, cal, 'afiches')
    }
  } else {
    const x = tramo ? W * 0.358 : W * 0.577
    if (!detalle) {
      if (tramo) puertaVieja(g, false, W * 0.842, 1.155, 3.375, oscuro)
    } else {
      if (tramo) puertaVieja(g, true, W * 0.842, 1.155, 3.375, oscuro)
      label('Coca Cola', x, 2.658, 0.041, W * 0.551, 0.443, blanco)
      for (let j = 0; j < 12; j++) {
        const pt = (i) => [x + W * (i - 6) * 0.044, 2.253 + 0.082 * Math.sin(i * 0.53)]
        g.line(...pt(j), ...pt(j + 1), 0.051, 0.049, blanco)
      }
    }
  }
}

function cajeroBCPNorte(g, detalle) {
  const { W, H, band, box, panel, label } = g
  if (!detalle) {
    revestir(g, 0.814, 0xafa79f)
    band(H - 0.421, 0.286, 0.207, cal)
    band(H - 0.11, 0.167, 0.332, 0xd5c6ad)
    panel(W * 0.216, 1.562, 0.062, 1.636, 2.872, 0x888878, 'abarrotes')
    panel(W * 0.806, 1.611, 0.068, 1.649, 2.981, 0xaca49e, 'oficina')
    box(W * 0.8, 3.105, 0.197, 2.259, 0.494, 0.303, 0xec5e27)
    panel(W * 0.743, 3.105, 0.357, 1.082, 0.497, 0x2d4d81)
    panel(W * 0.358, 1.489, 0.018, W * 0.649, 2.614, 0xc9dee7, 'estuco')
    g.ring(W * 0.373, 2.351, 0.082, 0.102, 0.125, 0.599, 0x2f669b)
  } else {
    label('BCP', W * 0.74, 3.113, 0.368, 0.721, 0.243, cal)
    label('Cajero', W * 0.85, 3.166, 0.367, 0.771, 0.129, cal)
    label('24 Hrs.', W * 0.851, 3.024, 0.367, 0.635, 0.098, cal)
    cajero(g, W * 0.808, 1.133, 0.972, 0.081, 0x275291)
    label('entel', W * 0.373, 2.371, 0.096, 0.966, 0.286, cal)
    banderola(g, W * 0.274, 3.874, 'aquí entel', 'azul', false, 1.491)
    autito(g, W * 0.338, 0.632, 0xf2b034)
    autito(g, W * 0.525, 0.636, 0x79a242)
  }
  puertaVieja(g, detalle, W * 0.559, 1.161, 3.076, 0x4e3733)
  for (const [i, f] of [0.206, 0.512, 0.735].entries())
    ventana(
      g,
      detalle,
      W * f,
      4.947,
      i === 1 ? 1.115 : 1.611,
      1.283,
      0x644943,
      'cristal',
      0.029,
      i === 1 ? 2 : 3,
    )
}

// El frente del banco se escalona en planta, con una cinta corrida
// bajo los visillos y una terraza en el último nivel.
function fieOctubreNorte(g, detalle) {
  const { W, H, band, panel, box, label } = g
  const azul = 0x2c6f9f,
    celeste = 0x7185b5,
    magenta = 0xb13d72
  if (!detalle) {
    panel(W * 0.268, 1.695, 0.048, W * 0.424, 3.127, 0xabc0b3, 'oficina')
    panel(W * 0.698, 1.513, 0.042, W * 0.251, 2.768, 0x657d89, 'oficina')
    panel(W * 0.265, 1.877, 0.142, W * 0.418, 0.168, 0x2b548c)
    for (let i = 0; i <= 4; i++)
      box(W * (0.051 + 0.107 * i), 1.638, 0.068, 0.098, 3.123, 0.151, 0x425462)
    band(3.562, 0.836, 1.094, azul)
    panel(W * 0.909, 3.552, 1.111, W * 0.18, 0.823, blanco)
    box(W * 0.69, 2.879, 0.167, 1.927, 0.444, 0.245, 0x21437e)
    panel(W * 0.748, 2.896, 0.298, 0.611, 0.432, magenta)
  } else {
    label('Banco FIE', W * 0.688, 3.583, 1.124, W * 0.199, 0.303, cal)
    g.ring(W * 0.557, 3.573, 1.126, 0.159, 0.194, 0.093, cal)
    label('Banco FIE', W * 0.655, 2.892, 0.299, 0.893, 0.143, cal)
    label('24 h', W * 0.75, 2.893, 0.315, 0.512, 0.155, cal)
    cajero(g, W * 0.656, 1.131, 0.796, 0.187, azul)
    for (const f of [0.055, 0.515, 0.802])
      g.grille(W * f, 1.597, 0.195, 0.424, 2.806, 0.128, 0x223d62)
  }
  puertaVieja(g, detalle, W * 0.914, 1.16, 3.124, 0xd5c198)
  const perfil = [
    [0, 0.006],
    [0.05, 0.846],
    [0.413, 0.846],
    [0.451, 1.024],
    [0.638, 1.024],
    [0.659, 0.846],
    [0.945, 0.846],
    [1, 0.008],
  ]
  for (let i = 1; i < perfil.length; i++) {
    const [a, d] = perfil[i - 1],
      [b, e] = perfil[i]
    const hoja = g.plano(a * W, d, b * W, e)
    if (!detalle) {
      hoja.panel(hoja.W / 2, 5.27, 0.021, hoja.W, 2.604, 0xb0c0c2, 'oficina')
      hoja.band(7.283, 1.474, 0.099, celeste)
      hoja.band(7.963, 0.092, 0.139, magenta)
      hoja.band(H - 0.377, 0.856, 0.102, celeste)
      hoja.panel(hoja.W / 2, 5.276, 0.049, hoja.W * 0.982, 2.548, 0xb7c4cd, 'visillo')
      hoja.panel(hoja.W / 2, 9.327, -0.651, hoja.W, 2.614, 0x6b605d, 'oficina')
    } else {
      const n = Math.round(hoja.W / 0.193)
      for (let j = 0; j < n; j++)
        hoja.panel(((j + 0.5) * hoja.W) / n, 5.268, 0.062, 0.085, 2.506, 0xe3e4da)
      if (hoja.W > 0.657) hoja.railing(hoja.W / 2, 7.99, 0.092, hoja.W, 0.742, hierro)
    }
  }
  if (!detalle) {
    band(H - 0.756, 0.218, 1.082, 0xded9cd)
    for (const f of [0.071, 0.408, 0.658, 0.919])
      box(W * f, H + 0.216, 0.097, 0.258, 1.124, 0.268, 0xb6ab97)
  } else
    for (const f of [0.071, 0.408, 0.658, 0.919])
      for (const s of lados) box(W * f + s * 0.047, H + 0.945, 0.109, 0.018, 0.561, 0.018, hierro)
}

function condorNorte(g, detalle) {
  const { W, H, panel, box, band, label } = g
  const rojoFuerte = 0xbe252b
  if (!detalle) {
    band(H - 0.177, 0.306, 0.319, cal)
    panel(W * 0.221, 1.474, 0.046, W * 0.332, 2.703, 0xe4b153, 'cortinaMetal')
    box(W * 0.222, 3.015, 0.166, W * 0.368, 0.737, 0.216, rojoFuerte)
    panel(W * 0.591, 1.859, 0.048, W * 0.311, 3.427, 0x58473f, 'malla')
    for (const f of [0.049, 0.407, 0.772]) box(W * f, 1.759, 0.104, 0.176, 3.282, 0.174, rojoFuerte)
  } else {
    label('EXPRESS', W * 0.215, 3.027, 0.291, W * 0.242, 0.196, cal)
    banderola(g, W * 0.374, 5.435, 'CÓNDOR', 'oro', false, 1.581)
    rejas(g, W * 0.593, 1.861, 0.153, W * 0.315, 3.414, rojoFuerte)
  }
  puertaVieja(g, detalle, W * 0.871, 1.211, 3.193, 0xbe8a57)
  for (const f of [0.247, 0.746])
    ventana(g, detalle, W * f, 4.967, 2.369, 1.384, 0x755431, 'oficina', 0.028, 3)
}

function balconesNorte(g, detalle) {
  const { W, H, p, panel, box, band } = g
  const rojo = p.enladrillado,
    c = 0x7d3e32
  if (!detalle) {
    if (rojo) {
      revestir(g, H - 0.719, 0xd6a9a2, 'ladrillo', 3.716)
      revestir(g, 3.638, 0xa59b86, 'azulejos')
      panel(W * 0.765, 1.874, 0.022, W * 0.431, 3.568, 0xbf664d, 'estuco')
    } else {
      panel(W * 0.5, 1.884, 0.018, W, 3.584, 0xb7d3b2, 'estuco')
      revestir(g, 0.829, 0x86847b, 'piedra')
    }
    band(3.581, 0.184, 0.195, 0xa49787)
    band(H - 0.631, 0.147, 0.259, cal)
    band(H - 0.261, 0.533, 0.466, 0xd6c6a8)
    band(H - 0.061, 0.14, 0.579, cal)
  }
  for (let i = 0; i < 3; i++) {
    const x = (W * (i + 0.5)) / 3
    ventana(g, detalle, x, 5.249, 1.183, 2.882, c, 'visillo', 0.071, 2)
    if (!detalle) {
      panel(x, 4.239, 0.101, 1.157, 0.812, c, 'madera')
      for (const s of lados) panel(x + 0.71 * s, 5.311, 0.058, 0.186, 3.117, cal)
    }
    balcon(g, detalle, x, 3.782, 1.717, piedra, true, 0.621)
    if (rojo && i === 1) {
      ventana(g, detalle, x, 1.891, 1.326, 2.054, c, 'cortina')
      if (detalle) rejas(g, x, 1.914, 0.166, 1.362, 2.14, c)
    } else puertaVieja(g, detalle, x, rojo ? 1.272 : 1.135, 3.111, rojo || i === 0 ? c : 0xbad1ad)
  }
  if (detalle) {
    for (let i = 0; i < Math.floor(W / 0.492); i++)
      box(0.239 + i * 0.492, H - 0.721, 0.267, 0.114, 0.171, 0.164, cal)
    if (!rojo) g.label('VIVA', W * 0.715, 2.436, 0.137, 0.915, 0.211, cal)
  }
}

// Bloques de vidrio translúcido. Las juntas se trazan sólo de cerca,
// manteniendo la retícula clara sobre el azul gris del paño continuo.
export function vidrio(g, detalle, x, b, y = 2.049) {
  const { box, panel } = g,
    h = 1.791
  if (!detalle) {
    panel(x, y, 0.037, b, h, 0xc1d8d3, 'cristal')
    panel(x, y, 0.051, b - 0.048, h - 0.024, 0x98aeaa)
    box(x, y - 0.968, 0.118, b + 0.476, 0.143, 0.218, 0xc6a377)
  } else {
    const n = Math.max(3, Math.round(b / 0.224))
    for (let j = 0; j <= n; j++) panel(x + b * (j / n - 0.5), y, 0.063, 0.033, h, 0xe1e3d5)
    for (let j = 0; j <= 8; j++) panel(x, y + h * (j / 8 - 0.5), 0.064, b, 0.026, 0xd7e0df)
    for (let j = 0; j < n; j++)
      for (let i = 0; i < 8; i++) {
        panel(
          x + b * ((j + 0.5) / n - 0.5),
          y + h * ((i + 0.5) / 8 - 0.5),
          0.061,
          b / n - 0.067,
          0.143,
          (i + j) % 4 === 0 ? 0xb8cac6 : 0x768f91,
        )
      }
    g.frame(x, y, 0.141, b, h, 0xbcb2a2, 0.082, 0.15)
  }
}

function sfida(g, detalle) {
  const { W, H, panel, band, box, label, frame } = g
  const cafe = 0xb77b59,
    ocre = 0xcda576,
    verde = 0x1b7758
  if (!detalle) {
    revestir(g, 0.718, 0xa4a298)
    panel(W / 2, 2.052, 0.017, W, 2.721, cal, 'estuco')
    panel(W * 0.5, 5.751, 0.022, W * 0.453, H - 3.402, cafe, 'estuco')
    for (const s of lados) {
      panel(W * (0.5 + 0.361 * s), 5.613, 0.019, W * 0.268, 4.173, 0xf0ece4, 'estuco')
      panel(W * (0.5 + 0.222 * s), 4.256, 0.029, W * 0.036, 7.381, ocre)
      panel(W * (0.5 + 0.429 * s), 4.489, 0.026, W * 0.056, 1.883, 0xa97c6c)
    }
    band(3.521, 0.083, 0.112, ocre)
    band(5.109, 0.112, 0.183, ocre)
    band(H - 0.298, 0.231, 0.299, ocre)
    box(W / 2, H, 0.136, W * 0.472, 0.202, 0.471, cal)
  }
  for (const [f, b] of [
    [0.092, 0.071],
    [0.184, 0.041],
    [0.255, 0.064],
    [0.344, 0.068],
    [0.455, 0.096],
    [0.56, 0.037],
    [0.61, 0.051],
    [0.717, 0.074],
    [0.802, 0.073],
    [0.879, 0.044],
  ])
    vidrio(g, detalle, W * f, W * b)
  for (const f of [0.303, 0.437, 0.562, 0.697])
    ventana(
      g,
      detalle,
      W * f,
      5.804,
      Math.min(W * 0.106, 1.821),
      1.187,
      0x926e46,
      'visillo',
      0.051,
      3,
    )
  for (const s of lados) {
    for (const [f, b] of [
      [0.245, 0.057],
      [0.328, 0.034],
      [0.402, 0.066],
    ]) {
      ventana(g, detalle, W * (0.5 + f * s), 5.814, b * W, 1.183, 0x805a44, 'visillo', 0.053, 3)
    }
  }
  puertaVieja(g, detalle, W * 0.143, 1.252, 2.907, 0x64462e)
  for (const s of lados) {
    const x = W * (0.5 + s * 0.466),
      izq = s < 0
    if (!detalle) {
      panel(x, 1.621, 0.068, 1.431, 2.988, 0x8e9b97, 'oficina')
      box(x, 2.986, 0.208, 1.671, 0.584, 0.282, verde)
    } else {
      label(izq ? 'BNB 24' : '24 h', x, 2.994, 0.367, 1.45, 0.319, blanco)
      cajero(g, x, 1.147, 0.893, 0.131, verde)
      banderola(g, x - s * 0.509, 4.598, '24 h', 'verde', false, 0.824)
      label(izq ? '5049' : '5059', x - s * 1.411, 3.068, 0.078, 0.551, 0.156, hierro)
    }
  }
  if (!detalle) return
  for (let i = 1; i < 13; i++)
    panel(W * (0.282 + i * 0.036), 5.776, 0.034, 0.023, H - 3.489, 0xdab395)
  for (const s of lados)
    for (let j = 0; j < 7; j++)
      panel(W * (0.5 + s * (0.261 + j * 0.028)), 4.326, 0.031, 0.027, 1.488, gris)
  for (const [d, c] of [
    [0.196, 0x543d35],
    [0.219, 0xc8c5bd],
  ]) {
    const x = W * 0.502 - (d - 0.19) * 3
    label('SFIDA', x, 7.385, d, W * 0.232, 1.038, c)
    label('S.A.', x + W * 0.139, 7.136, d, W * 0.054, 0.387, c)
    label('INVERSIONES', x, 6.659, d, W * 0.278, 0.36, c)
  }
  frame(W / 2, 7.25, 0.156, W * 0.341, 1.697, gris, 0.059, 0.087)
  for (let j = 0; j < 3; j++)
    g.line(
      W * 0.676,
      7.262 + j * 0.178,
      W * 0.685,
      7.439 + j * 0.178,
      0.182,
      0.076,
      [verde, blanco, rojo][j],
    )
  // Numeración de los espacios que se lee sobre el zócalo en 2015.
  for (let i = 0; i <= 12; i++) {
    panel(((i + 0.5) * W) / 13, 0.411, 0.072, 0.027, 0.477, blanco)
    if (i < 12) label(String(17 + i), ((i + 1) * W) / 13, 0.557, 0.08, 0.299, 0.143, blanco)
  }
}

function heladosNorte(g, detalle) {
  const { W, H, box, panel, band, label, line } = g
  if (!detalle) {
    revestir(g, 0.903, 0xa29e93)
    band(H - 0.093, 0.186, 0.264, cal)
    band(H - 1.415, 0.167, 0.124, 0xbeb7a2)
    band(H - 0.384, 0.126, 0.156, cal)
    for (const s of lados) {
      box(W * (0.5 + s * 0.431), H - 0.271, 0.087, 1.324, 0.776, 0.191, cal)
      box(W * (0.5 + s * 0.431), H + 0.147, 0.113, 1.437, 0.132, 0.366, cal)
    }
  }
  for (const f of [0.196, 0.462, 0.772]) {
    ventana(g, detalle, W * f, 5.921, 1.41, 1.65, 0xd9d6c7, 'cortina', 0.033, 4)
    puertaVieja(g, detalle, W * f, f > 0.66 ? 1.91 : 1.221, 2.997, 0xd6d5bd)
  }
  const x = W * 0.767
  if (!detalle) {
    box(x, 3.851, 0.758, W * 0.453, 0.076, 1.551, 0x4293b0, -0.178)
    for (const s of lados) panel(x + s * 1.581, 2.288, 0.043, 1.064, 1.708, 0xb9b94f)
  } else
    for (const s of lados) {
      const a = x + s * 1.581
      g.quad(
        [a - 0.359, 2.312, 0.072],
        [a + 0.359, 2.312, 0.072],
        [a, 1.635, 0.072],
        [a, 1.635, 0.072],
        0xdca35e,
      )
      g.ring(a, 2.525, 0.083, 0.016, 0.016, 0.365, 0xeaaeae)
      g.ring(a + 0.066, 2.792, 0.087, 0.017, 0.023, 0.193, cal)
      label('HELADOS', a, 1.542, 0.087, 1.037, 0.14, rojo)
      const lado = g.plano(x + s * 2.033, 0.058, x + s * 2.033, 1.493)
      lado.line(0, 3.933, 1.433, 3.713, 0.019, 0.056, 0x3b505f)
      lado.line(0, 3.362, 1.433, 3.713, 0.013, 0.046, 0x3b505f)
      line(a - 0.251, 1.893, a + 0.241, 2.143, 0.074, 0.021, 0x9f6c34)
    }
}

function solarAromaNorte(g, detalle) {
  const { W, H, box, panel, r } = g
  if (!detalle) {
    box(W / 2, 5.523, -11.421, W - 0.21, 11.068, 2.347, 0xa75739)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 3; j++) {
        const x = (W * (j + 0.5)) / 3,
          y = 1.419 + i * 2.744
        panel(x, y, -10.178, W / 3, 2.746, 0xcf956f, 'ladrillo')
        panel(x, y, -10.144, 1.319, 1.138, 0x998f83, 'oficina')
      }
    for (const s of lados) {
      box(W * (0.5 + s * 0.479), 4.019, -5.181, 0.336, 8.043, 10.424, s > 0 ? 0xa56654 : 0x9b7351)
    }
  }
  for (let i = 0; i < 10; i++) {
    const x = (W * (i + 0.5)) / 10
    if (!detalle)
      panel(
        x,
        H * 0.503,
        0.057 + 0.012 * (i % 2),
        W * 0.102,
        H - 0.098,
        i % 3 === 1 ? 0xc5977e : 0xcdcabf,
        'metal',
      )
    else {
      if (i !== 4)
        panel(
          x,
          1.652 + r() * 0.577,
          0.119,
          W * (0.031 + r() * 0.064),
          0.446 + r() * 0.571,
          0xc1bbab,
          'afiches',
        )
      for (let j = 0; j < 7; j++)
        panel(
          x + (r() - 0.5) * W * 0.094,
          1.052 + r() * 1.459,
          0.139,
          0.029,
          r() * 0.26 + 0.046,
          0xe2dac3,
        )
    }
  }
}

function sagradoNorte(g, detalle) {
  const { W, H, p, box, band, panel, label, frame } = g
  const ochava = p.ochava,
    frente = p.calle === '6 DE OCTUBRE' && !ochava
  const n = ochava ? 1 : frente ? 2 : 3,
    tono = 0x7a6656
  if (!detalle) {
    revestir(g, 0.682, 0xafa08e)
    band(H - 0.124, 0.216, 0.296, cal)
    band(3.669, 0.192, 0.427, 0xcbbea9)
    band(6.811, 0.188, 0.483, 0xc7b9a3)
    if (frente) {
      box(W * 0.379, 7.442, 0.238, W * 0.749, 7.362, 0.462, 0xeee3d4)
      panel(W * 0.394, 1.989, 0.038, W * 0.768, 3.384, 0xebbc59, 'estuco')
    }
  }
  for (let i = 0; i < n; i++) {
    const x = frente ? W * (i ? 0.865 : 0.378) : (W * (i + 0.5)) / n
    const b = frente ? (i ? 1.143 : 3.264) : ochava ? 1.866 : 2.573
    for (const y of [5.247, 8.526]) {
      ventana(
        g,
        detalle,
        x,
        y,
        b,
        frente && i === 0 ? 1.744 : 1.427,
        tono,
        'visillo',
        frente && i === 0 ? 0.49 : 0.043,
        Math.max(2, Math.round(b / 0.692)),
      )
    }
    if (ochava) {
      if (!detalle) {
        panel(x, 1.577, 0.044, 1.389, 2.821, 0xc1b7a7, 'malla')
        box(x, 3.187, 0.173, 2.283, 0.482, 0.25, cal)
      } else label('FARMACIA', x, 3.199, 0.319, 2.121, 0.285, rojo)
    } else if (!frente) {
      ventana(g, detalle, x, 1.981, 1.825, 1.64, 0x6e4d34, 'cortina')
      if (detalle) rejas(g, x, 1.981, 0.22, 1.839, 1.654)
    }
  }
  if (!frente) return
  if (!detalle) {
    panel(W * 0.239, 1.732, 0.078, W * 0.362, 1.856, 0xf0dfc5, 'gastronomia')
    panel(W * 0.579, 1.594, 0.061, 1.395, 2.928, 0xbfbcb7, 'abarrotes')
    panel(W * 0.854, 2.044, 0.081, 0.939, 1.898, 0xe9e6d3, 'botica')
    box(W * 0.337, 3.165, 0.163, W * 0.553, 0.411, 0.188, 0xe7bc47)
    box(W * 0.243, 0.475, 0.107, W * 0.392, 0.671, 0.157, 0xf0d9a9)
  } else {
    label('Stege', W * 0.243, 0.556, 0.207, 1.677, 0.335, 0x235386)
    label('HAMBURGUESAS', W * 0.342, 3.162, 0.264, 2.862, 0.181, rojo)
    frame(W * 0.854, 2.044, 0.179, 0.963, 1.893, 0x724b39, 0.078)
    g.lamp(W * 0.684, 3.761, 0.449)
    const a = W * 0.945
    box(a, 4.476, 1.179, 0.12, 1.073, 2.018, cal)
    for (const s of lados) {
      label('FARMACIA', a + s * 0.078, 4.653, 1.173, 1.881, 0.312, rojo, (-s * Math.PI) / 2)
      label(
        'Sagrado Corazón',
        a + s * 0.078,
        4.261,
        1.167,
        1.856,
        0.164,
        0x2b4972,
        (-s * Math.PI) / 2,
      )
    }
  }
}

export const aromaOriente = {
  farmaciaAromaNorte,
  tiendaAromaNorte,
  cajeroBCPNorte,
  fieOctubreNorte,
  condorNorte,
  balconesNorte,
  sfida,
  heladosNorte,
  solarAromaNorte,
  sagradoNorte,
}
