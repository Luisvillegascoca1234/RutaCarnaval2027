// Colegio Católico San Francisco (lotes -1975, -1963 y -1950) y
// Capilla / Iglesia San Francisco con su atrio abierto y vestíbulo retranqueado (-1988)
// sobre la acera norte de la calle Bolívar entre 6 de Octubre y Soria Galvarro.
// Coordenadas locales de fachada: +X hacia la izquierda (oeste), +Y arriba,
// +Z hacia la calzada (sur).

import { CHAPA, HIERRO, MADERA, MOLDURA, PIEDRA, REVOQUE_VIEJO, TELA } from './materia'

const PI = Math.PI

const C = {
  wall: 0xf2f0eb,
  wallBright: 0xf6f4f0,
  wallShade: 0xe3e0d8,
  soffit: 0xd2cec5,
  plinth: REVOQUE_VIEJO | 0x6b352f,
  marqueeUnder: 0x38221c,
  woodDark: MADERA | 0x3b1e18,
  frame: MADERA | 0x55302a,
  sill: 0x5f5750,
  glass: 0x1e252c,
  glassHi: 0x36444e,
  glassWarm: 0x4b2f31,
  glassWarmHi: 0x613e40,
  iron: HIERRO | 0x2b2c2e,
  pipe: 0x423834,
  poleGrey: 0x9aa0a6,
  lampHead: 0x6f757b,
  red: 0xc2272f,
  yellow: 0xf2c629,
  green: 0x1f7b44,
  guindo: 0x9c323e,
  guindoDark: 0x7c2530,
  stone: 0xa89b88,
  stoneLight: 0xb9ad9b,
  stoneDark: 0x8b7e6c,
  stoneDeep: 0x6e6355,
  wainscot: 0x8c8a84,
  nicheTeal: 0x1e4a59,
  missionGreen: 0x1c6556,
}

function makeHelpers(box, q) {
  function rect(x, y, d, w, h, col) {
    q(
      [x - w * 0.5, y - h * 0.5, d],
      [x + w * 0.5, y - h * 0.5, d],
      [x + w * 0.5, y + h * 0.5, d],
      [x - w * 0.5, y + h * 0.5, d],
      col,
    )
  }

  function sideRect(x, y, z, dz, h, col) {
    q(
      [x, y - h * 0.5, z - dz * 0.5],
      [x, y - h * 0.5, z + dz * 0.5],
      [x, y + h * 0.5, z + dz * 0.5],
      [x, y + h * 0.5, z - dz * 0.5],
      col,
    )
  }

  function line(a, b, r, col) {
    const dx = Math.abs(b[0] - a[0])
    const dy = Math.abs(b[1] - a[1])
    const ux = dx > dy ? 0 : r
    const uy = dx > dy ? r : 0
    q(a, b, [b[0] + ux, b[1] + uy, b[2]], [a[0] + ux, a[1] + uy, a[2]], col)
    if (dx < 0.25) q(a, b, [b[0], b[1] + r, b[2] + r], [a[0], a[1] + r, a[2] + r], col)
  }

  // Ventana institucional oscura siempre por delante del plano de muro z,
  // rehundida limpiamente entre las pilastras blancas y antepechos.
  function windowUnit(x, y, w, h, cols, rows, z = 0.01, warm = false) {
    // Fondo de bastidor oscuro (z..z+0.04)
    box(x, y, z + 0.02, w + 0.08, h + 0.08, 0.04, C.frame)
    // Alféizar y dintel proyectados
    box(x, y - h * 0.5 - 0.04, z + 0.065, w + 0.16, 0.072, 0.14, C.sill)
    box(x, y + h * 0.5 + 0.03, z + 0.045, w + 0.1, 0.055, 0.09, C.frame)

    const glassZ = z + 0.044
    const pw = w / cols
    for (let i = 0; i < cols; i++) {
      const px = x - w * 0.5 + (i + 0.5) * pw
      const baseGlass = warm ? (i === 0 ? C.glassWarm : C.glassWarmHi) : C.glass
      rect(px, y, glassZ, pw - 0.045, h - 0.045, baseGlass)
      // Banda superior con reflejo frío del cielo (o cortina cálida en el voladizo)
      rect(px, y + h * 0.22, glassZ + 0.003, pw - 0.055, h * 0.36, warm ? 0x6b4546 : C.glassHi)
      // Destello diagonal sutil del cristal
      q(
        [px - pw * 0.4, y - h * 0.06, glassZ + 0.006],
        [px + pw * 0.4, y + h * 0.1, glassZ + 0.006],
        [px + pw * 0.4, y + h * 0.24, glassZ + 0.006],
        [px - pw * 0.4, y + h * 0.08, glassZ + 0.006],
        warm ? 0x7b5d5e : 0x566974,
      )
    }
    // Parteluces verticales y travesaños horizontales delante del vidrio
    const mullionZ = glassZ + 0.018
    for (let i = 0; i <= cols; i++) {
      box(x - w * 0.5 + i * pw, y, mullionZ, 0.052, h + 0.04, 0.038, C.frame)
    }
    for (let j = 1; j < rows; j++) {
      const yy = y - h * 0.5 + (h * j) / rows
      box(x, yy, mullionZ, w + 0.04, 0.046, 0.038, C.frame)
    }
    if (h > 1.55) {
      box(x, y + h * 0.29, mullionZ, w + 0.04, 0.038, 0.036, C.frame)
      box(x, y - h * 0.24, mullionZ, w + 0.04, 0.034, 0.034, C.frame)
    }
    for (let i = 0; i < cols; i++) box(x - w * 0.5 + (i + 0.5) * pw, y, mullionZ - 0.004, 0.03, h, 0.03, C.frame)
  }

  // Ventana en muro lateral oeste (mirando hacia el atrio de la Capilla, normal +X)
  function westWindow(x, y, z, w, h, cols, rows) {
    box(x + 0.02, y, z, 0.04, h + 0.08, w + 0.08, C.frame)
    box(x + 0.055, y - h * 0.5 - 0.04, z, 0.12, 0.072, w + 0.16, C.sill)
    sideRect(x + 0.044, y, z, w - 0.04, h - 0.04, C.glass)
    sideRect(x + 0.048, y + h * 0.22, z, w - 0.06, h * 0.34, C.glassHi)
    for (let i = 0; i <= cols; i++) {
      box(x + 0.062, y, z - w * 0.5 + (w * i) / cols, 0.038, h + 0.02, 0.05, C.frame)
    }
    for (let j = 1; j < rows; j++) {
      box(x + 0.062, y - h * 0.5 + (h * j) / rows, z, 0.038, 0.044, w + 0.02, C.frame)
    }
  }

  // Luminaria de brazo metálico curvo (Foto 1 sobre el voladizo y ala este)
  function streetArm(x, y, z0, reach = 1.45, rise = 2.15) {
    box(x, y, z0 + 0.04, 0.14, 0.34, 0.08, C.iron)
    const steps = 8
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps
      const t1 = (i + 1) / steps
      const pt = (t) => [
        x - t * 0.22,
        y + rise * Math.pow(t, 0.78),
        z0 + 0.06 + reach * Math.pow(t, 1.08),
      ]
      const a = pt(t0)
      const b = pt(t1)
      line(a, b, 0.032, C.poleGrey)
      line([a[0] + 0.02, a[1], a[2]], [b[0] + 0.02, b[1], b[2]], 0.032, C.poleGrey)
    }
    const hx = x - 0.24
    const hy = y + rise
    const hz = z0 + 0.06 + reach
    box(hx, hy + 0.03, hz + 0.18, 0.22, 0.11, 0.54, C.lampHead, -0.14)
    box(hx, hy - 0.025, hz + 0.2, 0.16, 0.035, 0.42, 0xf2f4ee, -0.14)
  }

  // Bandera boliviana con pliegues suaves (rojo arriba/izquierda, amarillo centro, verde abajo/derecha)
  function drapedFlag(x, yTop, z, width, height, drop = 0.0, hang = false) {
    const colors = [C.red, C.yellow, C.green]
    const segs = 12
    for (let k = 0; k < 3; k++) {
      for (let i = 0; i < segs; i++) {
        const pt = (u, v) => {
          if (hang) {
            // Bandera colgando en vertical desde el asta inclinada:
            // franjas verticales rojo (izq/+X), amarillo (centro), verde (der/-X)
            const yy = yTop - u * height
            const stripeW = width / 3
            const wave = 0.075 * Math.sin(u * PI * 3.0 + k * 0.45)
            const xx = x + (1.5 - (k + v)) * stripeW + wave * 0.45
            const zz = z + 0.06 + u * 0.18 + 0.065 * Math.cos(u * PI * 2.4 + (k + v) * 0.7)
            return [xx, yy, zz]
          }
          const xx = x + (0.5 - u) * width
          const yy = yTop - (k + v) * (height / 3) - drop * u - 0.06 * Math.sin(u * PI)
          const zz = z + 0.06 * Math.sin(u * PI * 3.2 + k * 0.45) + 0.035 * (k + v) * 0.35
          return [xx, yy, zz]
        }
        q(pt(i / segs, 0), pt((i + 1) / segs, 0), pt((i + 1) / segs, 1), pt(i / segs, 1), TELA | colors[k])
      }
    }
  }

  // Arco semicircular u ojival con relleno opcional
  function arch(x, y, z, r, thick, col, fill, point = 0, segs = 20) {
    const xy = (j, rad, zz = z) => [
      x + rad * Math.cos((PI * j) / segs),
      y + rad * Math.sin((PI * j) / segs) + point * (1 - Math.abs(Math.cos((PI * j) / segs))),
      zz,
    ]
    for (let j = 0; j < segs; j++) {
      q(xy(j, r), xy(j + 1, r), xy(j + 1, r + thick), xy(j, r + thick), col)
      if (fill !== undefined) {
        q([x, y, z - 0.015], xy(j, r, z - 0.015), xy(j + 1, r, z - 0.015), [x, y, z - 0.015], fill)
      }
    }
  }

  return { rect, sideRect, line, windowUnit, westWindow, streetArm, drapedFlag, arch }
}

// --- LOTE -1975: Cuerpo principal de ingreso del Colegio Católico San Francisco ---
export function colegioEntrada(w, box, q) {
  const W = w.width
  const L = W * 0.5
  const H = 13.62
  const X = (t) => W * (0.5 - t)
  const { rect, windowUnit, westWindow, streetArm, drapedFlag } = makeHelpers(box, q)

  // 1. Muro principal plano (cara frontal en z = +0.035 para cubrir sin z-fighting el atlas en z = 0)
  box(0, H * 0.5, -0.075, W, H, 0.22, C.wall)
  // Cornisa superior continua del parapeto
  box(0, H - 0.14, 0.17, W + 0.04, 0.28, 0.34, C.wallBright)
  box(0, H - 0.34, 0.11, W, 0.12, 0.2, C.wallShade)
  // Franjas horizontales de antepecho/losa proyectadas por delante del vidrio (t = 0.38..1.0)
  box(X(0.69), 10.35, 0.11, W * 0.62, 0.96, 0.2, C.wall)
  box(X(0.69), 12.92, 0.11, W * 0.62, 1.38, 0.2, C.wall)

  // 2. MURO LATERAL OESTE EXPUESTO HACIA EL ATRIO DE LA CAPILLA (x = +L, z = 0..-6.6 m)
  const westD = 6.6
  box(L - 0.01, H * 0.5, -westD * 0.5, 0.16, H, westD, C.wall)
  box(L + 0.02, 0.39, -westD * 0.5, 0.14, 0.56, westD, C.plinth)
  box(L + 0.08, H - 0.14, -westD * 0.5, 0.28, 0.28, westD + 0.16, C.wallBright)
  // Tres ventanas oscuras superpuestas en el muro lateral oeste (Foto 5)
  westWindow(L + 0.07, 5.45, -3.25, 2.25, 2.15, 4, 4)
  westWindow(L + 0.07, 8.68, -3.25, 2.25, 1.92, 3, 3)
  westWindow(L + 0.07, 11.55, -3.25, 2.25, 1.24, 3, 2)
  // Ventana baja junto al pilar de piedra de la Capilla
  westWindow(L + 0.07, 1.75, -1.15, 1.25, 1.32, 2, 2)

  // 3. PLANTA BAJA RETRANQUEADA BAJO EL VOLADIZO (y = 0.115..3.48 m, cara en z = +0.035)
  box(X(0.45), 0.39, 0.06, W * 0.9, 0.56, 0.08, C.plinth)
  // Bajante blanca vertical junto al pilar de piedra de la Capilla
  box(X(0.018), 1.82, 0.1, 0.095, 3.38, 0.095, 0xe8e6df)
  // Pequeña caja de medidor a la izquierda de la ventana
  box(X(0.14), 1.55, 0.08, 0.28, 0.38, 0.12, 0x9b9890)
  box(X(0.2), 2.95, 0.09, 0.24, 0.22, 0.12, 0xbab6ae)

  // Ventana rectangular oscura con reja metálica delante (centro-izquierda, Fotos 1 y 2)
  const wx = X(0.39)
  const ww = W * 0.215
  const wy = 1.98
  const wh = 1.98
  windowUnit(wx, wy, ww, wh, 3, 2, 0.04, false)
  for (let i = 0; i <= 10; i++) {
    box(wx - ww * 0.52 + (ww * 1.04 * i) / 10, wy, 0.18, 0.028, wh + 0.12, 0.032, C.iron)
  }
  for (let j = 0; j < 4; j++) {
    box(wx, wy - wh * 0.48 + (wh * 0.96 * j) / 3, 0.185, ww + 0.18, 0.03, 0.034, C.iron)
  }

  // Portón de plancha pintada de rojo óxido: dos hojas con bastidor soldado, bisagras,
  // cerrojo con candado y una puerta de paso a su derecha (vista de agosto de 2015).
  const dx = X(0.675)
  const dw = W * 0.245
  hojaDePlancha(dx + dw * 0.25, dw * 0.485, 2.86, 1)
  hojaDePlancha(dx - dw * 0.25, dw * 0.485, 2.86, -1)
  marcoDePlancha(dx, dw, 2.94)
  box(dx - 0.02, 1.2, 0.165, 0.42, 0.05, 0.05, HIERRO | 0x3a3532)
  box(dx + 0.14, 1.2, 0.17, 0.05, 0.13, 0.06, HIERRO | 0x54504b)
  box(dx + 0.03, 1.1, 0.195, 0.095, 0.115, 0.045, HIERRO | 0xb08d3c)
  for (const k of [-1, 1]) box(dx + 0.03 + k * 0.032, 1.185, 0.195, 0.014, 0.07, 0.014, HIERRO | 0xc9ccce)
  // Avisos pegados, con sus renglones.
  for (const [x, y, b, h] of [[dx + dw * 0.31, 1.62, 0.3, 0.42], [dx + dw * 0.17, 1.56, 0.22, 0.31]]) {
    rect(x, y, 0.148, b, h, 0xeae5db)
    rect(x, y + h * 0.36, 0.152, b * 0.8, h * 0.11, 0x9c323e)
    for (let k = 0; k < 4; k++) rect(x - (k % 2) * b * 0.06, y + h * (0.16 - k * 0.14), 0.152, b * (0.74 - (k % 2) * 0.14), h * 0.045, 0x6d6a66)
  }

  // Puerta de paso a la derecha del portón, de la misma plancha.
  const sx = X(0.865)
  const sw = W * 0.115
  hojaDePlancha(sx, sw * 0.92, 2.5, 1)
  marcoDePlancha(sx, sw, 2.94)
  box(sx, 2.71, 0.08, sw * 0.9, 0.34, 0.05, C.frame)
  for (let i = 0; i < 4; i++) box(sx + sw * (i - 1.5) * 0.22, 2.71, 0.12, 0.022, 0.34, 0.022, HIERRO | 0x6e332a)
  box(sx - sw * 0.33, 1.18, 0.16, 0.05, 0.2, 0.06, HIERRO | 0xb8b2a4)
  rect(sx, 1.86, 0.152, sw * 0.52, 0.42, 0xede8df)
  rect(sx, 1.99, 0.156, sw * 0.44, 0.09, 0x8d2b30)
  for (let k = 0; k < 3; k++) rect(sx, 1.87 - k * 0.07, 0.156, sw * (0.4 - k * 0.05), 0.02, 0x6d6a66)

  function marcoDePlancha(x, b, h) {
    for (const s of [-1, 1]) box(x + s * (b * 0.5 + 0.04), 0.115 + h * 0.5, 0.1, 0.09, h, 0.16, HIERRO | 0x5b2a23)
    box(x, 0.115 + h, 0.1, b + 0.17, 0.09, 0.16, HIERRO | 0x5b2a23)
    box(x, 0.125, 0.12, b, 0.035, 0.2, PIEDRA | 0x8c867b)
  }
  // lado: hacia dónde caen las bisagras (+1, izquierda mirando desde la calle).
  function hojaDePlancha(x, b, h, lado) {
    const y = 0.15 + h * 0.5
    box(x, y, 0.08, b, h, 0.05, CHAPA | 0x7f3a2f)
    for (const k of [-1, 1]) box(x + k * (b * 0.5 - 0.035), y, 0.118, 0.07, h, 0.034, CHAPA | 0x86402f)
    for (const f of [0.012, 0.36, 0.69, 0.988]) box(x, 0.15 + h * f, 0.118, b - 0.06, 0.065, 0.034, CHAPA | 0x86402f)
    // Pliegues de la plancha entre travesaños.
    for (const [f, a] of [[0.186, 0.29], [0.525, 0.27], [0.84, 0.24]])
      for (let i = 1; i < 4; i++) box(x + b * (i / 4 - 0.5), 0.15 + h * f, 0.11, 0.035, h * a, 0.014, CHAPA | 0x6f3128)
    for (const f of [0.14, 0.5, 0.86]) box(x + lado * (b * 0.5 + 0.01), 0.15 + h * f, 0.145, 0.05, 0.15, 0.05, HIERRO | 0x3a2a26)
  }

  // Inicio de la marquesina marrón oscura bajo la caja de escaleras (t = 0.89..1.0)
  box(X(0.945), 3.17, 0.48, W * 0.11, 0.92, 0.92, REVOQUE_VIEJO | 0xd9d4c4)
  box(X(0.945), 3.68, 0.44, W * 0.11, 0.09, 0.98, CHAPA | 0x7b4a40)
  box(X(0.965), 1.56, 0.04, W * 0.065, 2.9, 0.1, C.wallShade)
  box(X(0.965), 0.47, 0.07, W * 0.065, 0.72, 0.1, C.plinth)

  // 4. VOLUMEN BLANCO EN VOLADIZO (y = 3.48..7.52 m, z = 0..+1.24 m, t = 0.0..0.89)
  const cw = W * 0.89
  const cx = X(0.445)
  const cd = 1.24
  box(cx, 5.5, cd * 0.5, cw, 4.04, cd, C.wallBright)
  q(
    [cx - cw * 0.5, 3.475, 0.01],
    [cx + cw * 0.5, 3.475, 0.01],
    [cx + cw * 0.5, 3.475, cd],
    [cx - cw * 0.5, 3.475, cd],
    C.soffit,
  )
  for (let i = 0; i < 4; i++) {
    box(X(0.18 + i * 0.21), 3.46, 0.64, 0.14, 0.03, 0.14, 0xeae7de)
  }
  box(cx, 7.53, cd * 0.5 + 0.015, cw + 0.04, 0.08, cd + 0.05, C.wallShade)
  box(cx, 3.5, cd + 0.01, cw + 0.02, 0.05, 0.05, C.wallShade)

  // Dos ventanas horizontales oscuras de 3 hojas en la mitad superior derecha del voladizo (Foto 2)
  windowUnit(X(0.515), 6.5, W * 0.215, 0.82, 3, 1, cd, true)
  windowUnit(X(0.76), 6.5, W * 0.18, 0.82, 3, 1, cd, false)

  // Baranda metálica ligera sobre el voladizo (y = 7.56..8.56 m)
  const railZ = cd - 0.04
  const railLeft = cx + cw * 0.5 - 0.04
  const railRight = cx - cw * 0.5 + 0.04
  for (const ry of [8.06, 8.54]) {
    box(cx, ry, railZ, cw - 0.04, 0.032, 0.032, C.iron)
    box(railLeft, ry, cd * 0.5, 0.032, 0.032, cd, C.iron)
    box(railRight, ry, cd * 0.5, 0.032, 0.032, cd, C.iron)
  }
  const posts = 9
  for (let i = 0; i <= posts; i++) {
    const px = railRight + ((railLeft - railRight) * i) / posts
    box(px, 8.05, railZ, 0.032, 1.0, 0.032, C.iron)
  }
  box(railLeft, 8.05, cd * 0.45, 0.032, 1.0, 0.032, C.iron)

  // Bandera boliviana colgada sobre la baranda del voladizo (limpiamente por encima de las ventanas!)
  drapedFlag(X(0.48), 8.54, cd + 0.05, W * 0.3, 1.24, 0.1, false)

  // Brazo curvo de luminaria fijado a la esquina superior izquierda del voladizo (Foto 1)
  streetArm(X(0.05), 7.22, cd, 1.48, 2.2)

  // 5. PISOS 3 Y 4 DETRÁS DEL VOLADIZO (y = 7.52..13.62 m)
  // Pilastras blancas proyectadas 0.26 m encuadrando el mural y las ventanas de aulas
  box(X(0.02), 10.55, 0.13, W * 0.04, 6.08, 0.26, C.wall)
  box(X(0.372), 10.55, 0.14, W * 0.06, 6.08, 0.28, C.wall)
  box(X(0.635), 10.55, 0.14, W * 0.058, 6.08, 0.28, C.wall)
  box(X(0.875), 8.65, 0.14, W * 0.048, 9.85, 0.28, C.wall)
  // Pequeño reflector superior izquierdo iluminando el mural (Foto 2)
  box(X(0.075), 13.18, 0.26, 0.05, 0.05, 0.44, C.iron)
  box(X(0.075), 13.12, 0.48, 0.36, 0.24, 0.08, 0x292b2e, 0.45)

  for (const [tc, tw] of [
    [0.508, W * 0.195],
    [0.758, W * 0.188],
  ]) {
    windowUnit(X(tc), 8.72, tw, 2.16, 3, 2, 0.04, false)
    windowUnit(X(tc), 11.55, tw, 1.32, 3, 2, 0.04, false)
  }

  // 6. CAJA DE ESCALERAS CON 3 RANURAS VERTICALES ESTRECHAS CLARAMENTE SEPARADAS (Fotos 1 y 2)
  for (const [sy, sh] of [
    [5.42, 2.26],
    [8.72, 2.16],
    [11.55, 1.32],
  ]) {
    for (let k = 0; k < 3; k++) {
      const sxSlot = X(0.908 + k * 0.032)
      const swSlot = 0.2
      box(sxSlot, sy, 0.055, swSlot + 0.04, sh + 0.05, 0.04, C.frame)
      rect(sxSlot, sy, 0.078, swSlot, sh, C.glass)
      rect(sxSlot, sy + sh * 0.22, 0.081, swSlot - 0.02, sh * 0.34, C.glassHi)
      box(sxSlot, sy, 0.086, swSlot, 0.038, 0.03, C.frame)
    }
    // Dos aletas verticales blancas nítidas entre las tres ranuras
    for (const tf of [0.924, 0.956]) {
      box(X(tf), sy, 0.11, 0.14, sh + 0.16, 0.18, C.wallBright)
    }
  }

  // Bajantes oscuras verticales en esquina oeste y junto a la caja de escaleras
  box(X(0.016), 10.52, 0.25, 0.085, 6.08, 0.085, C.pipe)
  box(X(0.992), 8.45, 0.25, 0.09, 9.95, 0.09, C.pipe)
}

// --- LOTES -1963 y -1950: Ala continua de aulas y marquesina marrón del Colegio San Francisco ---
export function colegioAlaEste(w, box, q, isMiddle) {
  const W = w.width
  const H = 13.62
  const X = (t) => W * (0.5 - t)
  const { rect, windowUnit, streetArm, drapedFlag } = makeHelpers(box, q)

  // 1. Muro principal blanco (cara frontal en z = +0.035 sin z-fighting) y cornisa continua
  box(0, H * 0.5, -0.075, W, H, 0.22, C.wall)
  box(0, H - 0.14, 0.17, W + 0.04, 0.28, 0.34, C.wallBright)
  box(0, H - 0.34, 0.11, W, 0.12, 0.2, C.wallShade)

  // Franjas horizontales de losa proyectadas por delante del vidrio
  box(0, 7.08, 0.1, W, 1.04, 0.2, C.wall)
  box(0, 10.35, 0.1, W, 1.02, 0.2, C.wall)
  box(0, 12.92, 0.1, W, 1.38, 0.2, C.wall)

  // 2. TRES TRAMOS DE AULAS POR LOTE (= 6 tramos totales en el ala este, Fotos 1, 2 y 5)
  const bays = 3
  const span = W / bays
  for (let i = 0; i <= bays; i++) {
    const px = W * 0.5 - i * span
    const pw = i === 0 || i === bays ? 0.42 : 0.68
    box(px, 8.62, 0.14, pw, 9.88, 0.28, C.wall)
  }

  for (let i = 0; i < bays; i++) {
    const bx = W * 0.5 - (i + 0.5) * span
    const bw = span * 0.78
    windowUnit(bx, 5.42, bw, 2.26, 3, 2, 0.04, false)
    windowUnit(bx, 8.72, bw, 2.16, 3, 2, 0.04, false)
    windowUnit(bx, 11.55, bw, 1.32, 3, 2, 0.04, false)
  }

  // 3. MARQUESINA: tableros blancos descascarados bajo un faldón de calamina rojiza.
  // Las tiendas de abajo las monta bolivarTiendas; aquí va su marco (agosto de 2015).
  const cortes = isMiddle ? [0, 0.475, 1] : [0, 0.345, 0.7, 1]
  for (let i = 0; i < cortes.length - 1; i++) {
    const x0 = X(cortes[i]) - 0.05, x1 = X(cortes[i + 1]) + 0.05
    box((x0 + x1) / 2, 3.17, 0.89, x0 - x1, 0.92, 0.1, REVOQUE_VIEJO | 0xd9d4c4)
    box((x0 + x1) / 2, 2.72, 0.89, x0 - x1 + 0.03, 0.05, 0.14, MOLDURA | 0xb9b3a4)
    for (const x of [x0 - 0.04, x1 + 0.04]) box(x, 3.17, 0.46, 0.08, 0.92, 0.84, REVOQUE_VIEJO | 0xc9c3b3)
  }
  q([-W * 0.5, 3.63, 0.97], [W * 0.5, 3.63, 0.97], [W * 0.5, 3.98, 0.06], [-W * 0.5, 3.98, 0.06], CHAPA | 0x7b4a40)
  box(0, 3.62, 0.95, W, 0.045, 0.07, CHAPA | 0x5e362e)
  for (let i = 0; i <= 11; i++) {
    const x = W * (i / 11 - 0.5)
    q([x - 0.025, 3.645, 0.975], [x + 0.025, 3.645, 0.975], [x + 0.025, 3.995, 0.065], [x - 0.025, 3.995, 0.065], CHAPA | 0x8d574b)
  }
  q([-W * 0.5, 2.71, 0.27], [W * 0.5, 2.71, 0.27], [W * 0.5, 2.71, 0.86], [-W * 0.5, 2.71, 0.86], C.marqueeUnder)
  // Cajas de las cortinas metálicas, a la vista bajo el tablero.
  for (let k = 0; k < 5; k++) box(0, 2.54 + k * 0.035, 0.275, W - 0.1, 0.02, 0.022, CHAPA | 0x9a958b)

  // 5. DETALLES ESPECÍFICOS DEL LOTE MEDIO (-1963)
  if (isMiddle) {
    const pipeX = X(0.667)
    box(pipeX, 8.48, 0.24, 0.088, 9.8, 0.088, C.pipe)
    // Segunda bandera boliviana colgando verticalmente (rojo-amarillo-verde, Foto 1)
    box(pipeX + 0.24, 6.28, 0.48, 0.04, 2.25, 0.04, C.iron, 0.34)
    drapedFlag(pipeX + 0.22, 7.05, 0.58, 0.84, 2.2, 0, true)
    // Segundo brazo de luminaria metálica
    streetArm(pipeX - 0.18, 6.85, 0.24, 1.55, 1.85)
    // Pequeño letrero perpendicular blanco/rojo bajo la marquesina (Fotos 1 y 2)
    const signX = X(0.32)
    box(signX, 2.68, 1.12, 0.09, 0.62, 0.54, 0xf2eee5)
    box(signX, 2.68, 0.92, 0.04, 0.05, 0.32, C.iron)
    for (const s of [-1, 1]) {
      box(signX + s * 0.048, 2.74, 1.12, 0.015, 0.22, 0.44, 0xb83035)
    }
    // Tótem azul institucional junto al bordillo (Foto 1 y Foto 5)
    const totemX = X(0.86)
    const totemZ = 3.22
    box(totemX, 1.48, totemZ, 0.075, 2.75, 0.075, C.iron)
    box(totemX, 2.55, totemZ, 0.11, 1.38, 0.88, 0x1e4a84)
    box(totemX, 2.55, totemZ, 0.122, 1.24, 0.78, 0x26599c)
    for (const s of [-1, 1]) {
      box(totemX + s * 0.064, 2.76, totemZ, 0.012, 0.32, 0.07, 0xf2f0eb)
      box(totemX + s * 0.064, 2.81, totemZ, 0.012, 0.07, 0.24, 0xf2f0eb)
      box(totemX + s * 0.064, 2.28, totemZ, 0.012, 0.05, 0.56, 0xdfe6ee)
      box(totemX + s * 0.064, 2.16, totemZ, 0.012, 0.05, 0.44, 0xdfe6ee)
    }
  }
}

// --- LOTE -1988: Capilla / Iglesia San Francisco con Atrio Abierto y Espadaña (Fotos 3, 4 y 5) ---
export function capillaSanFrancisco(w, box, q) {
  const W = w.width
  const L = W * 0.5
  const cx = 0.22
  const backZ = -6.12
  const { rect, sideRect, line, arch } = makeHelpers(box, q)

  // =========================================================================
  // 1. ATRIO ABIERTO: PISO Y MURO LATERAL OESTE (VECINO -1999)
  // =========================================================================
  box(0, 0.11, -3.1, W, 0.06, 6.25, 0xd8d2c6)

  // Muro lateral oeste del atrio (medianera del edificio vecino -1999, Fotos 4 y 5)
  box(L - 0.04, 4.12, -3.1, 0.14, 8.12, 6.25, 0xeae5db)
  box(L - 0.1, 0.4, -3.1, 0.14, 0.56, 6.2, C.plinth)
  box(L - 0.12, 3.92, -3.1, 0.18, 0.16, 6.2, 0xd8d1c2)
  box(L - 0.12, 7.95, -3.1, 0.22, 0.22, 6.25, 0xd8d1c2)
  // Ventana con baranda en el muro lateral oeste (Foto 4)
  box(L - 0.12, 5.55, -2.55, 0.14, 2.35, 1.45, C.frame)
  sideRect(L - 0.195, 5.55, -2.55, 1.28, 2.15, C.glass)
  for (let i = -2; i <= 2; i++) {
    box(L - 0.22, 4.78, -2.55 + i * 0.28, 0.03, 0.78, 0.03, C.iron)
  }
  box(L - 0.22, 5.18, -2.55, 0.04, 0.04, 1.48, C.iron)

  // =========================================================================
  // 2. PORTADA EXTERIOR DE PIEDRA Y REJA EN LA LÍNEA DE ACERA (z ≈ 0, Fotos 4 y 5)
  // =========================================================================
  box(cx, 0.16, 0.22, 5.9, 0.12, 0.92, C.stoneDark)
  box(cx, 0.24, 0.02, 5.3, 0.1, 0.64, C.stone)

  for (const s of [-1, 1]) {
    const px = cx + s * 2.52
    box(px, 0.42, 0.0, 1.18, 0.56, 0.88, C.stoneDark)
    box(px, 0.74, 0.0, 1.06, 0.14, 0.8, C.stone)
    box(px, 2.92, 0.0, 0.94, 4.25, 0.72, C.stone)
    for (let k = -1; k <= 1; k++) {
      box(px + k * 0.24, 2.92, 0.36, 0.13, 4.05, 0.09, k === 0 ? C.stoneLight : C.stoneDark)
    }
    for (let j = 0; j < 8; j++) {
      box(px, 1.15 + j * 0.49, 0.0, 0.96, 0.022, 0.76, C.stoneDeep)
    }
    box(px, 3.02, 0.0, 1.12, 0.18, 0.84, C.stoneLight)
    box(px, 2.88, 0.0, 1.04, 0.1, 0.78, C.stoneDark)
    box(px, 4.98, 0.0, 1.14, 0.22, 0.88, C.stoneLight)
    box(px, 4.82, 0.0, 1.02, 0.14, 0.78, C.stoneDark)
    box(px, 5.82, 0.0, 0.72, 0.34, 0.62, C.stoneDark)
    box(px, 6.08, 0.0, 0.54, 0.18, 0.48, C.stoneLight)
    box(px, 6.26, 0.0, 0.36, 0.18, 0.34, C.stone)
    box(px, 6.42, 0.0, 0.18, 0.14, 0.18, C.stoneLight)
    box(cx + s * 1.72, 5.82, 0.06, 0.36, 0.34, 0.26, 0x3b3e42)
  }

  const archR = 2.02
  const archY = 2.95
  const segs = 22
  for (let i = 0; i < segs; i++) {
    const a0 = (PI * i) / segs
    const a1 = (PI * (i + 1)) / segs
    const x0 = cx + archR * Math.cos(a0)
    const y0 = archY + archR * Math.sin(a0)
    const x1 = cx + archR * Math.cos(a1)
    const y1 = archY + archR * Math.sin(a1)
    const topY = 5.18
    for (const zz of [0.34, -0.34]) {
      q([x0, y0, zz], [x1, y1, zz], [x1, topY, zz], [x0, topY, zz], zz > 0 ? C.stone : C.stoneDark)
    }
    q([x0, y0, -0.34], [x1, y1, -0.34], [x1, y1, 0.34], [x0, y0, 0.34], C.stoneDark)
  }
  arch(cx, archY, 0.36, archR, 0.24, C.stoneLight, undefined, 0, segs)
  arch(cx, archY, 0.39, archR - 0.03, 0.1, C.stoneDeep, undefined, 0, segs)
  arch(cx, archY, -0.36, archR, 0.22, C.stoneDark, undefined, 0, segs)
  box(cx, archY + archR + 0.14, 0.36, 0.34, 0.44, 0.18, C.stoneLight)

  box(cx, 5.26, 0.0, 6.26, 0.22, 0.82, C.stoneDark)
  box(cx, 5.46, 0.0, 6.48, 0.18, 0.94, C.stoneLight)
  box(cx, 5.61, 0.0, 6.32, 0.12, 0.84, C.stone)

  // Reja abierta de hierro forjado
  const gateZ = 0.04
  const barCount = 20
  for (let i = 0; i <= barCount; i++) {
    const gx = cx - 1.98 + (3.96 * i) / barCount
    box(gx, 1.56, gateZ, 0.028, 2.58, 0.03, C.iron)
    q(
      [gx - 0.036, 2.84, gateZ],
      [gx, 3.02, gateZ],
      [gx + 0.036, 2.84, gateZ],
      [gx, 2.8, gateZ],
      C.iron,
    )
    if (i < barCount) {
      const nextX = cx - 1.98 + (3.96 * (i + 1)) / barCount
      line([gx, 2.48, gateZ], [nextX, 2.18, gateZ], 0.016, C.iron)
      line([gx, 2.18, gateZ], [nextX, 2.48, gateZ], 0.016, C.iron)
    }
  }
  for (const gy of [0.34, 1.42, 2.16, 2.5, 2.74]) {
    box(cx, gy, gateZ, 4.02, 0.042, 0.048, C.iron)
  }
  box(cx, 1.96, gateZ + 0.02, 0.05, 0.95, 0.03, 0x3b2c2a)
  box(cx, 2.18, gateZ + 0.02, 0.56, 0.05, 0.03, 0x3b2c2a)

  // Muros bajos blancos, zócalo guindo, pilares con capitel de piedra y rejas laterales
  const flanks = [
    [cx + 3.06, L],
    [-L, cx - 3.06],
  ]
  for (const [x0, x1] of flanks) {
    const fw = x1 - x0
    const fm = (x0 + x1) * 0.5
    box(fm, 0.68, 0.0, fw, 1.12, 0.34, C.wall)
    box(fm, 0.39, 0.01, fw + 0.02, 0.54, 0.38, C.plinth)
    box(fm, 1.26, 0.0, fw + 0.04, 0.09, 0.42, C.stoneLight)
    const fn = Math.max(4, Math.round(fw / 0.22))
    for (let i = 1; i < fn; i++) {
      box(x0 + (fw * i) / fn, 2.02, 0.0, 0.026, 1.48, 0.028, C.iron)
    }
    for (const ry of [1.45, 2.62, 2.74]) {
      box(fm, ry, 0.0, fw - 0.16, 0.034, 0.038, C.iron)
    }
  }
  for (const px of [-L + 0.34, cx - 3.16, cx + 3.16, L - 0.34]) {
    box(px, 1.54, 0.02, 0.48, 2.86, 0.48, C.wall)
    box(px, 0.39, 0.03, 0.52, 0.54, 0.52, C.plinth)
    box(px, 2.98, 0.02, 0.64, 0.16, 0.62, C.stoneLight)
    box(px, 3.12, 0.02, 0.56, 0.12, 0.56, C.stoneDark)
  }

  // =========================================================================
  // 3. FACHADA RETRANQUEADA DE LA CAPILLA CON VESTÍBULO ABIERTO (z = -6.12 m, Foto 3)
  // =========================================================================
  const inR = 1.76
  const inY = 2.68
  const vestBack = backZ - 0.58 // -6.70 m (justo delante del retiro = 6.75 m)

  // Muro blanco dividido alrededor del vano del vestíbulo para que la entrada sea realmente hueca!
  // Cuerpo superior completo (y = 4.46..9.15 m)
  box(0, 6.805, backZ - 0.16, W, 4.69, 0.32, C.wallBright)
  // Ala izquierda inferior (x = cx + inR .. +L, y = 0.12..4.46 m)
  const leftW = L - (cx + inR)
  box(cx + inR + leftW * 0.5, 2.29, backZ - 0.16, leftW, 4.34, 0.32, C.wallBright)
  // Ala derecha inferior (x = -L .. cx - inR, y = 0.12..4.46 m)
  const rightW = cx - inR - -L
  box(-L + rightW * 0.5, 2.29, backZ - 0.16, rightW, 4.34, 0.32, C.wallBright)
  // Enjutas blancas sobre el arco interior (y = 2.68..4.48 m) + bóveda blanca del vestíbulo
  for (let i = 0; i < 20; i++) {
    const a0 = (PI * i) / 20
    const a1 = (PI * (i + 1)) / 20
    const x0 = cx + inR * Math.cos(a0)
    const y0 = inY + inR * Math.sin(a0)
    const x1 = cx + inR * Math.cos(a1)
    const y1 = inY + inR * Math.sin(a1)
    // Enjuta frontal cerrando el hueco entre el arco semicircular y el dintel superior
    q([x0, y0, backZ], [x1, y1, backZ], [x1, 4.5, backZ], [x0, 4.5, backZ], C.wallBright)
    // Intradós abovedado claro del vestíbulo interior (Foto 3)
    q([x0, y0, vestBack], [x1, y1, vestBack], [x1, y1, backZ + 0.24], [x0, y0, backZ + 0.24], 0xe2ddd3)
  }
  // Paredes laterales interiores del vestíbulo
  for (const s of [-1, 1]) {
    box(cx + s * (inR + 0.08), 1.4, (backZ + vestBack) * 0.5, 0.16, 2.6, backZ - vestBack + 0.2, 0xd8d3c9)
  }

  // Molduras horizontales GUINDO a todo lo ancho (Fotos 3 y 5)
  box(0, 6.22, backZ + 0.14, W, 0.18, 0.32, C.guindo)
  box(0, 6.1, backZ + 0.08, W, 0.08, 0.2, C.wallShade)
  box(0, 9.12, backZ + 0.18, W, 0.24, 0.38, C.guindo)
  box(0, 8.96, backZ + 0.1, W, 0.1, 0.24, C.wallShade)

  // ZÓCALO DE PIEDRA GRIS RÚSTICA en ambos flancos (Foto 3)
  for (const [fx0, fx1] of [
    [cx + 2.55, L],
    [-L, cx - 2.55],
  ]) {
    const fw = fx1 - fx0
    const fm = (fx0 + fx1) * 0.5
    box(fm, 1.56, backZ + 0.04, fw, 2.88, 0.12, C.wainscot)
    box(fm, 0.22, backZ + 0.07, fw, 0.2, 0.14, C.guindo)
    for (let row = 0; row < 7; row++) {
      const yy = 0.48 + row * 0.36
      for (let col = 0; col < 5; col++) {
        const bw = fw / 5
        const bx = fx0 + (col + 0.5) * bw + ((row % 2) - 0.5) * 0.12
        if (bx - bw * 0.42 < fx0 || bx + bw * 0.42 > fx1) continue
        const tone = [0x9c9a93, 0x82807a, 0x908e88, 0x76746e][(row * 3 + col) % 4]
        rect(bx, yy, backZ + 0.112, bw * 0.84, 0.28, tone)
      }
    }
  }

  // PORTADA INTERIOR DE PIEDRA CON ARCO ABIERTO Y PUERTAS DE VITRAL (Foto 3)
  for (const s of [-1, 1]) {
    const px = cx + s * 2.18
    box(px, 0.24, backZ + 0.22, 0.96, 0.24, 0.52, C.guindo)
    box(px, 2.38, backZ + 0.18, 0.78, 4.12, 0.42, C.stone)
    for (let k = -1; k <= 1; k++) {
      box(px + k * 0.2, 2.38, backZ + 0.4, 0.1, 3.92, 0.06, k === 0 ? C.stoneLight : C.stoneDark)
    }
    box(px, 4.5, backZ + 0.24, 0.94, 0.2, 0.5, C.stoneLight)
    box(px, 2.66, backZ + 0.24, 0.9, 0.15, 0.46, C.stoneLight)
  }
  box(cx, 4.7, backZ + 0.26, 5.45, 0.18, 0.54, C.guindo)
  box(cx, 4.86, backZ + 0.3, 5.65, 0.16, 0.62, C.guindoDark)

  // Arquivoltas de piedra del arco interior (SIN relleno opaco, dejando ver el vestíbulo abovedado!)
  arch(cx, inY, backZ + 0.26, inR, 0.22, C.stoneLight, undefined, 0, 20)
  arch(cx, inY, backZ + 0.29, inR - 0.04, 0.08, C.stoneDark, undefined, 0, 20)

  // Piso rojo-terracota dentro del vestíbulo
  box(cx, 0.145, (backZ + vestBack) * 0.5 + 0.1, inR * 2.0, 0.05, backZ - vestBack + 0.45, 0x823b36)
  // Fondo oscuro del portal con puertas de madera y vitrales de colores (Foto 3)
  box(cx, 2.34, vestBack - 0.03, inR * 2.08, 4.56, 0.06, 0x161211)
  const stainPalette = [0xa83430, 0xd99e3a, 0x2f5e88, 0x62364c, 0x3b746d, 0xc27430]
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const gx = cx - 1.35 + (col + 0.5) * 0.45
      const gy = 0.72 + row * 0.48
      rect(gx, gy, vestBack + 0.02, 0.37, 0.39, stainPalette[(row * 5 + col * 2) % stainPalette.length])
    }
  }
  for (let col = 0; col <= 6; col++) {
    box(cx - 1.35 + col * 0.45, 1.52, vestBack + 0.035, 0.055, 2.56, 0.05, C.woodDark)
  }
  for (let row = 0; row <= 4; row++) {
    box(cx, 0.52 + row * 0.48, vestBack + 0.035, 2.78, 0.055, 0.05, C.woodDark)
  }
  // Pequeño atril/expositor rojo en el umbral del vestíbulo (Foto 3)
  box(cx - 0.18, 0.76, backZ - 0.18, 0.46, 0.88, 0.22, 0xa2282d)
  box(cx - 0.18, 0.24, backZ - 0.18, 0.5, 0.18, 0.24, C.iron)

  // NICHO IZQUIERDO: CRUZ DE PIEDRA EN RELIEVE BAJO ARCO OSCURO (Foto 3)
  const leftCrossX = cx + 4.22
  arch(leftCrossX, 2.68, backZ + 0.14, 0.84, 0.12, C.nicheTeal, 0x29353a, 0, 14)
  box(leftCrossX, 1.88, backZ + 0.18, 0.44, 1.62, 0.14, 0x767568)
  box(leftCrossX, 2.18, backZ + 0.18, 1.24, 0.36, 0.14, 0x767568)
  box(leftCrossX, 1.88, backZ + 0.25, 0.26, 1.42, 0.05, 0x8d8c7d)
  box(leftCrossX, 2.18, backZ + 0.25, 1.06, 0.22, 0.05, 0x8d8c7d)

  // NICHO DERECHO: CRUZ DE MISIÓN VERDE CON SÍMBOLOS DE LA PASIÓN (Fotos 3 y 5)
  const rightCrossX = cx - 4.18
  box(rightCrossX, 0.28, backZ + 0.26, 0.92, 0.32, 0.46, 0xaba79c)
  arch(rightCrossX, 2.72, backZ + 0.14, 0.86, 0.12, C.nicheTeal, 0x263237, 0, 14)
  box(rightCrossX, 1.78, backZ + 0.28, 0.13, 2.86, 0.13, C.missionGreen)
  box(rightCrossX, 2.48, backZ + 0.28, 1.28, 0.12, 0.12, C.missionGreen)
  box(rightCrossX, 2.95, backZ + 0.35, 0.36, 0.13, 0.04, 0xf2f0eb)
  line([rightCrossX - 0.52, 2.38, backZ + 0.34], [rightCrossX + 0.28, 1.18, backZ + 0.34], 0.025, C.missionGreen)
  line([rightCrossX + 0.52, 2.38, backZ + 0.34], [rightCrossX - 0.28, 1.18, backZ + 0.34], 0.025, C.missionGreen)
  for (const dx of [-0.46, -0.22, 0.0, 0.24, 0.46]) {
    box(rightCrossX + dx, 2.52, backZ + 0.36, 0.11, 0.14, 0.04, 0xeae6dc)
  }

  // VENTANAL GÓTICO TRIPARTITO (TRÍFORA OJIVAL) CON ARCO GUARDAPOLVO GUINDO (Fotos 3 y 5)
  const winBase = 6.32
  const lancets = [
    [cx, 1.12, 7.62, 0.48],
    [cx - 0.92, 0.48, 7.36, 0.28],
    [cx + 0.92, 0.48, 7.36, 0.28],
  ]
  for (const [lx, lw, springY, apex] of lancets) {
    box(lx, (winBase + springY) * 0.5, backZ + 0.06, lw, springY - winBase, 0.18, 0x1d3b46)
    arch(lx, springY, backZ + 0.15, lw * 0.5, 0.1, C.guindo, 0x20424e, apex, 14)
    rect(lx, (winBase + springY) * 0.5, backZ + 0.155, lw - 0.08, springY - winBase - 0.08, 0x2c5c69)
    for (let r = 1; r <= 3; r++) {
      box(lx, winBase + r * 0.38, backZ + 0.165, lw, 0.036, 0.04, C.frame)
    }
    if (lw > 0.8) {
      box(lx, (winBase + springY + apex * 0.6) * 0.5, backZ + 0.165, 0.042, springY - winBase + apex * 0.6, 0.04, C.frame)
    }
    for (const s of [-1, 1]) {
      box(lx + s * (lw * 0.5 + 0.06), (winBase + springY) * 0.5, backZ + 0.12, 0.12, springY - winBase, 0.22, C.wallBright)
    }
  }
  arch(cx, 6.72, backZ + 0.21, 1.72, 0.16, C.guindo, undefined, 0.72, 22)
  arch(cx, 6.72, backZ + 0.18, 1.62, 0.12, C.wallBright, undefined, 0.72, 22)
  for (const s of [-1, 1]) {
    box(cx + s * 1.76, 6.52, backZ + 0.2, 0.15, 0.44, 0.14, C.guindo)
    box(cx + s * 1.76, 6.32, backZ + 0.22, 0.22, 0.14, 0.18, C.wallBright)
  }

  // =========================================================================
  // 4. ESPADAÑA BLANCA ESCALONADA DE TRES CAMPANAS CON RIBETE GUINDO (Fotos 3, 4 y 5)
  // =========================================================================
  const gableZ = backZ - 0.02
  const shoulderSteps = 10
  for (const s of [-1, 1]) {
    for (let i = 0; i < shoulderSteps; i++) {
      const t0 = i / shoulderSteps
      const t1 = (i + 1) / shoulderSteps
      const x0 = cx + s * (2.52 + t0 * (L - 2.52 - s * cx))
      const x1 = cx + s * (2.52 + t1 * (L - 2.52 - s * cx))
      const y0 = 9.2 + 0.92 * Math.pow(1 - t0, 1.7)
      const y1 = 9.2 + 0.92 * Math.pow(1 - t1, 1.7)
      const mx = (x0 + x1) * 0.5
      const mh = (y0 + y1) * 0.5 - 9.12
      box(mx, 9.12 + mh * 0.5, gableZ, Math.abs(x1 - x0) + 0.04, mh, 0.34, C.wallBright)
      box(mx, (y0 + y1) * 0.5 + 0.06, gableZ + 0.04, Math.abs(x1 - x0) + 0.06, 0.11, 0.38, C.guindo)
    }
  }
  box(cx, 9.64, gableZ, 5.1, 1.04, 0.36, C.wallBright)
  box(cx, 10.42, gableZ, 1.85, 0.62, 0.36, C.wallBright)

  for (const [k, bx, baseY, archR2, colH] of [
    [-1, cx + 1.82, 10.12, 0.42, 0.72],
    [0, cx, 10.74, 0.48, 0.92],
    [1, cx - 1.82, 10.12, 0.42, 0.72],
  ]) {
    box(bx, baseY - 0.06, gableZ + 0.02, archR2 * 2 + 0.62, 0.13, 0.44, C.wallShade)
    for (const s of [-1, 1]) {
      box(bx + s * (archR2 + 0.16), baseY + colH * 0.5, gableZ, 0.32, colH, 0.36, C.wallBright)
    }
    arch(bx, baseY + colH, gableZ + 0.18, archR2, 0.24, C.wallBright, undefined, 0, 14)
    arch(bx, baseY + colH, gableZ - 0.18, archR2, 0.24, C.wallShade, undefined, 0, 14)
    arch(bx, baseY + colH, gableZ + 0.2, archR2 + 0.2, 0.08, C.guindo, undefined, 0, 14)
    for (let i = 0; i < 12; i++) {
      const a0 = (PI * i) / 12
      const a1 = (PI * (i + 1)) / 12
      const rOut = archR2 + 0.24
      q(
        [bx + rOut * Math.cos(a0), baseY + colH + rOut * Math.sin(a0), gableZ - 0.18],
        [bx + rOut * Math.cos(a1), baseY + colH + rOut * Math.sin(a1), gableZ - 0.18],
        [bx + rOut * Math.cos(a1), baseY + colH + rOut * Math.sin(a1), gableZ + 0.18],
        [bx + rOut * Math.cos(a0), baseY + colH + rOut * Math.sin(a0), gableZ + 0.18],
        C.wallBright,
      )
    }
    box(bx, baseY + colH - 0.04, gableZ, archR2 * 1.9, 0.07, 0.09, C.woodDark)
    box(bx, baseY + colH - 0.24, gableZ, 0.22, 0.24, 0.22, 0x45494e)
    box(bx, baseY + colH - 0.38, gableZ, 0.38, 0.14, 0.38, 0x35383d)
    box(bx, baseY + colH - 0.46, gableZ, 0.08, 0.12, 0.08, C.iron)
    if (k === 0) {
      const topY = baseY + colH + archR2 + 0.24
      box(bx, topY + 0.24, gableZ, 0.11, 0.48, 0.11, C.wallBright)
      box(bx, topY + 0.32, gableZ, 0.36, 0.1, 0.1, C.wallBright)
    }
  }

  // Nave posterior de ladrillo visto asomando tras el hombro derecho (Fotos 3, 4 y 5)
  box(cx - 4.45, 10.65, backZ - 4.2, 2.9, 3.2, 4.4, 0xa86452)
  box(cx - 4.45, 12.28, backZ - 4.2, 3.05, 0.14, 4.55, 0x7b4c3d)
}
