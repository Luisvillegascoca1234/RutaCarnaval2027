// Adolfo Mier, frente a la plaza. Lectura visual de los panoramas 96–99 (2015).
// El basamento rebasa los linderos de la torre. El fondo se estima por la
// sucesión de ventanas vista en escorzo desde el extremo de la galería.
export function hotelPaint(id, { c, w, h, rect, text, grad, r }) {
  const silver = '#c6c3b9',
    white = '#f0ede0',
    ink = '#262931',
    sans = 'bold 100px Arial'
  const logo = (x, y, k) => {
    const tiles = [
      [
        [0, 0],
        [0.33, 0.16],
        [0.62, 0.02],
        [0.33, -0.12],
      ],
      [
        [0, 0.04],
        [0.03, 0.5],
        [0.32, 0.66],
        [0.3, 0.2],
      ],
      [
        [0.32, 0.67],
        [0.61, 0.53],
        [0.62, 0.08],
        [0.32, 0.22],
      ],
    ]
    for (const [i, points] of tiles.entries()) {
      c.beginPath()
      points.forEach(([u, v]) => c.lineTo(x + u * k, y + v * k))
      c.fillStyle = ['#37bbae', '#088c90', '#139f9d'][i]
      c.fill()
    }
    text('Banco Fassil', x + 1.97 * k, y + 0.091 * k, k * 0.5, white, k * 2.53, sans)
  }
  if (id === 'cola') {
    rect(0, 0, w, h, '#c02329')
    text('Coca-Cola', 1, 0.18, 0.444, white, 1.94, 'italic bold 100px Georgia')
  } else if (id === 'fassil') {
    grad(0, 0, w, h, ['#152446', '#132951', '#1b2c59'])
    logo(0.57, 0.19, 1.04)
  } else if (id === 'hotelSign') {
    grad(0, 0, w, h, ['#451718', '#7c2426', '#471717'], false)
    text('Plaza Hotel', 2.27, 0.158, 0.799, '#1c120f', 4.24, 'italic 100px Georgia')
    text('Plaza Hotel', 2.24, 0.184, 0.799, '#d7bfa2', 4.24, 'italic 100px Georgia')
    text('★ ★ ★', 1.32, 0.729, 0.19, white, 1.05, sans)
  } else if (id === 'upperHotel' || id === 'sideHotel') {
    const side = id === 'sideHotel',
      n = side ? 13 : 6,
      span = (w - 0.88) / n,
      base = 2.76
    rect(0, 0, w, h, '#e3daca')
    for (let j = 0; j < 8; j++) {
      const y = base + 0.93 + j * 2.78
      for (let i = 0; i < n; i++) {
        const x = 0.455 + span * i
        const a = span - 0.119
        rect(x - 0.06, y - 0.067, a + 0.11, 1.61, '#ab9e8f')
        grad(x, y, a, 1.45, ['#656463', '#49494e', '#464850'])
        const open = r()
        for (let f = 0; f < 28; f++) {
          if (open < 0.41 && Math.abs(f - 14) < 14 * (0.42 - open)) continue
          rect(x + (f * a) / 28, y, a / 27, 1.433, 'rgba(214,202,185,' + (0.19 + r() * 0.32) + ')')
        }
        rect(x + a * 0.5, y, 0.026, 1.48, '#d2c5ad')
        grad(x, y, a, 1.45, ['#2d24240c', '#24141600', '#38292312', '#28161555'])
        rect(x - 0.06, y - 0.07, a + 0.12, 0.049, white)
      }
    }
    const m = side ? 5 : 2
    for (let j = 0; j < m; j++) {
      const dx = (w - 0.82) / m,
        x = 0.41 + j * dx
      grad(x, 0.13, dx - 0.42, 2.48, ['#4f4c49', '#44474c', '#343b43'])
      rect(x, 2.2, dx - 0.42, 0.035, silver)
      for (let i = 1; i < 4; i++) rect(x + ((dx - 0.42) * i) / 4, 0.13, 0.033, 2.44, silver)
    }
  } else {
    const bank = id === 'torre'
    grad(0, 0, w, h, ['#b1b0ae', '#d4d1c5', '#bbbaba', '#dcd9d0'])
    const n = bank ? 5 : 3,
      step = bank ? 4.2 : w / 3
    for (let i = 0; i < n; i++) {
      const left = 0.189 + step * i,
        dx = step - 0.378
      const lobby = !bank && i === 0
      for (const [y, ht] of [[0.09, 3.09], [4.14, 2.46], ...(bank ? [] : [[7.36, 2.62]])]) {
        c.save()
        c.beginPath()
        c.rect(left, y, dx, ht)
        c.clip()
        grad(left, y, dx, ht, ['#1a2024', '#53574e', '#414441', '#202831'])
        const entrance = bank ? i === 3 || i === 0 : lobby
        if ((entrance && y < 1) || (bank && i === 4 && y < 1)) {
          grad(left, y, dx, ht, ['#1a1b1c', '#080c11', '#1d191a'], false)
          rect(left, y, dx, 0.43, '#464238')
          if (bank && i === 4) {
            rect(19.78, y, 1, 2.87, '#bfbeb4')
            rect(19.891, 1.02, 0.76, 0.94, '#5c605d')
            rect(20.057, 1.32, 0.449, 0.51, '#233139')
            rect(20.117, 1.42, 0.346, 0.31, '#5e93b0')
            text('24 horas', 20.29, 0.56, 0.171, '#006265', 0.91, sans)
            rect(left, 1.44, 2.65, 0.13, '#cd921c')
          } else if (lobby) {
            grad(left + 0.45, 0.24, dx - 0.9, 2.58, ['#0c121a', '#343230', '#0f121a'])
            text('PLAZA HOTEL', 2.08, 2.16, 0.284, '#fcecc6', 2.67)
            text('★ ★ ★', 2.08, 1.94, 0.163, white, 1)
            for (const yy of [1.05, 1.28, 1.43]) {
              c.beginPath()
              c.moveTo(0.63, yy)
              c.bezierCurveTo(1.74, yy + 0.46, 2.43, yy - 0.41, 3.48, yy + 0.11)
              c.strokeStyle = '#be923b'
              c.lineWidth = 0.085
              c.stroke()
            }
          }
        } else {
          if (!bank || i === 4) {
            for (const s of [left, left + dx - 0.54])
              for (let j = 0; j < 15; j++)
                rect(s + 0.036 * j, y, 0.039, ht, 'rgba(243,235,216,' + (0.22 + r() * 0.48) + ')')
          }
          if (y < 7)
            for (let j = 0; j < 3; j++) {
              const x = left + 0.4 + j * 1.18
              rect(x, y + 0.24, 0.74, 0.6, bank ? '#292c2c' : j === 1 ? '#2c2729' : '#b1ab92')
              rect(x - 0.08, y + 0.15, 0.94, 0.37, bank ? '#383a38' : '#8f8d83')
              rect(x, y + ht - 0.19, 0.84, 0.04, '#ded6b581')
            }
          if (bank && i === 1 && y < 1) {
            for (let k = 0; k < 4; k++)
              for (let p = 0; p < 5; p++) {
                const x = left + 0.2 + 0.385 * k,
                  ay = y + 0.4 + 0.514 * p
                rect(x, ay, 0.35, 0.47, '#d4cbad')
                rect(x + 0.047, ay + 0.17, 0.144, 0.205, '#6e6556')
                for (let f = 0; f < 4; f++) rect(x + 0.035, ay + 0.032 * f + 0.02, 0.28, 0.017, ink)
              }
          }
          for (let j = 1; j < 4; j++) rect(left + (dx * j) / 4, y, 0.024, ht, '#d1d1c09d')
        }
        grad(left, y, dx, ht, ['#261b161c', '#37201600', '#110e0115', '#16161965'])
        c.restore()
      }
    }
    if (bank) {
      rect(8.53, 6.576, 12.47, 0.959, '#192c56')
      logo(13.86, 6.84, 0.695)
      rect(19.5, 3.081, 1.47, 0.494, '#1e3354')
      text('Cajero Automático', 20.22, 3.274, 0.126, white, 1.36, sans)
      text('735', 16.8, 2.86, 0.133, ink, 0.32, sans)
      text('NO ESTACIONAR', 2.1, 3.53, 0.121, ink, 1.22, sans)
    } else {
      rect(4.38, 0.15, 3.78, 0.419, ink)
      for (let j = 0; j < 6; j++) rect(4.4, 0.188 + j * 0.067, 3.73, 0.015, '#84705b')
      rect(8.06, 2.78, 0.432, 0.58, '#223f72')
      text('H', 8.275, 2.901, 0.441, white, 0.35, sans)
    }
    for (let j = 0; j < 730; j++)
      rect(r() * w, r() * h, 0.023, 0.119, j % 2 ? '#bfbba71b' : '#33241712')
  }
}
export function hotelDetails(id, { b, quad, wire, surface, width, h }) {
  const stone = 0xebe1cf,
    inox = 0xbfbfbb,
    steel = 0x83827b,
    shade = 0x262427
  const bank = id === 'torre',
    dx = bank ? 4.2 : width / 3
  b(width / 2, h - 0.096, -4, width, 0.19, 8, stone)
  for (let j = 0; j <= (bank ? 5 : 3); j++) {
    const x = Math.max(0.087, Math.min(width - 0.087, j * dx)),
      sw = j === 0 || j * dx > width - 0.3 ? 0.18 : 0.394
    const columnHeight = !bank && j < 2 ? 7.53 : h
    b(x, columnHeight / 2, 0.07, sw, columnHeight, 0.148, bank ? 0xcac8be : stone)
    for (const y of [1.54, 3.16, 4.16, 6.585, 7.509]) {
      b(x, y, 0.149, sw, 0.014, 0.012, steel)
    }
  }
  for (const y of [3.167, 4.132, 6.581]) {
    b(width / 2, y, 0.081, width, 0.057, 0.18, bank ? inox : stone)
  }
  for (let i = 0; i < (bank ? 5 : 3); i++) {
    const x = dx * (i + 0.5)
    for (const [y, ht] of [
      [1.6, 3.02],
      [5.36, 2.432],
    ]) {
      if (y < 2 && (bank ? i === 0 || i >= 3 : i === 0)) continue
      for (const j of [-1, 0, 1]) b(x + dx * j * 0.228, y, 0.034, 0.021, ht, 0.038, steel)
      for (const j of [-1, 1]) b(x + (dx / 2 - 0.213) * j, y, 0.048, 0.056, ht, 0.085, steel)
    }
    if (!bank || i > 2) {
      const yy = bank ? 6.54 : 7.34
      wire([x, yy, 0.045], [x, yy + 0.075, 0.42], 0.032, steel)
      b(x, yy, 0.384, 0.34, 0.097, 0.216, shade)
    }
  }
  if (bank) {
    // Envolvente de seis vanos hacia la plaza y trece hacia la galería.
    const a = 16,
      bx = 25.8,
      bottom = 7.56,
      top = 32.9,
      dh = top - bottom
    b(20.9, bottom + dh / 2, -11.046, 9.74, dh, 21.991, stone)
    surface('upperHotel', a, bottom, 0.024, bx, top)
    surface('sideHotel', a, bottom, -22, a, top, 0)
    surface('sideHotel', bx, bottom, 0, bx, top, -22)
    for (let j = 0; j <= 6; j++) {
      b(a + 0.39 + (j * 9.0) / 6, 21.56, 0.029, 0.096, 22.54, 0.19, stone)
    }
    for (let j = 0; j <= 13; j++) {
      for (const x of [a, bx]) b(x, 21.56, -0.37 - (21.25 * j) / 13, 0.184, 22.58, 0.105, stone)
    }
    for (let j = 0; j < 8; j++) {
      const y = bottom + 3.61 + 2.78 * j
      b(20.9, y, 0.035, 9.02, 0.052, 0.164, 0xeee8d8)
      for (const x of [a, bx]) b(x, y, -11, 0.149, 0.056, 21.16, 0xebe2cb)
    }
    for (const x of [a + 0.204, bx - 0.204]) b(x, 20.24, 0.048, 0.414, 25.33, 0.19, stone)
    b(20.9, top, -11, 9.99, 0.261, 22.11, stone)
    b(20.9, top + 1.3, -14.24, 6.67, 2.6, 4.87, 0xcdc6bb)
    b(29, 17.31, -15.7, 6.47, 19.64, 5.67, 0xf2e6d4)
    for (let i = 0; i < 7; i++) {
      const y = 9.11 + 2.66 * i
      b(29, y, -12.84, 1.19, 2.26, 0.18, 0x424349)
      b(29, y, -12.73, 0.039, 2.2, 0.043, inox)
      for (let k = 0; k < 2; k++) b(29, y - 0.89 + k * 0.59, -12.73, 1.18, 0.039, 0.043, inox)
    }
    // Banderas del techo bajo. Cuadrícula plegada de la wiphala.
    b(8, 7.82, -0.064, 16, 0.035, 0.035, shade)
    for (let i = 0; i <= 80; i++) b(0.199 * i, 7.68, -0.064, 0.014, 0.283, 0.02, shade)
    const weave = [0xffffff, 0xedd027, 0xd9692c, 0xb5223d, 0x813273, 0x274889, 0x228453]
    for (let j = 0; j < 3; j++) {
      const x = 8 + j * 2.569
      wire([x, 7.493, -0.064], [x, 11.1, -0.064], 0.043, steel)
      const n = j === 2 ? 7 : 6
      function cloth(i, k) {
        const t = i / n,
          y = k / n
        const dir = [1.58, 0.65, 1.5][j]
        return [
          x + t * dir + 0.14 * t * Math.sin(t * 7 + y * 3),
          10.99 - 1.48 * y - 0.31 * t + 0.097 * t * Math.cos(t * 8 + y * 1.4),
          -0.064 + t * (j === 1 ? 1.72 : 0.97) + Math.sin(t * 9 - y * 1.9) * t * 0.28,
        ]
      }
      for (let i = 0; i < n; i++)
        for (let k = 0; k < n; k++) {
          const col =
            j === 0
              ? 0xb51f3f
              : j === 1
                ? [0xc33136, 0xf3c338, 0x24753c][Math.floor(k / 2)]
                : weave[(i - k + 7) % 7]
          quad(cloth(i, k), cloth(i + 1, k), cloth(i + 1, k + 1), cloth(i, k + 1), col)
        }
    }
    // Dos rótulos distintos, banda de la azotea y marquesina de acceso.
    b(14.757, 7.064, 0.194, 12.48, 0.993, 0.096, 0x1d3357)
    // Se deja el paño del atlas a la vista, a ras del voladizo.
    for (const y of [6.576, 7.541]) b(14.757, y, 0.26, 12.48, 0.027, 0.097, inox)
    surface('fassil', 12.504, 6.584, 0.245, 16.997, 7.531)
    b(14.67, 3.641, 0.252, 4.67, 1.214, 0.465, steel)
    surface('fassil', 12.35, 3.067, 0.493, 16.99, 4.231)
    for (const x of [17.115, 18.373, 19.62, 20.79]) b(x, 1.56, 0.099, 0.092, 3.11, 0.141, inox)
    for (let i = 0; i < 21; i++) {
      for (const d of [1, -1]) {
        const x = 17.195 + i * 0.111,
          dx = Math.min(19.6 - x, x - 17.11, 0.326)
        wire([x - d * dx, 2.721 - dx, 0.09], [x + d * dx, 2.721 + dx, 0.09], 0.017, inox)
      }
    }
    for (const x of [12.967, 13.955]) {
      wire([x, 0.246, 0.111], [x, 0.022, 1.03], 0.052, steel)
      wire([x, 1.123, 0.111], [x, 0.9, 1.03], 0.051, inox)
      for (const z of [0.27, 0.97])
        wire([x, 0.246 - 0.22 * z, z], [x, 1.123 - 0.22 * z, z], 0.041, inox)
    }
    quad(
      [12.95, 0.264, 0.05],
      [13.96, 0.264, 0.05],
      [13.96, 0.026, 1.11],
      [12.95, 0.026, 1.11],
      0x5d6061,
    )
  } else {
    b(2.09, 3.644, 0.329, 4.336, 1.211, 0.62, steel)
    surface('hotelSign', -0.059, 3.064, 0.654, 4.248, 4.237)
    b(2.29, 8.96, 0.012, 4.86, 2.77, 0.011, 0x9d9c97)
    for (let j = 0; j < 3; j++)
      b(2.083, 0.269 - j * 0.092, 0.18 + j * 0.153, 3.81, 0.097, 0.321, shade)
    for (const x of [1.977, 2.186]) b(x, 1.529, 0.119, 0.036, 0.53, 0.135, 0xbab390)
    for (let j = 1; j < 8; j++) b(5.7 + j * 0.824, 8.714, 0.066, 0.052, 2.52, 0.124, steel)
    b(8.69, 10.254, 0.13, 7.51, 0.216, 1.17, 0x674533)
    b(8.69, 10.381, 0.14, 7.52, 0.086, 1.23, steel)
  }
}
