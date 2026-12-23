// Edificio de esquina del BCP (Banco de Crédito de Bolivia) en Plaza 10 de Febrero,
// esquina suroeste de Bolívar y Presidente Montes.
//
// Sistema de coordenadas unificado anclado en el vértice de la esquina C = [-1074.67, 1243.20]:
//   b: distancia hacia el oeste a lo largo de Calle Bolívar (0 en la esquina C, WB = 12.233 m)
//   s: distancia hacia el sur a lo largo de Calle Presidente Montes (0 en la esquina C, WM = 11.752 m)
//   y: altura sobre la calzada en metros (acera a 0.12 m, losa interior a 0.13 m)
//
// Las dos calles se encuentran a 87.92° (eB · eS = +0.03622), por lo que mapear
// (b, y, s) al plano local del lote de Bolívar garantiza continuidad exacta con las
// medianeras de Bolívar (boutique) y Presidente Montes, sin huecos ni solapamientos.
import { CARTEL, CHAPA, PIEDRA, PULIDO, de } from './materia'

const { PI, cos, sin, hypot, SQRT1_2 } = Math

// Longitudes de los dos lotes de esquina (Bloque 213) y coseno/seno del ángulo entre calles.
const WB = 12.233
const WM = 11.752
// En el marco del lote de Bolívar: eB = (-uBol, -vBol), nBol = (vBol, -uBol).
// eS = (-0.3400, 0.9404) tiene proyección +0.03622 sobre eB y +0.99934 sobre (-nBol).
const COS_ANG = 0.03622
const SIN_ANG = 0.99934

// Paleta ajustada a las cuatro fotografías reales bajo el sol de Oruro.
const C = {
  stucco: 0xe8ecee,
  stuccoBright: 0xf4f6f7,
  stuccoSide: 0xdce1e5,
  stuccoShade: 0xc6cdd3,
  soffit: 0xbcc4ca,
  soffitDark: 0x97a0a8,
  towerRear: 0xc4cbd4,
  towerRearShade: 0xb2bac4,

  // Azul corporativo BCP (columnas cilíndricas y cenefa de portal)
  colBlue: de(CHAPA, [0x14356e, 0x1c4892, 0x295db3, 0x1f4f9c]),
  bcpBlue: CARTEL | 0x0e3f87,
  bcpBlueLight: CARTEL | 0x1b56ab,
  bcpBlueDark: CARTEL | 0x092c61,
  bcpOrange: CARTEL | 0xe05422,
  bcpOrangeLight: CARTEL | 0xf2723c,

  // Cubierta mansarda de pizarra oscura
  slate: [0x2c3137, 0x353b43, 0x262b31, 0x30363e],
  slateDark: 0x1c2025,
  slateDeck: 0x383e45,

  // Cristales y carpintería
  glassDeep: 0x15202b,
  glassSlate: 0x1f2d3a,
  glassHighlight: 0x2c3f50,
  frameDark: CHAPA | 0x1c2126,
  frameMid: CHAPA | 0x384048,

  // Marquesinas curvas acristaladas
  canopyGlass: [0x28313a, 0x333e48, 0x424e59, 0x54606b, 0x38434d],
  canopyEnd: 0x161e26,
  aluminum: CHAPA | 0xc6ccd1,
  aluminumLight: CHAPA | 0xdfe4e8,

  // Hall, escalinata de granito y acero inoxidable
  floorApron: 0xc9c4bb,
  floorTileA: PULIDO | 0xd6d2ca,
  floorTileB: PULIDO | 0xcbc6bd,
  stepRiser: PULIDO | 0x26292e,
  stepTread: PIEDRA | 0x3f444a,
  stepNose: 0x7c8288,
  steel: CHAPA | 0xcbd0d5,
  steelDark: CHAPA | 0x899096,

  // Ala sur con bóveda curva sobre Presidente Montes
  vaultRoof: [0x5a4945, 0x4e3f3c, 0x675550],
  posterRed: 0x6e2426,
  posterGold: 0x9b6e2f,
}

export function bcpPlaza(g, detail) {
  const { quad, plano } = g

  // Conversión de coordenadas unificadas (b, y, s) al sistema local del lote Bolívar (a, y, d)
  const toA = (b, s) => b + s * COS_ANG
  const toD = (s) => -s * SIN_ANG
  const P = (b, y, s) => [toA(b, s), y, toD(s)]

  // Conversión de coordenadas diagonales (u_d = profundidad hacia adentro, v_d = lateral +Bolívar/-Montes)
  const D = (u, y, v) => [(u + v) * SQRT1_2, y, (u - v) * SQRT1_2]

  // Cuadrilátero en espacio unificado (b, y, s)
  const Q = (p1, p2, p3, p4, col) => quad(P(...p1), P(...p2), P(...p3), P(...p4), col)

  // Prisma alineado con los ejes (b, y, s)
  function prism(b0, b1, y0, y1, s0, s1, col, topCol = col, botCol = col, sideCol = col) {
    Q([b0, y0, s0], [b1, y0, s0], [b1, y1, s0], [b0, y1, s0], col)
    Q([b1, y0, s1], [b0, y0, s1], [b0, y1, s1], [b1, y1, s1], sideCol)
    Q([b0, y0, s1], [b0, y0, s0], [b0, y1, s0], [b0, y1, s1], col)
    Q([b1, y0, s0], [b1, y0, s1], [b1, y1, s1], [b1, y1, s0], sideCol)
    Q([b0, y1, s0], [b1, y1, s0], [b1, y1, s1], [b0, y1, s1], topCol)
    Q([b0, y0, s1], [b1, y0, s1], [b1, y0, s0], [b0, y0, s0], botCol)
  }

  // Columna cilíndrica en (b, s) con sombreado suave en facetas
  function cylinder(bc, sc, y0, y1, r0, r1, colors, segs = 14) {
    const arr = Array.isArray(colors) ? colors : [colors]
    const ringPt = (i, r, y) => {
      const ang = (2 * PI * i) / segs
      return [bc + r * cos(ang), y, sc + r * sin(ang)]
    }
    for (let i = 0; i < segs; i++) {
      const c = arr[Math.floor((((i + 2) % segs) * arr.length) / segs) % arr.length]
      Q(ringPt(i, r0, y0), ringPt(i + 1, r0, y0), ringPt(i + 1, r1, y1), ringPt(i, r1, y1), c)
    }
  }

  // Columna azul corporativa BCP con zócalo y capitel
  function blueColumn(bc, sc, y0, y1, radius = 0.20, segs = 14) {
    cylinder(bc, sc, y0, y0 + 0.18, radius + 0.042, radius + 0.032, 0x383e47, 12)
    cylinder(bc, sc, y0 + 0.18, y1 - 0.12, radius, radius, C.colBlue, segs)
    cylinder(bc, sc, y1 - 0.12, y1, radius + 0.038, radius + 0.052, C.stuccoShade, 12)
  }

  // Plano auxiliar alzado entre dos puntos en (b, s):
  // Mirando desde afuera hacia el plano, (b1,s1) queda a la IZQUIERDA y (b2,s2) a la DERECHA.
  const wallPlane = (b1, s1, b2, s2) => plano(toA(b1, s1), toD(s1), toA(b2, s2), toD(s2))

  // Segmento con volumen 3D (baranda, costilla de marquesina, parteluz o arista)
  function strut(a, b, r, col) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]
    const len = hypot(dx, dy, dz)
    if (len < 1e-4) return
    const hl = hypot(dx, dz)
    let ux, uy, uz, vx, vy, vz
    if (hl > 1e-3) {
      ux = (-dz / hl) * r; uy = 0; uz = (dx / hl) * r
      vx = ((-dx * dy) / (hl * len)) * r; vy = (hl / len) * r; vz = ((-dz * dy) / (hl * len)) * r
    } else {
      ux = r; uy = 0; uz = 0
      vx = 0; vy = 0; vz = r
    }
    const offs = [
      [ux + vx, uy + vy, uz + vz],
      [-ux + vx, -uy + vy, -uz + vz],
      [-ux - vx, -uy - vy, -uz - vz],
      [ux - vx, uy - vy, uz - vz],
    ]
    for (let i = 0; i < 4; i++) {
      const o1 = offs[i], o2 = offs[(i + 1) % 4]
      Q(
        [a[0] + o1[0], a[1] + o1[1], a[2] + o1[2]],
        [b[0] + o1[0], b[1] + o1[1], b[2] + o1[2]],
        [b[0] + o2[0], b[1] + o2[1], b[2] + o2[2]],
        [a[0] + o2[0], a[1] + o2[1], a[2] + o2[2]],
        col,
      )
    }
  }

  // =========================================================================
  // DIMENSIONES CLAVE DEL CONJUNTO BCP
  // =========================================================================
  const PAV_B = 8.20    // Ancho del pabellón de mansarda sobre Bolívar
  const PAV_S = 7.90    // Ancho del pabellón de mansarda sobre Presidente Montes
  const CAN_GAP = 3.55  // Amplia abertura central de doble altura entre ambas marquesinas curvas
  const HALL_B = 4.70   // Posición de las columnas azules derechas (Bolívar)
  const HALL_S = 4.60   // Posición de las columnas azules izquierdas (Montes)
  const COL_C = 1.15    // Posición (b,s) de la columna azul central (detrás de la cenefa >BCP>)
  const Y_LAND = 1.12   // Altura del descanso elevado del hall de entrada
  const Y_BEAM0 = 3.46  // Base de la viga blanca del pórtico lateral
  const Y_BEAM1 = 4.18  // Tope de la viga blanca (arranque de las marquesinas curvas)
  const Y_FL3 = 6.38    // Nivel del cielorraso del atrio y base del tercer piso blanco
  const Y_CORN0 = 9.85  // Arranque de la cornisa clásica escalonada
  const Y_CORN1 = 10.68 // Tope de la cornisa (arranque de la mansarda)
  const Y_ROOF = 14.22  // Cumbre de la cubierta mansarda (sube limpiamente sobre las buhardillas)

  // =========================================================================
  // PASADA BASE (detail === false): VOLUMETRÍA COMPLETA VISIBLE HASTA 308 m
  // =========================================================================
  if (!detail) {
    // -----------------------------------------------------------------------
    // 1. PISO DEL HALL DE ESQUINA, ARCADAS LATERALES Y ESCALINATA UNIFORME
    // -----------------------------------------------------------------------
    // Solado claro de piedra sobre la losa base (y = 0.138) en todo el cuadrante abierto
    Q([-0.03, 0.138, -0.03], [HALL_B + 0.5, 0.138, -0.03], [HALL_B + 0.5, 0.138, HALL_S + 0.5], [-0.03, 0.138, HALL_S + 0.5], C.floorApron)
    Q([-0.02, 0.138, HALL_S], [1.45, 0.138, HALL_S], [1.45, 0.138, WM], [-0.02, 0.138, WM], C.floorTileB)
    Q([HALL_B, 0.138, -0.02], [WB, 0.138, -0.02], [WB, 0.138, 1.45], [HALL_B, 0.138, 1.45], C.floorTileB)

    // Escalinata ancha y uniforme de 7 peldaños de granito oscuro en coordenadas diagonales (u_d, v_d).
    // Corre con ancho constante de 3.04 m (v_d ∈ [-1.52, +1.52]) detrás de la columna azul central.
    const N_STEPS = 7
    const stepH = (Y_LAND - 0.138) / N_STEPS
    const uStart = 2.02
    const stepD = 0.275
    const vHalf = 1.52
    for (let i = 0; i < N_STEPS; i++) {
      const yLo = 0.138 + i * stepH
      const yHi = yLo + stepH
      const u0 = uStart + i * stepD
      const u1 = i < N_STEPS - 1 ? u0 + stepD : 5.10
      // Contrahuella frontal completa
      Q(D(u0, yLo, -vHalf), D(u0, yLo, vHalf), D(u0, yHi, vHalf), D(u0, yHi, -vHalf), C.stepRiser)
      // Borde antideslizante claro en la nariz del peldaño
      Q(D(u0, yHi - 0.024, -vHalf), D(u0, yHi - 0.024, vHalf), D(u0, yHi, vHalf), D(u0, yHi, -vHalf), C.stepNose)
      // Huella horizontal
      Q(D(u0, yHi, -vHalf), D(u0, yHi, vHalf), D(u1, yHi, vHalf), D(u1, yHi, -vHalf), C.stepTread)
    }
    // Muretes laterales limpios flanqueando la escalinata (cierran los costados de los 7 peldaños)
    const uTop = uStart + N_STEPS * stepD
    for (const sgn of [-1, 1]) {
      const vIn = sgn * vHalf
      const vOut = sgn * (vHalf + 0.18)
      // Cara interior contra los peldaños
      Q(D(uStart, 0.138, vIn), D(uTop, 0.138, vIn), D(uTop, Y_LAND + 0.04, vIn), D(uStart, 0.36, vIn), C.stuccoShade)
      // Cara exterior
      Q(D(uTop, 0.138, vOut), D(uStart, 0.138, vOut), D(uStart, 0.36, vOut), D(uTop, Y_LAND + 0.04, vOut), C.stucco)
      // Tapa superior inclinada
      Q(D(uStart, 0.36, vIn), D(uTop, Y_LAND + 0.04, vIn), D(uTop, Y_LAND + 0.04, vOut), D(uStart, 0.36, vOut), C.stuccoBright)
      // Remate frontal
      Q(D(uStart, 0.138, vIn), D(uStart, 0.138, vOut), D(uStart, 0.36, vOut), D(uStart, 0.36, vIn), C.stuccoBright)
    }

    // Plataforma elevada del vestíbulo cubierto (y = Y_LAND = 1.12)
    Q(D(uTop, Y_LAND, -2.55), D(uTop, Y_LAND, 2.55), D(5.35, Y_LAND, 2.55), D(5.35, Y_LAND, -2.55), C.floorTileA)
    // Plataforma del cajero automático a la izquierda (Montes, b = 0.65..2.35, s = 3.55..4.75)
    prism(0.65, 2.35, 0.138, Y_LAND, 3.58, 4.78, C.stuccoShade, C.floorTileA, C.stuccoShade, C.stuccoShade)
    // Murete bajo derecho junto al letrero naranja (Bolívar, b = 3.60..4.82, s = 0.65..2.35)
    prism(3.62, 4.85, 0.138, Y_LAND, 0.65, 2.35, C.stucco, C.floorTileA, C.stuccoShade, C.stuccoShade)

    // -----------------------------------------------------------------------
    // 2. HALL INTERIOR, PUERTAS DE INGRESO Y ATRIO ACRISTALADO DOBLE ALTURA
    // -----------------------------------------------------------------------
    // Muro interior izquierdo del hall (sector Cajero Automático, s = 4.75)
    prism(0.55, 2.40, 0.14, 3.85, 4.72, 5.12, C.stucco, C.stucco, C.stucco, C.stuccoShade)
    const atmPlane = wallPlane(0.85, 4.71, 2.25, 4.71)
    atmPlane.panel(0.70, 2.02, 0.03, 1.18, 1.72, C.glassDeep, 'espejo')
    atmPlane.box(0.70, 3.04, 0.16, 1.38, 0.34, 0.24, C.bcpBlue)
    atmPlane.box(1.22, 3.04, 0.18, 0.36, 0.34, 0.25, C.bcpOrange)

    // Muro interior derecho del hall (pilar blanco con letrero naranja "Bienvenidos a BCP", b = 4.72)
    prism(4.70, 5.14, 0.14, 3.85, 0.55, 2.40, C.stucco, C.stucco, C.stucco, C.stuccoShade)
    const rightSignPlane = wallPlane(4.68, 2.25, 4.68, 0.55)
    rightSignPlane.box(0.85, 2.94, 0.10, 1.50, 0.52, 0.14, C.bcpOrange)

    // Muro diagonal principal de entrada con puertas de cristal (u_d = 4.85, b+s = 6.86)
    const doorPlane = wallPlane(2.02, 4.84, 4.84, 2.02)
    const dW = doorPlane.W
    doorPlane.panel(dW * 0.5, 2.42, -0.35, dW + 0.2, 2.65, 0x0f161f)
    doorPlane.box(0.26, 2.42, 0.02, 0.52, 2.62, 0.22, C.stucco)
    doorPlane.box(dW - 0.26, 2.42, 0.02, 0.52, 2.62, 0.22, C.stucco)
    doorPlane.box(dW * 0.5, 3.44, 0.05, dW + 0.12, 0.72, 0.24, C.stuccoBright)
    doorPlane.panel(dW * 0.5, 2.12, -0.02, dW - 1.08, 2.00, C.glassSlate, 'cristal')
    for (const f of [0.16, 0.35, 0.50, 0.65, 0.84]) {
      doorPlane.box(dW * f, 2.12, 0.03, 0.055, 2.02, 0.07, C.frameDark)
    }
    doorPlane.box(dW * 0.5, 3.10, 0.03, dW - 1.02, 0.07, 0.08, C.frameDark)

    // --- ATRIO CENTRAL DOBLE ALTURA DE CRISTAL OSCURO (y = 3.84..6.38) ---
    // Separado claramente de las dos marquesinas curvas por dos pilastras blancas verticales
    // a s = CAN_GAP (Montes) y b = CAN_GAP (Bolívar), dejando un amplio ventanal alto
    // y plano en la esquina detrás de la columna azul central (como en las fotos 1, 3 y 4).
    const ATR_D = 4.18 // profundidad de la esquina interior del vidrio del atrio
    const atriumLeft = wallPlane(2.16, ATR_D, ATR_D, ATR_D)  // mira hacia Bolívar (-s)
    const atriumRight = wallPlane(ATR_D, ATR_D, ATR_D, 2.16) // mira hacia Montes (-b)
    // Paneles laterales del embudo acristalado conectando con los pilares de las marquesinas
    const atriumFlankL = wallPlane(2.16, CAN_GAP, 2.16, ATR_D) // cara este en b = 2.16
    const atriumFlankR = wallPlane(ATR_D, 2.16, CAN_GAP, 2.16) // cara norte en s = 2.16
    for (const pl of [atriumLeft, atriumRight]) {
      pl.panel(pl.W * 0.5, 5.10, -0.04, pl.W + 0.08, 2.62, C.glassDeep, 'espejo')
      pl.panel(pl.W * 0.5, 5.52, -0.015, pl.W - 0.06, 1.55, C.glassSlate)
      for (const yy of [3.86, 4.66, 5.50, 6.33]) {
        pl.box(pl.W * 0.5, yy, 0.02, pl.W + 0.06, 0.06, 0.08, C.frameDark)
      }
      for (let i = 0; i <= 2; i++) {
        pl.box((pl.W * i) / 2, 5.10, 0.02, 0.065, 2.60, 0.09, C.frameDark)
      }
    }
    for (const pl of [atriumFlankL, atriumFlankR]) {
      pl.panel(pl.W * 0.5, 5.10, -0.02, pl.W + 0.06, 2.60, C.glassSlate)
      pl.panel(pl.W * 0.5, 5.52, -0.005, pl.W - 0.04, 1.48, C.glassHighlight)
      for (const yy of [3.86, 4.66, 5.50, 6.33]) {
        pl.box(pl.W * 0.5, yy, 0.02, pl.W + 0.04, 0.055, 0.07, C.frameDark)
      }
    }
    // Dos pilastras blancas verticales elegantes enmarcando la abertura central del atrio
    // entre el ventanal central plano y los extremos de ambas marquesinas curvas (foto 4).
    prism(1.88, 2.26, Y_BEAM1, Y_FL3, CAN_GAP - 0.28, CAN_GAP + 0.04, C.stucco, C.stuccoBright, C.soffit, C.stuccoShade)
    prism(CAN_GAP - 0.28, CAN_GAP + 0.04, Y_BEAM1, Y_FL3, 1.88, 2.26, C.stucco, C.stuccoBright, C.soffit, C.stuccoShade)

    // Cierre interior sólido del núcleo del edificio detrás del hall
    prism(4.15, PAV_B, 0.14, Y_FL3, 4.15, PAV_S, C.stuccoSide)
    prism(2.16, 4.18, 0.14, 3.84, 4.72, PAV_S, C.stuccoSide)
    prism(4.72, PAV_B, 0.14, 3.84, 2.16, 4.18, C.stuccoSide)

    // Cielorraso continuo bajo el voladizo del tercer nivel (y = Y_FL3 = 6.38)
    Q([0.0, Y_FL3, 0.0], [HALL_B + 0.4, Y_FL3, 0.0], [HALL_B + 0.4, Y_FL3, HALL_S + 0.4], [0.0, Y_FL3, HALL_S + 0.4], C.soffit)

    // -----------------------------------------------------------------------
    // 3. COLUMNA AZUL CENTRAL Y PORTAL CORPORATIVO ">BCP>" (SIN TAPAR LA "C"!)
    // -----------------------------------------------------------------------
    // La columna azul cilíndrica está centrada en (COL_C, COL_C) = (1.15, 1.15), r = 0.21 m:
    // su cara delantera está en b + s = 2.00.
    // La cenefa frontal ">BCP>" corre sobre la línea b + s = 1.92 (delante de la columna!),
    // envolviendo limpiamente el fuste sin interrumpir jamás el texto "> BCP >".
    blueColumn(COL_C, COL_C, 0.138, Y_FL3, 0.21, 16)

    // Tramo central diagonal de la cenefa ">BCP>" (b+s = 1.92, ancho = 2.94 m)
    const signCenter = wallPlane(-0.08, 2.00, 2.00, -0.08)
    const scW = signCenter.W
    signCenter.box(scW * 0.5, 3.52, -0.18, scW + 0.06, 0.72, 0.36, C.bcpBlue)
    signCenter.box(scW * 0.5, 3.88, -0.18, scW + 0.08, 0.055, 0.40, C.bcpBlueLight)
    signCenter.box(scW * 0.5, 3.15, -0.18, scW + 0.08, 0.055, 0.40, C.bcpBlueDark)

    // Ala izquierda (Montes: de s = 4.48 hasta (-0.08, 2.00))
    const signLeft = wallPlane(0.24, 4.48, -0.08, 2.00)
    signLeft.box(signLeft.W * 0.5, 3.52, -0.18, signLeft.W + 0.06, 0.72, 0.36, C.bcpBlue)
    signLeft.box(signLeft.W * 0.5, 3.88, -0.18, signLeft.W + 0.08, 0.055, 0.40, C.bcpBlueLight)
    signLeft.box(signLeft.W * 0.5, 3.15, -0.18, signLeft.W + 0.08, 0.055, 0.40, C.bcpBlueDark)

    // Ala derecha (Bolívar: de (2.00, -0.08) hasta (4.55, 0.24)) con remate corporativo NARANJA
    const signRight = wallPlane(2.00, -0.08, 4.55, 0.24)
    const srW = signRight.W
    signRight.box(srW * 0.35, 3.52, -0.18, srW * 0.72, 0.72, 0.36, C.bcpBlue)
    signRight.box(srW * 0.85, 3.52, -0.17, srW * 0.32, 0.72, 0.38, C.bcpOrange)
    signRight.box(srW * 0.35, 3.88, -0.18, srW * 0.72, 0.055, 0.40, C.bcpBlueLight)
    signRight.box(srW * 0.85, 3.88, -0.17, srW * 0.32, 0.055, 0.40, C.bcpOrangeLight)

    // -----------------------------------------------------------------------
    // 4. COLUMNATAS AZULES Y PÓRTICOS LATERALES (sin sobresalir sobre ">BCP>")
    // -----------------------------------------------------------------------
    // --- LADO PRESIDENTE MONTES (s = CAN_GAP..WM) ---
    blueColumn(0.32, 4.62, 0.138, Y_BEAM0 + 0.06, 0.195)
    blueColumn(0.32, 5.42, 0.138, Y_BEAM0 + 0.06, 0.195)
    blueColumn(0.32, 7.82, 0.138, Y_BEAM0 + 0.06, 0.195)
    blueColumn(0.32, 11.42, 0.138, Y_BEAM0 + 0.06, 0.195)
    // Viga blanca lateral arrancando recién en CAN_GAP = 2.95 (limpia detrás del extremo izq. de >BCP>)
    prism(0.02, 2.22, Y_BEAM0 + 0.16, Y_BEAM1, CAN_GAP, 4.58, C.stucco, C.stuccoBright, C.soffit, C.stuccoShade)
    prism(0.0, 1.45, Y_BEAM0, Y_BEAM1, 4.55, WM, C.stucco, C.stuccoBright, C.soffit, C.stuccoShade)
    const montesShop = wallPlane(1.35, WM - 0.12, 1.35, 4.65)
    montesShop.panel(montesShop.W * 0.5, 1.80, 0.01, montesShop.W, 3.30, C.glassDeep, 'espejo')
    prism(1.42, PAV_B, 0.14, Y_FL3, 4.65, WM, C.stuccoSide)
    Q([0.0, Y_BEAM0, 4.55], [1.45, Y_BEAM0, 4.55], [1.45, Y_BEAM0, WM], [0.0, Y_BEAM0, WM], C.soffitDark)

    // --- LADO CALLE BOLÍVAR (b = CAN_GAP..WB) ---
    blueColumn(4.72, 0.32, 0.138, Y_BEAM0 + 0.06, 0.195)
    blueColumn(5.50, 0.32, 0.138, Y_BEAM0 + 0.06, 0.195)
    blueColumn(8.05, 0.32, 0.138, Y_BEAM0 + 0.06, 0.195)
    prism(11.68, WB, 0.138, Y_BEAM0 + 0.04, 0.06, 1.45, C.stucco, C.stucco, C.stucco, C.stuccoSide)
    prism(CAN_GAP, 4.68, Y_BEAM0 + 0.16, Y_BEAM1, 0.02, 2.22, C.stucco, C.stuccoBright, C.soffit, C.stuccoShade)
    prism(4.65, WB, Y_BEAM0, Y_BEAM1, 0.0, 1.45, C.stucco, C.stuccoBright, C.soffit, C.stuccoShade)
    const bolShop = wallPlane(4.75, 1.35, 11.68, 1.35)
    bolShop.panel(bolShop.W * 0.5, 1.80, 0.01, bolShop.W, 3.30, C.glassDeep, 'espejo')
    prism(4.75, WB, 0.14, Y_FL3, 1.42, PAV_S, C.stuccoSide)
    Q([4.65, Y_BEAM0, 0.0], [WB, Y_BEAM0, 0.0], [WB, Y_BEAM0, 1.45], [4.65, Y_BEAM0, 1.45], C.soffitDark)

    // -----------------------------------------------------------------------
    // 5. DOS MARQUESINAS CURVAS ACRISTALADAS FLANQUEANDO EL ATRIO (y = 4.18..6.34)
    // -----------------------------------------------------------------------
    const CAN_R = 2.12
    const CAN_SEGS = 10
    // Marquesina izquierda (Presidente Montes: s = CAN_GAP..7.82)
    {
      const s0 = CAN_GAP, s1 = 7.82
      for (let i = 0; i < CAN_SEGS; i++) {
        const a0 = (i / CAN_SEGS) * (PI * 0.5)
        const a1 = ((i + 1) / CAN_SEGS) * (PI * 0.5)
        const b0 = 2.16 - CAN_R * cos(a0), y0 = Y_BEAM1 + CAN_R * sin(a0)
        const b1 = 2.16 - CAN_R * cos(a1), y1 = Y_BEAM1 + CAN_R * sin(a1)
        Q([b0, y0, s1], [b0, y0, s0], [b1, y1, s0], [b1, y1, s1], C.canopyGlass[i % C.canopyGlass.length])
        Q([2.16, Y_BEAM1, s0], [b0, y0, s0], [b1, y1, s0], [2.16, Y_BEAM1, s0], C.canopyEnd)
        Q([2.16, Y_BEAM1, s1], [b1, y1, s1], [b0, y0, s1], [2.16, Y_BEAM1, s1], C.canopyEnd)
      }
      Q([2.16, Y_BEAM1, s1], [2.16, Y_BEAM1, s0], [2.16, Y_FL3, s0], [2.16, Y_FL3, s1], C.glassDeep)
    }
    // Marquesina derecha (Calle Bolívar: b = CAN_GAP..8.12)
    {
      const b0 = CAN_GAP, b1 = 8.12
      for (let i = 0; i < CAN_SEGS; i++) {
        const a0 = (i / CAN_SEGS) * (PI * 0.5)
        const a1 = ((i + 1) / CAN_SEGS) * (PI * 0.5)
        const s0 = 2.16 - CAN_R * cos(a0), y0 = Y_BEAM1 + CAN_R * sin(a0)
        const s1 = 2.16 - CAN_R * cos(a1), y1 = Y_BEAM1 + CAN_R * sin(a1)
        Q([b0, y0, s0], [b1, y0, s0], [b1, y1, s1], [b0, y1, s1], C.canopyGlass[i % C.canopyGlass.length])
        Q([b0, Y_BEAM1, 2.16], [b0, y1, s1], [b0, y0, s0], [b0, Y_BEAM1, 2.16], C.canopyEnd)
        Q([b1, Y_BEAM1, 2.16], [b1, y0, s0], [b1, y1, s1], [b1, Y_BEAM1, 2.16], C.canopyEnd)
      }
      Q([b0, Y_BEAM1, 2.16], [b1, Y_BEAM1, 2.16], [b1, Y_FL3, 2.16], [b0, Y_FL3, 2.16], C.glassDeep)
    }

    // -----------------------------------------------------------------------
    // 6. TERCER NIVEL BLANCO DE ESQUINA, VENTANALES VERTICALES Y CORNISA CLÁSICA
    // -----------------------------------------------------------------------
    const W_Y0 = 7.18, W_Y1 = 9.34
    const WIN_REC = 0.30

    prism(0, PAV_B, Y_FL3, W_Y0, 0, PAV_S, C.stucco, C.stuccoBright, C.soffit, C.stuccoSide)
    prism(0, PAV_B, W_Y1, Y_CORN0, 0, PAV_S, C.stucco, C.stuccoBright, C.stuccoShade, C.stuccoSide)
    prism(WIN_REC, PAV_B, W_Y0, W_Y1, WIN_REC, PAV_S, C.stuccoSide)

    // Machón blanco macizo en la esquina (b = 0..1.68, s = 0..1.65) y remates laterales
    prism(0, 1.68, W_Y0, W_Y1, 0, 1.65, C.stucco, C.stucco, C.stucco, C.stuccoShade)
    prism(0, 1.0, W_Y0, W_Y1, 6.95, PAV_S, C.stucco, C.stucco, C.stucco, C.stuccoShade)
    prism(7.20, PAV_B, W_Y0, W_Y1, 0, 1.0, C.stucco, C.stucco, C.stucco, C.stuccoShade)

    // Cinta de 6 vanos verticales oscuros sobre Presidente Montes (s = 1.65..6.95)
    {
      const sStart = 1.65, sEnd = 6.95, cols = 6, span = (sEnd - sStart) / cols
      const winPlaneM = wallPlane(WIN_REC - 0.02, sEnd, WIN_REC - 0.02, sStart)
      // Cristal oscuro neutro con reflejo frío superior (sin tinte verdoso)
      winPlaneM.panel(winPlaneM.W * 0.5, (W_Y0 + W_Y1) * 0.5, 0.0, winPlaneM.W, W_Y1 - W_Y0, C.glassSlate)
      winPlaneM.panel(winPlaneM.W * 0.5, W_Y1 - 0.52, 0.008, winPlaneM.W, 0.96, C.glassHighlight)
      for (let i = 1; i < cols; i++) {
        const sc = sStart + i * span
        prism(0.02, WIN_REC + 0.02, W_Y0, W_Y1, sc - 0.095, sc + 0.095, C.stucco, C.stucco, C.stucco, C.stuccoShade)
      }
      prism(-0.10, WIN_REC, W_Y0 - 0.11, W_Y0 + 0.02, sStart - 0.08, sEnd + 0.08, C.stuccoBright, C.stuccoBright, C.stuccoShade, C.stuccoShade)
    }

    // Cinta de 6 vanos verticales oscuros sobre Calle Bolívar (b = 1.68..7.20)
    {
      const bStart = 1.68, bEnd = 7.20, cols = 6, span = (bEnd - bStart) / cols
      const winPlaneB = wallPlane(bStart, WIN_REC - 0.02, bEnd, WIN_REC - 0.02)
      winPlaneB.panel(winPlaneB.W * 0.5, (W_Y0 + W_Y1) * 0.5, 0.0, winPlaneB.W, W_Y1 - W_Y0, C.glassSlate)
      winPlaneB.panel(winPlaneB.W * 0.5, W_Y1 - 0.52, 0.008, winPlaneB.W, 0.96, C.glassHighlight)
      for (let i = 1; i < cols; i++) {
        const bc = bStart + i * span
        prism(bc - 0.095, bc + 0.095, W_Y0, W_Y1, 0.02, WIN_REC + 0.02, C.stucco, C.stucco, C.stucco, C.stuccoShade)
      }
      prism(bStart - 0.08, bEnd + 0.08, W_Y0 - 0.11, W_Y0 + 0.02, -0.10, WIN_REC, C.stuccoBright, C.stuccoBright, C.stuccoShade, C.stuccoShade)
    }

    // Moldura de borde inferior del tercer piso
    prism(-0.08, PAV_B + 0.04, Y_FL3, Y_FL3 + 0.17, -0.08, PAV_S + 0.04, C.stuccoBright, C.stuccoBright, C.soffit, C.stuccoShade)

    // Cornisa clásica escalonada envolviendo el pabellón (y = Y_CORN0..Y_CORN1)
    for (const [proj, y0, y1, col] of [
      [0.14, 9.85, 10.02, C.stucco],
      [0.10, 10.02, 10.24, C.stuccoShade],
      [0.30, 10.24, 10.40, C.stucco],
      [0.54, 10.40, 10.60, C.stuccoBright],
      [0.60, 10.60, 10.68, C.stuccoBright],
    ]) {
      prism(-proj, PAV_B + 0.06, y0, y1, -proj, PAV_S + 0.06, col, C.stuccoBright, C.soffit, C.stuccoSide)
    }

    // -----------------------------------------------------------------------
    // 7. CUBIERTA MANSARDA CURVA ALTA DE PIZARRA Y 6 BUHARDILLAS EMPOTRADAS
    // -----------------------------------------------------------------------
    // La mansarda sube hasta Y_ROOF = 14.22 (3.54 m sobre la cornisa) con perfil convexo,
    // coronando ampliamente por encima de las 6 buhardillas exactamente como en las fotos 1, 3 y 4.
    const M_TIERS = 8
    const M_INSET = 2.48
    const mInset = (t) => M_INSET * (1 - cos(t * PI * 0.5))
    for (let k = 0; k < M_TIERS; k++) {
      const t0 = k / M_TIERS, t1 = (k + 1) / M_TIERS
      const y0 = Y_CORN1 + (Y_ROOF - Y_CORN1) * t0
      const y1 = Y_CORN1 + (Y_ROOF - Y_CORN1) * t1
      const in0 = 0.04 + mInset(t0), in1 = 0.04 + mInset(t1)
      const bMax0 = PAV_B - 0.04 - mInset(t0) * 0.28, bMax1 = PAV_B - 0.04 - mInset(t1) * 0.28
      const sMax0 = PAV_S - 0.04 - mInset(t0) * 0.28, sMax1 = PAV_S - 0.04 - mInset(t1) * 0.28
      const colA = C.slate[k % C.slate.length]
      const colB = C.slate[(k + 1) % C.slate.length]
      Q([in0, y0, in0], [bMax0, y0, in0], [bMax1, y1, in1], [in1, y1, in1], colA)
      Q([in0, y0, sMax0], [in0, y0, in0], [in1, y1, in1], [in1, y1, sMax1], colB)
      Q([bMax0, y0, in0], [bMax0, y0, sMax0], [bMax1, y1, sMax1], [bMax1, y1, in1], C.slateDark)
      Q([bMax0, y0, sMax0], [in0, y0, sMax0], [in1, y1, sMax1], [bMax1, y1, sMax1], C.slateDark)
    }
    const topIn = 0.04 + M_INSET
    const topB = PAV_B - 0.04 - M_INSET * 0.28
    const topS = PAV_S - 0.04 - M_INSET * 0.28
    Q([topIn, Y_ROOF, topIn], [topB, Y_ROOF, topIn], [topB, Y_ROOF, topS], [topIn, Y_ROOF, topS], C.slateDeck)

    // 6 buhardillas estilizadas y bien empotradas dentro del faldón de pizarra (y = 10.72..12.46)
    function dormerMontes(sc) {
      const w = 0.86, y0 = Y_CORN1 + 0.04, y1 = Y_CORN1 + 1.72
      const bFront = 0.30, bBack = 1.65
      prism(bFront, bBack, y0, y1, sc - w * 0.5, sc + w * 0.5, C.stucco, C.stuccoBright, C.stuccoShade, C.stuccoShade)
      prism(bFront - 0.11, bBack + 0.02, y1 - 0.02, y1 + 0.12, sc - w * 0.57, sc + w * 0.57, C.stuccoBright, C.stuccoBright, C.soffit, C.stuccoShade)
      prism(bFront - 0.06, bFront + 0.08, y0 - 0.02, y0 + 0.09, sc - w * 0.54, sc + w * 0.54, C.stuccoBright)
      const dp = wallPlane(bFront - 0.015, sc + w * 0.33, bFront - 0.015, sc - w * 0.33)
      dp.box(dp.W * 0.5, (y0 + y1) * 0.5 - 0.02, -0.02, dp.W + 0.04, y1 - y0 - 0.20, 0.05, C.frameDark)
      dp.panel(dp.W * 0.5, (y0 + y1) * 0.5 - 0.02, 0.015, dp.W - 0.04, y1 - y0 - 0.28, C.glassSlate)
    }
    function dormerBolivar(bc) {
      const w = 0.86, y0 = Y_CORN1 + 0.04, y1 = Y_CORN1 + 1.72
      const sFront = 0.30, sBack = 1.65
      prism(bc - w * 0.5, bc + w * 0.5, y0, y1, sFront, sBack, C.stucco, C.stuccoBright, C.stuccoShade, C.stuccoShade)
      prism(bc - w * 0.57, bc + w * 0.57, y1 - 0.02, y1 + 0.12, sFront - 0.11, sBack + 0.02, C.stuccoBright, C.stuccoBright, C.soffit, C.stuccoShade)
      prism(bc - w * 0.54, bc + w * 0.54, y0 - 0.02, y0 + 0.09, sFront - 0.06, sFront + 0.08, C.stuccoBright)
      const dp = wallPlane(bc - w * 0.33, sFront - 0.015, bc + w * 0.33, sFront - 0.015)
      dp.box(dp.W * 0.5, (y0 + y1) * 0.5 - 0.02, -0.02, dp.W + 0.04, y1 - y0 - 0.20, 0.05, C.frameDark)
      dp.panel(dp.W * 0.5, (y0 + y1) * 0.5 - 0.02, 0.015, dp.W - 0.04, y1 - y0 - 0.28, C.glassSlate)
    }
    for (const sc of [2.45, 4.35, 6.25]) dormerMontes(sc)
    for (const bc of [2.52, 4.52, 6.52]) dormerBolivar(bc)

    // -----------------------------------------------------------------------
    // 8. ALA SUR DE BÓVEDA CURVA (Presidente Montes, s = PAV_S..WM)
    // -----------------------------------------------------------------------
    {
      const s0 = PAV_S, s1 = WM
      prism(0.22, WB, Y_BEAM1, 8.20, s0, s1, C.stuccoSide, C.stuccoSide, C.soffit, C.stuccoSide)
      // Ventanal corrido oscuro en el piso intermedio con marco y parteluces
      const swP = wallPlane(0.18, s1 - 0.16, 0.18, s0 + 0.12)
      swP.panel(swP.W * 0.5, 6.55, 0.01, swP.W, 2.04, C.glassSlate)
      swP.panel(swP.W * 0.5, 7.12, 0.018, swP.W, 0.80, C.glassHighlight)
      swP.box(swP.W * 0.5, 7.62, 0.08, swP.W + 0.24, 0.18, 0.22, C.stuccoBright)
      swP.box(swP.W * 0.5, 5.48, 0.06, swP.W + 0.24, 0.16, 0.18, C.stuccoBright)
      // Bóveda curva marrón-gris con faja blanca frontal arqueada (foto 4)
      const vR = 3.65, vY0 = 8.20, vSegs = 10
      for (let i = 0; i < vSegs; i++) {
        const a0 = (i / vSegs) * (PI * 0.5)
        const a1 = ((i + 1) / vSegs) * (PI * 0.5)
        const b0 = 4.20 - vR * cos(a0), y0 = vY0 + vR * sin(a0)
        const b1 = 4.20 - vR * cos(a1), y1 = vY0 + vR * sin(a1)
        const vc = C.vaultRoof[i % C.vaultRoof.length]
        Q([b0, y0, s1], [b0, y0, s0 + 0.28], [b1, y1, s0 + 0.28], [b1, y1, s1], vc)
        // Arco / cornisa blanca frontal que enmarca la bóveda hacia la esquina (foto 4)
        Q([b0 - 0.08, y0 + 0.08, s0 + 0.28], [b0 - 0.08, y0 + 0.08, s0], [b1 - 0.08, y1 + 0.08, s0], [b1 - 0.08, y1 + 0.08, s0 + 0.28], C.stuccoBright)
        Q([4.20, vY0, s0], [b0 - 0.08, y0 + 0.08, s0], [b1 - 0.08, y1 + 0.08, s0], [4.20, vY0, s0], C.stucco)
        Q([4.20, vY0, s1], [b1, y1, s1], [b0, y0, s1], [4.20, vY0, s1], C.stuccoSide)
      }
      // Ventana luneta oscura bajo el arco blanco
      Q([0.52, 8.45, s1 - 0.55], [0.52, 8.45, s0 + 0.50], [1.45, 10.60, s0 + 0.50], [1.45, 10.60, s1 - 0.55], C.glassDeep)
      prism(4.18, WB, 8.20, 11.85, s0, s1, C.stuccoSide, C.slateDeck, C.stuccoSide, C.stuccoSide)
    }

    // -----------------------------------------------------------------------
    // 9. ALA OESTE DE ESCALERA / ANEXO BLANCO (Calle Bolívar, b = PAV_B..WB)
    // -----------------------------------------------------------------------
    {
      const b0 = PAV_B, b1 = WB
      // Cuerpo retranqueado principal (s = 0.48..PAV_S)
      prism(b0, b1, Y_BEAM1, 10.45, 0.48, PAV_S, C.stucco, C.stuccoBright, C.soffit, C.stuccoSide)
      // Remate de torre superior con ventanal abierto de esquina (y = 10.45..13.25)
      prism(b0, b1 - 0.14, 10.45, 10.76, 0.48, PAV_S, C.stuccoBright)
      prism(b0, b1 - 0.14, 12.35, 13.28, 0.48, PAV_S, C.stucco, C.slateDeck, C.stuccoShade, C.stuccoSide)
      prism(b0 + 0.85, b1 - 0.14, 10.76, 12.35, 1.48, PAV_S, C.stuccoSide)
      // Ventanal de esquina superior (cara Bolívar + retorno este visible desde la plaza en foto 3)
      const twBol = wallPlane(b0 + 0.18, 0.62, b1 - 0.52, 0.62)
      twBol.panel(twBol.W * 0.5, 11.55, 0.0, twBol.W, 1.56, C.glassSlate)
      twBol.panel(twBol.W * 0.5, 11.95, 0.01, twBol.W, 0.62, C.glassHighlight)
      const twEast = wallPlane(b0 + 0.18, 1.48, b0 + 0.18, 0.62)
      twEast.panel(twEast.W * 0.5, 11.55, 0.0, twEast.W, 1.56, C.glassDeep)
      // Columna azul-gris fina en la esquina del mirador superior y pilastra oeste
      cylinder(b0 + 0.16, 0.58, 10.76, 12.35, 0.09, 0.09, 0x324b6b, 8)
      prism(b1 - 0.58, b1 - 0.14, 10.74, 12.36, 0.48, 1.48, C.stucco)
      // Ventana intermedia enmarcada sobre el ala oeste (y = 7.25..9.20)
      const annexWin = wallPlane(b0 + 0.48, 0.46, b1 - 0.48, 0.46)
      annexWin.box(annexWin.W * 0.5, 8.22, -0.02, annexWin.W + 0.14, 1.98, 0.10, C.frameMid)
      annexWin.panel(annexWin.W * 0.5, 8.22, 0.02, annexWin.W, 1.84, C.glassSlate)
      annexWin.panel(annexWin.W * 0.5, 8.68, 0.028, annexWin.W, 0.72, C.glassHighlight)
      prism(b0 - 0.02, b1 - 0.12, 13.26, 13.42, 0.42, PAV_S, C.stuccoBright)
    }

    // -----------------------------------------------------------------------
    // 10. TORRE POSTERIOR GRIS CLARA DESPLAZADA AL OESTE (como fotos 1 y 4)
    //     Deja la cúspide de la mansarda recortada limpiamente contra el cielo azul.
    // -----------------------------------------------------------------------
    prism(8.05, WB - 0.10, 10.40, 16.95, 5.20, WM - 0.10, C.towerRear, C.towerRearShade, C.towerRearShade, C.towerRearShade)
    prism(8.85, 11.75, 16.95, 18.65, 6.20, 10.90, C.towerRear, C.towerRearShade, C.towerRearShade, C.towerRearShade)
    prism(9.90, 10.70, 18.65, 19.45, 7.60, 8.45, C.towerRearShade)
    prism(9.80, 10.80, 19.45, 19.62, 7.50, 8.55, C.stuccoShade)
    return
  }

  // =========================================================================
  // PASADA DE DETALLE (detail === true): RÓTULOS, BARANDAS, COSTILLAS Y MOLDURAS
  // =========================================================================

  // 1. LOGOTIPO CORPORATIVO "> BCP >" COMPLETAMENTE LEGIBLE DELANTE DE LA COLUMNA
  {
    const signCenter = wallPlane(-0.08, 2.00, 2.00, -0.08)
    const scW = signCenter.W
    const cx = scW * 0.5
    signCenter.label('BCP', cx, 3.52, 0.024, 1.48, 0.42, 0xffffff)
    // Dos cheurones corporativos naranjas ">" flanqueando "BCP"
    for (const ox of [-0.90, 0.90]) {
      const tip = cx + ox + 0.13
      const back = cx + ox - 0.09
      const mid = 3.52
      signCenter.quad(
        [back, mid + 0.18, 0.022],
        [back + 0.09, mid + 0.18, 0.022],
        [tip, mid, 0.022],
        [tip - 0.09, mid, 0.022],
        C.bcpOrange,
      )
      signCenter.quad(
        [back, mid - 0.18, 0.022],
        [tip - 0.09, mid, 0.022],
        [tip, mid, 0.022],
        [back + 0.09, mid - 0.18, 0.022],
        C.bcpOrange,
      )
    }
  }

  // 2. LETREROS INTERIORES DEL HALL ("BCP" cajero, "Bienvenidos a BCP", puertas)
  {
    const atmPlane = wallPlane(0.85, 4.71, 2.25, 4.71)
    atmPlane.label('BCP', 0.42, 3.04, 0.295, 0.46, 0.13, 0xffffff)
    atmPlane.label('CAJERO', 1.22, 3.04, 0.315, 0.34, 0.08, 0xffffff)
    atmPlane.frame(0.70, 2.02, 0.05, 1.18, 1.72, C.frameDark, 0.045, 0.08)
    atmPlane.panel(0.70, 2.06, 0.045, 0.32, 0.24, 0x3b78b8)

    const rightSignPlane = wallPlane(4.68, 2.25, 4.68, 0.55)
    rightSignPlane.label('Bienvenidos a BCP', 0.85, 2.94, 0.185, 1.34, 0.15, 0xffffff)
    // Placa azul de accesibilidad en el murete bajo derecho (foto 4)
    rightSignPlane.panel(0.55, 0.72, 0.06, 0.28, 0.28, 0x1a5ca8)
    rightSignPlane.panel(0.55, 0.72, 0.068, 0.14, 0.16, 0xffffff)

    const doorPlane = wallPlane(2.02, 4.84, 4.84, 2.02)
    const dW = doorPlane.W
    for (const dx of [-0.07, 0.07]) {
      doorPlane.box(dW * 0.5 + dx, 2.02, 0.065, 0.028, 0.68, 0.045, C.steel)
    }
    doorPlane.label('BANCO DE CRÉDITO', dW * 0.5, 3.24, 0.185, 2.35, 0.15, C.bcpBlue)
  }

  // 3. BARANDAS Y PASAMANOS DE ACERO INOXIDABLE EN ESCALINATA Y PLATAFORMA ATM
  {
    // Baranda tubular horizontal en la plataforma izquierda del cajero (visible en foto 4)
    const bx0 = 0.72, bx1 = 1.46, sz = 3.60
    for (const t of [0, 0.5, 1]) {
      const bx = bx0 + (bx1 - bx0) * t
      strut([bx, 1.12, sz], [bx, 2.00, sz], 0.021, C.steel)
    }
    for (const h of [1.34, 1.56, 1.78, 1.98]) {
      strut([bx0, h, sz], [bx1, h, sz], 0.017, C.steel)
    }
    // Pasamanos inclinados estrictamente paralelos a la escalinata diagonal (centro y laterales)
    const u0 = 2.04, u1 = 3.94
    for (const vOff of [-1.48, 0, 1.48]) {
      const pLo = D(u0, 0.14, vOff), pHi = D(u1, Y_LAND, vOff)
      strut(pLo, D(u0, 1.06, vOff), 0.019, C.steelDark)
      strut(pHi, D(u1, Y_LAND + 0.90, vOff), 0.019, C.steelDark)
      strut(D(u0, 1.04, vOff), D(u1, Y_LAND + 0.88, vOff), 0.022, C.steel)
      strut(D(u0, 0.66, vOff), D(u1, Y_LAND + 0.50, vOff), 0.014, C.steel)
    }
  }

  // 4. COSTILLAS CURVAS Y CORREAS METÁLICAS DE LAS DOS MARQUESINAS ACRISTALADAS
  {
    const CAN_R = 2.135
    const CAN_SEGS = 10
    const Y0 = Y_BEAM1
    const ribsM = 8
    for (let r = 0; r <= ribsM; r++) {
      const sc = CAN_GAP + ((7.82 - CAN_GAP) * r) / ribsM
      for (let i = 0; i < CAN_SEGS; i++) {
        const a0 = (i / CAN_SEGS) * (PI * 0.5)
        const a1 = ((i + 1) / CAN_SEGS) * (PI * 0.5)
        strut(
          [2.16 - CAN_R * cos(a0), Y0 + CAN_R * sin(a0), sc],
          [2.16 - CAN_R * cos(a1), Y0 + CAN_R * sin(a1), sc],
          r === 0 || r === ribsM ? 0.036 : 0.022,
          r === 0 || r === ribsM ? C.aluminumLight : C.aluminum,
        )
      }
    }
    for (let j = 1; j < 5; j++) {
      const a = (j / 5) * (PI * 0.5)
      const bc = 2.16 - CAN_R * cos(a), yc = Y0 + CAN_R * sin(a)
      strut([bc, yc, CAN_GAP], [bc, yc, 7.82], 0.018, C.aluminum)
    }

    const ribsB = 8
    for (let r = 0; r <= ribsB; r++) {
      const bc = CAN_GAP + ((8.12 - CAN_GAP) * r) / ribsB
      for (let i = 0; i < CAN_SEGS; i++) {
        const a0 = (i / CAN_SEGS) * (PI * 0.5)
        const a1 = ((i + 1) / CAN_SEGS) * (PI * 0.5)
        strut(
          [bc, Y0 + CAN_R * sin(a0), 2.16 - CAN_R * cos(a0)],
          [bc, Y0 + CAN_R * sin(a1), 2.16 - CAN_R * cos(a1)],
          r === 0 || r === ribsB ? 0.036 : 0.022,
          r === 0 || r === ribsB ? C.aluminumLight : C.aluminum,
        )
      }
    }
    for (let j = 1; j < 5; j++) {
      const a = (j / 5) * (PI * 0.5)
      const sc = 2.16 - CAN_R * cos(a), yc = Y0 + CAN_R * sin(a)
      strut([CAN_GAP, yc, sc], [8.12, yc, sc], 0.018, C.aluminum)
    }
  }

  // 5. CARPINTERÍA FINA DE VENTANAS, FOCOS DE ATRIO, HILADAS DE PIZARRA Y VITRINAS
  {
    const W_Y0 = 7.18, W_Y1 = 9.34
    for (const fy of [0.28, 0.72]) {
      const yy = W_Y0 + (W_Y1 - W_Y0) * fy
      strut([0.24, yy, 1.66], [0.24, yy, 6.94], 0.02, C.frameDark)
      strut([1.69, yy, 0.24], [7.19, yy, 0.24], 0.02, C.frameDark)
    }
    // Focos interiores del techo del atrio (destellos visibles en el cristal oscuro superior)
    for (const [bx, sx] of [[2.6, 3.4], [3.4, 2.6], [3.3, 3.3], [1.8, 1.8]]) {
      Q(
        [bx - 0.075, Y_FL3 - 0.015, sx - 0.075],
        [bx + 0.075, Y_FL3 - 0.015, sx - 0.075],
        [bx + 0.075, Y_FL3 - 0.015, sx + 0.075],
        [bx - 0.075, Y_FL3 - 0.015, sx + 0.075],
        0xf2f7fc,
      )
    }
    // Limatesa diagonal y juntas horizontales de pizarra en la mansarda
    const M_TIERS = 8, M_INSET = 2.48
    const mInset = (t) => M_INSET * (1 - cos(t * PI * 0.5))
    for (let k = 0; k < M_TIERS; k++) {
      const t0 = k / M_TIERS, t1 = (k + 1) / M_TIERS
      const y0 = Y_CORN1 + (Y_ROOF - Y_CORN1) * t0
      const y1 = Y_CORN1 + (Y_ROOF - Y_CORN1) * t1
      const in0 = 0.03 + mInset(t0), in1 = 0.03 + mInset(t1)
      strut([in0, y0, in0], [in1, y1, in1], 0.04, C.slateDark)
      if (k > 0) {
        strut([in0, y0, in0], [PAV_B - 0.04 - mInset(t0) * 0.28, y0, in0], 0.013, C.slateDark)
        strut([in0, y0, in0], [in0, y0, PAV_S - 0.04 - mInset(t0) * 0.28], 0.013, C.slateDark)
      }
    }
    // Travesaños de las 6 buhardillas
    for (const sc of [2.45, 4.35, 6.25]) {
      strut([0.27, Y_CORN1 + 0.90, sc - 0.28], [0.27, Y_CORN1 + 0.90, sc + 0.28], 0.018, C.frameMid)
    }
    for (const bc of [2.52, 4.52, 6.52]) {
      strut([bc - 0.28, Y_CORN1 + 0.90, 0.27], [bc + 0.28, Y_CORN1 + 0.90, 0.27], 0.018, C.frameMid)
    }
    // Parteluces en la ventana del ala sur (Montes) y columna azul-gris lateral
    const swP = wallPlane(0.18, WM - 0.16, 0.18, PAV_S + 0.12)
    for (const f of [0.25, 0.5, 0.75]) swP.box(swP.W * f, 6.55, 0.035, 0.055, 2.04, 0.06, C.frameDark)
    swP.box(swP.W * 0.5, 6.45, 0.035, swP.W, 0.05, 0.06, C.frameDark)
    cylinder(0.24, PAV_S + 0.12, 5.50, 7.60, 0.085, 0.085, 0x355175, 8)

    // Montantes de las ventanas del ala oeste (Bolívar)
    const twBol = wallPlane(PAV_B + 0.18, 0.62, WB - 0.52, 0.62)
    for (const f of [0.33, 0.67]) twBol.box(twBol.W * f, 11.55, 0.03, 0.05, 1.56, 0.06, C.frameDark)
    twBol.box(twBol.W * 0.5, 11.35, 0.03, twBol.W, 0.05, 0.06, C.frameDark)
    const annexWin = wallPlane(PAV_B + 0.48, 0.46, WB - 0.48, 0.46)
    for (const f of [0.33, 0.67]) annexWin.box(annexWin.W * f, 8.22, 0.04, 0.05, 1.84, 0.06, C.frameDark)
    annexWin.box(annexWin.W * 0.5, 8.10, 0.04, annexWin.W, 0.05, 0.06, C.frameDark)

    // Perfiles metálicos en las vitrinas laterales y carteles promocionales (Montes)
    const montesShop = wallPlane(1.35, WM - 0.12, 1.35, 4.65)
    for (let i = 1; i < 6; i++) {
      montesShop.box((montesShop.W * i) / 6, 1.80, 0.04, 0.05, 3.30, 0.06, C.frameDark)
    }
    montesShop.box(montesShop.W * 0.5, 2.38, 0.04, montesShop.W, 0.06, 0.06, C.frameDark)
    montesShop.panel(montesShop.W * 0.72, 1.24, 0.03, 1.45, 1.85, C.posterRed)
    montesShop.panel(montesShop.W * 0.44, 1.24, 0.03, 1.30, 1.85, C.posterGold)

    const bolShop = wallPlane(4.75, 1.35, 11.68, 1.35)
    for (let i = 1; i < 6; i++) {
      bolShop.box((bolShop.W * i) / 6, 1.80, 0.04, 0.05, 3.30, 0.06, C.frameDark)
    }
    bolShop.box(bolShop.W * 0.5, 2.38, 0.04, bolShop.W, 0.06, 0.06, C.frameDark)
  }
}
