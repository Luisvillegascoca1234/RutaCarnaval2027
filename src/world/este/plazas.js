// Plazas, medianas y parques de la zona este que en el mapa son manchas verdes.
// Las formas salen del satélite, corrido 5 m al norte para casar con las líneas
// del juego, y las posiciones de torres, faroles, árboles y bordillos, de cruzar
// panorámicas de julio y agosto de 2015. s y d son metros en los ejes de cada
// conjunto: s sigue la calle y d baja hacia el sur.
import { ShapeUtils, Vector2 } from 'three'
import { plataformaTerminal } from './isletas'
import { CARTEL, CHAPA, HIERRO } from '../materia'
import { arco, lienzo, murete } from './piezas'
import { mezclaDe } from '../jardineria'

const granate = 0xb5665a, claro = 0xe2dccf, blanco = 0xeceae2, cemento = 0xb7b1a5
const mezcla = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t)
// Polígono convexo mirando arriba, sea cual sea el sentido en que se den los puntos.
export const suelo = (paño, p, y, color) => {
  const giro = p.reduce((q, [s, d], i) => { const [u, v] = p[(i + 1) % p.length]; return q + s * v - u * d }, 0)
  const o = (giro < 0 ? p : [...p].reverse()).map(([s, d, h = y]) => [s, h, d])
  for (let i = 1; i < o.length - 1; i += 2) paño(o[0], o[i], o[i + 1], o[i + 2] ?? o[i + 1], color)
}
// Franja entre dos líneas con el mismo número de puntos.
const cinta = (paño, a, b, y, color) => a.slice(1).forEach((p, i) => suelo(paño, [a[i], p, b[i + 1], b[i]], y, color))
const cercar = (paño, p, y0, y1, color) => p.forEach((a, i) => { const b = p[(i + 1) % p.length]; lienzo(paño, a, b, y0, y1, color); lienzo(paño, b, a, y0, y1, color) })
export const losas = (paño, [a, b, c, e], n, m, y, tonos) => {
  const p = (i, j) => mezcla(mezcla(a, b, i / n), mezcla(e, c, i / n), j / m)
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) suelo(paño, [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], y, tonos[(i + j) % tonos.length])
}
// Reja baja: barra corrida y varillas, o aspas si `aspa`.
export const reja = (g, puntos, y0, y1, color, paso = .5, aspa = 0) => puntos.slice(1).forEach((q, i) => {
  const p = puntos[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / paso)), k = .035 / l
  g.viga([p[0], y1, p[1]], [q[0], y1, q[1]], .045, color)
  for (let j = 0; j < n; j++) for (const [t, u] of aspa ? [[j, j + 1], [j + 1, j]] : [[j + .5, j + .5]]) {
    const a = mezcla(p, q, t / n), b = mezcla(p, q, u / n), c = mezcla(p, q, t / n + k), e = mezcla(p, q, u / n + k)
    g.paño([a[0], y0, a[1]], [c[0], y0, c[1]], [e[0], y1, e[1]], [b[0], y1, b[1]], color)
    g.paño([c[0], y0, c[1]], [a[0], y0, a[1]], [b[0], y1, b[1]], [e[0], y1, e[1]], color)
  }
})
// Arriate: murete alrededor, relleno y, si se pide, reja encima.
export const arriate = (g, fuera, dentro, { h = .5, muro = granate, junta = muro, relleno = 0x74904f, barra, y1 = h + .45, paso, aspa, llagas, siembra } = {}) => {
  const c = [...fuera, ...[...dentro].reverse()].filter((p, i, q) => p.join() !== q.at(i - 1).join()), v = [...c, c[0]]
  murete(g.paño, v, h, .2, muro, junta)
  // Si el muro crece hacia dentro, el lecho empieza en su cara interior.
  const giro = c.reduce((q, [s, d], i) => { const [u, v] = c[(i + 1) % c.length]; return q + s * v - u * d }, 0), l = Math.hypot(fuera.at(-1)[0] - fuera[0][0], fuera.at(-1)[1] - fuera[0][1])
  g.verde.lecho(fuera.map(([s, d]) => [s, h - .045, d]), dentro.map(([s, d]) => [s, h - .045, d]), { ...mezclaDe(relleno), margen: giro > 0 ? .2 : 0, maleza: l % 3 * .02, ...siembra })
  if (barra) reja(g, v, h, y1, barra, paso, aspa)
  // Llagas blancas del murete, a cada metro y por las dos caras.
  if (llagas) v.slice(1).forEach((q, i) => {
    const p = v[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]
    for (let j = 0; j < Math.floor(l / 1.05); j++) for (const [e, w] of [[.215, 1], [-.015, -1]]) {
      const [a, b] = [-.035, .035].map((x) => { const m = mezcla(p, q, ((j + .5) * 1.05 + x * w) / l); return [m[0] + k[0] * e, m[1] + k[1] * e] })
      g.paño([a[0], .1, a[1]], [b[0], .1, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], llagas)
    }
  })
}
// Arbustos sueltos de un arriate: recortados, menos uno de cada tres que crece a su aire.
const matas = (verde, lista, y, especie = 'ligustro') => lista.forEach(([s, d, r], i) => i % 3 === 1 ? verde.vaso(s, y, d, r * 2) : verde.recortado(s, y - r * .12, d, [r, r * (1.6 + i % 2 * .25), r], { especie, forma: 2.5 + i % 2 * .5, giro: i }))
export const farolGlobo = ({ tubo, globo }, s, d, h = 5, color = blanco) => { tubo(s, h / 2, d, .055, h, HIERRO | color); globo(s, h + .2, d, .25, 0xf3f1ea) }
// Farol rojo de copa de la avenida.
const farolCopa = ({ tubo, globo }, s, d) => { tubo(s, 2.1, d, .07, 4.2, HIERRO | 0xa93a35); tubo(s, 4.35, d, .2, .36, 0xe9e6dc); globo(s, 4.6, d, .3, 0xdedbd0, .1) }
const cono = (paño, s, d, r0, r1, y0, y1, color, n = 4, giro = Math.PI / 4) => {
  const p = (i, r, y) => [s + r * Math.cos(giro + i * 2 * Math.PI / n), y, d + r * Math.sin(giro + i * 2 * Math.PI / n)]
  for (let i = 0; i < n; i++) paño(p(i + 1, r0, y0), p(i, r0, y0), p(i, r1, y1), p(i + 1, r1, y1), color)
}

// Mediana de Villarroel entre Raika Bakovic y Brasil: arriates en zigzag, bancos y la
// pila larga con el grifo gigante. Origen en la punta oeste del bordillo sur.
export const centroMediana = [68.3, 214.6, .25]
export const medianaAgua = (banco) => (obstaculo) => {
  for (let s = 36; s < 64; s += 3) for (const d of [-1.2, -5]) obstaculo(s, d, 1.7)
  for (const s of [8, 15.6, 22, 29, 69.4, 77, 83.6, 90.6]) obstaculo(s, -5.4, 1.9)
  return (g) => {
    const { paño, caja, tubo, globo, viga } = g
    // Adoquín rosado con su bordillo.
    const planta = [[0, -.6], [1.2, 0], [98.6, 0], [99.8, -1.2], [99.8, -7.2], [98.6, -8.4], [3.4, -8.4], [.8, -6.4]]
    losas(paño, [[1.2, 0], [98.6, 0], [98.6, -8.4], [3.4, -8.4]], 26, 3, .16, [0xc09c93, 0xb69189])
    suelo(paño, [[0, -.6], [1.2, 0], [3.4, -8.4], [.8, -6.4]], .16, 0xb1a196)
    suelo(paño, [planta[2], planta[3], planta[4], planta[5]], .16, 0xb1a196)
    cercar(paño, planta, 0, .16, 0xa8a199)
    // Cuatro arriates; el segundo estaba levantado por obras.
    for (const [a, b, relleno] of [[5.4, 18.2, 0x7d9150], [19.6, 31.6, 0x927a5e], [67.2, 79.4, 0x7d9150], [81, 93.2, 0x87905a]]) {
      const x = [a, a + 1, a + 4, a + 5.2, b - 5.2, b - 4, b - 1, b]
      const f = [-3.9, -2.8, -2.8, -4.4, -4.4, -2.8, -2.8, -3.9], t = [-6.7, -7.8, -7.8, -7.1, -7.1, -7.8, -7.8, -6.7]
      arriate(g, x.map((s, i) => [s, f[i]]), x.map((s, i) => [s, t[i]]), { h: .62, junta: 0xb1584d, relleno })
      const c = [...x.map((s, i) => [s, f[i]]), ...x.map((s, i) => [s, t[i]]).reverse()]
      c.forEach((p, i) => { const q = c[(i + 1) % c.length]; viga([p[0], .5, p[1]], [q[0], .5, q[1]], .1, 0xd8b9ae) })
      banco(g, (a + b) / 2, -3.7, -1)
      if (relleno === 0x927a5e) for (const [s, d, r] of [[24, -5.6, 1.1], [26.6, -5.2, .8], [22.4, -5, .6]]) globo(s, .5, d, r, 0x8b6f52, r * .5)
    }
    for (const [s, d] of [[13.3, -3.4], [31.9, -3.6], [66.4, -2.9], [94.6, -3.4]]) farolCopa(g, s, d)
    for (const s of [3.4, 97]) { tubo(s, 3.4, -1.6, .06, 6.8, HIERRO | 0xe8e4da); tubo(s, 1.6, -1.6, .075, 3.2, HIERRO | 0xa93a35) }
    // Pila: muro rojo entre pilastras, cascada en gradas y murete ocre al medio.
    const [a, b] = [36, 62.4], S = .3, N = -6.6
    for (const [d, k] of [[S, 1], [N, -1]]) {
      caja((a + b) / 2, .5, d - k * .12, b - a, 1, .24, 0xa63d38)
      caja((a + b) / 2, 1.04, d - k * .16, b - a + .1, .12, .42, 0xd9d3c7)
      for (let i = 0; i <= 14; i++) caja(a + i * (b - a) / 14, .5, d, .13, 1, .1, 0xcfc8ba)
      for (let i = 0; i < 4; i++) caja((a + b) / 2, .84 + i * .08, d - k * (.62 + i * .5), b - a - .4, .16 + i * .16, .46, i % 2 ? 0x57504a : 0x3f3a36)
      // Baranda de tubo.
      for (const y of [1.45, 1.8]) caja((a + b) / 2, y, d - k * .18, b - a, .05, .05, 0xc9c9c4)
      for (let s = a; s <= b + .1; s += 2.4) caja(s, 1.45, d - k * .18, .05, .75, .05, 0xc9c9c4)
    }
    for (let i = 0, n = 12; i < n; i++) { const s = a + .4 + (i + .5) * (b - a - .8) / n; if (i !== 6) caja(s, .9, -3.15, (b - a - .8) / n - .08, 1.55 - i % 3 * .05, .5, i % 2 ? 0xc9b15f : 0xd2bc6e) }
    for (const [s, k] of [[a, -1], [b, 1]]) {
      caja(s, .52, -3.15, .24, 1.04, 6.9, 0xa63d38)
      for (let i = 0; i < 4; i++) caja(s + k * (1.7 - i * .42), .13 + i * .125, -4.5, .84, .25 + i * .25, 3.9, i % 2 ? 0xb2675c : 0xbd7468)
      paño([s + k * .1, 1.04, -2.4], [s + k * 2.2, .2, -2.4], [s + k * 2.2, 0, -2.4], [s + k * .1, 0, -2.4], 0xa63d38)
      paño([s + k * 2.2, .2, -2.4], [s + k * .1, 1.04, -2.4], [s + k * .1, 0, -2.4], [s + k * 2.2, 0, -2.4], 0xa63d38)
    }
    // Grifo de bronce que parece flotar sobre el chorro, con la boca hacia el noroeste.
    const B = 0x85774a, O = 0x665b3a, [s, d] = [49.3, -3.3], u = (t, w = 0) => [s - .8 * t - .6 * w, d - .6 * t + .8 * w]
    const q = (t, y, w) => { const [m, n] = u(t, w); return [m, y, n] }
    tubo(s, 2.9, d, .12, 4.2, 0xded9cb)
    tubo(s, 5.05, d, .25, .22, O); globo(s, 5.4, d, .28, B, .3)
    viga(q(0, 5.45), q(1.05, 5.5), .42, B); tubo(...((t) => [u(t)[0], 5.5, u(t)[1]])(1), .36, .62, B)
    tubo(u(1)[0], 6.05, u(1)[1], .2, .5, O); tubo(u(1)[0], 6.45, u(1)[1], .09, .5, B)
    viga(q(1, 6.7, -.55), q(1, 6.7, .55), .15, B)
    for (const w of [-.58, 0, .58]) globo(u(1, w)[0], 6.7, u(1, w)[1], w ? .16 : .13, w ? B : O)
    viga(q(1.1, 5.45), q(1.75, 5.3), .32, B); tubo(u(1.8)[0], 5.08, u(1.8)[1], .2, .52, O)
  }
}

// Jardín cercado de la puerta poniente de la terminal, con su banco corrido, y la
// plazuela de Aroma con el quiosco de cristal. Hoy hay ahí una nave y puestos que
// no estaban en 2015. Los puntos van en metros del mapa desde el origen.
export const centroJardin = [48, 352, 0]
export const plazuelaAroma = [[-7.2, 24], [.4, 17.1], [15.3, 7.8], [22.3, 15.4], [35.3, 18.5], [46.3, 15.4], [55.1, 30.5], [58.4, 41.2]]
export function jardinTerminal(obstaculo, arbol) {
  arbol(-5.4, 3.4, 6.2, 'copa'); arbol(-4, -.8, 4.4, 'copa'); arbol(9, -5.6, 3.6, 'copa')
  obstaculo(-12.3, 16.6, .3)
  return (g) => {
    const { paño, tubo, caja, verde } = g
    const muro = [[3.7, -5.1], [-.5, -3.6], [-3.5, -2.4], [-5.4, -1.4], [-6.6, .2], [-6.8, 2.4], [-6.2, 4.8], [-4.6, 6.7], [-2, 7.8], [1.5, 7.4], [10.5, 1.4], [19.6, -5.1], [20.4, -7.4], [18.4, -13.4], [16.4, -13.7], [10.2, -9.4]]
    const c = [6, -1.6], meter = (k) => muro.map(([s, d]) => { const l = Math.hypot(s - c[0], d - c[1]); return [s + (c[0] - s) * k / l, d + (c[1] - d) * k / l] })
    // Hormigón de la plataforma del mapa y, encima, las losas entre el jardín, Raika y Aroma.
    const planta = plataformaTerminal.map(([x, z]) => [x - centroJardin[0], z - centroJardin[1]])
    for (const t of ShapeUtils.triangulateShape(planta.map((p) => new Vector2(...p)), [])) suelo(paño, t.map((i) => planta[i]), .14, 0xadb0af)
    for (const [p, tono] of [
      [[[-13.8, -1.5], [-6, -1.6], [-6.8, 2.4], [-14.9, 2.2]], 0xadb0af], [[[-14.9, 2.2], [-6.8, 2.4], [-4.6, 6.7], [-16.8, 8]], 0xa8abaa],
      [[[-16.8, 8], [-4.6, 6.7], [-2.6, 13], [-17.3, 13.5]], 0xadb0af], [[[-17.3, 13.5], [-2.6, 13], [-4.4, 21], [-10, 18.9], [-15.4, 17.4]], 0xa8abaa],
      [[[-4.6, 6.7], [1.5, 7.4], [1, 17.6], [-4.4, 21], [-2.6, 13]], 0xb0b3b2], [[[1.5, 7.4], [10.5, 1.4], [15.2, 8.9], [1, 17.6]], 0xaaadac], [[[10.5, 1.4], [19.6, -5.1], [22, 2], [15.2, 8.9]], 0xb0b3b2],
    ]) suelo(paño, p, .15, tono)
    for (const [p, q] of [[[-13.8, -1.5], [-14.9, 2.2]], [[-14.9, 2.2], [-16.8, 8]], [[-16.8, 8], [-17.3, 13.5]], [[-17.3, 13.5], [-15.4, 17.4]], [[-15.4, 17.4], [-10, 18.9]], [[-10, 18.9], [-4.4, 21]]]) { lienzo(paño, p, q, 0, .15, 0xa5a29b); lienzo(paño, q, p, 0, .15, 0xa5a29b) }
    // Banco corrido, césped seco y verja crema de barrotes.
    const ext = [...muro, muro[0]], dentro = meter(.62), cierre = [...dentro, dentro[0]]
    ext.slice(1).forEach((q, i) => { lienzo(paño, ext[i], q, 0, .5, 0xb3a69c); lienzo(paño, q, ext[i], 0, .5, 0xb3a69c) })
    cinta(paño, ext, cierre, .5, 0xc4b8ae)
    verde.parche(dentro.map(([s, d]) => [s, .47, d]), { desgaste: .4, seco: .75, maleza: .05, troncos: [[-5.4, 3.4, 1.3], [-4, -.8, 1.2], [9, -5.6, 1.1]] })
    reja(g, cierre, .5, 1.35, 0xe6dfc0, .24)
    matas(verde, [[-1.6, 5.6, .7], [-2.8, 5.2, .55], [2.6, 5.2, .5], [12, -2.6, .55], [15.6, -9.4, .6], [6.4, -4.8, .5]], .46)
    // Farola doble de hormigón y faroles rojos de globo.
    tubo(-1.2, 4.9, 2.3, .13, 9.8, 0xb9b5aa); caja(-1.2, 9.8, 2.3, 2.6, .1, .12, 0xa9a69c, .5)
    for (const k of [-1, 1]) caja(-1.2 + k * 1.25, 9.75, 2.3 + k * -.68, .7, .16, .3, 0xd8d6cc, .5)
    farolGlobo(g, -13.6, 3.9, 5.6, 0xb23a34); farolGlobo(g, -11, 17.4, 6.5, 0xb23a34)
    // Reloj de la acera: columna verde de cantos redondos.
    const V = 0x86bb3c, giro = -.45
    tubo(-12.3, 1.2, 16.6, .07, 2.4, V)
    caja(-12.3, 3.6, 16.6, 1.02, 2.3, .2, V, giro)
    for (const y of [2.5, 4.7]) for (let i = 0; i < 3; i++) caja(-12.3, y + (y > 3 ? 1 : -1) * (.1 + i * .12), 16.6, .92 - i * .24, .14, .2, V, giro)
    caja(-12.3, 3.35, 16.6, .84, 1.35, .24, CARTEL | 0x2d3f73, giro); caja(-12.3, 4.52, 16.6, .74, .74, .24, CARTEL | 0xf2f1ea, giro)
    // Valla de anuncios de cara a la calzada.
    tubo(-14.4, 1.2, 11.3, .06, 2.4, HIERRO | 0x4b4d4f); caja(-14.4, 3.4, 11.3, 1.6, 2.4, .2, CARTEL | 0xe4e1d6, 1.1); caja(-14.4, 3.4, 11.3, 1.68, 2.48, .16, HIERRO | 0x3b3d40, 1.1)
    // Plazuela: losas y macetones junto al bordillo.
    const isla = plazuelaAroma
    for (const [p, tono] of [[[0, 1, 2], 0xb5b8b7], [[0, 2, 3], 0xadb0af], [[0, 3, 4], 0xb5b8b7], [[0, 4, 7], 0xadb0af], [[4, 5, 6, 7], 0xb5b8b7]]) suelo(paño, p.map((i) => isla[i]), .172, tono)
    for (const [s, d] of [[4.6, 17.2], [9.2, 14.4], [13.8, 11.5], [18.2, 13.8]]) { tubo(s, .4, d, .34, .5, 0xc8c1b3); verde.bola(s, .92, d, .42, .38) }
    // Quiosco de cristal turquesa con faja blanca.
    const o = [11.7, 20.2], e = [14.4, 13], f = [17.4, 14.1], h = [14.7, 21.3], cara = [[o, e], [e, f], [f, h], [h, o]]
    for (const [p, q] of cara) {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / 1.25), k = (t, sale) => { const m = mezcla(p, q, t); return [m[0] - (q[1] - p[1]) / l * sale, m[1] + (q[0] - p[0]) / l * sale] }
      for (const [x, y0, y1, color, sale] of [[0, .16, 3.1, 0x2c8fa3, 0], [0, .16, .95, 0x1f6d80, .03], [0, 3, 3.75, blanco, .3]]) { lienzo(paño, k(x, sale), k(1, sale), y0, y1, color); lienzo(paño, k(1, sale), k(x, sale), y0, y1, color) }
      for (let i = 0; i <= n; i++) { const [s, d] = k(i / n, .02); caja(s, 1.6, d, .09, 2.9, .09, 0xdfe6e6) }
    }
    suelo(paño, [o, e, f, h].map(([s, d]) => [14.55 + (s - 14.55) * 1.12, 17.15 + (d - 17.15) * 1.08]), 3.75, 0xd5d6d2)
  }
}
export function rotulosJardin(escribir) {
  // Leídos en las panorámicas de Raika: el quiosco y el reloj.
  const [o, e] = [[11.7, 20.2], [14.4, 13]], l = 7.69
  for (const t of [.27, .75]) escribir('punto', 1.7, .5, 0x2b6fb0, (u, v) => { const m = mezcla(o, e, t - u / l); return [m[0] - .33 * .936, 3.38 + v, m[1] - .33 * .351] })
  for (const k of [-1, 1]) escribir('VIVA', .66, .26, 0xf4f4ec, (u, v) => [-12.3 - k * .13 * .435 + k * u * .9, 2.5 + v, 16.6 + k * .13 * .9 + k * u * .435])
}

// Explanada norte de la terminal: arriates de hierba seca con verja crema, el quiosco azul
// de chapa con su toldo, el blanco y verde de Raika, una valla en blanco y el alumbrado.
export const centroExplanada = [104, 245, 0]
// Contorno del mapa: su baldosa pequeña queda bajo las losas de hormigón de las fotos.
export const contornoExplanada = [[153.63, 269.32], [157.32, 255.98], [153.34, 247.76], [65.97, 224.78], [62.28, 225.91], [60.01, 228.18], [55.19, 244.64], [73.91, 249.17], [100.58, 250.31], [124.97, 256.55], [127.24, 254.85], [134.9, 259.67], [140.58, 266.48]].map(([x, z]) => [x - centroExplanada[0], z - centroExplanada[1]])
export const explanadaTerminal = (obstaculo) => {
  const globos = [[-31.6, -9.7], [-15.8, -4], [-4, -4.7], [15, 2], [29.4, 7.3], [50, 12.8]], dobles = [[-32.8, -.4], [-10.3, -3.8], [21.1, 4.2], [41.1, 18.6]]
  for (const [s, d] of [...globos, ...dobles]) obstaculo(s, d, .3)
  for (const [s, d, r] of [[40, 13.8, 1.7], [43.4, 14.4, 1.3], [-34.5, -12.5, 1.3], [-34.6, .8, 3.4], [31, 17, 3], [36.4, 19.6, 4], [42, 20.6, 4], [-18.4, -1.4, 1.2], [-20.6, .8, 1.2], [-22.8, 3, 1.2], [-25, 5.2, 1.2]]) obstaculo(s, d, r)
  return (g) => {
    const { caja, tubo, paño, verde } = g, crema = 0xe3dcc0, seco = 0x9a9160
    for (const t of ShapeUtils.triangulateShape(contornoExplanada.map((p) => new Vector2(...p)), [])) suelo(paño, t.map((i) => contornoExplanada[i]), .137, 0xaaa49d)
    arriate(g, [[27, 13], [35, 14.6], [45, 17]], [[29.5, 21], [36, 24], [43.5, 26]], { h: .28, muro: 0xa9a498, relleno: seco, barra: crema, y1: 1.15, paso: .26 })
    arriate(g, [[-38, -3.5], [-34, -3], [-29.5, -2]], [[-37.5, 3.6], [-36, 4.4], [-34.5, 5]], { h: .24, muro: 0xa9a498, relleno: 0x917f60 })
    arriate(g, [[-27.5, 6.5], [-22, 1.2], [-17, -4]], [[-26.5, 7.3], [-20.6, 2.8], [-15.6, 0]], { h: .28, muro: 0xa9a498, relleno: seco, barra: crema, y1: 1.15, paso: .26 })
    matas(verde, [[31, 16.6, .5], [38, 18.6, .6], [41.6, 21.6, .5], [-18.4, -1.4, .55], [-21.6, 1.6, .5], [-24.4, 4.6, .5]], .22, 'tola')
    // Quiosco de chapa azul con el toldo hacia Brasil y la mercadería debajo.
    const giro = -.243, azul = CHAPA | 0x1f5fb0
    caja(40, 1.55, 13.8, 2.1, 2.9, 1.9, azul, giro); caja(40, 3.05, 13.8, 2.3, .1, 2.1, CHAPA | 0x2a6cc0, giro)
    for (let i = -5; i <= 5; i++) caja(40 + i * .19 * .97 + .97 * .24, 1.55, 13.8 + i * .19 * .24 - .97 * .97, .05, 2.86, .04, CHAPA | 0x174e95, giro)
    caja(43, 2.12, 14.5, 3.9, .22, 2.4, CHAPA | 0x2f74c4, giro)
    for (const [s, d] of [[45, 13.8], [44.4, 16]]) tubo(s, 1.05, d, .03, 2.1, 0x8d8f8c)
    caja(43.4, .55, 14.6, 2.6, .8, 1, 0x8d6f58, giro)
    for (const [i, c] of [0xc8553d, 0xe0b04a, 0x4f8a5a].entries()) caja(42.6 + i * .8, 1.05, 14.4 + i * .19, .6, .2, .7, c, giro)
    // Quiosco blanco y verde.
    caja(-34.5, 1.35, -12.5, 2.2, 2.4, 1.7, CHAPA | 0xe9ebe4, giro); caja(-34.5, .75, -12.5, 2.24, 1.1, 1.74, CHAPA | 0x7fae4e, giro); caja(-34.5, 2.62, -12.5, 2.6, .12, 2.1, 0xd4d7d2, giro)
    // Valla sin leyenda sobre el arriate del oeste.
    for (const k of [-1.7, 1.7]) tubo(-19.5 + k * .97, 1.7, 1.4 + k * .24, .07, 3.4, HIERRO | 0x55585a)
    caja(-19.5, 4.4, 1.4, 5, 2.4, .16, CARTEL | 0x2c3c63, giro); caja(-19.5, 4.4, 1.4, 5.14, 2.54, .1, CHAPA | 0x8d9092, giro)
    for (const [s, d] of globos) farolGlobo(g, s, d, 5.4, 0xb23a34)
    for (const [s, d] of dobles) {
      tubo(s, 4.9, d, .1, 9.8, HIERRO | 0xa9a9a3)
      for (const k of [-1, 1]) { g.viga([s, 9.6, d], [s + k * 1.1, 10, d + k * .3], .05, 0xa9a9a3); caja(s + k * 1.35, 10.02, d + k * .36, .7, .14, .3, 0xd8d6cc, giro) }
    }
  }
}

// Plaza de las terrazas, al norte de Villarroel. Puntos en metros del mapa desde el
// origen; niveles: explanada 0, primera terraza .75 y terraza alta 1.2.
export const centroTerrazas = [250, 215, 0]
export const plazaTerrazas = (banco) => (_, arbol) => {
  for (const [s, d, h] of [[-1.4, 17.1, 7], [8.9, 20.4, 6.4], [-2.3, -10.6, 5.6], [15.3, -1.6, 5.4], [12.6, 5.9, 5], [6.4, -4.4, 5.2], [-9.4, 5.4, 4.6], [-11, 10.2, 4.2], [-5, -14, 5]]) arbol(s, d, h, 'bare')
  arbol(-8.3, -25.6, 7.4, 'copa')
  return (g) => {
    const { paño, caja, tubo, verde: jardin } = g, verde = 0x5f8f86, ocre = 0xd0ae62, pilar = 0xb56a62, oro = 0xc09a3e
    const pasto = 0x6d8a4c, tonos = { muro: verde, junta: ocre, barra: oro, paso: .34, relleno: pasto }
    // Explanada hasta el bordillo de Villarroel y patio de tierra del oeste.
    losas(paño, [[-24.3, 21.1], [18.6, 32.6], [17.2, 37.8], [-25.6, 26.2]], 14, 2, .15, [0xb4aaa4])
    suelo(paño, [[-10.4, -31.1], [-4.4, -29.5], [-4.6, -25.6], [-16.8, 18.1], [-23.6, 16.4]], .15, 0xa28c6c)
    // Muro de ladrillo con remate en picos y portón rojo.
    const w = [[-4.6, -25.6], [-17.3, 17.6]], L = Math.hypot(12.7, 43.2), n = 13
    for (let i = 0; i < n; i++) {
      const p = mezcla(...w, i / n), q = mezcla(...w, (i + 1) / n), m = mezcla(p, q, .5)
      for (const [a, b] of [[p, q], [q, p]]) { lienzo(paño, a, b, 0, 1.95, i % 2 ? 0xb58570 : 0xad7c67); paño([a[0], 1.95, a[1]], [b[0], 1.95, b[1]], [m[0], 2.5, m[1]], [m[0], 2.5, m[1]], 0xb07f6a) }
      caja(p[0], 1.2, p[1], .34, 2.4, .34, 0xb9a48f)
    }
    caja(-17.5, 1.45, 17.9, .5, 2.9, .5, 0xb3ada0)
    for (const [p, q] of [[[-23.1, 16.2], [-17.7, 17.7]], [[-17.7, 17.7], [-23.1, 16.2]]]) lienzo(paño, p, q, .1, 2.2, 0x8f3b35)
    for (let i = 0; i < 18; i++) { const [s, d] = mezcla([-23, 16.25], [-17.8, 17.65], i / 17); caja(s, 2.35, d, .05, .5, .05, 0x8f3b35) }
    // Arriate largo al pie del muro.
    arriate(g, [[-2.9, -21], [-6.7, -7], [-10.6, 7.4], [-13.3, 16.6]], [[-4.9, -21.6], [-8.9, -7.6], [-12.9, 6.8], [-15.6, 16]], { ...tonos, h: .3, muro: 0xb9b2a4, junta: 0xb9b2a4, y1: .95 })
    // Terrazas y escalinatas.
    const T1 = [[2, 12.7], [7.9, 13.5], [9.6, 10], [10.4, 5.9], [5, 4.4], [1.6, 3.4], [.2, 5.2], [3.1, 8.2]], T2 = [[5.4, 2.6], [11, 4.2], [12.6, -.8], [17.4, -9.4], [15.4, -14], [10.6, -15.2], [6.6, -12.4], [5.4, -5]]
    for (const [T, y] of [[T1, .75], [T2, 1.2]]) { cercar(paño, T, 0, y, y > 1 ? ocre : verde); T.forEach((p, i) => suelo(paño, [T.reduce((q, r) => [q[0] + r[0] / T.length, q[1] + r[1] / T.length], [0, 0]), p, T[(i + 1) % T.length]], y, i % 2 ? 0xd0c9bb : 0xc8c1b3)) }
    for (let i = 0; i < 5; i++) {
      const y = .75 - i * .15, a = [[2 - i * .34, 12.7 + i * .42], [1.4 - i * .1, 13.2 + i * .75], [7.4 + i * .1, 14.9 + i * .75], [7.9 + i * .42, 13.5 + i * .62]]
      if (i) { suelo(paño, a, y, 0xdcd6ca); cercar(paño, a, y - .15, y, 0xb5aea2) }
    }
    for (let i = 1; i < 4; i++) { const p = [[5.3 - i * .2, 3 + i * .55], [10.9 - i * .2, 4.6 + i * .55], [11, 4.2], [5.4, 2.6]]; suelo(paño, p, 1.2 - i * .15, 0xdcd6ca); cercar(paño, p, .75, 1.2 - i * .15, 0xb5aea2) }
    for (let i = 1; i < 4; i++) { const p = [[.2 - i * .4, 5.2 + i * .1], [3.1 - i * .4, 8.2 + i * .1], [3.1, 8.2], [.2, 5.2]]; suelo(paño, p, .75 - i * .19, 0xdcd6ca); cercar(paño, p, 0, .75 - i * .19, 0xb5aea2) }
    // Rampas de la terraza alta a las aceras del norte y del este.
    suelo(paño, [[6.6, -12.4, 1.2], [5.9, -9, 1.2], [1.8, -10.4, .15], [2.6, -14, .15]], 0, 0xc3bcae); suelo(paño, [[17.4, -9.4, 1.2], [16.8, -12, 1.2], [22.4, -12, .15], [21.4, -9, .15]], 0, 0xc3bcae)
    // Arriates altos que cierran las terrazas.
    const alto = { ...tonos, h: 1.55, y1: 2.05 }
    arriate(g, [[5.6, -20.6], [10.6, -19.2], [16.6, -17.4], [22.3, -15.9]], [[6.3, -13], [10.6, -15.4], [15.3, -14.2], [20.4, -13.9]], alto)
    arriate(g, [[4.8, -11.2], [2.9, -8.9], [.5, -3.7], [.8, 2]], [[6.6, -8.5], [5.9, -5.5], [5.2, -2.9], [5.2, 2]], alto)
    arriate(g, [[18.3, -7.8], [19, -5], [18.3, -.3], [17.2, 3.3]], [[15.4, -6], [14.9, -3.3], [12.7, -.5], [11.8, 4]], alto)
    arriate(g, [[-1.6, -.8], [-6, 1.2]], [[-1, 3.2], [-6.2, 3.8]], { ...tonos, h: .5, y1: .95 })
    arriate(g, [[-2.3, -14], [-3.4, -8]], [[1.4, -15.3], [-.1, -7.2]], { ...tonos, h: .4, y1: .85 })
    // Jardineras macizas junto a las escaleras.
    for (const [p, q, a] of [[[.2, 14.4], [2.4, 12.5], .75], [[8.4, 13.6], [10.2, 16.6], .75], [[.6, 7.6], [2.9, 10.6], .75]]) {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), v = [-(q[1] - p[1]) / l * a / 2, (q[0] - p[0]) / l * a / 2], b = [p, q].map(([s, d]) => [s + v[0], d + v[1]]), c = [p, q].map(([s, d]) => [s - v[0], d - v[1]])
      murete(paño, [...b, ...c.reverse(), b[0]], 1.15, .14, verde, ocre); jardin.parche([...b, ...c].map(([s, d]) => [s, 1.05, d]), { desgaste: .6, seco: .6, densidad: 6 })
    }
    // Círculo alto con su farola doble.
    const aro = arco(13.6, -10.2, 2.7, 0, Math.PI * 2, 14)
    cercar(paño, aro.slice(1), 1.2, 1.6, ocre); jardin.parche(aro.slice(1).map(([s, d]) => [s, 1.58, d]), { ...mezclaDe(pasto), hunde: 0 })
    tubo(11.4, 6.4, -9.6, .11, 10.4, 0xb9b5aa); caja(11.4, 11.6, -9.6, 2.6, .1, .12, 0xa9a69c); for (const k of [-1, 1]) caja(11.4 + k * 1.3, 11.55, -9.6, .7, .16, .3, 0xd8d6cc)
    tubo(4.3, 5, -.7, .05, 7.6, 0xd6d4cc)
    // Plazoletas ochavadas: murete por tramos entre pilares y jardinera central.
    for (const [s, d, r, a, b] of [[-2.7, 9, 5.5, -.05, 3.7], [13.9, 14, 5.2, -.5, 3.1]]) {
      suelo(paño, arco(s, d, r, 0, Math.PI * 2, 8).slice(1), .17, 0xd3ccbe)
      const p = arco(s, d, r, a * 1, b, 6)
      p.slice(1).forEach((q, i) => {
        murete(paño, [p[i], q], .62, .24, i % 2 ? verde : ocre)
        const [x, z] = p[i]; caja(x, .42, z, .3, .84, .3, pilar)
      })
      caja(...((q) => [q[0], .42, q[1]])(p.at(-1)), .3, .84, .3, pilar)
      const j = arco(s, d, 1.95, Math.PI / 8, Math.PI * 2 + Math.PI / 8, 8)
      murete(paño, j, .72, .16, verde, ocre); jardin.parche(j.slice(1).map(([s, d]) => [s, .66, d]), mezclaDe(0x7f8a55))
      reja(g, j, .72, 1.12, oro, .4)
      jardin.recortado(s, .64, d, [.5, 1.9, .5], { forma: 2.5 })
    }
    jardin.recortado(-7, .16, 4.6, [1.1, 1.8, 1], { forma: 2.4, especie: 'ligustro' })
    matas(jardin, [[9, -17, .6], [14, -15.8, .7], [18.6, -15.4, .6], [3.4, -7.4, .7], [2.8, -2, .8], [4, .6, .6], [16.6, -5.6, .7], [16.4, -1.4, .8], [14.6, 1.6, .6]], 1.48)
    for (const [s, d, k] of [[8, -.4, 1], [11.6, -4.6, 1]]) banco({ ...g, caja: (x, y, z, ...r) => caja(x, y + 1.05, z, ...r) }, s, d, k)
  }
}

// Plaza del reloj: s desde la 6 de la avenida hacia el este, d hacia el sur.
export const centroReloj = [244.13, 750.49, .2388]
export const plazaReloj = (banco) => (obstaculo, arbol) => {
  for (const [s, d, h] of [[15.2, 2.5, 4.6], [32.9, 2.6, 4.8], [27.3, 18, 4], [33.2, 17.6, 3.4], [39.2, 17, 3], [31.8, 12.7, 6.2]]) arbol(s, d, h, 'bare')
  obstaculo(7.6, 9.5, 2.6); obstaculo(34.9, 9.8, 2.1)
  for (const [s, d] of [[20.6, 5.9], [24, 6.2], [29, 6.2], [33, 6], [37.6, 7.6], [20.6, 14.2], [24, 14], [29, 13.4], [33.6, 14.4], [37.6, 13]]) obstaculo(s, d, 1.1)
  return (g) => {
    const { paño, caja, tubo, globo, viga, verde } = g, junta = 0xe0d8cc
    losas(paño, [[1.6, .5], [42.4, .5], [42.4, 18.6], [3.6, 18.6]], 13, 6, .15, [0xb7b9b6, 0xafb1ae, 0xb3b5b2])
    suelo(paño, [[1.6, .5], [3.6, 18.6], [.6, 16.6], [-.6, 12], [-.4, 3]], .15, 0xafb1ae)
    const borde = [[-.4, 3], [1.6, .5], [42.4, .5], [42.4, 18.6], [3.6, 18.6], [.6, 16.6], [-.6, 12]]
    cercar(paño, borde, 0, .15, 0xa5a29b)
    // Podio de tres gradas con las esquinas redondeadas.
    const [a, b, c, e] = [2.2, 13.4, 3.9, 15.8], grada = (i) => {
      const r = 3 - i * .4, x = i * .62, q = (s, d, t) => arco(s, d, r, t, t + Math.PI / 2, 4)
      return [...q(b - x - r, e - x - r, 0), ...q(a + x + r, e - x - r, Math.PI / 2), ...q(a + x + r, c + x + r, Math.PI), ...q(b - x - r, c + x + r, -Math.PI / 2)]
    }
    for (let i = 0; i < 3; i++) {
      const p = grada(i), q = grada(i + 1), v = [...p, p[0]], y = .15 + i * .23
      v.slice(1).forEach((k, j) => { lienzo(paño, v[j], k, y, y + .23, i % 2 ? 0xe6e0d5 : granate); lienzo(paño, k, v[j], y, y + .23, i % 2 ? 0xe6e0d5 : granate) })
      cinta(paño, v, [...q, q[0]], y + .23, i % 2 ? 0xc48b80 : 0xe4ded3)
    }
    suelo(paño, grada(3), .85, 0x95645d)
    for (const [s0, s1, d0, d1] of [[4.2, 11.4, 9.75, 9.95], [7.7, 7.9, 5.9, 13.8]]) suelo(paño, [[s0, d0], [s1, d0], [s1, d1], [s0, d1]], .865, 0xd9d0c4)
    // Torre: cuerpo con arcos acristalados, fuste en talud, relojes y chapitel.
    const S = 7.6, D = 9.5, crema = 0xe9e2cf, sombra = 0xcfc6b0
    caja(S, 1.02, D, 3.6, .36, 3.6, 0x26262a); caja(S, 2.85, D, 3.3, 3.4, 3.3, crema)
    for (const j of [-1, 1]) for (const k of [-1, 1]) { caja(S + j * 1.5, 2.8, D + k * 1.5, .56, 3.3, .56, 0xf0ead9); globo(S + j * 1.4, 5.25, D + k * 1.4, .24, crema, .3) }
    caja(S, 4.62, D, 3.9, .24, 3.9, 0xf2ecdc); caja(S, 4.86, D, 3.5, .3, 3.5, sombra)
    const lado = (k, u, y, sale) => [[S + u, y, D + sale], [S + sale, y, D - u], [S - u, y, D - sale], [S - sale, y, D + u]][k]
    for (let k = 0; k < 4; k++) {
      const p = (u, y, z = 1.67) => lado(k, u, y, z), n = 6, t = (i, r) => [r * Math.cos(Math.PI * i / n), 2.75 + r * Math.sin(Math.PI * i / n)]
      for (const [r, z, col] of [[.98, 1.665, 0xf4efe0], [.78, 1.68, 0x20262a]]) {
        paño(p(-r, 1.2, z), p(r, 1.2, z), p(r, 2.75, z), p(-r, 2.75, z), col)
        for (let i = 0; i < n; i += 2) paño(p(0, 2.75, z), p(...t(i, r), z), p(...t(i + 1, r), z), p(...t(i + 2, r), z), col)
      }
      for (const u of [-.52, -.26, 0, .26, .52]) paño(p(u - .02, 1.2, 1.7), p(u + .02, 1.2, 1.7), p(u + .02, 2.75, 1.7), p(u - .02, 2.75, 1.7), 0x9aa3a4)
      for (const y of [1.6, 2, 2.4, 2.75]) paño(p(-.78, y - .02, 1.7), p(.78, y - .02, 1.7), p(.78, y + .02, 1.7), p(-.78, y + .02, 1.7), 0x9aa3a4)
      // Fuste con las hiladas marcadas.
      const m = (y) => 1.32 - (y - 5) * .045
      for (let i = 0; i < 9; i++) { const y = 5 + i * .38, z = y + .34; paño(p(-m(y), y, m(y)), p(m(y), y, m(y)), p(m(z), z, m(z)), p(-m(z), z, m(z)), crema); paño(p(-m(z), z, m(z)), p(m(z), z, m(z)), p(m(z), z + .04, m(z)), p(-m(z), z + .04, m(z)), 0xb7ad97) }
      // Esfera, números y agujas.
      const esfera = (r, z, col) => { for (let i = 0; i < 12; i += 2) { const q = (j) => p(r * Math.cos(Math.PI * j / 6), 9.12 + r * Math.sin(Math.PI * j / 6), z); paño(p(0, 9.12, z), q(i), q(i + 1), q(i + 2), col) } }
      paño(p(-1.17, 8.42, 1.17), p(1.17, 8.42, 1.17), p(1.17, 9.85, 1.17), p(-1.17, 9.85, 1.17), crema)
      esfera(.68, 1.18, 0x2b2b2d); esfera(.6, 1.19, 0xf3f1e8)
      for (let i = 0; i < 12; i++) { const q = Math.PI * i / 6, u = .5 * Math.cos(q), v = 9.12 + .5 * Math.sin(q); paño(p(u - .035, v - .05, 1.2), p(u + .035, v - .05, 1.2), p(u + .035, v + .05, 1.2), p(u - .035, v + .05, 1.2), 0x2b2b2d) }
      paño(p(-.03, 9.1, 1.205), p(.03, 9.1, 1.205), p(.03, 9.52, 1.205), p(-.03, 9.52, 1.205), 0x2b2b2d); paño(p(-.02, 9.14, 1.205), p(-.02, 9.08, 1.205), p(.3, 8.9, 1.205), p(.3, 8.96, 1.205), 0x2b2b2d)
    }
    caja(S, 9.98, D, 2.9, .26, 2.9, 0xf2ecdc); caja(S, 10.18, D, 2.5, .16, 2.5, sombra)
    for (const [r0, r1, y0, y1] of [[1.7, 1.25, 10.25, 10.8], [1.25, .72, 10.8, 11.7], [.72, .42, 11.7, 12.7]]) cono(paño, S, D, r0, r1, y0, y1, 0xddd5c2)
    tubo(S, 13.1, D, .24, .8, crema); globo(S, 13.65, D, .3, crema); viga([S, 13.6, D], [S, 14.7, D], .06, 0x3b3b3b); caja(S, 14.3, D, .4, .05, .05, 0x3b3b3b)
    // Maceteros rojos del podio y tres mástiles; uno con la tricolor.
    for (const [s, d] of [[4, 5.6], [4, 13.6], [10.8, 13.8]]) { caja(s, 1.16, d, 1.15, .62, .7, 0xa8322c); verde.recortado(s, 1.44, d, [.48, .36, .27], { especie: 'boj', forma: 2.6 }) }
    for (const d of [9.4, 10.7, 12]) tubo(12, 3.8, d, .04, 6, 0xdedbd2)
    ;[0xc8322d, 0xe8c638, 0x2f7d46].forEach((col, i) => { const y = 5.9 - i * .34, q = [[12.05, y, 10.7], [12.6, y - 1, 11.5], [12.6, y - 1.34, 11.5], [12.05, y - .34, 10.7]]; paño(...q, col); paño(...q.reverse(), col) })
    // Dos arriates ondulados con reja de corazones, y entre ellos el paseo de la fuente.
    const o = { h: .7, junta: 0xb3594e, barra: blanco, y1: 1.12, aspa: 1, paso: .42, relleno: 0x76884b, llagas: blanco }
    arriate(g, [[18.6, 4.8], [22.2, 4.3], [24.2, 4.9], [27.3, 6.1], [29.7, 4.8], [35.4, 4.8], [37.8, 5.9], [39.6, 7.8], [40.1, 9.4]], [[18.8, 7], [22.2, 7.1], [24.4, 7.3], [27.3, 7.6], [29.8, 7.3], [34.6, 6.5], [36.8, 7.1], [38.1, 8.4], [38.4, 9.4]], o)
    arriate(g, [[18.5, 15.4], [22.7, 15.6], [25.4, 14.7], [28, 13.7], [30.6, 15.6], [34, 15.9], [37, 15.6], [39, 14], [40, 11.8]], [[18.7, 12.9], [22.6, 12.8], [25.4, 12.6], [28, 12.3], [30.8, 12.6], [34.2, 13.3], [36.6, 12.8], [37.9, 12], [38.4, 11.4]], o)
    losas(paño, [[18.8, 7.2], [38.2, 7.6], [38.2, 12.2], [18.8, 12.8]], 9, 2, .176, [0xd0d3d1, 0xc7cbc9])
    matas(verde, [[21, 6, .4], [25.4, 6.4, .3], [31.6, 6, .45], [35.6, 5.9, .4], [38.8, 8, .5], [20.6, 14.2, .4], [24.4, 13.9, .35], [30, 14.2, .4], [35.4, 14.6, .5], [38.2, 13, .75]], .64)
    for (const [s, d, k] of [[21.4, 7.9, -1], [27.6, 8.4, -1], [31, 8, -1], [21.4, 12, 1], [27.6, 11.6, 1], [31, 11.8, 1]]) banco(g, s, d, k)
    for (const [s, d] of [[21.4, 13.8], [22.8, 5.8], [36.4, 14], [19.2, 5.7], [12.4, 17.6]]) farolGlobo(g, s, d)
    // Fuente de taza.
    const f = [34.9, 9.85], pila = arco(...f, 1.85, 0, Math.PI * 2, 12)
    murete(paño, pila, .62, .2, granate, 0xb3594e); suelo(paño, pila.slice(1), .5, 0x6d9290)
    tubo(f[0], .95, f[1], .34, 1.5, blanco); cono(paño, ...f, .3, .85, 1.6, 1.95, 0xb9877a, 10, 0); tubo(f[0], 1.98, f[1], .85, .08, 0xc4968a)
    // Alcorques rojos con marco blanco.
    for (const [s, d] of [[15.2, 2.5], [24, 1.9], [32.9, 2.6], [22.6, 17.4], [27.3, 18], [33.2, 17.6], [39.2, 17]]) {
      const x = s - .55, X = s + .55, z = d - .55, Z = d + .55
      murete(paño, [[x, z], [X, z], [X, Z], [x, Z], [x, z]], .38, .1, granate); verde.parche([[x, .32, z], [X, .32, z], [X, .32, Z], [x, .32, Z]], { desgaste: .8, seco: .6 })
      if (s === 24 || s === 22.6) { verde.recortado(s, .3, d, [.27, 1.2, .27], { forma: 2.6 }); continue }
      for (const [p, q] of [[[x, z], [X, z]], [[X, z], [X, Z]], [[X, Z], [x, Z]], [[x, Z], [x, z]]]) viga([p[0], .62, p[1]], [q[0], .62, q[1]], .06, blanco)
    }
    // Cancha vecina: murete naranja, malla sobre postes, graderío y tableros.
    const nar = 0xd9813a, [A, B, C, E] = [43.2, 75, 2.5, 19.8]
    losas(paño, [[A, C], [B, C], [B, E], [A, E]], 8, 4, .16, [0xb3b5b3, 0xacaeac])
    suelo(paño, [[51.4, 6.6], [68.6, 6.6], [68.6, 15.4], [51.4, 15.4]], .17, 0x6b8f7d)
    for (const [s, k] of [[51.4, 1], [68.6, -1]]) suelo(paño, [[s, 8.4], [s + k * 4.6, 9.2], [s + k * 5.6, 11], [s + k * 4.6, 12.8], [s, 13.6]], .18, 0xa94e5c)
    suelo(paño, arco(60, 11, 1.8, 0, Math.PI * 2, 12).slice(1), .18, 0xa94e5c)
    for (const [s, d, l, h] of [[60, 4.6, 26, .1], [60, 17.4, 26, .1], [47, 11, .1, 12.8], [73, 11, .1, 12.8], [60, 11, .1, 12.8]]) caja(s, .18, d, l, .02, h, 0xe9e5db)
    for (const [p, q] of [[[A, C], [B, C]], [[B, C], [B, E]], [[B, E], [A, E]]]) {
      murete(paño, [p, q], .95, .24, nar); viga([p[0], 1, p[1]], [q[0], 1, q[1]], .28, 0xe9e3d6)
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(l / 4)
      for (const y of [2.5, 3.6, 4.7]) viga([p[0], y, p[1]], [q[0], y, q[1]], y > 4 ? .06 : .025, 0x9a9d9d)
      for (let i = 0; i <= n; i++) { const [s, d] = mezcla(p, q, i / n); tubo(s, 2.8, d, .045, 3.8, 0xa6a9a8) }
      reja(g, [p, q], 1.1, 4.7, 0x9fa3a3, 1.6, 1)
    }
    for (let i = 0; i < 3; i++) { caja(A + 2.4 - i * .8, .36 + i * .22, 10.8, .8, .4 + i * .44, 11.6, 0xb9b2a6); caja(A + 2.4 - i * .8, .6 + i * .44, 10.8, .7, .08, 11.6, 0xc99a63) }
    for (const d of [4.8, 10.8, 16.8]) for (let i = 0; i < 3; i++) caja(A + 2.4 - i * .8, .5 + i * .22, d, .84, .7 + i * .44, .4, nar)
    for (const [s, k] of [[47.6, 1], [72.4, -1]]) { tubo(s, 1.7, 11, .1, 3.1, 0xb23a44); viga([s, 3.1, 11], [s + k * 1.1, 3.5, 11], .1, 0xe9e5db); caja(s + k * 1.15, 3.6, 11, .06, 1.05, 1.8, 0xf0eee6); caja(s + k * 1.4, 3.2, 11, .46, .04, .46, 0xc8562f) }
  }
}

// Parque de la cancha de losas: sin panorámicas cerca, dibujado sólo del satélite.
// Puntos en metros del mapa desde el origen.
export const centroCanchas = [365, 12, 0]
export const parqueCanchas = (banco) => (_, arbol) => {
  for (const [s, d, h, tipo] of [[9.3, 3.4, 4.6, 'bare'], [3.6, 11.4, 4.4, 'bare'], [17.3, 21.6, 3.6, 'copa'], [19.9, 18.6, 4, 'copa'], [23.9, 14.9, 4.2, 'bare'], [12.9, -8.6, 5.2, 'bare'], [4.4, 18.9, 3.6, 'copa'], [26.4, .4, 4.2, 'copa'], [27.9, -4.4, 4, 'copa'], [.6, 9.2, 4.2, 'bare'], [-21.6, -8.6, 3.8, 'bare'], [-24.6, 1.8, 4, 'bare'], [-14.6, -20.6, 4.6, 'copa'], [-4.2, -17.2, 4, 'copa']]) arbol(s, d, h, tipo)
  return (g) => {
    const { paño, caja, tubo, viga, verde } = g
    losas(paño, [[-15.9, -15.9], [5.8, -9.7], [-2.4, 19.6], [-24.4, 13.4]], 9, 11, .16, [0xc9c5bb, 0xc0bcb1, 0xc5c1b7, 0xbbb7ac])
    const p = (u, v) => mezcla(mezcla([-15.9, -15.9], [5.8, -9.7], u), mezcla([-24.4, 13.4], [-2.4, 19.6], u), v), giro = -.27
    for (const [a, b] of [[[.06, .05], [.94, .05]], [[.94, .05], [.94, .95]], [[.94, .95], [.06, .95]], [[.06, .95], [.06, .05]], [[.06, .5], [.94, .5]]]) { const A = p(...a), B = p(...b); viga([A[0], .165, A[1]], [B[0], .165, B[1]], .09, 0xe6e3da) }
    // Porterías con el tablero encima.
    for (const [v, k] of [[.05, 1], [.95, -1]]) {
      const [a, b] = [p(.38, v), p(.6, v)], m = mezcla(a, b, .5)
      for (const q of [a, b]) tubo(...((r) => [r[0], 1.1, r[1]])(q), .06, 2.2, blanco)
      viga([a[0], 2.2, a[1]], [b[0], 2.2, b[1]], .1, blanco)
      tubo(m[0], 1.9, m[1], .08, 3.4, 0x6d7072); caja(m[0] - k * .26, 3.5, m[1] + k * .9, 1.8, 1.05, .07, 0xefede5, giro); viga([m[0], 3.4, m[1]], [m[0] - k * .26, 3.5, m[1] + k * .9], .08, 0x6d7072)
    }
    // Setos que la rodean, con bordillo.
    for (const [a, b] of [[[[-17.7, -20.2], [-22.6, -2.4], [-26.7, 12.6]], [[-16.2, -19.8], [-21, -2], [-25.1, 13]]], [[[7.9, -14.1], [3.8, 1], [1.1, 14.6]], [[6.7, -14.4], [2.6, .7], [-.4, 14.2]]], [[[-25.2, 14.6], [-1, 21.4]], [[-25.8, 16.8], [-1.6, 23.6]]], [[[-15.6, -19.6], [-6, -17]], [[-15.9, -17.2], [-6.6, -14.6]]]])
      arriate(g, a, b, { h: .34, muro: 0xb5ada0, junta: 0xa9a194, relleno: 0x8d7a58 })
    for (let i = 0; i < 9; i++) { const q = mezcla([-17.2, -18], [-25.4, 11], i / 8), r = mezcla([7, -12.6], [.8, 12.6], i / 8), t = i < 7 ? mezcla([-23.6, 16.2], [-3, 22], i / 6) : null; for (const [s, d] of [q, r, ...(t ? [t] : [])]) verde.recortado(s, .28, d, [.6 + i % 3 * .1, .78 + i % 2 * .14, .5], { especie: i % 2 ? 'tola' : 'ligustro', forma: 2.8, giro: -.27 }) }
    // Senda clara y patio de tierra con llantas enterradas, columpio y murete.
    losas(paño, [[9.3, -16.1], [11.3, -15.6], [1.3, 25.4], [-.9, 24.9]], 1, 12, .17, [0xd3cec3, 0xcac5b9])
    suelo(paño, [[10.6, -13.2], [29.2, -8.1], [23.9, 11.8], [5.3, 6.7]], .16, 0xb39a75)
    murete(paño, [[5.3, 6.7], [13, 8.8]], .5, .24, 0x9a7f68); murete(paño, [[16.6, 9.8], [26.1, 12.3]], .5, .24, 0x9a7f68); murete(paño, [[10.8, -13.4], [29.2, -8.3]], .4, .2, 0xb5ada0)
    for (let i = 0; i < 7; i++) { const [s, d] = mezcla([16.6, -5.9], [14.4, 3.4], i / 6); caja(s, .3, d, .24, .62, .72, 0x33332f, giro) }
    for (const [s, d] of [[17.4, 5.4], [21.6, 6.6]]) for (const k of [-1, 1]) viga([s, 2.6, d], [s - k * .28, 0, d + k * 1.1], .09, 0x9b4a3a)
    viga([17.4, 2.6, 5.4], [21.6, 2.6, 6.6], .09, 0x9b4a3a)
    for (const t of [.3, .7]) { const [s, d] = mezcla([17.4, 5.4], [21.6, 6.6], t); for (const k of [-.22, .22]) caja(s + k, 1.6, d + k * .28, .025, 2, .025, 0x6d7072); caja(s, .6, d, .5, .05, .24, 0x6b4a36, giro) }
    // Rotonda con la fuente, bancos de losa y muretes en abanico.
    const R = [12, 18.7]
    suelo(paño, arco(...R, 6.2, 0, Math.PI * 2, 20).slice(1), .175, 0xd6cba6)
    murete(paño, arco(...R, 1.5, 0, Math.PI * 2, 12), .6, .2, 0xb5795f, 0xc78d70); suelo(paño, arco(...R, 1.5, 0, Math.PI * 2, 12).slice(1), .46, 0x6d9290)
    tubo(...((r) => [r[0], .8, r[1]])(R), .24, 1.3, 0xd8d2c4)
    for (const [s, d, a] of [[5.9, 15.6, 1.35], [10.8, 23.8, -.2], [14, 12, .3]]) caja(s, .32, d, 2.4, .3, 1.5, 0xe3dfd4, a)
    for (const l of [[[7.3, 9.6], [9.3, 13.4], [12, 12.7]], [[15.1, 13.6], [17.3, 15.4], [19.9, 13.6]], [[.5, 22.3], [4.9, 20.9]], arco(...R, 6.4, 2.4, .9, 6), [[15.6, 24.2], [16.6, 28.2]], [[18.4, 19.4], [22, 18.4]]]) murete(paño, l, .62, .26, 0xa9674f)
    for (const [s, d, r] of [[8.4, 11.2, .5], [16.4, 13, .5], [3.4, 22.6, .5], [8, 25.8, .55], [12.4, 26.2, .6], [19.4, 21.4, .6], [2.6, 20, .5]]) verde.recortado(s, .16, d, [r, r * 1.5, r], { especie: 'ligustro', giro: s })
    banco(g, 6.4, 24.6, -1)
  }
}

// Acera ancha del norte de Villarroel: arriates hexagonales de bordillo rojo, por
// parejas con un banco en medio, y faroles. s sobre el borde sur de la mancha del mapa.
export const centroAceraNorte = [281.86, 252.3, .2569]
export const aceraNorte = (banco) => () => (g) => {
  const { paño, tubo, globo, verde } = g
  losas(paño, [[-1.4, 0], [104.6, 0], [103, 1.1], [.8, 1.1]], 26, 1, .135, [0xc0c3c2, 0xb8bbba])
  suelo(paño, [[-1.4, 0], [.8, 1.1], [-2.6, .6], [-3.4, -1.6]], .135, 0xb8bbba)
  for (const [p, q] of [[[-3.4, -1.6], [-2.6, .6]], [[-2.6, .6], [.8, 1.1]], [[.8, 1.1], [103, 1.1]]]) { lienzo(paño, p, q, 0, .15, 0xa5a29b); lienzo(paño, q, p, 0, .15, 0xa5a29b) }
  const hexa = (a, b, farol) => {
    const x = [a, a + .8, b - .8, b], o = [0, 1.15, 1.15, 0]
    arriate(g, x.map((s, i) => [s, -1.2 + o[i]]), x.map((s, i) => [s, -1.2 - o[i]]), { h: .42, junta: 0xb3594e, relleno: 0x75634d })
    for (let i = 0; i < 3; i++) verde.mata(a + (b - a) * (.25 + i * .25), .37, -1.2 + (i % 2 ? .4 : -.3), .26 + i * .05, { hojas: 5 })
    if (farol) { tubo((a + b) / 2, 2, -1.2, .055, 4, 0x3d4044); tubo((a + b) / 2, 4.15, -1.2, .17, .4, 0xe4e2d6); globo((a + b) / 2, 4.42, -1.2, .2, 0x3d4044, .1) }
  }
  for (const [s, farol] of [[1.4, 0], [41, 1], [67.3, 1], [90, 0]]) { hexa(s, s + 3, !farol); banco(g, s + 4.1, -1.5, -1); hexa(s + 5.2, s + 8.2, farol) }
  for (const [s, farol] of [[31.2, 0], [35.2, 1], [56.2, 1], [80.4, 1]]) hexa(s, s + 3.2, farol)
}

// Mediana arbolada de León entre Raika Bakovic y Velasco Galvarro, sobre el islote del
// mapa: arriates rojos con llagas blancas y bancos. Origen en la punta oeste, s hacia Raika.
export const centroLeon = [-100, 546, .2104]
export const medianaLeon = (banco) => (obstaculo, arbol) => {
  const tramos = [[7, 15], [20, 28], [32.5, 40.5], [45, 54]]
  for (const [a, b] of tramos) { arbol((a + b) / 2, 0, 6.4 + a % 3 * .3, 'bare'); obstaculo(a + 1.6, 0, 1.3); obstaculo(b - 1.6, 0, 1.3) }
  return (g) => {
    const { paño } = g, borde = [[0, -1.2], [1.4, -2.3], [53, -2.3], [56.6, -1.4], [57.9, 0], [56.6, 1.4], [53, 2.3], [1.4, 2.3], [0, 1.2]]
    losas(paño, [[1.4, -2.3], [53, -2.3], [53, 2.3], [1.4, 2.3]], 18, 2, .17, [0xb7bab9, 0xafb2b1])
    suelo(paño, [[0, -1.2], [1.4, -2.3], [1.4, 2.3], [0, 1.2]], .17, 0xafb2b1)
    suelo(paño, [[53, -2.3], [56.6, -1.4], [57.9, 0], [56.6, 1.4], [53, 2.3]], .17, 0xafb2b1)
    cercar(paño, borde, 0, .17, 0xa5a29b)
    for (const [a, b] of tramos) {
      const x = [a, a + .5, a + 1.7, b - 1.7, b - .5, b], o = [.5, 1.1, 1.5, 1.5, 1.1, .5]
      arriate(g, x.map((s, i) => [s, o[i]]), x.map((s, i) => [s, -o[i]]), { h: .55, muro: 0xa8564b, junta: 0x9a4e44, relleno: 0x8a7a62, llagas: claro })
    }
    for (const s of [17.4, 30.2, 42.7]) { banco(g, s - .9, -.6, -1); banco(g, s + .9, .6, 1) }
  }
}
