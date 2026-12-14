import { streetFeria } from './norteFeria'
// Final blocks of Av. 6 de Agosto, cross streets and market. The sign of
// each chainage identifies the side (+ east, - west) on the procession axis.
// Roof heights, openings and colours were estimated against views 35–48.
const brown = 0x633829,
  cream = 0xefe6d0,
  tile = 0xb86c50,
  raw = 0xb27559,
  red = 0xbe2839,
  ruby = 0x882134,
  gold = 0xd99952,
  light = 0xf2ebda,
  sand = 0xd4b590,
  white = 0xeceae2,
  pale = 0xbdd0b3,
  olive = 0x757652,
  iron = 0x362d2c,
  rust = 0x6d3e30,
  glassGreen = 0x36676b,
  glassBlue = 0x364c65,
  blue = 0x3069a2,
  gray = 0x81817b,
  silver = 0xb2b8b4,
  slate = 0x86929e,
  navy = 0x23314e
const plots = [
  [1057, 6.11, 0x99a7a0],
  [1066, 17.86, red],
  [1074, 17.86, red],
  [1077, 17.86, red],
  [1109, 3.66, sand],
  [1115, 3.66, sand],
  [1125, 3.85, white],
  [1134, 7.56, 0xb29d85],
  [1145, 3.43, 0x9e9487],
  [1156, 6.61, 0xcec5b2],
  [1166, 14.92, raw],
  [1176, 15.01, raw],
  [1188, 15.01, raw],
  [1201, 6.26, slate],
  [1213, 10.38, slate],
  [1219, 10.38, slate],
  [-1055, 3.79, 0xb2583e],
  [-1062, 3.79, 0xb2583e],
  [-1071, 10.74, 0xc57068],
  [-1083, 14.93, 0xb9674e],
  [-1089, 14.93, 0xb9674e],
  [-1110, 3.28, 0xc17a49],
  [-1115, 3.28, 0xc17a49],
  [-1124, 3.33, 0xb0784e],
  [-1135, 8.85, 0xdcd9cf],
  [-1147, 6.41, light],
  [-1157, 3.39, 0xb9523f],
  [-1165, 3.47, 0x9e8f7e],
  [-1175, 3.58, 0x8a786c],
  [-1186, 3.58, 0x929493],
  [-1199, 15.51, 0xe7e1d0],
  [-1209, 9.53, 0xc3b9b2],
  [-1213, 9.53, 0xc3b9b2],
  [1229, 6.62, pale],
  [1235, 6.62, pale],
  [1248, 6.62, pale],
  [1259, 7.44, 0xd5c5ad],
  [1269, 7.44, 0xe7dfd2],
  [1279, 15.87, white],
  [1289, 24.14, raw],
  [1299, 6.64, white],
  [1309, 38.51, raw],
  [1313, 38.51, raw],
  [1325, 16.82, 0xe1bd87],
  [1333, 16.82, 0xe1bd87],
  [1348, 10.74, 0xb2c7ce],
  [1359, 12.87, white],
  [1368, 12.67, 0xdbd3c4],
  [1376, 15.52, 0xbc7773],
  [1380, 15.52, 0xbc7773],
  [1389, 12.37, 0xb7ae9d],
  [1392, 12.37, 0xb7ae9d],
  [1403, 12.37, 0xb7ae9d],
  [1413, 5.21, 0xc19474],
  [1420, 19.79, 0xd64459],
  [1427, 19.79, 0xd64459],
  [1434, 13.66, 0xd4bca6],
  [1443, 13.66, 0xe2a46b],
  [1452, 5.31, 0xc1af95],
  [1465, 7.02, 0xe28d7f],
  [1479, 5.11, 0xb9a998],
  [-1229, 8.57, 0x9c9891],
  [-1236, 8.57, 0x9c9891],
  [-1248, 8.57, 0xb1aca4],
  [-1260, 8.57, 0xb6aea1],
  [-1272, 8.57, 0xc2b8ab],
  [-1284, 8.57, 0xb8af9e],
  [-1295, 8.57, 0xb3a99e],
  [-1307, 8.57, 0xbdb4a7],
  [-1313, 8.57, 0xb9b4a7],
  [-1323, 3.76, 0xb7a679],
  [-1330, 3.76, 0xb7a679],
  [-1342, 5.35, 0x98958c],
  [-1354, 4.25, 0x9b9084],
  [-1367, 4.25, 0x9b9084],
  [-1379, 4.25, 0x928779],
  [-1391, 4.25, 0xb5a48e],
  [-1403, 4.25, 0x98876c],
  [-1415, 4.25, 0x938375],
  [-1426, 4.25, 0x888b83],
  [-1438, 4.25, 0x938372],
  [-1450, 4.25, 0x997f73],
]
export const marketLots = plots.map(([, h, c]) => [c, h, 'flat'])
export function marketAt(m, side, dist) {
  if (m <= 1050 || m >= 1481 || dist > 22) return
  const i = plots.findIndex(([at]) => Math.abs(m * side - at) < 1.11)
  return i < 0 ? undefined : i
}
export function marketPaint(id, tools) {
  const {
    c,
    rect,
    glass,
    rise,
    line,
    masonry,
    door,
    shop,
    sign,
    window,
    text,
    script,
    wash,
    rand,
  } = tools
  const [p, H, C] = plots[id]
  const east = p > 0
  rect(0, 0, 512, 512, C)
  function texture(y = 0, h = 512, n = 600) {
    for (let j = 0; j < n; j++) {
      const x = 512 * rand(),
        z = y + rand() * h
      rect(x, z, rand() * 7, rand() * 4, rand() < 0.5 ? '#efe9ce38' : '#34221126')
      if (j % 31 === 0) wash(x, z, rand() * 3, rand() * 64, '#20181630', '#20130f00')
    }
  }
  function trim(x, y, w, h, t = light, d = 0.207) {
    rise(x, y, w, h, t, d)
    rect(x + 1, y, w - 2, 1.4, '#fff9e589')
    rect(x + 1, y + h - 2, w - 2, 1.75, '#402f2168')
  }
  function panel(x, y, w, h, d = 0.257, n = 4, t = glassGreen, frame = iron, curtain = false) {
    rise(x - 3, y - 3, w + 6, h + 6, frame, d, false)
    glass(x, y, w, h, n, frame, t, curtain)
    for (let i = 0; i < n; i++)
      rect(x + ((i + 0.67) * w) / n, y + 5, (w / n) * 0.21, h - 8, '#e9f3ec12')
  }
  function inset(x, y, w, h, trim = white) {
    rect(x, y, w, h, trim)
    wash(x, y, w, 18, '#1b101482', '#0c050600')
  }
  function badge(x, y, r, col) {
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = '#' + col.toString(16).padStart(6, '0')
    c.fill()
  }
  function arc(x, y, w, h, t = light) {
    c.save()
    c.beginPath()
    c.moveTo(x, y + h)
    c.lineTo(x, y + 18)
    c.bezierCurveTo(x + 4, y - 8, x + w - 4, y - 8, x + w, y + 18)
    c.lineTo(x + w, y + h)
    c.closePath()
    c.clip()
    glass(x, y, w, h, 5, t, 0x77838c, true)
    for (let i = 0; i < 9; i++) rect(x + (i * w) / 9, y, 1.65, h, t)
    for (let j = 0; j < 6; j++) rect(x, y + 3 + j * 5, w, 1, t)
    c.restore()
    trim(x - 2, y + h, w + 4, 4, t, 0.132)
  }
  function stall(y, tone = red, doorColor = 0x27272d, n = 3) {
    const b = 512 / n
    for (let i = 0; i < n; i++) {
      const x = i * b
      if (i === 0) door(x + 11, y + 6, b - 22, tone, 3, true)
      else if (i === 2) door(x + 19, y + 4, b - 38, doorColor, 3, true)
      else shop(x + 13, y + 7, b - 26, tone)
      trim(x + 1, y, 9, 510 - y, C, 0.17)
    }
  }
  function slab(y, col, h = 16, d = 0.22) {
    trim(0, y, 512, h, col, d)
  }
  function corner() {
    return p === 1077 || p === -1089 || p === 1313 || p === 1325 || p === 1219 || p === 1380
  }
  if (p === 1057) {
    rect(0, 229, 512, 282, 0xd4d4c6)
    for (let j = 0; j < 3; j++) window(15 + j * 166, 63, 136, 105, 4, true, C)
    slab(185, 0xb1beb7)
    slab(7, rust, 8)
    door(12, 282, 153, 0x241b16, 1)
    door(217, 312, 115, 0x968f85, 1, true)
    door(352, 313, 143, 0x9f9489, 1, true)
    for (let i = 0; i < 9; i++)
      for (let x of [14, 149]) line(x, 289 + i * 24, x + 13, 304 + i * 24, 0xe7b64b, 9)
    sign('GARAJE', 21, 196, 145, 53, light, iron)
    sign('FOTOCOPIAS', 322, 221, 165, 45, white, gray)
  }
  if (p === 1066 || p === 1074 || p === 1077) {
    let bay = p === 1066
    if (!bay) {
      panel(15, 86, 482, 291, 0.59, 8, 0x524544, iron)
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 5; j++) {
          let x = 19 + i * 60,
            y = 89 + j * 57
          rect(x + 6, y + 5, 49, 48, '#d9ac7326')
          rect(x + 22, y + 5, 2, 49, iron)
        }
    } else {
      for (let j = 0; j < 4; j++) panel(13, 92 + j * 72, 481, 39, 0.28, 9, 0x54544b)
      panel(221, 92, 79, 282, 0.546, 3, glassGreen)
      for (let j = 0; j < 7; j++) trim(15 + 32 * j, 130, 7, 242, white, 0.481)
      trim(214, 85, 8, 297, white, 0.635)
      trim(302, 85, 7, 297, silver, 0.635)
    }
    for (let x of [1, 496]) trim(x, 2, 14, 383, red, 0.633)
    if (bay) panel(20, 12, 472, 45, 0.244, 8, 0x373c42)
    for (let y of [62, 402])
      for (let i = 0; i < 10; i++) trim(i * 51.2, y, 51.1, 17, i % 2 === 0 ? red : white, 0.693)
    if (!bay) slab(7, red, 49, 0.609)
    slab(383, red, 13, 0.751)
    stall(427, 0xa62532, 0x433a39)
    if (p === 1074) {
      sign('RECEPCIÓN', 195, 427, 137, 17, white, iron)
      sign('Farmacia', 358, 371, 149, 42, 0x307862)
    }
  }
  if (p === 1109 || p === 1115) {
    door(21, 205, 144, 0x985038, 2, true)
    shop(211, 231, 126, 0xc9c048)
    door(394, 185, 78, rust)
    if (p === 1115) {
      rect(1, 28, 510, 122, 0x93b334)
      text('VIVA', 217, 88, 262, 84, white)
      for (let i = 0; i < 16; i++) rect(342 + i * 9, 105 - i * 3, 9, 16, white)
    } else sign('COMEDOR', 166, 78, 224, 88, 0xc2d47a, 0x6a4735)
    slab(9, rust, 11)
  }
  if (p === 1125) {
    rect(0, 0, 512, 512, 0xe3e1d6)
    for (let j = 0; j < 130; j++) {
      rect(0, j, 374 - 342 * (j / 130) ** 2, 1.14, 0x2062a1)
      rect(0, 129 + j, 36 - 35 * (j / 130), 1.14, 0x2062a1)
    }
    rect(0, 438, 512, 74, 0x264c7a)
    door(277, 241, 93, rust)
    badge(177, 281, 81, blue)
    text('entel', 176, 283, 133, 53, cream)
    text('COMEDOR', 381, 135, 176, 45, iron)
    text('POPULAR', 373, 178, 174, 44, iron)
    badge(436, 259, 52, blue)
    text('*10', 436, 261, 75, 41, cream)
    script(44, 386, 24, 6)
    texture()
  }
  if (p === 1134) {
    window(42, 121, 123, 72, 4, true, 0x986858)
    window(318, 122, 121, 71, 4, true, 0x986858)
    trim(239, 2, 17, 493, 0x8b7d69, 0.174)
    trim(249, 224, 263, 12, sand, 0.498)
    trim(243, 66, 269, 11, 0x938276, 0.57)
    door(83, 349, 98, brown)
    door(245, 338, 76, rust)
    window(373, 329, 87, 88, 4, true, C)
    texture(11, 491, 1601)
  }
  if (p === 1145) {
    masonry(0, 0, 512, 512, 26, 10, true)
    door(32, 159, 165, blue, 3)
    door(225, 109, 261, 0x9e483a, 3)
    sign('TRUPER', 216, 49, 276, 89, white, red)
    texture()
  }
  if (p === 1156) {
    rect(0, 0, 512, 512, 0xd4d1c8)
    panel(21, 41, 470, 146, 0.115, 10, 0x566271, 0x343337)
    for (let i = 0; i < 4; i++) trim(i * 162 + 12, 19, 8, 186, C, 0.233)
    slab(202, 0xc3bdaa, 33, 0.566)
    sign('FERRETERÍA', 18, 249, 292, 49, 0x668733)
    shop(31, 317, 253, 0x537b5e)
    door(328, 292, 164, iron, 3, true)
    for (let j = 0; j < 10; j++) text('FERRETERÍA'[j], 19, 66 + 21 * j, 25, 18, navy)
  }
  if (p === 1166 || p === 1176 || p === 1188) {
    const office = p === 1166
    masonry(0, 0, 512, 512, 13, 5)
    for (let j = 0; j < 4; j++) {
      const y = 13 + j * 96
      if (office) {
        panel(8, y + 18, 154, 48, 0.263, 4, 0x414749)
        panel(346, y + 18, 157, 48, 0.263, 4, 0x414749)
        trim(0, y + 66, 177, 21, sand, 0.508)
        trim(336, y + 66, 176, 21, sand, 0.508)
      } else {
        slab(y, 0x978b7c, 8, 0.196)
        for (let i = 0; i < 2; i++) {
          let x = 15 + i * 244
          panel(x, y + 14, 232, j === 3 ? 62 : 41, 0.183, 4, 0x46464a, 0x948577, j % 2 === 0)
        }
      }
    }
    if (office) panel(142, 9, 232, 366, 0.753, 6, 0x28374c)
    else trim(p === 1176 ? 491 : 3, 2, 17, 375, 0x9f634b, 0.291)
    slab(385, 0x978879, 13, 0.36)
    door(15, 422, 155, 0x63514b, 2, true)
    door(192, 414, 138, 0x271f1d, 3)
    door(347, 419, 155, office ? blue : iron, 3, true)
    if (office) {
      badge(424, 464, 36, 0x446895)
      text('Pil', 424, 461, 65, 31, cream)
      sign('LÁCTEOS', 344, 394, 161, 21, blue)
    }
  }
  if (p === 1201 || p === 1213 || p === 1219) {
    const low = p === 1201
    for (let j = 0; j < (low ? 1 : 2); j++)
      for (let i = 0; i < (low ? 2 : 3); i++) {
        if ((p === 1213 && i === 2) || (p === 1219 && i === 0)) continue
        const x = 31 + i * (low ? 245 : 163)
        arc(x, low ? 123 : 53 + 148 * j, low ? 145 : 124, low ? 127 : 81, 0xe1dfda)
      }
    slab(6, light, 13, 0.431)
    slab(low ? 291 : 316, 0x7b8890, 14)
    if (low) door(119, 329, 232, gray, 3, true)
    else {
      const bay = p === 1213 ? 358 : 6
      panel(bay, 13, 149, 302, 0.647, 5, 0x364552, 0x27323b)
      for (let j = 0; j < 10; j++) trim(bay, 14 + 30 * j, 148, 2, 0x29303b, 0.684)
      for (let j = 0; j < 3; j++) trim(bay + 3 + 46 * j, 24, 2, 267, 0x597785, 0.664)
      door(bay + 9, 343, 132, 0xd7d8ce, 2)
      if (p === 1213) door(12, 335, 138, 0xc5c9c1, 2)
      else glass(358, 358, 110, 131, 6, white, 0x818788, false, true)
      glass(194, 358, 120, 131, 6, white, 0x818788, false, true)
    }
  }

  if (p === -1055 || p === -1062) {
    rect(0, 394, 512, 118, 0xaf6757)
    texture()
    for (let i = 0; i < 2; i++) {
      if (i === 0 && p === -1055) door(32, 186, 115, iron)
      else window(51 + i * 232, 172, 152, 111, 4, true, rust)
    }
    slab(36, 0x984d3a, 21)
    slab(70, C, 11)
  }
  if (p === -1071 || p === -1083 || p === -1089) {
    const arcs = p === -1071
    if (arcs) {
      for (let j = 0; j < 4; j++) {
        const x = 12 + 126 * j
        arc(x, 81, 97, 101, brown)
        panel(x, 195, 97, 119, 0.166, 4, glassBlue, rust)
        trim(x - 7, 57, 12, 279, 0xb66055, 0.356)
      }
      slab(185, pale, 11, 0.377)
    } else {
      panel(18, 23, 139, 345, 0.376, 5, 0x47728d, brown)
      panel(223, 22, 231, 343, 0.376, 6, 0x47728d, brown)
      for (let j = 0; j < 3; j++) {
        panel(171, 34 + j * 109, 40, 73, 0.135, 2, 0x57493f)
        trim(157, 108 + j * 109, 84, 8, sand, 0.651)
        trim(9, 122 + j * 109, 142, 7, C, 0.409)
        trim(226, 122 + j * 109, 225, 7, C, 0.409)
      }
      for (let x of [0, 149, 212, 453]) trim(x, 0, 15, 494, 0xae4f42, 0.589)
    }
    stall(arcs ? 386 : 406, 0x9b3730, iron)

    if (p === -1083) {
      for (let i = 0; i < 3; i++) {
        const y = 22 + 109 * i
        trim(299, y, 151, 102, 0xc7b28f, 0.425)
        panel(311, y + 7, 132, 62, 0.474, 4, 0x404842, brown, true)
        trim(295, y + 69, 158, 8, pale, 0.723)
        trim(296, y + 75, 159, 15, 0xa3533e, 0.665)
        trim(296, y + 90, 158, 7, cream, 0.754)
      }
      glass(248, 405, 241, 103, 8, light, 0x504a41, false, false)
      sign('SANTIAGO ELECTRIC', 8, 366, 226, 36, 0x304a78, 0xffb342)
      sign('CARPINTERIA EN ALUMINIO Y VIDRIO', 242, 364, 264, 39, navy, pale)
      text('S Y M', 382, 413, 75, 14, pale)
    } else if (arcs) sign('COMERCIAL FUENTE DE VIDA', 22, 338, 466, 44, blue)
    else sign('MATERIAL ELECTRICO', 12, 367, 483, 29, 0x824457)
  }

  if (p === -1110 || p === -1115 || p === -1124) {
    slab(26, rust, 14)
    texture(0, 497, 1431)
    if (p === -1124) {
      door(55, 142, 233, brown, 3)
      shop(337, 225, 117, 0x958157)
      sign('TALLER', 76, 51, 166, 53, blue)
    } else {
      door(114, 161, 182, brown, 3)
      window(356, 172, 117, 133, 3, true, rust)
    }
  }
  if (p === -1135 || p === -1147) {
    if (p === -1135) {
      rect(0, 0, 252, 512, 0xddd6c3)
      for (let j = 0; j < 2; j++) {
        panel(344, 24 + j * 141, 143, 98, 0.348, 4, glassBlue, iron, true)
        panel(270, 36 + j * 141, 46, 98, 0.271, 2)
        trim(264, 129 + j * 141, 234, 17, light, 0.476)
        for (let i = 0; i < 9; i++) trim(310 + i * 21, 108 + j * 141, 7, 27, cream, 0.511)
      }
      door(268, 384, 51, ruby)
      door(341, 357, 154, 0x6a4753, 3, true)

      window(31, 126, 69, 80, 3, true, cream)
      window(149, 126, 67, 80, 3, true, cream)
      shop(83, 365, 85, 0x7191a3)
      door(189, 367, 53, 0x724044, 2, true)
      trim(7, 219, 240, 134, 0xc6cf9c, 0.248)
      rect(9, 225, 234, 69, 0xece2be)
      for (let x of [45, 203]) {
        badge(x, 263, 29, 0x35436a)
        text('Pil', x, 264, 50, 28, white)
        rect(x + 13, 309, 15, 33, 0xffffff)
        rect(x + 14, 329, 14, 9, 0x345e9c)
      }
      text('AGENCIA', 126, 248, 94, 22, 0x775b39)
      text('AUTORIZADA', 125, 273, 106, 18, 0x775b39)
      for (let j = 0; j < 6; j++) {
        badge(89 + j * 16, 333 - 7 * (j % 2), 11, j % 2 ? 0xc7462f : 0xe7ba3e)
      }
      for (let y of [134, 275])
        for (let j = 0; j < 13; j++) trim(264 + j * 18, y, 14, 8, j % 2 ? 0xaa5443 : white, 0.506)
    } else {
      window(32, 69, 122, 114)
      window(317, 58, 133, 118)
      door(55, 311, 147, 0xb0ae9f, 2, true)
      door(294, 291, 97, rust)
      sign('TALLER', 269, 221, 159, 39, blue)
    }
    slab(6, C, 14)
  }
  if (p === -1157 || p === -1165) {
    masonry(0, 0, 512, 512, 36, 21, true)
    texture()
    if (p === -1157) {
      door(170, 149, 266, red, 2, true)
      sign('FARMACIA', 117, 5, 371, 87, 0x287143)
    } else {
      door(44, 179, 126, brown)
      window(294, 168, 156, 127)
    }
  }
  function zinc(y, h, n) {
    for (let i = 0; i < n; i++) {
      const x = (512 * i) / n,
        d = 512 / n
      rect(
        x,
        y,
        d + 1,
        h,
        [0x908682, 0x726768, 0x726d66, 0x999d9b, 0x9f9895, 0x7c706f][Math.floor(rand() * 6)],
      )
      for (let k = 0; k < d; k += 5) {
        rect(x + k, y, 2, h, '#1c121b5d')
        rect(x + k + 2, y, 1, h, '#f3f0da66')
        if (rand() < 0.21) wash(x + k, y, 3, rand() * h, '#7e391e99', '#722c1509')
      }
    }
  }
  if (p === -1175 || p === -1186) {
    zinc(0, 512, 10)
    texture()
    if (p === -1186) {
      door(340, 187, 76, brown, 1)
      c.beginPath()
      c.arc(91, 193, 46, 0, Math.PI * 2)
      c.strokeStyle = '#9f4432'
      c.lineWidth = 5
      c.stroke()
      line(63, 193, 119, 193, 0xa4513e, 6)
    }
  }
  if (p === -1199) {
    for (let j = 0; j < 4; j++) {
      const y = 9 + j * 99
      for (let i = 0; i < 3; i++) {
        const x = 8 + i * 168
        panel(x, y + 14, 158, 59, i === 1 ? 0.679 : 0.25, j === 2 ? 6 : 3, 0x436d61, 0x66775d)
        trim(x, y + 74, 158, 9, 0xb8a885, i === 1 ? 0.715 : 0.366)
        trim(x, y + 83, 162, 23, white, i === 1 ? 0.818 : 0.41)
      }
    }
    slab(392, white, 16, 0.859)
    stall(439, 0x514a44, 0x40442f)
    sign('CAFETERÍA', 165, 410, 181, 27, ruby)
  }
  if (p === -1209 || p === -1213) {
    panel(12, 39, 488, 87, 0.261, 9, 0x48443e, iron, true)
    panel(48, 209, 424, 88, 0.081, 7, 0x514a47)
    slab(162, cream, 23, 0.617)
    for (let x of [3, 243, 486]) trim(x, 3, 21, 180, cream, 0.591)
    stall(369, 0xa2a384, brown)
  }
  if (p === 1229 || p === 1235 || p === 1248) {
    slab(12, white, 13, 0.246)
    slab(71, white, 21)
    slab(252, white, 11, 0.153)
    for (let i = 0; i < 2; i++) window(43 + i * 235, 109, 114, 66, 3, false, light)
    stall(281, red, p === 1235 ? 0x274a46 : red, 4)
    if (p === 1248) sign('COMEDOR', 117, 259, 225, 27, cream, rust)
  }
  if (p === 1259 || p === 1269) {
    texture(0, 492)
    for (let i = 0; i < 2; i++) {
      const x = 62 + i * 196
      glass(x, 61, 188, 119, 9, silver, 0x4f5759)
      for (let j = 0; j < 8; j++) rect(x, 63 + j * 15, 188, 2, silver)
    }
    slab(205, C, 7)
    door(88, 261, 302, 0x9d9fa0, 4, true)
    if (p === 1259) {
      door(435, 359, 52, rust)
      text('Marathon', 232, 227, 219, 36, 0x574031, 'Georgia')
      for (let j = 0; j < 3; j++)
        badge(354 + 11 * Math.cos(2.1 * j), 228 + 11 * Math.sin(2.1 * j), 9, 0x668446)
    } else {
      rect(0, 370, 173, 142, 0x255436)
      door(6, 363, 169, 0x275639, 3, true)
    }
  }
  if (p === 1279) {
    for (let j = 0; j < 4; j++) {
      const y = 10 + j * 97
      for (let x of [9, 352]) {
        panel(x, y + 12, 146, 61, 0.404, 4, 0x456761, 0x42575b)
        trim(x, y + 76, 146, 22, white, 0.488)
      }
    }
    panel(160, 29, 187, 370, 0.792, 6, 0x528375, 0x354b47)
    for (let i = 0; i < 15; i++) rect(159, 34 + i * 25, 188, 2, 0x3b493b)
    stall(435, gray, gray)
    sign('FLORYDA', 156, 397, 186, 31, ruby, light, 0.852)
    trim(352, 228, 46, 166, iron, 0.659)
    for (let i = 0; i < 6; i++) text('HOSTAL'[i], 375, 246 + i * 26, 32, 22, pale)
  }
  if ([1289, 1309, 1313].includes(p)) {
    const small = p === 1289,
      n = small ? 7 : 11,
      k = small ? 3 : 4,
      h = 449 / n,
      width = 510 / k
    rect(0, 0, 512, 512, raw)
    masonry(0, 0, 512, 512, 13, 4)
    for (let j = 0; j < n; j++) {
      const y = j * h
      for (let i = 0; i < k; i++) {
        let x = i * width
        if ((small && (j >= 4 || i === 1)) || (!small && (i < 2 || p === 1313))) {
          inset(x + 11, y + 4, width - 17, h - 6, 0x40322c)
          rect(x + 21, y + 8, width - 36, h - 14, 0x342723)
          for (let a = 0; a < 3; a++) rect(x + 28 + a * 17, y + 4, 4, h * 0.126, 0xafa090)
        } else if (i === k - 1) {
          inset(x + 36, y + 9, width - 68, h - 16, 0x563d35)
          trim(x + 35, y + 9, width - 67, 3, 0x8b6854, 0.124)
        }
      }
      slab(y, 0xa49d90, 5, 0.371)
    }
    for (let i = 0; i <= k; i++)
      trim(i * width - 3 + (i === 0 ? 4 : i === k ? -6 : 0), 1, 9, 448, 0x958c7c, 0.357)
    zinc(449, 63, 15)
    if (small) {
      door(173, 468, 74, 0x765746)
    }
  }
  if (p === 1299) {
    rect(0, 0, 512, 512, 0xe6e4db)
    for (let j = 0; j < 3; j++) window(37 + j * 165, 48, 100, 91)
    trim(0, 225, 512, 19, 0xa49b8c, 0.478)
    stall(293, 0x456897, gray)
    sign('FARMACIA', 167, 241, 226, 48, blue)
  }
  if (p === 1325 || p === 1333) {
    // Corner bank of glass and a return with two projecting upper bays.
    const side = p === 1325
    rect(0, 0, 512, 512, 0xd8b581)
    for (let i = 0; i < 3; i++) {
      const x = side ? 8 + 126 * i : 137 + 124 * i
      const y0 = i !== 2 ? 48 : 17
      trim(x - 5, y0, 118, 260 - y0, white, 0.682)
      for (let j = 0; j < (i === 2 ? 3 : 2); j++) {
        const y = y0 + ((254 - y0) / (i === 2 ? 3 : 2)) * j + 9
        panel(x, y, 106, i === 2 ? 47 : 59, 0.697, 4, 0x356965, 0x475758, true)
        trim(x - 1, y + (i === 2 ? 48 : 60), 108, 5, cream, 0.745)
      }
      panel(x, 272, 105, 52, 0.231, 4, 0x356877, 0x2f4145)
      trim(x - 4, 326, 113, 54, cream, 0.265)
    }
    const a = side ? 382 : 7
    trim(a, 30, 122, 358, 0xf2dfbd, 0.56)
    for (let j = 0; j < 18; j++) rect(a, 38 + j * 19, 122, 1.28, 0xefebe4)
    trim(a + 18, 61, 89, 306, 0x244343, 0.72)
    for (let y of [6, 25, 384]) trim(0, y, 512, 5, white, 0.347)
    stall(426, 0x554030, 0x503c3a)
    if (!side) {
      shop(166, 421, 83, 0x734133)
      sign('COSMÉTICOS', 65, 394, 94, 22, 0x30403f, pale)
      sign('COMERCIAL', 266, 404, 183, 22, 0xede9dc, iron)
    }
  }
  if (p === 1348) {
    rect(0, 0, 512, 512, 0xe2e4df)
    panel(9, 24, 478, 108, 0.258, 17, 0x4d8297, white)
    trim(0, 125, 512, 16, white, 0.486)
    for (let j = 0; j < 3; j++) {
      window(j * 164 + 12, 182, 137, 84, 4, true, white)
      door(j * 164 + 12, 359, 137, [0x7b846e, 0x924b43, 0x6a6255][j], 3, true)
    }
    sign('Punto', 321, 253, 164, 61, 0x384d7e)
    badge(446, 285, 24, 0x23396c)
    text('tigo', 447, 285, 46, 19, white)
    trim(0, 294, 302, 58, 0xcbb2a7, 0.313)
    text('VENTAS', 151, 328, 161, 32, blue)
  }
  if (p === 1359 || p === 1368) {
    const left = p === 1359
    rect(0, 0, 512, 512, left ? 0xf4eee2 : 0xddd6c4)
    for (let j = 0; j < 3; j++) {
      const y = 18 + j * 115
      for (let i = 0; i < 2; i++) {
        const x = 24 + i * 241
        panel(x, y, 205, 78, 0.154, 4, 0x80887e, 0x5f5b51, true)
        if (!left || j === 1) for (let k = 0; k < 9; k++) rect(x + 9 + k * 22, y, 2, 77, 0x675949)
        if (left && j === 1) {
          wash(x, y + 21, 202, 57, '#9d413730', '#843e36a3')
          for (let k = 0; k < 9; k++) rect(x + 11 + k * 21, y + 23, 5, 54, '#e1c8b455')
        }
      }
      slab(y + 83, white, 6, 0.214)
    }
    for (let x of [1, 232, 474]) trim(x, 0, 35, 368, white, 0.252)
    texture(0, 344, 637)
    slab(345, cream, 13, 0.412)
    if (left) {
      door(44, 357, 192, 0x60453a, 3, true)
      shop(287, 378, 193, rust)
      sign('Ventas', 174, 344, 234, 39, 0xdddcd7, 0x657b7f, 0.446)
    } else {
      door(12, 389, 171, 0xa9a29c, 2, true)
      door(187, 382, 73, rust)
      door(301, 366, 176, 0x623134, 2, true)
      sign('punto', 4, 340, 230, 56, white, blue, 0.438)
      badge(170, 365, 25, 0x3486c1)
      text('entel', 169, 364, 43, 15, white)
      sign('entel', 234, 341, 41, 51, blue, white, 0.46)
    }
  }
  if (p === 1376 || p === 1380) {
    const side = p === 1380
    const x = side ? 9 : 315
    for (let j = 0; j < 4; j++) {
      const y = 10 + j * 95
      trim(x - 6, y, 182, 88, 0xb96c6d, 0.574)
      panel(x + 1, y + 6, 166, 61, 0.643, 4, 0x597078, 0xd5cab3, true)
      trim(x - 6, y + 69, 182, 8, 0xe2b481, 0.723)
      panel(side ? 204 : 17, y + 7, side ? 128 : 134, 61, 0.278, 3, 0x726964, 0xeeeeea, true)
      if (side) panel(365, y + 7, 125, 61, 0.17, 3, 0x596668, 0xdac4ad)
    }
    if (!side) trim(156, 2, 139, 379, 0xc3807d, 0.503)
    stall(408, 0x594039, 0x674b40)
    texture(361, 149, 481)
  }
  if ([1389, 1392, 1403].includes(p)) {
    rect(0, 0, 512, 512, 0xaaa297)
    const n = p === 1392 ? 2 : 3
    const step = 493 / n
    for (let i = 0; i < n; i++) {
      const x = 8 + i * step
      for (let j = 0; j < 3; j++) {
        const y = 18 + j * 116
        trim(x, y, step - 7, 116, C, 0.284)
        for (let k = 0; k < 2; k++) {
          const a = x + step * (0.058 + 0.44 * k)
          if (j === 0) {
            inset(a, y + 7, step * 0.393, 76, 0x392b24)
            for (let m = 0; m < 4; m++)
              line(a + step * 0.39, y + 12 + 13 * m, a + step * 0.145, y + 6 + 7 * m, 0x816953, 2.7)
          } else panel(a, y + 7, step * 0.398, 71, 0.306, 2, 0x625448, 0xa9a295, true)
        }
      }
      for (let u of [0.009, 0.468, 0.913]) trim(x + step * u, 3, step * 0.066, 349, 0xbdb5a8, 0.451)
    }
    texture(0, 351)
    slab(345, C, 18, 0.71)
    stall(408, 0x7d6b4e, blue)
  }
  if (p === 1413) {
    masonry(0, 0, 512, 512, 22, 9)
    window(65, 79, 151, 84, 3, true, 0x977e63)
    sign('Beijing', 285, 106, 207, 53, 0x692f2d)
    shop(16, 277, 207, 0x355784)
    door(288, 246, 206, 0x973b39, 1, true)
  }
  if (p === 1420 || p === 1427) {
    if (p === 1420) {
      for (let j = 0; j < 5; j++) {
        const y = j * 67 + 17
        trim(77, y, 429, 56, 0xd1a89a, 0.169)
        panel(103, y + 5, 357, 42, 0.205, 6, 0x836754, gray, true)
        trim(64, y + 51, 445, 7, white, 0.934)
      }
      sign('HOLLMAN', 82, 177, 371, 27, 0xebe7df, 0x6c4339, 0.958)
      trim(1, 4, 63, 359, red, 0.739)
      trim(91, 349, 414, 65, 0x352e2e, 0.394)
      text('Galería', 298, 365, 243, 18, white, 'Georgia')
      text('GALÓN', 291, 391, 269, 32, cream, 'Georgia')
    } else {
      trim(0, 0, 279, 347, 0x595548, 0.769)
      masonry(0, 0, 279, 349, 17, 7, true)
      panel(131, 37, 74, 286, 0.802, 2, 0x727574, 0x746e60)
      for (let j = 0; j < 27; j++) rect(131, 37 + 10 * j, 73, 1.5, silver)
      sign('Beijing', 304, 355, 192, 33, 0x663131, white, 0.21)
      trim(0, 349, 127, 65, 0x403b38, 0.398)
    }
    stall(440, ruby, 0x843434)
  }
  if (p === 1434 || p === 1443) {
    for (let i = 0; i < 3; i++) {
      panel(25, 13 + i * 111, 464, 68, 0.336, 7, 0x755547, 0x795749, true)
      slab(i * 111 + 85, cream, 20, 0.427)
    }
    if (p === 1434) {
      trim(223, 1, 278, 337, iron, 0.567)
      panel(233, 21, 257, 311, 0.599, 5, 0x30516c, 0x8f785d)
      for (let i = 0; i < 7; i++) rect(233, 21 + 45 * i, 257, 1.3, 0xc2a769)
      trim(111, 105, 79, 222, 0x282633, 0.786)
      for (let i = 0; i < 7; i++) text('DOMINGO'[i], 151, 127 + i * 30, 61, 26, 0xeadaac)
      sign('GALERÍA', 65, 88, 168, 33, 0x272638, white, 0.787)
      sign('ORURO', 211, 341, 281, 49, 0x843f33, 0xf1da7b)
      for (let k = 0; k < 4; k++) {
        const a = 247 + k * 58
        rect(a, 251, 51, 79, [0x566758, 0x913c45, 0x9c734e, 0x36898a][k])
        for (let j = 0; j < 8; j++) rect(a + 3, 256 + j * 8, 43, 3, '#f3e3919c')
      }
    } else {
      sign('GALERÍA', 18, 323, 335, 41, 0x2f3032)
      sign('6 DE AGOSTO', 18, 364, 335, 41, 0x2f3032)
      trim(381, 3, 130, 325, 0x99573b, 0.468)
      masonry(381, 6, 130, 323, 15, 5, true)
    }
    stall(417, 0x7a4137, gray)
  }
  if (p === 1452) {
    masonry(0, 0, 512, 512, 57, 16, true)
    texture(19, 491, 1163)
    slab(9, 0xbaab92, 21)
    window(14, 144, 129, 67, 3, true, 0x766e57)
    door(52, 327, 82, olive)
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 7; i++) {
        const x = 174 + i * 47,
          y = 100 + j * 49
        rect(x, y, 47, 48, white)
        rect(x + 6, y + 6, 34, 31, 0x494b7a)
        text('LIZ', x + 23, y + 21, 34, 24, white)
      }
    sign('UBU   Celulares y Accesorios', 174, 196, 329, 59, navy, light, 0.34)
    stall(367, 0x664c49, 0x5a5354)
  }
  if (p === 1465) {
    rect(0, 0, 512, 512, 0xe28d7f)
    for (let j = 0; j < 3; j++) {
      panel(19 + j * 171, 43, 134, 89, 0.163, 6, 0x505552, 0x594b38)
      trim(11 + j * 171, 135, 149, 10, white, 0.262)
      trim(1 + j * 171, 9, 10, 208, white, 0.27)
    }
    slab(8, white, 15, 0.337)
    slab(198, white, 14, 0.344)
    door(9, 231, 152, gray, 3, true)
    shop(201, 252, 138, 0xb67444)
    shop(357, 253, 135, 0x697d4c)
    sign('BAÑO', 132, 102, 111, 49, 0xbb5281, white, 0.372)
    sign('PÚBLICO', 132, 151, 111, 39, 0xbb5281, white, 0.372)
    sign('VIVA', 354, 151, 144, 49, 0xe4c37c, olive, 0.392)
  }
  if (p === 1479) {
    masonry(0, 0, 512, 512, 48, 22, true)
    texture(12, 485, 1984)
    slab(12, 0xe3d6bb, 16)
    door(21, 223, 74, brown)
    door(171, 273, 86, iron)
    door(276, 249, 46, 0xa4453e, 3, true)
    shop(349, 272, 116, olive)
    sign('BAÑO', 25, 174, 85, 41, white, red)
    sign('VIVA', 318, 29, 142, 68, 0x39392e, 0xd4ce6a)
  }
  if (p <= -1229 && p >= -1313) {
    rect(0, 363, 512, 149, 0x908781)
    masonry(0, 395, 512, 117, 23, 9, true)
    texture()
    const open = [-1236, -1248, -1260].includes(p)
    if (open) {
      glass(16, 164, 305, 127, 11, iron, 0x707062)
      for (let k = 0; k < 6; k++) rect(16, k * 22 + 168, 302, 2, iron)
      for (let k = 0; k < 7; k++) rect(16 + k * 45, 158, 4, 140, gray)
    }
    for (let x of [1, 318, 495]) trim(x, 0, 16, 510, gray, 0.247)
    trim(0, 361, 512, 7, gray, 0.113)
    if (open) window(365, 164, 88, 83, 3, false, gray)
    if (p === -1260 || p === -1295) door(344, 283, 91, brown, 3)
    if (p === -1236 || p === -1229) {
      trim(4, 226, 504, 65, 0x74abb3, 0.397)
      for (let j = 0; j < 11; j++) {
        rect(10 + 45 * j, 231, 39, 51, j % 2 ? 0x2f8b95 : 0xe4d5b7)
        rect(12 + 45 * j, 235, 34, 10, j % 2 ? 0x416eb7 : 0xc07443)
        badge(29 + 45 * j, 261, 10, white)
      }
    }
    script(155, 454, 22, 11)
  }
  if (p <= -1323) {
    texture()
    const x = 109 + (id % 4) * 67
    zinc(0, 165, 15)
    if (p === -1342) {
      trim(302, 3, 207, 196, 0xe8d5bd, 0.591)
      text('POOSH!', 393, 58, 144, 37, 0x875535)
      badge(451, 137, 49, 0xb16a42)
      badge(451, 137, 37, 0xe5b16f)
    }
    stall(163, [0x705d4b, blue, 0x876539, 0x917432][id % 4], 0x5a5146, 5)
    if (p === -1330) sign('TODOS', 81, 8, 187, 85, white, 0xc67f43)
  }
}

// Folded sheet, small shutters and fabrics are open quads. Most surfaces
// have no visible back, reducing the cost of the two busy market blocks.
export function marketDetail(id, { w, box, quad }) {
  const [p, H, C] = plots[id],
    W = w.width,
    S = W / 2,
    X = (t) => W * (0.5 - t),
    Y = (t) => H - ((H - 0.12) * t) / 512
  let state = w.seed | 0
  function rand() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  const pick = (list) => list[Math.floor(rand() * list.length)]
  const fabrics = [
    0x1c4869, 0xb73139, 0x40567a, 0xd69a43, 0x207961, 0xd9ceae, 0x934670, 0x7f7896, 0x235084,
    0xc8735e, 0x6ea09f, 0x8a362f,
  ]
  const tarps = [0xe7e1d6, 0xded5c3, 0xf1ebe2, 0x45618b, 0x9b4146, 0xc2beba, 0xe8e3d2, 0xb3b7c4]
  function panel(x, y, d, sx, sy, c) {
    const l = x - sx / 2,
      r = x + sx / 2
    quad([l, y, d], [r, y, d], [r, y + sy, d], [l, y + sy, d], c)
  }
  function line(a, b, r, c) {
    const k = [
      Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? 0 : r,
      Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? r : 0,
    ]
    quad(a, b, [b[0] + k[0], b[1] + k[1], b[2]], [a[0] + k[0], a[1] + k[1], a[2]], c)
  }
  function arcFloor(x, y, d, r, thick, col) {
    for (let j = 0; j < 10; j++) {
      const point = (t, h) => [
        x + r * Math.cos((t * Math.PI) / 10),
        y + h,
        d + r * (p === 1289 ? 0.921 : 0.593) * Math.sin((t * Math.PI) / 10),
      ]
      const a = point(j, 0),
        b = point(j + 1, 0),
        at = point(j, thick),
        bt = point(j + 1, thick)
      quad(a, b, bt, at, col)
      quad([x, y, d], a, b, [x, y, d], 0x847866)
      quad([x, y + thick, d], at, bt, [x, y + thick, d], 0xb3a893)
    }
  }
  function banner(x, y, d, size = 1, mast = true) {
    if (mast) box(x, y - 0.27 * size, d, 0.047, 2.12 * size, 0.051, 0x767166)
    for (let k = 0; k < 3; k++) {
      const curve = (i, t) => [
        x + i * 0.37 * size,
        y + size * (0.719 - 0.28 * k - 0.085 * Math.sin(i * 2.25) - 0.28 * t),
        d + 0.136 * Math.sin(i * 1.67),
      ]
      for (let j = 0; j < 4; j++)
        quad(
          curve(j, 0),
          curve(j + 1, 0),
          curve(j + 1, 1),
          curve(j, 1),
          [red, 0xe7bd31, 0x147641][k],
        )
    }
  }
  function awning(x, y, b, d, color, torn = false) {
    const sag = 0.027 + 0.099 * rand(),
      panels = 10,
      tilt = 0.11 * rand()
    const edge = (a, j, l = 0) => {
      let t = a / panels
      const drops = j * (0.27 + tilt * t + sag * Math.sin(Math.PI * t)) + (a % 2 ? 0.027 : 0)
      return [
        x + b * (t - 0.5),
        y - drops - l,
        0.185 + j * (d - 0.185) + 0.034 * Math.cos(a * 1.72),
      ]
    }
    for (let a = 0; a < panels; a++) {
      let c = a % 2 && torn ? 0xd8d4d1 : color
      quad(edge(a, 0), edge(a + 1, 0), edge(a + 1, 1), edge(a, 1), c)
      quad(edge(a, 1), edge(a + 1, 1), edge(a + 1, 1, 0.107), edge(a, 1, 0.107), color)
    }
    box(x, y - 0.355, d - 0.07, b, 0.039, 0.043, iron)
    for (let sign of [-1, 1]) {
      const a = x + sign * b * 0.47
      line([a, y - 0.39, d - 0.15], [a, y - 0.067, 0.167], 0.033, iron)
    }
  }
  function garment(x, y, d, c, sz) {
    const t = sz * 0.09
    const f = (u, v) => [x + u * t, y + v * t, d + 0.03 * Math.sin(u)]
    quad(f(-1.76, -3.61), f(1.76, -3.58), f(1.59, 2.39), f(-1.51, 2.38), c)
    for (let s of [-1, 1]) {
      quad(f(1.57 * s, 2.4), f(2.98 * s, 1.2), f(2.37 * s, -0.29), f(1.23 * s, 0.21), c)
      line(f(0.3 * s, 2.18), f(0, 3.09), 0.013, silver)
    }
    panel(x, y - 0.131, d + 0.042, 0.243 * sz, 0.028, pick([light, white, navy, gray]))
  }
  function parasol(x, z, y, radius) {
    const cloth = pick([0x294c89, 0x7886aa, 0xa92e37, 0x267255, 0xa69697])
    const accent = pick([light, 0xe1ceba, cloth])
    box(x, y / 2, z, 0.031, y, 0.031, iron)
    for (let i = 0; i < 12; i++) {
      const at = (a, r, dy) => [
        x + radius * r * Math.cos((a * Math.PI) / 6),
        y + dy,
        z + radius * r * Math.sin((a * Math.PI) / 6),
      ]
      const shade = i % 2 ? cloth : accent
      quad(at(i, 0, 0.284), at(i, 0.74, 0.136), at(i + 1, 0.74, 0.136), at(i + 1, 0, 0.284), shade)
      quad(
        at(i, 0.74, 0.136),
        at(i, 1, -0.141),
        at(i + 1, 1, -0.141),
        at(i + 1, 0.74, 0.136),
        shade,
      )
      quad(at(i, 1, -0.141), at(i, 1, -0.236), at(i + 1, 1, -0.236), at(i + 1, 1, -0.141), shade)
    }
  }
  function counter(x, b, d, k) {
    const col = pick(fabrics),
      h = 0.654 + rand() * 0.38
    if (rand() < 0.431) {
      for (let s of [-1, 1]) {
        const a = x + s * b * 0.403
        box(a, h * 0.5 + 0.113, d, 0.056, h, 0.573, 0x796652)
      }
      box(x, h - 0.076, d, b * 0.932, 0.403, 0.723, col)
      box(x, h * 0.246, d, b * 0.863, 0.034, 0.511, brown)
    } else {
      box(x, h * 0.5 + 0.123, d, b * 0.95, h, 0.734, col)
      panel(x, h * 0.805, d + 0.37, b * 0.939, 0.047, pick(fabrics))
      panel(x, h * 0.653, d + 0.37, b * 0.939, 0.028, light)
    }
    box(x, h + 0.139, d, b, 0.046, 0.804, 0xd1c0a3)
    if (k === 0) {
      // Folded trousers and socks.
      for (let j = 0; j < 4; j++) {
        const a = x + (j - 1.5) * b * 0.208,
          t = 1 + Math.floor(rand() * 5)
        for (let i = 0; i < t; i++) {
          const c = pick(fabrics)
          box(a + rand() * 0.028, h + 0.198 + i * 0.085, d + 0.066, b * 0.187, 0.078, 0.495, c)
          panel(a, h + 0.18 + i * 0.085, d + 0.318, 0.055, 0.041, cream)
        }
      }
    } else {
      // Bottles, tins and bags on the counter.
      for (let j = 0; j < 9; j++) {
        const a = x + (j - 4) * b * 0.099,
          z = d + 0.04 + 0.173 * rand(),
          size = 0.098 + rand() * 0.214
        box(a, h + 0.167 + size / 2, z, b * 0.08, size, 0.11, pick(fabrics))
        panel(a, h + 0.177, z + 0.061, b * 0.057, 0.048, white)
      }
    }
  }
  function stall(x, b, k, high, deep, color) {
    const cloth = k === 0 || k === 1
    if (rand() < 0.145) parasol(x, 1.055, 2.541, b * 0.506)
    else awning(x, high, b, deep, color, k === 2)
    for (let s of [-1, 1]) box(x + s * 0.453 * b, 1.257, 1.067, 0.038, 2.374, 0.038, 0x726654)
    box(x, 2.163, 0.869, b * 0.963, 0.036, 0.043, 0x665552)
    if (cloth) {
      for (let i = 0; i < 6; i++) {
        const a = x + (i - 2.5) * b * 0.144
        if (k === 0) garment(a, 1.906, 0.944 + 0.059 * rand(), pick(fabrics), 0.95 + 0.219 * rand())
        else {
          const c = pick(fabrics),
            drop = 0.626 + 0.351 * rand()
          panel(a, 2.15 - drop, 0.892, b * 0.141, drop, c)
          for (let s of [-1, 1])
            panel(a + s * 0.057 * b, 2.152 - drop, 0.895, 0.011, drop, pick([pale, navy]))
        }
      }
    } else {
      panel(x, 0.355, 0.59, b * 0.908, 1.745, 0x54403a)
      for (let j = 0; j < 4; j++) {
        panel(x, 1.188 + 0.247 * j, 0.622, b * 0.854, 0.031, 0x9b8358)
        for (let i = 0; i < 11; i++)
          panel(
            x + (i - 5) * b * 0.074,
            1.226 + 0.247 * j,
            0.654,
            0.134,
            0.129 + 0.091 * rand(),
            pick(fabrics),
          )
      }
    }
    counter(
      x + b * (rand() - 0.5) * 0.13,
      b * (0.673 + 0.242 * rand()),
      0.874 + 0.184 * rand(),
      k % 2,
    )
  }
  // Av. Ejército. The upper levels include radio panels, flag poles and the
  // round red roof advertisement seen on both sides of the intersection.
  if (p === 1074 || p === 1077) {
    const x = (p === 1074 ? -1 : 1) * W * 0.257
    const y = H + 1.284
    for (let j = 0; j < 24; j++) {
      const edge = (i, r) => [
        x + r * Math.cos((i * Math.PI) / 12),
        y + r * Math.sin((i * Math.PI) / 12),
        0.719,
      ]
      const a = edge(j, 1.697),
        b = edge(j + 1, 1.697)
      quad([x, y, 0.719], a, b, [x, y, 0.719], 0xa41e22)
      quad(a, b, edge(j + 1, 1.758), edge(j, 1.758), 0xd0b788)
    }
    panel(x, y - 0.085, 0.733, 3.17, 0.29, cream)
    for (let i = -2; i < 3; i++) box(x + i * 0.462, y - 0.53, 0.752, 0.082, 0.096, 0.019, 0xd9a443)
    for (let s of [-1, 1]) {
      const a = x + s * W * 0.158
      box(a, H + 0.827, 0.354, 0.078, 2.417, 0.093, iron)
      box(a, H + 1.927, -1.593, 0.063, 4.756, 0.075, 0x969ba1)
      box(a + 0.126, H + 3.441, -1.612, 0.217, 1.368, 0.261, 0xe3ded0)
      for (let j = 0; j < 8; j++)
        line([a, H + j * 0.5, -1.577], [a + 0.306, H + j * 0.5 + 0.48, -1.577], 0.033, gray)
    }
    for (let j = 0; j < 13; j++)
      box(X((j + 0.5) / 13), H * 0.53, 0.621, 0.019, H * 0.56, 0.048, 0x3b3131)
    if (p === 1074) banner(-1, H + 4.56, -0.7, 1.13)
  }
  if (p === -1083 || p === -1089) {
    for (let j = 0; j < 3; j++) {
      const y = Y(110 + j * 109)
      for (let i = 0; i < 4; i++)
        box(X(0.389), y + 0.161 + i * 0.156, 0.557, W * 0.156, 0.029, 0.032, 0x5b3934)
      for (let s of [-1, 1])
        box(X(0.39 + 0.076 * s), y + 0.321, 0.553, 0.043, 0.827, 0.042, 0x5b3934)
    }
  }

  // Carried to the sidewalk by the glass and aluminium shops.
  if (p === -1083) {
    for (let i = 0; i < 3; i++) {
      const x = X(0.516 + i * 0.104),
        h = 2.51 + 0.27 * i
      for (let side of [-1, 1])
        line([x + side * 0.201, 0.139, 1.242], [x + side * 0.201, h, 0.472], 0.067, 0xc5c6c9)
      for (let j = 1; j < 9; j++)
        box(
          x,
          0.141 + ((h - 0.149) * j) / 9,
          1.242 - (0.771 * j) / 9,
          0.452,
          0.036,
          0.039,
          0xb2b9bd,
        )
    }
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 16; j++) {
        const pt = (t) => [
          X(0.231) + 0.478 * Math.cos((t * Math.PI) / 8),
          0.197 + i * 0.081,
          0.966 + 0.423 * Math.sin((t * Math.PI) / 8),
        ]
        const a = pt(j),
          b = pt(j + 1)
        quad(
          a,
          b,
          [b[0], b[1] + 0.071, b[2]],
          [a[0], a[1] + 0.071, a[2]],
          i % 2 ? 0xa55734 : 0x713a2b,
        )
      }
  }
  if (p === 1134) {
    banner(X(0.79), Y(69) + 0.921, 1.078, 0.825)
    box(X(0.745), Y(226), 0.475, W * 0.488, 0.145, 0.919, 0xc8b698)
    for (let i = 0; i < 16; i++)
      box(X(0.528 + i * 0.029), Y(226) + 0.467, 0.915, 0.037, 0.938, 0.04, brown)
    box(X(0.745), Y(226) + 0.911, 0.917, W * 0.486, 0.047, 0.069, brown)
  }
  if (p === -1199) {
    for (let i = 1; i < 8; i++) box(-S - 0.051, (H * i) / 8, -4.443, 0.118, 0.109, 9.02, 0x807469)
    for (let i = 1; i < 5; i++) box(-S - 0.041, H / 2, -1.805 * i, 0.114, H, 0.092, 0x998777)
  }
  if (p === 1115 || p === 1109) {
    box(0, H + 0.575, -1.85, W + 0.122, 0.164, 4.073, tile, 0.277)
    for (let j = 0; j < 51; j++)
      box(
        ((j - 25) * W) / 51,
        H + 0.677,
        -1.862,
        0.101,
        0.043,
        4.137,
        j % 2 ? 0xa15841 : 0xba7459,
        0.277,
      )
    awning(0, 2.94, W * 0.371, 1.072, 0xb0c476)
  }
  if (p === -1175 || p === -1186) {
    // Roof formwork and projecting rebar beyond the temporary zinc enclosure.
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * W * 0.282
      box(x, H + 0.931, -1.526, 0.246, 1.864, 0.266, 0xab9b85)
      for (let s of [-1, 1])
        box(x + s * 0.102, H + 2.53, -1.498, 0.018, 1.956 + rand(), 0.017, iron)
      for (let i = 0; i < 3; i++)
        box(x + 0.943 * i, H + 0.612, -1.326, 0.058, 1.287, 0.091, 0x886a44)
    }
    box(0, H + 1.247, -1.386, W, 0.176, 0.311, 0x986949)
    for (let k = 0; k < 9; k++)
      box(((k - 4) * W) / 9, H + 1.502, -1.663, 0.092, 0.063, 1.345, 0x756044)
    if (p === -1175) banner(X(0.397), H + 2.164, 0.071)
  }
  if (p === -1199) {
    for (let j = 0; j < 4; j++) {
      let y = Y(82 + j * 99)
      box(0, y, 0.324, W * 0.332, 0.162, 0.762, 0xab9e83)
      for (let s of [-1, 1]) box(s * W * 0.163, y + 0.986, 0.547, 0.046, 2.113, 0.391, 0x4b695d)
    }
    awning(X(0.723), 2.734, 2.361, 1.146, 0x507453)
  }
  if (p === 1166 || p === 1188) awning(-W * 0.355, 2.971, W * 0.277, 1.24, blue)
  if ([1201, 1213, 1219].includes(p)) {
    const low = p === 1201
    for (let j = 0; j < (low ? 1 : 2); j++)
      for (let i = 0; i < (low ? 2 : 3); i++) {
        const left = 31 + i * (low ? 245 : 163),
          width = low ? 145 : 124,
          y = low ? 123 : 53 + j * 148
        const point = (t) => [
          X((left + t * width) / 512),
          Y(y + 19 - 19 * Math.sin(t * Math.PI)),
          0.086,
        ]
        for (let l = 0; l < 10; l++) line(point(l / 10), point((l + 1) / 10), 0.048, light)
        for (let s of [0, 1])
          box(
            X((left + s * width) / 512),
            Y(y + (low ? 74 : 51)),
            0.075,
            0.052,
            low ? 1.274 : 1.239,
            0.071,
            light,
          )
      }
    if (p === 1213) {
      box(0, H + 0.628, -2.661, W + 0.128, 0.179, 6.261, gray, 0.194)
      for (let j = 0; j < 38; j++)
        box((W * (j - 18.5)) / 38, H + 0.729, -2.661, 0.037, 0.032, 6.271, 0x9e9c8c, 0.194)
    }
  }
  if (p >= 1229 && p <= 1248) {
    const n = 4,
      b = W / n
    for (let j = 0; j < n; j++) {
      const x = (j - 1.5) * b
      awning(
        x,
        3.108 + 0.117 * rand(),
        b - 0.026,
        1.675,
        pick([0x957b64, 0xc5b298, 0xe2d7bf, 0xb4ac9f]),
        true,
      )
      if ((p + j) % 3 === 1) {
        panel(x, 0.425, 1.1, b * 0.911, 1.894, 0x105547)
      } else {
        counter(x, b * 0.704, 0.957, 1)
        for (let a of [-1, 1]) {
          box(x + a * 0.505, 0.496, 1.514, 0.413, 0.073, 0.362, red)
          box(x + a * 0.505, 0.784, 1.391, 0.381, 0.499, 0.068, 0xa62c31)
          for (let s of [-1, 1])
            box(x + a * 0.505 + s * 0.161, 0.263, 1.538, 0.044, 0.386, 0.049, red)
        }
      }
    }
  }
  if (p === 1259 || p === 1269) {
    const curve = (t, z, dy = 0) => [X(t), H + 0.072 + 1.95 * (1 - (t * 2 - 1) ** 2) + dy, z]
    const a = -0.104,
      b = -7.655
    for (let j = 0; j < 24; j++) {
      const t = j / 24,
        u = (j + 1) / 24
      quad([X(t), H - 0.02, 0.157], [X(u), H - 0.02, 0.157], curve(u, 0.157), curve(t, 0.157), C)
      quad(curve(t, 0.25), curve(u, 0.25), curve(u, b), curve(t, b), 0x8e8981)
      quad(
        curve(t, 0.292, 0.066),
        curve(u, 0.292, 0.066),
        curve(u, 0.292, -0.121),
        curve(t, 0.292, -0.121),
        0x8f8370,
      )
      quad(
        curve(t, a),
        curve(t + 0.004, a, 0.037),
        curve(t + 0.004, b, 0.037),
        curve(t, b),
        0xbdb9ac,
      )
    }
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 10; i++)
        box(X(0.126 + j * 0.383 + i * 0.039), Y(120), 0.059, 0.043, 1.68, 0.043, 0xb6bbb5)
    if (p === 1259 || p === 1269) {
      const a = X(p === 1259 ? 0.227 : 0.474)
      parasol(a, 1.872, 2.224, 1.156)
      box(a, 0.786, 1.858, 1.262, 1.014, 0.883, p === 1259 ? 0xd7cbad : 0x305281)
      box(a, 1.293, 1.858, 1.31, 0.069, 0.923, 0xa4b1bb)
      for (let k = 0; k < 6; k++)
        box(a + (k - 2.5) * 0.136, 1.412, 1.998, 0.119, 0.25, 0.138, pick(fabrics))
    }
    if (p === 1269) stall(X(0.823), 2.441, 3, 2.842, 1.861, 0x4c8566)
  }
  if (p === 1279) {
    banner(X(0.724), 6.429, 1.061, 1.312)
    for (let j = 0; j < 4; j++)
      for (let s of [-1, 1]) {
        const y = Y(84 + 97 * j),
          x = W * 0.334 * s
        for (let k = 0; k < 3; k++)
          box(x, y + 0.171 + k * 0.126, 0.561, W * 0.316, 0.022, 0.039, 0x606158)
        for (let i = 0; i < 6; i++)
          box(x + W * 0.06 * (i - 2.5), y + 0.242, 0.554, 0.031, 0.477, 0.028, 0x6a6754)
      }
  }
  if (p === 1289 || p === 1309 || p === 1313) {
    const n = p === 1289 ? 7 : 11
    const x = W * (p === 1289 ? -0.014 : p === 1309 ? -0.344 : 0.337)
    for (let j = 0; j < n; j++) {
      let y = Y(((j + 1) * 449) / n)

      if (p === 1289) {
        arcFloor(x, y, 1.072, Math.min(1.693, W * 0.219), 0.255, 0xd2bc9f)
        box(0, y + 0.123, 0.537, W - 0.069, 0.249, 1.022, 0xc6b7a4)
        for (let side of [-1, 1]) {
          const a = side * W * 0.389
          if (j < 4) {
            box(a, y + 0.638, 0.568, W * 0.207, 0.91, 0.161, 0xae6247)
            for (let k = 0; k < 6; k++) {
              box(a, y + 0.302 + k * 0.133, 0.66, W * 0.201, 0.014, 0.023, 0xd08a6e)
              for (let m = 0; m < 4; m++)
                panel(
                  a + W * ((m - 1.714) * 0.043 + 0.018 * (k % 2)),
                  y + 0.306 + k * 0.133,
                  0.682,
                  0.013,
                  0.117,
                  0xe69875,
                )
            }
          }
          box(a, y + 1.536, 0.603, 0.231, 3.084, 0.363, 0xad9886)
        }
        for (let k = 0; k < 12; k++) {
          const a = (k - 5.5) * W * 0.076
          box(a, y - 0.043, 0.489, 0.055, 0.093, 0.88, 0x87715e)
        }
      } else {
        arcFloor(x, y, 0.613, 1.166, 0.277, 0xc7b396)
        if (p === 1309) {
          box(W * 0.125, y + 0.067, 0.623, W * 0.72, 0.242, 1.22, 0xbba892)
          box(S + 0.047, y + 0.083, -4.719, 0.24, 0.24, 10.211, 0xb8a391)
          for (let k = 0; k < 4; k++)
            box(S + 0.052, y + 1.507, -0.44 - k * 2.39, 0.222, 3.063, 0.212, 0xae9b88)
          for (let k = 0; k < 21; k++)
            box(X(0.025 + 0.033 * k), y - 0.085, 0.548, 0.046, 0.108, 1.126, 0x8b745e)
          for (let k = 0; k < 3; k++)
            box(X(0.037 + 0.256 * k), y + 1.519, 0.971, 0.23, 3.088, 0.272, 0xad9b8a)
        }
      }
      box(0, y + 0.106, 0.291, W, 0.221, 0.392, 0xaca18a)
      if (p === 1313)
        for (let i = 0; i < 3; i++) {
          let a = X(0.478 + 0.217 * (i - 1))
          box(a, y + 0.092, 0.52, W * 0.211, 0.164, 1.175, 0x958571)
          for (let k = 0; k < 5; k++)
            box(a + (k - 2) * 0.429, y - 0.028, 0.513, 0.041, 0.066, 0.882, 0x675440)
        }
    }
    for (let j = 0; j < 5; j++) {
      const x = (j - 2) * W * 0.23
      box(x, H + 0.611, -0.324, 0.17, 1.27, 0.199, 0xa39482)
      for (let s of [-1, 1]) box(x + s * 0.07, H + 1.323, -0.392, 0.018, 1.38, 0.023, iron)
    }
    box(0, H + 1.282, -0.31, W, 0.177, 0.321, 0x90795b)
  }

  if (p >= 1279 && p <= 1479 && ![1289, 1299, 1309, 1313, 1325, 1380, 1389].includes(p)) {
    const count = Math.max(2, Math.round(W / 3.38)),
      span = W / count
    const clearShop = [1279, 1299, 1420, 1427, 1434, 1443].includes(p)
    for (let i = 0; i < count; i++) {
      let x = X((i + 0.5) / count)
      if (clearShop && i === 0) {
        if (p === 1279 || p === 1299 || p === 1443) {
          parasol(x, 1.211, 2.377, 1.115)
          counter(x, 1.599, 1.023, 0)
        }
        continue
      }
      let d = 1.641 + 0.612 * rand()
      stall(
        x,
        span * (0.799 + rand() * 0.19),
        pick([0, 1, 1, 2]),
        2.782 + rand() * 0.348,
        d,
        pick(tarps),
      )
    }
    if (p === 1299) banner(2.445, 4.273, 0.745)
  }
  if (p === 1325 || p === 1333) {
    const x = (p === 1325 ? -1 : 1) * (S - 1.258)
    for (let j = 0; j < 12; j++) {
      const point = (i) => [
        x + 1.263 * Math.cos((Math.PI * i) / 12),
        H - 1.569 + 1.124 * Math.sin((Math.PI * i) / 12),
        0.985,
      ]
      line(point(j), point(j + 1), 0.095, white)
      const a = point(j),
        b = point(j + 1)
      quad(
        [a[0], H - 1.591, 0.877],
        [b[0], H - 1.591, 0.877],
        [b[0], b[1], 0.877],
        [a[0], a[1], 0.877],
        0x355452,
      )
      panel(x + (j - 5.5) * 0.202, 3.6, 0.878, 0.199, 11.727, j % 3 ? 0x355452 : 0x425d57)
    }
    for (let y = 3.68; y < 15; y += 1.19) box(x, y, 0.931, 2.5, 0.032, 0.048, 0x667674)
  }
  if (p >= 1392 && p <= 1479) {
    for (let i = 0; i < 7; i++) {
      const y = 3.64 + i * 0.069
      const at = (t) => [X(t), y - 0.345 * Math.sin(t * Math.PI), 1.366 + 0.033 * i]
      for (let j = 0; j < 8; j++) line(at(j / 8), at((j + 1) / 8), 0.017, iron)
    }
    box(S - 0.145, 3.841, 0.693, 0.06, 0.079, 1.685, iron)
    box(S - 0.145, 3.803, 1.423, 0.062, 0.744, 0.056, iron)
  }
  if (p === 1420) {
    box(S + 0.029, H / 2, -3.492, 0.088, H, 7.015, 0xc9857c)
    for (let j = 0; j < 5; j++) {
      const y = Y(j * 67 + 70),
        x = X(0.534)
      for (let k = 0; k < 5; k++)
        box(x, y + 0.14 + 0.163 * k, 0.808, W * 0.794, 0.031, 0.047, 0xe3ded3)
      for (let i = -2; i < 3; i++)
        box(x + i * W * 0.189, y + 0.431, 0.803, 0.036, 0.832, 0.039, 0xc4bfb0)
    }
    banner(-1.794, 7.083, 0.982, 2.3, false)
  }
  if (p === 1434 || p === 1443) {
    const x = X(0.58)
    box(x, H + 1.266, -0.19, 0.074, 3.061, 0.067, 0xb6b9b2)
    for (let s of [-1, 1]) {
      box(x + s * 0.567, H + 1.693, -0.19, 0.056, 2.556, 0.068, 0x9b9691)
      box(x + s * 0.603, H + 2.433, -0.189, 0.163, 1.427, 0.308, 0xd1ccc3)
    }
    if (p === 1443) awning(0, H + 0.395, W - 0.199, 1.216, 0xdc793c)
  }
  if (p <= -1229 && p >= -1313) {
    const peak = (t, d, h = 0) => [X(t), H + 0.119 + 0.908 * (1 - Math.abs(1 - t * 2)) + h, d]
    // The centre bay rises through the lower corrugations of the two lean-tos.
    const top = H + 2.19
    box(0, H + 0.561, 0.18, W * 0.318, 1.523, 0.245, C)
    for (let s of [-1, 1]) {
      const x = W * 0.159 * s
      quad([x, H + 1.217, 0.31], [0, H + 1.217, 0.31], [0, top, 0.31], [x, H + 1.473, 0.31], C)
      quad([x, H + 1.473, 0.4], [0, top, 0.4], [0, top, -7.585], [x, H + 1.473, -7.585], 0x8c7965)
      line([x, H + 1.473, 0.4], [0, top, 0.4], 0.21, 0x766754)
      box(x, H + 0.969, -3.451, 0.145, 0.899, 7.459, 0x695e53)
    }
    for (let s of [0, 0.5]) {
      const a = peak(s, 0.167),
        b = peak(s + 0.5, 0.167)
      quad([a[0], H - 0.026, 0.167], [b[0], H - 0.026, 0.167], b, a, C)
      quad(a, b, peak(s + 0.5, -7.38), peak(s, -7.38), 0x917d71)
      quad(
        peak(s, 0.234, 0.087),
        peak(s + 0.5, 0.234, 0.087),
        peak(s + 0.5, 0.234, -0.106),
        peak(s, 0.234, -0.106),
        0x827169,
      )
      for (let k = 0; k < 15; k++) {
        let t = s + k / 30
        quad(
          peak(t, 0.184),
          peak(t + 0.003, 0.184, 0.033),
          peak(t + 0.003, -7.38, 0.033),
          peak(t, -7.38),
          0x9d958b,
        )
      }
    }
    for (let s of [-1, 1]) box(s * (S - 0.292), H * 0.5, 0.284, 0.481, H, 0.225, 0x867f74)

    for (const t of [0.344, 0.665]) {
      const h = H + 1.478
      box(X(t), h / 2, 0.403, 0.615, h, 0.633, 0x665f59)
      box(X(t), 1.13, 0.521, 0.681, 2.242, 0.617, 0x6e6963)
      box(X(t), 2.266, 0.514, 0.694, 0.127, 0.654, 0x998e7c)
    }
    if ([-1236, -1260, -1272, -1284, -1295, -1307].includes(p)) {
      const x = X(0.217),
        d = 1.558
      parasol(x, d, 2.226, 1.19)
      box(x, 0.926, d, 1.734, 0.135, 0.741, p === -1284 ? 0x516e99 : 0xd4d0bc)
      for (let s of [-1, 1]) {
        for (let k of [-1, 1]) box(x + s * 0.77, 0.522, d + k * 0.297, 0.051, 0.813, 0.058, iron)
        box(x + s * 1.228, 0.527, d, 0.388, 0.081, 0.352, ruby)
        for (let k of [-1, 1]) box(x + s * 1.228 + k * 0.154, 0.332, d, 0.06, 0.361, 0.321, ruby)
      }
      for (let i = 0; i < 11; i++)
        box(
          x + 0.145 * (i - 5),
          1.119,
          d + 0.181,
          0.102,
          0.241,
          0.124,
          pick([0xb7894d, cream, 0xb74336, iron]),
        )
    }
    if (p === -1272 || p === -1295 || p === -1248) {
      counter(-0.441, 1.85, 0.89, 1)
      awning(-0.432, 2.878, 2.385, 1.666, blue)
    }
  }
  if (p === 1299) {
    banner(2.445, 4.273, 0.745)
    // Rendered parapet above the pediment and its curb.
    box(0, H + 0.521, 0.138, W, 1.321, 0.26, 0xd9d6ce)
    box(0, H + 1.201, 0.203, W, 0.091, 0.412, 0x8b7d69)
    for (let i = 0; i < 7; i++)
      box((i - 3) * W * 0.156, H + 0.449, 0.302, 0.036, 1.359, 0.044, 0xc5b8a8)
  }
  if (p === 1465) awning(-1.871, 3.374, 6.565, 2.417, 0xc6895e)
  if (p <= -1323 || p >= 1279)
    streetFeria(p, { W, H, box, quad, panel, line, rand, pick, awning, parasol, garment, counter })
}
