import { random } from './path'
import { upperFloor } from './bolivarFronts'
import { stencil } from './bolivar'
import { camachoProfile, camachoDetail } from './bolivarCamacho'
import { plataProfile, plataDetail } from './laPlataStudies'

// Lectura a ras de calle de Bolívar y La Plata. Orden de los alzados:
// alto, número de filas y vanos, pintura, molduras y letrero, si corresponde.
const faces = [
  [7.5, 1, 4, 0xf1eee9, 0xddd7ca, 'FUJICOLOR'],
  [12.1, 2, 3, 0xf7f7f1, 0x355471, 'COTEOR'],
  [10, 1, 3, 0xf2efe9, 0xe9ebeb, 'Fortaleza'],
  [23.4, 5, 3, 0xf3efec, 0xc62329, ''],
  [8.45, 1, 3, 0xede2cd, 0xbfb19a, ''],
  [14.56, 3, 3, 0xffebd0, 0xd38b43, ''],
  [18.14, 4, 3, 0xece8df, 0x912f30, ''],
  [18.14, 4, 4, 0xecece5, 0x327261, ''],
  [8.71, 1, 3, 0xc57567, 0xfff2eb, ''],
  [8.39, 1, 4, 0x719370, 0xeddfb3, ''],
  [5.52, 0, 4, 0x669067, 0xffe9c2, ''],
  [4.39, 0, 3, 0xf6dad5, 0xb36956, ''],
  [10.76, 2, 3, 0xf49b55, 0xfff1d4, ''],
  [7.76, 1, 3, 0xfff7e8, 0xad3a38, ''],
  [16.8, 4, 3, 0xf2debb, 0xdf803c, ''],
  [7.82, 1, 3, 0xfcf8e9, 0xc92b32, 'TOYOTA'],
]
export function centralProfile(w) {
  const plata = plataProfile(w)
  if (plata) return plata
  // Iglesia Matriz, retranqueada al otro lado de la calle La Plata.
  // Los cuatro frentes se dibujan juntos, incluidos el paso y el jardín.
  if (
    w.m >= 2199.8 &&
    w.m <= 2200.3 &&
    ((w.u < -0.92 && w.x > -936 && w.x < -918) || (w.v < -0.91 && w.z > 1150 && w.z < 1168))
  ) {
    return {
      feature: w.u < -0.92 && w.x < -929 ? 'matriz' : 'jardin',
      h: 8.32,
      color: 0xbdb395,
      customBlock: true,
      plainRoof: true,
    }
  }
  if (
    Math.hypot(w.x + 943.62, w.z - 1186.58) < 0.6 ||
    Math.hypot(w.x + 936.73, w.z - 1182.58) < 0.6
  ) {
    return {
      feature: 'optica',
      h: 8.56,
      color: 0xd49181,
      trim: 0xfaf0dc,
      roof: 'flat',
      plainRoof: true,
    }
  }
  const west = camachoProfile(w)
  if (west) return west
  const { m, u, v, dist } = w
  // Retornos de esquina de las casas bajas y de la casona naranja.
  if (m > 2481 && m < 2498 && dist < 12 && Math.abs(v) > 0.89) {
    const id = m < 2490 ? (w.side < 0 ? 10 : 11) : w.side < 0 ? 12 : 11
    return {
      centerStudy: id,
      h: faces[id][0],
      color: faces[id][3],
      trim: faces[id][4],
      roof: id === 11 ? 'tile' : 'flat',
      plainRoof: true,
      returnWall: true,
    }
  }
  if (w.side < 0 && dist < 14 && w.width > 7) {
    const corner = m > 2036 && m < 2039 && v > 0.9 ? 6 : m > 2149 && m < 2152 && u < -0.9 ? 5 : null
    if (corner !== null)
      return {
        centerStudy: corner,
        h: corner === 6 ? 14 : 17.8,
        color: faces[corner][3],
        trim: faces[corner][4],
        roof: 'flat',
        plainRoof: true,
        returnWall: true,
      }
  }
  if (dist > 9.9 || w.width < 4.2) return
  let id
  if (m > 2012 && m < 2101 && Math.abs(u) > 0.9) {
    if (u > 0) id = m > 2089 ? 0 : m > 2076 ? 4 : m > 2066 ? 2 : m > 2044 ? 4 : m > 2033 ? 3 : 4
    else if (m > 2044 && m < 2065) id = 1
    else if (m < 2044) id = 6
  }
  if (m > 2148 && m < 2197 && v < -0.9) id = m < 2162 ? 5 : m < 2174 ? 6 : m < 2186 ? 7 : 8
  if (m > 2415 && m < 2490 && u < -0.9) id = m < 2438 ? 9 : 10
  if (m > 2425 && m < 2490 && u > 0.9) id = m < 2437 ? 4 : m < 2451 ? 8 : 11
  if (m > 2490 && m < 2542 && u < -0.9) id = m < 2517 ? 12 : m < 2525 ? 4 : 11
  if (m > 2500 && m < 2547 && u > 0.9) id = m < 2516 ? 11 : m < 2525 ? 4 : 13
  if (m > 2540 && m < 2590 && u < -0.9) id = m < 2546 ? 4 : m < 2568 ? 14 : 4
  if (m > 2546 && m < 2585 && u > 0.9) id = m < 2553 ? 4 : m < 2563 ? 11 : m < 2571 ? 13 : 7
  if (m > 2590 && m < 2679 && u < -0.9)
    id = m < 2597 ? 4 : m < 2624 ? 11 : m < 2642 ? 15 : m < 2652 ? 4 : m < 2664 ? 14 : 5
  if (m > 2590 && m < 2679 && u > 0.9)
    id =
      m < 2604
        ? 7
        : m < 2626
          ? 11
          : m < 2633
            ? 8
            : m < 2641
              ? 4
              : m < 2654
                ? 13
                : m < 2658
                  ? 11
                  : m < 2666
                    ? 5
                    : 7
  if (id === undefined) return
  const [h, , , color, trim] = faces[id]
  return {
    h:
      m > 2546 && m < 2568 && u < -0.9
        ? 24.6
        : m > 2012 && m < 2044 && u < -0.9
          ? 14
          : id === 5 && m < 2200
            ? 17.8
            : h,
    color,
    trim,
    centerStudy: id,
    worksite: m > 2546 && m < 2568 && u < -0.9,
    blueWall: m > 2597 && m < 2624 && u < -0.9,
    roof: [4, 11, 13].includes(id) ? 'tile' : 'flat',
    plainRoof: true,
  }
}

export function paint(c, id) {
  const [height, rows, cols, base, trim, title] = faces[id],
    r = random(18 + id)
  const hex = (color) => '#' + color.toString(16).padStart(6, '0')
  const rect = (x, y, w, h, k) => {
    c.fillStyle = k
    c.fillRect(x, y, w, h)
  }
  const arch = (x, y, r, k) => {
    c.fillStyle = k
    c.beginPath()
    c.arc(x, y, r, Math.PI, Math.PI * 2)
    c.fill()
  }
  const step = 512 / cols,
    sy = 512 / height,
    shopY = 512 - 3.67 * sy
  rect(0, 0, 512, 512, hex(base))
  rect(0, 512 - 0.56 * sy, 512, 0.56 * sy, '#786d5f')
  if (id === 13) {
    rect(0, shopY, 512, 512 - shopY, '#ae393d')
    for (let i = 0; i < 21; i++) rect(i * 26, shopY, 1, 270, '#efd7bd')
    for (let i = 0; i < 11; i++) rect(0, shopY + i * 23, 512, 1, '#efd7bd')
  }
  if (id === 11) for (let j = 0; j < 10; j++) rect(0, 31 + j * 48, 512, 2, '#ac786e')
  function glass(x, y, w, h, n, frame) {
    rect(x - w / 2 - 4, y - 4, w + 8, h + 9, frame)
    const g = c.createLinearGradient(0, y, 0, y + h)
    for (const [t, color] of [
      [0, '#202733'],
      [0.38, '#41525d'],
      [0.65, '#777a7b'],
      [0.69, '#666361'],
      [1, '#302e2c'],
    ])
      g.addColorStop(t, color)
    rect(x - w / 2, y, w, h, g)
    for (let j = 0; j < n; j++) {
      const p = x - w / 2 + (w * j) / n
      if (r() < 0.53)
        for (let k = 0; k < 12; k++)
          rect(
            p + (k * w) / (n * 12),
            y,
            w / (n * 12),
            h,
            'rgba(216,202,183,' + (0.13 + 0.42 * r()) + ')',
          )
      rect(p, y, 2, h, frame)
    }
    rect(x - w / 2, y + h * 0.31, w, 2, frame)
    const glow = c.createLinearGradient(x - w / 2, y, x + w / 2, y + h)
    glow.addColorStop(0, '#110f1177')
    glow.addColorStop(0.72, '#91aab529')
    glow.addColorStop(1, '#eee5c600')
    rect(x - w / 2, y, w, h, glow)
  }
  const old = [4, 9, 10, 11, 12, 13].includes(id)
  for (let j = 0; j < rows; j++) {
    const row = shopY / rows,
      y = row * j
    if ([1, 3, 6, 15].includes(id)) {
      glass(256, y + row * 0.22, 483, row * 0.655, 12, '#242c34')
      rect(0, y + row * 0.92, 512, 4, hex(trim))
    } else {
      for (let col = 0; col < cols; col++) {
        const x = step * (col + 0.5),
          wide = step * (old ? 0.53 : 0.733)
        rect(x - wide / 2 - 9, y + row * 0.196, wide + 18, row * 0.62, hex(trim))
        glass(x, y + row * 0.23, wide, row * 0.49, 4, id === 7 ? '#2b5a4e' : '#483b33')
        if (id === 9 || id === 12)
          for (let i = -5; i <= 5; i++)
            rect(x + (i * wide) / 11, y + row * 0.23, 1.4, row * 0.49, '#2a2524')
      }
    }
  }
  for (let j = 0; j < cols; j++) {
    const x = step * (j + 0.5)
    if (old) {
      const y = 512 - 2.67 * sy,
        wide = step * 0.44
      if (id === 10) {
        arch(x, y, wide * 0.77, hex(trim))
        rect(x - wide * 0.77, y, wide * 1.54, 3 * sy, hex(trim))
        arch(x, y, wide * 0.5, '#302724')
        glass(x, y, wide, sy * 2.21, 4, '#dccbac')
        for (let i = -4; i <= 4; i++) rect(x + i * wide * 0.105, y - 5, 2, sy * 2.24, '#ece4d9')
      } else if (j === 1 || (id === 11 && j === 0)) {
        rect(x - wide * 0.64, y - 7, wide * 1.28, sy * 2.78, hex(trim))
        rect(x - wide * 0.54, y, wide * 1.08, sy * 2.67, '#45291e')
        for (let i = 0; i < 3; i++)
          for (let k = 0; k < 2; k++) {
            rect(
              x + wide * (k * 0.5 - 0.46),
              y + sy * (i * 0.83 + 0.11),
              wide * 0.42,
              sy * 0.722,
              '#814734',
            )
            rect(
              x + wide * (k * 0.5 - 0.408),
              y + sy * (i * 0.83 + 0.16),
              wide * 0.321,
              sy * 0.575,
              '#613427',
            )
          }
      } else {
        glass(x, y + 4, wide, 1.7 * sy, 4, '#755a43')
        for (let i = -4; i <= 4; i++) rect(x + i * wide * 0.11, y, 2, 1.73 * sy, '#392b27')
      }
    } else {
      const y = 512 - 2.72 * sy
      glass(x, y, step * 0.86, 2.59 * sy, 4, '#30353a')
      if (id === 0 || id === 2)
        for (let k = 0; k < 14; k++)
          for (let l = 0; l < 8; l++) {
            rect(
              x - step * 0.42 + k * step * 0.06,
              y + 18 + l * sy * 0.24,
              step * 0.05,
              sy * 0.2,
              ['#d9845a', '#99968b', '#4d709c', '#b2c1b4', '#b74c36'][Math.floor(r() * 5)],
            )
          }
      if (j === 1 && id !== 6)
        for (let k = 0; k < 31; k++)
          rect(x - step * 0.43, y + k * sy * 0.086, step * 0.86, sy * 0.068, '#b1aaa3')
    }
  }
  if (id === 15) {
    rect(0, 0, 512, 512, '#b42529')
    rect(0, 0, 512, 104, '#e8e4e0')
    c.fillStyle = '#b92329'
    c.font = 'bold 63px Arial'
    c.textAlign = 'center'
    c.fillText('TOYOTA', 256, 77, 410)
    glass(256, 136, 452, 369, 6, '#5d6064')
    for (let j = 0; j < 2; j++) {
      const x = 55 + j * 216,
        y = 459
      rect(x + 8, y - 47, 168, 49, j ? '#dbd8cf' : '#8f3a37')
      rect(x + 38, y - 95, 101, 50, '#a09a91')
      rect(x + 44, y - 92, 91, 40, '#303640')
      for (const dx of [38, 144]) {
        arch(x + dx, y + 13, 19, '#1b1b21')
        rect(x + dx - 18, y, 36, 16, '#292830')
        arch(x + dx, y + 11, 10, '#b0b1ab')
      }
    }
    return
  }
  if (title) {
    rect(0, shopY, 512, sy * 0.975, id === 2 ? '#183586' : '#f3f0eb')
    c.textAlign = 'center'
    c.fillStyle = id === 2 ? '#fff5df' : id === 1 ? '#133354' : '#ac2624'
    c.font = 'bold ' + Math.floor(sy * 0.71) + 'px Arial'
    c.fillText(title, 256, shopY + sy * 0.736, 464)
  }
  const gradient = c.createLinearGradient(0, 0, 0, 46)
  gradient.addColorStop(0, '#25190e55')
  gradient.addColorStop(1, '#25190e00')
  rect(0, 0, 512, 46, gradient)
  for (let i = 0; i < 1100; i++) {
    const y = 512 - r() ** 2 * 184,
      x = r() * 512
    if (id === 10 || id === 11) rect(x, y, r() * 4, r() * 2, '#d6ccb968')
  }
}

export function detail({ w, profile, box, quad }) {
  if (profile.study) return plataDetail({ w, profile, box, quad })
  if (profile.facade) return camachoDetail({ w, profile, box, quad })
  const { width, h } = w,
    id = profile.centerStudy
  const [, rows, cols, , trim] = faces[id]
  const s = width / 2,
    step = width / cols,
    hi = h - 3.67
  const top = (y, d = 0.28, sy = 0.12, color = trim) => box(0, y, d * 0.38, width, sy, d, color)
  top(h - 0.091, 0.321, 0.165)
  if (w.m > 2415 && w.m < 2679) {
    const m = w.m
    if ((id === 9 && m > 2426) || (id === 10 && m > 2450 && m < 2460)) {
      const word = id === 9 ? 'FELCC' : 'POLICIA'
      const x = s - 0.56
      box(x, 4.87, 0.734, 0.199, 3.53, 1.076, 0xeee8d7)
      for (const side of [-1, 1]) {
        box(x, 4.87, 0.734 + side * 0.54, 0.221, 3.54, 0.038, 0x265039)
        for (const [i, ch] of [...word].entries())
          stencil(
            quad,
            ch,
            0.547,
            2.41 / word.length,
            (a, b) => [
              x + side * 0.106,
              4.87 + 3.31 * (0.5 - (i + 0.5) / word.length) + b,
              0.734 + side * a,
            ],
            0x1d4738,
          )
      }
      if (id === 10) {
        box(0, 2.04, 0.086, 2.56, 4.07, 0.179, 0xddd0b8)
        box(0, 1.83, 0.211, 2.035, 3.65, 0.139, 0x2e2822)
        for (const sign of [-1, 1]) {
          box(sign * 1.27, 2.655, 0.146, 0.281, 5.29, 0.299, 0xf2e6c9)
          for (const y of [0.39, 4.71, 4.954])
            box(sign * 1.27, y, 0.203, 0.41, 0.17, 0.447, 0xe4d9b9)
        }
        for (const y of [3.89, 4.19, 5.18]) box(0, y, 0.203, 3.247, 0.185, 0.52, 0xf2e6c9)
      }
    }
    if (id === 10 && m > 2461) {
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * step
        box(x, 1.479, 0.067, step * 0.481, 2.501, 0.089, 0xdcd4a9)
        box(x, 2.59, 0.144, step * 0.357, 0.497, 0.08, 0x635f56)
        for (let j = 0; j < 4; j++)
          box(x, 2.388 + 0.137 * j, 0.197, step * 0.358, 0.035, 0.047, 0xece2c5)
        for (let j = -3; j <= 3; j++) box(x + j * 0.132, 2.59, 0.194, 0.024, 0.486, 0.029, 0xece2c5)
      }
      top(h - 0.514, 0.18, 0.11)
      return
    }
    if (id === 11 && m < 2520) {
      const ochre = m > 2491
      const stucco = ochre ? 0xd2bf97 : m < 2460 ? 0xcfc9b9 : 0xf2d6d0
      const frame = ochre ? 0xfff1d2 : 0xa57062
      box(0, 2.176, 0.052, width, 4.33, 0.118, stucco)
      top(3.751, 0.192, 0.087, frame)
      top(0.37, 0.275, 0.62, 0x908880)
      top(4.25, 0.561, 0.176, 0x73503b)
      const count = m < 2460 || (m > 2471 && m < 2483) ? 2 : 3
      for (let j = 0; j < count; j++) {
        const x = width * ((j + 0.5) / count - 0.5)
        const door = j === (m > 2462 && m < 2472 ? 2 : 0)
        const ww = door ? 1.71 : 1.253,
          bottom = door ? 0.126 : 0.872
        const height = 2.923 - bottom,
          y = bottom + height / 2
        box(x, y, 0.157, ww + 0.364, height + 0.31, 0.187, frame)
        box(x, y, 0.247, ww, height, 0.075, door ? 0x523127 : 0x343436)
        if (door) {
          for (const sign of [-1, 1])
            for (let k = 0; k < 3; k++) {
              box(
                x + sign * ww * 0.244,
                bottom + 0.47 + 0.91 * k,
                0.287,
                0.694,
                0.763,
                0.037,
                0x885440,
              )
              box(
                x + sign * ww * 0.244,
                bottom + 0.47 + 0.91 * k,
                0.307,
                0.572,
                0.61,
                0.031,
                0x684638,
              )
            }
          if (ochre) box(x, 3.16, 0.194, 2.539, 0.177, 0.464, frame)
        } else {
          for (let i = -4; i <= 4; i++) box(x + i * 0.141, y, 0.31, 0.028, height, 0.036, 0x211e20)
          for (let i = -1; i <= 1; i++) box(x, y + i * 0.665, 0.321, ww, 0.036, 0.044, 0x342d27)
        }
      }
      return
    }
    if (id === 12) {
      for (let i = 0; i < 3; i++) {
        const x = step * (i - 1)
        for (const y of [2.992, 6.605]) {
          const point = (a, b) => [x + a * step, y + b, 0.265]
          for (const sign of [-1, 1])
            quad(
              point(0, 0.379),
              point(0.345 * sign, 0),
              point(0.345 * sign, 0.12),
              point(0, 0.503),
              0xffefcd,
            )
          box(x, y, 0.128, 0.182, 0.389, 0.27, 0xffebce)
        }
      }
    }
    if (id === 15 && m < 2633) {
      // Continúa la misma vitrina sin repetir el emblema de la concesionaria.
      box(0, h - 0.826, 0.046, width, 1.676, 0.129, 0xe8e3df)
      stencil(quad, 'YAMAHA', width * 0.393, 0.437, (a, b) => [-a, h - 0.89 + b, 0.117], 0xa32628)
    }
    if (w.side > 0 && m > 2624 && m < 2642) {
      // Verjas domésticas en el retranqueo frente al salón de automóviles.
      const metal = m < 2634 ? 0x834632 : 0x607f75
      for (let bay = 0; bay < 3; bay++) {
        const span = width / 3,
          cx = (bay - 1) * span
        if (bay !== 1) {
          box(cx, 0.358, 0.314, span, 0.477, 0.21, 0xb5aaa1)
          for (const y of [0.638, 1.982, 2.128]) box(cx, y, 0.316, span, 0.043, 0.061, metal)
          const pickets = Math.ceil(span / 0.164)
          for (let i = 0; i < pickets; i++) {
            const a = cx + span * ((i + 0.5) / pickets - 0.5)
            box(a, 1.454, 0.316, 0.023, 1.719, 0.029, metal)
          }
        }
        box(cx - span / 2 + 0.084, 1.179, 0.27, 0.18, 2.203, 0.288, 0xd4ccc1)
      }
    }
    if ((id === 4 && m > 2536) || (id === 5 && m > 2650) || (id === 7 && m > 2650)) {
      upperFloor(
        w,
        {
          ...profile,
          elevation: m > 2665 ? 'strip' : m > 2650 ? 'hotel' : 'sash',
          bays: Math.max(2, Math.round(width / 3.1)),
          trim: m > 2660 ? 0xdd9282 : trim,
        },
        box,
        quad,
        3.667,
        stencil,
      )
      return
    }
  }
  if (w.m > 2012 && w.m < 2200) {
    const band = (y, sz, d, c) => box(0, y, d / 2, width, sz, d, c)
    if (id === 6 && w.m < 2044) {
      for (let i = 0; i < 3; i++)
        band(3.38 + i * 0.334, 0.335, 0.282, [0x26774b, 0xf3c021, 0xb62125][i])
      for (let i = 0; i < 15; i++)
        box(width * (i / 15 - 0.467), 7.32, 0.117, 0.051, 5.92, 0.182, 0xbbc2bb)
      band(10.32, 0.453, 0.95, 0xe6e4dc)
      band(13.97, 0.29, 1.084, 0xe6e4dc)
      if (w.m > 2035 && !profile.returnWall) {
        box(0, 7.34, 0.241, Math.min(4.05, width - 0.4), 5.4, 0.153, 0x2a76ac)
        stencil(quad, 'ENTEL', 3.04, 0.845, (a, b) => [-a, 7.5 + b, 0.322], 0xffffff)
      }
      return
    }
    if (id === 1) {
      for (let i = 0; i < 3; i++)
        band(3.17 + i * 0.21, 0.215, 0.284, [0x26774b, 0xf3c021, 0xb62125][i])
      band(10.77, 2.74, 0.43, 0xe6e3dd)
      for (const y of [4.27, 6.61, 9.32]) band(y, 0.164, 0.291, 0x245888)
      box(s - 0.55, 8.79, 0.93, 0.186, 5.43, 1.18, 0x263142)
      for (const dir of [-1, 1])
        for (const [i, ch] of [...'COTEOR'].entries())
          stencil(
            quad,
            ch,
            0.693,
            0.687,
            (a, b) => [s - 0.55 + dir * 0.097, 10.98 - i * 0.862 + b, 0.93 + dir * a],
            0xf6cd79,
          )
      return
    }
    if (id === 4 || id === 2) {
      const nearPlaza = w.m > 2076
      const store = nearPlaza ? 'CELULARES' : ''
      if (store) {
        const blue = 0x175d8b
        box(0, 3.26, 0.15, width - 0.22, 0.971, 0.28, blue)
        stencil(quad, store, width * 0.6, 0.55, (a, b) => [-a, 3.26 + b, 0.295], 0xf5f4e9)
      }
      upperFloor(
        w,
        {
          ...profile,
          elevation: nearPlaza ? 'strip' : 'sash',
          bays: nearPlaza ? 2 : w.m < 2030 ? 3 : w.m < 2055 ? 5 : 4,
          trim: nearPlaza ? 0xa59476 : 0x3b504a,
        },
        box,
        quad,
        3.76,
        stencil,
      )
      if (id === 2) {
        box(s - 0.57, 4.65, 0.97, 0.142, 1.19, 1.585, 0x163472)
        for (const dir of [-1, 1])
          stencil(
            quad,
            'FORTALEZA',
            1.418,
            0.336,
            (a, b) => [s - 0.57 + dir * 0.075, 4.65 + b, 0.97 + dir * a],
            0xffdfad,
          )
      }
      return
    }
    if (id === 5) {
      upperFloor(w, { ...profile, elevation: 'strip', bays: 3 }, box, quad, 3.7, stencil)
      band(13.995, 0.332, 0.48, trim)
      band(17.387, 0.25, 0.57, trim)
      if (profile.returnWall) return
      box(s - 0.38, 4.09, 1.166, 0.166, 1.1, 1.61, 0xefe1b9)
      for (const d of [-1, 1])
        stencil(
          quad,
          'HUARI',
          1.28,
          0.453,
          (a, b) => [s - 0.38 + d * 0.088, 4.2 + b, 1.166 + d * a],
          0xb8302a,
        )
    }
    if (id === 6) {
      for (let i = 0; i < 4; i++) band(3.77 + i * 3.62, 0.54, 0.45, 0xf7f2e8)
      for (let i = 0; i < 3; i++)
        box((i - 1) * width * 0.42, h * 0.6, 0.146, 0.221, h * 0.797, 0.31, 0x293744)
    }
    if (id === 8) {
      band(3.08, 1.13, 0.317, 0xefe6cb)
      if (!w.shops)
        stencil(
          quad,
          'OPTICA DE LA ROSA',
          width * 0.825,
          0.582,
          (a, b) => [-a, 3.08 + b, 0.321],
          0x342e2a,
        )
    }
  }
  if (profile.worksite) {
    box(0, h / 2, 0.054, width, h, 0.125, 0x827b73)
    for (let row = 0; row < 7; row++) {
      const y = 0.44 + row * 3.46
      top(y, 0.45, 0.248, 0xb2a89c)
      for (let i = 0; i < 3; i++) {
        const x = step * (i + 0.5) - s
        box(x, y + 1.72, 0.142, step - 0.32, 2.845, 0.046, 0x393234)
        if (w.m < 2553 && i !== 0) {
          box(x, y + 1.54, 0.185, step - 0.23, 3.158, 0.09, 0xa29786)
          if (i === 1 && row > 0) box(x, y + 1.61, 0.234, 0.796, 0.847, 0.035, 0x413b36)
        } else if (i === 0 || row < 3) box(x, y + 1.129, 0.176, step - 0.29, 2.143, 0.076, 0xb56e54)
        else box(x, y + 1.023, 0.173, 0.24, 2.061, 0.072, 0x68574c)
        box(x - step * 0.5 + 0.08, y + 1.58, 0.218, 0.258, 3.39, 0.23, 0xa99d91)
      }
    }
    return
  }
  if (profile.blueWall) {
    box(0, h * 0.5, 0.061, width, h, 0.142, 0x234a9a)
    top(h - 0.091, 0.43, 0.155, 0xddddcb)
    if (w.m > 2610) {
      stencil(quad, 'TIGO', 2.61, 0.921, (a, b) => [width * 0.331 - a, 2.062 + b, 0.156], 0xf5f0d7)
      box(0, 1.847, 0.147, 4.316, 3.543, 0.153, 0xddd2bd)
      box(0, 3.646, 0.229, 4.551, 0.186, 0.445, 0xf3ebdb)
      for (const [x, size] of [
        [0, 3.57],
        [-width * 0.273, 1.738],
      ]) {
        box(x, 1.532, 0.248, size, 2.932, 0.115, 0x253668)
        const n = Math.round(size / 0.54)
        for (let j = 0; j < n; j++)
          for (let k = 0; k < 4; k++) {
            const u = x + size * ((j + 0.5) / n - 0.5)
            box(u, 0.497 + 0.714 * k, 0.311, size / n - 0.041, 0.659, 0.031, 0x305087)
            box(u, 0.497 + 0.714 * k, 0.332, size / n - 0.116, 0.556, 0.032, 0x294579)
          }
      }
      return
    }
    if (w.m < 2610) stencil(quad, 'TIGO', 2.56, 0.763, (a, b) => [-a, 2.075 + b, 0.139], 0xf4eee9)
    for (const x of w.m < 2610 ? [-width * 0.32, width * 0.32] : [-width * 0.27]) {
      box(x, 1.55, 0.17, 1.76, 3.16, 0.085, 0xefe5ce)
      box(x, 1.453, 0.238, 1.443, 2.92, 0.083, 0x294373)
      for (let i = -3; i < 4; i++) box(x + 0.191 * i, 1.43, 0.286, 0.017, 2.85, 0.021, 0x182c4f)
    }
    return
  }
  if (id === 15) {
    for (const x of [-1, 1]) box(x * (s - 0.24), 2.974, 0.21, 0.468, 5.962, 0.443, trim)
    top(5.953, 0.665, 0.333, trim)
    for (let i = -2; i <= 2; i++) box(i * width * 0.15, 2.913, 0.051, 0.047, 5.84, 0.101, 0xb2b4b3)
    return
  }
  if (id === 9 || id === 10) {
    top(h - 0.57, 0.135, 0.105)
    for (const edge of [-1, 1]) box(edge * (s - 0.14), h * 0.5, 0.08, 0.27, h, 0.184, trim)
    if (id === 10) {
      for (let i = 0; i < cols; i++) {
        const x = step * (i + 0.5) - s
        for (let j = -4; j <= 4; j++)
          box(x + j * step * 0.047, 1.617, 0.066, 0.027, 2.23, 0.037, 0xe8e1d2)
        for (let j = 0; j < 7; j++)
          box(x, 0.62 + j * 0.33, 0.062, step * 0.448, 0.028, 0.035, 0xe8e1d2)
        for (let j = 0; j < 9; j++) {
          const a = (j * Math.PI) / 8
          const xx = x + Math.cos(a) * step * 0.221
          quad(
            [x, 2.65, 0.061],
            [x + 0.025, 2.65, 0.061],
            [xx + 0.025, 2.65 + Math.sin(a) * 0.439, 0.061],
            [xx, 2.65 + Math.sin(a) * 0.439, 0.061],
            0xeadecb,
          )
        }
      }
    }
  }
  if (id === 11 || id === 4) top(h - 0.2, 0.42, 0.1, 0xe3d3bc)
  if (id === 12 || id === 8) {
    for (let j = 0; j <= cols; j++) {
      const x = j * step - s
      box(x, h / 2, 0.06, 0.23, h, 0.27, trim)
      for (const y of [h - 1, hi, 3.35]) box(x, y, 0.144, 0.38, 0.17, 0.33, trim)
    }
  }
  for (let i = 0; i < (id === 5 && w.m < 2200 ? 0 : rows); i++) {
    const y = 3.67 + (hi / rows) * i
    if ([1, 3, 6, 15].includes(id)) {
      top(y + 0.047, 0.29, 0.119)
      if (id === 3 || id === 15) top(y + 0.223, 0.503, 0.239)
      for (let j = 0; j <= 12; j++)
        box(
          (j / 12 - 0.5) * width,
          y + (hi / rows) * 0.52,
          0.03,
          0.034,
          (hi / rows) * 0.71,
          0.075,
          0xb7b9b4,
        )
    } else
      for (let j = 0; j < cols; j++) {
        const x = step * (j + 0.5) - s
        box(x, y + (0.251 * hi) / rows, 0.084, step * 0.75, 0.119, 0.31, trim)
        if ([12, 13, 14].includes(id))
          box(x, y + (hi / rows) * 0.82, 0.107, step * 0.72, 0.12, 0.351, trim)
      }
  }
  if (id <= 8 || id === 15) {
    top(3.724, id === 6 ? 1.17 : 0.341, 0.133, 0xd7d0bf)
    for (let j = 0; j <= cols; j++) box(j * step - s, 1.42, 0.087, 0.19, 2.64, 0.206, profile.color)
  }
  if (id === 6 || id === 5 || id === 7) {
    const x = -s + 0.439
    for (let i = 0; i < 3; i++)
      quad(
        [x, 5.26 - i * 0.29, 0.13],
        [x, 4.97 - i * 0.29, 0.13],
        [x + 0.43, 4.8 - i * 0.29, 1.49],
        [x + 0.43, 5.09 - i * 0.29, 1.49],
        [0xd01d34, 0xfac92f, 0x18713d][i],
      )
  }
}
