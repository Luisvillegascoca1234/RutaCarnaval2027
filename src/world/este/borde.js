// Lo que se ve al otro lado del límite este además de las casas: la plazuela de
// Villarroel, la cancha de León, árboles, postes, faroles y algún coche parado.
// No se pisa, así que nada lleva colisión salvo la que añaden los árboles.
import { enAcera } from '../enAcera'
import { seguirTrazado } from '../seguirMuro'
import { arco, explanada, lienzo } from './piezas'
import { arriate, farolGlobo, losas, reja, suelo } from './plazas'

const naranja = 0xd9813a, hormigon = 0xb3aea4, madera = 0x6f5a48, rojo = 0xb23a36
// Cada frente va de izquierda a derecha mirando desde la calle: s corre por la
// acera, como en cinturon.js, y d se aleja de la fachada hacia la calzada.
const frente = ([x, z], [a, b]) => ({ x, z, giro: Math.atan2(b - z, a - x) })
const poste = (g, s, d, h = 8, color = hormigon) => { g.tubo(s, h / 2, d, color === madera ? .09 : .13, h, color); g.caja(s, h - .5, d, 1.3, .1, .1, madera); g.caja(s, h - 1.1, d, .9, .08, .08, madera) }
const farol = (g, s, d, color = rojo) => { g.tubo(s, 4.2, d, .08, 8.4, color); g.viga([s, 8.3, d], [s, 8.9, d + 1.9], .09, color); g.caja(s, 8.9, d + 2.1, .3, .12, .8, 0xdedbd2) }

// [izquierda, derecha, árboles [s, d, alto, forma], postes [s, d, alto, material], faroles [s, d, color]]
const frentes = [
  [[400.76, 315.74], [386.07, 370.97], [], [[10.4, 2.6, 8.4]], []],
  [[386.07, 370.97], [376.01, 413.7], [[11, 1.4, 5.4, 'bare']], [[6, 1.3, 8.2], [33.4, 1.2, 6.4]], []],
  [[403.43, 281.57], [448.99, 293.67], [[32.3, 1.3, 3.2, 'pine']], [[42.6, 1.4, 8.6], [46.6, .8, 7, 1]], []],
  [[373.29, 424.04], [362.02, 462.95], [], [[3.4, 1.2, 8.2], [27.6, 1.2, 8.2]], []],
  [[396.81, 483], [347.73, 469.8], [[30.8, -1.8, 7, 'bare']], [[3.4, -1.2, 8.6], [38.6, -1.6, 8.4], [39.4, -2, 7.6, 1]], []],
  [[376.01, 413.7], [411.51, 423.4], [[17.2, 2.6, 6.6, 'bare']], [[12.7, 2.6, 8.4], [37, 2.4, 7.6, 1]], []],
  [[408.78, 433.77], [373.29, 424.04], [[14.4, -.8, 3.8, 'bare'], [27, -.8, 4, 'bare']], [], [[9.4, -.4]]],
  [[336.4, 511.24], [385.59, 523.97], [[7.2, 1.3, 7.4, 'bare']], [[2, 1.2, 8], [49.3, 1.2, 7.8]], [[32.6, 1.3]]],
  [[382.52, 533.84], [343.51, 523.72], [], [[-.4, -1.4, 8.4], [37.2, -1.6, 8]], []],
  [[313.91, 630.98], [352.74, 642.53], [], [[40.2, 1.4, 8]], []],
  [[282.09, 749.66], [321.27, 760.56], [], [[8.6, 1.5, 8.6], [31.6, 1.5, 9]], []],
  [[312.31, 795.65], [280.05, 786.33], [[23.4, 1.3, 2.4, 'bare'], [30.4, 1, 2.8, 'copa']], [[31.4, 1.6, 8.6]], []],
  [[256.42, 876.69], [288.48, 885.14], [[4.8, 0, 4, 'copa'], [8.8, .2, 6.6, 'bare']], [[25.4, 0, 8.2]], []],
  [[376.92, 805.37], [324.04, 792.77], [], [[6.7, 1.4, 8], [27.6, 1.4, 8.4], [49, 1.4, 8.4]], []],
  [[498.96, 341.11], [448.89, 328.18], [[19.4, -2, 7.4, 'pine'], [23.4, -2, 7, 'pine'], [41, 1.6, 5.4, 'bare']], [[44.2, 1.6, 8]], [[7, 1.6]]],
  [[488.22, 444.57], [462.92, 539.26], [16.6, 24.6, 31.8, 34, 39.6, 52.6, 66.4].map((s, i) => [s, 1.8, 5 + i % 3 * .5, 'bare']), [], []],
  [[345.96, 911.26], [255.76, 887.74], [], [[5.6, 1.6, 8], [76.2, 1.6, 8], [77.6, 1.4, 7.4, 1]], [[12, 1.6], [45.2, 1.6], [81.6, 1.6]]],
  [[255.76, 887.74], [233.88, 958.77], [], [[2.4, 1.6, 8], [39.2, 1.6, 8.4]], []],
  [[406.62, 486], [395.61, 526.2], [], [[37, 1.2, 8.2]], []],
  [[364.35, 905.02], [462.97, 929.67], [[35.4, -1, 6.4, 'pine'], [41, -1, 6.8, 'pine']], [[11.4, -1, 7.4, 1]], [[20.2, -.9], [62, -.9]]],
  [[459.86, 939.84], [361.28, 915.2], [], [[56, -.7, 7.6], [94.2, -.5, 8, 1], [95, -.6, 8.4]], []],
  [[361.28, 915.2], [340.71, 983.26], [], [], [[2.4, -3], [35, -3]]],
  [[223.53, 993.42], [185.41, 1122.29], [[88, -1.7, 4.6, 'bare']], [[90.7, -1.6, 7.6], [122, -1.6, 7.4, 1], [129.4, -1.5, 7.6]], [[4.3, -1.6, 0x5fae90], [37.2, -1.6, 0x5fae90], [70.6, -1.6, 0x5fae90], [104.8, -1.6, 0x5fae90]]],
  [[315.06, 1015.53], [223.53, 993.42], [], [[35, -1.2, 7.4], [77.4, -1.2, 7.4]], []],
]

// Cancha de losas de León y parque infantil, con el origen en su esquina noroeste.
const cancha = (_, arbol) => {
  arbol(-3.4, 8.6, 3, 'bare')
  return (g) => {
    const { paño, caja, tubo, viga } = g, [A, B, C, D] = [12.6, 45.8, .5, 12.6]
    losas(paño, [[A, C], [B, C], [B, D], [A, D]], 8, 3, .19, [0xb3b2ac, 0xaba9a3])
    for (const s of [22, 36.4]) suelo(paño, Array.from({ length: 12 }, (_, i) => [s + 1.9 * Math.cos(i * Math.PI / 6), 6.5 + 1.9 * Math.sin(i * Math.PI / 6)]), .2, 0xc9b76a)
    for (const [s, d, l, h] of [[29.2, 1.6, 27, .1], [29.2, 11.4, 27, .1], [15.7, 6.5, .1, 9.8], [42.7, 6.5, .1, 9.8], [29.2, 6.5, .1, 9.8]]) caja(s, .2, d, l, .02, h, 0xb0695a)
    // Murete, malla en postes de colores y graderíos de los dos costados.
    for (const [p, q] of [[[A, C], [B, C]], [[A, D], [B, D]]]) {
      caja((A + B) / 2, .5, p[1], B - A, .9, .26, naranja)
      for (let i = 0; i <= 8; i++) tubo(A + (B - A) * i / 8, 2.7, p[1], .05, 5.3, [0x9a5a52, 0x4a6f9c, 0x5f8a6a][i % 3])
      for (const y of [2.6, 5.2]) viga([p[0], y, p[1]], [q[0], y, q[1]], .04, 0x9a9d9d)
      reja(g, [p, q], .95, 5.2, 0x9fa3a3, 1.6, 1)
    }
    for (const [s, k] of [[A + .4, 1], [B - .4, -1]]) for (let i = 0; i < 3; i++) caja(s + k * i * .75, .75 - i * .22, 6.5, .75, 1.3 - i * .4, 10.6, i % 2 ? 0xc99a63 : naranja)
    for (const [s, k] of [[16, 1], [42.4, -1]]) {
      for (const d of [5.8, 7.2]) viga([s - k * .8, .2, d], [s + k * .4, 3.1, d], .09, 0xd8d6cf)
      caja(s + k * .5, 3.5, 6.5, .07, 1.1, 1.8, 0xf0eee6); caja(s + k * .8, 3.1, 6.5, .46, .04, .46, 0xc8562f)
    }
    // Patio de tierra con barras, columpio y resbalín.
    suelo(paño, [[-4.9, 2.6], [.4, .3], [A - 1.4, .4], [A - 1.4, 12.7], [1.4, 13], [-4.7, 11]], .18, 0xb5a78c)
    for (const [s, d, l, f] of [[5.4, .4, 11.6, .24], [6, 12.8, 10.4, .24]]) caja(s, .4, d, l, .56, f, 0xb5544a)
    for (const [s, d, c] of [[1.4, 4.6, 0x4a7fb0], [4.4, 4.6, 0xd9b03c], [7.4, 4.6, 0x4a7fb0]]) { for (const x of [s - 1.1, s + 1.1]) tubo(x, 1.25, d, .05, 2.2, c); viga([s - 1.1, 2.3, d], [s + 1.1, 2.3, d], .07, c) }
    for (const s of [2, 7]) { for (const k of [-1, 1]) for (const x of [s - 1.4, s + 1.4]) viga([x, .2, 9 + k], [x, 2.6, 9], .07, 0xb23a44); viga([s - 1.4, 2.6, 9], [s + 1.4, 2.6, 9], .08, 0xd9b03c) }
    for (const [s, d] of [[-2, 4], [9.8, 6.8]]) farolGlobo(g, s, d, 4.4)
  }
}
// Mediana ajardinada de Villarroel: arriates en trapecio a los dos lados de un paseo
// adoquinado, con los bancos en los huecos y faroles rojos de copa blanca.
const mediana = (largo) => (_, arbol) => {
  const n = Math.max(1, Math.round(largo / 15)), l = largo / n, m = 5
  if (largo > 40) for (let i = 1; i < n; i += 2) arbol(i * l + 3, 3.4, 2.4, 'copa')
  return (g) => {
    losas(g.paño, [[0, -m], [largo, -m], [largo, m], [0, m]], n * 3, 2, .13, [0xb39a92, 0xa8918a])
    for (const d of [-m, m]) g.caja(largo / 2, .12, d, largo, .24, .22, 0xb0675c)
    for (const s of [0, largo]) g.caja(s, .12, 0, .22, .24, m * 2, 0xb0675c)
    for (let i = 0; i < n; i++) {
      const s = i * l + .8, e = s + l - 4, verde = i % 2 ? 0x7d8f50 : 0x74884a, o = { h: .42, muro: 0xa9554a, junta: 0xd9cfc4, relleno: verde }
      arriate(g, [[s, m - .1], [e, m - .1]], [[s + 1.6, 1.9], [e - 1.6, 1.9]], o)
      if (i < n - 1) arriate(g, [[s + l / 2, -m + .1], [e + l / 2, -m + .1]], [[s + l / 2 + 1.3, -2.4], [e + l / 2 - 1.3, -2.4]], o)
      const b = e + 1.7
      g.caja(b, .5, 3.4, 1.7, .07, .46, madera); g.caja(b, .85, 3.66, 1.7, .4, .06, madera)
      for (const k of [-.7, .7]) g.caja(b + k, .3, 3.4, .07, .4, .4, 0x2e2d2e)
      for (const [x, d] of [[e + .4, 1.4], [s + l / 2 - .6, -2.2]]) { g.tubo(x, 1.6, d, .07, 3, rojo); g.tubo(x, 3.6, d, .05, 1, 0xe3e0d8); g.globo(x, 4.3, d, .34, 0xe6e4dc, .24) }
    }
  }
}
// Obra redonda de la esquina norte de Villarroel: zócalo de ladrillo, calaminas viejas
// y la planta alta abierta entre la losa y el anillo de la cubierta.
const redonda = (obstaculo) => {
  const s = 1.48, d = -2.32, n = 24
  obstaculo(s, d, 4.8)
  return ({ paño, tubo, caja }) => {
    const ladrillo = 0xa9664f, losa = 0xaaa59b, chapas = [0x8a6b52, 0x7f8d92, 0x9d8a70, 0x77858c, 0x6f5644]
    const muro = (r, y0, y1, color) => arco(s, d, r, 0, Math.PI * 2, n).slice(1).forEach((q, i, l) => {
      const p = i ? l[i - 1] : [s + r, d], c = Array.isArray(color) ? color[i * 3 % color.length] : color
      lienzo(paño, p, q, y0, y1, c); lienzo(paño, q, p, y0, y1, c)
    })
    const techo = (r, y, color, abajo) => { const l = arco(s, d, r, 0, Math.PI * 2, n); for (let i = 0; i < n; i += 2) { const p = [[s, y, d], ...[0, 1, 2].map((k) => [l[i + k][0], y, l[i + k][1]])]; paño(...(abajo ? p : p.reverse()), color) } }
    muro(4, .1, 1.1, ladrillo); muro(3.98, 1.1, 3, chapas)
    for (const [y0, y1, c] of [[3, 3.4, losa], [5.8, 6.15, losa], [6.15, 7, ladrillo]]) muro(4.95, y0, y1, c)
    techo(4.95, 3, losa, 1); techo(4.95, 3.4, losa); techo(4.95, 5.8, 0xcfc5b0, 1); techo(4.95, 6.6, 0xb0a99c)
    for (const [q, c] of arco(s, d, 4.65, 0, Math.PI * 2, 8).slice(1)) tubo(q, 2.95, c, .16, 5.8, losa)
    caja(s + 1.4, 4.6, d - 1.7, 5.2, 2.4, .2, ladrillo); caja(s + 2.6, 4.6, d + .6, .2, 2.4, 4.2, ladrillo)
  }
}
// Jardín triangular de la avenida Tacna, visto entre las casas.
const jardin = (puntos, arboles) => (_, arbol) => { for (const [s, d, h] of arboles) arbol(s, d, h, 'bare'); return ({ paño }) => suelo(paño, puntos, .2, 0x8f8c62) }

// Un palo no pisa la calzada: si su sitio cae fuera de la acera o en el mismo
// bordillo, se arrima a la fachada lo justo. Sin acera cerca se queda donde está.
const holgura = .3
const alPie = ({ x, z, giro }, s, d) => {
  const u = Math.cos(giro), v = Math.sin(giro)
  const libre = (e) => [[0, 0], [holgura, 0], [-holgura, 0], [0, holgura], [0, -holgura]].every(([a, b]) => {
    const [p, q] = seguirTrazado(x + s * u - e * v, z + s * v + e * u)
    return enAcera(p + a, q + b)
  })
  for (let k = 0; k <= 1; k += .05) for (const e of [d - Math.sign(d) * k, d + Math.sign(d) * k]) if (libre(e)) return e
  return d
}

export function conjuntosBorde(conjunto) {
  for (const [a, b, arboles, postes, faroles] of frentes) {
    const { x, z, giro } = frente(a, b)
    conjunto(x, z, giro, (_, arbol) => {
      const pie = (s, d) => alPie({ x, z, giro }, s, d)
      for (const [s, d, h, forma] of arboles) arbol(s, pie(s, d), h, forma)
      return (g) => { for (const [s, d, h, m] of postes) poste(g, s, pie(s, d), h, m ? madera : hormigon); for (const [s, d, color] of faroles) farol(g, s, pie(s, d), color) }
    })
  }
  conjunto(306.56, 639.49, .2898, cancha)
  conjunto(398.11, 279.8, .2661, redonda)
  // Plazuela de los arriates redondos, continuación de la de enfrente.
  conjunto(400.76, 315.74, .2527, explanada(38.6, 13.8, [[30.4, 4.2, 2.7, 0], [21.6, 5, 2.6, 5], [13, 4.2, 2.7, 0], [6.6, 5, 2.6, 5.2]]))
  conjunto(400.76, 315.74, .2527, (_, arbol) => { arbol(30.6, .6, 5.6, 'bare'); arbol(7.4, .6, 5.8, 'bare'); return (g) => { for (const s of [34.6, 26, 17.4, 8.8]) farolGlobo(g, s, 1.6, 4.3); poste(g, 35.8, .5, 8.4) } })
  // La avenida sigue con su mediana, cortada en cada transversal.
  for (const [s, largo] of [[-22, 35], [33, 50], [98, 72], [184, 40]]) conjunto(421.3 + s * .9682, 305.1 + s * .2502, .2529, mediana(largo))
  conjunto(395.08, 799.14, .2742, jardin([[1, -.6], [29, -.6], [30, -4], [9, -26], [7.4, -25.6]], [[8, -6, 5], [18, -5, 5.6], [10, -16, 5]]))
  conjunto(427.26, 681.32, 0, jardin([[1, -.6], [5.6, -15], [8, -15.4], [36, 26], [-11, 59], [-14, 57]], [[4, 6, 5.4], [10, 22, 5], [-4, 34, 5.6], [18, 24, 5]]))
}

// Coches parados junto al bordillo, con la numeración de grupo que sigue a la de mobiliario.js.
export function aparcadosBorde(aparcado, n) {
  for (const [a, b, s, d, tipo, color] of [
    [[438.63, 325.52], [400.76, 315.74], 12, 4.6, 'wagon', 0xe9e8e2],
    [[498.96, 341.11], [448.89, 328.18], 14, 3.6, 'wagon', 0xeceae2],
    [[498.96, 341.11], [448.89, 328.18], 30, 3.6, 'sedan', 0xe6e5df],
    [[386.07, 370.97], [376.01, 413.7], 24, 3, 'sedan', 0x4a5a6c],
    [[256.42, 876.69], [288.48, 885.14], 19.4, 3, 'sedan', 0xa8323a],
    [[395.61, 526.2], [446.57, 539.38], 28.6, 3.2, 'wagon', 0xa8323a],
    [[459.86, 939.84], [361.28, 915.2], 84, 1.6, 'wagon', 0xe9e8e2],
    [[459.86, 939.84], [361.28, 915.2], 68.4, 1.6, 'sedan', 0x3c5a4a],
    [[223.53, 993.42], [185.41, 1122.29], 45, 1.2, 'wagon', 0xe6e5df],
  ]) {
    const { x, z, giro } = frente(a, b)
    aparcado(x + s * Math.cos(giro) - d * Math.sin(giro), z + s * Math.sin(giro) + d * Math.cos(giro), -giro, tipo, color, 0x4c6f9e, n++)
  }
}
