import { ventana } from './carpinteria'
import { plantaBaja, banderola, toldo } from './localesCentro'
import { rejas } from './edificiosPagador'
import {
  cal,
  blanco,
  gris,
  oscuro,
  vino,
  pino,
  hierro,
  piedra,
  rojo,
  lados,
  revestir,
  puertaVieja,
  fronton,
  cajero,
} from './octubreNortePiezas'

function entelRodriguez(g, detalle) {
  const { W, H, p, panel, box, band, label } = g
  const n = p.ochava ? 1 : 3,
    marron = 0x5c4133
  if (!detalle) {
    revestir(g, 0.784, 0xa48e77)
    panel(W / 2, 4.269, 0.018, W, 1.688, 0xefe0c9, 'estuco')
    panel(W / 2, 7.844, 0.022, W, 1.603, 0xf1dfc7, 'estuco')
    band(H - 0.091, 0.169, 0.212, 0xc7ab8c)
  }
  for (let i = 0; i < n; i++) {
    const x = (W * (i + 0.5)) / n
    ventana(g, detalle, x, 6.093, 1.074, 1.468, marron, 'visillo', 0.041)
    if (detalle) for (const t of lados) panel(x, 6.093 + t * 0.194, 0.14, 1.074, 0.048, marron)
  }
  if (!p.ochava) {
    puertaVieja(g, detalle, 0.298 * W, 1.412, 3.004, marron)
    puertaVieja(g, detalle, 0.663 * W, 1.643, 3.007, marron)
    if (detalle) {
      // Caja alta de venta cerrada junto al punto de llamadas.
      box(W * 0.796, 1.011, 0.382, 1.278, 1.738, 0.748, 0xab3830)
      panel(W * 0.796, 1.081, 0.774, 1.163, 1.269, 0xce3931, 'metal')
      box(W * 0.796, 1.968, 0.432, 1.299, 0.281, 0.699, 0xa33327, -0.248)
      label('Coca Cola', W * 0.792, 1.96, 0.823, 1.065, 0.222, cal)
    }
  } else {
    if (!detalle) {
      band(1.879, 3.653, 0.062, blanco)
      panel(W * 0.5, 1.528, 0.114, W * 0.576, 2.826, 0xc8c9b6, 'celulares')
      box(W * 0.5, 3.38, 0.153, W - 0.209, 1.193, 0.324, 0x2679ab)
    } else {
      panel(W * 0.399, 3.591, 0.326, W * 0.717, 0.694, cal)
      label('punto', W * 0.283, 3.567, 0.344, W * 0.354, 0.291, 0x2679bd)
      label('entel', W * 0.673, 3.236, 0.347, W * 0.34, 0.331, cal)
      g.frame(W * 0.5, 1.513, 0.172, W * 0.578, 2.814, cal, 0.108, 0.093)
    }
  }
}

function casaCanelaNorte(g, detalle) {
  const { W, H, panel, band } = g
  if (!detalle) {
    revestir(g, 0.931, piedra)
    for (const y of [1.883, 2.997]) panel(W / 2, y, 0.03, W, 0.326, 0xe3c7a9)
    band(3.832, 0.112, 0.123, piedra)
    band(H - 0.024, 0.116, 0.197, 0xdfb08c)
  }
  plantaBaja(g, detalle, g.p.locales, 3.036)
  for (let j = 0; j < 3; j++) {
    const x = (W * (j + 0.5)) / 3
    ventana(g, detalle, x, 5.614, 1.476, 1.259, 0x72402f, 'visillo')
    if (detalle) rejas(g, x, 5.623, 0.173, 1.487, 1.288, 0x49332c)
  }
}

function muroRojoNorte(g, detalle) {
  const { W, H, panel, band, label } = g
  if (!detalle) {
    revestir(g, 0.987, 0xb3977d)
    panel(W / 2, 4.129, 0.021, W, 1.866, 0xb02c31, 'estuco')
    panel(W * 0.936, 2.103, 0.019, W * 0.126, 2.149, 0xcd764f, 'estuco')
    band(H - 0.206, 0.148, 0.246, gris)
    band(H - 0.065, 0.134, 0.386, cal)
  }
  for (const f of [0.151, 0.439, 0.792])
    puertaVieja(g, detalle, W * f, f > 0.5 ? 2.589 : 1.426, 3.345, 0xe6e1d4)
  if (detalle) {
    panel(W * 0.291, 1.973, 0.052, 0.326, 1.666, 0xc12f2e)
    label('ORURO', W * 0.565, 1.249, 0.057, 0.81, 0.141, 0x1e6742)
    banderola(g, W * 0.453, 4.472, 'FARMACIA', 'blanco', false, 1.994)
  }
}

// Pintura de la sede que ocupaba la vivienda en las panorámicas de 2015.
function casaMuralNorte(g, detalle) {
  const { W, H, box, panel, band, label, line } = g
  const verde = 0x35673d
  if (!detalle) {
    revestir(g, 0.892, 0xa99075)
    band(H - 0.148, 0.254, 0.424, cal)
    band(H - 0.358, 0.17, 0.234, 0xb99168)
    panel(W * 0.184, 2.279, 0.044, 1.252, 1.544, verde)
    panel(W * 0.75, 2.077, 0.046, 0.683, 1.817, 0xe0dac8, 'visillo')
  }
  puertaVieja(g, detalle, W * 0.519, 1.82, 2.849, pino)
  if (!detalle) return
  rejas(g, W * 0.75, 2.077, 0.159, 0.683, 1.818, vino)
  label('Movimiento', W * 0.487, 4.568, 0.061, W * 0.844, 0.408, verde)
  label('Demócrata Social', W * 0.482, 3.982, 0.062, W * 0.963, 0.437, verde)
  label('ORURO', W * 0.542, 3.399, 0.062, W * 0.392, 0.307, rojo)
  for (let j = 0; j < 8; j++) {
    const f = (j * Math.PI) / 4
    line(
      W * 0.184,
      2.565,
      W * 0.184 + 0.287 * Math.cos(f),
      2.565 + 0.287 * Math.sin(f),
      0.083,
      0.044,
      0xf6cc42,
    )
  }
  panel(W * 0.184, 1.906, 0.069, 1.036, 0.509, cal)
  label('ORURO', W * 0.184, 1.898, 0.084, 0.876, 0.148, rojo)
  for (const [i, c] of [rojo, 0xf7ca41, verde].entries())
    panel(W - 0.234, 2.542 - 0.32 * i, 0.068, 0.34, 0.32, c)
  box(W - 0.587, 2.219, 0.143, 0.252, 0.417, 0.167, gris)
}

// Tras la cornisa común quedan tres portadas en piedra y cuatro en
// terracota. Algunas se transformaron en cajeros sin alterar el frontón.
function portadasLeon(g, detalle) {
  const { W, H, p, panel, band, box, label, line, frame } = g
  const bank = p.cajeros,
    moldura = bank ? 0xe6d9c1 : 0xaca295
  if (!detalle) {
    revestir(g, 0.913, 0xa89374)
    revestir(g, H - 0.662, bank ? 0xd6846d : 0xc4bbab, 'estuco', 0.914)
    for (let y = 1.147; y < H - 0.5; y += 0.592)
      panel(W / 2, y, 0.021, W, 0.043, bank ? 0xc89a7e : 0x958673)
    band(H - 0.48, 0.139, 0.223, moldura)
    band(H - 0.284, 0.299, 0.317, 0xc8bc9e)
    band(H - 0.139, 0.073, 0.435, 0x79675a)
    band(H - 0.046, 0.109, 0.611, 0xb3aa9e)
  } else {
    for (let j = 1; j < Math.ceil(W / 1.868); j++) {
      const x = (j * W) / Math.ceil(W / 1.868)
      box(x, H - 0.433, 0.224, 0.124, 0.231, 0.298, moldura)
    }
  }
  const puertas = bank ? [0.109, 0.352, 0.61, 0.866] : [0.177, 0.461, 0.839]
  for (const [i, f] of puertas.entries()) {
    const x = W * f,
      atm = bank && i % 2 === 0,
      arco = !bank && i === 0,
      b = atm ? 1.308 : 1.672
    if (atm) {
      const verde = i === 0,
        c = verde ? 0x278c67 : 0x223c81
      if (!detalle) {
        panel(x, 1.731, 0.076, b, 3.201, 0x837466, 'oficina')
        box(x, 3.056, 0.133, b + 0.081, 0.467, 0.211, c)
      } else {
        label(
          verde ? 'Mercantil' : 'Banco Unión',
          x,
          3.058,
          0.251,
          b - 0.099,
          0.161,
          verde ? cal : 0xf3c63b,
        )
        cajero(g, x, 1.097, b * 0.727, 0.127, c)
        if (verde) banderola(g, x - 0.337, 4.312, 'hielo', 'blanco', false, 1.637)
      }
    } else puertaVieja(g, detalle, x, b, 3.067, bank ? 0x643c2a : 0x703426)
    if (arco) {
      if (!detalle) g.arch(x, 3.294, 0.188, b / 2, 0.692, 0.196, moldura, oscuro)
      else
        for (let k = 1; k < 10; k++) {
          const a = (k * Math.PI) / 10
          line(
            x,
            3.297,
            x + Math.cos(a) * b * 0.5,
            3.297 + 0.682 * Math.sin(a),
            0.201,
            0.027,
            0x936543,
          )
        }
    } else if (detalle) fronton(g, x, 3.634, b + 0.341, 0.577, moldura)
    if (!detalle) {
      for (const s of lados)
        box(x + s * (b * 0.5 + 0.085), 1.826, 0.087, 0.17, 3.422, 0.167, moldura)
      if (!arco) box(x, 3.389, 0.094, b + 0.263, 0.237, 0.171, moldura)
    } else if (!bank && i !== 1) {
      for (const s of lados) panel(x + s * 0.344, 1.978, 0.151, 0.531, 1.856, 0xf2e3ca, 'afiches')
    }
    if (detalle && i === 1) frame(x + 0.038, 3.378, 0.197, 0.153, 0.097, gris, 0.022, 0.058)
  }
}

function bodegaLeon(g, detalle) {
  const { W, H, panel, band, box, label } = g
  if (!detalle) {
    revestir(g, 0.739, 0xb5a07b)
    for (let j = 0; j < 7; j++) panel(W / 2, 1.159 + j * 0.575, 0.022, W, 0.058, 0xb18244)
    band(H - 0.189, 0.318, 0.461, cal)
    band(H - 0.512, 0.242, 0.291, 0xc88e43)
    for (const x of [0.293 * W, 0.777 * W]) {
      box(x, 2.701, 0.079, 0.351, 4.089, 0.155, 0xcd9951)
      box(x, 4.676, 0.117, 0.506, 0.278, 0.234, 0xc78748)
    }
  }
  puertaVieja(g, detalle, W * 0.535, 1.917, 3.232, pino)
  puertaVieja(g, detalle, W * 0.117, 1.033, 3.028, 0x855445)
  if (detalle) {
    fronton(g, W * 0.535, 3.596, 2.339, 0.638, 0xcf9954)
    box(W * 0.538, 3.325, 0.328, 3.032, 0.824, 0.104, cal)
    panel(W * 0.417, 3.325, 0.393, 0.883, 0.822, hierro)
    label('HUARI', W * 0.417, 3.339, 0.407, 0.745, 0.177, rojo)
    label('BODEGA', W * 0.595, 3.463, 0.407, 1.314, 0.285, 0x275639)
  }
}

function volcanNorte(g, detalle) {
  const { W, H, panel, box, band, label, quad } = g
  if (!detalle) {
    revestir(g, 5.246, 0xe8e7e0, 'azulejos')
    box(W / 2, 10.261, 0.487, W - 0.032, H - 5.165, 1.005, 0xe1b57c)
    band(5.293, 0.307, 1.154, cal)
    band(H - 0.037, 0.121, 1.232, 0xbe8f53)
    for (let i = 0; i < 5; i++) {
      const x = W * 0.467 + i * 0.393
      box(x, 10.41, 1.253, 0.171, H - 5.09, 0.662, 0xb77e4b)
      box(x, 10.41, 1.596, 0.116, H - 5.19, 0.041, 0xefd19d)
    }
  }
  for (let i = 0; i < 3; i++)
    ventana(g, detalle, W * 0.5, 7.12 + i * 3.146, W - 0.528, 1.991, 0x77533a, 'oficina', 1.022, 7)
  for (const x of [W * 0.251, W * 0.749]) {
    puertaVieja(g, detalle, x, W * 0.378, 3.055, pino, 0.041, 4)
    if (!detalle) {
      panel(x, 4.234, 0.042, W * 0.471, 1.276, cal)
      g.frame(x, 4.227, 0.121, W * 0.472, 1.341, hierro, 0.061, 0.113)
    } else {
      const a = x - W * 0.181
      quad(
        [a - 0.271, 4.232, 0.14],
        [a + 0.268, 4.232, 0.14],
        [a, 4.784, 0.14],
        [a, 4.784, 0.14],
        0x444646,
      )
      quad(
        [a - 0.17, 4.358, 0.149],
        [a + 0.166, 4.358, 0.149],
        [a, 4.713, 0.149],
        [a, 4.713, 0.149],
        rojo,
      )
      label('Volcán S.R.L.', x + 0.291, 4.432, 0.14, W * 0.345, 0.251, rojo)
      label('Construcciones', x + 0.115, 4.019, 0.14, W * 0.38, 0.222, hierro)
    }
  }
}

function tapialFotosNorte(g, detalle) {
  const { W, H, panel, band, label, line } = g
  if (!detalle) {
    revestir(g, 0.816, 0xa28269)
    band(H - 0.177, 0.212, 0.167, 0xbdad8f)
    band(H - 1.027, 0.103, 0.079, 0x6c7775)
    panel(W * 0.376, 1.774, 0.069, 1.59, 3.261, 0xaeb7ad, 'afiches')
    panel(W * 0.141, 1.788, 0.056, 0.542, 1.669, 0x293f70)
  } else {
    const letras = 'FOTOCOPIAS'
    for (let j = 0; j < letras.length; j++)
      label(letras[j], W * 0.141, 2.47 - 0.152 * j, 0.069, 0.121, 0.128, cal)
    for (let j = 0; j < 3; j++) {
      const x = ((j + 0.5) * W) / 3,
        y = H - 0.661
      for (const a of lados)
        for (const b of lados) line(x + 0.284 * a, y, x, y + 0.262 * b, 0.056, 0.034, 0xdbc697)
    }
  }
  puertaVieja(g, detalle, W * 0.823, 1.059, 3.377, 0x78756a)
}

function casaCedroNorte(g, detalle) {
  const { W, H, band } = g
  const cedro = 0xb57b3f
  if (!detalle) {
    revestir(g, 0.917, 0xdeb887, 'azulejos')
    band(4.584, 0.148, 0.176, cedro)
    band(H - 0.47, 0.153, 0.144, cedro)
    band(H - 0.29, 0.241, 0.284, 0xd19f70)
    band(H - 0.096, 0.092, 0.437, cedro)
  }
  for (let i = 0; i < 3; i++) {
    const x = (W * (i + 0.5)) / 3
    puertaVieja(g, detalle, x, 1.411, 3.394, cedro)
    ventana(g, detalle, x, 6.519, 1.301, 1.873, 0x916034, 'cortina')
  }
}

function vivaLeon(g, detalle) {
  const { W, H, p, box, band, panel, label, ring } = g
  if (p.ochava) {
    if (!detalle) {
      revestir(g, 1.09, 0xd49239, 'azulejos')
      panel(W * 0.5, 1.542, 0.066, W * 0.571, 2.828, 0xb4b6ac, 'malla')
      band(H - 0.221, 0.378, 0.176, 0xb3a892)
    } else {
      rejas(g, W * 0.5, 1.542, 0.167, W * 0.578, 2.831)
      box(W - 0.206, 3.619, 0.133, 0.126, 1.89, 0.089, 0x3464a8)
    }
    return
  }
  const x = W * 0.431
  if (!detalle) {
    panel(W * 0.198, 1.489, 0.089, 1.614, 2.692, 0xb4b4a5, 'malla')
    panel(W * 0.759, 1.569, 0.089, 1.744, 2.83, 0xc7c4ae, 'abarrotes')
    toldo(g, W * 0.764, 3.263, 2.412, 0x91b242, false, 1.055)
    band(H - 0.068, 0.083, 0.181, gris)
  } else {
    rejas(g, W * 0.198, 1.489, 0.157, 1.614, 2.689)
    ring(x, 3.769, 0.058, 0.034, 0.034, 0.629, cal)
    label('VIVA', x, 3.764, 0.078, 0.987, 0.273, 0x8fa843)
    label('Señal', x - 1.397, 3.779, 0.077, 0.877, 0.25, cal)
    for (const r of [0.912, 1.195, 1.481])
      for (let j = -4; j < 4; j++) {
        const q = (j) => [x + r * Math.cos(j * 0.132), 3.769 + r * Math.sin(j * 0.132)]
        g.line(...q(j), ...q(j + 1), 0.072, 0.077, cal)
      }
    box(W * 0.905, 1.009, 0.48, 1.093, 1.715, 0.673, 0xab6843)
    box(W * 0.905, 1.852, 0.503, 1.105, 0.066, 0.871, 0x93422f, -0.3)
  }
}

export const leonPoniente = {
  entelRodriguez,
  casaCanelaNorte,
  muroRojoNorte,
  casaMuralNorte,
  portadasLeon,
  bodegaLeon,
  volcanNorte,
  tapialFotosNorte,
  casaCedroNorte,
  vivaLeon,
}
