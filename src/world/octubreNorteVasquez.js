import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, gris, hierro, lados, puertaVieja, revestir, vidrios } from './octubreNortePiezas'

const arcilla = 0x975238,
  nogal = 0x503326

// Sólo los retornos que se ven al entrar y salir de Lira y Oblitas.
// Los paños entre las esquinas se estiman desde las dos bocacalles.
function liraVasquez(g, detalle) {
  const { W, H, p, box, panel, band } = g
  if (p.azul) {
    if (!detalle) {
      revestir(g, 0.824, 0xbd896c)
      band(H - 0.062, 0.136, 0.238, 0xa4553e)
    } else {
      g.label('POR JUGOSOS', W * 0.393, 2.929, 0.073, W * 0.653, 0.909, cal)
      g.label('ORURO', W * 0.836, 1.713, 0.071, W * 0.268, 0.669, cal)
    }
    return
  }
  if (!detalle) {
    revestir(g, 0.923, 0x3d3c38)
    band(0.984, 0.115, 0.097, cal)
    band(H - 0.092, 0.173, 0.458, 0x705341)
    band(H - 0.232, 0.112, 0.372, 0xd9c9b1)
    box(W * 0.637, 3.168, 0.179, 3.928, 0.188, 0.575, nogal)
    box(W * 0.738, 3.121, 0.233, 0.103, 6.155, 0.117, gris)
  }
  for (const f of [0.12, 0.319, 0.51, 0.684, 0.897]) {
    for (const y of [1.996, 4.937]) {
      if (y < 3 && (f === 0.51 || f === 0.684)) continue
      const b = f === 0.319 ? W * 0.168 : f === 0.897 ? W * 0.104 : W * 0.144
      const h = f === 0.319 ? 2.247 : 1.348
      ventana(g, detalle, W * f, y, b, h, nogal, 'visillo', 0.043, Math.round(b / 0.439))
      if (detalle && (y < 3 || f === 0.319)) {
        rejas(g, W * f, y, 0.163, b, h, hierro)
        for (let j = -3; j <= 3; j++) panel(W * f, y + h * 0.133 * j, 0.174, b, 0.052, nogal)
      }
    }
  }
  puertaVieja(g, detalle, W * 0.621, W * 0.193, 2.799, 0x844325, 0.081, 3)
}

function hogarVasquez(g, detalle) {
  const { W, H, box, panel, band } = g
  if (!detalle) {
    revestir(g, 1.273, 0xbe9870)
    band(1.277, 0.084, 0.094, gris)
    band(3.482, 0.069, 0.056, 0xcda678)
    band(H - 0.101, 0.123, 0.293, 0x813928)
    band(H - 0.22, 0.094, 0.178, 0xb08460)
    panel(4.976, 1.589, 0.071, 1.316, 2.889, 0x84624b, 'metal')
  }
  for (const [x, b] of [
    [1.051, 1.447],
    [2.927, 1.429],
    [7.118, 1.395],
    [9.11, 1.434],
  ]) {
    ventana(g, detalle, x, 1.994, b, 1.342, nogal, 'visillo', 0.053, 3)
    if (detalle) rejas(g, x, 1.992, 0.191, b, 1.348, hierro)
  }
  const count = Math.round((W - 10.391) / 4.459),
    paso = (W - 10.391) / count
  for (let j = 0; j < count; j++) {
    const a = 10.391 + j * paso
    if (!detalle) {
      box(a, 2.337, 0.064, 0.194, 4.346, 0.127, 0xe3bd86)
      box(a, 0.693, 0.136, 0.203, 1.127, 0.059, gris)
      box(a + 0.108, H - 0.268, 0.136, 0.106, 0.396, 0.237, 0x84432d)
      panel(a + 0.5 * paso, 1.817, 0.051, paso * 0.533, 0.807, 0x938a78, 'cristal')
      box(a + 0.5 * paso, 2.516, 0.046, paso - 0.691, 0.079, 0.072, 0xe1b57e)
    } else {
      g.grille(a + 0.5 * paso, 1.816, 0.103, paso * 0.533, 0.805, 0.201, gris)
      for (const s of lados)
        panel(a + 0.5 * paso, 1.818 + s * 0.427, 0.118, paso * 0.566, 0.055, cal)
    }
  }
}

function muroVasquez(g, detalle) {
  const { W, H, p, panel, box, band } = g
  if (!detalle) {
    revestir(g, H - 0.046, p.color, 'cemento', 0.123, 0.018, 2.474)
    revestir(g, 0.937, 0xb39674, 'piedra', 0.123, 0.046)
    band(H - 0.076, 0.103, 0.194, 0x635348)
    if (p.adobes) {
      for (let j = 0; j < 6; j++)
        panel(1.876 + j * 3.12, 1.514, 0.053, 2.466, 2.071, 0x8a8174, 'afiches')
      return
    }
    if (p.escuela) {
      box(W / 2, 4.549, -4.867, W, 7.941, 9.652, 0xe9cf9f)
      for (const y of [4.597, 7.992]) band(y, 0.333, 0.149, arcilla)
      for (let j = 0; j < 6; j++)
        box(0.141 + (j * (W - 0.282)) / 5, 4.063, 0.031, 0.265, 7.924, 0.122, arcilla)
      box(W / 2, 8.344, -4.519, W, 0.184, 9.766, 0xa66d50)
    }
  }
  if (p.escuela)
    for (let j = 0; j < 5; j++)
      vidrios(
        g,
        detalle,
        (W * (j + 0.5)) / 5,
        6.491,
        W / 5 - 0.872,
        1.855,
        0.138,
        0xc1b091,
        true,
        4,
        nogal,
      )
  if (p.entrada) puertaVieja(g, detalle, W * 0.604, 2.057, 3.091, 0x67422f, 0.065, 3)
  if (detalle && !p.escuela && !p.adobes) {
    for (let j = 0; j < W / 3.475; j++)
      for (let k = 0; k < 4; k++) {
        const a = 0.691 + 3.37 * j + 0.213 * k,
          y = 0.968 + g.r() * 0.623
        g.line(a, y, a + 0.142, y + 0.418, 0.069, 0.032, hierro)
        g.line(a + 0.143, y + 0.428, a + 0.267, y + 0.157, 0.069, 0.032, hierro)
      }
  }
}

export const costadosVasquez = { liraVasquez, hogarVasquez, muroVasquez }
