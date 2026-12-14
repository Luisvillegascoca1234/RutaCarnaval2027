// Junín, facing the Socavón from the east. Local measurements are in metres.
// The lowered rim, pole locations and stalls follow the panorama jv4IQL9enqLnbl9KuO7nIw.
import { random } from './path'
const poles = [
  [-30.2, 5.96, 12.8],
  [21.27, 24.84, 15.62],
  [27.47, 52.82, 13.4],
  [-36, 34, 13.2],
]
const houses = [
  [-31, -4.1, 10, 3.1, 0xd8c195, 0x884c36],
  [-41, -4.5, 10, 3.26, 0xdfd5ab, 0x819a91],
  [-40, -10.35, 10.7, 7.12, 0xd4bf9e, 0x826250],
  [-46, 6.5, 9.25, 3.7, 0xe4d8c8, 0x985145],
]
const booths = [
  [19.73, 19.63, 0x613638],
  [19.79, 23.74, 0x943139],
  [20.11, 27.53, 0x852937],
]
const ends = [-1, 1]
const iron = 0x333338,
  red = 0x8f3f35

export function atrioBlocked(x, z) {
  if (z > 54 || z < -16 || x > 29 || x < -52) return false
  return (
    (x > -35.73 && x < -24.1 && Math.abs(z + 0.089) < 0.32) ||
    poles.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 0.235) ||
    houses.some(([a, b, w]) => Math.abs(x - a) < w / 2 + 0.29 && z < b + 0.35 && z > b - 5.6) ||
    booths.some(([a, b]) => Math.abs(x - a) < 1.51 && Math.abs(z - b) < 1.73)
  )
}
function floods({ box, column, rod, orb }, x, z, h) {
  column(0x837974, x, 0.14, z, 0.234, 0.28)
  column(red, x, h / 2, z, 0.109, h, 0.06)
  for (let j = 0; j < 22; j++) box(iron, x, h - 0.55 - j * 0.218, z, 0.43, 0.029, 0.036)
  for (const s of ends) {
    rod(iron, [x, h - 0.97, z], [x + s * 0.527, h, z], 0.036)
    const a = x + s * 0.523
    box(iron, a, h - 0.08, z, 0.49, 0.115, 0.221)
    for (const t of ends) box(iron, a + t * 0.247, h + 0.112, z, 0.054, 0.428, 0.07)
    orb(0x43484a, a, h + 0.22, z, 0.264, 0.27, 0.196, 0.34)
    orb(0xa29885, a, h + 0.188, z + 0.086, 0.229, 0.234, 0.162, 0.34)
    orb(0xfff2cf, a, h + 0.154, z + 0.144, 0.144, 0.149, 0.13, 0.34)
  }
  rod(iron, [x, h - 1.4, z], [x - 0.776, h - 1, z + 0.41], 0.032)
  box(iron, x - 0.773, h - 1, z + 0.417, 0.633, 0.12, 0.33, 0, 0.36, 0.12)
  box(0xe7dac2, x - 0.79, h - 1.062, z + 0.42, 0.538, 0.085, 0.293, 0, 0.36, 0.12)
}
function house({ box, rod }, x, z, w, h, col, roof) {
  const tall = h > 5
  box(col, x, h * 0.5, z - 2.66, w, h, 5.32)
  box(0x866b5a, x, 0.41, z, w, 0.82, 0.136)
  box(0x654632, x, h, z, w + 0.34, 0.136, 0.56)
  box(roof, x, h + 0.454, z - 2.613, w + 0.439, 0.121, 6.14, 0.154)
  for (let a = -w * 0.5; a <= w * 0.5; a += 0.229)
    box(roof, a + x, h + 0.511, z - 2.613, 0.051, 0.065, 6.14, 0.154)
  const frame = tall ? 0x865c43 : 0x643b2a
  for (let j = 0; j < (tall ? 2 : 1); j++) {
    const k = j * 3.37
    for (let i = -1; i <= 1; i++) {
      const a = x + i * w * 0.322
      const door = i === 0 && !j
      const width = door ? 1.69 : w * 0.244
      const y = k + (door ? 1.297 : 1.835)
      const dy = door ? 2.584 : 1.191
      box(frame, a, y, z + 0.064, width + 0.172, dy + 0.141, 0.14)
      box(door ? 0x8f523c : 0x37444a, a, y, z + 0.145, width, dy, 0.044)
      for (let l = -1; l <= 1; l++) box(frame, a + width * l * 0.234, y, z + 0.188, 0.058, dy, 0.067)
      for (const s of ends) box(frame, a, y + s * dy * 0.268, z + 0.189, width, 0.051, 0.061)
      box(0xe1c9ad, a, y + dy * 0.5 + 0.108, z + 0.164, width + 0.37, 0.108, 0.423)
      if (!door) box(0xd7beb2, a, y - dy * 0.5 - 0.108, z + 0.164, width + 0.37, 0.108, 0.423)
    }
  }
  if (tall) {
    box(0x5a3c2c, x, 3.6, z + 0.439, w - 0.5, 0.18, 1.164)
    box(0x8f5543, x, 5.83, z + 0.552, w - 0.44, 0.132, 1.92, 0.212)
    for (let j = 0; j < 30; j++) box(frame, x + (j - 14.5) * 0.329, 4.063, z + 0.973, 0.033, 0.82, 0.062)
    box(frame, x, 4.495, z + 0.973, w - 0.47, 0.118, 0.092)
    for (const s of ends)
      rod(frame, [x + s * 4.719, 3.48, z + 0.963], [x + s * 4.719, 5.81, z + 0.963], 0.055)
  }
}
function stall({ box, orb, column, rod }, rng, a, b, c) {
  box(0x493328, a, 0.612, b, 1.687, 1.12, 2.67)
  box(c, a, 0.669, b, 1.763, 0.924, 2.774)
  box(0xc9ae7d, a, 1.116, b, 1.839, 0.099, 2.818)
  for (const s of ends) {
    for (const t of ends) {
      column(iron, a + s * 0.789, 1.222, b + t * 1.268, 0.036, 2.425)
      rod(iron, [a + s * 0.795, 2.318, b + t * 1.28], [a, 2.697, b + t * 1.28], 0.041)
    }
    box(c, a + s * 0.558, 2.492, b, 1.274, 0.066, 3.164, 0, 0, -s * 0.342)
    box(c, a + s * 1.131, 2.19, b, 0.047, 0.286, 3.168)
    for (let j = 0; j < 12; j++)
      box(j % 3 === 0 ? 0xe4c695 : c, a + s * 1.133, 2.056, b + (j - 5.5) * 0.261, 0.068, 0.087, 0.239)
  }
  const colors = [0x2675a3, 0xedd8b6, 0xc2483c, 0xf0af40, 0x476548, 0x833676, 0xf79998]
  for (let j = 0; j < 67; j++) {
    const x = a + rng() * 1.511 - 0.75,
      z = b + rng() * 2.474 - 1.237
    const col = colors[Math.floor(rng() * colors.length)]
    const y = 1.24 + (j < 34 ? 0 : rng() * 0.449)
    orb(col, x, y, z, 0.148, 0.193, 0.143)
    orb(0xdca872, x, y + 0.163, z, 0.079, 0.084, 0.081)
  }
}
export function atrio(g) {
  const rng = random(765155)
  for (const pole of poles) floods(g, ...pole)
  for (const h of houses) house(g, ...h)
  for (const p of booths) stall(g, rng, ...p)
  const { box, orb, column } = g
  for (let i = 0; i < 95; i++) {
    const x = -10.77 + rng() * 13.58,
      y = 1.71 + rng() * 5.02
    if ((Math.abs(x + 2.443) < 0.85 && y > 4.85) || (Math.abs(x + 8.894) < 0.61 && y < 3.07)) continue
    orb(0x716054, x, y, 0.788, 0.063 + 0.145 * rng(), 0.043 + 0.08 * rng(), 0.029)
  }
  // Junction of the historic portal and the lower edge of the square.
  box(0x953e35, -29.943, 0.59, -0.089, 11.13, 1.184, 0.18)
  box(0xd1b39f, -29.943, 1.191, -0.089, 11.13, 0.111, 0.234)
  // Information board by the kiosks.
  box(0x223445, 21.27, 3.425, 24.97, 1.439, 1.851, 0.197)
  box(0xa8b8c8, 21.27, 3.425, 25.079, 1.295, 1.687, 0.046)
  for (let i = 0; i < 14; i++)
    box(
      i % 4 ? 0x768c9b : 0x976349,
      21.19,
      4.182 - i * 0.114,
      25.112,
      0.789 + rng() * 0.32,
      0.066,
      0.025,
    )
  for (const s of ends) orb(0x25415d, 21.27 + s * 0.402, 4.548, 24.959, 0.475, 0.327, 0.173)
  orb(0xcc9a38, 21.27, 4.55, 25.07, 0.223, 0.222, 0.081)
}

export function shadowApron(T, root) {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = 1024
  const c = canvas.getContext('2d')
  c.scale(16, 16)
  c.translate(47, 9)
  c.fillStyle = '#000'
  function shade(x, z, w, d, alpha) {
    for (let i = 0; i < 15; i++) {
      const r = (i + 1) * 0.102
      c.globalAlpha = alpha / 15
      c.fillRect(x - w * 0.5 - r, z - d * 0.5 - r, w + r * 2, d + r * 2)
    }
  }
  for (const [x, z] of booths) shade(x - 0.09, z, 1.67, 2.7, 0.86)
  for (const [x, z] of poles) shade(x, z, 0.11, 0.11, 0.7)
  for (const [x, z, w] of houses) shade(x, z - 2.72, w, 5.51, 0.66)
  shade(-6.1, 3.12, 58.5, 4.42, 0.45)
  shade(30, 8, 13.41, 21.62, 0.64)
  shade(21.9, 10.45, 6.4, 17.11, 0.24)
  const map = new T.CanvasTexture(canvas)
  const m = new T.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  })
  const o = new T.Mesh(new T.PlaneGeometry(96, 64), m)
  o.rotation.x = -Math.PI / 2
  o.position.set(1, 0.016, 23)
  root.add(o)
  return () => {
    map.dispose()
    m.dispose()
  }
}
