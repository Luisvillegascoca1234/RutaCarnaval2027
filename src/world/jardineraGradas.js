// Jardinera escalonada entre las dos escaleras que suben al cerro al sur de
// Murguía: muretes pintados de amarillo, verde y rojo, una higuera en la boca,
// coníferas y farolas de globo. Vista de lejos en julio de 2015; el número de
// tramos y la vegetación de arriba son aproximados (ver fuentes-centro.md).
const oro = 0xd8a24a, verde = 0x6f8f5a, rojo = 0xb5503f, tierra = 0x7d6550, hormigon = 0xaaa193
const azar = (n) => { const q = Math.sin(n * 12.9898) * 43758.5453; return q - Math.floor(q) }
const tramo = 7.2, inicio = 3.4, n = 7

export function jardineraGradas(conjunto) {
  conjunto(-1216.6, 1564.6, Math.atan2(-18.3, -62.8), (disco) => {
    for (let s = inicio; s < inicio + n * tramo; s += .7) disco(s, -.1, .85)
    const x0 = inicio + 2.2
    return ({ arbol, caja, tubo, globo, verde: plantas }) => {
      for (let k = 0; k < n; k++) {
        const s = inicio + k * tramo, colores = [[oro, verde, rojo], [rojo, oro, verde], [verde, rojo, oro]][k % 3], L = tramo - .5
        caja(s + L / 2, .2, -.1, L, .5, 1.7, tierra)
        plantas.lecho([[s + .1, .47, -.94], [s + L - .1, .47, -.94]], [[s + .1, .47, .74], [s + L - .1, .47, .74]], { desgaste: .55 + .12 * (k % 3), seco: .75, maleza: .08, troncos: [[x0, 0, 1]] })
        // Muretes de los costados, en tres paños de color, y los de cabeza.
        for (const d of [-1.05, .85]) for (let i = 0; i < 3; i++) caja(s + L * (i + .5) / 3, .3, d, L / 3, .72, .18, colores[d < 0 ? i : 2 - i])
        for (const q of [0, L]) for (let i = 0; i < 3; i++) caja(s + q, .3, -.1 + (i - 1) * .69, .18, .72, .7, colores[q ? 2 - i : i])
        caja(s + L + .25, .02, -.1, .5, .2, 2, hormigon)
        if (k % 2) { tubo(s + 1, 2.2, -.1, .045, 4.4, 0x5d6f62); globo(s + 1, 4.5, -.1, .2, 0xeceae2) }
      }
      // Higuera de copa ancha en la boca y coníferas bajas detrás.
      arbol(x0, .4, 0, 3.4, 'kiswara', { radio: 1.8, cal: false })
      for (const [k, h] of [[2, 2.6], [4, 2.1], [5, 2.9]]) arbol(inicio + (k + .55) * tramo, .4, -.1, h, 'cono', { radio: .6 })
      for (let i = 0; i < 26; i++) { const s = inicio + tramo + azar(i + 300) * (n - 1.3) * tramo; const d = -.75 + 1.3 * azar(i + 340); i % 3 ? plantas.mata(s, .47, d, .22 + .25 * azar(i + 380), { paja: i % 2 > 0 && 'verde' }) : plantas.vaso(s, .46, d, .45 + .4 * azar(i + 380)) }
    }
  })
}
