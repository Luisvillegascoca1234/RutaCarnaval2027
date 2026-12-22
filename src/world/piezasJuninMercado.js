import { casaMierO, lados, tinte } from './mierPetotPiezas'
import { caja, colgante, letrero } from './piezasBolivarEste'
import { aNivel } from './puertasEnCuesta'

// Piezas de las fachadas de Junín entre Camacho y La Plata. La casa
// corriente reúne la descripción de casaMierO y lo que esta calle tiene de
// comercial: chapas y toldos con rótulo, letreros colgantes, afiches
// pintados sobre el muro o la cortina, antenas parabólicas y frontones.
// Las posiciones llegan en fracción del frente, de izquierda a derecha.

// Abscisa del alzado a partir de los metros medidos en la calle.
export const eje = (g) => {
  const [s0, s1] = g.p.tramoJunin
  return (s) => ((s - s0) / (s1 - s0)) * g.W
}

// Toldo rígido con frente rotulado: faldón corto y chapa vertical.
export function toldo(g, detalle, a0, a1, y0, y1, vuelo, c, lineas = [], { frente = (y1 - y0) * 0.75, faldon = tinte(c, 1.1) } = {}) {
  const { quad, box, label } = g, m = (a0 + a1) / 2, ym = y0 + frente
  if (!detalle) {
    quad([a0, y1, 0.02], [a1, y1, 0.02], [a1, ym, vuelo], [a0, ym, vuelo], faldon)
    box(m, y0 + frente / 2, vuelo - 0.03, a1 - a0, frente, 0.06, c)
    for (const a of [a0, a1]) quad([a, y0, 0.02], [a, y0, vuelo], [a, ym, vuelo], [a, y1, 0.02], tinte(c, 0.8))
    return
  }
  for (const [texto, alto, color, dy = 0, dx = 0] of lineas) label(texto, m + dx, y0 + frente / 2 + dy, vuelo + 0.014, (a1 - a0) * 0.94, alto, color)
}

// Afiche pintado o pegado: un fondo y figuras planas en coordenadas del
// propio cartel (0..1). p = paño, o = disco, a = aro, l = trazo.
export function afiche(g, detalle, a0, a1, y0, y1, fondo, figuras = [], d = 0.04) {
  const { panel, ring, line, label } = g, b = a1 - a0, h = y1 - y0, k = Math.min(b, h)
  if (!detalle) return panel((a0 + a1) / 2, (y0 + y1) / 2, d, b, h, fondo)
  figuras.forEach(([tipo, u, v, w, t, c, roll = 0], i) => {
    const x = a0 + b * u, y = y0 + h * v, z = d + 0.006 + i * 0.003
    if (tipo === 'p') panel(x, y, z, b * w, h * t, c)
    else if (tipo === 'o') ring(x, y, z, 0, 0, k * w, c, 16)
    else if (tipo === 'a') ring(x, y, z, k * w, k * t, 0.03, c, 18)
    else if (tipo === 'l') line(x, y, a0 + b * w, y0 + h * t, z, 0.04, c)
    else label(tipo, x, y, z, b * w, t, c, 0, roll)
  })
}

// Plato de antena parabólica sobre un brazo corto.
export function plato({ ring, line, box }, x, y, r, d = 0.4) {
  box(x, y - r * 0.5, d / 2, 0.05, 0.05, d, 0x8a8d8c)
  ring(x, y, d, 0, 0, r, 0xdadcd8, 18)
  ring(x, y, d + 0.02, r * 0.94, r * 0.94, 0.03, 0xb1b4b0, 18)
  line(x, y - r, x + r * 0.2, y + r * 0.1, d + 0.12, 0.025, 0x6c6f6e)
}

// Marco pintado rematado en un frontón muy tendido, como los de la casa
// salmón: jambas y dintel lisos y dos bandas inclinadas.
export function fronton(g, x, y, b, alto, c) {
  const { quad, line, panel } = g, r = b / 2, d = 0.05
  quad([x - r, y, d], [x + r, y, d], [x, y + alto, d], [x, y + alto, d], c)
  for (const s of lados) {
    line(x + s * r, y + 0.03, x, y + alto, d + 0.012, 0.09, c)
    line(x + s * r * 0.74, y + 0.05, x, y + alto * 0.72, d + 0.012, 0.025, tinte(c, 0.55))
  }
  panel(x, y - 0.02, d + 0.012, b, 0.09, c)
  panel(x, y + 0.035, d + 0.016, b * 0.9, 0.02, tinte(c, 0.55))
}

// Desconchones: racimos de escamas menudas de contorno irregular, que dejan
// ver el revoque sin formar parches rectos.
function desconchones({ quad, r }, a0, a1, y0, y1, n, c) {
  const dentro = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
  for (let k = 0; k < n; k++) {
    const x = a0 + r() * (a1 - a0), y = y0 + r() * (y1 - y0), m = 3 + Math.floor(r() * 4)
    for (let i = 0; i < m; i++) {
      const u = x + (r() - 0.5) * 0.42, v = y + (r() - 0.5) * 0.3, giro = r() * 1.5
      const q = [0, 1, 2, 3].map((j) => {
        const t = giro + (j * Math.PI) / 2 + r() * 0.7, s = 0.03 + r() * 0.1
        return [dentro(u + Math.cos(t) * s, a0, a1), dentro(v + Math.sin(t) * s, y0, y1), 0.022 + i * 0.0006]
      })
      quad(...q, c)
    }
  }
}

// Puerta abierta a un pasaje: sombra, luz del patio al fondo y una hoja
// recogida contra la jamba.
function zaguan({ panel, box }, x, b, h, c) {
  panel(x, 0.08 + h / 2, 0.014, b + 0.1, h + 0.06, 0x2a2320)
  panel(x, 0.1 + h * 0.4, 0.02, b * 0.56, h * 0.74, 0x57483a)
  panel(x + b * 0.03, 0.1 + h * 0.4, 0.026, b * 0.34, h * 0.62, 0x8d7a5c)
  panel(x, 0.16, 0.026, b * 0.8, 0.14, 0x6d6154)
  panel(x - b * 0.4, 0.08 + h * 0.46, 0.034, b * 0.17, h * 0.9, c)
  for (const s of lados) box(x + (s * b) / 2, 0.08 + h / 2, 0.05, 0.08, h, 0.1, tinte(c, 0.85))
  box(x, 0.08 + h, 0.05, b + 0.08, 0.09, 0.1, tinte(c, 0.85))
}

// Con `enCuesta` cada puerta guarda su alto sobre la acera que tiene delante.
export function casaJunM(g, detalle) {
  if (g.p.enCuesta) g = aNivel(g)
  const { W, H, p, box, panel, line, ring } = g
  casaMierO(g, detalle)
  for (const [f0, f1, ...resto] of p.afiches || []) afiche(g, detalle, f0 * W, f1 * W, ...resto)
  for (const [f0, f1, ...resto] of p.letreros || []) letrero(g, detalle, f0 * W, f1 * W, ...resto)
  for (const [f0, f1, ...resto] of p.toldos || []) toldo(g, detalle, f0 * W, f1 * W, ...resto)
  for (const [f, ...resto] of p.colgantes || []) colgante(g, detalle, f * W, ...resto)
  if (detalle) {
    for (const [f0, f1, ...resto] of p.desconchones || []) desconchones(g, f0 * W, f1 * W, ...resto)
    for (const [puntos, c, grosor = 0.04] of p.trazos || []) puntos.slice(1).forEach(([f, y], i) => line(puntos[i][0] * W, puntos[i][1], f * W, y, 0.03, grosor, c))
    // Tricolor en un asta apoyada contra el muro.
    for (const [f, y] of p.banderas || []) {
      line(f * W - 0.1, y - 2.4, f * W + 0.08, y + 0.45, 0.2, 0.05, 0xa9754a)
      g.flag(f * W, y, 0.2, 0.62, 0.74, [0xc22b32, 0xf2c230, 0x1e7d4b])
    }
    for (const [f, y, r, d] of p.platos || []) plato(g, f * W, y, r, d)
    for (const [f, y0, y1] of p.cables || []) line(f * W, y0, f * W + 0.3, y1, 0.05, 0.02, 0x2d2b2a)
    // Farol de forja sobre un brazo de volutas.
    for (const [f, y] of p.forjas || []) {
      const x = f * W
      line(x, y - 0.7, x, y + 0.1, 0.06, 0.035, 0x3a3836)
      for (const s of [0.12, 0.3]) ring(x + s, y - s, 0.06, 0.09, 0.09, 0.02, 0x3a3836, 10)
      box(x, y + 0.08, 0.3, 0.035, 0.035, 0.6, 0x3a3836)
    }
    return
  }
  // Testero que asoma sobre la casa baja de la otra calle, bajo el alero.
  if (p.testero) caja(g, W - 0.4, W - 0.06, p.testero, H - 0.02, -Math.min(7.5, W * 0.8), -0.05, p.color)
  for (const [f, b, h, c] of p.zaguanes || []) zaguan(g, f * W, b, h, c)
  for (const [f, y, b, alto, c = 0xf4f3ec] of p.frontones || []) fronton(g, f * W, y, b, alto, c)
  for (const [f, y0, y1, c = 0xc3c0b8] of p.tubos || []) {
    g.round(f * W, y0, y1, 0.3, 0.09, c, 0.09, 8)
    box(f * W, y0, 0.16, 0.14, 0.14, 0.3, c)
    box(f * W, y1 + 0.06, 0.3, 0.3, 0.12, 0.3, tinte(c, 0.85))
  }
  // Aletas verticales del pretil curvo de la esquina de Nivea.
  for (const [f, y0, y1, c] of p.aletas || []) box(f * W, (y0 + y1) / 2, 0.12, 0.16, y1 - y0, 0.24, c)
  for (const [f0, f1, y, c = 0xeceae2] of p.moldurasRotas || []) {
    // Moldura de yeso con tramos caídos.
    const L = (f1 - f0) * W, n = Math.max(3, Math.round(L / 2.4))
    for (let i = 0; i < n; i++) if (g.r() < 0.82) box(f0 * W + ((i + 0.5) * L) / n, y, 0.06, (L / n) * (0.8 + 0.2 * g.r()), 0.13, 0.12, c)
    panel(((f0 + f1) / 2) * W, y - 0.02, 0.012, L, 0.2, 0xb9ab97)
  }
}
