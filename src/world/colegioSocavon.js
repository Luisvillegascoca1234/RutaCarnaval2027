// U.E. Nuestra Señora del Socavón (OSM way/1158454888), Baptista esquina
// Adolfo Mier. Medidas y vanos restituidos de las panorámicas de agosto de
// 2015; cubiertas y pabellones del fondo, del satélite.
//
// Marco propio: `s` recorre la línea de Baptista de sur a norte, `p` entra en
// la manzana y las cotas parten de la acera. El origen y los ejes están en
// metros locales del Santuario, como el resto de atrio.js.
const O = [-64.56, -62.23]
const U = [0.812, 0.584]
const I = [0.584, -0.812]
const YAW = -0.6236

const crema = 0xe3cf9a,
  cremaClara = 0xe9d8a8,
  rojo = 0xb65f4a,
  rojoClaro = 0xbd6751,
  granate = 0x4c2220,
  piedra = 0x77736a,
  junta = 0xdcd9d0,
  hormigon = 0x77726a,
  teja = 0x8f4d3a,
  vidrio = 0x39434c,
  cortina = 0x7d7480

const SUR = 7.4
const OCHAVA = 38.9
const NORTE = 41.6
const FONDO = 11.5
const CHAFLAN = NORTE - OCHAVA
const CORTE = 4.8 // cambio de rojo a crema
const ALERO = 16.5
const TRASERA = 13.2
const PRETIL = 17.3

// Pisos: antepecho y dintel de las ventanas.
const pisos = [
  [3, 4.7],
  [6.5, 8.2],
  [10, 11.7],
  [13.4, 14.8],
]
const altas = (hojas) => pisos.map(([a, b]) => [a, b, hojas])
// Columnas de vanos de la fachada de Baptista.
const estrecha = [[2, 4.7, 1], ...altas(1).slice(1)]
const frente = [
  [8.9, 9.7, estrecha],
  [11.4, 13.5, [[0.05, 3.35, 0], ...altas(3).slice(1)]],
  [15.1, 15.9, estrecha],
  ...[
    [17.9, 19.9],
    [20.8, 22.7],
    [23.5, 25.4],
    [27.4, 29.2],
    [29.9, 31.7],
    [32.6, 34.4],
    [36.1, 38],
  ].map(([a, b]) => [a, b, altas(3)]),
]
const pilastras = [10.5, 14.3, 16.8, 20.35, 23.1, 26.4, 29.55, 32.15, 35.2]

const local = (s, p) => [O[0] + U[0] * s + I[0] * p, O[1] + U[1] * s + I[1] * p]

// La cota se toma en la acera, delante del portón.
export const COLEGIO_COTA = local(12.4, -1)

// Macizos para la colisión: [s0, s1, p0, p1].
const macizos = [
  [SUR, OCHAVA, 0, 33],
  [OCHAVA, NORTE, CHAFLAN / 2, FONDO],
  [-6.4, 0.9, 0, 0.5],
]

export function colegioBlocked(x, z, r = 0.35) {
  const dx = x - O[0],
    dz = z - O[1]
  const s = dx * U[0] + dz * U[1],
    p = dx * I[0] + dz * I[1]
  // El pabellón del fondo acaba antes que el ala de Baptista.
  if (s > 31 && p > FONDO + r && s < NORTE) {
    const tapia = NORTE - ((p - FONDO) * 8.6) / 19
    return s > tapia - 2.6 - r && s < tapia + r && p < 30.5 + r
  }
  return macizos.some(([a, b, c, d]) => s > a - r && s < b + r && p > c - r && p < d + r)
}

export function buildColegioSocavon({ box, quad }) {
  const P = (s, y, p) => {
    const [x, z] = local(s, p)
    return [x, y, z]
  }
  const caja = (c, s0, s1, y0, y1, p0, p1) =>
    box(c, ...P((s0 + s1) / 2, (y0 + y1) / 2, (p0 + p1) / 2), s1 - s0, y1 - y0, p1 - p0, 0, YAW)

  // Un paño de fachada: `t` lo recorre de izquierda a derecha según se mira
  // desde la calle y `f` sale hacia ella. Muro de 16 cm con los vanos calados.
  function cara([s0, p0], [s1, p1]) {
    const L = Math.hypot(s1 - s0, p1 - p0),
      es = (s1 - s0) / L,
      ep = (p1 - p0) / L,
      giro = YAW + Math.atan2(ep, es)
    const b = (c, t0, t1, y0, y1, f0, f1) => {
      if (t1 - t0 < 0.01 || y1 - y0 < 0.01) return
      const t = (t0 + t1) / 2,
        f = (f0 + f1) / 2
      box(c, ...P(s0 + es * t + ep * f, (y0 + y1) / 2, p0 + ep * t - es * f), t1 - t0, y1 - y0, f1 - f0, 0, giro)
    }
    const muro = (t0, t1, y0, y1) => {
      b(rojo, t0, t1, y0, Math.min(y1, CORTE), -0.18, 0)
      b(crema, t0, t1, Math.max(y0, CORTE), y1, -0.18, 0)
    }
    function ventana(t0, t1, y0, y1, hojas, baja) {
      const madera = baja ? granate : 0x3f3230
      b(vidrio, t0, t1, y0, y1, -0.18, -0.13)
      if (hojas > 1) b(cortina, t0 + (t1 - t0) * 0.36, t0 + (t1 - t0) * 0.64, y0, y0 + (y1 - y0) * 0.66, -0.13, -0.12)
      for (const y of [y0, y0 + (y1 - y0) * 0.68, y1 - 0.07]) b(madera, t0, t1, y, y + 0.07, -0.13, -0.06)
      for (let i = 0; i <= hojas; i++) {
        const t = t0 + ((t1 - t0 - 0.07) * i) / hojas
        b(madera, t, t + 0.07, y0, y1, -0.13, -0.06)
      }
      if (baja) {
        const n = Math.round((t1 - t0) / 0.2)
        for (let i = 1; i < n; i++) b(0x5a3a34, t0 + ((t1 - t0) * i) / n - 0.012, t0 + ((t1 - t0) * i) / n + 0.012, y0, y1, -0.05, -0.02)
      }
      b(baja ? rojoClaro : cremaClara, t0 - 0.08, t1 + 0.08, y0 - 0.1, y0, -0.1, 0.1)
    }
    function paño(columnas, alto, bajo = 0.9) {
      let t = 0
      for (const [a, c, vanos] of columnas) {
        muro(t, a, bajo, alto)
        let y = bajo
        for (const [y0, y1, hojas] of vanos) {
          if (y0 > y) muro(a, c, y, y0)
          if (hojas) ventana(a, c, y0, y1, hojas, y0 < CORTE)
          y = y1
        }
        muro(a, c, y, alto)
        t = c
      }
      muro(t, L, bajo, alto)
    }
    // Zócalo de piedra gris con juntas encaladas.
    function zocalo(t0, t1) {
      b(junta, t0, t1, -1.2, 0.9, -0.18, 0.05)
      for (let fila = 0; fila < 4; fila++) {
        const y = 0.52 - fila * 0.36
        const n = Math.max(1, Math.round((t1 - t0) / 0.62)),
          a = (t1 - t0) / n
        for (let i = 0; i < n; i++) {
          const x = t0 + a * (i + (fila % 2) * 0.35)
          b(piedra + ((i * 7 + fila * 3) % 4) * 0x050505, x + 0.03, Math.min(t1, x + a - 0.03), y + 0.03, y + 0.33, 0.04, 0.075)
        }
      }
    }
    return { L, b, paño, zocalo }
  }

  // ── Ala de Baptista ──────────────────────────────────────────────────
  caja(0xcbb988, SUR + 0.1, NORTE - CHAFLAN, -1.2, TRASERA, 0.18, FONDO)
  caja(0xcbb988, OCHAVA - 0.2, NORTE - 0.18, -1.2, TRASERA, CHAFLAN + 0.1, FONDO)
  const este = cara([SUR, 0], [OCHAVA, 0])
  este.paño(
    frente.map(([a, b, v]) => [a - SUR, b - SUR, v]),
    ALERO,
  )
  este.zocalo(0, 11.4 - SUR)
  este.zocalo(13.5 - SUR, este.L)
  for (const s of pilastras) {
    este.b(rojoClaro, s - SUR - 0.16, s - SUR + 0.16, 0.9, CORTE, 0, 0.07)
    este.b(cremaClara, s - SUR - 0.16, s - SUR + 0.16, CORTE, 15.6, 0, 0.07)
  }
  // Portón granate con montante de barrotes, peldaño y marquesina.
  const d0 = 11.4 - SUR
  este.b(vidrio, d0, d0 + 2.1, 2.7, 3.35, -0.18, -0.12)
  for (let i = 0; i <= 12; i++) este.b(granate, d0 + i * 0.17, d0 + i * 0.17 + 0.03, 2.7, 3.35, -0.12, -0.08)
  este.b(granate, d0, d0 + 2.1, 0.05, 2.75, -0.18, -0.1)
  for (const h of [0, 1])
    for (const y of [0.25, 0.85, 1.45, 2.05]) este.b(0x5c2a27, d0 + 0.14 + h * 1.03, d0 + 0.93 + h * 1.03, y, y + 0.5, -0.1, -0.06)
  este.b(0x2c1513, d0 + 1.03, d0 + 1.07, 0.05, 2.7, -0.1, -0.05)
  este.b(0x9a958b, d0 - 0.3, d0 + 2.4, -0.9, 0.05, -0.18, 0.45)
  este.b(hormigon, 1.5, 8.3, 5.85, 6.02, 0, 1.55)
  este.b(0x6a655e, 2, 7.8, 5.6, 5.85, 0, 0.75)
  este.b(0x8d8a82, 16.4 - SUR, 16.75 - SUR, 1, 1.75, 0, 0.09)

  // Costado sur, sobre la rampa: ventanucos sueltos y hastial inclinado.
  const sur = cara([SUR, FONDO], [SUR, 0])
  sur.paño(
    [
      [1.4, 2.1, [[13.0 - 0.9, 13.0, 1]]],
      [4.2, 5, [[8.6, 9.5, 1], [11.6, 12.5, 1]]],
      [8, 9.3, [[10, 11.4, 2]]],
    ],
    TRASERA,
    -1.2,
  )
  quad(crema, P(SUR, TRASERA, FONDO), P(SUR, TRASERA, 0), P(SUR, ALERO, 0), P(SUR, TRASERA, FONDO))

  // Ochava y testero de Adolfo Mier.
  const una = (a, b, hojas) => [[a, b, altas(hojas)]]
  const ochava = cara([OCHAVA, 0], [NORTE, CHAFLAN])
  ochava.paño(una(1.15, 2.65, 3), PRETIL)
  ochava.zocalo(0, ochava.L)
  const norte = cara([NORTE, CHAFLAN], [NORTE, FONDO])
  norte.paño([...una(1.3, 2.7, 3), [5.6, 6.9, altas(2).slice(1)]], PRETIL)
  norte.zocalo(0, norte.L)

  // La esquina remata más alta que el alero corrido.
  este.b(crema, 35.4 - SUR, este.L, ALERO, PRETIL, -0.18, 0)
  caja(crema, 35.4, 35.6, TRASERA, PRETIL, 0, FONDO)
  caja(crema, 35.4, NORTE, TRASERA, PRETIL, FONDO - 0.18, FONDO)
  const azotea = PRETIL - 0.35
  quad(0x9c9a94, P(35.4, azotea, 0), P(OCHAVA, azotea, 0), P(NORTE, azotea, CHAFLAN), P(35.4, azotea, CHAFLAN))
  quad(0x9c9a94, P(35.4, azotea, CHAFLAN), P(NORTE, azotea, CHAFLAN), P(NORTE, azotea, FONDO), P(35.4, azotea, FONDO))
  // Faldón único de calamina rojiza, con el alero alto sobre la calle.
  const cae = (ALERO - TRASERA) / FONDO
  const faldon = (c, y, a, b, p0, p1) =>
    quad(c, P(a, y - cae * p0, p0), P(b, y - cae * p0, p0), P(b, y - cae * p1, p1), P(a, y - cae * p1, p1))
  faldon(teja, ALERO + 0.2, SUR - 0.5, 35.4, -0.8, FONDO + 0.5)
  faldon(0x55463e, ALERO + 0.06, SUR - 0.5, 35.4, -0.8, FONDO + 0.5)
  este.b(0x4a3c36, -0.5, 35.4 - SUR, ALERO + 0.22, ALERO + 0.42, 0.74, 0.82)
  for (let s = SUR; s < 35.4; s += 1.1) caja(0x8c4632, s, s + 0.08, ALERO + 0.24, ALERO + 0.46, -0.76, -0.5)

  // ── Ala sur, a lo largo de la rampa ──────────────────────────────────
  const ALA = 9.6,
    fin = 33
  caja(0xcbb988, SUR + 0.1, 15, -1.2, ALA, FONDO, fin)
  const rampa = cara([SUR, fin], [SUR, FONDO])
  rampa.paño(
    [1.6, 5, 8.4, 11.8, 15.2, 18.6].map((t) => [t, t + 1.3, pisos.slice(0, 2).map(([a, b]) => [a, b - 0.5, 2])]),
    ALA,
    -1.2,
  )
  rampa.b(crema, 15, 20.6, 4.3, 8.4, 0, 0.7)
  rampa.b(0x5c4a40, 16, 17.2, 6, 7.1, 0.7, 0.74)
  // Cubiertas a dos aguas: el pabellón norte tiene un faldón blanco.
  const dosAguas = (a, b, y, sube, p0, p1, c0, c1) => {
    const m = (a + b) / 2
    quad(c0, P(a - 0.4, y, p0), P(m, y + sube, p0), P(m, y + sube, p1), P(a - 0.4, y, p1))
    quad(c1, P(m, y + sube, p0), P(b + 0.4, y, p0), P(b + 0.4, y, p1), P(m, y + sube, p1))
    for (const p of [p0 + 0.3, p1 - 0.3]) quad(crema, P(a, y, p), P(b, y, p), P(m, y + sube - 0.05, p), P(a, y, p))
  }
  dosAguas(SUR, 15, ALA, 1.7, FONDO, fin + 0.4, teja, 0xb9b8b2)
  caja(0xd2bf8e, 15, 31, -1.2, 7.2, FONDO, fin)
  dosAguas(15.4, 31, 7.2, 2.6, FONDO, fin + 0.4, 0x9a523a, 0xc4c3be)
  for (const p of [15, 20, 25, 30]) {
    quad(0xa9b0b2, P(16, 7.42, p), P(23, 9.76, p), P(23, 9.76, p + 0.9), P(16, 7.42, p + 0.9))
    quad(0xb4babb, P(23.4, 9.76, p), P(30.6, 7.42, p), P(30.6, 7.42, p + 0.9), P(23.4, 9.76, p + 0.9))
  }

  // Cuerpo bajo rojo que sigue la acera de Adolfo Mier hacia el cerro.
  const bajo = cara([NORTE, FONDO], [33, 30.5])
  bajo.b(rojo, 0, bajo.L, -1.2, 3.5, -2.6, 0)
  bajo.zocalo(0, bajo.L)
  for (const t of [2.4, 7.4, 13]) {
    bajo.b(granate, t, t + 1.6, 1.6, 2.9, 0, 0.05)
    bajo.b(vidrio, t + 0.1, t + 1.5, 1.7, 2.8, 0.05, 0.07)
    bajo.b(granate, t + 0.76, t + 0.84, 1.7, 2.8, 0.06, 0.1)
  }
  bajo.b(granate, 10.2, 11.4, 0, 2.3, 0, 0.06)
  bajo.b(teja, -0.1, bajo.L + 0.3, 3.5, 3.66, -2.8, 0.55)

  // Entrada de la rampa: machón de piedra, tapia hasta la casa amarilla y
  // la reja de tubo, abierta para que se pueda pasar al patio.
  caja(0x8f8579, -0.4, 0.9, -1.2, 3.4, 0, 0.5)
  caja(0xb9a88c, -6.4, -0.4, -1.2, 2.5, 0.05, 0.4)
  caja(rojo, -6.4, -0.4, -1.2, 0.8, 0, 0.05)
  caja(0x8d877c, -6.5, -0.4, 2.5, 2.62, -0.05, 0.5)
  caja(0x8a857b, 6.95, SUR, -1.2, 3.6, -0.05, 0.5)
  const hierro = 0x6b3a30
  for (const y of [0.25, 1.25, 2.25]) caja(hierro, 7.16, 7.22, y, y + 0.06, 0.6, 3.5)
  for (let i = 0; i < 6; i++) caja(hierro, 7.16, 7.22, 0.25, 2.3, 0.6 + i * 0.57, 0.66 + i * 0.57)
  // Letrero del centro de salud, en bandera sobre la esquina.
  caja(0xe4e2d8, 6.1, 7.35, 3.75, 4.55, -0.36, -0.3)
  for (const [y, w] of [[4.3, 1], [4.1, 0.85], [3.9, 0.95]]) caja(0x3f7d5c, 6.2, 6.2 + w, y, y + 0.09, -0.385, -0.36)
}

// Acera de losa con bordillo por Baptista, la ochava y Adolfo Mier. Va en la
// capa que sigue el terreno, a diferencia del edificio, que está nivelado.
export function buildAceraColegio({ box }) {
  const tramo = ([s0, p0], [s1, p1], ancho) => {
    const L = Math.hypot(s1 - s0, p1 - p0),
      es = (s1 - s0) / L,
      ep = (p1 - p0) / L,
      giro = YAW + Math.atan2(ep, es),
      n = Math.ceil(L / 1.6),
      a = L / n
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) * a
      const pon = (c, f, y, d, w = a - 0.02) => {
        const [x, z] = local(s0 + es * t + ep * f, p0 + ep * t - es * f)
        box(c, x, y - 0.3, z, w, 0.6, d, 0, giro)
      }
      pon(i % 2 ? 0xa09c94 : 0xa6a29a, ancho / 2, 0.15, ancho)
      pon(0x8b8780, ancho, 0.17, 0.16, a)
    }
  }
  tramo([6.9, 0], [OCHAVA + 1, 0], 1.9)
  tramo([OCHAVA, 0], [NORTE, CHAFLAN], 1.9)
  tramo([NORTE, CHAFLAN - 1], [NORTE, FONDO + 0.5], 1.9)
  tramo([NORTE, FONDO], [33, 30.5], 1.6)
}
