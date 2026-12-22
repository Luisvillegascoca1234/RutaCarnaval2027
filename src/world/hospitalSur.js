// Hospital General San Juan de Dios: los cuatro frentes de su manzana, entre
// San Felipe, Tarija, la vía de servicio y 6 de Octubre. Límite del recorrido.
import { alzaHospital } from './grade'
import { acera, cuadra, predio } from './predios'

// San Felipe y Tarija se midieron sobre panorámicas de julio y agosto de 2015
// rectificadas en el plano del muro; los primeros 45 m de 6 de Octubre, en
// oblicuo desde el cruce. El resto sale de la cubierta vista en el satélite
// (ver fuentes-centro.md). Todas las alturas son cotas sobre alzaHospital: de ahí la
// nivelación rígida, que deja cada pabellón a nivel sobre la ladera.
const pieza = (ancho, estilo, extras = {}) => predio(ancho, estilo, 8, 'blanco', [], {
  plainRoof: true, roof: 'flat', customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true, sinBajante: true, nivelar: { cota: alzaHospital }, ...extras,
})
const tramos = (estilo, ...cortes) => cortes.slice(1).map((b, i) => pieza(b - cortes[i], estilo, { tramo: [cortes[i], b] }))
const cerrada = { sinEje: true, sinInicio: true, sinFin: true, aparcar: [], postes: [], arboles: [] }
const chapa = 0xe4e5e2, gris = 0x8e9294

export const hospitalSur = [
  ...cuadra('SAN FELIPE', '6 DE OCTUBRE', 'TARIJA',
    acera(-962.3, 1799.2, [
      pieza(17, 'alaOesteHosS'),
      pieza(27.3, 'cuerpoHosS', { tramo: [38, 65.3] }),
      pieza(38, 'cuerpoHosS', { tramo: [0, 38] }),
      pieza(16, 'alaEsteHosS'),
    ], { arboles: [11.8, 18.8, 36, 65, 84.5, 92.5], poda: true, postes: [7.6, 50.7], aparcar: [], semaforo: 'inicio' })),
  ...cuadra('TARIJA', 'SAN FELIPE', 'ARCE',
    acera(-865.4, 1815.95, tramos('tarijaHosS', 0, 24, 45.7, 63.9, 90, 115.9).reverse(), { arboles: [], postes: [8, 37, 72, 106], aparcar: [58] })),
  ...cuadra('TARIJA', 'ARCE', 'ACCESO AL HOSPITAL',
    acera(-890, 1929.2, [pieza(35.2, 'muroHosS', { muro: { alto: 4.2, color: 0xa8957a, piedra: true } })], cerrada)),
  ...cuadra('ACCESO AL HOSPITAL', 'TARIJA', '6 DE OCTUBRE',
    acera(-897.4, 1963.6, [pieza(46.93, 'muroHosS', { muro: { alto: 2.5, porton: 2 } })], cerrada)),
  ...cuadra('ACCESO AL HOSPITAL', 'TARIJA', '6 DE OCTUBRE',
    acera(-943, 1952.5, [pieza(16.14, 'bloqueHosS', { bloque: { h: 18.9, fondo: 3, plantas: 1, forma: 'no', techo: gris, sube: .3, paso: 5 } })], cerrada)),
  ...cuadra('ACCESO AL HOSPITAL', '6 DE OCTUBRE', 'TARIJA',
    acera(-946.3, 1968.3, [22.4, 22.4].map((b, i) => pieza(b, 'bloqueHosS', { bloque: { h: 18.9, fondo: 11.6, plantas: 1, forma: 'dos', techo: gris, porton: i ? 2 : undefined } })), { arboles: [], postes: [12], aparcar: [24] })),
  // Chaflán curvo del pabellón, en tres lienzos.
  ...[[-990.6, 1961.65, 4.4], [-994.6, 1959.9, 3.61], [-996.6, 1956.9, 3.54]].flatMap(([x, z, b]) => cuadra('6 DE OCTUBRE', 'ACCESO AL HOSPITAL', 'SAN FELIPE',
    acera(x, z, [pieza(b, 'bloqueHosS', { bloque: { h: 18.9, fondo: 2.4, plantas: 1, forma: 'no', techo: gris, sube: .5, paso: 2.6, ancho: 1.1 } })], cerrada))),
  ...cuadra('6 DE OCTUBRE', 'SAN FELIPE', 'ACCESO AL HOSPITAL',
    acera(-996.1, 1953.4, [
      pieza(5.2, 'bloqueHosS', { bloque: { h: 13.7, fondo: 14, techo: 0xf0f0ec, forma: 'no', sube: 1.2 } }),
      pieza(20, 'bloqueHosS', { bloque: { h: 14.4, fondo: 11.5, plantas: 1, ciego: true, ancho: 2, paso: 4, techo: chapa, forma: 'dos', sube: 1.3, porton: 0 } }),
      pieza(20, 'bloqueHosS', { bloque: { h: 16, fondo: 11.5, plantas: 1, ciego: true, ancho: 2, paso: 4, techo: chapa, forma: 'dos', sube: 1.3 } }),
      pieza(20, 'bloqueHosS', { bloque: { h: 17.9, fondo: 11.5, plantas: 1, ciego: true, ancho: 2, paso: 4, techo: chapa, forma: 'dos', sube: 1.3 } }),
      pieza(11.77, 'bloqueHosS', { bloque: { h: 18.9, fondo: 11, plantas: 1, techo: gris, forma: 'no', sube: .8 } }),
    ], { arboles: [], postes: [20, 52], aparcar: [12, 31, 47] }),
    acera(-979.6, 1878.2, [
      pieza(20.8, 'octubreHosS'),
      ...tramos('emergenciasHosS', 20.8, 43, 66),
      pieza(14.87, 'bloqueHosS', { bloque: { h: 13.7, fondo: 14.5, techo: 0xf0f0ec, sube: 2.6 } }),
    ], { arboles: [27, 40, 53, 66], poda: true, postes: [20, 78], aparcar: [12, 33, 46] })),
]
