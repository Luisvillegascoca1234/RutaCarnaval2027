// Detalle urbano de la avenida Pagador al sur de la FNI (San Felipe, Arce y
// Santa Bárbara): bordillos, farolas rojas curvas, postes de servicio con
// cables aéreos, marcas de calzada y vehículos agrupados por tramo corto para
// que carguen también en modo teléfono desde el límite del paseo.
import { altitude } from './grade'

const { hypot, atan2, cos, sin, PI } = Math

const linea = (x0, z0, x1, z1) => {
  const L = hypot(x1 - x0, z1 - z0), u = (x1 - x0) / L, v = (z1 - z0) / L
  return Object.assign((s, d) => [x0 + u * s - v * d, z0 + v * s + u * d], { giro: atan2(u, v), u, v, L })
}

// Líneas municipales de los dos tramos de Pagador al sur de San Felipe.
// En los frentes este s crece al sur; en los frentes oeste s crece al norte.
const pagEste1 = linea(-691.87, 1847.0, -716.31, 1943.24)
const pagOeste1 = linea(-726.77, 1941.35, -702.36, 1845.24)
const pagEste2 = linea(-718.87, 1953.53, -745.36, 2062.3)
const pagOeste2 = linea(-755.74, 2060.14, -729.33, 1951.66)

// Bordillos de Pagador y de los cruces de San Felipe y Arce que se ven desde el
// límite del paseo aunque estén fuera de zonaPaseo.
export function enBordePagador(x, z) {
  if (z < 1824 || z > 2085 || x < -808 || x > -614) return false
  // Corredor de Pagador desde San Felipe hasta Santa Bárbara.
  const ax = -692, az = 1835, bx = -755, bz = 2085
  const L = hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L
  const t = Math.max(0, Math.min(L, (x - ax) * ux + (z - az) * uz))
  if (hypot(x - (ax + ux * t), z - (az + uz * t)) < 24 && z > 1832) return true
  // San Felipe de Potosí a Velasco Galvarro.
  if (z > 1824 && z < 1866 && x > -805 && x < -615) return true
  // Arce a ambos lados de Pagador.
  if (z > 1928 && z < 1968 && x > -805 && x < -640) return true
  return false
}

// Farola metálica roja de cuello curvo de la acera este de Pagador.
function farolaRoja(conjunto, x, z, dirX, dirZ, giro) {
  const rojo = 0xb83530, base = 0x8e2c29, cajaLuz = 0xd6d4cc, foco = 0xf7f1dc
  conjunto(x, z, 0, (bloqueo) => {
    bloqueo(0, 0, .2)
    return ({ tubo, viga, caja }) => {
      tubo(0, 3.65, 0, .068, 7.3, rojo)
      tubo(0, .55, 0, .105, 1.1, base)
      // Cuello curvo inclinado hacia la calzada.
      const arco = [
        [0, 7.25, 0],
        [dirX * .22, 7.95, dirZ * .22],
        [dirX * .72, 8.48, dirZ * .72],
        [dirX * 1.42, 8.76, dirZ * 1.42],
        [dirX * 2.02, 8.78, dirZ * 2.02],
      ]
      for (let i = 0; i < arco.length - 1; i++) viga(arco[i], arco[i + 1], .058, rojo)
      caja(dirX * 2.22, 8.78, dirZ * 2.22, .56, .13, .26, cajaLuz, giro)
      caja(dirX * 2.22, 8.7, dirZ * 2.22, .44, .05, .2, foco, giro)
    }
  }, { enAcera: true })
}

// Poste de servicio con cruceta, aisladores y brazo de alumbrado.
function posteOeste(conjunto, x, z, dirX, dirZ, giro, h, color, luz = true, trafo = false) {
  conjunto(x, z, 0, (bloqueo) => {
    bloqueo(0, 0, .22)
    return ({ tubo, viga, caja }) => {
      tubo(0, h / 2, 0, .125, h, color)
      tubo(0, .45, 0, .16, .9, 0x8d877e)
      // Crucetas y aisladores.
      caja(0, h - .45, 0, .11, .11, 1.65, 0x56524c, giro)
      caja(0, h - 1.35, 0, .09, .09, 1.1, 0x56524c, giro)
      for (const q of [-.68, -.28, .28, .68]) {
        caja(sin(giro) * q, h - .32, cos(giro) * q, .07, .17, .07, 0x4b423c)
      }
      if (luz) {
        viga([0, h - 1.1, 0], [dirX * 1.55, h - .28, dirZ * 1.55], .062, 0x8f8e88)
        caja(dirX * 1.72, h - .26, dirZ * 1.72, .52, .12, .24, 0x6f7270, giro)
        caja(dirX * 1.72, h - .33, dirZ * 1.72, .4, .05, .18, 0xe0d9c3, giro)
      }
      if (trafo) {
        tubo(-dirX * .28, h - 2.35, -dirZ * .28, .28, .82, 0x868b8a)
        tubo(-dirX * .28, h - 1.9, -dirZ * .28, .3, .08, 0x525558)
      }
    }
  }, { enAcera: true })
}

// Vano de cables aéreos en cota absoluta para seguir la pendiente sin quiebros.
function cables(conjunto, A, B, alturas, flecha = .42) {
  const mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2
  const yA = altitude(A[0], A[1]), yB = altitude(B[0], B[1])
  const dx = B[0] - A[0], dz = B[1] - A[1], L = hypot(dx, dz)
  const nx = -dz / L, nz = dx / L
  conjunto(mx, mz, 0, () => ({ viga }) => {
    const segs = 8
    for (const [h, off, g] of alturas) {
      let prev = null
      for (let k = 0; k <= segs; k++) {
        const t = k / segs
        const px = A[0] + dx * t + nx * off - mx
        const pz = A[1] + dz * t + nz * off - mz
        const py = yA + (yB - yA) * t + h - 4 * flecha * t * (1 - t)
        const cur = [px, py, pz]
        if (prev) viga(prev, cur, g, 0x2a2726)
        prev = cur
      }
    }
  }, { cotaAbsoluta: true })
}

// Doble línea amarilla desgastada en el eje de Pagador subiendo la cuesta.
function ejeAmarillo(conjunto, x0, z0, x1, z1) {
  const L = hypot(x1 - x0, z1 - z0), u = (x1 - x0) / L, v = (z1 - z0) / L
  const nx = -v, nz = u, paso = 6
  const tramos = Math.ceil(L / paso)
  for (let i = 0; i < tramos; i++) {
    const s0 = (L * i) / tramos, s1 = (L * (i + 1)) / tramos, sm = (s0 + s1) / 2
    const mx = x0 + u * sm, mz = z0 + v * sm
    conjunto(mx, mz, 0, () => ({ paño }) => {
      const a0 = s0 - sm, a1 = s1 - sm
      for (const off of [-.12, .12]) {
        const w = .048
        const q = (s, d) => [u * s + nx * (off + d), .018, v * s + nz * (off + d)]
        paño(q(a0, -w), q(a1, -w), q(a1, w), q(a0, w), 0xc9a95e)
      }
    })
  }
}

export function mobiliarioPagadorSur(conjunto) {
  // Farola roja en la esquina norte de San Felipe, junto a Farmacia (visible en Street View).
  const dirE1 = [-pagEste1.v, pagEste1.u]
  const dirE2 = [-pagEste2.v, pagEste2.u]
  farolaRoja(conjunto, -688.0, 1825.8, dirE1[0], dirE1[1], pagEste1.giro)

  // Farolas rojas a lo largo de toda la acera este de Pagador (San Felipe -> Arce -> Santa Bárbara).
  const ptsEste = []
  for (const s of [4, 34, 66, 95]) {
    const p = pagEste1(s, 1.32)
    farolaRoja(conjunto, p[0], p[1], dirE1[0], dirE1[1], pagEste1.giro)
    ptsEste.push(p)
  }
  for (const s of [6, 38, 72, 105]) {
    const p = pagEste2(s, 1.32)
    farolaRoja(conjunto, p[0], p[1], dirE2[0], dirE2[1], pagEste2.giro)
    ptsEste.push(p)
  }

  // Postes de servicio y alumbrado en la acera oeste de Pagador (ordenados de norte a sur).
  const dirO1 = [-pagOeste1.v, pagOeste1.u]
  const dirO2 = [-pagOeste2.v, pagOeste2.u]
  const ptsOeste = []
  for (const [s, h, col, luz, trafo] of [
    [95.5, 8.8, 0xbdb9ae, false, false],
    [66, 8.6, 0x8e6b4f, true, false],
    [35, 8.8, 0xbab6ab, true, true],
    [5, 9.0, 0x8a684c, true, false],
  ]) {
    const p = pagOeste1(s, 1.32)
    posteOeste(conjunto, p[0], p[1], dirO1[0], dirO1[1], pagOeste1.giro, h, col, luz, trafo)
    ptsOeste.push(p)
  }
  for (const [s, h, col, luz, trafo] of [
    [105, 8.8, 0x8a684c, true, false],
    [72, 8.8, 0xb8b4a8, true, false],
    [38, 9.0, 0x8c694d, true, true],
    [7, 8.8, 0xb6b2a6, true, false],
  ]) {
    const p = pagOeste2(s, 1.32)
    posteOeste(conjunto, p[0], p[1], dirO2[0], dirO2[1], pagOeste2.giro, h, col, luz, trafo)
    ptsOeste.push(p)
  }

  // Tendido de cables subiendo la cuesta por la acera oeste y cruces aéreos.
  const redOeste = [[8.3, -.55, .022], [8.3, 0, .022], [8.3, .55, .022], [7.35, .15, .034], [7.05, -.1, .024]]
  for (let i = 0; i < ptsOeste.length - 1; i++) cables(conjunto, ptsOeste[i], ptsOeste[i + 1], redOeste, .44)
  // Haz fino de telefonía/alumbrado enlazando la acera este y cruces en San Felipe y Arce.
  const redEste = [[6.4, 0, .022], [6.15, .1, .024]]
  for (let i = 0; i < ptsEste.length - 1; i++) cables(conjunto, ptsEste[i], ptsEste[i + 1], redEste, .38)
  cables(conjunto, ptsOeste[0], ptsEste[0], [[7.2, 0, .024], [6.7, .2, .02]], .26)
  cables(conjunto, ptsOeste[3], ptsEste[3], [[7.4, 0, .024], [6.8, .2, .02]], .26)
  cables(conjunto, ptsOeste[5], ptsEste[5], [[7.4, 0, .024]], .26)

  // Árbol asomado detrás del muro de piedra del colegio (visible en Street View).
  const arbolCol = pagOeste2(48, -4.5)
  conjunto(arbolCol[0], arbolCol[1], 0, (_, arbol) => {
    arbol(0, 0, 9.6, 'copa')
    return () => {}
  })

  // Doble línea amarilla desgastada en ambos tramos de la cuesta.
  ejeAmarillo(conjunto, -697.5, 1848.5, -720.8, 1940.5)
  ejeAmarillo(conjunto, -724.5, 1954.5, -749.5, 2058.5)
}

// Coches parados y subiendo la cuesta de Pagador. Cada tramo tiene su propio id
// de extensión para que en modo teléfono (alcance 105 m) carguen sin mezclarse
// con otras calles.
export function cochesPagadorSur(aparcado) {
  const lista = [
    // Tramo 1: San Felipe -> Arce (estacionados en ambos cordones + minibus bajando por el carril este)
    [pagEste1(10, 2.65), pagEste1.giro + PI, 'wagon', 0xf0efe8, 0x2879ae, 50301],
    [pagOeste1(76, 2.65), pagOeste1.giro + PI, 'jeep', 0x2b2d32, 0x2879ae, 50301],
    [pagEste1(44, 3.75), pagEste1.giro + PI, 'micro', 0xf3f1ea, 0xb83530, 50302],
    [pagOeste1(58, 2.65), pagOeste1.giro + PI, 'hatch', 0x9c2e2e, 0x2879ae, 50302],
    [pagOeste1(40, 2.65), pagOeste1.giro + PI, 'sedan', 0x3a4450, 0x2879ae, 50303],
    [pagEste1(66, 2.65), pagEste1.giro + PI, 'sedan', 0xd9dcdc, 0x2879ae, 50303],
    [pagOeste1(18, 2.65), pagOeste1.giro + PI, 'wagon', 0x8f2f2f, 0x2879ae, 50304],
    [pagEste1(82, 2.65), pagEste1.giro + PI, 'compact', 0x5f87a6, 0x2879ae, 50304],
    // Tramo 2: Arce -> Santa Bárbara (cerca de la cresta; los primeros entran en el alcance de teléfono)
    [pagOeste2(100, 2.7), pagOeste2.giro + PI, 'pickup', 0xb83230, 0xb83230, 50305],
    [pagEste2(24, 3.75), pagEste2.giro + PI, 'micro', 0xf4f2eb, 0x2879ae, 50306],
    [pagOeste2(76, 2.7), pagOeste2.giro + PI, 'hatch', 0x2f3b4c, 0x2879ae, 50306],
    [pagEste2(62, 2.65), pagEste2.giro + PI, 'compact', 0x344668, 0x2879ae, 50307],
    [pagOeste2(38, 2.7), pagOeste2.giro + PI, 'jeep', 0xc9c6bc, 0x2879ae, 50307],
  ]
  for (const [[x, z], giro, tipo, color, franja, ext] of lista) {
    aparcado(x, z, giro, tipo, color, franja, ext)
  }
}
