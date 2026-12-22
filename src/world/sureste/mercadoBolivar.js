// Mercado Bolívar: manzana entera entre Adolfo Mier, Bolívar, Tejerina y
// Tarapacá. Crujía de tiendas por módulos con antepecho calado, pabellón de dos
// plantas en el centro de cada lado y torres en diagonal en las cuatro esquinas,
// por donde se entra a las naves.
import { c } from './notacion'

const n = (v) => +v.toFixed(2)
const ocre = 'e0c292', salmon = 'd68d74', verde = '3f5f3c'
export const corteMercado = 7

// Tres tiendas por módulo: c = persiana bajada; otra letra, abierta con su género.
function modulo(s0, s1, k, techo, j) {
  const b = (s1 - s0) / 3, w = n(b - .2), y = j % 2 ? 4.6 : 4.35, m = (s0 + s1) / 2
  const tiendas = [...k].map((q, i) => { const s = n(s0 + (i + .5) * b); return q === 'c' ? `C${s},${w},2.7:${verde}` : `T${s},${w},2.7!${q}` }).join(' ')
  return `${tiendas} #${s0},${s1},2.85,3.6:8f8a4c!v =${s0},${s1},3.6,${y},.3:${salmon} =${n(s0 + .1)},${n(s0 + .5)},.1,5.5,.35:${ocre} =${s0},${s1},5.05,5.5,.35:${ocre} #${n(s0 + .7)},${n(s1 - .2)},${y},5.05:4f4c47 =${n(m - .2)},${n(m + .2)},3.6,5.1,.35:${ocre} ~${n(s0 + .1)},${n(s1 - .1)},2.95,1.1:${techo}`
}
// Un lado sin sus dos esquinas. patrones: tiendas a cada lado del cuerpo de dos
// plantas, que va centrado en la abscisa `eje` y mide el doble de `medio`; `bajo`
// son sus tiendas y, si falta, lleva el portal de la nave.
export function ladoMercado(largo, patrones, { techo = 'b9bab4', eje, medio, bajo, ...portada }) {
  const x0 = n(eje - medio), x1 = n(eje + medio), lados = [[corteMercado, x0, patrones[0]], [x1, largo - corteMercado, patrones[1]]]
  const [izq, dcha] = lados.map(([s0, s1, ps]) => ps.map((k, i) => {
    const p = (s1 - s0) / ps.length, a = n(s0 + i * p), z = n(s0 + (i + 1) * p)
    return c(a, z, 5.5, 0xe0c292, modulo(a, z, k, techo, i), { r: 'l:cdb596', fondo: 6, sinBajante: true })
  }))
  const huecos = Math.round(medio / 1.65), paso = 2 * medio / huecos
  const altos = Array.from({ length: huecos }, (_, i) => { const s = x0 + (i + .5) * paso; return `V${n(s)},1.7,1.5,6.2:6a4a34 =${n(s - 1.05)},${n(s + 1.05)},5.95,6.12,.12:${salmon}` }).join(' ')
  const tiendas = bajo && [...bajo].map((q, i) => { const b = 2 * medio / bajo.length, s = n(x0 + (i + .5) * b), w = n(b - .3); return q === 'c' ? `C${s},${w},2.7:${verde}` : `T${s},${w},2.7!${q}` }).join(' ')
  const planta = bajo ? `${tiendas} ~${n(x0 + .5)},${n(x1 - .5)},2.95,1.1:${techo}` : `Z${n(eje)},${n(Math.min(5, medio * 1.5))},3.5:6a4a3a`
  return [...izq, c(x0, x1, 8.6, 0xe0c292, `${planta} =${x0},${n(x0 + .4)},.1,8,.45:${salmon} =${n(x1 - .4)},${x1},.1,8,.45:${salmon} =${x0},${x1},3.55,4,.3:${salmon} =${x0},${x1},8.3,8.6,.2:${salmon} ${altos}`, { r: 'l:cdb596', fondo: 18, ...portada }), ...dcha]
}
// Torre de esquina con el portal de la nave.
export const esquinaMercado = () => c(0, 9.9, 7.8, 0xe0c292, `=0,9.9,7.3,7.8,.3:${salmon} =0,9.9,3.75,4.45,.12:${salmon} =0,.35,.1,7.4,.15:${salmon} =9.55,9.9,.1,7.4,.15:${salmon} =4.6,4.95,.1,7.4,.15:${salmon} =8.95,9.25,.1,3.8,.2:${salmon} Z6.95,3.9,3.7:5a4034 =4.95,9.25,3.7,4.2,.55:${salmon} F2.5,2.9,2.1,4.85:2f3438!x F6.95,2.9,2.1,4.85:2f3438!x K2.6,2.9,1.25,2.3 #.4,4.5,.5,2:e3dccb!d`, { r: 'l:cdb596', fondo: 8 })
