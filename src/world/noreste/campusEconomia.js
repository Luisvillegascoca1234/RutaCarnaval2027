import { moverEntero } from '../moverEntero'
import { CARTEL, HIERRO, MOLDURA } from '../materia'
import { M, piezas } from './acabados'

// Campus de la Facultad de Economía (UTO) en Av. La Paz, frente al Regimiento
// Camacho: la torre, el Bloque B, el Multifuncional que da a Sotomayor, la
// portada FCEFA y su patio. Planta del satélite de 2026; alturas y vanos
// triangulados desde La Paz y Sargento Flores (Street View 2015 y 2017), la
// portada de la foto de prensa de la UTO de agosto de 2021 y el Multifuncional
// de su maqueta oficial. Se ve desde la calle, no se entra.
const { cos, hypot, sin } = Math
const blanco = 0xf5f3ed, rosa = 0xdb98a0, faja = 0xc98791, granate = 0x6f1a34
const marco = 0x4d4640, lama = 0x968a76, oscuro = [0xaab4ba, 0xaab4ba, 0x59626a, 0x59626a]

// Plano vertical de A a B, de izquierda a derecha según se mira desde fuera.
const lado = ([a, b], [c, e]) => {
  const L = hypot(c - a, e - b), u = (c - a) / L, w = (e - b) / L
  return { L, en: (t, y, v = 0) => [a + u * t - w * v, y, b + w * t + u * v] }
}
const paño = (p, k, t, y, w, h, v, material, col) => p.cara(k.en(t - w / 2, y - h / 2, v), k.en(t + w / 2, y - h / 2, v), k.en(t + w / 2, y + h / 2, v), k.en(t - w / 2, y + h / 2, v), material, col, t, y)

// Volumen de planta cualquiera, con sus vértices de suroeste a sureste y vuelta.
function cuerpo(p, pts, y0, y1, col, { techo = 0xb9b7b0, salta = [] } = {}) {
  let s = 0
  pts.forEach((a, i) => {
    const k = lado(a, pts[(i + 1) % pts.length]), c = typeof col === 'function' ? col(i) : col
    if (!salta.includes(i)) p.cara(k.en(0, y0), k.en(k.L, y0), k.en(k.L, y1), k.en(0, y1), M.revoque, c, s, y0)
    s += k.L
  })
  if (techo != null) p.piso(pts, y1, M.losa, techo)
}
// Vano: marco, vidrio en sombra bajo el dintel y, de cerca, lamas o montantes.
function vano(p, k, t, y, w, h, conLamas) {
  paño(p, k, t, y, w + .12, h + .12, .02, M.revoque, marco)
  if (conLamas) paño(p, k, t, y, w, h, .035, M.losa, [0x6f6455, 0x6f6455, 0x3f3932, 0x3f3932])
  else paño(p, k, t, y, w, h, .035, 'cristal', oscuro)
}
const lamas = (p, k, t, y, w, h, n = 6) => { for (let i = 1; i < n; i++) paño(p, k, t, y - h / 2 + i * h / n, w, .15, .06, M.revoque, lama) }
const montantes = (p, k, t, y, w, h, n) => { for (let i = 1; i < n; i++) paño(p, k, t - w / 2 + i * w / n, y, .06, h, .05, M.revoque, marco); paño(p, k, t, y + h * .22, w, .06, .05, M.revoque, marco) }
// Dos faldones bajos con el hastial en los lados a-b y c-d; `en` es el sitio de la cumbrera.
function faldones(p, [a, b, c, d], y, sube, col, en = .5) {
  const cumbre = (u, v) => [u[0] + (v[0] - u[0]) * en, y + sube, u[1] + (v[1] - u[1]) * en], m = cumbre(a, b), n = cumbre(d, c), q = (v) => [v[0], y, v[1]]
  p.cara(q(d), q(a), m, n, M.calamina, col); p.cara(q(b), q(c), n, m, M.calamina, col)
  p.cara(q(a), q(b), m, m, M.revoque, blanco); p.cara(q(c), q(d), n, n, M.revoque, blanco)
}

// ---------------------------------------------------------------- La torre
// s mira al este-sureste y d al sur-suroeste.
const T = {
  norte: [[-11, 2], [6, 2], [6, -13.2], [-11, -13.2]],
  mirador: [[-12.5, 1], [-10.9, 1], [-10.9, -4.5], [-12.5, -4.5]],
  ciego: [[-8.7, 6.1], [-4, 6.1], [-4, .8], [-10, .8], [-10, 4.7]],
  cuerpo: [[-4.1, 9.1], [-2.5, 9.1], [5.8, 9.1], [9.6, 6], [9.6, -7], [-4.1, -7], [-4.1, 6.1]],
  este: [[9.2, 5.4], [11.8, 5.4], [9.8, -9], [9.2, -9]],
}
const arista = (pts, i) => lado(pts[i], pts[(i + 1) % pts.length])
function vanosTorre(ver) {
  const oN = arista(T.norte, 3), oM = arista(T.mirador, 3), sM = arista(T.mirador, 0), oC = arista(T.cuerpo, 6), rosaS = arista(T.cuerpo, 0), sC = arista(T.cuerpo, 1), chaflan = arista(T.cuerpo, 2)
  for (let j = 0; j < 5; j++) {
    const y = 16.7 - j * 3.05
    ver(oM, 2.75, y, 5.3, 2, 'lamas'); ver(sM, .75, y, 1.3, 2, 'lamas'); ver(oN, .75, y - .3, .9, 2.3, 'lamas')
  }
  ver(oN, 3.7, 16.9, 1.5, .62); ver(oN, 6.9, 16.9, 1.5, .62)
  for (let j = 0; j < 6; j++) {
    const y = 18.95 - j * 3.1
    ver(oC, 1.52, y, 2.94, 1.5, 2); ver(rosaS, .8, y, 1.5, 1.5); ver(chaflan, 2.45, y - .1, 4.3, 2.1, 'lamas')
  }
  for (const [t, w] of [[.55, .7], [1.95, .8], [3.45, 1.5]]) ver(sC, t, 18.95, w, 1.5)
  ver(sC, 6.4, 18.95, 3.6, 1.5, 4)
  ver(sC, 4.1, 15.8, 1, .8); ver(sC, 2.8, 12.8, .95, .8); ver(sC, 4.1, 12.8, .95, .8)
}
// La proa del cuerpo ciego lleva una columna de vanos que se ensanchan al bajar.
const proa = lado([-10, 4.7], [-8.7, 6.1])
const trapecio = (p, y, a, b, h, v, material, col) => p.cara(proa.en(.95 - b / 2, y - h / 2, v), proa.en(.95 + b / 2, y - h / 2, v), proa.en(.95 + a / 2, y + h / 2, v), proa.en(.95 - a / 2, y + h / 2, v), material, col, 0, y)

function torre(conjunto) {
  conjunto(...moverEntero(-702.8, -308.5, .349), () => (g) => {
    const p = piezas(g)
    cuerpo(p, T.norte, -.4, 18, blanco)
    cuerpo(p, T.mirador, 2.6, 18.7, blanco)
    p.piso(T.mirador, 2.6, M.revoque, 0x9d9a94)
    cuerpo(p, T.ciego, -.4, 18.4, blanco)
    cuerpo(p, T.cuerpo, -.4, 21.7, (i) => (i === 0 || i === 6 ? rosa : blanco))
    cuerpo(p, T.este, -.4, 18.7, blanco)
    // Caja del ascensor, tanque volado y mástil.
    cuerpo(p, [[-10, 4.1], [-5.6, 4.1], [-5.6, .8], [-10, .8]], 18.4, 24.3, blanco)
    p.caja(-3.2, 22, 4.6, 2.4, .7, 2, 0xcfccc4)
    p.caja(-3.3, 23.2, 4.9, 3.8, 1.8, 3.8, blanco)
    g.tubo(-.6, 25, 5.4, .06, 6.6, HIERRO | 0xb9bcbc)
    vanosTorre((k, t, y, w, h, c) => vano(p, k, t, y, w, h, c === 'lamas'))
    for (let j = 0; j < 5; j++) {
      const y = 15.6 - j * 3.1, a = .5 + j * .14
      trapecio(p, y, a + .16, a + .32, 2.5, .02, M.revoque, lama); trapecio(p, y, a, a + .16, 2.38, .035, M.losa, [0x6f6455, 0x6f6455, 0x3f3932, 0x3f3932])
    }
    // Ingreso: grada con barandas naranjas y paneles de la facultad.
    for (let i = 0; i < 5; i++) p.caja(1, .1 + i * .1, 11.3 - i * .2, 8.6, .2 + i * .2, 4.4 - i * .4, 0xc4bfb4, M.losa)
    p.lamina('d', 1, 9.1, 1, 2.5, 3.4, 2.7, .04, 'cristal', oscuro)
    for (const s of [-3.3, 1, 5.3]) for (const [y, h] of [[1.5, .07], [1.05, .05]]) g.caja(s, y, 11.2, .07, h, 4.2, HIERRO | 0xd08a34)
  }, {
    entero: true,
    cercano: (g) => {
      const p = piezas(g)
      vanosTorre((k, t, y, w, h, c) => c === 'lamas' ? lamas(p, k, t, y, w, h) : c && montantes(p, k, t, y, w, h, c))
      for (let j = 0; j < 5; j++) for (let i = 1; i < 6; i++) paño(p, proa, .95, 14.4 - j * 3.1 + i * .4, .62 + j * .14, .06, .05, M.revoque, lama)
      for (const s of [-3.3, 1, 5.3]) for (const d of [9.4, 10.6, 11.9, 13.1]) g.caja(s, .9, d, .05, 1.2, .05, HIERRO | 0xd08a34)
      for (const [s, c] of [[-3, 0xa8324a], [6.4, 0x2f5a8a]]) { p.lamina('d', 1, 9.1, s, 2, 2, 1.7, .05, M.revoque, 0xe4e0d6); p.lamina('d', 1, 9.1, s, 2, 1.8, 1.5, .06, M.revoque, c) }
    },
  })
}

// ---------------------------------------------------------------- Bloque B
const B = [[-19, 9.2], [18.5, 9.2], [18.5, -9.2], [-19, -9.2]]
function vanosB(ver) {
  const o = arista(B, 3), s = arista(B, 0), n = arista(B, 2)
  for (let j = 0; j < 6; j++) {
    const y = 20.6 - j * 3.4
    ver(o, 4.3, y + .22, 2.9, 1.5, 3); for (const [t, w, c] of [[7.6, 2.6, 3], [11.2, 2.8, 3], [13.8, 1.3, 2], [16.5, 2.6, 3]]) ver(o, t, y, w, 2, c)
    for (const t of [6.2, 9.2, 11.8, 14.6]) ver(s, t, y + .35, 1.5, .55)
    ver(s, 19, y, 5.2, 2.2, 5); ver(s, 24.7, y, 5.2, 2.2, 5)
    for (const t of [23, 27.4, 31, 34.4]) ver(n, t, y, 2.4, 1.7, 2)
  }
}
function bloqueB(conjunto) {
  conjunto(...moverEntero(-662, -273.1, 0), () => (g) => {
    const p = piezas(g), k = B.map((_, i) => arista(B, i))
    cuerpo(p, B, -.4, 23.6, blanco)
    faldones(p, B, 23.6, 1.1, 0xb4b6b6, .72)
    for (let j = 0; j < 7; j++) { const y = 22.35 - j * 3.4; paño(p, k[0], 18.75, y, 37.5, .5, .015, M.revoque, faja); paño(p, k[3], 9.2, y, 18.4, .22, .015, M.revoque, faja); paño(p, k[2], 18.75, y, 37.5, .22, .015, M.revoque, faja) }
    vanosB((q, t, y, w, h) => vano(p, q, t, y, w, h))
    // Escalera rosada adosada al norte.
    const e = [[-11.5, -9.2], [-3, -9.2], [-3, -13.4], [-11.5, -13.4]]
    cuerpo(p, e, -.4, 16.4, 0xc26a78, { salta: [0] })
    for (let j = 0; j < 4; j++) { vano(p, arista(e, 3), 2.1, 14.2 - j * 3.6, 3.4, 1.9); vano(p, arista(e, 2), 4.2, 14.2 - j * 3.6, 6.6, 1.9) }
  }, {
    entero: true,
    cercano: (g) => { const p = piezas(g); vanosB((k, t, y, w, h, c) => c && montantes(p, k, t, y, w, h, c)) },
    inscripciones: (escribir) => escribir('BLOQUE  B', 5.4, .95, 0x3a3d42, (u, v) => [-19.09, 22.72 + v, -1.6 + u]),
  })
}

// Bloques color hueso que asoman detrás, hacia Vásquez.
function bloquesVasquez(conjunto) {
  conjunto(...moverEntero(-629.8, -299, .05), () => (g) => {
    const p = piezas(g), hueso = 0xdcd5c4
    for (const [a, b] of [[-17.9, -5.6], [5.4, 17.9]]) {
      const q = [[a, 5], [b, 5], [b, -5.8], [a, -5.8]]
      cuerpo(p, q, -.4, 21.6, hueso, { techo: 0xa9aeb0 })
      for (let j = 0; j < 5; j++) for (const t of [2.2, 7.4]) vano(p, arista(q, 3), t, 19.4 - j * 3.45, 3.2, 1.7)
      for (let j = 0; j < 5; j++) for (const t of [2.8, 9]) vano(p, arista(q, 0), t, 19.4 - j * 3.45, 2.6, 1.7)
    }
    cuerpo(p, [[-5.6, 2], [5.4, 2], [5.4, -4.6], [-5.6, -4.6]], -.4, 20.4, 0xc7bfad)
    p.caja(1.6, 22, -3, 4.6, 3.4, 4, hueso)
  }, { entero: true })
}

// ---------------------------------------------------------- Multifuncional
// Frente a Sotomayor en el eje de su predio: s hacia el poniente, d a la calle.
const F = [-677.88, -369.97], giroF = -3.00466, ancho = 11.1, alto = 23.4
const planta = ([x, z]) => { const a = x - F[0], b = z - F[1], c = cos(giroF), s = sin(giroF); return [a * c + b * s, b * c - a * s] }
const oblicuo = [[-696.4, -345.2], [-689.6, -342.6], [-676.4, -360], [-682.6, -362.8]].map(planta)
const grande = [[-702.3, -324.2], [-686.5, -324.2], [-687.9, -344.4], [-699.5, -344.4], [-701.9, -340.1]].map(planta)
function multifuncional(conjunto) {
  const m = ancho / 2, nivel = 3.12, planchas = 6
  conjunto(...moverEntero(...F, giroF), () => (g) => {
    const p = piezas(g), z0 = 4, vidrio = [0x97a3aa, 0x97a3aa, 0x4c555c, 0x4c555c]
    // Cuerpo de la calle: marco blanco con el acristalamiento metido.
    for (const k of [-1, 1]) { p.prisma(k * (m - .3), -.4, -5, .6, alto + .4, 10, M.revoque, blanco, { caras: 'flr' }) }
    p.prisma(0, alto - .9, -5, ancho - 1.2, .9, 10, M.revoque, blanco, { caras: 'f' })
    faldones(p, [[-m, .1], [m, .1], [m, -10], [-m, -10]], alto, .7, 0xd9d9d4)
    p.lamina('d', 1, -.5, 0, (z0 + alto - .9) / 2, ancho - 1.2, alto - .9 - z0, 0, 'cristal', vidrio)
    p.prisma(0, -.4, -.3, ancho - 1.2, z0 + .4, .5, M.revoque, blanco, { caras: 'ft' })
    for (const [s, w, h] of [[-3.6, 1.1, 2.2], [-1.3, 1.5, 2.6], [1.2, 1.1, 2.2], [3.5, 1.1, 2.2]]) p.lamina('d', 1, -.05, s, .1 + h / 2 + .1, w, h, .03, 'cristal', vidrio)
    p.prisma(0, z0, -.25, .3, alto - .9 - z0, .4, M.revoque, blanco, { caras: 'flr' })
    for (let j = 0; j < planchas; j++) {
      const y = z0 + j * nivel
      p.prisma(0, y - .14, -.2, ancho - 1.2, .28, .5, M.revoque, blanco, { caras: 'ft' })
      // Antepecho curvo del centro, con la letra que le toca.
      const q = (i) => { const u = -1 + i / 2; return [u * 2.5, .05 + .5 * (1 - u * u)] }
      for (let i = 0; i < 4; i++) {
        const k = lado(q(i), q(i + 1))
        p.cara(k.en(0, y + .02), k.en(k.L, y + .02), k.en(k.L, y + 1.25), k.en(0, y + 1.25), M.revoque, blanco, i, y)
      }
      p.piso([0, 1, 2, 3, 4].map(q), y + 1.25, M.revoque, 0xd6d3cb)
    }
    // Cuerpo oblicuo y cuerpo grande, ciegos salvo las columnas de los quiebres.
    cuerpo(p, oblicuo, -.4, alto - .4, blanco, { techo: null }); faldones(p, oblicuo, alto - .4, .7, 0xdededa)
    cuerpo(p, grande, -.4, alto + .6, blanco, { techo: null })
    faldones(p, [...grande.slice(0, 3), planta([-701.4, -344.4])], alto + .6, .9, 0xdededa)
    const o1 = arista(oblicuo, 3), g1 = arista(grande, 3), g2 = arista(grande, 0)
    for (let j = 0; j < 7; j++) {
      const y = 2.4 + j * 3.1
      if (j) vano(p, o1, 1.6, y, 1.4, 1.1)
      vano(p, g1, 2.4, y, 2.6, 1.3)
      for (const t of [3.4, 8, 12.4]) vano(p, g2, t, y, 3.2, 1.6)
    }
  }, {
    entero: true,
    cercano: (g) => {
      const p = piezas(g)
      for (let j = 0; j < planchas; j++) for (const s of [-4.2, -3.2, -2.2, -1.2, 1.2, 2.2, 3.2, 4.2]) p.lamina('d', 1, -.5, s, 4 + j * nivel + 1.7, .06, 2.8, .04, M.revoque, marco)
      for (let j = 0; j < planchas; j++) p.lamina('d', 1, -.5, 0, 4 + j * nivel + 2.1, ancho - 1.2, .06, .045, M.revoque, marco)
    },
    inscripciones: (escribir) => [...'AFECF'].forEach((letra, j) => escribir(letra, .7, .85, 0x26282c, (u, v) => [u, 4.64 + j * nivel + v, .59 - u * u * .08])),
  })
}

// ------------------------------------------------------- Portada y patio
// Predio abierto de La Paz entre la casa de ladrillo y el muro de cemento.
const P = [-741.27, -297.85], giroP = 1.49138, luz = 4.42
function portada(conjunto) {
  // s hacia el sur a lo largo del muro; d positivo, a la calle.
  conjunto(...moverEntero(...P, giroP), () => (g) => {
    const p = piezas(g), m = luz / 2, negro = MOLDURA | 0x1d1c1d
    for (const [s, w] of [[-m + .16, 1.04], [m - .28, .56]]) p.caja(s, 1.85, -.6, w, 3.7, 1.3, granate)
    p.caja(-.18, 4.33, -.6, luz + .36, .86, 1.3, granate)
    p.caja(-.18, 3.8, -.45, luz + .46, .2, 1.7, 0x5d1229)
    p.cara([m - .56, 3.7, .4], [-m + .68, 3.7, .4], [-m + .68, 3.7, -1.25], [m - .56, 3.7, -1.25], M.revoque, 0x3f1020)
    // Bastidor negro y la hoja basculante recogida bajo el dintel.
    for (const s of [-m + .76, m - .64]) g.caja(s, 1.7, -.15, .16, 3.4, .2, negro)
    g.caja(.06, 3.5, -.15, luz - 1.24, .36, .2, negro)
    p.cara([m - .72, 3.3, .3], [-m + .84, 3.3, .3], [-m + .84, 3.22, -2.2], [m - .72, 3.22, -2.2], 'metal', 0x5a5450)
    g.caja(.06, 3.3, .32, luz - 1.56, .1, .05, negro)
  }, {
    entero: true,
    cercano: (g) => {
      // Medidor en la jamba, foco del dintel y avisos pegados en el muro de cemento.
      const p = piezas(g)
      g.caja(1.93, 1.75, .1, .3, .36, .1, CARTEL | 0x8d8a7e)
      g.caja(-1.9, 3.62, .2, .16, .1, .2, HIERRO | 0x2a2a2c)
      for (const [s, y, w, h, c] of [[2.6, 1.95, .34, .34, 0xc9cccb], [3.25, 2, .36, .26, 0xc7c9e2], [2.95, 1.62, .5, .3, 0x9fa9b8], [3.6, 1.6, .5, .36, 0xb9b6ae], [3.95, 1.3, .3, .3, 0xa7aebc]]) p.lamina('d', 1, 0, s, y, w, h, .03, 'afiches', c)
    },
    inscripciones: (escribir) => {
      // Letras de espejo, con su canto en sombra.
      escribir('FCEFA', 2.6, .56, 0x1c1016, (u, w) => [u - .1, 4.31 + w, .08])
      escribir('FCEFA', 2.6, .56, 0x9db0ba, (u, w) => [u - .06, 4.34 + w, .11])
    },
  })
  // Patio: losa, tapias que lo cierran y caseta del portero.
  const O = [-712, -300], q = (x, z) => [x - O[0], z - O[1]]
  conjunto(...O, 0, () => {
    return (g) => {
      const p = piezas(g)
      // Sólo la franja que se alcanza a ver por la portada.
      p.piso([q(-741.6, -299.2), q(-741.2, -294.4), q(-732, -293.2), q(-706, -290.2), q(-706, -304), q(-719, -306), q(-733, -301)], .15, M.losa, 0xaaa59a)
      p.muro([q(-740.6, -294.3), q(-700, -289.6), q(-682, -289.2)].reverse(), { h: 2.7, f: .24, col: 0xd9d4c8, tapa: { h: .08, col: 0x9d978b } })
      p.muro([q(-740.9, -299.3), q(-733, -301.2), q(-719.4, -306.2), q(-716.6, -311)], { h: 3, f: .24, col: 0xa9a59b, tapa: { h: .08, col: 0x9d978b } })
      const [s, d] = q(-734.6, -298.6)
      p.caja(s, 1.35, d, 2.2, 2.7, 1.9, 0xe2d9c6); p.caja(s, .45, d, 2.24, .9, 1.94, 0xb9707c)
      p.caja(s, 2.76, d, 2.6, .14, 2.3, 0x8d3a4a)
      p.lamina('d', 1, d + .97, s, 1.7, 1.3, .9, .02, 'cristal', oscuro); p.lamina('s', -1, s - 1.12, d, 1.7, 1, .9, .02, 'cristal', oscuro)
    }
  })
}

// Los bloques del fondo comparten la celda de la torre: así no abren lotes
// de dibujo propios en celdas que no tienen fachadas.
function reunir(conjunto, bloques) {
  const todo = []
  for (const f of bloques) f((x, z, giro, trazar, op) => todo.push({ x, z, giro, dibujar: trazar(), ...op }))
  const [{ x: X, z: Z }] = todo
  const sitio = ({ x, z, giro }) => ([s, y, d]) => [x - X + s * cos(giro) - d * sin(giro), y, z - Z + s * sin(giro) + d * cos(giro)]
  const pasa = (cual) => (g) => {
    for (const q of todo) {
      const pt = sitio(q)
      q[cual]?.({
        muestra: (m, pts, ...r) => g.muestra(m, pts.map(pt), ...r),
        paño: (a, b, c, d, ...r) => g.paño(pt(a), pt(b), pt(c), pt(d), ...r),
        caja: (s, y, d, l, h, f, col, giro = 0, rx = 0) => g.caja(...pt([s, y, d]), l, h, f, col, giro - q.giro, rx),
        tubo: (s, y, d, ...r) => g.tubo(...pt([s, y, d]), ...r),
      })
    }
  }
  // Lamas y montantes van en la malla de siempre: no aparecen de golpe al acercarse.
  conjunto(X, Z, 0, () => (g) => { pasa('dibujar')(g); pasa('cercano')(g) }, {
    entero: true,
    inscripciones: (escribir) => { for (const q of todo) q.inscripciones?.((t, w, h, col, plano) => escribir(t, w, h, col, (u, v) => sitio(q)(plano(u, v)))) },
  })
}

export function campusEconomia(conjunto) {
  reunir(conjunto, [torre, bloqueB, bloquesVasquez])
  multifuncional(conjunto); portada(conjunto)
}
