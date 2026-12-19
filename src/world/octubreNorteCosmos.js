import { rotonda } from './esquinaCircular'
import {
  cal,
  blanco,
  gris,
  oscuro,
  hierro,
  rojo,
  lados,
  revestir,
  puertaVieja,
  vidrios,
} from './octubreNortePiezas'

const miel = 0x9c7641,
  teja = 0x80302b,
  alabastro = 0xf4eddf,
  marmol = 0x3c3434
const nivelesCosmos = [5.744, 8.58]

// La esquina tiene la puerta recta y dos plantas corridas en curva.
// Las pilastras se interrumpen en la imposta de la confitería.
function cosmosNorte(g, detalle) {
  const { W, H, p, panel, box, band } = g
  const rotondaCosmos = p.curva && rotonda(g),
    lado6 = p.calle === '6 DE OCTUBRE'
  const marco = (t, x, y, b, d, hojas) => {
    vidrios(t, detalle, x, y, b, 1.32, d, 0xcab89e, true, hojas, miel)
    if (!detalle) {
      t.box(x, y - 0.711, d, b + 0.063, 0.079, 0.113, teja)
      t.box(x, y + 0.698, d, b + 0.06, 0.084, 0.123, miel)
    } else t.panel(x, y + 0.39, d + 0.047, b, 0.039, miel)
  }
  const nervadura = (t, x, d) => {
    for (const s of lados) t.box(x + s * 0.128, 7.161, d, 0.168, 6.56, 0.178, teja)
    t.box(x, 6.982, d - 0.088, 0.42, 7.124, 0.179, alabastro)
  }
  if (!detalle) {
    // Juntas de cerámica negra, zócalos y franja horizontal en latón.
    revestir(g, 3.58, marmol, 'azulejos')
    band(2.483, 0.085, 0.055, 0xbaab8d)
    band(3.658, 0.194, 0.263, alabastro)
  }
  if (rotondaCosmos) {
    const { losa, pasos, punto } = rotondaCosmos
    if (!detalle) {
      losa(3.493, H - 3.493, 0.226, alabastro)
      losa(H - 0.058, 0.098, 0.289, teja)
      panel(W / 2, 1.715, 0.105, 1.892, 3.27, 0xaca693, 'cortinaMetal')
      box(W / 2, 3.368, 0.136, 2.041, 0.146, 0.268, gris)
      for (const s of lados) box(W / 2 + 1.037 * s, 1.799, 0.087, 0.144, 3.482, 0.208, oscuro)
    }
    for (let j = 0; j < pasos; j += 2) {
      const t = g.plano(...punto(j, 0.299), ...punto(j + 2, 0.299))
      for (const y of nivelesCosmos) marco(t, t.W / 2, y, t.W + 0.04, 0, 2)
    }
    if (!detalle) {
      for (const i of [2, 8]) {
        const t = g.plano(...punto(i - 0.43, 0.314), ...punto(i + 0.43, 0.314))
        nervadura(t, t.W / 2, 0.095)
      }
    } else {
      const t = g.plano(...punto(2.19, 0.562), ...punto(7.76, 0.562))
      t.box(t.W / 2, 4.441, 0, t.W, 0.864, 0.172, blanco)
      t.label('SNACK', t.W / 2, 4.728, 0.096, t.W * 0.371, 0.132, 0x327198)
      t.label('COSMOS', t.W / 2, 4.455, 0.096, t.W * 0.938, 0.332, rojo)
      t.label('EL SABOR DEL POLLO BROASTER', t.W / 2, 4.172, 0.096, t.W * 0.933, 0.093, 0x305476)
    }
    return
  }
  const n = Math.max(2, Math.round(W / 3.462))
  if (!detalle) {
    box(W / 2, 7.069, 0.107, W, H - 3.5, 0.218, alabastro)
    band(H - 0.074, 0.111, 0.327, teja)
    for (let i = 1; i < n; i++) nervadura(g, (W * i) / n, 0.312)
    for (const s of lados) box(W / 2 + s * (W / 2 - 0.113), 7.161, 0.312, 0.168, 6.56, 0.178, teja)
  }
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * W) / n,
      b = W / n
    for (const y of nivelesCosmos)
      marco(g, x, y, b - 0.399, 0.252, Math.max(4, Math.round(b / 0.523)))
    if (i % 2 === 0) {
      if (!detalle) {
        panel(x, 1.967, 0.084, b - 0.416, 2.114, 0xb9aa96, 'abarrotes')
        panel(x, 2.846, 0.093, b - 0.414, 0.442, 0x93897b, 'cristal')
        box(x, 0.908, 0.112, b - 0.328, 0.081, 0.191, 0x79746b)
      } else {
        g.frame(x, 1.976, 0.15, b - 0.399, 2.105, 0xc0b7a6, 0.055, 0.104)
        panel(x, 2.116, 0.149, 0.043, 1.983, 0xaea89e)
        box(x, 3.204, 0.132, b - 0.355, 0.276, 0.263, gris)
        panel(x, 3.204, 0.269, b - 0.403, 0.244, 0xb9b5ae, 'metal')
      }
    } else if (!detalle) {
      for (const s of lados)
        panel(x + s * b * 0.244, 1.686, 0.084, b * 0.361, 3.073, 0xaaa49d, 'cortinaMetal')
    }
  }
  if (detalle && lado6) {
    const x = W * 0.619,
      y = 3.413,
      d = 1.016
    for (const s of lados) {
      box(x, y + s * 0.355, 0.449, 0.048, 0.046, 0.883, hierro)
      const t = g.plano(x + s * 0.067, d + s * 0.674, x + s * 0.067, d - s * 0.674)
      t.panel(0.674, y, 0, 1.349, 0.747, rojo)
      t.panel(0.674, y + 0.218, 0.008, 1.349, 0.311, 0xe9c446)
      t.label(s < 0 ? 'HELADERÍA' : 'CONFITERÍA', 0.674, y + 0.216, 0.015, 1.217, 0.183, 0x2a477e)
      t.label('Cosmos', 0.674, y - 0.126, 0.015, 1.12, 0.265, blanco)
    }
    box(x, y, d, 0.117, 0.782, 1.397, hierro)
  }
}

// El Hamburgón. El frente redondo de vidrio cae sobre dos pecheras
// acanaladas amarillas. El cartel se apoya en su propio pie en la acera.
function hamburgon(g, detalle) {
  const { W, H, box, panel, label, band } = g,
    oro = 0xf6c550,
    verde = 0x2b7565
  const x = W * 0.531,
    b = W * 0.533
  if (!detalle) {
    revestir(g, 3.276, 0xeadcca, 'azulejos')
    for (let j = 0; j < 14; j++) band(3.239 + 0.537 * j, 0.043, 0.048, 0xb16e31)
    band(H - 0.055, 0.132, 0.175, verde)
    box(x, H + 0.076, 0.037, b + 0.79, 0.409, 0.329, oro)
    box(x, H + 0.259, 0.091, b + 0.86, 0.104, 0.354, verde)
    box(x, H - 0.672, 0.431, b + 0.471, 0.594, 0.94, oro)
    panel(x, 1.968, 0.073, b * 0.772, 1.879, 0x93978a, 'cristal')
    box(x, 1.063, 0.09, b * 0.853, 0.146, 0.266, cal)
    box(W / 2, 3.385, 0.147, W - 0.063, 0.639, 0.278, 0x9e1a24)
  } else {
    label('POLLOS BROASTER', W / 2, 3.398, 0.306, W * 0.914, 0.41, cal)
    label('El Hamburgón', x, 2.133, 0.114, b * 0.669, 0.186, blanco)
  }
  for (const a of [0.144, 0.873]) puertaVieja(g, detalle, W * a, 1.131, 2.921, 0x904d2c, 0.057, 5)
  for (let k = 0; k < 10; k++) {
    const pt = (i) => [
      x - b * 0.5 * Math.cos((Math.PI * i) / 10),
      0.109 + 0.771 * Math.sin((Math.PI * i) / 10),
    ]
    const t = g.plano(...pt(k), ...pt(k + 1))
    for (const y of [3.738, 6.965]) {
      vidrios(
        t,
        detalle,
        t.W / 2,
        y + 2.079,
        t.W + 0.014,
        2.241,
        0.026,
        0xd8e5df,
        false,
        1,
        0x857b65,
      )
      if (!detalle) {
        t.band(y + 0.512, 1.026, 0.143, oro)
        t.band(y + 1.038, 0.083, 0.172, verde)
        for (let i = 0; i < 2; i++)
          t.box(t.W * (0.22 + i * 0.498), y + 0.498, 0.152, 0.049, 0.976, 0.061, 0xdb912b)
      } else t.panel(t.W / 2, y + 2.095, 0.076, t.W, 0.037, 0xc3b29a)
    }
  }
  if (!detalle) {
    box(x, H - 0.792, 0.231, b * 0.968, 0.613, 0.482, 0xefb747)
    box(x, 6.953, 0.312, b * 0.956, 0.098, 0.622, oro)
    box(x, 3.754, 0.311, b * 0.972, 0.158, 0.634, oro)
  }
  if (!detalle) return
  const a = 0.812,
    m = 0.381,
    d = 2.446
  box(a, 2.914, d, 0.065, 5.646, 0.074, 0x2b5444)
  box(a, 5.029, d + 0.847, 0.079, 0.795, 2.141, hierro)
  for (const s of lados) {
    const t = g.plano(a - s * 0.049, d + 0.846 - s * 1.083, a - s * 0.049, d + 0.846 + s * 1.083)
    t.line(1.083 - 0.846 * s, 3.637, 1.083, 4.693, 0, 0.048, hierro)
    t.panel(1.081, 5.024, 0.012, 2.123, 0.753, cal)
    t.arch(1.082, 5.329, 0.033, 0.593, m, 0.073, rojo, cal, 16, 0.015)
    t.panel(1.081, 5.297, 0.046, 2.113, 0.117, rojo)
    t.label('El Hamburgón', 1.081, 4.958, 0.061, 1.988, 0.256, oscuro)
    t.label('POLLOS', 1.081, 5.492, 0.061, 0.697, 0.107, rojo)
    t.panel(1.081, 4.697, 0.053, 2.113, 0.071, oro)
  }
}

export const edificiosCosmos = { cosmosNorte, hamburgon }
