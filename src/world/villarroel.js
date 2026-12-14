// East pavement of Héroes del Chaco, from the tiled corner to Villarroel.
// Each atlas entry shares its projected details with norteSkins.
export const villarroelLots = [
  [0xe6e1d4, 8.89, 'flat'], // cross street
  [0xe6e1d4, 8.89, 'flat'], // villa
  [0xc4d2ba, 15.41, 'flat'], // mint apartment building
  [0xe1d6c2, 14.38, 'flat'], // mirrored blue windows
  [0xb6a58b, 3.82, 'flat'], // former entrance
  [0xc6b399, 17.16, 'flat'], // mill
  [0xbda990, 6.94, 'flat'], // wooden service door
  [0xcaba9e, 6.77, 'flat'], // warehouse
  [0xcaba9e, 6.77, 'flat'],
  [0xb8a58b, 6.77, 'flat'], // Villarroel return
]

export function villarroelAt(m, facing, dist) {
  if (!facing && m > 167 && m < 169 && dist > 21 && dist < 29) return 7
  if (m < 54 || m > 169 || dist > 15) return
  if (!facing) return m < 59 ? 0 : m > 165 ? 9 : undefined
  if (dist > 9) return
  return m < 68
    ? 1
    : m < 79
      ? 2
      : m < 91
        ? 3
        : m < 102
          ? 4
          : m < 135
            ? 5
            : m < 146
              ? 6
              : m < 157
                ? 7
                : 8
}

export function villarroelPaint(id, tools) {
  const { rect, glass, rand, line, wash, rise, shadow, door, script, masonry, text, c } = tools
  const pale = 0xece6d7,
    sepia = 0x67442e,
    ivory = 0xece9df
  rect(0, 0, 512, 512, villarroelLots[id][0])
  if (id < 2) {
    // The villa wraps around two streets. Match sill and roof levels on each.
    const casement = (x, y, w, h, count = 3) => {
      shadow(x - 4, y - 6, w + 8, h + 14, 0.1)
      rect(x - 4, y - 5, w + 8, h + 8, 0xa3947a)
      glass(x, y, w, h, count, 0x372727, 0x607377, false, false)
      for (let j = 0; j < count; j++) {
        const a = x + (j * w) / count,
          t = w / count
        rect(a + 1, y + 3, t - 2, h * 0.283, '#dfdcbc38')
        rect(a + 4, y + h * 0.397, t * 0.275, h * 0.577, '#b7ae916b')
        rect(a + 1, y, 2.39, h, 0x302624)
      }
      for (const k of [0.296, 0.391, 0.743]) rect(x, y + k * h, w, 2.69, 0x392c28)
      rise(x - 6, y + h + 3, w + 12, 4, sepia, 0.125)
      rise(x - 4, y - 5, w + 8, 3, 0x917257, 0.115)
    }
    rect(0, 433, 512, 79, 0xc4a266)
    rect(0, 464, 512, 48, 0x643b2d)
    masonry(0, 464, 512, 48, 28, 11, true)
    rise(0, 431, 512, 4, 0x906535, 0.095)
    rise(0, 461, 512, 4, 0x54372e, 0.091)
    const panes =
      id === 0
        ? [
            [58, 88],
            [209, 111],
            [359, 43],
            [446, 43],
          ]
        : [
            [18, 139],
            [405, 57],
          ]
    for (const [x, w] of panes) {
      for (const y of [204, 329]) casement(x, y, w, 89, w < 61 ? 2 : 4)
    }
    if (id === 0) {
      for (const x of [53, 209, 345]) casement(x, 44, x === 345 ? 126 : 104, 78, 4)
      rise(412, 119, 24, 343, 0xbf9e6d, 0.236)
      masonry(412, 119, 24, 343, 12, 6, true)
      rise(29, 145, 138, 5, 0xc7b596, 0.341)
      rise(29, 145, 8, 146, pale, 0.262)
      for (const a of [153, 298, 356, 449]) script(a, 416, 34, 4)
    } else {
      casement(23, 53, 104, 74, 4)
      casement(297, 45, 168, 83, 5)
      rise(258, 2, 241, 313, ivory, 0.492)
      casement(311, 44, 142, 81, 4)
      casement(326, 207, 41, 59, 1)
      rise(154, 246, 112, 8, 0xb59165, 0.634)
      glass(167, 185, 84, 56, 3, 0x4f3b33, 0x564d46, true)
      door(196, 339, 58, 0x3c3126, 2)
      door(291, 352, 187, 0x835843, 8)
      for (let j = 0; j < 22; j++) {
        const x = 293 + 8.36 * j
        line(x, 357, x + 6, 372, 0x321e19, 1.8)
        line(x + 6, 372, x + 12, 357, 0x321e19, 1.8)
      }
      glass(291, 323, 187, 23, 10, 0x70523d, 0x403936)
      script(84, 435, 21, 8)
    }
    wash(0, 0, 512, 21, '#4b2f2072', '#201c1100')
    return
  }
  if (id === 2) {
    // Pale green plaster and the narrow turquoise stripes around the peach bands.
    for (let row = 0; row < 4; row++) {
      const y = 27 + row * 96
      for (const x of [11, 183, 352]) {
        const width = x === 11 ? 145 : 148
        shadow(x - 2, y - 2, width + 4, 62, 0.14)
        rect(x, y, width, 58, 0x342624)
        for (let j = 0; j < 4; j++) {
          const a = x + 3 + (j * (width - 4)) / 4
          rect(a, y + 2, 34, 54, rand() < 0.48 ? 0x5d5053 : 0x736060)
          for (let k = 0; k < 11; k++) {
            const tone = rand() < 0.5 ? '#2c1c2146' : '#b9aea52e'
            rect(a + 2.94 * k, y + 3, 1 + rand(), 52, tone)
          }
          rect(a - 1, y, 1.9, 57, 0x302227)
        }
        wash(x, y, width, 24, '#130f146c', '#15141b00')
        rise(x - 3, y + 58, width + 6, 3.51, 0xeee7d4, 0.178)
      }
      for (const x of [0, 168]) {
        rect(x, y + 72, x ? 345 : 168, 11, 0x327579)
        rect(x, y + 73.4, x ? 345 : 168, 8.1, 0xe2b77e)
      }
    }
    rise(0, 0, 512, 7, ivory, 0.321)
    rise(168, 0, 344, 410, 0xc4d2ba, 0.312, false)
    rise(0, 0, 168, 410, 0xbecab4, 0.064, false)
    rect(168, 407, 344, 105, 0xa7b9a1)
    rect(168, 480, 344, 11, 0x287372)
    rect(168, 481.7, 344, 7.6, 0xd7a973)
    door(8, 425, 148, 0xe8e6d9, 1, true)
    text('EDIFICIO IRIS', 82, 413, 129, 8, 0x49453d, 'Georgia')
    for (const [x, w] of [
      [190, 52],
      [343, 141],
    ]) {
      glass(x, 427, w, 48, w > 75 ? 4 : 2, 0xbfc4bc, 0x5a4442)
      for (let j = 0; j < 2; j++) {
        for (let k = 0; k < Math.floor(w / 6); k++) {
          const h = 3 + rand() * 7
          rect(
            x + 2 + k * 6,
            472 - j * 11 - h,
            4.98,
            h,
            [0x6b7840, 0xd9af51, 0x9e4031, 0xcac4ad, 0x7c6643][Math.floor(rand() * 5)],
          )
        }
        rect(x, 472 - j * 11, w, 1.14, pale)
      }
      rise(x - 3, 475, w + 6, 2.9, pale, 0.152)
    }
    rise(265, 417, 53, 94, 0xe0ded3, 0.079)
    glass(267, 419, 49, 90, 2, 0xc7c2b9, 0x51443c)
    rect(276, 454, 36, 27, 0xc3423a)
    text('ENTEL', 294, 460, 33, 7, 0xebe3df)
    rect(276, 466, 36, 13, 0x549658)
    text('VIVA', 294, 472, 31, 7, pale)
    return
  }
  if (id === 3) {
    const mirror = (x, y, w, h, n, rows) => {
      wash(x, y, w, h, '#1d3452', '#4375a2')
      for (let a = 0; a < n; a++)
        for (let b = 0; b < rows; b++) {
          const u = x + (w * a) / n,
            v = y + (h * b) / rows
          rect(u, v, w / n, h / rows, rand() < 0.54 ? '#16223939' : '#7699b119')
          line(u, v, u + w / n, v, 0x1b3350, 0.79)
          line(u, v, u, v + h / rows, 0x17263b, 0.87)
          if (rand() < 0.157) {
            line(u, v + h / rows, u + w / n, v + h / rows, 0x111e2d, 2.64)
            line(u + w / n, v, u + w / n, v + h / rows, 0x182534, 1.95)
          }
        }
    }
    for (const x of [0, 357]) {
      for (let k = 0; k < 3; k++) {
        const y = 35 + k * 112
        for (let j = 0; j < 2; j++) rect(x, y - 13 + j * 9, 155, 1.34, 0x815b42)
        mirror(x + 1, y, 151, 59, 4, 2)
        rise(x, y + 59, 155, 4, 0xbf8f54, 0.698)
      }
      rise(x, 0, 155, 378, 0xe8dbc9, 0.649, false)
    }
    mirror(155, 21, 202, 357, 6, 11)
    rise(174, 4, 164, 375, 0x40618a, 0.864, false)
    rise(0, 1, 512, 5, 0xbb8b51, 0.914)
    rise(0, 378, 512, 4, 0xcab490, 0.557)
    rect(0, 381, 512, 131, 0xe3decf)
    rect(0, 422, 512, 4, 0x867665)
    rect(0, 487, 512, 25, 0x673b36)
    masonry(0, 487, 512, 25, 8, 5, true)
    for (const x of [35, 375]) {
      door(x, 415, 102, 0x797b79, 1, true)
      glass(x, 386, 102, 11, 3, 0x887b70, 0x4c606d)
      glass(x, 404, 102, 8, 19, 0x4d4941, 0x665849)
      rect(x - 2, 504, 106, 8, 0x383334)
      script(x - 19, 463, 11, 4)
    }
    rect(175, 382, 161, 128, 0x332c25)
    rect(178, 384, 155, 125, 0xcac3a8)
    for (let i = 0; i < 28; i++) rect(178 + i * 5.717, 384, 1.83, 124, 0x362623)
    for (const y of [406, 443, 484]) rect(176, y, 159, 1.8, 0x3c2924)
    rect(254, 383, 4.7, 126, 0x30221b)
    // Painted party-room placard, clouds, balloons and hand-lettered name.
    rise(359, 322, 147, 52, pale, 0.753)
    wash(361, 323, 143, 50, '#20669f', '#80b5d4')
    rect(361, 361, 143, 12, 0x96b864)
    const colors = ['#f7c937', '#ee7c41', '#dd5282', '#75c496', '#edefde']
    for (let k = 0; k < 57; k++) {
      const x = 361 + rand() * 141,
        y = rand() * 13 + 355
      c.fillStyle = colors[k % colors.length]
      c.beginPath()
      c.arc(x, y, rand() * 3 + 0.79, 0, Math.PI * 2)
      c.fill()
      line(x, y + 1, x + 1, y + 5, '#e5d7bb', 0.5)
    }
    text('SALÓN DE EVENTOS', 432, 330, 113, 7, 0xffdb8a)
    text('ANABEL', 432, 343, 114, 15, 0x432d68)
    for (const [i, ch] of [...'ANABEL'].entries())
      text(ch, 404 + i * 11.3, 342, 11, 13, [0xeee18d, 0xf5999a, 0x8cd59a][i % 3])
    text('PRECIO DE INAUGURACIÓN', 432, 369, 113, 6, 0x30312b)
    return
  }
  millPaint(id, tools)
}

function millPaint(id, { rand, rect, line, script, rise, wash, shadow, text, masonry }) {
  const h = villarroelLots[id][1],
    pitch = 512 / (h - 0.12)
  const bw = 512 / 26,
    bh = pitch * 0.211
  rect(0, 0, 512, 512, 0xccbfa7)
  // Stretcher bond, ashlar ochres and isolated rust pockets.
  const colors = [
    0xb9aa90, 0xc0b299, 0xb9a98d, 0xbfad90, 0xbda88c, 0xb8a990, 0xc8ba9e, 0xbdae98, 0xc1af97,
  ]
  for (let row = 0; row < 512 / bh; row++)
    for (let j = -1; j < 26; j++) {
      const x = (j + (row % 2) * 0.5) * bw,
        y = 512 - (row + 1) * bh
      const weather = rand() < 0.044
      rect(
        x,
        y,
        bw - 0.554,
        bh - 0.037 * pitch * 0.52,
        weather ? 0x90775c : colors[Math.floor(rand() * colors.length)],
      )
      rect(x + 0.3, y + 0.2, bw - 0.394, 0.575, '#72523459')
      for (let i = 0; i < (weather ? 21 : 3); i++)
        rect(
          x + rand() * bw,
          y + rand() * bh,
          0.6 + rand() * 2,
          0.8 + rand(),
          rand() < 0.5 ? '#54302341' : '#f1deb944',
        )
    }
  wash(0, 512 - pitch * 3.2, 512, pitch * 3.2, '#706e6a00', '#4d505659')
  rect(0, 512 - pitch * 0.561, 512, pitch * 0.561, '#4d4e5430')
  const grain = (x, offset, width, height, panes = 3) => {
    const y = 512 - (offset + height) * pitch,
      hh = height * pitch
    const ox = x - width / 2
    shadow(ox - 2, y - 2, width + 4, hh + 6, 0.073)
    rect(ox - 2, y - 1, width + 4, hh + 1.8, 0x49352d)
    wash(ox, y, width, hh, '#352936', '#526677')
    for (let k = 0; k < panes; k++)
      for (let j = 0; j < 3; j++) {
        const X = ox + (k * width) / panes,
          Y = y + (j * hh) / 3
        rect(X, Y, width / panes, hh / 3, rand() < 0.374 ? '#e2ded12c' : '#17222645')
        rect(X + 2, Y + hh * 0.156, width / panes - 2, 0.94, '#e6ded854')
      }
    for (const y1 of [0.057, 0.324, 0.684, 0.96])
      rect(ox, y + hh * y1, width, pitch * 0.046, 0x7b292a)
    for (let k = 0; k < panes; k++) rect(ox + (k * width) / panes, y, 2.28, hh, 0x7a3430)
    wash(ox, y, width, hh * 0.227, '#1e0e09c5', '#170e0800')
    rise(ox - 3, y + hh, width + 6, pitch * 0.088, 0xcab99f, 0.156)
  }
  if (id === 4) {
    rect(0, 0, 512, 21, 0xb4a38f)
    rect(0, 55, 93, 174, 0xb89174)
    masonry(0, 55, 93, 174, 11, 11, true)
    grain(198, 1.454, 111, 1.12)
    rise(315, 135, 126, 373, 0x83392e, 0.119)
    wash(316, 136, 124, 94, '#37231977', '#35221900')
    rect(377, 136, 2, 373, 0x41251b)
    for (let i = 0; i < 199; i++)
      rect(316 + rand() * 121, 136 + rand() * 368, rand() * 7, rand() * 5, '#dad0b243')
    text('COLA', 379, 272, 86, 52, 0xcbb999, 'Georgia')
    for (const x of [38, 136, 331, 431]) script(x, 287 + rand() * 67, 45, 6)
    return
  }
  if (id === 5) {
    for (let j = 0; j < 5; j++)
      for (const x of [83, 256, 429]) grain(x, 1.321 + j * 3.236, 94, 1.456)
    rise(0, 2, 512, 5, 0xbca991, 0.163)
  } else if (id === 6) {
    for (const x of [88, 251, 419]) grain(x, 4.56, 92, 1.398)
    grain(250, 1.29, 87, 1.472)
    for (const x of [31, 371]) {
      const open = x > 100
      rect(x, 300, 114, 212, 0x241e1b)
      const w = open ? 31 : 53
      for (let k = 0; k < (open ? 1 : 2); k++) {
        const a = x + 3 + k * (w + 1)
        rect(a, 302, w, 207, 0x986c48)
        for (const [y, h] of [
          [309, 18],
          [333, 73],
          [413, 83],
        ]) {
          rect(a + 3, y, w - 6, h, 0x68432f)
          rect(a + 5, y + 3, w - 10, h - 4, 0xc69660)
          rect(a + 7, y + 5, w - 14, h - 9, 0x996d4a)
        }
      }
      rise(x - 1, 298, 116, 5, 0xc6ae8e, 0.124)
    }
    script(307, 435, 23, 5)
  } else {
    for (const x of [119, 385]) grain(x, 1.871, 124, 1.031, 5)
    if (id === 9) {
      rise(0, 43, 512, 138, 0xbca88d, 0.061, false)
      text('MOLINO DE PIEDRA', 259, 119, 485, 65, 0x8c7057)
      text('MOLINO DE PIEDRA', 256, 115, 485, 65, 0x4e3025)
    }
  }
  script(46 + rand() * 113, 473, 24, 6)
}

export function villarroelDetail(id, data) {
  const {
    w,
    box,
    quad: q,
    profile: { h: H },
  } = data
  const W = w.width,
    X = (t) => W * (0.5 - t / 512),
    Y = (t) => H - ((H - 0.12) * t) / 512
  const cream = 0xeee4cf,
    black = 0x352822,
    red = 0x782f2c,
    zinc = 0x8e8680
  // A ribbon with real width, for diagonal grille members and roof hips.
  function strip(a, b, size, color) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      r = (size * 0.5) / (Math.hypot(dx, dy) || 1)
    const end = (p, t) => [p[0] - dy * r * t, p[1] + dx * r * t, p[2]]
    q(end(a, 1), end(b, 1), end(b, -1), end(a, -1), color)
  }
  function frame(x, y, width, height, n = 3, d = 0.095, col = black) {
    const y0 = Y(y + height),
      y1 = Y(y),
      L = (width * W) / 512
    for (let j = 0; j <= n; j++)
      box(X(x + (j * width) / n), (y0 + y1) / 2, d, 0.039, y1 - y0, 0.057, col)
    for (const t of [0, 0.296, 0.742, 1])
      box(X(x + width / 2), Y(y + height * t), d, L, 0.034, 0.048, col)
  }
  function laidStone(point, bottom, top, length, bw = 0.433, step = 0.219) {
    const palette = [0xc1ac8f, 0xbeab90, 0xc5b395, 0xb5a183, 0xbaa886, 0xbda788, 0xb29e81]
    for (let k = 0; bottom + k * step < top; k++) {
      const y = bottom + k * step
      for (let j = 0; j <= Math.ceil(length / bw); j++) {
        const a = (j - (k % 2) * 0.5) * bw
        if (a > length - 0.012) continue
        const left = Math.max(0, a),
          right = Math.min(length, a + bw - 0.014)
        const v = Math.min(top, y + step - 0.012)
        const c = (k * 7 + j * 22 + k * j * 3) % 53
        q(
          point(left, y),
          point(right, y),
          point(right, v),
          point(left, v),
          c < 2 ? 0x897258 : palette[c % 7],
        )
      }
    }
  }
  if (id <= 1) {
    const roof = (x0, x1, eave, reach, rise) => {
      const start = X(x0),
        end = X(x1),
        L = start - end
      const depth = reach + 0.19,
        pitch = Math.atan2(rise, depth),
        span = Math.hypot(rise, depth)
      const count = Math.round(L / 0.205)
      box(
        (start + end) / 2,
        eave + 0.5 * rise,
        (reach - 0.19) / 2,
        L,
        0.109,
        span,
        0x8d3828,
        -pitch,
      )
      box((start + end) / 2, eave - 0.056, reach, L + 0.101, 0.145, 0.121, 0xd9c394)
      for (let i = 0; i < count; i++) {
        const x = start - ((i + 0.5) * L) / count
        const c = [0xa53f2c, 0xb6533b, 0xce6549, 0xa94b37, 0xb7402a][i % 5]
        box(
          x,
          eave + rise * 0.5 + 0.079,
          (reach - 0.19) / 2 + 0.044,
          0.119,
          0.096,
          span + 0.036,
          c,
          -pitch,
        )
        if (i % 4 === 1) box(x, eave - 0.097, reach - 0.33, 0.11, 0.147, 0.664, 0x684a35, 0.084)
      }
      for (let j = 0.29; j < span; j += 0.303)
        box(
          (start + end) / 2,
          eave + j * Math.sin(pitch) + 0.08,
          reach - j * Math.cos(pitch) + 0.071,
          L,
          0.033,
          0.044,
          0x8b3c2b,
          -pitch,
        )
      box((start + end) / 2, eave + rise + 0.046, -0.16, L, 0.153, 0.191, 0xa54b30)
    }
    function dormer(x, y, span, d) {
      const center = X(x),
        height = span * 0.398
      const p = (s, u, z) => [center + s * span, y + u * height, z]
      for (const sign of [-1, 1]) {
        q(p(0, 0, d), p(0.5 * sign, 0, d), p(0.5 * sign, 0.04, d), p(0, 1, d), cream)
        q(
          p(0, 0.056, d + 0.016),
          p(0.38 * sign, 0.056, d + 0.016),
          p(0.38 * sign, 0.099, d + 0.016),
          p(0, 0.813, d + 0.016),
          0x554133,
        )
        strip(p(0, 1, d + 0.11), p(sign * 0.564, -0.026, d + 0.11), 0.143, 0x763628)
        strip(p(0, 0.925, d + 0.121), p(sign * 0.56, -0.107, d + 0.121), 0.081, cream)
        for (let j = 0; j < 9; j++) {
          const z = -0.314 + ((d + 0.43) * j) / 9
          q(
            p(0, 1.05, z),
            p(sign * 0.55, 0.046, z),
            p(sign * 0.55, 0.046, z + (d + 0.43) / 9),
            p(0, 1.05, z + (d + 0.43) / 9),
            j % 2 ? 0xae4834 : 0xc15b43,
          )
        }
      }
      box(center, y - 0.016, d, span, 0.087, 0.189, cream)
    }
    if (id === 0) {
      roof(157, 520, 5.628, 1.283, 1.28)
      roof(2, 511, H - 0.096, 0.54, 0.41)
      dormer(263, 5.694, 3.513, 1.376)
      dormer(91, H - 0.063, 3.14, 0.63)
      for (const [x, l] of [
        [58, 88],
        [209, 111],
        [359, 43],
        [446, 43],
      ])
        for (const y of [204, 329]) frame(x, y, l, 89, l < 61 ? 2 : 4)
      box(X(424), 6.436, 0.719, 0.58, 1.291, 0.535, 0xb99364)
      for (let i = 0; i < 7; i++)
        box(X(424), 6.134 + 0.134 * i, 0.996, 0.58, 0.017, 0.021, 0x977856)
      box(X(424), 7.12, 0.713, 0.704, 0.129, 0.671, 0x63382a)
      box(X(424), 7.23, 0.713, 0.457, 0.187, 0.422, 0x7d6755)
    } else {
      roof(-7, 194, 5.628, 1.29, 1.28)
      roof(182, 512, H - 0.114, 0.817, 0.589)
      dormer(74, 5.712, 4.129, 1.337)
      dormer(378, H - 0.116, 4.623, 0.9)
      for (const y of [204, 329]) frame(18, y, 139, 89, 4)
      frame(311, 44, 142, 81, 4, 0.54)
      for (let j = 0; j < 14; j++)
        box(X(158 + 7.94 * j), Y(240), 0.619, 0.028, 0.535, 0.036, 0x383430)
      for (const y of [224, 237, 246]) box(X(211), Y(y), 0.619, 2.322, 0.041, 0.051, black)
      box(X(223), Y(340), 0.16, 1.369, 0.293, 0.453, 0x8e7246)
    }
    return
  }
  if (id === 2) {
    for (const [x, width] of [
      [190, 52],
      [343, 141],
    ]) {
      const a = X(x),
        b = X(x + width),
        cx = (a + b) * 0.5,
        y = Y(451)
      const pt = (s, t) => [cx + s * (a - b) * 0.5, y + t * 0.69, 0.166]
      for (const s of [-1, 1])
        for (const t of [-1, 1]) {
          strip(pt(0.414 * s, 0), pt(0, t * 0.834), 0.037, cream)
          strip(pt(0.207 * s, t * 0.417), pt(s, t), 0.04, cream)
        }
      for (let i = 0; i <= (width > 70 ? 8 : 3); i++) {
        const u = i / (width > 70 ? 8 : 3)
        if (u > 0.32 && u < 0.68) continue
        box(a + (b - a) * u, y, 0.134, 0.023, 1.422, 0.028, cream)
      }
      for (const t of [-1, 1]) box(cx, y + t * 0.712, 0.147, a - b, 0.035, 0.047, cream)
    }
    for (let j = 0; j < 4; j++)
      for (const x of [183, 352]) {
        const y = Y(56 + j * 96)
        box(X(x + 74), y - 0.899, 0.364, W * 0.301, 0.083, 0.177, cream)
        for (let i = 0; i < 5; i++) box(X(x + 37 * i), y, 0.345, 0.032, 1.697, 0.051, black)
      }
    // Lime-painted party wall beyond the tiled roof of the villa.
    box(W * 0.5 + 0.038, (H + 8.903) * 0.5, -3.724, 0.113, H - 8.87, 7.501, 0xf0ebdf)
    return
  }
  if (id === 3) {
    for (let j = 0; j <= 19; j++)
      box(X(178 + 8.14 * j), 1.919, 0.071, 0.038, 3.505, 0.052, 0x413528)
    for (const y of [406, 443, 484]) box(X(255), Y(y), 0.101, W * 0.309, 0.042, 0.04, 0x322921)
    for (const a of [155, 357]) {
      const side = a === 155 ? 1 : -1
      for (let i = 0; i < 3; i++) {
        const z = Y(35 + i * 112),
          x = X(a)
        const A = (h) => [x, h, 0.661],
          B = (h) => [x - 0.417 * side, h, 0.856]
        q(A(z), B(z), B(z - 1.64), A(z - 1.64), 0x244567)
        for (let k = 1; k <= 4; k++) {
          const p = X(a === 155 ? 0 : 357) - k * W * 0.061
          box(p, z - 0.803, 0.684, 0.019, 1.601, 0.028, 0x233149)
        }
      }
    }
    for (let i = 0; i < 5; i++) box(X(174 + i * 41), Y(191), 0.887, 0.02, 10.279, 0.033, 0x1f385b)
    for (let i = 0; i < 12; i++)
      box(X(256), Y(21 + 32.44 * i), 0.892, W * 0.32, 0.019, 0.021, 0x263d59)
    box(X(431), Y(322), 0.774, W * 0.295, 0.076, 0.122, 0xd19f5c)
    return
  }
  if (id === 4) {
    // Chipped blocks over the bricked-up opening.
    for (let i = 0; i < 7; i++) {
      const w0 = 0.208 * i
      box(-w0 / 2, H + 0.103 + i * 0.202, -0.124, W - w0, 0.204, 0.262, 0xb4a186)
      for (let k = 0; k < 23 - i / 2; k++) {
        const x = -W * 0.5 + 0.478 * k
        if (x + 0.429 > W * 0.5 - w0) continue
        const X = x + 0.04 * (i % 2)
        const y = H + 0.012 + i * 0.202
        q(
          [X, y, 0.029],
          [X + 0.452, y, 0.029],
          [X + 0.452, y + 0.187, 0.029],
          [X, y + 0.187, 0.029],
          (i + k) % 4 ? 0xbbaa8a : 0xab9476,
        )
      }
    }
    box(X(378), 1.284, 0.161, 0.041, 2.438, 0.061, 0x63372c)
    box(X(384), 1.267, 0.219, 0.144, 0.137, 0.103, 0x997d60)
    return
  }
  if (id === 5) {
    for (let j = 0; j < 5; j++) {
      const y = 1.441 + 3.236 * j
      for (const a of [83, 256, 429]) {
        const x = X(a),
          span = (W * 94) / 512
        for (const side of [-1, 1]) {
          box(x + side * span * 0.5, y + 0.731, 0.079, 0.078, 1.514, 0.183, 0xb19c7c)
          box(x + (side * span) / 6, y + 0.74, 0.072, 0.045, 1.416, 0.065, red)
        }
        for (const f of [0.324, 0.684]) box(x, y + 1.45 * (1 - f), 0.083, span, 0.04, 0.044, red)
        box(x, y + 1.473, 0.077, span, 0.078, 0.169, 0xb6a689)
      }
    }
    // The tall mill has masonry gable ends, unlike the brick party walls next door.
    const side = w.m < 114 ? 1 : w.m > 123 ? -1 : 0
    const peak = H + 2.182
    for (const d of [-1, 1])
      box(0, H + 1.126, -3.751 + d * 1.867, W, 0.149, 4.374, 0x95674f, -d * 0.518)
    if (!side) return
    const a = W * 0.5 * side
    const P = (z, y, v = 0) => [a + side * v, y, -z]
    box(a, (H + 3.824) / 2, -3.756, 0.119, H - 3.84, 7.501, 0xb3a283)
    laidStone((d, y) => P(d, y, 0.084), 3.823, H, 7.5)
    for (const d of [-1, 1]) {
      const ridge = (y) => P(3.75, peak + y, 0.109)
      const end = (y) => P(3.75 + 3.77 * d, H + y, 0.109)
      q(ridge(-0.184), ridge(0.104), end(0.104), end(-0.184), 0xe0ccaa)
    }
    for (let j = 0; j < 11; j++) {
      const y = H + j * 0.2,
        w = 7.52 * (1 - j / 11)
      box(a, y + 0.102, -3.75, 0.126, 0.202, w, j % 2 ? 0xbba887 : 0xc4af8d)
    }
    for (const z of [0, 3.75, 7.5]) {
      const y = z === 3.75 ? peak : H
      box(a, y + 0.232, -z, 0.238, 0.643, 0.263, 0xccbc9a)
      box(a, y + 0.542, -z, 0.349, 0.108, 0.381, cream)
    }
    for (const d of [1.842, 5.648])
      for (let j = 1; j < 5; j++) {
        const y = 2.145 + 3.236 * j
        box(a + side * 0.101, y, -d, 0.093, 1.409, 2.261, 0x462e28)
        for (let k = -1; k < 2; k++)
          box(a + side * 0.15, y, -d + k * 0.713, 0.063, 1.292, 0.651, 0x46525b)
        for (let k = -1; k <= 1; k++)
          box(a + side * 0.189, y + 0.371 * k, -d, 0.047, 0.053, 2.263, red)
        box(a + side * 0.186, y - 0.731, -d, 0.218, 0.13, 2.403, 0xcdbb9b)
      }
    for (let j = 0; j < 16; j++) {
      const pt = (i, r) =>
        P(3.75 + Math.cos((i * Math.PI) / 8) * r, H + 0.812 + Math.sin((i * Math.PI) / 8) * r, 0.12)
      q(pt(j, 0.001), pt(j, 0.26), pt(j + 1, 0.26), pt(j + 1, 0.001), black)
    }
    return
  }
  if (id === 6) {
    box(0, H + 0.064, 0.154, W, 0.174, 0.47, 0x913e2d)
    box(-W * 0.482, H * 0.49, 0.156, 0.103, H, 0.107, zinc)
    for (let i = -2; i <= 2; i++) box(X(419) + i * 0.467, 5.375, 0.081, 0.036, 1.382, 0.054, red)
    const x = X(398)
    q(
      [x, 4.814, 0.084],
      [x + 0.134, 4.247, 0.173],
      [x + 0.414, 4.537, 0.214],
      [x + 0.411, 4.81, 0.086],
      0x207455,
    )
    q(
      [x + 0.381, 4.79, 0.101],
      [x + 0.418, 4.479, 0.152],
      [x + 0.542, 4.629, 0.15],
      [x + 0.563, 4.803, 0.123],
      0xe5bb38,
    )
    box(X(427), 1.522, 0.099, 1.143, 2.754, 0.094, 0x241e1b)
    box(X(411), 1.522, 0.184, 0.688, 2.754, 0.161, 0x996a45)
    for (let k = 0; k < 3; k++) box(X(411), 0.641 + 0.921 * k, 0.275, 0.556, 0.762, 0.051, 0xab794e)
    return
  }
  for (const x of [119, 385]) {
    const a = X(x)
    for (let j = -2; j <= 2; j++) box(a + 0.471 * j, 2.511, 0.069, 0.038, 0.989, 0.047, red)
    for (const k of [-1, 1]) box(a, 2.509 + k * 0.174, 0.076, (W * 124) / 512, 0.033, 0.032, red)
  }
  if (id === 9) return
  if (id === 7 && w.dist > 21) {
    // The loading entrance faces the cross street, beyond the raised lettering.
    box(-W * .32, 1.59, .064, 2.51, 3.027, .104, 0xb7a288)
    box(-W * .32, 1.39, .153, 1.86, 2.578, .108, 0x705749)
    for (let k = -4; k <= 4; k++)
      box(-W * .32 + k * .198, 1.39, .212, .166, 2.53, .022, 0x897569)
    return
  }
  const side = id === 7 ? 1 : -1
  for (let k = 0; k < 14; k++) {
    const u = k / 14,
      y = H + k * 0.21
    box(-side * W * 0.5 * u, y + 0.105, -3.731, W * (1 - u), 0.21, 7.47, 0xc3b096)
    for (let j = 0; j < 26 * (1 - u) - 0.1; j++) {
      const step = W / 26
      const a = -side * W * 0.5 + side * j * step
      const b = -side * W * 0.5 + side * Math.min(j * step + step - 0.013, W * (1 - u))
      q(
        [a, y, 0.026],
        [b, y, 0.026],
        [b, y + 0.195, 0.026],
        [a, y + 0.195, 0.026],
        (j + k) % 4 === 0 ? 0xb9a785 : 0xc8b694,
      )
    }
  }
  const a = -side * W * 0.5
  q(
    [a, H + 2.667, 0.068],
    [a, H + 3.071, 0.068],
    [-a, H + 0.134, 0.068],
    [-a, H - 0.074, 0.068],
    0xbdaa8c,
  )
  strip([a, H + 3.042, 0.094], [-a, H + 0.098, 0.094], 0.176, 0xd9c7a7)
  box(-a, H + 0.293, -0.08, 0.386, 0.698, 0.472, 0xc8b491)
  box(-a, H + 0.667, -0.08, 0.501, 0.139, 0.579, cream)
  for (let k = 0; k < 16; k++) {
    const pt = (j, r) => [
      a + side * r * Math.sin((j * Math.PI) / 16),
      H + 1.685 + r * Math.cos((j * Math.PI) / 16),
      0.092,
    ]
    q(pt(k, 0.001), pt(k, 0.558), pt(k + 1, 0.558), pt(k + 1, 0.001), black)
    q(pt(k, 0.514), pt(k, 0.657), pt(k + 1, 0.657), pt(k + 1, 0.514), 0xd9c5a1)
  }
  if (id === 8) {
    box(a, H + 1.672, 0.126, 1.03, 0.043, 0.047, red)
    box(a, H + 1.672, 0.126, 0.045, 1.034, 0.047, red)
    box(a, H + 3.259, 0.006, 0.385, 0.471, 0.411, 0xc9b793)
    box(a, H + 3.529, 0.006, 0.615, 0.137, 0.676, cream)
  }
}
