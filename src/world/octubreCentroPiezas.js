import { cal, hierro, lados, oscuro } from './octubreNortePiezas'
import { banderola } from './localesCentro'

export const azul = 0x184c7a,
  negro = 0x24242c,
  bronce = 0x6c4b3c,
  rojo = 0xb52e2c,
  cobre = 0x813d32,
  marfil = 0xe2d7c1,
  cielo = 0x1b77a9

// Las galerías se ven desde varias esquinas. El pasillo corta la planta
// baja y las vitrinas laterales están realmente detrás de la línea de calle.
export function corredor(g, detalle, l, r, h, materiales, forro = cal, metal = hierro) {
  const { W, H, box, panel, plano, p } = g,
    d = p.retiro
  const t = plano(0, d, W, d)
  if (!detalle) {
    box(W / 2, (H + h) / 2, d / 2 - 0.015, W, H - h, d + 0.02, p.color)
    box(l / 2, h / 2, d / 2 - 0.015, l, h, d + 0.02, forro)
    box((W + r) / 2, h / 2, d / 2 - 0.015, W - r, h, d + 0.02, forro)
    box((l + r) / 2, 0.136, d * 0.5, r - l, 0.148, d + 0.173, 0xada696)
    panel((l + r) / 2, h / 2, 0.012, r - l, h, 0x2e2a29)
    panel((l + r) / 2, h * 0.467, 0.028, (r - l) * 0.73, h * 0.718, 0x8b8d89, 'cristal')
    for (let i = 0; i <= 1; i++) {
      const pared = i ? plano(r, 0, r, d) : plano(l, d, l, 0)
      for (let j = 0; j < 2; j++) {
        pared.panel(
          d * (0.25 + j * 0.5),
          h * 0.521,
          0.015,
          d * 0.5 - 0.176,
          h * 0.776,
          0xcfcbc1,
          materiales[(i + j) % materiales.length],
        )
        pared.frame(
          d * (0.25 + j * 0.5),
          h * 0.521,
          0.072,
          d * 0.5 - 0.181,
          h * 0.77,
          metal,
          0.057,
          0.106,
        )
      }
    }
  } else {
    for (const a of [l, r]) box(a, h * 0.5, d + 0.047, 0.126, h, 0.137, metal)
    for (let y = 0.31; y < d; y += 0.571) {
      box((l + r) / 2, 0.213, y, r - l, 0.013, 0.026, 0x8e8a83)
    }
    for (let y = 0.35; y < d; y += 1.253) {
      box((l + r) / 2, h - 0.04, y, 0.511, 0.063, 0.207, 0xfdf7e6)
      for (const a of [l, r]) box(a, h - 0.17, y, 0.09, 0.21, 0.163, forro)
    }
  }
  return t
}
export function cartel(g, detalle, titulo, x, y, b, h, fondo, letras, d = 0.169, alto = h * 0.568) {
  if (!detalle) g.box(x, y, d - 0.071, b, h, 0.132, fondo)
  else
    g.label(
      titulo,
      x,
      y,
      d + 0.017,
      b * 0.91,
      Math.min(alto, b / (titulo.length * 0.62 + 0.59)),
      letras,
    )
}
export function plegable(g, x, y, d, b, h, c = 0x783c34) {
  const n = Math.ceil(b / 0.241)
  for (let j = 0; j <= n; j++) {
    const a = x + b * (j / n - 0.5)
    g.panel(a, y, d, 0.036, h, c)
    if (j < n)
      for (const s of lados)
        for (let k = 0; k < 2; k++) {
          const f = k === 0 ? -0.284 : 0.284
          g.line(
            a,
            y + h * (f + s * 0.134),
            a + b / n,
            y + h * (f - s * 0.134),
            d + 0.009,
            0.022,
            c,
          )
        }
  }
}
export function tienda(
  g,
  detalle,
  x,
  b,
  h,
  tile,
  c = 0xffffff,
  marco = hierro,
  reja = false,
  d = 0.062,
) {
  const y = 0.146 + h * 0.5
  if (!detalle) {
    g.panel(x, y, d, b + 0.08, h + 0.032, oscuro)
    g.panel(x, y, d + 0.019, b - 0.108, h - 0.107, c, tile)
    g.box(x, 0.144, d + 0.026, b + 0.064, 0.091, 0.199, 0x958574)
    return
  }
  g.frame(x, y, d + 0.097, b - 0.142, h - 0.097, marco, 0.064, 0.134)
  if (reja) plegable(g, x, y, d + 0.137, b - 0.083, h, reja === true ? marco : reja)
  if (['cochera', 'porton', 'cortinaMetal', 'malla'].includes(tile)) return
  const n = Math.max(1, Math.round(b / 1.25))
  for (let i = 1; i < n; i++) g.panel(x + b * (i / n - 0.5), y, d + 0.047, 0.043, h, marco)
  g.panel(x, 0.149 + h * 0.829, d + 0.051, b, 0.059, marco)
}
export function pendon(g, x, y, nombre, paleta, b = 1.668, salida = 0) {
  banderola(g, x, y, nombre, paleta, false, b, salida)
}
export function rombos(g, x, base, d, b, h, c) {
  const n = Math.max(2, Math.round(b / 0.742))
  for (const f of [base, base + h * 0.49, base + h]) g.box(x, f, d, b, 0.034, 0.036, c)
  for (let j = 0; j <= n; j++) {
    const a = x + b * (j / n - 0.5)
    g.panel(a, base + h / 2, d, 0.025, h, c)
    if (j < n)
      for (let s of lados) {
        g.line(a, base + h / 2, a + b / (2 * n), base + h * (0.5 + s * 0.49), d + 0.009, 0.022, c)
        g.line(
          a + b / n,
          base + h / 2,
          a + b / (2 * n),
          base + h * (0.5 + s * 0.49),
          d + 0.009,
          0.022,
          c,
        )
      }
  }
}
export function sello(g, x, y, d, r, c) {
  for (const s of lados) g.arch(x, y, d, r, r * s, 0.004, c, c, 10, 0.002)
}
