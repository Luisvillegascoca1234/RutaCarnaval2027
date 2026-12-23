// Ajustes de trazado de la zona noreste. Sin dependencias pesadas: lo leen la
// geometría de las manzanas, las cubiertas y las pruebas.

import { esquinasNoreste } from './esquinas'
import { lote } from './lotes'

// Chaflanes: bisel(x, z, a, b, corte, calle, frente), con (x, z) el vértice de
// la línea municipal y (a, b) el del bordillo, los dos en el contorno original.
export function chaflanesNoreste(bisel) {
  // Esquina del Liceo Antofagasta en Oblitas y Vásquez.
  bisel(-606.44, 24.88, -604.83, 23.36, 2.6, 'OBLITAS',
    lote('3.68 3.1 U#9fc4dc | i.6-3.08:1.1-2.8#eceeee i.05-.4:0-3.1#eceeee i3.28-3.63:0-3.1#eceeee o1.84:2.2x1.5@1.2#4a3c32 z.6#eceeee')[0])
  // Casa gris de tres plantas en Vásquez y Sotomayor, con el ventanal en la esquina.
  bisel(-575.35, -371.12, -577.07, -369.85, 3, 'VÁSQUEZ',
    lote('4.24 8.4 C#968f82 | Q f2.9,5.7 m2.12:3.6x1.8@3.4#2f3438 m2.12:3.6x1.5@6.2#2f3438 w3.4:1x1.2@1.3#5f262c')[0])
  // Enfrente, la casa de ladrillo de tres plantas con la reja en el chaflán.
  bisel(-591.39, -358.46, -589.83, -359.76, 3.3, 'VÁSQUEZ',
    lote('4.65 11.2 L#a9745c | f3,6.4,9.6#a08a76 v2.32:3.7x1.7@4.2#7a4a2e v2.32:3.7x1.7@7.3#7a4a2e i.1-.7:.1-2.5#3c2e29 i3.95-4.55:.1-2.5#3c2e29 g2.32:3.1x2.5#4a2a22')[0])
}

// Anchos de calle: align(inset, [x, z, a, b], ...) mueve muro y bordillo de una
// arista, como en lineaMunicipal.js; aceraAncha(borde, ensanche) sólo el muro;
// mover([x, z, X, Z], ...) lleva una esquina a su posición real.
export function anchosNoreste(align, aceraAncha, mover) {
  mover(...esquinasNoreste)
}

// Manzanas que faltan en ../cinturon.json porque el pie del cerro las cubría: la
// que da al poniente de la Soria Galvarro, entre Oblitas y Belzu, su vecina al
// sur de Belzu y la punta de la de enfrente. Contornos del satélite; la línea de
// la Soria Galvarro, a cinco metros del eje de sus panorámicas.
export const manzanasNoreste = [
  [0, [[-905.6, 73.6], [-926.3, 73.6], [-926.3, 59.1], [-915, 54.72], [-897.84, 47.49], [-876.83, 41.29], [-875.06, 48.84], [-860.94, 87.03], [-842.73, 120.32], [-843.75, 126.18], [-872.16, 144.06], [-905.6, 164.34]]],
  [0, [[-863, 262], [-871.43, 244.73], [-901.5, 182.56], [-904.87, 170.24], [-863.36, 146.09], [-853, 140.9], [-853, 157], [-863, 157]]],
  [0, [[-853, 91.97], [-857.9, 75.09], [-870.5, 51.4], [-869.21, 53], [-853, 53]]],
  [1, [[-904, 161.5], [-904, 72], [-924.7, 72], [-924.7, 60.2], [-914.4, 56.2], [-897.3, 49], [-878, 43.3], [-876.6, 49.3], [-862.4, 87.7], [-844.4, 120.6], [-845.2, 125.2], [-873, 142.7]]],
  [1, [[-861.6, 259.6], [-870, 244], [-900, 182], [-903, 171], [-862.6, 147.5], [-851.6, 142.1], [-851.6, 158.2], [-861.6, 158.6]]],
  [1, [[-851.95, 91.4], [-856.4, 74.5], [-868.3, 52.1], [-851.95, 52.3]]],
]
// Bordillos de un pasaje o de una escalinata, donde el de enfrente casi se toca: no hay
// calzada que ceder al ensanche general de aceras, y con él se montaban uno en otro.
export const pasajesNoreste = new Set(['11.62,-280.52', '4.59,-256.17', '-4.06,-232.74', '8.76,-254.37', '-845.4,531.105', '-807.222,524.841'])

// Aristas que no son fachada (cortes del mapa, medianeras): 'x,z' del vértice
// inicial en el contorno original.
export const medianerasNoreste = [
  // Fondo de saco junto a la cancha de básquet, esquirlas de esquina y costado del pasaje al este.
  '-60.63,-314.17', '-61.34,-315.91', '-56.3,-344.82', '-56.64,-347.44', '-61.93,-348.85', '-11.14,-206.28', '242.52,-277.78', '244.16,-280.23', '457.83,20.64', '458.96,32.39',
  // Mediana de la vía férrea en Héroes del Chaco y playa abierta al norte del patio.
  '89.6,-449.1', '91.24,-434.18', '91.53,-413.41', '91.67,-381.64', '89.5,-371.56', '84.97,-359.55', '79.11,-334.72', '83.21,-362.93', '85.24,-395', '84.66,-428.72',
  '95.06,-386.28', '93.88,-383.16', '48.85,-246.98', '55.99,-266.63', '61.64,-286.97',
  // Parterres, plazuela, rotonda y triángulo de juegos.
  '-26.47,-368.26', '21.1,-354.63', '19.38,-347.73', '-28.42,-360.46',
  '135.13,-295.34', '137.75,-296.73', '155.13,-257.47', '151.55,-258.39',
  '131.7,-305.52', '102.19,-368.37', '102.98,-370.45', '133.33,-306.39',
  '27.03,-347.42', '61.65,-338.22', '66.45,-340.64', '65.61,-335.41', '26.63,-345.8',
  '-18.16,-452.54', '-14.64,-453.03', '-11.27,-451.11', '-10.05,-445.84', '-12.12,-442.72', '-15.74,-441.52', '-17.52,-441.84', '-20.54,-444.35', '-21.35,-445.97', '-20.79,-449.75',
  // Campo de las Aldeas SOS, cortado por el borde del mapa.
  '336.97,-310.51', '329.93,-283.31', '330.43,-281.33',
  '102.98,-446.35', '114.15,-444.06', '157.12,-430.74', '198.59,-413.26', '238.14,-391.81', '275.39,-366.58', '310,-337.82', '370,-270.76',
  // El borde del mapa parte estas manzanas hacia La Plata; al parque Unión sólo
  // le da la espalda el coliseo.
  '-818.21,14.33', '-820.9,116.53', '-579.88,370.79', '-565.83,272.14',
  // Límites: cortes entre manzanas que en realidad son una sola, lados interiores
  // del regimiento y la mediana ajardinada de la Av. Gran Chaco.
  '-830.84,-86.6', '-875.16,-314.74', '-878.71,-364.55', '-881.32,-401.26', '-893.53,-317.27', '-896.31,-318.89', '-898.13,-325.86', '-882.64,-333.5', '-898.54,-335.76',
  '-809.4,-488.57', '-800.17,-397.97', '-788.17,-500.41', '-817.78,-496.56', '-819.09,-494.9',
  '-757.38,-572.38', '-729.24,-613.1', '-676.24,-702.58', '-666.55,-702.1', '-666.15,-701.36', '-716.07,-617.11', '-742.16,-570.71', '-753.5,-553.89', '-762.45,-545.63', '-768.35,-545.28', '-770.07,-561.37',
  // Lados de las manzanas de la Soria Galvarro que tocan a otra o al cerro.
  '-904,161.5', '-904,72', '-924.7,72', '-851.6,142.1', '-851.6,158.2', '-861.6,158.6', '-868.3,52.1', '-851.95,52.3',
  '-861.5,259.76', '-861.5,158.5', '-851.5,158.07', '-851.85,91.63', '-851.85,52.2',
]

// Puntos donde no debe levantarse una casa interior genérica.
export const dentro = (p, x, z) => {
  let c = false
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c
  return c
}
export const patios = [
  // Patio ferroviario, con sus galpones en ferrocarril.js.
  [[-112, -166], [-64, -156], [-20, -172], [44, -236], [80, -322], [40, -186], [28, -124], [14, -88], [-8, -4], [-52, 160], [-76, 158], [-88, 82], [-104, 30], [-100, 0], [-118, -40], [-124, -80]],
  // Aldeas SOS, con sus casas en aldeas.js.
  [[100, -450], [160, -432], [240, -392], [312, -338], [340, -311], [332, -278], [248, -294], [238, -290], [218, -220], [168, -236], [143, -306], [106, -384]],
  // Terreno baldío detrás de las Aldeas y su galpón, en baldio.js.
  [[322, -330], [338, -378], [352, -374], [420, -354], [396, -258], [372, -262], [326, -278], [334, -310]],
  // Centros de manzana de Barrio Jardín con casas bajas a los cuatro lados.
  [[66, -154], [126, -140], [130, -124], [68, -134]], [[102, -188], [142, -204], [146, -184], [106, -168]], [[-46, -326], [-30, -326], [-30, -312], [-46, -312]],
  // Límites: regimiento, punta de la gasolinera, Facultad Técnica y mediana de Gran Chaco.
  [[-1084, -592], [-860, -716], [-786, -716], [-774, -393], [-868, -396], [-862, -260], [-980, -276], [-1060, -290]], [[-404, -514], [-414, -513], [-427, -540], [-401, -546]],
  [[-276, -458], [-124, -434], [-90, -568], [-240, -592]], [[-774, -541], [-748, -541], [-660, -700], [-672, -708], [-733, -612]],
  // Medianas y plazas.
  // Regimiento y Hospital Obrero, con sus pabellones en cuarteles.js.
  // Patio del Liceo Antofagasta y callejón que entra desde Oblitas.
  [[-641, 27], [-606, 27], [-606, 62], [-641, 62]], [[-764, -24], [-755, -24], [-755, 13], [-764, 13]],
  [[-872, -396], [-766, -383], [-757, -241], [-862, -250]], [[-848, -215], [-755, -200], [-749, -134], [-847, -131]],
  // Campus de Economía, con sus bloques en campusEconomia.js.
  [[-734, -302], [-720, -308], [-717, -324], [-706, -330], [-706, -346], [-692, -358], [-690, -372], [-668, -372], [-668, -356], [-684, -340], [-683, -320], [-650, -316], [-606, -310], [-606, -288], [-638, -286], [-638, -258], [-686, -258], [-688, -286], [-734, -291]],
  [[80, -452], [96, -452], [98, -384], [78, -330]], [[-32, -372], [24, -356], [22, -344], [-32, -358]], [[24, -350], [70, -346], [68, -332], [24, -342]], [[130, -300], [140, -300], [160, -254], [130, -254]], [[98, -374], [138, -304], [128, -302], [96, -366]],
]
export const enPatiosNoreste = (x, z) => (x > -130 && x < 420 && z > -455 && z < 165 || x < -660 && z < -130 || x < -604 && z < -256 && z > -374 || x < -84 && z < -430 || x < -604 && z > -26 && z < 64) && patios.some((p) => dentro(p, x, z))
