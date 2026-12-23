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
    return ({ caja, tubo, globo, verde: plantas }) => {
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
      // Higuera de copa ancha en la boca.
      const x = x0
      tubo(x, 1, 0, .11, 1.3, 0x6d5a46); for (const [a, b, c] of [[-.45, 1.75, .3], [.4, 1.8, -.25], [.1, 1.7, .5]]) tubo(x + a * .5, b - .25, c * .5, .06, .8, 0x6d5a46)
      for (let i = 0; i < 74; i++) { const t = azar(i) * 6.283, r = 1.55 * Math.sqrt(azar(i + 60)), y = 1.7 + 1.5 * azar(i + 120) * (1 - r * .3); globo(x + Math.cos(t) * r * 1.15, y, Math.sin(t) * r, .22 + .18 * azar(i + 180), [0x3f5a33, 0x4c6a3b, 0x36502d, 0x587443][i % 4], .16 + .1 * azar(i + 240)) }
      for (const [k, h] of [[2, 2.1], [4, 1.6], [5, 2.4]]) { const s = inicio + (k + .55) * tramo; plantas.recortado(s, .44, -.1, [.5, h, .5], { especie: 'cipres', forma: 1.7 }) }
      for (let i = 0; i < 26; i++) { const s = inicio + tramo + azar(i + 300) * (n - 1.3) * tramo; const d = -.75 + 1.3 * azar(i + 340); i % 3 ? plantas.mata(s, .47, d, .22 + .25 * azar(i + 380), { paja: i % 2 > 0 && 'verde' }) : plantas.vaso(s, .46, d, .45 + .4 * azar(i + 380)) }
    }
  })
}
