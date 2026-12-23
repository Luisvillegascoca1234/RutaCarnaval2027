import { cuadra } from '../predios'
import { der, izq } from './lotes'

// Cierres de los dos grandes recintos de la zona: el patio ferroviario y las
// Aldeas Infantiles SOS. Medidos en las panorámicas de julio y agosto de 2015.
const chaco = 'HÉROES DEL CHACO', raika = 'RAIKA BAKOVIC', trans = 'TRANSVERSAL DE RAIKA BAKOVIC', jardin = 'CALLE DEL BARRIO JARDÍN'

// Muro blanco de bloque con sus machones cada tres metros y medio.
const blanco = (a, b) => `${b} 2.5 M#e6e5e0 | k${Array.from({ length: Math.round((b - a) / 3.5) + 1 }, (_, i, n = Math.round((b - a) / 3.5)) => +(a + .1 + i * (b - a - .2) / n).toFixed(1)).join()}#f6f5f0 z.35#b9b6ac`
// Muro de ladrillo del ferrocarril.
const rojizo = (a, b, h = 2.3) => `${b} ${h} M#b5684f | k${Array.from({ length: Math.round((b - a) / 5) + 1 }, (_, i, n = Math.round((b - a) / 5)) => +(a + .1 + i * (b - a - .2) / n).toFixed(1)).join()}#b5aa98`
// Cerca de las Aldeas: paño de celosía de ladrillo entre machones y portezuela
// de chapa granate con barrotes.
function celosia(a, b, desde = 0) {
  const n = Math.max(1, Math.round((b - a) / 6.3)), t = (b - a) / n, filas = []
  for (let i = 0; i < n; i++) {
    const s = a + i * t, m = +(s + t * .7).toFixed(2), f = +(s + t).toFixed(2)
    filas.push(`${m} 2.3 M#c0714f | k${(s + .2).toFixed(2)},${(m - .2).toFixed(2)}#b9b0a0 y${(s + .55).toFixed(2)}-${(m - .55).toFixed(2)}:.45-2.1`, `${f} 2.2 J#8a3630 | i${(m + .02).toFixed(2)}-${(f - .02).toFixed(2)}:.05-1.15#8a3630`)
  }
  return filas.join('\n')
}

export const bordesNe = [
  // Playa ferroviaria, lado del Barrio Jardín.
  ...cuadra(jardin, 'PROLONGACIÓN VELASCO GALVARRO', chaco,
    der(-124.72, -189.28, `
      2.4 2.3 M |
      12 5.4 P#dcb27a | rt#c98a4a *
      15 2.4 M | g13.4:2.4x2.2
      25 5.6 P#d9d0bc | rt#c4603c *`, { eje: 5.4, arboles: [4, 13], postes: [22] }),
    der(-100.84, -181.78, `
      ${rojizo(0, 20.7, 2.1)}
      30 2.5 P#ddd5c4 | t25.4:1.1x2.1#a86a3a z.5#a89a80p > 21-30:5:8:P#d9cdb4:3 rt:1.2:.6#b5584a
      36 2.7 P#ddd5c4 | t33:3.4x2.3#a8602c z.5#a89a80p rt:.8:.6#b5584a > 30.4-36:5:5.6:P#c9b99a:2 rt:1:.5#b5584a
      46 5.5 P#e0d8c6 | rc#dcdcd8 *
      49 2.4 M | p47.4
      58 5.4 P#d9b98a | rt#c4603c *
      60.5 2.3 M |`, { eje: 6, arboles: [1.6, 5, 9.6, 13.2, 16, 19.4, 23], postes: [28] }),
    der(-41.98, -167.81, rojizo(0, 12.1, 2.2), { sinEje: true }),
    der(-32.48, -175.35, rojizo(0, 8.2, 2.2), { sinEje: true }),
    der(-24.59, -172.98, rojizo(0, 5.3, 2.2), { sinEje: true })),
  // Muros sobre la avenida.
  ...cuadra(chaco, jardin, jardin,
    der(-20.02, -170.37, rojizo(0, 4.8, 2.2), { sinEje: true }),
    der(-15.49, -171.79, rojizo(0, 28.6), { eje: 5, arboles: [], postes: [13.4] }),
    izq(2.5, -186.82, rojizo(0, 52.4), { eje: 5.5, arboles: [], postes: [14, 40] }),
    izq(36.04, -227.02, `8.4 .2 S |\n${rojizo(8.4, 23.7, 2.2)}`, { eje: 5.5, arboles: [], postes: [2] })),
  ...cuadra(chaco, trans, 'SARGENTO FLORES',
    // Muro blanco delante del tanque de agua; el edificio que sigue es de la ruta.
    der(12.17, -88.46000000000001, blanco(0, 24.94), { sinEje: true, retorno: 'fin', conservar: 5 }),
    der(74.85, -319.49, `
      ${blanco(0, 47.4)}
      51 2.6 P#e3e1da | q50:1x2.1#6a5a50
      55 2 M#a8907a |
      138 .2 S |`, { eje: 10.2, arboles: [118], postes: [23.6, 44, 60, 88, 112], aparcar: [] }),
    der(38.36, -186.41, `
      ${blanco(0, 18.5)}
      29.5 3 A#c9a46a | rc:.4:.5#7d7468 f2.9#5a5048
      ${blanco(29.5, 62.5)}`, { eje: 10, arboles: [], postes: [23.8, 48], aparcar: [] }),
    der(26.17, -125.16, `
      ${blanco(0, 12.6)}
      19.4 2.8 C | g14.4:2.7x2.4#5a5852 g17.7:2.9x2.4#33506a k12.8,16,19.2
      ${blanco(19.4, 39.3)}`, { eje: 10, arboles: [], postes: [26.8], aparcar: [] })),
  ...cuadra('SARGENTO FLORES', chaco, 'PROLONGACIÓN VELASCO GALVARRO',
    izq(-88.98, 80.49, rojizo(0, 54.2, 2.6), { eje: 12, arboles: [], postes: [10, 36] })),

  // Aldeas Infantiles SOS sobre Raika Bakovic y la avenida.
  ...cuadra(raika, trans, chaco,
    izq(174.8, -235.19, celosia(0, 17.2), { eje: 6.3, arboles: [], postes: [8] }),
    izq(169.36, -251.51, celosia(0, 59.9), { eje: 6.45, arboles: [], postes: [18.2, 48] }),
    izq(145.11, -306.28, `
      ${celosia(0, 10.6)}
      16 2.6 P#e0dad0 | g13.6:3.4x2.2#8a3630 ro:.5:.5#b58d84
      25 2.4 J#8a3630 | g19:3x2.2#8a3630 k16.6,24.6#e0dad0
      ${celosia(25, 86.3)}`, { sinEje: true }),
    izq(108.18, -384.23, `
      1.6 2.4 M#dcdad2 |
      10.4 3.9 P#c4622c | i1.6-10.4:3-3.9#2a2826 g3.2:2.8x2.6#26282a g6:2.4x2.6#26282a t8.8:2.6x2.6#b5601f ru:.3#6d6a66
      17 2.7 J#5a4a3e | k10.8,13.8,16.6#5a4a3e
      ${celosia(17, 30.3)}`, { sinEje: true })),
  ...cuadra(chaco, raika, trans,
    izq(104.52, -414.34, `
      5.6 2.9 M#4a5650 | i.4-5:.5-2.3#b9c4b8 i1.2-4.2:.9-1.9#3f7a62
      14.6 2.9 M#33383a | i6-9.6:.6-2.4#c9c6bc i10.4-14:.5-2.5#5a8f7a i11.4-13:1-2#d2a43a
      20.7 3 M#4a5650 | i15.2-20:.5-2.5#8fa8b5 i16.6-18.6:.9-2.1#b5483c`, { sinEje: true }),
    izq(104.24, -434.99, '11.4 3 P#6d8a88 | g3.2:3x2.4#8d2f34 q5.6:.9x2.1#8d2f34 rc:.6#c9cccb', { sinEje: true })),
  // Tapias de los costados que dan a calles sin panorámica.
  ...cuadra(trans, raika, trans,
    izq(217.64, -222.74, '44.6 2 T#b8a184 |', { eje: 4.45, arboles: [3, 12, 21, 30, 39], postes: [17] }),
    der(232.69, -282.14, '61.3 2 T#b8a184 |', { sinEje: true }),
    der(236.5, -287.86, '6.9 2 T#b8a184 |', { sinEje: true }),
    izq(239.94, -290.38, '4.3 2 T#b8a184 |', { sinEje: true }),
    izq(247.71, -291.61, '7.9 2 T#b8a184 |', { sinEje: true }),
    izq(377.37, -259.59, '133.6 2.1 T#b8a184 |', { sinEje: true })),
]
