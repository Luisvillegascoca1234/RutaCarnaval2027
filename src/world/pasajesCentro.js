import { isPhone } from './gpuMemory'
import { banco, coteor, ejePanamericano, giroPadilla, puntoPadilla } from './pisoPadilla'
import { attachMuralPadilla } from './muralPadilla'

function marco(s, d) {
  const [x, z] = puntoPadilla(s, d)
  return { x, z, yaw: -giroPadilla }
}

const white = 0xedece3, chrome = 0xa7aaac, red = 0xac2338, blue = 0x193971

// Estructura metálica ligera del Mural del IV Centenario (1606–2006)
// suspendido entre el ex Banco del Estado y COTEOR, sin puente ni pasarela.
const MURAL = {
  muralX: 0,
  muralY: 6.45,
  muralZ: 2,
  muralW: 8,
  muralH: 3.0,
  plaqueX: 0,
  plaqueY: 1.54,
  plaqueZ: -3,
}

function muralFrame({ box, beam }) {
  const { muralX: cx, muralY: cy, muralZ: z, muralW: w, muralH: h } = MURAL
  const steel = 0x2a2f34,
    rib = 0x454c52
  const westWall = banco - ejePanamericano,
    eastWall = coteor - ejePanamericano
  const leftEdge = cx - w / 2,
    rightEdge = cx + w / 2
  const bot = cy - h / 2,
    top = cy + h / 2

  // Núcleo delgado del bastidor de doble cara (0,14 m de espesor).
  box(steel, cx, cy, z, w + 0.12, h + 0.12, 0.14)
  for (const y of [bot - 0.04, top + 0.04]) box(rib, cx, y, z, w + 0.2, 0.08, 0.2)

  // Dos ménsulas livianas de celosía metálica abierta a cada lado (arriba y abajo),
  // dejando el cielo completamente visible entre los muros y el lienzo.
  for (const [x0, x1] of [
    [westWall, leftEdge],
    [rightEdge, eastWall],
  ]) {
    const wallX = x0 === westWall ? westWall : eastWall
    // Placas verticales de anclaje en la fachada de cada edificio
    box(steel, wallX, cy, z, 0.12, h + 0.48, 0.26)
    for (const yBase of [bot + 0.04, top - 0.24]) {
      const yTop = yBase + 0.26
      beam(steel, [x0, yBase, z], [x1, yBase, z], 0.032, 6)
      beam(steel, [x0, yTop, z], [x1, yTop, z], 0.032, 6)
      const n = 7
      for (let i = 0; i < n; i++) {
        const a = x0 + ((x1 - x0) * i) / n
        const b = x0 + ((x1 - x0) * (i + 1)) / n
        beam(rib, [a, i % 2 ? yBase : yTop, z], [b, i % 2 ? yTop : yBase, z], 0.017, 5)
        if (i > 0) beam(rib, [a, yBase, z], [a, yTop, z], 0.014, 5)
      }
    }
    // Tirantes diagonales discretos de refuerzo desde el muro
    beam(rib, [wallX, top + 0.72, z], [x0 === westWall ? leftEdge : rightEdge, top + 0.05, z], 0.016, 5)
    beam(rib, [wallX, bot - 0.58, z], [x0 === westWall ? leftEdge : rightEdge, bot + 0.04, z], 0.016, 5)
  }

  // Costillas curvas y correas de la cubierta translúcida superior
  const r = 1.15,
    arcCy = top + 0.32 - r
  const arcPt = (x, t) => [x, arcCy + r * Math.cos(t), z + r * Math.sin(t)]
  for (let i = 0; i <= 8; i++) {
    const x = leftEdge - 0.14 + ((w + 0.28) * i) / 8
    for (let j = 0; j < 6; j++) {
      const t0 = -0.74 + (1.48 * j) / 6
      const t1 = -0.74 + (1.48 * (j + 1)) / 6
      beam(rib, arcPt(x, t0), arcPt(x, t1), 0.019, 5)
    }
    beam(steel, [x, top + 0.04, z], arcPt(x, 0), 0.018, 5)
  }
  for (const t of [-0.74, 0, 0.74]) {
    beam(rib, arcPt(leftEdge - 0.16, t), arcPt(rightEdge + 0.16, t), 0.02, 5)
  }
}

// Monumento a la Mujer Boliviana (1977) en el cruce de los pasajes Panamericano y Guachalla.
// El pedestal pétreo va aquí; la placa grabada y la escultura de bronce suave se añaden en muralPadilla.js.
function monumentoMujer({ box }, block) {
  const { plaqueX: x, plaqueZ: z } = MURAL
  const stone = 0xdbd3c3,
    lightStone = 0xe9e2d4,
    granite = 0x9b9488
  const bronze = 0x7d6138,
    bronzeHi = 0xa7844d,
    bronzeDark = 0x564123

  block(x, z, 0.88)

  // Basamento escalonado y pedestal cuadrangular de piedra clara
  box(granite, x, 0.08, z, 1.48, 0.16, 1.48)
  box(0xb8b0a1, x, 0.23, z, 1.24, 0.15, 1.24)
  box(stone, x, 1.2, z, 0.98, 1.8, 0.98)
  for (const y of [0.64, 1.12, 1.6, 1.96]) box(0xc7bfb0, x, y, z, 1.0, 0.022, 1.0)
  // Cornisa superior del pedestal
  box(lightStone, x, 2.14, z, 1.08, 0.09, 1.08)
  box(stone, x, 2.22, z, 1.16, 0.09, 1.16)
  // Marcos metálicos de las dos placas frontales (cara norte)
  box(bronzeDark, x, 1.54, z - 0.5, 0.68, 0.52, 0.03)
  box(bronze, x, 0.98, z - 0.5, 0.42, 0.22, 0.03)
  box(bronzeHi, x, 0.98, z - 0.516, 0.36, 0.16, 0.012)
}

// Cabinas telefónicas públicas de COTEOR adosadas al zócalo azul del pasaje.
function coteorBooths({ box, round }, block) {
  for (const z of [7.2, 8.5]) {
    const x = coteor - ejePanamericano - 0.96
    block(x, z, 0.32)
    round(0x7c858c, x, 0.68, z, 0.036, 1.36, 0.036, 8)
    box(0x1b4e8a, x, 1.56, z, 0.44, 0.68, 0.46)
    box(0xd9e1e6, x - 0.14, 1.54, z, 0.22, 0.56, 0.36)
    box(0x232931, x - 0.04, 1.52, z, 0.14, 0.32, 0.22)
    box(0x0f3b6e, x, 1.94, z, 0.48, 0.14, 0.5)
  }
}

export function pasajes(place) {
  place(
    marco(48.7, 84),
    (b, block) => {
      const { box, round, beam } = b
      // El podio de los mástiles queda a un lado del acceso desde Bolívar.
      box(0xb7a994, 0, 0.075, 0, 6.6, 0.15, 2.4)
      box(0xd3c9b9, 0, 0.235, 0, 5.9, 0.18, 1.85)
      for (const x of [-2.45, 2.45]) {
        box(0xdacfc0, x, 1.82, 0, 0.37, 3.62, 0.41)
        box(white, x, 3.61, 0, 0.41, 0.086, 0.46)
        box(0x837466, x, 3.742, 0, 0.34, 0.157, 0.38)
        const dx = x * 0.72
        box(0xd9d2c3, dx, 0.63, 0, 1.25, 1.24, 0.78)
        box(white, dx, 1.27, 0, 1.33, 0.094, 0.87)
        box(0x9b8670, dx, 0.94, 0.405, 0.57, 0.37, 0.025)
        for (let i = 0; i < 5; i++)
          box(0x5e5347, dx, 1.07 - i * 0.056, 0.425, 0.43 - i * 0.022, 0.023, 0.015)
        block(x, 0, 0.36)
        block(dx, 0, 0.72)
      }
      for (const x of [-0.89, 0, 0.89]) {
        box(0xdcd3bf, x, 0.214, 0, 0.34, 0.42, 0.45)
        round(chrome, x, 3.94, 0, 0.045, 7.7, 0.022)
        for (const s of [-1, 1]) beam(chrome, [x, 7.65, 0], [x + 0.09 * s, 7.81, 0], 0.017)
        block(x, 0, 0.29)
      }
      for (const s of [-1, 1]) for (let x = -2.7; x <= 2.8; x += 0.6) block(x, s * 0.55, 0.66)
    },
    182,
  ).position.y = 0.123
  place(
    marco(ejePanamericano, 62.5),
    (b, block) => {
      const { box } = b
      muralFrame(b)
      monumentoMujer(b, block)
      coteorBooths(b, block)
      // Quiosco de revistas junto al zócalo del ex Banco del Estado hacia Bolívar.
      const x = banco - ejePanamericano + 1.35,
        d = 18
      box(0x833830, x, 0.578, d, 1.74, 1.156, 0.93)
      box(0x9e3926, x, 2.19, d, 2.14, 0.18, 1.31)
      box(0xdca032, x, 1.61, d - 0.38, 1.74, 1.12, 0.16)
      for (const s of [-1, 1]) box(0xdda33c, x + 0.827 * s, 1.63, d, 0.105, 1.07, 0.941)
      // Revistas de pie en tres gradas y otras prendidas del alero.
      const tapas = [red, blue, 0xeeeadf, 0xeea233, 0x4e8349, 0x7a3f7c, 0x2f8f96]
      const revista = (a, y, e, k, h = 0.215) => {
        const c = tapas[k % 7], claro = k % 7 === 2 || k % 7 === 3
        box(c, a, y, e, 0.165, h, 0.022)
        box(claro ? 0xb3262e : 0xf4efe0, a, y + h * 0.36, e + 0.013, 0.135, h * 0.16, 0.012)
        box([0xd9a884, 0x8fb3cc, 0xe8d9b4, 0xb9785a][(k * 3) % 4], a + 0.008 * ((k % 3) - 1), y - h * 0.05, e + 0.013, 0.1, h * 0.5, 0.01)
        if (!isPhone()) box(claro ? 0x33363c : 0xf0d98a, a - 0.02, y - h * 0.39, e + 0.013, 0.085, h * 0.07, 0.012)
      }
      for (let j = 0; j < 3; j++) {
        const y = 1.3 + j * 0.29, e = d + 0.13 - j * 0.12
        box(0x8a5f3c, x, y - 0.125, e - 0.02, 1.56, 0.03, 0.17)
        for (let i = 0; i < 8; i++) revista(x - 0.695 + i * 0.199, y, e, i * 3 + j * 5 + (i >> 2))
      }
      box(0xa87848, x, 1.165, d + 0.33, 1.82, 0.045, 0.4)
      for (let i = 0; i < 5; i++) {
        box(i % 2 ? 0xe9e6db : 0xd9d5c6, x - 0.62 + i * 0.31, 1.215, d + 0.36, 0.25, 0.05 + (i % 3) * 0.02, 0.3)
        revista(x - 0.7 + i * 0.35, 1.96, d + 0.58, i * 2 + 1, 0.24)
      }
      for (const y of [0.32, 0.6, 0.88]) box(0x6b2a24, x, y, d + 0.468, 1.72, 0.02, 0.012)
      for (let i = 0; i < 9; i++) box(i % 2 ? 0xf0e6d0 : 0xb23a2c, x - 0.95 + i * 0.2375, 2.05, d + 0.66, 0.2375, 0.14, 0.02)
      block(x - 0.41, d, 0.55)
      block(x + 0.41, d, 0.55)
    },
    192,
    false,
    (holder) => attachMuralPadilla(holder, MURAL),
  ).position.y = 0.123
}
