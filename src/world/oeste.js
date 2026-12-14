import { stencil } from './bolivar'
import { westLot, westRelief } from './petot'
// West of Bolívar: Petot, Adolfo Mier, the Cívica stands and the ascent to the atrium.
// Dimensions and materials are an interpretation of the street views at stops 11–14.
const finishes = [
  [6.28, 0xe4dfcf, 'flat'],
  [10.16, 0xe7ab93, 'flat'],
  [13.1, 0xecc992, 'flat'],
  [12.62, 0xba6646, 'flat'],
  [3.56, 0xe8d4a5, 'zinc'],
  [19.96, 0xe2e1d5, 'flat'],
  [7.45, 0xf2c690, 'tile'],
  [4.76, 0xeae7dc, 'flat'],
  [14.62, 0xb86d53, 'flat'],
  [4.61, 0xf5e5ba, 'tile'],
  [8.57, 0xeae5d6, 'flat'],
  [7.91, 0xd79850, 'tile'],
]

function style(w) {
  const { x, z, m, side, dist, seed, width } = w
  if (width < 3.4) return 4
  if (m > 2777 && m < 2824 && side < 0 && dist < 15) return dist > 10 ? 4 : 7
  if (m >= 2786 && m < 2842 && side > 0 && dist < 7) return m < 2796 ? 9 : m < 2818 ? 4 : 0
  if (m > 2748 && m < 2762 && side < 0 && dist < 8) return 2
  if (m > 2762 && m < 2779 && side < 0 && dist < 14) return 4
  if (m > 2726 && m < 2738 && side < 0 && dist < 7) return 3
  if (m > 2944 && m < 2954 && side < 0 && dist > 8 && dist < 14) return 7
  // Do not repeat the same skyline behind the two street fronts.
  if (dist > 32) return [4, 0, 3, 6, 9, 1, 11, 4, 1, 3][Math.abs(seed + Math.floor(-x * 0.12)) % 10]
  if (m < 2691) return dist > 19 ? (dist > 24 ? 3 : 4) : side === 1 ? 0 : 2
  if (m < 2778) {
    if (dist > 14) return [1, 6, 3, 4, 11][seed % 5]
    if (side === 1) return m < 2700 ? 0 : m < 2714 ? 1 : m < 2725 ? 4 : m < 2739 ? 3 : m < 2756 ? 9 : 6
    return m < 2703 ? 2 : m < 2715 ? 3 : m < 2726 ? 0 : m < 2738 ? 1 : m < 2750 ? 4 : m < 2762 ? 3 : 1
  }
  if (m < 2855) {
    if (dist > 15) return [0, 1, 4, 6, 3, 11, 9][seed % 7]
    return side === 1
      ? m < 2796
        ? 6
        : m < 2814
          ? 3
          : m < 2825
            ? 0
            : m < 2836
              ? 1
              : 4
      : m < 2785
        ? 3
        : m < 2798
          ? 2
          : m < 2810
            ? 1
            : 11
  }
  if (m < 2944) {
    const parallel = Math.abs(w.u * 0.28 - w.v * 0.96) > 0.93
    if (side === -1 && parallel && dist < 24 && m < 2940) return m > 2896 && m < 2926 ? 8 : 7
    return side === 1 ? (m > 2925 ? 9 : 4) : 3
  }
  if (m < 2987) {
    if (side === 1) return 4
    if (m < 2954 && dist > 14 && dist < 25) return 3
    if (dist > 14) return [3, 6, 2, 1][seed % 4]
    return m < 2954 ? (dist > 8 ? 3 : 5) : m < 2967 ? 6 : 9
  }
  if (m >= 2987 && m < 3010 && dist < 14 && side === -1) return m < 2998 ? 9 : 10
  if (m > 3030 && side === 1) return [4, 0, 3, 9, 6][Math.abs(Math.floor((z + 19) / 13)) % 5]
  return [4, 11, 9, 3, 0][seed % 5]
}

export function profile(w) {
  // Two cadastral lots share the Mier corner, modelled together with the slope.
  if (Math.hypot(w.x + 1396.7, w.z - 1034.7) < 0.36 || Math.hypot(w.x + 1395.7, w.z - 1039.7) < 0.36)
    return { tile: 4, h: 1, color: 0x887878, painted: 'terracing' }
  if (w.side < 0 && w.m > 3012 && w.m < 3018 && w.dist < 12)
    return {
      tile: 7,
      color: 0xe2dcca,
      h: w.dist < 8 ? 1.26 : 1.41,
      roof: 'flat',
      plainRoof: true,
      painted: 'terracing',
    }
  const study = westLot(w)
  if (study) return study
  if (w.side > 0 && w.m > 2760 && w.m < 2778 && w.dist < 6)
    return { tile: 0, color: 0x334b92, h: 6.78, roof: 'flat', plainRoof: true, painted: 'house' }
  if (w.side < 0 && w.m > 2778 && w.m < 2784 && w.dist < 8)
    return { tile: 7, color: 0x233d87, h: 4.39, roof: 'flat', plainRoof: true, painted: 'wall' }
  if (w.side < 0 && w.m > 2784 && w.m < 2824 && w.dist < 8)
    return {
      tile: 7,
      color: 0xd1c6ab,
      h: w.m < 2799 ? 5.32 : 4.274,
      roof: 'flat',
      plainRoof: true,
      painted: w.m > 2799 ? 'wallEnd' : 'edge',
    }
  if (w.side < 0 && w.m > 2944 && w.m < 2954 && w.dist > 8 && w.dist < 14)
    return { tile: 7, color: 0x2b4575, h: 4.22, roof: 'flat', plainRoof: true, painted: 'cement' }
  if (w.m > 2742 && w.m < 2753 && w.side > 0 && w.dist > 10 && w.dist < 13)
    return { tile: 4, color: 0xbab19d, h: 3.58, roof: 'flat', plainRoof: true }
  const tile = style(w)
  const [base, color, roof] = finishes[tile]
  const h =
    tile === 3 && w.m > 2944 && w.m < 2954 ? 15.3 : base + (w.dist > 25 ? 0.19 * ((w.seed % 7) - 3) : 0)
  return { tile, color, h, roof, plainRoof: [0, 1, 2, 5, 7, 8, 10].includes(tile) }
}

// Openings share the same dimensions in the texture and the relief pass.
// X spans 0–100 from left to right. Y and the opening heights are in metres.
function openings(i, f) {
  const row = (n, x, y, w, h, gap, kind = 'glass', cols = 2) => {
    for (let j = 0; j < n; j++) f(kind, x + j * (w + gap), y, w, h, cols)
  }
  switch (i) {
    case 0:
      row(3, 1, 3.98, 31.6, 1.88, 1.6, 'iron', 5)
      row(3, 3, 1.16, 19, 1.27, 6, 'grille', 3)
      f('door', 81, 0.04, 13, 2.51)
      break
    case 1:
      row(2, 4, 0.06, 34, 2.81, 3, 'garage')
      f('door', 81, 0.03, 13, 2.68)
      for (let j = 0; j < 2; j++) row(3, 5, 4.05 + j * 3.21, 24, 1.88, 9, 'iron', 3)
      break
    case 2:
      for (let j = 0; j < 4; j++) {
        row(1, 35, 0.86 + j * 3.05, 62, 1.69, 0, j ? 'glass' : 'grille', 7)
        if (j) f('glass', 4, 0.86 + j * 3.05, 23, 1.69, 3)
      }
      f('garage', 4, 0.05, 25, 2.81)
      break
    case 3:
      for (let j = 0; j < 3; j++) row(2, 6, 4.02 + j * 3.12, 27, 1.65, 8, 'glass', 3)
      f('blue', 73, 0.6, 17, 11.54, 2)
      f('shutter', 5, 0.08, 37, 2.59)
      f('door', 49, 0.04, 14, 2.62)
      break
    case 4:
      row(2, 7, 0.96, 15, 1.48, 8, 'grille', 2)
      f('plank', 57, 0.03, 36, 2.58)
      break
    case 5:
      for (let j = 0; j < 5; j++) {
        const y = 3.62 + j * 3.17
        row(2, 5, y, 24, 1.85, 42, 'blue', 3)
        f(j < 2 || j === 4 ? 'arch' : 'glass', 35, y - 0.31, 30, 2.61, 4)
      }
      row(2, 5, 0.05, 24, 2.69, 42, 'shop', 3)
      f('door', 39, 0.05, 22, 2.7)
      break
    case 6:
      row(3, 8, 3.78, 18, 2.48, 15, 'wood', 2)
      f('shop', 6, 0.03, 43, 2.39, 4)
      f('shutter', 55, 0.04, 23, 2.41)
      f('wood', 84, 0.04, 11, 2.45, 2)
      break
    case 9:
      row(3, 6, 1.48, 13, 1.98, 10, 'grille', 3)
      f('plank', 80, 0.03, 14, 3.34)
      break
    case 10:
      row(3, 8, 0.89, 10, 1.76, 18, 'iron', 2)
      row(3, 16, 6.79, 15, 1.11, 12, 'iron', 2)
      f('door', 84, 0.03, 12, 2.57)
      break
    case 11:
      row(4, 7, 4.65, 13, 2.42, 11, 'arch', 2)
      row(3, 5, 0.03, 24, 3.52, 9, 'arch', 3)
      break
  }
}

const ink = '#292b2e'
const hex = (c) => '#' + c.toString(16).padStart(6, '0')
export function paint(c, i) {
  const [H, colour] = finishes[i]
  const M = 512 / H
  let state = (i + 40) * 503
  const rand = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296
  c.save()
  c.beginPath()
  c.rect(0, 0, 512, 512)
  c.clip()
  function rect(x, y, w, h, col) {
    c.fillStyle = col
    c.fillRect(x * 5.12, 512 - (y + h) * M, w * 5.12, h * M)
  }
  function shade(x, y, w, h, a, b) {
    const g = c.createLinearGradient(0, 512 - (y + h) * M, 0, 512 - y * M)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    rect(x, y, w, h, g)
  }
  function line(x1, y1, x2, y2, col, width = 1) {
    c.beginPath()
    c.moveTo(x1 * 5.12, 512 - y1 * M)
    c.lineTo(x2 * 5.12, 512 - y2 * M)
    c.lineWidth = width
    c.strokeStyle = col
    c.stroke()
  }
  function label(x, y, w, h, letters, bg, fg) {
    rect(x, y, w, h, bg)
    c.save()
    c.translate((x + w / 2) * 5.12, 512 - (y + h / 2) * M)
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold ' + Math.max(7, Math.floor(h * M * 0.61)) + 'px Arial'
    c.fillStyle = fg
    c.fillText(letters, 0, 0, w * 4.67)
    c.restore()
  }
  function paving(h, dy, w, coarse) {
    for (let row = 0; row * dy < h; row++)
      for (let j = -(row % 2) * w * 0.5; j < 100; j += w) {
        rect(j, row * dy, w, dy, '#25150935')
        const tone = rand()
        rect(
          j + 0.17,
          row * dy + 0.014,
          w - 0.31,
          dy - 0.02,
          tone < 0.43
            ? 'rgba(44,30,27,' + rand() * 0.22 + ')'
            : 'rgba(250,232,202,' + rand() * 0.23 + ')',
        )
        if (coarse) {
          line(j, row * dy + 0.015, j + w, row * dy + 0.015, '#3e2a263a', 1.4)
          line(j, row * dy + dy - 0.02, j + w, row * dy + dy - 0.02, '#fffce953', 1.55)
        }
      }
  }
  rect(0, 0, 100, H, hex(colour))
  // Rain streaks from the parapet, accumulated limewash and worn-out plaster.
  for (let k = 0; k < 146; k++) {
    const x = rand() * 100,
      y = rand() * H
    shade(x, H - 1.6, rand() * 0.62, 1.6, '#56422f26', '#0000')
    c.beginPath()
    c.ellipse(x * 5.12, 512 - y * M, rand() * 48 + 3, rand() * 12 + 3, rand() * 0.4, 0, PI2)
    c.fillStyle = k % 2 ? '#e0d6bd14' : '#734f3c0b'
    c.fill()
  }
  if (i === 0 || i === 1 || i === 2) {
    for (let k = 0; k < 30; k++) {
      const x = rand() * 100,
        y = rand() * 3
      for (let a = 0; a < 18; a++) {
        rect(x + rand() * 1.7, y + rand() * 0.18, 0.38 * rand(), 0.054 * rand(), '#65554855')
      }
    }
    for (let y = 3.15; y < H; y += 3.05) shade(0, y - 0.55, 100, 0.55, '#42352266', '#0000')
  }
  const base = [1.19, 0.42, 0.38, 0.48, 0.73, 0.44, 0.62, 0.96, 0.38, 1.42, 0.77, 1.06][i]
  if (i === 3) {
    paving(H, 0.183, 2.81, false)
    for (const y of [3.04, 6.16, 9.28, 12.4]) rect(0, y, 100, 0.18, '#ba9a80')
    for (const x of [0, 36, 65, 95]) rect(x, 0, 2.73, H, '#b99880')
    rect(68, 0, 26, H, '#cb733d')
  }
  if (i === 2 || i === 5) {
    for (let k = 0; k < 100; k += 5) line(k, 0, k, H, '#3423191b', 0.68)
    for (let k = 0; k < H; k += 0.54) line(0, k, 100, k, '#48352c20', 0.64)
    if (i === 2) rect(29, 3.04, 6, H - 3.04, '#fff7ec')
    if (i === 5) {
      rect(31, 0, 38, H, '#bfa689')
      for (let y = 3.17; y < 19; y += 3.17) shade(0, y - 0.76, 100, 0.76, '#301e17ad', '#0000')
    }
  }
  if (i === 0 || i === 7 || i === 11) {
    rect(0, 0, 100, base, '#ac9d87')
    paving(base, base / 4, 4.82, true)
    if (i === 0) {
      for (let j = 0; j < 4; j++)
        for (let k = -1; k < 22; k++) {
          const a = (k + (j % 2) * 0.5) * 24.6,
            b = (j * base * M) / 4
          c.beginPath()
          for (let n = 0; n < 8; n++) {
            const t = ((n + 0.5) * Math.PI) / 4
            c.lineTo(
              a + 12.6 * Math.cos(t) + rand() * 2,
              512 - b - 11.8 + 11.7 * Math.sin(t) + rand() * 2,
            )
          }
          c.closePath()
          c.fillStyle = ['#736963', '#857b69', '#7b7567', '#76675a', '#84725f', '#78736c'][
            Math.floor(rand() * 6)
          ]
          c.strokeStyle = '#b1a693'
          c.lineWidth = 1.8
          c.stroke()
          c.fill()
        }
    }
  } else if (i === 9) {
    rect(0, 0, 100, base, '#375d55')
    for (let j = 0; j < 3; j++) rect(0, 0.052 + j * 0.347, 100, 0.033, '#dddcd0')
    for (let j = 0; j < 2; j++)
      for (let k = j * 2.8; k < 100; k += 5.6) rect(k, 0.056 + j * 0.347, 0.28, 0.35, '#dddcd0')
  } else if (i === 10) {
    rect(0, 0, 100, 0.67, '#a53627')
    rect(0, 3.07, 100, 0.39, '#a6362e')
    for (const y of [3.51, 4.51]) {
      const w = y === 3.51 ? 22 : 6
      line(0, y, 27, y, '#a6362e', w)
      line(26.9, y, 68, y + 1.88, '#a6362e', w)
      line(67.8, y + 1.88, 100, y + 1.88, '#a6362e', w)
    }
  } else rect(0, 0, 100, base, i === 8 ? '#e4e1da' : '#82736c')

  if (i === 8) {
    paving(H, 0.201, 3.29, false)
    for (let j = 0; j < 3; j++) {
      rect(0, 10.72 + j * 1.032, 100, 0.75, '#f3f1e8')
      for (let k = 0; k < 12; k++) rect(k * 8.334, 10.72 + j * 1.032, 0.136, 0.75, '#948e83')
    }
  }
  if (i === 7) {
    // Faded brush marks, patches and hairline cracks on the lime-washed retaining walls.
    for (let j = 0; j < 115; j++) {
      const x = rand() * 100,
        y = base + rand() * (H - base)
      c.fillStyle = rand() < 0.5 ? '#ded6cb53' : '#fffcf63c'
      c.beginPath()
      c.ellipse(x * 5.12, 512 - y * M, 3 + rand() * 33, 3 + rand() * 13, rand(), 0, PI2)
      c.fill()
    }
    if (i === 7)
      for (let j = 0; j < 4; j++) {
        const x = 13 + j * 7,
          y = base + rand() * 0.13
        c.beginPath()
        c.moveTo(x * 5.12, 512 - y * M)
        c.bezierCurveTo(
          (x - 7) * 5.12,
          512 - (y + 1.94) * M,
          (x + 7) * 5.12,
          512 - (y + 1.94) * M,
          (x + 6) * 5.12,
          512 - (y + 0.38) * M,
        )
        c.lineWidth = 2.4
        c.strokeStyle = '#56586566'
        c.stroke()
      }
  }
  if (i === 6) label(4, 2.6, 77, 0.547, 'PANADERÍA    •    PASTELERÍA', '#31504a', '#ffd98a')
  if (i === 5) label(32, 2.88, 36, 0.44, 'H O S T A L', '#273743', '#ede5c7')

  openings(i, (kind, x, y, w, h, cols = 2) => {
    const wood = kind === 'wood' || kind === 'plank' || kind === 'door' || kind === 'garage'
    const frame = wood ? '#693d30' : kind === 'glass' ? '#c2bbb1' : i === 9 ? '#283d38' : ink
    const arch = kind === 'arch'
    c.save()
    if (arch) {
      const radius = (w * 5.12) / 2
      const top = 512 - (y + h) * M + radius
      c.beginPath()
      c.arc(x * 5.12 + radius, top, radius, Math.PI, 2 * Math.PI)
      c.lineTo((x + w) * 5.12, 512 - y * M)
      c.lineTo(x * 5.12, 512 - y * M)
      c.closePath()
      c.strokeStyle = '#fff3c9'
      c.lineWidth = 13
      c.stroke()
      c.clip()
    }
    rect(x - 0.42, y - 0.045, w + 0.84, h + 0.09, '#693f3248')
    rect(x, y, w, h, frame)
    if (wood) {
      const n = kind === 'garage' ? 6 : kind === 'plank' ? Math.round(w / 2) : 2
      const count = kind === 'wood' ? 4 : kind === 'plank' ? 1 : 3
      for (let j = 0; j < n; j++)
        for (let k = 0; k < count; k++) {
          const ax = x + (j * w) / n + 0.25,
            ay = y + (k * h) / count + 0.034,
            dx = w / n - 0.54,
            dy = h / count - 0.074
          shade(ax, ay, dx, dy, kind === 'plank' ? '#815537' : '#983e31', '#5a291e')
          line(ax, ay, ax + dx, ay, '#efbe8688')
          if (kind !== 'plank') shade(ax + 0.53, ay + 0.072, dx - 1.06, dy - 0.154, '#522722', '#904738')
          if (kind === 'wood' && k > 1)
            shade(ax + 0.5, ay + 0.067, dx - 1, dy - 0.14, '#395061', '#9d9a87')
        }
      rect(x + w * 0.52, y + 0.91, 0.73, 0.091, '#dda64b')
      if (kind === 'plank') for (const k of [0.27, 0.76]) rect(x, y + h * k, w, 0.081, '#3b312a')
    } else if (kind === 'shutter') {
      shade(x + 0.5, y, w - 1, h, i === 3 ? '#677078' : '#dad2bd', '#807f73')
      for (let k = 0.081; k < h; k += 0.087) line(x + 0.5, y + k, x + w - 0.5, y + k, '#272a3051', 1.27)
    } else {
      const panes =
        i === 2 && y > 3
          ? 1
          : kind === 'blue'
            ? Math.max(1, Math.round(h / 1.3))
            : kind === 'iron' || arch
              ? 3
              : 2
      for (let j = 0; j < cols; j++)
        for (let k = 0; k < panes; k++) {
          const dx = w / cols,
            dy = h / panes,
            ax = x + j * dx + 0.29,
            ay = y + k * dy + 0.025
          const tone = rand(),
            blue = kind === 'blue'
          shade(
            ax,
            ay,
            dx - 0.53,
            dy - 0.043,
            blue ? '#18334c' : tone < 0.65 ? '#283338' : '#596368',
            blue ? '#6c9bad' : tone < 0.44 ? '#525863' : '#939391',
          )
          if (!blue && (i === 2 || rand() < 0.5))
            for (let p = 0; p < dx - 0.6; p += 0.63) {
              const wave = 0.16 * Math.sin(p * 6.4) + 0.18
              rect(ax + p, ay, 0.51, dy - 0.043, 'rgba(229,215,197,' + wave + ')')
            }
          line(ax, ay, ax + dx * 0.43, ay + dy * 0.58, '#fffcef1f', 1.9)
          if (i === 0 || i === 2 || i === 9) {
            shade(ax, ay, dx - 0.54, dy - 0.04, '#11161c90', '#45576d1f')
            for (let u = 0; u < 7; u++)
              rect(
                ax + rand() * (dx - 0.8),
                ay + 0.02,
                0.04 + rand() * 0.12,
                rand() * (dy - 0.04),
                '#a8a28b2c',
              )
          }
        }
      if (kind === 'grille' && i !== 9 && i !== 0)
        for (let k = 0.56; k < w; k += 1.46) rect(x + k, y, 0.263, h, '#1b171a')
      if (kind === 'shop')
        for (let k = 0; k < 18; k++) {
          const col = ['#cb8663', '#d2b459', '#bd604b', '#97a2a8'][k % 4]
          rect(x + 1.25 + 2.19 * k, 0.74, 1.86, 0.42 + 0.06 * (k % 3), col)
        }
    }
    shade(x, y + h - 0.293, w, 0.293, '#19131572', '#0000')
    c.restore()
    if (!arch) shade(x - 0.34, y - 0.164, w + 0.68, 0.18, '#28212866', '#0000')
  })
  if (i === 0 || i === 9) {
    const x = i === 0 ? 1.9 : 20
    rect(x - 0.17, 2.59, 7.4, 0.43, '#faf1d2')
    label(x, 2.62, 7.1, 0.37, i === 0 ? 'PETOT' : 'LINARES', '#2e4056', '#e8dbb6')
    rect(x + 0.79, 2.65, 5.57, 0.016, '#e0be81')
  }
  shade(0, H - 0.48, 100, 0.48, '#19121067', '#0000')
  shade(0, 0, 100, 0.36, '#0000', '#2319146e')
  for (let j = 0; j < 6500; j++) {
    c.fillStyle = j % 2 ? '#1f100c11' : '#fffdea1c'
    c.fillRect(rand() * 512, rand() * 512, 0.35 + rand() * 1.6, 0.3 + rand() * 1.7)
  }
  c.restore()
}
const PI2 = 2 * Math.PI

export function detail({ w, profile, box, quad }) {
  const { tile: i, h: H } = profile,
    L = w.width
  if (profile.study) return westRelief(w, profile, box, quad, pollard)
  if (profile.painted) return paintedWall(w, profile, box, quad)
  if (i === 7) {
    // Coping, buttresses and the low blockwork of the Cívica retaining wall.
    box(0, H - 0.074, 0.08, L, 0.156, 0.327, 0xdad3c7)
    box(0, 0.49, 0.238, L, 0.956, 0.466, 0x918371)
    for (let k = 0; k < 4; k++) box(0, 0.184 + k * 0.219, 0.473, L, 0.023, 0.013, 0xb6a895)
    for (let j = 0; j < 2; j++) {
      const a = L * (0.5 - j * 0.5)
      box(a, H * 0.503, 0.082, 0.214, H, 0.251, 0xe0dcd3)
      box(a, H + 0.025, 0.083, 0.264, 0.166, 0.356, 0xc9c2ba)
    }
    for (let j = 0; j < 3; j++) {
      const a = L * (0.5 - (j + 0.5) / 3)
      box(a, 0.989, 0.225, L / 3 - 0.024, 0.102, 0.633, 0xcac1ae)
    }
    return
  }
  if (i === 8) {
    chapelRelief(w, box, quad)
    box(0, H - 0.05, 0.045, L, 0.24, 0.252, 0xf3efe2)
    if (w.m < 2910) {
      box(0, H + 1.495, -1.16, 0.151, 3.21, 0.151, 0x50555b)
      for (const j of [-1, 0, 1]) {
        box(0.58 * j, H + 2.357, -1.16, 0.234, 1.27, 0.193, 0xb4b0a9)
        box(0, H + 1.95, -1.16, 1.583, 0.081, 0.089, 0x48434a)
      }
    }
    return
  }
  const sy = (H - 0.12) / finishes[i][0]
  const X = (x) => L * (0.5 - x / 100),
    Y = (y) => 0.12 + y * sy
  const cream = 0xffedce,
    steel = 0x323136,
    red = 0xaa3827,
    green = 0x28564a
  const trim = [
    0x824a41,
    0xe7d7b7,
    0xf5ebd5,
    0xbc9982,
    0xeacf9e,
    0xeee6d7,
    0xffebc1,
    0,
    0,
    green,
    red,
    cream,
  ][i]
  const balcony = (a, y, width) => {
    const col = i === 6 ? 0x623622 : steel
    box(a, y - 0.112, 0.41, width + 0.16, 0.171, 0.95, trim)
    for (const dy of [0.14, 0.89]) box(a, y + dy, 0.8, width + 0.045, 0.068, 0.064, col)
    for (const sign of [-1, 1]) {
      box(a + (sign * width) / 2, y + 0.89, 0.42, 0.059, 0.065, 0.8, col)
      box(a + (sign * width) / 2, y + 0.46, 0.79, 0.075, 0.93, 0.081, col)
      box(a + sign * width * 0.34, y - 0.298, 0.294, 0.13, 0.344, 0.453, trim)
    }
    const n = Math.ceil(width / 0.174)
    for (let j = 1; j < n; j++)
      box(a + (j / n - 0.5) * width, y + 0.493, 0.789, 0.036, 0.786, 0.039, col)
    if (i === 6) {
      box(a, y + 0.24, 0.875, width * 0.605, 0.177, 0.217, 0xb84e33)
      for (let j = -2; j <= 2; j++) {
        box(a + j * width * 0.115, y + 0.41, 0.893, 0.18, 0.18, 0.151, j % 2 ? 0x487134 : 0x628543)
        box(a + j * width * 0.115, y + 0.49, 0.957, 0.101, 0.134, 0.116, j % 2 ? 0xb5234d : 0xffb940)
      }
    }
  }
  openings(i, (kind, x, y, width, height, cols = 2) => {
    const b = Y(y),
      a = X(x + width * 0.5),
      h = height * sy,
      u = width * L * 0.005
    const door = ['garage', 'door', 'plank', 'shutter'].includes(kind)
    const arch = kind === 'arch',
      rh = arch ? (H - 0.12) * width * 0.005 : 0
    const frame =
      door || kind === 'wood'
        ? 0x633725
        : kind === 'glass'
          ? 0xbfb9ac
          : i === 9
            ? green
            : i === 2
              ? 0x54352d
              : steel
    const depth = i === 2 && y > 3 ? 0.39 : door || i === 9 || i === 11 ? 0.152 : 0.094
    for (const sign of [-1, 1]) {
      box(
        a + sign * (u + 0.031),
        b + (h - rh) * 0.5,
        depth * 0.41,
        0.101,
        h - rh + 0.035,
        depth,
        arch || i === 9 || i === 2 ? trim : frame,
      )
    }
    if (arch) {
      const p = (j, outer) => {
        const angle = (j * Math.PI) / 12
        return [a + (u + outer) * Math.cos(angle), b + h - rh + (rh + outer) * Math.sin(angle), 0.044]
      }
      for (let j = 0; j < 12; j++)
        quad(p(j, 0), p(j + 1, 0), p(j + 1, 0.143), p(j, 0.143), j % 2 ? cream : 0xf2d69b)
      box(a, b + h + 0.027, 0.098, 0.196, 0.254, 0.188, cream)
      for (const s of [-1, 1]) box(a + s * u, b + h - rh, 0.093, 0.285, 0.102, 0.243, cream)
    } else
      box(a, b + h + 0.063, depth * 0.46, 2 * u + 0.21, 0.122, depth + 0.073, i === 3 ? 0xb4987d : trim)
    if (door) {
      if (kind !== 'shutter') {
        box(a, b + h / 2, 0.052, 0.056, h, 0.065, frame)
        box(a - 0.1, b + 0.965, 0.094, 0.153, 0.059, 0.069, 0xe6b566)
        for (const s of [-1, 1])
          for (const f of [0.18, 0.79])
            box(a + s * (u - 0.086), b + h * f, 0.075, 0.19, 0.082, 0.073, steel)
      }
      return
    }
    box(a, b - 0.041, depth * 0.53, 2 * u + 0.194, 0.113, depth + 0.12, trim)
    if (kind === 'grille') {
      const n = i === 9 ? 6 : i === 0 ? 4 : Math.min(36, Math.ceil((2 * u) / 0.185))
      for (let j = 1; j < n; j++)
        box(a + u * ((j * 2) / n - 1), b + h / 2, 0.125, 0.025, h, 0.035, frame)
      for (const v of [0.22, 0.78]) box(a, b + h * v, 0.126, 2 * u, 0.044, 0.048, frame)
      if (i === 9) {
        box(a, b + h + 0.142, 0.097, 2 * u + 0.419, 0.081, 0.312, green)
        for (const v of [0.09, 0.65]) box(a, b + h * v, 0.126, 2 * u, 0.033, 0.044, green)
      }
      if (i === 0)
        for (let j = 0; j < 6; j++)
          for (let k = 0; k < 3; k++) {
            const p = (s, d) => [a - u + ((j + s) * u) / 3, b + ((k + d) * h) / 3, 0.148]
            for (const t of [0, 1])
              quad(p(0, t), p(1, 1 - t), p(1, 1.042 - t), p(0, t + 0.042), 0x483532)
          }
    } else if (!arch) {
      for (let j = 1; j < cols; j++)
        box(a + u * ((j * 2) / cols - 1), b + h / 2, 0.034, 0.04, h, 0.076, frame)
      if (kind === 'blue' && i === 3)
        for (let j = 1; j < 9; j++) box(a, b + (j * h) / 9, 0.049, u * 2, 0.066, 0.082, steel)
    }
    if ((i === 6 && y > 3) || (i === 1 && x === 38 && w.m > 2710)) balcony(a, b, 2 * u + 0.36)
    if (i === 0 && kind === 'iron')
      for (let j = 1; j <= 2; j++) box(a, b + (h * j) / 3, 0.04, 2 * u, 0.033, 0.061, 0x474243)
    if (i === 1 && kind === 'garage')
      for (let k = 0; k < 22; k++)
        box(a - u + ((k + 0.5) * 2 * u) / 22, b + h / 2, 0.043, 0.031, h, 0.04, 0x7533_21)
  })
  const floor = (y, d = 0.18, th = 0.161) => box(0, Y(y), d * 0.42, L, th, d + 0.09, trim)
  if (i === 0) {
    box(0, Y(3.47), 0.158, L, 0.93, 0.394, 0xe1dbcf)
    box(0, Y(3.03), 0.19, L, 0.064, 0.352, 0xbdb8ad)
    box(0, Y(3.938), 0.19, L, 0.062, 0.39, 0xa7a094)
    for (const a of [X(33.4), X(66.6)]) box(a, Y(4.89), 0.115, 0.177, 1.876, 0.269, 0xe5dfd1)
    for (const a of [X(1.1), X(98.9)]) box(a, Y(4.89), 0.122, 0.23, 1.876, 0.315, 0xe5dfd1)
    box(0, H - 0.193, 0.191, L, 0.058, 0.411, 0x542d2d)
    for (let j = 0; j < 24; j++) {
      const a = X(21 + 1.061 * j)
      for (let k = 0; k < 3; k++) {
        const u = a + 0.035 * Math.cos(k * 2.4 + j * 31),
          y = Y(3.511) + 0.271 * Math.sin(j * 34.44 + k * 12.3)
        quad(
          [u, y, 0.36],
          [u + 0.032, y + 0.02, 0.36],
          [u + 0.053, y + 0.051, 0.36],
          [u + 0.032, y + 0.076, 0.36],
          (k + j) % 2 ? 0xb7afa1 : 0xc7c2b6,
        )
      }
    }
    box(X(77.4), 0.84, 0.047, 0.291, 0.393, 0.107, 0x837973)
    box(X(77.4), 0.884, 0.104, 0.221, 0.171, 0.026, 0x524748)
  }
  if (i === 1 || i === 3) {
    const gap = i === 3 ? 3.12 : 3.21
    for (let j = 3.1; j < finishes[i][0] - 0.487; j += gap) floor(j, 0.202)
    if (i === 1 && w.m < 2710) {
      const a = X(71.5),
        d = 0.11
      box(a, H + 1.09, -2.39, 0.57 * L, 2.27, 4.74, 0xdba08b)
      box(a, H + 1.211, d, 0.466 * L, 1.41, 0.244, 0x514543)
      for (let j = 0; j < 8; j++)
        box(
          a + (j - 3.5) * L * 0.057,
          H + 1.211,
          d + 0.133,
          L * 0.053,
          1.32,
          0.053,
          j % 3 ? 0x515261 : 0x6b6d72,
        )
      box(a, H + 2.26, -2.31, 0.57 * L, 0.11, 4.97, 0xb68c77)
    }
  }
  if (i === 5) civicApartment(box, quad, L, Y)
  if (i === 2 && w.m > 2750 && w.m < 2760) {
    for (let k = 0; k < 2; k++) {
      const b = H + 1.43 + 2.813 * k
      box(0, b, -2.87, L, 2.803, 5.71, 0xc0c0b6)
      box(0, b, 0.013, L * 0.94, 2.224, 0.095, 0x43798d)
      for (let j = 0; j <= 12; j++)
        box((j / 12 - 0.5) * 0.94 * L, b, 0.097, 0.039, 2.274, 0.127, 0xcbc7b5)
    }
  }
  if (i === 3) {
    for (const x of [1.34, 37.36, 66.35, 96.35]) box(X(x), H / 2, 0.027, L * 0.0273, H, 0.118, trim)
    for (const x of [69, 93]) box(X(x), H / 2, 0.097, L * 0.036, H, 0.274, 0xd47340)
  }
  if (i === 2) {
    for (const x of [1.1, 31, 98.5])
      box(X(x), (H + Y(3.05)) / 2, 0.152, L * 0.023, H - Y(3.05), 0.379, cream)
    for (let j = 0; j < 3; j++) {
      const y = Y(3.1 + 3.05 * j)
      box(X(66), y + 0.322, 0.361, 0.68 * L, 0.754, 0.795, 0xe5c08c)
      box(X(66), y + 0.759, 0.417, 0.683 * L, 0.068, 0.887, 0xbf854d)
      box(X(66), y - 0.056, 0.36, 0.68 * L, 0.023, 0.757, 0xb08e63)
      box(X(66), y + 2.723, 0.346, 0.68 * L, 0.523, 0.737, 0xe9c48e)
      for (let k = 0; k <= 7; k++)
        box(X(35 + (62 * k) / 7), y + 1.609, 0.603, 0.043, 1.764, 0.043, 0x66574b)
      for (let k = 0; k <= 1; k++)
        box(X(66), y + 0.743 + 1.738 * k, 0.617, 0.62 * L, 0.062, 0.091, 0x514137)
      for (const a of [33.34, 98.56]) box(X(a), y + 1.61, 0.332, 0.028 * L, 1.821, 0.694, 0xc6a576)
    }
  }
  if (
    w.m > 2701 &&
    w.m < 2763 &&
    w.dist < 6 &&
    ((w.side < 0 && i !== 4) || (w.side > 0 && [3, 4, 9].includes(i)))
  )
    pollard(quad, box, X(w.side === 1 ? 79 : 20), w.m)
  if (i === 6 || i === 11) floor(i === 6 ? 3.43 : 4.09, 0.315, 0.189)
  if (i === 10) {
    for (const a of [X(3.2), X(96.8)]) {
      box(a, Y(6.11), 0.059, L * 0.059, 4.69, 0.194, 0x84685b)
      for (let j = 0; j < 9; j++) box(a, Y(3.92 + 0.51 * j), 0.161, L * 0.059, 0.029, 0.027, cream)
    }
    for (let j = 0; j <= 11; j++) {
      const x = 27 + (41 * j) / 11,
        b = Y(3.51 + (1.88 * j) / 11)
      box(X(x), b - 0.083, 0.375, 0.039 * L, 0.228, 0.87, red)
      box(X(x), b + 0.49, 0.77, 0.045, 1.031, 0.047, red)
    }
    for (const [x, l, y] of [
      [0, 27, 3.51],
      [68, 32, 5.39],
    ]) {
      box(X(x + l * 0.5), Y(y) - 0.083, 0.375, l * 0.01 * L, 0.228, 0.87, red)
      box(X(x + l * 0.5), Y(y + 1), 0.779, l * 0.01 * L, 0.081, 0.068, red)
      for (let j = 0; j <= 9; j++) box(X(x + (j * l) / 9), Y(y) + 0.49, 0.77, 0.045, 1.031, 0.047, red)
    }
    quad(
      [X(27), Y(4.45), 0.802],
      [X(68), Y(6.33), 0.802],
      [X(68), Y(6.42), 0.802],
      [X(27), Y(4.54), 0.802],
      red,
    )
    // Broad red ribbon painted on the stair parapet.
    for (const [x, u, b, t] of [
      [0, 27, 3.51, 3.51],
      [27, 68, 3.51, 5.39],
      [68, 100, 5.39, 5.39],
    ]) {
      const edge = (a, y, h) => [X(a), Y(y) + h, 0.864]
      for (const [v, r, c] of [
        [-0.125, 0.342, red],
        [0.342, 0.926, 0xe7dfd0],
        [0.926, 1.01, red],
      ])
        quad(edge(x, b, v), edge(u, t, v), edge(u, t, r), edge(x, b, r), c)
    }
    if (w.m > 2996 && w.m < 3009 && w.dist < 8) {
      festivalPanel(box, quad, L, H)
      // Recessed public conveniences above the white retaining wall on Junín.
      box(X(83), Y(7.61), 0.241, L * 0.238, 1.58, 0.117, 0xe9dfcd)
      stencil(quad, 'BANO', L * 0.177, 0.449, (x, y) => [X(83) - x, Y(7.849) + y, 0.311], red)
      stencil(quad, 'PUBLICO', L * 0.164, 0.267, (x, y) => [X(83) - x, Y(7.404) + y, 0.311], 0x403633)
      box(X(85.4), Y(8.16), 0.318, L * 0.022, 0.037, 0.028, red)
      box(X(40), 0.61, 0.437, L * 0.8, 1.147, 0.909, 0xd9d2c3)
      for (let k = 0; k < 4; k++) {
        box(X(40), 0.161 + 0.266 * k, 0.901, L * 0.8, 0.015, 0.021, 0x918779)
        for (let j = 0; j < 17; j++)
          box(
            X(((j + 0.5 * (k % 2)) * 100) / 22),
            0.287 + k * 0.266,
            0.904,
            0.016,
            0.255,
            0.016,
            0xa99d8f,
          )
      }
      box(X(40), 1.233, 0.469, L * 0.8, 0.239, 0.944, red)
    }
  }
  box(0, H - 0.083, 0.126, L, 0.168, 0.345, trim)
  if (i === 9 || i === 6 || i === 11 || i === 4) {
    const n = Math.round(L / 0.49)
    for (let j = 0; j < n; j++)
      box(((j + 0.5) * L) / n - L / 2, H - 0.186, 0.216, 0.101, 0.157, 0.466, i === 9 ? green : 0x6e4431)
    box(0, H - 0.035, 0.309, L, 0.083, 0.291, 0x804a33)
  }
  if (i !== 5) {
    const a = X(w.seed % 2 ? 1.36 : 98.6)
    box(a, H / 2 + 0.121, 0.21, 0.089, H - 0.3, 0.095, 0x8e8980)
    for (let y = 1.14; y < H; y += 2.65) box(a, y, 0.141, 0.146, 0.062, 0.28, 0x55524f)
  }
}
// Curved lintels on the central stairwell at the end of Avenida Cívica.
function civicApartment(box, q, L, Y) {
  const stone = 0xe5d8bd,
    bronze = 0x70422c
  for (let j = 0; j < 5; j++) {
    const y = Y(3.2 + 3.17 * j)
    for (const s of [-1, 1]) {
      box(L * 0.313 * s, y - 0.085, 0.276, L * 0.369, 0.265, 0.699, stone)
      box(L * 0.313 * s, y - 0.214, 0.293, L * 0.369, 0.054, 0.718, bronze)
      box(L * 0.172 * s, y + 1.416, 0.438, L * 0.049, 3.13, 0.927, stone)
      box(L * 0.484 * s, y + 1.412, 0.268, L * 0.028, 3.136, 0.633, stone)
      if (j < 2)
        for (let k = 0; k < 12; k++) {
          const a = L * (0.212 + 0.021 * k) * s
          box(a, y + 0.448, 0.588, 0.036, 0.819, 0.037, bronze)
        }
      if (j < 2) box(L * 0.324 * s, y + 0.843, 0.58, L * 0.261, 0.071, 0.084, bronze)
    }
    const edge = (k, h, d) => [
      (k / 14 - 0.5) * 0.314 * L,
      y + h,
      0.681 + 0.677 * Math.sin((k * Math.PI) / 14) + d,
    ]
    for (let k = 0; k < 14; k++) {
      const pane = j > 1 ? 0x2e4c5b : 0x56433c
      for (const [a, b, c] of [
        [-0.24, 0.04, stone],
        [0.04, 0.81, pane],
        [0.81, 0.888, bronze],
      ])
        q(edge(k, a, 0), edge(k + 1, a, 0), edge(k + 1, b, 0), edge(k, b, 0), c)
      const [x, b, d] = edge(k, 0.407, 0)
      if (k % 2 === 0) box(x, b, d, 0.061, 0.814, 0.061, bronze)
    }
  }
  for (let k = 0; k < 18; k++) {
    const p = (n, d, t) => [
      (0.153 * L + d) * Math.cos((n * Math.PI) / 18),
      Y(19.02) + (1.38 + d) * Math.sin((n * Math.PI) / 18),
      t,
    ]
    q(p(k, 0, 0.79), p(k + 1, 0, 0.79), p(k + 1, 0.177, 0.79), p(k, 0.177, 0.79), stone)
    q(p(k, 0.177, 0.79), p(k + 1, 0.177, 0.79), p(k + 1, 0.177, -0.46), p(k, 0.177, -0.46), 0xc3a484)
    q(p(k, 0, 0.746), p(k + 1, 0, 0.746), [0, Y(19), 0.746], [0.001, Y(19), 0.746], 0x2d4149)
  }
}

// Older trees on Petot have been cut back repeatedly. Short gnarled scaffold
// limbs end in fine twigs. Their asymmetric crown stays on the sidewalk.
function pollard(q, box, x, m) {
  let state = Math.floor(m * 699)
  const r = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296
  const bark = [0x594536, 0x76604a, 0x826b56, 0x65533a]
  function limb(a, b, ra, rb, n = 5, lime = false) {
    const p = (a, w, j) => {
      const t = (j * PI2) / n,
        rad = w * (1 + 0.116 * Math.sin(7 * t))
      return [a[0] + rad * Math.cos(t), a[1], a[2] + rad * Math.sin(t)]
    }
    for (let j = 0; j < n; j++)
      q(
        p(a, ra, j),
        p(a, ra, j + 1),
        p(b, rb, j + 1),
        p(b, rb, j),
        lime ? [0xaba99b, 0xbebeb4, 0xd0cec1][j % 3] : bark[j % 4],
      )
  }
  const z = 1.032,
    top = [x - 0.11, 2.342 + r() * 0.37, z + 0.08]
  box(x, 0.129, z, 0.667, 0.047, 0.582, 0x574636)
  for (const s of [-1, 1]) box(x + 0.36 * s, 0.159, z, 0.062, 0.07, 0.689, 0x857d73)
  if (m >= 2670 && m < 2779) {
    // In the winter survey the shoots on Petot have no leaves. Older cuts
    // are swollen, newer ones end in pale cross sections.
    const white = r() > 0.58,
      t0 = r() * PI2,
      reach = 0.82 + r() * 0.51
    const trunk = [
      [x, 0.123, z],
      [x + 0.019, 0.366, z],
      [x - 0.048, 1.21, z + 0.065],
      [x + 0.086, 1.774, z],
      top,
    ]
    const radii = [0.249, 0.184, 0.145, 0.168, 0.204]
    for (let i = 0; i < 4; i++) limb(trunk[i], trunk[i + 1], radii[i], radii[i + 1], 11, white && i < 2)
    for (let i = 0; i < 6; i++) {
      const t = t0 + i * 2.399
      const grow = (a, t, length, h) => [
        a[0] + length * Math.cos(t),
        a[1] + h,
        a[2] + length * Math.sin(t) * 0.543,
      ]
      const a = i ? top : trunk[3],
        b = grow(a, t, 0.33 + r() * 0.45, 0.362 + 0.806 * r()),
        c = grow(b, t - 0.275, 0.16 + r() * 0.4, 0.18 + r() * 0.67)
      limb(a, b, 0.12, 0.077, 7)
      limb(b, c, 0.077, 0.091, 7)
      for (let j = 0; j < 2; j++) {
        const angle = t + (j - 0.5) * 1.74
        const d = grow(c, angle, 0.151 + r() * 0.348, 0.185 + r() * 0.47)
        limb(c, d, 0.062, 0.042)
        const pt = (k) => [d[0] + 0.041 * Math.cos(k), d[1], d[2] + 0.041 * Math.sin(k)]
        q(pt(0), pt(1.57), pt(3.14), pt(4.71), 0xc5a378)
        const count = 1 + Math.floor(r() * 5)
        for (let k = 0; k < count; k++) {
          const ang = angle + 2.4 * k
          const e = grow(d, ang, 0.086 + r() * 0.35, 0.281 + r() * 0.369)
          limb(d, e, 0.021, 0.013, 4)
          for (let l = -1; l <= 1; l++) {
            const f = grow(e, ang + l, 0.143 + r() * 0.275, (0.216 + r() * 0.66) * reach)
            limb(e, f, 0.012, 0.006, 3)
            const g = grow(f, ang + l + 0.42, 0.138 + r() * 0.31, 0.168 + r() * 0.542)
            q(
              [f[0] - 0.007, f[1], f[2]],
              [f[0] + 0.007, f[1], f[2]],
              [g[0] + 0.003, g[1], g[2]],
              [g[0] - 0.003, g[1], g[2]],
              bark[k % 4],
            )
          }
        }
      }
    }
    return
  }
  limb([x, 0.12, z], [x + 0.042, 0.88, z], 0.219, 0.142, 8)
  limb([x + 0.042, 0.88, z], top, 0.142, 0.168, 8)
  for (let j = 0; j < 9; j++) {
    const a = j * 2.4,
      b = [top[0] + 0.72 * Math.cos(a), top[1] + 0.423 + r() * 0.644, z + 0.486 * Math.sin(a)]
    const c = [b[0] + 0.296 * Math.cos(a), b[1] + 0.493 + r() * 0.474, b[2] + 0.22 * Math.sin(a)]
    limb([top[0], top[1] - 0.071, top[2]], b, 0.093, 0.073)
    limb(b, c, 0.073, 0.081)
    for (let k = 0; k < 5; k++) {
      const t = k * 2.4 + a
      const d = [c[0] + 0.372 * Math.cos(t), c[1] + 0.31 + 0.542 * r(), c[2] + 0.262 * Math.sin(t)]
      limb(c, d, 0.023, 0.008, 3)
      for (let u = 0; u < 4; u++) {
        const e = d[0] + r() * 0.29 - 0.145,
          y = d[1] + r() * 0.24 - 0.18,
          v = d[2] + r() * 0.131
        q(
          [e - 0.091, y, v],
          [e - 0.026, y + 0.069, v - 0.043],
          [e + 0.097, y + 0.073, v],
          [e + 0.028, y - 0.062, v + 0.045],
          [0x60583b, 0x817b47, 0x4e6037, 0x78813e][u],
        )
      }
    }
  }
}

// A reinterpretation of the carnival mural on the roof at the foot of Junín.
// Outline, gold-edged masks and plumes are authored here, without panorama imagery.
function festivalPanel(box, q, L, H) {
  const width = L * 0.876,
    h = width * 0.357
  for (const s of [-1, 1]) box(s * width * 0.399, H + 0.28, -0.12, 0.086, 0.68, 0.086, 0x4b4642)
  box(0, H + 0.18 + h / 2, -0.148, width, h, 0.162, 0x313147)
  for (const z of [0, h]) box(0, H + 0.18 + z, -0.051, width, 0.068, 0.065, 0xc09d66)
  const p = (x, y, z) => [x * width, H + 0.18 + y * h, z]
  const disc = (x, y, w, l, z, col, n = 9) => {
    for (let j = 0; j < n; j += 2) {
      const a = (k) => p(x + w * Math.cos((k * PI2) / n), y + l * Math.sin((k * PI2) / n), z)
      q(p(x, y, z), a(j), a(j + 1), a(j + 2), col)
    }
  }
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 0.181,
      y = 0.445 + 0.103 * Math.sin(j * 0.88)
    for (let k = 0; k < 10; k++) {
      const t = 0.17 + k * 0.307
      q(
        p(x, y, -0.05),
        p(x + 0.08 * Math.cos(t - 0.16), y + 0.368 * Math.sin(t - 0.16), -0.04),
        p(x + 0.094 * Math.cos(t), y + 0.403 * Math.sin(t), -0.04),
        p(x + 0.075 * Math.cos(t + 0.03), y + 0.32 * Math.sin(t), -0.04),
        [0xb49039, 0xce743a, 0x798469, 0xaa9e8c][(j + k) % 4],
      )
    }
    disc(x, y, 0.063, 0.205, -0.015, 0x201c2a, 12)
    disc(x, y - 0.029, 0.052, 0.157, -0.009, j % 2 ? 0xb5742b : 0x396573)
    for (const s of [-1, 1]) {
      disc(x + s * 0.029, y + 0.011, 0.026, 0.064, 0.015, 0xeac057, 8)
      disc(x + s * 0.029, y + 0.011, 0.016, 0.043, 0.026, 0x372324, 8)
      disc(x + s * 0.029, y + 0.011, 0.007, 0.019, 0.037, 0xf1e5b3, 6)
    }
    disc(x, y - 0.11, 0.029, 0.058, 0.034, 0xaf3626, 8)
    disc(x, y - 0.095, 0.021, 0.025, 0.045, 0xffdfb2, 8)
  }
}

function paintedWall(w, p, box, q) {
  const L = w.width,
    h = p.h
  const blue = 0x273f89,
    cream = 0xf6efd9
  const house = p.painted === 'house',
    ad = house || p.painted === 'wall' || p.painted === 'edge'
  // The long north wall on Mier runs from the Tigo corner to a rusty
  // two-leaf gate. Irregular missing paint exposes the old plaster.
  if (p.painted === 'edge' || p.painted === 'wallEnd') {
    const east = p.painted === 'edge',
      gate = w.m > 2810
    const paint = east ? blue : 0x276994
    const pos = (u) => L * (0.5 - u)
    function strip(a, b, y, h, c, d = 0.12) {
      box(pos((a + b) / 2), y + h * 0.5, d, L * (b - a), h, 0.054, c)
    }
    const label = (s, u, y, w, h, d = 0.21) =>
      stencil(q, s, w, h, (a, b) => [pos(u) - a - 0.051 * b, y + b, d], 0xe2ded1)
    strip(0, 1, 0.094, h - 0.106, 0xc2b596, 0.027)
    strip(0, 1, 0.105, 0.573, 0x877562, 0.065)
    strip(0, 1, h - 0.077, 0.095, 0x988571, 0.078)
    if (east) {
      strip(0.02, 1, h - 0.586, 0.517, 0xb57858, 0.072)
      for (let k = 0; k < 5; k++) strip(0.02, 1, h - 0.577 + 0.106 * k, 0.014, 0xa08f7d, 0.106)
      strip(0.15, 1, 0.129, 2.874, paint)
      strip(0, 0.144, 0.751, 1.917, 0x296697)
      label('LPZ', 0.072, 1.429, 0.989, 0.449)
      for (let i = 0; i < 4; i++) {
        const a = 0.179 + 0.204 * i
        strip(a, a + 0.153, 3.094, 1.064, 0x4a473f, 0.085)
        for (let j = 0; j < 4; j++)
          strip(a + 0.037 * j, a + 0.037 * j + 0.034, 3.495, 0.589, j % 2 ? 0x726a55 : 0x514e46, 0.124)
        for (let j = 0; j < 7; j++)
          strip(a + 0.025 * j, a + 0.025 * j + 0.0027, 3.073, 1.101, 0x393731, 0.161)
        strip(a, a + 0.153, 3.663, 0.039, 0x373431, 0.161)
      }
      for (const a of [0.443, 0.821]) tigo(q, pos(a), 1.891, 0.174, 0.651, true)
    } else {
      strip(0.013, 0.992, 0.561, 2.076, paint)
      if (!gate) {
        strip(0.512, 0.736, 2.933, 0.529, 0x494137, 0.103)
        strip(0.512, 0.736, 3.175, 0.029, 0x746051, 0.148)
        for (let j = 0; j < 7; j++)
          strip(0.512 + j * 0.037, 0.515 + j * 0.037, 2.921, 0.552, 0x766448, 0.15)
        label('VICTOR HUGO VASQUEZ', 0.446, 2.086, 6.418, 0.421)
        label('GOBERNADOR', 0.443, 1.241, 6.43, 0.709)
        label('2015', 0.781, 1.849, 1.275, 0.486)
        label('2020', 0.781, 1.168, 1.269, 0.481)
        label('MAS', 0.929, 1.627, 0.977, 0.452)
      } else {
        strip(0.196, 0.443, 0.101, 3.77, 0x322923, 0.216)
        for (const a of [0.193, 0.438]) strip(a - 0.021, a + 0.022, 0.107, 4.23, 0xb4a486, 0.294)
        for (const a of [0.226, 0.321]) {
          strip(a, a + 0.091, 0.182, 3.479, a < 0.3 ? 0x633a28 : 0x392c25, 0.261)
          for (const y of [0.201, 1.213, 2.525, 3.663]) strip(a, a + 0.091, y, 0.058, 0x271f1c, 0.304)
        }
        // Straps, hinges and the grille above the two weathered gate leaves.
        strip(0.216, 0.412, 3.751, 0.039, 0x423329, 0.334)
        for (const u of [0.233, 0.262, 0.291, 0.32, 0.349, 0.378, 0.407])
          strip(u, u + 0.0025, 3.69, 0.195, 0x45352a, 0.321)
        for (const u of [0.219, 0.392]) {
          for (const y of [0.389, 1.318, 2.618, 3.254]) {
            strip(u, u + 0.033, y, 0.072, 0x241e1a, 0.349)
            strip(u + 0.015, u + 0.019, y + 0.018, 0.034, 0x705d4c, 0.385)
          }
        }
        for (let i = 0; i < 178; i++) {
          const u = 0.237 + 0.161 * Math.sin(i * 33.21) ** 2,
            y = 0.307 + 2.852 * Math.cos(i * 3.231) ** 2
          strip(
            u,
            u + 0.007,
            y,
            0.031 + 0.117 * Math.sin(i * 32) ** 2,
            i % 3 ? 0x5b4031 : 0x80503a,
            0.355,
          )
        }
        label('MAS IPSP VIVIANA', 0.747, 2.942, 4.143, 0.324)
        label('MAS', 0.828, 1.722, 2.211, 0.634)
        label('LPZ', 0.101, 1.243, 1.325, 0.29)
      }
    }
    if (!east) {
      for (let k = 0; k < 121; k++) {
        const p = (i, b) => [
          pos(0.014 + 0.00805 * i),
          2.61 - 0.137 * Math.sin(i * 0.052) + 0.027 * Math.sin(i * 24.1) + b,
          0.169,
        ]
        q(p(k, 0), p(k + 1, 0), p(k + 1, 0.195), p(k, 0.195), 0xc2b596)
        const x = 0.019 + 0.957 * Math.sin(24.27 * k) ** 2
        const y = 3.64 + 0.39 * Math.cos(13.23 * k)
        strip(x, x + 0.0025, y, 0.093 + 0.069 * Math.sin(k), 0xa49072, 0.137)
      }
      for (const u of [0.082, 0.268, 0.416, 0.732, 0.845]) {
        let x = pos(u)
        for (let k = 0; k < 11; k++) {
          const y = 4.202 - k * 0.108,
            xx = x + 0.032 + 0.049 * Math.cos(k * 8.31 + u * 97)
          q(
            [x, y, 0.189],
            [x + 0.013, y, 0.189],
            [xx + 0.011, y - 0.109, 0.189],
            [xx, y - 0.109, 0.189],
            0x6e6050,
          )
          x = xx
        }
      }
    }
    for (let j = 0; j < (gate ? 533 : 278); j++) {
      const u = 0.492 + 0.486 * Math.sin(j * 15.374)
      const y = 0.84 + 1.14 * (0.5 + 0.5 * Math.sin(j * 39.926)) ** 2 + 0.376 * Math.sin(u * 47.131)
      const exposed = gate && u > 0.224 && u < 0.42
      const d = exposed ? 0.341 : 0.234
      const r = (0.009 + (j % 11) * 0.005) * (gate ? 1.69 : 1)
      const x = pos(u)
      q(
        [x - r, y, d],
        [x + 0.43 * r, y - 0.29 * r, d],
        [x + r, y + 0.89 * r, d],
        [x - 0.12 * r, y + 1.16 * r, d],
        exposed ? (j % 2 ? 0x714731 : 0x866044) : j % 3 ? 0xa89578 : 0xc2a485,
      )
    }
    return
  }
  if (p.painted === 'terracing') {
    box(0, h / 2, 0.071, L, h, 0.21, 0xe7e2d9)
    box(0, h, 0.121, L, 0.146, 0.43, 0xd4cbbb)
    for (let k = 0; k < Math.floor(h / 0.283); k++) {
      box(0, 0.168 + k * 0.283, 0.182, L, 0.014, 0.012, 0xc6c1b8)
      for (let i = 0; i < 18; i++)
        box((i / 18 - 0.5 + (k % 2) / 36) * L, 0.312 + k * 0.283, 0.186, 0.017, 0.268, 0.018, 0xbeb8af)
    }
    for (const v of [0.15, 0.5, 0.85]) box((v - 0.5) * L, 0.493, 0.202, 0.114, 0.164, 0.026, 0x504742)
    return
  }
  if (p.painted === 'cement') {
    box(0, h * 0.5, 0.077, L, h, 0.187, 0x254374)
    for (const s of [-1, 1]) {
      const a = s * L * 0.256
      box(a, 1.32, 0.176, L * 0.257, 2.52, 0.128, s === 1 ? 0x6a423c : 0x655e51)
      stencil(q, 'EMISA', L * 0.261, 0.52, (x, y) => [a - x, 3.427 + y, 0.194], cream)
      for (let k = 0; k < 9; k++) box(a + (k - 4) * L * 0.029, 1.32, 0.256, 0.024, 2.52, 0.034, 0x3a322d)
    }
    for (const s of [-1, 1]) box(s * L * 0.341, h + 0.711, -0.27, 0.121, 1.67, 0.124, 0x524838)
    box(0, h + 2.016, -0.158, L, 3.941, 0.132, 0x9fb4c3)
    box(0, h + 1.211, -0.053, L, 1.715, 0.08, 0x325e81)
    stencil(q, 'EMISA', L * 0.4, 0.804, (x, y) => [-x, h + 1.25 + y, 0.016], cream)
    return
  }
  box(0, h * 0.501, 0.028, L, h, 0.111, ad ? blue : 0xc5b799)
  box(0, 0.278, 0.071, L, 0.478, 0.125, ad ? 0x192d67 : 0x96876b)
  box(0, h - 0.11, 0.095, L, 0.171, 0.213, ad ? 0x323966 : 0x999077)
  const n = house ? 4 : 2
  for (let j = 0; j < n; j++) {
    const a = L * (house ? 0.246 - 0.209 * j : (j + 0.5) / n - 0.5),
      y = house ? 3.465 : 2.47
    tigo(q, house ? L * [0.249, 0.039, -0.174, -0.435][j] : a, y, 0.104, house ? 0.759 : 0.921, j !== 3)
    if (house)
      for (const b of [1.951, 4.984]) {
        box(a, b, 0.106, 1.741, 1.327, 0.042, b < 3 ? 0x343339 : 0x645549)
        for (const k of [-1, 1]) box(a + k * 0.946, b, 0.151, 0.096, 1.412, 0.097, 0x622c24)
        for (let j = -1; j <= 1; j++) {
          const x = a + j * 0.562
          box(x, b, 0.143, 0.531, 1.279, 0.019, b < 3 ? 0x343134 : 0x6e6b66)
          for (let k = 0; k < 5; k++)
            box(x - 0.217 + k * 0.108, b, 0.159, 0.055, 1.217, 0.017, b < 3 ? 0x3f3936 : 0x89837e)
          box(x + 0.281, b, 0.181, 0.044, 1.315, 0.043, 0x632d25)
        }
        if (b < 3)
          for (let k = -4; k <= 4; k++) box(a + 0.184 * k, b, 0.191, 0.029, 1.338, 0.046, 0x191518)
        const count = b < 3 ? 4 : 1
        for (let k = -count; k <= count; k++)
          box(
            a,
            b + (b < 3 ? 0.135 : 0.341) * k,
            0.202,
            1.746,
            0.035,
            0.045,
            b < 3 ? 0x1c181b : 0x683028,
          )
        box(a, b - 0.723, 0.156, 1.965, 0.136, 0.241, cream)
      }
  }
  if (house) {
    // Circular opening and raised tank room at the south end of the blue house.
    const a = L * 0.421
    box(a, h + 0.444, -1.13, L * 0.153, 1.061, 2.337, blue)
    box(a, h + 1.01, -1.13, L * 0.157, 0.116, 2.48, cream)
    for (let i = 0; i < 24; i++) {
      const ring = (k, r, d) => [
        a + r * Math.cos((k * Math.PI) / 12),
        5.622 + r * Math.sin((k * Math.PI) / 12),
        d,
      ]
      q(
        ring(i, 0, 0.172),
        ring(i, 0.257, 0.172),
        ring(i + 1, 0.257, 0.172),
        ring(i + 1, 0.0001, 0.172),
        0x353130,
      )
      q(
        ring(i, 0.257, 0.224),
        ring(i, 0.331, 0.224),
        ring(i + 1, 0.331, 0.224),
        ring(i + 1, 0.257, 0.224),
        cream,
      )
    }
    // Black rooftop water tank with ribbed sides and inlet.
    for (let j = 0; j < 16; j++) {
      const pt = (i, b, r) => [
        a + r * Math.cos((i * PI2) / 16),
        h + 1.064 + b,
        -0.648 + r * Math.sin((i * PI2) / 16),
      ]
      for (const [y, H, r] of [
        [0, 0.987, 0.537],
        [0.987, 0.142, 0.472],
        [1.129, 0.063, 0.319],
      ]) {
        q(pt(j, y, r), pt(j + 1, y, r), pt(j + 1, y + H, r), pt(j, y + H, r), 0x303033)
        q(pt(j, y + H, r), pt(j + 1, y + H, r), pt(j + 1, y + H, 0.001), pt(j, y + H, 0.001), 0x444343)
      }
      for (let k = 0; k < 5; k++) {
        const y = 0.126 + 0.189 * k
        q(
          pt(j, y, 0.551),
          pt(j + 1, y, 0.551),
          pt(j + 1, y + 0.034, 0.551),
          pt(j, y + 0.034, 0.551),
          0x434548,
        )
      }
    }
    box(0, 0.318, 0.139, L, 0.411, 0.039, 0xada69d)
    box(0, 0.932, 0.151, L, 0.809, 0.032, blue)
    for (let j = 0; j < 3; j++) box(0, 0.529 + 0.405 * j, 0.182, L, 0.033, 0.022, cream)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 24; k++)
        box(((k - 11.5 + j * 0.5) * L) / 24, 0.731 + j * 0.405, 0.183, 0.032, 0.411, 0.021, cream)
    box(a, 1.441, 0.215, 1.158, 2.643, 0.064, cream)
    box(a, 1.441, 0.263, 1.071, 2.612, 0.082, 0x45322a)
    box(a, 3.023, 0.227, 1.467, 0.089, 0.43, cream)
    for (let j = 0; j < 5; j++) box(a, 0.537 + j * 0.35, 0.312, 0.991, 0.028, 0.027, 0x30221d)
    box(a - 0.399, 1.154, 0.349, 0.094, 0.066, 0.109, 0xbbaa85)
    for (let k = 0; k < 282; k++) {
      const u = 0.494 + 0.479 * Math.sin(k * 23.681),
        y = 0.548 + 5.732 * Math.cos(k * 2.389) ** 2
      if (u < 0.126 && y < 3.171) continue
      const x = L * (0.5 - u),
        r = 0.019 + 0.012 * (k % 5)
      q(
        [x - r, y, 0.095],
        [x + 0.64 * r, y - 0.391 * r, 0.095],
        [x + r, y + 0.607 * r, 0.095],
        [x - 0.06 * r, y + 1.1 * r, 0.095],
        k % 3 ? 0x847975 : 0x7f7473,
      )
    }
  }
  for (let j = 0; j < 95; j++) {
    const x = Math.sin(j * 3.593) * L * 0.484,
      y = 0.512 + 0.656 * Math.cos(j * 23.19) ** 2
    q(
      [x, y, 0.091],
      [x + 0.048, y, 0.091],
      [x + 0.084, y + 0.041, 0.091],
      [x + 0.017, y + 0.082, 0.091],
      j % 3 ? 0x6d6e80 : 0xa99c89,
    )
  }
}
export function tigo(q, x, y, d, k, circle) {
  const p = (a, b) => [x - a * k, y + b * k, d]
  const line = (a, b, u, v, t = 0.148, col = 0xf5efdf) => {
    const l = Math.hypot(u - a, v - b),
      s = ((v - b) * t * 0.5) / l,
      c = ((a - u) * t * 0.5) / l
    q(p(a - s, b - c), p(a + s, b + c), p(u + s, v + c), p(u - s, v - c), col)
  }
  const arc = (a, b, r, start, end, width, n = 18) => {
    for (let j = 0; j < n; j++) {
      const t = start + ((end - start) * j) / n,
        u = start + ((end - start) * (j + 1)) / n
      line(a + r * Math.cos(t), b + r * Math.sin(t), a + r * Math.cos(u), b + r * Math.sin(u), width)
    }
  }
  line(-1.129, 0.502, -1.129, -0.25)
  line(-1.129, -0.245, -0.893, -0.245)
  line(-1.286, 0.228, -0.906, 0.228)
  line(-0.649, 0.249, -0.649, -0.313)
  line(-0.649, 0.428, -0.649, 0.557, 0.174)
  arc(-0.016, 0.012, 0.294, 0, PI2, 0.142)
  line(0.273, 0, 0.273, -0.362)
  arc(-0.006, -0.343, 0.278, -2.516, 0, 0.122)
  arc(0.966, 0.013, 0.31, 0, PI2, 0.141)
  arc(0.774, 0.036, 0.571, 0.41, 1.983, 0.093)
  if (circle) {
    arc(0, 0, 1.53, -3.114, 3.073, 0.025, 36)
    for (let j = 0; j < 3; j++)
      line(
        -1.595 - 0.222 * j,
        0.154 + j * 0.156,
        -1.595 - 0.222 * j,
        -0.33 + j * 0.256,
        0.296 - j * 0.05,
        [0xf5b634, 0x75a13d, 0xc43d37][j],
      )
  }
}

function chapelRelief(w, box, q) {
  const L = w.width,
    stone = 0xdfdacf
  box(0, 4.342, 0.089, L, 8.634, 0.226, 0xebe8e0)
  box(0, 8.615, 0.182, L, 0.194, 0.431, stone)
  box(0, 8.381, 0.189, L, 0.081, 0.318, 0x918980)
  for (const s of [-1, 1]) {
    const a = s * L * 0.311
    box(a, 2.832, 0.21, 1.13, 0.71, 0.066, 0x534e49)
    for (let j = 0; j < 5; j++) box(a + (j - 2) * 0.199, 2.83, 0.267, 0.034, 0.72, 0.051, 0x302a2a)
    for (let j = 0; j < 4; j++) box(a, 2.53 + j * 0.196, 0.267, 1.11, 0.026, 0.041, 0x302a2a)
    for (let j = 0; j < 20; j++) {
      const v = (u, r, d) => [
        a + r * Math.cos((u * Math.PI) / 10),
        6.227 + r * Math.sin((u * Math.PI) / 10),
        d,
      ]
      q(v(j, 0, 0.211), v(j, 0.492, 0.211), v(j + 1, 0.492, 0.211), v(j + 1, 0.001, 0.211), 0x352e29)
      q(v(j, 0.492, 0.315), v(j, 0.607, 0.315), v(j + 1, 0.607, 0.315), v(j + 1, 0.492, 0.315), stone)
      q(v(j, 0.492, 0.207), v(j, 0.492, 0.315), v(j + 1, 0.492, 0.315), v(j + 1, 0.492, 0.207), 0x998d80)
    }
  }
  for (let j = 0; j < 20; j++) {
    const v = (u, r, d) => [r * Math.cos((u * Math.PI) / 20), 3.41 + r * Math.sin((u * Math.PI) / 20), d]
    q(v(j, 0, 0.224), v(j, 0.852, 0.224), v(j + 1, 0.852, 0.224), v(j + 1, 0.001, 0.224), 0x4b3026)
    q(v(j, 0.852, 0.353), v(j, 1.047, 0.353), v(j + 1, 1.047, 0.353), v(j + 1, 0.852, 0.353), stone)
  }
  box(0, 1.736, 0.211, 1.69, 3.36, 0.061, 0x4c2c1d)
  for (const s of [-1, 1]) {
    box(s * 0.947, 1.717, 0.25, 0.196, 3.401, 0.215, stone)
    for (let j = 0; j < 3; j++) box(s * 0.417, 0.635 + j * 1.106, 0.262, 0.724, 0.941, 0.069, 0x62392a)
  }
}
