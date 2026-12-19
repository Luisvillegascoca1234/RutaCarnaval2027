import { rotonda } from './esquinaCircular'
import { rejas } from './edificiosPagador'
import { cal, blanco, hierro, gris, lados, kiosco } from './octubreNortePiezas'

const rojoTeja = 0x944f39,
  vino = 0x733321,
  marfil = 0xe3c6a7,
  dorado = 0xe2bc68

function aula(t, detalle, x, y, b, h, rejilla = false, d = 0.064, estrecho = false) {
  const { panel, box } = t
  const n = estrecho ? 1 : Math.max(2, Math.round(b / 0.753))
  if (!detalle) {
    panel(x, y, d, b, h, 0x725f53, 'cristal')
    box(x, y - h / 2 - 0.038, d + 0.042, b + 0.108, 0.089, 0.193, vino)
  } else {
    for (let j = 0; j < n; j++) {
      const a = x + b * ((j + 0.5) / n - 0.5)
      if (t.r() < 0.468)
        panel(
          a,
          y - 0.036,
          d + 0.011,
          b / n - 0.021,
          h - 0.081,
          t.r() < 0.161 ? 0xa34f46 : 0xbeb4a6,
          'cortina',
        )
      panel(a - b / (2 * n), y, d + 0.041, 0.034, h, vino)
    }
    for (const s of lados) panel(x, y + s * h * 0.322, d + 0.039, b, 0.037, vino)
    if (rejilla) t.grille(x, y, d + 0.072, b, h, 0.362, hierro)
    panel(x, y + 0.04, d + 0.059, b, 0.043, vino)
    box(x, y + h / 2, d + 0.027, b, 0.073, 0.072, vino)
  }
}

function portalArce(g, detalle, x, b) {
  const { box, panel, label } = g
  if (!detalle) {
    panel(x, 1.851, 0.097, b - 0.193, 3.474, 0x3c2822)
    box(x, 3.809, 0.127, b + 0.091, 0.381, 0.277, 0x884b38)
    for (let j = 0; j < 5; j++)
      box(x, 0.176 + 0.133 * j, 0.548 - 0.114 * j, b - 0.134, 0.147, 0.174, 0x978b78)
    for (const s of lados) {
      box(x + s * (b / 2 - 0.148), 1.882, 0.102, 0.149, 3.561, 0.204, 0x694936)
      box(x + s * 1.906, 4.369, 0.149, 0.137, 3.889, 0.102, 0x754d3a)
    }
    // Portón de madera por encima de la escalinata.
    for (let j = 0; j < 4; j++) {
      const a = x + (j - 1.5) * b * 0.202
      panel(a, 1.873, 0.133, b * 0.197, 2.216, 0x794028, 'madera')
      for (let k = 0; k < 3; k++)
        g.frame(a, 1.117 + k * 0.701, 0.188, b * 0.128, 0.454, 0x633923, 0.039, 0.068)
    }
  } else {
    const y = 4.637
    for (const [j, c] of [...'Col.Nal.'].entries()) {
      const f = (j - 3.5) / 3.5
      label(c, x + f * 0.997, y - 0.29 * f * f, 0.124, 0.191, 0.284, dorado)
    }
    label('A', x, y - 0.487, 0.14, 0.161, 0.346, dorado)
    g.ring(x, y - 0.427, 0.145, 0.116, 0.111, 0.029, dorado, 10)
    label('ANICETO ARCE', x, 3.807, 0.291, b - 0.234, 0.247, dorado)
    for (const s of lados) {
      const a = x + s * b * 0.362
      rejas(g, a, 1.871, 0.483, b * 0.19, 3.225, vino)
      g.frame(a, 1.871, 0.542, b * 0.195, 3.231, vino, 0.034, 0.047)
    }
    for (let j = 0; j < 9; j++) panel(x + (j - 4) * 0.302, 3.233, 0.328, 0.037, 0.477, vino)
    box(x - 2.554, 1.039, 0.217, 0.427, 1.866, 0.367, 0x9b9b8f)
    panel(x - 2.554, 1.487, 0.407, 0.371, 0.77, 0x47453e)
    panel(x - 2.551, 1.648, 0.418, 0.215, 0.146, 0x9faaa2)
    for (let j = 0; j < 9; j++)
      panel(
        x - 2.554 + ((j % 3) - 1) * 0.056,
        1.528 - 0.059 * Math.floor(j / 3),
        0.426,
        0.033,
        0.036,
        cal,
      )
    box(x - 2.438, 1.343, 0.441, 0.041, 0.433, 0.042, hierro)
    g.ring(x - 2.521, 1.109, 0.449, 0.041, 0.118, 0.019, hierro, 8)
  }
}

// Las dos esquinas y el muro a la avenida pertenecen al mismo colegio.
// Se mantienen alineados zócalo, dinteles y alero en los tres alzados.
export function arceNorte(g, detalle) {
  const { W, H, p, box, panel, band } = g
  const calle = p.calle === '6 DE OCTUBRE'
  const niveles = [2.753, 6.391, 10.025]
  if (p.curva) {
    const { losa, pasos, punto } = rotonda(g)
    if (!detalle) {
      losa(0.102, H - 0.197, 0.016, marfil)
      for (const y of [0.381, 3.78, 7.484, 11.397]) losa(y - 0.243, 0.491, 0.092, rojoTeja)
      losa(H - 0.202, 0.239, 0.527, cal)
      losa(H - 0.051, 0.103, 0.599, vino)
    }
    for (let j = 0; j < pasos; j += 2) {
      const t = g.plano(...punto(j, 0.081), ...punto(j + 2, 0.081))
      for (const [i, y] of niveles.entries())
        aula(t, detalle, t.W / 2, y, t.W * 0.661, 1.471, i === 0, 0, true)
    }
    return
  }
  const n = calle ? 8 : Math.max(2, Math.round(W / 3.77)),
    b = W / n
  if (!detalle) {
    for (const y of [0.384, 3.78, 7.484, 11.397]) band(y, 0.488, 0.085, rojoTeja)
    for (let j = 0; j <= n; j++)
      box(Math.min(W - 0.073, Math.max(0.073, b * j)), 5.88, 0.063, 0.219, 11.582, 0.117, rojoTeja)
    band(H - 0.088, 0.196, 0.519, cal)
    band(H - 0.012, 0.111, 0.561, vino)
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * b
    for (const [j, y] of niveles.entries()) {
      const junta = j === 0 && (p.garaje || (p.calle !== '6 DE OCTUBRE' && i < n - 3))
      if (j === 0 && calle && i === 3) continue
      const a = x + (i % 2 ? 0.034 : -0.034)
      aula(g, detalle, a, y + (junta ? 0.275 : 0), b - 0.381, junta ? 0.924 : 1.513, j === 0)
      if (detalle && j > 0 && i % 5 === 3) {
        panel(x - 0.576, y + 0.331, 0.127, 0.649, 0.449, 0x242421)
        panel(x + 0.051, y - 0.374, 0.133, 0.573, 0.516, 0x9e3728)
      }
    }
    if (detalle && i % 3 === 0) {
      box(x - b * 0.436, 5.832, 0.194, 0.077, 11.613, 0.082, 0x86402e)
      for (let j = 0; j < 5; j++)
        box(x - b * 0.436, 1.237 + 2.314 * j, 0.191, 0.105, 0.063, 0.127, gris)
    }
  }
  if (!calle) return
  portalArce(g, detalle, b * 3.5, b)
  kiosco(g, detalle, W * 0.855, 0.392, 0xb92631, 0xad231c)
  kiosco(g, detalle, W * 0.961, 0.429, 0x215d9b, 0x4778b5)
  if (!detalle) {
    box(W * 0.263, 1.106, 0.417, 1.718, 1.925, 0.744, 0x27649a)
    box(W * 0.263, 2.084, 0.418, 1.792, 0.083, 0.813, 0x4777b0)
    box(W * 0.671, 0.815, 0.794, 1.346, 0.115, 0.552, 0x5c4942)
    box(W * 0.671, 2.147, 0.792, 1.562, 0.084, 1.226, 0x49312d, -0.149)
    for (const s of lados) {
      box(W * 0.671 + s * 0.604, 1.141, 0.557, 0.051, 1.975, 0.053, hierro)
      g.ring(W * 0.671 + s * 0.427, 0.469, 1.096, 0.308, 0.304, 0.051, hierro)
    }
  } else {
    for (let j = 0; j < 18; j++)
      panel(W * 0.263 + (j - 8.5) * 0.091, 1.044, 0.803, 0.022, 1.785, 0x254773)
    panel(W * 0.855, 2.471, 0.635, 1.369, 0.377, 0xc72a2d)
    g.label('Coca Cola', W * 0.855, 2.461, 0.663, 1.224, 0.21, blanco)
  }
}
