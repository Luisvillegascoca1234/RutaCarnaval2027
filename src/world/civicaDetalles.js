// Junín closes the northern end of the view up the Avenida Cívica. The
// billboards are painted here, separately from the everyday shop fronts.
import { random } from './path'
import { plazaTrees } from './plazaTrees'
const { sin, cos, PI } = Math
const iron = 0x494544

function graphic(texture, west) {
  return texture(1024, 410, (c) => {
    const r = random(west ? 381 : 382)
    function fill(color, x, y, w, h) {
      c.fillStyle = color
      c.fillRect(x, y, w, h)
    }
    function label(t, x, y, h, width, color) {
      c.font = 'bold ' + h + 'px Arial'
      c.textAlign = 'center'
      c.fillStyle = color
      c.fillText(t, x, y, width)
    }
    function path(d, color) {
      c.fillStyle = color
      c.fill(new Path2D(d))
    }
    function grad(x, y, w, h, ...colors) {
      const g = c.createLinearGradient(x, y, w, h)
      colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v))
      return g
    }
    if (west) {
      fill(grad(122, 47, 894, 348, '#5e3f34', '#2f2420', '#372d2c', '#483938'), 0, 0, 1024, 410)
      for (let i = 0; i < 240; i++) {
        c.fillStyle = i % 3 ? '#edaf642b' : '#c5421a49'
        c.beginPath()
        c.arc(307 * r(), 410 * r(), 2 + 13 * r(), 0, PI * 2)
        c.fill()
      }
      for (let k = 0; k < 2; k++) {
        c.save()
        c.translate(682 + k * 129, 30 + k * 6)
        c.rotate(0.07 - k * 0.115)
        path(
          'M0 0H156L134 333Q79 345 24 333Z',
          grad(0, 0, 154, 0, '#faf4ea', '#998478', '#f5eee1', '#bda99b', '#8e827b', '#f4f0e7'),
        )
        path(
          'M9 34H148L126 309H32Z',
          grad(0, 0, 158, 0, '#785223', '#f3bf4c', '#d19740', '#e6bb67', '#563725'),
        )
        fill('#faf2e2', 8, 14, 142, 44)
        for (let j = 0; j < 240; j++) fill('#fff7c755', 30 + r() * 95, 44 + r() * 267, 2, 2)
        c.restore()
      }
      label('ORURO', 434, 137, 60, 346, '#f3dec3')
      label('VIVE LA FIESTA', 430, 207, 56, 434, '#fff5dc')
      fill('#c8b187', 269, 234, 321, 3)
      label('BOLIVIA', 430, 275, 27, 199, '#e0c3a0')
    } else {
      fill(grad(0, 0, 32, 410, '#efe7cf', '#c4d7dd', '#61aad2', '#e9dcca'), 0, 0, 1024, 410)
      path('M0 266L96 176L227 218L559 86L728 201L931 164L1024 209V410H0Z', '#8095aa')
      path('M322 185L559 86L702 181L551 138L584 173L514 133Z', '#dbe7ec')
      path('M0 269L219 228L471 263L859 150L1024 171V410H0Z', '#466882')
      path('M0 293Q470 256 1024 331V410H0Z', '#dfd2bf')
      for (let i = 0; i < 17; i++) fill('#b7b2ab', 0, 309 + 5 * i, 721 * r(), 2)
      for (let i = 0; i < 3; i++) {
        const x = 38 + i * 66,
          y = 97 + i * 39
        fill(grad(x, y, x + 60, y, '#585765', '#b9b4b2', '#f2dcd0', '#6a676a'), x, y, 59, 334 - y)
        fill('#373338', x - 3, y - 7, 65, 10)
        for (let k = 0; k < 5; k++) fill('#52484c', x, y + 39 * k, 59, 3)
      }
      path(
        'M757 12H979L945 366H715Z',
        grad(715, 20, 972, 40, '#9a866d', '#d3c199', '#998872', '#f6e5bc'),
      )
      path('M836 38L946 207H727Z', '#17376e')
      label('EMISA', 837, 189, 52, 176, '#faf3dc')
      label('EMISA', 452, 105, 82, 407, '#153866')
      label('CEMENTO', 852, 267, 30, 165, '#123566')
      label('ORURO', 842, 307, 30, 144, '#123566')
    }
    for (let i = 0; i < 12; i++) {
      fill('#27231828', i * 86, 0, 2, 410)
      fill('#fff9ef1a', i * 86 + 2, 0, 2, 410)
    }
    for (let i = 0; i < 19000; i++)
      fill(i % 2 ? '#dac49021' : '#1f181227', r() * 1024, r() * 410, r() * 4, 2)
  })
}

function junin({ box, beam, panel }, texture) {
  for (const [x, z, y, w, h, a] of [
    [11.763, 111.81, 5.82, 10.62, 4.11, 0.102],
    [-9.786, 110.39, 6.21, 10.85, 4.05, 0.044],
  ]) {
    const yaw = PI - a
    box(0x413e3e, x - 0.022, y, z + 0.114, w + 0.073, h + 0.067, 0.212, 0, yaw)
    panel(x, y, z, w, h, yaw, graphic(texture, x > 0))
    for (let i = 0; i < 6; i++) {
      const dx = (i - 2.5) * w * 0.184
      const u = x + cos(a) * dx,
        v = z + sin(a) * dx
      box(iron, u - 0.024, y, v + 0.265, 0.071, h + 0.115, 0.096, 0, yaw)
      for (const s of [-1, 1])
        beam(iron, [u, y + s * h * 0.41, v + 0.174], [u - 0.096, y + s * 0.61, v + 1.497], 0.074)
      if (x < 0) box(iron, u - 0.093, 6.109, v + 1.206, 0.09, 4.15, 0.104)
    }
  }
  // Recessed top-floor café and the two full-width balcony guard rails.
  const x = 1.036,
    z = 111.894,
    yaw = PI - 0.102
  const deck = (col, dx, y, d, w, h, l) =>
    box(col, x + dx * 0.9948 + d * 0.1018, y, z + dx * 0.1018 - d * 0.9948, w, h, l, 0, yaw)
  for (const y of [3.243, 6.271, 9.196]) {
    deck(0xaca181, 0, y, 0.412, 10.665, 0.179, 1.099)
    deck(0x6b7048, 0, y - 0.068, 0.939, 10.694, 0.232, 0.134)
    for (let i = 0; i < 5; i++) deck(0x58393b, 0, y + 0.167 + 0.193 * i, 0.962, 10.48, 0.045, 0.048)
    for (let i = -8; i <= 8; i++) deck(iron, i * 0.651, y + 0.505, 0.962, 0.039, 0.967, 0.041)
  }
  deck(0x36494b, 0, 18.091, 0.545, 2.952, 0.848, 0.179)
  panel(
    x + 0.067,
    18.091,
    z - 0.653,
    2.91,
    0.801,
    yaw,
    texture(384, 106, (c) => {
      c.fillStyle = '#34444a'
      c.fillRect(0, 0, 384, 106)
      c.font = 'bold 78px Georgia'
      c.fillStyle = '#f5e5bd'
      c.fillText('CAFÉ', 74, 84)
    }),
  )
  // Colourful shop signs and a rack of newspapers at the foot of the tower.
  deck(0x452d2c, 3.26, 2.754, 0.432, 3.791, 0.774, 0.541)
  panel(
    4.36,
    2.754,
    111.523,
    3.763,
    0.732,
    yaw,
    texture(768, 150, (c) => {
      c.fillStyle = '#f1b328'
      c.fillRect(0, 0, 768, 150)
      c.fillStyle = '#974434'
      c.fillRect(0, 117, 768, 33)
      c.fillStyle = '#402c47'
      c.font = 'bold 72px Arial'
      c.fillText('LIBRERÍA', 143, 91, 433)
      for (const i of [0, 1]) {
        c.fillStyle = i ? '#153480' : '#8a2326'
        c.fillRect(9 + i * 606, 11, 119, 88)
        c.fillStyle = '#f9e8cf'
        c.font = 'bold 36px Arial'
        c.fillText(i ? 'A–Z' : '123', 29 + i * 602, 71)
      }
    }),
  )
  for (let i = 0; i < 4; i++) {
    deck(0x473832, 4.119, 0.412 + i * 0.368, 0.676, 1.538, 0.067, 0.445)
    for (let j = 0; j < 5; j++) {
      const a = 3.583 + j * 0.272
      deck(
        [0xc7beb1, 0x984738, 0x718398, 0xc89751][(j + i) % 4],
        a,
        0.578 + i * 0.368,
        0.721,
        0.248,
        0.353,
        0.061,
      )
      for (let k = 0; k < 3; k++)
        deck(
          k === 0 ? 0xfff0c9 : 0x3a3932,
          a,
          0.689 + i * 0.368 - k * 0.071,
          0.758,
          0.207,
          k === 0 ? 0.041 : 0.021,
          0.021,
        )
    }
  }
  for (const [a, b] of [
    [-16, -6],
    [-6, 6],
    [6, 18],
  ]) {
    for (let j = 0; j < 3; j++) {
      const point = (i) => [
        a + ((b - a) * i) / 6,
        6.917 + j * 0.243 - 0.402 * sin((i * PI) / 6),
        109.307 + j * 0.268,
      ]
      for (let i = 0; i < 6; i++) beam(0x353332, point(i), point(i + 1), 0.026)
    }
  }
  for (const dx of [-16, -6, 6, 18]) {
    box(0x63584e, dx, 3.937, 109.619, 0.112, 7.351, 0.123)
    box(iron, dx, 7.376, 109.619, 0.141, 0.091, 1.079)
  }
}

function cable(g, x, y, from, to, sag) {
  let p = [x, y, from]
  for (let j = 1; j <= 12; j++) {
    const t = j / 12,
      q = [x, y - 4 * t * (1 - t) * sag, from + t * (to - from)]
    g.beam(0x373537, p, q, 0.024)
    p = q
  }
}

export function civicaDetalles(g, block, texture) {
  junin(g, texture)
  const { box, post, beam } = g
  for (const dx of [-16, -6, 6, 18]) block(dx - 0.12, dx + 0.12, 109.501, 109.739)
  block(4.474, 5.961, 111.372, 111.749)
  for (const z of [14.432, 88.195]) {
    g.panel(
      13.788,
      4.221,
      z,
      7.581,
      3.915,
      -PI / 2,
      texture(768, 384, (c) => {
        const r = random(Math.round(z))
        const grad = c.createLinearGradient(0, 0, 0, 384)
        grad.addColorStop(0, '#a8a49c')
        grad.addColorStop(0.13, '#e7e4e1')
        grad.addColorStop(0.9, '#e6e3de')
        grad.addColorStop(1, '#b4ab9f')
        c.fillStyle = grad
        c.fillRect(0, 0, 768, 384)
        for (let j = 0; j < 16329; j++) {
          c.fillStyle = j % 2 ? '#64584321' : '#fffce934'
          c.fillRect(r() * 768, r() * 384, 1 + 3 * r(), 2 * r() + 1)
        }
        for (let j = 0; j < 23; j++) {
          c.fillStyle = '#63432115'
          c.fillRect(r() * 768, 0, 3 + r() * 4, r() * 197)
        }
        c.translate(z < 20 ? 400 : 124, 316)
        c.rotate(-0.117)
        c.strokeStyle = '#3b4b4daf'
        c.lineWidth = 5
        c.stroke(
          new Path2D(
            'M6 9L-4 -88Q61 -99 24 -47L11 -31L36 12M68 4L91 -46Q58 -64 105 -84L114 -15L62 -29M119 4L135 -77L171 -26L194 -114L197 1L245 -41M146 7L224 -9',
          ),
        )
      }),
    )
  }
  for (const [a, b] of [
    [8.2, 35.14],
    [35.14, 61.65],
    [61.65, 91.27],
  ])
    cable(g, 11.337, 10.704, a, b, 0.946)
  for (const z of [46.33, 47.58, 48.83]) {
    post(0xb2ac9d, 21.717, 9.645, z, 0.036, 6.482)
    g.oval(0xbba564, 21.717, 12.91, z, 0.116, 0.131, 0.116)
    beam(0xb7b39f, [21.722, 12.8, z], [21.81, 7.233, z + 0.126], 0.017)
  }
  for (const z of [22.4, 33.8, 38.44]) {
    const x = 13.47
    for (let j = 0; j < 29; j++) box(0x425f4c, x, 2.928, z + (j - 14) * 0.173, 0.028, 1.34, 0.029)
    for (const h of [2.304, 3.573]) box(0x355644, x, h, z, 0.068, 0.072, 4.91)
    for (const s of [-1, 1]) box(0x3f5a44, x, 2.927, z + s * 2.428, 0.067, 1.385, 0.063)
  }
  for (const s of [-1, 1]) {
    const z = 50.17 + s * 0.478
    box(0x55504b, -9.194, 1.955, z, 0.077, 2.278, 0.078)
    for (let j = 0; j < 5; j++)
      beam(0x706357, [-9.158, 1.012 + j * 0.361, z], [-9.158, 1.316 + j * 0.361, 50.17], 0.033)
  }
  for (const y of [3.351, 3.67]) box(0xb9a168, -9.18, y, 50.17, 0.041, 0.021, 1.111)
  for (const y of [3.492, 3.553]) box(0xcdba89, -9.183, y, 50.17, 0.04, 0.022, 0.844)
  const trees = plazaTrees(
    g.root,
    g,
    (x, z, r) => block(x - r, x + r, z - r, z + r),
    () => {},
  )
  trees.tree(28.51, 55.71, 10.33, 'pine', true)
  trees.tree(26.33, 60.34, 10.41, 'broad', true)
  trees.tree(29.86, 65.72, 9.15, 'pine', true)
  trees.finish()
}

// Small groups on the main grandstand on non-festival days.
export function resting({ oval, beam }) {
  for (const [j, z, coat] of [
    [9, 23.08, 0x434342],
    [9, 23.71, 0x944334],
    [6, 37.14, 0x292e30],
    [6, 37.77, 0xb5a798],
    [3, 52.34, 0x713e2b],
    [5, 60.46, 0x211f23],
    [5, 61.09, 0xe7e2de],
    [7, 78.65, 0x34405a],
  ]) {
    const x = 14.24 + j * 0.716 - 0.153,
      y = 2.774 + j * 0.398
    oval(coat, x - 0.056, y + 0.332, z, 0.354, 0.657, 0.447)
    oval(0xb5805f, x - 0.109, y + 0.792, z, 0.218, 0.289, 0.22)
    oval(0x302627, x - 0.074, y + 0.858, z, 0.25, 0.205, 0.245)
    for (const s of [-1, 1]) {
      const v = z + s * 0.119
      beam(0x2a3747, [x, y + 0.084, v], [x - 0.441, y + 0.081, v], 0.172)
      beam(0x2a3747, [x - 0.405, y + 0.093, v], [x - 0.45, y - 0.31, v + 0.039 * s], 0.142)
      oval(0x252529, x - 0.52, y - 0.32, v + 0.039 * s, 0.292, 0.154, 0.17)
      beam(coat, [x - 0.035, y + 0.551, v + 0.07 * s], [x - 0.252, y + 0.254, v + 0.109 * s], 0.131)
      beam(coat, [x - 0.252, y + 0.254, v + 0.109 * s], [x - 0.421, y + 0.25, v], 0.117)
      oval(0xae7755, x - 0.453, y + 0.254, v, 0.125, 0.12, 0.103)
    }
  }
}
