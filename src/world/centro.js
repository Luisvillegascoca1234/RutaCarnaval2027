import { bolivarTree } from './bolivarTree'
import { monteLot } from './casasMontes'
import { grille, mainGate } from './plataMetal'
import { arcadePaint, recova, northBay, returnWall, arcadeScale } from './recova'
// Interpretaciones de las fachadas del centro. La cuadrícula de 512 unidades
// sirve tanto al dibujo de los cerramientos como al relieve arquitectónico.
const styles = [
  // Altura, revoque, moldura, cubierta.
  [11.6, 0xf1d2a0, 0xfdf2db, 'flat'], // La Plata, portal monumental
  [9.3, 0xffefd8, 0xaf7955, 'tile'], // esquina de Adolfo Mier
  [9.8, 0xa5aaa0, 0xf5ecd9, 'tile'], // recova de Presidente Montes
  [12.3, 0xe8a569, 0xfff1d6, 'flat'], // Palais Concert
  [10.3, 0xeed6ad, 0xfff5e0, 'flat'], // gobierno municipal
  [12.4, 0xe3dacf, 0xf9f3eb, 'flat'], // comercios y oficinas
  [9.6, 0xe7b1aa, 0xfff4d9, 'tile'], // balcones de hierro
  [19.8, 0xe7e5dc, 0xf6f1e6, 'flat'], // hotel
  [13.7, 0xf5f4ee, 0xfdfbf0, 'flat'], // pórtico azul
  [8.2, 0xb8ceba, 0xf3eedb, 'tile'], // casona verde
  [7.6, 0xd9b57e, 0xfaf2d2, 'zinc'], // comercio bajo
  [16.1, 0xcab2a0, 0xfaf1e8, 'flat'], // edificio de esquina
]
const ivory = 0xfff6df,
  iron = 0x322b2b,
  wood = 0x643528,
  brick = 0xb35439
const tri = [0xca2235, 0xf4b720, 0x158159]
const hex = (c) => '#' + c.toString(16).padStart(6, '0')
const sequence = [6, 5, 10, 9, 11, 5, 6, 9, 10, 5, 11, 9, 6, 10, 11, 9, 5, 10, 6]
export function profile(w) {
  const { m, x, z, u, v, dist, side, seed } = w
  if (
    (m > 2075 && m < 2079 && side < 0 && v > 0.9 && dist < 24) ||
    (m > 2132 && m < 2135 && side < 0 && u > 0.9 && dist > 18 && dist < 26)
  )
    return {
      tile: 0,
      h: 11.6,
      color: styles[0][1],
      trim: styles[0][2],
      roof: 'flat',
      formal: true,
      wing: true,
    }
  if (m > 2288 && m < 2296 && dist > 21 && dist < 45) {
    const lot = monteLot(x, z)
    if (lot) return lot
  }
  const along = (x + 1031.08) * 0.95745 + (z - 1141.31) * 0.28855
  const offset = -(x + 1031.08) * 0.28855 + (z - 1141.31) * 0.95745
  let feature
  if (Math.abs(offset) < 0.12 && along > 0 && along < 85 && u < -0.9)
    feature =
      along < 20
        ? 'galeria'
        : along < 32
          ? 'farmacia'
          : along < 52
            ? 'torre'
            : along < 64.5
              ? 'local'
              : 'bisa'
  if (Math.hypot(x + 1042.995, z - 1135.72) < 1) feature = 'chaflan'
  else if (x < -1042 && x > -1053 && z > 1133 && z < 1141 && u < -0.9) feature = 'banco'
  else if (x > -1043 && x < -1038 && z > 1125 && z < 1140 && v > 0.9) feature = 'banco'
  else if (x > -957 && x < -943 && z > 1141 && z < 1166 && v > 0.9) feature = 'bisaLateral'
  if (x < -1026 && x > -1032 && z < 1142 && z > 1129 && v < -0.88) feature = 'retorno'
  if (x < -1046 && x > -1072 && z > 1140 && z < 1150 && u > 0.88)
    return {
      tile: 2,
      h: 9.8 * arcadeScale,
      mierReturn: true,
      color: 0xe4dfcd,
      trim: 0xfff8e9,
      roof: 'flat',
      plainRoof: true,
      formal: true,
    }
  if (feature) {
    const [h, color] = {
      galeria: [8.67, 0xe7b569],
      farmacia: [8.26, 0xda984c],
      torre: [7.56, 0xe5ded3],
      local: [10.35, 0xb6b4ae],
      bisa: [9.98, 0xf4e8d5],
      bisaLateral: [9.98, 0xf4e8d5],
      chaflan: [12.9, 0xefe3c6],
      banco: [12.9, 0xefe3c6],
      retorno: [8.67, 0xd8aa67],
    }[feature]
    return {
      feature,
      h,
      color,
      lateralEnd: feature === 'bisaLateral' && z < 1154,
      customRoof:
        feature.startsWith('bisa') ||
        feature === 'torre' ||
        feature === 'local' ||
        feature === 'chaflan' ||
        feature === 'banco',
      trim: 0xffefce,
      roof: 'flat',
      plainRoof: true,
    }
  }
  let tile =
    sequence[(Math.floor(m / 12) + (side > 0 ? 6 : 0) + (dist > 16 ? seed : 0)) % sequence.length]
  const dx = x + 105770 * 0.00959,
    dz = z - 111195 * 0.01082
  const east = dx * Math.cos(0.3) + dz * Math.sin(0.3),
    south = dz * Math.cos(0.3) - dx * Math.sin(0.3)
  let formal = false,
    main = false,
    tower = false,
    plazaHotel = false
  if (east > -36 && east < 43 && south >= 49 && south < 58 && u > 0.8) {
    tile = east < -25 ? 7 : east < -15 ? 3 : east < -4 ? 5 : east < 7 ? 9 : 4
    tower = tile === 7
    main = east > 20 && east < 32
    formal = true
  } else if (east > 56 && east < 66 && south > -44 && south < 43 && v < -0.8) {
    tile = south > 20 ? 0 : south < -31 ? 6 : south < -20 ? 11 : south < -8 ? 5 : 9
    formal = true
  } else if (east > -36 && east < 51 && south < -50 && south > -59 && u < -0.8) {
    tile = east > 28 ? 1 : east > 14 ? 5 : east > 2 ? 7 : east > -10 ? 11 : east > -22 ? 6 : 10
    plazaHotel = tile === 7
    formal = true
  } else if (m >= 2080 && m < 2130 && side < 0 && dist < 13) {
    tile = 0
    formal = true
  } else if (m >= 2140 && m < 2200 && side < 0 && dist < 14) {
    tile = m < 2167 ? 5 : m < 2181 ? 11 : 6
  } else if (m >= 2200 && m < 2295 && side < 0 && dist < 14) {
    tile = m < 2229 ? 1 : m < 2255 ? 9 : m < 2266 ? 11 : m < 2277 ? 6 : 5
    formal = true
  } else if (m > 2289 && m < 2296 && dist > 18 && side < 0) {
    // The low neighbours behind the bank are visible from the parade
    // although their projection on the turning point has one chainage.
    const row = Math.min(3, Math.max(0, Math.floor((dist - 22) / 12)))
    tile = (u < -0.8 ? [10, 6, 9, 5] : v > 0.8 ? [9, 10, 6, 1] : [6, 11, 10, 9])[row]
  } else if (m >= 2295 && m < 2395 && v > 0.84 && dist < 13) {
    tile = 2
    main = south >= -5 && south < 7
    formal = true
  } else if (m >= 2393 && m < 2425 && dist < 20) {
    tile = side > 0 ? 8 : 2
    formal = true
  } else if (m >= 2425 && m < 2480 && dist < 13) {
    const row = Math.max(0, Math.min(4, Math.floor((m - 2425) / 11.8)))
    tile = (side < 0 ? [9, 4, 10, 6, 5] : [11, 6, 5, 10, 9])[row]
  }
  if (w.width < 5) tile = 10
  const [height, color, trim, roof] = styles[tile]
  const h = (plazaHotel ? 28.8 : tower ? 23.8 : height) + (formal ? 0 : ((seed % 7) - 3) * 0.26)
  // Only the long frontage of the Gobernación on Presidente Montes has a covered sidewalk.
  const arcade = tile === 2 && v > 0.84 && side < 0 && m < 2393
  if (arcade)
    return {
      tile,
      h: h * arcadeScale,
      color,
      trim,
      roof: 'flat',
      plainRoof: true,
      formal,
      main,
      arcade,
    }
  const entrance = tile === 8 && m > 2400 && m < 2412
  if (tile === 8)
    return {
      tile,
      plaza: entrance ? 'bcp' : 'bcpSide',
      h,
      color: 0xe8ecee,
      trim: 0xf4f6f7,
      roof: 'flat',
      plainRoof: true,
      customBlock: true,
      customRoof: true,
      formal,
      entrance,
    }
  const wing = tile === 0 && dist < 9 && (m < 2100 || (m > 2123 && m < 2133))
  return { tile, h, color, trim, roof, formal, main, tower, plazaHotel, arcade, entrance, wing }
}

const arcadeDepth = 3.59
const stairDepth = 1.08
const columns = Array.from({ length: 5 }, (_, i) => 128 * i)

// Static collision discs follow the same local wall coordinates as the mesh.
// The walkway behind the columns and the intervals between them remain open.
export function obstacles(w) {
  if (!w.front || w.width < 4) return []
  const { x, z, u, v, width } = w
  const circle = (a, d, r) => ({ x: x + u * a + v * d, z: z + v * a - u * d, r })
  if (w.front.feature === 'retorno') return [circle(width * 0.5 - 11.036, 1.407, 0.108)]
  if (w.front.feature === 'bisa')
    return [circle(width / 2 - 17.419, 1.205, 0.112), circle(width / 2 - 10.01, 0.589, 0.531)]
  if (w.front.feature === 'matriz')
    return [
      circle(width / 2 - 0.689, 0.43, 0.115),
      ...[-0.52, 0, 0.52].map((dx) => circle(width / 2 - 2.137 + dx, 0.559, 0.437)),
    ]
  if (w.front.mierReturn) {
    const count = Math.ceil(width / 0.816)
    const discs = []
    for (let j = 0; j < count; j++)
      for (const depth of [0.591, 1.691, returnWall - 0.572])
        discs.push(circle(width * ((j + 0.5) / count - 0.5), depth, 0.643))
    return discs
  }
  if (w.front.arcade) {
    const r = Math.max(0.314, (width * 14) / 512)
    const discs = columns.map((column) =>
      circle(((256 - column) * width) / 512, arcadeDepth - 0.135, r),
    )
    if (w.m > 2376 || w.m < 2313) {
      const edge = w.m > 2376 ? width * 0.5 : -width * 0.5 - northBay
      discs.push(circle(edge, 0.22, 0.253), circle(edge * 0.981, 3.36, 0.34))
      if (w.m < 2313)
        for (let k = 0; k < 5; k++)
          discs.push(circle(edge + northBay * ((k + 0.5) / 5), -0.159, 0.381))
    }
    // Only the table footprints project into the otherwise walkable gallery.
    for (let j = 0; j < 4; j++) {
      const n = 4 * Math.round((w.m - 2306) / 12.5) + j
      if (n <= 0 || n % 5 === 4 || n === 13) continue
      const a = width * ((j + 0.5) / 4 - 0.5)
      for (const f of [-0.25, 0, 0.25]) discs.push(circle(a + (width * f) / 4, 0.654, 0.493))
    }
    return discs
  }
  if (w.front.facade === 'boutique')
    return [circle(3.576, 1.387, 0.157), circle(-2.813, 1.372, 0.157)]
  if (w.front.facade === 'academiaSide') return [circle(-0.593, 1.226, 0.157)]
  if (w.front.plaza === 'bcp') return [circle(width * 0.5 - 7.401, 1.349, 0.21)]
  if (w.front.entrance && !w.front.study) {
    const size = (width * 245) / 512
    const n = Math.ceil(size / 0.62)
    const stairs = Array.from({ length: n }, (_, i) =>
      circle(width * 0.167 + size * ((i + 0.5) / n - 0.5), stairDepth / 2, stairDepth / 2),
    )
    if (w.m > 2400 && w.m < 2412)
      stairs.push(circle(5.123, 1.422, 0.157), circle(-2.422, 1.412, 0.157))
    return stairs
  }
  return []
}

const bays = (n, gutter = 19) =>
  Array.from({ length: n }, (_, i) => gutter + ((i + 0.5) * (512 - 2 * gutter)) / n)
const windows = [3, 4, 4, 4, 3, 4, 3, 5, 3, 3, 3, 4]
const glassRows = [0, 0, 0, 0, 0, 2, 0, 7, 0, 0, 0, 3]
const signText = {
  5: 'LIBRERÍA',
  6: 'CAFÉ',
  7: 'HOTEL',
  9: 'GALERÍA',
  10: 'ARTESANÍAS',
  11: 'ÓPTICA',
}
export function paint(c, tile) {
  if (tile === 2) return arcadePaint(c)
  c.save()
  c.beginPath()
  c.rect(0, 0, 512, 512)
  c.clip()
  const [, col, trim] = styles[tile]
  const plaster = hex(col),
    light = hex(trim)
  let seed = (tile + 211) * 391
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const rect = (x, y, w, h, fill) => {
    c.fillStyle = fill
    c.fillRect(x, y, w, h)
  }
  function gradient(x, y, a, b, ...colors) {
    const g = c.createLinearGradient(x, y, a, b)
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  function line(x, y, a, b, color, w = 1) {
    c.strokeStyle = color
    c.lineWidth = w
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(a, b)
    c.stroke()
  }
  function arc(x, y, w, h, color, stroke = 0, from = Math.PI, to = 2 * Math.PI) {
    c.beginPath()
    c.ellipse(x, y, w, h, 0, from, to)
    if (stroke) {
      c.lineWidth = stroke
      c.strokeStyle = color
      c.stroke()
    } else {
      c.fillStyle = color
      c.fill()
    }
  }
  function molding(y, h, fill = light) {
    rect(0, y, 512, h, fill)
    rect(0, y, 512, 2, '#fff9')
    rect(
      0,
      y + h,
      512,
      Math.max(6, h),
      gradient(0, y + h, 0, y + 2 * h + 4, '#24190f70', '#23180600'),
    )
  }
  function masonry(start, end, sx, sy, color) {
    rect(0, start, 512, end - start, color)
    for (let y = start, n = 0; y < end; y += sy, n++) {
      rect(0, y, 512, 1.5, '#2a1c133b')
      rect(0, y + 1.5, 512, 1, '#fff5')
      for (let x = n % 2 ? 0 : -sx / 2; x < 512; x += sx) {
        rect(x, y, sx, sy, 'rgba(48,36,27,' + rand() * 0.09 + ')')
        rect(x, y, 1.5, sy, '#3c2d272b')
      }
    }
  }
  function window(x, y, w, h, columns = 2, rows = 3, frame = '#59372d') {
    const l = x - w / 2
    rect(l - 6, y - 6, w + 12, h + 12, '#fff9')
    rect(l - 4, y - 4, w + 8, h + 8, '#49342a')
    rect(
      l,
      y,
      w,
      h,
      gradient(l, y, x + w * 0.24, y + h, '#13232a', '#657d89', '#394657', '#151d24'),
    )
    for (let i = 0; i < columns; i++) {
      const a = l + (i * w) / columns
      if (rand() < 0.38) {
        rect(a, y, w / columns, h * (0.3 + rand() * 0.64), '#d3bda98c')
        for (let j = 0; j < w / columns; j += 5) rect(a + j, y, 1, h * 0.29, '#fff3')
      }
      rect(a, y, 3, h, frame)
      rect(a + 3, y, 1, h, '#fff6')
      rect(a + 6, y + 3, 2, h * 0.57, '#fff3')
    }
    for (let i = 0; i < rows; i++) rect(l, y + (i * h) / rows, w, 3, frame)
    rect(l, y, w, h * 0.19, gradient(0, y, 0, y + h * 0.19, '#160f0a8f', '#160f0a00'))
    rect(l + w - 3, y, 3, h, frame)
    rect(l, y + h - 3, w, 3, frame)
  }
  function timberDoor(x, y, w, h) {
    const l = x - w / 2
    rect(l, y, w, h, '#44231b')
    for (let i = 0; i < 4; i++) {
      const a = l + (i * w) / 4
      rect(
        a + 1,
        y + 3,
        w / 4 - 2,
        h - 5,
        gradient(a, y, a + w * 0.25, y, '#734130', '#93523c', '#5a2b20'),
      )
      for (let b of [0, 0.27, 0.72]) {
        const by = y + h * b + 9,
          bh = h * (b === 0.27 ? 0.45 : 0.27) - 14
        rect(a + 4, by, w * 0.25 - 8, bh, '#47281d')
        rect(a + 5, by + 2, w * 0.25 - 10, bh - 2, '#ad7455')
        rect(a + 7, by + 3, w * 0.25 - 13, bh - 5, '#793e28')
      }
    }
    for (const side of [-1, 1]) rect(x + side * 4 - 1, y + h * 0.53, 3, 10, '#e6c289')
  }
  function arched(x, y, r, ry, bottom, style) {
    const left = x - r
    const row = style === 'recova'
    const frame = tile === 1 ? '#78432b' : tile === 2 ? '#fff5e6' : '#34271f'
    const border = tile === 1 ? (y > 200 ? '#a68569' : '#bb5f3e') : light
    const rim = tile === 1 ? 13 : 9
    arc(x, y, r + rim, ry + rim, border)
    rect(left - rim, y, 2 * (r + rim), bottom - y, border)
    arc(x, y, r + 3, ry + 3, '#46382a')
    arc(x, y, r, ry, row ? '#726357' : '#59707a')
    for (let k = 0; k < 9; k++) {
      const a = Math.PI + (Math.PI * (k + 0.5)) / 9
      line(
        x + Math.cos(a) * r,
        y + Math.sin(a) * ry,
        x + Math.cos(a) * (r + rim),
        y + Math.sin(a) * (ry + rim),
        '#45322770',
        1,
      )
      if (!row) line(x, y, x + Math.cos(a) * r, y + Math.sin(a) * ry, frame, 2.4)
    }
    if (row && x > 260 && x < 370) {
      timberDoor(x, y, r * 2, bottom - y)
    } else if (row && x > 140 && x < 260) {
      window(x, y + 5, r * 2, bottom - y - 6, 3, 4, '#463426')
      for (let i = 0; i < 6; i++) rect(left + 9 + i * 14, y, 2, bottom - y, '#2d1d17')
    } else if (row) {
      rect(
        left,
        y,
        r * 2,
        bottom - y,
        gradient(left, y, left, bottom, '#726357', '#463326', '#9b7957'),
      )
      rect(left + r * 0.27, y + 9, r * 1.46, bottom - y - 10, '#271e1b')
      for (let yy = y + 20; yy < bottom; yy += 20) {
        for (let xx = left + 16; xx < left + 1.65 * r; xx += 9) {
          if (rand() < 0.12) continue
          const height = 7 + rand() * 10
          rect(
            xx,
            yy + 12 - height,
            7,
            height,
            ['#876d41', '#713f39', '#344a43', '#947c66', '#894726', '#816647'][
              Math.floor(rand() * 6)
            ],
          )
          rect(xx, yy + 13 - height, 7, 1, '#ceae85')
        }
        rect(left + 11, yy + 12, r * 1.44, 3, '#291a16')
      }
    } else if (style === 'door') timberDoor(x, y, r * 2, bottom - y)
    else window(x, y, r * 2, bottom - y, 3, 3, frame)
    arc(x, y, r + 2, ry + 1, '#271b1577', 5)
    rect(left, y, 2 * r, 4, frame)
    rect(left - rim - 2, bottom, 2 * r + 2 * rim + 4, 7, border)
    rect(left - rim - 2, bottom + 7, 2 * r + 2 * rim + 4, 5, '#1d141236')
  }
  function shop(x, y, w, h, text, tint) {
    const l = x - w * 0.5
    rect(l, y, w, h, '#352e28')
    window(x, y + 25, w - 10, h - 29, 4, 1, '#272428')
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 10; i++) {
        const fill = ['#973d37', '#dcac70', '#c6a896', '#66838b', '#9b8370'][Math.floor(rand() * 5)]
        const xx = l + 9 + (w - 16) * i * 0.1,
          yy = y + 31 + ((j + 1) * (h - 40)) / 3
        const hh = (h - 47) * (0.11 + rand() * 0.19)
        if (text === 'ÓPTICA') {
          arc(xx, yy - 10, 4, 5, '#aaa487', 2, 0, Math.PI * 2)
          arc(xx + 8, yy - 10, 4, 5, '#bab598', 2, 0, Math.PI * 2)
        } else if (text === 'CAFÉ' || text === 'HOTEL') {
          if (i % 3 === 1) arc(xx, yy - 13, 9, 10, '#ffd28a', 0, Math.PI, 2 * Math.PI)
        } else {
          rect(xx, yy - hh, (w - 16) * 0.07, hh, fill)
          rect(xx, yy - hh + 2, (w - 16) * 0.07, 2, '#fcd9b18a')
          rect(xx + 2, yy - hh + 3, 1, hh - 4, '#fff3')
        }
      }
      rect(l + 7, y + 31 + ((j + 1) * (h - 40)) / 3, w - 14, 3, '#b8ab91')
    }
    rect(l + 6, y + 27, w - 12, h - 28, '#17233058')
    rect(l + w * 0.52, y + 26, w * 0.14, h - 29, '#ffffff3a')
    line(l + 6, y + 86, l + w - 5, y + 33, '#ffffff23', 12)
    for (let i = 1; i <= 3; i++) rect(l + w * i * 0.25, y + 25, 3, h - 26, '#262128')
    rect(l - 2, y - 2, w + 4, 25, tint)
    c.font = 'bold 14px Arial, sans-serif'
    c.textAlign = 'center'
    c.fillStyle = '#fff2d3'
    c.fillText(text, x, y + 16, w - 9)
  }
  rect(0, 0, 512, 512, plaster)
  const xs = bays(windows[tile])
  if (tile === 0) {
    masonry(359, 512, 64, 26, '#8e9392')
    for (const x of [49, 108, 165, 347, 406, 465]) {
      window(x, 410, 37, 26, 3, 1, '#60757c')
      window(x, 68, 45, 89, 2, 2, '#364246')
      window(x, 177, 43, 159, 2, 4, '#425156')
      for (let t = -16; t <= 16; t += 8) rect(x + t, 177, 2, 159, '#202a32')
      for (let t = 193; t < 330; t += 35) arc(x, t, 16, 16, '#22373a', 2, 0, Math.PI * 2)
    }
    for (const x of [221, 256, 291]) window(x, 71, 24, 64, 1, 1, '#484342')
    window(256, 219, 92, 256, 4, 8, '#1c3538')
    for (let i = 0; i < 12; i++)
      rect(220 + (i % 4) * 20, 243 + Math.floor(i / 4) * 60, 4, 40, '#a7c1bb')
    molding(28, 12)
    molding(153, 10)
  } else if (tile === 1) {
    for (let j = 0; j < 3; j++) rect(0, 125 + j * 33, 512, 10, '#b1593a')
    for (let y = 219, n = 0; y < 461; y += 6, n++)
      for (let x = 0; x < 512; x += 7) {
        const t = Math.abs(((x / 7) % 12) - 6) + Math.abs((n % 12) - 6)
        if (t === 5 || t === 6 || t === 1) rect(x, y, 7, 6, '#ba5939')
      }
    masonry(463, 512, 54, 24, '#887a69')
    for (const [i, x] of xs.entries()) {
      arched(x, 329, 40, 47, i < 2 ? 505 : 459, i < 2 ? 'door' : 'window')
      arched(x, 107, 29, 39, 207, 'window')
    }
    molding(211, 9, '#774835')
  } else if (tile === 3) {
    for (let j = 0; j < 18; j++) rect(0, 237 + j * 14, 512, 1, '#7a45284b')
    for (const x of bays(5, 19)) {
      window(x, 81, 45, 109, 2, 3, '#642d18')
      window(x, 238, 42, 79, 2, 3, '#6b351d')
      arched(x, 377, 35, 31, 501, 'door')
      for (const t of [-1, 1]) {
        rect(x + t * 31 - 4, 80, 8, 111, '#ffedcf')
        rect(x + t * 34 - 4, 80, 2, 111, '#815138')
      }
    }
    for (const y of [39, 188, 205, 320, 334]) molding(y, 6)
    rect(147, 312, 218, 28, '#743021')
    c.font = 'bold 17px Georgia'
    c.textAlign = 'center'
    c.fillStyle = '#ffe0ae'
    c.fillText('PALAIS CONCERT', 256, 332)
  } else if (tile === 4) {
    masonry(239, 512, 122, 30, '#eed6ad')
    for (const [i, x] of xs.entries()) {
      arched(x, 118, 31, 40, 233, 'window')
      arched(x, 328, 46, 67, 509, i === 1 ? 'door' : 'window')
    }
    molding(50, 10)
    molding(238, 16)
  } else if (tile === 8) {
    masonry(439, 512, 66, 14, '#807876')
    for (const x of xs) {
      arched(x, 184, 63, 54, 446, 'window')
      window(x, 44, 107, 70, 4, 1, '#fefaf4')
    }
    molding(18, 15)
    molding(123, 10)
  } else {
    const n = glassRows[tile]
    const base = n ? (tile === 7 ? 412 : 359) : 287
    if (n) {
      for (let i = 0; i < n; i++) {
        const size = (base - 26) / n
        for (const x of xs)
          window(
            x,
            31 + i * size,
            419 / xs.length,
            size * 0.76,
            3,
            2,
            tile === 7 ? '#374c4d' : '#3b4244',
          )
        molding(23 + i * size, 7)
      }
    } else {
      for (const x of xs) {
        if (tile === 6) arched(x, 116, 44, 46, 244, 'window')
        else window(x, 76, 89, 173, 3, 4, '#382923')
      }
      molding(44, 8)
      molding(255, 10)
    }
    masonry(base - 15, 512, 64, 23, '#b2a594')
    if (tile === 7) {
      for (const x of [106, 406]) window(x, base, 169, 97, 4, 2, '#c6cbc7')
      rect(181, base - 11, 150, 24, '#924238')
      c.font = 'bold 16px Georgia'
      c.textAlign = 'center'
      c.fillStyle = '#fff1da'
      c.fillText('PLAZA HOTEL', 256, base + 7)
    } else
      shop(106, base, 164, 507 - base, signText[tile], ['#a54738', '#2e4851', '#664634'][tile % 3])
    timberDoor(256, base + 10, 95, 496 - base)
    if (tile !== 7)
      shop(
        406,
        base,
        164,
        507 - base,
        ['LIBROS', 'BOUTIQUE', 'FOTOS', 'REGALOS'][tile % 4],
        '#603939',
      )
  }
  // Thin weathering, soot drips and soft recesses under the cornice.
  rect(0, 0, 512, 67, gradient(0, 0, 0, 67, '#331f16a6', '#331f1600'))
  rect(0, 0, 512, 512, gradient(0, 0, 512, 0, '#28191236', '#eec99108', '#25120e22'))
  for (let i = 0; i < 1480; i++)
    rect(
      512 * rand(),
      512 * rand(),
      rand() * 3,
      rand() * 11,
      'rgba(42,28,16,' + rand() * 0.09 + ')',
    )
  c.restore()
}

// x and y here follow the atlas. Depth is measured in metres from the façade,
// towards the street. The local wall basis in city.js reverses the x axis.
export function detail({ w, profile: p, box, quad }) {
  if (p.feature) return
  if (p.tile === 2) return recova(w, p, box, quad)
  const { tile, h, trim } = p
  const sx = w.width / 512,
    sy = (h - 0.12) / 512
  const point = (x, y, d) => [(256 - x) * sx, h - y * sy, d]
  const part = (x, y, d, ww, hh, dd, color) => box(...point(x, y, d), ww * sx, hh * sy, dd, color)
  const face = (x, y, d, ww, hh, color) =>
    quad(
      point(x - ww / 2, y, d),
      point(x + ww / 2, y, d),
      point(x + ww / 2, y + hh, d),
      point(x - ww / 2, y + hh, d),
      color,
    )
  const ledge = (y, depth, hh = 7, col = trim) =>
    part(256, y, depth * 0.43, 512, hh, depth * 1.14, col)
  const xs = bays(windows[tile])
  const rail = (x, y, width, d, col, solid = false) => {
    const hgt = 0.87 / sy
    part(x, y, d * 0.49, width, 7, d + 0.13, col)
    part(x, y - hgt, d, width, 4, 0.091, col)
    for (const side of [-1, 1]) part(x + side * (width / 2 - 1), y - hgt, d / 2, 3, 3, d, col)
    const n = solid ? 7 : Math.round((width * sx) / 0.16)
    for (let i = 0; i <= n; i++) {
      const xx = x + width * (i / n - 0.5)
      if (solid) {
        part(xx, y - hgt / 2, d, 4, hgt, 0.11, col)
        part(xx, y - hgt * 0.35, d, 6, 12, 0.159, col)
        part(xx, y - hgt * 0.81, d, 6, 5, 0.148, col)
      } else {
        face(xx, y - hgt, d, 1.73, hgt, col)
        if (i % 2 === 1)
          quad(
            point(xx - 2, y - hgt * 0.47, d),
            point(xx, y - hgt * 0.68, d),
            point(xx + 2, y - hgt * 0.47, d),
            point(xx, y - hgt * 0.26, d),
            col,
          )
      }
    }
    if (!solid) part(x, y - hgt * 0.24, d, width, 1.8, 0.045, col)
  }
  function arch(x, y, r, ry, rim, d, col, sections = 10, back = 0.012) {
    // Set voussoirs individually so the curved soffit is visible from below.
    const at = (i, k, depth) =>
      point(
        x + (r + k) * Math.cos(Math.PI * (1 + i / sections)),
        y + (ry + k) * Math.sin(Math.PI * (1 + i / sections)),
        depth,
      )
    for (let i = 0; i < sections; i++) {
      const far = d + (i % 2) * 0.011
      quad(at(i, 0, far), at(i + 1, 0, far), at(i + 1, rim, far), at(i, rim, far), col)
      quad(at(i, 0, back), at(i + 1, 0, back), at(i + 1, 0, far), at(i, 0, far), col)
      quad(at(i, rim, far), at(i + 1, rim, far), at(i + 1, rim, back), at(i, rim, back), col)
    }
  }
  function bunting(start, end, y, d) {
    const n = Math.ceil((end - start) / 29)
    const pt = (i, j) =>
      point(
        start + ((end - start) * i) / n,
        y + 4 * Math.sin((Math.PI * i) / n) + (j * 0.195) / sy,
        d + 0.047 * Math.sin(1.82 * i + j * 0.32),
      )
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 3; j++)
        quad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), tri[j])
  }
  ledge(5, 0.42, 9)
  if (w.width < 4) return
  ledge(15, 0.24, 4)
  if (tile === 0) {
    ledge(358, 0.22, 10, 0x9ca5a6)
    ledge(40, 0.38, 6)
    // Sobre Bolívar el basamento continúa sin repetir la portada de La Plata.
    if (p.wing) {
      const access =
        (w.m > 2090 && w.m < 2095) ||
        (w.m > 2075 && w.m < 2078 && w.dist < 15) ||
        (w.m > 2132 && w.m < 2135)
      part(256, 256, 0.04, 512, 512, 0.12, p.color)
      part(256, 435, 0.085, 512, 154, 0.153, 0xb2a99a)
      for (const y of [15, 27, 44, 350, 361])
        ledge(y, y === 27 ? 0.5 : 0.32, 6, y > 340 ? 0xa39b90 : trim)
      for (let i = 0; i < 7; i++) part(256, 372 + i * 21, 0.162, 512, 0.8, 0.01, 0x8d857b)
      for (let i = 0; i < 6; i++) {
        const x = ((i + 0.5) * 512) / 6
        for (const [y, hh] of [
          [83, 66],
          [240, 204],
          [401, 24],
        ]) {
          if (access && (i === 2 || i === 3) && y === 401) continue
          const col = y > 390 ? 0xa29988 : trim
          const wide = (i === 2 || i === 3) && access ? 41 : y === 401 ? 47 : 58
          part(x, y, 0.128, wide + 7, hh + 9, 0.104, col)
          part(x, y, 0.181, wide, hh, 0.02, 0x293934)
          for (let j = 0; j < 5; j++) {
            part(
              x + (j - 2) * wide * 0.196,
              y,
              0.2,
              wide * 0.174,
              hh - 4,
              0.018,
              [0x405258, 0x2b4042, 0x566463, 0x39474b, 0x4c5251][(i + j) % 5],
            )
            part(x + (j - 2) * wide * 0.196, y, 0.222, 1.42, hh, 0.033, 0x29403f)
          }
          for (let dy = 11; dy < hh; dy += 23)
            part(x, y - hh / 2 + dy, 0.235, wide, 1.6, 0.035, 0x1c3231)
          if (y < 390) part(x, y + hh / 2, 0.16, wide + 9, 5, 0.28, col)
          if (y === 240) grille(quad, point, x, y, wide)
        }
      }
      if (access) {
        part(256, 439, 0.217, 92, 132, 0.176, 0x39372e)
        part(256, 439, 0.301, 79, 128, 0.035, 0x253331)
        for (const x of [237, 275]) {
          part(x, 442, 0.327, 33, 119, 0.054, 0x4c4131)
          grille(quad, point, x, 441, 33, 0.378, 0.54)
        }
        part(256, 369, 0.394, 129, 6, 0.749, 0xb7ada1)
        for (let k = 0; k < 2; k++) part(256, 503 - k * 6, 0.243, 94, 6, (2 - k) * 0.41, 0x958e86)
      }
      for (const x of [10, 171, 341, 502]) {
        part(x, 196, 0.155, 18, 305, 0.234, 0xe5c391)
        for (const y of [53, 68, 339]) part(x, y, 0.211, 23, 9, 0.267, trim)
      }
      return
    }
    for (let i = 0; i < 4; i++)
      part(256, 501 - i * 9, 0.14 * (4 - i), 141, 10, 0.29 * (4 - i), 0x98958e)
    for (const x of [23, 191, 321, 489]) {
      part(x, 197, 0.114, 14, 312, 0.245, trim)
      part(x, 48, 0.155, 19, 10, 0.32, ivory)
      part(x, 345, 0.14, 20, 12, 0.32, ivory)
    }
    for (const x of [197, 315]) {
      part(x, 347, 0.24, 15, 202, 0.43, 0xafa79d)
      part(x, 439, 0.316, 21, 62, 0.64, 0x888986)
      for (const y of [221, 232, 242, 405]) part(x, y, 0.319, 23, 7, 0.68, 0xc4bdb3)
    }
    for (let i = 0; i < 4; i++)
      part(256, 213 - i * 9, 0.194 + 0.06 * i, 140 + i * 6, 9, 0.49 + 0.12 * i, 0xb6ada2)
    for (const x of [202, 236, 276, 310]) part(x, 166, 0.51, 10, 29, 0.51, 0xb0aba3)
    part(256, 149, 0.382, 166, 7, 0.8, 0xc0b6a7)
    mainGate(part, point, quad)
    for (const x of [90, 416]) {
      part(x, 158, 0.29, 71, 3, 0.08, 0xccc3b8)
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 6; i++) {
          const pt = (a, b) =>
            point(
              x - 31 + j * 21 + a * 3.5,
              158 + b * (192 + 3 * Math.cos(a)),
              0.26 + 0.055 * Math.sin(a * 1.57),
            )
          quad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 1), pt(i, 1), tri[j])
        }
    }
  } else if (tile === 1) {
    ledge(208, 0.53, 9, wood)
    ledge(464, 0.1, 5, 0xa68669)
    for (const [i, x] of xs.entries()) {
      arch(x, 329, 40, 47, 13, 0.18, 0xa78868, 11)
      for (const side of [-1, 1])
        for (let j = 0; j < 7; j++) {
          part(x + side * 46, 341 + j * 25, 0.077, 13 + (j % 2) * 4, 24, 0.18, 0xa4886a)
        }
      arch(x, 107, 29, 39, 12, 0.143, brick, 9)
      if (i > 1) rail(x, 207, 78, 0.45, iron)
    }
    // Enclosed carved-wood balcony overlooking the corner.
    part(134, 122, 0.51, 228, 165, 1.02, wood)
    part(134, 36, 0.61, 238, 8, 1.31, 0x583124)
    part(134, 206, 0.59, 237, 10, 1.23, 0x51291b)
    for (const x of bays(7, 10).map((a) => 22 + a * 0.437)) {
      part(x, 104, 1.04, 27, 106, 0.072, 0x455e68)
      part(x, 103, 1.086, 2, 109, 0.052, wood)
      part(x, 180, 1.046, 25, 31, 0.091, 0x8f5235)
      face(x, 168, 1.096, 18, 23, wood)
    }
    for (const y of [48, 80, 126, 159, 199]) part(134, y, 1.082, 229, 4, 0.138, 0x78432b)
  } else if (tile === 3) {
    // Palais Concert: shallow bow, continuous balcony and carved consoles.
    ledge(39, 0.36, 8)
    ledge(308, 0.12, 4)
    for (const [j, x] of bays(5, 19).entries()) {
      const projection = 0.63 + 0.19 * (2 - Math.abs(j - 2))
      rail(x, 191, 94.7, projection, iron)
      arch(x, 377, 35, 31, 7, 0.15, trim)
      part(x, 71, 0.127, 78, 9, 0.277, trim)
      part(x, 63, 0.185, 83, 6, 0.395, ivory)
      for (const s of [-1, 1]) {
        const a = x + s * 38
        part(a, 121, 0.066, 6, 145, 0.169, trim)
        part(a, 243, 0.082, 10, 88, 0.197, 0xecab69)
        part(a, 211, projection * 0.36, 11, 21, projection * 0.75, trim)
        part(a, 225, projection * 0.21, 7, 10, projection * 0.46, 0xb06d41)
        part(a, 68, 0.195, 14, 11, 0.121, ivory)
        part(a, 227, 0.115, 16, 6, 0.251, trim)
      }
    }
    part(256, 7, 0.094, 153, 52, 0.195, p.color)
    arch(256, -11, 69, 34, 8, 0.181, trim)
    for (let i = 0; i < 15; i++) {
      const x = (i - 7) * 9
      const h = 34 * Math.sqrt(1 - (x / 69) ** 2)
      part(256 + x, -11 - h * 0.5, 0.049, 9.2, h, 0.11, p.color)
    }
    for (let j = 0; j < 7; j++) {
      const a = (j * Math.PI) / 3.5
      part(256 + 15 * Math.cos(a), -11 + 8 * Math.sin(a), 0.218, 15, 11, 0.089, trim)
    }
    part(256, -10, 0.277, 17, 24, 0.088, ivory)
  } else if (tile === 4) {
    ledge(38, 0.23, 8)
    ledge(242, 0.286, 7)
    for (const x of xs) {
      arch(x, 328, 46, 67, 10, 0.19, ivory)
      for (const side of [-1, 1]) {
        const a = x + side * 55
        part(a, 132, 0.149, 10, 166, 0.294, ivory)
        part(a, 59, 0.178, 19, 18, 0.38, trim)
        part(a, 417, 0.089, 9, 176, 0.18, trim)
      }
      part(x, 85, 0.184, 98, 8, 0.38, ivory)
      if (x === 256) rail(x, 229, 127, 1.05, trim, true)
    }
    if (p.main) bunting(185, 327, 186, 1.15)
  } else if (tile === 8) {
    ledge(448, 0.32, 9, 0x766c64)
    ledge(119, 0.62, 9)
    if (p.entrance) {
      // The pair of bare trees on Bolívar flank the BCP stairway.
      bolivarTree(quad, 5.123, 1.422, 132)
      bolivarTree(quad, -2.422, 1.412, 287)
      for (let k = 0; k < 2; k++) {
        const a = 171 + k * 159
        for (let j = 0; j < 9; j++) part(a, 378 + j * 7.672, 0.273, 13, 0.733, 0.041, 0x6584a7)
      }
      for (let i = 0; i < 12; i++) {
        const x = 19 + 158 * (i % 4)
        part(x, 183 + 2.132 * Math.floor(i / 4), 0.493, 19.412, 1.772, 0.418, 0xdfd9ca)
      }
      for (const x of [102, 252]) {
        part(x, 398, 0.08, 91, 92, 0.165, 0x18242e)
        for (const sign of [-1, 1]) {
          part(x + sign * 21, 400, 0.174, 39, 83, 0.041, 0x374759)
          part(x + sign * 3, 412, 0.228, 1.25, 24, 0.073, 0xcfcac7)
          part(x + sign * 21, 405, 0.213, 38, 2, 0.032, 0x849d9e)
          part(x + sign * 21, 379, 0.213, 31, 20, 0.024, 0x43596a)
          part(x + sign * 21, 410, 0.226, 33, 1, 0.033, 0x99b9bd)
          part(x + sign * 42, 404, 0.238, 2.73, 83, 0.048, 0x272c30)
        }
        part(x, 362, 0.216, 81, 3, 0.048, 0x98a8b1)
      }
      for (let i = 0; i < 8; i++) {
        const length = stairDepth - 0.107 * i
        part(171, 508 - i * 8, length * 0.5, 245, 8, length, 0x625d58)
        part(171, 504.6 - i * 8, length - 0.019, 245, 1.2, 0.048, 0xbeb6ab)
      }
      for (const side of [-1, 1]) {
        const x = 171 + side * 120
        for (const i of [0, 7])
          part(x, 489 - i * 8, stairDepth - 0.106 * i, 1.7, 31, 0.044, 0xafacab)
        box(
          (256 - x) * sx,
          h - 445.5 * sy,
          0.709,
          0.051,
          0.054,
          Math.hypot(56 * sy, 0.75),
          0xc6c6bd,
          -Math.atan2(56 * sy, 0.75),
        )
      }
    }
    for (const x of xs) {
      arch(x, 184, 63, 54, 13, 0.56, ivory)
      part(x, 309, 0.19, 4, 239, 0.39, 0x2b3943)
    }
    for (let i = 0; i < 4; i++) {
      const x = 19 + i * 158
      for (let j = 0; j < 9; j++) {
        const pt = (k, y) =>
          point(
            x + 7.2 * Math.cos((k * Math.PI) / 9),
            y,
            0.473 + 0.179 * Math.sin((k * Math.PI) / 9),
          )
        quad(
          pt(j, 187),
          pt(j + 1, 187),
          pt(j + 1, 446),
          pt(j, 446),
          [0x173057, 0x294d91, 0x4066ad, 0x254981][Math.floor(j * 0.44)],
        )
      }
      part(x, 446, 0.37, 21, 9, 0.754, 0x514b45)
      part(x, 187, 0.37, 21, 9, 0.754, 0xf8f5eb)
    }
    if (p.entrance || Math.abs(w.v) > 0.88) {
      const x = p.entrance ? 171 : 365
      part(x, 340, 0.49, 175, 28, 1.035, 0x12426e)
      part(x + 75, 340, 1.017, 25, 28, 0.027, 0xd85a32)
      for (const [i, digit] of [
        '110101110101110',
        '010101111101101',
        '101111111111101',
        '111100100100111',
        '111101101101111',
      ].entries())
        for (let j = 0; j < 15; j++)
          if (digit[j] === '1')
            face(
              x - 77 + i * 11.6 + (j % 3) * 3,
              335 + Math.floor(j / 3) * 2,
              1.019,
              3.025,
              2.025,
              ivory,
            )
      const letters = ['110101110101110', '111100100100111', '110101110100100']
      for (const [i, letter] of letters.entries())
        for (let j = 0; j < 15; j++)
          if (letter[j] === '1')
            face(
              x - 8 + i * 18 + (j % 3) * 4 - Math.floor(j / 3) * 0.75,
              332 + Math.floor(j / 3) * 3.3,
              1.022,
              4.08,
              3.37,
              ivory,
            )
      if (p.entrance) {
        part(x, 291, 0.78, 1.43, 71, 0.041, 0xa38a5e)
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < 10; i++) {
            const pt = (u, v) =>
              point(
                x - u * 5.6,
                256 + v * 9 + u * 0.42,
                0.78 + 0.101 * Math.sin(u * 0.79 + v * 0.35),
              )
            quad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), tri[j])
          }
      }
    }
  } else {
    const n = glassRows[tile]
    if (n) {
      const base = tile === 7 ? 412 : 359
      for (let i = 0; i < n; i++) {
        const y = 23 + ((base - 26) * i) / n
        ledge(y, 0.31, 6)
        for (const x of xs) {
          part(x, y + 6, 0.142, 446 / xs.length, 4, 0.27, 0xd9d4c4)
          part(x, y + ((base - 26) * 0.8) / n, 0.134, 448 / xs.length, 4, 0.28, 0xccc5b6)
        }
      }
      if (tile === 7 && p.tower) {
        part(256, 409, 0.045, 155, 21, 0.116, 0x286265)
        for (const x of [200, 212, 224, 236, 248, 260, 272, 284, 296, 308])
          part(x, 409, 0.119, 3, 9, 0.035, 0xd5daae)
        // Curved glass bay and the return wall of the tower on the south corner.
        for (const x of [315, 463]) part(x, 216, 0.102, 3, 376, 0.21, 0x807f76)
        for (let i = 0; i < 10; i++) {
          const pt = (j, y) =>
            point(
              389 - 74 * Math.cos((Math.PI * j) / 10),
              y,
              0.18 + 1.44 * Math.sin((Math.PI * j) / 10),
            )
          const inner = (j, y) => point(389 - 74 * Math.cos((Math.PI * j) / 10), y, 0.01)
          quad(pt(i, 29), pt(i + 1, 29), inner(i + 1, 29), inner(i, 29), 0x405c56)
          quad(pt(i + 1, 404), pt(i, 404), inner(i, 404), inner(i + 1, 404), 0xa99c87)
          const row = 375 / n
          for (let j = 0; j < n; j++) {
            const y = 29 + j * row
            quad(
              pt(i, y),
              pt(i + 1, y),
              pt(i + 1, y + row - 3),
              pt(i, y + row - 3),
              [0x389591, 0x347d7e, 0x286768, 0x439b96, 0x26767a][i % 5],
            )
            quad(
              pt(i, y + row - 3),
              pt(i + 1, y + row - 3),
              pt(i + 1, y + row),
              pt(i, y + row),
              0xb4b3a3,
            )
          }
        }
      }
      ledge(base - 8, 0.55, 8)
    } else {
      ledge(44, 0.28, 7)
      ledge(256, 0.41, 7)
      for (const x of xs) {
        for (const side of [-1, 1]) part(x + side * 49, 163, 0.086, 9, 173, 0.189, trim)
        part(x, 71, 0.122, 114, 10, 0.277, trim)
        part(x, 247, 0.12, 111, 8, 0.239, trim)
        if (tile === 6) arch(x, 116, 44, 46, 9, 0.21, trim)
        if (tile !== 10 || x === 256) rail(x, 247, 110, 0.63, iron)
      }
      if (w.seed % 4 === 0) bunting(196, 316, 247 - 0.83 / sy, 0.72)
      if (tile === 10 || w.seed % 3 === 0) {
        for (const x of [106, 406])
          for (let i = 0; i < 9; i++) {
            const shade = i % 2 ? ivory : tile === 10 ? 0x9c4438 : 0x43625c
            const a = x - 84 + i * 18.7
            quad(
              point(a, 315, 0.04),
              point(a + 18.7, 315, 0.04),
              point(a + 18.7, 344, 1.17),
              point(a, 344, 1.17),
              shade,
            )
            face(a + 9.35, 344, 1.17, 18.7, 14, shade)
          }
      }
    }
    for (const x of [15, 199, 313, 497]) part(x, 421, 0.06, 9, 175, 0.16, trim)
  }
}
