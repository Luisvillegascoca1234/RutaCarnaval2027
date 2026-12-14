import { sample } from './path'

// Ejes locales mirando desde Bolívar al interior de cada calle peatonal.
function frame(m) {
  const p = sample(m)
  return { ...p, yaw: p.yaw + Math.PI / 2 }
}
const acceso = frame(2032.09)
const court = frame(2059.45)
const white = 0xedece3,
  black = 0x212628,
  glass = 0x32485a,
  chrome = 0xa7aaac,
  red = 0xac2338,
  blue = 0x193971
export function pasajeOcupado(x, z) {
  const a = x - acceso.x,
    b = z - acceso.z,
    c = Math.cos(acceso.yaw),
    s = Math.sin(acceso.yaw)
  return Math.abs(a * c - b * s) < 3.63 && Math.abs(a * s + b * c + 11.25) < 1.43
}

// Unidad móvil de donación de sangre aparcada transversalmente en la toma 78.
function mobile({ box, beam, orb }) {
  const z = -11.25
  box(black, 0, 0.57, z, 6.25, 0.36, 1.87)
  box(white, 0.82, 2.04, z, 5.04, 2.86, 2.18)
  box(white, -2.44, 1.43, z, 1.76, 1.66, 2.11)
  box(white, -2.26, 2.54, z, 1.47, 0.81, 2.11)
  box(white, -2.11, 3.02, z, 1.44, 0.53, 2.12, 0, 0, 0.29)
  box(glass, -3.225, 2.04, z, 0.06, 0.94, 1.99, 0, 0, -0.285)
  for (let i = 0; i < 4; i++)
    box(i === 3 ? chrome : black, -3.33, 0.93 + i * 0.105, z, 0.05, 0.085, 1.36)
  box(chrome, -3.29, 0.62, z, 0.29, 0.19, 2.18)
  box(0xf8a729, -1.87, 3.46, z, 0.154, 0.24, 0.18)
  for (const s of [-1, 1]) {
    const face = z + s * 1.1
    for (const x of [-2.42, 2.33]) {
      const axis = (color, y, r, offset, depth) =>
        beam(color, [x, y, z + s * offset], [x, y, z + s * (offset + depth)], r, 18)
      axis(black, 0.49, 0.482, 0.68, 0.41)
      axis(chrome, 0.49, 0.275, 1.09, 0.04)
      axis(black, 0.49, 0.183, 1.13, 0.006)
      axis(chrome, 0.49, 0.096, 1.14, 0.02)
    }
    for (const x of [-2.96, -2.49, -2.07]) box(glass, x, 2.06, z + 1.06 * s, 0.37, 0.62, 0.03)
    box(0xfdf7d7, -3.32, 1.27, z + 0.86 * s, 0.08, 0.22, 0.34)
    box(red, -2.56, 1.37, z + 1.067 * s, 1.39, 0.27, 0.036, 0, 0, 0.19)
    box(black, -2.06, 1.58, z + 1.08 * s, 0.15, 0.04, 0.03)
    box(black, -3.12, 2.32, z + 1.22 * s, 0.12, 0.3, 0.11)
    beam(black, [-3.12, 2.21, z + 1.22 * s], [-3.13, 1.93, z + s], 0.028)
    box(red, 3.02, 3.06, face, 0.63, 0.8, 0.04)
    for (const x of [-1.07, 1.36]) {
      box(chrome, x, 2.63, face, 1.14, 0.56, 0.035)
      box(glass, x, 2.63, face + s * 0.023, 1.05, 0.49, 0.032)
    }
    for (const x of [-1.65, 0.02, 1.9, 3.31]) box(chrome, x, 2.03, face, 0.034, 2.8, 0.057)
    for (let i = 0; i < 24; i++) {
      const u = (i + 0.5) / 24
      const y = 1.56 - 0.69 * Math.cos((u - 0.105) * Math.PI * 1.36)
      const slope = Math.atan(0.59 * Math.sin((u - 0.105) * Math.PI * 1.36))
      for (const [dy, w, color] of [
        [0, 0.092, blue],
        [0.202, 0.238, red],
      ])
        box(color, -1.65 + 4.94 * u, y + dy, face + s * 0.048, 0.253, w, 0.022, 0, 0, slope)
    }
    for (const [x, y, r] of [
      [0.06, 3.23, 0.083],
      [0.02, 3.06, 0.067],
      [2.7, 1.62, 0.112],
      [2.47, 1.46, 0.064],
      [2.31, 1.36, 0.043],
    ]) {
      orb(red, x, y, face + s * 0.05, r, 0.88 * r, 0.027)
    }
    for (let i = 0; i < 3; i++)
      box(blue, 0.62, 3.27 - 0.09 * i, face + s * 0.046, 0.81 - i * 0.11, 0.04, 0.02)
  }
}

function grove({ round, orb, beam }, block, x, z, n) {
  const bark = 0x554938
  round(bark, x, 3, z, 0.27, 6, 0.129)
  block(x, z, 0.42)
  for (let i = 0; i < 32; i++) {
    const a = i * 2.4 + n,
      t = i / 32,
      d = 2.94 * Math.sqrt(1 - t)
    const px = x + Math.cos(a) * d,
      pz = z + Math.sin(a) * d,
      y = 5.9 + t * 5.13 + 0.5 * Math.sin(a * 4)
    if (i % 3 === 0) beam(bark, [x, 3.2 + t * 2, z], [px, y, pz], 0.103)
    orb(
      [0x40583f, 0x596738, 0x667439, 0x435936, 0x697c44][(i + n) % 5],
      px,
      y,
      pz,
      1.56,
      1.87,
      1.54,
    )
  }
}

export function pasajes(place) {
  place(acceso, mobile, 146, true).castShadow = true
  place(
    acceso,
    (b, block) => {
      const { box, round, beam } = b
      for (const x of [-2.45, 2.45]) {
        box(0xdacfc0, x, 1.82, -7.73, 0.37, 3.62, 0.41)
        box(white, x, 3.61, -7.73, 0.41, 0.086, 0.46)
        box(0x837466, x, 3.742, -7.73, 0.34, 0.157, 0.38)
        const dx = x * 0.72
        box(0xd9d2c3, dx, 0.63, -7.73, 1.25, 1.24, 0.78)
        box(white, dx, 1.27, -7.73, 1.33, 0.094, 0.87)
        box(0x9b8670, dx, 0.94, -7.325, 0.57, 0.37, 0.025)
        for (let i = 0; i < 5; i++)
          box(0x5e5347, dx, 1.07 - i * 0.056, -7.305, 0.43 - i * 0.022, 0.023, 0.015)
        block(x, -7.73, 0.36)
        block(dx, -7.73, 0.72)
      }
      for (const x of [-0.89, 0, 0.89]) {
        box(0xdcd3bf, x, 0.214, -7.73, 0.34, 0.42, 0.45)
        round(chrome, x, 3.94, -7.73, 0.045, 7.7, 0.022)
        for (const s of [-1, 1]) beam(chrome, [x, 7.65, -7.73], [x + 0.09 * s, 7.81, -7.73], 0.017)
        block(x, -7.73, 0.29)
      }
      for (const [x, z, n] of [
        [-2, -23, 1],
        [3, -28, 2],
        [-4, -32, 3],
      ])
        grove(b, block, x, z, n)
    },
    182,
  )
  place(
    court,
    (b, block) => {
      const { box, orb } = b
      const z = -19.12
      // Pasarela revestida, marco continuo y relieves de colores desgastados.
      box(0xb3a385, -8, 5.86, z, 19.21, 2.82, 3.44)
      for (const y of [4.52, 7.21]) box(0xd9ccae, -8, y, z, 19.29, 0.19, 3.68)
      for (let i = 0; i < 16; i++) {
        const x = -16.88 + 1.185 * i
        box(0x796e5b, x, 5.86, z + 1.73, 1.188, 2.41, 0.068)
        box([0x918573, 0x877966, 0x827e65][i % 3], x, 5.86, z + 1.77, 1.16, 2.34, 0.024)
        for (let j = 0; j < 8; j++) {
          const a = 8 * i + j
          orb(
            [0x755d4f, 0x9a725e, 0x76725f, 0x797d67, 0x9c8a69][a % 5],
            x + 0.377 * Math.sin(a * 4.55),
            5.83 + 0.71 * Math.cos(a * 1.92),
            z + 1.796,
            0.295,
            0.318,
            0.055,
            0,
            0,
            a,
          )
        }
      }
      for (const [x, d, n] of [
        [-6, -26, 1],
        [-9, -31, 2],
      ])
        grove(b, block, x, d, n)
      const x = -15.52,
        d = -11.3
      box(0x833830, x, 0.59, d, 1.74, 1.13, 0.93)
      box(0x9e3926, x, 2.19, d, 2.14, 0.18, 1.31)
      box(0xdca032, x, 1.61, d - 0.38, 1.74, 1.12, 0.16)
      for (const s of [-1, 1]) box(0xdda33c, x + 0.827 * s, 1.63, d, 0.105, 1.07, 0.941)
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 3; j++)
          box(
            [red, blue, white, 0xeea233, 0x4e8349][(i + j * 2) % 5],
            x - 0.695 + i * 0.199,
            1.3 + j * 0.29,
            d - 0.11,
            0.174,
            0.227,
            0.198,
          )
      block(x - 0.41, d, 0.55)
      block(x + 0.41, d, 0.55)
    },
    192,
  )
}
