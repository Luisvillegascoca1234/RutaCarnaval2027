import { acera, cuadra, predio } from './predios'
import { crema } from './mercadoLopezPiezas'

// Manzana del Mercado Fermín López, el «mercado de arriba»: Washington,
// Ayacucho y Cochabamba. La cara de Presidente Montes se declara en
// cochabambaOeste.js. Anchos medidos sobre los alzados rectificados de las
// panorámicas de julio y agosto de 2015 (ver fuentes-centro.md), de norte a
// sur en Washington y de oeste a este en las otras dos calles.
//
// Las alas siguen la rasante, como la cornisa corrida del edificio. Las
// portadas, la iglesia y las casas quedan a nivel.
const base = { plainRoof: true, customRoof: true, sinPlaca: true, sinBajante: true, roof: 'flat' }
const libre = { ...base, customBlock: true, muroHasta: 0 }
const nave = (ancho, estilo, alto) => predio(ancho, estilo, alto, crema, [], { ...base, sinPlaca: false, fondo: 8 })
const propio = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { ...libre, nivelar: true, ...extras })

export const mercadoLopez = [
  ...cuadra('WASHINGTON', 'COCHABAMBA', 'AYACUCHO',
    // Acera este: esquina curva, ala norte, portada y ala sur.
    acera(-1065.49, 922.25, [
      propio(5.6, 'esquinaNOMLop', 5.3, crema, { nivelar: false }),
      nave(32.9, 'alaNorteWashMLop', 5.3),
      propio(11.1, 'portadaWashMLop', 7.65, crema),
      nave(37.4, 'alaSurWashMLop', 5.3),
    ], { aparcar: [], postes: [28.5, 63.8], baldosas: true }),
  ),
  ...cuadra('AYACUCHO', 'WASHINGTON', 'PRESIDENTE MONTES',
    // Acera norte: las dos alas y la portada del mercado, el callejón de
    // puestos, el edificio blanco, la torre de Santo Domingo y BancoSol.
    acera(-983.78, 952, [
      nave(22, 'alaOesteAyaMLop', 6.2),
      propio(10.2, 'portadaAyaMLop', 8.2, crema),
      nave(30, 'alaEsteAyaMLop', 6.2),
      propio(5, 'callejonAyaMLop', 3.4, 0x3a9a58),
      propio(10.1, 'edificioBlancoMLop', 12.5, 0xe6e2d5),
      propio(6.4, 'iglesiaDomingoMLop', 21, 0xcdb489),
      predio(7.3, 'bancoSolMLop', 9, 0xdcab62, [], { ...base, sinPlaca: false, nivelar: true, customRoof: false }),
    ], { aparcar: [], arboles: [12.2, 16.9, 39.8, 52.8], copas: ['bare', 'bare', 'bare', 'bare'], postes: [36, 57.8], baldosas: true }),
  ),
  ...cuadra('COCHABAMBA', 'WASHINGTON', 'PRESIDENTE MONTES',
    // Acera sur: cierre de la esquina curva, alas y portada del mercado, boca
    // norte del callejón, la casa beige y la casa republicana de Montes.
    acera(-1038.76, 840.31, [
      propio(4, 'esquinaNOCochaMLop', 5.3, crema),
      nave(17.7, 'alaOesteCochaMLop', 6.1),
      propio(9.8, 'portadaCochaMLop', 7.55, crema),
      nave(25.5, 'alaEsteCochaMLop', 6.1),
      propio(8.1, 'callejonCochaMLop', 3.1, 0x8a8279),
      propio(14.7, 'casaBeigeMLop', 6.25, 0xd2c6ac),
      predio(8.6, 'casaRepublicanaMLop', 7.8, 0xf1ead8, [], { ...base, sinPlaca: false, nivelar: true, customRoof: false }),
    ], { aparcar: [], postes: [3.9, 51.5], pintados: [0, 1], baldosas: true }),
  ),
]
