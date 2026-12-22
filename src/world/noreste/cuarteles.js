// Interior del regimiento y del Hospital Obrero, sobre la Av. Sargento Flores:
// pabellones, cancha y eucaliptos vistos en el satélite y por encima de los
// muros en las panorámicas de agosto de 2015. Alturas estimadas.
const lados = [-1, 1]
const teja = 0x8f4f42, gris = 0xb4b2ac, cal = 0xe2ddcf, crema = 0xd8c9a4, blanco = 0xe4e8e8, verde = 0x7fa89a

// [x, z, giro, largo, ancho, alto, muro, cubierta]
const pabellones = [
  [-825, -377.4, -.09, 12, 13, 3.4, cal, 0xdfe0de], [-832, -352, -.09, 18, 14, 3.4, crema, teja], [-816, -352, -.09, 9, 10, 3.2, cal, gris],
  [-859, -339.4, -.09, 12, 8.4, 3.2, crema, teja], [-836.6, -323, -.09, 27, 9.4, 3.4, crema, teja], [-840, -280, -.09, 26, 11, 3.4, crema, teja],
  [-833, -298, -.09, 16, 7, 3.1, cal, 0x8a7468], [-775, -316.4, 1.49, 30, 9, 3.3, 0x9aa0a4, 0xb09488], [-806, -300, -.09, 9, 8, 3, cal, gris],
]
const eucaliptos = [
  [-862, -386, 11], [-848, -388, 12], [-842, -372, 13], [-856, -368, 11], [-866, -356, 12], [-800, -386, 11], [-804, -372, 13], [-792, -364, 12], [-796, -350, 13], [-784, -356, 11],
  [-846, -334, 12], [-818, -338, 12], [-804, -334, 13], [-792, -332, 11], [-862, -322, 12], [-856, -306, 13], [-846, -300, 11], [-816, -310, 13], [-812, -290, 12], [-816, -272, 11], [-822, -264, 12], [-856, -268, 12], [-854, -290, 11], [-800, -262, 9], [-790, -310, 12], [-786, -296, 10],
]
// Hospital: bloques de cubierta plana con bandas de ventanas. [x, z, giro, largo, ancho, plantas, cubierta]
const bloques = [
  [-804, -187, 1.52, 37, 13.4, 4, 0xb9bcc0], [-790, -174.6, -.06, 28, 13, 4, 0xcfd2d2], [-790.4, -149, 1.52, 29, 14.6, 2, 0x4a55a8], [-811, -146, 1.52, 18, 12, 1, 0xd9dcdc],
  [-792, -194, 1.52, 21, 9, 1, 0x3f9a63], [-776, -152, 1.52, 30, 9, 2, 0xb9bcc0],
]

function pabellon({ caja, paño }, L, W, h, muro, techo) {
  const y = h + W * .19
  caja(0, h / 2, 0, L, h, W, muro)
  for (const k of lados) {
    paño([-L / 2 - .4, h - .1, k * (W / 2 + .5)], [L / 2 + .4, h - .1, k * (W / 2 + .5)], [L / 2 + .4, y, 0], [-L / 2 - .4, y, 0], k > 0 ? techo : techo - 0x060505)
    paño([k * L / 2, h, -W / 2], [k * L / 2, h, W / 2], [k * L / 2, y - .1, 0], [k * L / 2, y - .1, 0], muro)
    for (let j = 0, n = Math.round(L / 4.4); j < n; j++) caja(-L / 2 + (j + .5) * L / n, h * .56, k * (W / 2 + .02), 1.5, 1.1, .05, 0x4d4a48)
  }
}

export function cuartelesNoreste(conjunto) {
  for (const [x, z, giro, L, W, h, muro, techo] of pabellones) conjunto(x, z, giro, () => (g) => pabellon(g, L, W, h, muro, techo))
  for (const [i, [x, z, h]] of eucaliptos.entries()) conjunto(x, z, 0, (_, plantar) => { plantar(0, 0, h, i % 4 ? 'copa' : 'pine'); return () => {} })
  // Cancha de la esquina, con su pretil claro.
  conjunto(-778, -268, 1.6, () => ({ caja }) => {
    caja(0, .2, 0, 34, .12, 24, 0xb9a394)
    for (const k of lados) { caja(0, .5, k * 12, 34, .7, .3, 0xdcd8cc); caja(k * 17, .5, 0, .3, .7, 24, 0xdcd8cc); caja(k * 14, 1.7, 0, .12, 3, .12, 0x8d9296); caja(k * 13.5, 3.1, 0, .08, 1, 1.8, 0xe6e4dc) }
  })
  for (const [x, z, giro, L, W, plantas, techo] of bloques) conjunto(x, z, giro, () => ({ caja }) => {
    const h = plantas * 3.1
    caja(0, h / 2, 0, L, h, W, blanco); caja(0, h + .15, 0, L + .5, .3, W + .5, techo)
    for (let j = 0; j < plantas; j++) for (const k of lados) {
      caja(0, j * 3.1 + 1.8, k * (W / 2 + .02), L - 1.4, 1.3, .05, 0x5c6c74); caja(0, j * 3.1 + 2.95, k * (W / 2 + .04), L, .2, .06, verde)
      for (let i = 1, n = Math.round(L / 3.4); i < n; i++) caja(-L / 2 + i * L / n, j * 3.1 + 1.8, k * (W / 2 + .05), .3, 1.3, .05, blanco)
    }
  })
  for (const [x, z, h] of [[-822, -204, 6], [-826, -188, 7], [-828, -172, 6], [-824, -152, 7], [-783, -202, 8], [-780, -192, 9]]) conjunto(x, z, 0, (_, plantar) => { plantar(0, 0, h, 'copa'); return () => {} })
  // Liceo Antofagasta: los pinos y el pabellón ocre que asoman tras el muro de
  // Oblitas, situados con tres panorámicas; y el empedrado del callejón vecino.
  for (const [x, z, h] of [[-612.1, 35.4, 9], [-617.6, 34.6, 9.2]]) conjunto(x, z, 0, (_, plantar) => { plantar(0, 0, h, 'pine'); return () => {} })
  conjunto(-625.6, 40.6, 0, () => ({ caja }) => {
    caja(0, 3.2, 0, 11, 6.4, 8, 0xd9ab5c); caja(0, 6.5, -.3, 12, .22, 9, 0xe4e4e0); caja(0, 3.1, -4.5, 11, .16, 1, 0xe4e0d4)
    for (const y of [1.7, 4.7]) for (const a of [-3.7, 0, 3.7]) { caja(a, y, -4.03, 2, 1.3, .06, 0xeceeee); caja(a, y, -4.07, 1.8, 1.1, .06, 0x5c7a90) }
    for (let a = -5.4; a < 5.5; a += .9) caja(a, 3.6, -4.95, .05, .9, .05, 0xeceeee)
    caja(0, 4.05, -4.95, 11, .06, .06, 0xeceeee)
  })
  conjunto(-759.5, -4, 0, () => ({ paño }) => paño([-2, .15, -20], [2, .15, -20], [2, .15, 16], [-2, .15, 16], 0x8f8c86))
}
