// Terminal de Buses Hernando Siles (1977) con la torre del Hotel Terminal.
// La planta es la de OpenStreetMap y los alzados salen de las panorámicas de
// agosto de 2015 en Villarroel, Raika Bakovic y Brasil. En el mapa la
// ocupan varias manzanas estrechas: andenes, cuerpo central y rampas. Aquí
// se levanta como un solo edificio y las dos franjas libres entre ellas son
// los pasajes de boleterías, abiertos de norte a sur como en la realidad.
//
// Ejes locales: s crece hacia Brasil, d hacia Aroma. Origen en la torre.
import { HIERRO, VIDRIO } from '../materia'
import { moverEntero } from '../moverEntero'

const rosa = 0xbf8f96, rosaOscuro = 0x9e6a71, beige = 0xcbc2af, blanco = 0xe3dac8, cemento = 0xb1aba0
const vidrio = VIDRIO | 0x36464a, verde = 0x6d8a78, hierro = HIERRO | 0x43454a, piso = 0xb5aea3, sombra = 0x57504c, teja = 0x7c4a40
const lados = [-1, 1]
export const centroTerminal = [97, 298, .243]

// Pasajes entre las manzanas del mapa y cuerpos macizos de planta baja.
const pasajes = [[-13.4, -6.1], [4.1, 11.5]]
const norte = -45.6, sur = 41.2

export function terminal(obstaculo) {
  // Pilares del pórtico, costados de la fachada y recorte entre pasajes.
  for (const s of [-10.6, -4.9, 1.2, 7.3, 13.4]) obstaculo(s, norte - 2.4, .55)
  for (const [s, d] of [[-49, -5.4], [-49, -2.4], [-49, .4], [-46.4, 1.6]]) obstaculo(s, d, 1.1)
  return (g) => {
    const cara = (s, d) => haciaFuera(g, s, d)
    cuerpo(cara(-1, 0))
    portico(cara(1.2, -30))
    torre(cara(-3, 2))
    for (const k of lados) andenes(cara(-1, 0), k)
    galerias(cara(-1, 0))
    patios(cara(0, 0))
    poniente(cara(-43, 14))
    naves(cara(4, 53))
  }
}

// La sombra propia depende del sentido del paño: suelos y cubiertas miran
// arriba y los muros se alejan del centro (s, d) de su cuerpo.
export const haciaFuera = (g, s, d) => ({ ...g, paño: (a, b, c, e, col) => {
  const u = b.map((v, i) => v - a[i]), v = c.map((w, i) => w - a[i])
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n)
  const fuera = Math.abs(n[1]) > .5 * l ? n[1] : n[0] * ((a[0] + c[0]) / 2 - s) + n[2] * ((a[2] + c[2]) / 2 - d)
  fuera < 0 ? g.paño(b, a, e, c, col) : g.paño(a, b, c, e, col)
} })

// Cuerpo bajo de dos plantas, con el remate rosa y la carpintería corrida.
function cuerpo({ caja, paño }) {
  const [a, b] = [-15.6, 13.6], y0 = 3.5, y1 = 6.4
  caja((a + b) / 2, y1 + .08, (norte + sur) / 2, b - a, .16, sur - norte, 0xc4bba6)
  // Forjado bajo la planta alta: es el techo de los pasajes.
  caja((a + b) / 2, y0, (norte + sur) / 2, b - a - .1, .2, sur - norte - .1, 0xd9d3c4)
  for (const [s, k] of [[a, -1], [b, 1]]) {
    paño([s, 0, norte], [s, 0, sur], [s, 3.5, sur], [s, 3.5, norte], 0x8d8076)
    paño([s, 3.5, norte], [s, 3.5, sur], [s, 7, sur], [s, 7, norte], rosa)
    caja(s + k * .06, 6.75, (norte + sur) / 2, .24, .5, sur - norte, beige)
    // Franja de ventanas, interrumpida por pilastras claras y ojos de buey.
    for (let d = norte + 6; d < sur - 3; d += 6.2) {
      caja(s + k * .05, 4.9, d, .12, 1.25, 4.9, vidrio)
      for (const j of [-1.6, 0, 1.6]) caja(s + k * .1, 4.9, d + j, .08, 1.25, .1, 0xc9c2b2)
      caja(s + k * .12, 5.2, d + 3.1, .26, 3.3, .7, beige)
    }
    // Puertas y locales de los andenes, a la sombra de la marquesina.
    for (let d = norte + 9; d < sur - 3; d += 4.1) {
      caja(s + k * .05, 1.35, d, .1, 2.3, 2.6, (Math.round(d) % 3) ? 0x50605f : 0x6f4c43)
      caja(s + k * .1, 2.55, d, .08, .1, 2.8, beige)
    }
  }
  // Costado sur: ala abierta en dos quiebros, sin ventanas en los paños rosa.
  for (const [p, q] of [[[-23.9, 39.2], [-18, sur]], [[-18, sur], [-13.4, sur]], [[-6.1, sur], [4.1, sur]], [[11.5, sur], [16, sur]], [[16, sur], [21.3, 39.2]]]) {
    paño([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 7, q[1]], [p[0], 7, p[1]], rosa)
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], w = Math.hypot(q[0] - p[0], q[1] - p[1]), giro = -Math.atan2(q[1] - p[1], q[0] - p[0])
    caja(m[0], 4.85, m[1] + .04, w - 1, 1.3, .16, vidrio, giro)
    for (let i = 1; i < w / 1.5; i++) caja(m[0] + (i / (w / 1.5) - .5) * (w - 1), 4.85, m[1] + .1 + (q[1] - p[1]) * (i / (w / 1.5) - .5), .09, 1.3, .16, 0xcfc8b8, giro)
    caja(m[0], 3.42, m[1] + .05, w, .34, .3, beige, giro)
  }
  for (const [s0, s1] of pasajes) caja((s0 + s1) / 2, 5.25, sur, s1 - s0, 3.5, .2, rosa)
  paño([-23.9, 7, 39.2], [-15.6, 7, 35], [-15.6, 7, sur], [-18, 7, sur], 0xc4bba6)
  paño([21.3, 7, 39.2], [13.6, 7, 35], [13.6, 7, sur], [16, 7, sur], 0xc4bba6)
  paño([-23.9, 0, 39.2], [-15.6, 0, 35], [-15.6, 7, 35], [-23.9, 7, 39.2], rosaOscuro)
  paño([21.3, 0, 39.2], [13.6, 0, 35], [13.6, 7, 35], [21.3, 7, 39.2], rosaOscuro)
}

// Entrada de Villarroel: losa de canto curvo sobre pilares en forma de huso.
function portico({ caja, paño, viga }) {
  const z = norte
  // Planta baja acristalada tras los pilares; los dos pasajes quedan abiertos.
  for (const [a, b] of [[-15.6, -13.4], [-6.1, 4.1], [11.5, 13.6]]) {
    paño([a, 0, z], [b, 0, z], [b, 3.5, z], [a, 3.5, z], rosaOscuro)
    if (b - a > 4) { caja((a + b) / 2, 1.5, z - .05, b - a - 1.2, 2.5, .12, vidrio); for (let s = a + 1.8; s < b; s += 1.7) caja(s, 1.5, z - .12, .1, 2.5, .1, 0xcbb9a8) }
  }
  // Balcón corrido de la confitería y ventanal de la planta alta.
  caja(1.2, 3.62, z - 1.5, 27.6, .5, 3, beige)
  caja(1.2, 4.25, z - 2.95, 25.8, .95, .14, beige)
  caja(1.2, 5.5, z + .05, 25, 2.6, .16, vidrio)
  for (let s = -10.8; s < 13.6; s += 2) caja(s, 5.5, z - .06, .12, 2.6, .1, 0xc9b7a6)
  // Visera: el canto sube en curva hacia los dos lados.
  const canto = [[-13.2, 7.9], [-10.6, 7.25], [-5, 7.05], [1.2, 7], [7.4, 7.05], [13, 7.25], [15.6, 7.9]]
  for (let i = 1; i < canto.length; i++) {
    const [a, h] = canto[i - 1], [b, k] = canto[i]
    paño([a, h, z - 4.3], [b, k, z - 4.3], [b, 8.25, z - 4.6], [a, 8.25, z - 4.6], beige)
    paño([a, h, z - 4.3], [b, k, z - 4.3], [b, k, z + 3], [a, h, z + 3], 0xbcb198)
  }
  paño([-13.2, 8.25, z - 4.6], [15.6, 8.25, z - 4.6], [15.6, 8.25, z + 3], [-13.2, 8.25, z + 3], 0xc8bea6)
  for (const s of [-13.2, 15.6]) paño([s, 7, z - 4.3], [s, 7, z + 3], [s, 8.25, z + 3], [s, 8.25, z - 4.6], beige)
  for (const s of [-10.6, -4.9, 1.2, 7.3, 13.4]) {
    // Huso: ancho arriba, estrecho a media altura y otra vez ancho al pie.
    const p = [[.62, 0], [.3, 2.6], [.42, 4.2], [1.05, 7.1]]
    for (let i = 1; i < p.length; i++) for (const k of lados) {
      const [a, h] = p[i - 1], [b, m] = p[i]
      paño([s + k * .24, h, z - 2.4 - a], [s + k * .24, h, z - 2.4 + a], [s + k * .24, m, z - 2.4 + b], [s + k * .24, m, z - 2.4 - b], rosa)
      paño([s - .24, h, z - 2.4 + k * a], [s + .24, h, z - 2.4 + k * a], [s + .24, m, z - 2.4 + k * b], [s - .24, m, z - 2.4 + k * b], rosaOscuro)
    }
  }
  // Cuerpos laterales: paño rosa ciego y un ala oblicua con ventanas.
  for (const k of lados) {
    const x = (s) => 1 + k * s
    paño([x(14.8), 0, z], [x(25.6), 0, -35.6], [x(25.6), 3, -35.6], [x(14.8), 3, z], 0x7c5a58)
    paño([x(14.8), 3, z], [x(18.6), 3, z + 3.6], [x(18.6), 7.4, z + 3.6], [x(14.8), 7.4, z], rosa)
    paño([x(18.6), 3, z + 3.6], [x(25.6), 3, -35.6], [x(25.6), 7, -35.6], [x(18.6), 7, z + 3.6], beige)
    for (const f of [.2, .5, .8]) {
      const s = x(18.6 + 7 * f), d = z + 3.6 + (norte * -1 - 39.2) * f, giro = -k * Math.atan2(6.4, 7)
      caja(s, 5.1, d, 1.5, 1.9, .3, 0xdad4c6, giro)
      caja(s, 5.1, d - .06, 1.2, 1.6, .3, vidrio, giro)
      caja(s + k * 1.05, 5, d + .95, .5, 4, .5, rosa, giro)
    }
    paño([x(14.6), 7.2, z], [x(25.6), 7, -35.6], [x(14.6), 7.1, -33], [x(14.6), 7.2, z], 0xc4bba6)
    paño([x(25.6), 0, -35.6], [x(14.6), 0, -33], [x(14.6), 7, -33], [x(25.6), 7, -35.6], rosaOscuro)
    // Alero inclinado que baja desde el balcón hacia cada costado.
    const p = [x(13.6), z - 1.5], q = [x(33.4), -40.2]
    for (const [y, c] of [[0, 0xb6ab93], [.42, beige]])
      paño([p[0], 3.4 + y, p[1] - 1.5], [q[0], .9 + y, q[1] - 1.6], [q[0], .9 + y, q[1] + 1.6], [p[0], 3.4 + y, p[1] + 1.5], c)
    for (const e of lados) paño([p[0], 3.4, p[1] + e * 1.5], [q[0], .9, q[1] + e * 1.6], [q[0], 1.32, q[1] + e * 1.6], [p[0], 3.82, p[1] + e * 1.5], beige)
    caja(q[0], .5, q[1], .5, 1, 3, rosaOscuro)
    viga([x(20), 0, z + .9], [x(20), 2.8, z + .9], .4, rosa)
  }
  for (const [s0, s1] of pasajes) caja((s0 + s1) / 2, 3.2, z - .02, s1 - s0, .55, .2, rosaOscuro)
}

// Torre del hotel: planta baja verde, nueve de habitaciones con balconcillos
// curvos entre costillas blancas y el testero oeste con el rótulo vertical.
function torre({ caja, paño }) {
  const a = -8.9, b = 2.5, d0 = -16.8, d1 = 20.4, y0 = 6.5, y1 = 38, pisos = 10, hp = (y1 - y0 - 1) / pisos
  for (const d of [d0, d1]) paño([a, y0, d], [b, y0, d], [b, y1, d], [a, y1, d], blanco)
  for (const s of [a, b]) paño([s, y0, d0], [s, y0, d1], [s, y1, d1], [s, y1, d0], 0x86988b)
  paño([a, y1, d0], [b, y1, d0], [b, y1, d1], [a, y1, d1], 0xb7b0a2)
  // Testeros: dos paños ciegos y la rendija de los pasillos.
  for (const [d, k] of [[d0, -1], [d1, 1]]) {
    caja(-6.4, (y0 + y1) / 2 + .5, d + k * .35, 4.9, y1 - y0 + 1, .7, blanco)
    caja(.9, (y0 + y1) / 2 - .2, d + k * .35, 3.1, y1 - y0 - .4, .7, blanco)
    for (let i = 0; i < pisos; i++) caja(-2.2, y0 + 1.7 + i * hp, d + k * .06, 1.9, 1.3, .1, vidrio)
  }
  const n = 6, m = (d1 - d0) / n
  for (const [s, k] of [[a, -1], [b, 1]]) for (let j = 0; j < n; j++) {
    const c = d0 + (j + .5) * m
    if (k < 0 && (j === 2 || j === 3)) continue
    caja(s + k * .55, (y0 + y1) / 2 + .2 + (j % 2) * .5, c - m / 2 + .75, 1.1, y1 - y0 + .6, 1.5, blanco)
    caja(s + k * .45, (y0 + y1) / 2 + .3, c + .95, .9, y1 - y0 + .2, .9, 0xe2ded2)
    for (let i = 0; i < pisos; i++) {
      const y = y0 + 1.6 + i * hp
      if (i === 0 && j % 5) { caja(s + k * .5, y, c, .9, 1.6, m - .2, 0x4d6a5c); continue }
      caja(s + k * .08, y + .35, c - .55, .14, 1.45, 1.6, vidrio)
      caja(s + k * .08, y + .35, c + 1.95, .14, 1.45, 1, vidrio)
      caja(s + k * .62, y - .75, c - .55, 1.2, .72, 1.7, blanco)
      caja(s + k * 1.16, y - .75, c - .55, .3, .62, 1.05, 0xf3f0e8)
    }
  }
  // Escaleras y ascensores: el cuerpo ciego que lleva el nombre del hotel.
  caja(-10.2, 23.2, 1.8, 3.2, 33.6, 9.6, blanco)
  caja(-10.5, 37.7, .4, 3.9, 4.6, 5.8, blanco)
  caja(-10.1, 39.4, 4.4, 3, 2, 4, 0xe2ded2)
  caja(-11.9, 22, -3.4, .3, 30, .3, 0xcac5b8)
  // Salones escalonados sobre los andenes de Brasil.
  for (const [d, w, h, f] of [[-7.6, 6.2, 9.5, 5], [-1.2, 6.4, 12.6, 5.6], [5.2, 6.2, 8.6, 4.8]]) {
    caja(b + f / 2, y0 + h / 2, d, f, h, w, 0xdedacd)
    for (let y = y0 + 1.7; y < y0 + h - 1; y += 3.1) caja(b + f, y, d, .14, 1.4, w - 1.3, 0x59786a)
  }
  // Antenas y cajón de la azotea.
  caja(-3, 39.3, -4, 5, 2.4, 7, 0xd9d4c7)
  for (const [s, d, h] of [[-4.6, -1.5, 5.2], [-1.6, -5, 4.4], [-10.6, .4, 4.2]]) caja(s, y1 + 2 + h / 2, d, .14, h, .14, 0xa9a9a7)
}

// Marquesina de los andenes: costillas en voladizo con el borde ondulado.
function andenes({ caja, paño }, k) {
  const s0 = k < 0 ? -15.6 : 13.6, s1 = k < 0 ? -25.6 : 23.4, d0 = k < 0 ? -30 : -28, d1 = 34.5, m = (s0 + s1) / 2
  paño([s0, 4.2, d0], [s1, 3.7, d0], [s1, 3.7, d1], [s0, 4.2, d1], 0xb9b09c)
  caja(m, .1, (d0 + d1) / 2, Math.abs(s1 - s0), .2, d1 - d0, piso)
  for (let d = d0 + 1.2; d < d1; d += 2.6) {
    caja(m, 3.72, d, Math.abs(s1 - s0) + .5, .42, .24, beige, 0, 0)
    caja(s1 + (k < 0 ? -.2 : .2), 3.5, d + 1.3, .16, .5, 2.2, teja)
  }
  for (let d = d0 + 3; d < d1; d += 7.8) {
    caja(s1 - k * 2, 1.85, d, .34, 3.5, .34, rosaOscuro)
    // Bancos de espera y numeración de los carriles.
    caja(s1 - k * 5.2, .62, d + 3.4, .5, .1, 3.2, 0x6b4a36)
    caja(s1 - k * 5.2, .4, d + 3.4, .36, .4, 2.6, 0x8c877d)
  }
}

// Pasajes: suelo pulido, mostradores de boletería y tubos de luz.
function galerias({ caja, paño }) {
  for (const [s0, s1] of pasajes) {
    paño([s0, .19, norte - 3], [s1, .19, norte - 3], [s1, .19, sur], [s0, .19, sur], 0xc3bcae)
    for (const [s, k] of [[s0, 1], [s1, -1]]) {
      paño([s, 0, norte], [s, 0, sur], [s, 3.5, sur], [s, 3.5, norte], 0xd8cfbe)
      for (let d = norte + 3.2, i = 0; d < sur - 2; d += 4.3, i++) {
        caja(s + k * .06, 1.75, d, .1, 1.35, 3.3, i % 4 === 3 ? 0x6f4c43 : vidrio)
        caja(s + k * .14, .62, d, .3, 1, 3.5, [0xb4564f, 0x47688f, 0x6b8b61, 0xc39a4a][i % 4])
        caja(s + k * .16, 1.15, d, .42, .07, 3.6, 0xe0dccf)
        caja(s + k * .1, 2.82, d, .16, .5, 3.5, [0xe8e2d2, 0x9b565f, 0xdcd2b4][i % 3])
      }
    }
    for (let d = norte + 5; d < sur; d += 9) caja((s0 + s1) / 2, 3.36, d, .22, .08, 2.4, 0xf6f4ea)
  }
}

// Suelo de los dos patios de maniobra, con las flechas y la línea de carril.
function patios({ paño, caja }) {
  paño([-49.2, .16, -38.8], [-43, .16, -39], [-34, .16, -28], [-33.6, .16, 32], 0x9d968c)
  paño([-49.2, .16, -38.8], [-33.6, .16, 32], [-37, .16, 40], [-49.2, .16, 54], 0x9d968c)
  paño([47.2, .16, -26], [39.4, .16, -20.4], [36, .16, -12.6], [35.2, .16, 34.8], 0x958f87)
  paño([47.2, .16, -26], [35.2, .16, 34.8], [37.5, .16, 41.4], [47.2, .16, 50.6], 0x958f87)
  paño([23.2, .14, -28], [28.2, .14, -14], [27.3, .14, 36], [23.2, .14, 36], 0x9d968c)
  paño([42.4, .14, -32.8], [28.2, .14, -14], [23.2, .14, -36], [27.8, .14, -35], 0xa39b8f)
  for (let d = -10; d < 44; d += 4.4) caja(42.4, .17, d, 8.4, .02, .14, 0xd9d3c2, .42)
}

// Escalera cubierta del hotel, sobre Raika Bakovic. Es un cuerpo rígido: si el
// muro de la calle cambia de sitio se corre entera y la pasarela se acorta.
const pieEscalera = [-49.6, -2.2]
const avance = (() => {
  const [x, z, giro] = centroTerminal, [p, q] = moverEntero(x, z, giro, ...pieEscalera)
  return (p - x) * Math.cos(giro) + (q - z) * Math.sin(giro)
})()
export function escaleraTerminal(g) {
  const { caja, paño, tubo, viga } = haciaFuera(g, -43, 14)
  const s0 = pieEscalera[0] + avance, s1 = s0 + 8, d = pieEscalera[1]
  // La escalera sube hacia el sur y vuelve por la pasarela de la torre.
  for (const e of [d - 1.5, d + 1.5]) {
    paño([s0, 3.2, e], [s1, 6.4, e], [s1, 7.5, e], [s0, 4.3, e], blanco)
    paño([s0, 4.3, e], [s1, 7.5, e], [s1, 9.7, e], [s0, 6.8, e], vidrio)
    paño([s0, .1, e], [s1, .1, e], [s1, 6.4, e], [s0, 3.2, e], vidrio)
    paño([s1, .1, e], [s1 - 4.6, .1, e], [s1, 3, e], [s1, 3, e], blanco)
    for (let i = 0; i <= 5; i++) { const s = s0 + (s1 - s0) * i / 5, y = 3.2 + 3.2 * i / 5; caja(s, y / 2, e, .12, y, .12, 0xd6d1c4); caja(s, y + 2.4, e, .12, 2.7, .14, 0xd6d1c4) }
  }
  paño([s0 - .3, 6.8, d - 1.8], [s1, 9.8, d - 1.8], [s1, 9.8, d + 1.8], [s0 - .3, 6.8, d + 1.8], 0xd9d5c9)
  for (const s of [s0, s1]) caja(s, s === s0 ? 5 : 8.1, d, .16, 3.6, 3, vidrio)
  caja(s0 - .05, 2.2, d, .2, 2.2, 3, blanco)
  // Pasarela.
  caja((s1 - 8.9) / 2, 6.6, d, -8.9 - s1, .5, 2.6, blanco)
  for (const e of lados) { caja((s1 - 8.9) / 2, 7.4, d + e * 1.25, -8.9 - s1, 1.1, .1, vidrio); caja((s1 - 8.9) / 2, 8.1, d + e * 1.25, -8.9 - s1, .16, .16, blanco) }
  for (const s of [-34.6, -27, -19.4]) caja(s, 3.2, d, .5, 6.4, .7, blanco)
  // Toldo rojo del zaguán y cerquillo de la jardinera.
  caja(s0 - 1.3, 2.75, d - 2.6, 2.6, .16, 2.2, 0xb04547)
  for (const e of lados) tubo(s0 - 2.4, 1.3, d - 2.6 + e * .95, .04, 2.6, 0xb04547)
  for (let i = 0; i < 9; i++) tubo(s0 + .3 + i * .55, .55, d + 2.5, .025, 1, 0xb73b3a)
  viga([s0 + .2, 1, d + 2.5], [s0 + 4.9, 1, d + 2.5], .05, 0xb73b3a)
}

// Cocheras blancas en dientes de sierra, con su marquesina hacia el patio.
function poniente({ caja, paño }) {
  // Cocheras: ocho dientes hacia la calle.
  const D0 = 6.4, n = 8, w = 4.05
  for (let i = 0; i < n; i++) {
    const a = D0 + i * w, b = a + w, x = -49.2, y = -47.4
    paño([x, 0, a], [x, 0, b], [x, 2.35, b], [x, 2.35, a], blanco)
    paño([x, 2.35, a], [y, 2.35, b], [y, 3.6, b], [x, 3.6, a], 0xd2c7ae)
    paño([y, 2.35, b], [x, 2.35, b], [x, 3.6, b], [y, 3.6, b], 0xbfb49b)
    paño([x, 2.35, a], [x, 2.35, b], [y, 2.35, b], [y, 2.35, b], 0xcfc8b8)
    paño([x, 3.62, a], [y, 3.62, b], [-37.6, 3.35, b], [-37.6, 3.35, a], 0xa79f90)
    if (i % 2) caja(-38.4, 1.7, a, .3, 3.3, .3, cemento)
  }
  caja(-49.24, .16, D0 + n * w / 2, .3, .32, n * w, 0x9e978b)
  for (const e of [D0, D0 + n * w]) paño([-49.2, 0, e], [-37.6, 0, e], [-37.6, 3.4, e], [-49.2, 3.4, e], 0xe0dccf)
}

const verja = ({ caja }, a, b, col = 0xd9d5c6, zocalo = .5, zoc = rosa, poste = 2.9) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), giro = -Math.atan2(b[1] - a[1], b[0] - a[0]), p = (t) => [a[0] + (b[0] - a[0]) * t / L, a[1] + (b[1] - a[1]) * t / L]
  const [x, z] = p(L / 2)
  if (zocalo) caja(x, zocalo / 2, z, L, zocalo, .24, zoc, giro)
  for (const y of [zocalo + .25, 1.75]) caja(x, y, z, L, .05, .05, col, giro)
  for (let t = .28; t < L; t += .28) { const [u, v] = p(t); caja(u, (zocalo + 1.95) / 2, v, .03, 1.95 - zocalo, .03, col, giro) }
  if (poste) for (let t = 0; t <= L + .1; t += L / Math.max(1, Math.round(L / poste))) { const [u, v] = p(t); caja(u, 1.05, v, .26, 2.1, .26, cemento, giro) }
}
export { verja as verjaEste }

// Nave blanca a dos aguas al sur y las verjas del recinto.
function naves(g) {
  const { caja, paño } = g
  const nave = (p, q, w, h, puertas, sale = 1) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-u[1] * w / 2, u[0] * w / 2]
    const e = (t, k, y, v = 1) => [p[0] + u[0] * t + n[0] * k * v, y, p[1] + u[1] * t + n[1] * k * v], giro = -Math.atan2(u[1], u[0])
    for (const k of lados) {
      paño(e(0, k, 0), e(L, k, 0), e(L, k, h), e(0, k, h), blanco)
      paño(e(-.4, k, h - .1, 1.1), e(L + .4, k, h - .1, 1.1), e(L + .4, 0, h + 1.3), e(-.4, 0, h + 1.3), k > 0 ? 0xd3d5d4 : 0xbfc2c2)
    }
    for (const t of [0, L]) { paño(e(t, -1, 0), e(t, 1, 0), e(t, 1, h), e(t, -1, h), blanco); paño(e(t, -1, h), e(t, 1, h), e(t, 0, h + 1.3), e(t, 0, h + 1.3), 0xdcd8cd) }
    for (let i = 0; i < puertas; i++) {
      const [x, , z] = e((i + .5) * L / puertas, sale, 0, 1.01)
      caja(x, 1.1, z, 1.25, 2.1, .1, i % 3 ? 0x7a6a5c : 0x4f6d86, giro)
      caja(x, 2.45, z, 1.7, .12, .16, 0xc77a55, giro)
    }
  }
  nave([21.2, 45.4], [36.8, 61.2], 13.6, 3.6, 8, -1)
  // Patio de autobuses hacia Brasil y salida por Raika Bakovic.
  verja(g, [47.3, -25.2], [47.3, 50.6])
  verja(g, [39.4, -20.4], [47, -26.2], hierro, .3)
  verja(g, [47.3, 51], [37.6, 41.6], hierro, 0)
  verja(g, [-49.3, -37], [-49.3, -12], 0xe3dcc0, .35, cemento, 3.4)
  verja(g, [-49.3, -11.4], [-49.3, -5], 0xaeb1b2, 0, cemento, 6)
  verja(g, [-42.6, -39.3], [-49, -39.3], 0xe3dcc0, .35, cemento, 3)
  verja(g, [-49, 39.6], [-48.8, 54.6], hierro, 0, cemento, 5)
  verja(g, [-48.4, 55], [-36.6, 40.6], 0xe3dcc0, .35, cemento, 3.4)
}

export function rotulosTerminal(escribir) {
  // Letras sueltas del testero oeste de la torre, leídas de arriba abajo.
  const s = -11.86, letra = (c, d, y, h = 1.5) => escribir(c, h * .8, h, 0x8b8578, (u, v) => [s, y + v, d + u])
  for (const [palabra, d, y] of [['HOTEL', -1, 29.6], ['TERMINAL', 1.8, 33], ['ORURO', 4.6, 31.2]])
    [...palabra].forEach((c, i) => letra(c, d, y - i * 1.75))
  for (const d of [.8, 2.9]) letra('★', d, 17.6, 1.3)
}
export const rotuloEscalera = (escribir) => escribir('HOTEL TERMINAL ORURO', 4.4, .5, 0x5b5a57, (u, v) => [pieEscalera[0] + avance - .14, 5.55 + v, pieEscalera[1] + u * .68])

// Jardín ovalado frente a la puerta sur.
export function ovaloTerminal(obstaculo, arbol) {
  arbol(-3.6, 63.9, 3.4, 'copa')
  arbol(1.4, 63.7, 2.8, 'copa')
  return (g) => {
    const { paño } = haciaFuera(g, -1.8, 63.7), { verde } = g
    const n = 20, p = (i, r, y) => { const a = i * 2 * Math.PI / n, k = Math.cos(a); return [-1.8 + Math.sign(k) * 5.2 + k * r, y, 63.7 + Math.sin(a) * r] }
    for (let i = 0; i < n; i++) {
      paño(p(i, 3.6, 0), p(i + 1, 3.6, 0), p(i + 1, 3.6, .55), p(i, 3.6, .55), 0xb9b2a5)
      paño(p(i, 3.6, .55), p(i + 1, 3.6, .55), p(i + 1, 3.2, .55), p(i, 3.2, .55), 0xcfc9bc)
    }
    verde.parche(Array.from({ length: n }, (_, i) => p(i, 3.2, .51)), { desgaste: .42, seco: .7, troncos: [[-3.6, 63.9, 1.2], [1.4, 63.7, 1.1]], maleza: .05 })
    for (const [s, d, r] of [[-6, 64.4, .7], [-2.2, 62.6, .55], [3.6, 64.6, .65], [5, 62.8, .45]]) verde.recortado(s, .5, d, [r, r * 1.6, r], { especie: 'ligustro', giro: s })
  }
}
