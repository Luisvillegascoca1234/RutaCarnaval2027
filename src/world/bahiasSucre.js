import { hojaRelieve, portonRelieve } from './carpinteriasSur'
import { CARTEL, CHAPA, HIERRO, MADERA, MOLDURA, SILLAR, VIDRIO } from './materia'
import { swatches } from './materialesCentro'
import { banderaBolivia, colgante, tinte } from './piezasBolivarEste'
import { tono } from './piezasSucreMontes'

// Casa de cuerpos salientes de Sucre 341-369, entre Potosí y Pagador: un solo
// edificio pintado de dos maneras. Al este (SPIEDO) conserva el revoque rugoso
// crema; al oeste (peluquería Favio) es blanca con despiece y carpintería
// azules. Street View, visor © 2026: esquinas curvas, ventanas triples de
// medio arco rebajado, claves largas, friso con ménsulas y zócalo de sillar.
const { PI, sin, cos, asin, max, min } = Math
const R = .1, P = .27, zoc = .93, alero = 4.42, vuelta = 5

// Vértices de la planta como función del vuelo: así una moldura gira en las
// esquinas curvas y en los rincones sin abrirse.
function planta({ cuerpos, W }, huecos = []) {
  const plano = a => cuerpos.some(([p, q]) => a > p - .001 && a < q + .001) ? R + P : R
  const pasos = [...cuerpos.flatMap(([p, q]) => [p > 0 && { a: p, s: 1 }, q < W && { a: q, s: -1 }]), ...huecos.flatMap(([p, q]) => [{ a: p, s: 0 }, { a: q, s: 0, abre: true }])]
    .filter(Boolean).sort((x, y) => x.a - y.a)
  const corridas = []
  let D = plano(0), t = [() => [0, 0], o => [0, plano(0) + o]]
  for (const { a, s, abre } of pasos) {
    const d = D
    if (s) {
      for (let k = 0; k <= vuelta; k++) t.push(o => {
        const r = P + o, t0 = asin(max(0, o) / r), g = t0 + (PI / 2 - t0) * (s > 0 ? k : vuelta - k) / vuelta
        return [a + s * (P - r * cos(g)), R + r * sin(g)]
      })
      D = s > 0 ? R + P : R
    } else if (abre) t = [() => [a, d], o => [a, d + o]]
    else corridas.push([...t, o => [a, d + o], () => [a, d]])
  }
  corridas.push([...t, o => [W, D + o], () => [W, 0]])
  return corridas
}

function moldura({ quad }, corridas, perfil, c) {
  for (const t of corridas) for (let j = 0; j < perfil.length - 1; j++) {
    const [o, y] = perfil[j], [p, z] = perfil[j + 1]
    for (let i = 0; i < t.length - 1; i++) {
      const [a, d] = t[i](o), [b, e] = t[i + 1](o), [A, F] = t[i](p), [B, G] = t[i + 1](p)
      if (max(Math.hypot(b - a, e - d), Math.hypot(B - A, G - F)) < .004) continue
      quad([a, y, d], [b, y, e], [B, z, G], [A, z, F], c)
    }
  }
}

// Revoque áspero: la muestra de estuco a tamaño fijo, también en lo curvo.
const trama = 4.5
function aspero({ paint, pt }, [a, d], [b, e], y, z, c) {
  const w = Math.hypot(b - a, e - d) / trama, [u0, u1, v0, v1] = swatches.estuco
  if (w < .002) return
  const l = min((a + d) / trama % 1, 1 - w), u = t => u0 + (u1 - u0) * t, v = h => v0 + (v1 - v0) * h / trama
  paint.quad(pt(a, y, d), pt(b, z, e), pt(b, alero, e), pt(a, alero, d), tono(c, 'estuco'), u(l), u(l + w), v((y + z) / 2), v(alero))
}

// Hueco con derrame hondo: dintel recortado en arco, jambas y alféizar.
function hondo(g, { a0, a1, y0, arco }, D, fondo, c) {
  const { quad } = g, n = 5, jamba = tinte(c, .93)
  for (let i = 0; i < n; i++) {
    const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, y = arco(i / n), z = arco((i + 1) / n)
    aspero(g, [a, D], [b, D], y, z, c)
    quad([a, y, fondo], [b, z, fondo], [b, z, D], [a, y, D], jamba)
  }
  quad([a0, y0, D], [a0, y0, fondo], [a0, arco(0), fondo], [a0, arco(0), D], jamba)
  quad([a1, y0, fondo], [a1, y0, D], [a1, arco(1), D], [a1, arco(1), fondo], jamba)
  quad([a0, y0, D], [a1, y0, D], [a1, y0, fondo], [a0, y0, fondo], tinte(c, .85))
}
const rebajado = (y = 3.28, f = .13) => t => y + f * (1 - (2 * t - 1) ** 2)
const caido = s => t => 2.97 + .33 * sin((s < 0 ? t : 1 - t) * PI / 2)

const triple = (x, puerta) => [
  { a0: x - 1.42, a1: x - .88, y0: zoc, arco: caido(-1), hojas: 1 },
  { a0: x - .53, a1: x + .53, y0: puerta ? .08 : zoc, arco: rebajado(), hojas: 2, puerta },
  { a0: x + .88, a1: x + 1.42, y0: zoc, arco: caido(1), hojas: 1 },
]

// Carpintería: montante de cuadros y hojas con los travesaños contrapeados.
function vidriera(g, detalle, v, z, c) {
  const { box, panel } = g, { a0, a1, y0, arco, hojas, puerta } = v, x = (a0 + a1) / 2, b = a1 - a0
  const cima = max(arco(0), arco(.5), arco(1)), corte = 2.68, m = CHAPA | c
  if (!detalle) {
    panel(x, (corte + cima) / 2, z, b, cima - corte, VIDRIO | 0x39434a)
    if (puerta) panel(x, (y0 + corte) / 2, z - .02, b, corte - y0, 0xffffff, 'gastronomia')
    else panel(x, (y0 + corte) / 2, z, b, corte - y0, 0xf4f3ec, 'visillo')
    for (const s of [-1, 1]) box(x + s * (b / 2 - .035), (y0 + cima) / 2, z + .03, .07, cima - y0, .06, m)
    box(x, corte, z + .04, b, .1, .08, m)
    if (!puerta) { box(x, y0 + .06, z + .03, b, .12, .06, m); if (hojas > 1) box(x, (y0 + corte) / 2, z + .035, .09, corte - y0, .07, m) }
    return
  }
  const cla = CHAPA | tinte(c, 1.12), n = hojas * 3
  for (let i = 1; i < n; i++) panel(a0 + b * i / n, (corte + cima) / 2, z + .02, .028, cima - corte, cla)
  panel(x, corte + .2, z + .024, b, .032, cla)
  if (hojas > 1) box(x, (corte + cima) / 2, z + .03, .08, cima - corte, .05, m)
  if (puerta) return
  const q = (b - .1) / hojas, alto = corte - y0 - .18
  for (let i = 0; i < hojas; i++) {
    const l = a0 + .05 + i * q + (hojas > 1 && i ? .035 : 0), w = q - (hojas > 1 ? .035 : 0), y = y0 + .12
    for (const f of [.31, .69]) box(l + w * f, y + alto / 2, z + .02, .034, alto, .03, cla)
    panel(l + w / 2, y + alto - .17, z + .038, w, .034, cla)
    for (const [f, e, d] of [[.155, .31, 0], [.5, .38, .5], [.845, .31, 0]]) for (let k = 1; k < 5; k++) {
      const h = (k - d) * (alto - .17) / 4.4
      if (h > .1) panel(l + w * f, y + h, z + .032, w * e, .034, cla)
    }
  }
}

// Clave larga estriada, con su hoja tallada arriba.
function clave({ quad, box, panel }, detalle, x, y0, D, c) {
  const m = MOLDURA | c, y1 = alero + .02, [a, b, d, e] = [.095, .15, D + .06, D + .15]
  if (!detalle) {
    quad([x - a, y0, d], [x + a, y0, d], [x + b, y1, e], [x - b, y1, e], m)
    quad([x - a, y0, D], [x - a, y0, d], [x - b, y1, e], [x - b, y1, D], tinte(m, .86))
    quad([x + a, y0, d], [x + a, y0, D], [x + b, y1, D], [x + b, y1, e], tinte(m, .86))
    quad([x - a, y0, D], [x + a, y0, D], [x + a, y0, d], [x - a, y0, d], tinte(m, .7))
    return
  }
  const h = y1 - y0, en = t => d + (e - d) * t + .006
  for (const s of [-.45, 0, .45]) quad([x + s * a - .012, y0 + .05, en(.04)], [x + s * a + .012, y0 + .05, en(.04)], [x + s * b + .014, y0 + h * .66, en(.66)], [x + s * b - .014, y0 + h * .66, en(.66)], tinte(m, .66))
  box(x, y1 - .035, e + .01, .36, .07, .07, m)
  for (const [s, u, w, k] of [[-.7, .74, .06, 1.08], [.7, .74, .06, 1.08], [0, .7, .085, 1.14], [-.35, .84, .05, .94], [.35, .84, .05, .94]]) {
    const X = x + s * b, Y = y0 + h * u
    quad([X - w * .4, Y - .06, en(u) + .008], [X + w * .4, Y - .06, en(u) + .008], [X + w, Y + .09, en(u) + .045], [X - w, Y + .09, en(u) + .045], tinte(m, k))
  }
  panel(x, y0 + h * .68, en(.68) + .012, .2, .02, tinte(m, .6))
}

function mensula({ quad, box }, x, D, c) {
  const m = MOLDURA | c, a = .085, y = [4.66, 4.78, 4.93, 5.06], d = [.07, .11, .2, .24].map(v => D + v)
  for (let i = 0; i < 3; i++) {
    quad([x - a, y[i], d[i]], [x + a, y[i], d[i]], [x + a, y[i + 1], d[i + 1]], [x - a, y[i + 1], d[i + 1]], tinte(m, [.8, .92, 1][i]))
    quad([x - a, y[i], D], [x - a, y[i], d[i]], [x - a, y[i + 1], d[i + 1]], [x - a, y[i + 1], D], tinte(m, .86))
    quad([x + a, y[i], d[i]], [x + a, y[i], D], [x + a, y[i + 1], D], [x + a, y[i + 1], d[i + 1]], tinte(m, .86))
  }
  box(x, 4.65, D + .05, .13, .06, .1, m)
}

function cuerpo(g, detalle, o) {
  const { W, H } = g, { cuerpos, vanos, c, mad, piedra, corn, claves, mensulas, pie } = o
  const planos = { cuerpos, W }, plano = x => cuerpos.some(([p, q]) => x > p && x < q) ? R + P : R
  const entera = planta(planos), friso = 0xe7e5de, gris = 0xb9bab4
  if (!detalle) {
    for (const t of planta(planos, vanos.map(v => [v.a0, v.a1]))) for (let i = 0; i < t.length - 1; i++) aspero(g, t[i](0), t[i + 1](0), .05, .05, c)
    moldura(g, planta(planos, vanos.filter(v => v.y0 < .5).map(v => [v.a0, v.a1])), [[.045, .03], [.045, .8], [.085, .84], [.085, .9], [0, zoc + .02]], SILLAR | piedra)
    moldura(g, entera, [[0, alero], [.05, alero], [.05, 4.47], [.1, 4.53], [.17, 4.56], [.17, 4.62], [0, 4.66]], MOLDURA | corn)
    moldura(g, entera, [[.004, 4.64], [.004, 5.08]], friso)
    moldura(g, entera, [[.03, 5.06], [.07, 5.1], [.07, 5.2], [.3, 5.22], [.3, 5.28], [.36, 5.34], [0, 5.38]], MOLDURA | gris)
    moldura(g, entera, [[.004, 5.36], [.004, H - .1], [.08, H - .07], [.08, H + .02], [-.05, H + .04]], friso)
    for (const [x, D] of mensulas.map(x => [x, plano(x)])) mensula(g, x, D, gris)
  } else {
    // Dentellones anchos bajo la cornisa alta, sólo en los paños rectos.
    const cortes = [0, ...cuerpos.flatMap(([p, q]) => [p, q]), W]
    for (let i = 0; i < cortes.length - 1; i++) {
      const D = plano((cortes[i] + cortes[i + 1]) / 2), l = cortes[i] + (D > R && cortes[i] ? P : .1), r = cortes[i + 1] - (D > R && cortes[i + 1] < W ? P : .1)
      const n = max(1, Math.round((r - l) / .42))
      for (let k = 0; k < n; k++) g.box(l + (r - l) * (k + .5) / n, 5.155, D + .16, .13, .085, .2, MOLDURA | tinte(gris, .97))
    }
  }
  for (const v of vanos) {
    const D = plano((v.a0 + v.a1) / 2), z = D > R ? D - .24 : .02
    if (!detalle) hondo(g, v, D, z - .02, c)
    if (v.hojas) vidriera(g, detalle, v, z, mad)
    else v.dibuja(z)
  }
  for (const [x, y] of claves) clave(g, detalle, x, y, plano(x), corn)
  pie?.()
}

// Tramo crema: pollería, puerta 347 y cochera gris.
function bahiasSpiedo(g, detalle) {
  const { box, panel, label, round } = g, c = 0xc9c0b2, mad = 0x8796a5
  const cuerpos = [[0, 4.5], [6.95, 11.1]], x1 = 2.2, x2 = 9.02, xp = 5.7, xc = 12.42
  const puerta = {
    a0: xp - .6, a1: xp + .6, y0: .08, arco: rebajado(3.26, .12), dibuja(z) {
      if (!detalle) {
        panel(xp, 1.37, z, 1.2, 2.58, CHAPA | mad)
        panel(xp, 3.02, z, 1.2, .72, VIDRIO | 0x39434a)
        box(xp, 2.7, z + .03, 1.2, .1, .06, CHAPA | mad)
        return
      }
      hojaRelieve(g, xp, .08, 1.2, 2.57, CHAPA | mad, z + .005, 2, 0)
      for (let i = 0; i <= 6; i++) panel(xp + (i - 3) * .19, 3.04, z + .02, i === 3 ? .08 : .03, .64, CHAPA | tinte(mad, 1.1))
      panel(xp, 2.94, z + .025, 1.2, .03, CHAPA | tinte(mad, 1.1))
    },
  }
  const cochera = {
    a0: xc - .98, a1: xc + .98, y0: .06, arco: () => 2.52, dibuja(z) {
      if (!detalle) panel(xc, 1.29, z, 1.96, 2.46, CHAPA | 0x8d939b)
      else hojaRelieve(g, xc, .06, 1.96, 2.46, CHAPA | 0x8d939b, z + .005, 4, 7, false, true)
    },
  }
  cuerpo(g, detalle, {
    cuerpos, c, mad, piedra: 0xa3a7a4, corn: 0x9da39f,
    vanos: [...triple(x1, true), puerta, ...triple(x2), cochera],
    claves: [[x1, 3.45], [xp, 3.42], [x2, 3.45], [xc, 3.5]],
    mensulas: [.35, 4.05, 4.95, 6.5, 7.4, 10.65, 11.55, 13.3],
    pie() {
      // Tragaluz de arco rebajado sobre la cochera.
      const a = .74
      if (!detalle) {
        g.arch(xc, 2.92, R + .012, a, .42, .035, tinte(c, .82), 0x39434a, 12, .006)
        box(xc, 2.88, R + .05, 2 * a + .16, .07, .1, tinte(c, .94))
        colgante(g, false, 4.86, 2.72, 3.14, .5, 1.42, 0xe7b526, [], { marco: 0x5b4632, grueso: .1 })
        // Medidor y número de la casa.
        box(6.58, 1.42, R + .03, .34, .56, .06, HIERRO | 0xd9d8d0)
        return
      }
      for (const s of [-.33, .33]) panel(xc + s * a, 3.1, R + .022, .05, .36, CHAPA | mad)
      panel(xc, 2.96, R + .02, 2 * a - .06, .07, CHAPA | mad)
      colgante(g, true, 4.86, 2.72, 3.14, .5, 1.42, 0, [['POLLOS AL', .1, 0x2e6b3c, .13], ['SPIEDO', .2, 0xb8262b, -.02], ['EL SABOR ORIGINAL', .055, 0x7b2b22, -.165]], { grueso: .1 })
      for (let i = 0; i < 6; i++) panel(6.46 + i * .048, 1.42, R + .066, .014, .5, 0x4a4b4a)
      for (const [w, h] of [[.2, .07], [.17, .11], [.12, .14]]) panel(4.98, 2.5, R + .015, w, h, 0x24382a)
      g.ring(4.98, 2.5, R + .02, .1, .07, .012, 0xc9b34a, 14)
      label('347', 4.98, 2.5, R + .024, .15, .075, 0xe6cf5a)
      banderaBolivia(g, true, 4.72, 2.5)
      // Vitrina de pollos sobre su mesa, a la entrada.
      const x = x1 - .72, d = .72
      for (const s of [-1, 1]) for (const t of [-1, 1]) box(x + s * .24, .42, d + t * .18, .04, .6, .04, MADERA | 0x7a5636)
      box(x, .74, d, .58, .05, .46, MADERA | 0x8a623f)
      box(x, .79, d, .52, .04, .4, 0xd8d9d6)
      box(x, 1.24, d, .54, .03, .42, 0xc9cccb)
      for (const s of [-1, 1]) for (const t of [-1, 1]) box(x + s * .25, 1.01, d + t * .19, .022, .44, .022, 0xc9cccb)
      for (const [i, h] of [.85, 1.04].entries()) {
        if (i) box(x, h - .035, d, .5, .012, .38, 0xb4b8b8)
        for (let k = 0; k < 3; k++) {
          const p = x - .16 + k * .16, q = [0x9c5a24, 0xb56c2c, 0x87481c][(k + i) % 3]
          round(p, h - .025, h + .035, d + .06, .055, q, .068, 7)
          round(p, h + .035, h + .085, d + .06, .068, tinte(q, 1.15), .02, 7)
        }
      }
    },
  })
}

// Tramo blanco: despiece azul en las llagas, puerta de la peluquería y rótulos.
function bahiasFavio(g, detalle) {
  const { W, box, panel, line, label } = g, c = 0xe9eaea, mad = 0x31508c, linea = 0x4d82b2
  const cuerpos = [[0, 3.98], [5.72, W]], x1 = 1.99, x2 = 7.42, xp = 4.84
  const triples = [...triple(x1), ...triple(x2)]
  const puerta = {
    a0: xp - .5, a1: xp + .5, y0: .08, arco: rebajado(3.2, .12), dibuja(z) {
      if (!detalle) {
        // Una hoja abierta: zaguán oscuro con la mampara de vidrio al fondo.
        panel(xp, 1.37, z, 1, 2.58, 0x2b211c)
        panel(xp, 2.98, z, 1, .68, VIDRIO | 0x39434a)
        box(xp, 2.7, z + .03, 1, .1, .06, CHAPA | mad)
        return
      }
      hojaRelieve(g, xp + .26, .08, .46, 2.55, CHAPA | mad, z + .012, 1, 0)
      panel(xp - .24, 1.5, z + .008, .4, 2, 0xb58a5c)
      for (let i = 0; i < 2; i++) for (let k = 0; k < 4; k++) panel(xp - .335 + i * .19, .95 + k * .42, z + .014, .15, .36, 0xc8d3d2)
      for (const s of [-.17, .17]) panel(xp + s, 3, z + .02, .035, .56, CHAPA | mad)
      panel(xp, 2.92, z + .025, 1, .03, CHAPA | mad)
    },
  }
  const vanos = [...triples, puerta]
  cuerpo(g, detalle, {
    cuerpos, c, mad, vanos, piedra: 0xb3ada1, corn: 0x3d7199,
    claves: [[x1, 3.45], [xp, 3.36], [x2, 3.45]],
    mensulas: [.45, 3.55, 4.4, 5.3, 6.15, W - .3],
    pie() {
      if (!detalle) {
        // Letrero de la peluquería, legible en la foto, y el panel turquesa.
        colgante(g, false, 5.62, 3.05, 4.85, .62, 1.55, 0x2f2a4c, [], { marco: 0x7ba7b3, grueso: .16 })
        colgante(g, false, 7.7, 2.62, 3.12, .6, 1.5, 0x59aeb4, [], { marco: 0x6f8f96, grueso: .06 })
        box(4.18, 1.38, R + .03, .32, .56, .06, HIERRO | 0xd9d8d0)
        return
      }
      const D = R + P, en = planta({ cuerpos, W }, vanos.map(v => [v.a0, v.a1])), filas = [1.34, 1.76, 2.18, 2.6, 3.02]
      for (const y of filas) moldura(g, en, [[.007, y], [.007, y + .032]], linea)
      moldura(g, planta({ cuerpos, W }), [[.007, 3.86], [.007, 3.892]], linea)
      // Dovelas dibujadas alrededor de cada ventana triple.
      for (const x of [x1, x2]) for (const s of [-1, 1]) {
        line(x + s * .3, 3.44, x + s * .42, 3.87, D + .007, .03, linea)
        line(x + s * .68, 3.32, x + s * .95, 3.87, D + .007, .03, linea)
        line(x + s * 1.34, 3.12, x + s * 1.52, 3.46, D + .007, .03, linea)
        if (x + s * 1.75 < W) panel(x + s * 1.63, 3.46, D + .007, .24, .032, linea)
      }
      for (const s of [-1, 1]) line(xp + s * .34, 3.34, xp + s * .5, 3.87, R + .007, .03, linea)
      colgante(g, true, 5.62, 3.05, 4.85, .62, 1.55, 0, [
        ['SALÓN DE PELUQUERÍA', .062, 0xe7a9b4, .56], ['FAVIO', .23, 0xf0eef2, .34], ['UNISEX', .1, 0x9fd0d8, .13],
        ['LAVADOS', .075, 0xf2f0f4, -.12], ['CORTES', .075, 0xf2f0f4, -.23], ['TINTES', .075, 0xf2f0f4, -.34], ['RAYITOS', .075, 0xf2f0f4, -.45], ['TRATAMIENTOS', .07, 0xf2f0f4, -.56],
        ['Para Ellas', .1, 0xe37f95, -.74],
      ], { grueso: .16 })
      for (let i = 0; i < 6; i++) panel(4.07 + i * .044, 1.38, R + .066, .014, .5, 0x4a4b4a)
      // Caballete de la entrada: sólo se lee la palabra grande.
      const x = 5.62, d = .82, t = CARTEL | 0xe9e9e2
      g.quad([x - .3, .13, d + .16], [x + .3, .13, d + .16], [x + .3, 1.32, d], [x - .3, 1.32, d], t)
      for (const s of [-1, 1]) g.quad([x + s * .3 - .025, .1, d + .172], [x + s * .3 + .025, .1, d + .172], [x + s * .3 + .025, 1.35, d + .008], [x + s * .3 - .025, 1.35, d + .008], 0x35506f)
      label('BELLEZA', x, 1.16, d + .034, .46, .085, 0x2a4c8c)
      for (let k = 0; k < 11; k++) {
        const y = 1.02 - k * .075, w = .42 - .1 * ((k * 7) % 4) / 3, e = d + .16 * (1.32 - y) / 1.19 + .008
        g.quad([x - w / 2, y, e + .004], [x + w / 2, y, e + .004], [x + w / 2, y + .03, e], [x - w / 2, y + .03, e], 0x4c6ea6)
      }
    },
  })
}

export const fachadasBahiasSucre = { bahiasSpiedo, bahiasFavio }
