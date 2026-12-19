import { rotonda } from './esquinaCircular'
import { banderola } from './localesCentro'
import { cal, hierro, lados, vidrios } from './octubreNortePiezas'
import { puerta } from './octubreSurOficios'
import { azul, bronce, cartel, negro, rojo, tienda } from './octubreCentroPiezas'

const madera = 0x865333,
  opalo = 0xc6d6d3,
  piedra = 0xb7a287

// La carpintería baja del lado de la 6 tiene tres arcos concéntricos
// en la cabeza de cada módulo. Los rieles recorren también las puertas.
function verja(g, x, b, antepecho = 0.515) {
  const { arch, panel } = g,
    n = Math.max(2, Math.round(b / 0.768)),
    lo = antepecho,
    hi = 2.387
  for (let i = 0; i < n; i++) {
    const a = x + b * ((i + 0.5) / n - 0.5)
    for (let k = 0; k < 3; k++)
      arch(
        a,
        hi,
        0.201,
        (b * (0.221 + 0.125 * k)) / n,
        0.158 + k * 0.119,
        0.028,
        negro,
        null,
        8,
        0.011,
      )
  }
  for (const y of [lo, 1.34, hi, 2.819]) panel(x, y, 0.212, b, 0.035, negro)
  for (let i = 0; i <= 3 * n; i++) {
    const h = i % 3 ? hi : 2.823
    panel(x + b * (i / (3 * n) - 0.5), (lo + h) / 2, 0.213, 0.024, h - lo, negro)
  }
}
function letreroOptica(g, x, d) {
  g.box(x, 3.522, d, 0.723, 1.361, 0.105, rojo)
  const nombre = 'ÓPTICA'
  for (let j = 0; j < nombre.length; j++)
    g.label(nombre[j], x, 4.064 - j * 0.212, d + 0.067, 0.295, 0.178, cal)
}

// Las casas contiguas se ven bajo un mismo dintel. A la altura de Sucre
// los paños de ambos lados pasan al cilindro de la ochava sin cambio de cota.
export function prismaOptica(g, detalle, miradorCurvo) {
  const { W, H, p, band, box, panel } = g,
    sucre = p.calle === 'SUCRE'
  const n = sucre ? 1 : 3,
    b = W / n
  if (!detalle) {
    band(1.511, 2.906, 0.029, negro)
    for (const y of [0.517, 1.612]) band(y, 0.079, 0.046, cal)
    band(H - 0.116, 0.136, 0.385, hierro)
    band(3.599, 1.348, 0.427, cal)
    band(4.242, 0.157, 0.465, negro)
    band(6.189, 0.193, 0.414, negro)
  }
  for (let i = 0; i < n; i++) {
    // Los dos cuartos de círculo se mantienen en los extremos de los
    // miradores que no forman parte de la esquina redonda.
    const l = i * b,
      r = (i + 1) * b
    if (sucre || i === 0) {
      if (!detalle) {
        box((l + r) / 2, 5.201, 0.191, b, 1.838, 0.414, cal)
        box((l + r) / 2, 6.782, 0.151, b, 1.157, 0.321, cal)
      }
      vidrios(
        g,
        detalle,
        l + b / 2,
        5.213,
        b - 0.135,
        1.824,
        0.416,
        opalo,
        true,
        Math.round(b / 0.756),
        0x8e816c,
      )
    } else {
      miradorCurvo(g, detalle, l + 0.035, r - 0.035, 3.126, 3.273, 0.592, cal, 'cristal', 0.589)
    }
    if (sucre) {
      tienda(g, detalle, W * 0.599, W * 0.764, 2.791, 'optica', 0xb8b6ad, negro)
      if (detalle) {
        panel(W * 0.11, 1.609, 0.057, W * 0.204, 2.637, 0xadb0a9, 'afiches')
        verja(g, W * 0.599, W * 0.764, 0.251)
        panel(W * 0.373, 5.228, 0.487, 0.628, 0.372, cal)
        g.label('ALQUILER', W * 0.373, 5.236, 0.496, 0.533, 0.102, hierro)
      }
      continue
    }
    const rev = i === 1 ? -1 : 1,
      x = l + b * (0.5 - rev * 0.116),
      u = l + b * (0.5 + rev * 0.322)
    puerta(g, detalle, u, Math.min(1.397, b * 0.221), 2.692, 0x885032, negro, 0.061)
    if (!detalle) {
      panel(
        x,
        1.669,
        0.067,
        b * 0.632,
        2.263,
        i === 2 ? 0xd0c4b3 : i ? 0xe4bb49 : 0xc6c5ba,
        i === 2 ? 'ropa' : i ? 'lona' : 'optica',
      )
      g.frame(x, 1.669, 0.163, b * 0.635, 2.268, hierro, 0.076, 0.13)
    } else {
      verja(g, x, b * 0.636)
      for (let k = -2; k < 3; k++) panel(u + k * 0.169, 2.627, 0.226, 0.023, 0.453, negro)
      if (i === 0) letreroOptica(g, l + b * 0.497, 0.513)
    }
  }
}
function esquinaPrismaSeis(g, detalle) {
  const { pasos, paño, losa, punto } = rotonda(g)
  if (!detalle) {
    losa(0.114, 2.824, 0.043, negro)
    losa(2.928, 1.333, 0.427, cal)
    losa(4.163, 0.157, 0.465, negro)
    losa(4.319, 1.837, 0.394, opalo)
    losa(6.092, 0.193, 0.414, negro)
    losa(6.275, 1.124, 0.311, cal)
    losa(g.H - 0.184, 0.136, 0.385, hierro)
  }
  for (let j = 0; j < pasos; j++) {
    const t = paño(j, 0.082),
      u = paño(j, 0.421)
    if (!detalle) {
      if (j > 0 && j < pasos - 1)
        t.panel(t.W / 2, 1.509, 0.014, t.W, 2.628, 0xb3a587, j % 3 ? 'cristal' : 'optica')
      u.panel(u.W / 2, 5.213, 0.007, u.W, 1.824, opalo, 'visillo')
      continue
    }
    if (j % 2 === 0) {
      u.panel(0, 5.204, 0.033, 0.041, 1.822, 0x897b69)
      t.panel(0, 1.539, 0.093, 0.069, 2.765, negro)
    }
    for (const y of [0.517, 1.612]) t.panel(t.W / 2, y, 0.107, t.W, 0.078, cal)
    u.panel(u.W / 2, 5.72, 0.035, u.W, 0.037, 0x897b69)
  }
  if (detalle) {
    const t = g.plano(...punto(6, 0.486), ...punto(8, 0.486))
    letreroOptica(t, t.W / 2, 0.018)
  }
}

// Antepechos de laja y carpintería de madera, a veces en paños planos,
// a veces en mirador facetado. El piso superior vuela más hacia la calle.
function pañoBiblica(g, detalle, y, d, c, b, hueco = 3) {
  const { panel, box } = g
  if (!detalle) {
    panel(b / 2, y + 0.535, d + 0.009, b, 1.058, piedra, 'piedra')
    box(b / 2, y + 1.083, d + 0.027, b, 0.104, 0.143, cal)
    box(b / 2, y + 2.79, d + 0.015, b, 0.147, 0.132, cal)
  } else {
    for (let j = 0; j < 6; j++) {
      const a = y + 0.044 + j * 0.158
      panel(b / 2, a, d + 0.019, b, 0.012, 0x806e58)
      for (let i = j % 2 ? 0.283 : 0.074; i < b; i += 0.592)
        panel(i, a + 0.074, d + 0.019, 0.012, 0.145, 0x806e58)
    }
  }
  vidrios(g, detalle, b / 2, y + 1.934, b - 0.031, 1.589, d + 0.029, c, true, hueco, madera)
}
function miradorBiblica(g, detalle, x, b, y, vuelo, c) {
  const alas = 0.422
  const puntos = [
    [x - b / 2, 0],
    [x - b / 2 + alas, vuelo],
    [x + b / 2 - alas, vuelo],
    [x + b / 2, 0],
  ]
  for (let j = 0; j < 3; j++) {
    const a = puntos[j],
      z = puntos[j + 1],
      t = g.plano(...a, ...z)
    pañoBiblica(t, detalle, y, 0.019, c, t.W, j === 1 ? Math.max(2, Math.round(t.W / 0.574)) : 1)
    if (!detalle) {
      t.box(0.011, y + 1.918, 0.089, 0.083, 1.628, 0.052, madera)
      for (const h of [y, y + 2.895])
        g.quad([a[0], h, 0], [a[0], h, a[1]], [z[0], h, z[1]], [z[0], h, 0], cal)
    }
  }
}
function biblicaSeis(g, detalle) {
  const { W, H, p, box, panel, band, label } = g
  const nucleo = p.ochava,
    sucre = p.calle === 'SUCRE',
    n = nucleo ? 1 : sucre ? 2 : 3,
    b = W / n
  if (!detalle) {
    band(0.523, 0.818, 0.047, 0x806756)
    band(6.462, 0.311, 0.692, cal)
    band(H - 0.497, 0.737, 0.826, 0xb48d70)
    band(H - 0.127, 0.164, 0.893, cal)
    band(9.633, 0.178, 0.842, piedra)
  } else {
    for (let x = 0.076; x < W; x += 0.123) panel(x, H - 0.497, 0.837, 0.017, 0.665, 0x816650)
  }
  for (let i = 0; i < n; i++) {
    const x = b * (i + 0.5),
      angosto = !nucleo && !sucre && i === 1
    if (!detalle) {
      for (const s of lados)
        box(x + s * (b * 0.5 - 0.117), 8.086, 0.234, 0.243, 3.312, 0.513, 0xe8dcc3)
      box(x, 8.055, 0.191, b, 3.005, 0.409, 0xdcc9ac)
    }
    if (nucleo || sucre || angosto) {
      pañoBiblica(
        g.plano(i * b + 0.269, 0, (i + 1) * b - 0.269, 0),
        detalle,
        3.457,
        0.042,
        i ? 0xa46361 : 0xbfb69c,
        b - 0.538,
        Math.max(2, Math.round((b - 0.431) / 0.648)),
      )
    } else miradorBiblica(g, detalle, x, b - 0.235, 3.457, 0.628, i ? 0xaa605d : 0xafb1a4)
    if (nucleo || (!sucre && i === 0))
      miradorBiblica(g, detalle, x, b - 0.228, 6.613, 0.78, 0x88a2ab)
    else
      pañoBiblica(
        g.plano(i * b + 0.277, 0, (i + 1) * b - 0.277, 0),
        detalle,
        6.613,
        0.42,
        0xc2b2a4,
        b - 0.554,
        4,
      )
  }
  if (nucleo) {
    tienda(g, detalle, W * 0.497, W * 0.849, 2.857, 'cortinaMetal', 0x983733, 0x753931)
    if (!detalle) box(W / 2, 3.384, 0.253, W * 0.992, 1.184, 0.456, azul)
    else {
      g.frame(W / 2, 3.384, 0.515, W * 0.956, 1.149, cal, 0.041, 0.051)
      for (const [i, palabra] of ['SOCIEDAD', 'BÍBLICA', 'BOLIVIANA'].entries())
        label(palabra, W * 0.665, 3.692 - i * 0.296, 0.529, W * 0.565, 0.194, cal)
      for (const s of lados) {
        const x = W * 0.194
        g.quad(
          [x, 3.648, 0.53],
          [x + s * 0.349, 3.79, 0.53],
          [x + s * 0.349, 3.227, 0.53],
          [x, 3.131, 0.53],
          cal,
        )
        g.line(x, 3.026, x + s * 0.378, 3.111, 0.537, 0.044, cal)
      }
    }
  } else if (sucre) {
    for (let i = 0; i < 2; i++) {
      const x = b * (i + 0.5)
      if (!detalle) {
        panel(x, 1.649, 0.076, b - 0.121, 2.997, 0x888877, 'cristal')
        for (const s of lados)
          box(x + s * (b / 2 - 0.067), 1.635, 0.202, 0.149, 3.112, 0.388, 0xb28066)
        box(x, 0.527, 0.17, b - 0.15, 0.859, 0.143, hierro)
      } else {
        g.railing(x, 0.457, 0.216, b - 0.198, 2.585, negro)
        box(x, 2.059, 0.235, b - 0.18, 0.053, 0.051, hierro)
      }
    }
  } else {
    tienda(g, detalle, W * 0.166, b * 0.812, 2.779, 'optica', 0xdbd2bc, bronce)
    puerta(g, detalle, W * 0.498, 1.328, 2.938, 0x926944, madera)
    tienda(g, detalle, W * 0.835, b * 0.677, 2.936, 'cristal', 0xb5a098, 0x793f3a)
    cartel(g, detalle, 'ÓPTICA', W * 0.166, 3.192, b * 0.937, 0.828, 0x5f99b8, negro, 0.387)
    if (detalle) {
      label('OFERTAS', W * 0.835, 2.385, 0.227, b * 0.612, 0.314, cal)
      banderola(g, W * 0.334, 2.767, 'ÓPTICA', 'azul', true)
    }
  }
}
export const esquinasSucreSeis = { esquinaPrismaSeis, biblicaSeis }
