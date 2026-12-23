// Cancha abierta en el entrante de Soria (OpenStreetMap, vía 658221464). El
// satélite reciente la muestra ya bajo un tinglado rojo; se deja descubierta,
// como corresponde a las fachadas de 2015. Líneas, arcos y colores son estimados.
// El trazado del mapa se metía casi tres metros en la calzada: el piso acaba en la
// línea del bordillo y la pista se corre hacia dentro.
const linea = 0xe9e4d6, tubo = 0xd8d6cf, tablero = 0xe6e2d8, aro = 0xc65a34

export const pisoCancha = (ring) => ring[0].join() === '-968.39,1612.37'
  ? [ring[0], [-991.53, 1604.23], [-997.6, 1621.21], ring[3]] : ring

export function canchaSoria(conjunto) {
  conjunto(-982.79, 1616.86, 0.338, (disco) => {
    for (const s of [-11.6, 11.6]) for (const d of [-1.5, 1.5]) disco(s, d, 0.18)
    return ({ caja, paño, viga }) => {
      const y = 0.145, raya = (a, b, c, d) => paño([a, y, d], [c, y, d], [c, y, b], [a, y, b], linea)
      for (const d of [-7.5, 7.42]) raya(-11.7, d, 11.7, d + 0.08)
      for (const s of [-11.7, -0.04, 11.62]) raya(s, -7.5, s + 0.08, 7.5)
      for (let i = 0; i < 20; i++) {
        const p = (k, r) => [r * Math.cos((k * Math.PI) / 10), y, r * Math.sin((k * Math.PI) / 10)]
        paño(p(i, 1.85), p(i + 1, 1.85), p(i + 1, 1.77), p(i, 1.77), linea)
      }
      for (const m of [-1, 1]) {
        const s = m * 11.6
        const [a, b] = m > 0 ? [7.7, 11.65] : [-11.65, -7.7]
        raya(a, -2.4, b, -2.32), raya(a, 2.32, b, 2.4), raya(m * 7.7 - 0.04, -2.4, m * 7.7 + 0.04, 2.4)
        // Arco de futsal con el tablero de baloncesto encima.
        for (const d of [-1.5, 1.5]) caja(s, 1.1, d, 0.08, 2, 0.08, tubo), viga([s, 2.1, d], [s + m * 0.9, 0.12, d], 0.05, tubo)
        caja(s, 2.12, 0, 0.08, 0.08, 3.08, tubo)
        for (const d of [-0.35, 0.35]) viga([s, 2.12, d], [s - m * 0.5, 3.2, d], 0.07, tubo)
        caja(s - m * 0.55, 3.35, 0, 0.05, 1.05, 1.8, tablero)
        caja(s - m * 0.8, 3.05, 0, 0.45, 0.03, 0.45, aro)
      }
    }
  })
}
