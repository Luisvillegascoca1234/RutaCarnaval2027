import { ShapeUtils, Vector2 } from 'three'
import { altitude } from '../grade'
import { moverEntero } from '../moverEntero'

// Regimiento de Artillería RA-1 «Mayor General Eliodoro Camacho»:
// planta real según satélite (Bing z19, Esri 21-06-2025) y aéreas de Mapillary
// (19 y 20-07-2025), más frentes y pórtico de Street View (2015-2024).
// Incluye el gran cuadrilátero del Patio de Honor, el edificio de Comando,
// el jardín frontal y el pórtico de Av. La Paz, el patio de talleres y la
// cancha de fútbol al oeste, el barrio militar de viviendas y la cancha de
// la esquina SE, el torreón esquinero y el edificio azul en U sobre Sargento Flores.
const { sin, cos, PI, hypot, atan2, max, min, round, abs } = Math
const lados = [-1, 1]

const ocre = 0xb5884c, crema = 0xdfd3b4, pardo = 0x5c3924, oscuro = 0x26211d
const cal = 0xe4dfd1, ladrillo = 0xa86048, teja = 0x965a52, tejaClara = 0xa2655b
const rojoCmd = 0xc63844, azulU = 0x3f86cc, naranja25 = 0xd96b38
const cemento = 0xc8c2b4, losaPatio = 0x8d8e8a, losaClara = 0xd2ccc0
const cesped = 0x52753d, cespedVivo = 0x3b7c38, arcilla = 0xc47858, tierraClara = 0xc5ad8c

function suelo({ paño }, pts, y, color) {
  const v = pts.map(([a, b]) => new Vector2(a, b))
  for (const t of ShapeUtils.triangulateShape(v, [])) {
    const [a, b, c] = t.map((i) => v[i]), q = (p) => [p.x, y, p.y]
    const giro = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)
    paño(...(giro < 0 ? [q(a), q(b), q(c), q(c)] : [q(a), q(c), q(b), q(b)]), color)
  }
}

const tramos = (pts, hacer) => {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = pts[i], [c, e] = pts[i + 1], L = hypot(c - a, e - b)
    if (L > .05) hacer((a + c) / 2, (b + e) / 2, L, atan2(-(e - b), c - a), [a, b], [c, e])
  }
}

function disco(g, s, y, d, r, giro, color, n = 10) {
  const p = (i) => { const a = i * 2 * PI / n; return [s + r * cos(a) * cos(giro), y + r * sin(a), d - r * cos(a) * sin(giro)] }
  for (let i = 1; i < n - 1; i++) g.paño(p(0), p(i), p(i + 1), p(i + 1), color)
}

// Camuflaje de cuatro tintas más fino y orgánico, con zócalo negro en la base.
export function camuflajeFino({ paño }, a, b, y0, y1, semilla = 0, { zocalo = .36, turquesa = false } = {}) {
  const L = hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]]
  const punto = (s, y, k) => [a[0] + u[0] * s + n[0] * k, y, a[1] + u[1] * s + n[1] * k]
  const yIni = min(y1, y0 + zocalo)
  if (zocalo > 0 && yIni > y0 + .02) {
    paño(punto(0, y0, .016), punto(L, y0, .016), punto(L, yIni, .016), punto(0, yIni, .016), oscuro)
  }
  const c1 = turquesa ? 0x2f8a7c : pardo, c2 = turquesa ? 0x6d6a5c : crema
  for (let y = yIni + .18, j = 0; y < y1; y += .38, j++) {
    for (let q = .15 + (j * .31) % .55, i = 0; q < L; q += .56, i++) {
      const e = (m) => abs(sin(i * 15.7 + j * 83.1 + m * 41.3 + semilla) * 437.5) % 1, t = e(0)
      if (t > .68) continue
      const c = t < .22 ? oscuro : t < .44 ? c1 : c2
      const off = .012 + (t < .22 ? .005 : t < .44 ? .003 : .001)
      const P = (v, w) => punto(min(L, max(0, q + v)), min(y1, max(yIni, y + w)), off)
      const izq = P(-.26 - .26 * e(1), .08 * e(7) - .04), der = P(.26 + .26 * e(2), .08 * e(8) - .04)
      const m0 = P(-.14, -.12 - .16 * e(3)), m1 = P(.16, -.12 - .18 * e(4))
      const n0 = P(-.16, .12 + .18 * e(5)), n1 = P(.14, .12 + .16 * e(6))
      paño(izq, m0, m1, der, c); paño(izq, der, n1, n0, c)
    }
  }
}

function garitaCamuflada(g, s, d, l, f, y1, semilla, filosNaranja = true) {
  g.caja(s, y1 / 2, d, l, y1, f, ocre)
  const a = s - l / 2, b = s + l / 2, c = d - f / 2, e = d + f / 2
  ;[[[b, c], [a, c]], [[a, e], [b, e]], [[b, e], [b, c]], [[a, c], [a, e]]].forEach(([p, q], i) => camuflajeFino(g, p, q, 0, y1, semilla + i * 3))
  if (filosNaranja) {
    for (const u of [a, b]) for (const v of [c, e]) g.caja(u, y1 / 2, v, .09, y1, .09, 0xc8622a)
  }
}

function cotasBloque(x, z, giro, L, W) {
  const pt = (s, d) => altitude(x + s * cos(giro) - d * sin(giro), z + s * sin(giro) + d * cos(giro))
  const e = [pt(-L / 2, -W / 2), pt(L / 2, -W / 2), pt(-L / 2, W / 2), pt(L / 2, W / 2), pt(0, 0)]
  return { y0: max(...e) - .3, base: min(...e) - .6 }
}

// Pabellón o vivienda a dos o cuatro aguas nivelado sobre el terreno.
function bloque(conjunto, x, z, giro, L, W, h, muro, techo, { forma = 'dos', sube = W * .2, galeria = 0, ventanas = true, clara, cota = true } = {}) {
  const { y0, base } = cota ? cotasBloque(x, z, giro, L, W) : { y0: 0, base: 0 }
  const y = y0 + h, c2 = clara ?? (techo - 0x070606)
  conjunto(x, z, giro, () => (g) => {
    const { caja, paño } = g
    caja(0, (base + y) / 2, 0, L, y - base, W, muro)
    const a = L / 2 + .4, b = W / 2 + .45, t = y + sube
    if (forma === 'cuatro') {
      const largo = L >= W, m = largo ? L / 2 - W / 2 : 0, n = largo ? 0 : W / 2 - L / 2
      paño([-a, y, b], [a, y, b], [m, t, n], [-m, t, n], techo)
      paño([a, y, -b], [-a, y, -b], [-m, t, -n], [m, t, -n], c2)
      paño([a, y, b], [a, y, -b], [m, t, -n], [m, t, n], c2)
      paño([-a, y, -b], [-a, y, b], [-m, t, n], [-m, t, -n], techo)
    } else {
      paño([-a, y - .06, b], [a, y - .06, b], [a, t, 0], [-a, t, 0], techo)
      paño([a, y - .06, -b], [-a, y - .06, -b], [-a, t, 0], [a, t, 0], c2)
      for (const k of lados) paño([k * L / 2, y, -W / 2], [k * L / 2, y, W / 2], [k * L / 2, t - .08, 0], [k * L / 2, t - .08, 0], muro)
    }
    if (ventanas) {
      const n = max(2, round(L / 4.2))
      for (const k of lados) for (let j = 0; j < n; j++) {
        const s = -L / 2 + (j + .5) * L / n
        caja(s, y0 + h * .55, k * (W / 2 + .03), 1.45, 1.15, .05, 0x3f4345)
        caja(s, y0 + h * .55 - .62, k * (W / 2 + .06), 1.6, .08, .12, 0xd8d2c4)
      }
    }
    if (galeria) {
      const gg = galeria * (W / 2 + 1.8)
      paño([-L / 2, y - .15, galeria * W / 2], [L / 2, y - .15, galeria * W / 2], [L / 2, y - .65, gg], [-L / 2, y - .65, gg], techo)
      for (let s = -L / 2 + 1.5; s <= L / 2 - 1; s += 3.6) caja(s, (base + y - .7) / 2, gg - galeria * .2, .22, y - .7 - base, .22, 0xd9d2c2)
    }
  }, cota ? { cotaAbsoluta: true } : { entero: true })
}

// ============================================================================
// 1. GRAN CUADRILÁTERO, PATIO DE HONOR, COMANDO, PÓRTICO Y JARDÍN (sector norte)
// ============================================================================
function cuadrilateroYComando(conjunto) {
  const G = -.101 // inclinación E-O real de la trama del regimiento

  // 1a) Suelos del Patio de Honor (losa gris con líneas de formación, emblema y
  //     rótulo «R.A. 1 CAMACHO»), jardineras perimetrales y arboleda del claustro.
  conjunto(-862, -482, G, (bloqueo, plantar) => {
    for (const [s, d, h, f] of [
      [33, -24, 12, 'pine'], [35, -14, 13, 'copa'], [34, -4, 12.5, 'copa'], [33, 8, 12, 'pine'], [34, 19, 11, 'copa'], [31, 30, 10, 'copa'],
      [-35, -36, 11, 'copa'], [-34, -18, 12, 'pine'], [-34, 6, 11, 'copa'], [-25, 22, 10, 'copa'],
      [-18, -46, 10, 'copa'], [2, -47, 11, 'copa'], [18, -46, 11, 'pine'],
      [-10, 44, 9.5, 'copa'], [14, 43, 10, 'copa'], [28, 42, 9, 'copa'],
    ]) plantar(s, d, h, f)
    return (g) => {
      const { paño, caja } = g
      // Pavimento claro del claustro en 4 cuadrantes para seguir el relieve suave.
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const x0 = sx < 0 ? -44 : 0, x1 = sx < 0 ? 0 : 44, z0 = sz < 0 ? -55 : 0, z1 = sz < 0 ? 0 : 55
        paño([x0, .145, z0], [x1, .145, z0], [x1, .145, z1], [x0, .145, z1], cemento)
      }
      // Losa central del Patio de Honor (hormigón gris oscuro, 52 × 50 m).
      for (let ix = 0; ix < 2; ix++) for (let iz = 0; iz < 2; iz++) {
        const x0 = -24 + ix * 26, x1 = x0 + 26, z0 = -25 + iz * 25, z1 = z0 + 25
        paño([x0, .165, z0], [x1, .165, z0], [x1, .165, z1], [x0, .165, z1], losaPatio)
      }
      // Borde blanco y cuadrícula de formación sobre la losa.
      for (const x of [-24, -11, 2, 15, 28]) paño([x - .12, .175, -25], [x + .12, .175, -25], [x + .12, .175, 25], [x - .12, .175, 25], 0xdcdad2)
      for (const z of [-25, -12.5, 0, 12.5, 25]) paño([-24, .175, z - .12], [28, .175, z - .12], [28, .175, z + .12], [-24, .175, z + .12], 0xdcdad2)
      // Emblema central blanco y dorado pintado en el piso del Patio de Honor (Mapillary 19-07-2025).
      const cx = 2, cz = 0
      for (let i = 0; i < 14; i++) {
        const a0 = i * 2 * PI / 14, a1 = (i + 1) * 2 * PI / 14
        paño([cx, .18, cz], [cx + 4.4 * cos(a0), .18, cz + 4.4 * sin(a0)], [cx + 4.4 * cos(a1), .18, cz + 4.4 * sin(a1)], [cx, .18, cz], 0xe8e6dc)
        paño([cx, .184, cz], [cx + 3.4 * cos(a0), .184, cz + 3.4 * sin(a0)], [cx + 3.4 * cos(a1), .184, cz + 3.4 * sin(a1)], [cx, .184, cz], 0x7a7c78)
      }
      caja(cx, .188, cz, 5.4, .02, .55, 0xe0c038, .6)
      caja(cx, .188, cz, 5.4, .02, .55, 0xe0c038, -.6)
      // Parterres verdes al norte, sur y oeste de la losa.
      for (const [x, z, l, f] of [[-12, 39, 36, 7], [20, 39, 18, 7], [-12, -42, 34, 7], [20, -42, 18, 7], [-32, 22, 9, 14], [-32, -22, 9, 14]]) {
        paño([x - l / 2, .17, z - f / 2], [x + l / 2, .17, z - f / 2], [x + l / 2, .17, z + f / 2], [x - l / 2, .17, z + f / 2], cesped)
        caja(x, .24, z - f / 2, l, .16, .24, 0xd8d2c4); caja(x, .24, z + f / 2, l, .16, .24, 0xd8d2c4)
      }
    }
  }, {
    entero: true,
    inscripciones: (escribir) => {
      // Letrero pintado en el piso del Patio de Honor (leído en Mapillary 19-07-2025).
      escribir('R.A. 1 CAMACHO', 12, 1.35, 0xeeeae0, (u, v) => [12.5 + v, .195, -u])
    },
  })

  // 1b) Palco / tribuna techada de honor y 3 mástiles con banderas al borde oeste del Patio de Honor.
  {
    const px = -891.5, pz = -484.5
    const { y0, base } = cotasBloque(px, pz, G, 7, 20)
    conjunto(px, pz, G, () => (g) => {
      const { caja, paño, tubo } = g
      // Plataforma elevada con escalinata hacia el patio (+x).
      caja(0, (base + y0 + 1.1) / 2, 0, 6.2, y0 + 1.1 - base, 19.5, 0xd6d1c4)
      for (let i = 0; i < 4; i++) caja(3.4 + i * .4, (base + y0 + 1.0 - i * .22) / 2, 0, .44, y0 + 1.0 - i * .22 - base, 8, 0xc8c3b6)
      // Muro de fondo, pilares blancos y cubierta inclinada oscura/teja.
      caja(-2.6, y0 + 2.8, 0, .45, 3.5, 19, crema)
      for (let z = -8.5; z <= 8.5; z += 4.25) caja(2.6, y0 + 2.7, z, .28, 3.3, .28, 0xeae6dc)
      paño([-3.2, y0 + 4.3, -10], [-3.2, y0 + 4.3, 10], [3.4, y0 + 4.85, 10], [3.4, y0 + 4.85, -10], 0x524c48)
      // Tres mástiles altos frente a la tribuna (tricolor boliviana al centro).
      for (const [dz, hM, cols] of [[0, 12.5, [0xc42a2e, 0xe8bc28, 0x1d7c46]], [-5.5, 10.5, [0xc42a2e, 0xc42a2e, 0xc42a2e]], [5.5, 10.5, [0xc85428, 0x26221e, 0xc85428]]]) {
        tubo(5.4, y0 + hM / 2, dz, .065, hM, 0xe8e8e2)
        caja(5.4, y0 + .4, dz, .9, .8, .9, 0xd8d4c8)
        for (let k = 0; k < 3; k++) caja(6.45, y0 + hM - .4 - k * .36, dz, 2.0, .35, .04, cols[k])
      }
    }, { cotaAbsoluta: true })
  }

  // 1c) Pabellones corridos en claustro con cubierta de TEJA NARANJA/ROJA (alas sur, oeste, norte y tramos del este).
  bloque(conjunto, -858, -419, G, 98, 9.2, 4.2, cal, teja, { clara: tejaClara, galeria: -1 })           // Ala Sur del claustro
  bloque(conjunto, -868, -544, G, 98, 9.2, 4.2, cal, teja, { clara: tejaClara, galeria: 1 })            // Ala Norte del claustro
  bloque(conjunto, -912, -482, PI / 2 + G, 124, 9.4, 4.2, cal, teja, { clara: tejaClara, galeria: -1 }) // Ala Oeste del claustro
  bloque(conjunto, -809, -441, PI / 2 + G, 38, 8.6, 4.2, ocre, teja, { clara: tejaClara, galeria: 1 })  // Ala Este tramo sur
  bloque(conjunto, -818, -534, PI / 2 + G, 24, 8.6, 4.2, ocre, teja, { clara: tejaClara, galeria: 1 })  // Ala Este tramo norte

  // 1d) EDIFICIO DE COMANDO (ala este frente al pórtico y jardín, 2 plantas camufladas,
  //     cubierta roja carmesí de Mapillary 2025, 3 cuerpos almenados y arco central con escudo).
  {
    const [cx, cz] = moverEntero(-814.2, -492, PI / 2 + G)
    const L = 62, W = 9.2, h = 6.8, e = -W / 2
    const { y0, base } = cotasBloque(cx, cz, PI / 2 + G, L, W)
    conjunto(cx, cz, PI / 2 + G, () => (g) => {
      const { caja, paño } = g
      caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, ocre)
      camuflajeFino(g, [L / 2, e], [-L / 2, e], y0, y0 + h, 2)
      // Cubierta a cuatro aguas de calamina ROJO CARMESÍ (Mapillary 19-07-2025).
      for (const k of lados) paño([-L / 2 - .35, y0 + h, k * (W / 2 + .45)], [L / 2 + .35, y0 + h, k * (W / 2 + .45)], [L / 2 - 4, y0 + h + 2.1, 0], [-L / 2 + 4, y0 + h + 2.1, 0], k > 0 ? rojoCmd : 0xb32f3a)
      for (const k of lados) paño([k * (L / 2 + .35), y0 + h, -W / 2 - .45], [k * (L / 2 + .35), y0 + h, W / 2 + .45], [k * (L / 2 - 4), y0 + h + 2.1, 0], [k * (L / 2 - 4), y0 + h + 2.1, 0], 0xb8333e)
      // Ventanas con carpintería clara en las dos plantas (ambas caras: jardín y patio de honor).
      for (const y of [y0 + 1.85, y0 + 4.85]) for (let s = -27; s <= 27; s += 3.5) if (abs(s) > 5.2) {
        for (const k of lados) {
          caja(s, y, k * (W / 2 + .04), 1.4, 1.55, .08, 0xd8dad2)
          caja(s, y, k * (W / 2 + .07), 1.15, 1.32, .06, 0x32393e)
        }
      }
      // Tres cuerpos salientes almenados hacia el jardín de Av. La Paz (central más alto).
      for (const s of [-25, 0, 25]) {
        const a = s ? 5.4 : 9.2, b = s ? 7.8 : 8.8
        caja(s, (base + y0 + b) / 2, e - .65, a, y0 + b - base, 1.7, ocre)
        camuflajeFino(g, [s + a / 2, e - 1.5], [s - a / 2, e - 1.5], y0, y0 + b - 1.2, s + 5)
        caja(s, y0 + b - .55, e - .65, a + .35, 1.05, 1.95, 0xc8c7bd)
        for (let q = -a / 2 + .35; q < a / 2; q += .95) caja(s + q, y0 + b + .24, e - 1.42, .52, .5, .42, 0xc8c7bd)
      }
      // Portada central del Comando: arco/vano de ingreso hacia el Patio de Honor y gran ventanal superior.
      caja(0, y0 + 1.7, e - 1.52, 3.2, 3.4, .12, 0x1e1d1c)
      caja(0, y0 + 3.55, e - 1.55, 3.8, .65, .14, 0xc04a2c)
      caja(0, y0 + 5.3, e - 1.54, 3.8, 1.7, .12, 0xd8dad2)
      caja(0, y0 + 5.3, e - 1.58, 3.4, 1.45, .08, 0x363e44)
    }, {
      cotaAbsoluta: true,
      cercano: (g) => {
        // Escudo dorado/rojo sobre la entrada y parteluces de los ventanales centrales.
        disco(g, 0, y0 + 3.55, e - 1.64, .46, 0, 0xdcb432, 12)
        disco(g, 0, y0 + 3.55, e - 1.66, .28, 0, 0xb82e2a, 12)
        for (const s of [-1.1, 0, 1.1]) g.caja(s, y0 + 5.3, e - 1.62, .07, 1.45, .04, 0xd8dad2)
        // Galería trasera hacia el Patio de Honor.
        for (let s = -28; s <= 28; s += 4) g.caja(s, y0 + 1.8, W / 2 + 1.4, .22, 3.6, .22, 0xdad4c6)
        g.caja(0, y0 + 3.65, W / 2 + .75, L, .24, 1.7, 0xc8c2b4)
      },
    })
  }

  // 1e) PÓRTICO RA-1 «MY. GRAL. ELIODORO CAMACHO» sobre Av. La Paz (fiel a sv_cuartel_portico.jpg).
  conjunto(...moverEntero(-786.6, -495.9, PI / 2, -4.5), () => (g) => {
    const { caja, tubo, viga, paño } = g
    for (const k of lados) {
      // Torres principales almenadas con camuflaje fino y filos naranjas.
      garitaCamuflada(g, k * 4.7, 0, 2.1, 2.3, 6.5, k)
      for (const a of [-.75, 0, .75]) for (const b of [-.85, .85]) {
        caja(k * 4.7 + a, 6.72, b, .48, .48, .48, a ? ocre : pardo)
        caja(k * 4.7 + a, 6.98, b, .52, .06, .52, 0xc8582c)
      }
      // Garitas delanteras con vitrina acristalada de madera y cañones decorativos encima.
      garitaCamuflada(g, k * 4.9, -2.55, 2.25, 1.95, 2.65, k + 7)
      caja(k * 4.9, 1.62, -3.54, 1.12, 1.24, .06, 0x6c4c34)
      caja(k * 4.9, 1.62, -3.57, .94, 1.06, .04, 0xd8d5cc)
      caja(k * 4.9, 1.62, -3.59, .86, .98, .02, 0x7a8a92)
      caja(k * 4.9, 2.7, -2.55, 2.45, .14, 2.15, 0x42362a)
      // Muros escalonados laterales con filos naranjas enlazando a la verja.
      garitaCamuflada(g, k * 7.2, -1.6, 2.4, .65, 3.3, k + 15)
      caja(k * 7.5, 3.55, -1.6, .85, .45, .85, ocre)
      // Cañón decorativo con ruedas negras de banda blanca, escudo, recuperador y tubo camuflado (~20°).
      for (const j of lados) {
        disco(g, k * 4.9 + j * .8, 3.42, -2.55, .64, PI / 2, 0x1e1d1c, 12)
        disco(g, k * 4.9 + j * .81, 3.42, -2.55, .36, PI / 2, 0xeae6dc, 12)
        disco(g, k * 4.9 + j * .82, 3.42, -2.55, .20, PI / 2, 0x62503c, 10)
      }
      viga([k * 4.9, 3.35, -1.55], [k * 4.9, 4.18, -4.65], .20, 0x8d6c3e)
      viga([k * 4.9, 3.16, -1.65], [k * 4.9, 3.72, -3.65], .13, 0x5c4a32)
      caja(k * 4.9, 3.45, -2.45, 1.48, .58, .85, pardo)
      caja(k * 4.9, 3.55, -2.95, 1.35, .72, .08, 0x7c623a)
      // Rejas negras abatibles en el vano del pórtico.
      caja(k * 3.4, 1.4, .25, .12, 2.7, 2.0, 0x22201e)
    }
    // Gran viga/dintel naranja con doble marco negro y escudos de cañones cruzados.
    caja(0, 5.55, 0, 7.6, 1.65, .52, 0x24201e)
    caja(0, 5.55, -.28, 7.36, 1.44, .04, 0xd45a30)
    for (const k of lados) {
      disco(g, k * 3.05, 5.55, -.32, .48, 0, 0x1f1c1a, 14)
      disco(g, k * 3.05, 5.55, -.335, .40, 0, 0xb84828, 14)
      disco(g, k * 3.05, 5.55, -.345, .34, 0, 0x1f1c1a, 14)
    }
    // Calzada de entrada pavimentada gris + paso de cebra blanco + flecha + muretes con pilares.
    caja(0, .14, 17, 6.8, .06, 34, 0x9b9992)
    for (const s of [-2.4, -1.2, 0, 1.2, 2.4]) paño([s - .35, .18, 29.5], [s + .35, .18, 29.5], [s + .35, .18, 32.5], [s - .35, .18, 32.5], 0xeae8e0)
    paño([-.55, .18, 4.5], [.55, .18, 4.5], [.55, .18, 8.5], [-.55, .18, 8.5], 0xe4e2da)
    for (const k of lados) {
      caja(k * 3.6, .42, 17, .32, .82, 32, 0xcfc7b4)
      for (let d = 3; d < 32; d += 3.8) {
        caja(k * 3.6, .8, d, .58, 1.55, .58, ocre)
        caja(k * 3.6, 1.62, d, .74, .12, .74, 0xc8582c)
      }
    }
    // Barrera roja-blanca de control junto a la guardia.
    tubo(-1.4, .85, 4.4, .05, 1.5, 0xc84028)
    caja(0, 1.15, 4.4, 2.4, .22, .08, 0xd85a30)
  }, {
    entero: true,
    inscripciones: (escribir) => {
      escribir('RA-1 "MY. GRAL."', 4.3, .44, 0x1c1816, (u, v) => [-u, 5.88 + v, -.35])
      escribir('ELIODORO CAMACHO', 4.8, .44, 0x1c1816, (u, v) => [-u, 5.24 + v, -.35])
    },
    cercano: ({ caja, tubo, viga }) => {
      // Farolitos sobre las pilastras laterales y cadena entre los pilares del acceso.
      for (const k of lados) {
        tubo(k * 7.5, 4.05, -1.6, .06, .5, 0x262422)
        caja(k * 7.5, 4.35, -1.6, .34, .34, .34, 0xdce0d8)
        for (let d = 3; d < 28; d += 3.8) viga([k * 3.6, 1.1, d], [k * 3.6, 1.1, d + 3.8], .03, 0x262422)
        // Cañones cruzados dorados en los escudos del dintel.
        viga([k * 3.05 - .22, 5.4, -.355], [k * 3.05 + .22, 5.7, -.355], .04, 0xdca834)
        viga([k * 3.05 + .22, 5.4, -.355], [k * 3.05 - .22, 5.7, -.355], .04, 0xdca834)
      }
    },
  })

  // 1f) JARDÍN FRONTAL DEL REGIMIENTO (entre la verja de Av. La Paz y el ala este/Comando):
  //     senderos geométricos rosados/grises con bordes pintados, emblema amarillo de
  //     cañones cruzados sobre césped (Mapillary 19-07-2025), fuente, busto y arboleda.
  conjunto(-790, -445, PI / 2 + G, (bloqueo, plantar) => {
    for (const [s, d, h, f] of [
      [-38, -8, 11, 'pine'], [-31, 4, 12, 'pine'], [-22, -7, 10, 'copa'], [-14, 6, 11.5, 'pine'],
      [8, -8, 11, 'pine'], [15, 5, 12, 'pine'], [24, -7, 10, 'pine'], [32, 4, 11, 'copa'],
      [40, -6, 10, 'pine'], [-42, 7, 10, 'copa'], [38, 8, 9.5, 'pine'],
    ]) plantar(s, d, h, f)
    return (g) => {
      const { paño, caja, globo } = g
      // Base ajardinada con senderos geométricos rosados/claros (s = N->S, d = E->O).
      paño([-45, .15, -13], [45, .15, -13], [45, .15, 13], [-45, .15, 13], 0x5f7d42)
      // Senderos longitudinales y diagonales con bordillo pintado de ladrillo/blanco.
      for (const [a, b, c, e] of [
        [-43, -4, 43, -4], [-43, 5, 43, 5], [-35, -10, -20, 9], [-20, -10, -5, 9],
        [5, -10, 20, 9], [20, -10, 35, 9], [-4, -12, -4, 12], [6, -12, 6, 12],
      ]) {
        tramos([[a, b], [c, e]], (s, d, L, giro) => {
          caja(s, .17, d, L, .05, 1.9, 0xcfb2a2, giro)
          caja(s, .2, d, L, .1, 2.15, 0xb85238, giro)
          caja(s, .205, d, L, .11, 1.85, 0xd8c6b8, giro)
        })
      }
      // Plazoleta central del emblema de cañones cruzados amarillos (z ~ -448, x ~ -790, Mapillary 2025!).
      paño([-8, .18, -7], [8, .18, -7], [8, .18, 7], [-8, .18, 7], 0x3b6e35)
      caja(0, .21, 0, 8.4, .06, 1.25, 0xe8c434, .58)
      caja(0, .21, 0, 8.4, .06, 1.25, 0xe8c434, -.58)
      caja(0, .23, 0, 2.2, .08, 2.2, 0xd8a828)
      // Fuente redonda al sur y busto al norte.
      caja(24, .55, 2, 3.6, .9, 3.6, 0xcfc7b4); caja(24, 1.05, 2, .9, 1.5, .9, 0xdad4c6)
      caja(-24, 1.0, 2, 1.1, 2.0, 1.1, 0x86847c); globo(-24, 2.35, 2, .32, 0x4f493e, .42)
    }
  }, {
    entero: true,
    cercano: ({ caja, tubo, globo, verde }) => {
      // Bancos, farolas bajas y arbustos recortados en el jardín frontal.
      for (const s of [-32, -16, 16, 32]) {
        caja(s, .45, -2.4, 1.7, .08, .48, 0x6b4032)
        caja(s, .76, -2.18, 1.7, .32, .06, 0x6b4032)
        caja(s, .22, -2.4, 1.3, .44, .32, 0x2c2e30)
        tubo(s + 4, 1.55, -5.2, .05, 3.1, 0x2b2d2e)
        globo(s + 4, 3.22, -5.2, .22, 0xe8ece6)
      }
      for (const [s, d] of [[-7, -5.8], [7, -5.8], [-7, 5.8], [7, 5.8]]) verde.recortado(s, .08, d, [.58, .95, .56], { giro: s })
    },
  })

  // 1g) Cancha de arcilla/tierra roja al norte del pórtico (x -806..-785, z -536..-504).
  conjunto(-796, -520, PI / 2 + G, () => ({ paño, caja }) => {
    paño([-16, .155, -10.5], [16, .155, -10.5], [16, .155, 10.5], [-16, .155, 10.5], arcilla)
    for (const k of lados) {
      paño([-14, .165, k * 8.5 - .1], [14, .165, k * 8.5 - .1], [14, .165, k * 8.5 + .1], [-14, .165, k * 8.5 + .1], 0xeae8e0)
      caja(k * 13.8, 1.1, 0, .1, 2.2, 3.2, 0xeae8e0)
    }
  }, { entero: true })
}

// ============================================================================
// 2. PATIO DE SERVICIOS, TALLERES Y CANCHA DE FÚTBOL (sector noroeste)
// ============================================================================
function serviciosYFutbol(conjunto) {
  const G = -.101
  // Gran galpón de talleres con cubierta metálica a franjas celeste/blanco (Mapillary/Bing).
  {
    const cx = -952, cz = -494, L = 38, W = 24, h = 4.6
    const { y0, base } = cotasBloque(cx, cz, G, L, W)
    conjunto(cx, cz, G, () => (g) => {
      g.caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, 0xc8c5bc)
      const t = y0 + h + 2.6
      for (let i = 0; i < 6; i++) {
        const x0 = -L / 2 + i * L / 6, x1 = x0 + L / 6, col = i % 2 ? 0x9ab8c4 : 0xd2dad8
        g.paño([x0, y0 + h, W / 2 + .4], [x1, y0 + h, W / 2 + .4], [x1, t, 0], [x0, t, 0], col)
        g.paño([x1, y0 + h, -W / 2 - .4], [x0, y0 + h, -W / 2 - .4], [x0, t, 0], [x1, t, 0], col - 0x080808)
      }
      for (const k of lados) g.paño([k * L / 2, y0 + h, -W / 2], [k * L / 2, y0 + h, W / 2], [k * L / 2, t, 0], [k * L / 2, t, 0], 0xc8c5bc)
    }, { cotaAbsoluta: true })
  }
  // Galpones largos perimetrales de talleres (calamina gris y oxidada).
  bloque(conjunto, -979, -496, PI / 2 + G, 60, 11, 3.8, 0xb8b2a6, 0x826c62, { ventanas: false })
  bloque(conjunto, -974, -438, PI / 2 + G, 54, 10, 3.6, 0xc2bcb0, 0x7b6358, { ventanas: false })
  bloque(conjunto, -945, -408, G, 66, 8.5, 3.8, 0xc8c2b4, 0x8b4a3e, { ventanas: false })
  bloque(conjunto, -954, -536, G, 64, 9.5, 3.8, 0xbcb5a8, 0x725d54, { ventanas: false })

  // Cancha de futsal/básquet de hormigón claro en el patio de servicios.
  conjunto(-943, -446, G, () => ({ paño, caja }) => {
    paño([-11, .16, -16], [11, .16, -16], [11, .16, 16], [-11, .16, 16], losaClara)
    for (const k of lados) {
      paño([-9.5, .17, k * 14 - .12], [9.5, .17, k * 14 - .12], [9.5, .17, k * 14 + .12], [-9.5, .17, k * 14 + .12], 0xf0eee8)
      paño([k * 9.5 - .12, .17, -14], [k * 9.5 + .12, .17, -14], [k * 9.5 + .12, .17, 14], [k * 9.5 - .12, .17, 14], 0xf0eee8)
      caja(0, 1.1, k * 13.8, 3.0, 2.2, .12, 0xeae8e0)
    }
    paño([-9.5, .17, -.1], [9.5, .17, -.1], [9.5, .17, .1], [-9.5, .17, .1], 0xf0eee8)
  }, { entero: true })

  // GRAN CANCHA DE FÚTBOL DE CÉSPED VERDE CON LÍNEAS BLANCAS + PISTA ATLÉTICA ROJA AL NORTE.
  conjunto(-1038, -456, G, (bloqueo, plantar) => {
    for (const [s, d, h] of [[29, -34, 11], [30, -12, 12], [29, 10, 11], [28, 32, 10]]) plantar(s, d, h, 'pine')
    return ({ paño, caja }) => {
      // Franjas alternadas de césped verde (5 franjas N-S dentro del bloque oeste sin invadir linderos).
      for (let i = 0; i < 5; i++) {
        const z0 = -45 + i * 18, z1 = z0 + 18, col = i % 2 ? 0x357434 : cespedVivo
        paño([-26, .165, z0], [26, .165, z0], [26, .165, z1], [-26, .165, z1], col)
      }
      // Líneas reglamentarias blancas: perímetro, medio campo, áreas y círculo central.
      const lin = (x0, z0, x1, z1) => paño([x0, .18, z0], [x1, .18, z0], [x1, .18, z1], [x0, .18, z1], 0xf0f0e8)
      lin(-24, -42.5, 24, -42.1); lin(-24, 42.1, 24, 42.5); lin(-24, -.2, 24, .2)
      lin(-24, -42.5, -23.6, 42.5); lin(23.6, -42.5, 24, 42.5)
      for (const k of lados) {
        lin(-13, k * 31, 13, k * 31 + .35)
        lin(-13, k * 31, -12.65, k * 42.5); lin(12.65, k * 31, 13, k * 42.5)
        lin(-6, k * 38, 6, k * 38 + .35)
        // Arcos de fútbol blancos.
        caja(0, 2.45, k * 42.6, 7.0, .14, .14, 0xf2f2ec)
        for (const u of [-3.5, 3.5]) caja(u, 1.25, k * 42.6, .14, 2.5, .14, 0xf2f2ec)
      }
      // Círculo central aproximado con 16 segmentos.
      for (let i = 0; i < 16; i++) {
        const a0 = i * 2 * PI / 16, a1 = (i + 1) * 2 * PI / 16
        caja(7.6 * cos((a0 + a1) / 2), .185, 7.6 * sin((a0 + a1) / 2), 3.1, .03, .30, 0xf0f0e8, -(a0 + a1) / 2 + PI / 2)
      }
      // Tramo de pista atlética de arcilla roja al norte de la cancha.
      paño([-27, .16, -62], [25, .16, -62], [25, .16, -49], [-27, .16, -49], 0xc97b58)
      paño([-18, .168, -62], [16, .168, -62], [16, .168, -53], [-18, .168, -53], 0xcab998)
    }
  }, { entero: true })
}

// ============================================================================
// 3. MANZANA SUR-ESTE: BARRIO MILITAR (VIVIENDAS), CAMINOS, CANCHA Y TORREÓN
// ============================================================================
function barrioMilitarSurEste(conjunto) {
  const G = -.101
  // 3a) Red de calles interiores pavimentadas claras, jardines de viviendas,
  //     cancha verde suroeste y arboleda real (satélite + Mapillary 19-07-2025).
  conjunto(-814, -320, 0, (bloqueo, plantar) => {
    for (const [x, z, h, f] of [
      [-858, -384, 11, 'copa'], [-844, -385, 12, 'pine'], [-828, -386, 11, 'copa'], [-805, -388, 12, 'copa'], [-792, -386, 11, 'pine'],
      [-858, -356, 11, 'copa'], [-839, -357, 10, 'copa'], [-821, -355, 11.5, 'pine'], [-801, -358, 11, 'copa'],
      [-855, -335, 12, 'copa'], [-837, -334, 10.5, 'copa'], [-802, -334, 12, 'pine'], [-784, -330, 10, 'copa'],
      [-845, -315, 11, 'copa'], [-824, -316, 12, 'copa'], [-799, -312, 11.5, 'pine'], [-786, -305, 10.5, 'copa'],
      [-837, -281, 11, 'copa'], [-818, -280, 10.5, 'copa'], [-799, -282, 12, 'pine'], [-794, -264, 11, 'copa'],
      [-842, -258, 10, 'copa'], [-819, -260, 11, 'pine'], [-804, -257, 10, 'copa'],
    ]) plantar(x + 814, z + 320, h, f)
    return (g) => {
      const p = (x, z) => [x + 814, z + 320], P = (pts) => pts.map((q) => p(...q))
      // Calle interior norte E-O (conecta el sector viviendas con el pórtico y el oeste).
      suelo(g, P([[-868, -395], [-774, -385], [-774, -377], [-868, -387]]), .155, cemento)
      // Avenida interior N-S entre viviendas frente a La Paz y los chalets interiores.
      suelo(g, P([[-798, -386], [-787, -385], [-782, -290], [-795, -290]]), .155, cemento)
      // Senderos transversales entre filas de viviendas y plazoleta central.
      suelo(g, P([[-862, -359], [-794, -353], [-794, -349], [-862, -355]]), .155, cemento)
      suelo(g, P([[-862, -316], [-790, -310], [-790, -303], [-862, -309]]), .155, cemento)
      suelo(g, P([[-842, -285], [-792, -281], [-792, -277], [-842, -281]]), .155, cemento)
      // Jardines verdes en las manzanitas de viviendas y cancha/pradera SO.
      suelo(g, P([[-862, -380], [-799, -374], [-799, -318], [-862, -323]]), .148, 0x7e8a5c)
      suelo(g, P([[-840, -302], [-797, -298], [-797, -254], [-840, -258]]), .148, 0x7a8858)
      // Explanada verde-tierra de la esquina SO (Sargento Flores oeste de esta manzana).
      suelo(g, P([[-864, -305], [-840, -303], [-839, -254], [-860, -254]]), .152, 0x898c5c)
    }
  }, { entero: true })

  // 3b) Viviendas funcionales / chalets pareados de cubierta oscura (satélite Bing + Mapillary 2025).
  const techoCasa = 0x5c463c, techoCasa2 = 0x6c4c3f, muroCasa = 0xe2dac8
  for (const [x, z, L, W] of [
    [-814, -365, 13.5, 9.6], [-833, -367, 13.5, 9.6], [-852, -369, 13, 9.2],
    [-812, -342, 13.5, 9.6], [-831, -344, 13.5, 9.6], [-851, -346, 13, 9.2],
    [-813, -324, 14, 8.8], [-834, -326, 14, 8.8],
    [-812, -291, 13, 9.2], [-831, -293, 13, 9.2],
    [-810, -270, 13, 9.2], [-829, -272, 13, 9.2],
  ]) {
    bloque(conjunto, x, z, G, L, W, 3.6, muroCasa, techoCasa, { forma: 'cuatro', sube: 1.7, clara: techoCasa2 })
  }

  // 3c) Construcciones del borde de Av. La Paz (retiradas tras la verja y el muro,
  //     sin solaparse con el frente de laPaz.js): nave nueva de techo naranja (julio 2025)
  //     y las tres viviendas bajas grises/cremas vistas en sv_cuartel_lapaz_medio y norte.
  bloque(conjunto, -781.5, -363, PI / 2 + G, 12.5, 9.2, 3.6, cal, 0xd47a3c, { sube: 1.35, clara: 0xc46b30 })
  bloque(conjunto, -777.5, -346, PI / 2 + G, 18.5, 7.6, 3.4, 0xdcd7c8, 0xb8bcb8, { sube: 1.1 })
  bloque(conjunto, -775.2, -319, PI / 2 + G, 18, 7.6, 3.4, 0x7b8280, 0xb2b0a8, { sube: 1.1 })
  bloque(conjunto, -773.2, -299, PI / 2 + G, 13, 7.4, 3.4, 0x868c8a, 0x9c887a, { sube: 1.1 })

  // 3d) CANCHA POLIDEPORTIVA DE LA ESQUINA SE (Sargento Flores y La Paz):
  //     piso rosado-crema con líneas blancas de básquet/futsal, gradas bajas, tableros,
  //     arcos y malla protectora vista sobre el muro en sv_cuartel_lapaz_sur.jpg.
  conjunto(-777, -268.5, PI / 2 + G, () => ({ caja, paño, tubo }) => {
    const L = 34, W = 24
    // Plataforma y losa polideportiva rosada-crema.
    paño([-L / 2 - 1.5, .155, -W / 2 - 1.5], [L / 2 + 1.5, .155, -W / 2 - 1.5], [L / 2 + 1.5, .155, W / 2 + 1.5], [-L / 2 - 1.5, .155, W / 2 + 1.5], 0xdad5c9)
    paño([-L / 2, .18, -W / 2], [L / 2, .18, -W / 2], [L / 2, .18, W / 2], [-L / 2, .18, W / 2], 0xc9aaa0)
    // Líneas blancas trazadas (perímetro, medio campo, áreas y círculo central).
    const lin = (a, b, c, d) => paño([a, .195, b], [c, .195, b], [c, .195, d], [a, .195, d], 0xf2f0ea)
    lin(-14.5, -9.5, 14.5, -9.3); lin(-14.5, 9.3, 14.5, 9.5); lin(-.1, -9.5, .1, 9.5)
    lin(-14.5, -9.5, -14.3, 9.5); lin(14.3, -9.5, 14.5, 9.5)
    for (const k of lados) {
      lin(k * 9.5, -3.6, k * 14.5, -3.45); lin(k * 9.5, 3.45, k * 14.5, 3.6); lin(k * 9.5 - .08, -3.6, k * 9.5 + .08, 3.6)
      // Gradas bajas / pretil perimetral claro.
      caja(0, .5, k * (W / 2 + .6), L + 1.8, .75, .75, 0xdcd7ca)
      caja(k * (L / 2 + .6), .5, 0, .75, .75, W + 1.8, 0xdcd7ca)
      // Postes y tableros de básquet + arcos de futsal.
      tubo(k * 14.6, 1.85, 0, .09, 3.3, 0x7c8286)
      caja(k * 13.8, 3.25, 0, .1, 1.15, 1.85, 0xf0eee8)
      caja(k * 13.65, 2.95, 0, .42, .05, .42, 0xc84a28)
      caja(k * 14.3, 2.05, 0, .08, .08, 3.1, 0xeae8e0)
      for (const d of [-1.55, 1.55]) caja(k * 14.3, 1.05, d, .08, 2.05, .08, 0xeae8e0)
    }
    // Graderías verdes escalonadas sobre el lado oeste y norte de la cancha (sv_cuartel_lapaz_sur.jpg).
    for (let g = 0; g < 4; g++) {
      caja(0, .42 + g * .44, W / 2 + 1.2 + g * .65, 22, .44, .68, g % 2 ? 0x628c5c : 0x547d50)
      caja(-L / 2 - 1.2 - g * .65, .42 + g * .44, 0, .68, .44, 18, g % 2 ? 0x628c5c : 0x547d50)
    }
  }, {
    entero: true,
    cercano: ({ caja, viga }) => {
      // Malla protectora metálica de postes altos tras los fondos de la cancha (sv_cuartel_lapaz_sur.jpg).
      for (const k of lados) {
        for (let d = -10; d <= 10; d += 4) caja(k * 17.5, 2.6, d, .07, 4.6, .07, 0x626668)
        for (const y of [2.4, 3.6, 4.8]) viga([k * 17.5, y, -10], [k * 17.5, y, 10], .035, 0x626668)
      }
    },
  })

  // 3e) TORREÓN ALMENADO CIRCULAR CAMUFLADO EN LA ESQUINA SE (Av. Sargento Flores y Av. La Paz,
  //     visible en sv_cuartel_lapaz_sur.jpg y sv_cuartel_flores_este.jpg).
  conjunto(-759.2, -244.8, 0, () => (g) => {
    const { caja, paño } = g, n = 12
    const pt = (r, y, i) => [r * cos(i * 2 * PI / n), y, r * sin(i * 2 * PI / n)]
    for (let i = 0; i < n; i++) {
      // Fuste de 3.2 m y tambor superior volado de 1.7 m con troneras y almenas (total ~5.5 m).
      paño(pt(1.75, 0, i), pt(1.75, 0, i + 1), pt(1.75, 3.2, i + 1), pt(1.75, 3.2, i), ocre)
      paño(pt(2.12, 3.2, i), pt(2.12, 3.2, i + 1), pt(2.12, 4.9, i + 1), pt(2.12, 4.9, i), ocre)
      paño(pt(1.75, 3.2, i), pt(2.12, 3.2, i), pt(2.12, 3.2, i + 1), pt(1.75, 3.2, i + 1), pardo)
      // Zócalo oscuro y manchas de camuflaje en cada cara.
      paño(pt(1.78, 0, i), pt(1.78, 0, i + 1), pt(1.78, .48, i + 1), pt(1.78, .48, i), oscuro)
      const col = [pardo, crema, oscuro, ocre][i % 4]
      paño(pt(1.79, .85 + (i % 3) * .55, i), pt(1.79, .85 + (i % 3) * .55, i + 1), pt(1.79, 1.9 + (i % 3) * .4, i + 1), pt(1.79, 1.9 + (i % 3) * .4, i), col)
      paño(pt(2.15, 3.4, i), pt(2.15, 3.4, i + 1), pt(2.15, 4.65, i + 1), pt(2.15, 4.65, i), [crema, oscuro, pardo, 0x4a6b48][i % 4])
      // Almenas coronando el torreón y troneras oscuras alternas.
      const a = (i + .5) * 2 * PI / n
      if (i % 3 === 0) caja(2.16 * cos(a), 4.05, 2.16 * sin(a), .46, .52, .08, 0x1d1c1a, -a + PI / 2)
      caja(1.96 * cos(a), 5.18, 1.96 * sin(a), .72, .58, .42, i % 2 ? ocre : pardo, -a + PI / 2)
      caja(1.96 * cos(a), 5.50, 1.96 * sin(a), .76, .06, .46, 0xc85c2c, -a + PI / 2)
    }
  }, { entero: true })
}

// ============================================================================
// 4. MANZANA SUR-OESTE: EDIFICIO AZUL EN U, EXPLANADA Y ARBOLEDA DEL COLISEO
// ============================================================================
function sectorColiseoYAzul(conjunto) {
  const gu = .14 // paralelo a Av. Sargento Flores en el parque

  // 4a) Edificio característico en forma de U/cuadrilátero de cubierta AZUL INTENSO
  //     (Bing, Esri junio 2025, Mapillary 20-07-2025 mly_cuartel_u_azul).
  {
    const cx = -924, cz = -293
    const { y0, base } = cotasBloque(cx, cz, gu, 40, 32)
    const h = 4.6, muro = 0xe4e0d4
    const ala = (g, s, d, L, W, rot) => {
      const ca = cos(rot), sa = sin(rot)
      const q = (u, v, y) => [s + u * ca - v * sa, y, d + u * sa + v * ca]
      g.caja(s, (base + y0 + h) / 2, d, L, y0 + h - base, W, muro, -rot)
      const a = L / 2 + .4, b = W / 2 + .4, t = y0 + h + 2.0
      g.paño(q(-a, b, y0 + h), q(a, b, y0 + h), q(a, 0, t), q(-a, 0, t), azulU)
      g.paño(q(a, -b, y0 + h), q(-a, -b, y0 + h), q(-a, 0, t), q(a, 0, t), 0x1b3fa0)
      g.paño(q(L / 2, -W / 2, y0 + h), q(L / 2, W / 2, y0 + h), q(L / 2, 0, t), q(L / 2, 0, t), muro)
      g.paño(q(-L / 2, W / 2, y0 + h), q(-L / 2, -W / 2, y0 + h), q(-L / 2, 0, t), q(-L / 2, 0, t), muro)
    }
    conjunto(cx, cz, gu, (bloqueo, plantar) => {
      plantar(0, -1, 8.5, 'copa') // árbol en el patio interior del edificio azul!
      return (g) => {
        // Las 4 alas cerrando el patio central arbolado.
        ala(g, 0, 10.5, 36, 9.2, 0)         // Ala sur hacia Sargento Flores
        ala(g, -13.5, -1.5, 25, 9.0, PI / 2) // Ala oeste
        ala(g, 13.5, -1.5, 23, 8.8, PI / 2)  // Ala este
        ala(g, 2.5, -10.5, 19, 8.2, 0)       // Ala norte parcial
        // Ventanas en la fachada sur hacia el parque de Sargento Flores.
        for (let s = -15; s <= 15; s += 3.8) g.caja(s, y0 + 2.5, 15.16, 1.7, 1.35, .06, 0x3b4854)
      }
    }, { cotaAbsoluta: true })
  }
  // Anexos grises/blancos junto al edificio azul (mly_cuartel_u_azul).
  bloque(conjunto, -927, -314, gu, 18, 7.6, 3.6, 0xdedad0, 0xc8ccc8, { sube: 1.2 })
  bloque(conjunto, -903, -307, PI / 2 + gu, 11, 6.4, 3.4, 0xd8d4c8, 0xb8bcb8, { sube: 1.0 })

  // 4b) Explanada de tierra clara al norte del coliseo y edificio azul, caminos pisados
  //     y filas de árboles vistas en Bing y Mapillary 20-07-2025.
  conjunto(-965, -355, 0, (bloqueo, plantar) => {
    for (const [x, z, h, f] of [
      [-957, -284, 9.5, 'pine'], [-951, -282, 8.5, 'copa'], [-945, -281.6, 9.5, 'pine'], [-939, -280, 8.4, 'copa'],
      [-921, -277, 9, 'pine'], [-912, -276, 8, 'copa'], [-901, -283, 9, 'pine'], [-900, -292, 8.6, 'copa'],
      [-961, -293, 9, 'copa'], [-967, -286, 8, 'copa'], [-881, -271, 7.8, 'pine'], [-887, -274, 7, 'copa'],
      // Arbolado de la explanada norte hacia el claustro (Bing z19).
      [-990, -372, 9.5, 'copa'], [-976, -370, 10, 'copa'], [-962, -369, 9.5, 'pine'], [-944, -368, 10.5, 'copa'],
      [-928, -365, 10, 'copa'], [-915, -362, 9.5, 'pine'], [-900, -360, 10, 'copa'], [-888, -358, 9, 'copa'],
      [-946, -334, 9, 'copa'], [-926, -332, 9.5, 'copa'], [-965, -342, 8.5, 'copa'],
      [-1036, -366, 9, 'copa'], [-1024, -364, 9.5, 'copa'], [-1022, -330, 8.5, 'copa'],
    ]) plantar(x + 965, z + 355, h, f)
    return (g) => {
      const p = (x, z) => [x + 965, z + 355], P = (pts) => pts.map((q) => p(...q))
      // Camino interior ancho desde la zona del coliseo hacia el este (conecta al barrio militar).
      suelo(g, P([[-1038, -390], [-880, -376], [-880, -368], [-1038, -382]]), .15, cemento)
      // Vereda y acceso claro entre el coliseo y el edificio azul en U.
      suelo(g, P([[-978, -326], [-902, -315], [-902, -278], [-978, -288]]), .148, 0xc9c2b2)
      // Zona de patio claro alrededor del coliseo.
      suelo(g, P([[-1042, -354], [-980, -350], [-980, -290], [-1042, -294]]), .145, tierraClara)
      // Pradera seca junto al muro sur entre el edificio azul y la esquina SE.
      suelo(g, P([[-900, -320], [-872, -315], [-872, -264], [-900, -270]]), .148, 0x929468)
      // Franja arbolada de terreno mixto entre el edificio azul y el camino norte.
      suelo(g, P([[-982, -382], [-882, -372], [-882, -330], [-982, -340]]), .146, 0xb2a584)
    }
  }, { entero: true })

  // 4c) Anexo norte del Coliseo Cerrado (visible en Mapillary 20-07-2025 mly25_flores_coliseo).
  bloque(conjunto, -1013, -341, .214, 18, 9.5, 5.2, 0xdad8d0, 0xd4d8dc, { sube: 1.0, ventanas: false })

  // 4d) Canchita de césped sintético del Parque Sargento Flores junto al coliseo (Mapillary 20-07-2025).
  conjunto(-979, -261, .18, () => ({ paño, caja }) => {
    paño([-11, .17, -6], [11, .17, -6], [11, .17, 6], [-11, .17, 6], 0x2e8c44)
    paño([-10, .18, -5.2], [10, .18, -5.2], [10, .18, -5.05], [-10, .18, -5.05], 0xf0f0e8)
    paño([-10, .18, 5.05], [10, .18, 5.05], [10, .18, 5.2], [-10, .18, 5.2], 0xf0f0e8)
    paño([-.08, .18, -5.2], [.08, .18, -5.2], [.08, .18, 5.2], [-.08, .18, 5.2], 0xf0f0e8)
    for (const k of lados) caja(k * 10, .9, 0, .1, 1.8, 2.4, 0xf0f0e8)
  }, { entero: true })
}

export function cuartelCamacho(conjunto) {
  cuadrilateroYComando(conjunto)
  serviciosYFutbol(conjunto)
  barrioMilitarSurEste(conjunto)
  sectorColiseoYAzul(conjunto)
}
