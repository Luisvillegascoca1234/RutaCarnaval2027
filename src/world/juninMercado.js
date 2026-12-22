// Mercado de arriba: Junín entre Camacho y La Plata.
import { acera, cuadra, predio } from './predios'

// Predios medidos uno a uno sobre las panorámicas de agosto de 2015,
// rectificadas en el plano de cada acera (ver fuentes-centro.md). La acera
// sur entre Camacho y Washington la declara mierPetot.js. En el solar de
// ladrillo y en la esquina noroeste de Washington el satélite reciente
// enseña obra nueva cuya fachada no consta: se conserva lo documentado.
const jun = 'JUNÍN', cam = 'CAMACHO', wash = 'WASHINGTON', montes = 'PRESIDENTE MONTES', plata = 'LA PLATA'

// Posiciones en metros desde el extremo izquierdo de la acera, mirando
// desde la calle: el oeste en la acera norte y el este en la sur. Aquí se
// pasan a la fracción del frente. `ancho` corrige los predios de esquina,
// cuyo chaflán real no existe en las esquinas vivas del trazado.
const ejes = ['pilastras', 'bajantes', 'placas', 'tanques', 'chimeneas', 'tigos', 'medidores', 'manchas', 'zaguanes', 'banderas', 'colgantes', 'platos', 'cables', 'forjas', 'frontones', 'tubos', 'aletas']
const tramos = ['pinta', 'garabatos', 'zocs', 'desconchones', 'faldones', 'lineas', 'afiches', 'letreros', 'toldos', 'moldurasRotas']
export const casa = (s0, s1, alto, color, datos = {}, estilo = 'casaJunM') => {
  const w = s1 - s0, f = (s) => (s - s0) / w, { ancho = w, ...d } = datos
  for (const k of ['vanos', 'textos']) if (d[k]) d[k] = d[k].map(([t, s, ...resto]) => [t, f(s), ...resto])
  for (const k of ejes) if (d[k]) d[k] = d[k].map(([s, ...resto]) => [f(s), ...resto])
  for (const k of tramos) if (d[k]) d[k] = d[k].map(([a, b, ...resto]) => [f(a), f(b), ...resto])
  if (d.trazos) d.trazos = d.trazos.map(([puntos, ...resto]) => [puntos.map(([s, y]) => [f(s), y]), ...resto])
  return predio(ancho, estilo, alto, color, [], { nivelar: true, sinBajante: true, plainRoof: true, tramoJunin: [s0, s1], ...(d.tejado && { customRoof: true }), ...d })
}
const propio = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }

// Paleta observada.
const roble = 0x5b4032, miel = 0xa8713d, granate = 0x6b2f2c, tiza = 0xf4f1e8
const cola = 0xc4202b, marino = 0x23306b, tinta = 0x26282c, gema = 0x2438a0, piedra = 0x9c9486
const teja = 0xb08468
const mamposteria = (h, c = 0x9a8d78) => [h, c, 'mamposteria']
// Ventana de madera sobre alféizar y puerta de tablero con su número.
const alta = (s, b, y0, h, c = roble, o = {}) => ['ventana', s, b, h, c, y0, { poyo: 0xe7e2d4, ...o }]
const enrejada = (s, b, y0, h, c = roble, o = {}) => ['reja', s, b, h, c, y0, { reja: 0xeeece4, ...o }]
const puerta = (s, b, h, c = granate, o = {}) => ['puerta', s, b, h, c, .1, o]

export const juninMercado = [
  // Camacho–Washington, acera norte (b219): murales de Tigo en la esquina,
  // la veterinaria, la tapia azul, la casa de ladrillo con galería y las
  // tres fachadas de bajo gris hasta la casona de adobe de Washington.
  ...cuadra(jun, cam, wash,
    acera(-1105.68, 1011.29, [
      casa(.5, 13.7, 3.75, gema, {
        ancho: 10.8, retiro: -.25, zoc: mamposteria(.4), fondo: 6, tejado: { tipo: 'teja', sube: 1.35, vuelo: .1, color: teja },
        pinta: [[.5, 2.9, 0, 3.75, 0xa9a6a0]],
        vanos: [enrejada(1.7, 1.3, .95, 1.35, 0x6a2a26, { reja: 0x3a3230 }), enrejada(5.1, .8, .5, 1.75, 0x8f2f2a, { reja: 0x7a2a28 }), enrejada(10.15, .95, .45, 1.8, 0x8f2f2a, { reja: 0x7a2a28 }),
          ['tablas', 12.95, 1.0, 2.15, 0x74262a, .1, { num: '994' }]],
        tigos: [[3.75, 1.75, .5, { burbujas: null }], [7.85, 1.85, .9], [11.45, 1.95, .8, { burbujas: 'alto' }]],
        medidores: [[12.1, .75]], desconchones: [[3, 13.6, .4, .75, 14, 0x9b9a98]],
      }, 'tigoJunM'),
      casa(13.7, 20.6, 3.85, 0xe9e5da, {
        ancho: 6.5, zoc: mamposteria(.45, 0xa89c88), tejado: { tipo: 'chapa', sube: .9, vuelo: .3, color: 0xa39b90, parches: [[.55, .95, .1, .9, 0xc2bdb2]] },
        pinta: [[16.6, 20.45, .9, 3.4, 0xf3f2ee]], placas: [[15.95, 1.72, .92, 1.3, 0xf0eee6]],
        lineas: [[16.6, 20.45, .9, 3.41, 2.5, 0x55585a]],
        vanos: [puerta(14.4, .95, 2.25, 0x9a7a55, { mont: .3 }), puerta(17.5, .9, 2.3, 0x9a7a55)],
        textos: [['CONSULTORIO MÉDICO', 15.15, 3.22, 2.4, .2, marino, { d: .02 }], ['VETERINARIO', 15.15, 2.97, 1.9, .2, marino, { d: .02 }], ['"HOLLIVET"', 15.2, 2.66, 1.9, .28, cola, { d: .02 }],
          ...['VACUNAS', 'CIRUGÍA', 'TRATAMIENTOS', 'PELUQUERÍA', 'ANÁLISIS', 'INYECTABLES'].map((t, i) => [t, 15.95, 2.24 - i * .2, .8, .12, i % 2 ? cola : tinta, { d: .036 }]),
          ['CONSULTORIO', 19.1, 2.95, .8, .11, marino, { d: .02 }]],
        afiches: [[18.8, 19.4, 2.2, 2.75, 0xf3f2ee, [['a', .5, .5, .4, .4, 0x2f6f9c], ['o', .5, .5, .22, 0, 0x2f6f9c]], .02]],
        garabatos: [[18.7, 19.9, 1.3]], medidores: [[15.6, .75, .3, .4, 0x4a4744]],
      }),
      casa(20.6, 27.75, 3.2, gema, {
        ancho: 6.8, fondo: .4, zoc: [.12, 0x8a8a86], tejado: { tipo: 'teja', sube: .22, vuelo: .2, color: teja, fondo: .7 },
        vanos: [['chapa', 23.85, 2.1, 2.65, 0x24409c, .05, { hojas: 2 }], ['tablas', 26.7, 1.15, 2.6, 0x3a5596, .1, { mont: .35, hojas: 2 }]],
        tigos: [[21.75, 1.55, .92], [25.55, 1.75, .5, { burbujas: 'alto' }]], medidores: [[25.3, .95], [25.4, .4]],
        desconchones: [[20.7, 27.6, .15, .7, 8, 0x8f93a8]],
      }),
      casa(27.75, 38.2, 8.3, 0xd9b48c, {
        ...propio, ancho: 9.9, zoc: [.5, 0x6d4a3c], pinta: [],
        vanos: [...[[29.2, 1.05], [32.55, 1.4], [35.7, 1.25]].map(([s, b]) => ['tablas', s, b, 1.95, 0x7a4a38, .62, { marco: 0xe7cfac, ancho: .1, hojas: 1 }]),
          ...[[30.95, 1.1], [34.1, 1.1], [37.15, 1.1]].map(([s, b]) => puerta(s, b, 2.75, 0x7a4a38, { mont: .4, hojas: 1 }))],
        medidores: [[36.4, .55]],
      }, 'ladrilloJunM'),
      casa(38.2, 53.2, 8.1, 0xe9e6de, {
        ancho: 14, pinta: [[38.2, 53.2, .9, 2.98, 0x7c8278]], zoc: [.9, 0x767c73, 'baldosa'], remate: 'pretil', remateColor: 0xf0ede4,
        bandas: [[3.08, .2, 0xf1efe8, .42], [6.75, .14, 0xf1efe8, .16], [3.78, .1, 0xc9b592, .12], [5.52, .1, 0xc9b592, .12]],
        vanos: [enrejada(42.6, 1.95, 3.92, 1.5, miel, { hojas: 4 }), enrejada(45.95, 2.1, 3.92, 1.5, miel, { hojas: 4 }), enrejada(49.3, 2.2, 3.92, 1.5, miel, { hojas: 4 }),
          puerta(38.95, .8, 2.6, miel, { mont: .3 }), puerta(41.0, 1.45, 2.75, miel, { mont: .45 }), enrejada(45.7, 1.75, .95, 1.7, 0xc9c6bd, { marco: 0xeceae2, ancho: .08, hojas: 3 }),
          ['cortina', 49.25, 2.3, 2.85, 0xdcd9d0, .1], puerta(52.5, .95, 2.65, 0x9a4a2a, { mont: .3 })],
        letreros: [[44.75, 46.6, 2.72, 2.94, 0xe9e6de, [['EMPRESA MINERA', .13, tinta]], .05]], medidores: [[51.6, 1.45], [40.1, 1.5]],
        manchas: [[47.2, 7.45, 9, .35, 0xb7ae9c]],
      }),
      casa(53.2, 63.1, 8.2, 0x9c9a86, {
        ancho: 9.3, pinta: [[53.2, 63.1, .9, 2.95, 0x7c8278]], zoc: [.9, 0x767c73, 'baldosa'], remate: 'losa', remateColor: 0xe9e5da, bandas: [[7.72, .14, 0xe9e5da, .2]],
        tejado: { tipo: 'teja', sube: .45, vuelo: .42, color: 0xcdb9a4 },
        vanos: [alta(56.05, 1.75, 4.1, 1.45, miel, { hojas: 3, cuadros: 3, poyo: 0xf1efe8 }), alta(59.35, 1.95, 4.1, 1.45, miel, { hojas: 3, cuadros: 3, poyo: 0xf1efe8 }),
          enrejada(56.05, 1.75, 1.0, 1.65, miel, { marco: 0xeceae2, ancho: .07, hojas: 3 }), enrejada(59.35, 1.95, 1.0, 1.65, 0xc9c6bd, { marco: 0xeceae2, ancho: .07, hojas: 3 }),
          puerta(62.45, 1.15, 2.6, 0x7b2f1e, { mont: .3 })],
        afiches: [[61.1, 62.0, 4.85, 5.75, 0x9c9a86, [['o', .5, .5, .45, 0, 0xf1efe8], ['o', .5, .5, .36, 0, 0x6c7376]], .012]], medidores: [[53.9, .75, .36, .46]],
      }),
      casa(63.1, 76.9, 8.2, 0xc2a891, {
        ancho: 12.9, pinta: [[63.1, 76.9, .9, 2.95, 0x7c8278]], zoc: [.9, 0x767c73, 'baldosa'], remate: 'losa', remateColor: 0xe9e5da, bandas: [[7.72, .14, 0xe9e5da, .2]],
        tejado: { tipo: 'teja', sube: .45, vuelo: .42, color: 0xcdb9a4 }, bajantes: [[63.35, 3, 7.7, 0x8f8a80]],
        vanos: [alta(65.55, 2.25, 4.5, 1.5, miel, { hojas: 3, cuadros: 3, poyo: 0x6f5a4c }), alta(71.0, 1.35, 4.5, 1.5, miel, { hojas: 2, cuadros: 3, poyo: 0x6f5a4c }), alta(74.7, 2.2, 4.5, 1.5, miel, { hojas: 3, cuadros: 3, poyo: 0x6f5a4c }),
          enrejada(65.65, 2.1, 1.0, 1.7, miel, { hojas: 3, tile: 'cortina', marco: 0xeceae2, ancho: .07 }), enrejada(71.0, .75, 1.0, 1.7, miel, { tile: 'cortina', marco: 0xeceae2, ancho: .07 }),
          puerta(68.6, 1.2, 2.8, miel, { mont: .3, num: '918' }), ['porton', 74.8, 2.8, 2.95, 0xa07a4c, .1, { mont: .32, cuart: 4 }]],
        afiches: [[68.1, 69.1, 5.1, 6.1, 0xc2a891, [['o', .5, .5, .46, 0, miel], ['o', .5, .5, .36, 0, 0xb9c2c6]], .012]], medidores: [[63.6, 1.4]], placas: [[65.65, 1.85, 2.0, 1.6, 0x7a2a3a, .047], [71.0, 1.85, .66, 1.6, 0x7a2a3a, .047]],
      }),
      casa(76.9, 85, 5.4, 0xc49d76, {
        ancho: 6.8, zoc: [.95, 0xa8957c, 'piedra'], tejado: { tipo: 'chapa', sube: 1.7, vuelo: .55, color: 0x9a7d68, agua: 'der' }, sinPlaca: true,
        pinta: [[78, 85, .95, 2.6, 0xe6e1d4], [83.6, 85, .95, 3.4, 0xc9b27a]],
        vanos: [puerta(79.5, 1.5, 3.1, 0x4f2f28, { mont: .75 }), ['tijera', 83.2, 1.1, 2.55, 0x5a3a30]],
        desconchones: [[78, 84.9, 2.5, 3.7, 34, 0xeae4d6], [78, 84.9, 3.0, 4.2, 12, 0xa9835f], [80.8, 84.9, 1.0, 2.4, 9, 0x9fb0b8]],
        cables: [[78.2, 4.2, 5.0]],
      }, 'adobeJunM'),
    ], { aparcar: [22, 41.5, 62], postes: [3.6, 36.5, 70] }),
  ),

  // Washington–Presidente Montes: el colegio Mariscal Sucre, el solar de
  // ladrillo y la casa verde de la esquina (b427), y enfrente las casas de
  // El Hornito, de la galería de madera y de las fotocopias (b217).
  ...cuadra(jun, wash, montes,
    acera(-1014.97, 1043.09, [
      casa(7.5, 48.9, 12.1, 0xeceae4, { ...propio, nivelar: [-1073.6, 1022.5] }, 'sucreJunM'),
      casa(48.9, 70.6, 3.4, 0xb8785e, {
        customRoof: true, fondo: .32, zoc: [.4, 0x9b948a], pinta: [[48.9, 70.6, .4, 3.4, 0xffffff, 'ladrillo']],
        pilastras: [49.1, 53.6, 57.6, 62.6, 66, 70.45].map((s) => [s, .24, 0x9c9589, .07]), bandas: [[3.42, .08, 0xa9a196, .07]],
        medidores: [[62.55, 1.7, .36, .46, 0xdedcd4]],
        garabatos: [[50.2, 51.8, 1.7, 0x5a4a63], [54.2, 56.2, 1.75], [63.2, 65.4, 1.45], [66.5, 68.6, 1.6], [68.9, 70.2, 1.5, 0x3a4a63]],
      }, 'muroJunM'),
      casa(70.6, 95, 8.7, 0x6b9280, {
        nivelar: [-1022.5, 1040.4], alturaPlaca: 5.35, zocs: [[70.6, 82.9, .95, 0x857a72], [82.9, 95, .9, 0x4f7a66]],
        tejado: { tipo: 'onda', sube: 2.3, vuelo: .75, color: 0x8a7464, agua: 'der', fascia: [.2, 0xb58a4e] }, tabla: 0xb58a4e,
        pinta: [[82.9, 95, .9, 4.65, 0xb0605c], [76.7, 82.9, .95, 4.6, 0x8c8f80], [70.6, 76.7, .95, 1.6, 0x857a70]],
        moldurasRotas: [[70.6, 95, 4.75]],
        desconchones: [[70.8, 82.8, 4.9, 8.3, 22, 0x9fae9c], [83.2, 94.8, 1, 4.5, 24, 0xd3b0a6], [70.8, 82, .9, 1.7, 16, 0xb5aa9a], [83, 94.8, 5, 8.2, 14, 0x9fae9c]],
        vanos: [...[72.65, 75.65].map((s) => ['balconera', s, 1.35, 3.0, 0xe4d9bd, 4.95, { marco: 0xcdb994, ancho: .14 }]),
          ...[79.05, 84.8, 88.4].map((s) => alta(s, 1.45, 6.05, 1.7, 0xe4d9bd, { marco: 0xeceade, ancho: .1, cuadros: 3 })), alta(92.6, 1.5, 6.05, 1.7, 0xe4d9bd, { marco: 0xeceade, ancho: .1, cuadros: 3 }),
          puerta(72.65, 1.7, 3.35, 0x7a4e36, { mont: .7, cuart: 3, marco: 0x8c8f80, ancho: .14 }), ['reja', 75.9, 1.35, 2.75, 0x4a3a34, .15, { reja: 0x2f2d2c }], puerta(79.4, 1.6, 3.3, 0xe4e2da, { mont: .55 }),
          ['tienda', 89.6, 3.2, 1.85, 0xd8d4c8, .8, { tile: 'gastronomia' }], ['tijera', 93.4, 1.7, 2.75, 0x8a3a34, .1]],
        placas: [[74.2, 3.5, .42, .42, 0x2f6fae], [74.55, 1.45, .75, .7, 0xe2dfd6, .05], [84.2, 1.7, .5, .4, 0x55302e], [85.1, 2.1, .5, .35, 0x55302e]],
        afiches: [
          [76.75, 78.45, .95, 4.1, 0xe9e6da, [['p', .5, .86, 1, .2, 0xd98a86], ['SERIGRAFÍA', .5, .7, .92, .2, 0x2f4f8a], ['TIGRE', .5, .52, .8, .26, 0xd97a2e], ['p', .5, .36, .94, .1, 0x2f6fae], ['PINCELES', .5, .36, .86, .2, tiza], ['p', .5, .13, .94, .2, 0xe0b52e], ['UHU', .5, .13, .8, .42, tinta]]],
          [78.95, 80.0, .5, 2.4, 0xf0eee6, [['p', .5, .96, .9, .06, cola], ['CASA', .5, .86, .86, .24, tinta], ['p', .5, .56, .9, .4, cola], ['l', .1, .4, .55, .72, 0x2f4f8a], ['l', .55, .72, .8, .38, 0x2f4f8a], ['l', .02, .42, .98, .5, 0xe0b52e], ['p', .5, .2, .9, .2, 0x2f4f8a], ['ACRI', .5, .25, .6, .14, tiza], ['COLOR', .5, .15, .74, .14, tiza]], .066],
          [80.35, 82.85, 1.0, 4.5, 0x9cc7d2, [['p', .5, .85, 1, .3, 0xdfe6df], ['o', .16, .86, .14, 0, 0xe07a5a], ['o', .34, .93, .12, 0, 0xe0b52e], ['o', .8, .82, .15, 0, 0x7fae5a], ['ACRILEX', .52, .85, .7, .32, cola], ['p', .3, .5, .42, .3, 0xe6d3a8], ['p', .3, .67, .3, .05, 0x3f7fa5], ['TINTA', .3, .54, .34, .16, 0x2f4f8a], ['ACRÍLICA', .3, .47, .36, .14, 0x2f4f8a], ['o', .3, .39, .1, 0, 0xd97a2e], ['p', .8, .48, .38, .42, 0xf0eee6], ['MATERIAL DE', .8, .64, .34, .11, tinta], ['ESCRITORIO', .8, .59, .34, .11, tinta], ['TINTAS', .8, .5, .26, .11, cola], ['CARTULINAS', .8, .44, .33, .11, tinta], ['PINTURAS', .8, .38, .3, .11, tinta], ['p', .5, .09, 1, .16, 0xe9e6da], ['IMPRIMAX', .52, .09, .84, .36, tinta]]],
        ],
        letreros: [[75.1, 76.7, 2.98, 3.3, 0xb52d30, [['SATURNO', .2, tiza]], .08], [91.7, 94.9, 3.2, 4.4, 0xe9e5c4, [['PIZZAS', .11, 0x4a5a2a, .44, -1.0], ['TORTAS', .11, 0x4a5a2a, .27, -1.0], ['EMPANADAS', .1, 0x4a5a2a, .1, -.9], ['PASTELERÍA', .1, 0x4a5a2a, -.06, -.9], ['CARUSO', .16, 0xa3303a, -.1, .45], ['PIZZERÍA', .1, 0xa3303a, -.34, .45], ['COCA-COLA', .1, 0xc4202b, .3, 1.0]], .12]],
        textos: [['GRAN CARUS', 89.6, 1.9, 2.0, .26, 0x3fae5a, { d: .1 }]], tubos: [[84.3, 2.8, 4.7]], garabatos: [[85.6, 87.2, 1.5, 0xd9c9c4], [74, 74.9, 1.0]],
      }),
    ], { aparcar: [58, 66, 78], postes: [12.4, 41.8, 72.5], semaforo: 'inicio' }),
    acera(-1098.66, 1024.98, [
      casa(60.8, 77.3, 5.3, 0xe6e6e3, {
        testero: 3.9, zoc: [.75, 0xb3aea4], tejado: { tipo: 'chapa', sube: 1.7, vuelo: .55, color: 0x9c8a7a, agua: 'der', fascia: [.14, 0x5b4636] }, tabla: 0x5b4636,
        pinta: [[63.75, 67.15, .1, 3.7, 0xd87a42], [60.8, 77.3, 3.9, 5.3, 0xd6cfc0]],
        bajantes: [[61.05, .2, 5.1, 0xc9cac6], [67.55, .2, 5.1, 0xc9cac6], [71.1, .2, 5.1, 0xc9cac6], [76.4, .2, 5.1, 0xc9cac6]],
        vanos: [puerta(62.4, 1.1, 2.75, 0x74484a, { marco: 0xe2ded2, ancho: .12 }), ['cortina', 65.45, 1.7, 2.45, 0x8a4a48, .1], ['tienda', 69.55, 1.35, 2.65, 0x5a5248, .1, { tile: 'libros' }],
          enrejada(74.7, 1.2, 1.1, 1.35, 0x2f6a62, { reja: 0x2f7a6e })],
        letreros: [[63.9, 67, 2.72, 3.1, 0x2f3f8a, [['PRENDAS DE VESTIR', .22, 0xe9d25a]], .06], [68.55, 70.75, 2.95, 3.75, 0x8fc4d2, [['FOTOCOPIAS', .3, 0xe6c63c, .16], ['MATERIAL ESCOLAR', .16, marino, -.2]], .1]],
        colgantes: [[71.6, 2.7, 3.9, .15, .6, 0xe9e9e2, [['FOTOCOPIAS', .11, 0x2f3f8a]], { vertical: true }]],
        afiches: [[66.45, 66.95, 1.0, 1.7, 0xeceae2, [['p', .5, .7, .7, .3, 0x9ab6c8]]]], garabatos: [[67.8, 68.6, 1.3], [71.8, 74, 1.0], [71.6, 73.4, 1.6, 0x4a5a78], [75.6, 76.2, 1.4]],
        desconchones: [[60.9, 77.2, 3.6, 4.6, 26, 0xcfc8ba], [68, 77, .75, 1.6, 12, 0xcfc9bc]], medidores: [[63.4, 1.6, .3, .36, 0x3f5a48]],
      }),
      casa(43.1, 60.8, 5.2, 0x9c8480, {
        zoc: [.9, piedra, 'piedra'], tejado: { tipo: 'chapa', sube: 1.6, vuelo: .5, color: 0xa79a8c, parches: [[.4, .62, .1, .9, 0xb8ad9f]] }, tabla: 0xc9bfae,
        bandas: [[4.98, .16, 0xe4dccd, .2], ...[1.0, 1.56, 2.12, 2.68, 3.24, 3.8, 4.36].map((y) => [y, .055, 0xe9e4da, .03])], pilastras: [[43.35, .3, 0xe4dccd, .08]],
        vanos: [['tijera', 46.2, 1.2, 2.95, 0x7a2b28, .1, { marco: 0xe9dfca, ancho: .24 }], ['tienda', 49.7, 1.15, 2.95, 0x9a9890, .1, { tile: 'telas', marco: 0xe9dfca, ancho: .24 }],
          ['porton', 53.95, 2.45, 2.55, 0x8a6a48, .1, { marco: 0xe9dfca, ancho: .3, dintel: 0xe9dfca, sube: .34, cuart: 3 }], ['tijera', 58.5, 1.25, 2.85, 0x3f3a38, .1, { marco: 0xe9dfca, ancho: .24 }]],
        letreros: [[48.85, 50.6, 3.5, 4.45, 0x2f3a78, [['CINTHIEL', .19, 0xe4e2ee, .32], ['NOVIAS', .13, 0x6fc4c0, .11], ...['NOVIAS', 'QUINCEAÑERAS', 'TRAJES FOLKLÓRICOS', 'VELOS Y BOUQUETS'].map((q, n) => [q, .065, 0xe4e2ee, -.06 - n * .1])], .1]],
        colgantes: [[51.75, 3.1, 4.35, .15, 1.5, 0x55565c, [['ENTEL', .34, 0x8b8c92, .28], ['RECARGA', .17, tiza, -.08], ['VENTA DE TARJETAS', .09, tiza, -.36]]]],
        garabatos: [[50.8, 51.8, 1.4, 0xe4dccd], [56.2, 57.4, 1.6], [59.4, 60.4, 1.5]], medidores: [[55.9, 1.45, .4, .3, 0xe4e2da], [57.3, 1.5]],
      }),
      casa(24.1, 43.1, 8.9, 0xe6e8ea, {
        zoc: [.85, 0xa8a59c, 'piedra'], tejado: { tipo: 'chapa', sube: 1.6, vuelo: .6, color: 0xb9b6ae }, tabla: 0xdedbd2,
        pilastras: [24.4, 27.85, 30.25, 37.0, 39.6, 42.85].map((s) => [s, .34, 0xb5b2aa, .1]), bandas: [[4.12, .14, 0xd6d3ca, .12]], bajantes: [[24.75, .3, 8.4, 0x8f9391], [42.5, .3, 8.4, 0x8f9391]],
        vanos: [...[26.4, 29.1, 38.3, 40.9].map((s) => ['ventana', s, 1.0, 1.75, 0x7a5a48, 4.75, { marco: 0xc9c5ba, ancho: .14 }]),
          ['tablas', 29.05, 1.2, 2.45, 0x84524c, .55, { marco: 0xb9b4a6, ancho: .2, hojas: 2 }],
          ['puerta', 32.4, 1.35, 3.0, 0x6a4030, .1, { mont: .5, marco: 0xb9b4a6, ancho: .24 }], ['tablas', 35.35, 1.15, 2.95, 0x84504a, .1, { marco: 0xb9b4a6, ancho: .24, hojas: 2 }],
          ['tablas', 38.2, 1.2, 2.45, 0x84524c, .55, { marco: 0xb9b4a6, ancho: .2, hojas: 2 }], ['puerta', 41.0, 1.25, 2.95, 0x77503a, .1, { mont: .4, marco: 0xb9b4a6, ancho: .24 }]],
        zaguanes: [[26.45, 1.15, 2.35, 0x4a3a30]], placas: [[26.45, 2.5, 2.0, 1.9, 0xb9b4a6, .01], [25.75, 1.2, .24, 2.3, 0xb9b4a6, .03], [27.15, 1.2, .24, 2.3, 0xb9b4a6, .03]],
        toldos: [[25.65, 27.35, 2.45, 3.75, .58, 0x3aa653, [['EL FONDITO', .34, 0xf2efd8, .06], ['PENSIÓN', .15, 0xf0d23a, -.32]], { frente: .95, faldon: 0xe0a92e }]],
        letreros: [[40.3, 41.75, 1.72, 1.95, 0xe6e4dc, [['CLAUSURADO', .13, cola]], .1]], garabatos: [[33.4, 34.4, 1.4, 0xb05a78], [30.2, 31.2, 1.35, 0xb05a78], [36.3, 37.2, 1.6, 0x3a7fae]],
      }, 'galeriaJunM'),
      casa(9.7, 24.1, 6.9, 0xc9a592, {
        zocs: [[9.7, 24.1, 1.0, 0xa9a69c, 'baldosa']], remate: 'pretil', remateColor: 0xf0eee6, chimeneas: [[16.2, .55, 0xd8d3c6]],
        pinta: [[9.7, 24.1, .9, 2.55, 0xe6e2dc]],
        vanos: [...[10.8, 12.95, 15.3, 17.8, 20.1, 22.3].map((s) => ['ventana', s, 1.15, 1.0, 0xf0efe9, 4.2, { marco: 0xf4f3ec, ancho: .1, hojas: 3 }]),
          puerta(10.75, 1.2, 2.45, 0xe9e8e2, { marco: 0xf4f3ec, ancho: .14 }),           puerta(20.1, 1.0, 2.5, 0xeceae4, { hojas: 2, marco: 0xf4f3ec, ancho: .14 }),
          ['tablas', 22.5, 1.4, 1.65, 0xe4e3dd, .95, { marco: 0xf4f3ec, ancho: .14 }]],
        zaguanes: [[13.15, 1.0, 2.5, 0xe4e2da]], frontones: [...[10.8, 12.95, 15.3, 17.8, 20.1, 22.3].map((s) => [s, 5.28, 1.5, .24]), [13.15, 2.78, 1.4, .26], [15.3, 2.78, 1.85, .28], [17.6, 3.02, 2.4, .1], [20.1, 2.78, 1.4, .26], [22.5, 2.78, 1.8, .28]],
        afiches: [[14.5, 16.1, .95, 2.72, 0xb8322e, [['p', .5, .9, 1, .2, 0x8a2426], ['o', .5, .48, .3, 0, 0xd9a09a], ['o', .5, .48, .22, 0, 0x6a2a24], ['p', .42, .5, .05, .16, 0xe0b06a], ['p', .5, .52, .05, .18, 0xe0b06a], ['p', .58, .5, .05, .16, 0xe0b06a], ['SALTEÑAS TUCUMANAS', .5, .78, .8, .14, 0x2a1d1a], ['EL HORNITO', .5, .22, .9, .26, 0xe8dfae]]]],
        garabatos: [[21.95, 23.05, 1.6, 0x7fa9a4]], placas: [[11.75, 2.2, .16, .34, 0xb52d30, .1]],
      }, 'hornitoJunM'),
      casa(-8, 9.7, 8.4, 0xe6e6e4, {
        zoc: [.9, 0x8f98a4], remate: 'pretil', remateColor: 0xe4ded0, bandas: [[4.12, .22, 0xe2ddd2, .16], [8.22, .16, 0xe2ddd2, .14]],
        pinta: [[-8, 4.6, .9, 4.0, 0xc6d3ca], [-8, -7.2, .9, 4.0, 0xa9c9ba], [4.6, 9.7, .9, 4.0, 0xe8e7e4]],
        bajantes: [[9.45, .3, 8.2, 0xb9b8b2]],
        vanos: [...[-5, -.4, 4, 7.2].map((s) => enrejada(s, 1.35, 5.1, 1.35, 0x5a3a2e, { reja: 0x3a2c28, hojas: 2 })), enrejada(1.2, 1.2, 1.35, 1.65, 0x5a3a2e, { reja: 0x3a2c28 }),
          puerta(-2.1, 1.2, 2.75, 0x4f3a32, { mont: .4 }), puerta(3.7, 1.35, 2.9, 0x6a4a48, { mont: .2, num: '807' }), ['tienda', 6.95, 1.5, 2.75, 0x6a625a, .1, { tile: 'ferreteria' }], ['chapa', -6.4, 1.5, 2.1, 0x9aa09c, .8]],
        placas: [[5.05, 2.0, 1.0, 1.3, 0x8f9a9e], [5.1, 1.0, .5, .5, 0x9a9a92]],
        afiches: [[-7.1, -5.7, .85, 2.8, 0xb9b2a4, [['p', .3, .75, .4, .3, 0xd98a5a], ['p', .72, .68, .4, .34, 0xe6d36a], ['p', .3, .32, .45, .36, 0x7fa5c0], ['p', .74, .25, .36, .3, 0xe4e2da]], .045],
          [5.72, 6.12, 1.0, 2.85, 0xeeebe2, ['CUERINAS', 'TAPICES', 'TAPIZONES', 'LINÓLEOS', 'VARIOS', 'COLORES'].map((q, n) => [q, .5, .92 - n * .165, .9, .11, tinta])],
          [8.05, 9.35, .95, 2.75, 0xeeebe2, [['p', .5, .985, 1, .03, 0xb03a3a], ['p', .5, .015, 1, .03, 0xb03a3a], ['p', .02, .5, .04, 1, 0xb03a3a], ['p', .98, .5, .04, 1, 0xb03a3a],
            ...['ESPONJAS DE ALTA Y', 'BAJA DENSIDAD', 'POR LÁMINAS', 'COLCHONES DE ESPONJA', 'Y RESORTES', 'SOFÁ CAMAS', 'EMBUTIDOS EN', 'DIFERENTES', 'CALIDADES'].map((q, n) => [q, .5, .9 - n * .1, .86, .1, tinta])]]],
        textos: [['COPACABANA', 7.0, 3.38, 2.3, .34, 0x2a6cae], ['AGENCIA DISTRIBUIDORA', 7.0, 3.06, 2.5, .16, tinta], ['EMPRESA DE LUZ Y', 5.05, 2.55, .9, .08, 0x4a4a4a, { d: .04 }], ['FUERZA ELÉCTRICA', 5.05, 2.43, .9, .08, 0x4a4a4a, { d: .04 }]],
        tigos: [[-.55, 2.35, .3, { burbujas: null, d: .05 }]],
        colgantes: [[-3.1, 2.75, 3.5, .15, 1.15, 0x3a4a3e, []]],
        trazos: [[[[-5.6, 3.7], [-5.1, 3.75], [-4.5, 3.1], [-3.9, 2.95], [-3.4, 3.35], [-3, 3.4], [-2.6, 2.95], [-2.4, 3.3], [-2, 2.95]], 0x8fa9c4, .06], [[[-5.6, 3.7], [-5.2, 3.35], [-4.6, 2.75], [-3.9, 2.65], [-3.2, 3.05]], 0x8fa9c4, .05], [[[2, 3.0], [2.4, 3.5], [2.9, 3.35], [3.1, 2.95]], 0x9ab4c0, .04]], desconchones: [[1, 9.4, 7, 8.1, 46, 0xb9ac98], [-7.8, 1, 4.5, 8, 30, 0xc4b8a4], [1.8, 9.4, 2.4, 3.8, 26, 0xcfc7b8]],
      }),
    ], { aparcar: [20, 38, 56], postes: [15.6, 47, 76.5], semaforo: 'fin' }),
  ),

  // Presidente Montes–La Plata, acera norte (b433): la esquina de Nivea,
  // la clínica dental, los bufetes, el supermercado Global y la casona del
  // Banco Unión.
  ...cuadra(jun, montes, plata,
    acera(-918.28, 1076.41, [
      casa(6.2, 30.1, 8.7, 0xd9cdb0, {
        zocs: [[6.2, 14.7, .9, 0x1f3f86], [14.7, 30.1, .6, 0x6b3a34]], bandas: [[3.8, .14, 0xcabd9f, .1], [7.2, .12, 0xcabd9f, .16], [8.62, .16, 0xe2d8c0, .16]],
        bajantes: [[14.65, .3, 7.6, granate], [21.4, .3, 7.6, granate], [25.2, .3, 7.6, granate]], aletas: [6.45, 7.15, 7.85, 8.55, 9.25].map((s) => [s, 7.3, 9.15, 0xe2d8c0]),
        vanos: [alta(7.4, 1.6, 5.5, 1.25, roble, { hojas: 3 }), alta(9.35, .6, 5.5, 1.25, roble), alta(10.45, .6, 5.5, 1.25, roble), alta(12.7, 1.8, 5.5, 1.25, 0x5a3530, { hojas: 4, cuadros: 3 }),
          ...[[16.7, 1.2], [19.35, 1.1], [22.75, 1.5], [26.15, 1.3]].map(([s, b]) => alta(s, b, 5.5, 1.25, 0xe9e6da, { hojas: 3, cuadros: 3, poyo: 0xcabd9f })), alta(28.5, 1.6, 5.5, 1.25, 0x6a5a48, { hojas: 1, poyo: 0xcabd9f }),
          ['cortina', 7.75, 2.3, 2.75, 0xd6d3c8, .1], ['cortina', 13.05, 1.75, 2.8, 0x2f5fa8, .1], ['cortina', 10.35, 1.8, 2.8, 0x2f5fa8, .1],
          ['espiga', 16.75, 1.75, 2.9, 0xa8683a, .1, { mont: .55 }], ['balconera', 19.3, 1.15, 2.3, 0x4f2f2a, .7], puerta(23.0, 1.4, 2.95, granate, { num: '790', mont: .5 }), enrejada(26.15, 1.35, .9, 2.15, granate, { reja: 0x5a2f2c }), ], zaguanes: [[28.45, 1.7, 2.95, granate]], placas: [[28.45, 3.2, .36, .19, 0x1d2536, .07]], textos: [['778', 28.45, 3.2, .3, .12, tiza, { d: .064 }]],
        toldos: [[6.3, 9.6, 2.95, 4.1, .5, 0x2a5fa8, [['', .2, tiza]], { frente: .72, faldon: 0xdfe6ea }], [9.65, 11.3, 3.05, 3.7, .5, 0xc23a34, [['COLGATE', .2, tiza]]]],
        afiches: [[6.85, 8.65, .85, 2.45, 0xf0ede4, [['p', .5, .62, .9, .3, 0x3f7f4a], ['p', .5, .85, .6, .22, cola], ['CENTRO MULTI', .5, .85, .7, .15, tiza], ['INTERNACIONAL', .5, .62, .86, .19, tiza], ['p', .5, .3, .8, .16, cola]], .05],
          [8.95, 9.4, 1.0, 2.9, 0xc23a34, [['COLGATE', .5, .55, 3.6, .24, tiza, Math.PI / 2]]], [9.5, 11.2, .95, 2.85, 0xd9a53a, [['AGENCIA', .5, .88, .7, .2, cola], ['p', .5, .52, .96, .36, 0xc8382f], ['ARCHER', .5, .52, .86, .4, tiza], ['p', .3, .14, .3, .2, 0x4f9a5a], ['p', .7, .14, .3, .2, 0x3f6fa8]], .05],
          [11.3, 12.05, .95, 3.4, 0x5f9fc4, [['MACH 3', .5, .84, .86, .15, tiza], ['TURBO', .6, .75, .5, .08, tiza], ['p', .35, .4, .3, .34, 0xe2ecef], ['p', .7, .34, .25, .26, 0x3f8f6a]]], [12.25, 13.85, 1.15, 2.6, 0xe6c93a, [['OLA', .5, .72, .7, .42, 0x2a4fa0], ['a', .5, .72, .34, .2, 0xc8382f], ['p', .26, .24, .2, .34, 0x3f8fc4], ['p', .52, .26, .2, .4, 0x4f9a5a], ['p', .77, .24, .2, .34, 0xc8382f]], .05],
          [14.0, 14.58, 2.55, 3.35, 0x7fb4d6, [['ELITE', .5, .5, .84, .2, tiza]]], [14.0, 14.58, 1.95, 2.5, 0xe6e4ee, [['CONFORT', .5, .5, .84, .12, 0x5a4a8a]]], [14.0, 14.58, 1.0, 1.9, 0x4f93c4, [['FAMILIA', .5, .8, .84, .12, tiza], ['o', .5, .35, .28, 0, 0xe0823a]]],
          [20.2, 21, .95, 2.85, 0xe6dfca, [['p', .5, .88, .9, .12, 0xb9483a], ['SASTRERÍA', .5, .88, .8, .1, tiza], ['TERNOS', .5, .68, .7, .1, 0x3a5a8a], ['CHAQUETAS', .5, .56, .8, .1, 0x3a5a8a], ['PANTALONES', .5, .44, .8, .1, 0x3a5a8a], ['ARREGLOS', .5, .32, .7, .1, 0xb9483a]], .02],
          [25.6, 26.7, 2.05, 2.75, 0x3f6a62, [['SASTRERÍA', .5, .7, .9, .17, tiza], ['p', .5, .28, .6, .3, 0x9fc0b4]], .17]],
        garabatos: [[19.95, 20.2, 1.4], [24.1, 25.1, 1.5], [29.5, 30, 1.5]], desconchones: [[15, 30, 3.9, 5.2, 8, 0xc6b795]],
      }, 'niveaJunM'),
      casa(30.1, 42.1, 9.0, 0xe2b49c, {
        zoc: [.7, 0x7a3a34], remate: 'pretil', remateColor: 0x8a4038, bandas: [[7.9, .24, 0x6f322f, .3], [4.4, .16, 0x7d3b36, .1]], bajantes: [[33.1, .3, 7.8, granate], [41.75, .3, 7.8, granate]],
        vanos: [alta(31.7, 1.3, 5.9, 1.2, 0x5a3530, { poyo: 0x6f322f, cuadros: 3 }), alta(34.85, 1.55, 5.9, 1.2, 0x5a3530, { hojas: 3, poyo: 0x6f322f, cuadros: 3 }), alta(37.0, .8, 5.9, 1.2, 0x5a3530, { poyo: 0x6f322f }), alta(38.15, .65, 5.9, 1.2, 0x5a3530, { poyo: 0x6f322f }), alta(40.2, 1.35, 5.9, 1.2, 0x5a3530, { poyo: 0x6f322f, cuadros: 3 }),
          ...[[35, 1.35], [37.4, 1.45], [40, 1.2]].map(([s, b]) => alta(s, b, 3.45, 1.0, 0x5a3530, { hojas: 3, poyo: 0x6f322f })),
          puerta(32.2, 1.35, 2.75, granate, { hojas: 2 }), ['tablas', 35.05, 1.3, 2.15, 0x2b2b2d], ['tienda', 37.45, 1.5, 1.45, 0x8a4a40, .85, { tile: 'celulares' }], ['tienda', 40.2, 1.5, 2.3, 0x5a3530, .1, { tile: 'repuestos' }]],
        placas: [[34.75, 1.5, .24, .3, 0xe9e7e0, .06], [35.35, 1.2, .24, .3, 0xe9e7e0, .06], [35.0, .8, .24, .3, 0xe9e7e0, .06], [35.3, 1.75, .24, .3, 0xe9e7e0, .06], [31.2, 3.95, .1, .8, 0x4a2f2a], [32.2, 3.95, .1, .8, 0x4a2f2a]],
        letreros: [[34.3, 35.8, 2.42, 3.25, 0xe4eef2, [["AINHOA'S", .24, 0x3f8fae, .14], ['FASHION', .2, 0xc0486a, -.18]], .08], [36.65, 38.3, 2.4, 3.42, 0x27306a, [['ANTENAS', .22, 0xe58f98, .36], ['SATELITALES', .2, 0xe58f98, -.38]], .08], [39.4, 41, 2.48, 3.4, 0x2f6a94, [['COMERCIAL', .2, tiza, .32], ['ELECTRO', .17, tiza, -.16, -.24], ['SAT', .19, 0xe2574a, -.16, .48], ['DISTRIBUIDOR DE MATERIAL', .07, 0xf0d23a, -.31], ['ELÉCTRICO E INDUSTRIAL', .07, 0xf0d23a, -.4]], .1]],
        afiches: [[36.95, 38.0, 2.66, 3.14, 0x27306a, [['p', .2, .5, .16, .7, 0x4a5a78], ['o', .5, .55, .32, 0, 0xc9ccc8], ['o', .8, .42, .28, 0, 0xc9ccc8]], .13], [39.75, 40.65, 2.9, 3.12, 0x2f6a94, [['o', .25, .5, .5, 0, 0xdadcd8], ['p', .72, .5, .36, .9, 0x9aa5a6]], .125]],
        colgantes: [[31.15, 3.05, 3.75, .15, 1.2, 0xe6e6dc, [['CLÍNICA', .2, 0x2f7d6a, .14], ['DENTAL', .2, 0x2f7d6a, -.16]]]], platos: [[40.0, 1.15, .4, .35], [40.55, 1.75, .3, .3]],
        garabatos: [[35.9, 36.6, 1.6], [38.5, 39.3, 1.8, 0x3f8a5a]], desconchones: [[33.4, 41.6, 1.2, 4.2, 24, 0xd0a692]],
      }),
      casa(42.1, 53.8, 7.3, 0xb0928a, {
        zocs: [[42.1, 53.8, .5, 0xa84a40]], remate: 'pretil', remateColor: 0xb79a90, pinta: [[47.4, 53.8, .5, 4.1, 0xc39a4a], [42.6, 47.2, .5, 2.4, 0x6f7f8c]],
        vanos: [...[[44.55, 1.7, 0x9a3f36], [46.85, .95, 0x7a4a40], [48.95, .95, 0x7a4a40], [51.6, 1.4, 0x8a4038]].map(([s, b, c]) => alta(s, b, 4.0, 1.0, c, { hojas: b > 1.3 ? 4 : 2, poyo: 0xeceae2 })),
          ['tienda', 44.45, 1.8, 2.35, 0x3a4a42, .1, { tile: 'ropa' }], puerta(49.15, 1.25, 2.55, 0x3a2c28, { marco: 0xeceae2, ancho: .1 }),
          enrejada(51.75, 1.6, 1.3, 1.4, 0x6a3a34, { marco: 0xeceae2, ancho: .1, reja: 0xd9d6cc })],
        toldos: [[43.4, 45.55, 2.5, 3.65, .55, 0x24463a, [['CÓDIGO DE BARRAS', .19, 0x9fd0ae, -.2], ['C', .34, 0xcfe4d4, .16]], { frente: .95 }]], banderas: [[45.75, 3.1]], zaguanes: [[46.85, 1.0, 2.65, 0x7a4a40]], textos: [['766', 46.85, 2.98, .3, .12, 0xd9c04a, { d: .044 }]], placas: [[46.85, 2.98, .38, .2, 0x1d2536, .05]],
        afiches: [[42.45, 43.35, .6, 2.4, 0x3f6fa0, [['o', .5, .7, .3, 0, 0xe0b08a], ['p', .5, .3, .6, .4, 0xc9a23a]], .02], [45.6, 46.25, .6, 2.3, 0x2f4f8a, [['o', .5, .68, .34, 0, 0xc79a78], ['p', .5, .28, .7, .4, 0xe4e2da]], .02],
          [51.0, 52.5, 1.5, 2.4, 0x4a5a52, [['p', .5, .5, .8, .5, 0x8fa89a]], .17]],
        colgantes: [[49.75, 3.2, 4.0, .15, 1.45, 0x3f6f94, [['ABOGADOS', .17, tiza, .16], ['CONSULTORES', .15, tiza, -.14]]]],
        garabatos: [[48, 48.4, 1.7]], desconchones: [[47.5, 53.7, .5, 1.3, 14, 0xb0605a], [42.2, 53.6, 6.4, 7.2, 10, 0xc2a49a]], medidores: [[46.05, .85]],
      }),
      casa(53.8, 60, 6.7, 0xe0d6c0, {
        zoc: [.9, 0x6f3a3a], remate: 'pretil', remateColor: granate, bandas: [[5.4, .12, granate, .08], [3.7, .16, granate, .12], [3.86, .08, 0xeceae2, .16]],
        vanos: [alta(55.45, 1.6, 3.98, 1.0, 0x5a3530, { hojas: 4, poyo: null }), alta(59.2, .95, 3.98, 1.0, 0x5a3530, { hojas: 2, poyo: null }), puerta(55.45, 1.6, 2.55, 0x3a2c2c, { vidrio: .55, cuart: 1 }), puerta(59.15, 1.15, 2.75, granate, { num: '758' })],
        letreros: [[54.55, 56.35, 2.72, 3.05, 0xb08a9a, [['NOTARIO', .2, 0x3a2a4a]], .07]], afiches: [[54.95, 55.3, 1.0, 1.35, 0xe6a04a, [], .07], [55.7, 56.0, 1.5, 1.8, 0xe9e7e0, [], .07]], medidores: [[57.9, 1.05]],
      }),
      casa(60, 69.8, 6.8, 0xc4675c, {
        zoc: [.98, 0xa8524c], remate: 'pretil', remateColor: 0xe4dcd0, bandas: [[5.6, .1, 0xeceae2, .06], [3.8, .1, 0xeceae2, .08], [1.02, .1, 0xeceae2, .05]], pinta: [[60, 69.8, 1.05, 3.75, 0xba5f56]],
        vanos: [...[60.95, 63.95, 67.4].map((s) => alta(s, 1.3, 3.92, 1.0, 0x6a3a34, { hojas: 3, poyo: 0xeceae2 })), puerta(60.95, 1.2, 2.75, 0x6a2a2a, { num: '752' }), puerta(67.2, 1.65, 2.95, 0x6a3a34, { mont: .85, num: '748' })],
        letreros: [[63.35, 64.7, 2.72, 3.0, 0x8a6a3a, [['ESTUDIO JURÍDICO', .13, 0xf0e2a8]], .07]], colgantes: [[65.05, 2.95, 3.4, .15, 1.2, 0xb9c4d6, [['ABOGADOS', .15, marino]]]],
        afiches: [[67.25, 67.95, 1.05, 1.95, 0x20242a, [['ABOGADOS', .5, .84, .86, .12, 0xf0c23a], ['TRÁMITES', .5, .6, .7, .1, 0xe58f5a], ['JUDICIALES', .5, .45, .76, .1, 0xe58f5a], ['VEHÍCULOS', .5, .3, .7, .1, 0xe58f5a]], .07]],
        zaguanes: [[64.0, 1.2, 2.55, 0x6a322e]], forjas: [[66.3, 4.6]], medidores: [[61.95, 1.1]], garabatos: [[67.6, 69.4, .75, 0xe4c4be]],
      }),
      casa(69.8, 86.7, 11.3, 0xe6d9bd, {
        fondo: 14, sinPlaca: true, vanos: [puerta(71.2, 1.25, 3.0, 0xeceae4, { mont: .5, num: '777', marco: 0xf3f1ea, ancho: .1, hojas: 1 })],
      }, 'globalJunM'),
      casa(86.7, 94.1, 7.0, 0xcfc3b5, {
        tejado: { tipo: 'chapa', sube: 1.1, vuelo: .9, color: 0xa8a39a, agua: 'der' }, sinPlaca: true,
        vanos: [['balconera', 88.5, 1.35, 2.25, 0xe9e4d2, 3.75], ['cortina', 88.4, 2.1, 2.15, 0xe9e7e0, .1, { marco: 0xf0eee6, ancho: .14 }], ['cortina', 93, 1.2, 3.1, 0xd9d6cc, .1, { marco: 0xf0eee6, ancho: .12 }]],
        medidores: [[92.05, 1.5, .4, .4]],
      }, 'unionJunM'),
    ], { aparcar: [35, 48, 60], postes: [14.5, 37.5, 66], semaforo: 'fin', baranda: [66, 76] }),
  ),
]
