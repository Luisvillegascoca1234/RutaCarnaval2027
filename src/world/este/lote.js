import { acera, cuadra, predio } from '../predios'

// Casas de la zona este descritas por sus datos. Cada acera se anota de
// izquierda a derecha mirando desde la calle, tal como se lee en el mosaico
// rectificado: el primer número de un lote es la abscisa donde termina, en
// metros desde el extremo izquierdo de la acera, y todas las posiciones de
// sus vanos y rótulos se miden desde ese mismo origen.
//
// Vanos (planta baja y altas): tipo ancho [xalto] [^base] [*n] [@centro | @de-a]
// [:color] [/opciones], separados por espacios. Tipos y colores en casas.js.
export const lote = (fin, h, color, baja, altas, datos = {}) => ({ fin, h, color, baja, altas, datos })

// Muro de cierre de un patio, con la casa del fondo si se ve: casa: { d, h, color, altas… }.
export const tapia = (fin, h, color, baja, datos = {}) => lote(fin, h, color, baja, null, { tapia: 1, ...datos })

// Cuerpo que el motor levanta bajo el ladrillo: asoma en petos y cantos de losa, y ahí es hormigón.
export const hormigonado = 0xa1948a
const adobe = 0xa98f72, canto = [0xa79f94, 0x9b9389, 0xb1a89b, 0xa39a8c]
// Tras un chaflán la acera empieza en `ini`: las abscisas siguen midiéndose desde la esquina.
const calcular = (lista, ini = 0) => {
  let s0 = ini
  const [desde, hasta] = [ini + .45, lista.at(-1).fin - .45]
  // Lo que tapa cada vecino de las medianeras de esta casa: nada si es una tapia.
  const tapa = (q) => q && !q.datos.tapia ? q.h : 0
  return lista.map(({ fin, h, color, baja, altas, datos }, i) => {
    const o = [s0, fin], w = +(fin - s0).toFixed(2), { tapia, estilo = 'casaEs', lat, cub, ...resto } = datos
    s0 = fin
    // La casa retirada de una esquina no llega a la fachada de la otra calle.
    const casas = [resto.casa ?? []].flat().map((c) => {
      const [a, b] = c.s ?? o
      return a < desde || b > hasta ? { ...c, s: [Math.max(a, desde), Math.min(b, hasta)] } : c
    })
    if (casas.length) resto.casa = casas
    const visible = cub && cub[0] !== 'plana'
    const p = predio(w, estilo, h, lat && lat !== 0xb5745d ? lat : h > 4.4 ? hormigonado : adobe, [], {
      o, f: color, vec: [tapa(lista[i - 1]), tapa(lista[i + 1])], losa: canto[i % 4], pretil: color === 0xb5745d ? canto[(i + 2) % 4] : color, muroHasta: 0, sinBajante: true, sinPlaca: true,
      ...(baja && { baja }), ...(altas && { altas }), ...(cub && { cub }),
      ...(visible && { customRoof: true }), ...(tapia && { fondo: .28, customRoof: true, tapia: 1 }), ...resto,
    })
    return p
  })
}
// Izquierda → derecha es S→N en la acera oeste y E→O en la sur: el motor pide
// los predios, los árboles y los postes de norte a sur y de oeste a este.
// En una media cuadra (`conservar`) `largo` es la acera completa: los lotes van
// sólo en su tramo, pero árboles y postes se reparten por toda ella.
// `cantos` son los metros de tapia que cierran cada extremo donde la bocacalle se
// estrechó después de medir las casas: ellas conservan sus abscisas.
const lado = (invertir) => (clave, lista, { ini = 0, largo, cantos: [izq, der] = [0, 0], ...opciones } = {}) => {
  if (izq) { lista = [tapia(ini, 2.4, 0xb3a489, '', { coro: 0x9c8d76 }), ...lista]; ini = +(ini - izq).toFixed(2) }
  if (der) lista = [...lista, tapia(+(lista.at(-1).fin + der).toFixed(2), 2.4, 0xb3a489, '', { coro: 0x9c8d76 })]
  const [x, z] = clave.split(',').map(Number), p = calcular(lista, ini), { fin } = lista.at(-1)
  const cota = (s) => invertir ? (largo ?? fin) - s : s - (largo ? 0 : ini)
  for (const k of ['arboles', 'postes', 'aparcar'])
    if (opciones[k]) opciones[k] = opciones[k].map((s) => +cota(s).toFixed(2)).sort((a, b) => a - b)
  return acera(x, z, invertir ? p.reverse() : p, { aparcar: [], ...opciones })
}
export const oeste = lado(true), sur = lado(true), este = lado(false), norte = lado(false)
export const calle = cuadra

// Casa baja con antejardín: muro o verja de h metros y la vivienda detrás.
// Entre 1,2 y 1,9 m es murete con verja, salvo que se anote `verja: 0` o su propia reja.
const verjas = [0x2e2d2e, 0xe6e4dc, 0x7e3330, 0x2e2d2e, 0x84878a, 0x3f6f54]
export const antejardin = (fin, h, muro, puertas, casa, datos = {}) => {
  const verja = datos.verja ?? (h >= 1.2 && h <= 1.9 && [h + .1, verjas[Math.round(fin * 7) % 6]])
  return tapia(fin, verja ? .72 : h, muro, puertas, { casa: { d: 3.2, h: 2.9, hondo: 8, cub: ['chapa', 1, 0xaaa398], ...casa }, ...datos, verja: verja || undefined })
}
// Rótulo: texto, centro, altura, ancho, alto, fondo (null = pintado), tinta y resalte.
export const rotulo = (t, s, y, a, h, fondo, tinta, sale = .08) => [t, s, y, a, h, fondo, tinta, fondo == null && sale === .08 ? .02 : sale]
