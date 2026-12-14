// Alzados de la esquina de Adolfo Mier y Presidente Montes. El óculo
// de la ochava se apoya en dos pilastras y los laterales tienen sus
// propios vanos rectos, con un acceso de vidrio en el lado de Mier.
export function bankPaint(corner, { c, rect, grad, text, w, h, r }) {
  const n = corner ? 1 : 4,
    span = w / n
  grad(0, 0, w, h, ['#b29572', '#ebd49f', '#e9d1a2', '#f4deb4', '#feecc2', '#deb888'])
  grad(0, 0, w, 1.47, ['#675f4d', '#7c715b', '#84795f'])
  for (let x = 0; x < w; x += 0.73) {
    rect(x, 0, 0.018, 1.47, '#514630')
    rect(x + 0.018, 0.02, 0.011, 1.45, '#958d79')
  }
  const ellipse = (x, y, rx, ry, col) => {
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI)
    c.fillStyle = col
    c.fill()
  }
  for (const y of [6.34, 12.58, 14.08]) grad(0, y - 0.68, w, 0.65, ['#5a412000', '#5a412062'])
  for (let i = 0; i < n; i++) {
    const x = span * (i + 0.5)
    for (const d of [-1, 1]) {
      const a = x + d * (span * 0.5 - 0.28)
      grad(a - 0.3, 3.94, 0.6, 2.65, ['#61452700', '#61452749', '#61452700'], false)
      grad(a - 0.19, 6.42, 0.38, 5.965, ['#64451e00', '#64451e66', '#64451e00'], false)
    }
    const top = corner ? 11.11 : 11.063
    const rx = corner ? 1.193 : 0.646
    grad(x - rx - 0.19, 6.51, 2 * rx + 0.38, top - 6.54, ['#a17c4e', '#dcc59b', '#ad8956'], false)
    grad(x - rx, 6.55, rx * 2, top - 6.55, ['#30212c', '#36242c', '#201c26', '#241c24'])
    for (let j = -1; j <= 1; j++) {
      const a = x + j * rx * 0.625
      grad(a - rx * 0.283, 6.58, rx * 0.56, top - 6.61, [
        '#443436',
        '#373034',
        '#3e3037',
        '#222434',
        '#181720',
      ])
      for (let k = 0; k < 12; k++)
        rect(a + rx * (k / 12 - 0.5) * 0.55, 6.61, 0.016, 3.45, '#b28e6b18')
    }
    for (let k = 1; k < 6; k++) rect(x - rx, 6.59 + 0.721 * k, 2 * rx, 0.047, '#422520')
    if (corner) {
      ellipse(x, 10.362, 1.37, 1.218, '#b29c6d')
      ellipse(x, 10.362, 1.218, 1.111, '#281c16')
      ellipse(x, 10.362, 1.16, 1.053, '#202536')
      for (let j = 1; j < 4; j++) rect(x - 1.08, 10.34 + (j - 2) * 0.38, 2.16, 0.052, '#442225')
      text('Mercantil Santa Cruz', x, 11.983, 0.397, '#344433', 3.36, '900 100px Arial')
    }
    const base = corner ? 0.19 : 1.54,
      width = corner ? 2.11 : 1.807
    grad(
      x - width / 2 - 0.119,
      base,
      width + 0.238,
      3.951 - base,
      ['#8b6944', '#d3bb90', '#8b6944'],
      false,
    )
    grad(x - width / 2, base, width, 4.01 - base, [
      '#171613',
      '#272525',
      '#141211',
      '#383532',
      '#19151a',
      '#242532',
    ])
    c.beginPath()
    c.moveTo(x - width * 0.5, 3.969)
    for (const side of [-1, 1]) {
      const coords = [
        [0.47, 3.94],
        [0.418, 4.04],
        [0.428, 4.187],
        [0.39, 4.396],
        [0.297, 4.586],
        [0.225, 4.763],
        [0.222, 5.206],
      ]
      for (const [dx, y] of side < 0 ? coords : coords.reverse()) c.lineTo(x + side * dx * width, y)
    }
    c.lineTo(x + width * 0.5, 3.969)
    c.fillStyle = '#19242c'
    c.fill()
    for (let j = -6; j < 7; j++) {
      c.beginPath()
      c.moveTo(x, 3.83)
      c.lineTo(x + j * 0.117, 5.13 - Math.max(0, Math.abs(j) - 3) * 0.286)
      c.strokeStyle = '#121617'
      c.lineWidth = 0.024
      c.stroke()
    }
    for (let j = 0; j < 31; j++) {
      const a = x + (r() - 0.5) * 1.512
      rect(
        a,
        base + 0.5 + r() * 0.966,
        0.009 + r() * 0.143,
        0.013 + r() * 0.068,
        ['#eee3aa69', '#c8934237', '#d3c68b22'][j % 3],
      )
    }
    if (corner) {
      for (const j of [-1, 1]) {
        rect(x + j * 0.45 - 0.43, 1.11, 0.835, 1.57, '#201e1e')
        rect(x + j * 0.45 - 0.38, 1.44, 0.756, 0.421, '#353438')
        for (let k = 0; k < 3; k++) {
          const a = x + j * 0.478 - 0.351 + k * 0.24
          rect(a, 2.064 + k * 0.026, 0.195, 0.265, '#e1dcca')
          for (let l = 0; l < 5; l++)
            rect(a + 0.024, 2.117 + k * 0.026 + 0.026 * l, 0.134, 0.008, '#5d5752')
        }
      }
      rect(x + 1.309, 2.637, 0.454, 0.29, '#312925')
      for (let k = 0; k < 4; k++) rect(x + 1.363, 2.719 + 0.039 * k, 0.35, 0.014, '#a58551')
    } else {
      for (let j = -4; j <= 4; j++) {
        for (let k = 0; k < 6; k++) {
          const a = x + j * 0.188,
            b = 1.752 + k * 0.377
          c.beginPath()
          c.ellipse(a, b, 0.094, 0.211, (k + j) % 2 ? 0.29 : -0.29, 0, 2 * Math.PI)
          c.strokeStyle = '#090c0b'
          c.lineWidth = 0.025
          c.stroke()
          ellipse(a, b, 0.028, 0.036, '#635640')
        }
      }
    }
  }
  for (let i = 0; i < 3800 * n; i++)
    rect(r() * w, r() * h, 0.031 * r(), 0.103 * r(), i % 2 ? '#46260618' : '#fffcde27')
}

export function bankDetails({ b, wire, quad, scroll, band, width, corner, mier }) {
  const n = corner ? 1 : 4,
    bay = width / n
  const pale = 0xebd6a9,
    white = 0xfff5df,
    sandstone = 0xd7b77c,
    iron = 0x191b19,
    oak = 0x402823
  // Graduación del zócalo, cornisa, antepecho y molduras del parapeto.
  for (const [y, dy, d, col] of [
    [1.469, 0.045, 0.084, 0x958365],
    [6.17, 0.1, 0.43, sandstone],
    [6.309, 0.12, 0.554, pale],
    [6.405, 0.073, 0.58, 0xf2dfbd],
    [12.483, 0.112, 0.28, pale],
    [12.58, 0.076, 0.397, white],
    [12.698, 0.132, 0.47, sandstone],
    [13.847, 0.119, 0.654, sandstone],
    [13.936, 0.099, 0.681, pale],
    [14.068, 0.157, 0.84, sandstone],
    [14.192, 0.071, 0.91, pale],
    [14.92, 0.108, 0.327, sandstone],
  ])
    if (!corner || y > 2) band(y, dy, d * 0.36, d, col)
  function rosette(x, y, d, size) {
    for (let i = 0; i < 10; i++) {
      const point = (t, rad, z) => [
        x + size * Math.cos(t) * rad,
        y + size * Math.sin(t) * rad,
        d + size * z,
      ]
      const a = (i * Math.PI) / 5
      quad(
        point(a, 0, 0),
        point(a - 0.406, 0.512, 0.27),
        point(a, 1, 0.15),
        point(a + 0.406, 0.512, 0.27),
        white,
      )
    }
    b(x, y, d + 0.036, size * 0.5, size * 0.5, 0.062, 0xebd5ac)
  }
  // Ménsulas de piedra labradas con una hoja estriada en voladizo.
  function bracket(x, y, s) {
    const profile = [
      [0, 0.18],
      [0.22, 0.235],
      [0.39, 0.362],
      [0.53, 0.48],
      [0.764, 0.526],
      [1.247, 0.475],
      [1.485, 0.539],
      [1.709, 0.657],
      [1.817, 0.712],
    ]
    b(x, y + s * 0.943, 0.19, 0.465 * s, 1.87 * s, 0.275, pale)
    for (let j = 1; j < profile.length; j++) {
      const [lo, a] = profile[j - 1],
        [hi, e] = profile[j]
      const p = (u, v, d) => [x + u * s, y + v * s, 0.196 + d * s * 0.71]
      for (const k of [-1, 1])
        quad(
          p(k * 0.223, lo, 0),
          p(k * 0.223, lo, a),
          p(k * 0.223, hi, e),
          p(k * 0.223, hi, 0),
          pale,
        )
      quad(p(-0.223, lo, a), p(0.223, lo, a), p(0.223, hi, e), p(-0.223, hi, e), white)
      for (let i = -2; i <= 2; i++)
        wire(
          p(i * 0.078 - 0.015, lo, a + 0.012),
          p(i * 0.078 - 0.015, hi, e + 0.012),
          0.033 * s,
          i % 2 ? 0xdccbb0 : white,
        )
    }
    for (const l of [-1, 1])
      scroll(
        x + l * 0.124 * s,
        y + 1.487 * s,
        0.218 + 0.491 * s,
        0.089 * s,
        0.146 * s,
        0.035 * s,
        white,
      )
    rosette(x, y + 0.138 * s, 0.34 + 0.043 * s, 0.149 * s)
    b(x, y + 1.813 * s, 0.398, 0.558 * s, 0.083, 0.655 * s, white)
    b(x, y + 1.891 * s, 0.41, 0.47 * s, 0.062, 0.693 * s, pale)
  }
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * bay
    const rx = corner ? 1.19 : 0.646,
      ww = corner ? 2.11 : 1.807
    for (const k of [-1, 1]) {
      const edge = x + k * bay * 0.5
      b(edge - k * 0.127, 7.961, 0.083, 0.254, 8.847, 0.256, pale)
      b(edge - k * 0.134, 2.623, 0.064, 0.268, 2.25, 0.182, pale)
      b(edge - k * 0.136, 0.777, 0.075, 0.27, 1.36, 0.162, 0x887862)
      b(x + k * (rx + 0.122), 8.903, 0.064, 0.239, 4.959, 0.29, pale)
      b(x + k * (rx + 0.016), 8.84, 0.079, 0.038, 4.481, 0.17, sandstone)
      b(
        x + k * (ww * 0.5 + 0.109),
        corner ? 2.123 : 2.765,
        0.083,
        0.184,
        corner ? 3.706 : 2.45,
        0.277,
        pale,
      )
      // Perfil de la abertura encima de las rejas.
      const curve = [
        [0.55, 3.95],
        [0.47, 3.95],
        [0.427, 4.07],
        [0.422, 4.2],
        [0.39, 4.377],
        [0.314, 4.55],
        [0.244, 4.721],
        [0.221, 4.896],
        [0.221, 5.191],
      ]
      for (let a = 1; a < curve.length; a++) {
        const pt = (i, w, d) => [x + k * (ww * curve[i][0] + w), curve[i][1], d]
        quad(pt(a - 1, 0, 0.16), pt(a, 0, 0.16), pt(a, 0.081, 0.16), pt(a - 1, 0.081, 0.16), pale)
        quad(pt(a - 1, 0, 0.16), pt(a, 0, 0.16), pt(a, 0, 0), pt(a - 1, 0, 0), sandstone)
      }
      rosette(x + k * (ww * 0.22 + 0.163), 5.089, 0.204, 0.158)
      for (let a = 0; a < 3; a++)
        rosette(x + k * (ww * 0.461 - 0.063 * a), 3.986 + a * 0.081, 0.187, 0.083)
      b(x + k * (ww * 0.28), 4.407, 0.066, 0.025, 0.831, 0.03, iron)
      for (let l of [-1, 1])
        scroll(x + k * 0.219 + l * 0.106, 4.367, 0.071, 0.111, 0.303, 0.018, iron)
    }
    b(x, 5.282, 0.037, 1.29, 0.146, 0.209, pale)
    b(x, 5.21, 0.104, 1.19, 0.03, 0.184, sandstone)
    if (!corner) {
      b(x, 11.226, 0.128, 1.813, 0.295, 0.264, pale)
      b(x, 11.03, 0.093, 1.339, 0.097, 0.192, oak)
      b(x, 8.77, 0.068, 0.049, 4.46, 0.097, oak)
      for (let j = 0; j < 5; j++) b(x, 7.29 + j * 0.728, 0.052, rx * 2, 0.052, 0.104, oak)
    }
    for (const k of [-1, 0, 1]) {
      const t = x + k * bay * 0.318
      b(t, 13.323, 0.149, 0.244, 0.99, 0.164, pale)
      b(t, 13.048, 0.289, 0.311, 0.193, 0.213, white)
      b(t, 12.89, 0.247, 0.286, 0.092, 0.193, white)
      b(t, 13.631, 0.257, 0.126, 0.41, 0.127, white)
    }
    b(x, 6.49, 0.31, bay - 0.13, 0.147, 0.696, sandstone)
    b(x, 6.612, 0.373, bay - 0.061, 0.104, 0.75, white)
    b(x, 7.453, 0.622, bay, 0.089, 0.215, pale)
    b(x, 7.534, 0.611, bay, 0.089, 0.26, white)
    for (let i = -5; i <= 5; i++) {
      const a = x + ((bay - 0.42) / 11) * i
      b(a, 7.019, 0.599, 0.063, 0.782, 0.075, white)
      for (const [y, dx, dy] of [
        [6.737, 0.126, 0.146],
        [6.86, 0.155, 0.124],
        [6.965, 0.112, 0.093],
        [7.29, 0.104, 0.081],
        [7.374, 0.146, 0.092],
      ])
        b(a, y, 0.598, dx, dy, dx, white)
    }
    if (j === 0) bracket(0.252, 4.455, 1)
    const end = j === n - 1 ? width - 0.253 : (j + 1) * bay
    bracket(end, 4.455, 1)
    for (const at of j === 0 ? [0.257, end] : [end]) {
      b(at, 6.964, 0.572, 0.311, 0.934, 0.344, pale)
      for (const h of [6.777, 7.073, 7.365]) rosette(at, h, 0.752, 0.105)
      b(at, 7.525, 0.574, 0.397, 0.136, 0.386, pale)
    }
    if (!corner) {
      if (mier && j === n - 1) {
        // Vestíbulo acristalado en el último vano de Mier.
        b(x, 1.567, 0.036, 1.809, 2.843, 0.11, 0x31413f)
        b(x, 1.569, 0.092, 1.616, 2.473, 0.065, 0x525753)
        for (const l of [-1, 0, 1]) {
          b(x + l * 0.809, 1.523, 0.238, 0.055, 2.721, 0.154, 0x9e9986)
          scroll(x + l * 0.436, 1.526, 0.297, 0.091, 0.086, 0.014, 0xc3d3ce)
        }
        for (const y of [0.208, 1.511, 2.72, 2.864]) b(x, y, 0.181, 1.724, 0.064, 0.207, 0xb3ab96)
        continue
      }
      for (let i = -4; i <= 4; i++) {
        const a = x + i * 0.189
        b(a, 2.76, 0.087, 0.027, 2.418, 0.039, iron)
        for (let k = 0; k < 3; k++) scroll(a, 1.917 + k * 0.786, 0.112, 0.113, 0.293, 0.023, iron)
      }
      for (let i = 0; i < 6; i++) b(x, 1.615 + i * 0.456, 0.076, 1.781, 0.026, 0.052, iron)
      continue
    }
    // Óculo, jambas, montantes y copete con relieve.
    for (let i = 0; i < 56; i++) {
      function pt(j, d, z) {
        const a = (j * Math.PI) / 28
        return [x + (1.179 + d) * Math.cos(a), 10.362 + (1.084 + d) * Math.sin(a), z]
      }
      if (i < 38 || i > 45) {
        quad(
          pt(i, 0, 0.203),
          pt(i + 1, 0, 0.203),
          pt(i + 1, 0.161, 0.203),
          pt(i, 0.161, 0.203),
          pale,
        )
        quad(pt(i, 0, 0.203), pt(i + 1, 0, 0.203), pt(i + 1, 0, 0), pt(i, 0, 0), sandstone)
        wire(pt(i, -0.031, 0.041), pt(i + 1, -0.031, 0.041), 0.041, oak)
      }
      if (i > 4 && i < 24) {
        quad(
          pt(i, 0.092, 0.218),
          pt(i + 1, 0.092, 0.218),
          pt(i + 1, 0.275, 0.218),
          pt(i, 0.275, 0.218),
          white,
        )
        if (i % 2 === 0) rosette(...pt(i, 0.168, 0.227), 0.119)
      }
    }
    for (const k of [-1, 1]) {
      const a = x + k * 0.457
      b(a, 8.434, 0.154, 0.204, 2.231, 0.335, pale)
      for (const y of [7.516, 7.627, 9.314, 9.46]) b(a, y, 0.243, 0.313, 0.11, 0.323, white)
      for (let j = -1; j <= 1; j++) rosette(a + 0.109 * j, 9.488 + 0.065 * k * j, 0.39, 0.127)
      b(a, 10.337, 0.061, 0.058, 1.946, 0.122, oak)
      b(x + k * 0.802, 8.411, 0.058, 0.044, 2.221, 0.116, oak)
      b(x + k * 1.017, 2.062, 0.071, 0.092, 3.756, 0.217, oak)
      b(x + k * 0.09, 1.71, 0.111, 0.033, 0.548, 0.094, 0xab925a)
    }
    for (let k = 0; k < 4; k++) b(x, 7.606 + k * 0.514, 0.075, 2.31, 0.056, 0.098, oak)
    b(x, 10.316, 0.071, 2.336, 0.065, 0.12, oak)
    b(x, 3.932, 0.093, 2.138, 0.093, 0.214, oak)
    b(x, 3.261, 0.09, 2.132, 0.106, 0.195, oak)
    b(x, 1.713, 0.067, 0.044, 3.024, 0.144, oak)
    b(x, 1.906, 0.119, 2.014, 0.083, 0.091, 0x30513d)
  }

  if (corner) {
    const x = width / 2
    scroll(x, 14.683, 0.526, 1.259, 1.367, 0.161, sandstone)
    for (let j = 0; j < 48; j++) {
      const pt = (t) => [x + Math.cos(t) * 1.235, 14.68 + Math.sin(t) * 1.319, 0.502]
      quad(
        [x, 14.68, 0.5],
        pt((j * Math.PI) / 24),
        pt(((j + 1) * Math.PI) / 24),
        [x, 14.68, 0.5],
        white,
      )
    }
    for (let y of [0.223, 0.128]) b(x, y, 0.39, 2.28, 0.102, 0.89 - y, 0x9f9484)
    for (const k of [-1, 1]) {
      b(x + k * 1.026, 1.968, 0.108, 0.136, 3.536, 0.245, oak)
      b(x + k * 0.09, 1.756, 0.128, 0.034, 0.724, 0.088, 0xc5ad7b)
    }
    b(x, 3.283, 0.111, 2.183, 0.115, 0.247, oak)
    wire([x, 8.28, 0.123], [x - 0.201, 9.51, 3.94], 0.046, 0x68492d)
    const flag = (i, u) => [
      x - 0.251 + 0.039 * Math.sin(i * 0.413) + 0.238 * u,
      9.44 - 0.198 * i,
      3.88 - u * 0.56 + 0.079 * Math.sin(i * 0.352 + u * 0.65),
    ]
    for (let i = 0; i < 23; i++)
      for (let j = 0; j < 3; j++) {
        const a = j / 3,
          b = (j + 1) / 3
        quad(
          flag(i, a),
          flag(i, b),
          flag(i + 1, b),
          flag(i + 1, a),
          [0x2c7546, 0xe4b63a, 0xaa332b][j],
        )
      }
  }
}
