import * as T from 'three'
import { alzado } from './alzado'
import { medias } from './mediasAtlas'
import { cortinaRelieve, hojaRelieve, portonRelieve } from './carpinteriasSur'
import { surtido } from './surtidoTiendas'

// Relieve de cerca para las fachadas singulares que sólo pintan sus puertas,
// cortinas y vitrinas con una muestra. La fachada se recorre en mudo: se
// anotan los paños de madera, chapa o género que llegan al suelo y lo que ya
// lleva encima cada uno, y sólo se labra el vano que está pelado. Con
// `soloTiendas` las puertas y cortinas quedan como las pinta su fachada.
const { abs, min, max, round } = Math
const puertas = { madera: 1, porton: 1, cochera: 1, cortinaMetal: 1 }
const generos = new Set(['libros', 'botica', 'telas', 'ropa', 'abarrotes', 'celulares', 'gastronomia', 'optica', 'frutas', 'zapatos', 'ferreteria', 'repuestos'])
const nada = () => {}, mudo = new Proxy({}, { get: () => nada })
const col = new T.Color()
// Color con que se ve la muestra teñida.
function visto(c, tile) {
  const m = medias[tile]
  col.set(c)
  return col.setRGB(min(1, col.r * m[0]), min(1, col.g * m[1]), min(1, col.b * m[2])).getHex()
}

function anotar(real, vanos, piezas) {
  const g = alzado(real.w, mudo, mudo, null, nada)
  const envolver = (g, real) => {
    const pieza = (a, y, d, b, h) => piezas.push([real, a, y, d, b, h])
    const panel = (a, y, d, b, h, c, tile) => {
      if (vanos && (tile in puertas || generos.has(tile))) vanos.push({ real, a, y, d, b, h, c, tile, n: 1 })
      else pieza(a, y, d, b, h)
    }
    return {
      ...g, panel,
      box: (a, y, d, b, h, f) => pieza(a, y, d + f / 2, b, h),
      line: (a, y, b, t, d) => pieza((a + b) / 2, (y + t) / 2, d, abs(b - a), abs(t - y)),
      ring: (a, y, d, rx, ry) => pieza(a, y, d, 2 * rx, 2 * ry),
      quad: (p, q, r) => pieza((p[0] + r[0]) / 2, (p[1] + r[1]) / 2, max(p[2], q[2], r[2]), abs(r[0] - p[0]), abs(r[1] - p[1])),
      grille: (a, y, d, b, h) => { for (let i = 0; i < 6; i++) pieza(a, y, d, b / 2, h / 2) },
      frame: nada,
      band: nada,
      plano: (...k) => envolver(g.plano(...k), real.plano(...k)),
    }
  }
  return envolver(g, real)
}

export function relieveVanos(real, fachada, soloTiendas = false) {
  const vanos = [], piezas = []
  fachada(anotar(real, vanos, piezas), false)
  if (!vanos.length) return
  // Las hojas de una misma puerta llegan sueltas: se juntan en un solo vano.
  const juntos = []
  for (const v of vanos) {
    const u = juntos.at(-1)
    if (u && u.real === v.real && u.tile === v.tile && u.tile in puertas && u.c === v.c && abs(u.y - v.y) < .02 && abs(u.h - v.h) < .02 && abs(u.d - v.d) < .01 && abs(v.a - v.b / 2 - (u.a + u.b / 2)) < .14 && v.b < 1.5) {
      const i = u.a - u.b / 2
      u.b = v.a + v.b / 2 - i
      u.a = i + u.b / 2
      u.n++
    } else juntos.push({ ...v })
  }
  const bajos = juntos.filter(({ y, h, b, tile }) => !(soloTiendas && tile in puertas) && y - h / 2 < (tile in puertas ? .9 : .4) && h > (tile in puertas ? 1.5 : 1.3) && b > (tile in puertas ? .5 : .85))
  if (!bajos.length) return
  fachada(anotar(real, null, piezas), true)
  for (const { real: g, a, y, d, b, h, c, tile, n } of bajos) {
    const y0 = y - h / 2, tienda = !(tile in puertas), k = g.w.seed + round(a * 53), z = d + .006
    let encima = 0, herraje = false
    for (const [q, s, t, e, l, f] of piezas) if (q === g && s > a - b / 2 + .04 && s < a + b / 2 - .04 && t > y0 + .05 && t < y0 + h - .05 && e > d - .001 && e < d + (tienda ? .5 : .3)) {
      if (l < .25 && f < .4 && t > y0 + .7 && t < y0 + 1.4) herraje = true
      else encima++
    }
    if (tienda) {
      if (encima < 3) surtido(g, tile, a, y0, b, h, d, k)
    } else if (tile === 'cortinaMetal') {
      if (encima < 4) cortinaRelieve(g, a, y0, b, h, visto(c, tile), z, k)
    } else if (encima > 3) continue
    else if (tile === 'cochera') portonRelieve(g, a, y0, b, h, visto(c, tile), z, k)
    else hojaRelieve(g, a, y0, b, h, visto(c, tile), z, n > 1 ? n : max(1, min(6, round(b / .92))), tile === 'porton' && b > 1.6 ? k - k % 6 + 2 : k, false, herraje)
  }
}
