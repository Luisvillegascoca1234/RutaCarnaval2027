import { mercaderia } from './mercaderia'
import { random, nodes } from './path'
import { boulevard, upperFloor } from './bolivarFronts'
import { retail } from './bolivarRetail'
import { bolivarStudy, calleBolivar } from './bolivarPintura'

// Bolívar, from the market stalls to the approach to La Plata.
// corner shops, infill offices, older balconied houses and zinc market roofs
const lots = [
  [3.26, 0xa03636, 'flat', "FABRICIO'S"],
  [3.48, 0x344885, 'flat', 'CELULARES'],
  [10.5, 0xe5e0ce, 'flat', 'ÓPTICA'],
  [9.8, 0xbd5260, 'flat', 'GALERÍA'],
  [7.35, 0xc6ab84, 'tile', 'BORDADOS'],
  [13.2, 0xaf694c, 'flat', 'COMERCIAL'],
  [15.9, 0xc2cbca, 'flat', 'HOSTAL'],
  [9.7, 0x8e7870, 'zinc', 'TEXTILES'],
  [3.14, 0xa59076, 'zinc', 'FLORES'],
  [3.18, 0x797e92, 'zinc', 'MERCERÍA'],
  [6.45, 0x7cb7b8, 'zinc', 'BAZAR'],
  [7.75, 0xdcc4a8, 'tile', 'CONFITERÍA'],
]
const asCss = (n) => '#' + n.toString(16).padStart(6, '0')
export function profile(w) {
  if (w.side < 0 && w.m > 1970 && w.m < 1982 && w.dist < 8)
    return { tile: 4, h: 7.29, roof: 'flat', plainRoof: true, color: 0xe8e0c7, school: true }
  const d = w.m - nodes[6].meter
  const left = w.side > 0
  // Follow the actual block divisions, without choosing an independent random shop on every lot.
  const index = Math.floor((w.m - 1502) / 11.7)
  const normal = [11, 5, 10, 4, 6, 2, 3, 7, 5, 11, 3, 4, 10, 2, 6, 11, 5, 7, 4, 2, 10, 3, 6]
  let tile = normal[(index + 23 + (left ? 0 : 7) + (w.dist > 15 ? w.seed : 0)) % normal.length]
  let market = false
  if (w.m < 1596 && w.dist < 16) {
    market = true
    tile = (Math.round((w.m - 1508) / 11.69) + (left ? 0 : 1)) % 2 === 0 ? 8 : 9
  } else if (d > 0 && d < 17 && w.dist < 14) tile = left ? 0 : 1
  else if (d > 17 && w.dist < 10) {
    // Match the sequence to the narrow and broad lots on each street face.
    // A street corner can still carry two fronts of the same shop.
    const sequence = left
      ? [
          [1714, 2],
          [1721, 3],
          [1731, 10],
          [1745, 4],
          [1757, 6],
          [1768, 5],
          [1776, 11],
          [1783, 7],
          [1791, 2],
          [1802, 10],
          [1817, 4],
          [1836, 6],
          [1849, 3],
          [1861, 7],
          [1870, 10],
          [1879, 5],
          [1890, 11],
          [1910, 3],
          [1928, 10],
          [1941, 2],
          [1952, 11],
          [1965, 5],
          [1978, 7],
          [1993, 4],
          [2011, 2],
        ]
      : [
          [1717, 4],
          [1723, 10],
          [1732, 11],
          [1745, 5],
          [1760, 7],
          [1773, 2],
          [1783, 6],
          [1791, 3],
          [1798, 10],
          [1805, 4],
          [1819, 5],
          [1836, 4],
          [1850, 2],
          [1863, 6],
          [1874, 11],
          [1883, 10],
          [1892, 5],
          [1910, 7],
          [1928, 2],
          [1943, 3],
          [1956, 6],
          [1969, 11],
          [1981, 5],
          [1993, 10],
          [2011, 4],
        ]
    tile = sequence.find(([end]) => w.m < end)?.[1] ?? tile
  } else if (d < 0 && d > -45 && w.dist < 15)
    tile = (left ? [3, 6, 10, 11] : [6, 5, 7, 3])[Math.floor(-d / 12)] ?? tile
  const [h, color, roof] = lots[tile]
  const specific = boulevard(w)
  if (specific)
    return {
      ...specific,
      tile: specific.tile ?? tile,
      h: specific.h ?? h,
      roof: 'flat',
      plainRoof: true,
      index,
    }
  const height = market ? h + (w.seed % 7) * 0.051 : tile < 2 ? h : h + ((w.seed % 5) - 2) * 0.132
  return {
    tile,
    h: height,
    color,
    roof: market ? 'flat' : roof,
    plainRoof: tile < 2 || market,
    secondary: tile < 2 && w.dist > 8,
    warehouse: market,
    deep: market && !left && w.dist > 9,
    index,
  }
}

export function specs(tile) {
  const rows = Math.round(lots[tile][0] / 3.4) - 1
  const bays = [2, 2, 2, 3, 4, 3, 3, 3, 3, 3, 3, 4][tile]
  const bottom = Math.min(512, (512 * 3.24) / lots[tile][0])
  return { rows, bays, bottom, step: (512 - bottom) / (rows || 1) }
}

export function paint(c, tile) {
  const r = random(1020 + tile)
  const { bays, rows, bottom, step } = specs(tile)
  const [height, base, , title] = lots[tile]
  const y = 512 - bottom
  const pale = '#ece0c7'
  const color = asCss(base)
  const box = (x, y, w, h, f) => {
    c.fillStyle = f
    c.fillRect(x, y, w, h)
  }
  const text = (msg, x, y, size, color, w = 465) => {
    c.fillStyle = color
    c.font = '700 ' + size + 'px ' + (tile === 4 || tile === 11 ? 'Georgia' : 'Arial')
    c.textAlign = 'center'
    c.fillText(msg, x, y, w)
  }
  const disc = (x, y, a, b, color) => {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, a, b, 0, 0, Math.PI * 2)
    c.fill()
  }
  const gradient = (x, y, a, b, ...colors) => {
    const g = c.createLinearGradient(x, y, a, b)
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col))
    return g
  }
  const palette = [
    '#e1ad54',
    '#a43a42',
    '#699dac',
    '#674866',
    '#dedacf',
    '#c1813e',
    '#6a975d',
    '#334278',
    '#457966',
  ]
  const pick = () => palette[Math.floor(r() * palette.length)]
  function shelves(x, y, w, h, n, books) {
    box(x, y, w, h, '#282222')
    for (let j = 0; j < n; j++) {
      const b = y + ((j + 1) * h) / n
      for (let a = x + 3; a < x + w - 6;) {
        const size = books ? 1.8 + r() * 3.8 : 4.1 + r() * 5.3
        const ht = (h / n) * (books ? 0.65 + r() * 0.26 : 0.47 + r() * 0.39)
        box(a, b - ht, size, ht - 1, pick())
        box(a, b - ht, size * 0.23, ht - 1, '#160a124f')
        box(a, b - ht * 0.74, size, 0.8, '#fed885')
        box(a, b - ht * 0.28, size * 0.76, 1.3, '#ffeae798')
        if (!books) box(a + 1, b - ht * 0.71, size * 0.7, ht * 0.43, '#eceac677')
        a += size + 0.72
      }
      box(x, b - 2, w, 2.3, '#876456')
      box(x, b, w, 3, '#100b1091')
    }
    box(
      x,
      y,
      w,
      h,
      gradient(x, y, x + w, y + h, '#110e16b9', '#1013202a', '#15324122', '#0b0d1b99'),
    )
  }
  function posters(x, y, w, h, n) {
    for (let i = 0; i < n; i++) {
      const a = x + r() * w,
        b = y + r() * h
      box(a, b, 14, 31, '#ebdbb9')
      box(a + 1, b + 1, 12, 6, pick())
      box(a + 1, b + 8, 12, 11, pick())
      disc(a + 6, b + 12, 2.3, 4, '#e0bb83')
      for (let j = 0; j < 4; j++) box(a + 1, b + 21 + j * 2, 5 + r() * 7, 1, '#363536')
    }
  }
  function weather() {
    box(0, 0, 512, 87, gradient(0, 0, 0, 87, '#130908bf', '#13090800'))
    box(0, 445, 512, 67, gradient(0, 445, 0, 512, '#27100900', '#170e15a6'))
    for (let i = 0; i < 2800; i++)
      box(512 * r(), 512 * r(), 0.4 + 2 * r(), 1 + 8 * r(), i % 2 ? '#311a1f14' : '#edd2a418')
    for (let i = 0; i < 55; i++) box(r() * 512, 0, r() * 4, 4 + 124 * r(), '#27120519')
  }
  box(0, 0, 512, 512, color)
  if (tile === 0) {
    // Apparel shop and adjoining stall on the corner of Pagador.
    box(
      0,
      0,
      512,
      512,
      gradient(0, 0, 512, 12, '#ae3034', '#c33837', '#8a231f', '#c23a37', '#e0be94'),
    )
    box(0, 456, 512, 56, '#78634e')
    box(6, 59, 131, 446, '#ccc0a4')
    box(13, 155, 117, 353, '#15151c')
    shelves(19, 182, 36, 258, 8, false)
    shelves(91, 182, 34, 258, 8, false)
    box(57, 188, 31, 281, gradient(61, 188, 61, 470, '#373531', '#15151a', '#49392e'))
    box(14, 153, 114, 26, '#a8a39c')
    for (let i = 0; i < 7; i++) box(14, 154 + i * 3.3, 114, 1, '#5f564a')
    box(10, 54, 120, 92, gradient(10, 54, 10, 146, '#227b6c', '#165448', '#182a22'))
    box(10, 111, 120, 35, '#17211e')
    c.save()
    c.fillStyle = '#fff0b3'
    c.textAlign = 'center'
    c.font = 'italic bold 37px Georgia'
    c.fillText("Fabricio's", 63, 101, 79)
    c.restore()
    text('SPITFIRE', 46, 131, 18, '#e5c289', 43)
    text('nike', 82, 131, 19, '#c6d7c8', 22)
    c.save()
    c.translate(108, 86)
    c.rotate(-0.314)
    disc(0, -19, 5, 9, '#cda079')
    box(-5, -14, 11, 27, '#d1d0ba')
    for (const s of [-1, 1]) {
      box(s * 7 - 1, -13, 3, 23, '#958c76')
      box(s * 4 - 2, 13, 5, 26, '#141d25')
    }
    c.restore()
    box(165, 67, 148, 60, '#a62e2b')
    text('JEANS', 209, 109, 32, '#f7e4d6', 51)
    text('POLO', 278, 109, 29, '#e8d3b2', 42)
    disc(245, 90, 8, 10, '#f3ebd4')
    disc(254, 78, 3, 7, '#f3ebd4')
    for (let j = 0; j < 2; j++) box(241 + j * 9, 94, 2, 18, '#f3ebd4')
    shelves(164, 159, 149, 332, 7, false)
    shelves(333, 145, 98, 348, 6, false)
    for (const x of [164, 333]) box(x, 172, 3, 309, '#c7bea5')
    for (let k = 0; k < 9; k++) box(333 + k * 10, 139, 9, 56, r() > 0.5 ? '#a79758' : '#1b454d')
    for (let k = 0; k < 24; k++) {
      const x = 172 + k * 5.6,
        y = 214 + Math.sin(k * 0.35) * 9
      box(x, y - 49, 0.61, 132, '#d9b465')
      for (let n = 0; n < 8; n++) disc(x, y + n * 17, r() * 2 + 1, r() * 6 + 3, pick())
    }
    box(440, 39, 72, 467, '#1f4e8c')
    for (let i = 0; i < 39; i++) box(442, 93 + i * 10, 70, 1, '#163961')
    posters(133, 181, 12, 174, 8)
    posters(351, 42, 67, 43, 5)
    box(128, 155, 19, 316, gradient(128, 155, 147, 155, '#251b1b9a', '#12071308'))
    box(12, 159, 119, 293, gradient(12, 159, 12, 452, '#130f0ede', '#0f110f31', '#130d0ebd'))
    box(51, 184, 37, 3, '#b0d1c3')
    for (let n = 0; n < 135; n++) {
      const x = r() > 0.5 ? 146 + r() * 17 : 317 + r() * 12,
        y = 165 + r() * 338
      disc(x, y, 1 + r() * 1.9, 1 + 6 * r(), n % 2 ? '#825140a8' : '#c49d7b8f')
    }
    weather()
    return
  }
  if (tile === 1) {
    // Indigo cellular shop and the adjoining ochre wall with timber gate.
    box(0, 0, 272, 512, gradient(0, 0, 261, 270, '#9f7952', '#bc9469', '#c7a573'))
    box(0, 452, 270, 60, '#716352')
    for (let k = 0; k < 32; k++)
      box(
        k * 8.5,
        71,
        2 + 4 * r(),
        30 + r() * 290,
        gradient(0, 71, 0, 280, '#46231143', '#64472c08'),
      )
    for (let i = 0; i < 6; i++) box(2, 20 + i * 11, 268, 4, i % 2 ? '#73583a' : '#dcc49b')
    box(17, 106, 132, 395, '#65442f')
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 4; j++) {
        const x = 21 + i * 25,
          y = 118 + j * 93
        box(x, y, 22, 86, '#957052')
        box(x + 2, y + 5, 18, 76, '#503421')
        box(x + 4, y + 8, 15, 73, '#7c593b')
      }
    box(165, 152, 81, 208, '#281b1b')
    for (let x = 168; x < 245; x += 13) box(x, 152, 1.6, 208, '#8a7959')
    for (let j = 0; j < 8; j++) box(165, 155 + j * 28, 81, 2, '#80714c')
    box(268, 0, 244, 512, gradient(268, 140, 512, 155, '#263977', '#21458c', '#36519c'))
    box(268, 458, 244, 54, '#1b335f')
    box(268, 451, 244, 8, '#334e9b')
    box(384, 126, 115, 379, '#232e5d')
    for (let i = 0; i < 36; i++) box(386 + i * 3.09, 130, 2.34, 372, i % 3 ? '#34478b' : '#314587')
    box(380, 33, 124, 93, gradient(380, 33, 504, 33, '#1c2348', '#354074', '#202453'))
    text('REXCELL', 418, 88, 29, '#f4eee0', 69)
    disc(460, 71, 4, 10, '#db3439')
    disc(469, 77, 6, 14, '#ecbf40')
    disc(482, 67, 9, 17, '#7ac358')
    for (const x of [445, 319]) {
      c.strokeStyle = '#e0e0d6'
      c.lineWidth = 2
      if (x === 319) {
        c.beginPath()
        c.ellipse(x, 243, 37, 63, 0, 0, Math.PI * 2)
        c.stroke()
      }
      text('tigo', x, 260, 66, '#eeeae1', x === 319 ? 61 : 77)
      c.beginPath()
      c.ellipse(x + 9, 263, 16, 21, 0, 0.17, 2.81)
      c.lineWidth = 4
      c.stroke()
    }
    posters(277, 309, 55, 76, 14)
    posters(145, 281, 5, 97, 6)
    box(380, 126, 124, 63, gradient(380, 126, 380, 189, '#0f0d23aa', '#14183000'))
    disc(442, 183, 5.7, 14, '#0f2151')
    box(438, 182, 8, 3, '#96adc2')
    for (let j = 0; j < 12; j++)
      box(388 + r() * 110, 359 + r() * 28, 1 + r(), 104 * r(), '#13163359')
    weather()
    return
  }
  if (tile === 8 || tile === 9) {
    box(0, 0, 512, 512, gradient(0, 0, 0, 512, '#0f1518', '#182027', '#51402c', '#241d19'))
    for (let j = 0; j < 5; j++) {
      const x = j * 102.4
      shelves(x + 6, 103, 89, 277, 6, false)
      box(x + 1, 39, 3, 473, '#5e5f66')
      box(x + 4, 65, 91, 38, j % 2 ? '#914534' : '#33445e')
      text(
        (tile === 8
          ? ['ROSAS', 'CLAVELES', 'PLANTAS', 'RAMOS', 'FLORES']
          : ['BAZAR', 'LANAS', 'HILOS', 'TELAS', 'MERCERÍA'])[j],
        x + 50,
        92,
        24,
        '#ffefcd',
        83,
      )
      for (let i = 0; i < 10; i++) {
        const ax = x + 9 + i * 8,
          ay = 108 + r() * 44
        box(ax, ay, 6, 63 + r() * 60, pick())
        box(ax, ay + 5, 6, 2, '#ffda8a')
      }
      if (tile === 8) {
        for (let k = 0; k < 16; k++) {
          const ax = x + 10 + 75 * r(),
            ay = 175 + r() * 147
          const petals = [
            '#db2952',
            '#ff772e',
            '#f9c13e',
            '#9a3053',
            '#e2dadb',
            '#fc7795',
            '#fdf4a7',
          ][k % 7]
          box(ax, ay, 1.72, 69, '#597238')
          for (let u = 0; u < 38; u++) {
            const angle = u * 2.399,
              rr = Math.sqrt(u)
            const a = ax + rr * 1.65 * Math.cos(angle),
              b = ay + rr * 4.53 * Math.sin(angle)
            disc(a, b, 2.2, 6.1, u < 16 ? petals : u % 4 === 1 ? '#2e5e25' : petals)
            disc(a - 0.52, b - 1.1, 0.66, 2.1, u % 2 ? '#fffdae' : '#e0aa33')
          }
        }
      }
      box(x + 2, 359, 96, 147, j % 2 ? '#262c42' : '#482d2f')
      for (let i = 0; i < 19; i++) box(x + 5 + i * 4.7, 361, 2, 136, '#0e16163c')
    }
    box(0, 0, 512, 362, gradient(0, 0, 0, 362, '#030312a1', '#10122433', '#06051574'))
    weather()
    return
  }
  if (tile === 5 || tile === 7) {
    const row = (512 * 0.14) / height
    for (let j = 0; j < 512 / row; j++)
      for (let i = -1; i < 38; i++)
        box(
          i * 14 + (j % 2) * 7,
          j * row,
          13.4,
          row - 0.4,
          'rgba(82,32,13,' + (0.04 + r() * 0.28) + ')',
        )
    for (const i of [0, 163, 329, 499]) box(i, 0, 13, y, '#a29989')
  }
  const old = tile === 4 || tile === 11
  for (let i = 0; i < rows; i++) {
    const top = step * i
    box(0, top, 512, step * 0.16, '#39291839')
    box(0, top, 512, step * 0.054, old ? pale : '#a39a8b')
    for (let j = 0; j < bays; j++) {
      const width = ((old ? 0.47 : tile === 6 ? 0.94 : 0.82) * 512) / bays,
        h = step * (old ? 0.68 : 0.62)
      const x = (512 * (j + 0.5)) / bays - width * 0.5,
        Y = top + step * 0.17
      box(x - 5, Y - 4, width + 10, h + 10, old ? pale : '#505053')
      box(x, Y, width, h, '#282427')
      const g = c.createLinearGradient(x, Y, x + width * 0.44, Y + h)
      g.addColorStop(0, tile === 6 ? '#4386a5' : old ? '#515652' : '#748796')
      g.addColorStop(0.37, '#526977')
      g.addColorStop(0.68, '#29333c')
      g.addColorStop(1, '#393b39')
      box(x + 3, Y + 3, width - 6, h - 6, g)
      if (r() < 0.64)
        for (let k = 0; k < 25; k++)
          box(
            x + 3 + (k * (width - 6)) / 25,
            Y + 3,
            (width - 6) / 25,
            h - 6,
            'rgba(238,221,194,' + (0.31 + r() * 0.156 + Math.sin(k * 1.72) * 0.136) + ')',
          )
      // Broken reflections of the roofline across the street.
      for (let k = 0; k < 7; k++) {
        const ht = h * (0.32 + r() * 0.23)
        box(x + 3 + (k * (width - 6)) / 7, Y + h - 3 - ht, (width - 6) / 7, ht, '#201d212c')
      }
      box(
        x,
        Y,
        width,
        h,
        gradient(x, Y, x, Y + h, '#1818199c', '#201d2530', '#31291d0c', '#1e191f41'),
      )
      box(x, Y, width * 0.16, h, gradient(x, Y, x + width * 0.16, Y, '#261e1896', '#25191200'))
      const frame = old ? '#513429' : tile === 6 ? '#313a4e' : '#dadad4'
      for (let k = 1; k < (old ? 2 : 4); k++)
        box(x + (k * width) / (old ? 2 : 4) - 1, Y, 2, h, frame)
      box(x, Y + h * 0.26, width, 2.4, frame)
      box(x - 8, Y + h, width + 16, step * 0.046, pale)
      if (old) {
        box(x - 9, Y - 10, width + 18, 8, pale)
        for (let k = 0; k < 12; k++)
          box(x + (k * width) / 12, Y + h * 0.73, 1.9, h * 0.3, '#1f2227')
        box(x, Y + h * 0.71, width, 4, '#26272a')
        for (const s of [-1, 1])
          for (let p = 0; p < 11; p++) {
            const a = x + width * 0.5 + s * (width * 0.5 + 5)
            box(a - 3, Y + (p * h) / 11, 6, h / 11 - 1, p % 2 ? '#d8bb94' : '#f3ddae')
          }
      }
      box(
        x - 4,
        Y + h + 4,
        width + 8,
        0.128 * step,
        gradient(0, Y + h + 4, 0, Y + h + 4 + 0.128 * step, '#46281b65', '#4f312000'),
      )
    }
  }
  const sign = [
    '#286757',
    '#242d58',
    '#264849',
    '#71303d',
    '#814329',
    '#7a3125',
    '#252739',
    '#255c58',
    '#bd3032',
    '#1d568d',
    '#6d344c',
    '#794223',
  ][tile]
  const start = Math.max(0, y)
  box(0, start, 512, bottom, '#564839')
  box(0, start + 12, 512, 502 - start, color)
  const doors = 4
  const sill = start + bottom * 0.26
  const span = 512 / doors
  for (let j = 0; j < doors; j++) {
    const x = j * span + 7,
      w = span - 14,
      h = 512 - sill
    box(x, sill, w, h, '#312a2b')
    if ((j + tile) % 4 === 0) {
      box(x + 3, sill + 4, w - 6, h - 4, '#938b7f')
      for (let l = sill + 4; l < 512; l += bottom * 0.048) {
        box(x + 3, l, w - 6, 2, '#362f326f')
        box(x + 3, l + 2, w - 6, 1, '#e8dbbc80')
      }
      posters(x + 7, sill + 14, 32, 17, 3)
    } else if (j === 1 || (j === 2 && old)) {
      box(x + 2, sill + 3, w - 4, h - 3, gradient(x, sill, x, 512, '#50413a', '#231c18', '#362923'))
      for (let i = 0; i < 4; i++) {
        const a = x + 3 + (i * (w - 5)) / 4
        box(a, sill + 4, w / 4 - 5, h * 0.57, '#30404b')
        box(a + 1, sill + 7, w / 4 - 6, h * 0.15, '#788997')
        box(a, sill + h * 0.63, w / 4 - 5, h * 0.32, '#87523a')
        box(a + 3, sill + h * 0.63 + 2, w / 4 - 11, h * 0.32 - 5, '#563624')
      }
    } else {
      shelves(x + 2, sill + 3, w - 4, h - 6, 5, false)
      box(x + 3, sill + 1, w * 0.52, h, '#abcfea1f')
      box(x + w * 0.53, sill, 3, h, '#bab4a7')
      if (tile === 2)
        for (let k = 0; k < 4; k++)
          for (let l = 0; l < 3; l++) {
            const cx = x + 19 + l * 35,
              cy = sill + h * (0.16 + 0.195 * k)
            for (const side of [-1, 1]) {
              c.beginPath()
              c.ellipse(cx + side * 7, cy, 6, 4, 0, 0, 2 * Math.PI)
              c.strokeStyle = '#e7dfcb'
              c.lineWidth = 1.6
              c.stroke()
            }
            box(cx - 2, cy, 4, 1, '#fff3db')
          }
      c.save()
      c.beginPath()
      c.rect(x, sill, w, h)
      c.clip()
      for (const a of [0.14, 0.58]) {
        c.beginPath()
        c.moveTo(x + w * a, sill + h)
        c.lineTo(x + w * (a + 0.6), sill)
        c.lineWidth = 7
        c.strokeStyle = '#a9c3cb30'
        c.stroke()
      }
      c.restore()
    }
  }
  const other = [
    '',
    '',
    'LENTES',
    'ARTESANÍAS',
    'TRAJES',
    'CALZADOS',
    'RECEPCIÓN',
    'TELAS',
    '',
    '',
    'REGALOS',
    'HELADOS',
  ][tile]
  for (let i = 0; i < 2; i++) {
    box(
      i * 256 + 5,
      start + 6,
      246,
      bottom * 0.225,
      i ? ['#294d61', '#af4738', '#3c6556'][tile % 3] : sign,
    )
    text(
      i ? other : title,
      i * 256 + 128,
      start + bottom * 0.181 + 3,
      bottom * 0.145,
      '#fff4dc',
      225,
    )
    box(i * 256 + 8, start + bottom * 0.23, 239, 1.5, '#dab987')
  }
  box(
    0,
    sill,
    512,
    0.138 * bottom,
    gradient(0, sill, 0, sill + bottom * 0.138, '#0c0a0bc3', '#22191904'),
  )
  weather()
}

export function detail({ w, profile: p, box, quad }) {
  if (w.m > 1695 && w.m < 2010) calleBolivar(w, p, box, quad, stencil, shopSign)
  if (p.school) return colegio(w, box, quad)
  if (w.side > 0 && w.m > 1942 && w.m < 1951 && w.dist < 8) bolivarSign(w, box, quad)
  const { width } = w
  const { tile: t, h } = p
  const s = width / 2
  const { rows, bays, bottom, step } = specs(t)
  const old = t === 4 || t === 11
  const trim = old ? 0xf1d9b8 : t === 5 || t === 7 ? 0x958879 : 0xeee8db
  const metal = 0x3b3537
  const doorTop = p.elevation ? 2.47 : h - ((h - 0.115) * (512 - bottom * 0.74)) / 512
  if (t === 8 || t === 9) return market(w, p, box, quad)
  if (t < 2) return pagador(w, p, box, quad)
  if (bolivarStudy(w, p, box, quad, stencil, shopSign))
    return upperFloor(w, p, box, quad, 3.43, stencil)
  for (const sign of [-1, 1]) {
    box(sign * (s - 0.11), h * 0.5, 0.024, 0.19, h, 0.21, old ? 0xd6b892 : p.color)
    box(sign * (s - 0.17), 0.38, 0.09, 0.33, 0.59, 0.34, 0x827973)
  }
  box(0, h - 0.065, 0.12, width, 0.15, 0.39, trim)
  box(0, Math.max(doorTop, 2.22), 0.045, width, 0.075, 0.19, metal)
  if (width < 3) return
  const r = random(w.seed)
  if (w.dist < 10) streetTrim(w, p, box, quad, doorTop)
  const awning = [0x3d6873, 0x882e29, 0x3e6050, 0x28558c, 0x9e3e39][w.seed % 5]
  const unit = width / 4
  for (let j = 0; j < 5; j++) {
    const x = s - j * unit
    box(x, doorTop * 0.5 + 0.065, 0.045, 0.1, doorTop - 0.115, 0.143, old ? 0xb29775 : metal)
    if (j % 2 === 0) box(x, doorTop + 0.339, 0.043, 0.097, 0.718, 0.133, trim)
    if (j === 4) break
    const center = x - unit * 0.5
    if ((j + t) % 4 === 0) {
      for (let k = 0; k < 3; k++)
        box(center + (k - 1) * unit * 0.315, 0.239, 0.057, 0.082, 0.157, 0.077, 0x584e46)
      if (t === 3 || t === 5)
        for (let k = 0; k < 5; k++)
          box(center, 1.19 + k * 0.16, 0.053, unit * 0.902, 0.046, 0.027, 0x837d72)
    } else if (j === 1 || (j === 2 && old)) {
      box(center, 0.137, 0.205, unit * 0.858, 0.092, 0.438, 0xa39b8f)
      for (const sign of [-1, 1]) {
        box(center + sign * 0.061, 1.124, 0.063, 0.025, 0.326, 0.036, 0xc49240)
        box(
          center + sign * unit * 0.427,
          doorTop * 0.517,
          0.061,
          0.064,
          doorTop - 0.105,
          0.107,
          0x654631,
        )
      }
      box(center, doorTop - 0.12, 0.095, unit * 0.864, 0.127, 0.134, 0x442e25)
      box(center, doorTop - 0.179, 0.104, 0.55, 0.038, 0.127, 0xffe1a4)
    } else if (w.dist < 12 && t !== 6 && (j === 0 || j === 3 || t === 10)) {
      const caseWidth = unit * 0.819
      if (t === 3 || (t === 5 && j === 0)) {
        const n = Math.max(2, Math.round(caseWidth / 0.61))
        box(center, 1.91, 0.188, caseWidth, 0.047, 0.078, iron)
        for (let k = 0; k < n; k++) {
          const a = center + caseWidth * ((k + 0.5) / n - 0.5)
          shirt(quad, a, 1.902, 0.211, (caseWidth * 0.755) / n, pigments[(k + w.seed) % 9])
          box(a, 0.463, 0.181, (caseWidth * 0.91) / n, 0.572, 0.373, wood)
          for (let l = 0; l < 4; l++)
            box(
              a,
              0.81 + l * 0.065,
              0.179,
              (caseWidth * 0.796) / n,
              0.058,
              0.295,
              pigments[(l + k + 2) % 9],
            )
        }
        continue
      }
      box(center, 0.32, 0.168, caseWidth, 0.411, 0.361, old ? wood : metal)
      for (let row = 0; row < 3; row++) {
        const y = 0.541 + row * 0.447
        box(center, y, 0.169, caseWidth, 0.045, 0.368, old ? paleWood : 0x877e75)
        for (const sign of [-1, 1])
          box(center + sign * caseWidth * 0.488, y + 0.185, 0.324, 0.028, 0.418, 0.038, 0x615349)
        const count = Math.max(
          3,
          Math.min(t === 7 || t === 4 ? 6 : 8, Math.round(caseWidth / 0.276)),
        )
        for (let k = 0; k < count; k++) {
          const xx = center + caseWidth * ((k + 0.5) / count - 0.5),
            size = (caseWidth * 0.776) / count
          const height = 0.124 + r() * 0.225
          const pigment = pigments[Math.floor(r() * 9)]
          if (t === 2) {
            const col = k % 2 ? 0x2e2427 : 0x453528
            const radius = Math.min(0.057, size * 0.229)
            for (const s of [-1, 1]) {
              const a = xx + s * radius * 1.14
              face(quad, a, y + 0.152, 0.216, radius * 2.18, radius * 1.49, col)
              face(quad, a, y + 0.152, 0.224, radius * 1.82, radius * 1.17, 0x7aa0ab)
              face(quad, a - radius * 0.29, y + 0.167, 0.229, radius * 0.54, 0.008, 0xc3d4da)
            }
            box(xx, y + 0.073, 0.209, 0.014, 0.115, 0.017, 0x9c8672)
            face(quad, xx, y + 0.156, 0.222, radius * 0.78, 0.014, col)
          } else if (t === 11) {
            gem(quad, xx, y + 0.116, 0.239, 0.103, pigment)
          } else if (t === 4 || t === 7) {
            box(xx, y + 0.169, 0.166, size, 0.282, 0.248, pigments[(k + row) % 9])
            face(quad, xx, y + 0.093, 0.295, size, 0.121, pigments[(k + row + 1) % 9])
          } else {
            box(xx, y + 0.021 + height * 0.5, 0.193, size, height, 0.186, pigment)
            face(quad, xx, y + height * 0.543, 0.293, size * 0.81, height * 0.37, 0xe8dabc)
          }
        }
      }
      box(center, 1.863, 0.186, caseWidth + 0.064, 0.095, 0.402, metal)
    }
  }
  if ((old || w.seed % 3 === 0) && !(p.elevation && w.m > 1695 && w.m < 1980)) {
    const anchor = width * (w.seed % 2 ? 0.235 : -0.235)
    const count = 15
    for (let k = 0; k < count; k++) {
      const a = anchor + (k / count - 0.5) * s,
        b = a + s / count
      const col = k % 2 ? awning : 0xf0ddbd
      quad(
        [a, doorTop + 0.063, 0.017],
        [b, doorTop + 0.063, 0.017],
        [b, doorTop - 0.203, 1.07],
        [a, doorTop - 0.203, 1.07],
        col,
      )
      quad(
        [a, doorTop - 0.203, 1.07],
        [b, doorTop - 0.203, 1.07],
        [b - 0.034, doorTop - 0.332, 1.07],
        [a + 0.034, doorTop - 0.332, 1.07],
        col,
      )
    }
    for (const sign of [-1, 1])
      box(anchor + sign * width * 0.242, doorTop - 0.074, 0.532, 0.043, 0.041, 1.096, iron, 0.249)
  }
  if (old && w.dist < 12) {
    box(0, h - 0.231, 0.103, width, 0.086, 0.297, trim)
    for (let j = 0; j < 18; j++)
      box(((j - 8.5) * width) / 18, h - 0.201, 0.171, 0.122, 0.149, 0.189, 0xc9ad86)
  }
  if (p.elevation) return upperFloor(w, p, box, quad, 3.3, stencil)
  for (let i = 0; i < rows; i++) {
    const f = (step * (h - 0.115)) / 512
    const y = h - (i + 1) * f
    box(0, y + 0.042, 0.105, width, 0.163, 0.36, trim)
    if (t === 6 || t === 3) {
      box(0, y + 0.11, 0.17, width - 0.19, 0.24, 0.4, t === 6 ? 0x28485c : 0xb62536)
    }
    for (let j = 0; j < bays; j++) {
      const x = width * ((j + 0.5) / bays - 0.5)
      const sw = (width / bays) * (old ? 0.47 : t === 6 ? 0.94 : 0.82)
      const bottom = y + f * (old ? 0.15 : 0.21)
      box(x, bottom, 0.114, sw + 0.23, 0.12, 0.26, trim)
      box(x, y + f * 0.845, 0.07, sw + 0.18, 0.12, 0.193, trim)
      if (old) {
        for (const side of [-1, 1])
          box(x + side * (sw / 2 + 0.075), y + f * 0.512, 0.065, 0.115, f * 0.68, 0.155, trim)
        box(x, bottom + 0.04, 0.31, sw + 0.35, 0.12, 0.77, 0xc4aa86)
        box(x, bottom + 0.92, 0.65, sw + 0.29, 0.074, 0.071, metal)
        for (const side of [-1, 1]) {
          box(x + side * (sw / 2 + 0.147), bottom + 0.92, 0.34, 0.054, 0.061, 0.649, metal)
          box(x + side * sw * 0.342, bottom - 0.108, 0.184, 0.135, 0.273, 0.403, trim)
        }
        box(x, y + f * 0.903, 0.094, sw + 0.47, 0.126, 0.24, trim)
        box(x, y + f * 0.854, 0.142, 0.21, 0.291, 0.27, 0xf3e0c2)
        if (t === 11) {
          for (const sign of [-1, 1]) {
            const apex = y + f * 0.991
            const end = x + sign * (sw * 0.5 + 0.214),
              by = y + f * 0.906
            quad([x, apex, 0.188], [x, by, 0.188], [end, by, 0.188], [x, apex, 0.188], 0xc4a478)
            quad(
              [x, apex, 0.239],
              [end, by, 0.239],
              [end, by + 0.062, 0.239],
              [x, apex + 0.062, 0.239],
              0xf4e3bc,
            )
          }
        }
        for (const sign of [-1, 1]) {
          const a = x + sign * (sw * 0.5 + 0.088)
          box(a, y + f * 0.781, 0.103, 0.189, 0.143, 0.231, trim)
          box(a, bottom + 0.157, 0.117, 0.187, 0.198, 0.225, 0xe2bf97)
        }
        for (let k = 0; k < 9; k++) {
          const a = x + ((k - 4) * (sw + 0.248)) / 8
          box(a, bottom + 0.46, 0.65, 0.03, 0.9, 0.03, metal)
          quad(
            [a - 0.081, bottom + 0.52, 0.65],
            [a, bottom + 0.696, 0.65],
            [a + 0.081, bottom + 0.52, 0.65],
            [a, bottom + 0.348, 0.65],
            metal,
          )
        }
      } else {
        const metal = t === 6 || t === 2 ? 0x2a3035 : 0xbcb7a9
        const z = t === 2 || t === 3 ? 0.181 : 0.08
        for (let k = -2; k <= 2; k++)
          box(
            x + (k * sw) / 4,
            bottom + f * 0.31,
            z * 0.49,
            k === 0 ? 0.073 : 0.037,
            f * 0.62,
            z,
            metal,
          )
        box(x, bottom + f * 0.459, z * 0.55, sw, 0.045, z, metal)
        if (t === 2 || t === 3) {
          box(x, bottom - 0.113, 0.141, sw + 0.246, 0.18, 0.38, t === 2 ? 0xe2e0d6 : 0xb13341)
          box(x, bottom - 0.192, 0.155, sw + 0.274, 0.022, 0.41, 0x846457)
        }
      }
    }
  }
}

const pigments = [
  0xd53854, 0xb93a87, 0xdda72d, 0x275980, 0x318271, 0x6c408a, 0xed6847, 0x5aa3b1, 0xdbcea3,
]
const iron = 0x39353a,
  wood = 0x915736,
  paleWood = 0xc48854
function face(q, x, y, z, w, h, c) {
  q(
    [x - w * 0.5, y - h * 0.5, z],
    [x + w * 0.5, y - h * 0.5, z],
    [x + w * 0.5, y + h * 0.5, z],
    [x - w * 0.5, y + h * 0.5, z],
    c,
  )
}
function market(w, p, box, q) {
  const r = random(w.seed + 735),
    length = p.deep ? 2.76 : 1.17
  const s = w.width / 2
  const n = Math.max(1, Math.round(w.width / 3.58))
  const span = w.width / n
  const zinc = 0xb1aea6
  const red = 0xcd2833
  const c = [red, 0x325d9d, 0xe6d9bf, 0xd95632, red, 0x254b8c, 0xfbebe2, 0xb72634]
  const start = Math.max(0, p.index + (p.deep ? 0 : 2))
  const zTop = (w.h ?? p.h) + 0.328
  const lip = (w.h ?? p.h) - 0.407
  // The second row of stalls is seen mostly from above. Its height is clipped
  // by the block generator, independently of the source shop profile.
  if (w.dist >= 16) {
    box(0, lip, 0.437, w.width, 0.087, 0.958, 0x9b9997, 0.131)
    box(0, lip - 0.113, 0.861, w.width, 0.146, 0.07, c[start % c.length])
    return
  }
  box(0, 0.077, length * 0.477, w.width, 0.151, length * 0.954, 0x837971)
  box(0, 0.159, length * 0.346, w.width, 0.009, length * 0.69, 0x645955)
  box(0, lip - 0.09, length * 0.74, w.width, 0.09, 0.134, iron)
  const flowers = w.m < 1522
  const across = w.m < 1504 || w.m > 1594
  const shades = [
    [0xc52f37, 0xf35b55],
    [0x2a649f, 0x407eb3],
    [0xeee5cf, 0xfff3d9],
    [0xe4ad8e, 0xffcca2],
    [0x244f88, 0x36689f],
    [0x9a3736, 0xca5544],
    [0x337e7d, 0x56a499],
    [0xe7dfd3, 0xf5ede4],
    [0x315f9d, 0x387abb],
    [0xcc6c41, 0xe8875a],
    [0xede2ce, 0xffead6],
    [0xb82733, 0xde4345],
  ]
  // Bent steel supports and tension wires for the open-air flower market.
  if (p.deep || flowers) {
    for (let j = 0; j < 4; j++) {
      const a = (j / 4 - 0.5) * w.width,
        d = length * 0.395
      const h = 4.16 + 0.139 * Math.sin(j * 2.41)
      box(a, (h + lip) / 2, d, 0.036, h - lip, 0.038, iron)
      box(a, h, d - 0.069, 0.031, 0.044, 0.161, iron)
      box(a, h - 0.073, d - 0.132, 0.031, 0.168, 0.031, iron)
      for (let k = 0; k < 6; k++) {
        const wire = (k, offset) => [
          a + ((w.width / 4) * k) / 6,
          h +
            ((Math.sin((j + 1) * 2.41) - Math.sin(j * 2.41)) * 0.139 * k) / 6 -
            0.117 * Math.sin((k * Math.PI) / 6) +
            offset,
          d,
        ]
        q(wire(k, 0), wire(k + 1, 0), wire(k + 1, 0.014), wire(k, 0.014), 0x3e3537)
      }
    }
  }
  box(0, zTop - 0.158, 0.12, w.width, 0.282, 0.277, 0x807466)
  // Folded ridges on the sloping sheets of zinc. Every second bay has a tarpaulin extension.
  const folds = Math.round(w.width / 0.129)
  const reach = (across ? 0.962 : 0.793) * length
  const ridge = 3.66
  const peak = zTop + 0.646
  box(0, peak + 0.022, -ridge, w.width + 0.072, 0.107, 0.187, 0xbfc3be)
  q([-s, peak, -ridge], [s, peak, -ridge], [s, zTop, -7.54], [-s, zTop, -7.54], 0xb7b9b3)
  for (const a of [s, -s])
    q([a, zTop, 0], [a, peak, -ridge], [a, zTop, -7.54], [a, zTop - 0.224, 0], 0xa9aaa5)
  box(0, zTop - 0.176, -7.475, w.width, 0.416, 0.156, 0x948b79)
  for (let i = 0; i < folds; i++) {
    const a = -s + (w.width * i) / folds,
      b = a + w.width / folds
    const group = Math.floor(i / 7)
    const shade = [0xc2cac8, 0xdddcd4, 0xd9d6cf, 0xa9b4bc, 0xd6d8d3, 0xc6c7bd][(group + start) % 6]
    const point = (x, d, y) => [
      x,
      zTop - (zTop - lip) * d + y,
      0.038 + d * (reach + 0.086 * Math.sin(group * 1.88 + start)),
    ]
    const ridgePoint = (x, h) => [x, peak + h, -ridge]
    q(ridgePoint(a, 0), ridgePoint(b - 0.041, 0), point(b - 0.041, 0, 0), point(a, 0, 0), shade)
    q(
      ridgePoint(b - 0.041, 0),
      ridgePoint(b - 0.021, 0.048),
      point(b - 0.021, 0, 0.048),
      point(b - 0.041, 0, 0),
      0x9b9f9e,
    )
    q(
      ridgePoint(b - 0.021, 0.048),
      ridgePoint(b, 0),
      point(b, 0, 0),
      point(b - 0.021, 0, 0.048),
      0xdeddda,
    )
    q(point(a, 0, 0), point(b - 0.042, 0, 0), point(b - 0.042, 1, 0), point(a, 1, 0), shade)
    q(
      point(b - 0.042, 0, 0),
      point(b - 0.02, 0, 0.051),
      point(b - 0.02, 1, 0.051),
      point(b - 0.042, 1, 0),
      zinc,
    )
    q(
      point(b - 0.02, 0, 0.051),
      point(b, 0, 0),
      point(b, 1, 0),
      point(b - 0.02, 1, 0.051),
      0xa0a39e,
    )
  }
  for (let j = 0; j < n; j++) {
    const x = -s + (j + 0.5) * span
    const key = Math.round(w.m * 1.781) + j * 7 + (p.deep ? 11 : 0)
    const entrance = flowers && w.m < 1504
    const k = p.flowerAvenue
      ? j === 0 && w.m < 1469
        ? 2
        : 0
      : entrance
        ? (w.m < 1495 ? [1, 2, 3] : [0, 0, 11])[j % 3]
        : flowers
          ? (p.deep ? [4, 2, 0] : [1, 3, 2])[j % 3]
          : (key + start * 3) % shades.length
    const [shade, highlight] = shades[k]
    const closed = p.flowerAvenue
      ? 0
      : entrance
        ? (w.m < 1495 ? [1, 3, 2] : [0, 0, 0])[j % 3]
        : flowers
          ? (p.deep ? [1, 2, 0] : [2, 0, 3])[j % 3]
          : key % 7 === 0
            ? 1
            : key % 4 === 1
              ? 2
              : 0
    const id = p.flowerAvenue || (flowers && j !== 1) ? 0 : (key + start) % 5
    const d = p.flowerAvenue
      ? 1.68 + r() * 0.132
      : length * (p.deep ? 0.798 + r() * 0.068 : across ? 1.037 + r() * 0.147 : 0.552 + r() * 0.069)
    const h = 0.737 + r() * 0.328
    const y = lip - 0.098 - r() * 0.229
    const frameX = x - span * 0.48
    box(frameX, y * 0.5, d - 0.14, 0.052, y, 0.052, iron)
    box(frameX, lip * 0.5, 0.183, 0.079, lip, 0.079, wood)
    box(
      frameX,
      (y + zTop) * 0.5,
      d * 0.49,
      0.053,
      0.064,
      Math.hypot(d, zTop - y),
      iron,
      -Math.atan2(zTop - y, d),
    )
    box(x, y - 0.049, d - 0.136, span, 0.039, 0.043, 0x594d42)
    if (j === n - 1) box(x + span * 0.48, y * 0.5, d - 0.14, 0.052, y, 0.052, iron)
    marketCanvas(q, box, x, y, d, span + 0.054, lip, reach, shade, highlight, key, closed)
    if (p.deep && !closed && ((j === 0 && start % 2 === 0) || (j === 2 && start % 2)))
      marketUmbrella(box, q, x + 0.153, d - 0.231, 2.762 + r() * 0.089, 1.207 + r() * 0.167, key)
    if (closed === 1) {
      box(x, 0.511, d - 0.513, span * 0.628, 0.667, 0.723, shade)
      continue
    }
    if (w.m > 1523 && w.m < 1594 && (key % 5 === 2 || key % 5 === 3)) {
      mercaderia({ box, q, key, x, d, y, span, h, side: w.side })
      continue
    }
    box(x, 2.32, d * 0.4, span - 0.3, 0.033, 0.033, iron)
    if (p.deep && id === 2) {
      for (let k = 0; k < 5; k++) {
        const u = x + (k - 2) * span * 0.17
        box(u, 1.79, d * 0.31, span * 0.161, 0.874, 0.045, pigments[(start + k * 2) % 9])
        for (let i = 0; i < 3; i++) {
          face(q, u, 1.428 + i * 0.093, d * 0.31 + 0.027, span * 0.16, 0.032, 0xf7ce91)
          face(q, u, 2.041 + i * 0.058, d * 0.31 + 0.027, span * 0.16, 0.023, 0xf1b453)
        }
      }
    }
    if (id === 1 || id === 4) {
      for (let k = 0; k < 5; k++)
        shirt(
          q,
          x + (k - 2) * span * 0.168,
          2.27,
          d * 0.4 + r() * 0.167,
          span * 0.132,
          pigments[(k * 2 + start) % 9],
        )
    } else if (flowers) {
      for (let k = 0; k < 5; k++) {
        const a = x + (k - 2) * span * 0.167
        const b = 1.431 + r() * 0.506
        box(a, (2.315 + b) / 2, d * 0.407, 0.015, 2.32 - b, 0.014, 0x88847b)
        flowerCluster(
          q,
          r,
          a,
          b,
          d * 0.407,
          0.195,
          [0xdb303c, 0xebaf35, 0xd95b47, 0xeac5ae, 0xed9e25][k],
        )
      }
    } else {
      // Pennants behind produce and bouquets.
      for (let k = 0; k < 8; k++) {
        const u = x + (k - 3.5) * span * 0.116
        const dy = 2.22 - 0.12 * Math.sin(k * 0.45)
        q(
          [u - 0.126, dy, d * 0.42],
          [u + 0.126, dy, d * 0.42],
          [u + 0.012, dy - 0.205, d * 0.44],
          [u - 0.014, dy - 0.205, d * 0.44],
          pigments[(k + start) % 9],
        )
      }
    }
    const depth = p.deep ? 0.943 : 0.503
    const front = p.deep ? d - (0.171 + r() * 0.433) : across ? 0.83 : 0.553 + r() * 0.039
    const width = span * (0.649 + r() * 0.195)
    if (p.deep && key % 3 !== 1)
      produceBins(q, box, x + width * 0.342, Math.min(2.123, front + 0.242), key)
    if (p.deep && key % 3 === 0)
      produceBins(q, box, x - width * 0.261, Math.min(2.104, front + 0.219), key + 2)
    for (const a of [-1, 1]) {
      box(x + a * width * 0.447, (h + 0.14) * 0.5, front - 0.119, 0.064, h - 0.13, 0.063, iron)
      box(
        x + a * width * 0.447,
        (h + 0.14) * 0.5,
        front - depth + 0.07,
        0.064,
        h - 0.13,
        0.063,
        iron,
      )
    }
    box(x, h, front - depth * 0.5, width, 0.086, depth, paleWood)
    if (flowers || id === 4 || id === 2) {
      const col = flowers ? [0x23375a, 0xd8d8ca, 0x35486c][j % 3] : id === 4 ? 0x284364 : 0x893841
      for (let k = 0; k < 21; k++) {
        const p = (k, t) => [
          x + width * (k / 21 - 0.5),
          h + 0.054 - t * (0.48 + 0.055 * Math.sin(k * 0.6 + j)),
          front + 0.044 + Math.sin(k * 2.4 + j) * 0.045 * t,
        ]
        q(p(k, 0), p(k + 1, 0), p(k + 1, 1), p(k, 1), col)
        q(p(k, 0.879), p(k + 1, 0.879), p(k + 1, 0.911), p(k, 0.911), 0xcbb68c)
      }
    }
    box(x, h - 0.23, front - 0.139, width - 0.038, 0.364, 0.15, id === 1 ? 0x215896 : wood)
    for (let k = 0; k < 3; k++)
      face(
        q,
        x,
        h - 0.344 + k * 0.109,
        front - 0.055,
        width - 0.09,
        0.018,
        id === 1 ? 0xe3cda8 : 0x5f3d2b,
      )
    if (p.deep) {
      for (let k = 0; k < 3; k++) {
        const xx = x + (k - 1) * width * 0.305
        const col = [0x344657, 0x324f42, 0x663c2f][(k + start) % 3]
        box(xx, 0.287, front - 0.425, width * 0.293, 0.261, 0.612, col)
        for (let l = 0; l < 8; l++)
          face(
            q,
            xx + (l - 3.5) * width * 0.031,
            0.278,
            front - 0.114,
            width * 0.016,
            0.145,
            0x211e24,
          )
      }
    }
    if (id === 1 || id === 4) {
      for (let l = 0; l < 5; l++) {
        const xx = x + (l - 2) * width * 0.18
        for (let k = 0; k < 3 + (l % 2); k++) {
          const hue = pigments[(start + l * 3 + k) % 9]
          box(
            xx,
            h + 0.085 + k * 0.071,
            front - depth * 0.45,
            width * 0.169,
            0.067,
            depth * 0.84,
            hue,
          )
          face(q, xx, h + 0.095 + k * 0.071, front - depth * 0.023, width * 0.108, 0.017, 0xfbc592)
        }
      }
    } else {
      for (let l = 0; l < 4; l++) {
        const xx = x + (l - 1.5) * width * 0.236
        if (id === 0 && l !== 3) {
          bouquet(q, box, r, xx, h + 0.036, front - depth * 0.416, pigments[(3 * l + start) % 9])
          if (flowers && (p.deep || across))
            bouquet(q, box, r, xx + 0.204, 0.153, front + 0.15, pigments[(l + start + 2) % 9])
        } else {
          const col = [0xd84425, 0xf39325, 0xb0ba35, 0x88a948, 0xebc536, 0x902744][
            (l + j + start) % 6
          ]
          box(xx, h + 0.125, front - depth * 0.496, width * 0.221, 0.173, depth * 0.88, 0x9d663d)
          face(q, xx, h + 0.132, front - depth * 0.048, width * 0.19, 0.026, 0xda9a5a)
          for (let i = 0; i < 4; i++)
            for (let k = 0; k < 3; k++) {
              const u = xx + (i - 1.5) * width * 0.049
              const d0 = front - depth * (0.19 + 0.277 * k)
              gem(q, u, h + 0.248 + r() * 0.049, d0, 0.078 + r() * 0.014, col)
            }
          if ((l + j) % 2)
            for (let i = 0; i < 3; i++)
              gem(q, xx + (i - 1) * width * 0.049, h + 0.378, front - depth * 0.42, 0.075, col)
        }
      }
    }
  }
}
function shirt(q, x, y, z, w, c) {
  const point = (u, v, d = 0) => [x + u * w, y - v * w, z + d * w]
  q(
    point(-0.402, 0.12),
    point(0.402, 0.12),
    point(0.415, 1.117, 0.106),
    point(-0.423, 1.117, 0.106),
    c,
  )
  for (const s of [-1, 1]) {
    q(
      point(s * 0.186, 0.034),
      point(s * 0.652, 0.307),
      point(s * 0.528, 0.571, 0.075),
      point(s * 0.214, 0.386, 0.053),
      c,
    )
    q(
      point(s * 0.186, 0.034, 0.021),
      point(0, 0.159, 0.041),
      point(0, 0.236, 0.059),
      point(s * 0.212, 0.105, 0.039),
      0xe8d9ae,
    )
  }
  face(q, x, y - w * 0.94, z + w * 0.117, w * 0.793, w * 0.068, 0xf3d49b)
  face(q, x, y - w * 0.761, z + w * 0.09, w * 0.794, w * 0.029, 0xe2c1ac)
}
function gem(q, x, y, z, r, c) {
  const points = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
    [1, 0],
  ]
  for (let k = 0; k < 4; k++) {
    const [a, b] = points[k],
      [u, v] = points[k + 1]
    q(
      [x + a * r * 0.479, y + r * 0.825, z + b * r * 0.479],
      [x + a * r, y, z + b * r],
      [x + u * r, y, z + v * r],
      [x + u * r * 0.479, y + r * 0.825, z + v * r * 0.479],
      c,
    )
    q(
      [x + a * r, y, z + b * r],
      [x + a * r * 0.419, y - r * 0.78, z + b * r * 0.419],
      [x + u * r * 0.419, y - r * 0.78, z + v * r * 0.419],
      [x + u * r, y, z + v * r],
      c,
    )
  }
  const t = r * 0.479,
    Y = y + r * 0.825
  q([x - t, Y, z], [x, Y, z + t], [x + t, Y, z], [x, Y, z - t], c)
}
function bouquet(q, box, r, x, y, z, c) {
  const col = [0x779c27, 0x39864f, 0x487a5f, 0x903d37][Math.floor(r() * 4)]
  const rim = (k, rad, h) => [
    x + rad * Math.cos((k * Math.PI) / 5),
    y + h,
    z + rad * Math.sin((k * Math.PI) / 5),
  ]
  for (let k = 0; k < 10; k++) {
    q(rim(k, 0.105, 0), rim(k + 1, 0.105, 0), rim(k + 1, 0.15, 0.319), rim(k, 0.15, 0.319), col)
    q(
      rim(k, 0.162, 0.303),
      rim(k + 1, 0.162, 0.303),
      rim(k + 1, 0.162, 0.337),
      rim(k, 0.162, 0.337),
      0x739f45,
    )
    const b = 0.518 + r() * 0.17
    q(
      rim(k - 0.36, 0.068, 0.269),
      rim(k + 0.37, 0.068, 0.269),
      rim(k, 0.213, b),
      rim(k - 0.11, 0.193, b),
      0x516b23,
    )
    q(
      rim(k + 0.1, 0.093, 0.368),
      rim(k + 0.56, 0.166, 0.449),
      rim(k + 0.29, 0.26, 0.59),
      rim(k, 0.174, 0.504),
      k % 2 ? 0x748532 : 0x447031,
    )
  }
  flowerCluster(q, r, x, y + 0.619, z, 0.243, c)
}
function flowerCluster(q, r, x, y, z, rad, c) {
  for (let j = 0; j < 21; j++) {
    const a = j * 2.4,
      d = rad * Math.sqrt(j / 21),
      b = rad * (0.55 - j * 0.034)
    const X = x + d * Math.sin(a),
      Z = z + 0.82 * d * Math.cos(a)
    const Y = y + b + r() * 0.063
    const p = (k, t, f) => [
      X + Math.cos(k) * t * rad,
      Y + Math.sin(k) * t * rad * 0.74 + f,
      Z - Math.sin(k) * t * rad * 0.682 + f,
    ]
    for (let k = 0; k < 5; k++) {
      const angle = a + 1.2566 * k
      q(
        p(angle, 0, 0),
        p(angle - 0.617, 0.215, 0.012),
        p(angle, 0.304, 0.025),
        p(angle + 0.617, 0.216, 0.015),
        j % 4 ? c : 0xfde2c5,
      )
    }
    q(
      p(0, 0.106, 0.022),
      p(1.57, 0.107, 0.027),
      p(3.14, 0.113, 0.026),
      p(4.71, 0.107, 0.024),
      0xf0bf3d,
    )
  }
}
function pagador(w, p, box, q) {
  const ww = w.width,
    s = ww / 2
  const { h } = p
  const x = (u) => (0.5 - u / 512) * ww
  const rand = random(w.seed + 153)
  const eave = p.tile === 0 ? 0x417578 : 0x433525
  box(0, h - 0.063, 0.202, ww, 0.14, 0.53, eave)
  box(0, h - 0.18, 0.069, ww, 0.108, 0.216, 0x855c39)
  for (let i = 0; i < ww / 0.37; i++)
    box(-s + i * 0.37, h - 0.192, 0.247, 0.082, 0.106, 0.551, wood, 0.105)
  // Courses of weathered clay half-pipes along the visible edge of the hipped roof.
  const columns = Math.round((ww + 0.62) / 0.209),
    step = (ww + 0.62) / columns
  const corner = p.secondary ? -w.side : w.side
  for (let i = 0; i < columns; i++) {
    const c = [0xb88e75, 0xb6957f, 0xbda591, 0xce9e80, 0xc19478, 0x99765b][Math.floor(rand() * 6)]
    const tile = (k, t) => {
      const a = (s + 0.62 - step * (i + k / 4)) * corner
      const depth = Math.min(t, 0.62 + s - a * corner)
      return [a, h + 0.112 + 0.529 * depth + 0.077 * Math.sin((k * Math.PI) / 4), 0.623 - depth]
    }
    for (let k = 0; k < 4; k++) {
      for (let j = 0; j < 6; j++) {
        if ((i + 1) * step < j * 0.723) break
        const d = j * 0.723,
          t = d + 0.723
        q(tile(k, d), tile(k + 1, d), tile(k + 1, t), tile(k, t), j % 2 && i % 3 ? 0xad846f : c)
        const a = tile(k, d),
          b = tile(k + 1, d)
        q(
          [a[0], a[1] + 0.005, a[2] + 0.006],
          [b[0], b[1] + 0.005, b[2] + 0.006],
          [b[0], b[1] + 0.008, b[2] - 0.031],
          [a[0], a[1] + 0.008, a[2] - 0.031],
          0x673825,
        )
      }
    }
  }
  const a = corner * (s + 0.62),
    b = corner * (s - 3.72)
  q(
    [a, h + 0.131, 0.622],
    [-corner * s, h + 0.131, 0.622],
    [-corner * s, h + 2.381, -3.716],
    [b, h + 2.381, -3.716],
    0x764735,
  )
  q(
    [a, h + 0.214, 0.62],
    [a - 0.136 * corner, h + 0.214, 0.62],
    [b - 0.136 * corner, h + 2.505, -3.72],
    [b, h + 2.505, -3.72],
    0x875036,
  )
  box(-corner * 1.86, h + 2.417, -3.693, ww - 3.68, 0.197, 0.203, 0x774a35)
  q(
    [b, h + 2.417, -3.716],
    [-corner * s, h + 2.417, -3.716],
    [-corner * s, h + 0.28, -7.385],
    [b, h + 0.28, -7.385],
    0x8e543c,
  )
  q(
    [-corner * s, h + 0.146, 0.622],
    [-corner * s, h + 2.42, -3.716],
    [-corner * s, h + 0.28, -7.385],
    [-corner * s, h + 0.146, -7.385],
    0xb08e6e,
  )
  box(0, h + 0.029, 0.269, ww, 0.133, 0.546, 0x593626)
  box(corner * (s + 0.295), h + 0.025, 0.293, 0.651, 0.171, 0.608, 0x624532)
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 24; k++) {
      const wire = (i, t) => [
        -s + (i * ww) / 24,
        h - 0.151 - 0.094 * Math.sin((Math.PI * i) / 24) - j * 0.036 + t,
        0.343,
      ]
      q(wire(k, 0), wire(k + 1, 0), wire(k + 1, 0.013), wire(k, 0.013), 0x302527)
    }
  if (p.secondary) return sideStore(w, p, box, q, rand)
  if (p.tile === 0) {
    pagadorWires(q, box, s)
    for (const u of [6, 137, 157, 318, 433, 503]) {
      box(x(u), 1.59, 0.057, 0.123, 3, 0.14, u < 140 ? 0xe2cfaf : 0x982824)
      box(x(u), 0.311, 0.059, 0.211, 0.438, 0.183, 0x795b47)
    }
    for (const u of [10, 132]) box(x(u), 2.626, 0.067, 0.057, 0.562, 0.1, 0xd2b981)
    for (const y of [2.34, 2.94]) box(x(71), y, 0.059, ww * 0.245, 0.052, 0.102, 0xe0cdad)
    for (const u of [18, 124]) box(x(u), 1.354, 0.119, 0.107, 2.27, 0.233, 0xbfaf95)
    box(x(71), 0.161, 0.24, ww * 0.215, 0.13, 0.49, 0x827469)
    for (const side of [-1, 1]) {
      const u = x(71) + side * ww * 0.042
      box(u, 1.246, 0.065, 0.039, 2.113, 0.087, 0x291c1b)
      box(u - side * 0.094, 1.083, 0.063, 0.023, 0.254, 0.035, 0xb09b79)
    }
    box(x(149), 0.467, 0.337, 0.596, 0.672, 0.593, 0x7c9641)
    for (const b of [0.378, 0.746]) box(x(149), b, 0.34, 0.623, 0.044, 0.627, 0x9da958)
    for (let k = 0; k < 12; k++)
      face(q, x(153) + 0.143 * Math.sin(k * 2), 0.219 + 0.031 * k, 0.641, 0.038, 0.106, 0x415331)
    for (let j = 0; j < 4; j++) {
      const u = 162 + j * 68
      const a = x(u),
        b = x(u + 68)
      const shade = j >= 2 ? 0x1e315e : 0x834050
      q([a, 2.378, 0.048], [b, 2.378, 0.048], [b, 2.19, 0.963], [a, 2.19, 0.963], shade)
      box((a + b) * 0.5, 2.117, 0.955, a - b, 0.138, 0.024, shade)
      box(a, 2.273, 0.492, 0.044, 0.042, 0.964, 0x474548, 0.174)
      if (j === 2) {
        box((a + b) * 0.5, 1.213, 0.116, a - b - 0.032, 2.132, 0.089, 0x25202a)
        box(a - 0.329, 1.296, 0.248, 0.711, 1.896, 0.151, 0xa72635)
        for (let i = 0; i < 4; i++)
          for (let k = 0; k < 2; k++) {
            const xx = a - 0.166 - k * 0.319,
              y = 0.614 + i * 0.437
            box(xx, y, 0.344, 0.239, 0.347, 0.031, 0xe4e5e2)
            box(xx, y + 0.011, 0.367, 0.227, 0.305, 0.022, 0x202332)
            for (let r = 0; r < 3; r++)
              face(
                q,
                xx,
                y + 0.011 + r * 0.085,
                0.382,
                0.177,
                0.071,
                [0x278fbe, 0x3566ac, 0x7aa5c4][r],
              )
          }
        for (let i = 0; i < 9; i++) {
          const pt = (j, h) => [a - (j * (a - b)) / 9, h, 0.991]
          q(pt(i, 2.159), pt(i + 1, 2.159), pt(i + 0.505, 2.019), pt(i + 0.495, 2.019), 0xe0ddd8)
        }
        continue
      }
      if (j === 3) {
        box((a + b) * 0.5, 1.981, 0.373, a - b, 0.028, 0.042, iron)
        for (let n = 0; n < 3; n++)
          shirt(
            q,
            a - ((n + 0.49) * (a - b)) / 3,
            1.98,
            0.39,
            0.35,
            [0xba533f, 0x6b3651, 0x244169][n],
          )
        continue
      }
      box((a + b) * 0.5, 0.598, 0.313, a - b - 0.09, 0.942, 0.616, j === 2 ? 0x104168 : 0x52332e)
      for (let i = 0; i < 10; i++) {
        const xx = a - ((i + 0.52) * (a - b)) / 10
        for (let k = 0; k < 8; k++) {
          const y = 0.231 + k * 0.094
          face(q, xx, y, 0.633, (a - b) * 0.082, 0.08, pigments[Math.floor(rand() * 9)])
          face(q, xx, y, 0.635, (a - b) * 0.067, 0.023, 0xe9d5ab)
        }
      }
      box((a + b) * 0.5, 1.076, 0.32, a - b - 0.014, 0.076, 0.668, 0x886045)
      if (j === 2) {
        for (let n = 0; n < 3; n++)
          bouquet(q, box, rand, (a + b) * 0.5 + (n - 1) * 0.419, 1.102, 0.324, pigments[n])
      } else {
        for (let n = 0; n < 13; n++) {
          const xx = a - ((n + 0.8) * (a - b)) / 13.3,
            ht = 0.199 + rand() * 0.156
          box(xx, 1.746, 0.32, 0.009, 0.557, 0.009, 0xb19556)
          for (let k = 0; k < 6; k++) {
            const x0 = xx + 0.03 * Math.sin(k * 1.14 + n)
            face(q, x0, 1.469 + k * 0.085, 0.335, 0.071, 0.076, pigments[(n + k) % 9])
            face(q, x0, 1.466 + k * 0.085, 0.344, 0.047, 0.023, 0xffe2bb)
          }
          box(
            xx,
            1.109 + ht * 0.5,
            0.371,
            (a - b) / 14.1,
            ht,
            0.324,
            pigments[Math.floor(rand() * 9)],
          )
          face(q, xx, 1.209, 0.541, 0.074, 0.02, 0xf9ebe1)
        }
      }
    }
    box(x(157), 1.179, 0.867, 0.047, 2.144, 0.047, iron)
  } else {
    for (let j = 0; j < 4; j++)
      box(
        x(133),
        3.297 - j * 0.072,
        0.065,
        ww * 0.531,
        0.058,
        0.109 + j * 0.049,
        j % 2 ? 0xd2ae83 : 0x946744,
      )
    for (let j = 0; j < 3; j++)
      box(x(83), 2.805 - j * 0.076, 0.112, ww * 0.294, 0.069, 0.26 - j * 0.048, 0x895b35)
    for (const u of [14, 152, 261]) {
      box(x(u), 1.436, 0.062, 0.158, 2.658, 0.165, 0xbc976a)
      box(x(u), 0.37, 0.085, 0.239, 0.49, 0.188, 0x796650)
    }
    for (let i = 0; i < 4; i++) {
      box(x(33 + i * 33), 1.361, 0.072, 0.018, 2.324, 0.074, 0x493625)
      box(x(55 + i * 18), 1.242, 0.111, 0.053, 0.137, 0.061, 0xc6994c)
    }
    for (const u of [379, 507]) box(x(u), 1.744, 0.087, 0.094, 3.291, 0.235, 0x223267)
    for (const y of [2.658, 3.28]) box(x(443), y, 0.097, ww * 0.25, 0.049, 0.253, 0x222947)
    for (let i = 0; i < 38; i++) {
      const a = x(386 + 2.88 * i)
      box(a, 0.791, 0.008, 0.012, 1.147, 0.013, 0x263978)
      box(a, 2.383, 0.008, 0.012, 0.415, 0.013, 0x263978)
    }
    box(x(312), 2.774, 0.086, 0.206, 0.169, 0.162, 0x473b37)
    box(x(312), 2.735, 0.183, 0.163, 0.088, 0.068, 0xfce6aa)
    box(x(443), 0.17, 0.138, ww * 0.224, 0.096, 0.322, 0x8b8477)
    box(x(443), 1.021, 0.054, 0.278, 0.058, 0.061, 0x141b3e)
    for (const y of [0.411, 1.222, 2.33])
      for (const u of [386, 496]) box(x(u), y, 0.033, 0.083, 0.116, 0.058, 0x1a264a)
    // Three closed wooden bays in the old plaster wall between Zens and
    // the blue kiosk. The end bay keeps the folded ochre blind.
    box(x(134), 1.61, 0.195, ww * 0.512, 3.019, 0.131, 0xbca989)
    for (const i of [0, 1, 2]) {
      const a = x(48 + i * 88),
        b = ww * 0.107
      box(a, 1.42, 0.258, b + 0.117, 2.711, 0.062, 0x624939)
      box(a, 1.448, 0.299, b, 2.604, 0.072, 0x883f33)
      for (let k = 0; k < 11; k++) {
        const t = a + b * (k / 11 - 0.46)
        face(q, t, 1.374, 0.349, b * 0.079, 2.352, [0x894130, 0x834234, 0x883e33][k % 3])
        box(t, 2.617, 0.369, 0.039, 0.201, 0.045, 0x713127)
      }
      face(q, a, 2.633, 0.351, b * 0.979, 0.198, 0x392e29)
      for (const dy of [0.489, 2.415]) box(a, dy, 0.365, b, 0.068, 0.052, 0x6f362b)
      box(a, 1.189, 0.348, 0.021, 2.337, 0.037, 0x542e29)
      for (const s of [-1, 1])
        for (const y of [0.593, 1.921])
          box(a + s * b * 0.48, y, 0.399, 0.109, 0.054, 0.034, 0x4c3931)
    }
    for (let k = 0; k < 230; k++) {
      const t = x(rand() * 264)
      face(
        q,
        t,
        0.342 + 1.732 * rand() ** 2,
        0.267,
        0.025 + 0.085 * rand(),
        0.031 + 0.094 * rand(),
        k % 3 ? 0xaa927c : 0xcebc9e,
      )
    }
    box(x(224), 2.561, 0.445, ww * 0.158, 0.489, 0.087, 0xb87d50, 0.129)
    box(x(224), 2.832, 0.357, ww * 0.166, 0.062, 0.257, 0x634431)
  }
}
// Short shop names on double-sided projecting plates, readable from either direction.
// Each row is a stroke of a small hand-lettered alphabet.
const letters = {
  A: '2567555',
  B: '6565656',
  C: '3444443',
  D: '6555556',
  E: '7446447',
  F: '7446444',
  G: '3445553',
  H: '5557555',
  I: '7222227',
  J: '7111152',
  K: '5546555',
  L: '4444447',
  M: '5775555',
  N: '5755555',
  O: '2555552',
  P: '6556444',
  Q: '2555573',
  R: '6556555',
  S: '3442116',
  T: '7222222',
  U: '5555557',
  V: '5555552',
  W: '5555775',
  X: '5552555',
  Y: '5552222',
  Z: '7112447',
  0: '2555552',
  1: '2622227',
  2: '6512447',
  3: '6112116',
  4: '5557111',
  5: '7446116',
  6: '3446552',
  7: '7112222',
  8: '2552552',
  9: '2553116',
}
export function stencil(q, word, width, height, pt, color) {
  if (q.texto) return q.texto(word, width, height, pt, color)
  const unit = 1 / (word.length * 4 - 1)
  for (let i = 0; i < word.length; i++) {
    const glyph = letters[word[i]]
    if (!glyph) continue
    for (let j = 0; j < 7; j++) {
      const bits = +glyph[j]
      for (let k = 0; k < 3; k++) {
        if (!(bits & (4 >> k))) continue
        const a = k
        while (k < 2 && bits & (2 >> k)) k++
        const u = ((i * 4 + a) * unit - 0.5) * width,
          v = ((i * 4 + k + 0.972) * unit - 0.5) * width
        const y = (0.5 - j / 7) * height,
          b = y - height * 0.145
        q(pt(u, b), pt(v, b), pt(v, y), pt(u, y), color)
      }
    }
  }
}

function shopSign(box, q, x, y, reach, h, words, paint, ink) {
  const z = 0.218 + reach / 2
  box(x, y, z, 0.109, h, reach, paint)
  for (const side of [-1, 1]) {
    box(x, y + side * (h * 0.5 + 0.017), z, 0.143, 0.038, reach + 0.058, 0x716254)
    box(x, y + side * (h * 0.5 + 0.017), 0.134, 0.094, 0.046, 0.312, iron)
    box(x, y, z + side * reach * 0.5, 0.135, h, 0.037, 0xa99165)
    for (let j = 0; j < words.length; j++) {
      const by = y + ((words.length - 1) * 0.5 - j) * h * 0.411
      stencil(
        q,
        words[j],
        reach * 0.819,
        h * (words.length === 1 ? 0.43 : 0.236),
        (u, v) => [x + 0.059 * side, by + v, z + side * u],
        ink,
      )
    }
  }
}
function streetTrim(w, p, box, q, y) {
  const { width: L, side, m } = w,
    { tile, h } = p
  const trim = [
    0xb7b1a7, 0x863231, 0xe1b88d, 0xd5844d, 0x476576, 0x7b5a43, 0, 0, 0x2c6667, 0x815737,
  ][tile - 2]
  const corner = m > 1707 && m < 1714 && side === 1
  const by = corner ? 3.1 : y + 0.469
  const index = Math.floor(m / 7.41)
  const a = side * (L * 0.5 - 0.423)
  const studied = p.elevation && m > 1695 && m < 1980
  if (studied) retail(w, p, box, q, stencil, shopSign)
  const specific = (
    side > 0
      ? [
          [1738, 'TIP TOP', 0xd0a191, 0x25372c],
          [1772, 'ROMAN', 0x244773, 0xece8d3],
          [1829, 'FARMACIA', 0x2d6c4d, 0xf4dbbc],
          [1842, 'ENTEL', 0x4e9db8, 0xffffff],
          [1970, 'EL COLOSO', 0xdac8a4, 0x614030],
          [1985, 'FARMACIA', 0xaa2c27, 0xffffff],
        ]
      : [
          [1752, 'SAN MIGUEL', 0x632e26, 0xe6bc74],
          [1768, 'VENTA CELULARES', 0x254577, 0xeae7cc],
          [1888, 'FARMACIA', 0xf2eece, 0x9a191c],
        ]
  ).find(([n]) => Math.abs(m - n) < 2.3)
  if (specific && !studied) {
    const [, word, bg, fg] = specific
    const at = side * (L * 0.5 - 0.59)
    shopSign(box, q, at, 3.08, 1.255, 0.611, [word], bg, fg)
    if (!w.shops || w.shops.length < 2) {
      const center = w.shops ? (-w.shops[0][0] * L) / 4 : 0
      const span = w.shops ? L * 0.49 : L * 0.983
      box(center, 2.917, 0.177, span, 0.766, 0.078, bg)
      stencil(
        q,
        word,
        Math.min(5.131, span * 0.72),
        0.347,
        (x, y) => [center - x, 2.922 + y, 0.221],
        fg,
      )
    }
    if (m > 1886 && m < 1891) {
      box(at, 5.178, 0.861, 0.146, 3.339, 0.526, bg)
      for (let k = 0; k < 8; k++)
        stencil(
          q,
          word[k],
          0.249,
          0.323,
          (u, v) => [at - 0.082, 6.54 - k * 0.392 + v, 0.861 - u],
          fg,
        )
    }
  } else if (corner && !studied) {
    box(0, 5.05, 0.046, L * 0.057, 9.932, 0.211, 0x66605d)
    for (let k = 0; k < 4; k++) box(0, 3.65 + k * 1.848, 0.157, L * 0.056, 0.023, 0.03, 0xc3c4ba)
    shopSign(box, q, -L * 0.397, 3.352, 1.28, 0.621, ['HOJAS', 'PENSION'], 0x63342e, 0xf9e0a9)
  } else if (!studied && (index + tile) % 3 === 0) {
    const word = {
      2: 'OPTICA',
      3: 'GALERIA',
      4: 'TRAJES',
      5: 'CALZADOS',
      6: 'HOSTAL',
      7: 'TELAS',
      10: 'BAZAR',
      11: 'HELADOS',
    }[tile]
    if (word) shopSign(box, q, a, by, 0.827, 0.411, [word], trim, 0xffeabd)
  }
  if (tile === 6 && L > 7 && (!studied || m > 1900)) {
    const x = L * 0.418
    box(x, 6.1, 0.203, 0.772, 5.401, 0.411, 0x273747)
    for (let j = 0; j < 6; j++)
      stencil(
        q,
        'HOSTAL'[j],
        0.397,
        0.587,
        (u, v) => [x - u, 8.037 - j * 0.764 + v, 0.422],
        0xeabc69,
      )
    for (const s of [-1, 1]) box(x + s * 0.377, 6.097, 0.423, 0.037, 5.424, 0.047, 0xb18d5b)
  }
  if (m > 1706 && m < 1754 && side < 0) {
    box(0, h - 0.264, 0.122, L, 0.269, 0.374, 0xb7a17a)
    for (let k = 0; k < L / 0.313; k++) {
      const x = L * 0.5 - (k + 0.5) * 0.313
      box(x, h - 0.446, 0.183, 0.111, 0.244, 0.341, 0x826344)
    }
  }
  // Rainwater downpipes with clips, an inspection hatch and bundled utility lines.
  if (index % 2 || m < 1740) {
    const u = -side * L * 0.479
    box(u, h * 0.49 + 0.049, 0.211, 0.067, h * 0.962, 0.079, 0x9b9690)
    box(u, 0.225, 0.244, 0.093, 0.237, 0.108, 0x736963, -0.481)
    for (let k = 0; k < h - 1.15; k += 2.294)
      box(u, 0.645 + k, 0.132, 0.117, 0.049, 0.287, 0x4e4943)
    box(u + side * 0.219, 1.481, 0.071, 0.274, 0.371, 0.133, 0x736a64)
    box(u + side * 0.219, 1.511, 0.143, 0.203, 0.161, 0.026, iron)
    box(u + side * 0.219, 1.531, 0.161, 0.161, 0.043, 0.011, 0xbeaf85)
  }
  if (m < 1754 || index % 3 === 1) {
    for (let j = 0; j < 3; j++) {
      const line = (k, t) => [
        L * (k / 16 - 0.5),
        3.772 + 0.043 * j + t - (0.31 + 0.173 * Math.sin(j + index)) * Math.sin((Math.PI * k) / 16),
        0.793 + 0.043 * j,
      ]
      for (let k = 0; k < 16; k++)
        q(line(k, 0), line(k + 1, 0), line(k + 1, 0.018), line(k, 0.018), 0x2e2622)
    }
    box(L * 0.495, 3.853, 0.43, 0.049, 0.042, 0.929, iron)
    box(L * 0.495, 3.853, 0.83, 0.051, 0.374, 0.05, iron)
  }
}

// Pagador has a separate side entrance, with painted shop walls continuing
// beyond it. The front-facing doors and signs occur only once at each corner.
function sideStore(w, p, box, q, r) {
  const L = w.width,
    s = L * 0.5
  const x = (t) => L * (0.5 - t)
  if (p.tile === 0) {
    box(0, 1.59, 0.044, L, 3.118, 0.074, 0xcbb089)
    box(x(0.837), 1.62, 0.103, L * 0.326, 3.068, 0.082, 0xa43835)
    box(0, 0.312, 0.141, L, 0.411, 0.084, 0x705447)
    for (let j = 0; j < 18; j++) {
      const a = (r() - 0.5) * L
      box(a, 2.892, 0.134, 0.056 + r() * 0.117, 0.422, 0.014, 0xad835c)
    }
    stencil(q, 'E U', L * 0.127, 0.39, (a, b) => [x(0.84) - a, 2.42 + b, 0.158], 0xe8cdab)
    stencil(q, 'VINCENT', L * 0.264, 0.523, (a, b) => [x(0.839) - a, 1.32 + b, 0.16], 0xf7d6b4)
    for (const t of [0.19, 0.546]) {
      box(x(t), 1.328, 0.123, L * 0.183, 2.442, 0.137, 0x743b33)
      for (let j = 0; j < 3; j++)
        box(x(t + 0.061 * (j - 1)), 1.326, 0.214, L * 0.053, 2.352, 0.061, 0x97473e)
      for (const y of [0.56, 2.11]) box(x(t), y, 0.231, L * 0.175, 0.094, 0.047, 0x593e32)
      box(x(t), 2.621, 0.174, L * 0.217, 0.138, 0.266, 0xc5ac8b)
    }
    box(x(0.36), 1.46, 0.153, L * 0.138, 1.981, 0.023, 0x2c6662)
    for (let k = 0; k < 4; k++)
      box(x(0.36), 1.057 + 0.24 * k, 0.172, L * 0.126, 0.089, 0.018, 0xd6ad54)
    for (let j = 0; j < 8; j++) {
      const t = 0.574 + j * 0.031
      shirt(q, x(t), 2.126, 0.324, 0.386, pigments[(j + 3) % 9])
      for (const u of [-1, 1]) box(x(t) + u * 0.068, 1.124, 0.338, 0.111, 1.161, 0.104, 0x253952)
    }
    box(x(0.685), 2.128, 0.333, L * 0.257, 0.044, 0.045, iron)
    return
  }
  box(0, 1.68, 0.034, L, 3.223, 0.051, 0xe5dfcd)
  box(x(0.191), 1.746, 0.059, L * 0.382, 3.26, 0.072, 0x2b4893)
  box(x(0.191), 0.391, 0.124, L * 0.382, 0.582, 0.103, 0x233a78)
  box(x(0.191), 0.71, 0.139, L * 0.384, 0.062, 0.14, 0x344d97)
  for (let j = 0; j < 3; j++) {
    const a = x(0.49 + 0.203 * j)
    box(a, 1.547, 0.131, L * 0.2, 2.839, 0.145, 0x26323a)
    for (let k = 0; k < 3; k++)
      box(a + L * (k - 1) * 0.064, 1.74, 0.216, 0.061 * L, 2.386, 0.033, 0x50747e)
    for (let k = 0; k < 5; k++) box(a, 1.365 + 0.284 * k, 0.24, L * 0.185, 0.039, 0.043, 0x7f9c9c)
    box(a, 3.019, 0.182, L * 0.213, 0.353, 0.441, 0x2e4854)
  }
  box(x(0.267), 2.051, 0.107, 1.57, 0.868, 0.034, 0x244389)
  stencil(q, 'TIGO', 1.37, 0.381, (u, v) => [x(0.267) - u, 2.07 + v, 0.133], 0xebebdb)
  for (let j = 0; j < 16; j++) {
    const pt = (k, d) => [
      x(0.267) + (0.494 + d) * Math.cos((Math.PI * k) / 16),
      1.851 - (0.199 + d) * Math.sin((Math.PI * k) / 16),
      0.154,
    ]
    q(pt(j, 0), pt(j + 1, 0), pt(j + 1, 0.047), pt(j, 0.047), 0xeeeeee)
  }
  for (let j = 0; j < 6; j++) {
    const a = x(0.073 + 0.022 * (j % 3)),
      y = 1.432 + 0.41 * Math.floor(j / 3)
    face(q, a, y, 0.138, 0.251, 0.371, 0xe6dcc3)
    face(q, a, y + 0.064, 0.145, 0.205, 0.17, pigments[j])
    for (let k = 0; k < 4; k++) face(q, a, y - 0.046 - 0.033 * k, 0.148, 0.211, 0.017, 0x3a373f)
  }
  box(s - 0.237, 1.64, 0.178, 0.092, 3.187, 0.094, iron)
  box(s - 0.052, 2.611, 0.108, 0.126, 0.347, 0.183, 0xa39482)
}

// The pole at the corner has both cross-street service drops and rings of
// surplus cable. All spans here terminate at a pole, an arm or a roof anchor.
function pagadorWires(q, box, s) {
  const red = 0x932f2f,
    grey = 0x343438
  box(-s, 3.71, 0.243, 0.051, 1.563, 0.058, grey)
  box(-s, 4.06, 0.251, 0.042, 0.048, 0.618, grey)
  for (let j = 0; j < 2; j++) {
    const z = j ? 9.235 : 0.662,
      y = j ? 6.27 : 6.92
    box(s + 0.814, y * 0.5, z, 0.113, y, 0.113, j ? 0x535344 : red)
    box(s + 0.814, 0.561, z, 0.149, 0.872, 0.145, 0x554540)
    for (const b of [y - 0.62, y - 1.02]) {
      box(s + 0.814, b, z, 0.852, 0.053, 0.06, grey)
      for (let i = 0; i < 3; i++)
        box(s + 0.814 + (i - 1) * 0.317, b + 0.092, z, 0.073, 0.147, 0.073, 0x625748)
    }
    box(s + 0.814, 2.263, z, 0.158, 0.633, 0.153, 0xc4bba8)
    for (let k = 0; k < 7; k++)
      face(q, s + 0.814, 2.036 + 0.067 * k, z + 0.079, 0.115, 0.029, k % 2 ? grey : 0x315674)
    box(s + 0.814, 3.03, z, 0.431, 0.127, 0.202, 0x41393a)
    box(s + 0.814, 2.669, z, 0.236, 0.648, 0.274, 0x363436)
    for (let k = 0; k < 3; k++) {
      const x = s + 0.814,
        y = 2.44 + k * 0.217,
        d = z + (j ? -0.148 : 0.148)
      for (let l = 0; l < 8; l++) {
        const curve = (a, r) => [
          x + r * Math.cos((a * Math.PI) / 4),
          y + r * Math.sin((a * Math.PI) / 4),
          d,
        ]
        q(curve(l, 0.073), curve(l + 1, 0.073), curve(l + 1, 0.096), curve(l, 0.096), 0x5d574c)
        q(
          curve(l, 0),
          curve(l, 0.07),
          curve(l + 1, 0.07),
          curve(l + 1, 0.001),
          [0x427c67, 0x594835, 0x683132][k],
        )
      }
    }
  }
  for (let k = 0; k < 7; k++) {
    const dx = ((k % 3) - 1) * 0.317
    const f = (u, t) => [
      s + 0.814 + dx,
      6.444 - Math.floor(k / 3) * 0.4 - 0.65 * u - (0.279 + 0.107 * k) * Math.sin(u * Math.PI) + t,
      0.662 + 8.573 * u,
    ]
    for (let j = 0; j < 14; j++)
      q(f(j / 14, 0), f((j + 1) / 14, 0), f((j + 1) / 14, 0.017), f(j / 14, 0.017), grey)
  }
  for (let j = 0; j < 6; j++) {
    const f = (u, t) => [
      s + 0.814 - u * (2 * s + 0.814),
      5.867 + 0.093 * j - 2.136 * u - 0.617 * Math.sin(Math.PI * u) + t,
      0.662 - u * (0.21 + 0.077 * j),
    ]
    for (let k = 0; k < 16; k++)
      q(f(k / 16, 0), f((k + 1) / 16, 0), f((k + 1) / 16, 0.019), f(k / 16, 0.019), grey)
  }
  for (let k = 0; k < 3; k++)
    for (let l = 0; l < 17; l++) {
      const ring = (j, r) => [
        s + 0.814 + (0.17 + r) * Math.cos((j * Math.PI * 2) / 17 + k * 0.11),
        4.673 + k * 0.103 + (0.231 + r) * Math.sin((j * Math.PI * 2) / 17),
        0.753 + k * 0.018,
      ]
      q(ring(l, 0), ring(l + 1, 0), ring(l + 1, 0.028), ring(l, 0.028), 0x2b2224)
    }
}

function colegio(w, box, q) {
  const L = w.width,
    h = 7.29
  box(0, h * 0.499, 0.079, L, h, 0.214, 0xe8dfc7)
  box(0, 0.548, 0.194, L, 0.934, 0.097, 0x375174)
  box(0, 3.819, 0.191, L, 2.076, 0.302, 0xeee4cf)
  box(0, 2.765, 0.209, L, 0.087, 0.408, 0x978875)
  box(0, h - 0.072, 0.083, L, 0.171, 0.417, 0xbba98b)
  const lettering = (a, b) => [a, b, 0.361]
  stencil(q, 'COLEGIO CATOLICO', L * 0.47, 0.259, (u, v) => lettering(-u, 4.273 + v), 0x764535)
  const accent = -L * 0.10444
  q(
    lettering(accent + 0.055, 4.427),
    lettering(accent + 0.016, 4.427),
    lettering(accent - 0.071, 4.483),
    lettering(accent - 0.019, 4.483),
    0x764535,
  )
  stencil(q, 'SAN FRANCISCO', L * 0.794, 0.558, (u, v) => lettering(-u, 3.667 + v), 0x794133)
  for (let j = 0; j < 3; j++) {
    const x = L * (j - 1) * 0.317
    box(x, 5.761, 0.213, L * 0.198, 0.791, 0.087, 0x43302d)
    for (let k = 0; k < 4; k++)
      box(x + (k - 1.5) * L * 0.046, 5.77, 0.268, L * 0.042, 0.685, 0.057, 0x493630)
    const door = j === 2
    const b = door ? 0.159 : 1.159
    box(x, (2.548 + b) * 0.5, 0.176, L * 0.232, 2.548 - b, 0.126, door ? 0x724134 : 0x31282a)
    for (let k = 0; k < 10; k++)
      box(x + (k - 4.5) * L * 0.0227, (2.548 + b) * 0.5, 0.286, 0.029, 2.548 - b, 0.041, 0x743c32)
    for (let k = 0; k < 5; k++) box(x, 1.257 + 0.294 * k, 0.289, L * 0.232, 0.027, 0.041, 0x62312a)
    if (!door) {
      box(x, 0.563, 0.493, L * 0.21, 0.896, 0.563, 0x295441)
      box(x, 1.017, 0.506, L * 0.214, 0.059, 0.594, 0x334164)
      for (let k = 0; k < 14; k++)
        gem(
          q,
          x + ((k % 7) - 3) * 0.279,
          1.152,
          0.382 + 0.239 * Math.floor(k / 7),
          0.108,
          pigments[(j + k) % 9],
        )
    }
  }
}
function bolivarSign(w, box, q) {
  const L = w.width,
    a = -L * 0.142,
    d = w.dist * 2,
    y = 5.28
  for (const k of [-1, 1]) {
    box(a + k * 0.342, y, d * 0.5, 0.058, 0.072, d + 0.304, iron)
    box(a + k * 0.342, y + 0.391, d * 0.5, 0.058, 0.078, d + 0.304, iron)
    for (let j = 0; j < 24; j++) {
      const u = (j * d) / 24,
        v = ((j + 1) * d) / 24
      const pt = (z, h) => [a + k * 0.342, y + h * 0.391, z]
      q(pt(u, j % 2), pt(u, (j % 2) + 0.139), pt(v, 1 - (j % 2) + 0.139), pt(v, 1 - (j % 2)), iron)
    }
  }
  const width = d * 0.674
  box(a, y + 2.139, d * 0.5, 0.386, 3.298, width, 0x1e456c)
  for (const s of [-1, 1]) {
    box(a, y + 2.139, d * 0.5 + s * width * 0.5, 0.413, 3.378, 0.067, iron)
    box(a, y + 2.139 + s * 1.65, d * 0.5, 0.412, 0.06, width, iron)
    const point = (x, z) => [a + s * 0.208, y + 2.139 + z, d * 0.5 + x * s]
    stencil(q, '4G LTE', 2.421, 0.533, (x, z) => point(x - 1.79, z + 0.633), 0xaad3d7)
    stencil(q, 'VELOCIDAD', 2.477, 0.271, (x, z) => point(x + 1.619, z + 0.415), 0xf7efde)
    stencil(q, 'TIGO', 1.445, 0.52, (x, z) => point(x + 2.14, z - 0.951), 0xfefaf2)
    q(point(-0.62, 0.961), point(0.174, 1.151), point(0.741, -0.464), point(-0.11, -0.71), 0x8cbac8)
    q(
      point(-0.531, 0.882),
      point(0.108, 1.059),
      point(0.642, -0.391),
      point(-0.063, -0.57),
      0x376181,
    )
  }
}

// Paños de hule de la feria. Las costuras del techo, el doblez de la cenefa
// y los faldones comparten las mismas posiciones para no abrir huecos al girar.
function marketCanvas(q, box, x, y, d, width, lip, reach, hue, shade, key, closed) {
  const n = 20
  const skirt = 0.103 + 0.076 * Math.sin(key)
  const flare = 0.166 + 0.148 * Math.cos(key * 3.637)
  const drop = 0.089 + 0.085 * Math.cos(key * 1.13)
  const tilt = 0.083 * Math.sin(key * 11.712)
  const edge = (k, row) => {
    const u = k / n
    const sag = -drop * Math.sin(Math.PI * u)
    const wave =
      0.045 * Math.sin(k * 1.717 + key) +
      0.029 * Math.cos(k * 2.39 + key) +
      0.015 * Math.sin(k * 3.11)
    const wrinkle = 0.068 * Math.cos(k * 0.721 + key) + 0.043 * Math.sin(k * 3.115)
    const hem = Math.sin(u * Math.PI * 2 + key) * 0.039
    const h = y + sag + wave + tilt * (2 * u - 1)
    const f = d + flare + wrinkle
    const a = x + width * (u - 0.5)
    if (!row) return [a, lip + 0.103, reach - 0.188]
    if (row === 1)
      return [
        a + 0.048 * Math.sin(u * Math.PI),
        0.5 * (lip + h) - 0.013 + wave,
        0.54 * (f + reach) - 0.128,
      ]
    if (row === 2) return [a, h + 0.058, f - 0.022]
    if (row === 3) return [a, h, f + 0.046]
    if (row === 4) return [a, h - skirt + hem, f + 0.012]
    return [a, h - skirt + hem - 0.022, f - 0.047]
  }
  for (let i = 0; i < n; i++) {
    const color = i % 9 === 0 ? shade : hue
    for (let j = 0; j < 5; j++) {
      const top = (i) => edge(i, j),
        bottom = (i) => edge(i, j + 1)
      q(top(i), top(i + 1), bottom(i + 1), bottom(i), j === 4 || j === 2 ? shade : color)
    }
    if (i === 4 || i === 14) {
      for (let j = 0; j < 2; j++) {
        const a = edge(i, j),
          b = edge(i, j + 1)
        q(
          [a[0], a[1] + 0.012, a[2]],
          [a[0] + 0.022, a[1] + 0.012, a[2]],
          [b[0] + 0.022, b[1] + 0.011, b[2]],
          [b[0], b[1] + 0.011, b[2]],
          shade,
        )
      }
    }
  }
  for (const s of [-1, 1]) {
    const a = edge(s > 0 ? n : 0, 3)
    box(a[0] - s * 0.033, a[1] - 0.074, a[2] - 0.036, 0.043, 0.173, 0.045, 0xb59c73)
    const b = [a[0] - s * 0.087, y - 0.278, d - 0.14]
    q(a, [a[0] + 0.015, a[1] - 0.013, a[2]], b, [b[0] - 0.015, b[1] + 0.012, b[2]], 0x9a8259)
  }
  if (!closed) return
  const end = closed === 1 ? 20 : closed === 2 ? 9 : 13
  const flap = (k, t) => {
    const top = edge(k, 5)
    const sag = 0.141 * Math.sin(key + (2 * k) / end)
    const f0 = d - 0.094 + 0.044 * Math.cos(k * 0.647 + key)
    const h0 = (closed === 1 ? 0.573 : 0.946) + sag + 0.043 * Math.sin(k * 2.62)
    return [
      top[0] - 0.225 * t * Math.sin((k * 2) / end),
      top[1] + (h0 - top[1]) * t,
      top[2] * (1 - t) + f0 * t + 0.076 * Math.sin(t * Math.PI) + t * 0.073 * Math.cos(1.338 * k),
    ]
  }
  for (let k = 0; k < end; k++) {
    for (let j = 0; j < 3; j++)
      q(
        flap(k, j / 3),
        flap(k + 1, j / 3),
        flap(k + 1, (j + 1) / 3),
        flap(k, (j + 1) / 3),
        k % 7 === 2 ? shade : hue,
      )
    const a = flap(k, 0.939),
      b = flap(k + 1, 0.939)
    q(
      [a[0], a[1], a[2] + 0.013],
      [b[0], b[1], b[2] + 0.013],
      [b[0], b[1] - 0.024, b[2] + 0.014],
      [a[0], a[1] - 0.024, a[2] + 0.014],
      shade,
    )
  }
  if (closed === 1) {
    const u = x + width * 0.165
    for (const s of [-1, 1]) {
      const a = u + 0.548 * s,
        z = d - 0.148,
        y = 0.429
      for (let j = 0; j < 14; j++) {
        const pt = (j, r, f) => [
          a + r * Math.cos((j * Math.PI) / 7),
          y + r * Math.sin((j * Math.PI) / 7),
          z + f,
        ]
        q(pt(j, 0.217, 0), pt(j + 1, 0.217, 0), pt(j + 1, 0.276, 0), pt(j, 0.276, 0), 0x262527)
        q(
          pt(j, 0.276, -0.097),
          pt(j + 1, 0.276, -0.097),
          pt(j + 1, 0.276, 0),
          pt(j, 0.276, 0),
          0x322e2e,
        )
        q(pt(j, 0.021, 0), pt(j, 0.217, 0), pt(j + 0.074, 0.217, 0), pt(j + 1, 0.021, 0), 0xb6afa2)
      }
      box(a, 0.439, z, 0.106, 0.102, 0.142, 0x8a826d)
    }
    box(u, 0.615, d - 0.309, 1.471, 0.136, 0.309, 0x287875)
  }
}

// Umbrellas above the deeper stands. Nothing at ground level projects
// beyond the existing footprint. Twelve ribs support individually cut gores.
export function marketUmbrella(box, q, x, d, h, rad, seed) {
  const count = 12
  const k = seed % 4
  const colors = [
    [0xf1e7cb, 0xe3c8a1],
    [0x397d9e, 0xe1e1ca],
    [0x27806a, 0xdcdac4],
    [0xeab06e, 0xd67749],
  ][k]
  box(x, h * 0.5, d, 0.042, h, 0.042, 0x59524a)
  box(x, h + 0.031, d, 0.081, 0.107, 0.088, 0x54463a)
  const point = (i, r, y) => {
    const t = (i * Math.PI * 2) / count
    return [x + rad * r * Math.sin(t), h - y + Math.cos(t) * 0.116 * r, d + rad * r * Math.cos(t)]
  }
  for (let i = 0; i < count; i++) {
    const color = colors[i % 2],
      top = point(i, 0.02, 0.014),
      lip = point(i, 1, 0.526),
      next = point(i + 1, 1, 0.526)
    q(top, point(i + 1, 0.02, 0.014), point(i + 1, 0.626, 0.213), point(i, 0.626, 0.213), color)
    q(point(i, 0.626, 0.213), point(i + 1, 0.626, 0.213), next, lip, color)
    const middle = point(i + 0.5, 0.967, 0.695)
    q(lip, next, point(i + 1, 1, 0.599), middle, color)
    q(lip, middle, point(i, 1, 0.603), point(i, 1, 0.551), color)
    q([x, h - 0.697, d], lip, [lip[0], lip[1] - 0.017, lip[2]], [x + 0.018, h - 0.729, d], 0x776859)
  }
}

function produceBins(q, box, x, z, seed) {
  const c = [0x187476, 0x5f4032, 0x886631, 0x873531][seed % 4]
  const y = 0.527
  box(x, 0.339, z, 0.661, 0.346, 0.487, c)
  for (let j = 0; j < 6; j++) {
    const a = x + (j - 2.5) * 0.09
    face(q, a, 0.363, z + 0.247, 0.046, 0.192, 0x312525)
  }
  box(x, 0.529, z, 0.683, 0.036, 0.502, 0x816145)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      const a = x + (j - 1) * 0.156,
        b = z + (i - 1.5) * 0.109
      gem(
        q,
        a,
        y + 0.063 + 0.026 * Math.sin(i * 2 + j),
        b,
        0.069,
        [0xf0902c, 0xaaac35, 0x902332, 0xe6b747][seed % 4],
      )
    }
}
