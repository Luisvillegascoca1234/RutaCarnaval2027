// Cuesta de Petot entre Caro y Washington, detrás del límite del paseo. El
// perfil sigue las cotas de las panorámicas de julio de 2015, contadas desde
// el cruce: diez metros de subida en setenta. Las veredas van escalonadas,
// como en la foto, y cada peldaño llega a la puerta de su casa.
const inicio = [-1188.68, 669.45], fin = [-1167.33, 601.47]
const perfil = [[-2, 22], [5.5, 22.2], [10, 23.05], [17, 24.6], [27, 26.1], [38, 27.9], [50, 29.7], [60, 31.3], [72, 32.9], [84, 34.2]]
const borde = 5.25, calzada = 3.35
const L = Math.hypot(fin[0] - inicio[0], fin[1] - inicio[1]), ux = (fin[0] - inicio[0]) / L, uz = (fin[1] - inicio[1]) / L

export function nivelPetot(t) {
  let i = 1
  while (i < perfil.length - 1 && t > perfil[i][0]) i++
  const [a, b] = perfil[i - 1], [c, d] = perfil[i]
  return b + (d - b) * Math.max(0, Math.min(1, (t - a) / (c - a)))
}
// Vaguada que la ladera del cerro deja libre para la cuesta: altura máxima
// de la malla sobre la rasante en cada punto.
export function vaguadaPetot(x, z) {
  const a = x - inicio[0], b = z - inicio[1], t = a * ux + b * uz, w = Math.abs(a * -uz + b * ux)
  if (t < -30 || t > 92) return Infinity
  return Math.max(0, nivelPetot(t) - 23.6) + Math.max(0, w - 11) * .55 + Math.max(0, t - 72) * 1.5
}
// [desde, hasta, cota] de cada peldaño de vereda; oeste y este.
export const peldanos = [
  [[8, 14, 23.2], [14, 20.4, 24.6], [20.4, 31.4, 25.9], [31.4, 41, 27.3], [41, 55, 28.9], [55, 70, 31]],
  [[8, 14.8, 23.4], [14.8, 25, 25.1], [25, 36, 26.6], [36, 48, 28], [48, 60, 29.8], [60, 73, 31.6]],
]
const losa = 0xb3aa9c, canto = 0x8d867b, junta = 0x6b665d

export function cuestaPetot(conjunto) {
  conjunto(...inicio, Math.atan2(uz, ux), (disco) => {
    for (let d = -borde; d <= borde; d += .8) disco(7.6, d, .55)
    return ({ caja, paño }) => {
      const p = (t, d, y = 0) => [t, nivelPetot(t) + y, d]
      for (let t = 6; t < 82; t += 2) {
        const c = 0x837f77 + (Math.round(t / 2) % 3) * 0x030303
        paño(p(t, -calzada - .1), p(t, 0, .06), p(t + 2, 0, .06), p(t + 2, -calzada - .1), c)
        paño(p(t, 0, .06), p(t, calzada + .1), p(t + 2, calzada + .1), p(t + 2, 0, .06), c)
        // Juntas del hormigón y cinta central.
        if (t % 6 === 0) paño(p(t, -calzada, .075), p(t, calzada, .075), p(t + .06, calzada, .075), p(t + .06, -calzada, .075), junta)
        paño(p(t, -.03, .075), p(t, .03, .075), p(t + 2, .03, .075), p(t + 2, -.03, .075), junta)
      }
      peldanos.forEach((lista, k) => {
        const m = (k ? 1 : -1) * (borde + calzada) / 2, w = borde - calzada, q = (k ? 1 : -1) * calzada
        lista.forEach(([a, b, y], i) => {
          caja((a + b) / 2, y - 2, m, b - a, 4, w, losa)
          caja((a + b) / 2, y - 1.98, q, b - a, 4.02, .16, canto)
          // Dos gradas entre peldaños.
          const alto = i ? y - lista[i - 1][2] : 0
          for (let j = 1; j < 4 && alto; j++) caja(a - .3 * (4 - j) + .15, y - alto + alto * j / 4 - .5, m, .3, 1, w, j % 2 ? canto : losa)
        })
      })
    }
  }, { cotaAbsoluta: true })
}
