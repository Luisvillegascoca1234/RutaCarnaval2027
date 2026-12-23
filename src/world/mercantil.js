// Banco Mercantil Santa Cruz (esquina Adolfo Mier y Presidente Montes, Oruro).
// Edificio patrimonial ecléctico / Art Nouveau (1905–1906):
// - Chaflán central con portada de arco conopial flanqueado por cabezas de león,
//   puerta doble de madera con tableros en punta de diamante, óculo ovalado
//   tripartito con leones y guirnalda, rótulo "Mercantil Santa Cruz", friso
//   con rosetas y remate de medallón circular flanqueado por bustos esculpidos.
// - Ala sobre Presidente Montes: 3 vanos (balcón, cartela floral, balcón).
// - Ala sobre Adolfo Mier: 4 vanos alternados, con cabina acristalada de cajero
//   automático en el vano contiguo al chaflán.
import { HIERRO, MOLDURA, PIEDRA, TABLA } from './materia'

const H = 12.9

// Curva conopial pronunciada de la portada principal en el chaflán (y = 3.74..4.94).
const DOOR_ARCH = [
  [0.5, 3.74],
  [0.485, 3.9],
  [0.44, 4.06],
  [0.435, 4.24],
  [0.39, 4.44],
  [0.315, 4.62],
  [0.245, 4.78],
  [0.228, 4.94],
]

// Curva Art Nouveau amplia de los ventanales de planta baja en ambas alas laterales
// (hombros cóncavos suaves y remate ancho bajo la cornisa, fiel a Foto 1 y Foto 2).
const WING_ARCH = [
  [0.5, 3.72],
  [0.498, 4.18],
  [0.482, 4.42],
  [0.442, 4.6],
  [0.388, 4.74],
  [0.362, 4.86],
  [0.355, 4.96],
]

function traceCurve(c, curve, cx, ww, yBot) {
  c.beginPath()
  c.moveTo(cx - ww * 0.5, yBot)
  for (const [dx, y] of curve) c.lineTo(cx - dx * ww, y)
  for (let i = curve.length - 1; i >= 0; i--) {
    const [dx, y] = curve[i]
    c.lineTo(cx + dx * ww, y)
  }
  c.lineTo(cx + ww * 0.5, yBot)
  c.closePath()
}

function drawSunburstGrille(c, cx, ww, yTransom, yTop) {
  const cy = yTransom + 0.04
  c.save()
  c.strokeStyle = '#141719'
  c.lineWidth = 0.026
  for (let i = -8; i <= 8; i++) {
    const a = Math.PI * 0.5 + (i / 8.5) * (Math.PI * 0.48)
    const rad =
      i === 0
        ? yTop - cy
        : Math.min(
            (ww * 0.49) / Math.max(0.24, Math.abs(Math.cos(a))),
            (yTop - cy) / Math.max(0.24, Math.sin(a)),
          )
    c.beginPath()
    c.moveTo(cx, cy)
    c.lineTo(cx + Math.cos(a) * rad * 0.96, cy + Math.sin(a) * rad * 0.96)
    c.stroke()
  }
  for (const [rx, ry, lw] of [
    [ww * 0.16, 0.24, 0.028],
    [ww * 0.31, 0.5, 0.03],
    [ww * 0.44, 0.82, 0.026],
  ]) {
    c.lineWidth = lw
    c.beginPath()
    c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI)
    c.stroke()
  }
  c.lineWidth = 0.024
  for (const s of [-1, 1]) {
    c.beginPath()
    c.ellipse(cx + s * ww * 0.22, yTop - 0.32, 0.14, 0.15, s * 0.3, 0, Math.PI * 2)
    c.stroke()
  }
  c.restore()
}

function drawLowerGrille(c, cx, ww, yBot, yTop) {
  c.save()
  c.strokeStyle = '#141719'
  const cols = 6
  const step = ww / cols
  c.lineWidth = 0.024
  for (let i = 1; i < cols; i++) {
    const x = cx - ww * 0.5 + i * step
    c.beginPath()
    c.moveTo(x, yBot)
    c.lineTo(x, yTop)
    c.stroke()
  }
  for (const f of [0.16, 0.5, 0.84]) {
    const y = yBot + (yTop - yBot) * f
    c.beginPath()
    c.moveTo(cx - ww * 0.5, y)
    c.lineTo(cx + ww * 0.5, y)
    c.stroke()
  }
  c.lineWidth = 0.022
  for (let i = 0; i < cols; i++) {
    const x = cx - ww * 0.5 + (i + 0.5) * step
    for (let k = 0; k < 4; k++) {
      const y = yBot + 0.28 + k * ((yTop - yBot - 0.52) / 3)
      c.beginPath()
      c.ellipse(x, y, step * 0.34, 0.18, (i + k) % 2 ? 0.34 : -0.34, 0, Math.PI * 2)
      c.stroke()
    }
  }
  c.lineWidth = 0.032
  c.beginPath()
  c.ellipse(cx, (yBot + yTop) * 0.5, ww * 0.22, 0.42, 0, 0, Math.PI * 2)
  c.stroke()
  c.restore()
}

function drawStuccoGarland(c, x0, y0, pw, ph, recessed = true) {
  const cx = x0 + pw * 0.5
  c.save()
  if (recessed) {
    c.fillStyle = '#e3d2af'
    c.fillRect(x0, y0, pw, ph)
    c.strokeStyle = '#bda578'
    c.lineWidth = 0.026
    c.strokeRect(x0 + 0.015, y0 + 0.015, pw - 0.03, ph - 0.03)
  }
  // Doble guirnalda fluida Art Nouveau con sombra y relieve blanco brillante
  for (const [dy, col, lw] of [
    [-0.028, '#9f875c90', 0.105],
    [0, '#f7f2e5', 0.088],
    [0.018, '#ffffff', 0.042],
  ]) {
    c.strokeStyle = col
    c.lineWidth = lw
    c.beginPath()
    c.moveTo(x0 + 0.14, y0 + ph * 0.74 + dy)
    c.quadraticCurveTo(cx, y0 + ph * 0.06 + dy, x0 + pw - 0.14, y0 + ph * 0.74 + dy)
    c.stroke()
  }
  // Hojas esculpidas a lo largo del festón
  for (let i = -6; i <= 6; i++) {
    const t = i / 6
    const gx = cx + t * (pw * 0.4)
    const gy = y0 + ph * (0.35 + 0.39 * t * t)
    const sz = 0.082 - Math.abs(t) * 0.028
    c.fillStyle = '#a58d6478'
    c.beginPath()
    c.ellipse(gx, gy - 0.02, sz * 1.4, sz * 0.85, t * 0.55, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#fcf9f1'
    c.beginPath()
    c.ellipse(gx, gy, sz * 1.3, sz * 0.78, t * 0.55, 0, Math.PI * 2)
    c.fill()
  }
  // Cintas superiores y roseta central
  for (const s of [-1, 1]) {
    c.strokeStyle = '#faf6ec'
    c.lineWidth = 0.036
    c.beginPath()
    c.moveTo(x0 + (s < 0 ? 0.14 : pw - 0.14), y0 + ph * 0.74)
    c.quadraticCurveTo(cx + s * pw * 0.22, y0 + ph * 0.88, cx + s * pw * 0.1, y0 + ph * 0.62)
    c.stroke()
    c.fillStyle = '#fffdf8'
    c.beginPath()
    c.arc(x0 + (s < 0 ? 0.14 : pw - 0.14), y0 + ph * 0.74, 0.072, 0, Math.PI * 2)
    c.fill()
  }
  c.fillStyle = '#fffdf8'
  c.beginPath()
  c.arc(cx, y0 + ph * 0.36, 0.105, 0, Math.PI * 2)
  c.fill()
  c.restore()
}

function drawParapetRelief(c, x0, y0, pw, ph) {
  c.save()
  c.fillStyle = '#e5d5b4'
  c.fillRect(x0, y0, pw, ph)
  c.strokeStyle = '#c4ae84'
  c.lineWidth = 0.024
  c.strokeRect(x0 + 0.015, y0 + 0.015, pw - 0.03, ph - 0.03)
  const step = 0.26
  for (let x = x0 + 0.16; x < x0 + pw - 0.12; x += step) {
    const y = y0 + ph * 0.5
    c.strokeStyle = '#f8f1e0'
    c.lineWidth = 0.026
    c.beginPath()
    c.ellipse(x, y, 0.095, ph * 0.3, 0.35, 0, Math.PI * 2)
    c.stroke()
    c.strokeStyle = '#b9a27970'
    c.lineWidth = 0.016
    c.beginPath()
    c.ellipse(x + 0.014, y - 0.015, 0.088, ph * 0.26, -0.35, 0, Math.PI * 2)
    c.stroke()
  }
  c.restore()
}

export function bankPaint(id, { c, rect, grad, text, w, h, r }) {
  if (id === 'bancoAtm') {
    grad(0, 0, w, h, ['#0a4727', '#106036', '#156d3e'])
    rect(0, 0, w, 0.028, '#238450')
    rect(0, h - 0.025, w, 0.025, '#07361d')
    text('Mercantil Santa Cruz', w * 0.43, h * 0.34, 0.165, '#f2f7f2', w * 0.72, '700 100px Arial')
    const lx = w * 0.88,
      ly = h * 0.5
    c.beginPath()
    c.arc(lx, ly, 0.125, 0, Math.PI * 2)
    c.fillStyle = '#3ef086'
    c.fill()
    c.beginPath()
    c.arc(lx, ly, 0.075, 0, Math.PI * 2)
    c.fillStyle = '#c8ffe0'
    c.fill()
    return
  }

  const corner = id === 'chaflan'
  const hasCartouche = id === 'bancoCartela'

  // Revoque crema champán limpio y luminoso
  grad(0, 0, w, h, ['#e6d7b8', '#efe2c5', '#f3e7cd', '#f5ead2', '#eddfc0', '#e5d4b1'])

  // Sombreado sutil bajo molduras horizontales
  for (const [y, dy, a] of [
    [5.46, 0.44, '#6a543440'],
    [10.62, 0.3, '#6a543435'],
    [11.58, 0.44, '#5c462852'],
    [12.76, 0.2, '#6a543432'],
  ])
    grad(0, y - dy, w, dy, ['#6a543400', a])

  // Zócalo de piedra gris verdoso oscuro (y = 0..1.30 m)
  grad(0, 0, w, 1.3, ['#4c524c', '#5a6059', '#646b63'])
  for (let x = 0; x < w; x += 0.78) {
    rect(x, 0, 0.016, 1.3, '#3b403b')
    rect(x + 0.016, 0.02, 0.012, 1.26, '#767d75')
  }
  rect(0, 1.24, w, 0.06, '#747b73')

  const cx = w * 0.5

  if (corner) {
    // --- CHAFLÁN (4.224 m × 12.90 m) ---
    const dw = 2.16
    rect(cx - dw * 0.5 - 0.14, 0, dw + 0.28, 3.88, '#dccaa6')
    traceCurve(c, DOOR_ARCH, cx, dw, 0.04)
    c.fillStyle = '#181416'
    c.fill()
    // Doble hoja de madera oscura caoba con tableros biselados en diamante (y = 0.16..3.22)
    grad(cx - dw * 0.5, 0.16, dw, 3.06, ['#2c1712', '#3c2119', '#321b14'])
    for (const s of [-1, 1]) {
      const lx = cx + s * 0.51
      const lw = 0.94
      for (const [py, ph] of [
        [0.34, 1.12],
        [1.64, 1.38],
      ]) {
        rect(lx - lw * 0.42, py, lw * 0.84, ph, '#25130e')
        rect(lx - lw * 0.36, py + 0.07, lw * 0.72, ph - 0.14, '#44261d')
        c.beginPath()
        c.moveTo(lx, py + ph - 0.14)
        c.lineTo(lx + lw * 0.3, py + ph * 0.5)
        c.lineTo(lx, py + 0.14)
        c.lineTo(lx - lw * 0.3, py + ph * 0.5)
        c.closePath()
        c.fillStyle = '#361d15'
        c.fill()
        c.strokeStyle = '#563428'
        c.lineWidth = 0.018
        c.stroke()
      }
    }
    rect(cx - 0.035, 0.16, 0.07, 3.06, '#23120d')
    rect(cx - dw * 0.5, 3.18, dw, 0.1, '#2f1912')
    grad(cx - dw * 0.48, 3.28, dw * 0.96, 0.54, ['#151b24', '#222b38', '#141922'])
    rect(cx - dw * 0.5, 3.78, dw, 0.08, '#2f1912')
    c.save()
    traceCurve(c, DOOR_ARCH, cx, dw * 0.95, 3.84)
    c.clip()
    grad(cx - dw * 0.5, 3.84, dw, 1.12, ['#161e2a', '#233042', '#17202e'])
    drawSunburstGrille(c, cx, dw * 0.95, 3.84, 4.94)
    c.restore()

    // Placa oscura rectangular a la derecha del acceso
    rect(cx + 1.32, 2.38, 0.44, 0.28, '#2b201c')
    rect(cx + 1.35, 2.41, 0.38, 0.22, '#3a2b25')
    for (let k = 0; k < 3; k++) rect(cx + 1.4, 2.46 + k * 0.055, 0.28, 0.012, '#9a8458')

    // Segundo piso: vano tripartito inferior + gran óculo ovalado horizontal
    const rx = 1.18,
      ry = 0.88,
      ocy = 8.88
    grad(cx - 1.14, 6.6, 2.28, 1.65, ['#1a171c', '#26212a', '#1b1d26'])
    for (const [vx, vw] of [
      [cx - 0.88, 0.42],
      [cx, 0.98],
      [cx + 0.88, 0.42],
    ]) {
      grad(vx - vw * 0.48, 6.62, vw * 0.96, 1.56, ['#18202c', '#263142', '#171d28'])
      c.strokeStyle = '#3f2219'
      c.lineWidth = 0.048
      c.strokeRect(vx - vw * 0.46, 6.64, vw * 0.92, 1.52)
      for (const my of [7.12, 7.62]) rect(vx - vw * 0.46, my, vw * 0.92, 0.04, '#44261c')
    }
    rect(cx - 0.03, 6.64, 0.06, 1.52, '#3d2118')

    // Enjutas curvas de la pared crema abrazando la parte baja del óculo
    c.fillStyle = '#f0e3c6'
    for (const s of [-1, 1]) {
      c.beginPath()
      c.moveTo(cx + s * 1.38, 7.95)
      c.lineTo(cx + s * 1.1, 7.95)
      c.quadraticCurveTo(cx + s * 0.98, 8.22, cx + s * 1.18, 8.65)
      c.lineTo(cx + s * 1.38, 8.65)
      c.closePath()
      c.fill()
    }

    // Óculo ovalado horizontal
    c.save()
    c.beginPath()
    c.ellipse(cx, ocy, rx + 0.12, ry + 0.1, 0, 0, Math.PI * 2)
    c.fillStyle = '#c8b38a'
    c.fill()
    c.beginPath()
    c.ellipse(cx, ocy, rx, ry, 0, 0, Math.PI * 2)
    c.fillStyle = '#331c15'
    c.fill()
    c.beginPath()
    c.ellipse(cx, ocy, rx - 0.06, ry - 0.06, 0, 0, Math.PI * 2)
    c.clip()
    grad(cx - rx, ocy - ry, rx * 2, ry * 2, ['#151d2a', '#24344a', '#182436', '#101722'])
    grad(cx - rx * 0.7, ocy + 0.1, rx * 1.4, ry * 0.8, ['#4e6e9400', '#6d94bd33'])
    c.strokeStyle = '#47281e'
    c.lineWidth = 0.055
    for (const my of [ocy - 0.28, ocy + 0.34]) {
      c.beginPath()
      c.moveTo(cx - rx, my)
      c.lineTo(cx + rx, my)
      c.stroke()
    }
    for (const s of [-1, 1]) {
      c.beginPath()
      c.moveTo(cx + s * 0.52, ocy - ry)
      c.lineTo(cx + s * 0.52, ocy + ry)
      c.stroke()
    }
    c.lineWidth = 0.042
    c.beginPath()
    c.ellipse(cx, ocy - 0.06, rx * 0.68, ry * 0.56, 0, 0, Math.PI * 2)
    c.stroke()
    c.restore()

    // Ceja blanca esculpida sobre el óculo
    c.save()
    c.beginPath()
    c.ellipse(cx, ocy + 0.06, rx + 0.18, ry + 0.22, 0, Math.PI * 0.18, Math.PI * 0.82)
    c.strokeStyle = '#c2ab82'
    c.lineWidth = 0.24
    c.stroke()
    c.beginPath()
    c.ellipse(cx, ocy + 0.07, rx + 0.17, ry + 0.21, 0, Math.PI * 0.19, Math.PI * 0.81)
    c.strokeStyle = '#f8f4e8'
    c.lineWidth = 0.18
    c.stroke()
    for (let i = -5; i <= 5; i++) {
      const a = Math.PI * 0.5 + i * 0.1
      const gx = cx + Math.cos(a) * (rx + 0.17)
      const gy = ocy + 0.07 + Math.sin(a) * (ry + 0.21)
      c.fillStyle = i === 0 ? '#ede4cf' : '#fffdf8'
      c.beginPath()
      c.arc(gx, gy, i === 0 ? 0.085 : 0.055, 0, Math.PI * 2)
      c.fill()
    }
    c.restore()

    // Rótulo "Mercantil Santa Cruz" en tipografía sans humanista dorado-oliva con sombra
    const signFont = '700 100px "Trebuchet MS", "Segoe UI", Arial, sans-serif'
    text('Mercantil Santa Cruz', cx + 0.026, 10.22, 0.34, '#4e422699', 3.44, signFont)
    text('Mercantil Santa Cruz', cx, 10.25, 0.34, '#92883f', 3.44, signFont)
    text('Mercantil Santa Cruz', cx - 0.008, 10.26, 0.34, '#b8ae5e70', 3.44, signFont)

    // Friso superior de 3 metopas rectangulares
    for (const [mx, mw] of [
      [0.62, 1.02],
      [1.76, 0.7],
      [2.58, 1.02],
    ]) {
      rect(mx, 10.82, mw, 0.64, '#e5d6b5')
      c.strokeStyle = '#c4ae82'
      c.lineWidth = 0.025
      c.strokeRect(mx, 10.82, mw, 0.64)
    }
    drawParapetRelief(c, 0.15, 12.14, w - 0.3, 0.62)
  } else {
    // --- VANO DE ALA LATERAL (3.85 m × 12.90 m) ---
    const ww = 2.04
    // 1. Ventana baja con hombro curvo Art Nouveau amplio (WING_ARCH, y = 1.30..4.96)
    c.save()
    traceCurve(c, WING_ARCH, cx, ww + 0.14, 1.3)
    c.fillStyle = '#dac7a0'
    c.fill()
    traceCurve(c, WING_ARCH, cx, ww, 1.32)
    c.clip()
    grad(cx - ww * 0.5, 1.32, ww, 3.66, ['#121720', '#1d2635', '#151c28', '#0f141c'])
    rect(cx - ww * 0.5, 3.64, ww, 0.1, '#3b2119')
    drawSunburstGrille(c, cx, ww, 3.7, 4.96)
    drawLowerGrille(c, cx, ww, 1.34, 3.64)
    c.restore()

    // 2. Segundo piso: nicho profundo en arco rebajado alto + ventana rectangular caoba
    const nw = 2.18,
      nBot = 6.38,
      nSpring = 9.4,
      nTop = 10.08
    c.save()
    c.beginPath()
    c.moveTo(cx - nw * 0.5, nBot)
    c.lineTo(cx - nw * 0.5, nSpring)
    c.ellipse(cx, nSpring, nw * 0.5, nTop - nSpring, 0, Math.PI, 0, true)
    c.lineTo(cx + nw * 0.5, nBot)
    c.closePath()
    c.fillStyle = '#e3d3b1'
    c.fill()
    c.clip()
    grad(cx - nw * 0.5, nTop - 0.62, nw, 0.62, ['#6b533200', '#6b53325c'])
    grad(cx - nw * 0.5, nBot, 0.32, nTop - nBot, ['#6b533252', '#6b533200'], false)
    grad(cx + nw * 0.5 - 0.24, nBot, 0.24, nTop - nBot, ['#6b533200', '#6b533238'], false)
    c.restore()

    // Ventana alta rectangular de madera caoba dentro del nicho (y = 6.50..9.38)
    const winW = 1.14,
      winBot = 6.5,
      winTop = 9.38
    rect(cx - winW * 0.5 - 0.05, winBot - 0.04, winW + 0.1, winTop - winBot + 0.08, '#2d1811')
    grad(cx - winW * 0.5, winBot, winW, winTop - winBot, ['#18202c', '#263448', '#1b2432', '#131922'])
    c.strokeStyle = '#4c2a1f'
    c.lineWidth = 0.075
    c.strokeRect(cx - winW * 0.5, winBot, winW, winTop - winBot)
    rect(cx - 0.032, winBot, 0.064, winTop - winBot, '#4a291e')
    rect(cx - winW * 0.5, 8.68, winW, 0.07, '#4a291e')
    for (const my of [7.06, 7.6, 8.14]) rect(cx - winW * 0.5, my, winW, 0.038, '#532f23')

    // Cartela floral blanca esculpida bajo el alféizar en vanos alternados
    if (hasCartouche) {
      drawStuccoGarland(c, cx - 0.66, 5.84, 1.32, 0.52, false)
    }

    // 3. Guirnalda floral blanca en el friso superior (y = 10.76..11.48)
    drawStuccoGarland(c, 0.54, 10.76, w - 1.08, 0.72, true)
    for (const px of [0.02, w - 0.42]) {
      rect(px, 10.78, 0.4, 0.66, '#e5d5b3')
      c.fillStyle = '#faf6eb'
      c.beginPath()
      c.arc(px + 0.2, 11.11, 0.13, 0, Math.PI * 2)
      c.fill()
    }
    // 4. Relieve arabesco del pretil
    drawParapetRelief(c, 0.38, 12.14, w - 0.76, 0.62)
  }

  for (let i = 0; i < 1500; i++)
    rect(r() * w, r() * h, 0.024 * r(), 0.06 * r(), i % 2 ? '#5a43260f' : '#fffdf01c')
}

export function bankDetails({ b, wire, quad, scroll, surface, width, h = H, corner, mier }) {
  const n = corner ? 1 : mier ? 4 : 3
  const bay = width / n

  const cream = 0xefe3c6
  const creamMid = 0xe4d4b2
  const sandstone = MOLDURA | 0xd8c39b
  const shade = 0xc5ae84
  const white = MOLDURA | 0xfaf6ec
  const whiteBright = MOLDURA | 0xfffdf7
  const whiteShade = MOLDURA | 0xe5ddca
  const granite = PIEDRA | 0x5c635b
  const graniteCap = PIEDRA | 0x737a72
  const iron = HIERRO | 0x16181a
  const mahogany = TABLA | 0x3f2219
  const mahoganyHi = TABLA | 0x532e22

  // Tangentes de inglete exactas en las dos aristas del chaflán
  const tanL = corner ? 0.4685 : mier ? 0 : 0.3724
  const tanR = corner ? 0.3724 : mier ? 0.4685 : 0

  function miterBand(yLo, yHi, zBack, zFront, col, xStart = 0, xEnd = width) {
    const tL = xStart <= 0.01 ? tanL : 0
    const tR = xEnd >= width - 0.01 ? tanR : 0
    const xL0 = xStart - zBack * tL,
      xR0 = xEnd + zBack * tR
    const xL1 = xStart - zFront * tL,
      xR1 = xEnd + zFront * tR
    quad([xL1, yLo, zFront], [xR1, yLo, zFront], [xR1, yHi, zFront], [xL1, yHi, zFront], col)
    quad([xL1, yHi, zFront], [xR1, yHi, zFront], [xR0, yHi, zBack], [xL0, yHi, zBack], col)
    quad([xL0, yLo, zBack], [xR0, yLo, zBack], [xR1, yLo, zFront], [xL1, yLo, zFront], col)
    if (!tL) quad([xL0, yLo, zBack], [xL1, yLo, zFront], [xL1, yHi, zFront], [xL0, yHi, zBack], col)
    if (!tR) quad([xR1, yLo, zFront], [xR0, yLo, zBack], [xR0, yHi, zBack], [xR1, yHi, zFront], col)
  }

  // Cubierta plana rehundida detrás del pretil (sin sobresalir por delante del medallón)
  {
    const roofY = h - 0.22
    const dz = corner ? 3.55 : 7.3
    const xL = corner ? -1.4 : mier ? 0 : 2.95
    const xR = corner ? width + 1.4 : mier ? width - 2.95 : width
    quad([0, roofY, -0.02], [width, roofY, -0.02], [xR, roofY, -dz], [xL, roofY, -dz], 0xc9beaa)
    // Espesor superior del muro del pretil hacia la azotea
    quad([0, h, 0], [width, h, 0], [width, h, -0.28], [0, h, -0.28], creamMid)
    quad([width, h, -0.28], [0, h, -0.28], [0, roofY, -0.28], [width, roofY, -0.28], cream)
  }

  if (!corner) {
    for (let j = 0; j < n; j++) {
      const hasBalcony = mier ? j === 1 || j === 3 : j === 0 || j === 2
      surface(hasBalcony ? 'bancoBalcon' : 'bancoCartela', j * bay, 0.01, 0, (j + 1) * bay, h)
    }
  }

  // 1. Zócalo de piedra gris con inglete
  if (corner) {
    const gapL = width * 0.5 - 1.12,
      gapR = width * 0.5 + 1.12
    miterBand(0, 1.26, 0, 0.075, granite, 0, gapL)
    miterBand(1.26, 1.33, 0, 0.115, graniteCap, 0, gapL)
    miterBand(0, 1.26, 0, 0.075, granite, gapR, width)
    miterBand(1.26, 1.33, 0, 0.115, graniteCap, gapR, width)
  } else {
    const zEnd = mier ? width - bay + 0.7 : width
    miterBand(0, 1.26, 0, 0.075, granite, 0, zEnd)
    miterBand(1.26, 1.33, 0, 0.115, graniteCap, 0, zEnd)
    if (mier) {
      miterBand(0, 1.26, 0, 0.075, granite, width - 0.7, width)
      miterBand(1.26, 1.33, 0, 0.115, graniteCap, width - 0.7, width)
    }
  }

  // 2. Cornisa de entrepiso (limpia y proporcionada, dejando lucir ménsulas y cartelas)
  miterBand(5.44, 5.55, 0, 0.18, sandstone)
  miterBand(5.55, 5.68, 0, 0.26, cream)
  miterBand(5.68, 5.77, 0, 0.3, white)
  miterBand(5.77, 5.82, 0, 0.2, creamMid)

  // 3. Arquitrabe bajo el friso superior
  miterBand(10.58, 10.67, 0, 0.15, sandstone)
  miterBand(10.67, 10.74, 0, 0.21, cream)

  // 4. Gran cornisa principal escalonada
  miterBand(11.54, 11.65, 0, 0.34, sandstone)
  miterBand(11.65, 11.77, 0, 0.44, cream)
  miterBand(11.77, 11.94, 0, 0.56, sandstone)
  miterBand(11.94, 12.06, 0, 0.62, cream)
  miterBand(12.06, 12.11, 0, 0.46, shade)

  // 5. Albardilla del pretil (en el chaflán se interrumpe limpiamente ante el medallón)
  if (!corner) {
    miterBand(12.76, 12.86, 0, 0.22, sandstone)
    miterBand(12.86, 12.92, 0, 0.26, cream)
  }

  // --- Escultura y molduras ---

  function rosette(x, y, z, rad) {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      const pt = (ang, r, dz) => [x + Math.cos(ang) * r, y + Math.sin(ang) * r, z + dz]
      quad(
        pt(a, 0, 0.01),
        pt(a - 0.36, rad * 0.55, 0.045),
        pt(a, rad, 0.02),
        pt(a + 0.36, rad * 0.55, 0.045),
        whiteBright,
      )
    }
    b(x, y, z + 0.04, rad * 0.46, rad * 0.46, 0.045, creamMid)
  }

  // Ménsula Art Nouveau blanca estriada verticalmente (y = 4.35..6.66)
  function corbel(x) {
    b(x, 4.56, 0.06, 0.36, 0.42, 0.1, white)
    for (let k = -2; k <= 2; k++) {
      const lx = x + k * 0.062
      const lh = 0.28 - Math.abs(k) * 0.045
      b(lx, 4.4 + lh * 0.5, 0.12, 0.036, lh, 0.04, k % 2 ? whiteShade : whiteBright)
    }
    const prof = [
      [4.76, 0.1],
      [4.94, 0.17],
      [5.14, 0.29],
      [5.34, 0.37],
      [5.54, 0.4],
      [5.72, 0.43],
      [5.84, 0.45],
    ]
    b(x, 5.3, 0.14, 0.36, 1.06, 0.24, creamMid)
    for (let i = 1; i < prof.length; i++) {
      const [y0, z0] = prof[i - 1],
        [y1, z1] = prof[i]
      quad([x - 0.18, y0, z0], [x + 0.18, y0, z0], [x + 0.18, y1, z1], [x - 0.18, y1, z1], whiteBright)
      quad([x - 0.18, y0, 0.02], [x - 0.18, y0, z0], [x - 0.18, y1, z1], [x - 0.18, y1, 0.02], whiteShade)
      quad([x + 0.18, y0, z0], [x + 0.18, y0, 0.02], [x + 0.18, y1, 0.02], [x + 0.18, y1, z1], whiteShade)
      for (const f of [-0.125, -0.042, 0.042, 0.125]) {
        wire([x + f, y0, z0 + 0.014], [x + f, y1, z1 + 0.014], 0.026, white)
      }
    }
    // Bloque superior blanco estriado a la altura de la balaustrada
    b(x, 6.22, 0.24, 0.37, 0.76, 0.42, white)
    for (const s of [-0.082, 0.082]) b(x + s, 6.21, 0.445, 0.052, 0.52, 0.03, creamMid)
    b(x, 6.62, 0.26, 0.43, 0.08, 0.46, whiteBright)
    b(x, 6.53, 0.25, 0.4, 0.05, 0.44, whiteShade)
  }

  // Cabeza de león blanca facetada y orgánica orientada hacia el centro del vano
  function lionHead(x, y, z, dir) {
    // Corona radial de mechones de melena en abanico
    for (let i = 0; i < 8; i++) {
      const a = -1.25 + (i / 7) * 2.5
      const p0 = [x - dir * 0.05, y, z + 0.02]
      const p1 = [x + Math.cos(a) * 0.15 * dir - dir * 0.06, y + Math.sin(a) * 0.21, z + 0.16]
      const p2 = [x + Math.cos(a + 0.34) * 0.15 * dir - dir * 0.06, y + Math.sin(a + 0.34) * 0.21, z + 0.16]
      quad(p0, p1, p2, p0, i % 2 ? whiteBright : white)
    }
    // Cuello/soporte desde la pilastra o jamba
    quad(
      [x - dir * 0.08, y - 0.16, z],
      [x + dir * 0.14, y - 0.1, z + 0.12],
      [x + dir * 0.14, y + 0.13, z + 0.12],
      [x - dir * 0.08, y + 0.16, z],
      whiteShade,
    )
    // Frente esculpida y pómulos
    quad(
      [x + dir * 0.04, y + 0.02, z + 0.18],
      [x + dir * 0.21, y + 0.01, z + 0.15],
      [x + dir * 0.17, y + 0.14, z + 0.12],
      [x + dir * 0.02, y + 0.15, z + 0.16],
      whiteBright,
    )
    // Hocico adelantado hacia el vano (silueta de perfil leonino)
    quad(
      [x + dir * 0.14, y - 0.07, z + 0.16],
      [x + dir * 0.27, y - 0.04, z + 0.12],
      [x + dir * 0.24, y + 0.06, z + 0.12],
      [x + dir * 0.13, y + 0.06, z + 0.16],
      whiteBright,
    )
    // Mandíbula inferior y sombra de fauces
    quad(
      [x + dir * 0.08, y - 0.14, z + 0.14],
      [x + dir * 0.22, y - 0.11, z + 0.1],
      [x + dir * 0.22, y - 0.06, z + 0.12],
      [x + dir * 0.08, y - 0.07, z + 0.15],
      whiteShade,
    )
  }

  // Busto blanco esculpido con hombros curvos y cabeza facetada en pedestal del pretil
  function parapetBust(x, wPed = 0.88, hPed = 13.34) {
    const hBody = hPed - 12.08
    b(x, 12.08 + hBody * 0.5, 0.13, wPed, hBody, 0.28, cream)
    b(x, hPed - 0.07, 0.17, wPed + 0.14, 0.1, 0.36, sandstone)
    b(x, hPed + 0.01, 0.19, wPed + 0.2, 0.08, 0.4, cream)
    b(x, 12.6, 0.27, wPed * 0.74, 0.84, 0.03, creamMid)
    // Base foliada y hombros drapeados en trapecio suave
    quad([x - 0.3, 12.18, 0.31], [x + 0.3, 12.18, 0.31], [x + 0.24, 12.46, 0.35], [x - 0.24, 12.46, 0.35], whiteShade)
    quad([x - 0.26, 12.42, 0.35], [x + 0.26, 12.42, 0.35], [x + 0.18, 12.68, 0.37], [x - 0.18, 12.68, 0.37], white)
    // Cuello y cabeza ovalada facetada
    quad([x - 0.09, 12.66, 0.35], [x + 0.09, 12.66, 0.35], [x + 0.08, 12.79, 0.36], [x - 0.08, 12.79, 0.36], whiteShade)
    for (let i = 0; i < 8; i++) {
      const a0 = (i * Math.PI) / 4,
        a1 = ((i + 1) * Math.PI) / 4
      const pt = (a, rx, ry, dz) => [x + Math.cos(a) * rx, 12.94 + Math.sin(a) * ry, 0.37 + dz]
      quad([x, 12.94, 0.44], pt(a0, 0.13, 0.16, 0), pt(a1, 0.13, 0.16, 0), [x, 12.94, 0.44], i < 4 ? whiteBright : white)
    }
    // Volutas de melena / collar a ambos lados
    for (const s of [-1, 1]) {
      quad(
        [x + s * 0.1, 12.74, 0.36],
        [x + s * 0.26, 12.56, 0.33],
        [x + s * 0.22, 12.9, 0.34],
        [x + s * 0.1, 13.02, 0.36],
        whiteBright,
      )
    }
  }

  function balustrade(cx, span, yLo, yHi, count, depth, piers = false) {
    b(cx, yLo + 0.055, depth * 0.52, span + 0.16, 0.11, depth + 0.08, cream)
    b(cx, yLo + 0.12, depth * 0.54, span + 0.1, 0.045, depth + 0.06, white)
    b(cx, yHi - 0.04, depth * 0.78, span + 0.12, 0.085, 0.17, whiteBright)
    b(cx, yHi - 0.095, depth * 0.78, span + 0.06, 0.038, 0.14, whiteShade)
    for (const s of [-1, 1]) {
      const px = cx + s * (span * 0.5 + 0.02)
      b(px, (yLo + yHi) * 0.5, depth * 0.76, 0.12, yHi - yLo, 0.18, white)
      b(px, yHi + 0.035, depth * 0.76, 0.11, 0.075, 0.14, whiteBright)
    }
    const inner = span - 0.18
    for (let i = 0; i < count; i++) {
      const bx = cx - inner * 0.5 + ((i + 0.5) * inner) / count
      const z = depth * 0.78
      const hBal = yHi - yLo - 0.19
      const mid = yLo + 0.14 + hBal * 0.5
      b(bx, mid, z, 0.05, hBal, 0.056, white)
      b(bx, yLo + 0.23, z, 0.092, 0.105, 0.092, whiteBright)
      b(bx, yLo + 0.33, z, 0.108, 0.105, 0.108, white)
      b(bx, yHi - 0.17, z, 0.085, 0.075, 0.085, whiteBright)
    }
    if (piers) {
      for (const s of [-1, 1]) {
        b(cx + s * 0.62, (yLo + yHi) * 0.5, depth * 0.78, 0.135, yHi - yLo, 0.19, whiteBright)
      }
    }
  }

  // Cartela floral blanca esculpida en alto relieve (muy visible en Foto 1, vano central)
  function cartouche(cx, y = 6.1) {
    rosette(cx, y + 0.04, 0.15, 0.18)
    for (const s of [-1, 1]) {
      // Hojas curvas y volutas extendiéndose a ambos lados bajo el alféizar
      quad(
        [cx + s * 0.1, y - 0.06, 0.13],
        [cx + s * 0.44, y + 0.04, 0.15],
        [cx + s * 0.4, y + 0.2, 0.15],
        [cx + s * 0.08, y + 0.15, 0.13],
        whiteBright,
      )
      quad(
        [cx + s * 0.36, y + 0.06, 0.13],
        [cx + s * 0.64, y + 0.18, 0.11],
        [cx + s * 0.6, y + 0.26, 0.11],
        [cx + s * 0.34, y + 0.18, 0.14],
        white,
      )
      rosette(cx + s * 0.34, y + 0.1, 0.16, 0.1)
      b(cx + s * 0.18, y - 0.13, 0.12, 0.14, 0.1, 0.08, whiteShade)
    }
  }

  function upperBracket(x) {
    const prof = [
      [10.68, 0.08],
      [10.82, 0.2],
      [11.0, 0.27],
      [11.24, 0.3],
      [11.52, 0.32],
    ]
    for (let i = 1; i < prof.length; i++) {
      const [y0, z0] = prof[i - 1],
        [y1, z1] = prof[i]
      quad([x - 0.11, y0, z0], [x + 0.11, y0, z0], [x + 0.11, y1, z1], [x - 0.11, y1, z1], whiteBright)
      quad([x - 0.11, y0, 0.02], [x - 0.11, y0, z0], [x - 0.11, y1, z1], [x - 0.11, y1, 0.02], whiteShade)
      quad([x + 0.11, y0, z0], [x + 0.11, y0, 0.02], [x + 0.11, y1, 0.02], [x + 0.11, y1, z1], whiteShade)
    }
    b(x, 11.16, 0.16, 0.12, 0.72, 0.26, white)
  }

  function archTrim(curve, cx, ww, yBot, withRosettes = false) {
    const yStart = curve[0][1]
    const [dxTop, yTop] = curve[curve.length - 1]
    for (const s of [-1, 1]) {
      b(cx + s * (ww * 0.5 + 0.065), (yBot + yStart) * 0.5, 0.065, 0.13, yStart - yBot, 0.15, cream)
      for (let i = 1; i < curve.length; i++) {
        const pt = (idx, off, z) => [cx + s * (ww * curve[idx][0] + off), curve[idx][1], z]
        quad(pt(i - 1, 0, 0.14), pt(i, 0, 0.14), pt(i, 0.085, 0.14), pt(i - 1, 0.085, 0.14), cream)
        quad(pt(i - 1, 0, 0.14), pt(i, 0, 0.14), pt(i, 0, 0), pt(i - 1, 0, 0), sandstone)
      }
      if (withRosettes) {
        rosette(cx + s * (ww * dxTop + 0.15), yTop - 0.12, 0.14, 0.125)
      } else {
        rosette(cx + s * (ww * 0.45 + 0.08), 4.62, 0.14, 0.075)
      }
    }
    b(cx, yTop + 0.045, 0.08, ww * dxTop * 2 + 0.24, 0.1, 0.16, cream)
    b(cx, yTop - 0.01, 0.07, ww * dxTop * 2 + 0.04, 0.035, 0.14, sandstone)
  }

  // --- CHAFLÁN ---
  if (corner) {
    const cx = width * 0.5
    const dw = 2.16

    corbel(0.46)
    corbel(width - 0.46)

    b(cx, 0.08, 0.2, 2.38, 0.16, 0.42, 0x858a82)
    archTrim(DOOR_ARCH, cx, dw, 0.16, true)
    lionHead(cx - dw * 0.45, 3.98, 0.12, 1)
    lionHead(cx + dw * 0.45, 3.98, 0.12, -1)

    for (const s of [-1, 1]) {
      b(cx + s * 1.04, 1.72, 0.06, 0.09, 3.12, 0.14, mahogany)
      b(cx + s * 0.1, 1.48, 0.09, 0.032, 0.48, 0.06, 0xc7aa68)
    }
    b(cx, 1.72, 0.05, 0.06, 3.08, 0.1, mahogany)
    b(cx, 3.24, 0.07, dw, 0.1, 0.16, mahogany)
    b(cx, 3.82, 0.07, dw, 0.09, 0.15, mahogany)

    for (let i = -5; i <= 5; i++) {
      const a = Math.PI * 0.5 + (i / 5.6) * (Math.PI * 0.45)
      const len = i === 0 ? 1.04 : 0.72 + 0.25 * Math.sin(a)
      wire([cx, 3.86, 0.05], [cx + Math.cos(a) * len, 3.86 + Math.sin(a) * len, 0.05], 0.018, iron)
    }

    balustrade(cx, 2.36, 5.76, 6.6, 10, 0.4, true)

    // Segundo piso: pilastras interiores + cabezas de león + gran óculo ovalado
    for (const s of [-1, 1]) {
      const px = cx + s * 0.62
      b(px, 7.34, 0.12, 0.22, 1.5, 0.24, cream)
      b(px, 6.66, 0.14, 0.28, 0.1, 0.28, white)
      b(px, 8.05, 0.15, 0.27, 0.09, 0.28, white)
      lionHead(px + s * 0.02, 8.06, 0.18, -s)
      b(cx + s * 1.24, 7.36, 0.09, 0.16, 1.54, 0.18, cream)
      b(cx + s * 0.62, 8.88, 0.05, 0.055, 1.56, 0.09, mahogany)
    }
    b(cx, 7.36, 0.04, 0.05, 1.46, 0.08, mahogany)
    for (const my of [7.12, 7.62]) b(cx, my, 0.04, 2.16, 0.04, 0.07, mahogany)

    const rx = 1.18,
      ry = 0.88,
      ocy = 8.88
    const segs = 48
    for (let i = 0; i < segs; i++) {
      const a0 = (i * 2 * Math.PI) / segs
      const a1 = ((i + 1) * 2 * Math.PI) / segs
      if (Math.sin(a0) < -0.78 && Math.abs(Math.cos(a0)) < 0.56) continue
      const pt = (a, dr, z) => [cx + (rx + dr) * Math.cos(a), ocy + (ry + dr * 0.9) * Math.sin(a), z]
      quad(pt(a0, 0, 0.17), pt(a1, 0, 0.17), pt(a1, 0.12, 0.17), pt(a0, 0.12, 0.17), cream)
      quad(pt(a0, 0, 0.17), pt(a1, 0, 0.17), pt(a1, 0, 0), pt(a0, 0, 0), sandstone)
      wire(pt(a0, -0.02, 0.05), pt(a1, -0.02, 0.05), 0.04, mahogany)
      if (Math.sin(a0) > 0.52) {
        quad(pt(a0, 0.11, 0.2), pt(a1, 0.11, 0.2), pt(a1, 0.25, 0.2), pt(a0, 0.25, 0.2), whiteBright)
        if (i % 3 === 0) rosette(...pt(a0, 0.18, 0.21), 0.072)
      }
    }
    b(cx, ocy + ry + 0.18, 0.21, 0.19, 0.17, 0.1, whiteBright)
    b(cx, ocy - 0.28, 0.05, rx * 1.84, 0.055, 0.09, mahogany)
    b(cx, ocy + 0.34, 0.05, rx * 1.78, 0.05, 0.09, mahogany)

    // Friso superior del chaflán: ménsulas blancas + 3 metopas + motivo central ○|||○
    upperBracket(0.28)
    upperBracket(width - 0.28)
    for (const [mx, mw] of [
      [1.13, 1.02],
      [cx, 0.7],
      [width - 1.13, 1.02],
    ]) {
      b(mx, 11.48, 0.08, mw + 0.08, 0.06, 0.1, cream)
      b(mx, 10.8, 0.08, mw + 0.08, 0.06, 0.1, cream)
    }
    for (const dx of [-0.46, 0.46]) b(cx + dx, 11.14, 0.08, 0.08, 0.72, 0.1, cream)
    rosette(cx - 0.29, 10.82, 0.12, 0.105)
    rosette(cx + 0.29, 10.82, 0.12, 0.105)
    for (const k of [-1, 0, 1]) b(cx + k * 0.08, 10.82, 0.11, 0.042, 0.22, 0.09, whiteBright)

    // --- REMATE CORONAMIENTO DEL CHAFLÁN: 2 BUSTOS + GRAN MEDALLÓN CIRCULAR LIMPIO ---
    parapetBust(0.46, 0.94, 13.34)
    parapetBust(width - 0.46, 0.94, 13.34)

    const mCy = 13.18,
      rDisc = 0.96,
      rArch = 1.16,
      mSegs = 40
    // Muro base crema entre los dos pedestales (tras el disco, limpio y sin cortes)
    b(cx, 12.6, 0.02, 2.38, 1.04, 0.28, cream)
    // Enjutas florales blancas acunando la base del medallón
    for (const s of [-1, 1]) {
      quad(
        [cx + s * 0.42, 12.14, 0.2],
        [cx + s * 1.16, 12.14, 0.2],
        [cx + s * 1.16, 12.78, 0.2],
        [cx + s * 0.86, 12.48, 0.2],
        whiteShade,
      )
      rosette(cx + s * 0.92, 12.36, 0.22, 0.13)
      rosette(cx + s * 0.68, 12.24, 0.22, 0.095)
    }
    // Disco circular blanco impecable + arco moldurado + cierre posterior sólido
    for (let i = 0; i < mSegs; i++) {
      const a0 = (i * 2 * Math.PI) / mSegs
      const a1 = ((i + 1) * 2 * Math.PI) / mSegs
      const dp = (a, r, z) => [cx + Math.cos(a) * r, mCy + Math.sin(a) * r, z]
      quad([cx, mCy, 0.22], dp(a0, rDisc, 0.22), dp(a1, rDisc, 0.22), [cx, mCy, 0.22], white)
      quad([cx, mCy, -0.14], dp(a1, rArch, -0.14), dp(a0, rArch, -0.14), [cx, mCy, -0.14], creamMid)
      if (Math.sin(a0) > -0.18 || Math.sin(a1) > -0.18) {
        quad(dp(a0, rDisc, 0.34), dp(a1, rDisc, 0.34), dp(a1, rArch, 0.34), dp(a0, rArch, 0.34), sandstone)
        quad(dp(a0, rArch - 0.06, 0.37), dp(a1, rArch - 0.06, 0.37), dp(a1, rArch + 0.02, 0.37), dp(a0, rArch + 0.02, 0.37), cream)
        quad(dp(a0, rArch + 0.02, 0.37), dp(a1, rArch + 0.02, 0.37), dp(a1, rArch, -0.14), dp(a0, rArch, -0.14), creamMid)
        quad(dp(a0, rDisc, 0.22), dp(a1, rDisc, 0.22), dp(a1, rDisc, 0.34), dp(a0, rDisc, 0.34), shade)
      }
    }
    return
  }

  // --- ALAS LATERALES (PRESIDENTE MONTES = 3 VANOS, ADOLFO MIER = 4 VANOS) ---

  const ww = mier ? 1.92 : 2.08
  const nw = mier ? 2.04 : 2.22
  const winW = mier ? 1.12 : 1.18

  for (let i = 0; i <= n; i++) {
    const edge = i * bay
    const isStart = i === 0
    const isEnd = i === n

    if (isStart) {
      corbel(0.38)
      upperBracket(0.36)
    } else if (isEnd) {
      corbel(width - 0.38)
      upperBracket(width - 0.36)
    } else {
      corbel(edge - 0.34)
      corbel(edge + 0.34)
      // Dos finos listones blancos horizontales uniendo cada par de ménsulas (Foto 1)
      b(edge, 6.08, 0.28, 0.36, 0.045, 0.14, white)
      b(edge, 6.46, 0.28, 0.36, 0.045, 0.14, whiteBright)
      upperBracket(edge - 0.34)
      upperBracket(edge + 0.34)
      rosette(edge, 11.12, 0.11, 0.125)
      parapetBust(edge, 0.86, 13.28)
    }

    if ((isStart && mier) || (isEnd && !mier)) {
      b(edge + (isStart ? 0.34 : -0.34), 12.56, 0.13, 0.68, 0.92, 0.28, cream)
      b(edge + (isStart ? 0.34 : -0.34), 13.02, 0.16, 0.78, 0.1, 0.34, sandstone)
    }
  }

  for (let j = 0; j < n; j++) {
    const cx = (j + 0.5) * bay
    const hasBalcony = mier ? j === 1 || j === 3 : j === 0 || j === 2
    const isAtmBay = mier && j === n - 1

    // 1. Planta baja: ventanal con hombro Art Nouveau amplio (WING_ARCH)
    archTrim(WING_ARCH, cx, ww, isAtmBay ? 0.04 : 1.3, false)
    b(cx, 3.68, 0.06, ww, 0.08, 0.1, mahogany)

    for (let k = -6; k <= 6; k++) {
      const a = Math.PI * 0.5 + (k / 6.6) * (Math.PI * 0.46)
      const len = k === 0 ? 1.2 : 0.8 + 0.38 * Math.sin(a)
      wire([cx, 3.7, 0.055], [cx + Math.cos(a) * len, 3.7 + Math.sin(a) * len, 0.055], 0.017, iron)
    }

    if (isAtmBay) {
      // Cabina acristalada del cajero automático alojada limpiamente en el vano (Foto 2)
      const aw = 1.72,
        ah = 2.94
      b(cx, 1.24, 0.03, aw - 0.14, 2.38, 0.06, 0x3b7b63)
      b(cx, 1.48, 0.07, aw - 0.46, 0.78, 0.05, 0x6ec3a5)
      for (const s of [-1, 0, 1]) {
        b(cx + s * (aw * 0.48), ah * 0.5, 0.11, 0.06, ah, 0.16, 0xb7bdb7)
      }
      for (const py of [0.06, 1.18, 2.46, ah]) {
        b(cx, py, 0.11, aw, 0.055, 0.16, 0xb7bdb7)
      }
      b(cx - 0.12, 1.28, 0.2, 0.026, 0.46, 0.04, 0xd8ded8)
      b(cx, 2.71, 0.12, aw + 0.05, 0.48, 0.18, 0x0d522e)
      surface('bancoAtm', cx - aw * 0.5, 2.48, 0.22, cx + aw * 0.5, 2.94)
    } else {
      for (let k = -3; k <= 3; k++) {
        b(cx + k * (ww * 0.132), 2.48, 0.075, 0.024, 2.32, 0.032, iron)
      }
      for (const ry of [1.66, 2.48, 3.26]) b(cx, ry, 0.075, ww * 0.96, 0.024, 0.032, iron)
      scroll(cx, 2.48, 0.085, ww * 0.22, 0.42, 0.02, iron)
    }

    // 2. Balaustrada blanca o cartela floral esculpida
    if (hasBalcony) {
      balustrade(cx, 1.68, 5.76, 6.5, 6, 0.32, false)
    } else {
      cartouche(cx, 6.1)
    }

    // 3. Nicho en arco rebajado alto (sutil y nítido) + ventana rectangular caoba
    const nBot = 6.38,
      nSpring = 9.4,
      nTop = 10.08,
      rxN = nw * 0.5,
      ryN = nTop - nSpring
    for (const s of [-1, 1]) {
      b(cx + s * (rxN + 0.06), (nBot + nSpring) * 0.5, 0.055, 0.12, nSpring - nBot, 0.12, cream)
      b(cx + s * rxN, (nBot + nSpring) * 0.5, 0.055, 0.022, nSpring - nBot, 0.12, sandstone)
    }
    const aSegs = 16
    for (let k = 0; k < aSegs; k++) {
      const a0 = (k * Math.PI) / aSegs
      const a1 = ((k + 1) * Math.PI) / aSegs
      const pt = (a, off, z) => [cx + Math.cos(a) * (rxN + off), nSpring + Math.sin(a) * (ryN + off * 0.65), z]
      quad(pt(a0, 0, 0.115), pt(a1, 0, 0.115), pt(a1, 0.1, 0.115), pt(a0, 0.1, 0.115), cream)
      quad(pt(a0, 0, 0.115), pt(a1, 0, 0.115), pt(a1, 0, 0), pt(a0, 0, 0), sandstone)
    }
    b(cx, 6.44, 0.1, winW + 0.24, 0.1, 0.18, cream)
    for (const s of [-1, 1]) b(cx + s * (winW * 0.5), 7.94, 0.045, 0.07, 2.9, 0.09, mahogany)
    b(cx, 9.38, 0.05, winW + 0.08, 0.08, 0.1, mahogany)
    b(cx, 8.68, 0.05, winW, 0.07, 0.09, mahoganyHi)
    b(cx, 7.94, 0.045, 0.055, 2.86, 0.08, mahogany)
    for (const my of [7.06, 7.6, 8.14]) b(cx, my, 0.04, winW, 0.038, 0.07, mahoganyHi)

    // 4. Marco del friso superior + festón blanco curvo fluido (sin bloques toscos)
    const gw = bay - 1.14
    b(cx, 11.48, 0.06, gw + 0.08, 0.05, 0.08, cream)
    b(cx, 10.76, 0.06, gw + 0.08, 0.05, 0.08, cream)
    for (const s of [-1, 1]) b(cx + s * (gw * 0.5), 11.12, 0.06, 0.05, 0.74, 0.08, cream)
    let prev = null
    for (let k = 0; k <= 12; k++) {
      const t = (k / 12) * 2 - 1
      const pt = [cx + t * (gw * 0.4), 10.95 + 0.34 * t * t, 0.075]
      if (prev) wire(prev, pt, 0.055, whiteBright)
      prev = pt
    }
    rosette(cx, 10.98, 0.09, 0.1)
  }
}
