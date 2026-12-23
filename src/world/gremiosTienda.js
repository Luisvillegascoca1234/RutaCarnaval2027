import { balde, carton, lata } from './generoCalle'
import { CARTEL, CHAPA, HIERRO, MADERA, PULIDO } from './materia'
import { random } from './path'
import { tinte } from './piezasBolivarEste'
import { rollo, sobreMuro } from './surtidoTiendas'

// Lo que el letrero promete: la casa de cerámica enseña muestras, la de pintura
// latas, la de fierros barras y la cerrajería llaves. Antes las cinco de una
// cuadra compartían el mismo tablero de herramientas.
const GREMIOS = [[/CERABOL|FABOCE|CER[ÁA]MICA/i, 'ceramica'], [/MONOPOL|PINTURA/i, 'pinturas'], [/FIERRO/i, 'hierros'], [/LLAVE/i, 'llaves']]
export const gremio = (c) => (c.material === 'ferreteria' && c.nombre ? GREMIOS.find(([q]) => q.test(c.nombre))?.[1] : undefined)

const { floor, round, max, min } = Math
const una = (r, l) => l[floor(r() * l.length)]
const paño = (g, x0, x1, y0, y1, z, c) => g.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], c)

// Dos colores y la forma de repartirlos: damero, cenefa, bandas o piedra.
const baldosas = [[0xe6e3da, 0x6f93ad, 'damero'], [0xd8c3a0, 0x8a5f43, 'cenefa'], [0xa95e40, 0xc58a63, 'piedra'], [0xb9b7b0, 0x8f8d88, 'piedra'],
  [0xe9e6dc, 0x5f8a6c, 'cenefa'], [0xd9cdb6, 0xb79f7c, 'bandas'], [0x4a4744, 0xd9d6cd, 'damero'], [0xcfd8d8, 0x5d8f9c, 'bandas'], [0xc9a67c, 0xe3d3b4, 'cenefa']]
const deTipo = { damero: (i, j) => (i + j) % 2, cenefa: (i, j, n) => +(j === floor(n / 2)), bandas: (i) => +(i % 3 === 1), piedra: (i, j) => +((i * 7 + j * 5) % 4 === 0) }

const muestras = {
  ceramica(g, x0, x1, y0, h, z, r, fino) {
    const m = max(1, round((x1 - x0) / .62)), w = (x1 - x0) / m, filas = 3, alto = (h - .1) / filas
    if (!fino) paño(g, x0, x1, y0, y0 + h, z, MADERA | 0x54483e)
    const desde = floor(r() * 9)
    for (let i = 0; i < m; i++) for (let j = 0; j < filas; j++) {
      const [a, b, tipo] = baldosas[(desde + i * 2 + j * 5) % 9], l = x0 + i * w + .035, d = l + w - .07, lo = y0 + .06 + j * alto, hi = lo + alto - .08
      paño(g, l, d, lo, hi, z + .012, fino ? 0xaaa59a : PULIDO | a)
      const n = fino ? 4 : tipo === 'cenefa' ? 3 : 0, q = (d - l) / 3, t = (hi - lo) / 4
      if (!fino) { if (n) paño(g, l, d, lo + t * 2, lo + t * 3, z + .018, PULIDO | b); continue }
      for (let k = 0; k < 3; k++) for (let v = 0; v < n; v++)
        paño(g, l + k * q + .006, l + k * q + q - .004, lo + v * t + .006, lo + v * t + t - .004, z + .02, PULIDO | tinte(deTipo[tipo](k, v, n) ? b : a, .94 + .1 * r()))
    }
    if (!fino) return
    // Cajas apiladas al pie, con una pieza de muestra encima.
    const s = sobreMuro(g, 0, y0, z + .06)
    for (let x = x0 + .3; x < x1 - .2; x += .62) {
      if (r() < .3) continue
      const n = 1 + floor(r() * 3)
      for (let k = 0; k < n; k++) carton(s, x + .02 * r(), k * .13, .16, .46, .125, .24, { giro: (r() - .5) * .1 })
      const [a] = una(r, baldosas)
      s.paño([x - .17, n * .13, .16], [x + .17, n * .13, .16], [x + .17, n * .13 + .33, .06], [x - .17, n * .13 + .33, .06], PULIDO | a)
    }
  },
  pinturas(g, x0, x1, y0, h, z, r, fino) {
    const tonos = [0xb8433f, 0x2d6f9f, 0xe0b23c, 0x3d7d57, 0xd8d5ca, 0xd0702f, 0x7a4f8c, 0x3f9aa5], filas = [.62, 1.04, 1.46, 1.88, 2.3].filter((y) => y < h - .3)
    if (!fino) paño(g, x0, x1, y0, y0 + h, z, MADERA | 0x3d3833)
    for (const [j, y] of filas.entries()) {
      const grande = j < 2, w = grande ? .25 : .17, t = grande ? .3 : .19, n = max(2, floor((x1 - x0 - .06) / (w + .025))), q = (x1 - x0) / n
      if (!fino) paño(g, x0, x1, y0 + y - .035, y0 + y, z + .02, 0xb7b2a5)
      const c0 = floor(r() * 8)
      for (let i = 0; i < n; i++) {
        const x = x0 + q * (i + .5), c = tonos[(c0 + floor(i / 3) * 3) % 8], l = x - w / 2, d = x + w / 2, b = y0 + y
        if (!fino) { paño(g, l, d, b, b + t, z + .024, CHAPA | 0xcfcdc5); paño(g, l, d, b + t * .22, b + t * .74, z + .028, CARTEL | c); continue }
        paño(g, l, l + w * .16, b, b + t, z + .034, CHAPA | 0x8f8e88); paño(g, d - w * .16, d, b, b + t, z + .034, CHAPA | 0x9b9a94)
        paño(g, l + .006, d - .006, b + t * .93, b + t, z + .036, CHAPA | 0xe6e4dc); paño(g, l + w * .24, d - w * .24, b + t * .36, b + t * .6, z + .036, CARTEL | 0xf1eee4)
        paño(g, l + w * .32, d - w * .32, b + t * .42, b + t * .53, z + .04, CARTEL | tinte(c, .7))
      }
    }
    if (!fino) return
    // Carta de colores, latas al pie en pila y baldes de veinte litros.
    const s = sobreMuro(g, 0, y0, z + .07), m = x1 - .36
    paño(g, m - .3, m + .3, y0 + h - .62, y0 + h - .08, z + .05, CARTEL | 0xf2efe6)
    for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) paño(g, m - .27 + i * .078, m - .205 + i * .078, y0 + h - .58 + j * .092, y0 + h - .505 + j * .092, z + .056, CARTEL | tinte(tonos[(i + 3) % 8], .7 + .16 * j))
    for (let x = x0 + .2; x < x1 - .15; x += .34) {
      const c = una(r, tonos)
      if (r() < .4) balde(s, x, 0, .2, .15, .34, 0xe9e6dc, { asa: true, dentro: c })
      else for (let k = 0; k < 1 + floor(r() * 2.4); k++) lata(s, x, k * .24, .18, .11, .235, [0xd6d4cc, k % 2 ? una(r, tonos) : c])
    }
  },
  hierros(g, x0, x1, y0, h, z, r, fino) {
    const gama = [0x6e6a64, 0x7b5443, 0xa3a7a7, 0x59575a, 0x8b6a55, 0x8f9391]
    if (!fino) {
      paño(g, x0, x1, y0, y0 + h, z, 0x26241f)
      for (const y of [.42, h * .68]) paño(g, x0, x1, y0 + y, y0 + y + .07, z + .01, HIERRO | 0x5b3a2e)
    }
    // Atados de barra lisa, tubo y ángulo, de pie contra el fondo.
    for (let x = x0 + .04; x < x1 - .1;) {
      const c = una(r, gama), t = .018 + .04 * r() ** 2, n = 3 + floor(r() * 4), alto = h * (.72 + .24 * r()), ladeo = (r() - .5) * .08
      for (let i = 0; i < n && x < x1 - t; i++, x += t + .012) {
        const a = alto - .16 * r()
        if (!fino) g.quad([x, y0, z + .02], [x + t, y0, z + .02], [x + t + ladeo, y0 + a, z + .016], [x + ladeo, y0 + a, z + .016], HIERRO | tinte(c, .86 + .3 * r()))
        else if (t > .026) g.quad([x + t * .2, y0, z + .026], [x + t * .45, y0, z + .026], [x + t * .45 + ladeo, y0 + a, z + .024], [x + t * .2 + ladeo, y0 + a, z + .024], HIERRO | tinte(c, 1.5))
      }
      x += .05 + .07 * r()
    }
    if (!fino) return
    const s = sobreMuro(g, 0, y0, z + .06)
    for (let x = x0 + .3; x < x1 - .2; x += .55) {
      const t = r()
      if (t < .4) for (let k = 0; k < 3; k++) rollo(s, x, .24 + k * .02, .1 + k * .05, .23, tinte(0x6b6f70, 1 + .1 * k))
      else if (t < .75) for (let k = 0; k < 5; k++) s.viga([x - .06 + k * .03, 0, .3 - .01 * k], [x - .02 + k * .035, 1.7 + .2 * r(), .05], .024, HIERRO | una(r, gama))
      else for (let k = 0; k < 3; k++) s.caja(x, .05 + k * .1, .18, .4, .09, .2, tinte(0x8d8f8c, .85 + .15 * k))
    }
  },
  llaves(g, x0, x1, y0, h, z, r, fino) {
    const alto = min(1.5, h - .9), b = y0 + h - alto - .12, L = x1 - x0
    if (!fino) {
      paño(g, x0, x1, y0, y0 + h, z, MADERA | 0x4a4039)
      paño(g, x0 + .06, x1 - .06, b, b + alto, z + .012, CARTEL | 0x94805a)
      paño(g, x0 + .06, x1 - .06, y0, y0 + .82, z + .012, MADERA | 0x7c5a40)
      paño(g, x0 + .02, x1 - .02, y0 + .82, y0 + .88, z + .03, CHAPA | 0xb9bcb8)
      for (let j = 0; j < 6; j++) paño(g, x0 + .1, x1 - .1, b + alto * (j + .3) / 6, b + alto * (j + .62) / 6, z + .017, CHAPA | (j % 2 ? 0xaab0b0 : 0xb8954a))
      return
    }
    const n = floor((L - .2) / .075)
    for (let j = 0; j < 6; j++) {
      paño(g, x0 + .08, x1 - .08, b + alto * (j + .24) / 6, b + alto * (j + .7) / 6, z + .022, CARTEL | 0xb5a074)
      for (let i = 0; i < n; i++) {
        if (r() < .08) continue
        const x = x0 + .12 + i * .075, y = b + alto * (j + .6) / 6, c = CHAPA | una(r, [0xc9cdcd, 0xcaa24c, 0xb6babb, 0xd9b765]), l = .075 + .03 * r()
        g.quad([x - .017, y, z + .03], [x, y - .017, z + .03], [x + .017, y, z + .03], [x, y + .02, z + .03], c)
        paño(g, x - .005, x + .005, y - l, y - .01, z + .03, c); paño(g, x + .005, x + .012, y - l + .006, y - l * .5, z + .03, tinte(c, .8))
      }
    }
    // Máquina de copiar en el mostrador.
    const s = sobreMuro(g, (x0 + x1) / 2, y0, z + .05)
    s.caja(0, .95, .14, .42, .14, .2, CHAPA | 0x3f6b8c); s.caja(-.1, 1.05, .14, .14, .08, .14, CHAPA | 0x8c3a34); s.tubo(.13, 1.06, .16, .05, .06, 0xc9cccb)
  },
}

// Un hueco de la planta baja: la puerta queda de vidrio y lo demás enseña.
export function muestrario(g, tipo, semilla, { x, b, h, puerta }, fino) {
  const n = max(1, round(b / 1.5)), v = b / n
  for (let k = 0; k < n; k++) {
    const X = x - b / 2 + v * (k + .5), r = random(semilla + k * 131)
    if (n > 1 && Math.abs(X - puerta) < .05) { if (!fino) g.panel(X, .121 + h / 2, .041, v - .04, h - .06, 0xffffff, 'cristal'); continue }
    muestras[tipo](g, X - v / 2 + .03, X + v / 2 - .03, .16, h - .1, .042, r, fino)
  }
}
