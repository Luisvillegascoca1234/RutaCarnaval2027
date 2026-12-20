// Conjunto arquitectónico de la acera norte de la calle 1.º de Noviembre
// entre Potosí y Pagador: casa n.º 339 (Consultorio Dr. Salinas, cuerpo
// escalonado de 3 y 2 plantas con zócalo negro y mosaico multicolor),
// edificio vecino gris-piedra al oeste y esquina Auto Parts Brayhan
// (tramo 1.º de Noviembre, ochava y retorno sobre calle Pagador).

const lados = [-1, 1]

const C = {
  // Estuco cálido crema-amarillo unificado de la casa 339
  crema: 0xdcc592,
  cremaClaro: 0xe5d3a6,
  cremaSombra: 0xc4ad7b,
  medianera3P: 0xaca09a,
  techoGris: 0xa69f96,
  parapeto: 0xe6d5ab,

  // Ocre dorado de Auto Parts Brayhan
  ocre: 0xc89e66,
  ocreAtico: 0xd4ae7c,
  ocreClaro: 0xdfc296,
  sofito: 0xeae6dc,
  alfeizar: 0xe2ddd2,
  cementoGrada: 0x9b978f,

  // Zócalo negro brillante y juntas blancas
  junta: 0xe4e0d8,
  negroAzulejo: [0x222429, 0x292c32, 0x1e2025, 0x2d3036, 0x25282d],

  // Mosaico multicolor cerámico (tonos terrosos y oscuros fieles a las fotos)
  mosaico: [
    0x2a2d32, // grafito oscuro
    0x85443a, // terracota rojizo
    0x9e7d52, // ocre mostaza
    0x6e6454, // oliva-taupe
    0x575b61, // gris pizarra sobrio
    0x915441, // ladrillo cálido
    0x62463a, // marrón chocolate
    0x827a6d, // piedra gris cálida
  ],

  // Ladrillo cerámico esmaltado marrón-burdeos de los machones de Brayhan
  ladrillo: [0x784c49, 0x825450, 0x6d4441, 0x865854, 0x744946],

  // Carpintería de madera marrón oscuro barnizado y gradas rojizas
  maderaMarco: 0x351b13,
  maderaBase: 0x4f2a1f,
  maderaTablero: 0x5f3527,
  maderaLuz: 0x754534,
  maderaSombra: 0x27130d,
  maderaOliva: 0x595743,
  gradaRoja: 0x8d3d38,
  gradaRojaTop: 0x9f4943,

  // Carpintería metálica blanca, vidrios, cortinas suaves y herrajes
  marcoBlanco: 0xeeeae2,
  marcoBlancoSombra: 0xd5d1c8,
  vidrio: 0x57636b,
  vidrioOscuro: 0x31383e,
  vidrioMedio: 0x787269,
  vidrioBrillo: 0x899aa5,
  // Pliegues continuos de visillo traslúcido tras el vidrio (sin ranuras negras)
  visillo: [0xb4b8b8, 0xc3c4bf, 0xa4a9ac, 0xcac9c2, 0xacb1b3],
  hierro: 0x2a2624,
  hierroClaro: 0x45413e,
  pvc: 0xc0bbb0,
  zincClaro: 0xc8c6be,
  zincOscuro: 0x95938c,
  cable: 0x242220,

  // Letreros y gráficos
  blanco: 0xf4f2ec,
  rojoClinica: 0x7e1c25,
  azulBrayhan: 0x15315e,
  rojoBrayhan: 0xb72d24,
  amarilloBrayhan: 0xe6d47d,
}

const Y_SUELO = 0.12
const Y_DADO = 1.14
const Y_ZOCALO = 2.94
const TILE_W = 0.24
const DADO_H = 0.34 // 3 hiladas exactas: 0.12 -> 1.14
const MOS_H = 0.257 // 7 hiladas exactas: 1.14 -> 2.94 (como en Fotos 1 y 3)

// Voladizo de Brayhan compartido entre 1.º de Noviembre, ochava y Pagador
const BRAYHAN_D = 0.64
// Ángulo entre normales de los tres paños: 41.70° -> tan(20.85°) = 0.381
const MITER = 0.381

function hashTile(c, r, seed = 0) {
  let h = (c * 374761393 + r * 668265263 + seed * 1442695041) | 0
  h = ((h ^ (h >> 13)) * 1274126177) | 0
  return (h ^ (h >> 16)) >>> 0
}

// Paño de azulejos negros brillantes con juntas blancas continuas
function zocaloNegro(g, x0, x1, y0, y1, d, ox = 0, tw = TILE_W, th = DADO_H) {
  if (x1 - x0 < 0.02 || y1 - y0 < 0.02) return
  const { panel } = g
  const gap = 0.016
  panel((x0 + x1) * 0.5, (y0 + y1) * 0.5, d, x1 - x0, y1 - y0, C.junta)
  const c0 = Math.floor((x0 - ox) / tw)
  const c1 = Math.ceil((x1 - ox) / tw)
  const r0 = Math.floor((y0 - Y_SUELO) / th)
  const r1 = Math.ceil((y1 - Y_SUELO) / th)
  for (let r = r0; r < r1; r++) {
    const by0 = Math.max(y0 + gap * 0.5, Y_SUELO + r * th + gap * 0.5)
    const by1 = Math.min(y1 - gap * 0.5, Y_SUELO + (r + 1) * th - gap * 0.5)
    if (by1 - by0 < 0.015) continue
    for (let c = c0; c < c1; c++) {
      const bx0 = Math.max(x0 + gap * 0.5, ox + c * tw + gap * 0.5)
      const bx1 = Math.min(x1 - gap * 0.5, ox + (c + 1) * tw - gap * 0.5)
      if (bx1 - bx0 < 0.015) continue
      const col = C.negroAzulejo[hashTile(c, r, 11) % C.negroAzulejo.length]
      panel((bx0 + bx1) * 0.5, (by0 + by1) * 0.5, d + 0.004, bx1 - bx0, by1 - by0, col)
    }
  }
}

// Paño de mosaico cerámico multicolor con juntas blancas nítidas
function mosaicoMulticolor(g, x0, x1, y0, y1, d, ox = 0, oy = Y_DADO, tw = TILE_W, th = MOS_H, seed = 7) {
  if (x1 - x0 < 0.02 || y1 - y0 < 0.02) return
  const { panel } = g
  const gap = 0.017
  panel((x0 + x1) * 0.5, (y0 + y1) * 0.5, d, x1 - x0, y1 - y0, C.junta)
  const c0 = Math.floor((x0 - ox) / tw)
  const c1 = Math.ceil((x1 - ox) / tw)
  const r0 = Math.floor((y0 - oy) / th)
  const r1 = Math.ceil((y1 - oy) / th)
  const pal = C.mosaico
  const pick = (c, r) => {
    let idx = hashTile(c, r, seed) % pal.length
    const prevX = hashTile(c - 1, r, seed) % pal.length
    const prevY = hashTile(c, r - 1, seed) % pal.length
    if (idx === prevX) idx = (idx + 1) % pal.length
    if (idx === prevY) idx = (idx + 2) % pal.length
    if (idx === prevX) idx = (idx + 3) % pal.length
    return pal[idx]
  }
  for (let r = r0; r < r1; r++) {
    const by0 = Math.max(y0 + gap * 0.5, oy + r * th + gap * 0.5)
    const by1 = Math.min(y1 - gap * 0.5, oy + (r + 1) * th - gap * 0.5)
    if (by1 - by0 < 0.014) continue
    for (let c = c0; c < c1; c++) {
      const bx0 = Math.max(x0 + gap * 0.5, ox + c * tw + gap * 0.5)
      const bx1 = Math.min(x1 - gap * 0.5, ox + (c + 1) * tw - gap * 0.5)
      if (bx1 - bx0 < 0.014) continue
      panel((bx0 + bx1) * 0.5, (by0 + by1) * 0.5, d + 0.004, bx1 - bx0, by1 - by0, pick(c, r))
    }
  }
}

// Paño completo de planta baja: zócalo negro + junquillo blanco + mosaico multicolor
function machonBaja(g, x0, x1, d, ox = 0, seed = 7) {
  if (x1 - x0 < 0.02) return
  zocaloNegro(g, x0, x1, Y_SUELO, Y_DADO - 0.014, d, ox)
  g.panel((x0 + x1) * 0.5, Y_DADO, d + 0.005, x1 - x0, 0.03, C.junta)
  mosaicoMulticolor(g, x0, x1, Y_DADO + 0.014, Y_ZOCALO, d, ox, Y_DADO + 0.014, TILE_W, MOS_H, seed)
}

// Ladrillo cerámico esmaltado marrón-burdeos a soga con junta blanca (Brayhan)
function ladrilloCeramico(g, x0, x1, y0, y1, d, ox = 0) {
  if (x1 - x0 < 0.02 || y1 - y0 < 0.02) return
  const { panel } = g
  const bw = 0.235,
    bh = 0.088,
    gap = 0.012
  panel((x0 + x1) * 0.5, (y0 + y1) * 0.5, d, x1 - x0, y1 - y0, C.junta)
  const r0 = Math.floor((y0 - 4.6) / bh)
  const r1 = Math.ceil((y1 - 4.6) / bh)
  for (let r = r0; r < r1; r++) {
    const by0 = Math.max(y0 + gap * 0.5, 4.6 + r * bh + gap * 0.5)
    const by1 = Math.min(y1 - gap * 0.5, 4.6 + (r + 1) * bh - gap * 0.5)
    if (by1 - by0 < 0.012) continue
    const shift = (r & 1) * bw * 0.5
    const c0 = Math.floor((x0 - ox - shift) / bw)
    const c1 = Math.ceil((x1 - ox - shift) / bw)
    for (let c = c0; c < c1; c++) {
      const bx0 = Math.max(x0 + gap * 0.5, ox + shift + c * bw + gap * 0.5)
      const bx1 = Math.min(x1 - gap * 0.5, ox + shift + (c + 1) * bw - gap * 0.5)
      if (bx1 - bx0 < 0.015) continue
      const col = C.ladrillo[hashTile(c, r, 31) % C.ladrillo.length]
      panel((bx0 + bx1) * 0.5, (by0 + by1) * 0.5, d + 0.004, bx1 - bx0, by1 - by0, col)
    }
  }
}

// Jambas rehundidas orientadas hacia el interior del vano (+x en jamba izq., -x en der.)
function jambasRehundidas(g, x0, x1, y0, y1, dFront, dBack, dado = true, seed = 7) {
  const depth = dFront - dBack
  if (depth < 0.02) return
  // plano(x0, dFront, x0, dBack) tiene normal local +d apuntando hacia +x (dentro del vano)
  const left = g.plano(x0, dFront, x0, dBack)
  // plano(x1, dBack, x1, dFront) tiene normal local +d apuntando hacia -x (dentro del vano)
  const right = g.plano(x1, dBack, x1, dFront)
  for (const side of [left, right]) {
    if (dado && y0 < Y_DADO) {
      zocaloNegro(side, 0, depth, y0, Math.min(y1, Y_DADO - 0.014), 0.002, 0)
      if (y1 > Y_DADO) {
        side.panel(depth * 0.5, Y_DADO, 0.005, depth, 0.028, C.junta)
        mosaicoMulticolor(side, 0, depth, Y_DADO + 0.014, y1, 0.002, 0, Y_DADO + 0.014, TILE_W, MOS_H, seed + 3)
      }
    } else {
      mosaicoMulticolor(side, 0, depth, y0, y1, 0.002, 0, y0, depth, 0.24, seed + 5)
    }
  }
  // Cabezal interior del vano
  g.quad([x0, y1, dBack], [x1, y1, dBack], [x1, y1, dFront], [x0, y1, dFront], C.cremaSombra)
}

// Alféizar de azulejo negro inclinado para ventanas de planta baja
function alfeizarNegro(g, x0, x1, y, dFront, dBack) {
  const n = Math.max(3, Math.round((x1 - x0) / TILE_W))
  const step = (x1 - x0) / n
  g.quad([x0, y, dFront], [x1, y, dFront], [x1, y + 0.025, dBack], [x0, y + 0.025, dBack], C.junta)
  for (let i = 0; i < n; i++) {
    const a = x0 + i * step + 0.01
    const b = x0 + (i + 1) * step - 0.01
    const col = C.negroAzulejo[hashTile(i, 9, 13) % C.negroAzulejo.length]
    g.quad([a, y + 0.005, dFront - 0.01], [b, y + 0.005, dFront - 0.01], [b, y + 0.028, dBack + 0.01], [a, y + 0.028, dBack + 0.01], col)
  }
}

// Puerta o portón de madera marrón con tableros rehundidos en relieve
function puertaTableros(g, detalle, x0, x1, y0, y1, d, cols, rows, opts = {}) {
  const { box, panel } = g
  const w = x1 - x0,
    h = y1 - y0,
    xc = (x0 + x1) * 0.5,
    yc = (y0 + y1) * 0.5
  const frameT = opts.frameT ?? 0.055
  if (!detalle) {
    panel(xc, yc, d, w, h, C.maderaBase)
    for (const s of lados) {
      box(xc + s * (w - frameT) * 0.5, yc, d + 0.018, frameT, h, 0.036, C.maderaMarco)
      box(xc, yc + s * (h - frameT) * 0.5, d + 0.018, w, frameT, 0.036, C.maderaMarco)
    }
    const innerW = w - frameT * 2
    const innerH = h - frameT * 2
    const colW = innerW / cols
    const rowH = innerH / rows
    const stile = Math.min(0.055, colW * 0.14)
    const rail = Math.min(0.055, rowH * 0.16)
    for (let c = 0; c < cols; c++) {
      const px = x0 + frameT + (c + 0.5) * colW
      if (c > 0) box(x0 + frameT + c * colW, yc, d + 0.014, stile * 0.85, innerH, 0.028, C.maderaMarco)
      for (let r = 0; r < rows; r++) {
        const py = y0 + frameT + (r + 0.5) * rowH
        const pw = colW - stile * 1.45
        const ph = rowH - rail * 1.45
        panel(px, py, d + 0.008, pw, ph, C.maderaSombra)
        box(px, py, d + 0.016, pw - 0.04, ph - 0.04, 0.016, opts.topOlive && r === rows - 1 ? C.maderaOliva : C.maderaTablero)
        panel(px, py + (ph - 0.05) * 0.45, d + 0.026, pw - 0.05, 0.014, C.maderaLuz)
      }
    }
    return
  }
  if (cols >= 2) {
    panel(xc, yc, d + 0.032, 0.016, h - frameT * 2, C.maderaSombra)
  }
  if (opts.handle !== false) {
    const hy = y0 + Math.min(1.08, h * 0.44)
    const hx = opts.handleX ?? xc + (cols === 4 ? 0.04 : 0.12)
    box(hx, hy, d + 0.042, cols === 4 ? 0.12 : 0.04, 0.028, 0.035, 0xbab4a8)
  }
  if (opts.noPark) {
    // Placa blanca "NO ESTACIONAR" (E tachada en rojo) en la 2.ª columna del garaje
    const sx = x0 + w * 0.38
    const sy = y1 - 0.36
    panel(sx, sy, d + 0.036, 0.24, 0.29, C.blanco)
    g.ring(sx, sy + 0.02, d + 0.04, 0.068, 0.068, 0.02, C.rojoBrayhan, 14)
    g.label('E', sx, sy + 0.02, d + 0.042, 0.09, 0.105, C.hierro)
    g.line(sx - 0.058, sy + 0.078, sx + 0.058, sy - 0.038, d + 0.044, 0.018, C.rojoBrayhan)
  }
}

// Reja forjada de rombos con rombo interior (planta baja de la casa 339)
function rejaRombos(g, x0, x1, y0, y1, d) {
  const { line, panel } = g
  const w = x1 - x0,
    h = y1 - y0,
    xc = (x0 + x1) * 0.5,
    yc = (y0 + y1) * 0.5
  const cols = Math.max(2, Math.round(w / 0.42))
  const rows = Math.max(3, Math.round(h / 0.48))
  const cw = w / cols,
    ch = h / rows
  for (const s of lados) {
    panel(xc + s * (w * 0.5 - 0.014), yc, d, 0.028, h, C.hierro)
    panel(xc, yc + s * (h * 0.5 - 0.014), d, w, 0.028, C.hierro)
  }
  for (let i = 0; i < cols; i++) {
    const ax = x0 + i * cw,
      mx = ax + cw * 0.5,
      bx = ax + cw
    if (i > 0) panel(ax, yc, d, 0.016, h, C.hierro)
    for (let j = 0; j < rows; j++) {
      const ay = y0 + j * ch,
        my = ay + ch * 0.5,
        by = ay + ch
      line(mx, ay, bx, my, d + 0.004, 0.015, C.hierro)
      line(bx, my, mx, by, d + 0.004, 0.015, C.hierro)
      line(mx, by, ax, my, d + 0.004, 0.015, C.hierro)
      line(ax, my, mx, ay, d + 0.004, 0.015, C.hierro)
      const rx = cw * 0.24,
        ry = ch * 0.24
      line(mx, my - ry, mx + rx, my, d + 0.006, 0.012, C.hierroClaro)
      line(mx + rx, my, mx, my + ry, d + 0.006, 0.012, C.hierroClaro)
      line(mx, my + ry, mx - rx, my, d + 0.006, 0.012, C.hierroClaro)
      line(mx - rx, my, mx, my - ry, d + 0.006, 0.012, C.hierroClaro)
    }
  }
}

// Vidrio con cortina visillo continua de pliegues suaves (sin ranuras negras)
function vidrioConCortina(g, x0, x1, y0, y1, d, opts = {}) {
  const { panel, quad } = g
  const w = x1 - x0,
    h = y1 - y0,
    xc = (x0 + x1) * 0.5,
    yc = (y0 + y1) * 0.5
  panel(xc, yc, d, w, h, opts.medium ? C.vidrioMedio : opts.dark ? C.vidrioOscuro : C.vidrio)
  if (opts.noCurtain) {
    if (opts.medium) {
      panel(xc, yc, d + 0.004, w * 0.86, h * 0.88, 0x898379)
    }
    return
  }
  // Cortina continua de arriba a abajo, borde con borde (pliegues tonales suaves)
  const pleats = Math.max(7, Math.round(w / 0.13))
  const pw = w / pleats
  const yBot = y0 + 0.015
  const yTop = y1 - 0.015
  const pal = C.visillo
  for (let i = 0; i < pleats; i++) {
    const f = (i + 0.5) / pleats
    if (opts.openRight && f > 0.58) continue
    if (opts.openCenter && f > 0.34 && f < 0.67) continue
    const ax = x0 + i * pw
    const bx = ax + pw
    const col = pal[(i + (opts.seed || 0)) % pal.length]
    panel((ax + bx) * 0.5, (yBot + yTop) * 0.5, d + 0.004, pw + 0.002, yTop - yBot, col)
  }
  // Sombra superior suave bajo el dintel (sin polígono duro de brillo)
  panel(xc, y1 - h * 0.045, d + 0.008, w, h * 0.09, 0x7d878e)
  panel(xc, y1 - h * 0.125, d + 0.007, w, h * 0.08, 0x9aa2a6)
}

// Ventana de piso superior de la casa 339: marco metálico blanco, visillo,
// alféizar fino blanco y recercado de mosaico multicolor SOLO en los costados
function ventanaPiso339(g, detalle, xc, y0, y1, gw, cheekW, cols, opts = {}) {
  const { box, panel } = g
  const h = y1 - y0,
    yc = (y0 + y1) * 0.5
  const x0 = xc - gw * 0.5,
    x1 = xc + gw * 0.5
  const dRec = -0.22
  if (!detalle) {
    // Bordes laterales de mosaico multicolor (2 columnas a cada lado)
    const rows = Math.max(5, Math.round(h / 0.235))
    const th = h / rows
    mosaicoMulticolor(g, x0 - cheekW, x0, y0, y1, 0.005, x0 - cheekW, y0, cheekW * 0.5, th, opts.seed ?? 19)
    mosaicoMulticolor(g, x1, x1 + cheekW, y0, y1, 0.005, x1, y0, cheekW * 0.5, th, (opts.seed ?? 19) + 13)
    // Jambas rehundidas con mosaico multicolor mirando hacia el vano
    jambasRehundidas(g, x0, x1, y0, y1, 0.005, dRec, false, opts.seed ?? 19)
    // Alféizar fino blanco (sobresale ligeramente bajo el vidrio)
    box(xc, y0 - 0.032, (dRec + 0.08) * 0.5, gw + 0.14, 0.064, 0.08 - dRec, C.alfeizar)
    // Vidrio con cortina blanca continua
    vidrioConCortina(g, x0, x1, y0, y1, dRec + 0.012, opts)
    return
  }
  const dm = dRec + 0.032
  for (const s of lados) {
    panel(xc + s * (gw * 0.5 - 0.022), yc, dm, 0.044, h, C.marcoBlanco)
    panel(xc, yc + s * (h * 0.5 - 0.022), dm, gw, 0.044, C.marcoBlanco)
  }
  if (opts.staggered) {
    // Ventana 2F-5 (sobre Dr. Salinas): 3 cuerpos con travesaños desfasados
    const a = x0 + gw * 0.31,
      b = x0 + gw * 0.67
    panel(a, yc, dm, 0.038, h, C.marcoBlanco)
    panel(b, yc, dm, 0.038, h, C.marcoBlanco)
    panel((x0 + a) * 0.5, y0 + h * 0.36, dm, a - x0, 0.034, C.marcoBlanco)
    panel((a + b) * 0.5, y0 + h * 0.62, dm, b - a, 0.034, C.marcoBlanco)
    panel((b + x1) * 0.5, y0 + h * 0.34, dm, x1 - b, 0.034, C.marcoBlanco)
  } else if (cols === 2) {
    panel(xc, yc, dm, 0.036, h, C.marcoBlanco)
    panel(xc, y0 + h * 0.58, dm, gw, 0.034, C.marcoBlanco)
  } else {
    const splits = [0.22, 0.5, 0.78]
    for (const f of splits) panel(x0 + gw * f, yc, dm, 0.034, h, C.marcoBlanco)
    panel(xc, y0 + h * 0.28, dm, gw, 0.032, C.marcoBlanco)
    panel(x0 + gw * 0.11, y0 + h * 0.72, dm, gw * 0.22, 0.028, C.marcoBlanco)
    panel(x0 + gw * 0.89, y0 + h * 0.72, dm, gw * 0.22, 0.028, C.marcoBlanco)
  }
}

// Ventana panorámica de marco metálico blanco en el mirador de Brayhan
function ventanaBrayhan(g, detalle, x0, x1, y0, y1, d, cols, opts = {}) {
  const { panel, box } = g
  const w = x1 - x0,
    h = y1 - y0,
    xc = (x0 + x1) * 0.5,
    yc = (y0 + y1) * 0.5
  const dGlass = d - 0.06
  if (!detalle) {
    box(xc, y1 + 0.02, d - 0.03, w, 0.04, 0.07, C.cremaSombra)
    for (const s of lados) box(xc + s * (w * 0.5 + 0.01), yc, d - 0.03, 0.03, h, 0.07, C.marcoBlancoSombra)
    vidrioConCortina(g, x0, x1, y0, y1, dGlass, opts)
    return
  }
  const dm = dGlass + 0.026
  for (const s of lados) {
    panel(xc + s * (w * 0.5 - 0.028), yc, dm, 0.056, h, C.marcoBlanco)
    panel(xc, yc + s * (h * 0.5 - 0.028), dm, w, 0.056, C.marcoBlanco)
  }
  for (let i = 1; i < cols; i++) {
    panel(x0 + (w * i) / cols, yc, dm, 0.038, h, C.marcoBlanco)
  }
  panel(xc, y0 + h * 0.69, dm, w, 0.036, C.marcoBlanco)
  if (opts.ochavaBars) {
    const xRight = x0 + w * 0.6
    panel((xRight + x1) * 0.5, y0 + h * 0.32, dm, x1 - xRight, 0.032, C.marcoBlanco)
  } else {
    panel(xc, y0 + h * 0.32, dm, w, 0.024, C.marcoBlanco)
  }
}

// Ventana de consultorio del Dr. Salinas (planta baja derecha de la casa 339)
function ventanaDrSalinas(g, detalle, x0, x1, y0, y1, dRec) {
  const { panel, label } = g
  const w = x1 - x0,
    h = y1 - y0,
    xc = (x0 + x1) * 0.5,
    yc = (y0 + y1) * 0.5
  const yRow1 = y0 + h * 0.35
  const yRow2 = y0 + h * 0.71
  if (!detalle) {
    jambasRehundidas(g, x0, x1, y0, y1, 0.005, dRec, false, 41)
    alfeizarNegro(g, x0, x1, y0, 0.005, dRec)
    // Tercio superior: cristal oscuro hacia el interior
    panel(xc, (yRow2 + y1) * 0.5, dRec + 0.01, w, y1 - yRow2, C.vidrioOscuro)
    panel(xc, (yRow2 + y1) * 0.5, dRec + 0.014, w * 0.88, (y1 - yRow2) * 0.7, 0x454a4a)
    // Dos tercios inferiores: vidrio blanco esmerilado con el rótulo del consultorio
    panel(xc, (y0 + yRow2) * 0.5, dRec + 0.012, w - 0.04, yRow2 - y0 - 0.02, 0xeae6dc)
    // Marco y crucetas delante de la tipografía pintada en el vidrio
    for (const s of lados) {
      panel(xc + s * (w * 0.5 - 0.024), yc, dRec + 0.026, 0.048, h, C.maderaMarco)
      panel(xc, yc + s * (h * 0.5 - 0.024), dRec + 0.026, w, 0.048, C.maderaMarco)
    }
    panel(xc, yc, dRec + 0.026, 0.036, h, C.maderaMarco)
    panel(xc, yRow1, dRec + 0.026, w, 0.034, C.maderaMarco)
    panel(xc, yRow2, dRec + 0.026, w, 0.034, C.maderaMarco)
    return
  }
  const dt = dRec + 0.018
  const r = C.rojoClinica
  const xl = x0 + w * 0.25,
    xr = x0 + w * 0.75
  // Fila central repartida en los 2 paños (como en Foto 3)
  label('DR. R.', xl, yRow2 - 0.12, dt, w * 0.36, 0.135, r)
  label('SALINAS L.', xr, yRow2 - 0.12, dt, w * 0.42, 0.135, r)
  label('CLÍNICA', xl, yRow2 - 0.29, dt, w * 0.38, 0.11, r)
  label('GENERAL', xr, yRow2 - 0.29, dt, w * 0.41, 0.11, r)
  label('DIAB', xl + 0.08, yRow1 + 0.13, dt, w * 0.26, 0.115, r)
  label('ETES', xr - 0.08, yRow1 + 0.13, dt, w * 0.26, 0.115, r)
  // Fila inferior
  label('ELECTROCARDIOGRAFÍA', xc, yRow1 - 0.11, dt, w * 0.83, 0.098, r)
  label('NIÑOS ADULTOS', xl, yRow1 - 0.27, dt, w * 0.39, 0.084, r)
  label('EMBARAZADAS', xr, yRow1 - 0.27, dt, w * 0.39, 0.084, r)
  label('HORARIO', xl, y0 + 0.12, dt, w * 0.34, 0.082, r)
  label('10.30 A 20.00', xr, y0 + 0.12, dt, w * 0.39, 0.082, r)
  // Reja exterior de rombos por delante del vidrio rotulado
  rejaRombos(g, x0 + 0.015, x1 - 0.015, y0 + 0.015, y1 - 0.015, -0.05)
}

// ============================================================================
// CASA 339 DE LA 1.º DE NOVIEMBRE (DR. SALINAS)
// ============================================================================
export function casaSalinasNoviembre(g, detalle) {
  const { W, box, panel, quad, line } = g
  const H2 = 7.46
  const H3 = 10.38
  const xSplit = W * 0.602
  const dRec = -0.25
  const dz = 7.5

  const gar0 = W * 0.036,
    gar1 = W * 0.172
  const w10 = W * 0.24,
    w11 = W * 0.298
  const d10 = W * 0.324,
    d11 = W * 0.376
  const w20 = W * 0.438,
    w21 = W * 0.496
  const d20 = W * 0.534,
    d21 = W * 0.584
  const d30 = W * 0.625,
    d31 = W * 0.677
  const sal0 = W * 0.793,
    sal1 = W * 0.87

  const y20 = 4.44,
    y21 = 5.88
  const y30 = 7.92,
    y31 = 9.14
  const cheek = 0.48
  const win2 = [
    { xc: W * 0.112, gw: 1.88, cols: 4, seed: 21 },
    { xc: W * 0.3, gw: 1.92, cols: 4, seed: 33 },
    { xc: W * 0.492, gw: 1.92, cols: 4, seed: 47 },
    { xc: W * 0.652, gw: 0.92, cols: 2, seed: 59, openRight: true },
    { xc: W * 0.832, gw: 1.96, cols: 3, seed: 71, staggered: true, openCenter: true },
  ]
  const win3 = [
    { xc: W * 0.112, gw: 1.88, cols: 4, seed: 83 },
    { xc: W * 0.3, gw: 1.92, cols: 4, seed: 97 },
    { xc: W * 0.492, gw: 1.92, cols: 4, seed: 109 },
  ]

  if (!detalle) {
    // --- 1. VOLUMETRÍA COMPLETA (customBlock: true, muroHasta: 0) ---
    box(W * 0.5, H2 * 0.5, (dRec - 0.04 - dz) * 0.5, W, H2, dz + dRec - 0.04, C.crema)
    quad(
      [xSplit, H2 + 0.01, 0.01],
      [W, H2 + 0.01, 0.01],
      [W, H2 + 0.01, -dz],
      [xSplit, H2 + 0.01, -dz],
      C.techoGris,
    )
    box(xSplit * 0.5, (H2 + H3) * 0.5, (dRec - 0.04 - dz) * 0.5, xSplit, H3 - H2, dz + dRec - 0.04, C.crema)
    // Medianera este visible de la 3.ª planta (revoque gris-rosado como en Fotos 3 y 4)
    quad(
      [xSplit + 0.008, H2, 0.004],
      [xSplit + 0.008, H2, -dz],
      [xSplit + 0.008, H3, -dz],
      [xSplit + 0.008, H3, 0.004],
      C.medianera3P,
    )
    // Remate de albardilla en el borde este de la 3.ª planta
    box(xSplit - 0.04, H3 - 0.05, -dz * 0.5, 0.16, 0.1, dz, C.parapeto)
    quad([0, H3 + 0.01, 0.01], [xSplit, H3 + 0.01, 0.01], [xSplit, H3 + 0.01, -dz], [0, H3 + 0.01, -dz], C.techoGris)
    box(xSplit - 1.45, H3 + 0.65, -4.4, 2.2, 1.3, 2.4, C.cremaClaro)

    // --- 2. PAÑO FRONTAL DE ESTUCO CREMA-AMARILLO (d = 0) ---
    panel(W * 0.5, (Y_ZOCALO + y20) * 0.5, 0, W, y20 - Y_ZOCALO, C.crema)
    let cursor = 0
    for (const v of win2) {
      const lx = v.xc - v.gw * 0.5
      if (lx > cursor) panel((cursor + lx) * 0.5, (y20 + y21) * 0.5, 0, lx - cursor, y21 - y20, C.crema)
      cursor = v.xc + v.gw * 0.5
    }
    if (cursor < W) panel((cursor + W) * 0.5, (y20 + y21) * 0.5, 0, W - cursor, y21 - y20, C.crema)
    panel(W * 0.5, (y21 + H2) * 0.5, 0, W, H2 - y21, C.crema)
    panel(xSplit * 0.5, (H2 + y30) * 0.5, 0, xSplit, y30 - H2, C.crema)
    cursor = 0
    for (const v of win3) {
      const lx = v.xc - v.gw * 0.5
      if (lx > cursor) panel((cursor + lx) * 0.5, (y30 + y31) * 0.5, 0, lx - cursor, y31 - y30, C.crema)
      cursor = v.xc + v.gw * 0.5
    }
    if (cursor < xSplit) panel((cursor + xSplit) * 0.5, (y30 + y31) * 0.5, 0, xSplit - cursor, y31 - y30, C.crema)
    panel(xSplit * 0.5, (y31 + H3) * 0.5, 0, xSplit, H3 - y31, C.crema)

    // Cornisas/remates de parapeto (3.ª planta y ala este de 2.ª planta)
    box(xSplit * 0.5, H3 - 0.065, 0.055, xSplit + 0.02, 0.13, 0.14, C.parapeto)
    box((xSplit + W) * 0.5, H2 - 0.06, 0.05, W - xSplit, 0.12, 0.12, C.parapeto)

    // --- 3. PLANTA BAJA: MACHONES CON ZÓCALO NEGRO + MOSAICO MULTICOLOR ---
    machonBaja(g, 0, gar0, 0.004, 0, 1)
    machonBaja(g, gar1, w10, 0.004, 0, 2)
    zocaloNegro(g, w10, w11, Y_SUELO, Y_DADO - 0.014, 0.004, 0)
    panel((w10 + w11) * 0.5, Y_DADO, 0.009, w11 - w10, 0.03, C.junta)
    machonBaja(g, w11, d10, 0.004, 0, 3)
    machonBaja(g, d11, w20, 0.004, 0, 4)
    zocaloNegro(g, w20, w21, Y_SUELO, Y_DADO - 0.014, 0.004, 0)
    panel((w20 + w21) * 0.5, Y_DADO, 0.009, w21 - w20, 0.03, C.junta)
    machonBaja(g, w21, d20, 0.004, 0, 5)
    machonBaja(g, d21, d30, 0.004, 0, 6)
    machonBaja(g, d31, sal0, 0.004, 0, 7)
    zocaloNegro(g, sal0, sal1, Y_SUELO, Y_DADO - 0.014, 0.004, 0)
    panel((sal0 + sal1) * 0.5, Y_DADO, 0.009, sal1 - sal0, 0.03, C.junta)
    machonBaja(g, sal1, W, 0.004, 0, 8)

    box(W * 0.728, (Y_SUELO + Y_ZOCALO) * 0.5, 0.016, 0.11, Y_ZOCALO - Y_SUELO, 0.032, 0x9b9284)

    // --- 4. VANOS REHUNDIDOS DE PLANTA BAJA ---
    jambasRehundidas(g, gar0, gar1, Y_SUELO, Y_ZOCALO, 0.004, dRec, true, 11)
    puertaTableros(g, false, gar0, gar1, Y_SUELO, Y_ZOCALO, dRec + 0.01, 4, 5)

    jambasRehundidas(g, w10, w11, Y_DADO, Y_ZOCALO, 0.004, dRec, false, 12)
    alfeizarNegro(g, w10, w11, Y_DADO, 0.004, dRec)
    vidrioConCortina(g, w10, w11, Y_DADO + 0.02, Y_ZOCALO, dRec + 0.01, { seed: 3 })
    panel(w10 + (w11 - w10) * 0.24, Y_DADO + 0.34, dRec + 0.022, (w11 - w10) * 0.42, 0.52, 0x987859)

    jambasRehundidas(g, d10, d11, Y_SUELO, Y_ZOCALO, 0.004, dRec, true, 13)
    box((d10 + d11) * 0.5, Y_SUELO + 0.09, (dRec + 0.06) * 0.5, d11 - d10, 0.18, 0.06 - dRec, C.gradaRoja)
    panel((d10 + d11) * 0.5, Y_SUELO + 0.182, (dRec + 0.06) * 0.5, d11 - d10, 0.01, C.gradaRojaTop)
    puertaTableros(g, false, d10, d11, Y_SUELO + 0.18, Y_ZOCALO, dRec + 0.01, 2, 5)

    // Bahía 4: Ventana #2 con fondo gris-piedra claro para que contraste la reja de rombos (Foto 1)
    jambasRehundidas(g, w20, w21, Y_DADO, Y_ZOCALO, 0.004, dRec, false, 14)
    alfeizarNegro(g, w20, w21, Y_DADO, 0.004, dRec)
    vidrioConCortina(g, w20, w21, Y_DADO + 0.02, Y_ZOCALO, dRec + 0.01, { medium: true, noCurtain: true })

    jambasRehundidas(g, d20, d21, Y_SUELO, Y_ZOCALO, 0.004, dRec, true, 15)
    box((d20 + d21) * 0.5, Y_SUELO + 0.09, (dRec + 0.06) * 0.5, d21 - d20, 0.18, 0.06 - dRec, C.gradaRoja)
    puertaTableros(g, false, d20, d21, Y_SUELO + 0.18, Y_ZOCALO, dRec + 0.01, 2, 5)

    jambasRehundidas(g, d30, d31, Y_SUELO, Y_ZOCALO, 0.004, dRec, true, 16)
    box((d30 + d31) * 0.5, Y_SUELO + 0.09, (dRec + 0.06) * 0.5, d31 - d30, 0.18, 0.06 - dRec, C.gradaRoja)
    puertaTableros(g, false, d30, d31, Y_SUELO + 0.18, Y_ZOCALO, dRec + 0.01, 2, 5)

    ventanaDrSalinas(g, false, sal0, sal1, Y_DADO, Y_ZOCALO, dRec)
  } else {
    puertaTableros(g, true, gar0, gar1, Y_SUELO, Y_ZOCALO, dRec + 0.01, 4, 5, { noPark: true })
    puertaTableros(g, true, d10, d11, Y_SUELO + 0.18, Y_ZOCALO, dRec + 0.01, 2, 5)
    puertaTableros(g, true, d20, d21, Y_SUELO + 0.18, Y_ZOCALO, dRec + 0.01, 2, 5)
    puertaTableros(g, true, d30, d31, Y_SUELO + 0.18, Y_ZOCALO, dRec + 0.01, 2, 5)

    for (const [xa, xb] of [
      [w10, w11],
      [w20, w21],
    ]) {
      const xc = (xa + xb) * 0.5,
        bw = xb - xa,
        bh = Y_ZOCALO - Y_DADO
      for (let i = 1; i < 3; i++) panel(xa + (bw * i) / 3, Y_DADO + bh * 0.5, dRec + 0.025, 0.026, bh, C.maderaMarco)
      for (let j = 1; j < 3; j++) panel(xc, Y_DADO + (bh * j) / 3, dRec + 0.025, bw, 0.026, C.maderaMarco)
      rejaRombos(g, xa + 0.015, xb - 0.015, Y_DADO + 0.02, Y_ZOCALO - 0.015, -0.05)
    }

    ventanaDrSalinas(g, true, sal0, sal1, Y_DADO, Y_ZOCALO, dRec)

    // Cajas de medidores eléctricos y caja inferior con rejilla en X (Foto 1)
    const xm = (gar1 + w10) * 0.5 - 0.12
    for (const dx of [-0.13, 0.13]) {
      box(xm + dx, 2.08, 0.055, 0.22, 0.26, 0.1, 0x5c5b56)
      panel(xm + dx, 2.09, 0.108, 0.16, 0.18, 0xc8cbc5)
      panel(xm + dx, 2.09, 0.112, 0.06, 0.06, 0x2f3133)
    }
    box(xm - 0.06, 1.24, 0.07, 0.34, 0.52, 0.13, 0x62615b)
    panel(xm - 0.06, 1.24, 0.138, 0.28, 0.46, 0xc3c0b6)
    line(xm - 0.2, 1.01, xm + 0.08, 1.47, 0.142, 0.016, C.hierro)
    line(xm - 0.2, 1.47, xm + 0.08, 1.01, 0.142, 0.016, C.hierro)
    box(xm - 0.04, 3.65, 0.022, 0.026, 3.0, 0.026, C.pvc)

    // Bajante de PVC gris claro en el límite este junto a Brayhan (Foto 3 y 4)
    box(W - 0.07, H2 * 0.5, 0.065, 0.085, H2 - 0.2, 0.085, C.pvc)
    for (let y = 0.8; y < H2 - 0.4; y += 1.45) box(W - 0.07, y, 0.06, 0.11, 0.032, 0.11, 0x72706b)

    // Haz de cables pegados a la fachada con ligera catenaria natural (Fotos 1-3)
    const segs = 12
    for (const [yBase, sag] of [
      [6.42, 0.08],
      [6.5, 0.05],
      [6.58, 0.11],
    ]) {
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs,
          t1 = (i + 1) / segs
        const yA = yBase - sag * 4 * t0 * (1 - t0)
        const yB = yBase - sag * 4 * t1 * (1 - t1)
        line(t0 * W, yA, t1 * W, yB, 0.072, 0.02, C.cable)
      }
    }
    box(W - 0.58, 5.65, 0.055, 0.18, 0.22, 0.09, 0xd8d5cc)
    box(W - 0.58, 4.15, 0.035, 0.024, 2.8, 0.024, C.cable)

    for (const f of [0.05, 0.28, 0.51]) {
      box(W * f, H3 + 0.36, -0.05, 0.022, 0.72, 0.022, C.hierroClaro)
    }
    box(xSplit - 1.45, H3 + 2.45, -4.4, 0.09, 2.4, 0.09, 0xbab7b0)
    for (const s of lados) box(xSplit - 1.45 + s * 0.24, H3 + 2.9, -4.4, 0.11, 0.85, 0.14, 0xdad7cf)
  }

  for (const v of win2) ventanaPiso339(g, detalle, v.xc, y20, y21, v.gw, cheek, v.cols, v)
  for (const v of win3) ventanaPiso339(g, detalle, v.xc, y30, y31, v.gw, cheek, v.cols, v)
}

// ============================================================================
// EDIFICIO VECINO GRIS-TAUPE AL OESTE DE LA CASA 339 (Fotos 3 y 4)
// ============================================================================
export function vecinoGrisNoviembre(g, detalle) {
  const { W, H, box, panel } = g
  const tono = 0xa79d8b
  const banda = 0xb8af9f
  const sombraVano = 0x5c5348
  const n = Math.max(7, Math.round(W / 1.72))
  const paso = W / n
  if (!detalle) {
    panel(W * 0.5, H * 0.5, 0.004, W, H, tono, 'estuco')
    box(W * 0.5, 3.65, 0.045, W, 0.55, 0.09, banda)
    box(W * 0.5, H - 0.12, 0.06, W, 0.22, 0.14, banda)
    box(W * 0.5, 0.42, 0.02, W, 0.62, 0.04, 0x877e71)
    for (let i = 0; i < n; i++) {
      const xc = (i + 0.5) * paso
      const vw = paso * 0.52
      panel(xc, 5.45, 0.012, vw + 0.08, 1.48, sombraVano)
      panel(xc, 5.45, 0.02, vw, 1.38, 0x554c44, 'visillo')
      box(xc, 4.71, 0.055, vw + 0.16, 0.09, 0.12, banda)
      if (i === n - 1) {
        panel(xc, 1.48, 0.018, vw + 0.24, 2.72, 0x7b523d, 'madera')
        box(xc, 3.35, 0.08, 1.15, 0.66, 0.06, 0x594d42)
      } else {
        panel(xc, 1.98, 0.012, vw + 0.08, 1.56, sombraVano)
        panel(xc, 1.98, 0.02, vw, 1.46, 0x4b4640, 'cristal')
        box(xc, 1.18, 0.05, vw + 0.14, 0.08, 0.1, banda)
      }
    }
    return
  }
  for (let i = 0; i < n; i++) {
    const xc = (i + 0.5) * paso
    const vw = paso * 0.52
    for (const s of lados) {
      panel(xc + s * vw * 0.5, 5.45, 0.032, 0.045, 1.4, 0x4b3b30)
      if (i < n - 1) panel(xc + s * vw * 0.5, 1.98, 0.032, 0.045, 1.48, 0x4b3b30)
    }
    panel(xc, 5.45, 0.034, 0.03, 1.38, 0x4b3b30)
    panel(xc, 5.65, 0.034, vw, 0.03, 0x4b3b30)
    if (i < n - 1) {
      panel(xc, 1.98, 0.034, 0.03, 1.46, 0x4b3b30)
      panel(xc, 2.18, 0.034, vw, 0.03, 0x4b3b30)
    }
  }
  // Farol público adosado a la pared cerca de la casa 339 (Foto 3)
  const fx = W - 1.1
  box(fx, 6.45, 0.05, 0.18, 0.18, 0.1, C.hierro)
  box(fx, 6.72, 0.94, 0.05, 0.05, 1.88, 0x80807b, -0.26)
  box(fx, 6.96, 1.92, 0.24, 0.1, 0.52, 0x9c9b95)
  box(fx, 6.9, 1.92, 0.18, 0.03, 0.36, 0xf2ebd4)
}

// ============================================================================
// VOLADIZO Y CUBIERTA COMPARTIDOS DE AUTO PARTS BRAYHAN
// ============================================================================
function voladizoBrayhan(g, detalle, x0, x1, extL, extR, cfg) {
  const { panel, quad } = g
  const D = BRAYHAN_D
  const ySof0 = 3.1,
    ySof1 = 3.26
  const ySill0 = 4.54,
    ySill1 = 4.64
  const yWin1 = 6.22
  const yFrieze1 = 6.76
  const yEaves1 = 6.83
  const yAttic = cfg.atticPeak ? 7.66 : 7.56

  const lCant = x0 - (extL ? D * MITER : 0)
  const rCant = x1 + (extR ? D * MITER : 0)
  const wCant = rCant - lCant
  const xcCant = (lCant + rCant) * 0.5

  const dSill = D + 0.045
  const lSill = x0 - (extL ? dSill * MITER : 0)
  const rSill = x1 + (extR ? dSill * MITER : 0)

  const dEaves = D + 0.2
  const lEaves = x0 - (extL ? dEaves * MITER : 0)
  const rEaves = x1 + (extR ? dEaves * MITER : 0)

  const dAttic = D - 0.1
  const lAttic = x0 - (extL ? dAttic * MITER : 0)
  const rAttic = x1 + (extR ? dAttic * MITER : 0)

  const dLip = dAttic + 0.045
  const lLip = x0 - (extL ? dLip * MITER : 0)
  const rLip = x1 + (extR ? dLip * MITER : 0)

  if (!detalle) {
    // 1. Losa de sofito blanca con inglete exacto
    const lSof = x0 - (extL ? (D + 0.04) * MITER : 0)
    const rSof = x1 + (extR ? (D + 0.04) * MITER : 0)
    quad([lSof, ySof0, D + 0.04], [rSof, ySof0, D + 0.04], [rSof, ySof1, D + 0.04], [lSof, ySof1, D + 0.04], C.sofito)
    quad([x0, ySof0, 0], [x1, ySof0, 0], [rSof, ySof0, D + 0.04], [lSof, ySof0, D + 0.04], C.sofito)
    quad([lSof, ySof1, D + 0.04], [rSof, ySof1, D + 0.04], [x1, ySof1, 0], [x0, ySof1, 0], C.sofito)
    panel((x0 + x1) * 0.5, (Y_ZOCALO + ySof0) * 0.5, 0.004, x1 - x0, ySof0 - Y_ZOCALO, C.ocre)

    // Ménsulas trapezoidales blancas bajo el sofito (Foto 4)
    for (const mx of cfg.corbels || []) {
      const cw = 0.24
      quad([mx - cw * 0.5, ySof0, D - 0.04], [mx + cw * 0.5, ySof0, D - 0.04], [mx + cw * 0.5, ySof0 - 0.24, 0.01], [mx - cw * 0.5, ySof0 - 0.24, 0.01], C.sofito)
      for (const s of lados) {
        quad(
          [mx + s * cw * 0.5, ySof0, 0.01],
          [mx + s * cw * 0.5, ySof0, D - 0.04],
          [mx + s * cw * 0.5, ySof0 - 0.24, 0.01],
          [mx + s * cw * 0.5, ySof0 - 0.24, 0.01],
          0xd6d1c6,
        )
      }
    }

    // 2. Antepecho ocre liso
    panel(xcCant, (ySof1 + ySill0) * 0.5, D, wCant, ySill0 - ySof1, C.ocre)

    // 3. Alféizar corrido fino gris-blanco
    quad([lSill, ySill0, dSill], [rSill, ySill0, dSill], [rSill, ySill1, dSill], [lSill, ySill1, dSill], C.alfeizar)
    quad([lCant, ySill1, D], [rCant, ySill1, D], [rSill, ySill1, dSill], [lSill, ySill1, dSill], 0xeeebe3)
    quad([lCant, ySill0, D], [rCant, ySill0, D], [rSill, ySill0, dSill], [lSill, ySill0, dSill], 0xc9c4b8)

    // 4. Machones laterales (ladrillo marrón-burdeos o mosaico)
    const { win0, win1, leftKind, rightKind } = cfg
    if (leftKind === 'brick') ladrilloCeramico(g, lCant, win0, ySill1, yWin1, D + 0.002, lCant)
    else if (leftKind === 'mosaic') mosaicoMulticolor(g, lCant, win0, ySill1, yWin1, D + 0.002, lCant, ySill1, 0.22, 0.25, 53)
    if (rightKind === 'brick') ladrilloCeramico(g, win1, rCant, ySill1, yWin1, D + 0.002, win1)
    else if (rightKind === 'mosaic') mosaicoMulticolor(g, win1, rCant, ySill1, yWin1, D + 0.002, win1, ySill1, 0.22, 0.25, 67)

    // 5. Friso superior ocre bajo el alero
    panel(xcCant, (yWin1 + yFrieze1) * 0.5, D, wCant, yFrieze1 - yWin1, C.ocre)

    // 6. Alero fino saliente de calamina ondulada + línea de sombra inferior
    quad([lCant, yFrieze1, D], [rCant, yFrieze1, D], [rEaves, yFrieze1 + 0.015, dEaves], [lEaves, yFrieze1 + 0.015, dEaves], 0x77746e)
    quad([lEaves, yFrieze1 + 0.015, dEaves], [rEaves, yFrieze1 + 0.015, dEaves], [rEaves, yEaves1, dEaves], [lEaves, yEaves1, dEaves], C.zincClaro)
    quad([lEaves, yEaves1, dEaves], [rEaves, yEaves1, dEaves], [rAttic, yEaves1 + 0.09, dAttic], [lAttic, yEaves1 + 0.09, dAttic], C.zincOscuro)

    // 7. Ático/parapeto ocre-durazno bajo sobre la calamina (ingletado en esquinas)
    const yL = cfg.atticL ?? yAttic
    const yR = cfg.atticR ?? yAttic
    if (cfg.atticPeak) {
      const xm = (lAttic + rAttic) * 0.5
      const yPk = yAttic + 0.18
      quad([lAttic, yEaves1 + 0.05, dAttic], [xm, yEaves1 + 0.05, dAttic], [xm, yPk, dAttic], [lAttic, yL, dAttic], C.ocreAtico)
      quad([xm, yEaves1 + 0.05, dAttic], [rAttic, yEaves1 + 0.05, dAttic], [rAttic, yR, dAttic], [xm, yPk, dAttic], C.ocreAtico)
      quad([lAttic, yL, dAttic], [xm, yPk, dAttic], [xm, yPk + 0.055, dLip], [lLip, yL + 0.055, dLip], C.ocreClaro)
      quad([xm, yPk, dAttic], [rAttic, yR, dAttic], [rLip, yR + 0.055, dLip], [xm, yPk + 0.055, dLip], C.ocreClaro)
    } else {
      quad([lAttic, yEaves1 + 0.05, dAttic], [rAttic, yEaves1 + 0.05, dAttic], [rAttic, yR, dAttic], [lAttic, yL, dAttic], C.ocreAtico)
      quad([lAttic, yL, dAttic], [rAttic, yR, dAttic], [rLip, yR + 0.055, dLip], [lLip, yL + 0.055, dLip], C.ocreClaro)
    }

    if (!extL) {
      quad([x0, ySof0, 0], [x0, ySof0, D], [x0, yFrieze1, D], [x0, yFrieze1, 0], C.ocre)
      quad([x0, yEaves1, 0], [x0, yEaves1, dAttic], [x0, yL, dAttic], [x0, yL, 0], C.ocreAtico)
    }
    if (!extR) {
      quad([x1, ySof0, D], [x1, ySof0, 0], [x1, yFrieze1, 0], [x1, yFrieze1, D], C.ocre)
      quad([x1, yEaves1, dAttic], [x1, yEaves1, 0], [x1, yR, 0], [x1, yR, dAttic], C.ocreAtico)
    }
  } else {
    // Ondulación fina y realista del canto de calamina (sin bloques contrastados)
    const ribs = Math.max(18, Math.round((rEaves - lEaves) / 0.065))
    const step = (rEaves - lEaves) / ribs
    for (let i = 0; i < ribs; i++) {
      const rx = lEaves + (i + 0.5) * step
      panel(rx, (yFrieze1 + 0.015 + yEaves1) * 0.5, dEaves + 0.004, step * 0.52, yEaves1 - yFrieze1 - 0.015, i % 2 ? C.zincOscuro : C.zincClaro)
    }
  }

  ventanaBrayhan(g, detalle, cfg.win0, cfg.win1, ySill1, yWin1, D, cfg.cols, cfg.winOpts || {})
}

// Cartel de lona "AUTO PARTS BRAYHAN" sobre el portón de la ochava (Foto 4)
function cartelBrayhan(g, detalle, xc, y0, y1, w, d) {
  const { box, panel, label, ring } = g
  const h = y1 - y0,
    yc = (y0 + y1) * 0.5
  if (!detalle) {
    // Marco metálico perimetral y fondo impreso claro de alto contraste
    box(xc, yc, d, w + 0.045, h + 0.045, 0.04, 0xc8c5be)
    panel(xc, yc, d + 0.023, w, h, 0xeeece6)
    // Franja superior roja fina y degradado claro + banda media amarillo pálido
    panel(xc, y1 - h * 0.04, d + 0.027, w - 0.02, h * 0.075, C.rojoBrayhan)
    panel(xc, y1 - h * 0.12, d + 0.026, w - 0.02, h * 0.11, 0xdfa094)
    panel(xc, yc - h * 0.15, d + 0.026, w * 0.54, h * 0.17, C.amarilloBrayhan)
    // Bloque gráfico izquierdo (frente de auto oscuro + faros abajo)
    const lx = xc - w * 0.39
    panel(lx, yc, d + 0.028, w * 0.2, h * 0.84, 0x5c6266)
    panel(lx, y0 + h * 0.15, d + 0.03, w * 0.16, h * 0.14, 0x3b4044)
    for (const s of lados) panel(lx + s * w * 0.055, y0 + h * 0.15, d + 0.032, 0.055, 0.034, 0xe8e4d8)
    // Bloque gráfico derecho (disco/engranaje de repuesto plateado)
    const rx = xc + w * 0.39
    panel(rx, yc, d + 0.028, w * 0.19, h * 0.84, 0xb8bab7)
    ring(rx, yc + h * 0.04, d + 0.031, h * 0.22, h * 0.22, 0.042, 0x676b6e, 14)
    ring(rx, yc + h * 0.04, d + 0.032, h * 0.08, h * 0.08, 0.024, 0x4b4e51, 10)
    return
  }
  const dt = d + 0.036
  // Tipografía principal limpia, bien espaciada y legible (sin solapes)
  label('AUTO PARTS', xc, y1 - h * 0.2, dt, w * 0.49, h * 0.2, C.azulBrayhan)
  label('BRAYHAN', xc, yc + h * 0.075, dt, w * 0.43, h * 0.22, C.azulBrayhan)
  label('TELF. 5264588  CEL. 73808568', xc, yc - h * 0.15, dt, w * 0.47, h * 0.085, C.hierro)
  // Texto lateral izquierdo sobre la silueta del auto
  const lx = xc - w * 0.39
  label('VENTA DE', lx, y1 - h * 0.2, dt, w * 0.165, h * 0.11, C.blanco)
  label('REPUESTOS', lx, yc + h * 0.06, dt, w * 0.18, h * 0.105, C.blanco)
  label('ACCESORIOS', lx, yc - h * 0.14, dt, w * 0.18, h * 0.095, C.blanco)
  // Emblemas de marcas en la franja inferior (Suzuki, Mitsubishi, Nissan, Honda)
  const ly = y0 + h * 0.14
  panel(xc - w * 0.18, ly, dt, 0.085, 0.085, C.rojoBrayhan)
  panel(xc - w * 0.08, ly, dt, 0.095, 0.08, C.rojoBrayhan)
  ring(xc + w * 0.06, ly, dt, 0.038, 0.038, 0.016, C.rojoBrayhan, 10)
  panel(xc + w * 0.06, ly, dt + 0.002, 0.105, 0.028, C.azulBrayhan)
  panel(xc + w * 0.17, ly, dt, 0.085, 0.088, C.rojoBrayhan)
  panel(xc + w * 0.17, ly, dt + 0.002, 0.046, 0.052, C.blanco)
}

// ============================================================================
// AUTO PARTS BRAYHAN — Tramo sobre 1.º de Noviembre + Ochava en Pagador
// ============================================================================
export function brayhan(g, detalle) {
  const { W, p, box, quad } = g
  const dRec = -0.22
  const dz = 7.4

  if (p.ochava) {
    const p0 = 0.68,
      p1 = W - 0.68
    const yStep = Y_SUELO + 0.3
    const yDoorTop = 2.66
    if (!detalle) {
      const cut = 1.6
      const dB = -4.2
      box(W * 0.5, 3.78, (dRec - 0.04 + dB) * 0.5, W + 0.04, 7.56, -dB + dRec - 0.04, C.ocre)
      quad([0, 7.55, 0.5], [W, 7.55, 0.5], [W - cut, 7.55, dB], [cut, 7.55, dB], C.techoGris)
      machonBaja(g, 0, p0, 0.004, 0, 21)
      machonBaja(g, p1, W, 0.004, p1, 22)
      box(W * 0.5, (Y_SUELO + yStep) * 0.5, (dRec + 0.02) * 0.5, p1 - p0, yStep - Y_SUELO, 0.02 - dRec, C.cementoGrada)
      jambasRehundidas(g, p0, p1, Y_SUELO, Y_ZOCALO, 0.004, dRec, true, 23)
      puertaTableros(g, false, p0, p1, yStep, yDoorTop, dRec + 0.02, 3, 5)
      box(W * 0.5, (yDoorTop + 3.1) * 0.5, dRec + 0.02, p1 - p0, 3.1 - yDoorTop, 0.04, C.maderaMarco)
    } else {
      puertaTableros(g, true, p0, p1, yStep, yDoorTop, dRec + 0.02, 3, 5, { handle: false })
    }
    cartelBrayhan(g, detalle, W * 0.5, 2.54, 3.06, p1 - p0 - 0.08, 0.02)
    voladizoBrayhan(g, detalle, 0, W, true, true, {
      win0: 0.72,
      win1: W - 0.72,
      leftKind: 'brick',
      rightKind: 'brick',
      cols: 5,
      winOpts: { ochavaBars: true, seed: 2 },
      corbels: [p0 - 0.04, p1 + 0.04],
      atticPeak: true,
      atticL: 7.58,
      atticR: 7.58,
    })
    return
  }

  // Tramo de Auto Parts Brayhan sobre calle 1.º de Noviembre (W ≈ 5.45 m)
  const w0 = W * 0.14,
    w1 = W * 0.57
  if (!detalle) {
    box(W * 0.5, 3.78, (dRec - 0.04 - dz) * 0.5, W, 7.56, dz + dRec - 0.04, C.ocre)
    quad([0, 7.56, 0.45], [W + 0.22, 7.56, 0.45], [W - 1.2, 7.56, -dz], [0, 7.56, -dz], C.techoGris)
    machonBaja(g, 0, w0, 0.004, 0, 31)
    zocaloNegro(g, w0, w1, Y_SUELO, Y_DADO - 0.014, 0.004, 0)
    g.panel((w0 + w1) * 0.5, Y_DADO, 0.009, w1 - w0, 0.03, C.junta)
    machonBaja(g, w1, W, 0.004, 0, 32)
    // Postigo de madera marrón de 4 columnas × 3 filas hasta el sofito (Foto 4)
    jambasRehundidas(g, w0, w1, Y_DADO, Y_ZOCALO, 0.004, dRec, false, 33)
    alfeizarNegro(g, w0, w1, Y_DADO, 0.004, dRec)
    puertaTableros(g, false, w0, w1, Y_DADO + 0.02, Y_ZOCALO, dRec + 0.02, 4, 3, { frameT: 0.045, topOlive: true })
  } else {
    puertaTableros(g, true, w0, w1, Y_DADO + 0.02, Y_ZOCALO, dRec + 0.02, 4, 3, { handle: false })
    box((w0 + w1) * 0.5, 1.94, -0.04, w1 - w0, 0.026, 0.026, C.hierro)
    box(W * 0.36, 8.22, -0.65, 0.03, 1.25, 0.03, C.hierroClaro)
    box(W * 0.36, 8.78, -0.65, 0.9, 0.025, 0.025, C.hierroClaro)
  }

  voladizoBrayhan(g, detalle, 0, W, false, true, {
    win0: 0.48,
    win1: W - 1.15,
    leftKind: 'mosaic',
    rightKind: 'brick',
    cols: 4,
    winOpts: { seed: 4 },
    corbels: [0.35],
    atticL: 7.46,
    atticR: 7.58,
  })
}

// ============================================================================
// RETORNO DE AUTO PARTS BRAYHAN SOBRE CALLE PAGADOR (riosPagador, Foto 4)
// ============================================================================
export function brayhanPagador(g, detalle) {
  const { W, H, box, panel, quad } = g
  const dRec = -0.22
  const m = W * 0.7 // Tramo en voladizo (~6.17 m desde la ochava, dejando ~2.6 m hasta espejosAuto)
  const w10 = 1.6,
    w11 = 3.1
  const w20 = 5.15,
    w21 = 6.75

  if (!detalle) {
    const dz = 7.4
    box(W * 0.5, H * 0.5, (dRec - 0.04 - dz) * 0.5, W, H, dz + dRec - 0.04, 0xdac79f)
    quad([-0.22, H + 0.01, 0.45], [W, H + 0.01, 0.45], [W, H + 0.01, -dz], [1.2, H + 0.01, -dz], C.techoGris)
    panel((m + W) * 0.5, (Y_ZOCALO + H) * 0.5, 0.002, W - m, H - Y_ZOCALO, 0xdac79f)
    box((m + W) * 0.5, H - 0.06, 0.05, W - m, 0.12, 0.12, C.parapeto)
    machonBaja(g, 0, w10, 0.004, 0, 41)
    zocaloNegro(g, w10, w11, Y_SUELO, Y_DADO - 0.014, 0.004, 0)
    panel((w10 + w11) * 0.5, Y_DADO, 0.009, w11 - w10, 0.03, C.junta)
    machonBaja(g, w11, w20, 0.004, 0, 42)
    zocaloNegro(g, w20, w21, Y_SUELO, Y_DADO - 0.014, 0.004, 0)
    panel((w20 + w21) * 0.5, Y_DADO, 0.009, w21 - w20, 0.03, C.junta)
    machonBaja(g, w21, W, 0.004, 0, 43)

    // Dos ventanas rehundidas de madera oscura hasta el sofito (Foto 4 derecha)
    for (const [xa, xb] of [
      [w10, w11],
      [w20, w21],
    ]) {
      jambasRehundidas(g, xa, xb, Y_DADO, Y_ZOCALO, 0.004, dRec, false, 44)
      alfeizarNegro(g, xa, xb, Y_DADO, 0.004, dRec)
      puertaTableros(g, false, xa, xb, Y_DADO + 0.02, Y_ZOCALO, dRec + 0.02, 2, 3, { frameT: 0.045 })
    }

    // Franja vertical estrecha saliente con mosaico en el muro rasante (Foto 4 derecha)
    const vx0 = m + 0.34,
      vx1 = m + 0.9
    box((vx0 + vx1) * 0.5, 4.56, 0.04, vx1 - vx0, 1.38, 0.08, C.junta)
    mosaicoMulticolor(g, vx0, vx1, 3.88, 5.24, 0.082, vx0, 3.88, 0.185, 0.225, 48)
    box((vx0 + vx1) * 0.5, 3.84, 0.055, vx1 - vx0 + 0.06, 0.05, 0.11, C.alfeizar)
    quad([m, 3.1, 0], [W, 3.1, 0], [W, 3.1, 0.12], [m, 3.1, 0.12], C.sofito)
  } else {
    for (const [xa, xb] of [
      [w10, w11],
      [w20, w21],
    ]) {
      puertaTableros(g, true, xa, xb, Y_DADO + 0.02, Y_ZOCALO, dRec + 0.02, 2, 3, { handle: false })
      for (const y of [1.66, 2.26]) box((xa + xb) * 0.5, y, -0.04, xb - xa, 0.024, 0.024, C.hierro)
    }
    box(W - 0.08, H * 0.5, 0.065, 0.085, H - 0.2, 0.085, 0x623f35)
  }

  voladizoBrayhan(g, detalle, 0, m, true, false, {
    win0: 1.05,
    win1: m - 0.46,
    leftKind: 'brick',
    rightKind: 'mosaic',
    cols: 4,
    winOpts: { seed: 6 },
    corbels: [0.35, m - 0.32],
    atticL: 7.58,
    atticR: 7.46,
  })
}

export const conjuntoSalinasBrayhan = {
  casaSalinasNoviembre,
  vecinoGrisNoviembre,
  brayhan,
}
