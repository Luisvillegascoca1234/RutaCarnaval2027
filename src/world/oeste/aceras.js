import { altitude } from '../grade'
import { cinturon } from './cinturon'
import { tabla } from './tabla'

// Lotes de las laderas del oeste. Cada fila de tabla.js es una arista de
// manzana: «x,z|calle|lotes», con los lotes de oeste a este o de norte a sur.
//
// Un lote es ancho + tipo + datos:
//   c casa, e edificio, g galpón: cubierta, plantas y muro («7cg2l»)
//   t tapia, j jardín tras tapia: medios metros de alto y muro («4ta» → «4t5a»)
//   m muro de contención y r talud de roca: metros de alto;  s solar, k cancha,
//   b baranda, y escalera de paso: nada más
//   u alzado propio: ancho, alto en metros y «!estilo» de este directorio («31u2!miradorWashOe»)
// y, detrás, campos opcionales:
//   :PDV/VV  vanos por planta, de izquierda a derecha y de abajo arriba
//            (P portón, G portón ancho, D puerta, T cortina, A tienda abierta,
//            V ventana, R con reja, W ventanal, L arqueada, v ventanuco, C con tejadillo,
//            B balcón, «.» ciego)
//   &rrggbb muro   ^rrggbb plantas altas   %rrggbb zócalo   *rrggbb portones
//   =6 fondo del cuerpo   <4,2 retirada 4 m tras una tapia de 2
//   >3 sobre un muro de 3 m con baranda   +a pretil de arcos, +t torreones   !nombre rótulo
//   ~7,9 tangentes de esquina, en décimas
const cubiertas = {
  g: 0xa7abaa, w: 0xdfe0dc, r: 0xa34a3e, o: 0x86604b, n: 0xb8744f, a: 0xd3b04e, b: 0x5f84a6, v: 0x5f8a6a, p: 0xc98a86, l: 0xb3aca0, t: 0xa8604a,
}
export const pinturas = {
  a: 0xb09372, b: 0xeeeae0, c: 0xe9d9b8, d: 0xe6b48c, e: 0xa9cbd6, f: 0xd78f94, g: 0xb5b0a6, h: 0xd9d8d2, i: 0x6f93b5, j: 0xe9c76b, k: 0x8d6a50, l: 0xc58468,
  m: 0xb9d8c4, n: 0xd98a4e, o: 0xd2a566, p: 0xe3bdb0, r: 0xa9513f, s: 0xdd9c80, t: 0xc56b4a, u: 0xb9a6c0, v: 0x7fa88a, w: 0xf5f1e6, x: 0xcfc4ae, y: 0xd3c2a2, z: 0xd9ccb2,
}
const estilos = { c: 'casaOe', e: 'casaOe', g: 'galponOe', t: 'tapiaOe', j: 'jardinOe', m: 'muroOe', s: 'solarOe', k: 'canchaOe', r: 'taludOe', b: 'barandaOe', y: 'escaleraOe' }
const acabados = new Set(['l', 'a', 'z', 'g', 'x'])
const tono = (c, f) => [16, 8, 0].reduce((q, s) => q | Math.min(255, Math.round(((c >> s) & 255) * f)) << s, 0)

function lote(codigo, semilla, cota) {
  const [, base, campos] = codigo.match(/^([^:&*=~%^<>+!]+)(.*)$/)
  const [, ancho, t, resto] = base.match(/^([\d.]+)([a-z])(.*)$/)
  const casa = t === 'c' || t === 'e' || t === 'g', [, r = '', n = '', m = ''] = casa ? resto.match(/^([a-z-]?)(\d*)([a-z]?)$/) : [0, '', ...resto.match(/^(\d*)([a-z]?)$/).slice(1)]
  const o = { s: semilla, n: +n || 1, m: acabados.has(m) || !casa ? m || 'a' : 'r' }
  if (!casa) o.n = +n || 0
  for (const [, k, v] of campos.matchAll(/([:&*=~%^<>+!])([^:&*=~%^<>+!]*)/g)) {
    if (k === ':') o.f = v
    else if (k === '&') o.color = parseInt(v, 16)
    else if (k === '*') o.p = parseInt(v, 16)
    else if (k === '=') o.d = +v
    else if (k === '^') o.alta = parseInt(v, 16)
    else if (k === '%') o.zoc = parseInt(v, 16)
    else if (k === '<') [o.q, o.qh] = v.split(',').map(Number)
    else if (k === '>') o.z = +v
    else if (k === '+') o.pretil = v
    else if (k === '!') o.rotulo = v.replaceAll('_', ' ')
    else o.esq = v.split(',').map((q) => q / 10)
  }
  if (t === 'u') return { width: +ancho, estilo: o.rotulo, h: o.n, color: pinturas.x, locales: [], roof: 'flat', plainRoof: true, customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true, nivelar: { cota }, oe: o }
  const f = .95 + .1 * ((semilla * 7919 % 97) / 97)
  const color = o.color ?? tono(!casa && m === 'q' ? 0x8f9496 : !casa && m === 'p' ? 0xa79a86 : pinturas[m] ?? pinturas.a, f)
  if (casa) {
    o.r = r || 'l'
    o.techo = tono(cubiertas[o.r] ?? cubiertas.l, .92 + .14 * ((semilla * 31 % 53) / 53))
    // Las medianeras rara vez se revocan: quedan en ladrillo o adobe.
    o.lateral = m === 'a' || m === 'z' ? 0xa98c6d : semilla % 5 < 4 || m === 'l' || m === 'x' ? 0xab8a6e : tono(color, .9)
  }
  return {
    width: +ancho, estilo: estilos[t], h: casa ? o.n * 2.7 + .8 : 2.4, color, locales: [], roof: 'flat', plainRoof: true,
    customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true, nivelar: { cota }, oe: o,
  }
}

// El asterisco tras el nombre de la calle la abre al paseo; las demás, de mucha
// cuesta o sin salida, quedan sin eje.
const adoquinadas = new Set(['CARO', 'WASHINGTON'])
const opciones = { aparcar: [], arboles: [], postes: [] }
export const acerasOeste = [tabla, cinturon].flatMap((t) => t.trim().split('\n')).map((fila, k) => {
  const [clave, via, lotes] = fila.split('|'), [x, z] = clave.split(',').map(Number), calle = via.replace('*', ''), cota = Math.round(altitude(x, z))
  return { x, z, calle: calle || 'LADERA OESTE', sinEje: calle === via, adoquin: adoquinadas.has(calle), desde: '', hasta: '', ...opciones, predios: lotes.split(' ').map((c, j) => lote(c, 1 + k * 131 + j * 17, cota)) }
})
