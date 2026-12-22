// Drawn storefront artwork for the older views from Pagador to Potosí.
// Fraction along frontage, centre height, width, height and stand-off in metres.
// Keep the lettering on one atlas so every panel adds just four vertices.
import * as T from 'three'
import { isPhone, lazyCanvasTexture } from './gpuMemory'

const signs = [
  [1701, 0.695, 3.021, 2.484, 1.021, 0.637, 'JHACIEL - CEL', 'tigo', '#2a3967'],
  [1701, 0.694, 2.396, 2.548, 0.243, 0.996, 'AQUÍ TIGO', '', '#d2d8d3', '#244e99'],
  [1701, 0.897, 2.812, 1.769, 0.612, 0.44, 'H-D', 'LACOSTE    POLO    DIESEL', '#dce0d5', '#27523e'],
  [1725, 0.124, 2.967, 2.49, 0.762, 0.428, 'SAMSUNG', 'VENTA DE CELULARES', '#3882af'],
  [1725, 0.708, 2.93, 2.762, 0.79, 0.408, 'REY SHOPPING', 'ACCESORIOS', '#30305f'],
  [1725, 0.919, 2.742, 1.076, 0.382, 0.431, 'Banco Unión', '', '#303562'],
  [1725, 0.656, 3.901, 2.757, 0.789, 0.381, 'aquí', '', '#edece9', '#3082af'],
  [-1719, 0.381, 3.779, 4.03, 1.004, 0.409, 'VIVA', 'MEG@NET', '#b8c54d'],
  [-1719, 0.387, 2.584, 4.003, 0.213, 0.992, 'VIVA  VIVA  VIVA  VIVA', '', '#aaba4f'],
  [-1738, 0.572, 4.545, 5.79, 1.556, 0.55, 'MODA EN PIE', 'Calzados de confort', '#254061'],
  [-1738, 0.625, 2.972, 4.28, 0.653, 0.378, 'MODA EN PIE', 'Calzados de confort', '#21568e'],
  [1738, 0.829, 3.899, 3.683, 0.923, 0.491, 'FUJI COLOR', 'FOTOS DIGITALES    # 357', '#258350'],
  [1738, 0.969, 3.592, 0.894, 0.462, 0.529, 'Nikon', '', '#ffcf41', '#201e21'],
  [
    1738,
    0.219,
    2.897,
    6.652,
    0.705,
    0.526,
    'Tip Top',
    'HELADOS    •    CONFITERÍA',
    '#c28382',
    '#244737',
  ],
  [1752, 0.49, 3.302, 2.397, 0.893, 0.424, 'BOLÍVAR', 'E D I F I C I O', '#5094cb', '#173352'],
  [1752, 0.834, 2.994, 3.872, 0.773, 0.357, 'Zona Casual', 'MODA', '#931d57'],
  [-1752, 0.087, 3.817, 2.816, 1.219, 0.861, 'ARCÁNGEL', 'MIGUEL', '#512626', '#f5dfa6'],
  [-1752, 0.626, 2.992, 5.873, 0.731, 0.423, 'Zona Casual', '', '#98bcbf', '#305969'],
  [-1752, 0.463, 1.781, 1.054, 1.538, 0.451, 'Zona Casual', 'MODA', '#488eaa'],
  [-1768, 0.123, 3.013, 2.019, 1.167, 0.403, 'INTERNET', 'FOTOCOPIAS', '#e1c99c', '#824135'],
  [-1768, 0.547, 3.39, 5.238, 0.974, 0.414, 'NUEVA CEL', 'tigo', '#375087'],
  [-1768, 0.884, 3.391, 3.285, 0.842, 0.715, 'GREYMAR CELL', 'tigo', '#304a8d'],
  [-1768, 0.884, 2.682, 3.285, 0.541, 0.835, 'Aquí Tigo', '', '#e8e6d9', '#213f66'],
  [1763, 0.634, 2.984, 2.226, 0.491, 0.426, 'OUTDOOR', 'ACCESORIOS', '#347391'],
  [1763, 0.411, 2.984, 2.369, 0.485, 0.425, 'SPORT', 'EQUIPAMIENTO', '#d5e1db', '#3d504b'],
  [1772, 0.188, 3.143, 3.544, 1.007, 0.389, 'R-DUS CEL', 'tigo', '#2365a3'],
  [1772, 0.514, 3.163, 2.431, 0.971, 0.415, 'mayorista', 'autorizado', '#e7ddc5', '#183962'],
  [1780, 0.287, 3.224, 3.553, 1.151, 0.415, 'Silvia', 'Moda & Stilo', '#af2438'],
  [1787, 0.119, 3.063, 2.426, 0.913, 0.444, 'VIVA', 'YAJCEL', '#e0e4d2', '#4e964b'],
  [-1779, 0.138, 3.378, 2.324, 1.582, 0.439, 'Canela', 'MODA', '#6a3f33'],
  [-1794, 0.541, 3.45, 3.337, 0.819, 0.503, 'Abdías López', '', '#eeebe0', '#25517d'],
  [-1808, 0.315, 3.073, 2.475, 0.739, 0.487, 'Bata', '', '#e8dfcf', '#ac2735'],
  [
    1808,
    0.814,
    2.987,
    3.435,
    0.771,
    0.411,
    'ROCK MANIA',
    'Poleras   •   Rock   •   Punk',
    '#202326',
    '#b8ac9e',
  ],
  [1808, 0.677, 1.339, 1.011, 1.762, 0.503, 'PERSONALIZA', 'TUS TAZAS', '#195495'],
  [1814, 0.859, 3.027, 3.137, 0.681, 0.423, 'VIVA', '', '#abc145'],
  [1829, 0.419, 3.131, 3.432, 1.012, 0.419, 'entel', 'Líder en telecomunicaciones', '#e4e5dd'],
  [1829, 0.641, 1.514, 1.497, 1.452, 0.474, 'entel', '', '#e4e5dd'],
  [-1829, 0.194, 3.476, 4.153, 1.416, 0.677, 'Zona Infantil', 'Divierte tu mundo', '#e7e0ca'],
  [
    -1829,
    0.539,
    3.238,
    3.272,
    0.906,
    0.457,
    'FhusionCel',
    'Protectores de pantalla y estuches',
    '#32536b',
  ],
  [-1843, 0.411, 3.143, 3.372, 0.927, 0.43, 'ESCENCIA SPA MEDICO', 'ESM', '#d1d2c9', '#883d75'],
  [1842, 0.69, 3.179, 7.624, 1.228, 0.517, 'Punto tigo', 'ACHO CEL', '#226a99'],
  [1842, 0.389, 1.396, 1.458, 1.946, 0.497, 'ACCICELL', 'TELEFONÍA', '#d3463a'],
  [1842, 0.965, 1.412, 1.171, 1.942, 0.51, 'SERVICIO', 'TÉCNICO', '#b13936'],
  [1856, 0.481, 3.016, 4.128, 0.764, 0.437, 'entel', 'www.entel.bo', '#eceadc'],
  [1856, 0.322, 1.491, 0.989, 2.179, 0.418, 'TÉCNICO', 'CELULARES', '#e1c137', '#282d4c'],
  [1867, 0.395, 3.026, 6.151, 0.901, 0.404, 'Los Andes ProCredit', '', '#eeeae2', '#aa3440'],
  [1873, 0.507, 3.945, 2.596, 1.041, 0.938, 'Mary', 'Uñas Bonitas', '#78382e', '#e3bb9b'],
  [1873, 0.511, 2.98, 2.284, 0.756, 0.537, 'GALERÍA', 'IRMA', '#322d42', '#f0c74b'],
  [1873, 0.842, 3.133, 1.967, 0.791, 0.506, 'HILDA', 'tigo', '#243c6a'],
  [-1887, 0.231, 3.001, 3.813, 0.832, 0.408, 'VIVA', 'Estás vivo', '#b8c448'],
]

const paper = '#f7f1e8'
function draw(ctx, [m, u, y, w, h, d, title, sub, bg, ink = paper]) {
  const c = ctx
  function rect(x, y, sx, sy, color) {
    c.fillStyle = color
    c.fillRect(x, y, sx, sy)
  }
  function oval(x, y, r, s, color) {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, r, s, 0, 0, Math.PI * 2)
    c.fill()
  }
  function label(str, x, y, width, size, col = ink, font = 'bold', family = 'Arial') {
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.font = font + ' ' + size + 'px ' + family
    c.fillStyle = col
    c.fillText(str, x, y, width)
  }
  function ramp(a, b) {
    const g = c.createLinearGradient(0, 0, 0, 160)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    return g
  }
  function line(points, width, col) {
    c.beginPath()
    c.strokeStyle = col
    c.lineWidth = width
    c.lineCap = 'round'
    c.lineJoin = 'round'
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
    c.stroke()
  }
  const rainbow = ['#d04c46', '#fcbd4e', '#7faf51', '#2d8d9a', '#7563ad']
  rect(0, 0, 480, 160, bg)
  rect(0, 0, 480, 160, ramp('#ffffff18', '#1f1c2b29'))
  if (title === 'ARCÁNGEL') {
    rect(0, 0, 480, 160, '#873f3c')
    rect(33, 15, 414, 131, '#402d2d')
    rect(22, 26, 436, 109, '#402d2d')
    label('EDIFICIO', 240, 35, 168, 22, ink, 'bold', 'Georgia')
    for (const [str, y] of [
      [title, 76],
      [sub, 118],
    ]) {
      label(str, 243, y + 3, 363, 39, '#1f1816', 'bold', 'Georgia')
      label(str, 240, y, 363, 39, ink, 'bold', 'Georgia')
    }
  } else if (title === 'Aquí Tigo') {
    for (let i = 0; i < 8; i++) oval(15 + 32 * i, 41 + (i % 2) * 72, 26, 53, rainbow[i % 5])
    label(title, 361, 74, 177, 69, ink, 'normal')
    rect(0, 136, 480, 24, ink)
    for (let i = 0; i < 19; i++) label('GO', 15 + i * 25, 149, 19, 16, paper)
  } else if (title === 'FhusionCel') {
    rect(5, 6, 470, 148, '#37556b')
    for (let k = 0; k < 3; k++) {
      rect(338 + k * 42, 19, 36, 63, '#161d25')
      rect(343 + k * 42, 24, 26, 46, rainbow[k + 1])
    }
    label(title, 166, 51, 307, 64, paper, 'bold', 'Georgia')
    label(title, 166, 51, 299, 61, '#ce4440', 'bold', 'Georgia')
    label(sub, 240, 104, 442, 25, '#f1d77e')
    label('Audífonos · Cargadores · Memorias · Baterías', 240, 134, 421, 21, '#f1d77e')
  } else if (title === 'VIVA') {
    oval(468, 108, 125, 148, '#245192')
    oval(384, 145, 42, 38, ink)
    label(sub, 91, 75, 164, 34, '#36505c', 'italic')
    line(
      [
        [181, 58],
        [216, 97],
        [253, 57],
      ],
      13,
      ink,
    )
    line(
      [
        [247, 97],
        [286, 57],
        [322, 97],
        [356, 57],
      ],
      13,
      ink,
    )
    label('estás vivo', 309, 124, 116, 21, '#344c48', 'normal')
  } else if (title === 'entel') {
    const tall = h > w * 0.6
    if (!tall) {
      for (let i = 0; i < 4; i++) {
        const x = [46, 119, 368, 436][i]
        const y = 68 + (i % 2) * 32
        oval(x, y, 34, 24, ['#ae393d', '#2772a3', '#464347', '#cf893f'][i])
        label(['móvil', '10', '4G', 'ancha'][i], x, y, 59, 19, paper)
      }
      label(sub, 240, 142, 259, 19, '#4c5961', 'normal')
    }
    const r = tall ? 218 : 98
    oval(240, 76, r, 66, '#4485a2')
    oval(240, 76, r - 6, 62, '#e1effa')
    oval(240, 76, r - 9, 59, ramp('#66b4db', '#12447a'))
    if (tall) {
      c.save()
      c.scale(2.6, 1)
      label('entel', 240 / 2.6, 78, 128, 54, paper, 'italic')
      c.restore()
    } else label('entel', 240, 78, r * 1.56, 52, paper, 'italic')
    line(
      [
        [254, 52],
        [276, 36],
        [291, 32],
      ],
      4,
      paper,
    )
  } else if (title === 'MODA EN PIE' && y > 4) {
    rect(0, 0, 480, 160, ramp('#263c5b', '#97aeb4'))
    rect(392, 0, 88, 160, '#a13d68')
    label(title, 188, 26, 340, 42, paper)
    label(sub, 291, 58, 172, 21, '#e3dede', 'normal')
    label('El regalo que', 307, 86, 148, 23, '#1d2431', 'normal')
    label('papá va a usar', 284, 107, 184, 23, '#1d2431', 'normal')
    label('todos los días', 310, 130, 141, 17, '#1d2431', 'normal')
    oval(107, 129, 92, 14, '#354545')
    line(
      [
        [47, 108],
        [74, 88],
        [104, 106],
        [148, 77],
        [170, 89],
      ],
      52,
      '#99ab90',
    )
    line(
      [
        [32, 120],
        [91, 126],
        [158, 115],
        [177, 109],
      ],
      17,
      '#daddbf',
    )
    line(
      [
        [66, 77],
        [96, 101],
        [157, 75],
      ],
      13,
      '#465144',
    )
    for (const j of [0, 1])
      line(
        [
          [409, 31 + j * 75],
          [433, 45 + j * 75],
          [461, 54 + j * 75],
        ],
        19,
        '#332d36',
      )
  } else if (sub === 'tigo' || title === 'Punto tigo') {
    const x = sub === 'tigo' ? 344 : 206
    label(
      sub === 'tigo' ? title : 'Punto',
      sub === 'tigo' ? 133 : 65,
      84,
      sub === 'tigo' ? 236 : 98,
      38,
      paper,
      'normal',
    )
    if (sub === 'tigo')
      for (let j = 0; j < 6; j++) oval(441 + 21 * Math.sin(4 * j), j * 31, 21, 24, rainbow[j % 5])
    oval(x, 79, 79, 71, paper)
    oval(x, 79, 76, 68, bg)
    label('tigo', x, 77, 134, 62, paper)
    line(
      [
        [x + 2, 108],
        [x + 14, 115],
        [x + 37, 112],
      ],
      5,
      paper,
    )
    if (title === 'Punto tigo') label(sub, 379, 80, 176, 38, '#b3def0')
  } else if (title === 'Zona Infantil') {
    rect(0, 0, 480, 160, ramp('#ece1d7', '#58a4c3'))
    rect(37, 17, 99, 36, '#658949')
    label('Zona', 85, 37, 84, 28, paper, 'italic bold', 'Georgia')
    ;[...'Infantil'].forEach((v, i) => label(v, 56 + i * 37, 81, 39, 70, rainbow[i % 5]))
    rect(76, 113, 218, 32, '#72a344')
    label(sub, 183, 130, 212, 22)
    for (let j = 0; j < 29; j++)
      oval(389 + 62 * Math.cos(j * 57), 80 + 52 * Math.sin(31 * j), 11, 10, rainbow[j % 5])
  } else if (title === 'Canela') {
    label(title, 236, 24, 271, 31, '#ffdcca', 'italic', 'Georgia')
    for (let j = 0; j < 4; j++) {
      const x = 72 + j * 113
      oval(x, 56, 25, 11, '#d39f7e')
      line(
        [
          [x - 16, 89],
          [x - 28, 143],
        ],
        19,
        '#222633',
      )
      line(
        [
          [x + 16, 89],
          [x + 28, 143],
        ],
        19,
        '#222633',
      )
      rect(x - 36, 67, 72, 42, rainbow[j])
      for (let k = 0; k < 3; k++) rect(x - 36, 72 + k * 12, 72, 4, paper)
    }
  } else if (h > w * 0.65 && title !== 'Zona Casual') {
    label(title, 240, 22, 424, 28)
    label(sub, 238, 46, 381, 21)
    for (let i = 0; i < 6; i++) {
      const x = 49 + (i % 3) * 142,
        y = 61 + Math.floor(i / 3) * 46
      rect(x, y, 103, 42, '#3b3940')
      rect(x + 6, y + 3, 91, 32, ramp('#ee7a48', '#568aca'))
      for (let k = 0; k < 8; k++)
        rect(x + 13 + 19 * (k % 4), y + 6 + 14 * Math.floor(k / 4), 14, 8, rainbow[(k + i) % 5])
    }
  } else if (title === 'BOLÍVAR' || title === 'ESCENCIA SPA MEDICO') {
    label(sub, 240, 42, 257, 41, ink, title === 'BOLÍVAR' ? 'bold' : 'italic bold', 'Georgia')
    label(title, 242, 105, 441, 68, '#45333173')
    label(title, 238, 101, 441, 68, ink)
  } else if (title === 'Los Andes ProCredit') {
    for (let i = 0; i < 4; i++) {
      oval(48 + i * 4, 72 + 9 * i, 31 - 3 * i, 55 - 6 * i, rainbow[i])
      oval(51 + i * 4, 77 + 9 * i, 31 - 3 * i, 55 - 6 * i, bg)
    }
    label(title, 279, 78, 366, 59, ink, 'italic bold', 'Georgia')
    rect(88, 127, 369, 3, ink)
  } else if (title === 'FUJI COLOR') {
    label(title, 242, 59, 427, 78, '#fff5da')
    label(title, 242, 59, 417, 73, '#ae3647')
    label(sub, 240, 122, 327, 34, ink, 'bold', 'Georgia')
  } else {
    const script = ['Mary', 'Silvia', 'Bata', 'Zona Casual', 'Tip Top'].includes(title)
    const face = script ? 'Georgia' : 'Arial',
      font = script ? 'italic bold' : 'bold'
    label(title, 243, sub ? 61 : 83, 438, sub ? 72 : 98, '#2417167e', font, face)
    label(title, 239, sub ? 57 : 79, 438, sub ? 72 : 98, ink, font, face)
    if (sub) label(sub, 238, 120, 395, 36, ink, font, face)
  }
  rect(0, 0, 480, 3, '#ffffed7c')
  rect(0, 157, 480, 3, '#23181b8c')
}

export function bolivarSigns(scene, coarse) {
  const dim = isPhone() ? 768 : coarse ? 1024 : 2048
  const rows = Math.ceil(signs.length / 4)
  const vertices = [],
    indices = [],
    uv = []
  function attach(key, a, b, u, v, W) {
    for (let j = 0; j < signs.length; j++) {
      const [id, x, y, w, h, d] = signs[j]
      if (id !== key) continue
      const k = vertices.length / 3
      for (const [s, t] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]) {
        const dx = W * (0.5 - x) + w * (0.5 - s)
        vertices.push(a + u * dx + v * d, y + h * (0.5 - t), b + v * dx - u * d)
        uv.push(((j % 4) + 0.009 + s * 0.982) / 4, 1 - (Math.floor(j / 4) + 0.025 + t * 0.95) / rows)
      }
      indices.push(k, k + 2, k + 1, k, k + 3, k + 2)
    }
  }
  function finish() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const tex = lazyCanvasTexture(
      () => {
        const canvas = document.createElement('canvas')
        const C = canvas.getContext('2d')
        canvas.width = canvas.height = dim
        const size = canvas.width / 4,
          rh = canvas.height / rows
        signs.forEach((sign, i) => {
          C.save()
          C.translate((i % 4) * size, Math.floor(i / 4) * rh)
          C.scale(size / 480, rh / 160)
          C.beginPath()
          C.rect(0, 0, 480, 160)
          C.clip()
          draw(C, sign)
          C.restore()
        })
        return canvas
      },
      (t) => {
        t.colorSpace = T.SRGBColorSpace
        t.anisotropy = 4
      },
    )
    const mat = new T.MeshLambertMaterial({ map: tex, side: T.DoubleSide })
    const panel = new T.Mesh(geo, mat)
    panel.name = 'Letreros entre Pagador y Potosí'
    panel.receiveShadow = true
    scene.add(panel)
    return () => {
      scene.remove(panel)
      geo.dispose()
      tex.dispose()
      mat.dispose()
    }
  }
  return { attach, finish }
}

export function signFrames(key, W, box) {
  for (const [id, u, y, w, h, d] of signs) {
    if (id !== key) continue
    const x = W * (0.5 - u)
    box(x, y, d - 0.095, w + 0.03, h + 0.029, 0.158, 0x676056)
    for (const s of [-1, 1]) box(x + w * 0.422 * s, y, d * 0.487, 0.074, 0.129, d * 0.904, 0x615447)
  }
}
