// Ajustes de trazado de la zona este. Sin dependencias pesadas: lo leen la
// geometría de las manzanas, las cubiertas y las pruebas.
import { predio } from '../predios'
import { retranqueos } from './patios'

// Chaflanes: bisel(x, z, a, b, corte, calle, frente), con (x, z) el vértice de
// la línea municipal y (a, b) el del bordillo, los dos en el contorno original.
const curva = (estilo, h, color, radio, extras) => predio(1, estilo, h, color, [], { curva: radio, plainRoof: true, sinPlaca: true, sinBajante: true, ...extras })
export function chaflanesEste(bisel) {
  bisel(-25.3, 556.67, -27.17, 557.81, 4.5, 'LEÓN', curva('curvaLadrilloEs', 11.2, 0xb9b09c, 4.5, { fondo: 3.2 }))
  bisel(-35.19, 552.68, -34.26, 554.95, 3, 'LEÓN', curva('curvaEs', 9.5, 0xcdc2ac, 3, { fondo: 2, f: 0xe3dfd3, ca: 0xcdc2ac, base: 3.4,
    vanos: [['puerta', 1.3, 1.3, 2.5, 0x2e2a28], ['ventana', 4.75, 1.7, 1, 0x6b4632], ['ventana', 7.3, 1.7, 1, 0x6b4632]] }))
  // Ochava de adobe con el anuncio pintado del taller.
  bisel(-38.57, 566.96, -36.68, 565.18, 2.1, 'LEÓN', predio(1, 'casaEs', 4.9, 0xb8a487, [], { o: [0, 3], f: 0xb8a487, baja: '', muroHasta: 0, sinBajante: true, sinPlaca: true, fondo: 3, zoc: [.8, 0x9d8d76], pinta: [[.2, 2.8, 1.05, 3.9, 0x3f78ab]],
    rot: [['DIESELMAR', 1.5, 3.35, 2.25, .6, null, 0xd8b045, .02], ['LABORATORIO|ESPECIALIZADO EN|BOMBAS INYECTORAS|E INYECTORES', 1.5, 2.1, 2.1, 1.5, null, 0xe6ebee, .02]] }))
  bisel(22.65, 380.79, 21.58, 378.95, 4.8, 'AROMA', curva('curvaBlancaEs', 11.2, 0xe3e1d9, 4.8, { fondo: 3.4 }))
  bisel(151.2, 406.31, 149.47, 407.39, 3, 'BRASIL', curva('curvaSalmonEs', 7.4, 0xcf8a74, 3, { fondo: 2.1 }))
}

// Anchos de calle: align(inset, [x, z, a, b], ...) mueve muro y bordillo de una
// arista, como en lineaMunicipal.js; aceraAncha(borde, ensanche) sólo el muro.
export function anchosEste(align, aceraAncha, mover) {
  // Raika Bakovic al norte de Villarroel mide unos 13 m entre fachadas: las
  // panorámicas caben sólo si las dos líneas retroceden.
  align(-1.3,
    [126.38, -52.37, 73.8, 147.21], [128.23, -53.42, 74.87, 149.01],
    [70.93, 157.42, 61.11, 190.56], [72.81, 156.33, 62.13, 192.39])
  align(-1.2,
    [114.09, 36.05, 126.5, -12.65], [112.27, 37.11, 125.43, -14.51],
    [100.95, 85.94, 111.43, 46.31], [99.12, 87, 110.36, 44.47],
    [71.34, 193.35, 98.25, 96.19, 2], [69.46, 194.39, 97.18, 94.35, 2])
  // Raika Bakovic frente a la antigua terminal y hasta León: la acera este
  // está dibujada sobre la calzada.
  align(-0.8,
    [51.99, 220.99, 30.65, 302.1, 2], [53.89, 219.87, 31.75, 303.91, 2],
    [28.11, 312.39, 19.56, 347.07], [29.93, 311.29, 20.65, 348.91],
    [17.15, 357.4, 0.34, 423.98], [18.92, 356.32, 1.41, 425.82])
  align(-3.4,
    [31.51, 342.89, 54.63, 249.15], [29.05, 346.59, 53.18, 248.76],
    [10.6, 426.66, 22.65, 380.79], [8.76, 427.74, 21.58, 378.95])
  align(-4,
    [-25.3, 556.67, 7.84, 436.9], [-27.17, 557.81, 6.79, 435.08])
  align(-1.4,
    [-2.42, 434.22, -35.19, 552.68], [-0.57, 433.15, -34.26, 554.95])
  // De León a Herrera la calle real sigue recta y el mapa gira hacia el este.
  align({ muro: [0, -6.2], borde: [0, -6.2] },
    [-38.57, 566.96, -60.11, 674.68], [-36.68, 565.18, -58.95, 676.54])
  align({ muro: [1, -4.2], borde: [1, -4.2] },
    [-49.83, 677.31, -27.76, 566.98], [-51.58, 678.43, -28.94, 565.2])
  align({ muro: [-5.2, -4.4], borde: [-5.2, -4.4] },
    [-62.56, 685, -90.1, 784.63], [-60.71, 683.94, -89.06, 786.48])
  // León nace ancha en Raika Bakovic: la casa de ladrillo queda seis metros al norte.
  align({ muro: [-3, -6.2], borde: [-1.6, -4] },
    [11.28, 564.38, -25.3, 556.67], [12.39, 566.15, -27.17, 557.81])
  // Avenida Brasil: al sur de León las dos líneas van unos 4 m al oeste.
  align({ muro: [0, -1.8], borde: [0, -1.8] },
    [85.49, 456.92, 57.83, 576.71], [87.28, 455.84, 58.94, 578.57])
  align({ muro: [1.8, 0], borde: [1.8, 0] },
    [73.12, 580.69, 100.79, 460.88], [71.33, 581.79, 99.68, 459.04])
  align({ muro: [-3.2, -3.8], borde: [-3.2, -3.8] },
    [55.31, 587.01, 26.99, 695.84], [57.13, 585.95, 28.08, 697.65])
  align({ muro: [3.8, 3.2], borde: [3.8, 3.2] },
    [42.3, 699.76, 70.6, 590.99], [40.48, 700.82, 69.52, 589.17])
  align(-3.6, [24.27, 706.09, -2.7, 808.45, 2], [26.12, 705, -1.48, 810.32, 2])
  align(3.6, [12.64, 812.55, 39.58, 710, 2], [10.95, 813.65, 38.53, 708.16, 2])
  // Transversales cuya calzada real va unos metros más al sur que en el mapa. La acera
  // norte avanza como mucho 1,7 m para que el eje siga dentro de la calzada.
  align(-2,
    [-7.73, 698.37, 24.27, 706.09], [-8.81, 696.57, 26.12, 705])
  align(1.7,
    [26.99, 695.84, -5.24, 688.07], [28.08, 697.65, -7.02, 689.18])
  align(-2.4,
    [39.58, 710, 68.67, 717.85], [38.53, 708.16, 70.51, 716.79],
    [75.91, 719.8, 107.29, 728.27], [74.86, 717.96, 109.1, 727.2],
    [114.54, 730.18, 148.27, 738.9], [113.45, 728.35, 150.12, 737.83],
    [155.53, 740.78, 185.31, 748.48], [154.47, 738.96, 187.12, 747.4],
    [192.57, 750.36, 229.69, 759.96], [191.48, 748.53, 231.52, 758.88])
  align(1.5,
    [180.22, 736.22, 42.3, 699.76], [181.3, 738.05, 40.48, 700.82],
    [232.72, 749.79, 190.48, 738.87], [233.7, 751.6, 188.65, 739.95])
  align(-2.4,
    [256.97, 394.12, 360.01, 420.46], [255.9, 392.3, 361.95, 419.4])
  align(1.5,
    [363.41, 410.38, 259.68, 383.87], [364.39, 412.18, 257.84, 384.95])
  align(-1.8,
    [171.5, 320.91, 259.48, 343.22], [170.41, 319.09, 261.32, 342.14],
    [269.74, 345.87, 374.05, 373.43], [268.67, 344.04, 375.91, 372.37])
  align(1.7,
    [262.31, 333, 174.07, 310.63], [263.35, 334.81, 172.25, 311.71],
    [376.91, 363.22, 272.58, 335.66], [377.96, 365.05, 270.71, 336.72])
  // 21 de Enero: la acera sur real mide tres metros y queda más al sur; la norte
  // avanza lo que deja el eje.
  align({ muro: [-.6, -3.3], borde: [-.4, -2.4] },
    [146.93, 416.13, 234.11, 439.56], [146.38, 414.43, 235.91, 438.49])
  align({ muro: -3.3, borde: -2.4 },
    [244.35, 442.31, 315.64, 461.46], [325.87, 464.21, 344.29, 469.16],
    [243.25, 440.46, 317.48, 460.4], [324.82, 462.37, 346.09, 468.09])
  align(1.5,
    [236.7, 429.28, 151.2, 406.31], [346.78, 458.85, 246.94, 432.03],
    [237.76, 431.12, 149.47, 407.39], [347.88, 460.7, 245.1, 433.09])
  // Lo mismo, hacia el este, en las calles paralelas del borde.
  align(-2.4,
    [276.33, 619.76, 303.28, 513.26], [274.52, 620.79, 302.19, 511.43],
    [190.48, 738.87, 219.07, 628.43], [188.65, 739.95, 217.98, 626.63])
  align(1.5,
    [293.01, 510.61, 262.52, 628.91], [294.83, 509.53, 263.5, 630.72, 2],
    [208.76, 625.96, 180.22, 736.22],
    [210.59, 624.86, 181.3, 738.05])
  // La acera norte de Herrera, de Brasil a Tejerina, mide unos cuatro metros.
  // La primera casa conserva los cinco metros de su vuelta a Brasil.
  align({ muro: -2.3, borde: -.8 },
    [41.02, 820.19, 12.64, 812.55], [42.08, 822.03, 10.95, 813.65])
  align({ muro: -2.6, borde: -.8 },
    [81.28, 831.03, 48.26, 822.14], [119.93, 841.43, 88.52, 832.98],
    [82.36, 832.87, 46.42, 823.2], [120.98, 843.27, 86.7, 834.04])
  align({ muro: [0, -3], borde: [0, -3] },
    [212.59, 865.07, 236.69, 774.8], [210.76, 866.12, 235.63, 772.97])
  align({ muro: [0, 2.4], borde: [0, 2.4] },
    [229.69, 759.96, 202.34, 862.37], [231.52, 758.88, 203.41, 864.19])
  callesMedidas(align, mover)
  limiteEste(align)
}

// Calles sin panorámicas a las que el mapa daba el ancho de todas: diez metros y
// medio, o quince y medio en Sargento Tejerina. El satélite, a plomo en las que van de norte a sur,
// da la fachada de cada lado. Las de menos de seis metros se quedan en 6,2, lo justo
// para dos aceras y un carril; su eje se corre en trazaCentro.js.
function callesMedidas(align, mover) {
  const los = (muro, borde, ...aristas) => align({ muro, borde }, ...aristas)
  // La que sube de Villarroel junto a la obra redonda.
  los(2.6, 1.6, [398.11, 279.8, 424.52, 183.6], [396.28, 280.86, 423.49, 181.77])
  // La acera rodea la obra por Villarroel.
  los(0, 1.9, [400.14, 280.34, 398.11, 279.8], [401.2, 282.17, 396.28, 280.86])
  los(0, [0, 1.9], [448.99, 293.67, 403.43, 281.57], [449.8, 295.08, 402.02, 282.39])
  // Callejón entre Raika Bakovic y Brasil, en diagonal entre León y 1 de Noviembre.
  los(3.7, 2.85, [41.07, 445.47, 11.28, 564.38], [42.89, 444.39, 12.39, 566.15])
  los(.7, -.15, [21.59, 566.87, 51.34, 448.12], [19.78, 567.93, 50.25, 446.29])
  los([3.1, 0], [2.25, -.85], [8.86, 574.7, -15.55, 685.58], [10.65, 573.55, -14.41, 687.4])
  los([4.4, 1.3], [3.55, .45], [-5.24, 688.07, 19.16, 577.19], [-7.02, 689.18, 18.04, 575.33])
  los(0, -.85, [-18.04, 695.88, -44.47, 797.28], [-16.2, 694.78, -43.41, 799.13])
  los(4.4, 3.55, [-34.24, 800.06, -7.73, 698.37], [-36.07, 801.13, -8.81, 696.57])
  // Paralelas 1 a 4 a Brasil: sobra casi todo por el oeste. En las panorámicas de sus bocas, con la
  // cámara a 3,05 m, miden de 5,4 a 6,5 m.
  los(3.7, 2.85,
    [130.68, 468.61, 99.34, 587.2], [132.52, 467.54, 100.41, 589.01],
    [170.14, 478.82, 139.32, 597.12], [171.97, 477.74, 140.4, 598.94],
    [249.05, 499.23, 219.27, 617.58], [250.87, 498.15, 220.37, 619.39])
  los(.7, -.15,
    [109.63, 589.75, 140.95, 471.26], [107.79, 590.84, 139.88, 469.44],
    [149.58, 599.79, 180.4, 481.47], [147.76, 600.85, 179.33, 479.65],
    [229.55, 620.17, 259.32, 501.89], [227.74, 621.24, 258.23, 500.06])
  // En la 3 sobra por los dos lados.
  los(3, 2.15, [209.85, 489.09, 179.06, 607.79], [211.68, 488.01, 180.14, 609.64])
  los(1.4, .55, [189.33, 610.41, 220.11, 491.75], [187.5, 611.52, 219.03, 489.92])
  // Pasaje sin salida al este de Raika Bakovic: el fondo hace chaflán y se lleva por esquinas.
  mover([91.37, -61.75, 87.18, -63.09], [76.6, -15.62, 72.41, -16.96], [74.12, -12.7, 70.6, -13.2])
  los(0, [1.6, -.85], [76.6, -15.62, 91.37, -61.75], [75.26, -16.36, 90.37, -63.57])
  los(0, -.85, [81.12, -64.49, 66.5, -18.85], [83.02, -65.53, 68.02, -18.68])
  // Sargento Tejerina, entre las transversales norte 2 y 5.
  los([4.5, 2.7], [4.5, 2.7], [324.13, 96.21, 336.21, 44.68], [322.68, 95.84, 335.1, 42.84])
  los(1.6, 1.6, [321.52, 38.1, 310.01, 87.2], [323.32, 37.03, 311.13, 89.03])
  los(4.9, 4.9, [311.57, 142.37, 324.13, 96.21], [309.72, 143.43, 322.68, 95.84])
  los(1.2, 1.2, [307.41, 97.48, 296.3, 138.28], [309.26, 96.39, 297.36, 140.11])
  los(1.9, 1.9, [298.03, 189.74, 308.71, 152.57], [296.17, 190.78, 307.67, 150.74])
  los(2, 2, [293.44, 148.48, 282.78, 185.59], [295.31, 147.43, 283.81, 187.42])
}

// Límite de la ciudad. El mapa del paseo cortaba las últimas manzanas a unos
// doce metros de su final y las del cinturón empiezan al otro lado: en el
// satélite sólo queda en medio un callejón de unos cinco metros.
function limiteEste(align) {
  const los = (muro, borde, ...aristas) => align({ muro, borde }, ...aristas)
  los([11, 12.5], [10.4, 11.9], [331.61, 520.59, 302.02, 627.43], [333.44, 519.52, 303.06, 629.3])
  los([-5.9, -4.1], [-5.4, -3.6], [313.91, 630.98, 343.51, 523.72], [312.07, 632, 342.45, 521.89])
  los([12.5, 14.3], [11.9, 13.7], [292.88, 660.51, 269.64, 746.51], [294.71, 659.46, 270.72, 748.3])
  los([-6.2, -5], [-5.6, -4.4], [282.09, 749.66, 305.08, 663.91], [280.26, 750.71, 304.02, 662.06])
  los([14.5, 13.8], [13.8, 13.1], [260.4, 781.04, 236.35, 871.55], [262.24, 779.97, 237.4, 873.39])
  los([0, -1.2], [.4, -.8], [256.42, 876.69, 280.05, 786.33], [254.59, 877.76, 278.99, 784.47])
  // Manzanas que en la calle son una sola: se cierra la rendija entre las dos. La del borde este es
  // en el mapa una tira de dos metros; el fondo de sus casas ocupa la mitad que añade el cinturón.
  los(2.28, 1.2, [336.4, 511.24, 345.75, 472.88], [336.17, 512.37, 346.89, 468.39])
  los(2.4, 0, [402.58, 280.11, 427.93, 185.4], [402.02, 282.39, 428.58, 183.15])
  // Las transversales siguen con el ancho que ya tienen dentro del paseo.
  los(-3.4, -2.4, [347.73, 469.8, 396.81, 483], [346.89, 468.39, 398.23, 482.19])
  los(1.5, 1.5, [399.08, 472.9, 362.02, 462.95], [400.17, 474.75, 360.16, 464],
    [411.51, 423.4, 376.01, 413.7], [412.55, 425.24, 374.22, 414.76])
  los(-2.4, -2.4, [373.29, 424.04, 408.78, 433.77], [372.26, 422.2, 410.59, 432.71])
  los(-3.6, -2, [343.51, 523.72, 382.52, 533.84], [342.45, 521.89, 384.37, 532.77])
  los(-2, -.8, [288.48, 885.14, 256.42, 876.69], [289.54, 886.98, 254.59, 877.76])
  // Herrera tras el cruce y Tarapacá: el mapa pone las fachadas de 2 a 5 m por delante de las reales.
  los(-2, -1.5, [361.28, 915.2, 459.86, 939.84], [360.25, 913.4, 461.76, 938.77])
  los(-2.5, -1.6, [462.97, 929.67, 364.35, 905.02], [463.99, 931.47, 362.46, 906.09])
  los(-4.8, -3.4, [340.71, 983.26, 361.28, 915.2], [338.81, 984.35, 360.25, 913.4])
  los(-3.3, -2.2, [185.41, 1122.29, 223.53, 993.42], [183.54, 1123.33, 222.5, 991.62])
  los(-2.5, -1.6, [223.53, 993.42, 315.06, 1015.53], [222.5, 991.62, 316.92, 1014.44])
}

// Aristas que no son fachada (cortes del mapa, medianeras): 'x,z' del vértice
// inicial en el contorno original.
export const medianerasEste = [
  // La terminal es un solo edificio (terminal.js): estas manzanas son sus andenes,
  // pasajes, patios de autobuses y el jardín ovalado, no filas de casas.
  '55.29,246.93', '64.89,249.25', '63.33,251.39', '63.8,254.32', '69.97,261.4', '68.52,272.03', '56.82,321.03', '51.66,327.92', '31.51,342.89', '54.63,249.15',
  '57.43,332.73', '63.76,324.28', '75.9,273.41', '77.85,259.08', '76.3,257.26', '88.92,253.26', '89.14,252.43', '96.11,252.25', '84.19,293.59', '73.86,334.65', '67.56,333.25', '65.64,330', '64.33,329.28',
  '90.09,338.26', '81.19,336.28', '91.43,295.55', '103.58,253.44', '112.56,255.96',
  '114.36,368.55', '104.22,350.71', '108.14,348.1', '107,342.01', '97.42,339.88', '119.85,257.74', '124.87,258.75', '128.31,266.56', '132.37,270.7', '146.72,276.5', '135.33,281.33', '128.07,290.9', '114.93,339.65', '115.94,349.69', '123.96,362.96',
  '123.23,347.26', '122.53,340.27', '134.93,294.27', '140.15,287.38', '149.67,283.53', '130.7,359.62',
  // Plazuela abierta entre la terminal y Aroma: suelo y quiosco en plazas.js.
  '104.84,391.77', '43.28,375.33', '49.23,369.92', '63.1,361.27', '69.66,368.31', '83.32,371.64', '93.79,368.79', '102.05,383.08',
  // Jardines centrales de Villarroel y paseo arbolado del este: sin edificios.
  '264.43,261.55', '187.7,242.15', '383.45,293.77', '279.95,264.76', '268.59,245.57', '264.34,244.53', '280.12,195.85',
  '264.63,260.87', '279.74,265.5', '383.83,292.35', '277.8,195.24',
  // Cortes cortos de manzana contra otra línea municipal.
  '385.95,276.57', '388.72,268.49', '387.87,277.08', '237.17,184.45', '66.5,-18.85', '74.12,-12.7', '400.14,280.34', '424.52,183.6',
  // Borde oriental del mapa: la manzana se corta y no hay calle delante.
  '299.19,637.65', '344.29,469.16', '425.93,183.98',
  // Lo mismo, del lado del cinturón, y la cancha abierta con su parque infantil.
  '336.4,511.24', '345.75,472.88', '347.19,472.03', '402.58,280.11', '403.43,281.57', '427.93,185.4',
  '348.47,665.32', '303.37,652.79', '298.43,649', '300.87,640.2', '306.56,639.49', '350.76,652.67',
  '87.84,358.49', '89.91,362.07', '83.22,363.89', '73.62,361.55', '69.59,357.22', '74.02,354.46', '85.74,357.09',
]

// Puntos donde no debe levantarse una casa interior genérica.
// La terminal y sus patios.
const terminal = (x, z) => {
  const s = (x - 97) * .971 + (z - 298) * .2406, d = (z - 298) * .971 - (x - 97) * .2406
  return s > -56 && s < 50 && d > -48 && d < 69
}
// Jardín triangular y carril de servicio delante del hotel de Brasil y Aroma.
const jardinBrasil = (x, z) => z > 405 && z < 455 && (x - 103.46) * .961 + (z - 450.62) * .277 < 21
// Placita del pabellón, esqueleto de hormigón de Villarroel, que se ve por dentro, y
// depósitos de la empresa de agua.
const abiertos = (x, z) => (x > 43 && x < 105 && z > 361 && z < 392) || (x > 268 && x < 302 && z > 626 && z < 656) || (x > 178 && x < 240 && z > 168 && z < 238) ||
  Math.hypot(x - 174, z - 151) < 14 || Math.hypot(x - 134, z - 190) < 14
// Explanadas y jardines del recinto cultural entre León y 1 de Noviembre.
const recintoCultural = (x, z) => {
  const s = (z - 625.96) * .968 - (x - 208.76) * .2506, d = (208.76 - x) * .968 - (z - 625.96) * .2506
  return s > 0 && s < 114 && d > 0 && d < 62
}
// Fuera del paseo: la cancha de León, la plazuela de Villarroel y los dos jardines de la Tacna.
const limite = (x, z) => (x > 295 && x < 353 && z > 637 && z < 668) || (x > 394 && x < 440 && Math.abs((z - 315.74) * .968 - (x - 400.76) * .25) < 14) ||
  (x > 394 && x < 428 && z > 774 && z < 809) || (x > 410 && x < 466 && z > 663 && z < 743)
// Detrás de estas tapias, en los metros indicados, no asoma ninguna casa de relleno.
const tapias = [[331.6, 520.6, 302, 627.4, 26], [343.5, 523.7, 313.9, 631, 9], [292.9, 660.5, 269.6, 746.5, 24], [305.1, 663.9, 282.1, 749.7, 7], [260.4, 781, 236.4, 871.6, 24], [280, 786.3, 256.4, 876.7, 11],
  [400.8, 315.7, 376, 413.7, 11], [376, 413.7, 411.5, 423.4, 10], [373.3, 424, 408.8, 433.8, 12], [336.4, 511.2, 385.6, 524, 11], [343.5, 523.7, 382.5, 533.8, 12],
  [282.1, 749.7, 321.3, 760.6, 13], [305.1, 663.9, 345.2, 675.1, 13], [403.4, 281.6, 449, 293.7, 13], [347.7, 469.8, 396.8, 483, 14],
  [326.7, 782.5, 337.5, 742.8, 13], [299, 899, 255.8, 887.7, 13], [395.6, 526.2, 406.6, 486, 9], [427.9, 185.4, 402.6, 280.1, 14],
  [223, 998, 217, 1017, 14], [240, 1006, 232, 1038, 24], [214, 1056, 209, 1072, 20], [390, 910, 396, 911.6, 8]]
const trasTapia = (x, z) => tapias.some(([a, b, c, d, r]) => {
  const u = c - a, v = d - b, t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v)))
  return Math.hypot(x - a - u * t, z - b - v * t) < r
})
export const enPatiosEste = (x, z) => limite(x, z) || trasTapia(x, z) || terminal(x, z) || jardinBrasil(x, z) || abiertos(x, z) || recintoCultural(x, z) || retranqueos(x, z)
