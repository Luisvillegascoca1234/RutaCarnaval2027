import { stencil } from './bolivar'
import { HIERRO, PIEDRA, TELA, VIDRIO } from './materia'

export function grille(quad, pt, x, y, w, d = 0.269, scale = 1) {
  const iron = HIERRO | 0x35605e
  const P = (a, b) => pt(x + w * a, y + b * scale, d)
  for (let j = -4; j <= 4; j++) {
    const a = j * 0.107
    quad(P(a, -98), P(a + 0.016, -98), P(a + 0.016, 98), P(a, 98), iron)
  }
  for (const b of [-88, -29, 0, 27, 83, 92])
    quad(P(-0.49, b - 1), P(0.49, b - 1), P(0.49, b + 1), P(-0.49, b + 1), iron)
  for (const [offset, r] of [
    [0, 0.175],
    [0, 0.222],
    [-73, 0.116],
    [74, 0.087],
  ]) {
    const ring = (i, t) =>
      P(t * Math.cos((i * Math.PI) / 10), offset + t * w * Math.sin((i * Math.PI) / 10))
    for (let j = 0; j < 20; j++)
      quad(ring(j, r), ring(j, r + 0.026), ring(j + 1, r + 0.026), ring(j + 1, r), HIERRO | 0x5a8a84)
  }
  // The outside bars of the tall windows are a continuous twisted strip.
  // Keep it on the same face batch as the roundels, without extra meshes.
  if (y === 240) {
    for (const s of [-1, 1]) {
      for (let j = 0; j < 42; j++) {
        const pt = (i, t) => P(s * (0.396 + 0.037 * Math.sin((i * Math.PI) / 3)) + t, -91 + i * 4.32)
        quad(pt(j, 0), pt(j + 1, 0), pt(j + 1, 0.015), pt(j, 0.015), HIERRO | 0x4d7c76)
      }
      for (let k = -2; k <= 2; k++) {
        const c = k * 0.165
        const arch = (j, r) =>
          P(c + r * Math.cos((j * Math.PI) / 5), s * (85 + 6 * Math.sin((j * Math.PI) / 5)))
        for (let i = 0; i < 5; i++)
          quad(arch(i, 0.066), arch(i + 1, 0.066), arch(i + 1, 0.082), arch(i, 0.082), iron)
      }
      const light = (a, b, z) => pt(x + a * w, y - 106 + b, z)
      if (s === 1)
        quad(
          light(-0.317, -1, 0.406),
          light(0.317, -1, 0.406),
          light(0.317, 1, 0.406),
          light(-0.317, 1, 0.406),
          0xaba79c,
        )
      quad(
        light(0.31 * s, 1, 0.406),
        light(0.31 * s, -1, 0.406),
        light(0.31 * s, -1, 0.128),
        light(0.31 * s, 1, 0.128),
        0x766e5e,
      )
    }
  }
}
export function mainGate(part, pt, quad) {
  const blue = HIERRO | 0x3d6f73
  part(256, 361, 0.104, 112, 232, 0.19, PIEDRA | 0xa5a6a1)
  part(256, 366, 0.204, 101, 222, 0.146, HIERRO | 0x2c585c)
  for (const x of [232, 280]) {
    part(x, 366, 0.277, 45, 215, 0.033, VIDRIO | 0x2b3a3d)
    part(x, 446, 0.303, 41, 31, 0.051, blue)
    part(x, 446, 0.336, 33, 25, 0.019, HIERRO | 0x4a7f82)
    grille(quad, pt, x, 363, 41, 0.352, 0.671)
    part(x, 279, 0.302, 39, 27, 0.043, HIERRO | 0x3d6f73)
    part(x, 279, 0.339, 33, 21, 0.048, VIDRIO | 0x293532)
  }
  for (const x of [248, 264]) part(x, 388, 0.403, 1.87, 46, 0.061, 0xac864c)
  for (const x of [198, 314]) {
    for (const [y, width] of [
      [233, 21],
      [243, 19],
      [396, 17],
      [403, 21],
    ])
      part(x, y, 0.42, width, 6, 0.61, PIEDRA | 0xb7b7b0)
    for (let i = 0; i < 10; i++) {
      const at = (j, y) =>
        pt(x + 7.5 * Math.cos((j * Math.PI) / 10), y, 0.473 + 0.177 * Math.sin((j * Math.PI) / 10))
      quad(
        at(i, 244),
        at(i + 1, 244),
        at(i + 1, 393),
        at(i, 393),
        PIEDRA | 0xb4b5b0,
      )
    }
  }
  for (let i = 0; i < 11; i++) part(196 + 12 * i, 223, 0.424, 6, 8, 0.052, PIEDRA | 0xb9b9b3)
  stencil(quad, 'ORURO', 86, 9, (x, y) => pt(256 + x, 37 - y, 0.291), 0x53473b)
  for (const x of [49, 165, 347, 465]) grille(quad, pt, x, 248, 38, 0.187)
  for (const x of [62, 450]) {
    part(x, 245, 0.361, 31, 206, 0.049, TELA | 0x8c2439)
    for (let j = -2; j <= 2; j++) part(x + j * 5, 245, 0.397, 2, 204, 0.024, TELA | 0xa8344c)
  }
}
