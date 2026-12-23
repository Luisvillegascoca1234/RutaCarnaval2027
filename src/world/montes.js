import { plazaPoint } from './frentePlaza'

// Objetos de la intersección. Origen en la ochava del banco.
export function montesFixtures({ box, beam, round }, block) {
  const iron = 0x283630,
    gray = 0x979991,
    rubber = 0x242425
  // La bicicleta descansa entre el semáforo y la puerta.
  const p = (u, h, d = 0) => [
    -2.586 + u * 0.917 + d * 0.396,
    h + 0.136,
    0.691 + u * 0.396 - d * 0.917 - 0.084 * h,
  ]
  for (const j of [-1, 1]) {
    const x = j * 0.521
    for (let i = 0; i < 26; i++) {
      const rim = (i, r) =>
        p(x + Math.cos((i * Math.PI) / 13) * r, 0.341 + Math.sin((i * Math.PI) / 13) * r)
      beam(rubber, rim(i, 0.323), rim(i + 1, 0.323), 0.022)
      beam(gray, rim(i, 0.296), rim(i + 1, 0.296), 0.01)
      if (i % 2) beam(0x727276, p(x, 0.34), rim(i, 0.295), 0.0036, 4)
    }
    beam(gray, p(x, 0.34, -0.072), p(x, 0.34, 0.072), 0.023)
  }
  const axis = p(0.063, 0.291),
    seat = p(0.156, 0.79),
    fork = p(-0.31, 0.724)
  for (const [a, b] of [
    [axis, seat],
    [seat, fork],
    [fork, axis],
    [fork, p(-0.521, 0.341)],
    [seat, p(0.521, 0.341)],
    [p(0.521, 0.341), axis],
    [seat, p(0.189, 0.915)],
    [fork, p(-0.33, 0.925)],
  ])
    beam(iron, a, b, 0.019)
  beam(gray, p(-0.33, 0.925, -0.26), p(-0.33, 0.925, 0.26), 0.017)
  beam(rubber, p(0.081, 0.929), p(0.266, 0.929), 0.041)
  for (const k of [-1, 1]) {
    beam(rubber, p(-0.33, 0.925, k * 0.168), p(-0.33, 0.925, k * 0.287), 0.026)
    beam(gray, axis, p(0.063, 0.291 + k * 0.134, k * 0.05), 0.014)
    beam(
      rubber,
      p(0.063, 0.291 + k * 0.134, k * 0.05),
      p(0.063, 0.291 + k * 0.134, k * 0.177),
      0.029,
    )
  }
  for (const dx of [-0.377, 0.152, 0.458]) {
    const [x, , z] = p(dx, 0)
    block(x, z, 0.143)
  }
  // Señales para la otra calle y viseras.
  for (const side of [-1, 1]) {
    const x = 2.57 * side
    for (const y of [3.045, 3.385]) {
      const base = [x + side * 0.128, y, 1.558]
      beam(0x202528, base, [x + side * 0.249, y, 1.42], 0.165, 14)
      beam(0x593426, [x + side * 0.252, y, 1.42], [x + side * 0.262, y, 1.401], 0.121, 14)
      box(0x202528, x + side * 0.347, y + 0.126, 1.34, 0.268, 0.046, 0.374, -0.226, -side * 0.859)
    }
  }
  beam(iron, [2.57, 3.72, 1.51], [2.57, 4.314, 1.51], 0.054)
  for (const k of [-1, 1]) box(0xb93330, 2.57 + k * 0.416, 4.321, 1.606, 0.078, 0.566, 0.021)
  beam(0xb13831, [2.57, 4.393, 1.589], [2.57, 4.393, 1.626], 0.143, 20)
  for (const k of [-1, 1])
    box(0xe6dec9, 2.57 + 0.04 * k, 4.393 + 0.042 * k, 1.633, 0.134, 0.036, 0.023, 0, 0, 0.427)
  box(0x8f684d, 2.57, 4.191, 1.617, 0.409, 0.026, 0.018)
  // Dos cabezales para el cruce de los peatones.
  for (const [u, v] of [
    [8.75, 9.429],
    [9.97, 5.72],
  ]) {
    round(0x234833, u, 1.964, v, 0.057, 3.774, 0.055)
    block(u, v, 0.091)
    for (const h of [3.164, 3.581]) {
      const p = [u - 0.149, h, v + 0.12]
      beam(iron, p, [u - 0.327, h, v + 0.251], 0.161, 16)
      beam(0x532b25, [u - 0.328, h, v + 0.252], [u - 0.345, h, v + 0.261], 0.139, 16)
      box(0x292629, u - 0.419, h + 0.125, v + 0.291, 0.323, 0.036, 0.372, -0.21, -0.945)
    }
  }
  // Poste del lado de la confitería y acometidas en varias direcciones.
  const pole = [9.46, 10.74, 5.04]
  const [x, y, z] = pole
  round(0x6c4434, x, y / 2, z, 0.117, y, 0.088, 11)
  block(x, z, 0.15)
  for (let i = 0; i < 4; i++) {
    round(iron, x, y - 1.332 + i * 0.338, z, 0.149, 0.091, 0.149, 10)
    beam(iron, [x, y - 1.332 + i * 0.338, z], [x - 0.54, y - 1.332 + i * 0.338, z], 0.035)
    round(gray, x - 0.457, y - 1.25 + i * 0.338, z, 0.077, 0.136, 0.065, 10)
  }
  beam(gray, [x, y - 0.86, z], [x - 3.96, y + 0.28, z + 1.14], 0.044)
  beam(gray, [x, y - 1.816, z], [x - 1.93, y - 0.303, z + 0.569], 0.025)
  box(gray, x - 3.97, y + 0.299, z + 1.19, 0.749, 0.124, 0.272, 0, 0.291, -0.152)
  box(0xf7f1de, x - 3.97, y + 0.249, z + 1.19, 0.664, 0.096, 0.223, 0, 0.291, -0.152)
  const cable = (a, b, sag, r = 0.0078) => {
    let prev = a
    for (let i = 1; i <= 20; i++) {
      const t = i / 20
      const end = a.map((v, k) => v * (1 - t) + b[k] * t - (k === 1 ? 4 * t * (1 - t) * sag : 0))
      beam(0x343032, prev, end, r, 4)
      prev = end
    }
  }
  // Acometidas en las cornisas de la recova, el banco y la confitería.
  // El haz cruza por delante de los arcos, sin atravesar la cubierta.
  for (let j = 0; j < 4; j++) {
    const punto = [x - 0.437, y - 1.196 + j * 0.338, z]
    const esquina = [-6.88, 8.72 + j * 0.23, 8.8]
    cable(punto, [-29.05, 8.49 + j * 0.33, 26.96], 0.71 + j * 0.212)
    cable(punto, [-1.77, 6.56 + j * 0.046, 1.02], 0.52 + 0.12 * j)
    cable(punto, esquina, 0.61 + 0.14 * j)
    cable(esquina, [-1.77, 6.56 + j * 0.046, 1.02], 0.31 + j * 0.091)
    cable(punto, [15.22, 8.1 + 0.18 * j, 2.28], 0.621)
  }
  for (const k of [-1, 1]) {
    const anclaje = k < 0 ? [-1.77, 6.58, 1.02] : [0.69, 6.58, 0.93]
    cable(anclaje, [k * 2.57, k > 0 ? 3.69 : 5.092, 1.509], 0.28, 0.015)
  }
}

// Bajo la recova y a un lado de la salida, sin ocupar la cebra de Mier.
export function ubicarPuestoMier(add) {
  const [x, z] = plazaPoint(-44.58, -40.47)
  add({ x, z }, -1.87, puestoMier)
}

function puestoMier({ box, beam, round, orb }, block) {
  const steel = 0xb5b6b0,
    rim = 0x424549
  block(0, 0, 0.386)
  box(steel, 0, 0.664, 0, 0.719, 0.735, 0.642)
  for (let k = 0; k < 8; k++) box(0x878a84, 0, 0.352 + k * 0.086, -0.326, 0.697, 0.007, 0.008)
  box(0x65442b, 0, 1.034, 0, 0.762, 0.056, 0.681)
  for (const k of [-1, 1]) {
    const x = k * 0.377
    beam(0x212423, [x - 0.053, 0.253, -0.206], [x + 0.053, 0.253, -0.206], 0.146, 16)
    beam(steel, [x - 0.058, 0.253, -0.206], [x + 0.058, 0.253, -0.206], 0.081, 16)
    for (const z of [-0.31, 0.31]) round(steel, x, 1.219, z, 0.019, 0.376)
    box(0x799498, 0, 1.215, k * 0.265, 0.67, 0.022, 0.015)
  }
  box(steel, 0, 1.406, 0, 0.797, 0.067, 0.692)
  for (let j = -1; j <= 1; j++)
    for (let k = -2; k <= 2; k++)
      orb((j + k) % 2 ? 0xe8bd76 : 0xce8545, k * 0.141, 1.117, j * 0.181, 0.067, 0.063, 0.079)
  round(rim, 0.297, 1.644, 0.222, 0.018, 1.42)
  round(0x549db4, 0, 2.197, 0, 0.908, 0.303, 0.279, 12)
  round(0xc3e1da, 0, 2.381, 0, 0.288, 0.066, 0.067, 12)
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * i) / 6
    beam(0xd0e4e6, [0, 2.413, 0], [0.906 * Math.sin(a), 2.046, 0.906 * Math.cos(a)], 0.014)
    box(
      i % 3 ? 0x66accf : 0xb5e1dc,
      0.875 * Math.sin(a),
      2.018,
      0.875 * Math.cos(a),
      0.472,
      0.064,
      0.021,
      0,
      a,
    )
  }
}
