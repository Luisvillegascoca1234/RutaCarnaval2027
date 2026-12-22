import { altitude } from './grade'
import { desplazar } from './anchosMedidos'
import { moverEntero } from './moverEntero'
import data from './startBlocks'
import { originalRing } from './lineaMunicipal'

// Predios interiores del Colegio Anglo Americano en ambas aceras de Baptista:
// - Oeste (tras el pabellón histórico): coliseo cubierto de bóveda plateada,
//   patio trasero y colisiones del jardín abierto para entrar por el portón.
// - Este (entre Baptista, Bolívar y Sucre): cancha techada mejorada con
//   lucernarios, patio de primaria con el escudo y rótulo «ANGLO» en el piso,
//   pabellón de aulas de dos plantas con techo rojo, patio de Bolívar y patio sur.
const { cos, sin, PI, hypot, ceil, atan2 } = Math
const lados = [-1, 1]
const linea = 0xf1f0ea, acero = 0x8b8f91, blanco = 0xf4f2ea, crema = 0xeee4cc
const techoRojo = 0xc64d36, techoRojoOsc = 0xb0412d, pisoPatio = 0x9b6b4d, losaPatio = 0xcbc4b8

function borde(bloqueo, x, d, X, D, r = .19) {
  const n = Math.max(1, ceil(hypot(X - x, D - d) / .3))
  for (let i = 0; i <= n; i++) bloqueo(x + (X - x) * i / n, d + (D - d) * i / n, r)
}

// Dónde quedó un vértice de muro del mapa de partida.
function verticeMuro(X, Z) {
  for (const [tipo, ...rings] of data.blocks) if (tipo) for (const ring of rings) {
    const i = originalRing(ring).findIndex(([x, z]) => Math.abs(x - X) < .05 && Math.abs(z - Z) < .05)
    if (i >= 0) return ring[i]
  }
  return [X, Z]
}

// Marco exacto de la fachada del jardín histórico en Baptista oeste (arista 8
// de la manzana 284), acompañando al desplazamiento de anchosMedidos.json.
const [pN, pS] = desplazar([[-1520.33, 1107.29], [-1549.81, 1188.19]], [[-1520.33, 1107.29], [-1549.81, 1188.19]], 1)
const L8 = hypot(pS[0] - pN[0], pS[1] - pN[1])
const u8x = (pS[0] - pN[0]) / L8, u8z = (pS[1] - pN[1]) / L8 // hacia el sur (Sucre)
const Wj = 27.6 * (L8 / 86.1) // ancho real del predio del jardín sobre Baptista
const angJ = atan2(-u8z, -u8x) // eje s hacia el norte (+a), eje d hacia el oeste (-d fachada)
// Convierte (x, z) mundial a (a desde esquina Sucre hacia norte, d positivo hacia Baptista).
function aJardin(x, z) {
  const dx = x - pS[0], dz = z - pS[1]
  return [-(dx * u8x + dz * u8z), dx * u8z - dz * u8x]
}

// Zona abierta del jardín del pabellón histórico a la que el jugador puede
// entrar caminando por el portón abierto de Baptista.
export function enJardinAnglo(x, z) {
  if (x < -1575 || x > -1538 || z < 1154 || z > 1192) return false
  const [a, d] = aJardin(x, z)
  if (a < 3.1 && d < -4.2) return false
  return a > .35 && a < Wj - .35 && d < .45 && d > -15.0
}

// Colisiones del jardín abierto (verja, hojas del portón, vallas de estacas,
// cactus, árboles, anexo sur y frente del pabellón) y patio + coliseo del
// campus oeste detrás del pabellón histórico.
function campusOesteAnglo(conjunto) {
  const eje = 13.4, g0 = Wj - 4.1, g1 = Wj - 1.4
  // Origen en la esquina de Sucre (pS): s crece al norte (= a), d crece al oeste (= -d fachada).
  // Comprobación: cos(angJ) = -u8x, sin(angJ) = -u8z;
  // x(s, d) = pS[0] + s*(-u8x) - d*(-u8z) = pS[0] - s*u8x + d*u8z -> espera:
  // queremos d>0 hacia el OESTE (-u8z, u8x), así que signo d hacia oeste es:
  // -sin(angJ) = +u8z (este!), por tanto d<0 es OESTE y d>0 es ESTE (igual que alzado.js!).
  conjunto(pS[0], pS[1], angJ, (bloqueo) => {
    // Verja de Baptista (d = 0.18 en este sistema? d=0 línea municipal, d<0 oeste/dentro).
    borde(bloqueo, 0, -.18, g0 - .05, -.18, .22)
    borde(bloqueo, g1 + .05, -.18, Wj, -.18, .22)
    // Hojas abiertas del portón hacia dentro del jardín.
    borde(bloqueo, g0 + .16, -.2, g0 + .16, -1.28, .16)
    borde(bloqueo, g1 - .16, -.2, g1 - .16, -1.28, .16)
    // Verja sobre Sucre y edificio anexo blanco del costado sur.
    borde(bloqueo, .15, -.18, .15, -4.4, .22)
    borde(bloqueo, .15, -4.4, 3.0, -4.4, .22)
    borde(bloqueo, 3.0, -4.4, 3.0, -15.3, .22)
    // Muro del patio norte.
    borde(bloqueo, Wj - .2, -.2, Wj - .2, -15.3, .22)
    // Vallas de estacas blancas a los lados del sendero central y borde del prado derecho.
    borde(bloqueo, eje - 1.62, -3.5, eje - 1.62, -15.1, .18)
    borde(bloqueo, eje + 1.62, -3.5, eje + 1.62, -15.1, .18)
    borde(bloqueo, eje + 1.62, -3.5, g0 - .4, -3.5, .18)
    borde(bloqueo, eje + 1.62, -11.4, Wj - .5, -11.4, .18)
    // Hilera de cactus columnares y borde del prado izquierdo (deja paso hasta la valla).
    borde(bloqueo, 3.3, -2.0, 11.2, -2.0, .55)
    borde(bloqueo, 3.3, -3.5, eje - 1.62, -3.5, .18)
    // Frente del pabellón y pie de escalinata.
    borde(bloqueo, 3.15, -15.1, Wj - .2, -15.1, .24)
    // Troncos de los árboles grandes del jardín.
    bloqueo(eje + 3.2, -12.6, .48)
    bloqueo(eje + 8.6, -5.8, .75)
    bloqueo(6.0, -8.5, .32)

    return ({ caja, paño, viga, tubo }) => {
      // Patio pavimentado entre el pabellón histórico (d=-34.2) y el coliseo cubierto (d=-38.6).
      paño([1.5, .16, -33.5], [27.5, .16, -33.5], [27.5, .16, -39.5], [1.5, .16, -39.5], losaPatio)
      // Coliseo cubierto del campus oeste (bóveda plateada con franja de luz central,
      // orientado paralelo a Baptista según imagen satelital, 28 m × 18,5 m).
      const a0 = 2.8, a1 = 30.8, d0 = -38.8, d1 = -57.2, am = (a0 + a1) / 2, dm = (d0 + d1) / 2
      const B = (d0 - d1) / 2, H = 5.8, flecha = 3.1
      // Piso deportivo interior.
      paño([a0 + .5, .17, d0 - .5], [a1 - .5, .17, d0 - .5], [a1 - .5, .17, d1 + .5], [a0 + .5, .17, d1 + .5], 0x4b747a)
      // Muros perimetrales bajos con zócalo y pilares metálicos.
      for (const z of [d0, d1]) {
        caja(am, 1.8, z, a1 - a0, 3.6, .3, 0xe8e2d4)
        caja(am, H - .55, z, a1 - a0, 1.1, .22, 0xc9cec9)
      }
      for (const x of [a0, a1]) caja(x, 2.2, dm, .32, 4.4, d0 - d1, 0xe8e2d4)
      for (let x = a0; x <= a1 + .1; x += 4.65) {
        for (const z of [d0, d1]) tubo(x, H / 2, z, .16, H, acero)
      }
      // Bóveda metálica plateada con banda central translúcida de luz natural.
      const n = 12
      const ptArco = (i) => [dm + B * 1.04 * cos(PI * i / n), H + flecha * sin(PI * i / n)]
      for (let i = 0; i < n; i++) {
        const [z0, y0] = ptArco(i), [z1, y1] = ptArco(i + 1)
        const luz = i === 5 || i === 6
        const col = luz ? 0xebeee9 : i % 2 ? 0xc2c7c7 : 0xd0d4d3
        paño([a0 - .5, y0, z0], [a1 + .5, y0, z0], [a1 + .5, y1, z1], [a0 - .5, y1, z1], col)
        // Tímpanos cerrados en los testeros norte y sur.
        for (const x of [a0, a1]) {
          paño([x, H, dm], [x, y0, z0], [x, y1, z1], [x, H, dm], 0xdad6cb)
          paño([x, H, dm], [x, y1, z1], [x, y0, z0], [x, H, dm], 0xdad6cb)
        }
      }
      // Patio y jardineras geométricas al oeste del coliseo (satélite).
      paño([2, .16, -57.5], [26, .16, -57.5], [26, .16, -68.5], [2, .16, -68.5], 0xc9c2b4)
      for (const [cx, cz] of [[15, -62.5], [21, -63.0]]) {
        paño([cx - 2.2, .19, cz - 2.2], [cx + 2.2, .19, cz - 2.2], [cx + 2.2, .19, cz + 2.2], [cx - 2.2, .19, cz + 2.2], 0x5c7f3d)
      }
    }
  }, { entero: true })
}

// Cancha techada sobre Baptista (hueco de la manzana este) mejorada: muro
// crema con remate de ladrillo, pilastra alta junto al portón blanco de chapa
// acanalada, y bóveda con lucernarios rectangulares visibles desde arriba.
function canchaEsteAnglo(conjunto) {
  // El muro va de jamba a jamba de los edificios vecinos, ya en su línea medida,
  // y se dibuja entero: así no queda suelto en la acera ni parte la bóveda.
  const x0 = -1527.3, z0 = 1157.45, ang = .318
  const local = ([X, Z]) => [(X - x0) * cos(ang) + (Z - z0) * sin(ang), -(X - x0) * sin(ang) + (Z - z0) * cos(ang)]
  const [sN, dN] = local(verticeMuro(-1524.04, 1148.44)), [sS, dS] = local(verticeMuro(-1530.61, 1166.46))
  const m = Math.max(sN, sS) + .12, d0 = dN - .18, d1 = dS + .18, sIni = Math.max(1.1, m + .35), medio = (sIni + 28.4) / 2
  conjunto(x0, z0, ang, (bloqueo, plantar) => {
    for (let d = d0; d <= d1; d += .3) bloqueo(m, d, .2)
    for (const [s, d] of [[sN, dN], [sS, dS]]) if (m - s > .35) for (let k = s; k <= m; k += .3) bloqueo(k, d, .2)
    // Molle frondoso que asoma tras el portón de chapa sobre Baptista (Street View).
    plantar(m + 1.3, 7.2, 8.5, 'copa')
    return ({ caja, tubo, paño, viga }) => {
      // Muro sobre Baptista con zócalo, remate de ladrillo, pilastra alta y
      // portón blanco acanalado cerrando el tramo sin huecos (Street View).
      for (const [a, b] of [[d0, 1], [5.8, d1]]) {
        const c = (a + b) / 2, L = b - a
        caja(m, 1.48, c, .28, 2.96, L, 0xe6dbc0)
        caja(m, 3.02, c, .36, .14, L + .1, 0xb5795e)
        caja(m - .16, .18, c, .06, .36, L, 0xb7aa90)
      }
      // Retorno hasta la jamba vecina si está más retirada que el muro.
      for (const [s, d] of [[sN, dN], [sS, dS]]) if (m - s > .35) {
        caja((s + m) / 2, 1.48, d, m - s + .28, 2.96, .26, 0xe6dbc0)
        caja((s + m) / 2, 3.02, d, m - s + .36, .14, .34, 0xb5795e)
      }
      // Pilastra alta junto al lado norte del portón (d = 1.0..2.1).
      caja(m + .02, 1.95, 1.55, .52, 3.9, 1.12, 0xe5dac0)
      caja(m + .02, 3.95, 1.55, .6, .14, 1.22, 0xcbc2ae)
      // Portón doble blanco acanalado a ras de acera (d = 2.1..5.8).
      caja(m - .08, 1.38, 3.95, .08, 2.74, 3.74, 0xf2f1ec)
      for (let d = 2.2; d <= 5.7; d += .24) caja(m - .14, 1.38, d, .03, 2.68, .05, 0xd4d3cc)
      caja(m - .14, 1.38, 3.95, .04, 2.72, .06, 0xbab9b2)
      // Piso deportivo y líneas de fútbol de salón / básquet.
      paño([sIni + .1, .15, -8.8], [28.4, .15, -8.8], [28.4, .15, 8.8], [sIni + .1, .15, 8.8], 0x4f7f84)
      paño([sIni + 2, .16, -7.2], [26.4, .16, -7.2], [26.4, .16, 7.2], [sIni + 2, .16, 7.2], 0x3f6c74)
      for (const [a, b, c, e] of [[sIni + 2, -7.2, 26.4, -7.2], [sIni + 2, 7.2, 26.4, 7.2], [sIni + 2, -7.2, sIni + 2, 7.2], [26.4, -7.2, 26.4, 7.2], [medio, -7.2, medio, 7.2]]) {
        const w = .06
        paño([a - w, .17, b - w], [c + w, .17, b - w], [c + w, .17, e + w], [a - w, .17, e + w], linea)
      }
      for (let i = 0; i < 20; i++) {
        const p = (k) => [medio + 1.8 * cos(PI * k / 10), .17, 1.8 * sin(PI * k / 10)]
        const q = (k) => [medio + 1.68 * cos(PI * k / 10), .17, 1.68 * sin(PI * k / 10)]
        paño(p(i), p(i + 1), q(i + 1), q(i), linea)
      }
      // Columnas metálicas, cerchas en arco y bóveda plateada con 6 lucernarios por faldón.
      const n = 14, arco = (i) => [-9.3 * cos(PI * i / n), 6.4 + 3.4 * sin(PI * i / n)]
      for (let s = sIni + .5; s <= 28.4; s += (27.8 - sIni) / 6) {
        for (const k of lados) tubo(s, 3.2, k * 9.3, .13, 6.4, acero)
        for (let i = 0; i < n; i++) {
          const [d0, y0] = arco(i), [d1, y1] = arco(i + 1)
          viga([s, y0 - .25, d0], [s, y1 - .25, d1], .12, acero)
        }
      }
      for (let i = 0; i < n; i++) {
        const [d0, y0] = arco(i), [d1, y1] = arco(i + 1)
        const baseCol = i % 2 ? 0xbfc5c6 : 0xcad0d0
        // 6 lucernarios claros a lo largo de ambos lados del arco (como en el satélite).
        if (i === 3 || i === 4 || i === 9 || i === 10) {
          for (let k = 0; k < 12; k++) {
            const s0 = sIni + (28.6 - sIni) * k / 12, s1 = sIni + (28.6 - sIni) * (k + 1) / 12
            paño([s0, y0, d0], [s1, y0, d0], [s1, y1, d1], [s0, y1, d1], k % 2 ? 0xedf0ea : baseCol)
          }
        } else {
          paño([sIni, y0, d0], [28.6, y0, d0], [28.6, y1, d1], [sIni, y1, d1], baseCol)
        }
        paño([28.6, 6.4, 0], [28.6, y0, d0], [28.6, y1, d1], [28.6, 6.4, 0], 0xe2dccb)
      }
      for (const k of lados) paño([sIni, 6.4, k * 9.3], [28.6, 6.4, k * 9.3], [28.6, 3.6, k * 9.3], [sIni, 3.6, k * 9.3], 0xe9e3d3)
      // Tableros de básquet en ambos extremos.
      for (const [s, k] of [[sIni + 1.2, 1], [27.3, -1]]) {
        tubo(s, 1.65, 0, .08, 3.3, 0x2d3133)
        caja(s + k * .55, 3.2, 0, .05, 1.05, 1.8, linea)
        tubo(s + k * .85, 3.02, 0, .23, .03, 0xd2552c)
      }
    }
  }, { entero: true })
}

// Letras de trazos rectos pintadas en el piso del patio («ANGLO» leído de sur
// a norte con la cabeza hacia Baptista/oeste, igual que en la imagen satelital).
function letraPiso(paño, ch, cx, cz, sx, sz, col, y = .195) {
  // u en [-0.5, 0.5] corre de sur (-d -> +z? no, +d=sur, -d=norte; leer S->N: izquierda=+d, derecha=-d);
  // v en [-0.5, 0.5] corre de cabeza (oeste, -s) a pie (este, +s).
  const pt = (u, v) => [cx + v * sx, y, cz - u * sz]
  const seg = (u0, v0, u1, v1) => paño(pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1), col)
  const t = .24
  if (ch === 'A') {
    seg(-.5, -.5, -.5 + t, .5); seg(.5 - t, -.5, .5, .5)
    seg(-.5, -.5, .5, -.5 + t); seg(-.5, -.05, .5, .16)
  } else if (ch === 'N') {
    seg(-.5, -.5, -.5 + t, .5); seg(.5 - t, -.5, .5, .5)
    paño(pt(-.42, -.5), pt(-.18, -.5), pt(.42, .5), pt(.18, .5), col)
  } else if (ch === 'G') {
    seg(-.5, -.5, -.5 + t, .5); seg(-.5, -.5, .5, -.5 + t)
    seg(-.5, .5 - t, .5, .5); seg(.5 - t, 0, .5, .5); seg(0, 0, .5, t)
  } else if (ch === 'L') {
    seg(-.5, -.5, -.5 + t, .5); seg(-.5, .5 - t, .5, .5)
  } else if (ch === 'O') {
    seg(-.5, -.5, -.5 + t, .5); seg(.5 - t, -.5, .5, .5)
    seg(-.5, -.5, .5, -.5 + t); seg(-.5, .5 - t, .5, .5)
  }
}

// Interior completo del predio este del Anglo Americano (manzana entre
// Baptista, Bolívar, Linares y Sucre):
// - Patio de primaria con el águila/escudo blanco y «ANGLO» pintados en el suelo
// - Pabellón largo de dos plantas con galería y techo rojo (visible desde Baptista)
// - Patio interior detrás del ala de Bolívar
// - Patio sureste detrás del bloque de tres plantas y del muro de Sucre
function interiorEsteAnglo(conjunto) {
  const [ox, oz, ang] = moverEntero(-1527.3, 1157.45, .318, 0, 0)
  conjunto(ox, oz, ang, (_, plantar) => {
    // Árboles en el patio interior de Bolívar y patio sureste.
    plantar(18, -36.5, 5.2, 'copa')
    plantar(26.5, -36.5, 4.8, 'copa')
    plantar(31.5, 19.5, 11.5, 'pine')
    plantar(35.5, 14.5, 8.8, 'pine')
    return ({ caja, paño, tubo }) => {
      // 1. Patio principal de primaria (al norte de la cancha techada, d = -9.8..-23.5, s = 11.8..31.5).
      paño([11.8, .15, -9.8], [31.5, .15, -9.8], [31.5, .15, -23.6], [11.8, .15, -23.6], losaPatio)
      // Cancha ocre/terracota central con el emblema y rótulo «ANGLO» (satélite).
      paño([13.4, .17, -10.8], [30.2, .17, -10.8], [30.2, .17, -22.6], [13.4, .17, -22.6], pisoPatio)
      // Líneas blancas del campo.
      for (const [a, b, c, e] of [[13.8, -11.2, 29.8, -11.2], [13.8, -22.2, 29.8, -22.2],
        [13.8, -11.2, 13.8, -22.2], [29.8, -11.2, 29.8, -22.2], [21.8, -11.2, 21.8, -22.2]]) {
        const w = .07
        paño([a - w, .185, b - w], [c + w, .185, b - w], [c + w, .185, e + w], [a - w, .185, e + w], linea)
      }
      // Emblema blanco del águila/escudo en el centro del patio (satélite).
      const ex = 23.4, ez = -16.7, ye = .195
      // Alas abiertas y cuerpo central del águila escolar.
      paño([ex - 1.2, ye, ez - .8], [ex + 1.2, ye, ez - .8], [ex + .8, ye, ez + 1.8], [ex - .8, ye, ez + 1.8], linea)
      paño([ex - .6, ye, ez - 2.3], [ex + .6, ye, ez - 2.3], [ex + 3.1, ye, ez - 1.1], [ex - 3.1, ye, ez - 1.1], linea)
      paño([ex - 2.9, ye, ez - 1.1], [ex + 2.9, ye, ez - 1.1], [ex + 2.2, ye, ez + .4], [ex - 2.2, ye, ez + .4], linea)
      paño([ex - 1.5, ye, ez + 1.8], [ex + 1.5, ye, ez + 1.8], [ex + .7, ye, ez + 3.0], [ex - .7, ye, ez + 3.0], linea)
      // Rótulo «ANGLO» pintado en vertical en el costado este del patio (como en el satélite).
      const letras = ['A', 'N', 'G', 'L', 'O']
      letras.forEach((ch, idx) => {
        // De sur a norte a lo largo de s = 28.1.
        letraPiso(paño, ch, 28.0, -12.4 - idx * 2.15, 1.55, 1.55, linea, .195)
      })
      // Muro blanco de cierre al este del patio y pabellón.
      caja(31.5, 2.1, -25.5, .36, 4.2, 31.5, blanco)
      // Tableros de básquet en el patio de primaria.
      for (const [sx, dir] of [[14.0, 1], [29.5, -1]]) {
        tubo(sx, 1.6, -16.7, .07, 3.2, 0x3b4044)
        caja(sx + dir * .45, 3.05, -16.7, .05, .95, 1.55, linea)
      }

      // 2. Pabellón largo de aulas de dos plantas con techo rojo al norte del patio
      // (d = -23.6..-32.0, s = 10.6..31.4; visible por encima del muro de Baptista).
      const pS0 = 10.6, pS1 = 31.4, pD0 = -23.6, pD1 = -32.0, pH = 6.55
      const pm = (pS0 + pS1) / 2, pdm = (pD0 + pD1) / 2, pL = pS1 - pS0, pF = pD0 - pD1
      // Cuerpo de aulas retirado 1,5 m tras la galería abierta de planta alta.
      caja(pm, pH / 2, pdm - .75, pL, pH, pF - 1.5, crema)
      // Losa de corredor de planta alta y antepecho azul-gris (visible en sv_bap_mid_e.jpg).
      caja(pm, 3.25, pD0 - .75, pL, .24, 1.6, blanco)
      caja(pm, 3.92, pD0 - .08, pL, 1.1, .16, 0x3d5b7a)
      caja(pm, 4.48, pD0 - .08, pL, .1, .22, blanco)
      // Columnas de la galería y ventanas marrones de las aulas en ambas plantas.
      for (let s = pS0 + .6; s <= pS1 - .4; s += 3.35) {
        caja(s, pH / 2, pD0 - .12, .24, pH, .24, crema)
      }
      for (let s = pS0 + 1.8; s < pS1 - 1.0; s += 2.65) {
        caja(s, 5.2, pD0 - 1.48, 1.65, 1.35, .08, 0x5c362a)
        caja(s, 1.85, pD0 - 1.48, 1.65, 1.35, .08, 0x5c362a)
      }
      // Cubierta roja a dos aguas sobre el pabellón (satélite).
      const cumbre = pH + 1.85, v = .55
      paño([pS0 - v, pH, pD0 + v], [pS1 + v, pH, pD0 + v], [pS1 + v, cumbre, pdm], [pS0 - v, cumbre, pdm], techoRojo)
      paño([pS1 + v, pH, pD1 - v], [pS0 - v, pH, pD1 - v], [pS0 - v, cumbre, pdm], [pS1 + v, cumbre, pdm], techoRojoOsc)
      for (const s of [pS0, pS1]) {
        paño([s, pH, pD0], [s, pH, pD1], [s, cumbre, pdm], [s, cumbre, pdm], crema)
        paño([s, pH, pD1], [s, pH, pD0], [s, cumbre, pdm], [s, cumbre, pdm], crema)
      }

      // 3. Patio interior de Bolívar (entre el pabellón rojo y el ala blanca de Bolívar).
      paño([10.5, .15, -32.0], [31.3, .15, -32.0], [31.3, .15, -41.2], [10.5, .15, -41.2], 0xd3cdc1)
      // Jardineras verdes bajas en el patio de Bolívar.
      for (const [cx, cz] of [[18, -36.5], [26.5, -36.5]]) {
        caja(cx, .32, cz, 3.6, .35, 2.8, blanco)
        paño([cx - 1.6, .51, cz - 1.2], [cx + 1.6, .51, cz - 1.2], [cx + 1.6, .51, cz + 1.2], [cx - 1.6, .51, cz + 1.2], 0x5d7f3e)
      }

      // 4. Patio sureste completo (entre el bloque de 3 plantas, la cancha techada
      // y el muro de Sucre hasta el límite este del colegio).
      paño([22.0, .15, 9.8], [52.0, .15, 9.8], [52.0, .15, 34.0], [22.0, .15, 34.0], losaPatio)
      // Muro blanco medianero cerrando el límite este del patio sureste.
      caja(52.0, 1.8, 22.0, .32, 3.6, 24.5, blanco)
      caja(41.8, 1.8, 9.8, 20.6, 3.6, .32, blanco)
    }
  }, { entero: true })
}

export function prediosAnglo(conjunto) {
  campusOesteAnglo(conjunto)
  canchaEsteAnglo(conjunto)
  interiorEsteAnglo(conjunto)
}
