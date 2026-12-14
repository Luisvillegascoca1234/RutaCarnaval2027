// Street studies keyed by route distance and the street-facing side of the
// parcel. Positions correspond to the panorama chainages in references.js.
// The imagery is used for visual comparison only. No panorama is drawn here.
export const additionalLots = [
  [0xbbb19e, 3.1, 'flat'], // 56–58 rail-yard mural variations
  [0xb1a893, 3.1, 'flat'],
  [0xb6ae98, 3.1, 'flat'],
  [0xceb3a1, 3.72, 'zinc'], // 59 tienda de barrio
  [0xb9765f, 13.33, 'flat'], // 60 brick and concrete
  [0xbdad91, 9.99, 'flat'], // 61 curved jade glazing
  [0xf0dab2, 15.81, 'flat'], // 62 green hotel
  [0xdabc8f, 5.53, 'flat'], // 63 pink arcades
  [0xb84840, 9.92, 'flat'], // 64 red office
  [0xcba980, 14.65, 'flat'], // 65 yellow hotel
  [0xbe302d, 3.89, 'zinc'], // 66 red wall
  [0xd5c7af, 3.61, 'zinc'], // 67 turning shop
  [0xe1d1ac, 6.54, 'zinc'], // 68 former residence
  [0xcf7663, 10.72, 'flat'], // 69 coral home
  [0x25427a, 4.21, 'flat'], // 70 blue telecommunications door
  [0xe1cd92, 12.16, 'flat'], // 71 tall amber windows
  [0xe7e2d9, 6.2, 'flat'], // 72 warehouse
  [0xb57569, 12.14, 'flat'], // 73 opposing balconies
  [0xb65136, 5.31, 'flat'], // 74 car shop
  [0xd7ae6d, 4.81, 'flat'], // 75 ornamented lintels
  [0xece3d3, 3.45, 'zinc'], // 76 gabled house
  [0xe8e3d1, 6.64, 'tile'], // 77 tiled corner
  [0xf6e6d2, 13.29, 'flat'], // 78 school
  [0xcdb9a3, 4.41, 'flat'], // 79 weathered wall lettering
  [0xbbab91, 6.43, 'zinc'], // 80 shops
  [0xe1dbcd, 17.32, 'flat'], // 81 red striped hotel
  [0xcd776d, 10.9, 'flat'], // 82 four arches
  [0xb4c4b2, 6.32, 'flat'], // 83 market entrance
  [0xb6afa5, 6.67, 'zinc'], // 84 old rail sheds
  [0xa3a19a, 13.97, 'flat'], // 85 unfinished office
  [0xbfaca0, 13.21, 'flat'], // 86 Galería
  [0xd38d69, 6.93, 'flat'], // 87 market
  [0xcac5b6, 3.88, 'flat'], // 88 cement mural
  [0xa49d92, 6.67, 'zinc'], // 89 rail sheds with garage doors
  [0xd0b999, 13.87, 'flat'], // 90 uninterrupted masonry window rows
  [0xe5e4d5, 8.98, 'flat'], // 91 side of the painted corner
  [0xbc3c32, 3.89, 'zinc'], // 92 side of the red store
  [0xb5ada3, 6.67, 'zinc'], // 93 partially closed windows
  [0xbdafa0, 4.41, 'flat'], // 94 stripped paint and brick repairs
  [0xc18f6d, 3.74, 'zinc'], // 95 ochre plaster
  [0xa4b2a9, 6.32, 'flat'], // 96 shutters at the market entrance
  [0xb66e54, 6.27, 'zinc'], // 97 adjoining market store
  [0xddd4bf, 4.18, 'zinc'], // 98 plastered service door
  [0xe4d9c4, 6.54, 'zinc'], // 99 barred windows
]

export function streetIdentities(m, left, long, dist) {
  if (dist > 35) return
  if (long) {
    if (left) {
      if (m > 99 && m < 141 && Math.abs(m - 129) > 4) return 90
      if (m > 363 && m < 379) return 98
      if (m > 382 && m < 403) return 91
      if (m > 525 && m < 537) return 92
      if (m > 640 && m < 648) return 55
      if (m > 737 && m < 746) return 77
      if (m > 847 && m < 861) return 29
      if (m > 996 && m < 1003) return 99
      if (m > 1196 && m < 1208) return 96
      if (m > 1327 && m < 1339) return 50
      if (m > 1340 && m < 1354) return 47
      if (m > 1416 && m < 1425) return 97
      if (m > 1469 && m < 1480) return 98
    } else {
      if (m > 486 && m < 493) return 95
      if (m > 499 && m < 514) return 98
      if (m > 610 && m < 630) return m < 618 ? 94 : 16
      if (m > 650 && m < 660) return 98
      if (m > 780 && m < 792) return 95
      if (m > 815 && m < 820) return 98
      if (m > 837 && m < 846) return 94
      if (m > 880 && m < 898) return 99
      if (m > 905 && m < 924) return m < 916 ? 88 : 79
      if (m > 942 && m < 950) return 94
      if (m > 1000 && m < 1012) return 94
      if (m > 1013 && m < 1022) return 43
      if (m > 1048 && m < 1056) return 99
      if (m > 1238 && m < 1470 && Math.floor(m / 24) % 2 === 0) return 93
    }
  }
  // Av. Héroes del Chaco, checked at 77 / 88 / 110 / 133 / 145 m.
  if (!left && long && m > 76 && m < 157)
    return m < 84
      ? 56
      : m < 98
        ? 57
        : m < 110
          ? 58
          : m < 122
            ? 25
            : m < 134
              ? 57
              : m < 146
                ? 56
                : 58
  // The two shops and the return opposite Plazuela Jacha Flores, 222 / 255 m.
  if (left && m >= 239 && m < 261) return m < 247 ? 59 : 60
  if (!left && m > 246 && m < 286) return m < 258 ? 61 : m < 267 ? 68 : m < 277 ? 70 : 88
  // 406 / 427 / 454 / 460 / 492 / 523 m: arcade, two hotels, worksite,
  // red commercial building and the approach to the school.
  if (left && m > 385 && m < 450 && !long && dist > 24) return 52
  if (left && m > 402 && m < 416) return 91
  if (left && m > 435 && m < 486) return m < 447 ? 62 : m < 474 ? 63 : 67
  if (!left && m > 443 && m < 507)
    return m < 454 ? 64 : m < 465 ? 60 : m < 476 ? 65 : m < 486 ? 14 : m < 495 ? 41 : 52
  if (left && m > 486 && m < 553)
    return m < 501 ? 52 : m < 514 ? 15 : m < 528 ? 32 : m < 546 ? 66 : 52
  if (!left && m > 543 && m < 556) return 17
  // León towards 1º de Noviembre. Views 558 / 596 / 630 m.
  if (left && m > 560 && m < 677) {
    if (!long) return m < 600 ? 60 : 52
    if (m < 577) return 67
    if (m < 587) return 66
    if (m < 594) return 70
    if (m < 605) return 27
    if (m < 611) return 45
    if (m < 625) return 72
    if (m < 634) return 55
    if (m < 642) return 54
    if (m < 660) return 71
  }
  if (!left && m > 560 && m < 655) {
    if (m < 580) return 68
    if (m < 589) return 69
    if (m < 598) return 23
    if (m < 611) return 70
    if (m < 633) return 88
    if (m < 641) return 65
    return 15
  }
  // Coliseo and the approach to the bridge. Checked 705, 758, 802, 824,
  // 853, 858 and 899 m. The shed occupies several bays facing the road.
  if (left && m > 699 && m < 743) return m < 715 ? 72 : m < 725 ? 3 : 50
  if (!left && m > 747 && m < 784) return dist < 24 ? (m < 770 ? 73 : 41) : 23
  if (m > 778 && m < 900 && dist < 28) {
    if (left) {
      if (!long) return m < 800 ? 66 : m < 840 ? 23 : 52
      if (m < 792) return 66
      if (m < 809) return 77
      if (m < 822) return 23
      if (m < 840) return 29
      if (m < 879) return 76
      return 52
    }
    if (m < 798) return 41
    if (m < 810) return 74
    if (m < 834) return 75
    if (m < 855) return 88
    if (m < 867) return 42
    return 68
  }
  // Montesinos to Avenida del Ejército, views 899 / 936 / 975 / 1010 / 1050.
  if (left && m > 900 && m < 986 && dist < 25)
    return m < 922 ? 23 : m < 938 ? 78 : m < 951 ? 15 : m < 960 ? 52 : m < 970 ? 80 : 68
  if (!left && m > 902 && m < 1065 && dist < 24) {
    if (m < 928) return 79
    if (m < 946) return 88
    if (m < 959) return 41
    if (m < 995) return 43
    if (m < 1024) return 79
    if (m < 1040) return 68
    return m < 1052 ? 80 : 23
  }
  if (left && m > 986 && m < 1065 && dist < 25) {
    if (m < 997) return 80
    if (m < 1013) return 17
    if (m < 1027) return 29
    if (m < 1043) return 68
    if (m < 1052) return 81
    return 23
  }
  if (!left && m > 1065 && m < 1078) return 82
  // Av. Ejército, Ayacucho and the market, views 1133 / 1188 / 1227 /
  // 1241 / 1274 / 1337 / 1375 / 1409 / 1442 m.
  if (left && m > 1125 && m < 1160) return m < 1140 ? 72 : m < 1152 ? 54 : 60
  if (!left && m > 1121 && m < 1156) return m < 1130 ? 72 : m < 1141 ? 80 : 17
  if (left && m > 1194 && m < 1230) return m < 1217 ? 83 : 17
  if (!left && m > 1228 && m < 1480 && long && dist < 18) {
    if (m < 1244 || m > 1452) return 89
    if (m < 1373) return m > 1301 && m < 1320 ? 89 : 84
    if (m < 1430) return 42
    return 84
  }
  if (left && m > 1320 && m < 1456) {
    if (!long) return m < 1340 ? 55 : 50
    if (m < 1341) return 48
    if (m < 1356) return 50
    if (m < 1373) return 85
    if (m < 1387) return 51
    if (m < 1397) return 54
    if (m < 1410) return 86
    if (m < 1420) return 47
    if (m < 1432) return 53
    if (m < 1441) return 87
    if (m < 1449) return 52
    return 41
  }
}

const snow = 0xefe6d0,
  iron = 0x403839,
  blue = 0x31506b,
  red = 0xa6352b,
  glassTint = 0x45717a
export function illustrate(
  id,
  {
    c,
    rand,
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
    shadow,
  },
) {
  if (id === 90 || id === 91) {
    const n = id === 90 ? 4 : 3
    if (id === 90) masonry(0, 0, 512, 512, 17, 5, true)
    else {
      line(0, 209, 512, 178, 0x306ba0, 42)
      rect(0, 463, 512, 49, blue)
    }
    for (let y = 0; y < n; y++)
      for (let k = 0; k < 4; k++) {
        if (y === 2 && id === 91) break
        const a = 22 + 127 * k,
          b = ((y + 0.291) * 512) / n
        glass(a, b, 79, 221 / n, 3, 0x733f2e, 0x6c6562, false, true)
        rise(a - 4, b + 222 / n, 87, 4, 0xb89f84, 0.08)
      }
    if (id === 91) door(144, 359, 225, 0x6d5441, 5, true)
    rise(0, 0, 512, 8, snow, 0.19)
  }
  if (id === 92 || id === 94 || id === 95 || id === 98) {
    masonry(0, 0, 512, 512, 19, 17, true)
    if (id === 92) {
      line(0, 185, 512, 203, snow, 8)
      glass(56, 222, 131, 128, 4, iron, blue, true, true)
      door(319, 218, 68, 0x835448)
    } else {
      for (let j = 0; j < 748; j++)
        rect(rand() * 512, rand() * 289 + 223, rand() * 9, rand() * 14, '#683b273a')
      if (id === 94) script(23, 187, 89, 11)
      if (id === 98) door(186, 159, 93, 0x746450, 4, true)
      if (id === 95) glass(25, 194, 82, 88, 3, iron, blue, true, true)
    }
    rise(0, 0, 512, 17, 0xbfae98, 0.215)
  }
  if (id === 93) {
    rect(0, 356, 512, 156, 0x8e857e)
    glass(17, 174, 224, 162, 9, 0x4e4643, 0x655952, false, true)
    masonry(261, 156, 216, 185, 16, 11, true)
    for (const x of [0, 492]) rise(x, 0, 19, 512, 0x83796b, 0.259)
    rise(0, 0, 512, 16, 0xc4baa9, 0.391)
  }
  if ([96, 97, 99].includes(id)) {
    for (let i = 0; i < 2; i++) window(38 + i * 245, 51, 166, 83, 4, id !== 96, snow)
    for (let i = 0; i < 3; i++) door(25 + i * 164, 271, 122, id === 97 ? red : 0x847568, 3, true)
    rise(0, 231, 512, 31, id === 96 ? 0x7f9886 : 0xa68c69, 0.651)
    rise(0, 0, 512, 16, 0xd3cabd, 0.4)
  }
  function arch(x, y, w, height, frame) {
    shadow(x, y, w, height, 0.12)
    glass(x, y + w * 0.46, w, height - w * 0.46, 4, iron, glassTint, true, true)
    for (const [dy, color, r] of [
      [0, frame, w * 0.62],
      [3, iron, w * 0.5],
    ]) {
      c.beginPath()
      c.ellipse(x + w / 2, y + w * 0.5 + dy, r, r * 0.879, 0, Math.PI, 2 * Math.PI)
      c.fillStyle = '#' + color.toString(16)
      c.fill()
    }
    for (let j = -2; j <= 2; j++)
      line(
        x + w / 2,
        y + w * 0.52,
        x + w * (0.5 + 0.18 * j),
        y + w * (0.06 + 0.053 * j * j),
        frame,
        2,
      )
    for (const a of [x - w * 0.118, x + w])
      rise(a, y + w * 0.5, w * 0.118, height - w * 0.5, frame, 0.143)
  }
  if (id <= 58) {
    const bg = [0x708685, 0xcba778, 0x598488][id - 56]
    rect(6, 56, 500, 404, bg)
    masonry(0, 0, 512, 512, 19, 15, true)
    for (let i = 0; i < 15; i++) {
      c.beginPath()
      const x = 90 + rand() * 320,
        y = 167 + rand() * 127
      c.moveTo(x - 110, y + 72)
      c.bezierCurveTo(x, y + rand() * 185, x + 17, y - 185, x + 129, y + 46)
      c.lineWidth = rand() * 37 + 7
      c.strokeStyle = ['#d2ba8e', '#6a8777', '#9c533b', '#333843', '#394e65'][i % 5]
      c.stroke()
    }
    // Outlined interlocking shapes, overspray and drips over painted brick.
    c.save()
    c.beginPath()
    c.rect(4, 52, 504, 405)
    c.clip()
    const paint = [
      ['#9cbac0', '#bd8782', '#b9ad96'],
      ['#b8b08a', '#719897', '#d59779'],
      ['#a67c86', '#d8c6af', '#b6929a'],
    ][id - 56]
    for (let k = 0; k < 9; k++) {
      c.save()
      c.translate(20 + k * 58, 180 + rand() * 106)
      c.rotate(rand() * 0.32 - 0.16)
      c.beginPath()
      c.moveTo(-60, 93)
      c.bezierCurveTo(-45, -4, -62, -180, 10, -110)
      c.lineTo(51, -168)
      c.lineTo(46, -24)
      c.lineTo(77, -8)
      c.lineTo(37, 21)
      c.quadraticCurveTo(30, 179, -2, 103)
      c.lineTo(-26, 55)
      c.lineTo(-71, 123)
      c.closePath()
      c.lineJoin = 'round'
      for (const [w, col] of [
        [12, '#e6c18b99'],
        [8, '#283542'],
        [4, '#353337'],
      ]) {
        c.strokeStyle = col
        c.lineWidth = w
        c.stroke()
      }
      c.fillStyle = paint[k % 3] + 'c8'
      c.fill()
      line(-44, -40, -30, -69, '#ecdbca', 3)
      line(-7, 38, 23, -38, '#324553', 5)
      line(23, -38, 21, 14, '#324553', 4)
      for (let j = 0; j < 4; j++) rect(-22 + j * 11, 38, 1.3, rand() * 112, '#34343680')
      c.restore()
    }
    masonry(0, 0, 512, 512, 15, 14, true)
    c.restore()
    const title = ['', 'ORURO', ''][id - 56]
    text(title, 257, 298, 396, 127, 0x343541)
    text(title, 252, 290, 396, 127, 0xe4bf69)
    for (const x of [0, 497]) rise(x, 9, 15, 503, 0xb9aa90, 0.159)
    rise(0, 3, 512, 22, 0xdcd0bd, 0.202)
  }
  if (id === 59) {
    masonry(0, 0, 512, 512, 21, 13, true)
    shop(61, 141, 192, red)
    door(305, 126, 164, 0x675248, 3, true)
    sign('Tienda de Barrio', 25, 43, 269, 59, 0xb44931)
  }
  if (id === 60 || id === 85) {
    const brick = id === 60
    masonry(0, 0, 512, 512, 12, 5, true)
    for (let i = 0; i < 3; i++) {
      const y = 10 + 123 * i
      glass(12, y + 11, 203, 78, 5, iron, brick ? 0x7e7676 : 0x645c56, true)
      if (!brick || i === 2) glass(280, y + 11, 207, 78, 5, iron, 0x536f77, true)
      else rect(271, y + 11, 224, 84, 0x352d28)
      rise(0, y + 106, 512, 11, 0xb6a797, 0.18)
    }
    if (!brick) {
      rise(152, 19, 209, 368, 0x7f8886, 0.393)
      glass(159, 32, 195, 348, 4, 0xa9aba6, 0x607881)
      for (let i = 0; i < 8; i++) rect(159, 32 + i * 43, 195, 3, 0xadb6b6)
    }
    for (const a of [0, 238, 493]) rise(a, 0, 17, 510, 0xbeab95, 0.16)
    door(35, 405, 144, 0x725543, 3, true)
    shop(291, 403, 166, 0x8d4132)
    if (brick) sign('RESTAURANTE', 259, 365, 243, 32, red)
  }
  if ([61, 62, 64, 65, 71, 73, 81].includes(id)) {
    const N = [0, 61, 64].includes(id) ? 2 : id === 62 || id === 65 || id === 81 ? 4 : 3
    const colors = {
      61: 0x5caca1,
      62: 0x3a7c58,
      64: 0xb73536,
      65: 0xd4aa56,
      71: 0xd6a752,
      73: 0xc07963,
      81: red,
    }
    const band = colors[id],
      dy = 365 / N
    for (let row = 0; row < N; row++) {
      const y = 23 + row * dy
      glass(9, y, 493, dy * 0.675, id === 81 ? 6 : 10, iron, id === 61 ? 0x1d6e72 : blue, id !== 61)
      rise(0, y + dy * 0.676, 512, dy * 0.31, band, 0.323)
      rise(0, y + dy * 0.898, 512, 7, snow, 0.431)
      if (id === 73) rise(291, y - 7, 42, dy, snow, 0.481)
    }
    if (id === 71) {
      for (const x of [17, 316]) {
        rise(x, 17, 174, 378, snow, 0.438)
        glass(x + 11, 31, 151, 341, 3, 0x294951, 0x216175)
        for (let j = 1; j < 4; j++) rect(x + 11, 27 + j * 87, 151, 3, 0x284d59)
      }
    }
    if (id === 62 || id === 65) rise(226, 0, 36, 394, snow, 0.413)
    if (id === 81) {
      for (let j = 0; j < 3; j++) rise(0, 99 + j * 91, 512, 14, red, 0.496)
      text('HOTEL', 261, 365, 193, 22, snow)
    }
    rise(0, 0, 512, 19, band, 0.45)
    for (const x of [8, 485]) rise(x, 0, 17, 512, id === 64 ? red : snow, 0.427)
    door(45, 409, 106, 0x59433b, 3, true)
    if (id === 73 || id === 64) shop(202, 397, 207, band)
    else glass(192, 409, 263, 96, 5, iron, blue, false, true)
    if (id === 64) sign('COMERCIAL', 182, 353, 297, 36, blue, snow, 0.532)
  }
  if (id === 63) {
    rect(0, 404, 512, 108, 0xc3897b)
    for (const a of [24, 119, 302, 396]) arch(a, 187, 76, 214, 0xcf8878)
    door(215, 242, 61, red)
    rise(0, 121, 512, 12, 0xe4c397, 0.25)
    rise(0, 4, 512, 12, 0xdeba8a, 0.192)
  }
  if (id === 66) {
    rect(0, 362, 512, 150, 0xb62e2f)
    for (const x of [18, 367]) window(x, 240, 102, 94, 3, true, red)
    door(229, 214, 68, 0x852826)
    text('Coca-Cola', 258, 128, 336, 92, snow, 'Georgia')
    line(0, 188, 512, 187, snow, 5)
    rise(0, 0, 512, 19, 0xbcb6a0, 0.251)
  }
  if (id === 67 || id === 74 || id === 80 || id === 87) {
    const two = id === 80 || id === 87
    masonry(0, 0, 512, 512, 19, 10, true)
    if (two) {
      for (const a of [33, 289]) window(a, 24, 178, 145, 5, true, snow)
      rise(0, 188, 512, 19, 0xc7a884, 0.28)
    }
    const y = two ? 277 : 166
    shop(41, y, 132, 0x877364)
    door(251, y, 218, id === 74 ? 0x92332a : 0x706459, 3, true)
    const label = { 67: 'TORNERÍA', 74: 'SERVICIO AUTOMOTRIZ', 80: 'PARQUEO', 87: 'COMERCIAL' }
    sign(
      label[id],
      21,
      y - 82,
      466,
      61,
      two ? 0x8c7a56 : id === 67 ? snow : blue,
      id === 67 ? iron : snow,
    )
    rise(0, 0, 512, 11, snow, 0.35)
  }
  if ([68, 69, 77, 83].includes(id)) {
    const n = id === 69 ? 2 : 1
    for (let y = 0; y < n; y++) {
      for (const a of [27, 192, 357])
        window(a, 55 + y * 160, 121, n === 2 ? 98 : 141, 4, true, id === 77 ? 0x397560 : 0x987a59)
      if (id === 69) rise(0, y * 160 + 153, 512, 13, 0x925843, 0.28)
    }
    rect(0, 429, 512, 83, id === 77 ? 0x215647 : 0x806852)
    for (let j = 0; j < 3; j++)
      door(17 + j * 168, n === 2 ? 362 : 284, 129, id === 77 ? 0x42765d : 0x716251, 4, j !== 1)
    rise(0, 0, 512, 12, snow, 0.491)
    if (id === 83) rise(0, 227, 512, 33, 0x7f9886, 0.73)
  }
  if (id === 70 || id === 88 || id === 79) {
    masonry(0, 0, 512, 512, 21, 16, true)
    if (id === 70) {
      door(192, 88, 298, 0x1b376d, 6)
      text('tigo', 339, 275, 198, 90, snow)
      text('tigo', 97, 287, 120, 59, snow)
    } else {
      if (id === 79) {
        rect(0, 281, 512, 231, 0xe5ded3)
        text('Mamita', 267, 187, 421, 113, 0x9d3f35, 'Georgia')
        text('Adorada', 266, 277, 413, 78, 0xa34836, 'Georgia')
      } else {
        rect(6, 110, 407, 278, 0x48677c)
        text('Rossio', 188, 208, 238, 86, snow)
        script(7, 284, 118, 8)
      }
      for (let i = 0; i < 280; i++)
        rect(rand() * 512, rand() * 432, rand() * 24, rand() * 10, '#dbc8ac3d')
    }
    rise(0, 0, 512, 16, 0xd5c6b3, 0.202)
  }
  if (id === 72 || id === 84 || id === 89) {
    const h = id === 72 ? 243 : 356
    rect(0, h, 512, 512 - h, 0x8e857e)
    if (id === 72) {
      for (let i = 0; i < 3; i++) glass(39 + 164 * i, 119, 112, 70, 4, iron, 0x634f4c, false, true)
      door(29, 305, 161, 0x825445, 3, true)
      door(241, 251, 247, 0x8b837c, 4)
      sign('AGENCIA', 23, 231, 179, 63, 0xc97352)
    } else {
      if (id === 89) door(92, 96, 336, 0x736b5d, 6)
      else for (const x of [17, 271]) glass(x, 174, 224, 162, 9, 0x4e4643, 0x655952, false, true)
      for (const x of [0, 492]) rise(x, 0, 19, 512, 0x83796b, 0.259)
    }
    rise(0, 0, 512, 16, 0xc4baa9, 0.391)
  }
  if (id === 75 || id === 76) {
    const ornament = id === 75
    rect(0, 424, 512, 88, 0x9c7154)
    door(93, 178, 74, 0x653826)
    for (const x of [229, 381]) window(x, 195, 83, 126, 3, true, 0x83503e)
    if (ornament) {
      for (const x of [81, 218, 368]) {
        rise(x, 137, 111, 32, 0x885640, 0.168)
        rise(x + 12, 39, 87, 39, 0x94604a, 0.096)
      }
    }
    rise(0, 8, 512, 12, 0xb29572, 0.255)
  }
  if (id === 78) {
    rect(4, 387, 502, 123, 0xa9abab)
    for (let j = 0; j < 3; j++) {
      window(28, 26 + j * 118, 159, 88, 4, false, snow)
      rise(9, 74 + j * 118, 208, 51, 0xdaa697, 0.636)
      for (let i = 0; i < 7; i++)
        line(9, 78 + i * 7 + j * 118, 217, 78 + i * 7 + j * 118, iron, 1.4)
      window(282, 39 + j * 118, 143, 53, 3, false, snow)
    }
    glass(431, 22, 74, 379, 3, snow, 0x749390)
    ;[...'SAN JOSE'].forEach((a, i) => text(a, 246, 127 + 21 * i, 22, 20, iron))
    for (let j = 0; j < 4; j++) glass(51 + j * 121, 422, 70, 33, 3, iron, blue, false, true)
  }
  if (id === 82 || id === 86) {
    const gallery = id === 86
    for (let j = 0; j < 4; j++) {
      const x = 18 + j * 124
      if (gallery) window(x, 42, 87, 124, 4, false, snow)
      else arch(x, 67, 86, 143, 0xab5650)
      glass(x, 231, 94, 107, 4, iron, blue, true)
      shop(x, 392, 95, red)
    }
    rise(0, 344, 512, 33, gallery ? snow : 0x9b5447, 0.684)
    if (gallery) {
      rise(301, 17, 124, 345, 0x405059, 0.723)
      glass(309, 25, 108, 321, 4, 0x897969, blue)
      sign('GALERÍA', 34, 346, 198, 29, iron, snow, 0.781)
    }
  }
}
export function ornaments(id, { w, profile: { h }, box, quad }) {
  const W = w.width,
    S = W / 2,
    x = S * 0.943
  if (id >= 56 && id <= 58) {
    box(0, h, -0.13, w.width, 0.132, 0.545, 0xbaa98b)
    for (let j = 0; j < 4; j++)
      box(w.width * (j / 4 - 0.493), h * 0.5, 0.126, 0.126, h, 0.21, 0xa99c89)
    return
  }
  if ([62, 64, 65, 69, 74, 78, 80, 81, 86].includes(id)) {
    box(x, h / 2, 0.536, 0.082, h - 0.15, 0.091, 0x716d61)
    for (let y = 0.571; y < h; y += 2.436) box(x, y, 0.513, 0.174, 0.075, 0.126, 0x514338)
    box(x * 0.91, 1.463, 0.126, 0.268, 0.446, 0.193, 0x75766f)
    box(x * 0.91, 1.573, 0.232, 0.191, 0.162, 0.049, iron)
  }
  if (id === 63 || id === 76 || id === 84 || id === 89) {
    const peak = id === 63 ? 2.85 : id === 76 ? 2.39 : 1.44
    const color = id === 76 ? 0xe3d6c5 : id === 63 ? 0xd0ad88 : 0xa0988c
    for (const s of [-1, 1]) {
      const a = [s * S, h, 0.164],
        b = [0, h + peak, 0.164],
        c = [0, h, 0.164]
      quad(a, b, c, c, color)
      quad(
        [s * S, h, 0.243],
        [0, h + peak, 0.243],
        [0, h + peak + 0.142, 0.243],
        [s * S, h + 0.142, 0.243],
        0x615649,
      )
      quad(
        [s * S, h, 0.243],
        [0, h + peak, 0.243],
        [0, h + peak, -3.3],
        [s * S, h, -3.3],
        id === 76 ? 0x7a6b59 : 0x9f9386,
      )
    }
    if (id === 76) {
      box(0, h + 0.756, 0.203, 0.633, 0.827, 0.114, 0x947558)
      box(0, h + 0.756, 0.286, 0.54, 0.729, 0.074, 0x503c31)
    }
  }
  if (id === 78) {
    for (let j = 0; j < 3; j++) {
      const y = h - ((h - 0.12) * (124 + j * 118)) / 512
      box(W * 0.28, y, 0.501, W * 0.422, 0.122, 0.969, 0xbc9a89)
      for (let k = 0; k < 5; k++)
        box(W * 0.28, y + 0.34 + 0.136 * k, 0.903, W * 0.407, 0.029, 0.029, iron)
      for (let k = 0; k < 7; k++)
        box(W * (0.081 + 0.067 * k), y + 0.451, 0.903, 0.029, 0.926, 0.029, iron)
    }
  }
  if (id === 71) {
    for (const a of [-0.301, 0.286])
      for (let i = 0; i < 4; i++)
        box(W * (a + (i - 1.5) * 0.094), h * 0.589, 0.484, 0.033, h * 0.67, 0.041, 0x83867d)
  }
  if (id === 64) {
    box(-x * 0.85, h + 1.172, -0.224, 0.041, 2.494, 0.049, iron)
    for (let j = 0; j < 6; j++) {
      const p = (t, k) => [
        -x * 0.85 + t * 1.716,
        h + 2.32 - 0.378 * k - 0.17 * t,
        -0.224 + 0.146 * Math.sin(6 * t),
      ]
      for (let k = 0; k < 3; k++)
        quad(
          p(j / 6, k),
          p((j + 1) / 6, k),
          p((j + 1) / 6, k + 1),
          p(j / 6, k + 1),
          [0xb43232, 0xd9ac30, 0x277a4d][k],
        )
    }
  }
  if (id === 73) {
    for (let j = 0; j < 3; j++) {
      const y = h - (j + 1) * h * 0.242
      box(-W * 0.261, y, 0.423, W * 0.35, 0.176, 0.96, snow)
      for (let i = 0; i < 4; i++)
        box(-W * 0.261, y + 0.224 + i * 0.233, 0.891, W * 0.35, 0.052, 0.038, 0x4a382a)
      for (let i = -3; i <= 3; i++)
        box(W * (-0.261 + 0.054 * i), y + 0.494, 0.891, 0.037, 0.971, 0.038, 0x55382a)
    }
  }
}
