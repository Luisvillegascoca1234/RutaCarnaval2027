import { sample } from './path'

// Los dos bordes de la feria ocupan anchos distintos. Las lonas cuelgan
// de la cubierta y de puntales sobre el cordón, sin cerrar el paso central.
const frames = []
for (const side of [1, -1]) {
  for (let m = 1506 + (side > 0 ? 0 : 1), j = 0; m < 1593; j++) {
    const span = 3.26 + Math.sin(j * 7.37 + side) * 0.59
    const { x, z, yaw } = sample(m)
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      off = side === 1 ? 3.32 : -8.94
    frames.push({ x: x + c * off, z: z - s * off, c, s, span, side, m, j })
    m += span + 0.08 + (j % 7 === 3 ? 1.87 : 0)
  }
}

export function marketBlocked(x, z) {
  if (Math.abs(x - frames[10].x) > 68 || Math.abs(z - frames[10].z) > 35) return false
  for (const f of frames) {
    const u = x - f.x,
      v = z - f.z
    if (Math.abs(u * f.c - v * f.s) < 0.49 && Math.abs(u * f.s + v * f.c) < f.span * 0.5 + 0.12)
      return true
  }
  return false
}

export function marketAisle(place) {
  const canvas = [
    0xf4f1e9, 0xeae1cd, 0xf4efde, 0xecece8, 0xb94939, 0xe5d7b9, 0xf8f7ef, 0xe3e1d6, 0x868e9b,
  ]
  const produce = [0xb74b32, 0x909b42, 0xf1ad2d, 0x8c4538, 0xcf996b, 0xbb573a, 0x869f35, 0x723b49]
  const steel = 0x534840
  for (const { side, span, m, j } of frames) {
    const sign = j * 5 + side + 1,
      h = 2.49 + Math.sin(sign * 3) * 0.14
    const outer = side > 0 ? 1.52 : 5.75,
      post = side > 0 ? 3.32 : 8.94
    const len = post - outer,
      dz = span / 2 - 0.21,
      cloth = canvas[sign % canvas.length]
    const tent = place(
      sample(m),
      ({ box, beam, orb }) => {
        const x = side * post
        for (const k of [-1, 1]) {
          beam(steel, [x, 0.04, k * dz], [x, h + 0.32, k * dz], 0.022)
          beam(steel, [x, h - 0.65, k * dz], [side * (outer + 0.15), h - 0.055, k * dz], 0.017)
          beam(steel, [x, h + 0.17, k * dz], [side * outer, h - 0.063, k * dz], 0.022)
        }
        // Costura por paños con la flecha de la lona entre las varillas.
        for (let k = 0; k < 8; k++) {
          const u = k / 8,
            v = u + 0.125
          const sag = (t) => -0.115 * Math.sin(t * Math.PI)
          const z = span * ((u + v) / 2 - 0.5),
            y = h + (sag(u) + sag(v)) / 2
          const a = -Math.atan2(sag(v) - sag(u), span / 8)
          box(
            cloth,
            side * (post + outer) * 0.5,
            y + 0.09,
            z,
            len + 0.05,
            0.032,
            span / 8 + 0.018,
            a,
            0,
            (side * 0.19) / len,
          )
          box(
            k === 0 || k === 7 ? 0xd6cfc1 : cloth,
            side * outer,
            y - 0.106,
            z,
            0.037,
            0.22,
            span / 8 + 0.019,
            a,
          )
          if (k % 2 === 0)
            box(0xb3a698, side * outer, y - 0.201, z, 0.046, 0.014, span / 8 + 0.019, a)
        }
        if (j % 3 === 1) {
          beam(steel, [x, h + 0.26, 0], [x - side * 0.76, h - 0.33, 0], 0.01)
          orb(0xffebc2, x - side * 0.76, h - 0.38, 0, 0.06, 0.078, 0.06)
        }
        box(0x875d43, x, 0.677, 0, 0.603, 0.087, span - 0.39)
        for (const k of [-1, 1]) box(0x866443, x, 0.357, k * dz * 0.89, 0.5, 0.698, 0.061)
        box(
          [0x734132, 0x365263, 0x9b3432, 0x977952][sign % 4],
          x - side * 0.287,
          0.396,
          0,
          0.039,
          0.63,
          span - 0.41,
        )
        for (let k = 0; k < 5; k++) {
          const w = (span - 0.45) / 5,
            z = (k - 2) * w
          box(0xc19257, x, 0.781, z, 0.58, 0.155, w - 0.019)
          if ((j + k) % 3) {
            for (let a = 0; a < 6; a++)
              orb(
                produce[(k + sign) % 8],
                x + Math.cos(a * 4.16) * 0.13,
                0.87 + (a % 2) * 0.07,
                z + Math.sin(a * 4.16) * w * 0.31,
                0.103,
                0.091,
                0.103,
              )
          } else {
            for (let a = 0; a < 4; a++)
              box(canvas[(a + sign) % 9], x, 0.888 + a * 0.073, z, 0.467, 0.07, w - 0.06)
          }
        }
      },
      106,
      true,
    )
    tent.castShadow = true
  }
}
