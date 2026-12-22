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

const ladrillo = 0xb0705a, adobe = 0xa98f72
const calcular = (lista) => {
  let s0 = 0
  return lista.map(({ fin, h, color, baja, altas, datos }) => {
    const o = [s0, fin], w = +(fin - s0).toFixed(2), { tapia, estilo = 'casaEs', lat, cub, ...resto } = datos
    s0 = fin
    const visible = cub && cub[0] !== 'plana'
    const p = predio(w, estilo, h, lat ?? (h > 4.4 ? ladrillo : adobe), [], {
      o, f: color, muroHasta: 0, sinBajante: true, sinPlaca: true,
      ...(baja && { baja }), ...(altas && { altas }), ...(cub && { cub }),
      ...(visible && { customRoof: true }), ...(tapia && { fondo: .28, customRoof: true, tapia: 1 }), ...resto,
    })
    return p
  })
}
// Izquierda → derecha es S→N en la acera oeste y E→O en la sur: el motor pide
// los predios de norte a sur y de oeste a este.
const lado = (invertir) => (clave, lista, opciones = {}) => {
  const [x, z] = clave.split(',').map(Number), p = calcular(lista)
  return acera(x, z, invertir ? p.reverse() : p, { aparcar: [], ...opciones })
}
export const oeste = lado(true), sur = lado(true), este = lado(false), norte = lado(false)
export const calle = cuadra

// Casa baja con antejardín: muro o verja de h metros y la vivienda detrás.
export const antejardin = (fin, h, muro, puertas, casa, datos = {}) =>
  tapia(fin, h, muro, puertas, { casa: { d: 3.2, h: 2.9, hondo: 8, cub: ['chapa', 1, 0xaaa398], ...casa }, ...datos })
// Rótulo: texto, centro, altura, ancho, alto, fondo (null = pintado), tinta y resalte.
export const rotulo = (t, s, y, a, h, fondo, tinta, sale = .08) => [t, s, y, a, h, fondo, tinta, fondo == null && sale === .08 ? .02 : sale]
