// 6 de Agosto from León to the footbridge. Signed chainage (east positive,
// west negative), wall height and paint. Returns on the side streets are
// registered separately so they keep their neighbour's roofline.
const brick = 0xb37455,
  red = 0xa3302e,
  iron = 0x493931,
  cream = 0xefe2cb,
  brown = 0x855041,
  pale = 0xe6cc9f,
  blue = 0x255582,
  glassBlue = 0x3e7f91,
  gold = 0xd19855
const sites = [
  [569, 17.6, brick],
  [563, 17.6, brick],
  [581, 3.82, 0xf2ecdf],
  [590, 4.29, 0xce2422],
  [597, 4.31, blue],
  [605, 13.76, cream],
  [617, 13.76, cream],
  [628, 4.26, 0xd2c9bb],
  [637, 13.87, pale],
  [644, 13.87, pale],
  [652, 4.6, 0xbaad94],
  [663, 4.6, 0xbaad94],
  [684, 12.83, brick],
  [678, 12.83, brick],
  [695, 3.75, cream],
  [707, 3.75, cream],
  [718, 6.84, cream],
  [729, 6.84, cream],
  [741, 3.6, 0x958477],
  [752, 13.42, cream],
  [763, 6.37, 0xc06436],
  [775, 12.48, brick],
  [781, 12.48, brick],
  [799, 3.59, cream],
  [814, 4.7, cream],
  [828, 7.05, 0xc7ddce],
  [835, 7.05, 0xc7ddce],
  [853, 3.38, 0xc68087],
  [870, 3.38, 0xcbbca2],
  [-572, 6.8, 0xd8ca9e],
  [-584, 12.49, 0xd47361],
  [-592, 6.66, 0xa49783],
  [-602, 3.59, blue],
  [-613, 3.35, 0xb2a48c],
  [-624, 3.35, 0xb2a48c],
  [-635, 13.55, 0xd69149],
  [-645, 4.02, 0xb7aa97],
  [-655, 3.5, 0xaa8a6c],
  [-698, 10.72, 0xb47552],
  [-710, 10.72, 0xb47552],
  [-722, 10.72, 0xb47552],
  [-734, 10.72, 0xb47552],
  [-745, 12.76, 0xba753e],
  [-752, 12.76, 0xba753e],
  [-767, 3.32, 0xba986d],
  [-776, 3.33, 0xb4825c],
  [-786, 3.82, 0xaf8765],
  [-796, 6.4, 0xb2414c],
  [-807, 6.4, 0xba5735],
  [-816, 4.85, 0xe8c878],
  [-822, 4.91, 0xc6bda4],
  [-830, 4.24, 0xa44736],
  [-840, 0.49, 0xa0816c],
  [-849, 4.58, 0xdddacd],
  [-860, 6.48, 0xe6d0a0],
  [886, 3.55, 0xc2bda6],
  [894, 3.55, 0xc2bda6],
  [913, 6.44, 0xe7dad2],
  [928, 13.63, 0xe2c7a1],
  [941, 13.63, 0xe2c7a1],
  [952, 4.03, cream],
  [963, 4.07, cream],
  [976, 4.07, cream],
  [987, 6.69, 0xe0d8bf],
  [998, 6.24, 0xd1c9b2],
  [1008, 5.87, 0xece7d9],
  [1017, 4.35, 0xddd5c4],
  [1037, 6.41, 0xdcc8ae],
  [1047, 6.41, 0xb96554],
  [-912, 3.81, 0xb8a87b],
  [-922, 3.81, 0xab9b7f],
  [-933, 3.81, 0xab9b7f],
  [-943, 3.81, 0xab9b7f],
  [-955, 3.95, 0xa8927b],
  [-966, 4.65, 0xaf926e],
  [-975, 4.65, 0xaf926e],
  [-985, 4.65, 0xaf926e],
  [-996, 3.55, 0xe1d9c2],
  [-1015, 3.55, 0xd8d1bc],
  [-1046, 4.2, 0xa09684],
  [-665, 3.65, 0xa9866c],
  [-1036, 5.97, 0xb9ada1],
  [-1030, 5.97, 0xb9ada1],
  [-980, 0.22, 0x837a6c],
]
export const leonLots = sites.map(([, h, c]) => [c, h, 'flat'])
export function leonAt(m, side, dist) {
  if (m < 555 || m > 1050 || dist > 22) return
  if (side < 0 && m > 954 && m < 993 && dist > 14) return sites.length - 1
  if (side < 0 && m > 1005 && m < 1008) return sites.findIndex(([p]) => p === -996)
  const index = sites.findIndex(([p]) => Math.abs(p - m * side) < 1.3)
  return index < 0 ? undefined : index
}
export function leonPaint(id, tools) {
  const { c, rand, rect, glass, rise, line, masonry, door, shop, sign, window, text, script, wash } =
    tools
  const [p, H, C] = sites[id]
  rect(0, 0, 512, 512, C)
  function pane(x, y, w, h, d = 0.14, n = 4, t = glassBlue) {
    rise(x - 3, y - 3, w + 6, h + 6, iron, d, false)
    glass(x, y, w, h, n, 0x364950, t)
    wash(x, y, w, h, '#aee7ff21', '#2e51631c')
  }
  function rim(x, y, w, h, col, d = 0.29) {
    rise(x, y, w, h, col, d)
    rect(x, y, w, 2, '#fff4d499')
    rect(x, y + h - 2, w, 2, '#16151d58')
  }
  function badge(x, y, r, col) {
    c.beginPath()
    c.arc(x, y, r, 0, 2 * Math.PI)
    c.fillStyle = '#' + col.toString(16).padStart(6, '0')
    c.fill()
  }
  function wall(y, h, mix) {
    for (let j = 0; j < 450; j++)
      rect(rand() * 511, y + rand() * h, rand() * 15, rand() * 5, mix ? '#fff8d437' : '#2014102a')
    for (let j = 0; j < 8; j++)
      wash(rand() * 507, y, 6 + rand() * 31, h * 0.72, '#1c170b32', '#301f1200')
  }
  function low(x = 54, bar = 163, tone = brown) {
    rect(0, 436, 512, 76, 0x776558)
    wall(364, 140, true)
    door(x, bar, 92, tone)
    window(x < 220 ? 286 : 66, 154, 135, 139, 4, true, C)
    rim(0, 10, 512, 19, C, 0.21)
  }
  function scriptLogo(x, y, width, height) {
    c.save()
    c.font = 'italic bold ' + height + 'px Georgia'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#fff5e6'
    c.fillText('Coca-Cola', x, y, width)
    c.strokeStyle = '#fff2e2'
    c.lineWidth = height * 0.054
    c.beginPath()
    c.moveTo(x - width * 0.49, y + height * 0.438)
    c.bezierCurveTo(
      x - width * 0.224,
      y + height * 0.107,
      x - width * 0.2,
      y + height * 0.91,
      x + width * 0.28,
      y + height * 0.271,
    )
    c.stroke()
    c.restore()
  }
  function paper(x, y, w, h, tone) {
    rect(x, y, w, h, tone)
    for (let j = 0; j < 6; j++)
      rect(
        x + w * 0.1,
        y + h * (0.1 + j * 0.142),
        w * (0.49 + rand() * 0.38),
        h * (j === 0 ? 0.161 : 0.061),
        j === 0 ? 0xb52a38 : 0x4f5355,
      )
  }
  function posters(x, y, w, h, n) {
    for (let j = 0; j < n; j++) {
      c.save()
      c.translate(x + rand() * w, y + rand() * h)
      c.rotate(rand() * 0.24 - 0.12)
      paper(0, 0, 9 + rand() * 8, 13 + rand() * 7, [0xebe8d4, 0xbdbecc, 0x8dbaca, 0xcabda4][j % 4])
      c.restore()
    }
  }
  if ([563, 569, 775, 781].includes(p)) {
    const big = p < 600,
      start = big ? 340 : 363,
      dy = start / 3
    masonry(0, 0, 512, start, 11, 4)
    for (let j = 0; j < 3; j++) {
      const y = j * dy
      rim(0, y, 512, 8, 0xb4a08c, 0.48)
      for (let i = 0; i < 3; i++) {
        const x = 16 + i * 165
        const strip = big ? dy - 58 : dy - 47
        pane(x, y + 32, 153, strip, 0.47, 5, 0x846e66)
        if (big || (i < 2 && j === 1)) {
          for (let k = 0; k < 16; k++) {
            const xx = x + k * 9.5
            rect(xx, y + 33, 7.7, strip - 3, rand() < 0.5 ? '#e1c3a577' : '#a6876875')
            rect(xx, y + 37, 1.5, strip - 8, '#fff5e95b')
          }
        }
        rim(x - 4, y + 32 + strip, 162, 4, 0xd0b092, 0.562)
        for (let k = 0; k < 8; k++) rect(x + 5 + k * 18, y + 33, 2, strip - 3, 0x654637)
      }
    }
    for (let i = 0; i < 4; i++) rim(3 + 165 * i, 0, 7, start, 0xbb846e, 0.491)
    rim(0, start - 7, 512, 12, 0xaf9380, 0.604)
    rect(0, start, 512, 512 - start, big ? 0x898780 : 0xae9483)
    masonry(0, start, 512, 512 - start, 23, 9, true)
    for (let i = 0; i < 3; i++) {
      if (big) pane(15 + 166 * i, 350, 150, 48, 0.09, 5, 0x474348)
      if (big && i !== 1) {
        window(42 + i * 166, 428, 95, 47, 3, true, 0x999083)
        script(21 + i * 166, 489, 22, 4)
      } else door(31 + 166 * i, big ? 432 : 399, 116, big ? 0x9d805d : 0x5c766d, 3, !big)
    }
    if (p === 775) {
      rect(315, 14, 59, 356, 0xb27054)
      masonry(315, 14, 59, 356, 9, 4)
      glass(322, 234, 47, 84, 2, 0x8d7669, 0x5c7481)
      door(319, 393, 54, 0x492e27)
      script(75, 479, 14, 7)
    }
  }
  if (p === 581) {
    low(357, 158, 0x483b35)
    door(52, 175, 112, 0xb09c89, 3, true)
    script(202, 319, 20, 10)
    text('HUARI', 101, 91, 139, 44, 0xb28d73)
    text('TORNERIA', 401, 102, 124, 34, iron)
  }
  if (p === 590) {
    rect(0, 0, 512, 512, 0xc51b23)
    for (let j = 0; j < 9; j++) line(0, 375 + j, 512, 302 + j, 0xe9c5aa, 2)
    shop(79, 199, 104, 0x791320)
    rect(339, 203, 63, 305, 0x322124)
    for (let i = 0; i < 3; i++) rect(343 + i * 17, 217, 12, 272, 0x241a1b)
    for (const x of [135, 377]) scriptLogo(x, 55, 181, 52)
    for (const x of [39, 257, 455]) scriptLogo(x, 271, x === 257 ? 141 : 88, 57)
    text('TIENDA', 372, 135, 71, 29, 0xffbb49)
    text('ORURO', 372, 172, 71, 27, 0xffbb49)
    for (const x of [3, 425]) rect(x, 69, 91, 9, 0xf2ddd4)
    rect(0, 488, 512, 24, 0xe6e0d6)
    rim(0, 87, 512, 10, cream, 0.24)
  }
  if (p === 597 || p === -602) {
    rect(0, 0, 512, 512, 0x354f91)
    if (p < 0) {
      rect(0, 0, 298, 512, 0xe8e6d9)
      door(348, 194, 91, 0x704331)
    } else {
      door(28, 219, 117, 0x633e35, 7)
      door(225, 237, 73, blue, 2, true)
      glass(342, 233, 84, 179, 2, 0x345799, 0x253c67)
      for (let i = 0; i < 16; i++) rect(342, 238 + i * 10, 84, 6, 0x345599)
    }
    for (const x of p < 0 ? [157, 433] : [167, 389]) {
      c.save()
      c.translate(x, 151)
      c.scale(p < 0 ? 0.77 : 0.821, p < 0 ? 2.37 : 1.187)
      c.translate(-x, -116)
      for (const [d, h, col] of [
        [-104, 114, 0xbd4441],
        [-92, 103, 0x64b45a],
        [-65, 87, 0xbab044],
      ])
        badge(x + d, h, 29 + d * 0.136, col)
      badge(x, 116, 74, 0xd7dcdd)
      badge(x, 116, 72, 0x224a85)
      text('tigo', x, 108, 117, 60, cream)
      c.beginPath()
      c.arc(x, 114, 50, 0.44, 2.7)
      c.strokeStyle = '#fcfbfc'
      c.lineWidth = 3
      c.stroke()
      c.restore()
    }
    if (p < 0) text('La señal de Bolivia', 147, 385, 271, 44, blue)
  }
  if (p === 605 || p === 617) {
    rect(0, 9, 512, 363, 0xf4f0e4)
    if (p === 605) {
      pane(11, 30, 147, 345, 0.54, 4)
      rim(159, 29, 35, 347, 0x464842, 0.612)
      for (const [n, name] of ['FRATERNIDAD', 'CENTRAL ORURO'].entries())
        for (let k = 0; k < name.length; k++) text(name[k], 168 + 17 * n, 48 + k * 23, 13, 16, cream)
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 2; i++) {
          let x = 213 + i * 154,
            y = 40 + j * 114
          pane(x, y, 126, 51, 0.364, 3, 0x67717a)
          rim(x, y + 55, 126, 23, pale, 0.457)
          line(x, y + 63, x + 65, y + 61, blue, 4)
          line(x + 65, y + 61, x + 99, y + 53, blue, 4)
        }
      for (let j = 0; j < 4; j++) rim(196, 12 + 116 * j, 316, 15, pale, 0.446)
      text('F   M   C   O', 359, 136, 268, 27, blue)
      rect(190, 383, 168, 126, 0x314d87)
      badge(232, 426, 31, gold)
      badge(232, 426, 24, blue)
      window(43, 413, 78, 51)
      door(278, 407, 74, 0x3e4459)
    } else {
      pane(2, 12, 85, 372, 0.72, 5)
      for (let j = 0; j < 3; j++) {
        for (let i = 0; i < 2; i++) window(103 + i * 202, 13 + j * 117, 190, 79, 6, true, brown)
        rim(88, 101 + j * 117, 424, 28, cream, 0.301)
      }
      glass(119, 377, 360, 115, 11, iron, 0x584d38, false, true)
      door(105, 421, 51, brown)
      door(288, 430, 98, iron)
    }
  }
  if (p === 628) {
    rect(0, 0, 512, 512, 0xc8c0b3)
    masonry(0, 0, 512, 512, 42, 45, true)
    rect(0, 382, 512, 130, 0xada296)
    for (let j = 0; j < 3; j++) {
      const x = 49 + j * 159
      door(x, 204, 65, j === 0 ? 0x563d35 : 0x754f45)
      rect(x + 2, 209, 61, 32, 0x3b3433)
      for (let k = 0; k < 3; k++) rect(x + 7 + 19 * k, 212, 14, 26, 0x7b6b55)
    }
    for (let j = 0; j < 22; j++) {
      let x = rand() * 511
      for (let i = 0; i < 10; i++) {
        const next = x + rand() * 43 - 21
        line(x, 22 + 16 * i, next, 41 + 16 * i, '#6c645e83', 1.14)
        x = next
      }
    }
    rim(0, 5, 512, 12, 0xa3917e, 0.139)
    rim(0, 182, 512, 8, 0xb29c82, 0.093)
    rect(118, 232, 57, 236, red)
    paper(133, 266, 34, 99, cream)
    posters(294, 213, 32, 84, 10)
  }
  if ([637, 644].includes(p)) {
    const wide = p === 644
    rect(0, 0, 512, 512, 0xe9d5a9)
    pane(19, 6, 476, 28, 0.169, 7)
    for (const x of [3, 247, 491]) rim(x, 0, 18, 389, gold, 0.649)
    for (let i = 0; i < 2; i++) {
      const x = 26 + i * 243
      if (i === (wide ? 0 : 1))
        for (let j = 0; j < 3; j++) {
          pane(x, 52 + j * 107, 213, 68, 0.36, 3)
          rim(x, 121 + j * 107, 212, 32, cream, 0.451)
        }
      else pane(x, 45, 213, 313, 0.592, 4)
    }
    rim(0, 365, 512, 21, pale, 0.74)
    door(wide ? 245 : 132, 414, wide ? 241 : 321, 0xad5439, 2, true)
    if (!wide) door(14, 406, 101, 0x75433a)
    else {
      door(4, 397, 223, 0x923d25, 4)
      glass(19, 407, 196, 45, 6, iron, 0x475550)
      for (let j = 0; j < 5; j++) {
        line(16, 451 + j * 5, 115, 492 + j * 4, 0xd57b52, 2)
        line(115, 492 + j * 4, 217, 451 + j * 5, 0xd57b52, 2)
      }
    }
    glass(12, 386, 478, 15, 12, iron, 0x263535)
  }
  if ([652, 663].includes(p)) {
    masonry(0, 0, 512, 512, 100, 65, true)
    low(p === 652 ? 64 : 380, 219, 0x53352d)
    rect(0, 110, 512, 7, 0x9a8c75)
    rim(0, 104, 512, 7, C, 0.119)
    if (p === 663) {
      rect(197, 170, 91, 105, 0xe8debf)
      text('FINK', 242, 219, 83, 32, 0x846c46)
      line(219, 190, 268, 184, 0x4d7755, 5)
      line(222, 249, 269, 243, 0xaa7049, 4)
    }
  }

  if (p === 684 || p === 678) {
    rect(0, 0, 512, 512, 0x456466)
    for (let i = 0; i < 3; i++) {
      const x = i * 168 + 8
      pane(x, 17, 159, 472, 0.312, 3, 0x427983)
      rim(x - 6, 0, 14, 510, cream, 0.536)
      rim(x, 466, 161, 45, cream, 0.554)
    }
    rim(0, 0, 512, 23, cream, 0.541)
    rim(0, 213, 512, 19, cream, 0.515)
    rim(0, 105, 512, 16, cream, 0.535)
    for (const x of [77, 411]) {
      rim(x, 23, 32, 297, 0x899694, 0.739)
      rim(x - 10, 292, 53, 15, cream, 0.748)
    }
    if (p === 684) door(8, 337, 102, 0x684033, 4)
  }
  if (p === 695 || p === 707) {
    rect(0, 392, 512, 120, 0xa99c89)
    if (p === 695) {
      rect(0, 127, 512, 264, 0xe7dab9)
      door(33, 193, 39, 0x804732)
      door(105, 196, 187, 0x89483b, 4)
      window(335, 202, 126, 84, 4, true, cream)
      wall(168, 321)
      text('LLAMAMIENTO', 375, 305, 155, 24, 0x574137)
      text('HUARI', 388, 363, 177, 61, 0x956f53)
      rect(0, 167, 512, 8, 0x917f6c)
      script(361, 358, 19, 6)
    } else {
      rect(0, 0, 512, 87, 0xe6e4dc)
      rect(130, 64, 382, 448, 0xc5ac90)
      door(29, 211, 57, brown)
      door(149, 133, 184, 0x877f70, 6, true)
      glass(373, 162, 102, 126, 4, iron, 0x49514d, true, true)
      rect(399, 341, 80, 142, 0x44322a)
      text('CAT', 439, 383, 76, 49, cream)
      rect(405, 419, 66, 14, gold)
    }
    rim(0, 6, 512, 17, C, 0.182)
  }
  if (p === 913) {
    rect(0, 0, 512, 512, 0xece3da)
    masonry(0, 0, 512, 512, 18, 12, true)
    for (let j = 0; j < 4; j++) window(14 + 125 * j, 61, 104, 106, 4, true, 0xad836a)
    door(19, 301, 123, 0x69473e, 3)
    rect(33, 314, 95, 193, 0x312824)
    door(197, 297, 53, 0x964f46)
    door(431, 291, 65, 0x563631)
    window(292, 307, 76, 114, 4, true, brown)
    for (const x of [169, 276, 401]) posters(x, 303, 5, 106, 8)
    badge(326, 249, 17, blue)
    text('tigo', 326, 249, 27, 14, cream)
    rim(0, 7, 512, 13, brown, 0.31)
  }
  if ([718, 729, -860].includes(p)) {
    rect(0, 374, 512, 138, p === -860 ? 0x88979c : 0xa59287)
    for (let i = 0; i < 3; i++) {
      if (p !== 729 || i < 2) window(31 + i * 163, 65, 120, 107, 4, true, C)
      if (i === 1) door(211, 320, 79, p === 718 ? red : iron)
      else window(i * 163 + 42, 314, 105, 101, 3, true, C)
    }
    if (p === 729) {
      rect(341, 0, 171, 512, C)
      wall(12, 486)
      script(377, 319, 17, 11)
    }
    if (p === 718) {
      sign('SERVICIO TÉCNICO', 0, 229, 206, 41, 0xcb794c, iron)
      rect(15, 325, 58, 105, 0x37352d)
      text('CAT', 43, 357, 52, 25, cream)
    }
    rim(0, 10, 512, 9, C, 0.288)
  }
  if (p === 741) {
    rect(0, 0, 512, 512, 0xafaa97)
    masonry(0, 0, 512, 512, 30, 16, true)
    wall(0, 472)
    script(34, 267, 39, 16)
  }
  if (p === 752) {
    for (let i = 0; i < 3; i++) {
      pane(14, i * 116 + 17, 156, 85, 0.51, 3, 0x444552)
      pane(339, i * 116 + 17, 160, 85, 0.51, 3, 0x484b54)
      pane(178, i * 116 + 19, 150, 82, 0.019, 3, 0x564b46)
      rim(161, i * 116 + 70, 187, 32, 0xb7b4a7, 0.497)
      rim(7, i * 116 + 103, 498, 12, cream, 0.635)
    }
    for (const x of [0, 164, 327, 498]) rim(x, 0, 13, 501, cream, 0.589)
    door(31, 399, 98, red)
    door(225, 409, 91, brown)
    door(355, 401, 123, 0x673730, 3)
    sign('FARMACIA', 345, 365, 146, 29, 0xe6e6d5, 0x456946)
  }
  if (p === 763) {
    rect(0, 44, 512, 181, 0xbb9a68)
    glass(12, 83, 488, 119, 13, iron, 0x886c54, true, true)
    rim(0, 2, 512, 66, 0x8d3433, 0.234)
    rim(0, 230, 512, 15, cream, 0.516)
    door(24, 300, 84, 0x6d3428, 2)
    door(356, 301, 106, 0x723a2b, 3)
    window(189, 302, 99, 113, 4, true, 0x9f4b21)
    rect(0, 457, 512, 51, 0x975f4e)
    masonry(0, 457, 512, 51, 14, 6)
  }
  if ([799, 853, 870, 886, 894].includes(p)) {
    const carmine = p === 799
    const a = carmine ? 207 : 82
    if (carmine) {
      rect(0, 0, 179, 512, 0xbe2433)
      text('Coca-Cola', 86, 193, 161, 71, cream, 'Georgia')
      door(22, 200, 47, red)
    }
    if (p === 853 || p === 870) {
      if (p === 853) {
        door(365, 85, 133, 0x704136, 12)
        rect(373, 106, 21, 51, cream)
        text('E', 384, 132, 15, 24, red)
        text('49', 416, 183, 22, 20, cream)
        window(121, 157, 45, 166, 3, true, cream)
        window(257, 153, 63, 169, 4, true, cream)
        door(13, 198, 49, 0x693e36)
        rise(67, 0, 12, 509, 0xb46770, 0.221)
        for (let k = 0; k < 5; k++) {
          line(106 + k * 49, 437, 92 + k * 49, 412, 0x94686c, 2)
          line(92 + k * 49, 412, 79 + k * 49, 417, 0x94686c, 1.35)
        }
      } else {
        rect(2, 199, 191, 313, 0x945e40)
        masonry(2, 199, 191, 313, 25, 33)
        window(12, 198, 82, 149, 5, true, 0x754531)
        door(125, 173, 61, 0x4e332e)
        door(375, 134, 98, 0x915e4d, 4)
      }
    }
    if (p !== 853 && p !== 870) door(a, 174, 75, p === 886 ? 0x784638 : 0x6a4932)
    if (p !== 853) window(p === 870 ? 219 : 344, 176, 95, 146, 4, true, cream)
    script(323, 388, 18, 13)
  }
  if (p === 814) {
    glass(18, 12, 361, 96, 9, iron, 0x454d52)
    rim(0, 112, 512, 11, red, 0.239)
    for (const x of [71, 239]) {
      rect(x, 147, 123, 362, red)
      shop(x + 23, 233, 79, 0xe9dc9f)
    }
    door(383, 209, 123, 0x245d9f, 2, true)
    sign('Rosticería                       FRIAL', 9, 125, 493, 79, 0x27608d, cream, 0.349)
    text('Central', 392, 187, 71, 20, cream)
    for (const x of [38, 281]) {
      for (let i = 0; i < 47; i++)
        badge(
          x + rand() * 52 - 25,
          134 + rand() * 56,
          4 + rand() * 5,
          [0x643720, 0x916b3c, 0xd6934d, 0xf1c583][i % 4],
        )
    }
    for (const x of [225, 465]) {
      badge(x, 160, 26, pale)
      badge(x, 160, 22, 0xf3eadd)
      text('Imba', x, 160, 43, 22, blue)
    }
    for (const x of [93, 262]) {
      rect(x, 246, 45, 247, 0xd3b643)
      badge(x + 24, 312, 19, cream)
      text('Imba', x + 24, 310, 37, 20, blue)
    }
  }
  if (p === 828 || p === 835) {
    const g = 0x578d79
    const gate = p === 828
    if (gate) {
      rect(0, 0, 129, 512, 0xab9d84)
      door(5, 239, 122, 0x7d604d, 9)
      rect(5, 218, 122, 18, 0x9a8871)
      rect(5, 106, 122, 112, 0x768081)
      for (let k = 0; k < 16; k++) line(7 + 7.4 * k, 213, 7 + 7.4 * k, 104, 0x53493c, 2)
      rim(120, 0, 16, 512, g, 0.245)
    }
    for (let i = 0; i < (gate ? 2 : 3); i++) {
      const x = gate ? 168 + 185 * i : i * 152 + 32
      window(x, 67, 121, 117, 4, true, g)
      if (!gate && i === 1) door(200, 316, 85, brown)
      else window(x, 292, gate ? 85 : 108, 114, 3, true, g)
    }
    if (gate) {
      door(277, 293, 54, 0x9c5742)
      rect(302, 296, 27, 213, 0x2a201b)
      rect(165, 450, 102, 62, 0x8bb29f)
      rect(338, 450, 166, 62, 0x8bb29f)
    }
    for (const x of gate ? [299, 336, 494] : [12, 256, 478]) rim(x, 12, 9, 206, g, 0.232)
    rim(0, 24, 512, 13, g, 0.398)
    rim(0, 231, 512, 11, g, 0.43)
    rim(0, 24, 512, 7, brown, 0.447)
  }
  if ([-572, -584, -592].includes(p)) {
    if (p === -584) {
      masonry(0, 0, 512, 512, 16, 5)
      rect(0, 35, 512, 277, C)
      for (let i = 0; i < 3; i++) {
        pane(32, i * 104 + 51, 214, 72, 0.23, 3)
        pane(336, i * 104 + 35, 144, 89, 0.31, 3)
      }
      rim(16, 334, 480, 12, C, 0.5)
      door(409, 408, 71, brown)
      for (let i = 0; i < 3; i++) window(20 + i * 128, 407, 80, 71, 4, true, C)
    } else {
      for (let i = 0; i < 3; i++) window(45 + i * 152, 83, 107, 124, 3, true, C)
      rect(0, 271, 512, 240, p === -592 ? cream : C)
      window(69, 324, 104, 92, 4)
      door(275, 321, 88, brown)
      if (p === -592) {
        rect(0, 215, 512, 297, 0xe8e4d9)
        c.fillStyle = '#609abd'
        c.beginPath()
        c.moveTo(0, 294)
        c.bezierCurveTo(186, 483, 261, 536, 512, 365)
        c.lineTo(512, 512)
        c.lineTo(0, 512)
        c.fill()
        door(83, 324, 75, 0x913425)
        door(406, 332, 71, 0x43302d)
        window(238, 324, 83, 92, 4, true, brown)
        text('aquí', 118, 279, 104, 42, blue)
        badge(351, 294, 43, blue)
        text('entel', 351, 295, 69, 23, cream)
        text('715', 442, 316, 40, 16, iron)
      }
      rim(0, 14, 512, 14, C, 0.219)
    }
  }
  if ([-613, -624].includes(p)) {
    wall(0, 400)
    wall(212, 287, true)
    script(44, 345, 14, 14)
    rim(0, 5, 512, 12, brown, 0.135)
    if (p === -613) door(414, 115, 83, blue)
  }
  if (p === -635) {
    for (let i = 0; i < 3; i++) {
      pane(3, i * 116 + 52, 506, 68, 0.55, 6, 0x443d48)
      rim(0, i * 116 + 3, 512, 50, C, 0.56)
      rim(188, i * 116 + 1, 113, 56, 0xa54142, 0.613)
    }
    text('R. M.', 244, 265, 93, 24, cream)
    door(4, 391, 148, 0x8d9873, 2, true)
    door(164, 391, 179, 0x413230, 3)
    door(360, 391, 145, 0x8d9d69, 2, true)
    sign('INTERNET', 348, 359, 161, 28, 0x504477)
    for (const x of [3, 145, 342, 491]) rise(x, 349, 19, 163, 0x933733, 0.183)
    for (let k = 0; k < 26; k++) rect(172 + k * 6.4, 394, 2.4, 115, 0x241f1f)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 5; k++) rect(183 + 28 * k, 422 + 41 * j, 11, 7, cream)
    rect(20, 411, 122, 76, 0xb4b897)
    text('SERVICIOS', 81, 434, 109, 18, blue)
    text('CELULARES', 81, 461, 109, 14, red)
  }
  if (p === -645 || p === -655) {
    low(p === -655 ? 352 : 65, 202, p === -655 ? brown : iron)
    wall(29, 302)
    script(129, 90, 20, 18)
  }
  if (p === -665) {
    rect(0, 0, 512, 512, 0x98775e)
    masonry(0, 0, 512, 512, 11, 15, true)
    for (let i = 0; i < 13; i++) {
      const x = i * 39.4
      rect(x, 77, 40, 435, [0x816153, 0x5d4139, 0x808783, 0x94877b][i % 4])
      for (let k = 0; k < 13; k++) {
        rect(x + 3 * k, 77, 0.9, 434, '#141b1779')
        rect(x + 3 * k + 1, 77, 0.8, 434, '#eee5d975')
      }
      for (let j = 0; j < 35; j++)
        rect(x + rand() * 34, 213 + rand() * 274, 4 + rand() * 4, 5 + rand() * 19, '#eadfd256')
    }
    rect(218, 68, 108, 444, 0xb9ab94)
    door(239, 137, 66, 0x673e32, 2)
    glass(237, 116, 70, 51, 4, brown, 0x473b31)
    posters(249, 208, 34, 152, 13)
    posters(64, 211, 137, 128, 15)
    wall(77, 435)
  }
  if ([-698, -710, -722, -734].includes(p)) {
    rect(0, 340, 512, 172, 0x712c33)
    rim(0, 344, 512, 17, 0xeed2ba, 0.148)
    for (let x of [0, 493]) rim(x, 0, 19, 512, 0xbd886c, 0.184)
    wall(3, 331)
    const xc = p === -722 ? 285 : p === -710 ? 104 : 258
    rect(xc - 117, 2, 234, 340, p === -710 || p === -722 ? 0xe0d8c8 : 0xb79070)
    if (p === -710 || p === -722) {
      badge(xc, 182, 108, 0x344c60)
      badge(xc, 182, 95, pale)
      badge(xc, 182, 78, red)
      badge(xc, 182, 71, 0x2d7485)
      if (p === -722) {
        badge(xc, 182, 81, 0x304368)
        line(xc, 129, xc, 232, pale, 6)
        line(xc - 55, 154, xc + 55, 154, pale, 5)
        for (let s of [-1, 1]) {
          const a = xc + s * 46
          line(a, 154, a + 12, 192, pale, 3)
          line(a, 154, a - 12, 192, pale, 3)
          rect(a - 18, 192, 36, 7, pale)
        }
        text('UTO', xc, 265, 63, 17, pale)
      } else {
        badge(xc, 182, 108, 0xdfd9c9)
        badge(xc, 182, 62, 0x273b4b)
        badge(xc, 182, 58, 0x5491a0)
        for (let i = 0; i < 12; i++) {
          c.save()
          c.translate(xc, 182)
          c.rotate((i * Math.PI) / 6)
          rect(-13, -104, 26, 34, 0x373c43)
          rect(-9, -101, 18, 28, 0xa64a43)
          rect(-7, -96, 14, 20, 0xd6dfd7)
          rect(-3, -91, 6, 16, 0x415561)
          c.restore()
        }
        text('ORURO', xc, 150, 75, 16, cream)
        text('U. T. O.', xc, 178, 105, 22, cream, 'Georgia')
        text('BOLIVIA', xc, 209, 85, 15, cream)
      }
      for (let i = 0; i < 14; i++) {
        let a = (i * Math.PI) / 7
        if (p === -722) badge(xc + 86 * Math.sin(a), 182 + 86 * Math.cos(a), 4, 0x893636)
      }
    } else {
      wall(0, 301)
    }
    pane(xc - 104, 4, 211, 47, 0.061, 6, 0x615548)
    if (p === -698) {
      window(51, 121, 41, 71)
    }
    if (p === -722 || p === -734) door(91, 390, 309, 0x473431, 4, true)
    if (p === -710 || p === -722) {
      shop(29, 411, 95, 0x78644e)
      shop(276, 414, 138, 0xb67540)
    }
  }
  if (p === -745 || p === -752) {
    const flip = p === -752
    const x = flip ? 284 : 4
    pane(x + 8, 20, 205, 476, 0.248, 3, 0x393e4b)
    rim(x, 3, 215, 192, 0x8a3030, 0.663)
    pane(x + 14, 11, 191, 172, 0.71, 7, 0x3d3443)
    for (let i = 0; i < 9; i++) rim(x + 14 + i * 23, 9, 4, 178, cream, 0.766)
    glass(x + 4, 399, 212, 107, 4, iron, 0x384049, false, true)
    const u = flip ? 9 : 230
    for (let i = 0; i < 4; i++) {
      pane(u, i * 121 + 36, 266, 82, 0.271, 5, 0x353644)
      rim(u, i * 121 + 3, 266, 38, C, 0.363)
    }
    rim(u + 97, 2, 35, 507, 0xa05343, 0.374)
  }
  if ([-767, -776, -786].includes(p)) {
    rect(0, 2, 512, 291, C)
    rect(0, 295, 512, 212, 0x735d4c)
    masonry(0, 9, 512, 291, 15, 8, true)
    wall(134, 355)
    script(65, 268, 29, 16)
    if (p === -767) {
      sign('MORA', 19, 93, 428, 129, 0x30608b)
      door(435, 155, 58, 0x825753)
    }
    if (p === -786) door(190, 141, 131, 0x73614b, 3)
  }
  if (p === -796 || p === -807) {
    const tint = p === -796 ? 0xe3ad67 : cream
    masonry(0, 420, 512, 92, 21, 6, true)
    for (let i = 0; i < 2; i++) {
      window(69 + 236 * i, 78, 132, 107, 4, true, tint)
      if (i === (p === -796 ? 1 : 0)) door(81 + 236 * i, 314, 83, p === -796 ? brown : 0x935733)
      else window(76 + 236 * i, 309, 125, 121, 4, true, iron)
    }
    rim(0, 241, 512, 11, tint, 0.198)
    rim(0, 22, 512, 13, tint, 0.172)
    for (let i = 0; i < 19; i++) {
      const x = 27 * i
      if ((p === -796 && x > 222) || (p === -807 && x < 241)) continue
      for (let k = 0; k < 4; k++)
        rect(
          x - (k % 2) * 10,
          442 + k * 19,
          25,
          16,
          [0x765b48, 0x635441, 0x70665c, 0x7e655f][Math.floor(rand() * 4)],
        )
    }
    if (p === -807) {
      door(5, 319, 62, 0x6e473e, 2, true)
      sign('SERVICIO AUTORIZADO', 1, 252, 146, 47, 0x486077, cream, 0.291)
    } else {
      door(410, 291, 77, 0x4e392d, 2, true)
      badge(399, 296, 19, blue)
      text('tigo', 399, 296, 32, 15, cream)
    }
  }
  if ([-816, -822, -830, -840, -849].includes(p)) {
    if (p === -840) {
      wall(3, 512)
      masonry(0, 0, 512, 512, 26, 14, true)
      for (let i = 0; i < 380; i++)
        rect(
          rand() * 512,
          rand() * 512,
          rand() * 39,
          rand() * 106,
          rand() > 0.5 ? '#74503560' : '#ede0bd42',
        )
    } else if (p === -849) {
      rect(0, 0, 512, 512, 0xddd9d0)
      rect(0, 419, 512, 93, 0x857363)
      masonry(0, 419, 512, 93, 21, 18)
      door(17, 246, 92, 0x625c63, 6)
      glass(131, 256, 74, 127, 4, 0x786f68, 0x778079)
      door(228, 237, 64, 0x88847d, 2, true)
      door(318, 105, 177, 0x79808a, 2)
      rect(314, 251, 186, 4, 0x515353)
      rim(300, 8, 12, 504, cream, 0.189)
      rim(0, 49, 291, 7, cream, 0.136)
      posters(300, 278, 3, 52, 6)
    } else {
      low(p === -816 ? 211 : 86, 164, p === -849 ? 0x667178 : 0x595747)
      for (let j = 0; j < 5; j++) rim(j * 107 + 20, 35, 29, 27, 0xa8866c, 0.217)
      if (p === -816) window(33, 154, 107, 135)
      else if (p === -830) window(420, 182, 57, 96)
    }
  }

  if (p === 928 || p === 941) {
    const mirror = p === 941
    const edge = mirror ? 329 : 7
    const center = mirror ? 5 : 350
    const middle = mirror ? 173 : 172
    rect(0, 389, 512, 123, 0x8a8f87)
    rim(0, 2, 512, 41, cream, 0.48)
    for (let j = 0; j < 3; j++) {
      const y = j * 115 + 44
      glass(edge, y, 165, 91, 5, 0xa4a8a7, 0x9aafb1, true)
      for (let i = 0; i < 10; i++) rect(edge + 5 + 16 * i, y + 5, 12, 83, '#fff7e561')
      rise(edge, y, 165, 92, 0x8a8f87, 0.32, false)
      rim(edge, y + 92, 165, 23, mirror ? 0xa6b09e : 0xc46656, 0.468)
      const small = j === 0
      glass(middle + 45, y + 13, 77, small ? 21 : 39, 2, 0xbfc4c8, 0x83929b)
      rim(middle + 40, y + (small ? 36 : 54), 88, 4, brown, 0.147)
      rect(center, y, 154, 101, 0xb6947a)
      glass(center + (mirror ? 22 : 88), y + 17, 61, 79, 2, 0x634430, 0x855942)
      wash(center, y, 153, 36, '#2c1c1695', '#25131000')
      rim(center, y + 102, 161, 14, C, 0.674)
    }
    for (const x of [edge, edge + 157]) rim(x, 0, 10, 387, mirror ? 0x909a80 : 0xce7762, 0.45)
    if (!mirror) {
      badge(259, 289, 22, blue)
      badge(259, 288, 17, cream)
      badge(259, 288, 13, 0x82a579)
      badge(259, 288, 8, blue)
      paper(62, 431, 16, 21, cream)
      paper(140, 449, 12, 18, cream)
      text('UNIDAD EDUCATIVA', 256, 328, 141, 12, red)
      text('MARIO FLORES', 256, 351, 137, 25, 0x20364a)
      door(10, 392, 154, 0x6c828c, 4)
      script(199, 459, 15, 16)
    } else {
      for (let i = 0; i < 17; i++) text('COL. MARIO FLORES'[i], 179, 55 + i * 19, 15, 14, 0x635446)
    }
    glass(224, 410, 191, 32, 6, iron, 0x505658, false, true)
  }
  if (p === 952 || p === 963 || p === 976) {
    rect(0, 0, 512, 512, 0xece8df)
    rect(0, 420, 512, 92, 0xa8a090)
    masonry(0, 412, 512, 100, 24, 20, true)
    wall(182, 225)
    rim(0, 59, 512, 8, C, 0.16)
    if (p === 952) door(76, 148, 183, 0x6f574d, 4)
    if (p === 976) {
      door(356, 192, 103, 0x7b4534, 3)
      paper(388, 227, 18, 28, cream)
      window(26, 226, 77, 102, 5, true, 0xb6a093)
      window(226, 226, 76, 102, 5, true, 0xb6a093)
      script(105, 293, 22, 18)
    } else script(158, 351, 20, 15)
  }
  if (p === 987 || p === 998) {
    rect(0, 82, 512, 90, 0xb9a27f)
    for (let i = 0; i < 3; i++) {
      window(37 + i * 157, 63, 102, 115, 3, true, C)
      if (p === 987 && i === 1) shop(196, 327, 120, 0x897866)
      else door(28 + i * 157, 306, 134, p === 987 ? 0x60554e : i === 0 ? 0xb5a78c : 0xb2645a, 2, true)
    }
    if (p === 987) {
      sign('SERVICIOS', 123, 198, 273, 79, 0x623947)
      text('internet', 249, 251, 113, 32, pale)
    } else rim(0, 258, 512, 21, 0xaa9c89, 0.659)
  }
  if (p === 1008 || p === 1017) {
    masonry(0, 0, 512, 512, 25, 14, true)
    if (p === 1008) {
      door(206, 213, 111, 0x7a3d4d)
      for (const x of [42, 374]) glass(x, 248, 112, 106, 3, 0x78394b, 0x68656d, true)
      sign('HUARI', 127, 49, 251, 106, cream, 0xac5842)
      for (let i = 0; i < 4; i++)
        paper(161, 252 + 31 * i, 26, 26, [0xe1ba58, cream, 0x6ab7cf, 0xe5ad8d][i])
      paper(316, 214, 21, 48, cream)
      script(336, 444, 14, 7)
    } else {
      door(31, 101, 229, brown, 3)
      rect(172, 228, 47, 279, 0x25211e)
      line(177, 396, 213, 289, 0xbca892, 8)
      window(322, 183, 134, 145)
    }
    rim(0, 14, 512, 14, C, 0.193)
  }
  if (p === -1036 || p === -1030) {
    rect(0, 0, 512, 512, 0xa98e7a)
    wall(0, 478)
    for (let k = 0; k < 3; k++) {
      window(12 + k * 165, 66, 133, 123, 3, true, 0x894e38)
      door(14 + k * 165, 318, 121, brown, 3)
    }
    rim(0, 233, 512, 9, cream, 0.17)
    if (p === -1036) sign('Sumac', 220, 231, 291, 89, 0xd4a662, 0x89452e)
  }
  if (p === 1037 || p === 1047) {
    const redWall = 0xab574b
    if (p === 1047) rect(376, 0, 136, 511, 0xe0bc9d)
    for (let j = 0; j < 3; j++) {
      let x = 12 + j * 169
      if (p === 1037 || j === 2) glass(x + 15, 62, 116, 129, 4, brown, 0x8a8578, true)
      door(x + 14, 311, 126, 0x633a33, 3, true)
    }
    if (p === 1037) {
      for (let x of [4, 215, 439]) rim(x, 0, 21, 295, redWall, 0.361)
      sign('HELADOS', 19, 215, 170, 61, cream, red)
      shop(346, 307, 128, 0x99ad75)
    } else {
      wall(7, 470, true)
      sign('STARD', 0, 184, 237, 119, 0x163859, 0x69be92, 0.361)
      text('Escuela de Conducción', 119, 205, 211, 19, cream, 'Georgia')
      sign('DANIEL', 333, 211, 177, 76, cream, red, 0.251)
      text('COMERCIAL FERRETERÍA', 423, 226, 165, 14, blue)
    }
  }
  if ([-912, -922, -933, -943, -955].includes(p)) {
    if (p === -943) {
      door(51, 162, 128, 0xb68c45)
      text('GARAJE', 351, 212, 179, 64, red)
      text('PÚBLICO', 351, 292, 189, 76, blue)
    }
    if (p === -955) {
      wall(3, 490)
      door(168, 152, 144, red, 2, true)
    }
    if (p === -922 || p === -933 || p === -912) {
      rect(0, 54, 512, 377, 0x345579)
      if (p === -922) {
        text('Víctor Hugo', 232, 137, 386, 119, cream, 'Georgia')
        text('GOBERNADOR', 268, 260, 452, 89, cream)
        text('2020', 376, 354, 165, 77, cream)
      } else if (p === -933) {
        text('PODER', 401, 139, 205, 62, cream)
        text('IP', 398, 261, 136, 109, cream)
        text('Rossío', 133, 161, 203, 85, cream, 'Georgia')
      } else {
        text('Somos', 278, 178, 298, 71, cream)
        text('MAS', 333, 287, 293, 161, cream)
      }
    }
    wall(26, 481, true)
    wall(55, 432)
  }
  if ([-966, -975, -985, -996, -1007, -1015].includes(p)) {
    rect(0, 213, 512, 288, 0xe4dfd4)
    if (p === -975 || p === -985) {
      text(p === -975 ? 'INCA-FS' : 'de NUEVOS', 245, 148, 422, 79, red)
      if (p === -985) text('usos para todos', 245, 193, 401, 35, red)
    }
    if (p === -966) {
      rect(0, 0, 238, 512, 0xd5ae67)
      text('GARAJE', 110, 211, 221, 78, brown)
    }
    wall(2, 496, true)
    wall(103, 409)
    script(177, 365, 23, 18)
  }
  if (p === -1046) {
    low(399, 212, brown)
    door(22, 224, 179, 0x72706a, 3, true)
    wall(35, 229)
  }
}

// Detail coordinates are metres. Each side of a corner is modelled from the
// surveyed end of the block so that the widths can vary independently.
export function leonDetail(id, { w, profile, box, quad }) {
  const [p, H, C] = sites[id]
  const W = w.width,
    S = W / 2,
    X = (t) => (0.5 - t) * W,
    Y = (t) => H - ((H - 0.12) * t) / 512
  function flag(x, y, z, colors) {
    box(x, y - 0.35, z, 0.036, 2.52, 0.036, iron)
    for (let j = 0; j < 3; j++) {
      const b = y + 0.72 - j * 0.282
      for (let k = 0; k < 5; k++) {
        const a = (t) => [x + 0.11 * Math.sin(t * 1.33), b - 0.065 * Math.sin(t * 1.13), z + 0.255 * t],
          r = a(k),
          s = a(k + 1)
        quad(r, s, [s[0], s[1] - 0.293, s[2]], [r[0], r[1] - 0.293, r[2]], colors[j])
      }
    }
  }
  function roof(a, b, d, color) {
    const c = (a + b) / 2,
      peak = H + (b - a) * 0.197
    quad([a, H - 0.02, 0.043], [c, peak, 0.043], [b, H - 0.02, 0.043], [a, H - 0.02, 0.043], C)
    box(c, H + 0.36, 0.058, 0.74, 0.63, 0.092, brown)
    box(c, H + 0.36, 0.11, 0.64, 0.53, 0.023, iron)
    for (let x of [a - 0.15, b + 0.15]) {
      quad([x, H + 0.04, 0.41], [c, peak + 0.127, 0.41], [c, peak + 0.127, -d], [x, H + 0.04, -d], color)
      quad(
        [x, H - 0.07, 0.42],
        [c, peak + 0.017, 0.42],
        [c, peak + 0.128, 0.42],
        [x, H + 0.04, 0.42],
        brown,
      )
      for (let j = 0; j < 16; j++) {
        let t = j / 16,
          u = x + t * (c - x),
          y = H + 0.055 + t * (peak - H + 0.09)
        quad(
          [u, y, 0.43],
          [u + 0.032, y + 0.034, 0.43],
          [u + 0.032, y + 0.034, -d],
          [u, y, -d],
          0x8e634f,
        )
        if (!(j % 2)) box(u, y - 0.196, 0.192, 0.107, 0.126, 0.406, brown)
      }
    }
  }
  function shed(x, y, width, color, d = 1.1) {
    box(x, y, 0.49 * d, width, 0.067, d, color, 0.198)
    box(x, y - 0.18, 0.956 * d, width, 0.151, 0.046, color)
    for (let s of [-1, 1])
      box(x + width * 0.448 * s, y - 0.31, d * 0.45, 0.035, 0.035, d * 0.93, iron, -0.43)
  }
  if (p === 684 || p === 678) {
    const left = p === 684 ? 1 : -1
    // The party wall rises behind both open levels.
    box(-left * (S - 0.135), H + 2.996, -3.597, 0.261, 6.02, 7.201, brick)
    for (let i = 0; i < 3; i++)
      box(-left * (S - 0.135), H + i * 3.03, -3.597, 0.284, 0.167, 7.26, 0x9f846c)
    // Glass bays alternate between the deep shop windows and the open floors
    // on the roof. The steel uprights continue up to the exposed roof beams.
    const bands = [
      [-0.326, 0.291],
      [0.023, 0.331],
      [0.342, 0.302],
    ]
    for (let [u, b] of bands) {
      const x = left * u * W,
        width = W * b
      for (let j = 0; j < 2; j++) {
        const y = H + 3.09 * j,
          depth = j === 1 ? 1.24 : 1.29
        box(x, y, -2.65, width + 0.07, 0.205, 5.3, 0x918475)
        box(x, y + 0.331, -4.49, width, 0.634, 0.22, brick)
        for (let s of [-1, 1]) {
          box(x + s * width * 0.386, y + 1.55, 0.711, 0.204, 3.11, 0.221, 0x83786a)
          box(x + s * width * 0.386, y + 1.55, -2.83, 0.204, 3.11, 0.221, 0x96836f)
        }
        box(x, y + 2.985, -1.46, width + 0.171, 0.17, 5.11, 0x9b805a)
        for (let k = -3; k <= 3; k++)
          box(x + k * width * 0.142, y + 2.84, -0.18, 0.064, 0.135, 2.81, 0x7e674d)
        for (let r = 0; r < 5; r++) {
          box(x, y + 0.17 + r * 0.163, depth, width * 0.799, 0.151, 0.181, r % 2 ? 0xb2755a : 0xac6b52)
          for (let sign of [-1, 1])
            box(
              x + sign * width * 0.384,
              y + 0.17 + r * 0.163,
              depth - 0.349,
              0.162,
              0.153,
              0.674,
              brick,
            )
        }
        box(x, y + 0.953, depth, width * 0.817, 0.086, 0.258, 0xbaa286)
      }
      for (let level of [5.62, 8, 9.73, H, H + 3.09, H + 6.18]) {
        if (u === 0.023 && level === 9.73) continue
        const upper = level > 10
        const d = upper ? 1.49 : 1.255
        box(x, level, 0.524, width * 0.856, 0.174, d + 0.173, 0xc9bc9e)
        for (let s of [-1, 1]) {
          box(x + s * width * 0.414, level, 0.602, width * 0.144, 0.169, 0.944, 0xb2a594)
          if (level === 9.73) box(x + s * width * 0.419, 8.94, 0.818, 0.109, 1.58, 0.103, cream)
        }
        if (level === 9.73 || level === 5.62 || level === 8) {
          for (let i = 0; i < 6; i++)
            box(x + (i - 2.5) * width * 0.145, level + 0.414, 1.017, 0.068, 0.821, 0.083, 0xbbb8aa)
          for (let i = 0; i < 2; i++)
            box(x, level + 0.35 + 0.39 * i, 1.025, width * 0.763, 0.042, 0.062, cream)
        }
      }
      if (u === 0.023) {
        const r = width * 0.328
        box(x, 10.32, 1.21, width * 0.814, 4.37, 0.084, 0x428291)
        for (let i = -2; i <= 2; i++)
          box(x + i * width * 0.15, 10.32, 1.267, 0.022, 4.38, 0.033, 0x95afb1)
        for (let i = 0; i < 4; i++) box(x, 8.63 + i * 1.036, 1.267, width * 0.82, 0.029, 0.031, 0x95afb1)
        for (const s of [-1, 1]) {
          box(x + s * r, 9.645, 1.35, 0.186, 3.196, 0.216, 0xd7cbb2)
          box(x + s * r, 11.22, 1.35, 0.28, 0.143, 0.289, cream)
          box(x + s * width * 0.441, 11.09, 1.24, 0.174, 6.22, 0.23, 0xd4c8b0)
        }
        const arc = (i, d, b) => [
          x + (r + d) * Math.cos((Math.PI * i) / 16),
          11.21 + (1.019 + d) * Math.sin((Math.PI * i) / 16),
          b,
        ]
        for (let i = 0; i < 16; i++) {
          quad(
            arc(i, -0.1, 1.467),
            arc(i, 0.1, 1.467),
            arc(i + 1, 0.1, 1.467),
            arc(i + 1, -0.1, 1.467),
            0xddd4bc,
          )
          quad(
            arc(i, -0.1, 1.467),
            arc(i + 1, -0.1, 1.467),
            arc(i + 1, -0.1, 1.272),
            arc(i, -0.1, 1.272),
            0x806f62,
          )
        }
      }
      for (let sign of [-1, 1]) {
        const a = x + sign * width * 0.393
        box(a, 4.12, 0.684, 0.174, 8.14, 0.225, 0x999282)
        box(a, 0.83, 0.696, 0.332, 1.47, 0.351, 0xe1dac9)
        box(a, 5.376, 0.695, 0.311, 0.28, 0.344, cream)
      }
      for (let j = 0; j < 7; j++) {
        const a = x + width * (j - 3) * 0.117
        box(a, 11.288, 1.098, width * 0.117, 2.709, 0.059, j % 2 ? 0x418392 : 0x4f8490)
        box(a - width * 0.058, 11.288, 1.156, 0.035, 2.709, 0.048, 0x7e9393)
      }
    }
    if (p === 684) {
      const t = X(0.147)
      for (let i = 0; i < 5; i++)
        box(t, 0.153 + i * 0.126, 0.53, 3.02 - i * 0.11, 0.146, 1.47 - i * 0.182, 0x928d83)
      for (let i = -7; i <= 7; i++) box(t + 0.128 * i, 2.163, 0.546, 0.035, 3.06, 0.06, 0xd1ad78)
      for (let y of [1.04, 3.3, 3.67]) box(t, y, 0.547, 2.053, 0.046, 0.086, 0xccaa71)
    }
  }
  if ([563, 569, 781, 775].includes(p)) {
    const base = p < 600 ? 5.91 : 3.6
    box(0, base, 0.42, W, 0.16, 0.951, 0xa6a198)
    for (let i = 0; i <= 3; i++) box((i - 1.5) * W * 0.318, base / 2, 0.11, 0.214, base, 0.289, 0xa08c7c)
    for (let i = 0; i < 6; i++) box((i - 2.5) * W * 0.163, H + 0.297, -0.06, 0.02, 0.824, 0.018, iron)
  }
  if (p === 605 || p === 617) {
    const x = p === 605 ? X(0.159) : X(0.083),
      b = W * (p === 605 ? 0.277 : 0.167)
    for (let j = 0; j < 10; j++) {
      const t = j / 10,
        s = t + 0.1,
        z = (t) => 0.683 + 0.451 * (1 - (2 * t - 1) ** 2),
        a = (t) => x + (t - 0.5) * b
      for (let k = 0; k < 8; k++) {
        const y = 3.74 + k * 1.172
        quad(
          [a(t), y, z(t)],
          [a(s), y, z(s)],
          [a(s), y + 1.175, z(s)],
          [a(t), y + 1.175, z(t)],
          (j + k) % 4 === 0 ? 0x335b70 : 0x36576a,
        )
        quad(
          [a(t), y, z(t) + 0.015],
          [a(s), y, z(s) + 0.015],
          [a(s), y + 0.023, z(s) + 0.015],
          [a(t), y + 0.023, z(t) + 0.015],
          0x83939a,
        )
      }
    }
    for (let t of [0, 0.2, 0.4, 0.6, 0.8, 1])
      box(x + (t - 0.5) * b, 8.45, 0.694 + 0.451 * (1 - (2 * t - 1) ** 2), 0.025, 9.41, 0.035, 0x89a2a5)
  }
  if (p === 637 || p === 644) {
    box(0, H + 0.214, 0.09, W, 0.13, 0.431, 0xd2a269)
    if (p === 637) {
      const x = X(0.27),
        b = W * 0.46
      box(x, H + 0.651, -1.07, b, 1.34, 2.9, pale)
      box(x, H + 0.636, 0.41, b * 0.76, 1.061, 0.077, 0x416270)
    }
  }
  if (p === 752) box(0, H + 0.073, 0.38, W + 0.062, 0.171, 1.489, cream, -0.12)
  if ([799, 853, 870, 886].includes(p))
    roof(
      X(p === 853 ? 0.736 : 1),
      X(p === 799 ? 0.342 : p === 870 ? 0.206 : 0),
      7.7,
      p === 870 ? 0x8e7d68 : 0x985c42,
    )
  if (p === 814) {
    box(X(0.392), H + 0.09, 0.13, W * 0.795, 0.113, 0.791, 0x75756e)
    for (let x of [X(0.215), X(0.555)]) box(x, 1.38, 0.346, 0.094, 2.578, 0.548, 0xb43438)
  }
  if (p === 828) {
    box(X(0.506), H * 0.688, 0.327, 0.355, 0.354, 0.126, 0xa95539)
    for (let a of [-0.069, 0.069]) box(X(0.5 + a), H * 0.731, 0.258, 0.124, 1.76, 0.213, 0x669880)
  }
  if (p === 928 || p === 941) {
    const a = X((p === 941 ? 83 : 427) / 512),
      b = W * 0.285
    for (let j = 0; j < 3; j++) {
      const y = Y(143 + 115 * j)
      for (let i = 0; i < 5; i++) box(a, y + 0.14 + i * 0.211, 0.624, b, 0.028, 0.042, 0x766959)
      for (let i of [-1, 0, 1]) box(a + i * b * 0.478, y + 0.492, 0.624, 0.038, 1.04, 0.041, 0x7f705a)
      const x = X((p === 941 ? 410 : 91) / 512)
      for (let i of [0, 1, 2]) box(x, y + 0.326 + i * 0.787, 0.395, W * 0.304, 0.04, 0.042, 0xc1b8a4)
    }
    if (p === 928) {
      for (let i = 0; i < 6; i++) box(X(0.069 + i * 0.15), 0.606, 1.109, 0.069, 1.01, 0.065, 0x7c878a)
      for (let i = 0; i < 2; i++)
        box(X(0.446), 0.849 + i * 0.212, 1.109, W * 0.763, 0.044, 0.048, 0x878c88)
    }
  }
  if (p === 952 || p === 963 || p === 976) {
    for (let k = 0; k < 6; k++) {
      if (p === 976 && k < 2) continue
      const a = (k - 2.5) * W * 0.166
      if (k % 2 === 0) {
        for (let j = 0; j < 8; j++)
          box(a - W * 0.08, 0.278 + 0.255 * j, 0.64, 0.314, 0.247, 0.328, j % 2 ? 0xaca69f : 0xb2aea6)
        box(a - W * 0.08, 2.241, 0.64, 0.38, 0.095, 0.38, 0xbdb6ac)
      }
      for (let j = 0; j < 4; j++) {
        const x = a + (j - 1.5) * W * 0.041
        box(x, 1.29, 0.6, 0.021, 1.64, 0.021, iron)
        box(x, 1.86, 0.58, 0.023, 0.147, 0.026, iron)
      }
      for (let j = 0; j < 6; j++) box(a, 0.323 + j * 0.244, 0.64, W * 0.16, 0.021, 0.021, 0x715d49)
      for (let j = 0; j < 3; j++)
        box(a, 0.205 + j * 0.166, 0.612, W * 0.165, 0.159, 0.24, j % 2 ? 0x928e8b : 0x998d85)
    }
  }
  if (p === 1037) flag(X(0.303), 5.43, 0.581, [0xba2131, 0xf0cd4a, 0x1e7c49])
  if (p === 998) shed(0, Y(255), W * 0.954, 0x8a8175, 0.75)
  if (p === 590) shed(X(0.271), 2.59, W * 0.317, 0xbc3529, 0.89)
  if (p === -710 || p === -722 || p === -734) {
    let t = 0
    for (const a of p === -734
      ? [0.213, 0.425, 0.617, 0.81]
      : p === -722
        ? [0.151, 0.643]
        : [0.17, 0.641]) {
      const x = X(a),
        k = t++,
        color = [0xb57f47, 0x964932, 0x754f33, 0x466268][k]
      shed(x, 2.276, 2.18, color, 1.257)
      box(x, 0.612, 0.638, 1.826, 0.826, 0.953, color)
      box(x, 1.015, 0.649, 1.96, 0.068, 1.061, 0x9d9188)
      for (let sign of [-1, 1]) {
        box(x + 0.864 * sign, 1.539, 0.948, 0.038, 1.33, 0.047, iron)
        box(x + 0.708 * sign, 0.31, 0.813, 0.216, 0.369, 0.091, 0x282324)
      }
      for (let i = 0; i < 4; i++) {
        box(x, 1.04 + 0.258 * i, 0.511, 1.849, 0.033, 0.651, 0x766041)
        for (let j = 0; j < 10; j++) {
          const size = 0.116 + 0.094 * Math.abs(Math.sin(i * 17 + j * 21 + k))
          box(
            x + 0.165 * (j - 4.5),
            1.058 + size / 2 + i * 0.258,
            0.782,
            0.136,
            size,
            0.121,
            [0xe5b540, 0xb83a31, cream, 0x317f73, 0x356897][(i * 3 + j * 7 + k) % 5],
          )
        }
      }
    }
  }
  if (p === -745 || p === -752) {
    const a = (p === -745 ? 1 : -1) * W * 0.283
    for (let i = 0; i < 29; i++) box(a + (i - 14) * 0.14, 1.522, 0.596, 0.025, 2.939, 0.033, 0x605859)
    for (let y of [0.27, 2.47, 2.919]) box(a, y, 0.596, 4.051, 0.044, 0.056, 0x6c6960)
    if (p === -745)
      for (let i = 0; i < 3; i++)
        flag(
          X(0.57 + i * 0.126),
          6.98,
          0.599,
          i === 1
            ? [0xb32223, 0xbb2323, 0xae2727]
            : i === 0
              ? [0xb12224, 0xe6ad35, 0x238a49]
              : [0x23477d, 0xb52731, 0x23477d],
        )
  }
  if ([-613, -624].includes(p)) {
    box(0, H + 0.104, 0.025, W, 0.103, 0.393, 0x806254)
    for (let i = 0; i < 53; i++)
      box(((i - 26) * W) / 53, H + 0.21, 0.03, 0.123, 0.116, 0.463, i % 3 ? 0x9a6144 : 0xa36b52)
  }
}
