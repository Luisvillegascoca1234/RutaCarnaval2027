import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, revestir } from './octubreNortePiezas'
import { medidor, puerta, sillar } from './octubreSurOficios'
import { tinte } from './piezasAyacuchoMercado'

// Color de muro principal: viene de COLOR_MURO_ESQUINA en octubreSurTrazado.js
// (única constante compartida por las tres caras de la esquina).

// Paleta observada en tomas aéreas del 20-07-2025 (Mapillary, rodolfovar)
// y supuestos coherentes de planta baja.
const MOLDURA = 0xf5f1eb
const FRISO_ROSA = 0xe6c8cc
const MARCO_OSCURO = 0x47352e
const MADERA_PUERTA = 0x5d3628
const ZOCALO = 0x9d948c
const BAJANTE = 0x9b958e

// Cubierta a cuatro aguas rojo rosado con parches grises de pintura gastada.
const TECHO_ROSA = 0xa75259
const TECHO_LIMA = 0x8a3f46
const TECHO_CANAL = 0x833c43
const TECHO_PARC_A = 0xa19a9f
const TECHO_PARC_B = 0xb1aab0
const CANALETA = 0x5c4f4e
const PATIO_MURO = 0xeee9e2
const PATIO_PISO = 0x736c66
const TINACO = 0x26292d

// Geometría real de la manzana 35 en el vértice Ballivián–Tarija.
const CORTE = 2.791
const ANG_INTERIOR = (102.132 * Math.PI) / 180
const BX = Math.cos(ANG_INTERIOR)
const BD = -Math.sin(ANG_INTERIOR)
const ANCHO_BALLIVIAN = 11.563

// Cuerpo volado de planta alta con revoco texturado, cornisa escalonada y friso rosado.
function voladizo(g, detalle, a0, a1, y0, y1, vuelo, muro) {
  const { box, panel, quad } = g
  const w = a1 - a0
  const cx = (a0 + a1) * 0.5
  const h = y1 - y0
  const cy = (y0 + y1) * 0.5
  const tonoLado = tinte(muro, 0.94)
  const tonoBajo = tinte(muro, 0.84)
  if (!detalle) {
    box(cx, cy, vuelo * 0.5, w, h, vuelo, tonoLado)
    // Frente texturado con la misma muestra de cemento que el muro base.
    const tramos = Math.max(1, Math.ceil(w / 5.5))
    for (let i = 0; i < tramos; i++)
      panel(a0 + ((i + 0.5) * w) / tramos, cy, vuelo + 0.005, w / tramos, h, muro, 'cemento')
    // Cielo del voladizo.
    quad([a0, y0 - 0.003, 0], [a1, y0 - 0.003, 0], [a1, y0 - 0.003, vuelo], [a0, y0 - 0.003, vuelo], tonoBajo)
    // Imposta inferior del voladizo.
    box(cx, y0 + 0.08, vuelo + 0.035, w + 0.08, 0.16, 0.09, MOLDURA)
    // Cornisa blanca escalonada y friso rosado suave bajo el alero.
    box(cx, y1 - 0.55, vuelo + 0.045, w + 0.08, 0.14, 0.11, MOLDURA)
    box(cx, y1 - 0.43, vuelo + 0.075, w + 0.12, 0.11, 0.16, MOLDURA)
    box(cx, y1 - 0.21, vuelo + 0.025, w + 0.04, 0.34, 0.06, FRISO_ROSA)
    box(cx, y1 - 0.03, vuelo + 0.055, w + 0.1, 0.08, 0.12, MOLDURA)
    return
  }
  // Filete fino de sombra bajo la cornisa y remate de aristas.
  panel(cx, y1 - 0.63, vuelo + 0.012, w, 0.035, tinte(FRISO_ROSA, 0.82))
  panel(cx, y0 + 0.2, vuelo + 0.012, w, 0.03, tinte(muro, 0.85))
}

// Ventana de planta alta (observada en aéreas 20-07-2025): recercado claro y carpintería oscura.
function ventanaAlta(g, detalle, x, y, b, h, dBase, hojas = 4) {
  const { box, panel } = g
  if (!detalle) {
    // Recercado exterior blanco y alféizar volado.
    box(x, y, dBase + 0.035, b + 0.26, h + 0.24, 0.07, MOLDURA)
    box(x, y - h * 0.5 - 0.11, dBase + 0.09, b + 0.36, 0.11, 0.19, MOLDURA)
    box(x, y + h * 0.5 + 0.12, dBase + 0.07, b + 0.32, 0.09, 0.14, MOLDURA)
    ventana(g, false, x, y, b, h, MARCO_OSCURO, 'visillo', dBase + 0.045, hojas)
    return
  }
  ventana(g, true, x, y, b, h, MARCO_OSCURO, 'visillo', dBase + 0.045, hojas)
  // Montante horizontal superior y batientes oscuros.
  panel(x, y - h * 0.25, dBase + 0.116, b, 0.032, MARCO_OSCURO)
}

// Ventana de planta baja con reja metálica (supuesto coherente en Ballivián y Tarija;
// el vano del chaflán sí es visible en bull_nw_bal_r.jpg).
function ventanaBajaEsquina(g, detalle, x, y, b, h, dBase = 0.02, hojas = 4) {
  const { box } = g
  if (!detalle) {
    box(x, y, dBase + 0.035, b + 0.24, h + 0.22, 0.07, MOLDURA)
    box(x, y - h * 0.5 - 0.1, dBase + 0.085, b + 0.34, 0.11, 0.18, MOLDURA)
    ventana(g, false, x, y, b, h, MARCO_OSCURO, 'visillo', dBase + 0.042, hojas)
    return
  }
  ventana(g, true, x, y, b, h, MARCO_OSCURO, 'visillo', dBase + 0.042, hojas)
  rejas(g, x, y, dBase + 0.165, b + 0.02, h + 0.02, hierro)
}

// Zócalo continuo de cemento/sillar y moldura de remate (supuesto).
function zocaloEsquina(g, detalle) {
  sillar(g, detalle, 0.72, ZOCALO, 0xc3bab0, 2, 0.52, 0.015)
  if (!detalle) {
    g.band(0.74, 0.065, 0.085, 0xddd6ce)
    g.band(3.38, 0.12, 0.075, MOLDURA)
  }
}

// Bajante pluvial alojado en los entrantes.
function bajanteEsquina(g, detalle, a) {
  const { H, box } = g
  if (!detalle) {
    box(a, H * 0.5, 0.09, 0.085, H - 0.16, 0.085, BAJANTE)
    return
  }
  for (let y = 0.55; y < H - 0.25; y += 1.95) box(a, y, 0.085, 0.115, 0.045, 0.13, 0x5c5752)
  box(a, 0.18, 0.145, 0.095, 0.085, 0.17, BAJANTE)
}

// Cubierta completa a cuatro aguas rojo rosado con hueco de patio interior,
// parches grises desgastados hacia Ballivián y Tarija, acanalado en detalle y tinaco negro.
// Se emite una sola vez desde la cara de Tarija (las 3 caras comparten la celda (-10, 18)).
function cubiertaCuatroAguas(g, detalle) {
  const { W, H, quad, round, box } = g
  const muro = g.p.color

  // Coordenadas oblicuas (s, t) desde la esquina virtual sin chaflán:
  // s avanza al sur por Tarija (0..E_S), t avanza al este por Ballivián (0..E_E).
  const toAD = (s, t) => [s - CORTE + t * BX, t * BD]
  const P = (s, t, y) => {
    const [a, d] = toAD(s, t)
    return [a, y, d]
  }

  const E_S = CORTE + W // ~19.40 m (medianera sur con vecina rosada)
  const E_E = CORTE + ANCHO_BALLIVIAN // ~14.35 m (medianera este con tapiaBalconesSur)

  // Patio rectangular interior medido en z20_center_r.jpg y bull_nw_bal_r.jpg.
  const sN = 7.4
  const sS = 13.4
  const tW = 5.8
  const tE = 9.0

  const y0 = H + 0.04
  const y1 = H + 1.88
  const vuelo = 0.573 // 0.56 m perpendicular a la fachada
  // Línea de alero del chaflán con el mismo vuelo perpendicular (0.56 m) e inglete exacto.
  const kCh = 2.473 // s + t = CORTE - 2 * 0.446 = 1.90 -> en s=-0.573 da t=2.473

  // Faldón bilineal entre borde de alero [p0, p1] y borde de patio [q0, q1]
  // con altura interpolada y parches de desgaste opcionales.
  const faldon = (p0, p1, q0, q1, col, parches = [], { paso = 0.28, sinCanal = false } = {}) => {
    const lerp2 = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
    const en = (u, v, dy = 0) => {
      const a = lerp2(p0, p1, u)
      const b = lerp2(q0, q1, u)
      const [s, t] = lerp2(a, b, v)
      return P(s, t, y0 + (y1 - y0) * v + dy)
    }
    if (!detalle) {
      quad(en(0, 0), en(1, 0), en(1, 1), en(0, 1), col)
      for (const [u0, u1, v0, v1, pc] of parches)
        quad(en(u0, v0, 0.016), en(u1, v0, 0.016), en(u1, v1, 0.016), en(u0, v1, 0.016), pc)
      return
    }
    if (sinCanal) return
    const [a0, d0] = toAD(...p0)
    const [a1, d1] = toAD(...p1)
    const L = Math.hypot(a1 - a0, d1 - d0)
    const n = Math.max(2, Math.round(L / paso))
    for (let i = 0; i < n; i++) {
      const u0 = (i + 0.34) / n
      const u1 = (i + 0.66) / n
      quad(en(u0, 0.01, 0.026), en(u1, 0.01, 0.026), en(u1, 0.99, 0.026), en(u0, 0.99, 0.026), TECHO_CANAL)
    }
  }

  // Remate vertical (canaleta / cenefa) y cielo del alero a lo largo de un tramo [p0, p1].
  const cenefa = (p0, p1, m0, m1) => {
    quad(P(p0[0], p0[1], y0 - 0.14), P(p1[0], p1[1], y0 - 0.14), P(p1[0], p1[1], y0 + 0.03), P(p0[0], p0[1], y0 + 0.03), CANALETA)
    quad(P(m0[0], m0[1], y0 - 0.13), P(m1[0], m1[1], y0 - 0.13), P(p1[0], p1[1], y0 - 0.13), P(p0[0], p0[1], y0 - 0.13), tinte(MOLDURA, 0.82))
  }

  // Limatesa diagonal entre un vértice exterior p y un vértice del patio q.
  const limatesa = (p, q) => {
    const [a0, d0] = toAD(...p)
    const [a1, d1] = toAD(...q)
    const dx = a1 - a0
    const dz = d1 - d0
    const L = Math.hypot(dx, dz) || 1
    const nx = (-dz / L) * 0.1
    const nz = (dx / L) * 0.1
    quad(
      [a0 - nx, y0 + 0.04, d0 - nz],
      [a0 + nx, y0 + 0.04, d0 + nz],
      [a1 + nx, y1 + 0.05, d1 + nz],
      [a1 - nx, y1 + 0.05, d1 - nz],
      TECHO_LIMA,
    )
  }

  // Coordenadas de borde del alero con los entrantes reales de Ballivián y Tarija.
  const B_ch = [-vuelo, kCh]
  const B_e1a = [-vuelo, CORTE + 0.05]
  const B_e1b = [0.02, CORTE + 0.05]
  const B_e1c = [0.02, CORTE + 1.42]
  const B_e1d = [-vuelo, CORTE + 1.42]
  const B_E = [-vuelo, E_E]

  const T_ch = [kCh, -vuelo]
  // Tramos de Tarija (s = CORTE + a): entrantes en a=[0..1.30], [5.85..7.35], [12.40..13.70].
  const s1a = CORTE + 0.05, s1b = CORTE + 1.3
  const s2a = CORTE + 5.85, s2b = CORTE + 7.35
  const s3a = CORTE + 12.4, s3b = CORTE + 13.7

  const C_NW = [sN, tW]
  const C_NE = [sN, tE]
  const C_SW = [sS, tW]
  const C_SE = [sS, tE]

  // 1. Faldón del chaflán (triángulo desde el alero del chaflán al vértice NO del patio).
  faldon(B_ch, T_ch, C_NW, C_NW, tinte(TECHO_ROSA, 0.98), [[0.2, 0.72, 0.08, 0.42, TECHO_PARC_A]])

  // 2. Faldón Norte (Ballivián), con el quiebro del entrante junto al chaflán y
  //    parches grises desgastados (muy visibles en bull_nw_bal_r.jpg).
  const bSplit0 = (CORTE + 0.05 - kCh) / (E_E - kCh)
  const bSplit1 = (CORTE + 1.42 - kCh) / (E_E - kCh)
  const qB0 = [sN, tW + (tE - tW) * bSplit0]
  const qB1 = [sN, tW + (tE - tW) * bSplit1]
  const yBIn = y0 + ((0.02 + vuelo) / (sN + vuelo)) * (y1 - y0) * 0.72
  // Tramo corto entre el chaflán y el arranque del entrante de Ballivián.
  faldon(B_ch, B_e1a, C_NW, qB0, TECHO_ROSA)
  // Tramo remetido del entrante de Ballivián (altura interpolada exacta).
  {
    const lerp2 = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
    const en = (u, v, dy = 0) => {
      const a = lerp2(B_e1b, B_e1c, u)
      const b = lerp2(qB0, qB1, u)
      const [s, t] = lerp2(a, b, v)
      return P(s, t, yBIn + (y1 - yBIn) * v + dy)
    }
    if (!detalle) {
      quad(en(0, 0), en(1, 0), en(1, 1), en(0, 1), tinte(TECHO_ROSA, 1.01))
      quad(P(...B_e1b, y0 - 0.1), P(...B_e1c, y0 - 0.1), P(...B_e1c, yBIn + 0.02), P(...B_e1b, yBIn + 0.02), CANALETA)
      // Costados del recorte en el entrante de Ballivián.
      quad(P(...B_e1a, y0 - 0.12), P(...B_e1b, y0 - 0.12), P(...B_e1b, yBIn), P(...B_e1a, y0), CANALETA)
      quad(P(...B_e1c, y0 - 0.12), P(...B_e1d, y0 - 0.12), P(...B_e1d, y0), P(...B_e1c, yBIn), CANALETA)
      cenefa(B_ch, B_e1a, [0, CORTE], [0, CORTE + 0.05])
    } else {
      const n = 5
      for (let i = 0; i < n; i++)
        quad(en((i + 0.34) / n, 0.01, 0.026), en((i + 0.66) / n, 0.01, 0.026), en((i + 0.66) / n, 0.99, 0.026), en((i + 0.34) / n, 0.99, 0.026), TECHO_CANAL)
    }
  }
  // Paño principal sobre los 3 vanos de Ballivián con amplios parches grises gastados.
  faldon(
    B_e1d,
    B_E,
    qB1,
    C_NE,
    tinte(TECHO_ROSA, 1.03),
    [
      [0.14, 0.48, 0.22, 0.56, TECHO_PARC_A],
      [0.24, 0.42, 0.3, 0.48, TECHO_PARC_B],
      [0.54, 0.92, 0.06, 0.44, TECHO_PARC_A],
      [0.64, 0.86, 0.12, 0.35, TECHO_PARC_B],
      [0.72, 0.96, 0.44, 0.72, TECHO_PARC_A],
    ],
  )

  // 3. Faldón Oeste (Tarija), recortado en los 3 entrantes (especialmente el entrante 2
  //    junto al tinaco negro, visible en bull_nw_tar_r.jpg y z20_center_r.jpg).
  const fracT = (s) => Math.max(0, Math.min(1, (s - kCh) / (E_S - kCh)))
  const qT = (s) => [sN + (sS - sN) * fracT(s), tW]
  const tramosTarija = [
    [kCh, s1a, -vuelo, []],
    [s1a, s1b, 0.02, []],
    [s1b, s2a, -vuelo, [[0.35, 0.88, 0.52, 0.86, TECHO_PARC_A]]],
    [s2a, s2b, 0.24, []], // Entrante 2 profundo junto al tinaco
    [
      s2b,
      s3a,
      -vuelo,
      [
        [0.05, 0.44, 0.44, 0.9, TECHO_PARC_A],
        [0.14, 0.35, 0.54, 0.82, TECHO_PARC_B],
      ],
    ],
    [s3a, s3b, 0.04, []], // Entrante 3
    [s3b, E_S, -0.46, []], // Cuerpo sur junto a la vecina rosada
  ]
  for (const [sa, sb, tv, parches] of tramosTarija) {
    const dy0 = tv > -vuelo ? ((tv + vuelo) / (tW + vuelo)) * (y1 - y0) * 0.72 : 0
    const yEdge = y0 + dy0
    const lerp2 = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
    const p0 = [sa, tv], p1 = [sb, tv], q0 = qT(sa), q1 = qT(sb)
    const en = (u, v, dy = 0) => {
      const a = lerp2(p0, p1, u)
      const b = lerp2(q0, q1, u)
      const [s, t] = lerp2(a, b, v)
      return P(s, t, yEdge + (y1 - yEdge) * v + dy)
    }
    if (!detalle) {
      quad(en(0, 0), en(1, 0), en(1, 1), en(0, 1), TECHO_ROSA)
      for (const [u0, u1, v0, v1, pc] of parches)
        quad(en(u0, v0, 0.016), en(u1, v0, 0.016), en(u1, v1, 0.016), en(u0, v1, 0.016), pc)
      if (tv < 0) cenefa(p0, p1, [sa, 0], [sb, 0])
      else {
        // Borde remetido del recorte de cubierta.
        quad(P(sa, tv, y0 - 0.1), P(sb, tv, y0 - 0.1), P(sb, tv, yEdge + 0.02), P(sa, tv, yEdge + 0.02), CANALETA)
      }
    } else {
      const n = Math.max(1, Math.round((sb - sa) / 0.28))
      for (let i = 0; i < n; i++) {
        const u0 = (i + 0.34) / n
        const u1 = (i + 0.66) / n
        quad(en(u0, 0.01, 0.026), en(u1, 0.01, 0.026), en(u1, 0.99, 0.026), en(u0, 0.99, 0.026), TECHO_CANAL)
      }
    }
  }
  // Costados verticales de los recortes en el faldón de Tarija (para cerrar el escalón de cubierta).
  if (!detalle) {
    for (const [sCut, tOut, tIn] of [
      [s1a, -vuelo, 0.02],
      [s1b, -vuelo, 0.02],
      [s2a, -vuelo, 0.24],
      [s2b, -vuelo, 0.24],
      [s3a, -vuelo, 0.04],
      [s3b, -0.46, 0.04],
    ]) {
      const yIn = y0 + ((tIn + vuelo) / (tW + vuelo)) * (y1 - y0) * 0.72
      quad(P(sCut, tOut, y0 - 0.12), P(sCut, tIn, y0 - 0.12), P(sCut, tIn, yIn), P(sCut, tOut, y0), CANALETA)
    }
  }

  // 4. Faldón Sur (contra la vecina rosada y fondo de manzana).
  const T_S = [E_S, -0.46]
  const S_E = [E_S, E_E]
  faldon(T_S, S_E, C_SW, C_SE, tinte(TECHO_ROSA, 0.93), [[0.18, 0.55, 0.15, 0.45, TECHO_PARC_A]])

  // 5. Faldón Este (hacia el patio vecino de zinc en Ballivián).
  faldon(S_E, B_E, C_SE, C_NE, tinte(TECHO_ROSA, 0.89))

  if (!detalle) {
    // Cenefa y cielo de alero en chaflán y Ballivián.
    cenefa(B_ch, T_ch, [0, CORTE], [CORTE, 0])
    cenefa(B_e1d, B_E, [0, CORTE + 1.42], [0, E_E])
    // Limatesas diagonales y cumbrera perimetral del patio.
    limatesa(T_ch, C_NW)
    limatesa(B_ch, C_NW)
    limatesa(B_E, C_NE)
    limatesa(T_S, C_SW)
    limatesa(S_E, C_SE)

    // Borde superior y muros interiores del patio (blanco claro medido en foto: ~250,247,243).
    const patioAnillo = [C_NW, C_SW, C_SE, C_NE]
    for (let i = 0; i < 4; i++) {
      const p = patioAnillo[i]
      const q = patioAnillo[(i + 1) % 4]
      // Cara interior del muro del patio desde el suelo hasta el borde del techo.
      quad(P(...p, 0.2), P(...q, 0.2), P(...q, y1), P(...p, y1), i % 2 ? tinte(PATIO_MURO, 0.94) : PATIO_MURO)
      // Remate de lata del borde del patio.
      quad(P(...p, y1 - 0.08), P(...q, y1 - 0.08), P(...q, y1 + 0.06), P(...p, y1 + 0.06), TECHO_LIMA)
    }
    // Piso del patio interior.
    quad(P(...C_NW, 0.2), P(...C_SW, 0.2), P(...C_SE, 0.2), P(...C_NE, 0.2), PATIO_PISO)

    // Cierre de medianeras traseras (este y sur) más allá del fondo base (5.2 m)
    // para evitar huecos visibles al rodear la casa o verla sobre las vecinas más bajas.
    const medColor = tinte(muro, 0.93)
    quad(P(4.8, E_E, 0), P(E_S, E_E, 0), P(E_S, E_E, y0), P(4.8, E_E, y0), medColor)
    quad(P(E_S, 4.8, 0), P(E_S, E_E, 0), P(E_S, E_E, y0), P(E_S, 4.8, y0), tinte(medColor, 0.95))
    // Cierre bajo el alero este y sur.
    quad(P(0, E_E, H), P(E_S, E_E, H), P(E_S, E_E, y0), P(0, E_E, y0), tinte(muro, 0.9))
    quad(P(E_S, -0.46, H), P(E_S, E_E, H), P(E_S, E_E, y0), P(E_S, -0.46, y0), tinte(muro, 0.88))

    // Tinaco negro sobre el faldón de Tarija junto al entrante 2 (visible en bull_nw_tar_r.jpg).
    const [ta, td] = toAD(9.9, 2.35)
    const yTin = y0 + ((2.35 + vuelo) / (tW + vuelo)) * (y1 - y0) - 0.1
    box(ta, yTin - 0.12, td, 1.05, 0.36, 1.05, 0x8a837c)
    round(ta, yTin + 0.02, yTin + 0.98, td, 0.46, TINACO, 0.44, 12)
    round(ta, yTin + 0.98, yTin + 1.14, td, 0.44, 0x1c1e21, 0.22, 12)
    return
  }

  // Galería sombreada en el interior del patio (pasada de detalle).
  const patioAnillo = [C_NW, C_SW, C_SE, C_NE]
  for (let i = 0; i < 4; i++) {
    const p = patioAnillo[i]
    const q = patioAnillo[(i + 1) % 4]
    quad(P(...p, 3.35), P(...q, 3.35), P(...q, 3.55), P(...p, 3.55), 0xcbc4ba)
  }
}

// Casa esquinera de Ballivián y Tarija (las 3 caras: chaflán, Ballivián y Tarija).
function esquinaBallivianTarija(g, detalle) {
  const { p, W, H, box, panel } = g
  const muro = p.color

  if (p.ochava) {
    // Chaflán: cuerpo volado central flanqueado por entrantes y dos ventanas anchas
    // superpuestas (observado en bull_nw_bal_r.jpg; zócalo y reja baja supuestos).
    zocaloEsquina(g, detalle)
    const a0 = 0.52
    const a1 = W - 0.52
    const cx = W * 0.5
    // Cuerpo bajo del chaflán ligeramente saliente bajo el voladizo superior.
    if (!detalle) {
      box(cx, 2.08, 0.09, a1 - a0, 2.72, 0.18, tinte(muro, 0.96))
      panel(cx, 2.08, 0.184, a1 - a0, 2.72, muro, 'cemento')
    }
    voladizo(g, detalle, a0, a1, 3.45, H, 0.44, muro)
    // Dos ventanas anchas de 4 hojas, una encima de otra.
    ventanaAlta(g, detalle, cx, 5.26, Math.min(2.42, a1 - a0 - 0.65), 1.48, 0.44, 4)
    ventanaBajaEsquina(g, detalle, cx, 2.08, Math.min(2.42, a1 - a0 - 0.65), 1.38, 0.18, 4)
    return
  }

  if (p.calle === 'BALLIVIÁN') {
    // Fachada de Ballivián (a=0 este junto a tapiaBalconesSur; a=W chaflán).
    // Entrante junto al chaflán + cuerpo volado con 3 ventanas altas (bull_nw_bal_r.jpg).
    // Planta baja supuesta coherente (puerta y 2 ventanas con reja; sin portón frente al auto aparcado).
    zocaloEsquina(g, detalle)
    const a0 = 0.18
    const a1 = W - 1.45
    voladizo(g, detalle, a0, a1, 3.45, H, 0.44, muro)

    const bTramo = (a1 - a0) / 3
    for (let i = 0; i < 3; i++) {
      const x = a0 + bTramo * (i + 0.5)
      const anchoV = Math.min(2.08, bTramo - 0.95)
      ventanaAlta(g, detalle, x, 5.26, anchoV, 1.48, 0.44, 4)
      // Planta baja supuesta: puerta peatonal en el eje cercano al chaflán, ventanas con reja en centro y este.
      if (i === 2) puerta(g, detalle, x, 1.42, 2.72, MADERA_PUERTA, MOLDURA, 0.12)
      else ventanaBajaEsquina(g, detalle, x, 1.98, Math.min(1.96, anchoV), 1.4, 0.02, 4)
    }
    // Bajante y medidor en el entrante junto al chaflán (supuesto).
    bajanteEsquina(g, detalle, W - 0.18)
    if (detalle) medidor(g, W - 0.72, 1.38)
    return
  }

  // Fachada de Tarija (a=0 chaflán; a=W sur hacia vecinaRosaTarija).
  // 3 cuerpos volados separados por 3 entrantes (observado en bull_nw_tar_r.jpg y bull_w3_tar_r.jpg).
  zocaloEsquina(g, detalle)

  // Escala proporcional si el ancho final varía ligeramente de 16.6 m.
  const k = W / 16.6
  const x1a = 1.3 * k, x1b = 5.85 * k
  const x2a = 7.35 * k, x2b = 12.4 * k
  const x3a = 13.7 * k, x3b = W - 0.14

  voladizo(g, detalle, x1a, x1b, 3.45, H, 0.44, muro)
  voladizo(g, detalle, x2a, x2b, 3.45, H, 0.44, muro)
  voladizo(g, detalle, x3a, x3b, 3.45, H, 0.4, muro)

  // Ventanas altas observadas en los tres cuerpos volados (2 + 2 + 1).
  ventanaAlta(g, detalle, x1a + (x1b - x1a) * 0.27, 5.26, 1.54, 1.48, 0.44, 3)
  ventanaAlta(g, detalle, x1a + (x1b - x1a) * 0.73, 5.26, 1.54, 1.48, 0.44, 3)
  ventanaAlta(g, detalle, x2a + (x2b - x2a) * 0.27, 5.26, 1.62, 1.48, 0.44, 3)
  ventanaAlta(g, detalle, x2a + (x2b - x2a) * 0.73, 5.26, 1.62, 1.48, 0.44, 3)
  ventanaAlta(g, detalle, (x3a + x3b) * 0.5, 5.26, Math.min(1.68, x3b - x3a - 0.8), 1.48, 0.4, 3)

  // Ventana estrecha remetida en el entrante 2 (supuesto de caja de escalera/patio).
  ventanaAlta(g, detalle, (x1b + x2a) * 0.5, 5.2, 0.68, 1.32, 0.02, 2)

  // Planta baja supuesta coherente en Tarija: puerta bajo cuerpo 1, portón principal al patio
  // bajo cuerpo 2, ventanas con reja y bajantes en los entrantes.
  puerta(g, detalle, x1a + (x1b - x1a) * 0.27, 1.36, 2.72, MADERA_PUERTA, MOLDURA, 0.12)
  ventanaBajaEsquina(g, detalle, x1a + (x1b - x1a) * 0.73, 1.98, 1.54, 1.4, 0.02, 3)
  puerta(g, detalle, (x2a + x2b) * 0.5, 2.42, 2.82, MADERA_PUERTA, MOLDURA, 0.14)
  ventanaBajaEsquina(g, detalle, (x3a + x3b) * 0.5, 1.98, Math.min(1.64, x3b - x3a - 0.85), 1.4, 0.02, 3)

  bajanteEsquina(g, detalle, 0.18)
  bajanteEsquina(g, detalle, x1b + 0.18)
  bajanteEsquina(g, detalle, x2b + 0.18)
  if (detalle) medidor(g, (x1b + x2a) * 0.5 + 0.15, 1.38)

  // Cubierta unificada a cuatro aguas + patio + tinaco + cierres traseros.
  cubiertaCuatroAguas(g, detalle)
}

// Vecina inmediata al sur por Tarija: casa rosada oscura/malva de dos cuerpos volados
// con ventanas de recercado blanco y planta baja clara (observada en Street View ago 2015
// d0TgncJBdu0wlbfzBq0F8w y Mapillary 20-07-2025 bull_nw_tar_r.jpg).
function vecinaRosaTarija(g, detalle) {
  const { W, H, p, box, panel, quad, round } = g
  const rosa = p.color
  const cremaBaja = 0xe4ddd3
  const norte = !!p.norte
  const vuelo = 0.48
  const a0 = norte ? 0.22 : 0.24
  const a1 = norte ? W - 0.55 : W - 0.12
  const cx = (a0 + a1) * 0.5
  const bw = a1 - a0

  if (!detalle) {
    // Planta baja remetida en crema claro con zócalo gris suave (visible en SV 2015).
    panel(W * 0.5, 1.52, 0.008, W, 3.04, cremaBaja, 'cemento')
    revestir(g, 0.56, 0x958c85, 'cemento', 0.118, 0.014)
    // Cuerpo volado superior en rosa antiguo/malva.
    box(cx, (2.98 + H) * 0.5, vuelo * 0.5, bw, H - 2.98, vuelo, tinte(rosa, 0.94))
    panel(cx, (2.98 + H) * 0.5, vuelo + 0.005, bw, H - 2.98, rosa, 'cemento')
    quad([a0, 2.977, 0], [a1, 2.977, 0], [a1, 2.977, vuelo], [a0, 2.977, vuelo], tinte(rosa, 0.8))
    // Pretil escalonado superior en el mismo tono rosado.
    box(cx, H - 0.14, vuelo + 0.035, bw + 0.06, 0.28, 0.08, tinte(rosa, 0.96))
    box(W * 0.5, H + 0.14, -0.04, W, 0.34, 0.22, tinte(rosa, 0.92))
    // Ventana alta con recercado blanco marcado (idéntica a SV 2015).
    const vw = Math.min(1.88, bw - 1.15)
    box(cx, 4.24, vuelo + 0.035, vw + 0.24, 1.38, 0.07, cal)
    box(cx, 3.5, vuelo + 0.08, vw + 0.32, 0.1, 0.16, cal)
    ventana(g, false, cx, 4.24, vw, 1.24, MARCO_OSCURO, 'visillo', vuelo + 0.045, 3)

    // Cubierta de calamina plateada/parda caída hacia atrás tras el pretil (bull_nw_tar_r.jpg).
    const fondo = 7.4
    const yTecho = H - 0.05
    quad([0, yTecho + 0.22, 0.08], [W, yTecho + 0.22, 0.08], [W, yTecho - 0.45, -fondo], [0, yTecho - 0.45, -fondo], norte ? 0xabaeb2 : 0x99908a)
    // Franjas alternas de calamina envejecida (plateada y parda, visibles en bull_nw_tar_r.jpg).
    quad([W * 0.48, yTecho + 0.24, 0.06], [W * 0.96, yTecho + 0.24, 0.06], [W * 0.96, yTecho - 0.43, -fondo], [W * 0.48, yTecho - 0.43, -fondo], 0x76645d)
    if (norte) {
      // Tinaco negro sobre la cubierta de la vecina (visible en bull_nw_tar_r.jpg).
      round(W * 0.65, yTecho - 0.2, yTecho + 0.72, -4.4, 0.42, TINACO, 0.4, 10)
    }
  } else {
    const vw = Math.min(1.88, bw - 1.15)
    ventana(g, true, cx, 4.24, vw, 1.24, MARCO_OSCURO, 'visillo', vuelo + 0.045, 3)
    // Acanalado de la cubierta.
    for (let x = 0.25; x < W - 0.15; x += 0.32)
      quad([x - 0.04, H + 0.19, 0.04], [x + 0.04, H + 0.19, 0.04], [x + 0.04, H - 0.48, -7.35], [x - 0.04, H - 0.48, -7.35], 0x67605c)
  }

  // Planta baja: puerta de madera + ventana enrejada con recercado claro (visible en SV 2015).
  if (norte) {
    puerta(g, detalle, 1.48, 1.16, 2.48, MADERA_PUERTA, cal, 0.09)
    ventanaBajaEsquina(g, detalle, W - 1.75, 1.78, 1.48, 1.28, 0.02, 3)
  } else {
    ventanaBajaEsquina(g, detalle, 1.55, 1.78, 1.42, 1.28, 0.02, 3)
    puerta(g, detalle, W - 1.35, 1.08, 2.48, MADERA_PUERTA, cal, 0.09)
  }
}

export const casaBallivianTarija = {
  esquinaBallivianTarija,
  vecinaRosaTarija,
}
