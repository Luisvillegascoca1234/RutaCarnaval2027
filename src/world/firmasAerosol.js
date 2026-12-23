import { random } from './path'

// Firmas de aerosol y rotulador. Cada letra es un trazo seguido en una caja de
// alto 1; null levanta la mano. La palabra, el pulso y el tamaño salen del sitio,
// así que dos muros no llevan la misma firma ni una firma llena el muro entero.
const LETRAS = {
  A: [[0, 0], [.33, 1], [.44, 1], [.68, -.04], null, [.08, .36], [.84, .46]],
  C: [[.62, .84], [.3, 1], [.04, .62], [.1, .12], [.4, 0], [.7, .16]],
  E: [[.6, .96], [.1, .9], [.04, .06], [.66, 0], null, [.07, .5], [.5, .54]],
  I: [[.2, 1], [.13, 0]],
  K: [[.1, 1.04], [.04, 0], null, [.7, 1], [.08, .46], [.8, -.12]],
  L: [[.12, 1], [.03, .03], [.62, .08]],
  M: [[0, 0], [.12, 1], [.38, .34], [.66, 1], [.8, 0]],
  N: [[.04, 0], [.1, 1], [.58, 0], [.68, 1.08]],
  O: [[.36, 1], [.06, .74], [.03, .28], [.3, 0], [.62, .2], [.66, .72], [.32, 1.02]],
  R: [[.04, 0], [.1, 1], [.58, .92], [.6, .62], [.1, .5], [.8, -.1]],
  S: [[.66, .86], [.38, 1], [.08, .8], [.2, .56], [.6, .42], [.58, .1], [.28, -.02], [-.04, .16]],
  T: [[-.02, .94], [.76, 1], null, [.4, .97], [.32, -.04]],
  U: [[.06, 1], [.05, .24], [.3, 0], [.58, .2], [.64, 1.04]],
  X: [[.02, 1], [.66, -.04], null, [.66, 1.04], [-.02, 0]],
  Z: [[.04, .94], [.66, 1], [.02, 0], [.8, .06]],
}
// Inventadas: ni nombres de personas ni siglas de nadie.
const PALABRAS = ['SAKO', 'ZEMK', 'RAKZ', 'NEXO', 'KAOS', 'TRAZO', 'ORIX', 'EKO', 'SOKER', 'XERO', 'ROCK', 'MUZK', 'ZURO', 'KRUX', 'TEKNO', 'OKUL']
// Fachadas que nadie raya en el juego: patrimonio, culto, colegios y oficios públicos.
const RESPETADAS = /casona|palac|templo|iglesia|capilla|catedral|colegio|escuela|liceo|instituto|aula|teatro|museo|monument|correos|justicia|defensa|cuartel|policia|hospital|Uto$|anglo|Hos[SM]$|escudo|arcad|fronton|roca$|emaus|placa/i

// Menos de la mitad de las casas que lo piden, que en las calles más rayadas es
// una de cada diez. La casa decide entera: o lleva firmas o no lleva ninguna.
export function garabato(g, a, b, y, tono, d = .028) {
  if (Math.imul(g.w.seed + 77, 0x9e3779b1) >>> 0 > 0x73000000 || RESPETADAS.test(g.p?.estilo)) return
  // PINTA
  const r = random((g.w.seed * 31 + Math.round((a + 7.3) * 977) * 13 + Math.round((b + y) * 613)) | 0)
  const largo = b - a, n = largo > 5 ? 2 : 1
  for (let i = 0; i < n; i++) {
    if (i && r() < .5) continue
    const hueco = largo / n, palabra = PALABRAS[Math.floor(r() * PALABRAS.length)]
    const marcador = r() < .4, base = marcador ? .13 + .1 * r() : .27 + .24 * r()
    const alto = Math.min(base, hueco / (palabra.length * .78 + .4)), peso = alto * (marcador ? .075 : .1 + .04 * r())
    const inclina = .08 + r() * .3, sube = (r() - .4) * .16, ancho = palabra.length * alto * .78
    let x = a + hueco * i + r() * Math.max(0, hueco - ancho - alto * .3)
    const x0 = x, y0 = y + (r() - .5) * .3 - alto * .3
    const trazo = (X, Y, x1, y1) => {
      // La punta se alarga medio trazo para que las esquinas no queden abiertas.
      const l = Math.hypot(x1 - X, y1 - Y) || 1, u = (x1 - X) / l * peso * .32, v = (y1 - Y) / l * peso * .32
      g.line(X - u, Y - v, x1 + u, y1 + v, d, peso * (.86 + .28 * r()), tono)
    }
    for (const [k, letra] of [...palabra].entries()) {
      const t = alto * (k ? .82 + .3 * r() : 1.18), suelo = y0 + (x - x0) * sube + (r() - .5) * alto * .16
      let previo = null
      for (const p of LETRAS[letra]) {
        const q = p && [x + t * (p[0] + p[1] * inclina) * (.94 + .12 * r()), suelo + t * p[1]]
        if (q && previo) trazo(...previo, ...q)
        previo = q
      }
      x += t * (letra === 'I' ? .36 : .74)
    }
    if (r() < .5) {
      const Y = y0 - alto * .22
      trazo(x0 - alto * .1, Y, x, Y + (x - x0) * sube + alto * .1)
      if (r() < .5) trazo(x, Y + (x - x0) * sube + alto * .1, x0 + ancho * .5, Y - alto * .2)
    }
    // La pintura cargada escurre un poco.
    if (!marcador) for (let k = 0; k < 2; k++) {
      const X = x0 + r() * (x - x0), Y = y0 + (X - x0) * sube
      g.line(X, Y, X, Y - alto * (.2 + .5 * r()), d, peso * .28, tono)
    }
  }
}
