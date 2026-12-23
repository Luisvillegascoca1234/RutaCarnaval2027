// Calle Bolívar, between Pagador and La Plata. Basements and
// shopwindows face the street at a common human scale. Each shop keeps its
// own height, fascia and interior; signed coordinates identify the frontage.
import { createSanFranciscoArt } from './sanFranciscoArt'
import { velasco } from './bolivarVelasco'
import * as T from 'three'
import { isCoarse, isPhone, lazyCanvasTexture } from './gpuMemory'
import city from './startBlocks'
import { originalRing } from './lineaMunicipal'
import { nearest, sample, random } from './path'
import { splitFrontage } from './frontage'
import { windowGlass } from './glass'
import { bolivarSigns, signFrames } from './bolivarRotulos'

const white = 0xeee9db,
  iron = 0x393334,
  black = 0x282326,
  ash = 0x91887b,
  red = 0xbc2934,
  navy = 0x24396d,
  blue = 0x1c68a2,
  sky = 0x387da4,
  leaf = 0x8faa43,
  cream = 0xe9d8bd,
  teal = 0x2b7669,
  stone = 0xa19b8d,
  wood = 0x714034,
  umber = 0x6f533c,
  brass = 0xb58546
// Left-to-right as seen from the carriageway. First field is the share of
// the full parcel. The short codes describe the merchandise or type of gate.
const plots = [
  [1710, 0xede4cf, [0.32, '', 'wood', 0xac5d39], [0.68, '', 'desk', white]],
  [1717, 0xd45264, [0.36, '', 'gate', 0xbc3c4d], [0.64, 'HUARI', 'snacks', red]],
  [
    1725,
    0xeee9e2,
    [0.28, 'SAMSUNG', 'phone', navy],
    [0.26, '', 'desk', 0x79a7bb],
    [0.46, ' ', 'phone', 0x343664],
  ],
  [
    1738,
    0xeae8df,
    [0.45, 'Tip Top', 'diner', 0xe4bea8],
    [0.21, '', 'tops', 0x367a87],
    [0.34, 'FUJI COLOR', 'photo', 0x2e8550],
  ],
  [
    1752,
    0xd9d5cb,
    [0.29, '', 'shut', 0x776159],
    [0.38, ' ', 'lobby', white],
    [0.33, 'Zona Casual', 'tops', 0x932546],
  ],
  [
    1763,
    0x969d95,
    [0.25, '', 'wood', 0x66605c],
    [0.28, '', 'half', 0x958479],
    [0.22, '', 'desk', sky],
    [0.25, '', 'half', 0xa39589],
  ],
  [
    1772,
    white,
    [0.39, 'Punto tigo', 'phone', blue],
    [0.3, '', 'desk', 0xe3e2d7],
    [0.31, 'ROMAN JEANS', 'tops', navy],
  ],
  [1780, 0xe4dfd2, [0.59, 'Silvia', 'tops', red], [0.41, '', 'shut', 0x9f8678]],
  [
    1787,
    0xc7948b,
    [0.25, 'VIVA', 'phone', leaf],
    [0.49, 'REGAL', 'lobby', 0x774836],
    [0.26, '', 'window', 0x785043],
  ],
  [
    1796,
    0xd5d0bf,
    [0.24, '', 'metal', 0x767875],
    [0.4, '', 'racks', 0xb1ab9d],
    [0.36, '', 'tops', 0x504845],
  ],
  [
    1808,
    0xe7e3d8,
    [0.35, '', 'racks', ash],
    [0.26, '', 'half', 0x625a52],
    [0.39, 'ROCK MANIA', 'tops', 0x252528],
  ],
  [
    1814,
    0xe0dfd3,
    [0.25, '', 'metal', 0x69766b],
    [0.18, '', 'arch', 0x70685d],
    [0.28, '', 'shut', ash],
    [0.29, 'VIVA', 'phone', leaf],
  ],
  [
    1824,
    0xd9d3b9,
    [0.26, '', 'wood', 0x59463b],
    [0.42, '', 'shut', 0x968763],
    [0.32, '', 'phone', navy],
  ],
  [
    1829,
    0xe3decc,
    [0.29, 'Punto tigo', 'phone', navy],
    [0.36, 'entel', 'phone', white],
    [0.35, '', 'shut', 0x95564e],
  ],
  [
    1842,
    0xe0dcce,
    [0.18, '', 'shut', 0x928d7f],
    [0.19, '', 'desk', 0x787366],
    [0.63, 'Punto tigo    ACHO CEL', 'phone', blue],
  ],
  [
    1856,
    0xd6c6ae,
    [0.31, '', 'redDoor', red],
    [0.35, 'entel', 'phone', white],
    [0.34, 'Polar', 'wood', 0x9b907e],
  ],
  [1867, 0xd3c5af, [0.79, 'Los Andes ProCredit', 'desk', white], [0.21, '', 'gate', 0xb6b5af]],
  [
    1873,
    0x925a4b,
    [0.32, '', 'shut', 0x8b8276],
    [0.38, 'GALERÍA IRMA', 'lobby', 0x764340],
    [0.3, 'HILDA    tigo', 'phone', navy],
  ],
  [-1714, 0xbb9d7e, [0.62, 'SAN JORGE', 'pharmacy', white], [0.38, '', 'wood', wood]],
  [-1719, 0xb49b7a, [0.78, 'VIVA', 'phone', leaf], [0.22, '', 'wood', wood]],
  [-1727, 0xb89878, [0.61, 'XCLUSIVO', 'tops', 0x333338], [0.39, '', 'shoes', 0x396c73]],
  [
    -1738,
    0xceae97,
    [0.42, '', 'tops', 0x548674],
    [0.41, ' ', 'shoes', 0x38517c],
    [0.17, '', 'wood', 0x916b53],
  ],
  [
    -1752,
    0xccaa8d,
    [0.173, '', 'lobby', 0x742e29],
    [0.181, '', 'window', 0xbdafa1],
    [0.108, '', 'wood', 0x6d332b],
    [0.353, ' ', 'mannequins', 0x5899a6],
    [0.185, '', 'wood', 0xa67552],
  ],
  [
    -1768,
    0xb9957a,
    [0.37, '', 'lobby', 0x866d55],
    [0.39, 'NUEVA CEL    tigo', 'half', 0x35467f],
    [0.24, 'GREYMAR CELL', 'phone', 0x374783],
  ],
  [
    -1779,
    0xc3aa95,
    [0.28, ' ', 'tops', 0x764546],
    [0.49, '', 'desk', 0xb7a18d],
    [0.23, '', 'wood', wood],
  ],
  [-1787, 0xc2b8a9, [0.62, 'PUNTO IDEAL', 'desk', 0xe4dbce], [0.38, '', 'phone', 0xb0ae9f]],
  [-1794, 0xe2c8a2, [1, ' ', 'window', 0x58a6a0]],
  [-1800, 0xe0c5a6, [0.62, '', 'mannequins', 0xcebaa8], [0.38, '', 'shut', 0xad9d83]],
  [-1808, 0xebe1cd, [1, ' ', 'shoes', 0xece6da]],
  [
    -1812,
    0xe7dcc4,
    [0.25, '', 'metal', 0x8b735e],
    [0.37, '', 'shoes', 0xeae3d8],
    [0.38, 'Bata', 'window', 0xe9e3d7],
  ],
  [
    -1823,
    0xe2a54a,
    [0.28, '', 'window', 0xcf8836],
    [0.34, '', 'shut', 0xc68a3f],
    [0.38, '', 'wood', wood],
  ],
  [
    -1829,
    0xe2a24b,
    [0.388, '', 'window', 0xdea657],
    [0.301, '', 'phone', 0xd99c4f],
    [0.311, '', 'mannequins', 0xe6d8a3],
  ],
  [
    -1843,
    0xd1aa73,
    [0.28, '', 'wood', wood],
    [0.27, ' ', 'wood', 0xe2d5c0],
    [0.25, '', 'tops', 0xc4a172],
    [0.2, '', 'tops', 0x8f3d31],
  ],
  [-1879, 0xcab99e, [0.29, '', 'wood', 0xae876d], [0.71, 'SONY', 'photo', black]],
  [-1887, 0xd0c6a9, [0.42, 'VIVA', 'half', 0xaab343], [0.58, 'SAN MIGUEL', 'pharmacy', white]],

  [
    1896,
    0xe0dfd9,
    [0.31, '', 'half', ash],
    [0.34, '', 'half', ash],
    [0.35, 'ATHLETIC', 'shoes', 0xee792a],
  ],
  [
    1901,
    0xe0dfd9,
    [0.22, 'ATHLETIC', 'shoes', 0xee792a],
    [0.28, '', 'half', ash],
    [0.24, '', 'wood', wood],
    [0.26, 'ÓPTICA', 'photo', red],
  ],
  [
    -1896,
    0xe1ddd0,
    [0.33, 'tigo', 'phone', navy],
    [0.46, 'Óptica Nueva Visión', 'photo', 0xe7ad98],
    [0.21, '', 'window', white],
  ],
  [-1899, 0xe1ddd0, [0.4, '', 'wood', wood], [0.29, '', 'shut', ash], [0.31, 'tigo', 'phone', navy]],
  [
    1917,
    cream,
    [0.27, '', 'shut', ash],
    [0.27, '', 'window', white],
    [0.23, 'VIVA', 'phone', leaf],
    [0.23, '', 'lobby', ash],
  ],
  [
    1922,
    cream,
    [0.19, '', 'window', ash],
    [0.32, 'VIVA', 'phone', leaf],
    [0.25, 'Punto tigo', 'phone', navy],
    [0.24, 'FOTOCOPIAS', 'desk', blue],
  ],
  [
    -1915,
    0xd2b482,
    [0.27, '', 'window', white],
    [0.24, '', 'photo', white],
    [0.24, '', 'window', white],
    [0.25, '', 'gate', ash],
  ],
  [
    -1922,
    0xd2b482,
    [0.29, '', 'shut', ash],
    [0.24, '', 'tops', ash],
    [0.29, 'VIVA', 'phone', leaf],
    [0.18, '', 'window', ash],
  ],
  [
    1934,
    0xdbd9cf,
    [0.23, '', 'shut', ash],
    [0.22, 'EDIFICIO PINTO', 'lobby', 0x554138],
    [0.29, 'Punto tigo', 'phone', navy],
    [0.26, '', 'racks', ash],
  ],
  [
    -1936,
    0xb5a88e,
    [0.2, '', 'half', ash],
    [0.3, 'Punto tigo   LA CATALANA', 'phone', navy],
    [0.23, 'VIVA', 'shut', leaf],
    [0.27, '', 'tops', ash],
  ],
  [
    1947,
    0xaca189,
    [0.18, '', 'shut', ash],
    [0.44, 'ATHLETIC', 'shoes', 0xe67e39],
    [0.38, '', 'racks', ash],
  ],
  [
    1959,
    0xc1b7a1,
    [0.22, '', 'window', ash],
    [0.31, '', 'lobby', ash],
    [0.21, '', 'tops', ash],
    [0.26, '', 'racks', ash],
  ],
  [
    1970,
    0xccbba6,
    [0.22, '', 'window', ash],
    [0.53, 'Monaco', 'shoes', white],
    [0.25, 'Punto tigo', 'phone', blue],
  ],
  [
    1985,
    0xc68a79,
    [0.21, '', 'racks', ash],
    [0.18, '', 'mannequins', ash],
    [0.29, 'FARMACIA', 'pharmacy', red],
    [0.15, '', 'pharmacy', red],
    [0.17, '', 'redDoor', wood],
  ],
  [
    1999,
    0xe5dfce,
    [0.32, 'Banco Ecofuturo', 'gate', 0x8bbc4b],
    [0.33, '', 'gate', ash],
    [0.35, '', 'wood', wood],
  ],
  [
    2004,
    0xe5dfce,
    [0.25, 'Banco Ecofuturo', 'wood', 0x8bbc4b],
    [0.26, '', 'gate', ash],
    [0.2, '', 'gate', ash],
    [0.29, '', 'window', ash],
  ],
  [
    -1999,
    0xd6a050,
    [0.32, '', 'wood', wood],
    [0.41, 'MODA CELULAR', 'phone', teal],
    [0.27, '', 'window', white],
  ],
  [-2003, 0xd6a050, [0.4, '', 'window', ash], [0.3, '', 'gate', wood], [0.3, '', 'wood', wood]],
]
const plans = new Map()
const wallKey = (w) => w.side * Math.round(w.m)
const lookup = new Map(plots.map((lot, i) => [lot[0], i]))
function locate(w) {
  if (w.m <= 1695 || w.m >= 2010 || w.dist > 12.01) return
  return lookup.get(wallKey(w))
}
const css = (c) => (typeof c === 'string' ? c : '#' + c.toString(16).padStart(6, '0'))
const garments = [
  0xc73d35, 0x8fa0b3, 0xaeb88d, 0xc59740, 0x704561, 0x243950, 0xaf7055, 0xe3d3b9, 0x3b736c, 0x33678f,
]
const inkMap = {
  'Óptica Nueva Visión': red,
  Monaco: red,
  'Banco Ecofuturo': 0x21467b,
  ATHLETIC: 0x133048,
  'GIO CELL': blue,

  VIVA: white,
  'SAN JORGE': teal,
  'SAN MIGUEL': red,
  'ESCENCIA SPA MÉDICO': 0x723642,
  'Abdías López': 0x325c56,
  Bata: 0xb22530,
  Polar: 0x227344,
  'Los Andes ProCredit': red,
  entel: blue,
  'Tip Top': teal,
  'Zona Infantil': red,
  'EDIFICIO BOLÍVAR': navy,
  'GALERÍA IRMA': 0xd4ac4d,
  'PUNTO IDEAL': black,
  LUX: 0x7d342d,
}
function elevation(c, id) {
  const [p, wall, ...shops] = plots[id],
    rand = random(47 * id + 15279)
  const overlays = []
  const pick = (a) => a[Math.floor(rand() * a.length)]
  function rect(x, y, w, h, col) {
    c.fillStyle = css(col)
    c.fillRect(x, y, w, h)
  }
  function label(a, x, y, w, h, col, font = 'bold') {
    c.fillStyle = css(col)
    c.font = font + ' ' + h + 'px Arial'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(a, x, y, w)
  }
  function fade(x, y, w, h, a, b) {
    const g = c.createLinearGradient(x, y, x, y + h)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    c.fillStyle = g
    c.fillRect(x, y, w, h)
  }
  function circle(x, y, r, k) {
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = css(k)
    c.fill()
  }
  function aging(x, y, w, h, n) {
    for (let k = 0; k < n; k++)
      rect(
        x + rand() * w,
        y + rand() * h,
        rand() * 6,
        rand() * 5,
        rand() > 0.5 ? '#fbefd82b' : '#44372a40',
      )
  }
  function rise(x, y, w, h, d, col) {
    rect(x, y, w, h, col)
    overlays.push([x, y, w, h, d, col])
    fade(x, y + h, w, h * 0.42, '#221710b2', '#22171000')
    rect(x, y, w, 0.89, '#ffeed385')
  }
  function pane(x, y, b, h, n, frame) {
    for (let j = 0; j < n; j++) {
      let u = x + (b * j) / n,
        span = b / n
      rect(u, y, span, h, '#9db7c020')
      rect(u, y + h * 0.7, span, h * 0.3, '#7897a027')
      c.fillStyle = '#e2f0f01c'
      c.beginPath()
      c.moveTo(u, y + h * 0.41)
      c.lineTo(u + span, y + h * 0.31)
      c.lineTo(u + span, y + h * 0.45)
      c.lineTo(u, y + h * 0.52)
      c.fill()
      rect(u, y, 1.76, h, frame)
    }
    rect(x, y + h * 0.196, b, 1.57, frame)
    rect(x, y + h * 0.947, b, 1.42, frame)
  }
  function inside(x, y, b, h, kind) {
    rect(x, y, b, h, 0x221d1a)
    fade(x, y, b * 0.165, h, '#876449bb', '#24161900')
    rect(x + 5, y + h * 0.93, b - 10, h * 0.07, 0x88705c)
    if (kind === 'wood' || kind === 'redDoor') {
      rect(x, y, b, h, kind === 'wood' ? wood : red)
      let span = b * 0.692
      rect(x + (b - span) / 2, y + 1, span, h - 4, 0x5f3526)
      for (let j = 0; j < 2; j++)
        for (let k = 0; k < 4; k++) {
          let a = x + (b - span) * 0.5 + j * span * 0.5,
            t = y + k * h * 0.25
          rect(a + 2, t + 3, span * 0.5 - 4, h * 0.25 - 5, pick([0x956344, 0x784530, 0x8a4f36]))
          rect(a + 3, t + 4, span * 0.5 - 7, 1, 0xb67d53)
        }
      circle(x + b * 0.54, y + h * 0.59, 1.67, brass)
      return
    }
    if (kind === 'shut' || kind === 'half' || kind === 'gate' || kind === 'metal') {
      const half = kind === 'half',
        gate = kind === 'gate'
      const color = half
        ? p === -1768
          ? navy
          : p === -1887
            ? leaf
            : 0xab9684
        : gate
          ? 0x823b32
          : p === 1896 || p === 1901
            ? 0xd3d1cb
            : 0x8a796f
      const n = half ? h * (p === 1896 || p === 1901 ? 0.23 : 0.6) : h
      rect(x, y, b, n, color)
      for (let t = 0; t < (gate ? b : n); t += 3.7) {
        if (gate) rect(x + t, y, 1, n, '#311f175c')
        else {
          rect(x, y + t, b, 1.36, '#291a174f')
          rect(x, y + t + 1.52, b, 0.82, '#fff2dc44')
        }
      }
      if (half)
        for (let j = 0; j < 9; j++) rect(x + rand() * (b - 9), y + n + 3, 8, h * 0.23, pick(garments))
      aging(x, y, b, n, 48)
      return
    }
    if (kind === 'lobby') {
      rect(x + 4, y + 3, b - 8, h * 0.775, 0x2e2420)
      rect(x + 10, y + 7, b - 20, h * 0.775, 0x191919)
      for (let i = 0; i < 5; i++) {
        rect(x + 5 + i * 3, y + h * 0.953 - i * h * 0.052, b - 10 - 6 * i, h * 0.053, 0x817368)
        rect(x + 5 + i * 3, y + h * 0.953 - i * h * 0.052, b - 10 - 6 * i, 1.43, 0xc0afa0)
      }
      rect(x + b * 0.3, y + 11, b * 0.4, 2.1, cream)
      return
    }
    const clothes = ['racks', 'tops', 'mannequins'].includes(kind)
    const shelves = ['snacks', 'pharmacy', 'photo', 'phone', 'shoes'].includes(kind)
    if (clothes) {
      let n = Math.max(3, Math.floor(b / 19))
      rect(x, y + 19, b, 2.41, 0x857166)
      for (let i = 0; i < n; i++) {
        let a = x + ((i + 0.5) * b) / n,
          s = (b / n) * 0.89,
          v = y + 18 + rand() * 10,
          c1 = pick(garments)
        if (kind === 'mannequins') {
          circle(a, v + 11, 5, 0xc99f7a)
          v += 17
          c1 = pick([0x242126, 0x343841, 0x45272c])
        }
        rect(a - s * 0.364, v + 31, s * 0.318, h * 0.284, pick([0x272734, 0x303848]))
        rect(a + s * 0.062, v + 31, s * 0.31, h * 0.283, pick([0x386379, black]))
        rect(a - s * 0.36, v, s * 0.72, 39, c1)
        rect(a - s * 0.5, v + 2, s, 14, c1)
        rect(a - 2, v, 5, 3, 0x998d77)
        rect(a - s * 0.311, v + 19, s * 0.627, 1.43, '#eee4ce55')
      }
    } else if (shelves) {
      const n = kind === 'phone' ? 5 : 4
      for (let k = 0; k < n; k++) {
        const v = y + h * (0.235 + (0.664 * (k + 1)) / n)
        rect(x, v, b, 2.21, 0x947959)
        for (let i = 0; i < b - 12; i += kind === 'shoes' ? 15 : 7.4) {
          let a = x + i + 4
          if (kind === 'shoes') {
            rect(a, v - 4, 12, 4, pick([0xb95a36, iron, 0x94634a, 0x9c8681]))
            rect(a + 7, v - 7, 5, 5, 0x63402d)
            rect(a, v - 1, 12, 1.23, white)
          } else {
            let ht = 7 + rand() * 8
            rect(
              a,
              v - ht,
              6.2,
              ht,
              pick(kind === 'pharmacy' ? [white, cream, 0x8ba7a6, 0xcc9a73] : garments),
            )
            rect(a, v - ht + 2, 4.7, 1.74, cream)
            if (kind === 'phone') rect(a + 1, v - ht + 1, 4, ht * 0.73, 0x261c21)
          }
        }
      }
    } else {
      rect(x + 3, y + h * 0.44, b - 6, h * 0.52, 0x735343)
      rect(x + 3, y + h * 0.43, b - 6, 2.56, 0xb6a494)
      for (let i = 0; i < 5; i++) rect(x + 7 + i * b * 0.176, y + h * 0.33, 6, 11, 0xbab7a6)
    }
    fade(x, y, b, h * 0.39, '#140d0be6', '#140f0a00')
    rect(x + b * 0.125, y + 7, b * 0.75, 1.72, '#ffefbfba')
    if (!['tops', 'racks'].includes(kind))
      pane(x, y, b, h, Math.max(2, Math.round(b / 54)), kind === 'shoes' ? 0x928479 : 0x514e48)
  }
  rect(0, 0, 512, 256, wall)
  rect(0, 229, 512, 27, 0x756957)
  let start = 0
  for (let [fraction, title, kind, tone] of shops) {
    const w = 512 * fraction,
      x = start
    start += w
    const left = x + w * 0.094,
      b = w * 0.812,
      top = 71 + rand() * 20
    const idle = !title
    const panelBase = idle ? wall : tone
    if (!idle && kind !== 'wood') rect(x + 2, 51, w - 4, 193, panelBase)
    if (kind === 'redDoor') rect(x, 0, w, 243, red)
    const n = Math.max(1, Math.round(b / (Math.abs(p) < 1895 ? 203 : 113)))
    for (let j = 0; j < n; j++) {
      const a = left + (j * b) / n,
        span = b / n
      inside(a, top, span - 3, 251 - top, kind)
      fade(a, top, span, 11, '#0b091799', '#0f080500')
      rise(a - 2, top - 2, 3.1, 251 - top, 0.156, idle ? stone : tone)
    }
    rect(left + b - 3, top, 5, 251 - top, iron)
    rise(left - 3, top - 6, b + 6, 4.1, 0.155, kind === 'wood' ? umber : iron)
    if (idle) {
      // Close the shared header over the templates of the underlying store.
      rise(x, 3, w, 64, 0.255, kind === 'redDoor' ? red : wall)
      if (kind === 'wood' || kind === 'shut') {
        rect(left, 44, b, 9, 0x463834)
        for (let j = 0; j < 10; j++) rect(left + (j * b) / 10, 44, 2, 9, wall)
      }
    }
    if (!idle) {
      const col = inkMap[title] || white
      rise(x + 0.7, 3, w - 1.4, 64, 0.279, panelBase)
      fade(x + 1, 3, w - 2, 63, '#fff9eb21', '#1a090c11')
      if (title === 'entel' || title === 'Polar') {
        if (title === 'entel') {
          circle(x + w * 0.501, 35, 26, 0x347daa)
          label('entel', x + w * 0.498, 36, 54, 22, white, 'italic bold')
          for (let i = 0; i < 2; i++) {
            const a = x + w * (i ? 0.815 : 0.184)
            circle(a, 34, 12, i ? red : blue)
            label(i ? 'móvil' : '@', a, 34, 20, 9, white)
          }
        } else label('Polar', x + w * 0.5, 32, w * 0.693, 36, 0x1d733f, 'italic bold')
      } else if (kind === 'pharmacy') {
        rect(x + w * 0.087, 18, 5, 27, teal)
        rect(x + w * 0.087 - 5, 28, 15, 6, teal)
        label(title, x + w * 0.579, 34, w * 0.731, 23, col)
      } else if (title === 'Bata') {
        label('Bata', x + w * 0.365, 34, w * 0.385, 49, red, 'italic bold')
        for (let i = 0; i < 16; i++) label('•', x + w * 0.631 + i * w * 0.019, 34, 6, 6, stone)
      } else {
        label(
          title,
          x + w / 2,
          35,
          w * 0.924,
          title === 'VIVA' ? 36 : 24,
          col,
          title === 'Tip Top' || title === 'Silvia' ? 'italic bold' : 'bold',
        )
      }
    }
    if (kind === 'phone' || kind === 'photo' || kind === 'pharmacy') {
      for (let side of [x + 2, x + w * 0.915]) {
        for (let i = 0; i < 6; i++) {
          let v = 82 + i * 24 + rand() * 4
          rect(side, v, w * 0.073, 19, pick([blue, 0xc6ded8, 0xcd4845, white]))
          rect(side + 1, v + 3, w * 0.066, 1.53, cream)
          rect(side + 1, v + 6, w * 0.046, 1.53, iron)
        }
      }
    }
  }
  aging(0, 0, 512, 251, 581)
  fade(0, 225, 512, 31, '#19130900', '#2817115b')
  plans.set(id, overlays)
}

const noopGrad = { addColorStop() {} }
const noopFn = () => {}
const noopCtx = new Proxy(
  {},
  {
    get(_, k) {
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => noopGrad
      return noopFn
    },
  },
)

export function createBolivarPaint(scene) {
  let built = false,
    disposeSigns = null,
    disposeSanFrancisco = null,
    mesh = null,
    geometry = null,
    texture = null,
    material = null

  function ensureBuilt() {
    if (built) return
    built = true
    const coarse = isCoarse()
    const size = isPhone() ? 768 : coarse ? 1024 : 2048
    const signs = bolivarSigns(scene, coarse)
    const sfArt = createSanFranciscoArt(scene, coarse)
    const columns = 6,
      rows = Math.ceil(plots.length / columns)
    for (let i = 0; i < plots.length; i++) {
      if (!plans.has(i)) elevation(noopCtx, i)
    }
    const positions = [],
      uv = [],
      indices = []
    for (const [kind, ...rings] of city.blocks) {
      if (!kind) continue
      for (const ring of rings) {
        const source = originalRing(ring)
        ring.forEach(([x, z], i) => {
          const next = (i + 1) % ring.length
          const [u2, v2] = ring[next],
            len = Math.hypot(u2 - x, v2 - z)
          if (
            len < 3 ||
            Math.min(x, u2) > -543 ||
            Math.max(x, u2) < -937 ||
            Math.max(z, v2) < 1230 ||
            Math.min(z, v2) > 1450
          )
            return
          const u = (u2 - x) / len,
            v = (v2 - z) / len
          let edges = splitFrontage(x, z, u, v, len)
          let origMid = null
          if (source !== ring && source[i] !== source[next]) {
            const [X0, Z0] = source[i],
              [A0, B0] = source[next]
            const D0 = Math.hypot(A0 - X0, B0 - Z0)
            if (D0 > 0.05) {
              const U0 = (A0 - X0) / D0,
                V0 = (B0 - Z0) / D0
              const old = splitFrontage(X0, Z0, U0, V0, D0)
              const offset = u * (X0 - x) + v * (Z0 - z)
              edges = old.map((q, k) => (k === 0 ? 0 : k === old.length - 1 ? len : q + offset))
              origMid = (j) => {
                const t = (old[j - 1] + old[j]) * 0.5
                return [X0 + t * U0, Z0 + t * V0]
              }
            }
          }
          for (let j = 1; j < edges.length; j++) {
            const mid = (edges[j - 1] + edges[j]) * 0.5,
              width = edges[j] - edges[j - 1],
              a = x + mid * u,
              b = z + mid * v
            const [refX, refZ] = origMid ? origMid(j) : [a, b]
            const { meter: m, dist } = nearest(refX, refZ)
            if (m < 1695 || m > 2010 || dist > 12.01) continue
            const s = sample(m)
            const side = (refX - s.x) * Math.cos(s.yaw) - (refZ - s.z) * Math.sin(s.yaw) >= 0 ? 1 : -1
            const key = wallKey({ m, side })
            const id = locate({ m, side, dist })
            signs.attach(key, a, b, u, v, width)
            sfArt.attach(key, a, b, u, v, width)
            if (id === undefined) continue
            function print(X, Y, W, H, D) {
              const k = positions.length / 3
              for (const [xx, yy] of [
                [X, Y + H],
                [X + W, Y + H],
                [X + W, Y],
                [X, Y],
              ]) {
                const t = (0.5 - xx / 512) * width
                positions.push(a + u * t + v * D, 3.423 - (yy / 256) * 3.307, b + v * t - u * D)
                uv.push(
                  ((id % columns) + (1.86 + xx * 0.9927) / 512) / columns,
                  1 - (Math.floor(id / columns) + (1.37 + yy * 0.9893) / 256) / rows,
                )
              }
              indices.push(k, k + 1, k + 2, k, k + 2, k + 3)
            }
            print(0, 0, 512, 256, 0.068)
            for (const [xx, yy, ww, hh, d] of plans.get(id)) print(xx, yy, ww, hh, d + 0.009)
          }
        })
      }
    }
    geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    texture = lazyCanvasTexture(
      () => {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = size
        const cx = canvas.getContext('2d'),
          cw = canvas.width / columns,
          ch = canvas.height / rows
        for (let i = 0; i < plots.length; i++) {
          cx.save()
          cx.translate((i % columns) * cw, Math.floor(i / columns) * ch)
          cx.scale(cw / 512, ch / 256)
          cx.beginPath()
          cx.rect(0, 0, 512, 256)
          cx.clip()
          elevation(cx, i)
          cx.restore()
        }
        return canvas
      },
      (tex) => {
        tex.colorSpace = T.SRGBColorSpace
        tex.anisotropy = 4
      },
    )
    material = new T.MeshLambertMaterial({ map: texture, side: T.DoubleSide })
    windowGlass(scene, material)
    mesh = new T.Mesh(geometry, material)
    mesh.receiveShadow = true
    mesh.name = 'Vitrinas de la calle Bolívar'
    scene.add(mesh)
    disposeSigns = signs.finish()
    disposeSanFrancisco = sfArt.finish()
  }

  return {
    update(x, z) {
      const dx = Math.max(0, -937 - x, x + 543)
      const dz = Math.max(0, 1230 - z, z - 1450)
      if (Math.hypot(dx, dz) < 360) ensureBuilt()
    },
    dispose() {
      if (!built) return
      disposeSigns()
      disposeSanFrancisco()
      scene.remove(mesh)
      geometry.dispose()
      texture.dispose()
      material.dispose()
    },
  }
}

export function bolivarStudy(w, p, box, q, stencil, shopSign) {
  const id = locate(w)
  if (id === undefined || !p.elevation) return false
  const [m, wall, ...shops] = plots[id],
    W = w.width,
    H = p.h,
    L = W / 2,
    X = (t) => W * (0.5 - t)
  if (!plans.has(id)) elevation(document.createElement('canvas').getContext('2d'), id)
  for (const [x, y, b, h, d, c] of plans.get(id)) {
    box(
      X((x + b * 0.5) / 512),
      3.423 - ((y + h * 0.5) / 256) * 3.307,
      d / 2,
      (b * W) / 512,
      (h * 3.307) / 256,
      d,
      c,
    )
  }
  box(0, 3.435, 0.089, W, 0.102, 0.356, p.trim)
  return true
}
// Bundles run parallel to the cornice, with separate drops into the old
// housings. Curves share endpoints at the boundary of each property.
export function calleBolivar(w, p, box, q, stencil, shopSign) {
  if (w.m <= 1695 || w.m >= 2010 || w.dist > 12) return
  const gray = 0x897d72,
    W = w.width,
    S = W / 2,
    m = wallKey(w),
    H = p.h,
    X = (t) => W * (0.5 - t),
    rand = random(w.seed + 97131)
  const c = p.color,
    trim = p.trim || white
  function surface(x, y, d, b, h, color) {
    q([x - b / 2, y, d], [x + b / 2, y, d], [x + b / 2, y + h, d], [x - b / 2, y + h, d], color)
  }
  function lead(from, to, r = 0.02, tint = 0x313034) {
    const dy = Math.abs(from[1] - to[1]),
      dx = Math.abs(from[0] - to[0])
    const u = dx > dy ? 0 : r,
      v = dx > dy ? r : 0
    q(from, to, [to[0] + u, to[1] + v, to[2]], [from[0] + u, from[1] + v, from[2]], tint)
    if (dx < 0.2) q(from, to, [to[0], to[1] + r, to[2] + r], [from[0], from[1] + r, from[2] + r], tint)
  }
  function banner(a, y, b, color, d = 1.05) {
    box(a, y, d, 0.047, 1.96, 0.04, iron)
    for (let k = 0; k < 3; k++) {
      const pos = (t, u) => [
        a + b * t,
        y - 0.17 * Math.sin(t * 6) - 0.25 * (k + u),
        d + Math.sin(t * 7) * 0.159,
      ]
      for (let j = 0; j < 6; j++)
        q(pos(j / 6, 0), pos((j + 1) / 6, 0), pos((j + 1) / 6, 1), pos(j / 6, 1), color[k])
    }
  }
  function awning(x, y, b, depth, color) {
    for (let j = 0; j < 15; j++) {
      const a = x + (b * (j - 7)) / 15
      box(a, y, 0.16 + depth * 0.5, b / 14.86, 0.041, depth, color, 0.179)
      box(a, y - depth * 0.09 - 0.084, 0.136 + depth, b / 14.83, 0.17, 0.033, j % 3 ? color : 0x466781)
    }
    for (let s of [-1, 1])
      box(x + s * b * 0.45, y - 0.235, 0.162 + depth * 0.46, 0.028, 0.034, depth * 0.96, iron, -0.393)
  }
  function sign(a, y, width, h, title, tint, ink, z = 0.471) {
    box(a, y, z * 0.51, width, h, z, tint)
    stencil(q, title, width * 0.886, h * 0.479, (u, v) => [a - u, y + v, z * 1.012], ink)
  }
  function tallSign(a, b, word, paper, ink) {
    const height = word.length * 0.341 + 0.287
    box(a, b + height * 0.5, 0.877, 0.159, height, 0.702, paper)
    for (let y of [b, b + height]) box(a, y, 0.606, 0.166, 0.06, 1.248, 0x60524a)
    for (let side of [-1, 1])
      for (let i = 0; i < word.length; i++)
        stencil(
          q,
          word[i],
          0.352,
          0.272,
          (u, v) => [a + side * 0.085, b + height - 0.291 - i * 0.339 + v, 0.877 + side * u],
          ink,
        )
  }
  if (w.m > 1895) velasco(w, p, box, q, stencil, shopSign, { banner, tallSign, sign, awning, lead })
  const row = lookup.get(m)
  signFrames(m, W, box)
  if (row !== undefined) {
    const [, wall, ...shops] = plots[row]
    let end = 0
    for (const [f, name, k, color] of shops) {
      const a = X(end + f * 0.5),
        b = W * f * 0.826,
        gate = k === 'gate' || k === 'wood' || k === 'redDoor' || k === 'shut'
      end += f
      for (let s of [-1, 1]) {
        box(a + s * b * 0.49, 1.236, 0.11, 0.048, 2.27, 0.131, gate ? umber : stone)
        box(a + s * b * 0.484, 0.291, 0.132, 0.097, 0.342, 0.178, 0x7a7160)
      }
      if (name) box(a, 2.558, 0.198, W * f - 0.044, 0.068, 0.244, 0x786961)
      if (gate) {
        if (k === 'wood' || k === 'redDoor') {
          box(a, 1.098, 0.103, 0.022, 1.887, 0.067, wood)
          box(a + 0.081, 1.148, 0.13, 0.046, 0.128, 0.066, brass)
        }
        if (k === 'shut')
          for (let i = 0; i < 18; i++) surface(a, 0.143 + i * 0.116, 0.079, b * 0.923, 0.009, 0x493b36)
      } else {
        box(a, 0.161, 0.161, b, 0.134, 0.344, 0x867c72)
        if (
          k === 'pharmacy' ||
          ((k === 'desk' || k === 'phone' || k === 'photo') &&
            ![1752, -1719, -1787, 1763, 1772, -1779, 1842, 1856, 1867].includes(m))
        ) {
          const xp = a + b * 0.286
          box(xp, 1.045, 0.193, b * 0.292, 1.79, 0.27, 0x344a58)
          for (let i = 0; i < 5; i++) {
            box(xp, 0.27 + i * 0.32, 0.36, b * 0.311, 0.026, 0.202, 0xb3b4aa)
            for (let j = 0; j < 4; j++) {
              const x = xp + b * 0.065 * (j - 1.5)
              const hue = garments[Math.trunc(rand() * garments.length)]
              surface(
                x,
                0.291 + i * 0.32,
                0.39,
                b * 0.054,
                0.133 + rand() * 0.088,
                k === 'pharmacy' ? white : hue,
              )
              surface(x, 0.323 + i * 0.32, 0.399, b * 0.052, 0.053, k === 'phone' ? black : hue)
            }
          }
          for (let s of [-1, 1]) box(xp + b * 0.148 * s, 1.045, 0.386, 0.026, 1.782, 0.027, 0xa29a86)
        }
        if ((k === 'racks' || k === 'tops') && ![1738, 1796, 1808,-1843].includes(m)) {
          let a0 = a + b * 0.241
          const n = Math.min(6, Math.max(2, Math.round(b * 1.22)))
          box(a0, 2.15, 0.25, b * 0.421, 0.041, 0.065, iron)
          for (let j = 0; j < n; j++) {
            const x = a0 + (j / n - 0.417) * b * 0.395
            const col = garments[Math.floor(rand() * garments.length)],
              s = 0.136 + 0.043 * rand()
            surface(x, 1.432, 0.351, s * 1.231, 0.529, col)
            surface(x, 1.741, 0.346, s * 1.767, 0.208, col)
            surface(x, 1.56, 0.356, s * 1.08, 0.021, white)
            lead([x, 1.953, 0.348], [x + 0.015, 2.137, 0.264], 0.018)
            for (let t of [-1, 1]) box(x + t * 0.046, 1.017, 0.317, 0.079, 0.833, 0.055, 0x2b3a4b)
          }
        }
        if (k === 'shoes') {
          const x = a + b * 0.248
          for (let i = 0; i < 4; i++) {
            let y = 0.373 + i * 0.305
            box(x, y, 0.194, b * 0.292, 0.027, 0.246, 0xc6b99d)
            for (let j = 0; j < 5; j++) {
              const a = x + (j - 2) * b * 0.056,
                t = garments[Math.floor(rand() * garments.length)]
              box(a, y + 0.088, 0.206, 0.134, 0.131, 0.14, t)
              box(a, y + 0.057, 0.298, 0.136, 0.07, 0.172, t)
              box(a, y + 0.018, 0.254, 0.141, 0.026, 0.276, white)
            }
          }
        }
      }
    }
  }
  if (m === -1714) tallSign(X(0.82), 3.384, 'FARMACIA', white, navy)
  // Shrink-wrapped chairs, painted service logos and the folding grilles
  // at the entrances are prominent from the opposite sidewalk.
  function oval(x, y, d, rx, ry, color) {
    const pt = (i) => [x + rx * Math.cos((i * Math.PI) / 12), y + ry * Math.sin((i * Math.PI) / 12), d]
    for (let j = 0; j < 24; j += 2) q([x, y, d], pt(j), pt(j + 1), pt(j + 2), color)
  }
  function rosette(x, y, d, R) {
    for (let k = 0; k < 36; k++) {
      const pt = (i, r) => [
        x + R * Math.cos((i * Math.PI) / 18) * r,
        y + R * Math.sin((i * Math.PI) / 18) * r,
        d + 0.016 * (i % 2),
      ]
      for (const [a, b, c] of [
        [0.69, 1, k % 2 ? 0xb7282d : 0xec3841],
        [0.384, 0.69, k % 2 ? 0xf2cb55 : 0xd5a73d],
        [0, 0.384, k % 2 ? 0x39765b : 0x225a48],
      ])
        q(pt(k, a), pt(k, b), pt(k + 1, b), pt(k + 1, a), c)
    }
  }
  function foldingGrate(x, y, height, b, d, color) {
    for (let k = 0; k < 6; k++) {
      const a = x + (k * b) / 6
      box(a, y + height / 2, d, 0.018, height, 0.047, color)
      for (let j = 0; j < 3; j++) {
        const yy = y + height * (j / 3)
        lead([a, yy, d], [a + b / 6, yy + height / 3, d], 0.013, color)
        lead([a + b / 6, yy, d], [a, yy + height / 3, d], 0.013, color)
      }
    }
  }
  if (m === 1725 || m === 1856) {
    const phone = m === 1725
    const labels = ['MOVIL', '10', 'ENTEL', '4G', 'ANCHA']
    for (let j = 0; j < 5; j++) {
      const x = X((phone ? 0.424 : 0.221) + j * (phone ? 0.116 : 0.166))
      const y = (phone ? 6.277 : 4.022) + 0.202 * Math.cos(j * Math.PI)
      const r = j === 2 ? 0.782 : 0.498
      oval(x, y, 0.172, r + 0.023, 0.348, 0xb3abb1)
      oval(x, y, 0.185, r, 0.318, [0xbd4942, 0x3684ac, 0x3376a2, 0x473e40, 0xb87937][j])
      stencil(q, labels[j], r * 1.564, 0.211, (a, b) => [x - a, y + b, 0.212], white)
    }
    if (phone) {
      for (let j = 0; j < 9; j++) surface(X(0.163), 4.016 + j * 0.557, 0.111, W * 0.31, 0.023, 0x897e70)
      for (const [u, col] of [
        [0.556, 0x8bca67],
        [0.836, 0xc35b50],
      ]) {
        const x = X(u)
        for (let k = 0; k < 12; k++) {
          const y = 0.606 + k * 0.093
          box(x, y, 0.704, 0.462, 0.042, 0.456, col)
          for (const s of [-1, 1]) {
            box(x + s * 0.196, y - 0.21, 0.893, 0.046, 0.418, 0.068, col)
            box(x + s * 0.196, y + 0.19, 0.499, 0.044, 0.402, 0.062, col)
          }
          box(x, y + 0.361, 0.488, 0.43, 0.12, 0.064, col)
        }
      }
      surface(X(0.372), 0.313, 0.289, W * 0.181, 2.151, 0x242328)
      for (let k = 0; k < 6; k++) {
        const x = X(0.298) + 0.184 * k
        box(x, 0.937, 0.561, 0.126, 1.247, 0.137, 0x858077)
        for (let j = 0; j < 12; j++) {
          const y = 0.421 + 0.122 * j
          box(x, y, 0.658, 0.127, 0.033, 0.165, j % 3 ? 0x435571 : 0x333f63)
          box(x, y + 0.031, 0.702, 0.112, 0.023, 0.072, 0xd2c8af)
        }
      }
    } else {
      for (let k = 0; k < 9; k++) {
        const x = X(0.019 + 0.031 * k)
        box(x, 3.28, 0.353, W * 0.028, 0.218, 0.028, 0xe3e0ce)
        stencil(q, 'SI', W * 0.016, 0.106, (a, b) => [x - a, 3.27 + b, 0.38], 0x396175)
      }
      for (let j = 0; j < 6; j++) surface(X(0.156), 0.293 + j * 0.411, 0.126, W * 0.297, 0.024, 0x85272e)
      shopSign(box, q, X(0.684), 2.92, 1.08, 0.618, ['POLAR'], 0x24372c, 0x6ac389)
    }
  }
  if (m === -1719) {
    for (const [u, s] of [
      [0.044, 1],
      [0.731, -1],
    ]) {
      const x = X(u)
      box(x, 1.298, 0.223, 1.19, 2.291, 0.054, 0xe6e3d4)
      q(
        [x - 0.59 * s, 0.161, 0.265],
        [x + 0.59 * s, 0.161, 0.265],
        [x + 0.59 * s, 2.409, 0.265],
        [x - 0.59 * s, 0.473, 0.265],
        0xabc640,
      )
      if (s === 1) {
        oval(x, 1.294, 0.277, 0.349, 0.343, 0xf1eee8)
        oval(x, 1.294, 0.288, 0.297, 0.293, 0xa5be42)
      } else {
        stencil(q, 'VIVA', 0.932, 0.21, (a, b) => [x - a, 2.026 + b, 0.298], 0x799934)
      }
    }
    box(X(0.387), 2.32, 0.327, 2.274, 0.235, 0.195, 0xa0b339)
  }
  if (m === -1738) {
    const u = 0.215
    for (let k = 0; k < 5; k++) {
      const x = X(u) + k * 0.406
      box(x, 1.292, 0.221, 0.387, 2.228, 0.112, 0x354348)
      oval(x, 1.93, 0.307, 0.134, 0.176, 0xdec6b2)
      box(x, 1.491, 0.288, 0.342, 0.568, 0.191, [0x424451, 0x993b48, 0x942d3a, 0x675952, 0x518279][k])
      for (let s of [-1, 1]) box(x + s * 0.085, 0.781, 0.286, 0.15, 0.856, 0.152, 0x24314a)
    }
  }
  if (m === -1768) {
    shopSign(box, q, X(0.221), 3.561, 1.151, 0.627, ['INTERNET', 'FOTOCOPIAS'], 0xeee6d8, 0x952933)
    box(X(0.289), 1.331, 0.169, 1.388, 2.436, 0.121, 0xbca185)
    for (const u of [0.26, 0.316]) {
      const x = X(u)
      box(x, 1.338, 0.275, 0.437, 0.482, 0.144, iron)
      box(x, 1.342, 0.356, 0.413, 0.441, 0.034, 0xada997)
      oval(x, 1.342, 0.378, 0.138, 0.123, 0x575553)
      lead([x, 1.612, 0.23], [x + 0.177, 4.221, 0.286], 0.027, iron)
    }
    for (const x of [X(0.408), X(0.683)]) {
      box(x, 1.262, 0.236, 0.743, 2.199, 0.179, 0x273f86)
      oval(x, 1.483, 0.344, 0.315, 0.321, 0xf2eddc)
      oval(x, 1.483, 0.365, 0.296, 0.301, 0x20347b)
      stencil(q, 'TIGO', 0.474, 0.159, (a, b) => [x - a, 1.483 + b, 0.397], white)
    }
  }
  if (m === -1752) {
    const x=X(.087)
    // Dark entrance, cylindrical columns with brass bands and three
    // bullnose steps below the matching upper storeys of the arcade.
    box(x,1.632,.302,3.101,2.994,.151,0x5e2625)
    surface(x,.322,.391,2.39,2.38,0x231b19)
    for(const s of [-1,1]){
      for(const [lo,hi,r,col] of [
        [.128,.227,.248,0x907461],[.227,.81,.213,0x5e2924],[.81,2.683,.207,0xdecfba],
        [.81,.873,.222,0xb18d63],[1.817,1.91,.219,0xad7d52],[2.596,2.759,.247,0xd3bb9d]
      ]){
        const pt=(i,h)=>[x+s*1.315+r*Math.cos(i*Math.PI/8),h,.64+r*Math.sin(i*Math.PI/8)]
        for(let i=0;i<16;i++)q(pt(i,lo),pt(i+1,lo),pt(i+1,hi),pt(i,hi),col)
      }
      for(let j=0;j<6;j++)surface(x+s*(.963-.067*j),.54+.033*j,.412,.05,1.922-.09*j,j%2?0x6f503d:0x382526)
    }
    for(let j=0;j<3;j++){
      const h=.119+j*.132
      const pt=(i,y,d)=>[x+(1.116-.057*j)*Math.cos(Math.PI*i/18),y,.398+d*(.701-.172*j)*Math.sin(Math.PI*i/18)]
      for(let i=0;i<18;i++){
        q(pt(i,h,1),pt(i+1,h,1),pt(i+1,h+.132,1),pt(i,h+.132,1),0x795448)
        q(pt(i,h+.132,0),pt(i+1,h+.132,0),pt(i+1,h+.132,1),pt(i,h+.132,1),j===2?0x9e352b:0xac8c78)
      }
    }
    stencil(q,'350',.342,.141,(a,b)=>[x-a,2.498+b,.41],0xd3a873)
    const windowX=x-3.073
    box(windowX,1.493,.318,3.001,2.807,.075,0x4d5354)
    for(let i=0;i<4;i++){
      surface(windowX+.71*(i-1.5),.172,.379,.68,2.417,i%2?0x495050:0x393b39)
      surface(windowX+.71*(i-1.5),.173,.383,.68,.481,0x936343)
    }
    box(windowX,2.856,.427,3.151,.511,.283,0x644c40)
    for(let i=0;i<4;i++)box(x-1.479,2.741+i*.082,.731,6.178,.045,.083,0x433432)
    for(let i=0;i<25;i++){
      const a=x+1.436-i*.244
      lead([a,2.739,.776],[a+.174,2.991,.776],.019,0x92745b)
    }
    shopSign(box,q,x+1.53,4.095,1.509,.622,['ISRAEL'],0xe4d4a7,0x6a3d34)
    rosette(x,4.484,.941,.426)
    for(const [j,c] of [red,0xe1af35,0x387251].entries()){
      const a=x-.042+j*.05
      q([a,4.146,.945],[a+.05,4.146,.945],[a-.077,3.764,.959],[a-.126,3.806,.959],c)
    }
    // Burgundy wooden doors of the low building on the east.
    const door=X(.408)
    box(door,1.339,.235,1.851,2.429,.109,0x572726)
    surface(door,.163,.297,1.203,2.161,0x2e2621)
    for(const s of [-1,1])for(let j=0;j<4;j++){
      const a=door+s*.755
      box(a,.446+.508*j,.32,.327,.495,.107,0x7d3937)
      surface(a,.251+j*.508,.385,.252,.395,0x612c2b)
    }
    for(const s of [-1,1]){
      const a=windowX+s*.47
      box(a,1.404,.402,.027,.471,.051,0xb7a580)
    }
    for(const s of [-1,1]){
      const a=x-2.706+s*.282
      box(a,1.652,.791,.029,3.058,.031,iron)
      for(let i=0;i<7;i++){
        const y=.147+i*.398
        lead([a,y,.794],[a+.12,y+.198,.794],.017,iron)
        lead([a+.12,y+.198,.794],[a,y+.395,.794],.017,iron)
      }
    }
    box(x-2.668,1.493,.789,.778,1.291,.077,0x926a46)
    surface(x-2.668,.893,.839,.691,1.192,0xe9e3d5)
  }
  if (m === 1763) {
    for (let i = 0; i < 11; i++) surface(0, 0.421 + i * 0.245, 0.086, W, 0.011, 0x76776d)
    for (let k = 0; k < 21; k++) surface(X((k + 0.5) / 21), 0.326, 0.084, 0.013, 2.285, 0x74786b)
    for (let j = 0; j < 71; j++) {
      const x = X(0.209) + 0.252 * Math.sin(j * 29.1)
      surface(x, 0.781 + 0.918 * rand(), 0.217, 0.103, 0.146, rand() > 0.5 ? 0xd4d4ca : 0xe9debd)
      surface(x, 0.814 + 0.918 * rand(), 0.225, 0.091, 0.016, 0x726b5d)
    }
    for (const [u, b] of [
      [0.392, 0.21],
      [0.88, 0.203],
    ]) {
      const x = X(u)
      box(x, 0.827, 0.212, W * b, 0.125, 0.508, 0x766c61)
      box(x, 0.498, 0.146, W * b, 0.634, 0.163, 0x94978e)
      if (u < 0.5) box(x, 1.612, 0.151, W * b, 1.498, 0.087, 0x6b504e)
      else box(x, 1.258, 0.148, W * b, 0.74, 0.056, 0x353b38)
      for (let j = 0; j < 21; j++)
        surface(
          x,
          2.316 - j * (u < 0.5 ? 0.071 : 0.038),
          0.206,
          W * b,
          0.019,
          u < 0.5 ? 0x966f60 : 0xbcc5c3,
        )
    }
    for (const u of [0.574, 0.731]) foldingGrate(X(u), 0.184, 2.221, 0.155, 0.258, 0xbcb9ac)
    const a = X(0.636)
    box(a, 1.268, 0.215, 1.238, 2.115, 0.044, 0x1d2221)
    surface(a, 0.284, 0.249, 1.082, 0.827, 0x665b4b)
    for (let k = 0; k < 4; k++) {
      const x = a - 0.34 + 0.244 * k
      surface(x, 1.163, 0.268, 0.181, 0.281, 0x6b7a88)
      surface(x, 1.197, 0.284, 0.121, 0.192, 0x302c29)
    }
    surface(a, 2.014, 0.277, 0.812, 0.027, 0xffebcc)
  }
  if (m === -1779) {
    for (let j = 0; j < 10; j++) surface(X(0.58), 0.241 + j * 0.32, 0.095, W * 0.721, 0.021, 0x857765)
    const x = X(0.553)
    box(x, 1.239, 0.196, 2.456, 2.183, 0.134, 0x27292a)
    for (let s of [-1, 1]) {
      foldingGrate(x + s * 0.976 - 0.245, 0.149, 2.237, 0.558, 0.421, 0x918c81)
      box(x + s * 0.538, 1.371, 0.336, 0.121, 2.184, 0.099, 0x597b80)
    }
    for (let i = 0; i < 4; i++) surface(x, 0.31 + i * 0.129, 0.297, 1.266 - i * 0.219, 0.037, 0x8c9489)
  }
  if (m === -1794) {
    const x = X(0.541)
    oval(x, 3.876, 0.383, 1.017, 0.709, 0xedeadc)
    oval(x, 3.942, 0.419, 0.432, 0.359, 0x437fa0)
    oval(x, 3.942, 0.427, 0.376, 0.294, 0xeee9d9)
    lead([x + 0.261, 3.857, 0.447], [x, 4.189, 0.447], 0.063, 0x386397)
    lead([x - 0.261, 3.857, 0.447], [x, 4.189, 0.447], 0.063, 0x336595)
    for (const s of [-1, 1])
      for (let j = 0; j < 3; j++) {
        const pt = (t, b) => [
          x + s * t * 1.468,
          2.168 - 0.693 * t - 0.075 * j + b,
          0.367 + 0.126 * Math.sin(t * 2.97),
        ]
        for (let i = 0; i < 12; i++)
          q(
            pt(i / 12, 0),
            pt((i + 1) / 12, 0),
            pt((i + 1) / 12, 0.08),
            pt(i / 12, 0.08),
            [red, 0xd3aa28, 0x397458][j],
          )
      }
  }
  if (m === 1796 || m === 1808 || m === 1738) {
    for (const [u, v] of m === 1738
      ? [[0.462, 0.639]]
      : m === 1808
        ? [[0.029, 0.315]]
        : [
            [0.256, 0.615],
            [0.679, 0.963],
          ]) {
      const count = Math.floor((W * (v - u)) / 0.162)
      box(X((u + v) / 2), 2.341, 0.36, W * (v - u), 0.026, 0.042, iron)
      for (let j = 0; j < count; j++) {
        const x = X(u + ((v - u) * (j + 0.5)) / count),
          d = 0.531 + 0.068 * rand(),
          height = 0.569 + 0.208 * rand()
        const col = garments[Math.floor(rand() * garments.length)]
        lead([x, 2.343, 0.36], [x, 2.191, d], 0.014, iron)
        const point = (dx, dy) => [x + dx + 0.041 * dy, 2.202 - dy * height, d + dx * 0.4]
        q(point(-0.071, 0), point(0.066, 0), point(0.109, 1), point(-0.084, 1), col)
        for (let i = 0; i < 3; i++)
          q(
            point(-0.068, 0.268 * i + 0.15),
            point(0.071, 0.268 * i + 0.15),
            point(0.075, 0.268 * i + 0.185),
            point(-0.068, 0.268 * i + 0.185),
            0xccc5aa,
          )
      }
    }
  }
  if (m === 1808) {
    rosette(X(0.817), 2.247, 0.39, 0.267)
    for (const u of [0.028, 0.305, 0.643, 0.924])
      foldingGrate(X(u), 0.158, 2.233, 0.258, 0.339, 0x4d4d49)
    awning(X(0.818), 3.619, 3.668, 0.829, 0x849097)
  }
  if (m === -1808) rosette(-0.671, 1.421, 0.421, 0.497)
  if (m === -1829) {
    // The children's shop occupies the west end, adjacent to the spa.
    const x = X(0.194)
    box(x, 1.283, 0.186, W * 0.288, 2.216, 0.093, 0x292326)
    surface(x,.121,.239,W*.288,.31,0x7d7164)
    for(const u of [.027,.363,.397,.671,.711,.954]){
      const a=X(u)
      box(a,1.442,.212,.172,2.625,.171,0xaa633f)
      box(a,1.409,.307,.083,2.542,.053,0x8b4527)
    }
    // Rough ochre render, low stone skirting and cream stepped parapet.
    for(const [u,v] of [[0,.056],[.332,.419],[.657,.739],[.937,1]]){
      const x0=X((u+v)/2),b=W*(v-u)
      box(x0,1.473,.189,b,2.733,.12,0xcd8642)
      box(x0,.286,.259,b,.333,.124,0x8e5330)
      box(x0,.459,.257,b,.065,.194,0xb57646)
      for(let j=0;j<82;j++){
        const a=x0+b*(rand()-.5),y=.543+rand()*2.104
        surface(a,y,.261,.014+rand()*.031,.017+j%3*.008,j%2?0xb57539:0xd69854)
      }
    }
    box(0,3.445,.18,W,.983,.195,0xe8d1a9)
    box(0,4.255,.125,W,.588,.284,0xf1ddbc)
    for(const y of [3.645,4.512])box(0,y,.255,W,.097,.279,0x9e5a39)
    box(X(.173),4.47,.22,W*.301,.234,.327,0xecd2ad)
    box(X(.173),4.601,.229,W*.318,.086,.431,0x995130)
    for(const y of [2.266,2.631])box(x,y,.299,3.397,.093,.127,0x885337)
    for (const s of [-1, 1])
      for (let k = 0; k < 5; k++) {
        const a = x + 1.153 * s
        box(a, 0.32 + 0.292 * k, 0.303, 0.961, 0.041, 0.174, 0xe2d2b5)
        for (let j = 0; j < 4; j++) {
          const p = a + (j - 1.5) * 0.229
          box(p, 0.398 + 0.292 * k, 0.318, 0.183, 0.109, 0.174, garments[(k + j) % 6])
          box(p, 0.346 + 0.292 * k, 0.367, 0.186, 0.041, 0.121, 0xeee7d0)
        }
      }
    for(let k=0;k<31;k++)box(x+(k-15)*.106,2.47,.286,.052,.257,.143,0xa56841)
    for(let k=0;k<3;k++){
      const a=x+.81-.344*k
      box(a,.266,.501,.295,.245,.318,0xbf3454)
      oval(a,.324,.667,.077,.041,0xe7a2a8)
    }
    // Hanging right-hand side of the angled shop panel and display lights.
    for(const s of [-1,1]){
      const a=x+s*2.061
      q([a,2.783,.659],[a,4.166,.659],[a,4.166,.218],[a,2.783,.218],0x8b9892)
      box(x+s*1.041,2.202,.317,.941,.045,.096,0xdde5dc)
    }
    const stall=X(.539)
    box(stall,2.717,.293,2.946,.332,.111,0x8f5633)
    for(let j=0;j<27;j++)box(stall+(j-13)*.104,2.707,.358,.046,.276,.064,0xb77947)
    for(const s of [-1,1]){
      const a=stall+s*1.267
      box(a,1.312,.321,.254,2.368,.163,0x2f3248)
      for(const [i,ch] of [...'AMIGA'].entries())stencil(q,ch,.134,.182,(u,v)=>[a-u,1.944-.232*i+v,.425],0xf2cc4d)
    }
    for(let j=0;j<8;j++)surface(stall,.293+j*.231,.154,1.677,.037,0xa18d6f)
    // Service box and the loose loops visible at the roof joint.
    const a=X(.018)
    box(a,3.938,.319,.262,.327,.096,0xd6c8a5)
    stencil(q,'62',.151,.101,(u,v)=>[a-u,3.897+v,.378],0x4f4a44)
    for(let i=0;i<4;i++)for(let k=0;k<19;k++){
      const pt=j=>[a+.174*Math.cos(j*.331+i)+i*.037,3.758+.373*Math.sin(j*.331+i),.419+.014*i]
      lead(pt(k),pt(k+1),.014,0x3c3028)
    }
  }
  if(m===-1843){
    const x=X(.894)
    // The last opening is a narrow shop, with the burgundy transom
    // and clothes on hangers visible through the open wooden door.
    box(x,1.422,.238,1.852,2.609,.158,0x73382d)
    surface(x,.184,.322,1.546,2.109,0x2c2523)
    box(x,2.318,.336,1.828,.083,.073,0x522721)
    for(let j=0;j<4;j++){
      const a=x+(j-1.5)*.414
      surface(a,2.393,.347,.347,.275,0x512e2a)
      surface(a,2.418,.362,.304,.233,0x794237)
    }
    for(let j=0;j<9;j++){
      const a=x+(j-4)*.149
      const col=garments[(j*3+2)%garments.length]
      q([a-.047,1.87,.349],[a+.054,1.87,.349],[a+.107,.972,.369],[a-.069,1.023,.369],col)
    }
    box(x+.696,1.155,.422,.367,.171,.047,0xe6e1d8)
    for(const a of [x+1.07,x-1.015]){
      box(a,1.63,.265,.307,3.044,.211,0xd6ad72)
      box(a,.289,.287,.321,.311,.212,0x793832)
    }
  }
  if (m === 1787) {
    const x = X(0.528)
    for (const s of [-1, 1]) {
      const a = x + s * 0.581
      box(a, 1.437, 0.184, 1.068, 2.368, 0.126, 0x2c2825)
      surface(a, 0.313, 0.254, 0.907, 2.208, s > 0 ? 0x282829 : 0x393b36)
      box(a - s * 0.363, 1.211, 0.339, 0.034, 0.647, 0.062, 0xbbab85)
      for (let j = 0; j < 6; j++) surface(a, 0.422 + j * 0.286, 0.262, 0.68, 0.027, 0x554d41)
    }
    for (const dx of [-1.188, 0, 1.188]) box(x + dx, 1.394, 0.287, 0.147, 2.493, 0.242, 0x685642)
    for (let k = 0; k < 6; k++)
      box(X(0.875) + (k - 2.5) * 0.197, 1.114, 0.305, 0.188, 1.119, 0.027, 0xb9c5bf)
    for (let k = 0; k < 14; k++)
      box(X(0.875) + (k - 6.5) * 0.091, 0.438, 0.307, 0.032, 0.262, 0.038, 0xdacdbd)
  }
  if (m === 1867) {
    for (const s of [-1, 1]) {
      const x = X(0.392) + 1.315 * s
      box(x, 1.383, 0.208, 2.356, 2.289, 0.077, 0x665e54)
      surface(x, 0.761, 0.251, 2.211, 1.546, 0x49483e)
      for (const j of [-1, 1]) box(x + j * 1.122, 1.383, 0.278, 0.061, 2.345, 0.103, 0x933339)
      surface(x, 1.049, 0.279, 2.205, 0.113, 0xa02e35)
      if (s > 0) {
        surface(x, 0.447, 0.302, 1.782, 1.725, 0xd9cfbe)
        stencil(q, 'LOS ANDES', 1.303, 0.184, (u, v) => [x - u, 1.41 + v, 0.315], 0x9a262a)
        stencil(q, 'PROCREDIT', 1.125, 0.113, (u, v) => [x - u, 1.161 + v, 0.315], 0x9a262a)
      } else {
        box(x, 1.341, 0.283, 0.047, 2.247, 0.063, 0x99958a)
        box(x + 0.093, 1.197, 0.347, 0.041, 0.358, 0.079, 0xd4c5a1)
      }
    }
  }
  if (m === 1829) {
    box(X(0.641), 1.274, 0.306, 1.519, 2.26, 0.113, 0xe6e2d6)
    box(X(0.641), 0.389, 0.378, 1.509, 0.414, 0.033, 0x427ab5)
    for (let k = 0; k < 12; k++) {
      const t = k / 11
      box(X(0.81), 0.304 + t * 1.919, 0.099, 2.785, 0.041, 0.033, 0xa05947)
    }
  }
  if (m === -1857) {
    const x = X(0.941)
    awning(x, 2.107, 2.207, 1.386, 0x204d4a)
    box(x, 0.714, 1.113, 1.575, 1.159, 0.566, 0x644332)
    for (let k = 0; k < 8; k++)
      for (let j = 0; j < 11; j++) {
        const a = x + (j - 5) * 0.139,
          y = 0.244 + 0.152 * k
        surface(a, y, 1.409, 0.13, 0.148, [0x955836, red, 0xcea943, 0x6f5143][(j + k * 3) % 4])
        surface(a, y + 0.042, 1.415, 0.116, 0.031, 0xe4d9b9)
      }
  }
  if (m === -1727) shopSign(box, q, X(0.304), 3.714, 1.318, 0.607, ['XCLUSIVO'], black, white)
  if (m === -1719) {
    awning(X(0.387), 2.586, W * 0.735, 0.725, leaf)
  }
  if (m === -1752) shopSign(box, q, X(0.774), 3.328, 1.47, 0.695, ['ZONA CASUAL'], 0x428597, white)
  if (m === -1768) awning(X(0.534), 2.653, W * 0.357, 1.112, navy)
  if (m === -1879) tallSign(X(0.726), 3.482, 'SONY', 0x30282a, white)
  if (m === -1887) tallSign(X(0.705), 3.126, 'FARMACIA', white, red)
  if (m === 1717) shopSign(box, q, X(0.91), 3.399, 1.331, 0.733, ['HUARI'], 0xc0525c, white)
  if (m === 1738) {
    awning(X(0.217), 2.489, W * 0.407, 1.153, 0xcc9b85)
    shopSign(box, q, X(0.043), 3.461, 1.244, 0.574, ['TIP TOP'], 0xdaa285, teal)
    for (let a of [0.448, 0.661, 0.96]) {
      box(X(a), 1.325, 0.209, 0.398, 2.475, 0.353, 0x287a92)
      for (let j = 0; j < 7; j++) surface(X(a), 0.214 + j * 0.322, 0.393, 0.359, 0.016, 0x9bc1c6)
    }
  }
  if (m === 1752) {
    for (let j = 0; j < 4; j++) {
      let y = 4.175 + j * 3.434
      let a = X(0.704)
      box(a, y, 0.357, W * 0.472, 0.18, 0.784, white)
      for (let i = 0; i < 4; i++) box(a, y + 0.236 + i * 0.214, 0.772, W * 0.45, 0.036, 0.039, 0xbab3aa)
      for (let s of [-1, 0, 1]) box(a + s * W * 0.217, y + 0.461, 0.774, 0.046, 0.927, 0.038, gray)
    }
  }
  if (m === 1772) shopSign(box, q, X(0.832), 3.851, 1.315, 0.592, ['ROMAN'], navy, white)
  if (m === 1787) shopSign(box, q, X(0.779), 14.577, 1.637, 0.813, ['REGAL'], navy, brass)
  if (m === 1842) awning(X(0.677), 2.538, W * 0.615, 1.041, blue)
  if (m === 1829 || m === 1824 || m === 1814) {
    for (let i = 0; i < 12; i++) surface(0, 3.551 + i * 0.362, 0.088, W, 0.014, 0xaca089)
    if (m === 1829) shopSign(box, q, X(0.11), 3.339, 1.362, 0.795, ['TIGO'], blue, white)
  }
  if (m === -1808 || m === -1812) {
    const a = (m === -1808 ? 1 : -1) * (S - 1.252)
    box(a, H * 0.674, 0.353, 2.312, 3.485, 0.519, white)
    box(a, H * 0.678, 0.624, 1.962, 2.998, 0.062, 0x52555a)
    for (let j = 0; j < 5; j++) box(a + (j - 2) * 0.466, H * 0.681, 0.689, 0.061, 3.039, 0.061, white)
    for (let t of [4.768, 6.852, 7.647]) box(a, t, 0.72, 1.942, 0.064, 0.05, cream)
    for (let k = 0; k < 4; k++)
      surface(a + 0.464 * (k - 1.5), 7.116, 0.673, 0.383, 0.452, k % 2 ? 0x346444 : 0x3b594e)
    box(a, 4.295, 0.394, 2.596, 0.207, 0.973, white)
    box(a, 4.483, 0.411, 2.452, 0.118, 0.917, 0xd1cdc3)
    for (let s of [-1, 1]) {
      q(
        [a, 8.568, 0.757],
        [a + s * 1.346, 7.812, 0.757],
        [a + s * 1.346, 7.939, 0.757],
        [a, 8.75, 0.757],
        white,
      )
      q([a, 7.812, 0.722], [a + s * 1.346, 7.812, 0.722], [a, 8.568, 0.722], [a, 8.568, 0.722], 0xe5e0d7)
    }
    if (m === -1808) {
      const xx = S - 0.192
      box(xx, 3.987, 0.443, 0.097, 3.407, 0.103, iron)
      box(xx, 3.855, 0.606, 0.358, 0.887, 0.325, 0x282829)
      for (let i = 0; i < 3; i++) {
        const by = 4.137 - i * 0.278
        const pt = (a) => [xx + 0.108 * Math.cos(a), by + 0.108 * Math.sin(a), 0.779]
        for (let a = 0; a < 12; a++) {
          const t = (a * Math.PI) / 6
          q(
            pt(t),
            pt(t + Math.PI / 6),
            [xx, by, 0.779],
            [xx, by, 0.779],
            [0x8f2523, 0x674a1d, 0x214736][i],
          )
        }
        box(xx, by + 0.114, 0.817, 0.281, 0.033, 0.223, iron)
      }
      for (let j = 0; j < 18; j++) {
        const t = (j * Math.PI) / 9,
          r = 0.342
        const color = [red, 0xeacc34, 0x327052, red][j % 4]
        surface(-0.671 + r * Math.cos(t), 1.423 + r * Math.sin(t), 0.362, 0.112, 0.125, color)
      }
    }
  }
  if (m === -1857 || m === -1869) {
    for (let j = 0; j < 3; j++) {
      const a = (W * (1 - j)) / 3
      for (let s of [-1, 1]) {
        const x = a + s * W * 0.109
        for (let i = 0; i < 7; i++) {
          let t = i / 6
          box(
            x,
            4.029 + t * 0.101 * 6,
            0.759 + t * t * 0.102,
            0.243 + 0.184 * t,
            0.095,
            0.309 + 0.273 * t,
            i % 2 ? 0xd6c5ac : 0xc4b392,
          )
        }
      }
      for (let s of [-1, 1])
        for (let k = 0; k < 10; k++)
          box(a + s * W * 0.132, 0.387 + k * 0.398, 0.667, 0.364, 0.356, 0.183, 0xebdec5)
    }
  }
  if (m === -1829) shopSign(box, q, X(0.661), 4.068, 1.647, .791, ['FHUSIONCEL','ACCESORIOS'], 0x285068, 0xffe087)
  if (m === 1884) shopSign(box, q, X(0.746), 3.723, 1.044, 0.517, ['TIGO'], blue, white)

  // El Gran Galaxia y su letrero lateral se construyen en su predio de
  // Pagador. Desde aquí se ve primero el quiosco bajo de la esquina.
  // Follow the slope of the street; x runs left in local coordinates.
  if (Math.abs(w.u) < 0.83) {
    if (Math.abs(m) === 1812 || m === 1814 || m === 1824 || m === -1823 || w.m > 1895) {
      for (let j = 0; j < 5; j++) {
        const edge = (t) => [
          (t - 0.5) * W,
          4.477 + j * 0.055 - 0.326 * Math.sin(t * Math.PI),
          0.408 + 0.101 * Math.cos(t * Math.PI),
        ]
        for (let k = 0; k < 12; k++) lead(edge(k / 12), edge((k + 1) / 12), 0.016)
      }
    }
    return
  }
  // The phone bundles stop at the entrance to San Francisco.
  if (m === -1988) return
  if (m === -1975) {
    // Sobre el ingreso del Colegio los cables cruzan altos junto al borde del voladizo.
    for (let j = 0; j < 3; j++) {
      const edge = (t) => {
        const x = W * (t - 0.5),
          d = Math.sin(t * Math.PI)
        return [x, 7.66 + 0.08 * j - d * 0.14, 1.32 + 0.04 * j]
      }
      for (let k = 0; k < 11; k++) lead(edge(k / 11), edge((k + 1) / 11), 0.015)
    }
    return
  }
  const side = w.side
  const y = (w.m < 1819 ? 4.084 : 4.117) + (side < 0 ? 0.145 : 0)
  const height = (t) => y - 0.153 * Math.cos(0.26 * t + side * 2.18) + 0.198 * Math.sin(0.078 * t)
  const a = S - 0.153
  const yy = height(w.m - side * a)
  const z = side < 0 ? 0.429 : 0.392
  const schoolEast = m === -1963 || m === -1950
  if (!schoolEast) {
    box(a, yy - 0.018, 0.377, 0.066, 0.841, 0.787, iron)
    box(a, yy + 0.196, 0.558, 0.086, 0.079, 0.625, iron)
  }
  for (let j = 0; j < 5; j++) {
    let offset = 0.062 * j
    const edge = (t) => {
      const x = W * (t - 0.5),
        d = Math.sin(t * Math.PI)
      return [
        x,
        height(w.m - x * side) + offset - d * (0.076 + j * 0.037),
        (schoolEast ? 0.96 : z) + 0.051 * j + 0.018 * d,
      ]
    }
    for (let k = 0; k < 11; k++) lead(edge(k / 11), edge((k + 1) / 11), j === 2 ? 0.029 : 0.016)
  }
  if (!schoolEast && Math.abs(m) % 3 === 0) {
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 14; i++) {
        const point = (t) => [
          a - 0.312 + 0.179 * Math.cos((Math.PI * t) / 7),
          yy - 0.139 + 0.178 * Math.sin((Math.PI * t) / 7),
          z + 0.14 + 0.033 * k,
        ]
        lead(point(i), point(i + 1), 0.018, 0x3c3838)
      }
    box(a - 0.274, yy - 0.063, 0.374, 0.04, 0.072, 0.866, iron)
    box(a - 0.149, yy - 0.648, 0.161, 0.315, 0.543, 0.19, 0x858076)
    surface(a - 0.149, yy - 0.634, 0.261, 0.243, 0.16, 0x3c4244)
  }
  if ([1710, 1738, 1763, 1787, 1808, 1856, 1873, 1896, 1922, 1947, 1970, 1985, 1999].includes(m)) {
    const span = w.dist * 2 + (w.m > 1910 && w.m < 2010 ? 1.5 : w.m > 1818 && w.m <= 1910 ? 0.46 : 0)
    const rise = m === 1970 || m === 1985 ? 3.35 : 0.43
    for (let j = 0; j < 3; j++) {
      const point = (t) => [
        a + t * 2.537,
        yy + 0.186 + 0.123 * j + rise * t - 0.696 * Math.sin(Math.PI * t),
        0.662 + t * (span - 1.168),
      ]
      for (let k = 0; k < 14; k++) lead(point(k / 14), point((k + 1) / 14), 0.023)
    }
  }
}
