import * as T from 'three'
import { isPhone } from './gpuMemory'

// Original vector and tempera-style studies for the retablo and Marian banners.
// These are drawn at load time and do not require a network or a Street View image.
export function sacredArt() {
  const scale = isPhone() ? 0.5 : 1
  const canvas = document.createElement('canvas')
  canvas.width = 2048 * scale
  canvas.height = 1536 * scale
  const c = canvas.getContext('2d')
  if (scale !== 1) c.scale(scale, scale)
  let seed = 61355
  const r = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  function grad(a, b, x = 0, y = 0, u = 512, v = 768) {
    const g = c.createLinearGradient(x, y, u, v)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    return g
  }
  const gilt = grad('#fff39d', '#b26a24'),
    umber = '#4c2a23',
    gold = '#f6d774',
    ivory = '#fff5ca'
  function oval(x, y, w, h, col) {
    c.fillStyle = col
    c.beginPath()
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
    c.fill()
  }
  function path(d, col, stroke, w = 2) {
    const p = new Path2D(d)
    if (col) {
      c.fillStyle = col
      c.fill(p)
    }
    if (stroke) {
      c.lineWidth = w
      c.strokeStyle = stroke
      c.stroke(p)
    }
  }
  function star(x, y, r, col) {
    c.save()
    c.translate(x, y)
    c.fillStyle = col
    for (let i = 0; i < 4; i++) {
      c.rotate(Math.PI / 4)
      c.beginPath()
      c.moveTo(-r, 0)
      c.lineTo(0, -r * 0.18)
      c.lineTo(r, 0)
      c.lineTo(0, r * 0.18)
      c.fill()
    }
    c.restore()
  }
  function face(x, y, k, child = false) {
    c.save()
    c.translate(x, y)
    c.rotate(child ? -0.18 : 0.16)
    c.scale(k, k)
    oval(0, -5, 53, 62, umber)
    oval(-2, 8, 44, 54, grad('#ffe2b1', '#a75d41', -20, 0, 38, 26))
    path('M-47 -13 Q-20 -61 -4 -48 Q9 -24 48 -14 L30 -58 -22 -60 Z', umber)
    for (const s of [-1, 1]) {
      c.save()
      c.scale(s, 1)
      path('M8 -1 Q18 -10 32 -1 M8 6 Q20 12 30 4', null, '#553328', 2.3)
      oval(18, 9, 2.7, 2.3, '#281a13')
      oval(42, 24, 3, 8, gold)
      c.restore()
    }
    path('M-3 6 L-9 23 Q-6 26 2 25', null, '#955838')
    path('M-14 37 Q-3 32 11 37 Q-2 45 -14 37', '#993928')
    if (!child) {
      path(
        'M-46 -39 L-59 -81 -31 -63 -22 -91 -3 -70 14 -98 30 -65 55 -84 44 -39 Q0 -53 -46 -39',
        gilt,
        '#ab6221',
      )
      for (let j = -2; j <= 2; j++)
        oval(j * 17, -54 + Math.abs(j) * 2, 5, 6, j % 2 ? '#a72c1b' : ivory)
    }
    c.restore()
  }
  function icon() {
    const g = c.createRadialGradient(234, 270, 22, 257, 288, 445)
    g.addColorStop(0, '#fff3bc')
    g.addColorStop(0.65, '#eab677')
    g.addColorStop(1, '#9f502e')
    c.fillStyle = g
    c.fillRect(0, 0, 512, 768)
    for (let j = 0; j < 110; j++) {
      const a = j * 2.4
      path(
        'M245 258 L' + (245 + 550 * Math.cos(a)) + ' ' + (258 + 550 * Math.sin(a)),
        null,
        '#ffebad4a',
        r() * 3,
      )
    }
    for (const s of [-1, 1]) {
      c.save()
      c.translate(256 + s * 146, 122)
      c.scale(s, 1)
      path('M0 35 Q-80 3 -92 -46 Q-34 -36 0 -12 Q45 -63 86 -52 Q80 -8 15 24', ivory, '#a26a38')
      face(0, -2, 0.42, true)
      path('M-36 18 Q-7 21 -6 26 L29 14 50 108 Q16 102 7 75 L-65 66 Z', '#b25740', '#702f23')
      c.restore()
    }
    for (let j = 0; j < 24; j++)
      star(
        245 + 112 * Math.cos((j * Math.PI) / 12),
        226 + 117 * Math.sin((j * Math.PI) / 12),
        j % 2 ? 6 : 12,
        ivory,
      )
    path('M132 620 Q166 760 313 730 Q392 700 411 591 Q365 680 253 655 Z', '#482b23', gold, 6)
    path(
      'M99 658 Q126 496 126 379 Q132 320 204 264 L279 251 Q366 283 396 456 L383 620 Q278 716 99 658',
      grad('#cc4934', '#531d22'),
      umber,
      4,
    )
    path('M122 660 L208 456 161 636 297 486 217 676 341 480 284 667 358 625 320 662 Z', '#e675465e')
    path(
      'M110 379 Q147 230 193 204 Q217 152 290 193 L345 279 388 480 306 405 276 264 Q219 289 110 379',
      grad('#374358', '#160e1f'),
      gilt,
      6,
    )
    face(241, 223, 0.95)
    path('M208 287 Q235 325 283 274 L255 327 Z', ivory, gilt, 4)
    face(329, 299, 0.71, true)
    path('M308 333 Q352 356 363 323 L392 428 327 459 285 373 Z', grad('#fff8cf', '#a8815d'), gilt, 5)
    path('M148 347 Q195 365 225 396 L190 437 114 398 Z', '#ad3932', gilt, 6)
    path(
      'M117 364 L98 351 89 323 74 329 83 361 114 384 M280 422 Q326 436 342 404 L356 421 Q308 464 276 438',
      '#f3be87',
      umber,
    )
    path('M87 440 L87 234 M71 253 L103 253', null, gold, 6)
    star(88, 232, 13, ivory)
    const mantle = 'M96 419 Q201 460 330 397 L368 579 Q270 624 132 661 Z'
    path(mantle, grad('#304562', '#102133', 110, 421, 355, 575), gold, 11)
    c.save()
    c.clip(new Path2D(mantle))
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 7; j++) star(125 + i * 35 + (j % 2) * 15, 471 + 32 * j - i * 6, 6, gold)
    c.restore()
    for (let i = 0; i < 21000; i++)
      oval(r() * 512, r() * 768, 1 + r() * 1.2, 1 + r() * 2, r() < 0.5 ? '#68290d18' : '#ffedba28')
  }
  for (let tile = 0; tile < 8; tile++) {
    c.save()
    c.translate((tile % 4) * 512, Math.floor(tile / 4) * 768)
    c.beginPath()
    c.rect(0, 0, 512, 768)
    c.clip()
    if (tile === 0) icon()
    if (tile === 1 || tile === 2) {
      c.fillStyle = grad('#263e9d', '#13215e')
      c.fillRect(0, 0, 512, 768)
      for (let i = 0; i < 512; i++) {
        c.fillStyle = 'rgba(3,4,18,' + (0.105 + 0.092 * Math.sin(i * 0.051)) + ')'
        c.fillRect(i, 0, 1, 768)
      }
      c.fillStyle = gold
      c.fillRect(12, 0, 6, 768)
      c.fillRect(494, 0, 6, 768)
      c.textAlign = 'center'
      c.font = 'bold 42px Georgia'
      const phrases =
        tile === 1
          ? ['HAGAN TODO LO QUE', 'ÉL LES DIGA']
          : ['BENDITA ERES ENTRE', 'TODAS LAS MUJERES']
      phrases.forEach((txt, j) => {
        c.save()
        c.translate(137 + j * 235, 51)
        c.scale(3.84, 0.871)
        for (let i = 0; i < txt.length; i++) c.fillText(txt[i], 0, 45 * i, 44)
        c.restore()
      })
      c.fillRect(0, 747, 512, 9)
    }
    if (tile === 3) {
      c.fillStyle = '#302e35'
      c.fillRect(0, 0, 512, 768)
      for (let i = -2; i < 12; i++)
        for (let j = -2; j < 16; j++) {
          const x = i * 54 + (j % 2) * 27,
            y = j * 54
          path(
            'M' + x + ' ' + y + 'l24 51 -24 51 -24 -51 Z',
            ['#779a8f', '#d1b275', '#81b1cc', '#ccddcd', '#495f80'][Math.floor(r() * 5)],
          )
        }
      for (const y of [196, 570]) {
        for (let j = 0; j < 10; j++) {
          const a = (j * Math.PI) / 5
          oval(256 + 105 * Math.cos(a), y + 105 * Math.sin(a), 42, 42, '#403435')
          oval(256 + 105 * Math.cos(a), y + 105 * Math.sin(a), 34, 34, '#dfa968')
        }
        oval(256, y, 112, 112, '#3e2933')
        oval(256, y, 103, 103, '#306499')
        star(256, y, 89, gold)
        oval(256, y, 23, 23, '#d95a34')
      }
    }
    if (tile >= 4) {
      // Processional panels and scenes set among the hills.
      c.fillStyle = grad(['#7497b1', '#ffc679', '#3e5076', '#dbb375'][tile - 4], '#472933')
      c.fillRect(0, 0, 512, 768)
      oval(181, 167, 97, 97, '#ffe4aa9f')
      for (let j = 0; j < 16; j++) {
        const x = r() * 670 - 90,
          y = r() * 193 + 240
        path('M' + x + ' ' + y + 'l320 360 -610 0 Z', j % 2 ? '#ae7551' : '#875235')
      }
      for (let j = 0; j < 5; j++) {
        const x = 40 + r() * 430,
          y = 279 + r() * 185
        oval(x, y, 55, 55, '#eed166')
        face(x, y, 0.59, true)
        path(
          'M' + x + ' ' + (y + 29) + 'q40 -20 72 43l44 319 -210 0 47 -302Z',
          grad(['#d56533', '#f2bb59', '#6f8297'][j % 3], '#261927'),
          gilt,
          3,
        )
      }
      for (let i = 0; i < 2800; i++)
        oval(r() * 512, r() * 768, 2, 3, r() < 0.5 ? '#43170119' : '#f5cd7021')
    }
    c.restore()
  }
  const t = new T.CanvasTexture(canvas)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}

// Irregular Andean fieldstone / rubble masonry (mampostería de piedra bruta)
// matching the 2024-2026 central wall (0..5.5m) and 1919 bell tower plinth.
export function fieldstoneMap() {
  const w = 1024,
    h = 512
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')
  let seed = 88421
  const r = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296

  // Warm lime-sand mortar bed
  c.fillStyle = '#9c8d79'
  c.fillRect(0, 0, w, h)
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = i % 2 ? '#78675428' : '#efe3cc26'
    c.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 2)
  }

  const palette = [
    [186, 159, 126], // warm buff sandstone
    [168, 138, 108], // golden-ochre cobble
    [146, 114, 88], // weathered sienna
    [198, 178, 148], // pale cream limestone
    [122, 102, 86], // dark Andean umber
    [138, 128, 118], // cool slate-gray
    [164, 121, 96], // subtle rose-terracotta stone
    [110, 90, 74], // deep volcanic brown
  ]

  function drawStone(cx, cy, rx, ry, col) {
    const pts = []
    const n = 7 + Math.floor(r() * 4)
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + (r() - 0.5) * 0.25
      const rr = 0.78 + r() * 0.26
      pts.push([cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr])
    }
    const drawPoly = (ox, oy) => {
      c.beginPath()
      c.moveTo(pts[0][0] + ox, pts[0][1] + oy)
      for (let k = 1; k < pts.length; k++) c.lineTo(pts[k][0] + ox, pts[k][1] + oy)
      c.closePath()
    }
    // Wrap seamlessly across horizontal & vertical tile boundaries
    for (const ox of [0, -w, w]) {
      if (cx + rx + ox < -4 || cx - rx + ox > w + 4) continue
      for (const oy of [0, -h, h]) {
        if (cy + ry + oy < -4 || cy - ry + oy > h + 4) continue
        // Mortar shadow underneath
        drawPoly(ox + 1.5, oy + 2.2)
        c.fillStyle = '#4e3f3278'
        c.fill()
        // Stone body with slight directional bevel gradient
        const g = c.createLinearGradient(cx + ox, cy + oy - ry, cx + ox, cy + oy + ry)
        const v = 0.9 + r() * 0.18
        const hi = `rgb(${Math.min(255, Math.round(col[0] * v * 1.12))},${Math.min(255, Math.round(col[1] * v * 1.11))},${Math.min(255, Math.round(col[2] * v * 1.09))})`
        const lo = `rgb(${Math.round(col[0] * v * 0.8)},${Math.round(col[1] * v * 0.78)},${Math.round(col[2] * v * 0.76)})`
        g.addColorStop(0, hi)
        g.addColorStop(1, lo)
        drawPoly(ox, oy)
        c.fillStyle = g
        c.fill()
        c.lineWidth = 1.4
        c.strokeStyle = '#6f605096'
        c.stroke()
      }
    }
  }

  // Hand-laid semi-coursed Andean rubble rows + chinking stones
  const rows = 14
  const rowH = h / rows
  for (let row = 0; row < rows; row++) {
    let x = (row % 2) * 18 + r() * 14
    const cyBase = (row + 0.5) * rowH
    while (x < w) {
      const sw = 34 + r() * 54
      const sh = rowH * (0.76 + r() * 0.22)
      const col = palette[Math.floor(r() * palette.length)]
      drawStone(x + sw * 0.5, cyBase + (r() - 0.5) * 4, sw * 0.48, sh * 0.47, col)
      x += sw + 3 + r() * 4
    }
  }
  // Small wedged chinking stones (cuñas) in gaps
  for (let i = 0; i < 160; i++) {
    const col = palette[Math.floor(r() * palette.length)]
    drawStone(r() * w, r() * h, 7 + r() * 9, 4 + r() * 6, col)
  }
  // Subtle mineral dust & surface grain
  for (let i = 0; i < 14000; i++) {
    c.fillStyle = i % 3 ? '#3b2b1f18' : '#fff3db1e'
    c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2)
  }

  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Pale cream/buff octagonal decorative pavers of the remodeled Atrio terrace
// and curved Plaza perimeter sidewalk (2019-2026 photos).
export function atrioTileMap() {
  const s = 512
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = s
  const c = canvas.getContext('2d')
  let seed = 31904
  const r = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296

  c.fillStyle = '#b4a58c'
  c.fillRect(0, 0, s, s)

  const n = 4
  const cell = s / n
  const shades = ['#e3d7c0', '#dfd2b9', '#d8cab0', '#e6dbc5', '#d5c6ab']
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = i * cell,
        y = j * cell
      const pad = 2.5
      c.fillStyle = shades[Math.floor(r() * shades.length)]
      c.fillRect(x + pad, y + pad, cell - pad * 2, cell - pad * 2)
      // Octagonal recessed motif inside each slab
      const ch = cell * 0.22
      c.strokeStyle = '#baa98c'
      c.lineWidth = 2.2
      c.beginPath()
      c.moveTo(x + ch, y + 6)
      c.lineTo(x + cell - ch, y + 6)
      c.lineTo(x + cell - 6, y + ch)
      c.lineTo(x + cell - 6, y + cell - ch)
      c.lineTo(x + cell - ch, y + cell - 6)
      c.lineTo(x + ch, y + cell - 6)
      c.lineTo(x + 6, y + cell - ch)
      c.lineTo(x + 6, y + ch)
      c.closePath()
      c.stroke()
      // Inner subtle octagonal inset ring
      c.strokeStyle = '#efe5d188'
      c.lineWidth = 1.4
      const ch2 = cell * 0.3
      c.beginPath()
      c.moveTo(x + ch2, y + 18)
      c.lineTo(x + cell - ch2, y + 18)
      c.lineTo(x + cell - 18, y + ch2)
      c.lineTo(x + cell - 18, y + cell - ch2)
      c.lineTo(x + cell - ch2, y + cell - 18)
      c.lineTo(x + ch2, y + cell - 18)
      c.lineTo(x + 18, y + cell - ch2)
      c.lineTo(x + 18, y + ch2)
      c.closePath()
      c.stroke()
      // Small corner diamond tiles at intersections
      for (const [dx, dy] of [
        [0, 0],
        [cell, 0],
        [0, cell],
        [cell, cell],
      ]) {
        c.fillStyle = '#c8b89d'
        c.beginPath()
        c.moveTo(x + dx, y + dy - 13)
        c.lineTo(x + dx + 13, y + dy)
        c.lineTo(x + dx, y + dy + 13)
        c.lineTo(x + dx - 13, y + dy)
        c.closePath()
        c.fill()
      }
    }
  }
  for (let i = 0; i < 16000; i++) {
    c.fillStyle = i % 2 ? '#6e5c4516' : '#fffbf01c'
    c.fillRect(r() * s, r() * s, 1 + r() * 2, 1 + r() * 2)
  }

  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Subtle architectural checkered stone promenade pavers (0.90 m blocks with 0.45 m stone slabs)
// in muted Andean rose-stone (#AE847E) and warm limestone-gray (#D6D1C8), shared seamlessly
// across Plaza del Folklore and Av. Cívica rear promenade.
export function plazaPaverMap() {
  const s = 512
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = s
  const c = canvas.getContext('2d')
  let seed = 44712
  const r = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296

  // Warm fine stone-joint mortar bed
  c.fillStyle = '#9a9289'
  c.fillRect(0, 0, s, s)

  const blocks = 4
  const bw = s / blocks
  const sub = 2
  const sw = bw / sub
  const roseShades = ['#ae847e', '#a77e78', '#b48b84', '#a17973']
  const grayShades = ['#d6d1c8', '#cfcac0', '#dcd7ce', '#c8c3b9']
  for (let bj = 0; bj < blocks; bj++) {
    for (let bi = 0; bi < blocks; bi++) {
      const rose = (bi + bj) % 2 === 0
      const shades = rose ? roseShades : grayShades
      for (let j = 0; j < sub; j++) {
        for (let i = 0; i < sub; i++) {
          const x = bi * bw + i * sw,
            y = bj * bw + j * sw
          c.fillStyle = shades[Math.floor(r() * shades.length)]
          c.fillRect(x + 1.5, y + 1.5, sw - 3, sw - 3)
          // Subtle beveled stone top/left highlight & bottom/right seam
          c.fillStyle = 'rgba(255,250,242,0.16)'
          c.fillRect(x + 1.5, y + 1.5, sw - 3, 2)
          c.fillRect(x + 1.5, y + 1.5, 2, sw - 3)
          c.fillStyle = 'rgba(65,55,48,0.12)'
          c.fillRect(x + 1.5, y + sw - 3.5, sw - 3, 2)
          c.fillRect(x + sw - 3.5, y + 1.5, 2, sw - 3)
        }
      }
    }
  }
  for (let i = 0; i < 16000; i++) {
    c.fillStyle = i % 2 ? '#4a3d3616' : '#fffaf01a'
    c.fillRect(r() * s, r() * s, 1 + r() * 2.2, 1 + r() * 2)
  }

  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Smooth weathered gray asphalt for the Plaza del Folklore crescent roadway.
export function asphaltMap() {
  const s = 512
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = s
  const c = canvas.getContext('2d')
  let seed = 91823
  const r = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296

  c.fillStyle = '#73777d'
  c.fillRect(0, 0, s, s)
  for (let i = 0; i < 26000; i++) {
    const shade = i % 3 === 0 ? '#50545a28' : i % 3 === 1 ? '#9ea2a824' : '#35383e1f'
    c.fillStyle = shade
    c.fillRect(r() * s, r() * s, 1 + r() * 2.4, 1 + r() * 2.2)
  }
  // Subtle aggregate & patched tar seams
  c.strokeStyle = '#5b5f6633'
  c.lineWidth = 2
  for (let k = 0; k < 5; k++) {
    c.beginPath()
    let x = r() * s,
      y = r() * s
    c.moveTo(x, y)
    for (let j = 0; j < 6; j++) {
      x += (r() - 0.5) * 90
      y += (r() - 0.5) * 90
      c.lineTo(x, y)
    }
    c.stroke()
  }

  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Commemorative UNESCO 2001 Obra Maestra del Patrimonio Oral e Intangible plaque.
export function unescoPlaqueMap() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 640
  const c = canvas.getContext('2d')

  const g = c.createLinearGradient(0, 0, 512, 640)
  g.addColorStop(0, '#3a3024')
  g.addColorStop(0.5, '#4b3e2e')
  g.addColorStop(1, '#2b2218')
  c.fillStyle = g
  c.fillRect(0, 0, 512, 640)

  // Ornate gilded double border
  c.strokeStyle = '#d9b15f'
  c.lineWidth = 10
  c.strokeRect(18, 18, 476, 604)
  c.lineWidth = 3
  c.strokeRect(32, 32, 448, 576)

  // UNESCO stylized temple emblem at top
  c.fillStyle = '#e7c678'
  c.beginPath()
  c.moveTo(256, 56)
  c.lineTo(176, 94)
  c.lineTo(336, 94)
  c.closePath()
  c.fill()
  c.fillRect(178, 98, 156, 8)
  for (let i = 0; i < 6; i++) c.fillRect(188 + i * 26, 110, 12, 52)
  c.fillRect(174, 165, 164, 10)
  c.fillRect(166, 178, 180, 10)

  c.textAlign = 'center'
  c.fillStyle = '#f2d998'
  c.font = 'bold 34px Georgia'
  c.fillText('UNESCO', 256, 232)

  c.fillStyle = '#e5c983'
  c.font = 'bold 26px Georgia'
  c.fillText('OBRA MAESTRA', 256, 286)
  c.font = '20px Georgia'
  c.fillText('DEL PATRIMONIO ORAL E', 256, 322)
  c.fillText('INTANGIBLE DE LA HUMANIDAD', 256, 354)

  c.fillStyle = '#d9b15f'
  c.fillRect(96, 382, 320, 3)

  c.fillStyle = '#fff0c4'
  c.font = 'bold 36px Georgia'
  c.fillText('CARNAVAL', 256, 440)
  c.fillText('DE ORURO', 256, 484)

  c.fillStyle = '#d6bc7f'
  c.font = '22px Georgia'
  c.fillText('PROCLAMADO EL 18 DE MAYO', 256, 536)
  c.font = 'bold 28px Georgia'
  c.fillText('2001  ·  BOLIVIA', 256, 576)

  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
