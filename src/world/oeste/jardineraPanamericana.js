import { jardineras } from '../anchosPanamericana'
import { REVOQUE_VIEJO } from '../materia'

// Jardinera que parte las dos calzadas de la Av. Panamericana: dos muretes bajos de un
// amarillo gastado con tierra y paja brava en medio. En la vista aérea de 2025 se ven las
// dos líneas claras y la tierra; el alto de los muretes es supuesto.
const { atan2, cos, hypot, max, round, sin } = Math
const amarillo = [0xc9ad62, 0xbfa35c, 0xd0b76f, 0xb89c5a].map((c) => REVOQUE_VIEJO | c)
const tierra = 0x8b7355, SEMI = 0.42, ALTO = 0.62

export function jardineraPanamericana(conjunto) {
  let n = 0
  for (const eje of jardineras) for (let i = 1; i < eje.length; i++) {
    const [a, b] = eje[i - 1], [c, d] = eje[i], L = hypot(c - a, d - b), primero = i === 1, ultimo = i === eje.length - 1, k = n++
    conjunto((a + c) / 2, (b + d) / 2, atan2(d - b, c - a), (obstaculo) => {
      for (let j = 0, m = round(L / 0.95); j <= m; j++) obstaculo(L * (j / m - 0.5), 0, 0.55)
      return ({ caja, paño, verde }) => {
        const tramos = max(1, round(L / 2.4)), l = L / tramos, y = ALTO - 0.12
        for (let j = 0; j < tramos; j++) {
          const s = -L / 2 + l * (j + 0.5), color = amarillo[(k * 3 + j) % 4]
          for (const t of [-SEMI, SEMI]) caja(s, ALTO / 2, t, l + 0.05, ALTO, 0.16, color)
          paño([s - l / 2, y, SEMI], [s + l / 2, y, SEMI], [s + l / 2, y, -SEMI], [s - l / 2, y, -SEMI], tierra)
          if ((k * 5 + j * 3) % 4 < 2) verde.mata(s + sin(k + j * 2) * 0.8, y - 0.02, cos(k * 2 + j) * 0.14, 0.32 + 0.14 * sin(j * 3 + k), { paja: (j + k) % 3 > 0 })
        }
        // Las puntas, junto a los pasos de peatones, cierran de lado a lado.
        if (primero) caja(-L / 2, ALTO / 2, 0, 0.16, ALTO, SEMI * 2, amarillo[k % 4])
        if (ultimo) caja(L / 2, ALTO / 2, 0, 0.16, ALTO, SEMI * 2, amarillo[k % 4])
      }
    }, { entero: true })
  }
}
