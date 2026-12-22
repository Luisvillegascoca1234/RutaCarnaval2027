// Ayacucho entre Linares y Baptista: la rampa empedrada que une el mercado de
// arriba con la avenida del Socavón.
import { acera, cuadra } from './predios'
import { casa } from './juninMercado'
import { del, esquina, libre, propia } from './piezasLinaresMercado'

// No hay panorámicas dentro de la rampa: se ve entera, en oblicuo, desde el
// cruce de Linares (agosto de 2015). La torre, la casa ocre, la de adobe y la
// obra de ladrillo están observadas; las tres casas altas de la acera norte se
// ven de lejos. En la realidad acaba en unas gradas y aquí sube seguida. Los
// frentes de Baptista se estiman con la imagen satelital. Cada casa se nivela
// en su tramo: la rampa gana trece metros en cuarenta y seis.
const ayacucho = 'AYACUCHO', linares = 'LINARES', baptista = 'BAPTISTA'
const cotaTorre = [-1349.3, 834.3]
const techada = { customRoof: true, sinPlaca: true }
const chapa = (sube, vuelo, color, fondo) => ({ tipo: 'chapa', sube, vuelo, color, ...(fondo && { fondo }) })
const granate = 0x6b3431, pardo = 0x5a4034
const reja = (s, b, y0, h) => ['reja', s, b, h, pardo, y0, {}]
const ventana = (s, b, y0, h) => ['ventana', s, b, h, pardo, y0, {}]
const puerta = (s, b, h, c = pardo) => ['puerta', s, b, h, c, .1, {}]
const cortina = (s, b, h, c = 0xa9acaa) => ['cortina', s, b, h, c, .1, {}]
const estimada = (s0, s1, alto, color, vanos, o = {}) => casa(s0, s1, alto, color, { ...techada, tejado: chapa(.9, .25, 0x9b9088), zoc: [.6, 0x9b968b], vanos, ...o })

export const ayacuchoRampa = [
  ...cuadra(ayacucho, baptista, linares,
    // Acera sur: s=0 en Linares.
    acera(-1392.28, 818.72, del(
      propia(0, 18.3, 'rombosAyacuchoAyR', 19, 0xcb9a45, { ...libre, ...esquina, nivelar: cotaTorre }),
      propia(18.3, 23.6, 'calVencidaAyR', 3.3, 0xd9d4c6, libre),
      propia(23.6, 34, 'galeriaOcreAyR', 6, 0xe0b878, libre),
      propia(34, 45.75, 'porcheGrisAyR', 4.1, 0xb9c1c4, libre),
    ), { aparcar: [], postes: [27.6], arboles: [] }),
    // Acera norte: s=0 en Baptista.
    acera(-1345.36, 824.42, [
      propia(0, 2.6, 'muroPiedraAyR', 1.8, 0x9c8f7c, libre),
      propia(2.6, 10.8, 'vanoOscuroAyR', 8.3, 0xc9c3b6, libre),
      propia(10.8, 18.8, 'vanosChicosAyR', 6.2, 0xcbb99c, libre),
      propia(18.8, 21.5, 'rinconChapasAyR', 5.2, 0x8b8d8c, libre),
      propia(21.5, 28.5, 'triangulosAyR', 14.2, 0xb98a70, libre),
      propia(28.5, 38.2, 'adobeParchesAyR', 4, 0xe2dac6, libre),
      propia(38.2, 47.7, 'costadoMirandaAyR', 7.8, 0xe6dfcf, { ...libre, ...esquina, nivelar: [-1345.4, 824.4] }),
    ], { aparcar: [], postes: [20.4, 43.4], arboles: [] })),
  // Baptista a los dos lados de la rampa, acera este: estimada.
  ...cuadra(baptista, ayacucho, 'JUNÍN',
    acera(-1400.04, 870.07, [
      estimada(0, 9, 3, 0xe4e4df, [puerta(4.4, 1.6, 2.4, granate)], { tejado: chapa(.4, .1, 0x9b9088, 3) }),
      estimada(9, 24, 4.2, 0xb7a88c, [reja(11.6, 1.3, 1.1, 1.2), puerta(14.6, 1, 2.2), reja(17.6, 1.3, 1.1, 1.2), puerta(21.4, 1.7, 2.4)]),
      estimada(24, 33.5, 6.2, 0xc9d3d8, [ventana(26.2, 1.4, 3.7, 1.3), ventana(28.8, 1.4, 3.7, 1.3), ventana(31.4, 1.4, 3.7, 1.3), cortina(26.6, 2.3, 2.5), puerta(29.4, 1, 2.2), reja(31.6, 1.4, 1.1, 1.2)]),
      estimada(33.5, 42, 4.4, 0xd8c39c, [reja(35.4, 1.3, 1.1, 1.2), puerta(38, 1, 2.2, granate), reja(40.4, 1.3, 1.1, 1.2)]),
      estimada(42, 51.9, 5.8, 0xc98f72, [ventana(44, 1.3, 3.5, 1.2), ventana(47, 1.3, 3.5, 1.2), ventana(50, 1.3, 3.5, 1.2), cortina(44.4, 2.2, 2.4), puerta(47, 1, 2.2), cortina(49.9, 2.2, 2.4)], { tejado: chapa(1.3, .35, 0xa0523f) }),
    ], { aparcar: [14, 30, 44], postes: [24], arboles: [] })),
  // Acera oeste, al fondo de la rampa: s=0 en el sur.
  ...cuadra(baptista, ayacucho, 'JUNÍN',
    acera(-1407.29, 812.34, [
      estimada(44, 55.8, 6.6, 0xd9a94e, [ventana(46.4, 1.5, 4, 1.4), ventana(50, 1.5, 4, 1.4), ventana(53.4, 1.5, 4, 1.4), cortina(46.6, 2.3, 2.5), puerta(50, 1.1, 2.3, granate), reja(53.2, 1.5, 1.1, 1.2)], { tejado: chapa(1.2, .4, 0xd8b04a) }),
      estimada(30, 44, 4.4, 0xc07a5c, [reja(32.6, 1.3, 1.1, 1.2), puerta(36, 1, 2.2), reja(39, 1.3, 1.1, 1.2), puerta(42, 1.5, 2.3, granate)], { tejado: chapa(1.2, .35, 0xa8573f) }),
      estimada(18, 30, 5, 0xcfc8bb, [reja(20.4, 1.3, 1.1, 1.2), puerta(23.4, 1.7, 2.4), reja(27, 1.3, 1.1, 1.2)]),
      estimada(0, 18, 7, 0xdcdad3, [ventana(3, 1.6, 4.4, 1.4), ventana(7, 1.6, 4.4, 1.4), ventana(11, 1.6, 4.4, 1.4), ventana(15, 1.6, 4.4, 1.4), cortina(3.4, 2.6, 2.6), puerta(7.4, 1.1, 2.3), cortina(11, 2.6, 2.6, 0x4f6f8a), reja(15.2, 1.5, 1.1, 1.2)], { tejado: chapa(.8, .3, 0xb9bec0) }),
    ], { aparcar: [10, 38], postes: [28], arboles: [6, 20, 34, 49] }),
    acera(-1424.11, 807.89, [estimada(0, 17.45, 6.6, 0xd9a94e, [ventana(4, 1.5, 4, 1.4), ventana(9, 1.5, 4, 1.4), ventana(14, 1.5, 4, 1.4), reja(4, 1.5, 1.1, 1.2), reja(14, 1.5, 1.1, 1.2)], { tejado: chapa(1.2, .4, 0xd8b04a) })], { aparcar: [], postes: [], arboles: [], sinEje: true })),
  ...cuadra(baptista, 'AV. DEL MINERO', ayacucho,
    acera(-1390.18, 808.21, [
      estimada(0, 10.5, 9.6, 0xc4beb2, [ventana(2.4, 1.5, 6.9, 1.4), ventana(5.3, 1.5, 6.9, 1.4), ventana(8.2, 1.5, 6.9, 1.4), ventana(2.4, 1.5, 3.9, 1.4), ventana(5.3, 1.5, 3.9, 1.4), ventana(8.2, 1.5, 3.9, 1.4), cortina(2.6, 2.4, 2.6), puerta(5.6, 1.1, 2.3), cortina(8.3, 2.4, 2.6)]),
      estimada(10.5, 19.24, 3.6, 0xb39c80, [puerta(13, 1, 2.2), reja(16.2, 1.3, 1.1, 1.2)]),
    ], { aparcar: [], postes: [10], arboles: [] })),
]
