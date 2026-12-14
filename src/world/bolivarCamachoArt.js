// Small signs and the paired shop windows on the last block of Bolívar.
// Hand-drawn on one canvas so the vehicles can sit behind the glazing.
import * as T from 'three'
import { sample, random } from './path'
import { windowGlass } from './glass'

export function createCamachoArt(scene, coarse) {
  const canvas = document.createElement('canvas')
  canvas.width = coarse ? 512 : 1024
  canvas.height = canvas.width / 2
  const c = canvas.getContext('2d')
  c.scale(canvas.width / 1024, canvas.width / 1024)
  const red = '#bc2335',
    blue = '#172941',
    white = '#f3efe7',
    metal = '#a1a4a3',
    black = '#211f24'
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  function txt(t, x, y, h, color, w = 1024, font = 'bold Arial') {
    c.fillStyle = color
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = font.replace(/ ([A-Za-z]+)$/, ' ' + h + 'px $1')
    c.fillText(t, x, y, w)
  }
  function path(points, color, stroke = 0) {
    c.beginPath()
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
    if (!stroke) {
      c.closePath()
      c.fillStyle = color
      c.fill()
    } else {
      c.strokeStyle = color
      c.lineWidth = stroke
      c.stroke()
    }
  }
  function ellipse(x, y, w, h, color, width = 0) {
    c.beginPath()
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
    if (width) {
      c.strokeStyle = color
      c.lineWidth = width
      c.stroke()
    } else {
      c.fillStyle = color
      c.fill()
    }
  }
  function fade(y, h, a, b) {
    const g = c.createLinearGradient(0, y, 0, y + h)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    return g
  }
  function wheel(x, y, r) {
    ellipse(x, y, r, r, '#181719')
    ellipse(x, y, r * 0.716, r * 0.716, '#656568')
    ellipse(x, y, r * 0.624, r * 0.624, '#242532')
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      path([x, y, x + r * 0.67 * Math.cos(a), y + r * 0.67 * Math.sin(a)], '#999a9a', 0.124 * r)
    }
    ellipse(x, y, r * 0.194, r * 0.194, '#dadde3')
  }
  function car(x, y, s, body) {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    ellipse(104, -5, 112, 10, '#161a1ead')
    path(
      [1, -21, 7, -52, 32, -58, 57, -78, 121, -79, 169, -55, 201, -47, 212, -22, 207, -12, 8, -11],
      body,
    )
    path([34, -56, 60, -75, 117, -75, 155, -55], blue)
    path([10, -51, 158, -53, 204, -41, 201, -35, 151, -48, 12, -45], '#ffffff83')
    path([81, -76, 84, -51], black, 6)
    path([7, -26, 175, -24, 199, -31, 211, -23, 208, -14, 7, -14], '#18212d59')
    path([173, -44, 198, -43, 204, -35, 182, -36], white)
    rect(4, -49, 11, 8, '#a42333')
    for (let a of [57, 100]) {
      rect(a, -44, 14, 2, black)
      rect(a, -45, 14, 1, white)
    }
    wheel(40, -18, 19)
    wheel(168, -18, 19)
    c.restore()
  }
  function bike(x, y, s, body) {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    ellipse(43, 0, 57, 5, '#201e23b3')
    wheel(11, -14, 16)
    wheel(76, -14, 16)
    path([10, -14, 45, -16, 65, -42, 23, -34, 10, -14], '#bec2c2', 3)
    path([76, -14, 60, -50, 52, -52], '#242329', 4)
    path([17, -28, 29, -17, 50, -16, 55, -30, 44, -38, 25, -35], ink)
    path([1, -42, 23, -36, 34, -38, 60, -45, 65, -27, 37, -29, 23, -24, 9, -32], body)
    rect(13, -40, 23, 6, black)
    rect(28, -12, 31, 4, metal)
    rect(37, -37, 12, 2, '#fff5')
    ellipse(68, -39, 5, 6, white)
    path([57, -51, 48, -63], metal, 2)
    ellipse(46, -64, 5, 3, ink)
    c.restore()
  }
  const ink = '#24232a'
  // The glass reveals the tiled floor grid, the rear store mezzanine, the
  // show models and a dim reflection of the cream and pink facades opposite.
  rect(0, 0, 1024, 360, fade(0, 360, '#eee9e3', '#c6c2b8'))
  for (let i = 0; i < 20; i++) rect(i * 51.2, 0, 1, 107, '#b5b0a8')
  rect(0, 102, 1024, 16, red)
  rect(0, 118, 1024, 245, fade(118, 160, '#29343d', '#647078'))
  rect(0, 267, 1024, 93, fade(267, 93, '#a9a29c', '#4c4e58'))
  for (let j = 0; j < 22; j++) path([500, 240, j * 90 - 512, 364], '#e2ded32c', 1)
  for (let j = 0; j < 7; j++) rect(0, 272 + j * j * 2.4, 1024, 1, '#2421374c')
  for (let j = 0; j < 17; j++) {
    const x = 47 + 61 * j
    rect(x, 191, 53, 83, j % 3 ? '#a59c91' : '#686464')
    rect(x, 203, 47, 31, '#272f3a')
    rect(x, 210, 46, 3, '#9b8b7b')
    rect(x, 257, 48, 5, red)
    rect(x - 6, 200, 31, 4, white)
    rect(x + 3, 187, 46, 2, '#f5edbb')
  }
  car(95, 312, 0.72, '#a8a69c')
  car(204, 313, 0.83, '#ecece4')
  car(737, 304, 0.83, '#839099')
  car(332, 344, 1.07, '#bdbdb2')
  bike(267, 347, 0.894, '#294984')
  bike(567, 338, 1.11, '#cdcecc')
  bike(645, 336, 0.981, '#29669c')
  bike(766, 341, 1.259, '#8c2628')
  bike(896, 332, 1.04, '#36373e')
  for (let j = 0; j < 10; j++) {
    const a = 57 + 103 * j
    rect(a, 182, 111, 136, j % 3 ? '#efdac522' : '#5b75931b')
    rect(a + 13, 227, 62, 29, '#41343735')
    rect(a, 266, 109, 4, '#f5e9d736')
  }
  for (let j = 0; j < 3; j++) {
    rect(170, 277 + 3 * j, 854, 3, [red, '#dabb46', '#256b50'][j])
    rect(570 + j * 158, 323, 61, 32, white)
    car(573 + j * 158, 352, 0.26, [metal, red, '#d1a336'][j])
  }
  rect(0, 124, 149, 232, '#1a253381')
  rect(0, 272, 150, 14, '#ece9dc9a')
  for (let i = 0; i < 22; i++)
    path([30 + i * 48, 185, 80 + i * 48, 185, 130 + i * 48, 348, 86 + i * 48, 348], '#ecf6ff09')
  // Upper light boxes and painted lettering.
  for (const [x, t, paint] of [
    [230, 'LEXUS', '#35363a'],
    [360, 'HINO', '#403b39'],
    [476, 'YAMAHA', '#9a2c34'],
    [683, 'VOLVO', '#233f74'],
    [891, 'BRIDGESTONE', '#3e302d'],
  ]) {
    let w = x < 300 ? 158 : x < 470 ? 97 : x < 500 ? 136 : 205
    rect(x - w / 2, 118, w, 82, fade(118, 82, '#817e75', '#b3afa5'))
    rect(x - w / 2, 118, 2, 83, metal)
    if (t === 'BRIDGESTONE') txt('B', x, 151, 59, '#3e3830', 63, 'italic bold Arial')
    else if (t === 'YAMAHA') {
      ellipse(x, 149, 24, 24, red, 2)
      for (let a = 0; a < Math.PI * 3; a += (2 * Math.PI) / 3) {
        c.save()
        c.translate(x, 149)
        c.rotate(a)
        path([-3, -21, -3, -6, 3, -6, 3, -21], red, 2)
        rect(-1, -6, 2, 25, red)
        c.restore()
      }
    } else if (t === 'VOLVO') {
      ellipse(x, 155, 34, 34, '#484f57', 5)
      rect(x - 39, 147, 78, 17, paint)
      txt(t, x, 156, 14, white, 66, 'bold Georgia')
      path([x + 25, 121, x + 40, 121, x + 40, 136], paint)
      continue
    } else {
      ellipse(x, 148, 32, 22, t === 'HINO' ? red : paint, 4)
      if (t === 'HINO') {
        path([x - 26, 160, x, 134, x + 26, 136, x, 160, x - 26, 160], red, 3)
      } else path([x + 4, 122, x - 11, 153, x + 32, 153], paint, 5)
    }
    txt(t, x, 185, 19, paint, w * 0.757, 'bold Arial')
  }
  txt('TOYOTA', 296, 54, 63, red, 282)
  ellipse(101, 54, 44, 31, '#8c8a85', 5)
  ellipse(101, 44, 34, 13, '#8c8a85', 5)
  ellipse(101, 56, 12, 29, '#797c80', 5)
  txt('Toyosa S.A.', 799, 65, 44, blue, 288)
  // Local institution placards.
  rect(0, 361, 1024, 152, '#e7dfcb')
  txt('BOLIVIAN ENGLISH INSTITUTE', 203, 383, 22, blue, 386, 'bold Georgia')
  txt('1969 – 1996', 56, 406, 14, black)
  txt('Res. Min. N° 902', 331, 406, 13, black)
  ellipse(199, 438, 41, 41, '#853d32')
  ellipse(199, 438, 34, 34, blue)
  ellipse(199, 438, 26, 26, '#ddd2bb')
  txt('BEI', 199, 440, 24, '#956f2c')
  for (let j = 0; j < 3; j++)
    path(
      [283, 444 + j * 7, 333, 415 + j * 7, 350, 422 + j * 7, 302, 455 + j * 7],
      [red, '#cb9329', '#54654b'][j],
    )
  rect(0, 478, 407, 35, black)
  txt('27 AÑOS DE DESTACADA CONTRIBUCIÓN', 204, 488, 15, white, 385)
  txt('A LA EDUCACIÓN BOLIVIANA', 204, 502, 14, white, 360)
  rect(414, 362, 290, 150, white)
  txt('CENTRO DE EDUCACIÓN ESPECIAL', 559, 382, 17, '#446357', 273)
  txt('ABOPANE', 559, 420, 38, '#436559', 206)
  for (let a of [442, 675]) {
    ellipse(a, 407, 6, 6, '#436559')
    path([a, 412, a + 14, 439, a - 14, 439], '#436559')
  }
  for (let j = 0; j < 3; j++) rect(474 + j * 13, 453 + j * 15, 171 - j * 26, 3, '#58575288')
  const rnd = random(34271)
  for (let i = 0; i < 645; i++) {
    rect(2 + 403 * rnd(), 363 + 147 * rnd(), 1 + 2 * rnd(), 1, '#76604f52')
  }
  // Kiln-fired brick, with exposed joints and intermittent dark header ends.
  rect(709, 361, 315, 151, '#cdaf98')
  for (let j = 0; j < 20; j++)
    for (let i = -1; i < 21; i++) {
      const x = 710 + i * 16 + (j % 2) * 8,
        y = 362 + j * 7.5
      if (x < 707) continue
      rect(
        x,
        y,
        15.54,
        6.85,
        ['#b57d6c', '#c38e80', '#bb7967', '#a4685a', '#cf8b73'][Math.floor(rnd() * 5)],
      )
      rect(x + 2, y + 1, 11, 1, '#e0cbbb43')
      if (rnd() < 0.25)
        for (let k = 0; k < 3; k++) rect(x + 2 + 4 * k, y + 2, 2.1, 3.21, '#5f413c88')
    }
  const pos = [],
    uv = [],
    index = []
  function panel(m, side, offset, y, d, W, H, U, V, A, B, turn = false) {
    const o = sample(m)
    const u = -Math.sin(o.yaw) * side,
      v = -Math.cos(o.yaw) * side
    const k = pos.length / 3
    for (let [i, j] of [
      [0, 1],
      [1, 1],
      [1, 0],
      [0, 0],
    ]) {
      const a = offset + (turn ? 0 : W * (0.5 - i)),
        b = -5.36 + d + (turn ? W * (0.5 - i) : 0)
      pos.push(o.x + u * a + v * b, y + (1 - j) * H, o.z + v * a - u * b)
      uv.push((U + i * A) / 1024, 1 - (V + j * B) / 512)
    }
    index.push(k, k + 1, k + 2, k, k + 2, k + 3)
  }
  panel(2634.1, -1, 0, 0.141, 0.272, 20.403, 7.354, 2, 2, 1020, 355)
  panel(2593.88, -1, -1.598, 3.071, 0.413, 3.141, 1.426, 3, 364, 400, 145)
  panel(2628.25, 1, -0.103, 2.174, 0.421, 1.983, 1.048, 416, 364, 286, 145)
  for (let sign of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      panel(2615.45, 1, sign * 4.433, 6.51 + j * 3.067, 0.719, 4.613, 3.068, 713, 364, 304, 145)
      for (let k = 0; k < 3; k++)
        panel(
          2615.45,
          1,
          sign * 6.773,
          6.51 + j * 3.067,
          -1.96 - 4.24 * k,
          4.261,
          3.07,
          713,
          364,
          304,
          145,
          true,
        )
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(index)
  geo.computeVertexNormals()
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  const material = new T.MeshLambertMaterial({ map: texture, side: T.DoubleSide })
  windowGlass(scene, material)
  const mesh = new T.Mesh(geo, material)
  mesh.name = 'Camacho · Vitrinas y medianeras'
  mesh.receiveShadow = true
  scene.add(mesh)
  return () => {
    scene.remove(mesh)
    geo.dispose()
    material.dispose()
    texture.dispose()
  }
}
