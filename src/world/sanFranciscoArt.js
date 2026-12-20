// Arte pintado, relieve escultórico con mapa de relieve (bumpMap), letras
// extruidas en bronce y mosaicos de piso para el Colegio Católico San Francisco
// (-1975) y la Capilla / Iglesia San Francisco (-1988).
import * as T from 'three'

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return [canvas, canvas.getContext('2d')]
}

// Mural vertical de San Francisco de Asís orando en la naturaleza (Foto 2)
function drawMural(coarse) {
  const s = coarse ? 0.5 : 1
  const [canvas, c] = makeCanvas(Math.round(512 * s), Math.round(768 * s))
  c.scale(s, s)

  // 1. Cielo luminoso andino (tercio superior)
  const sky = c.createLinearGradient(0, 0, 0, 315)
  sky.addColorStop(0, '#1e7dc2')
  sky.addColorStop(0.55, '#59b2e2')
  sky.addColorStop(1, '#aedcf3')
  c.fillStyle = sky
  c.fillRect(0, 0, 512, 768)

  c.fillStyle = 'rgba(238, 249, 255, 0.38)'
  for (const [cx, cy, rx, ry] of [
    [355, 76, 98, 22],
    [432, 114, 82, 19],
    [248, 116, 62, 15],
  ]) {
    c.beginPath()
    c.ellipse(cx, cy, rx, ry, -0.08, 0, Math.PI * 2)
    c.fill()
  }

  // 2. Ladera boscosa de pinos y cascada a la derecha (Foto 2)
  const hill = c.createLinearGradient(230, 180, 512, 480)
  hill.addColorStop(0, '#2c5f3b')
  hill.addColorStop(0.5, '#1d4428')
  hill.addColorStop(1, '#14301d')
  c.fillStyle = hill
  c.beginPath()
  c.moveTo(215, 360)
  c.quadraticCurveTo(352, 225, 512, 180)
  c.lineTo(512, 520)
  c.lineTo(215, 520)
  c.closePath()
  c.fill()

  const drawConifer = (x, y, h, w, col, hiCol) => {
    for (let tier = 0; tier < 5; tier++) {
      const ty = y + tier * h * 0.19
      const tw = w * (0.4 + tier * 0.2)
      c.fillStyle = col
      c.beginPath()
      c.moveTo(x, ty)
      c.lineTo(x + tw, ty + h * 0.32)
      c.lineTo(x - tw, ty + h * 0.32)
      c.closePath()
      c.fill()
      c.fillStyle = hiCol
      c.beginPath()
      c.moveTo(x, ty)
      c.lineTo(x + tw * 0.65, ty + h * 0.3)
      c.lineTo(x - tw * 0.1, ty + h * 0.3)
      c.closePath()
      c.fill()
    }
  }
  for (const [px, py, ph, pw, col, hi] of [
    [492, 168, 162, 30, '#13311d', '#214d2e'],
    [454, 192, 154, 28, '#1a3f25', '#2a5e39'],
    [420, 218, 146, 26, '#14331e', '#245231'],
    [384, 244, 134, 24, '#1f492c', '#316a40'],
    [350, 270, 124, 22, '#173822', '#285a36'],
    [316, 294, 110, 20, '#224f30', '#357044'],
  ]) {
    drawConifer(px, py, ph, pw, col, hi)
  }

  // Farallón musgoso y cascada blanca (tercio medio-derecho)
  c.fillStyle = '#29422b'
  c.beginPath()
  c.moveTo(336, 344)
  c.quadraticCurveTo(426, 326, 512, 314)
  c.lineTo(512, 468)
  c.lineTo(324, 472)
  c.closePath()
  c.fill()

  const falls = c.createLinearGradient(420, 342, 446, 456)
  falls.addColorStop(0, '#f4fbff')
  falls.addColorStop(0.55, '#d6ecf4')
  falls.addColorStop(1, '#8fbec9')
  c.fillStyle = falls
  c.beginPath()
  c.moveTo(416, 346)
  c.quadraticCurveTo(436, 342, 446, 350)
  c.quadraticCurveTo(452, 396, 460, 444)
  c.quadraticCurveTo(432, 456, 404, 446)
  c.quadraticCurveTo(412, 398, 416, 346)
  c.closePath()
  c.fill()
  // Espuma difusa
  const mist = c.createRadialGradient(432, 446, 4, 432, 446, 44)
  mist.addColorStop(0, 'rgba(245, 252, 255, 0.85)')
  mist.addColorStop(1, 'rgba(245, 252, 255, 0)')
  c.fillStyle = mist
  c.beginPath()
  c.ellipse(432, 446, 44, 16, 0, 0, Math.PI * 2)
  c.fill()

  // Valle soleado verde abajo a la derecha
  const meadow = c.createLinearGradient(305, 444, 512, 768)
  meadow.addColorStop(0, '#92c46a')
  meadow.addColorStop(0.45, '#649849')
  meadow.addColorStop(1, '#284f26')
  c.fillStyle = meadow
  c.beginPath()
  c.moveTo(280, 462)
  c.quadraticCurveTo(408, 434, 512, 452)
  c.lineTo(512, 768)
  c.lineTo(270, 768)
  c.closePath()
  c.fill()

  c.fillStyle = 'rgba(196, 224, 130, 0.48)'
  c.beginPath()
  c.moveTo(352, 462)
  c.quadraticCurveTo(438, 488, 512, 540)
  c.lineTo(512, 622)
  c.quadraticCurveTo(420, 566, 332, 526)
  c.closePath()
  c.fill()

  c.fillStyle = 'rgba(28, 60, 26, 0.5)'
  c.beginPath()
  c.moveTo(312, 566)
  c.quadraticCurveTo(414, 610, 512, 668)
  c.lineTo(512, 768)
  c.lineTo(295, 768)
  c.closePath()
  c.fill()

  // 3. RETRATO PICTÓRICO DE SAN FRANCISCO ORANDO (modelado suave, Foto 2)
  // Hábito marrón oscuro
  const robe = c.createLinearGradient(0, 300, 395, 768)
  robe.addColorStop(0, '#5a3a2a')
  robe.addColorStop(0.45, '#3e251a')
  robe.addColorStop(1, '#21130d')
  c.fillStyle = robe
  c.beginPath()
  c.moveTo(0, 250)
  c.quadraticCurveTo(56, 280, 128, 355)
  c.quadraticCurveTo(222, 392, 290, 452)
  c.quadraticCurveTo(354, 524, 386, 628)
  c.lineTo(410, 768)
  c.lineTo(0, 768)
  c.closePath()
  c.fill()

  // Pliegues iluminados en hombro, manga y capucha
  const sleeve = c.createLinearGradient(10, 505, 315, 650)
  sleeve.addColorStop(0, '#6a4633')
  sleeve.addColorStop(0.55, '#4c2f21')
  sleeve.addColorStop(1, '#2a1810')
  c.fillStyle = sleeve
  c.beginPath()
  c.moveTo(0, 510)
  c.quadraticCurveTo(116, 492, 230, 528)
  c.quadraticCurveTo(296, 550, 326, 622)
  c.quadraticCurveTo(224, 646, 118, 660)
  c.lineTo(0, 668)
  c.closePath()
  c.fill()

  c.strokeStyle = 'rgba(26, 14, 9, 0.72)'
  c.lineWidth = 10
  c.lineCap = 'round'
  for (const [x0, y0, x1, y1, x2, y2] of [
    [16, 558, 148, 544, 260, 586],
    [10, 636, 134, 624, 272, 682],
    [28, 356, 94, 434, 144, 514],
    [286, 566, 344, 658, 374, 762],
  ]) {
    c.beginPath()
    c.moveTo(x0, y0)
    c.quadraticCurveTo(x1, y1, x2, y2)
    c.stroke()
  }

  // Cabeza en perfil 3/4 con anatomía realista (frente suave, puente nasal, pómulo, cuello)
  const face = c.createRadialGradient(226, 232, 16, 184, 256, 158)
  face.addColorStop(0, '#e3a77d')
  face.addColorStop(0.48, '#c5835c')
  face.addColorStop(0.82, '#92563a')
  face.addColorStop(1, '#613422')
  c.fillStyle = face
  c.beginPath()
  c.moveTo(42, 224)
  c.quadraticCurveTo(60, 126, 152, 118)
  c.quadraticCurveTo(234, 114, 278, 174)
  c.quadraticCurveTo(296, 204, 294, 236)
  // Entrecejo y nariz realista
  c.quadraticCurveTo(298, 252, 315, 286)
  c.quadraticCurveTo(320, 302, 304, 309)
  c.quadraticCurveTo(295, 312, 292, 322)
  c.lineTo(288, 358)
  c.quadraticCurveTo(254, 412, 178, 418)
  c.quadraticCurveTo(98, 408, 56, 342)
  c.closePath()
  c.fill()

  // Brillo cálido natural en la frente/coronilla tonsurada
  const crown = c.createRadialGradient(162, 152, 8, 162, 156, 84)
  crown.addColorStop(0, 'rgba(248, 204, 164, 0.72)')
  crown.addColorStop(0.65, 'rgba(225, 166, 126, 0.25)')
  crown.addColorStop(1, 'rgba(225, 166, 126, 0)')
  c.fillStyle = crown
  c.beginPath()
  c.ellipse(166, 156, 82, 42, 0.14, 0, Math.PI * 2)
  c.fill()

  // Corona de cabello franciscano suave y orgánico (sin rayas geométricas)
  const hair = c.createLinearGradient(35, 175, 292, 240)
  hair.addColorStop(0, '#20110b')
  hair.addColorStop(0.5, '#331d14')
  hair.addColorStop(1, '#26150e')
  c.fillStyle = hair
  c.beginPath()
  c.moveTo(34, 242)
  c.quadraticCurveTo(36, 168, 92, 162)
  c.quadraticCurveTo(176, 168, 284, 204)
  c.quadraticCurveTo(294, 218, 291, 234)
  // Borde irregular natural del flequillo
  c.quadraticCurveTo(266, 224, 244, 226)
  c.quadraticCurveTo(222, 214, 198, 218)
  c.quadraticCurveTo(166, 206, 134, 216)
  c.quadraticCurveTo(106, 226, 102, 260)
  c.quadraticCurveTo(96, 304, 114, 342)
  c.lineTo(44, 348)
  c.closePath()
  c.fill()

  // Suavizado del cabello sobre la sien y nuca
  c.fillStyle = 'rgba(42, 24, 16, 0.55)'
  c.beginPath()
  c.ellipse(158, 196, 98, 18, 0.16, 0, Math.PI * 2)
  c.fill()

  // Oreja modelada
  c.fillStyle = '#ba7a54'
  c.beginPath()
  c.ellipse(96, 272, 15, 27, -0.18, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = '#6c3c27'
  c.lineWidth = 4
  c.beginPath()
  c.arc(96, 274, 9, -1.2, 1.4)
  c.stroke()

  // Cuenca ocular sombreada, ceja natural y ojo recogido mirando hacia abajo
  const eyeSocket = c.createRadialGradient(264, 268, 4, 264, 268, 30)
  eyeSocket.addColorStop(0, 'rgba(92, 48, 32, 0.65)')
  eyeSocket.addColorStop(1, 'rgba(92, 48, 32, 0)')
  c.fillStyle = eyeSocket
  c.beginPath()
  c.ellipse(264, 268, 30, 18, 0.1, 0, Math.PI * 2)
  c.fill()

  c.strokeStyle = '#2d1911'
  c.lineWidth = 6
  c.lineCap = 'round'
  c.beginPath()
  c.moveTo(234, 252)
  c.quadraticCurveTo(264, 245, 290, 256)
  c.stroke()

  // Párpado superior iluminado y pestañas cerradas en oración
  c.fillStyle = '#cf8f68'
  c.beginPath()
  c.ellipse(264, 267, 17, 7, 0.12, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = '#1f110c'
  c.lineWidth = 3.8
  c.beginPath()
  c.moveTo(247, 269)
  c.quadraticCurveTo(264, 279, 281, 272)
  c.stroke()

  // Luz del pómulo y perfil nasal
  const cheek = c.createRadialGradient(236, 300, 5, 236, 300, 42)
  cheek.addColorStop(0, 'rgba(246, 192, 152, 0.56)')
  cheek.addColorStop(1, 'rgba(246, 192, 152, 0)')
  c.fillStyle = cheek
  c.beginPath()
  c.ellipse(236, 300, 42, 26, -0.18, 0, Math.PI * 2)
  c.fill()

  // Sombra de aleta nasal
  c.fillStyle = 'rgba(90, 46, 28, 0.6)'
  c.beginPath()
  c.ellipse(298, 304, 8, 4.5, -0.2, 0, Math.PI * 2)
  c.fill()

  // Barba frondosa con volumen suave y gradiente cálido
  const beard = c.createRadialGradient(224, 376, 15, 218, 384, 108)
  beard.addColorStop(0, '#44281b')
  beard.addColorStop(0.55, '#2b1810')
  beard.addColorStop(1, '#1a0e09')
  c.fillStyle = beard
  c.beginPath()
  c.moveTo(126, 306)
  c.quadraticCurveTo(166, 336, 224, 330)
  c.quadraticCurveTo(270, 322, 299, 328)
  c.quadraticCurveTo(312, 366, 290, 412)
  c.quadraticCurveTo(252, 454, 184, 444)
  c.quadraticCurveTo(126, 420, 114, 362)
  c.closePath()
  c.fill()

  // Suaves reflejos castaños en la barba
  c.strokeStyle = 'rgba(104, 64, 44, 0.42)'
  c.lineWidth = 4
  for (let i = 0; i < 12; i++) {
    const bx = 152 + i * 11
    const by = 342 + (i % 3) * 7
    c.beginPath()
    c.moveTo(bx, by)
    c.quadraticCurveTo(bx + 10, by + 34, bx + 4, by + 64)
    c.stroke()
  }

  // MANOS JUNTAS EN ORACIÓN con dedos anatómicos y luz cálida (Foto 2)
  const hands = c.createRadialGradient(258, 456, 12, 266, 488, 112)
  hands.addColorStop(0, '#e3a378')
  hands.addColorStop(0.55, '#bc764e')
  hands.addColorStop(1, '#7a4229')
  c.fillStyle = hands
  c.beginPath()
  c.moveTo(186, 536)
  c.quadraticCurveTo(206, 446, 258, 396)
  c.quadraticCurveTo(286, 378, 314, 404)
  c.quadraticCurveTo(352, 456, 342, 526)
  c.quadraticCurveTo(316, 568, 240, 572)
  c.closePath()
  c.fill()

  // Separación suave de dedos y brillos en los nudillos
  c.strokeStyle = 'rgba(84, 40, 24, 0.76)'
  c.lineWidth = 4
  for (const [x0, y0, x1, y1, x2, y2] of [
    [264, 398, 292, 446, 318, 496],
    [244, 414, 276, 464, 304, 514],
    [224, 434, 258, 484, 286, 532],
    [206, 460, 238, 506, 266, 548],
  ]) {
    c.beginPath()
    c.moveTo(x0, y0)
    c.quadraticCurveTo(x1, y1, x2, y2)
    c.stroke()
  }
  c.strokeStyle = 'rgba(250, 212, 178, 0.45)'
  c.lineWidth = 7
  for (const [x0, y0, x1, y1] of [
    [254, 410, 298, 474],
    [234, 428, 280, 496],
    [216, 452, 260, 518],
  ]) {
    c.beginPath()
    c.moveTo(x0, y0)
    c.lineTo(x1, y1)
    c.stroke()
  }

  // Sombra sutil del marco del nicho
  const border = c.createLinearGradient(0, 0, 0, 28)
  border.addColorStop(0, 'rgba(24,20,18,0.42)')
  border.addColorStop(1, 'rgba(24,20,18,0)')
  c.fillStyle = border
  c.fillRect(0, 0, 512, 28)
  const leftShade = c.createLinearGradient(0, 0, 22, 0)
  leftShade.addColorStop(0, 'rgba(24,20,18,0.34)')
  leftShade.addColorStop(1, 'rgba(24,20,18,0)')
  c.fillStyle = leftShade
  c.fillRect(0, 0, 22, 768)

  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

// Relieve escultórico esbelto blanco sobre blanco: San Francisco y el Lobo de Gubbio (Foto 2)
// Proporción estilizada (1:3.2) con pliegues gótico-modernistas, líneas finas y bumpMap real.
function drawReliefSculpture(coarse) {
  const s = coarse ? 0.5 : 1
  const W = Math.round(512 * s)
  const H = Math.round(640 * s)
  const [albedoCanvas, a] = makeCanvas(W, H)
  const [bumpCanvas, b] = makeCanvas(W, H)
  a.scale(s, s)
  b.scale(s, s)

  b.fillStyle = '#141414'
  b.fillRect(0, 0, 512, 640)

  function traceSculpture(ctx, ox, oy, mode) {
    ctx.save()
    ctx.translate(ox, oy)
    const isShadow = mode === 'shadow'
    const isBump = mode === 'bump'

    const fill = (fn, col, stroke = null, lw = 1.9) => {
      ctx.beginPath()
      fn(ctx)
      ctx.closePath()
      if (col) {
        ctx.fillStyle = col
        ctx.fill()
      }
      if (stroke) {
        ctx.strokeStyle = stroke
        ctx.lineWidth = lw
        ctx.lineJoin = 'round'
        ctx.lineCap = 'round'
        ctx.stroke()
      }
    }

    const curve = (pts, col, lw = 1.7) => {
      ctx.beginPath()
      ctx.moveTo(pts[0], pts[1])
      if (pts.length === 6) ctx.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5])
      else for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1])
      ctx.strokeStyle = col
      ctx.lineWidth = lw
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.stroke()
    }

    const base = isShadow ? 'rgba(48, 46, 44, 0.58)' : isBump ? '#d6d6d6' : '#f4f2ee'
    const hi = isShadow ? 'rgba(48, 46, 44, 0.58)' : isBump ? '#f5f5f5' : '#fbfaf7'
    const shade = isShadow ? 'rgba(48, 46, 44, 0.58)' : isBump ? '#b4b4b4' : '#e4e1da'
    const lineCol = isShadow ? 'rgba(48, 46, 44, 0.35)' : isBump ? '#787878' : '#5e5c58'
    const fineCol = isShadow ? 'rgba(48, 46, 44, 0)' : isBump ? '#646464' : '#7b7873'
    const ridgeCol = isShadow ? 'rgba(48, 46, 44, 0)' : isBump ? '#ffffff' : '#ffffff'

    // --- 1. SAN FRANCISCO ESBELTO DE PIE (x = 104..284, y = 34..596) ---
    // Cuerpo largo y estilizado del hábito franciscano ensanchándose suavemente hacia los pies
    fill(
      (g) => {
        g.moveTo(176, 114)
        g.quadraticCurveTo(138, 128, 130, 174)
        g.quadraticCurveTo(126, 242, 134, 312)
        g.quadraticCurveTo(124, 424, 100, 566)
        g.quadraticCurveTo(138, 588, 186, 584)
        g.quadraticCurveTo(234, 582, 276, 562)
        g.quadraticCurveTo(286, 550, 278, 524)
        g.quadraticCurveTo(254, 426, 238, 308)
        g.quadraticCurveTo(248, 246, 250, 188)
        g.quadraticCurveTo(246, 132, 214, 114)
      },
      base,
      lineCol,
      isShadow ? 3.5 : 2.1,
    )

    // Capucha / esclavina en punta cayendo por la espalda y hombros
    fill(
      (g) => {
        g.moveTo(170, 108)
        g.quadraticCurveTo(128, 126, 122, 178)
        g.quadraticCurveTo(136, 224, 188, 234)
        g.quadraticCurveTo(238, 228, 250, 180)
        g.quadraticCurveTo(240, 132, 212, 108)
      },
      hi,
      lineCol,
      1.9,
    )

    // Cabeza pequeña y delicada en perfil mirando suavemente hacia el lobo + capucha atrás
    fill(
      (g) => {
        g.moveTo(154, 114)
        g.quadraticCurveTo(156, 84, 178, 52)
        g.quadraticCurveTo(202, 34, 222, 52)
        g.quadraticCurveTo(234, 66, 232, 82)
        // Nariz y barba esculpida en perfil
        g.lineTo(238, 92)
        g.lineTo(229, 98)
        g.quadraticCurveTo(224, 116, 206, 120)
        g.quadraticCurveTo(186, 122, 172, 116)
      },
      hi,
      lineCol,
      2.0,
    )

    // Manga derecha y brazo cruzado con serenidad + mano izquierda levantada en paz
    fill(
      (g) => {
        g.moveTo(130, 176)
        g.quadraticCurveTo(156, 228, 228, 256)
        g.quadraticCurveTo(252, 254, 258, 234)
        g.quadraticCurveTo(222, 216, 168, 182)
      },
      hi,
      lineCol,
      1.9,
    )
    // Mano levantada en gesto suave de bendición (Foto 2)
    fill(
      (g) => {
        g.moveTo(244, 198)
        g.quadraticCurveTo(266, 186, 274, 204)
        g.quadraticCurveTo(276, 224, 258, 232)
        g.quadraticCurveTo(242, 226, 244, 198)
      },
      hi,
      lineCol,
      1.8,
    )

    // --- 2. LOBO DE GUBBIO ESBELTO SENTADO A SUS PIES (x = 266..456, y = 342..576) ---
    fill(
      (g) => {
        // Hocico fino apuntando hacia arriba-izquierda mirando a San Francisco
        g.moveTo(266, 374)
        g.lineTo(298, 358)
        // Orejas erguidas y finas
        g.lineTo(312, 336)
        g.lineTo(324, 356)
        g.lineTo(336, 344)
        g.lineTo(338, 368)
        // Cuello esbelto y lomo inclinado con elegancia
        g.quadraticCurveTo(368, 404, 398, 464)
        g.quadraticCurveTo(420, 506, 412, 544)
        // Cola larga posada sobre el suelo
        g.quadraticCurveTo(444, 542, 460, 562)
        g.quadraticCurveTo(436, 574, 386, 568)
        // Anca y vientre
        g.lineTo(336, 564)
        // Patas delanteras finas apoyadas hacia adelante
        g.lineTo(316, 564)
        g.lineTo(308, 474)
        g.quadraticCurveTo(298, 428, 298, 396)
        g.quadraticCurveTo(278, 392, 266, 374)
      },
      hi,
      lineCol,
      isShadow ? 3.5 : 2.1,
    )
    // Pata delantera izquierda extendida hacia el hábito
    fill(
      (g) => {
        g.moveTo(308, 434)
        g.quadraticCurveTo(282, 448, 270, 466)
        g.quadraticCurveTo(280, 478, 298, 466)
        g.quadraticCurveTo(314, 452, 318, 440)
      },
      shade,
      lineCol,
      1.7,
    )

    if (!isShadow) {
      // Pliegues verticales finos y aristas iluminadas (esculpido en bajorrelieve)
      const folds = [
        [144, 292, 130, 434, 114, 568],
        [162, 298, 152, 438, 144, 576],
        [182, 302, 178, 442, 176, 580],
        [204, 304, 208, 444, 214, 576],
        [224, 306, 238, 444, 250, 566],
        [140, 148, 178, 170, 224, 160],
        [136, 184, 182, 204, 232, 194],
      ]
      for (const pts of folds) {
        curve(pts, fineCol, 2.0)
        curve([pts[0] + 3, pts[1], pts[2] + 3, pts[3], pts[4] + 3, pts[5]], ridgeCol, 1.8)
      }

      // Cordón franciscano fino con sus tres nudos cayendo al frente
      curve([134, 294, 186, 306, 238, 298], lineCol, 2.8)
      curve([204, 304, 198, 378, 206, 458, 202, 522], lineCol, 2.6)
      for (const [nx, ny] of [
        [201, 356],
        [203, 418],
        [204, 478],
      ]) {
        fill((g) => g.ellipse(nx, ny, 5.5, 4, 0.2, 0, Math.PI * 2), hi, lineCol, 1.8)
      }

      // Rasgos finos del rostro (tonsura, perfil, barba)
      curve([188, 62, 206, 66, 224, 74], fineCol, 1.8)
      curve([210, 82, 224, 86], fineCol, 1.6)
      curve([200, 96, 214, 106, 226, 100], fineCol, 1.8)

      // Detalles esculpidos del lobo (ojo, muslo, pecho, cola)
      curve([302, 372, 312, 370], fineCol, 1.8)
      curve([322, 392, 350, 434, 374, 484], ridgeCol, 2.0)
      curve([340, 482, 364, 512, 362, 558], fineCol, 2.0)
      curve([386, 510, 404, 542, 442, 554], fineCol, 1.9)
      curve([128, 582, 156, 582], lineCol, 2.2)
      curve([226, 574, 256, 572], lineCol, 2.2)
    }

    ctx.restore()
  }

  // Sombra proyectada esculpida hacia abajo-izquierda (luz solar andina)
  a.filter = `blur(${Math.max(1, 3.2 * s)}px)`
  traceSculpture(a, -7, 8, 'shadow')
  a.filter = 'none'
  traceSculpture(a, -3, 3.5, 'shadow')
  // Figura en yeso blanco esculpido
  traceSculpture(a, 0, 0, 'albedo')

  // Mapa de altura (bumpMap)
  b.filter = `blur(${Math.max(1, 2 * s)}px)`
  traceSculpture(b, 0, 0, 'bump')
  b.filter = 'none'

  const map = new T.CanvasTexture(albedoCanvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const bumpMap = new T.CanvasTexture(bumpCanvas)
  bumpMap.anisotropy = 4
  return { map, bumpMap }
}

// Tipografía bronceada en relieve: "COLEGIO CATÓLICO" / "SAN FRANCISCO" (Foto 2)
function drawColegioLetters(coarse, color, shadowOnly = false) {
  const s = coarse ? 0.5 : 1
  const [canvas, c] = makeCanvas(Math.round(1024 * s), Math.round(360 * s))
  c.scale(s, s)
  c.textAlign = 'center'
  c.textBaseline = 'middle'

  if (shadowOnly) {
    c.filter = `blur(${Math.max(1, 4 * s)}px)`
  }
  c.fillStyle = color

  c.save()
  c.translate(512, 86)
  c.scale(0.84, 1.0)
  c.font = 'bold 74px Georgia, "Times New Roman", serif'
  c.fillText('COLEGIO CATÓLICO', 0, 0)
  c.restore()

  c.save()
  c.translate(512, 232)
  c.scale(0.68, 1.18)
  c.font = 'bold 162px Georgia, "Times New Roman", serif'
  c.fillText('SAN FRANCISCO', 0, 0)
  c.restore()

  c.filter = 'none'
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

// Inscripción curva "SAN FRANCISCO" + Escudo Franciscano de los brazos cruzados (Foto 3)
function drawCapillaArchSign(coarse) {
  const s = coarse ? 0.5 : 1
  const [canvas, c] = makeCanvas(Math.round(768 * s), Math.round(256 * s))
  c.scale(s, s)

  const text = 'SAN FRANCISCO'
  const cx = 384
  const cy = 424
  const rad = 356
  const totalAngle = 0.94

  c.font = 'bold 58px Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (let i = 0; i < text.length; i++) {
    const u = i / (text.length - 1) - 0.5
    const ang = u * totalAngle
    const lx = cx + rad * Math.sin(ang)
    const ly = cy - rad * Math.cos(ang)
    c.save()
    c.translate(lx, ly)
    c.rotate(ang)
    c.fillStyle = 'rgba(35, 32, 34, 0.38)'
    c.fillText(text[i], -2.5, 3.5)
    c.fillStyle = '#333136'
    c.fillText(text[i], 0, 0)
    c.restore()
  }

  // Medallón ovalado blanco del Escudo Franciscano bien visible sobre la cornisa (Foto 3)
  const mx = 384
  const my = 166
  c.fillStyle = 'rgba(40, 36, 36, 0.28)'
  c.beginPath()
  c.ellipse(mx - 3, my + 4, 48, 42, 0, 0, Math.PI * 2)
  c.fill()

  c.fillStyle = '#f5f3ee'
  c.beginPath()
  c.ellipse(mx, my, 46, 40, 0, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = '#c4bfb6'
  c.lineWidth = 3
  c.stroke()

  c.fillStyle = '#c6933c'
  c.fillRect(mx - 4, my - 28, 8, 42)
  c.fillRect(mx - 17, my - 19, 34, 7)

  c.lineCap = 'round'
  c.strokeStyle = '#d49a74'
  c.lineWidth = 8.5
  c.beginPath()
  c.moveTo(mx - 26, my + 18)
  c.lineTo(mx + 20, my - 9)
  c.stroke()

  c.strokeStyle = '#5c3324'
  c.lineWidth = 10
  c.beginPath()
  c.moveTo(mx + 26, my + 18)
  c.lineTo(mx - 20, my - 9)
  c.stroke()

  c.fillStyle = '#dce3ea'
  for (const dx of [-16, 0, 16]) {
    c.beginPath()
    c.arc(mx + dx, my + 27, 10, 0, Math.PI * 2)
    c.fill()
  }

  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

// Piso embaldosado del atrio con alfombra amarilla y cruz oscura (Foto 3)
function drawAtrioFloor(coarse) {
  const s = coarse ? 0.5 : 1
  const [canvas, c] = makeCanvas(Math.round(512 * s), Math.round(512 * s))
  c.scale(s, s)

  c.fillStyle = '#d6d1c6'
  c.fillRect(0, 0, 512, 512)

  const step = 16
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const alt = ((x / step + y / step) % 2 === 0 ? 6 : -4) + (((x * 13 + y * 7) % 9) - 4)
      const v = 212 + alt
      c.fillStyle = `rgb(${v}, ${v - 5}, ${v - 13})`
      c.fillRect(x + 1, y + 1, step - 2, step - 2)
    }
  }

  const rx = 160
  const ry = 128
  const rw = 192
  const rh = 240
  for (let y = ry; y < ry + rh; y += step) {
    for (let x = rx; x < rx + rw; x += step) {
      const shade = (x / step + y / step) % 2 === 0 ? '#e4be5c' : '#d8b04c'
      c.fillStyle = shade
      c.fillRect(x + 1, y + 1, step - 2, step - 2)
    }
  }

  const darkTile = (x, y) => {
    c.fillStyle = '#534f51'
    c.fillRect(x + 1, y + 1, step - 2, step - 2)
  }
  for (let y = ry + step; y < ry + rh - step; y += step) {
    darkTile(rx + rw * 0.5 - step, y)
    darkTile(rx + rw * 0.5, y)
  }
  const crossY = ry + step * 5
  for (let x = rx + step * 2; x < rx + rw - step * 2; x += step) {
    darkTile(x, crossY)
  }

  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

// Mosaico en la acera exterior frente al arco de piedra: "SAN FRANCISCO" en rojo (Foto 4)
function drawSidewalkMosaic(coarse) {
  const s = coarse ? 0.5 : 1
  const [canvas, c] = makeCanvas(Math.round(1024 * s), Math.round(192 * s))
  c.scale(s, s)

  const step = 16
  for (let y = 0; y < 192; y += step) {
    for (let x = 0; x < 1024; x += step) {
      const tone = (x / step + y / step) % 2 === 0 ? '#cdc6ba' : '#c1b9ac'
      c.fillStyle = tone
      c.fillRect(x + 1, y + 1, step - 2, step - 2)
    }
  }
  c.fillStyle = '#dfd9ce'
  c.fillRect(0, 0, 1024, 18)
  c.fillRect(0, 174, 1024, 18)

  c.save()
  c.translate(512, 99)
  c.scale(1.06, 1.0)
  c.font = '900 112px Arial Black, Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#8b2e33'
  c.fillText('SAN FRANCISCO', 0, 0, 920)
  c.restore()

  c.strokeStyle = 'rgba(205, 198, 186, 0.55)'
  c.lineWidth = 2
  for (let x = 0; x <= 1024; x += step) {
    c.beginPath()
    c.moveTo(x, 0)
    c.lineTo(x, 192)
    c.stroke()
  }
  for (let y = 0; y <= 192; y += step) {
    c.beginPath()
    c.moveTo(0, y)
    c.lineTo(1024, y)
    c.stroke()
  }

  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

// Cartel azul/celeste en la pared lateral oeste del Colegio frente al atrio (Fotos 2 y 5)
function drawWestBanner(coarse) {
  const s = coarse ? 0.5 : 1
  const [canvas, c] = makeCanvas(Math.round(256 * s), Math.round(256 * s))
  c.scale(s, s)
  const g = c.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, '#58a8dc')
  g.addColorStop(0.55, '#a4d5f0')
  g.addColorStop(1, '#dcebf2')
  c.fillStyle = g
  c.fillRect(0, 0, 256, 256)
  c.fillStyle = '#1f5080'
  c.font = 'bold 24px Arial, sans-serif'
  c.textAlign = 'center'
  c.fillText('COLEGIO CATÓLICO', 128, 72, 224)
  c.font = 'bold 34px Georgia, serif'
  c.fillText('SAN FRANCISCO', 128, 118, 228)
  c.fillStyle = '#6c322a'
  c.font = 'bold 20px Arial, sans-serif'
  c.fillText('PAZ Y BIEN', 128, 174, 210)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export function createSanFranciscoArt(scene, coarse) {
  const group = new T.Group()
  group.name = 'Arte de Colegio y Capilla San Francisco'
  const geometries = []
  const textures = []
  const materials = []
  let attachedSchool = false
  let attachedCapilla = false

  function quadMesh(p0, p1, p2, p3, material) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute([...p0, ...p1, ...p2, ...p3], 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2))
    geo.setIndex([0, 1, 2, 0, 2, 3])
    geo.computeVertexNormals()
    geometries.push(geo)
    const mesh = new T.Mesh(geo, material)
    mesh.receiveShadow = true
    group.add(mesh)
    return mesh
  }

  function makePt(a, b, u, v) {
    return (lx, ly, ld) => [a + u * lx + v * ld, ly, b + v * lx - u * ld]
  }

  function wallPanel(pt, xLeft, xRight, yBot, yTop, d, material) {
    return quadMesh(
      pt(xLeft, yBot, d),
      pt(xRight, yBot, d),
      pt(xRight, yTop, d),
      pt(xLeft, yTop, d),
      material,
    )
  }

  function attach(key, a, b, u, v, W) {
    if (key === -1975 && !attachedSchool) {
      attachedSchool = true
      const pt = makePt(a, b, u, v)
      const X = (t) => W * (0.5 - t)

      // 1. Gran mural de San Francisco orando (Pisos 3 y 4, t = 0.042..0.342)
      const muralTex = drawMural(coarse)
      textures.push(muralTex)
      const muralMat = new T.MeshLambertMaterial({ map: muralTex, side: T.DoubleSide })
      materials.push(muralMat)
      wallPanel(pt, X(0.042), X(0.342), 7.56, 13.18, 0.055, muralMat)

      // 2. Relieve escultórico blanco de San Francisco y el Lobo de Gubbio con bumpMap real
      const relief = drawReliefSculpture(coarse)
      textures.push(relief.map, relief.bumpMap)
      const reliefMat = new T.MeshPhongMaterial({
        map: relief.map,
        bumpMap: relief.bumpMap,
        bumpScale: 0.075,
        specular: new T.Color(0x202020),
        shininess: 8,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      })
      materials.push(reliefMat)
      wallPanel(pt, X(0.045), X(0.355), 3.84, 7.36, 1.252, reliefMat)

      // 3. Letras extruidas en 3D "COLEGIO CATÓLICO / SAN FRANCISCO" (6 capas)
      const shadowTex = drawColegioLetters(coarse, 'rgba(34, 24, 21, 0.44)', true)
      const sideTex = drawColegioLetters(coarse, '#3d1e17', false)
      const frontTex = drawColegioLetters(coarse, '#6a3528', false)
      textures.push(shadowTex, sideTex, frontTex)

      const shadowMat = new T.MeshLambertMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      })
      const sideMat = new T.MeshLambertMaterial({
        map: sideTex,
        transparent: true,
        alphaTest: 0.35,
        side: T.DoubleSide,
      })
      const frontMat = new T.MeshLambertMaterial({
        map: frontTex,
        transparent: true,
        alphaTest: 0.35,
        side: T.DoubleSide,
      })
      materials.push(shadowMat, sideMat, frontMat)

      const xl = X(0.365)
      const xr = X(0.875)
      const yb = 4.16
      const yt = 5.76
      wallPanel(pt, xl + 0.045, xr + 0.045, yb - 0.045, yt - 0.045, 1.246, shadowMat)
      for (const dd of [1.256, 1.268, 1.28, 1.292]) {
        wallPanel(pt, xl, xr, yb, yt, dd, sideMat)
      }
      wallPanel(pt, xl, xr, yb, yt, 1.304, frontMat)

      // 4. Cartel celeste en la pared lateral oeste mirando hacia el atrio (Fotos 2 y 5)
      const bannerTex = drawWestBanner(coarse)
      textures.push(bannerTex)
      const bannerMat = new T.MeshLambertMaterial({ map: bannerTex, side: T.DoubleSide })
      materials.push(bannerMat)
      const lx = W * 0.5 + 0.085
      quadMesh(
        pt(lx, 2.32, -2.05),
        pt(lx, 2.32, -0.25),
        pt(lx, 4.12, -0.25),
        pt(lx, 4.12, -2.05),
        bannerMat,
      )
    }

    if (key === -1988 && !attachedCapilla) {
      attachedCapilla = true
      const pt = makePt(a, b, u, v)
      const L = W * 0.5
      const cx = 0.22

      // 1. Inscripción curva "SAN FRANCISCO" + Escudo Franciscano (Foto 3)
      const archTex = drawCapillaArchSign(coarse)
      textures.push(archTex)
      const archMat = new T.MeshLambertMaterial({
        map: archTex,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      })
      materials.push(archMat)
      wallPanel(pt, cx + 2.95, cx - 2.95, 4.98, 6.18, -5.98, archMat)

      // 2. Piso del atrio abierto con alfombra amarilla y cruz oscura (Foto 3)
      const atrioTex = drawAtrioFloor(coarse)
      textures.push(atrioTex)
      const atrioMat = new T.MeshLambertMaterial({ map: atrioTex, side: T.DoubleSide })
      materials.push(atrioMat)
      quadMesh(
        pt(L - 0.14, 0.148, -0.32),
        pt(-L + 0.14, 0.148, -0.32),
        pt(-L + 0.14, 0.148, -6.02),
        pt(L - 0.14, 0.148, -6.02),
        atrioMat,
      )

      // 3. Mosaico rojo en la acera exterior: "SAN FRANCISCO" (Foto 4)
      const mosaicTex = drawSidewalkMosaic(coarse)
      textures.push(mosaicTex)
      const mosaicMat = new T.MeshLambertMaterial({ map: mosaicTex, side: T.DoubleSide })
      materials.push(mosaicMat)
      quadMesh(
        pt(cx + 3.85, 0.132, 2.38),
        pt(cx - 3.85, 0.132, 2.38),
        pt(cx - 3.85, 0.132, 0.92),
        pt(cx + 3.85, 0.132, 0.92),
        mosaicMat,
      )
    }
  }

  function finish() {
    scene.add(group)
    return () => {
      scene.remove(group)
      geometries.forEach((g) => g.dispose())
      textures.forEach((t) => t.dispose())
      materials.forEach((m) => m.dispose())
    }
  }

  return { attach, finish }
}
