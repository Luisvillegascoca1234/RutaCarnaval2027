// Av. Héroes del Chaco and Av. 6 de Agosto. Distances follow the walk, not the city grid.
import { studyProfile, bespoke } from './norteSkins'
import { HIERRO, VIDRIO } from './materia'
// Each row gives a wall colour, height and roof. The two low, long halls use a shared roofline.
const lots = [
  [0xafa698, 6.2, 'zinc'],
  [0xe3dbca, 6.25, 'tile'],
  [0xb6684c, 16.4, 'flat'],
  [0xe6d7bb, 22.85, 'flat'],
  [0xebe5d6, 14.6, 'flat'],
  [0xd5a055, 6.7, 'zinc'],
  [0xd8caba, 3.2, 'tile'],
  [0xe2e6e6, 22.8, 'flat'],
  [0xcfc0a9, 17.45, 'flat'],
  [0xcf8276, 10.72, 'flat'],
  [0xce8266, 4.15, 'tile'],
  [0xe6cf96, 4.45, 'zinc'],
]

function block({ side, m, dist, seed, v }) {
  const left = side === 1
  if (dist < 44) {
    if (m < 170 && !left) return 0
    if (m < 31 && left) return 1
    if (m < 49 && left && dist < 19) return 2
    if (m > 198 && m < 217 && left && dist < 24) return 3
    if (m > 157 && m < 177 && left) return dist < 26 ? 1 : 2
    if (m > 193 && m < 235 && !left) return 4
    if (m >= 217 && m < 234 && left) return 4
    if (m > 280 && m < 330 && left) return 5
    if (m > 263 && m < 378 && !left) return 6
    if (m > 384 && m < 425 && !left) return 7
    if (m > 675 && m < 693 && left && dist < 25) return 8
    if (m > 655 && m < 674 && left) return 2
    if (m > 680 && m < 738 && !left) return 9
    if (m > 644 && m < 680 && !left) return Math.abs(v) < 0.3 ? 10 : 1
    if (m >= 738 && m < 765 && !left) return 10
    if (m > 1064 && m < 1121 && dist < 27) return left ? 11 : 10
    if (m >= 1121 && m < 1142 && !left) return 5
    if (m > 1414 && seed % 4) return 11
  }
  const mix =
    m < 530
      ? [2, 4, 1, 2, 5, 10, 1, 11, 2, 4, 8, 6]
      : m < 1030
        ? [1, 2, 10, 5, 11, 2, 1, 4, 6, 10, 2, 5]
        : [2, 11, 10, 1, 11, 4, 2, 10, 5, 11, 6, 2]
  return mix[seed % mix.length]
}
export function profile(w) {
  const tile = block(w)
  const [color, base, roof] = lots[tile]
  const warehouse = tile === 0 || tile === 9
  const hotel = tile === 3
  const tower = tile === 8 && w.m > 675 && w.m < 693
  const bare = tile === 2 && w.side === 1 && w.m > 30 && w.m < 49
  const bank = tile === 4 && w.side === -1 && w.m > 193 && w.m < 235
  const depot = tile === 0
  const gym = tile === 9
  const h =
    warehouse || tile === 6 || hotel || tower
      ? base
      : bare
        ? 18.65
        : bank
          ? 14.65
          : tile === 4 && w.m < 234
            ? w.side === 1
              ? 12
              : 16
            : tile === 2
              ? 12.6 + (w.seed % 51) / 10
              : base * (0.957 + (w.seed % 19) / 200)
  return studyProfile(w, {
    tile,
    h,
    color,
    roof: tile === 11 && w.m > 1060 && w.m < 1121 ? 'tile' : roof,
    warehouse,
    hotel,
    tower,
    bare,
    bank,
    depot,
    gym,
    plainRoof: hotel || tower || bank || bare,
    customRoof: gym || depot,
  })
}

const ivory = 0xf6ead2,
  concrete = 0xa99a8c,
  iron = 0x373636,
  inox = 0xcfc9b9
const css = (n) => '#' + n.toString(16).padStart(6, '0')
const plans = []

// Paint in the same coordinates as the reliefs. Depth is in metres, the rest in atlas pixels.
function design(c, t) {
  let state = 71 + t * 2027
  const rand = () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296
  const relief = []
  function rect(x, y, w, h, col) {
    c.fillStyle = typeof col === 'number' ? css(col) : col
    c.fillRect(x, y, w, h)
  }
  function wash(x, y, w, h, a, b) {
    const g = c.createLinearGradient(x, y, x, y + h)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    rect(x, y, w, h, g)
  }
  function label(txt, x, y, w, h, col, font = 'Arial') {
    c.fillStyle = css(col)
    c.font = 'bold ' + h + 'px ' + font
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(txt, x, y, w)
  }
  function slab(x, y, w, h, col, d = 0.14, back = -0.035) {
    relief.push([x, y, w, h, col, d, back])
    wash(x + 1, y + h - 1, w + 2, Math.min(36, 4 + d * 40), '#24120e77', '#43291a00')
    rect(x, y, w, h, col)
  }
  function brick(x, y, w, h, bw, bh, base, pale = false) {
    rect(x, y, w, h, base)
    c.save()
    c.beginPath()
    c.rect(x, y, w, h)
    c.clip()
    for (let i = 0; i < h / bh; i++) {
      for (let j = -1; j < w / bw; j++) {
        const k = x + (j + (i % 2) * 0.5) * bw,
          l = y + i * bh
        const light = rand() < 0.48
        rect(
          k,
          l,
          bw - 0.92,
          bh - 0.8,
          pale ? (light ? '#ffe8b30e' : '#42190911') : light ? '#ffe8b326' : '#42190922',
        )
        rect(k, l, bw, 0.88, pale ? '#493b371f' : '#e2cead80')
        rect(k, l, 0.88, bh, pale ? '#493b3726' : '#e2cead78')
        if (rand() < 0.6) rect(k + 1, l + bh * 0.63, bw * 0.84, 0.9, '#39150812')
      }
    }
    c.restore()
  }
  // Dark interiors, reflected roof lines and sky, curtains, glazing bars, iron grilles.
  function pane(x, y, w, h, n = 3, frame = iron, glass = 0x71919a, bars = false, curtains = false) {
    rect(x - 3, y - 3, w + 6, h + 6, '#261f1ce6')
    rect(x - 1, y - 1, w + 2, h + 2, frame)
    wash(x + 2, y + 2, w - 4, h - 4, css(glass), '#252936')
    const bw = w / n
    for (let j = 0; j < n; j++) {
      const a = x + j * bw
      if (curtains && rand() < 0.43) {
        const tint = rand() < 0.4 ? 0xb5754c : 0xbeb399
        rect(a, y, bw * 0.81, h, tint)
        for (let l = 1; l < bw * 0.81; l += 4) rect(a + l, y, 1.8, h, '#201f2e47')
      } else {
        rect(a, y, bw, h, rand() < 0.4 ? '#14303742' : '#e0eeff14')
        rect(a, y + h * (0.53 + rand() * 0.18), bw, h * 0.27, '#14253644')
        rect(a + 2, y + 3, bw * 0.2, h * 0.43, '#ace6ff22')
      }
      rect(a, y, 1.9, h, frame)
    }
    wash(x, y, w, h * 0.3, '#0b111b99', '#08112300')
    rect(x, y + h * 0.31, w, 1.8, frame)
    if (bars) {
      for (let k = 4; k < w; k += 7) {
        rect(x + k, y, 1.65, h, iron)
        rect(x + k, y, 0.65, h, 0x877966)
      }
      for (let k = 8; k < h; k += 21) rect(x, y + k, w, 2, iron)
    }
  }
  function window(x, y, w, h, n, frame, glass, bars, trim = ivory) {
    rect(x - 6, y - 6, w + 12, h + 12, trim)
    pane(x, y, w, h, n, frame, glass, bars, true)
    slab(x - 7, y - 8, w + 14, 6, trim, 0.135)
    slab(x - 7, y + h + 2, w + 14, 6, trim, 0.21)
    for (let i = 0; i <= n; i++) slab(x + (w * i) / n - 1, y - 2, 2, h + 4, frame, 0.069)
    if (bars) for (let j = 1; j < 4; j++) slab(x, y + (h * j) / 4, w, 1.9, iron, 0.109)
  }
  function gate(x, y, w, col, n = 4, ornate = false) {
    const h = 507 - y
    rect(x - 5, y - 6, w + 10, h + 8, 0x484039)
    wash(x, y, w, h, css(col), '#302725')
    for (let j = 0; j < n; j++) {
      const a = x + (j * w) / n,
        b = w / n
      for (let k = 0; k < 3; k++) {
        const py = y + 3 + (k * (h - 4)) / 3,
          ph = (h - 5) / 3 - 6
        rect(a + 3, py, b - 6, ph, 0x322b25)
        rect(a + 4, py + 2, b - 8, ph - 3, col)
        if (ornate && k < 2) {
          rect(a + 5, py + 3, b - 10, ph - 5, 0x293036)
          for (let l = 8; l < b - 6; l += 6) rect(a + l, py + 3, 1.8, ph - 5, 0xc49c5a)
        } else wash(a + 6, py + 5, b - 12, ph - 8, '#ffeed331', '#10080850')
      }
    }
    for (let j = 0; j <= n; j++) slab(x + (w * j) / n - 1, y, 2, h, col, 0.064)
    slab(x - 5, y - 7, w + 10, 6, ivory, 0.2)
    slab(x - 3, 506, w + 6, 6, concrete, 0.26)
    for (let a of [-4, 4]) slab(x + w * 0.5 + a - 1, y + h * 0.61, 2.3, h * 0.12, 0xe5c27b, 0.13)
  }
  function grille(x, y, w, h, col) {
    slab(x, y, w, 2.2, col, 0.48, 0.433)
    slab(x, y + h * 0.75, w, 1.5, col, 0.48, 0.433)
    const n = Math.floor(w / 10)
    for (let i = 0; i <= n; i++) slab(x + (i * w) / n, y, 1.5, h, col, 0.47, 0.44)
  }
  const red = 0x983c35,
    turquoise = 0x468f88
  rect(0, 0, 512, 512, lots[t][0])
  if (t === 0) {
    brick(0, 0, 512, 512, 40, 22, 0xb3a79a, true)
    brick(0, 0, 512, 93, 61, 36, 0x927a6b, true)
    brick(0, 445, 512, 67, 48, 23, 0x8d7766, true)
    for (const x of [3, 247, 494]) {
      slab(x, 0, 15, 512, concrete, 0.185)
      slab(x - 3, 84, 21, 11, 0xcabbaa, 0.24)
      slab(x - 2, 436, 19, 75, 0x8a796e, 0.23)
    }
    for (const x of [51, 296]) {
      pane(x, 160, 162, 132, 7, iron, 0x526068, true)
      for (let k = 0; k < 4; k++) slab(x, 160 + 43 * k, 162, 3.4, iron, 0.099)
      for (let k = 0; k < 8; k++) slab(x + (162 * k) / 7, 160, 2, 132, iron, 0.089)
      slab(x - 7, 147, 177, 13, 0xa38a74, 0.185)
      slab(x - 9, 293, 181, 11, 0xd1bca8, 0.255)
    }
    slab(0, 3, 512, 12, 0x63736d, 0.46)
    slab(0, 95, 512, 7, 0xcbb7a2, 0.16)
    for (let x = 14; x < 512; x += 41) slab(x, 10, 6, 19, 0x62584e, 0.355)
    // Water stains, patched masonry and faded, broken paint at hand height.
    c.save()
    c.lineWidth = 2.3
    c.strokeStyle = '#4f44473a'
    for (const x of [58, 319]) {
      c.beginPath()
      c.moveTo(x, 397)
      for (let j = 0; j < 5; j++) {
        const a = x + j * 16
        c.bezierCurveTo(a + rand() * 60, 374 - rand() * 56, a - 13, 444, a + 12, 368 + rand() * 34)
      }
      c.stroke()
    }
    c.restore()
    for (let i = 0; i < 165; i++) {
      const x = rand() * 512
      wash(x, 408 + rand() * 71, rand() * 10, rand() * 51, '#ece1cf31', '#80726420')
    }
  }
  if (t === 1) {
    brick(0, 261, 512, 251, 37, 24, 0xb78c5b, true)
    slab(0, 245, 512, 14, ivory, 0.35)
    for (let x of [31, 193, 356]) window(x, 71, 125, 104, 4, 0x3b493e, 0x658a77, true)
    window(45, 322, 127, 97, 4, iron, 0x689394, true)
    gate(210, 313, 64, 0x592e21, 2, true)
    gate(305, 290, 176, 0x9d4834, 4)
    slab(0, 0, 512, 10, 0x9d6345, 0.36)
  }
  if (t === 2) {
    brick(0, 0, 512, 512, 16, 4.4, 0xb66344)
    for (let i = 0; i < 5; i++) {
      const y = 14 + 80 * i
      slab(0, y - 8, 512, 7, concrete, 0.071)
      for (const x of [35, 329]) {
        pane(x, y + 17, 146, 34, 4, iron, i === 0 ? 0x303039 : 0x708b91, false, i > 0)
        slab(x - 2, y + 52, 150, 3, concrete, 0.135)
      }
      rect(211, y, 90, 75, 0x352a2a)
      wash(215, y, 71, 60, '#262026', '#76564a')
      grille(211, y + 54, 90, 20, 0x51494a)
      slab(204, y + 73, 104, 4, concrete, 0.535)
    }
    rect(0, 412, 512, 100, 0x998477)
    for (let x of [4, 201, 302, 496]) slab(x, 0, 11, 512, concrete, 0.096)
    gate(21, 431, 157, 0x834e38)
    gate(221, 439, 69, iron, 2, true)
    gate(331, 431, 148, 0x516266)
  }
  if (t === 3 || t === 4 || t === 7 || t === 8) {
    const floors = t === 3 ? 7 : t === 7 ? 6 : 4
    const glass = [0, 0, 0, 0x576774, 0x555463, 0, 0, 0x5094b3, 0x309494][t]
    const trim = t === 4 ? red : t === 7 ? 0xe2edf0 : ivory
    if (t === 8) brick(0, 0, 512, 98, 16, 5, 0xb6674c)
    for (let i = 0; i < floors; i++) {
      const dy = (t === 4 || t === 8 ? 392 : 424) / floors,
        y = dy * i + 7
      const left = t === 7 ? 62 : 28
      pane(
        left,
        y + dy * 0.125,
        512 - left * 2,
        dy * 0.625,
        t === 7 ? 8 : 12,
        t === 8 ? 0x4d8079 : iron,
        glass,
        false,
        t === 3,
      )
      for (let x = left; x <= 512 - left; x += (512 - 2 * left) / 6)
        slab(x - 1.25, y + dy * 0.125, 2.5, dy * 0.625, t === 3 ? 0x847267 : inox, 0.083)
      slab(0, y + dy - 9, 512, 6, trim, 0.34)
      if (t === 3 || t === 8) {
        // Stepped curved balconies and projecting horizontal bands.
        const count = t === 3 ? 2 : 1
        for (let k = 0; k < count; k++) {
          const x = t === 3 ? 60 + k * 220 : 92,
            length = t === 3 ? 172 : 328
          for (let j = 0; j < 7; j++) {
            const d = 0.38 + 0.54 * Math.sin((Math.PI * (j + 0.5)) / 7)
            slab(x + (length * j) / 7, y + dy - 12, length / 7, 9, ivory, d)
            if (t === 8) {
              slab(
                x + (length * j) / 7,
                y + dy - 33,
                length / 7,
                21,
                0x436d6a,
                d - 0.059,
                d - 0.088,
              )
              slab(x + (length * j) / 7, y + dy - 35, length / 7, 2, inox, d - 0.04, d - 0.092)
            }
          }
        }
      }
    }
    for (let x of t === 4 ? [8, 242, 480] : [4, 486]) slab(x, 0, 22, 511, trim, 0.35)
    if (t === 7) for (const x of [25, 452]) slab(x, 0, 35, 431, 0x388cae, 0.38)
    if (t === 3) slab(246, 0, 20, 431, ivory, 0.39)
    if (t === 8 || t === 4) {
      gate(45, 415, 177, t === 8 ? 0xb28c4e : 0x5d5d5e, 5, true)
      pane(273, 414, 182, 83, 5, iron, glass, true)
      if (t === 8)
        for (let i = 0; i < 3; i++) slab(36, 504 + i * 2, 192, 3, 0xd6caba, 0.3 + i * 0.17)
    } else {
      gate(186, 445, 140, t === 3 ? 0xa69168 : iron, 4, true)
      pane(45, 445, 116, 48, 3, inox, glass)
      pane(348, 445, 116, 48, 3, inox, glass)
    }
    slab(0, 0, 512, 7, trim, 0.44)
  }
  if (t === 5) {
    rect(0, 451, 512, 61, turquoise)
    for (let x of [0, 169, 332, 496]) slab(x, 0, 16, 512, turquoise, 0.135)
    for (let x of [35, 199, 362]) {
      window(x, 68, 111, 111, 4, iron, 0x515761, false, turquoise)
      slab(x - 12, 187, 135, 13, ivory, 0.33)
    }
    slab(0, 235, 512, 16, turquoise, 0.335)
    gate(29, 307, 123, 0x664435, 3)
    gate(220, 334, 81, 0x6b4b30, 2, true)
    rect(195, 267, 126, 52, 0x194942)
    label('HOSTAL', 258, 294, 112, 32, ivory, 'Georgia')
    window(367, 332, 102, 92, 3, iron, 0x596675, true, turquoise)
    slab(0, 0, 512, 13, turquoise, 0.365)
  }
  if (t === 6) {
    brick(0, 0, 512, 512, 21, 14, 0xe2d9cb, true)
    brick(0, 421, 512, 91, 34, 27, 0x938578, true)
    for (let x of [6, 178, 338, 488]) slab(x, 0, 17, 512, 0xdbcdb9, 0.115)
    gate(197, 71, 133, 0x726256, 5)
    slab(0, 24, 512, 16, ivory, 0.19)
    slab(0, 0, 512, 24, 0xa15036, 0.28)
  }
  if (t === 9) {
    rect(0, 337, 512, 176, 0x964644)
    slab(0, 329, 512, 10, ivory, 0.11)
    for (let x of [0, 137, 347, 484]) slab(x, 0, 28, 329, 0xf3d9b8, 0.19)
    for (let x of [41, 385]) pane(x, 67, 84, 62, 4, iron, 0x847575, true)
    gate(175, 364, 162, 0x783935, 6)
    slab(155, 341, 202, 10, 0xf3d9b8, 0.61)
    slab(0, 0, 512, 12, 0xf1d2af, 0.335)
    pane(191, 67, 130, 62, 6, iron, 0x847575, true)
  }
  if (t === 10) {
    rect(0, 414, 512, 98, 0x934f3b)
    for (let x of [30, 352]) {
      window(x, 125, 128, 201, 4, iron, 0x526166, true)
      slab(x - 11, 100, 150, 18, ivory, 0.265)
    }
    gate(204, 117, 103, 0x63402f, 2, true)
    slab(188, 91, 134, 22, ivory, 0.28)
    slab(0, 26, 512, 17, ivory, 0.25)
    for (let x = 7; x < 512; x += 25) slab(x, 10, 6, 28, 0x805036, 0.33)
    slab(0, 0, 512, 12, 0x99462c, 0.41)
  }
  if (t === 11) {
    brick(0, 0, 512, 512, 22, 12, 0xd0b497, true)
    for (const x of [21, 266]) {
      rect(x, 142, 222, 364, 0x34282a)
      for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 13; k++) {
          const h = 15 + rand() * 24
          rect(
            x + 9 + k * 16,
            267 + j * 51 - h,
            12,
            h,
            [red, 0xe8a739, 0x9ca340, 0x477493, ivory][Math.floor(rand() * 5)],
          )
        }
        slab(x + 7, 267 + j * 51, 205, 5, 0x996f4a, 0.067)
      }
      for (let k = 0; k < 7; k++) rect(x, 142 + k * 8, 222, 7, 0x8c827a)
      slab(x - 8, 142, 8, 370, iron, 0.16)
      slab(x + 221, 142, 8, 370, iron, 0.16)
      slab(x + 6, 409, 209, 96, 0x91562f, 0.41)
      slab(x + 1, 402, 217, 9, 0xd1b793, 0.49)
    }
    rect(14, 28, 485, 101, 0xe8c046)
    label('ABARROTES', 256, 79, 440, 72, 0x8e251e)
    slab(0, 0, 512, 19, 0x889393, 0.38)
  }
  wash(0, 0, 512, 37, '#251d1955', '#251d1900')
  wash(0, 441, 512, 71, '#251d1900', '#251d1977')
  for (let j = 0; j < 6200; j++)
    rect(
      rand() * 512,
      rand() * 512,
      1 + rand() * 2,
      rand() * 2,
      rand() > 0.5 ? '#4b2a1718' : '#fff4db23',
    )
  for (let j = 0; j < 87; j++) {
    let x = rand() * 512,
      y = rand() > 0.5 ? 0 : rand() * 512
    wash(x, y, rand() * 6, rand() * 81, '#3b241811', '#36201200')
  }
  plans[t] = relief
}
export function paint(ctx, tile) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, 0, 512, 512)
  ctx.clip()
  design(ctx, tile)
  ctx.restore()
}

// Channels for a standing, back-lit HOTEL sign. Keep it clear of the projecting balconies.
function hotelSign(box, a, top, d, color) {
  const y = top - 2.28
  box(a, y, d, 0.83, 4.56, 0.17, color)
  for (const side of [-1, 1]) {
    box(a + side * 0.43, y, d, 0.047, 4.6, 0.23, ivory)
    box(a, y + side * 1.7, d * 0.5, 0.12, 0.115, d, iron)
  }
  const strokes = [
    [
      [0, 0, 1, 7],
      [4, 0, 1, 7],
      [1, 3, 3, 1],
    ],
    [
      [0, 0, 1, 7],
      [4, 0, 1, 7],
      [1, 0, 3, 1],
      [1, 6, 3, 1],
    ],
    [
      [0, 0, 5, 1],
      [2, 1, 1, 6],
    ],
    [
      [0, 0, 1, 7],
      [1, 0, 4, 1],
      [1, 3, 3, 1],
      [1, 6, 4, 1],
    ],
    [
      [0, 0, 1, 7],
      [1, 6, 4, 1],
    ],
  ]
  strokes.forEach((letter, i) => {
    for (const [x, j, w, h] of letter)
      box(
        a + 0.265 - (x + w / 2) * 0.106,
        top - 0.21 - i * 0.87 - (j + h / 2) * 0.093,
        d + 0.111,
        0.106 * w,
        0.093 * h,
        0.071,
        ivory,
      )
  })
}

function stall(box, a, y, span, seed) {
  const color = [0xae3320, 0xf4b13b, 0x7e963c, 0xa42328, 0xadc34e, 0xf3892b]
  for (let j = -1; j <= 1; j++) {
    const x = a + span * 0.241 * j
    box(x, y + 0.11, 0.246, span * 0.215, 0.19, 0.425, 0x8c5a2f)
    for (let row of [0, 1])
      box(x, y + 0.057 + row * 0.104, 0.47, span * 0.228, 0.072, 0.04, 0xc48851)
    for (let k = 0; k < 6; k++)
      box(
        x + (k - 2.5) * span * 0.034,
        y + 0.215 + (k % 2) * 0.026,
        0.332,
        span * 0.032,
        0.142,
        0.175,
        color[(seed + j + 7) % 6],
      )
  }
}

// Sun-bleached roof sheets over the long railway wall. Apart from minor variations
// in the metal, all of these lots belong to the same hall, on one continuous ridge.
function depotRoof({ w, profile, box, quad }) {
  const { h } = profile,
    s = w.width / 2,
    d = Math.min(7.5, w.width * 0.8)
  const colors = [0x7f8980, 0x89918b, 0x959993, 0x919792]
  const slope = (a, y, b, v) => {
    const strips = Math.max(3, Math.round(w.width / 1.39))
    for (let j = 0; j < strips; j++) {
      const x = (w.width * j) / strips - s,
        X = x + w.width / strips
      quad([x, y, a], [X, y, a], [X, v, b], [x, v, b], colors[(j + w.seed) % 4])
      quad(
        [x, y + 0.023, a],
        [x + 0.039, y + 0.023, a],
        [x + 0.039, v + 0.023, b],
        [x, v + 0.023, b],
        0xb4b8af,
      )
    }
  }
  const ridge = -d * 0.495,
    top = h + 1.642,
    low = h + 0.589
  slope(0.634, low, ridge, top)
  slope(-d - 0.391, low, ridge, top)
  for (const x of [-s, s]) {
    quad([x, h, -d - 0.391], [x, h, 0.629], [x, low, 0.629], [x, low, -d - 0.391], 0xa99e90)
    quad([x, low, -d - 0.391], [x, low, 0.629], [x, top, ridge], [x, top, ridge], 0xb2a79a)
  }
  box(0, top, ridge, w.width, 0.081, 0.26, 0x999d97)
  box(0, low - 0.038, 0.629, w.width, 0.105, 0.079, 0xb3bab0)
  box(0, h + 0.345, 0.364, w.width, 0.394, 0.123, 0x243e37)
  for (let x = -s + 0.26; x < s; x += 1.469) {
    box(x, h + 0.292, 0.498, 0.094, 0.482, 0.131, 0x4d7663)
    box(x, h + 0.422, 0.566, 0.107, 0.117, 0.272, 0x82937f)
  }
  box(0, h + 0.069, 0.473, w.width, 0.237, 0.204, 0xd6cec0)
}

// This volume spans both sides of the same corner. Build its barrel roof once,
// from the street vectors of the two block edges, even if the lots are subdivided.
function sportsHall({ w, profile, box, quad }) {
  const along = Math.abs(w.v) > 0.7,
    s = w.width * 0.5,
    h = profile.h
  const pink = 0xd58a7c,
    pale = 0xe6c7b0,
    base = 0x9b4f42
  if (!along) {
    // North end, in three bays with vertical cream pilasters. Finish the gable
    // continuously over the three lots at the original corner on 1º de Noviembre.
    box(0, h * 0.5, 0.094, w.width, h, 0.198, pink)
    box(0, 1.49, 0.215, w.width, 2.89, 0.061, base)
    box(0, 3.124, 0.225, w.width, 0.379, 0.068, 0xf2dac7)
    for (const j of [-1, 1]) box(j * s * 0.772, h / 2, 0.24, w.width * 0.139, h, 0.058, pale)
    if (w.dist > 24 || w.dist < 14) return
    // Local origin is the end lot on the cross street, x increasing east.
    const L = 5 * 11.778
    const skew = (w.u * -18.04 + w.v * 68.32) / Math.hypot(18.04, 68.32)
    const depth = Math.sqrt(1 - skew * skew)
    const roofHeight = (t) => h + 0.55 + 3.68 * (1 - (t * 2 - 1) ** 2)
    const pt = (t, d, y) => [s - 3 * w.width * t + d * skew, y, -d * depth]
    const edge = (t, d, dy = 0) => pt(t, d, roofHeight(t) + dy)
    const strips = 72
    for (let j = 0; j < strips; j++) {
      const t = j / strips,
        T = (j + 1) / strips
      const a = edge(t, -0.461),
        b = edge(T, -0.461)
      const sheet = [0x807571, 0x8f837e, 0x8c817c, 0x897974, 0x94877e][j % 5]
      quad(a, b, edge(T, L + 0.25), edge(t, L + 0.25), sheet)
      quad(
        a,
        edge(t + 0.0012, -0.461, 0.039),
        edge(t + 0.0012, L + 0.25, 0.039),
        edge(t, L + 0.25),
        0xaaa29d,
      )
      for (const dir of [-0.33, L]) {
        const phase = ((j + 0.5) / 24) % 1
        const color =
          (phase < 0.19 && phase > 0.041) || (phase < 0.957 && phase > 0.818) ? pale : pink
        quad(pt(t, dir, h - 0.025), pt(T, dir, h - 0.025), edge(T, dir), edge(t, dir), color)
        quad(
          edge(t, dir - 0.14, -0.132),
          edge(T, dir - 0.14, -0.132),
          edge(T, dir - 0.14, 0.072),
          edge(t, dir - 0.14, 0.072),
          0x493e3c,
        )
      }
    }
    for (let j = 1; j < 10; j++) {
      const d = (j * L) / 10
      for (let i = 0; i < 24; i++)
        quad(
          edge(i / 24, d, 0.044),
          edge((i + 1) / 24, d, 0.044),
          edge((i + 1) / 24, d + 0.073, 0.044),
          edge(i / 24, d + 0.073, 0.044),
          0x635c57,
        )
    }
    // Rear elevation and the far side of the hall close the roof over the courtyard.
    quad(pt(1, 0, 0.1), pt(1, L, 0.1), edge(1, L), edge(1, 0), 0xbc806b)
    quad(pt(0, L, 0.1), pt(1, L, 0.1), edge(1, L), edge(0, L), 0xc07c64)
    quad(pt(0, 0, h - 0.037), pt(0, L, h - 0.037), edge(0, L), edge(0, 0), 0xc58b6e)
    return
  }
  const first = w.m < 692
  box(0, h * 0.5, 0.042, w.width, h, 0.118, 0xca8055)
  box(0, 1.554, 0.161, w.width, 3.06, 0.146, 0x944337)
  box(0, 3.183, 0.18, w.width, 0.34, 0.182, 0xf6dfbe)
  box(0, h - 0.06, 0.153, w.width, 0.248, 0.174, 0x9f7559)
  for (const u of [-1, 1]) {
    box(s * u * 0.963, h * 0.5, 0.212, 0.438, h, 0.211, pale)
    box(s * u * 0.963, 1.612, 0.321, 0.472, 3.091, 0.069, 0x86423a)
  }
  if (first) {
    const x = -s * 0.412,
      mid = h * 0.613
    box(x, h * 0.625, 0.137, s * 0.867, h * 0.611, 0.121, 0xa69278)
    for (const sign of [-1, 1]) {
      const t = x + sign * 1.918
      quad(
        [t, mid - 0.412, 0.263],
        [x, mid - 2.103, 0.263],
        [x, mid + 1.103, 0.263],
        [t, mid + 1.94, 0.263],
        0xded9c7,
      )
      quad(
        [t, mid + 0.679, 0.266],
        [x, mid - 0.97, 0.266],
        [x, mid - 0.21, 0.266],
        [t, mid + 1.367, 0.266],
        0x39688b,
      )
    }
    box(x, 1.784, 0.283, 2.763, 2.354, 0.111, 0x96522e)
    for (let k = -5; k <= 5; k++) box(x + k * 0.225, 1.784, 0.343, 0.021, 2.344, 0.026, 0x6d3527)
  } else {
    const y = h - 1.453
    box(0, y, 0.189, w.width * 0.801, 1.243, 0.13, 0x503e34)
    for (let i = 0; i < 14; i++) {
      box(
        (i - 6.5) * w.width * 0.056,
        y,
        0.258,
        w.width * 0.049,
        1.062,
        0.021,
        i % 3 ? 0x5c6262 : 0x565857,
      )
    }
    for (const u of [-1, 1]) box(0, y + u * 0.673, 0.285, w.width * 0.837, 0.073, 0.141, pale)
    if (w.seed % 2)
      for (let k = -1; k <= 1; k++) box(k * 2.96, 5.355, 0.164, 2.826, 1.771, 0.127, 0xb88463)
  }
}

// An arc in plan, swept vertically between two levels. The horizontal bands use
// the same profile as the glazing, with a projecting stone cap and a dark underside.
function curvedBay({ box, quad, w }, x, width, y, dy, project, turquoise, floor) {
  const segments = 14
  const a = (t) => x + width * (t - 0.5)
  const d = (t) => 0.312 + project * (1 - (2 * t - 1) ** 2)
  const point = (t, Y, offset = 0) => [a(t), y + Y * dy, d(t) + offset]
  const slab = (i, j, lo, hi, col, out = 0) =>
    quad(point(i, lo, out), point(j, lo, out), point(j, hi, out), point(i, hi, out), col)
  const band = (i, j, lo, hi, col, out) => {
    slab(i, j, lo, hi, col, out)
    for (const height of [lo, hi])
      quad(
        point(i, height, out),
        point(j, height, out),
        [a(j), y + height * dy, -0.018],
        [a(i), y + height * dy, -0.018],
        height === lo ? 0xb8a88d : ivory,
      )
  }
  const colors = turquoise
    ? [0x357578, 0x337071, 0x31686c, 0x386c6c, 0x305d61]
    : [0x48515a, 0x665b52, 0x5a5350, 0x4e4643, 0x615448]
  for (let i = 0; i < segments; i++) {
    const t = i / segments,
      T = (i + 1) / segments
    const glass = colors[(w.seed + floor * 3 + i * 9) % colors.length]
    const curtain = !turquoise && (floor * 5 + i * 9 + w.seed) % 7 < 3
    const trim = turquoise ? 0xdad8ce : 0xe7d0a9
    const shade = turquoise ? 0x244f51 : 0x383435
    slab(t, T, 0.19, 0.824, curtain ? 0x9a8164 : glass)
    slab(t, T, 0.199, 0.295 + (i % 3) * 0.022, curtain ? 0x866849 : shade, 0.007)
    slab(t, T, 0.778, 0.829, shade, 0.008)
    slab(t, T, 0.727, 0.742, shade, 0.009)
    if (curtain) {
      for (let k = 0; k < 4; k++) {
        const left = t + (0.095 + k * 0.217) / segments
        slab(left, left + 0.004, 0.286, 0.746, k % 2 ? 0xb09b79 : 0x725948, 0.012)
      }
    } else if (i % 3 === 1) {
      slab(t + 0.006, t + 0.012, 0.387, 0.721, turquoise ? 0x528a87 : 0x776f67, 0.012)
    }
    if (i % 2 === 0 || !turquoise)
      slab(t, t + 0.0037, 0.18, 0.824, turquoise ? inox : 0x2f302e, 0.014)
    band(t, T, 0.057, 0.19, trim, 0.16)
    slab(t, T, 0.105, 0.125, turquoise ? 0xc0b9a3 : 0x977c58, 0.171)
    band(t, T, 0.824, 1.057, trim, 0.159)
    slab(t, T, 0.864, 0.892, turquoise ? 0xb3ad9b : 0xab9177, 0.172)
    if (turquoise) {
      band(t, T, 0.062, 0.137, ivory, 0.475)
      slab(t, T, 0.137, 0.35, 0x81a5a5, 0.409)
      slab(t, T, 0.35, 0.381, ivory, 0.458)
      if (i % 2 === 0) slab(t, t + 0.007, 0.132, 0.4, ivory, 0.453)
    }
  }
  for (const t of [0, 1]) {
    box(a(t), y + dy * 0.55, 0.223, 0.126, dy * 0.976, 0.585, turquoise ? ivory : 0xddc59d)
  }
}

function cornerTower(data) {
  const {
    w,
    profile: { h, tower },
    box,
    quad,
  } = data
  const s = w.width / 2,
    along = Math.abs(w.v) > 0.7
  const ground = tower ? 4.092 : 4.311,
    count = tower ? 4 : 5,
    dy = (h - ground) / count
  const span = w.width * (tower ? 0.656 : 0.697)
  const shift = tower ? s * (along ? -0.158 : 0.158) : 0
  for (let i = 0; i < count; i++) {
    curvedBay(data, shift, span, ground + i * dy, dy, tower ? 0.742 : 1.06, tower, i)
  }
  const trim = tower ? ivory : 0xdfc69c
  box(0, h + 0.347, -0.068, w.width + 0.036, 0.629, 0.619, trim)
  box(0, h + 0.627, 0.16, w.width + 0.122, 0.137, 0.723, ivory)
  for (const k of [-1, 1]) {
    const x = k * s * 0.937
    box(x, h * 0.516, 0.36, 0.351, h * 0.996, 0.343, trim)
    box(x, h * 0.516, 0.559, 0.155, h * 0.996, 0.064, ivory)
    for (let i = 0; i < count; i++) box(x, ground + i * dy, 0.584, 0.528, 0.176, 0.187, ivory)
  }
  if (tower) {
    const a = along ? 1 : -1
    // The masonry attic is set back behind an unfinished open concrete storey.
    box(0, h + 1.532, -2.542, w.width * 0.962, 2.13, 3.227, 0xb76c51)
    for (let i = 0; i < 12; i++)
      box(0, h + 0.786 + i * 0.161, -0.927, w.width * 0.958, 0.014, 0.031, 0xdf9b7c)
    box(0, h + 2.714, -2.024, w.width, 0.214, 4.703, concrete)
    for (let i = -2; i <= 2; i++) {
      box(i * s * 0.472, h + 1.543, -0.291, 0.242, 2.116, 0.315, concrete)
      if (i !== 0) box(i * s * 0.392, h + 1.755, -0.899, s * 0.315, 1.058, 0.119, 0x483f3a)
    }
    const width = w.width * 0.272,
      x = a * s * 0.641
    for (let i = 0; i < 3; i++) {
      const y = ground + dy * i
      box(x, y + dy * 0.52, 0.416, width, dy, 0.361, 0x357a7f)
      box(x, y + dy * 0.069, 0.554, width, 0.223, 0.252, 0xcedfd5)
      for (let j = -1; j <= 1; j++)
        box(x + j * width * 0.33, y + dy * 0.504, 0.609, 0.038, dy * 0.775, 0.047, inox)
    }
    // Arched bronze lattice and flared stone steps of the avenue entrance.
    const cx = s * 0.443
    box(cx, 1.63, 0.31, w.width * 0.325, 2.903, 0.682, 0x33332e)
    for (let i = -7; i <= 7; i++) {
      const x = cx + i * 0.202,
        height = 2.355 + 0.569 * Math.sqrt(1 - (i / 7) ** 2)
      box(x, 0.51 + height * 0.5, 0.702, 0.041, height, 0.062, 0xd6b263)
    }
    for (let i = 0; i < 4; i++) {
      box(
        cx,
        0.166 + i * 0.116,
        0.898,
        w.width * 0.387 - i * 0.127,
        0.139,
        1.346 - i * 0.247,
        0xb9afa0,
      )
      box(cx, 0.711 + i * 0.683, 0.744, 2.903, 0.042, 0.051, 0xe8cc89)
    }
    for (const k of [-1, 1]) {
      box(cx + k * 1.691, 1.841, 0.581, 0.275, 3.512, 0.593, ivory)
      box(cx + k * 1.691, 0.683, 0.601, 0.486, 0.342, 0.745, inox)
    }
    for (let i = 0; i < 16; i++) {
      const pos = (j, off) => [
        cx + (1.681 + off) * Math.cos((Math.PI * j) / 16),
        2.684 + (0.892 + off) * Math.sin((Math.PI * j) / 16),
        0.855,
      ]
      quad(pos(i, 0), pos(i + 1, 0), pos(i + 1, 0.183), pos(i, 0.183), ivory)
    }
  } else {
    // Mirrored shop frontage beneath the hotel, with large rectangular granite piers.
    for (let i = -2; i <= 2; i++) {
      const x = s * 0.372 * i
      box(x, 1.961, 0.288, 0.492, 3.764, 0.693, 0x685245)
      box(x, 1.914, 0.653, 0.306, 3.506, 0.042, 0x997967)
      for (const y of [0.341, 0.571, 3.592, 3.83]) box(x, y, 0.33, 0.634, 0.084, 0.847, 0xc5af97)
    }
    box(0, 3.828, 0.702, w.width * 0.978, 0.257, 1.637, trim)
    box(0, 3.996, 1.427, w.width * 0.971, 0.105, 0.184, 0x937a5e)
    if (along) {
      for (const x of [-0.507, 0.507]) box(x, h + 1.513, -0.149, 0.297, 1.851, 0.212, 0x308455)
      box(0, h + 1.457, -0.149, 0.99, 0.283, 0.212, 0x308455)
      for (let i = 0; i < 22; i++) {
        const p = (t, r) => [
          Math.cos((t * 2 * Math.PI) / 22) * r,
          h + 1.407 + Math.sin((t * 2 * Math.PI) / 22) * r,
          -0.113,
        ]
        quad(p(i, 1.262), p(i + 1, 1.262), p(i + 1, 1.432), p(i, 1.432), 0x347e56)
      }
    }
  }
}

// In the first block the exposed stair landing is seen from the side, above
// the low garages. It has breeze-block openings instead of a finished gable.
function brickReturn({ w, profile, box, quad }) {
  const h = profile.h,
    x = w.width / 2
  if (Math.abs(w.v) < 0.72) return
  const plane = (z1, z2, y1, y2, offset, color) => {
    const a = x + offset
    quad([a, y1, z1], [a, y1, z2], [a, y2, z2], [a, y2, z1], color)
  }
  const top = h + 0.287
  const lo = 6.15,
    d = -7.515
  plane(d, 0, lo, top, 0.066, 0xb77760)
  for (let j = 0; j < 66; j++) {
    const y = lo + j * 0.186
    plane(d, 0, y, y + 0.008, 0.077, 0xcc9981)
    for (let i = 0; i < 4; i++) {
      const z = d + (i + 0.22) * 1.77 + (j % 2) * 0.41
      plane(z, z + 0.514, y + 0.012, y + 0.156, 0.084, j % 2 ? 0xbd7b62 : 0xb26c54)
    }
  }
  for (const z of [-7.42, -4.55, -2.63, -0.127])
    box(x + 0.103, (h + lo) * 0.5, z, 0.189, h - lo, 0.234, 0xb9a99a)
  for (let j = 0; j < 5; j++) {
    const y = top - j * 3.036
    box(x + 0.103, y, -3.738, 0.219, 0.252, 7.524, 0xbfb7a6)
    if (j === 4) break
    plane(-4.441, -2.742, y - 2.898, y - 0.132, 0.157, 0x3e3630)
    plane(-4.394, -2.8, y - 2.785, y - 0.297, 0.162, 0x564741)
    for (let k = 0; k < 6; k++) {
      const z = -4.355 + k * 0.282
      box(x + 0.206, y - 2.72 + k * 0.22, z, 0.083, 0.089, 0.297, 0xa8917d)
    }
    for (let k = 0; k <= 8; k++)
      box(x + 0.262, y - 2.362, -4.38 + k * 0.191, 0.048, 1.067, 0.036, 0x68584c)
    box(x + 0.264, y - 1.842, -3.604, 0.054, 0.047, 1.659, 0xc2aca2)
    for (const z of [-6.99, -6.19, -2.386, -1.421]) {
      plane(z, z + 0.709, y - 0.726, y - 0.362, 0.123, 0x432f27)
      plane(z, z + 0.709, y - 0.624, y - 0.456, 0.136, 0x624b3e)
      box(x + 0.156, y - 0.73, z + 0.347, 0.161, 0.046, 0.813, 0xb9aa9a)
    }
  }
  for (let j = 0; j < 4; j++)
    box(x + 0.102, h + 0.636, -2.681 - j * 0.426, 0.025, 0.763, 0.023, 0x76452d)
  // Rust-stained starter bars and exposed crown beams.
  for (let j = 0; j < 6; j++) {
    const a = (j - 2.5) * w.width * 0.18
    box(a, h + 0.593, -0.099, 0.173, 0.91, 0.236, 0xbdb3a8)
    box(a, h + 1.126, -0.129, 0.027, 0.486, 0.034, 0x64402f)
    box(a + 0.064, h + 1.01, -0.062, 0.029, 0.392, 0.021, 0x704638)
  }
}

// A few letters for raised trade signs. Each horizontal run is one face,
// independent of the facade atlas used on the lower detail level.
const letters = {
  A: '25755',
  B: '65656',
  C: '34443',
  D: '65556',
  E: '74647',
  F: '74644',
  G: '34553',
  H: '55755',
  I: '72227',
  J: '11152',
  K: '55655',
  L: '44447',
  M: '57755',
  N: '57555',
  O: '25552',
  P: '65644',
  Q: '25573',
  R: '65655',
  S: '34216',
  T: '72222',
  U: '55557',
  V: '55552',
  X: '55255',
  Y: '55222',
  Z: '71247',
}
function textBoard(data, a, y, d, width, height, title, bg, fg = 0xfff4d7) {
  const { box, quad } = data
  const k = Math.min((width * 0.87) / (4 * title.length - 1), height * 0.143),
    l = k * 1.072
  box(a, y, d - 0.073, width, height, 0.146, bg)
  for (const s of [-1, 1]) box(a, y + s * height * 0.47, d + 0.012, width + 0.047, 0.043, 0.069, fg)
  const start = a + (4 * title.length - 1) * k * 0.5
  for (let j = 0; j < title.length; j++) {
    const codes = letters[title[j]]
    if (!codes) continue
    for (let i = 0; i < 5; i++) {
      const bits = Number(codes[i])
      for (let p = 0; p < 3; p++) {
        if (!(bits & (4 >> p))) continue
        const x = start - k * (4 * j + p),
          u = y + (2.5 - i) * l
        let n = 1
        while (p + n < 3 && bits & (4 >> (p + n))) n++
        const v = x - n * k
        quad([x, u - l, d + 0.016], [v, u - l, d + 0.016], [v, u, d + 0.016], [x, u, d + 0.016], fg)
        p += n - 1
      }
    }
  }
}
function awning(data, center, width, height, color, depth = 1.32, striped = true) {
  const { quad, box } = data
  for (let i = 0; i < 13; i++) {
    const v = center + width * (i / 13 - 0.5),
      u = v + width / 13
    const col = striped && i % 2 ? 0xebe3d6 : color
    quad(
      [u, height - 0.482, depth],
      [v, height - 0.482, depth],
      [v, height, 0.134],
      [u, height, 0.134],
      col,
    )
    quad(
      [u, height - 0.72, depth],
      [v, height - 0.72, depth],
      [v, height - 0.481, depth],
      [u, height - 0.481, depth],
      col,
    )
    box(
      (u + v) / 2,
      height - 0.691,
      depth + 0.013,
      width / 13,
      0.031,
      0.022,
      striped ? 0x884225 : ivory,
    )
  }
  for (const s of [-1, 1]) {
    const x = center + s * (width * 0.5 - 0.038)
    box(x, height - 0.451, depth * 0.5, 0.052, 0.047, depth, iron)
    box(x, height - 0.616, depth * 0.461, 0.05, 0.046, depth * 0.945, iron, -0.274)
  }
}

function cornerShop(data) {
  const {
    w,
    profile: { h },
    box,
    quad,
  } = data
  const s = w.width * 0.5,
    along = Math.abs(w.v) > 0.7
  // Old tile roof and light green awnings opposite the salmon-coloured houses.
  for (const a of [-1, 1]) {
    const x = a * s * 0.483
    box(x, 1.743, 0.581, w.width * 0.413, 3.243, 0.195, 0xeaecd7)
    box(x, 1.448, 0.702, w.width * 0.254, 2.642, 0.087, 0x3b3930)
    for (let j = -2; j <= 2; j++) box(x + j * 0.381, 1.61, 0.754, 0.046, 1.991, 0.052, 0x938663)
    for (let i = 0; i < 3; i++) {
      const y = 0.927 + i * 0.512
      box(x, y, 0.831, w.width * 0.197, 0.059, 0.194, 0x956339)
      for (let j = -5; j <= 5; j++)
        box(
          x + j * 0.2,
          y + 0.156,
          0.883,
          0.158,
          0.228 + (j % 2) * 0.026,
          0.123,
          [0xd5b253, 0xb24d2e, 0x598733, 0x95afd6][(i + j + 8) % 4],
        )
    }
    awning(data, x, w.width * 0.369, 3.152, 0x9cad32, 1.532, false)
  }
  const y = h + 0.137
  box(0, y, 0.183, w.width * 0.987, 1.546, 0.421, 0x99322f)
  textBoard(data, 0, y, 0.472, w.width * 0.883, 1.233, along ? 'MERCADO' : 'BAZAR', 0xae3537)
  for (const a of [-1, 1]) {
    for (const sign of [-1, 1])
      box(a * s * 0.746 + sign * 0.115, y + 1.039, -0.43, 0.083, 2.113, 0.067, iron)
  }
  if (along) {
    box(-s * 0.381, y + 1.891, -0.369, s * 1.13, 1.911, 0.122, 0x94887b)
    textBoard(data, -s * 0.381, y + 1.87, -0.257, s * 1.087, 1.553, 'FOTO', 0xf5ead3, 0x97342f)
  }
  for (let j = -2; j <= 2; j++) {
    const x = s * 0.38 * j
    quad(
      [x - 0.174, 0.131, 0.75],
      [x + 0.174, 0.131, 0.75],
      [x + 0.174, 0.646, 0.75],
      [x - 0.174, 0.646, 0.75],
      0xb4c055,
    )
  }
}
function bankFront({ w, profile: { h }, box, quad }) {
  const s = w.width / 2
  box(0, h * 0.5, 0.184, w.width, h, 0.436, 0xe9dfc9)
  for (let i = 0; i < 4; i++) {
    const y = h - 1.889 - i * 2.844
    box(0, y, 0.426, w.width, 1.591, 0.121, 0x424141)
    for (let j = 0; j < 12; j++) {
      const x = ((j - 5.5) * w.width) / 12
      box(x, y, 0.492, w.width / 12 - 0.043, 1.431, 0.043, (j + i) % 4 ? 0x484644 : 0x60504a)
      box(x, y + 0.367, 0.533, w.width / 12, 0.036, 0.046, 0x302a28)
    }
    box(0, y - 0.86, 0.541, w.width, 0.136, 0.198, 0xb8a992)
  }
  for (const i of [-1, 1]) {
    const x = s * (i === 1 ? 0.659 : 0.398)
    box(x, h * 0.5, 0.481, 0.689, h + 0.821, 0.395, 0xa03329)
    box(x + 0.246, h * 0.5, 0.681, 0.045, h + 0.777, 0.038, 0xca5440)
  }
  for (let j = -2; j <= 2; j++)
    box(j * w.width * 0.164, 1.51, 0.473, w.width * 0.149, 2.717, 0.231, 0x56483c)
  box(0, 2.944, 0.742, w.width, 0.113, 0.97, 0x793027)
  box(0, h + 0.112, -0.041, w.width, 0.389, 0.953, 0xe4dcca)
  if (w.start) {
    const x = -s - 0.08
    // Billboard painted on the blind return of the commercial building.
    quad([x, 3.742, -0.081], [x, 3.742, -7.44], [x, h, -7.44], [x, h, -0.081], 0xb34840)
    for (let i = 0; i < 7; i++) {
      const y = 4.491 + 0.146 * i
      quad(
        [x - 0.024, y, -0.794],
        [x - 0.024, y, -5.921 + i * 0.19],
        [x - 0.024, y + 0.074, -5.921 + i * 0.19],
        [x - 0.024, y + 0.074, -0.794],
        ivory,
      )
    }
  }
}

function shutters({ w, profile, box }, x, y, width, height, tone, slats = 12) {
  const u = w.width / 512,
    v = (profile.h - 0.12) / 512
  const cx = (256 - x - width * 0.5) * u,
    cy = profile.h - (y + height * 0.5) * v
  const W = width * u,
    H = height * v
  box(cx, cy, 0.111, W, H, 0.121, tone)
  for (let j = 1; j < slats; j++) box(cx, cy + H * (0.5 - j / slats), 0.179, W, 0.019, 0.032, iron)
  box(cx, cy - H / 2 + 0.016, 0.18, W, 0.06, 0.049, inox)
}

function windowBox({ w, profile, box }, x, y, wid) {
  const sx = w.width / 512,
    v = (profile.h - 0.12) / 512
  const cx = (256 - x - wid * 0.5) * sx,
    cy = profile.h - y * v
  box(cx, cy, 0.315, wid * sx, 0.143, 0.423, 0x986342)
  box(cx, cy + 0.078, 0.315, wid * sx + 0.033, 0.029, 0.458, 0xc59669)
  for (let i = 1; i < 13; i++) {
    const a = cx + wid * sx * (i / 13 - 0.5),
      h = 0.106 + 0.065 * Math.sin(i * 4.34)
    box(a, cy + 0.107 + h / 2, 0.339, 0.096, h + 0.066, 0.131, 0x4f683b)
    if (i % 3 !== 0)
      box(a + 0.023, cy + 0.153 + h, 0.39, 0.097, 0.089, 0.087, i % 2 ? 0xca4e34 : ivory)
  }
}

function balcony({ w, profile, box, quad }, x, y, wid, tone) {
  const sx = w.width / 512,
    cy = profile.h - (y * (profile.h - 0.12)) / 512
  const width = sx * wid,
    left = (256 - x) * sx
  box(left - width * 0.5, cy, 0.401, width, 0.141, 0.914, tone)
  for (const y of [0.178, 0.844]) box(left - width * 0.5, cy + y, 0.832, width, 0.044, 0.049, iron)
  const n = Math.max(4, Math.ceil(width / 0.145))
  for (let j = 0; j <= n; j++) {
    const a = left - (width * j) / n
    quad(
      [a, cy, 0.815],
      [a - 0.024, cy, 0.815],
      [a - 0.024, cy + 0.856, 0.815],
      [a, cy + 0.856, 0.815],
      iron,
    )
  }
  for (const a of [left, left - width]) {
    box(a, cy + 0.452, 0.831, 0.063, 0.876, 0.058, iron)
    box(a, cy + 0.844, 0.431, 0.041, 0.047, 0.829, iron)
  }
}

// Alter openings and window depth between neighbouring houses without a texture per lot.
function houseDetails(data, variant) {
  const {
    w,
    profile: { tile, h },
    box,
  } = data
  if (w.width < 5) return
  const tone = [0x8f6955, 0xb3a488, 0x768981, 0x74787a, 0x866d5b, 0x98918a][w.seed % 6]
  if (tile === 1) {
    if (w.m > 12 && w.m < 31) {
      box(0, 3.407, 0.193, w.width, 0.108, 0.516, 0xbec2ae)
      shutters(data, 39, 78, 108, 59, 0x867a68)
    } else if (w.m > 40) {
      if (variant % 2) shutters(data, 192, 71, 124, 47 + variant * 4, tone)
      if (variant % 3 === 2) windowBox(data, 36, 181, 112)
      if (variant % 4 === 0) balcony(data, 170, 212, 309, tone)
      if (variant % 4 === 2) shutters(data, 47, 322, 126, 97, 0x5a6b6c)
    }
  }
  if (tile === 2 && !data.profile.bare) {
    const right = variant % 3 === 2
    if (variant % 5 === 1 || right) {
      for (let i = 1; i < 5; i++)
        if ((i + variant) % 3 !== 0) balcony(data, right ? 317 : 21, 76 + i * 80, 165, concrete)
    }
    if (variant % 2) shutters(data, 21, 431, 155, 72, tone, 18)
    if (variant % 4 === 0) shutters(data, 331, 431, 147, 72, tone, 18)
    if (variant % 3 === 1) {
      for (const k of [-1, 1])
        for (let i = 0; i < 3; i++)
          box(k * w.width * 0.406 + i * 0.068, h + 0.916, -0.153, 0.019, 1.134, 0.021, 0x694c36)
    }
  }
  if (tile === 4 && !data.profile.bank && variant % 3 === 0) balcony(data, 39, 279, 429, ivory)
  if (tile === 5) {
    if (variant % 4 === 0) windowBox(data, 37, 186, 107)
    else if (variant % 2 === 1) balcony(data, 32, 207, 443, 0x36817a)
  }
  if (tile === 6 && variant % 3 === 2) shutters(data, 196, 79, 136, 426, tone, 22)
  if (tile === 10 && variant % 3 === 1) {
    windowBox(data, 353, 323, 127)
    shutters(data, 32, 126, 126, 133, tone)
  }
}

// Predios cuyas tiendas monta bolivarTiendas: aquí sólo lo que queda encima.
function altosFeria({ w, box }, tile, h) {
  const sx = w.width / 512, sy = (h - 0.12) / 512
  for (const [x, y, width, height, col, d, back] of plans[tile]) {
    const alto = h - y * sy, bajo = Math.max(3.44, h - (y + height) * sy)
    if (alto - bajo > 0.03) box((256 - x - width * 0.5) * sx, (alto + bajo) / 2, (d + back) / 2, width * sx, alto - bajo, d - back, col)
  }
  if (tile !== 11) return
  box(0, h - 79 * sy, 0.103, 492 * sx, 108 * sy, 0.251, 0xa89b83)
  for (let i = -3; i <= 3; i++) {
    box(i * 67 * sx, h - 79 * sy, 0.23, 63 * sx, 86 * sy, 0.024, VIDRIO | 0x535854)
    box(i * 67 * sx, h - 75 * sy, 0.263, 63 * sx, 0.036, 0.043, HIERRO | inox)
  }
}
export function detail({ w, profile, box, quad }) {
  const { tile, h } = profile
  if (w.width < 2.8) return
  const data = { w, profile, box, quad }
  if (profile.gym) return sportsHall(data)
  if (profile.bank) return bankFront(data)
  if (profile.bare) brickReturn(data)
  if (profile.study !== undefined) {
    const id = profile.study
    bespoke(data)
    if (id === 4) depotRoof(data)
    if (id === 8) {
      cornerTower(data)
      if (Math.abs(w.v) < 0.6) hotelSign(box, w.width * 0.373, h * 0.67, 0.98, 0xa22625)
    }
    if (id === 9) hotelSign(box, w.width * 0.297, h - 0.464, 1.106, 0x284370)
    if ([62, 65, 81].includes(id))
      hotelSign(box, w.width * 0.382, h - 0.54, 1.013, id === 65 ? 0x734927 : 0xa23124)
    if (id === 59 || id === 80 || id === 87)
      awning(
        data,
        w.width * 0.231,
        w.width * 0.433,
        2.978,
        id === 59 ? 0xb55632 : 0x43677a,
        1.12,
        false,
      )
    if (id === 19 || id === 21) {
      for (const side of [-1, 1])
        awning(
          data,
          side * w.width * 0.26,
          w.width * 0.376,
          3.156,
          id === 19 ? 0x98aa46 : 0x826d54,
          1.244,
          false,
        )
    }
    if (id === 29) awning(data, -w.width * 0.263, w.width * 0.416, 3.229, 0x645d45, 1.355, false)
    return
  }
  if (tile === 11 && w.m > 1060 && w.m < 1121 && w.side === 1 && w.width > 6.2)
    return cornerShop(data)
  if (profile.depot) depotRoof(data)
  if (profile.hotel || profile.tower) cornerTower(data)
  if (!plans[tile]) paint(document.createElement('canvas').getContext('2d'), tile)
  if (profile.feria) return altosFeria(data, tile, h)
  const sx = w.width / 512,
    sy = (h - 0.12) / 512
  for (const [x, y, width, height, col, d, back] of plans[tile]) {
    if ((profile.hotel || profile.tower) && y < 398 && d > 0.35) continue
    box(
      (256 - x - width * 0.5) * sx,
      h - (y + height * 0.5) * sy,
      (d + back) / 2,
      width * sx,
      height * sy,
      d - back,
      col,
    )
  }
  const edge = w.width * 0.47
  if (tile !== 4 && tile !== 7 && tile !== 3 && tile !== 8) {
    const a = edge * (w.seed % 2 ? -1 : 1)
    const col = tile === 0 ? 0x666f68 : w.seed % 3 ? 0x7f756b : 0xaea69b
    box(a, h * 0.5, 0.24, 0.092, h - 0.24, 0.095, col)
    for (let y = 0.58; y < h; y += 2.6) box(a, y, 0.185, 0.145, 0.065, 0.257, iron)
    box(a, 0.23, 0.316, 0.093, 0.093, 0.235, col, 0.45)
    if (tile !== 0 && tile !== 6 && w.width > 7 && w.seed % 3) {
      const x = a * 0.94
      box(x, 1.59, 0.153, 0.285, 0.418, 0.141, 0x75726c)
      box(x, 1.687, 0.23, 0.18, 0.132, 0.027, 0x2b3938)
      box(x, 2.55, 0.146, 0.031, 1.57, 0.032, iron)
      box(x, 3.33, 0.21, 0.23, 0.16, 0.36, 0x4b4d47)
      box(x, 3.29, 0.411, 0.183, 0.102, 0.057, 0xf2e5ca)
    }
  }
  const alongRoad = Math.abs(w.v) > 0.72
  if (alongRoad && (tile === 3 || (tile === 4 && w.side === 1 && w.m >= 217 && w.m < 228)))
    hotelSign(
      box,
      edge - 0.58,
      Math.min(h - 1, 12.7),
      tile === 3 ? 0.971 : 0.55,
      tile === 3 ? 0xa12a29 : 0x27569a,
    )
  if (tile === 5 && (w.m < 288 || w.m > 312 || !alongRoad)) {
    box(0, h - 292 * sy, 0.065, 134 * sx, 58 * sy, 0.165, 0x4c837b)
    for (let i = 0; i < 4; i++)
      box((i - 1.5) * 30 * sx, h - 292 * sy, 0.155, 27 * sx, 42 * sy, 0.031, 0x3e4b48)
  }
  const variant = (w.seed + Math.floor(w.m / 12) * 7) % 17
  houseDetails(data, variant)
  const board = [0x833b2b, 0x286558, 0x41607e, 0x883340, 0xdb8f26, 0x326e82, 0x935331][variant % 7]
  if (w.m > 50 && w.width > 5.4) {
    if (tile === 1 && variant % 3 === 0) {
      awning(data, sx * 147, w.width * 0.353, 2.95, board, 1.1)
      textBoard(
        data,
        sx * 147,
        3.266,
        0.342,
        w.width * 0.351,
        0.463,
        variant % 2 ? 'BAZAR' : 'PAN',
        board,
      )
    }
    if (tile === 2 && !profile.bare && variant % 3) {
      const y = h - 407 * sy
      textBoard(
        data,
        sx * 153,
        y,
        0.29,
        w.width * 0.336,
        0.543,
        ['TELAS', 'MODA', 'FOTO', 'TAXI'][variant % 4],
        board,
      )
      if (variant % 2 && y > 3.13) awning(data, sx * 153, w.width * 0.31, y - 0.291, board)
    }
    if (tile === 10 && variant % 2 && w.m < 1000) {
      box(0, 3.323, 0.341, w.width * 0.356, 0.27, 0.653, board)
      for (const side of [-1, 1])
        for (let i = -1; i <= 1; i++)
          box(side * w.width * 0.318 + i * 0.267, 1.486, 0.358, 0.214, 0.201, 0.336, 0x945138)
    }
    if (tile === 5 && variant % 2) awning(data, 0, w.width * 0.376, h - 252 * sy, board, 1.153)
  }
  if (tile === 1 && (w.m > 12 || w.m === 0) && (w.seed % 2 || w.m < 29)) {
    const x = -137 * sx
    const shade = w.seed % 2 ? 0x435e5a : 0x6d7373
    box(x, h - 398 * sy, 0.157, 180 * sx, 211 * sy, 0.09, shade)
    for (let i = 0; i < 15; i++)
      box(x, h - (302 + i * 14) * sy, 0.209, 180 * sx, 0.028, 0.036, iron)
    box(x, h - 500 * sy, 0.247, 181 * sx, 0.08, 0.075, shade)
    box(x, 1.04, 0.27, 0.31, 0.048, 0.087, inox)
    for (let j of [-1, 1]) {
      const a = x + j * 91 * sx
      box(a, h - 398 * sy, 0.169, 0.089, 211 * sy, 0.234, shade)
    }
  }
  if (tile === 1 && (w.seed % 4 === 1 || (w.m > 0 && w.m < 12))) {
    const a = w.width * 0.235
    box(a, 3.67, 0.44, 0.052, 0.052, 1.05, 0x6e5a47, 0.54)
    for (let i = 0; i < 3; i++) {
      const y = 3.92 - i * 0.26
      quad(
        [a, y - 0.26, 0.88],
        [a - 1.28, y - 0.36, 1.06],
        [a - 1.28, y - 0.1, 1.06],
        [a, y, 0.88],
        [0xbb2920, 0xe8af21, 0x287c43][i],
      )
    }
  }
  if (tile === 11) {
    if (variant % 4 === 1 || variant % 4 === 0) {
      const name = [
        'BAZAR',
        'TELAS',
        'MODA',
        'PAN',
        'FOTO',
        'BOTICA',
        'MERCADO',
        'TIENDA',
        'FRUTA',
      ][variant % 9]
      textBoard(data, 0, h - 79 * sy, 0.277, 496 * sx, 102 * sy, name, board)
      for (const k of [-1, 1]) {
        const x = k * w.width * 0.345,
          y = h - 79 * sy
        box(x, y, 0.296, 0.318, 0.337, 0.057, ivory)
        box(x, y, 0.336, 0.15, 0.177, 0.041, board)
      }
    } else if (w.m > 1350 ? Math.floor((w.m - 1350) / 12) % 5 !== 2 : w.seed % 3) {
      box(0, h - 79 * sy, 0.103, 492 * sx, 108 * sy, 0.251, 0xa89b83)
      for (let i = -3; i <= 3; i++) {
        box(i * 67 * sx, h - 79 * sy, 0.23, 63 * sx, 86 * sy, 0.024, 0x535854)
        box(i * 67 * sx, h - 75 * sy, 0.263, 63 * sx, 0.036, 0.043, inox)
      }
    }
    for (let i = 0; i < 2; i++) {
      const col = [0x91ac39, 0xad3c39, 0x367da7, 0x328463][(w.seed + i) % 4]
      const a = (256 - 13 - i * 245) * sx,
        b = a - 232 * sx,
        y = h - 125 * sy
      quad([a, y - 0.55, 1.37], [b, y - 0.55, 1.37], [b, y, 0.02], [a, y, 0.02], col)
      box((a + b) / 2, y - 0.645, 1.37, a - b, 0.19, 0.04, col)
      box((a + b) / 2, y - 0.695, 1.395, a - b, 0.034, 0.021, ivory)
      for (const x of [a, b]) box(x, y - 0.53, 0.68, 0.05, 0.05, 1.38, iron)
      if ((w.m > 1350 && (w.seed + i) % 4) || w.seed % 3 === i)
        stall(box, (a + b) / 2, h - 402 * sy, a - b, w.seed + 2 * i)
      else if (w.seed % 5 === 3) {
        const top = h - 194 * sy
        box((a + b) / 2, top * 0.5 + 0.42, 0.129, a - b - 0.23, top - 0.84, 0.112, 0x88827c)
        for (let j = 0; j < 14; j++)
          box(
            (a + b) / 2,
            top - (j * (top - 0.84)) / 14,
            0.19,
            a - b - 0.23,
            0.018,
            0.045,
            0x504e4b,
          )
      }
    }
  }
}
