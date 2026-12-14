// Av. 6 de Agosto. Local survey numbers are independent of the atlas layout.
// In order: reference chainage, wall paint, height, and roof material.
const east = [
  [221.5, 0xe8b68f, 12.56], // 0 Virginia
  [234, 0xe7d6c6, 3.83], // 1 Tienda de barrio
  [242.8, 0xe6e1d3, 10.49], // 2 white crown
  [252.4, 0x9b9081, 6.68], // 3 pension
  [266, 0xd9aaa1, 3.47], // 4 green and pink tower
  [279.8, 0xb46648, 13.89], // 5 unfinished at Aroma
  [286, 0xae6247, 13.89], // 6 return
  [323.7, 0xe7e5db, 3.77], // 7 corner
  [346.6, 0xeeebe2, 2.02], // 8 garden
  [356.9, 0x8fa4b6, 3.36, 'zinc'], // 9 powder blue
  [406.3, 0xc89d75, 9.37], // 10 rounded red bay
  [427.8, 0xf0eee7, 9.13], // 11 Entel
  [453.9, 0xcfa672, 8.64], // 12 church
  [467.4, 0xe0b589, 5.52], // 13 adjacent arcades
  [507.4, 0xc8bba4, 4.22], // 14 mural
  [519.5, 0xccc0a9, 4.11], // 15 ashlar
  [542.8, 0xba2535, 4.08], // 16 corner kiosk
]
const west = [
  [283.6, 0xb8a387, 8.87], // 17 house west of Aroma
  [348.4, 0xac9582, 3.32, 'zinc'], // 18 passage
  [370.1, 0xd08f7c, 9.32], // 19 angular glazed roof
  [405.7, 0xce873b, 6.67], // 20 yellow shutters
  [393.2, 0xce3b39, 6.58], // 21 rotisserie
  [431.8, 0x816d57, 3.11], // 22 building site
  [457.6, 0xefede7, 7.11], // 23 warehouse
  [481, 0xb9af9e, 10.01], // 24 orange window bay
  [488.8, 0xd5ab9f, 9.81], // 25 pharmacy
  [506.02, 0xe3ddce, 10.82], // 26 arcade and store
  [336.7, 0xa8a69a, 3.29], // 27 metal gates
  [445.8, 0xbd3e49, 10.26], // 28 flag
  [381.2, 0xf1ece4, 24.03], // 29 white tower
  [496.9, 0xb19d88, 3.39], // 30 retaining wall
  [548.3, 0xd5934b, 10.93], // 31 escuela, esquina
  [247.4, 0x22438c, 4.27], // 32 azul frente a la plazoleta
  [259.45, 0xe6e2d3, 9.71], // 33 casona
  [271.51, 0xb98b78, 12.94], // 34 vidrio verde
  [441.15, 0xe4dccc, 16.71], // 35 hotel
  [494, 0xccc1ad, 3.93], // 36 tapia
  [356.87, 0xba7a5a, 3.56], // 37 portón
  [394.36, 0x6084a4, 3.46], // 38 depósito
]
export const seisLots = [...east, ...west].map(([, c, h, r]) => [c, h, r || 'flat'])
export function seisAt(m, left, facing, dist) {
  if (m < 201 || m > 550 || dist > 32) return
  if (!facing) {
    if (dist > 21) return
    if (left) {
      if (Math.abs(m - 286) < 1) return 6
      if (Math.abs(m - 341.6) < 1) return 8
      if (Math.abs(m - 410.4) < 1) return 10
      if (Math.abs(m - 420.4) < 1) return 11
      if (Math.abs(m - 547) < 1) return 16
    } else {
      if (Math.abs(m - 293.8) < 1) return 17
      if (Math.abs(m - 412.9) < 1) return 20
      if (Math.abs(m - 424.2) < 1) return 22
    }
    return
  }
  if (left && Math.abs(m - 441.15) < 1.2) return 35
  if (left && Math.abs(m - 494) < 1.3) return 36
  if (left && m > 525 && m < 536) return 15
  if (left && Math.abs(m - 394.36) < 1.0) return 38
  if (left && Math.abs(m - 356.87) < 1.0) return 37
  const idx = (left ? east : west).findIndex(([at]) => Math.abs(at - m) < 1.52)
  if (idx >= 0) return left ? idx : idx + east.length
}

const white = 0xf2ede1,
  coral = 0xbf5e47,
  sand = 0xe5c195,
  gray = 0x978d81,
  blue = 0x175b97,
  jade = 0x528a89
const brown = 0x643a2d,
  iron = 0x383236,
  red = 0xb5242b,
  yellow = 0xe0b136
export function seisPaint(id, tools) {
  const {
    c,
    rand,
    rect,
    line,
    text,
    glass,
    rise,
    masonry,
    shop,
    door,
    window,
    script,
    sign,
    wash,
  } = tools
  function oval(x, y, rx, ry, col) {
    c.fillStyle = col
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    c.fill()
  }
  function wallTexture(y, h, dark = false) {
    for (let j = 0; j < 900; j++)
      rect(
        512 * rand(),
        y + rand() * h,
        rand() * 3,
        1 + rand() * 4,
        dark ? '#28151024' : '#fffada38',
      )
  }
  function trim(x, y, w, h, d, t) {
    rise(x, y, w, h, t, d, false)
    rect(x + 1, y, w - 2, 1.5, '#fff6d491')
    rect(x + 1, y + h - 2, w - 2, 1.73, '#301b1058')
  }
  function reflect(x, y, w, h, n) {
    wash(x, y, w, h, '#496462', '#83978b')
    for (let i = 0; i < n; i++) {
      const a = x + (i * w) / n
      rect(a, y, w / n, h, rand() < 0.58 ? '#92b3b61e' : '#275a573b')
      rect(a + 1.3, y + 8, w / n - 3, h * 0.81, '#c1c6b036')
      for (let j = 0; j < 4; j++) rect(a + 3 + (j * w) / (4 * n), y + 6, 1.4, h * 0.89, '#392e1c1f')
      rect(a, y, 1.8, h, 0x395054)
    }
    rect(x, y + h * 0.281, w, 1.6, 0x3e4c4e)
    rect(x, y + h * 0.302, w, 1.2, 0x9eb1b1)
  }
  function brick(y, h) {
    rect(0, y, 512, h, 0xae624a)
    masonry(0, y, 512, h, 13.1, 5.4, false)
  }
  switch (id) {
    case 31:
      // Fachada de la escuela en el ochavo.
      for (let i = 0; i < 2; i++) {
        const y = 34 + i * 153
        for (const x of [12, 136, 260, 384]) {
          glass(x, y, 105, 94, 2, iron, 0x495064)
          rise(x - 8, y - 7, 11, 114, 0xe7c994, 0.414)
        }
        rise(4, y + 96, 504, 50, 0xcf8340, 0.395)
      }
      for (const x of [42, 157, 272, 387]) {
        glass(x, 377, 79, 102, 4, white, 0x433b33, false, true)
        for (let j = 0; j < 3; j++) {
          line(x + j * 25, 377, x + 24 + j * 25, 479, white, 2)
          line(x + 24 + j * 25, 377, x + j * 25, 479, white, 2)
        }
      }
      rect(212, 283, 88, 72, 0x223454)
      text('U. E.', 256, 306, 57, 18, white)
      text('10', 256, 332, 42, 30, yellow, 'Georgia')
      sign('1932', 121, 309, 67, 32, white, red, 0.414)
      sign('2012', 321, 309, 67, 32, white, red, 0.414)
      rise(0, 486, 512, 26, 0xdbc998, 0.203)
      break
    case 32:
      rect(0, 1, 512, 510, 0x204182)
      for (const x of [87, 410]) {
        oval(x + 40, 195, 58, 81, '#a2a04b')
        oval(x, 236, 69, 112, '#162f72')
        text('tigo', x, 244, 117, 43, white)
      }
      rect(0, 469, 512, 43, 0x726458)
      door(199, 194, 93, 0x302526, 4)
      sign('TIENDA', 185, 118, 129, 66, white, blue)
      wallTexture(0, 506, true)
      break
    case 33:
      rect(0, 0, 512, 512, 0xeeebdf)
      for (let j = 0; j < 2; j++) {
        for (const x of [27, 184, 343]) window(x, 37 + 166 * j, 132, 105, 5, true, 0x9e8273)
      }
      rise(0, 326, 512, 24, 0xd1c2ab, 0.624)
      window(28, 387, 168, 74, 4, true, white)
      door(238, 345, 116, 0x906346, 5)
      door(372, 356, 112, 0x915333, 5, true)
      break
    case 34:
      rect(0, 0, 512, 512, 0xcecab4)
      brick(0, 43)
      for (let i = 0; i < 3; i++) {
        const y = 54 + i * 116
        wash(8, y, 496, 84, '#295a5a', '#4ba49f')
        for (let k = 0; k < 12; k++) {
          const x = 8 + k * 41
          rect(x, y, 2, 84, 0x274b4a)
          rect(x + 3, y + 7, 35, 47, k % 4 === 0 ? '#21404048' : '#badad323')
        }
        rect(8, y + 19, 494, 3, iron)
        rise(2, y + 84, 506, 27, 0xe2d6ba, 0.665)
        trim(6, y, 500, 84, 0.585, jade)
      }
      door(41, 418, 126, 0x434343, 7)
      door(236, 417, 196, 0x5e6061, 9)
      for (const x of [2, 496]) rise(x, 33, 13, 366, 0xb3a590, 0.694)
      break
    case 35:
      rect(0, 0, 512, 512, 0xeae3d3)
      for (let j = 0; j < 4; j++) {
        const y = 25 + j * 101
        glass(29, y + 21, 68, 42, 3, brown, 0x665d52, true)
        rect(133, y, 348, 91, 0x665442)
        glass(170, y, 96, 61, 3, brown, 0x75584d, true)
        glass(320, y, 118, 62, 4, brown, 0x788150, true)
        for (const x of [134, 302]) rise(x, y + 62, 163, 31, 0x688960, 0.893)
        for (const x of [120, 296, 465]) rise(x, y, 12, 99, white, 0.948)
        rise(119, y + 93, 359, 7, white, 1.07)
      }
      rect(0, 427, 512, 85, 0x716355)
      masonry(0, 427, 512, 85, 24, 10, true)
      door(5, 440, 108, 0x654845, 3, true)
      oval(55, 474, 43, 29, '#ede3cf')
      text('GARAJE', 55, 474, 74, 15, red)
      glass(146, 439, 151, 67, 6, iron, 0x2a2b24, false, true)
      door(322, 438, 75, 0x302120)
      rise(468, 140, 43, 144, white, 1.06)
      ;[...'LIPTON'].forEach((s, j) => text(s, 489, 154 + 22 * j, 35, 23, red))
      sign('HOTEL', 397, 121, 115, 24, 0x394765, white, 1.09)
      break
    case 36:
      masonry(0, 0, 512, 512, 21, 20, true)
      rise(0, 7, 512, 25, 0xe6decf, 0.195)
      for (const x of [35, 150, 315, 433]) door(x, 209, 52, 0x633f34, 3)
      window(235, 228, 52, 127, 5, true, gray)
      for (const x of [4, 96, 286, 401, 500]) rise(x, 43, 8, 462, 0xc1b7a5, 0.147)
      script(331, 405, 38, 6)
      wallTexture(10, 457, true)
      break
    case 0:
      rect(0, 0, 512, 512, 0xeedec2)
      for (let i = 0; i < 3; i++) {
        const y = 17 + i * 123
        for (const [x, w] of [
          [7, 109],
          [143, 37],
          [194, 148],
          [356, 35],
          [402, 104],
        ]) {
          rect(x, y, w, 116, 0xebc4ac)
          rect(x + 3, y + 5, w - 6, 103, white)
          glass(x + 2, y + 34, w - 4, 69, w > 60 ? 4 : 2, brown, 0x685950, true)
          rect(x, y + 104, w, 5, coral)
          if (w > 70) {
            rect(x + 16, y + 12, w - 32, 10, 0x9f8168)
            masonry(x + 16, y + 12, w - 32, 10, 5, 4, true)
          }
        }
      }
      for (const x of [119, 342, 389]) {
        rise(x, 0, 15, 381, 0xcc7557, 0.455)
        for (let i = 0; i < 3; i++) {
          rect(x + 2, 9 + i * 122, 11, 106, white)
          rect(x + 4, 11 + i * 122, 7, 102, 0xe8a886)
        }
      }
      trim(190, 0, 152, 383, 0.735, sand)
      trim(2, 0, 115, 383, 0.34, sand)
      trim(404, 0, 106, 383, 0.36, sand)
      rise(0, 381, 512, 9, 0xe4bd8d, 0.819)
      rect(0, 390, 512, 122, white)
      wash(18, 392, 92, 119, '#1e1917', '#70513a')
      rect(24, 407, 25, 98, 0x995627)
      for (let k = 0; k < 6; k++) rect(26 + 4 * k, 411, 1, 95, brown)
      rect(62, 405, 27, 37, 0xb69260)
      script(67, 416, 10, 3)
      for (let j = 0; j < 4; j++) {
        const a = 128 + j * 72
        reflect(a, 396, 68, 112, 6)
        for (let k = 0; k < 18; k++) rect(a + 3.8 * k, 409, 2.7, 91, '#fffbf354')
        rise(a - 6, 390, 7, 118, white, 0.172)
      }
      glass(162, 401, 58, 106, 2, 0x51463e, 0x506465)
      text('VIRGINIA', 208, 436, 84, 9, white, 'Georgia')
      for (const x of [426, 478]) window(x, 405, 24, 61, 1, false, white)
      break
    case 1:
      rect(0, 390, 512, 122, 0xad9583)
      door(44, 166, 77, 0x724438)
      shop(260, 207, 129, 0xae462d)
      sign('Tienda de Barrio', 243, 150, 164, 65, 0x9a3124, white, 0.279)
      rise(0, 1, 512, 12, 0xb39f8d, 0.197)
      break
    case 2:
      for (let k = 0; k < 2; k++) {
        const y = 63 + k * 154
        for (const x of [39, 261]) {
          rect(x - 12, y - 17, 219, 151, white)
          reflect(x, y, 194, 125, 4)
          for (let j = 0; j < 4; j++) rect(x + j * 48, y, 4, 125, 0x3d4d4b)
          trim(x - 7, y - 8, 208, 145, k ? 0.524 : 0.737, 0x958979)
        }
      }
      for (const x of [0, 238, 476]) rise(x, 47, 34, 316, white, 0.82)
      rise(0, 0, 512, 38, white, 0.362)
      rise(0, 350, 512, 14, 0xa2947b, 0.713)
      door(32, 381, 114, 0x9a9d95, 2, true)
      door(165, 377, 176, 0x856c58, 6)
      door(369, 385, 108, 0xa4a29b, 2, true)
      break
    case 3:
      for (const x of [14, 260]) {
        glass(x, 46, 231, 149, 7, brown, 0x68625b, true)
        for (let k = 0; k < 7; k++) rise(x + 33 * k, 42, 3, 161, brown, 0.082)
        rise(x - 8, 196, 244, 18, 0x87786c, 0.264)
      }
      rise(0, 0, 512, 29, 0xc2b6a5, 0.668)
      rise(242, 0, 17, 511, gray, 0.311)
      door(28, 263, 190, 0x785136, 5)
      door(286, 265, 177, 0x985b48, 3)
      for (let k = 0; k < 5; k++) {
        line(42 + k * 35, 291, 68 + k * 35, 476, brown, 3)
        line(68 + k * 35, 291, 42 + k * 35, 476, brown, 3)
      }
      sign('HUARI', 30, 209, 186, 52, 0x324564, white, 0.331)
      sign('PENSIÓN', 281, 209, 189, 51, 0xb97d73, 0x512416, 0.33)
      break
    case 4:
      rect(0, 0, 512, 512, 0xb9ae9b)
      rect(0, 0, 225, 512, 0xca9184)
      shop(10, 131, 86, 0x814042)
      shop(106, 165, 104, 0xb4513a)
      sign('ALOJAMIENTO', 8, 78, 91, 54, white, red)
      sign('ALMUERZOS', 110, 123, 102, 65, 0xb5482e, white, 0.293)
      door(256, 179, 55, brown)
      door(331, 182, 51, 0x85554a)
      door(423, 155, 72, 0x744c43, 3, true)
      wallTexture(209, 251)
      break
    case 5:
    case 6:
      brick(0, 362)
      for (let i = 0; i < 3; i++) {
        const y = 26 + i * 111
        for (let k = 0; k < 3; k++) {
          const x = 9 + k * 168
          wash(x, y, 157, 78, '#271b17', '#594538')
          rect(x + 126, y + 6, 16, 71, 0x74513e)
          for (let j = 0; j < 6; j++) line(x + 26 * j, y, x + 26 * j + 15, y + 13, 0x987356, 2.64)
        }
        trim(0, y + 76, 512, 37, 0.689, 0xad6446)
        rise(0, y + 111, 512, 4, 0x938778, 0.717)
      }
      for (const x of [2, 161, 329, 498]) {
        trim(x, 0, 12, 360, 0.743, 0xad6549)
        rect(x + 4, 0, 2, 349, '#79342b99')
      }
      rect(0, 356, 512, 156, 0xc56d64)
      for (const x of [14, 185, 363]) glass(x, 364, 114, 36, 4, white, 0x514e49, false, true)
      if (id === 5) {
        shop(62, 421, 136, 0x963332)
        door(216, 423, 67, 0x754d39, 3, true)
        glass(369, 429, 99, 79, 3, iron, 0x332c28)
        sign('SALÓN DE BELLEZA', 353, 402, 140, 27, 0xdb6c85, 0x4a293b)
      } else {
        door(42, 418, 126, 0x904336, 3, true)
        door(294, 418, 115, 0x61332c, 3)
        script(176, 478, 26, 5)
      }
      break
    case 7:
      rect(242, 14, 266, 498, 0x849e7c)
      rise(0, 0, 512, 24, 0xd4cdc3, 0.223)
      door(45, 116, 72, 0x887f72)
      script(98, 382, 65, 8)
      break
    case 8:
      rect(0, 0, 512, 512, 0xe4dfd7)
      for (let j = 0; j < 4; j++) rise(8 + 127 * j, 0, 11, 512, 0xcca593, 0.091)
      rect(0, 416, 512, 96, gray)
      masonry(0, 416, 512, 96, 24, 34, false)
      break
    case 37:
      door(6, 104, 286, 0x994d3d, 12)
      door(299, 104, 204, 0x9c5344, 8)
      for (let i = 0; i < 5; i++) rect(31 + i * 53, 173, 22, 23, 0xc5996c)
      rise(0, 72, 512, 12, 0xbbad9e, 0.765)
      sign('HUARI', 17, 1, 151, 72, 0x943f2e, white, 0.83)
      break
    case 38:
      rect(0, 0, 512, 512, 0x6688a8)
      rect(0, 423, 512, 89, 0xacadb0)
      door(405, 216, 66, 0x484354, 2, true)
      script(67, 331, 41, 7)
      wallTexture(46, 435)
      rise(0, 4, 512, 15, 0x6f92af, 0.18)
      break
    case 9:
      rect(0, 0, 512, 512, 0x839bae)
      rect(0, 416, 512, 96, 0xbab7b1)
      window(37, 225, 89, 114, 3, true, 0x7a8c99)
      door(176, 136, 61, 0x597483)
      door(266, 92, 221, 0x4a6477, 6)
      script(92, 366, 51, 5)
      rise(0, 1, 512, 15, 0x5f7b79, 0.373)
      break
    case 10:
      brick(0, 172)
      for (let i = 0; i < 2; i++)
        for (const x of [49, 284]) {
          window(x, 40 + i * 155, 169, 89, 5, true, white)
        }
      trim(0, 0, 512, 166, 0.549, 0xc16f52)
      rise(0, 163, 512, 12, 0xd7cdbc, 0.673)
      rect(0, 338, 512, 174, 0xcdb793)
      glass(33, 374, 183, 92, 4, iron, 0x615b55, true, true)
      door(267, 361, 167, 0x594333, 4)
      sign('MARTÍNEZ', 253, 315, 204, 42, white, 0x497267)
      for (let i = 0; i < 8; i++) rect(16 + i * 63, 467, 57, 38, 0x836956)
      rise(0, 152, 512, 14, 0xd1af95, 0.74)
      rise(0, 1, 512, 12, 0x996050, 0.72)
      break
    case 11:
      rect(0, 0, 512, 512, 0xf1eee4)
      oval(117, 135, 164, 181, '#3b8ed3')
      rect(0, 0, 512, 136, 0x799bc2)
      rect(0, 0, 512, 79, 0xefeee5)
      for (const x of [47, 221, 376]) {
        const y = 17 + rand() * 12
        c.fillStyle = '#a88769'
        c.beginPath()
        c.moveTo(x, y)
        c.lineTo(x + 68, y - 6)
        c.lineTo(x + 89, 51)
        c.lineTo(x + 69, 74)
        c.lineTo(x - 4, 76)
        c.fill()
        masonry(x, 26, 66, 48, 9, 5, false)
        window(x, 77, 77, 64, 4, true, 0xb7afa1)
        window(x + 5, 215, 62, 54, 3, true, white)
      }
      for (let i = 0; i < 5; i++) line(0, 167 + i * 4, 510, 155 + i * 6, 0x494239, 1.06)
      rect(0, 461, 512, 51, blue)
      oval(178, 391, 55, 64, '#235d9b')
      oval(177, 391, 52, 60, '#4b8db4')
      text('entel', 178, 391, 89, 34, white)
      for (const [x, name, col] of [
        [301, 'móvil', '#a63546'],
        [418, '4G', '#302b3a'],
      ]) {
        oval(x, 325, 34, 39, col)
        text(name, x, 327, 59, 24, white)
      }
      door(274, 388, 52, 0x7e463c, 2, true)
      door(362, 371, 119, 0x83463d, 4)
      for (let j = 0; j < 4; j++) rect(363, 393 + 27 * j, 116, 3, 0x523439)
      script(32, 369, 31, 7)
      wallTexture(0, 511, true)
      rise(0, 1, 512, 8, white, 0.228)
      break
    case 12:
      rect(0, 0, 512, 512, 0xf0c797)
      wallTexture(0, 512, true)
      for (const [x, w] of [
        [34, 33],
        [109, 93],
        [269, 32],
      ]) {
        rise(x - 13, 101, w + 26, 129, 0xe38b75, 0.142)
        glass(x, 107, w, 113, 3, iron, 0x3a575c)
        rise(x - 16, 98, w + 31, 6, 0xa95a44, 0.41)
      }
      trim(15, 0, 315, 266, 0.511, sand)
      for (const x of [31, 261]) window(x, 321, 56, 108, 3, true, coral)
      door(104, 301, 118, 0x603333, 3)
      glass(104, 281, 118, 42, 7, 0xaa8150, 0x4f3833)
      door(366, 360, 123, 0x773e41, 4)
      wash(379, 365, 51, 143, '#171014', '#403435')
      rect(381, 366, 4, 140, 0x966066)
      rect(449, 383, 13, 17, white)
      rect(423, 253, 21, 6, 0x357080)
      rise(345, 0, 167, 287, 0xe8c89f, 0.893)
      wallTexture(0, 284, true)
      break
    case 13:
      rect(0, 393, 512, 119, 0xab9686)
      masonry(0, 393, 512, 119, 15, 18, true)
      for (let i = 0; i < 7; i++) {
        const x = 40 + i * 72,
          gate = i === 2
        const y = gate ? 181 : 219
        oval(x, y, 35, 71, '#b56d59')
        rect(x - 35, y, 70, gate ? 330 : 181, 0xba7760)
        oval(x, y, 23, 51, gate ? '#e9dac5' : '#473429')
        if (gate) door(x - 22, 211, 44, 0x873d33)
        else glass(x - 23, y - 4, 46, 158, 3, brown, 0x544d4e, false, true)
        if (!gate) rise(x - 28, 377, 56, 9, sand, 0.212)
      }
      rise(0, 3, 512, 12, sand, 0.192)
      break
    case 14:
      rect(0, 0, 512, 512, 0xb6b2a8)
      masonry(0, 0, 512, 512, 16, 17, true)
      rect(43, 77, 379, 321, 0x739397)
      for (let i = 0; i < 13; i++) {
        const x = 68 + i * 26
        oval(x, 245 + Math.sin(i * 2) * 46, 28, 67, i % 2 ? '#8bb9ad' : '#424553')
        line(x, 313, x + 27, 167, 0xd1d9b6, 8)
      }
      wallTexture(76, 318)
      rise(0, 0, 512, 16, gray, 0.17)
      break
    case 15:
    case 18:
    case 27:
    case 30:
      masonry(0, 0, 512, 512, 17, 18, true)
      wallTexture(198, 295, true)
      rise(0, 5, 512, 16, gray, 0.243)
      if (id === 27) door(111, 55, 352, 0x687066, 7)
      else {
        door(id === 18 ? 62 : 317, id === 30 ? 194 : 168, 74, id === 15 ? 0x773727 : 0x58423b)
        if (id !== 30) window(id === 18 ? 284 : 106, 212, 146, 103, 5, true, gray)
      }
      script(127, 428, 44, 8)
      break
    case 16:
      sign('Coca-Cola', 4, 16, 497, 137, red, white, 0.147)
      shop(69, 233, 146, red)
      door(301, 193, 131, 0x933231, 5, true)
      text('Coca-Cola', 257, 338, 78, 23, white, 'Georgia')
      break
    case 17:
      for (let i = 0; i < 2; i++)
        for (const x of [18, 188, 356]) window(x, 35 + 162 * i, 112, 91, 3, true, 0xc5b899)
      door(149, 371, 82, 0x8b3126)
      window(291, 380, 112, 66, 3, true, gray)
      rise(0, 12, 512, 11, 0xb4a08a, 0.46)
      break
    case 19:
      glass(11, 51, 490, 122, 8, iron, 0x4c4547)
      trim(0, 0, 512, 202, 0.788, 0x9d704e)
      for (const x of [38, 286]) window(x, 239, 181, 67, 4, true, sand)
      door(62, 365, 131, 0x696969, 2, true)
      door(318, 347, 103, 0x825432)
      sign('HUARI', 36, 312, 199, 49, white, red)
      break
    case 20:
    case 21:
      for (const x of id === 20 ? [35, 173, 306, 411] : [59, 292])
        glass(x, 36, 87, 119, 4, white, 0x6e4937, true)
      if (id === 20) {
        sign('¡El mejor sabor!    FRiS', 4, 178, 504, 88, 0xb83525, white, 0.208)
        rect(0, 265, 512, 247, 0xd13826)
        for (const x of [26, 189, 352]) door(x, 288, 133, yellow, 4, true)
      } else {
        sign('ROSTICERÍA', 139, 196, 332, 73, 0x324260, white, 0.237)
        text('OLIMPO', 191, 208, 69, 15, white)
        rect(155, 267, 309, 10, 0xe5cdb3)
        door(76, 281, 104, 0x732922)
        shop(228, 282, 194, 0xba3834)
        wash(192, 283, 100, 226, '#110f12', '#292223')
        for (const x of [320, 364]) {
          rect(x, 311, 39, 97, 0x4289a3)
          for (let j = 0; j < 9; j++) rect(x + 4, 318 + 9 * j, 31, 3, white)
        }
      }
      break
    case 22:
      for (let i = 0; i < 14; i++) {
        const x = i * 36.6
        rect(x, 0, 37, 512, rand() < 0.25 ? 0x945b3d : 0x888780)
        for (let j = 0; j < 9; j++) {
          rect(x + 4 * j, 0, 1.7, 512, '#2e221c5a')
          rect(x + 4 * j + 1.8, 0, 1.31, 512, '#ffebbf48')
          wash(x + 4 * j, 0, rand() * 5, rand() * 256, '#782d1b97', '#551c1200')
        }
        for (let k = 0; k < 80; k++)
          rect(x + rand() * 35, rand() * 508, 1 + rand() * 4, rand() * 8, '#eee2cd5b')
      }
      door(404, 69, 61, 0x886341)
      break
    case 23:
      rect(0, 16, 512, 46, 0x985643)
      glass(6, 62, 500, 117, 19, iron, 0x49505b, true)
      for (const x of [19, 145, 267, 389]) {
        if (x === 145) door(x, 273, 98, 0x949488, 10)
        else glass(x, 277, 95, 229, 6, iron, 0x52605e, false, true)
        rect(x, 240, 96, 21, 0x888d89)
      }
      for (let y = 211; y < 501; y += 19) rect(0, y, 512, 1.1, '#51493866')
      sign('CHURRASQUERÍA', 352, 165, 151, 64, 0xe7bb43, 0x283048, 0.929)
      text('POLLO', 424, 211, 94, 19, red)
      for (let i = 0; i < 4; i++) oval(482 - i * 11, 213 + 5 * Math.sin(i), 9, 11, '#853528')
      for (let k = 0; k < 6; k++) rise(7 + 93 * k, 19, 8, 209, k % 2 ? brown : gray, 0.328)
      rise(0, 1, 512, 19, coral, 0.588)
      rise(0, 189, 342, 22, white, 0.455)
      break
    case 24:
      // Paso estrecho entre la farmacia y el edificio Cely.
      wash(0, 0, 98, 512, '#303637', '#070d11')
      wash(4, 430, 87, 82, '#191917', '#605c58')
      rect(75, 2, 22, 442, 0x24272a)
      rect(0, 349, 91, 7, brown)
      for (let k = 0; k < 10; k++) rect(5 + k * 9, 341, 2, 12, 0x8a5743)
      for (const y of [8, 168]) {
        reflect(98, y, 412, 144, 12)
        for (let j = 0; j < 51; j++) rect(99 + j * 8, y, 4, 143, j % 2 ? '#c7ccb9ab' : '#e0d8c19a')
        for (let k = 0; k < 5; k++) rect(98, y + 35 * k, 412, 2, 0xc4c8b8)
        for (let j = 0; j < 10; j++) rect(98 + j * 45, y, 3, 143, 0xc7ccc4)
      }
      trim(98, 0, 414, 314, 0.612, 0x718a86)
      rise(98, 151, 414, 12, 0xaaa99e, 0.64)
      sign('Edif.       Cely', 98, 314, 414, 51, 0xd0d3ce, 0xce532f, 0.635)
      rise(287, 0, 46, 344, 0xd04b21, 0.834)
      door(110, 376, 91, 0xb8bab5, 5)
      for (let j = 0; j < 4; j++) glass(118, 388 + j * 14, 72, 8, 4, white, 0x4a565e)
      shop(219, 397, 274, 0x444b53)
      glass(217, 374, 278, 30, 9, white, 0x566060)
      for (const x of [222, 440]) glass(x, 406, 49, 96, 3, white, 0x415559, false, true)
      break
    case 25:
      rect(269, 0, 243, 511, 0x92506a)
      for (const x of [14, 282])
        for (const y of [41, 194]) glass(x, y, 204, 108, 4, brown, 0x726669, true)
      for (const y of [12, 167, 323]) rise(0, y, 512, 7, white, 0.21)
      sign('Farmacia', 11, 335, 248, 44, 0xe4dbce, 0x86513d)
      shop(19, 382, 233, 0x714737)
      rect(45, 382, 167, 21, 0x744737)
      text('FARMACIA', 128, 394, 159, 18, white)
      rect(228, 389, 30, 106, 0x783545)
      ;[...'FARMACIA'].forEach((s, k) => text(s, 243, 397 + k * 12.13, 21, 12, white))
      door(298, 354, 183, 0x863e4b, 6)
      break
    case 26:
      for (let j = 0; j < 2; j++) {
        glass(12, 43 + 144 * j, 487, 86, 9, iron, 0x343b4c)
        rise(0, 133 + 144 * j, 512, 13, white, 0.421)
      }
      rect(0, 338, 512, 174, 0x6d362e)
      door(22, 398, 167, 0x294587, 4, true)
      text('tigo', 109, 453, 97, 37, white)
      shop(213, 392, 93, 0x3b578f)
      wash(324, 339, 182, 170, '#171316', '#56402e')
      rect(391, 398, 46, 89, 0xc1894c)
      for (let j = 0; j < 8; j++) rect(451 + j * 6.13, 353, 4, 156, 0xab5132)
      sign('LUBRICANTES', 12, 285, 490, 53, 0xe4ded4, 0x37858c, 0.38)
      sign('TOTAL', 309, 359, 168, 31, white, red)
      break
    case 28:
      for (let j = 0; j < 2; j++) {
        glass(5, 52 + 149 * j, 501, 99, 17, iron, 0x464345)
        trim(0, 42 + 149 * j, 512, 107, 0.602, 0x443b39)
        rise(0, 154 + 148 * j, 512, 35, 0xae3145, 0.646)
      }
      for (let i = 0; i < 4; i++) {
        const x = 52 + i * 126
        line(x, 39, x + 43, 12, white, 16)
        line(x + 43, 12, x + 72, 28, white, 15)
      }
      shop(45, 386, 174, red)
      glass(281, 385, 185, 124, 8, brown, 0x3c403e)
      break
    case 29:
      for (let i = 0; i < 7; i++) {
        const y = 17 + i * 61
        reflect(10, y, 492, 43, 6)
        rise(0, y + 43, 512, 14, i % 2 ? 0xe3d6c9 : 0xb13d48, 0.421)
      }
      rise(7, 0, 54, 437, 0xbf3643, 0.59)
      rise(9, 243, 51, 124, white, 0.815)
      ;[...'HOTEL'].forEach((s, i) => text(s, 34, 259 + 22 * i, 45, 23, iron, 'Georgia'))
      door(29, 443, 247, 0xb08f77, 4, true)
      door(319, 437, 128, 0x663428)
      break
  }
}
export function seisDetail(id, { w, box, quad: q, profile: { h: H } }) {
  const L = w.width,
    S = L / 2,
    X = (u) => (0.5 - u) * L
  const sides = [-1, 1]
  function line(a, b, width, c) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      r = (width * 0.5) / (Math.hypot(dx, dy) || 1)
    const point = (p, k) => [p[0] - k * dy * r, p[1] + k * dx * r, p[2]]
    q(point(a, -1), point(a, 1), point(b, 1), point(b, -1), c)
  }
  function gable(u, v, y, peak, col, depth) {
    const a = X(u),
      b = X(v),
      m = (a + b) * 0.5
    for (const s of [a, b]) {
      q(
        [m, y - 0.036, depth],
        [m, y + peak, depth],
        [s, y + 0.042, depth],
        [s, y - 0.036, depth],
        col,
      )
      line([m, y + peak, depth + 0.036], [s, y, depth + 0.036], 0.13, col)
      q([m, y + peak, depth], [s, y, depth], [s, y, -1.86], [m, y + peak, -1.86], col)
      q([m, y, -1.86], [m, y + peak, -1.86], [s, y + 0.034, -1.86], [s, y, -1.86], col)
    }
  }
  function canopy(x, y, width, colors) {
    const count = Math.max(5, Math.ceil(width / 0.338))
    const pt = (k, j) => [
      x + width * (k / count - 0.5),
      y + 0.449 * Math.cos((j * Math.PI) / 12),
      0.115 + 1.061 * Math.sin((j * Math.PI) / 12),
    ]
    for (let i = 0; i < count; i++) {
      const c = colors[i % colors.length]
      for (let j = 0; j < 6; j++) q(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), c)
      box(x + width * ((i + 0.5) / count - 0.5), y - 0.074, 1.174, width / count, 0.168, 0.035, c)
    }
    for (const s of sides) box(x + s * width * 0.485, y - 0.022, 0.63, 0.033, 0.037, 1.101, iron)
  }
  function flag(u, high) {
    const x = X(u)
    box(x, high + 1.211, -0.144, 0.047, 2.662, 0.048, iron)
    for (let j = 0; j < 9; j++)
      for (let k = 0; k < 3; k++) {
        const pt = (i, b) => [
          x - i * 0.211,
          high + 2.435 - b * 0.343 - i * 0.039 + 0.066 * Math.sin(i * 0.854),
          -0.128 + 0.151 * Math.sin(i * 0.82),
        ]
        q(pt(j, k), pt(j + 1, k), pt(j + 1, k + 1), pt(j, k + 1), [red, 0xffcc27, 0x23784d][k])
      }
  }
  function pipe(x, z, h) {
    box(x, h / 2, z, 0.082, h, 0.092, 0x81776a)
    for (let j = 0.642; j < h; j += 2.831) box(x, j, z, 0.147, 0.078, 0.14, iron)
  }
  if (id === 0) {
    // Upper windows project beyond the ground floor. Three bronze pilasters.
    for (const u of [0.218, 0.695, 0.777]) {
      const x = X(u)
      box(x, 7.92, 0.643, 0.116, 9.26, 0.248, coral)
      for (let i = 0; i < 3; i++)
        for (const s of sides)
          box(x, 5.05 + 2.971 * i + s * 1.202, 0.752, 0.177, 0.121, 0.142, white)
    }
    for (let j = 0; j < 3; j++) {
      const y = 3.55 + j * 2.988
      for (let i = 0; i < 6; i++)
        box(X(0.381 + i * 0.054), y + 1.117, 0.792, 0.036, 1.662, 0.049, brown)
      box(X(0.514), y + 0.206, 0.803, L * 0.317, 0.113, 0.162, coral)
    }
    for (let j = 0; j < 3; j++)
      box(0, 0.186 + j * 0.088, 0.378 - j * 0.113, L * 0.681, 0.112, 0.778 - j * 0.189, 0xb6afa6)
    for (const u of [0.282, 0.685]) box(X(u), 1.74, 0.336, 0.361, 3.393, 0.409, white)
    pipe(X(0.971), 0.54, H)
  }
  if (id === 1) canopy(X(0.638), 2.607, L * 0.31, [0xb35e42])
  if (id === 2) {
    for (let j = 0; j < 3; j++) gable(j / 3, (j + 1) / 3, H, 0.371, white, 0.266)
    for (const u of [0.093, 0.894]) box(X(u), 7.083, 0.947, 0.318, 6.183, 0.443, 0xc7bca9)
    box(X(0.475), 9.851, 0.731, 0.488, 3.366, 0.501, 0xad9672)
  }
  if (id === 3) {
    for (let j = 0; j < 4; j++) box(X(0.093 + j * 0.276), 3.329, 0.211, 0.192, 6.527, 0.478, gray)
    for (let j = 0; j < 3; j++)
      box(X(0.121 + j * 0.357), H - 0.108, 0.543, 0.197, 0.212, 1.251, 0x9c9383)
    pipe(X(0.975), 0.401, H)
  }
  if (id === 4) {
    // The glass lodging house and unpainted grey residence share this parcel.
    const x = X(0.227),
      width = 0.455 * L
    box(x, H + 6.334, -3.357, width, 12.67, 6.713, 0xae6252)
    for (let j = 0; j < 4; j++) {
      const y = H + 3.171 * j
      box(x, y + 1.691, 0.173, width, 2.693, 0.71, 0x49736e)
      for (let k = 0; k < 8; k++) {
        const a = x + width * ((k + 0.5) / 8 - 0.5)
        box(
          a,
          y + 1.791,
          0.559,
          width * 0.119,
          2.283,
          0.046,
          [0x729793, 0x63827e, 0x6b8f85][(k + j) % 3],
        )
        box(a, y + 1.761, 0.591, width * 0.091, 1.786, 0.034, j === 1 ? 0x729794 : 0x88a79d)
      }
      box(x, y + 2.42, 0.601, width, 0.052, 0.056, 0x314c42)
      box(x, y + 0.418, 0.414, width, 0.902, 0.421, white)
      box(x + 0.781, y + 0.424, 0.652, width - 0.91, 0.677, 0.056, 0xcf9189)
      box(x - 0.941, y + 1.553, 0.608, 0.187, 3.146, 0.166, white)
      for (const s of sides) box(x + s * width * 0.492, y + 1.56, 0.454, 0.167, 3.189, 0.371, white)
    }
    box(x, H + 12.75, 0.267, width + 0.25, 0.309, 1.157, white)
    canopy(X(0.311), 2.471, L * 0.263, [0xa33d2e, 0xe6d2a5])
    box(X(0.881), H + 2.473, -2.25, L * 0.238, 4.951, 4.49, 0xa97b60)
    for (let j = 0; j < 2; j++) {
      box(X(0.879), 4.671 + 2.254 * j, 0.118, L * 0.198, 1.426, 0.234, 0x585350)
      for (let k = 0; k < 6; k++)
        box(X(0.776 + 0.041 * k), 4.671 + 2.254 * j, 0.259, 0.066, 1.46, 0.064, white)
    }
    box(X(0.861), 5.713, 0.059, L * 0.268, 0.172, 0.481, gray)
  }
  if (id === 5 || id === 6) {
    for (let j = 0; j < 3; j++) {
      const y = 4.187 + 2.985 * j
      box(0, y + 0.253, 0.387, L, 0.187, 0.875, 0x92816b)
      for (let i = 0; i < 13; i++) {
        const x = X((i + 0.5) / 13)
        box(x, y + 2.966, 0.328, 0.106, 0.127, 0.791, 0x796f5e)
        for (let k = 0; k < 8; k++) {
          const v = y + 0.383 + k * 0.102
          const d = i % 4 === 0 ? 0.793 : 0.744
          box(x, v, d, L / 13, 0.014, 0.034, 0xddab82)
        }
      }
      for (let k = 0; k < 4; k++)
        box(X(0.017 + 0.321 * k), y + 1.524, 0.19, 0.314, 2.856, 0.39, 0x794735)
    }
    if (id === 5) {
      canopy(X(0.428), 2.628, L * 0.44, [red, white])
      pipe(X(0.957), 0.972, H)
      for (let i = 0; i < 6; i++)
        box(X(0.743 + 0.031 * i), 1.298, 0.118, 0.034, 2.359, 0.067, 0x362926)
    }
  }
  if (id === 8) {
    box(0, H + 0.642, 0.084, L, 0.071, 0.081, 0xa9816d)
    for (let j = 0; j < 56; j++) box(X(j / 56), H + 0.336, 0.052, 0.021, 0.66, 0.033, 0x544942)
    for (let j = 0; j < 4; j++)
      box(X(0.025 + j * 0.247), H + 0.361, 0.046, 0.217, 0.764, 0.257, 0xca9b78)
    for (let j = 0; j < 45; j++) {
      const u = j / 45
      for (const v of [-1, 1]) {
        line([X(u), H + 0.02, 0.074], [X(u + 0.02), H + 0.33, 0.074], 0.016, iron)
        line([X(u), H + 0.64, 0.074], [X(u + 0.02), H + 0.33, 0.074], 0.016, iron)
      }
    }
  }
  if (id === 10) {
    box(0, 0.537, 0.101, L, 0.841, 0.189, 0x756c5e)
    for (let k = 0; k < 3; k++) box(0, 0.284 + 0.244 * k, 0.209, L, 0.028, 0.024, 0xc6b7a2)
    pipe(X(0.504), 0.632, H)
    // Alero curvo de ladrillo cara vista, con hiladas bajo las ventanas.
    for (let k = 0; k < 32; k++) {
      const pt = (i, y, delta = 0) => {
        const u = i / 32
        return [X(u), y, 0.66 + 0.313 * Math.sin(u * Math.PI) + delta]
      }
      for (const [lo, hi, col] of [
        [6.19, 6.38, sand],
        [6.39, 6.94, 0xc48266],
        [9.06, 9.27, 0xe1c3a7],
        [9.28, 9.43, 0x9d5143],
      ]) {
        q(pt(k, lo), pt(k, hi), pt(k + 1, hi), pt(k + 1, lo), col)
        for (const y of [lo, hi])
          q(pt(k, y), pt(k + 1, y), [X((k + 1) / 32), y, 0.12], [X(k / 32), y, 0.12], col)
      }
      for (let n = 0; n < 5; n++) {
        const a = k + (n % 2) * 0.41,
          b = Math.min(32, a + 0.94)
        if (b > a)
          q(
            pt(a, 6.4 + n * 0.11, 0.012),
            pt(b, 6.4 + n * 0.11, 0.012),
            pt(b, 6.49 + n * 0.11, 0.012),
            pt(a, 6.49 + n * 0.11, 0.012),
            [0x984f42, 0x965249, 0xa86251][(k + n) % 3],
          )
      }
    }
    box(X(0.731), 1.265, 0.146, L * 0.225, 2.43, 0.16, 0x221e20)
    for (let i = 0; i < 3; i++) box(X(0.645 + i * 0.043), 1.263, 0.253, 0.037, 2.34, 0.07, 0x878177)
    for (let j = 0; j < 7; j++) box(X(0.122 + j * 0.115), 0.57, 0.193, 0.021, 0.73, 0.042, 0xbeb7a5)
  }
  if (id === 11 && L < 13.4) canopy(X(0.72), 2.72, L * 0.26, [0xaf6757, white])
  if (id === 12) {
    const wall = 0xe5c293
    for (const [u, v, p] of [
      [0, 0.174, 1.033],
      [0.174, 0.487, 2.288],
      [0.487, 0.653, 1.132],
    ])
      gable(u, v, H, p, wall, 0.525)
    function cross(x, y, size, d) {
      box(x, y, d, 0.078 * size, 1.873 * size, 0.087, 0x65412c)
      box(x, y + 0.267 * size, d, 1.193 * size, 0.082 * size, 0.086, 0x62402b)
    }
    cross(X(0.329), H + 2.675, 0.78, 0.437)
    cross(X(0.84), 6.321, 1.067, 0.981)
    // Open belfry. The two posts taper towards the upper lintel.
    const bell = X(0.84)
    for (let i = 0; i < 6; i++) {
      const y = H + i * 0.61
      const r = 1.294 - 0.11 * i
      for (const s of sides)
        box(bell + s * (0.618 + r * 0.5), y + 0.306, 0.127, r, 0.621, 1.56, wall)
      if (i < 2 || i === 5) box(bell, y + 0.308, 0.127, 1.297, 0.621, 1.56, wall)
    }
    box(bell, H + 2.944, 0.273, 1.296, 0.103, 0.151, brown)
    for (let j = 0; j < 4; j++)
      box(bell, H + 2.815 - j * 0.191, 0.212, 0.418 + j * 0.115, 0.236, 0.501 + j * 0.062, 0x756039)
    box(bell, H + 2.087, 0.233, 0.156, 0.293, 0.227, 0x382e27)
    box(bell, H + 2.195, 0.238, 1.023, 0.086, 0.897, 0xb5864a)
    for (let k = 0; k < 34; k++)
      box(X(0.027 + 0.0175 * k), 1.535, 0.683, 0.038, 2.894, 0.048, 0x5d3233)
    for (const y of [0.43, 2.783]) box(X(0.318), y, 0.684, L * 0.608, 0.061, 0.065, 0x5c3436)
    for (const x of [0.06, 0.306, 0.552]) {
      const u = X(x)
      box(u, 1.893, 0.483, 0.263, 3.554, 0.389, 0xc4bdb1)
      for (let k = 0; k < 19; k++) box(u, 0.274 + k * 0.17, 0.688, 0.266, 0.021, 0.043, 0x987c6c)
    }
    gable(0.029, 0.579, 3.492, 0.553, wall, 0.748)
  }
  if (id === 13) {
    for (let i = 0; i < 7; i++) {
      const x = X((40 + i * 72) / 512),
        y = i === 2 ? 3.614 : 3.198
      for (let j = 0; j < 16; j++) {
        const p = (k, r) => [
          x + Math.cos((k * Math.PI) / 16) * r,
          y + Math.sin((k * Math.PI) / 16) * r,
          0.125,
        ]
        q(p(j, 0.578), p(j, 0.863), p(j + 1, 0.863), p(j + 1, 0.578), j % 3 ? 0xba735c : 0xc6856c)
      }
      if (i !== 2)
        for (let k = -3; k < 4; k++) box(x + k * 0.142, 2.609, 0.11, 0.035, 2.099, 0.036, iron)
    }
    for (const s of sides) box(S * 0.789 * s, H + 0.233, -0.095, L * 0.203, 0.436, 0.477, sand)
  }
  if (id === 14 || id === 15 || id === 30) {
    for (let k = 0; k < 3; k++) box(X(0.013 + 0.47 * k), H * 0.5, 0.196, 0.143, H, 0.226, 0x9c8e79)
    pipe(X(0.323), 0.197, H)
  }
  if (id === 19) {
    const p = [0, H + 2.737, -1.341]
    for (const s of sides) {
      const a = [0, H, 0.82],
        b = [s * S, H, 0.82],
        c = [s * S, H, -4]
      q(a, b, p, p, 0x465052)
      q(b, c, p, p, 0x343c41)
      line(p, b, 0.107, iron)
    }
    line(p, [0, H, 0.821], 0.093, iron)
    for (let j = 0; j < 5; j++) box(X(0.05 + j * 0.231), 7.244, 0.825, 0.049, 2.413, 0.058, iron)
  }
  if (id === 22) {
    // Timber forms and the first projecting concrete slab over a sheet-metal fence.
    box(0, 3.723, -0.788, L, 2.09, 1.326, 0x332925)
    box(0, 4.728, -2.844, L, 0.286, 6.274, 0x998570)
    box(0, 4.783, 0.242, L, 0.671, 0.188, 0x996843)
    for (let k = 0; k < 19; k++) {
      const x = X(0.02 + 0.053 * k),
        z = 0.118 + 0.117 * Math.sin(k * 71)
      box(x, 4.144, z, 0.074, 2.228, 0.083, 0xc2905a)
      line([x, 3.233, z], [x + (k % 2 ? 0.679 : -0.679), 4.392, 0.218], 0.085, 0x9b7046)
      box(x, 6.712, -0.071, 0.069, 3.216, 0.063, 0x96734e)
      line([x, 7.633, 0.048], [x + (k % 2 ? 0.526 : -0.526), 8.213, 0.058], 0.068, 0x8e6036)
    }
    for (let k = 0; k < 5; k++) {
      const x = X(0.023 + 0.238 * k)
      box(x, 6.717, -0.193, 0.378, 3.461, 0.511, 0x735840)
      for (let i = 0; i < 5; i++)
        box(x + (i - 2) * 0.068, 7.233, 0.084, 0.021, 3.917 + 0.129 * Math.cos(k + i), 0.025, iron)
    }
    for (const d of [0.086, -2.411]) box(0, 8.258, d, L, 0.094, 0.128, 0xa67c4e)
    for (let j = 0; j < 9; j++) box(X(j / 9), 8.216, -1.185, 0.072, 0.088, 2.613, 0xb6895b)
  }
  if (id === 23) {
    canopy(X(0.809), 2.815, L * 0.219, [0xd36626])
    for (const u of [0.038, 0.524, 0.763])
      for (let i = 0; i < 12; i++) box(X(u + i * 0.0161), 1.68, 0.118, 0.033, 3.04, 0.048, iron)
  }
  if (id === 24) {
    for (let j = 0; j < 11; j++)
      box(X(0.206 + 0.077 * j), 6.955, 0.684, 0.027, 6.09, 0.045, 0xd3dbd0)
    for (let j = 0; j < 8; j++)
      box(X(0.594), 4.047 + j * 0.78, 0.676, 0.78 * L, 0.029, 0.039, 0xcbd0c7)
    for (const s of sides) {
      const x = X(0.656 + s * 0.165)
      for (let j = 0; j < 11; j++) box(x, 0.17 + 0.19 * j, 0.565, 0.035, 0.034, 1.037, 0xcac7b8)
      for (let j = 0; j < 4; j++) box(x, 1.136, 0.091 + j * 0.331, 0.039, 2.21, 0.047, 0xb9b6ab)
    }
  }
  if (id === 35) {
    for (let i = 0; i < 4; i++) {
      const y = 3.262 + 3.296 * i
      for (let j = 0; j < 14; j++)
        box(X(0.27 + 0.045 * j), y + 1.124, 1.094, 0.028, 0.344, 0.03, iron)
      box(X(0.558), y + 1.315, 1.097, L * 0.602, 0.046, 0.054, white)
    }
    box(X(0.368), 10.46, 1.42, 0.036, 2.44, 0.037, iron)
    for (let j = 0; j < 3; j++)
      box(X(0.35), 10.72 - 0.22 * j, 1.44, 0.45, 0.227, 0.072, [red, yellow, 0x35613a][j])
  }
  if (id === 33) gable(0.013, 0.387, H, 0.88, white, 0.28)
  if (id === 28 || id === 23) flag(0.226, H)
  if (id === 29) {
    for (const s of sides) {
      const x = s * (S + 0.071)
      box(x, H / 2, -3.754, 0.158, H, 7.495, white)
      for (let j = 0; j < 7; j++) {
        const y = 4.643 + 2.794 * j
        box(x + s * 0.082, y, -3.754, 0.027, 0.041, 7.491, 0xa9a39d)
        box(x + s * 0.094, y + 0.586, -0.908, 0.044, 1.648, 1.066, 0x467586)
      }
    }
    box(0, H + 0.483, -2.74, L * 0.781, 1.063, 4.527, white)
    box(X(0.076), 9.646, 0.791, 0.058, 5.82, 0.091, 0x772b33)
  }
}
