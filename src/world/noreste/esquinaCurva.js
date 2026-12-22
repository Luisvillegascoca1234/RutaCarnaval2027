// Edificio en obra de Héroes del Chaco, frente a la vía: cuatro plantas de
// ladrillo sobre zócalo de hormigón y balcones curvos en la esquina. Los paños
// rectos están en heroes.js. Medido en las panorámicas de agosto de 2015.
const { cos, sin, PI, hypot, atan2 } = Math
const ladrillo = 0xad6a55, canto = 0xb0a898

export function esquinaCurvaNoreste(conjunto) {
  // s hacia el este por la transversal, d hacia el sur por la avenida.
  conjunto(72.71, -231.37, .2475, () => ({ caja, paño, tubo }) => {
    // Machón que cierra el encuentro de los dos vuelos.
    caja(-.45, 7.9, -.45, .86, 9.6, .86, ladrillo)
    const curva = Array.from({ length: 13 }, (_, i) => { const a = (150 + i * 12.5) * PI / 180; return [1.7 + 3.6 * cos(a), 1.7 + 3.6 * sin(a)] })
    const quiebro = [[-.92, 5.2], [-1.9, 3.6], [-1.9, .5], [.5, -1.9], [3.6, -1.9], [5.2, -.92]]
    for (const [y, pts, alto] of [[3.1, quiebro, 1], [5.95, curva, 1], [8.75, curva, 1], [11.5, quiebro, 1.25]]) {
      for (let i = 0; i + 1 < pts.length; i++) {
        const [a, b] = pts[i], [c, e] = pts[i + 1], L = hypot(c - a, e - b) + .06, giro = atan2(-(e - b), c - a)
        caja((a + c) / 2, y + .14, (b + e) / 2, L, .3, .16, canto, giro)
        caja((a + c) / 2, y + .28 + alto / 2, (b + e) / 2, L, alto, .13, ladrillo, giro)
        paño([a, y, b], [c, y, e], [1.7, y, 1.7], [1.7, y, 1.7], 0x9c958a); paño([c, y, e], [a, y, b], [1.7, y, 1.7], [1.7, y, 1.7], 0x9c958a)
        paño([a, y + .3, b], [c, y + .3, e], [1.7, y + .3, 1.7], [1.7, y + .3, 1.7], 0xa8a196); paño([c, y + .3, e], [a, y + .3, b], [1.7, y + .3, 1.7], [1.7, y + .3, 1.7], 0xa8a196)
      }
    }
    for (const [s, d] of [[-.7, 3.4], [3.4, -.7]]) for (const y of [4.6, 7.4, 10.2]) tubo(s, y, d, .13, 2.6, canto)
    // Caseta de la escalera, con los tanques encima, y antepechos sin terminar.
    caja(9.4, 13.6, 4.4, 4.4, .24, 3.4, canto); for (const s of [7.4, 11.4]) for (const d of [2.9, 5.9]) caja(s, 12.9, d, .24, 1.6, .24, canto)
    caja(9.4, 13.95, 2.8, 4.4, .5, .14, ladrillo); for (const s of [8.6, 10]) tubo(s, 14.3, 4.4, .55, 1.1, 0x232325)
    caja(18.6, 13.4, -.5, 2.8, 1.5, .16, ladrillo); caja(14, 13.1, -.5, 2.4, .8, .16, ladrillo)
  })
}
