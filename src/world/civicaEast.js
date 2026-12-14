// Avenida Cívica · east walk. Public panoramas zjqKq6JqWQRVOfZV1uVE4A,
// 1t8fDcraLOeWykBjr5E0zA, jF_HvnfgDPmWO40Gz9DU0Q, gmzl9QgrtOgLdS6VKWgkgw,
// Hr1dtpnLWCiiyjRaHz8Dlg. Reinterpreted graphics drawn here, no image assets.
import { random } from './path'
const { PI, sin, cos } = Math
const front = PI / 2
const steel = 0x474546,
  white = 0xf4f1e9,
  red = 0xad3734
const sides = [-1, 1]
function wear(c, w, h, n, r) {
  for (let j = 0; j < n; j++) {
    c.fillStyle = j % 2 ? '#40261f1b' : '#fffbea23'
    c.fillRect(r() * w, r() * h, r() * 3 + 0.5, r() * 3 + 0.5)
  }
}

export function whitewash(texture, seed, terrace = false) {
  return texture(3072, 256, (c) => {
    const r = random(seed)
    const g = c.createLinearGradient(0, 0, 0, 256)
    g.addColorStop(0, '#c9c6c0')
    g.addColorStop(0.1, '#edeae7')
    g.addColorStop(0.77, '#e5e3dd')
    g.addColorStop(0.97, '#c5c3bc')
    g.addColorStop(1, '#716a5a')
    c.fillStyle = g
    c.fillRect(0, 0, 3072, 256)
    const h = terrace ? 34 : 22,
      w = terrace ? 65 : 39
    for (let y = 0; y < 256; y += h) {
      for (let x = (-((y / h) % 2) * w) / 2; x < 3072; x += w) {
        c.fillStyle = r() < 0.5 ? '#ffffff17' : '#5d50450c'
        c.fillRect(x, y, w - 1, h - 1)
        c.strokeStyle = '#80745c11'
        c.strokeRect(x, y, w, h)
      }
    }
    for (let k = 0; k < 61; k++) {
      const x = 3072 * r()
      c.fillStyle = '#856c5240'
      c.fillRect(x, 250 - r() * 10, r() * 21 + 1, 16)
      if (r() < 0.25) {
        c.strokeStyle = '#7162535c'
        c.beginPath()
        c.moveTo(x, 0)
        for (let i = 1; i < 12; i++) c.lineTo(x + r() * 25 - 12, i * 13)
        c.stroke()
      }
    }
    const inks = ['#253032e3', '#221f2ad6', '#267346b5', '#39818b89', '#372a2768', '#273c469f']
    for (let j = 0; j < (terrace ? 8 : 4); j++) {
      if (terrace && ((seed === 853 && j > 3) || j === 5)) continue
      c.save()
      c.translate(terrace ? 127 + j * 390 + r() * 81 : 257 + j * 556 + r() * 121, 127 + r() * 96)
      c.transform(
        terrace ? 0.53 + r() * 0.46 : 1.16,
        r() * 0.45 - 0.22,
        r() * 0.64 - 0.32,
        0.58 + r() * 0.6,
        0,
        0,
      )
      c.strokeStyle = inks[(seed + j + 2) % 6]
      c.lineWidth = terrace ? 4 + 3 * r() : 2.3 + r() * 2
      c.lineCap = 'round'
      c.lineJoin = 'round'
      if (j % 3 === 0) {
        c.strokeStyle = j === 0 ? '#29505a83' : '#252429d3'
        c.stroke(
          new Path2D(
            'M-14 9Q-2 -53 7 -94L-4 -81Q33 -127 54 -106Q74 -87 11 -48L39 -71Q84 -81 50 -42L17 -11Q82 -48 79 -12L48 -1L57 -19M65 -62L93 -76L77 -24L126 -71Q140 -39 115 -5Q90 -6 100 -36M142 -92L124 17L138 11L184 -62L155 -76L212 -79L170 1L201 -20M-28 -44L221 -98M3 30L198 -3L97 31',
          ),
        )
        c.restore()
        continue
      }
      for (let l = 0; l < 4 + r() * 3; l++) {
        const x = l * 43,
          h = 50 + r() * 60
        c.beginPath()
        c.moveTo(x, -h)
        switch (Math.floor(r() * 5)) {
          case 0:
            c.lineTo(x + 8, 8)
            c.lineTo(x + 48, -48)
            c.lineTo(x - 12, -28)
            break
          case 1:
            c.bezierCurveTo(x + 74, -h - 8, x - 25, 11, x + 9, 0)
            c.lineTo(x + 47, -22)
            break
          case 2:
            c.lineTo(x + 41, -h - 11)
            c.lineTo(x - 6, 6)
            c.lineTo(x + 41, -27)
            break
          case 3:
            c.lineTo(x + 30, 0)
            c.lineTo(x - 7, -h * 0.51)
            c.lineTo(x + 42, -h * 0.57)
            break
          default:
            c.bezierCurveTo(x - 37, -h + 32, x + 19, 29, x + 43, -22)
            c.lineTo(x + 33, -h + 17)
        }
        c.stroke()
      }
      if (j % 2) {
        c.beginPath()
        c.moveTo(-21, 14)
        c.lineTo(170, 6)
        c.lineTo(57, 19)
        c.stroke()
      }
      c.restore()
    }
    if (seed === 853) {
      c.save()
      c.translate(1422, 119)
      c.strokeStyle = '#42808f80'
      c.lineWidth = 4
      c.stroke(
        new Path2D(
          'M-18 -61L6 -58L-7 1C62 -25 90 -89 6 -79M77 -75L68 -12Q85 8 132 -64L126 2M145 0L174 -74L191 -20L233 -78L212 -4M252 0L277 -81L304 -13L335 -72L342 -3M380 -60L434 -38L371 -8M387 -36L431 -8M494 1L523 -56L532 -2M508 -25L539 -27M584 -69L641 -69L560 -8L641 -16M670 -66L675 -7L734 -65L719 -2M763 -64Q725 -2 773 -1Q825 -11 798 -64Z',
        ),
      )
      c.restore()
    }
    if (!terrace) {
      c.strokeStyle = '#1d2332bc'
      c.lineWidth = 3
      for (let k = 0; k < 6; k++) {
        const x = 1810 + 135 * k
        c.beginPath()
        c.moveTo(x, 230)
        c.bezierCurveTo(x - 195, 67 + r() * 42, x + 148, 77 + r() * 57, x + 122, 230)
        c.stroke()
      }
    }
    for (let i = 0; i < 215; i++) {
      const x = r() * 3072,
        w = 3 + r() * 37
      c.fillStyle = i % 2 ? '#5c51391f' : '#503d311a'
      for (let j = 0; j < 29; j++) c.fillRect(x + r() * w, 249 - 31 * r() ** 4, 2 * r() + 1, 15)
      c.fillRect(x, 0, r() * 4, 18 + r() * 51)
    }
    wear(c, 3072, 256, 96000, r)
  })
}

function poster(texture, index) {
  return texture(1280, 384, (c) => {
    const r = random(index + 777)
    const grad = c.createLinearGradient(0, 0, 0, 384)
    const col = [
      ['#c7c1ae', '#f4efe9', '#bed458'],
      ['#9eab8f', '#d6e1cf', '#5b8d79'],
      ['#e7edf0', '#d5d7df', '#02529f'],
    ][index]
    grad.addColorStop(0, col[0])
    grad.addColorStop(0.52, col[1])
    grad.addColorStop(1, col[2])
    const rec = (x, y, w, h, color) => {
      c.fillStyle = color
      c.fillRect(x, y, w, h)
    }
    const text = (t, x, y, size, width, color, align = 'center') => {
      c.textAlign = align
      c.font = 'bold ' + size + 'px Arial'
      c.fillStyle = color
      c.fillText(t, x, y, width)
    }
    const circle = (x, y, w, h, color) => {
      c.fillStyle = color
      c.beginPath()
      c.ellipse(x, y, w, h, 0, 0, 2 * PI)
      c.fill()
    }
    rec(0, 0, 1280, 384, grad)
    if (index === 0) {
      rec(0, 314, 1280, 70, '#95bb4b')
      circle(638, 170, 128, 191, '#4c3632')
      circle(642, 369, 226, 174, '#607d82')
      circle(636, 143, 71, 102, '#c79471')
      circle(604, 54, 77, 36, '#5b4131')
      circle(636, 251, 61, 55, '#d19b77')
      circle(637, 321, 71, 64, '#82c8c8')
      circle(599, 142, 11, 5, '#654236')
      circle(655, 141, 10, 6, '#654236')
      circle(630, 186, 20, 7, '#ac5c53')
      circle(571, 74, 16, 86, '#53392d')
      circle(602, 139, 4, 3, '#ffffff')
      circle(656, 139, 4, 3, '#ffffff')
      circle(630, 184, 15, 3, '#ffecd9')
      const glow = c.createRadialGradient(614, 108, 2, 625, 140, 106)
      glow.addColorStop(0, '#f7d1ac77')
      glow.addColorStop(1, '#f8b1a000')
      circle(625, 135, 83, 114, glow)
      circle(693, 139, 31, 122, '#50322c')
      for (let j = 0; j < 17; j++) {
        c.strokeStyle = '#81644888'
        c.lineWidth = 3
        c.beginPath()
        c.moveTo(645, 0)
        c.quadraticCurveTo(729 + j, 119, 700 + j * 3, 323)
        c.stroke()
      }
      for (let j = 0; j < 2; j++) {
        c.strokeStyle = '#95bbc7'
        c.beginPath()
        c.moveTo(544 + j * 184, 211)
        c.lineTo(571 + j * 126, 304)
        c.lineTo(563 + j * 142, 305)
        c.lineTo(584 + j * 91, 374)
        c.stroke()
      }
      rec(417, 218, 58, 104, '#c3d8ac')
      rec(412, 214, 68, 17, '#f4f5ee')
      text('NUTRICIÓN', 1238, 86, 72, 369, '#464442', 'right')
      text('HERBALIFE', 1238, 143, 60, 360, '#699240', 'right')
      text('Para prepararme a todo', 32, 63, 35, 412, '#3b3c38', 'left')
      text('nivel, es vital tener una', 32, 104, 35, 412, '#3b3c38', 'left')
      text('buena alimentación.', 32, 145, 36, 412, '#3b3c38', 'left')
      text('HERBALIFE', 205, 359, 42, 265, '#fff')
      text('#ParaUnaVidaMejor', 1239, 186, 33, 353, '#534531', 'right')
      text('Herbalife.com.bo', 1239, 297, 29, 307, '#534531', 'right')
    } else if (index === 1) {
      for (let k = 0; k < 9; k++) {
        rec(k * 146, 23, 124, 247, k % 2 ? '#c8d5bb' : '#82aa98')
        rec(k * 146 + 11, 87, 105, 168, k % 2 ? '#eff1d5' : '#e0d9c4')
        rec(k * 146 + 13, 93, 49, 157, '#8b9c8b')
      }
      rec(428, 0, 346, 124, '#87ad98')
      text('BNB', 601, 94, 95, 314, '#fff')
      for (const [x, h, j] of [
        [650, 167, '#5a8bb0'],
        [762, 119, '#bcaabe'],
      ]) {
        const y = 332 - h
        const k = h / 167
        c.save()
        c.translate(x, y)
        c.scale(k, k)
        circle(0, 2, 19, 24, '#ad7957')
        circle(-2, -13, 21, 13, '#3f2e29')
        circle(0, 58, 35, 43, j)
        rec(-29, 68, 59, 31, j)
        for (const s of sides) {
          c.lineCap = 'round'
          c.lineWidth = 21
          c.beginPath()
          c.moveTo(s * 16, 103)
          c.lineTo(s * 18, 138)
          c.lineTo(s * 22, 171)
          c.strokeStyle = k < 1 ? '#375572' : '#ede1c9'
          c.stroke()
          circle(s * 24, 175, 16, 7, '#474442')
          c.beginPath()
          c.moveTo(s * 28, 33)
          c.lineTo(s * 37, 62)
          c.lineTo(s * 52, 87)
          c.strokeStyle = j
          c.lineWidth = 17
          c.stroke()
          circle(s * 53, 92, 9, 10, '#bf8967')
        }
        c.restore()
      }
      text('Este es', 451, 250, 62, 459, '#236d4d')
      text('mi banco', 350, 338, 108, 585, '#236d4d')
      rec(1000, 276, 300, 109, '#148061')
      text('BNB', 1141, 363, 87, 236, '#fff')
    } else {
      for (let j = 0; j < 12; j++) {
        c.beginPath()
        c.moveTo(0, 323 + j * 9)
        c.quadraticCurveTo(700, 82 + j * 11, 1270, 289 + j * 3)
        c.lineWidth = 4
        c.strokeStyle = '#5088ac70'
        c.stroke()
      }
      text('53 AMBULANCIAS', 457, 141, 82, 753, '#456784')
      text('53 AMBULANCIAS', 453, 136, 82, 753, '#fff')
      text('para', 228, 216, 64, 216, '#fff')
      text('Oruro', 558, 305, 173, 575, '#fff')
      rec(951, 87, 294, 133, '#f1eee8')
      rec(865, 147, 112, 75, '#dadadd')
      rec(903, 93, 68, 72, '#3a4f5a')
      rec(971, 103, 51, 53, '#38515e')
      rec(977, 73, 159, 14, '#516290')
      rec(1178, 159, 62, 11, '#64767f')
      rec(867, 203, 370, 15, '#808c8f')
      rec(1030, 100, 3, 108, '#85898a')
      rec(871, 163, 40, 14, '#fff4b9')
      rec(1235, 163, 12, 26, '#912925')
      rec(992, 91, 9, 82, '#adadad')
      rec(1100, 119, 23, 77, '#266da0')
      rec(1073, 144, 77, 23, '#266da0')
      for (const x of [930, 1188]) {
        circle(x, 218, 35, 37, '#252936')
        circle(x, 218, 18, 19, '#bdbfc5')
      }
      text('MINISTERIO DE SALUD', 1082, 356, 34, 382, '#fff')
    }
    for (let x = 0; x < 1280; x += 161) {
      rec(x, 0, 2, 384, '#55565039')
      rec(x + 2, 0, 3, 384, '#fffbf437')
    }
    for (let j = 0; j < 29; j++) {
      const x = 1280 * r(),
        y = r() < 0.5 ? 384 : 0
      const grad = c.createLinearGradient(x, y, x, y === 0 ? 172 : 203)
      grad.addColorStop(0, '#312e2855')
      grad.addColorStop(0.15, '#43372c27')
      grad.addColorStop(1, '#44322300')
      c.fillStyle = grad
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x + 13, y)
      c.lineTo(x + (640 - x) * 0.52, 186)
      c.fill()
      circle(x, y || 4, 3, 3, '#605349')
    }
    wear(c, 1280, 384, 31000, r)
  })
}

function signs(g, texture) {
  const { box, beam, panel } = g
  for (const [idx, z, y, w, h, x] of [
    [0, 14.7, 6.96, 14.8, 4.34, -18.74],
    [1, 67.42, 8.291, 10.54, 4.944, -17.664],
    [2, 87.9, 5.71, 15.446, 3.885, -18.448],
  ]) {
    box(steel, x - 0.082, y, z, 0.144, h + 0.046, w + 0.032)
    panel(x + 0.009, y, z, w, h, front, poster(texture, idx))
    for (let j = 0; j < 5; j++) {
      const a = z + w * (j - 2) * 0.224
      const bottom = idx === 1 ? 5.744 : idx === 0 ? 3.961 : 0.91
      box(steel, x - 0.113, (bottom + y + h * 0.5) / 2, a, 0.079, y + h * 0.5 - bottom, 0.091)
      if (!idx || (idx === 2 && j % 2)) continue
      beam(steel, [x - 0.142, y + h * 0.5, a], [x + 1.03, y + h * 0.5 + 0.405, a], 0.039)
      box(steel, x + 1.024, y + h * 0.5 + 0.391, a, 0.318, 0.151, 0.372)
      box(white, x + 1.02, y + h * 0.5 + 0.309, a, 0.279, 0.028, 0.356)
      beam(steel, [x - 0.159, y - h * 0.5, a], [x - 1.32, y - h * 0.5 - 0.689, a], 0.061)
    }
  }
}

function openings(g) {
  const { box, beam, post } = g
  const iron = 0x513e34
  function circle(z, y, r) {
    for (let i = 0; i < 20; i++) {
      const a = ((i + 0.5) * PI) / 10
      box(0xd6cbbb, -18.129, y + sin(a) * r, z + cos(a) * r, 0.324, 0.321 * r + 0.012, 0.159, -a)
      box(
        0x766453,
        -18.21,
        y + sin(a) * (r - 0.09),
        z + cos(a) * (r - 0.09),
        0.166,
        0.321 * r + 0.012,
        0.045,
        -a,
      )
    }
    for (let k = -9; k <= 9; k++) {
      const dy = k * r * 0.1
      box(0x303031, -18.249, y + dy, z, 0.103, r * 0.114, 2 * Math.sqrt(r * r - dy * dy))
    }
  }
  function arch(z, y, h, r, door) {
    box(door ? 0x5d3729 : 0x363638, -18.281, y + h / 2, z, 0.197, h, 2 * r)
    for (let j = -5; j <= 5; j++) {
      const a = j * r * 0.177,
        l = Math.sqrt(r * r - a * a)
      box(0x342c27, -18.298, y + h + l * 0.5, z + a, 0.173, l, r * 0.184)
      if (!door) box(iron, -18.119, y + h * 0.5, z + a, 0.083, h, 0.045)
    }
    for (let k = 0; k < 16; k++) {
      const a = ((k + 0.5) * PI) / 16
      box(white, -18.158, y + h + sin(a) * r, z + cos(a) * r, 0.267, 0.211 * r, 0.165, -a)
    }
    for (const s of sides) {
      box(0xdcd3c4, -18.157, y + h / 2, z + s * r, 0.273, h, 0.145)
      if (door)
        for (let k = 0; k < 12; k++)
          beam(
            k % 2 ? 0x825339 : 0x70402e,
            [-18.142, y + k * 0.148, z + s * (r - 0.09)],
            [-18.142, y + 0.335 + k * 0.148, z],
            0.119,
          )
    }
  }
  for (const z of [45.81, 49.99, 54.15, 58.32, 62.5, 66.71, 70.92, 75.11, 79.3])
    box(white, -18.402, 4.898, z, 0.349, 9.213, 0.185)
  for (const [z, y] of [
    [46.87, 6.521],
    [53.18, 6.59],
    [54.84, 6.59],
    [59.73, 6.058],
    [61.24, 6.058],
    [68.75, 6.134],
    [70.33, 6.134],
    [74.59, 6.698],
    [76.05, 6.698],
  ]) {
    circle(z, y, 0.468)
  }
  for (const z of [46.2, 54.02, 75.32]) {
    box(white, -18.741, 9.327, z, 1.074, 0.798, 3.698)
    box(0xaf9774, -18.686, 9.744, z, 1.227, 0.116, 3.882)
  }
  arch(48.295, 0.779, 1.943, 0.565, true)
  arch(64.319, 0.859, 2.111, 0.52, true)
  for (const z of [48.269, 51.271]) arch(z, 5.755, 1.014, 0.467, false)
  for (const z of [67.468, 71.782]) {
    box(0x344145, -18.393, 2.613, z, 0.264, 1.144, 1.324)
    for (let j = -2; j <= 2; j++) box(0xbfbcb4, -18.239, 2.613, z + j * 0.22, 0.062, 1.148, 0.046)
    for (let j = -2; j <= 2; j++) box(0xbfbcb4, -18.24, 2.613 + j * 0.193, z, 0.054, 0.037, 1.315)
  }
  for (const z of [50.037, 54.136, 58.38, 62, 76.2, 78.66]) {
    for (const y of z > 75 ? [1.496] : [1.48, 3.473]) {
      box(0x463d34, -18.38, y, z, 0.229, 0.392, 1.415)
      for (let j = -4; j <= 4; j++) box(iron, -18.246, y, z + 0.146 * j, 0.041, 0.392, 0.028)
    }
  }
}

// The walk has a limestone retaining wall, taller at its north end. Keep
// the drawn joints aligned with the three actual courses and stairheads.
function limestone(texture, n, seed) {
  return texture(n * 42, 84, (c) => {
    const r = random(seed)
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < n; i++) {
        const x = i * 42,
          y = j * 28
        c.fillStyle = ['#aba295', '#b3a994', '#a49786', '#cec4b1', '#c7bdab'][Math.floor(5 * r())]
        c.fillRect(x, y, 42, 28)
        c.fillStyle = '#615444'
        c.fillRect(x, y + 27, 42, 1)
        c.fillRect(x + 41, y, 1, 27)
        for (let k = 0; k < 70; k++) {
          const a = x + r() * 40,
            b = y + r() * 26
          c.fillStyle = '#69594960'
          c.fillRect(a, b, 1 + 2 * r(), 1 + r())
          c.fillStyle = '#fff9da6e'
          c.fillRect(a, b + 1, 1 + 2 * r(), 1 + r())
        }
        for (let k = 0; k < 20; k++) {
          c.fillStyle = '#44332547'
          c.fillRect(x + r() * 42, y + 23 + r() * 4, 3, 3)
          c.fillStyle = '#fff6d577'
          c.fillRect(x + r() * 42, y + r() * 3, 3, 2)
        }
      }
    for (let j = 0; j < n * 0.66; j++) {
      const x = r() * n * 42
      for (let k = 0; k < 56; k++) {
        c.fillStyle = '#6c371316'
        c.fillRect(x + r() * 29, 0, 3, r() * 95)
      }
    }
    c.fillStyle = '#56433457'
    c.fillRect(0, 78, n * 42, 6)
  })
}

function northWall(texture) {
  return texture(1536, 384, (c) => {
    const r = random(2534)
    c.fillStyle = '#e4e0db'
    c.fillRect(0, 0, 1536, 384)
    c.fillStyle = '#728fa2'
    c.fillRect(136, 0, 518, 362)
    c.font = 'bold 113px Arial'
    c.fillStyle = '#dde1dd'
    c.fillText('Oruro', 154, 188)
    c.fillText('Bolivia', 191, 291)
    for (let i = 0; i < 2900; i++) {
      c.fillStyle = i % 2 ? '#edf2f07d' : '#d3d6cd6a'
      c.fillRect(130 + r() * 523, r() * 384, 5 + r() * 23, 4 + r() * 13)
    }
    c.fillStyle = '#816751'
    c.fillRect(688, 0, 833, 384)
    for (let j = 0; j < 19; j++)
      for (let i = 0; i < 19; i++) {
        const x = 683 + i * 44 - (j % 2) * 21,
          y = j * 21
        c.fillStyle = ['#a58263', '#b2947b', '#b6967b', '#b9a38e'][Math.floor(r() * 4)]
        c.fillRect(x, y, 43, 20)
        for (let k = 0; k < 26; k++) {
          c.fillStyle = k % 2 ? '#5d422a4b' : '#e6dbb74d'
          c.fillRect(x + r() * 41, y + r() * 21, 2 + r() * 9, 2 * r() + 1)
        }
      }
    for (let k = 0; k < 1510; k++) {
      const x = r() * 837
      const y = 292 + 63 * Math.cos(x * 0.022) + 76 * Math.sin(x * 0.012) + 201 * r()
      c.fillStyle = k % 2 ? '#d2c5adad' : '#e8e0d1b8'
      c.fillRect(x + 677, y, r() * 24 + 1, 34)
    }
    const shade = c.createLinearGradient(0, 0, 0, 384)
    shade.addColorStop(0, '#39281799')
    shade.addColorStop(0.35, '#16121108')
    shade.addColorStop(0.92, '#16121100')
    shade.addColorStop(1, '#4a341e85')
    c.fillStyle = shade
    c.fillRect(0, 0, 1536, 384)
    wear(c, 1536, 384, 57182, r)
  })
}

export function east(g, block, texture, obelisk, flood) {
  const { box, post, panel, beam, oval } = g
  // Raised curb, limestone joints and stairs, with the obelisk on a lower island.
  const r = random(512)
  for (const [a, b, h] of [
    [6.5, 39.55, 0.799],
    [39.55, 53.36, 0.625],
    [53.36, 74.45, 0.979],
    [74.45, 96, 0.733],
  ]) {
    box(0xb2a99b, -16.528, h / 2, (a + b) / 2, 5.66, h, b - a)
    const n = Math.round((b - a) / 0.499)
    panel(-13.564, h * 0.497, (a + b) / 2, b - a, h * 0.976, front, limestone(texture, n, Math.round(a)))
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < 3; k++) {
        const w = (b - a) / n
        box(
          [0xbdb29e, 0xaea69c, 0xbeb4a7, 0xdbd4c6, 0xbcb7ac][Math.floor(r() * 5)],
          -13.646,
          ((k + 0.5) * h) / 3,
          a + (j + 0.5) * w,
          0.144,
          h / 3 - 0.015,
          w - 0.014,
        )
      }
    }
    const l = Math.ceil((b - a) / 1.429)
    for (let j = 0; j < l; j++)
      box(
        j % 6 === 0 ? 0xc2b7aa : 0xcfc5b8,
        -16.438,
        h,
        a + ((j + 0.5) * (b - a)) / l,
        5.75,
        0.064,
        (b - a) / l - 0.019,
      )
  }
  for (let i = 0; i < 5; i++) {
    const h = 0.16 * (i + 1)
    box(0xbcb5a8, -16.309, h / 2, 5.087 + 0.31 * i, 5.215, h, 0.332)
    box(0xbcb5a8, -16.309, h * 0.44, 97.424 - 0.31 * i, 5.215, h * 0.88, 0.332)
  }
  block(-20.05, -18.52, 6.5, 95.7)
  // Broken render and red brick at the north end of the eastern enclosure.
  for (const [a, b, h] of [
    [6.5, 24, 4.079],
    [24, 44.54, 3.849],
    [80.345, 96, 3.865],
  ]) {
    box(white, -19.461, h / 2, (a + b) / 2, 0.982, h, b - a + 0.022)
    panel(
      -18.933,
      h / 2 + 0.377,
      (a + b) / 2,
      b - a,
      h - 0.693,
      front,
      whitewash(texture, Math.round(a)),
    )
    for (let z = a; z < b; z += 4.127) box(0xe0dace, -18.938, h * 0.504, z, 0.185, h, 0.235)
    box(0xcebeab, -19.192, h + 0.061, (a + b) / 2, 0.787, 0.132, b - a)
  }
  box(0x624230, -18.873, 1.777, 81.081, 0.201, 2.074, 1.118)
  panel(-18.826, 2.248, 88.654, 13.815, 3.032, front, northWall(texture))
  for (let i = 0; i < 9; i++)
    box(i % 2 ? 0x624638 : 0x795442, -18.749, 1.75, 80.616 + i * 0.115, 0.06, 2.012, 0.109)
  box(steel, -18.722, 2.744, 81.072, 0.097, 0.128, 1.19)
  box(steel, -18.694, 1.613, 80.786, 0.047, 0.117, 0.319)
  for (let j = 0; j < 18; j++)
    for (let i = 0; i < 12; i++)
      box(
        [0xb38a6c, 0xb0886c, 0xcdac90][Math.floor(3 * r())],
        -18.922,
        1.013 + j * 0.149,
        81.921 + 0.313 * i + (j % 2) * 0.138,
        0.117,
        0.139,
        0.301,
      )
  box(white, -18.991, 2.44, 77.799, 1.04, 4.884, 5.15)
  box(white, -19.352, 4.51, 62.436, 1.764, 9.021, 35.821)
  box(0xf6f0e4, -18.806, 3.82, 24, 0.925, 0.098, 0.095)
  box(0xbeae9a, -19.357, 9.028, 62.436, 1.817, 0.175, 35.892)
  // White limestone abutments beneath the sidewalk and the recessed cellar vents.
  for (let j = 0; j < 5; j++) {
    const h = (j + 1) * 0.184
    box(0xd3c6b6, -12.637 - 0.225 * j, h / 2, 74.598, 0.245, h, 1.822)
    box(0xf6e6cd, -12.69 - 0.225 * j, h + 0.006, 74.598, 0.092, 0.037, 1.842)
  }
  for (let j = 0; j < 5; j++) {
    const h = (j + 1) * 0.136
    box(0xb5ac9a, -12.693 - 0.221 * j, h / 2, 39.55, 0.249, h, 1.537)
  }
  box(white, -19.015, 4.029, 78.1, 0.182, 0.255, 4.197)
  for (let j = 0; j < 16; j++) {
    const z = 76.609 + j * 0.241
    box(j % 3 === 0 ? 0x6b5446 : 0x586361, -18.277, 5.613, z, 0.127, 0.986, 0.217)
    box(0x979388, -18.178, 5.613, z - 0.113, 0.059, 1.091, 0.033)
  }
  for (let j = 0; j < 3; j++) box(0xa89c8b, -18.146, 5.221 + j * 0.369, 78.388, 0.041, 0.057, 3.811)
  for (const [z, h] of [
    [48.94, 1.964],
    [66.085, 2.46],
  ]) {
    box(0x6b6c65, -18.241, h, z, 0.151, 0.396, 0.292)
    box(0xa0aaa4, -18.148, h + 0.042, z, 0.074, 0.214, 0.204)
    beam(steel, [-18.271, h, z], [-18.271, h + 2.1, z], 0.037)
    beam(steel, [-18.271, h + 2.1, z], [-18.271, 5.19, z + 0.611], 0.034)
  }
  openings(g)
  signs(g, texture)
  obelisk(g, block)
  for (const z of [7.24, 26, 35.36, 64.63, 75.571, 91.78]) {
    if (z === 26 || z === 75.571) flood(g, -14.395, z, 1)
    else {
      post(red, -14.395, 4.095, z, 0.058, 8.19)
      beam(red, [-14.395, 8.167, z], [-13.728, 9.066, z], 0.076)
      beam(red, [-13.728, 9.066, z], [-12.602, 9.43, z], 0.064)
      box(0x505358, -12.333, 9.486, z, 0.731, 0.154, 0.337, 0, 0, 0.166)
      box(0xf5e9c5, -12.328, 9.412, z, 0.63, 0.077, 0.291, 0, 0, 0.166)
    }
    block(-14.535, -14.25, z - 0.144, z + 0.144)
  }
  // Sagging service cables, standoff frames, junction boxes.
  for (const z of [44.84, 64.63, 75.571]) {
    box(0x66615a, -14.335, 5.199, z, 0.199, 0.338, 0.282)
    for (let j = 0; j < 4; j++) box(steel, -14.315, 5.219 + j * 0.132, z, 0.301, 0.036, 0.362)
  }
  for (let j = 0; j < 4; j++) {
    const pt = (i) => [
      -14.415 - 0.154 * j - 0.23 * sin(i * 0.58),
      5.216 + j * 0.227 - 0.476 * sin((i * PI) / 14),
      35.36 + (i * 29.27) / 14,
    ]
    for (let k = 0; k < 14; k++) beam(0x3c3938, pt(k), pt(k + 1), 0.018)
    beam(0x393838, pt(14), [-18.23, 5.4 + j * 0.235, 76.11], 0.017)
  }
  // Lidded street container against the higher curb.
  box(0x414642, -12.932, 0.569, 13.291, 1.043, 1.135, 1.646)
  box(0x292d2e, -12.924, 1.151, 13.291, 1.113, 0.106, 1.747)
  for (const s of sides) {
    box(0x9a7547, -12.909, 0.644, 13.291 + 0.865 * s, 1.207, 1.225, 0.087)
    box(0x313638, -12.945, 0.622, 13.291 + 0.913 * s, 0.831, 0.925, 0.062, 0, 0, -0.067)
    for (const v of sides)
      box(0xf0efe8, -12.922 + v * 0.44, 0.921, 13.291 + 0.937 * s, 0.073, 0.22, 0.038, 0, 0, v * 0.425)
    box(0x5f6362, -12.966, 1.192, 13.291 + 0.446 * s, 1.132, 0.064, 0.818, -s * 0.128)
  }
  for (let i = -2; i <= 2; i++)
    box(0x696459, -12.389, 0.244 + i * 0.186 + 0.378, 13.291, 0.044, 0.049, 1.568)
  block(-13.54, -12.348, 12.42, 14.16)
}
