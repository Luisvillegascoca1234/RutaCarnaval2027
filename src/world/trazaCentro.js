import { esPasajePadilla } from './pisoPadilla'
import data from './city.json'
import { callesSur } from './bordeSur'
import { centrarNoreste, parqueNoreste } from './noreste/ejes'
import { centrarOeste } from './oeste/esquinas'
import { callesNorte } from './callesNorte'
import { centrarLaPaz } from './laPazTrazado'
import { centrarMedidos } from './anchosMedidos'
import { centrarContinuos } from './continuidad'
import { medianaBrasil, plataformaTerminal, isleta } from './este/isletas'
import { pisoCancha } from './canchaSoria'
import { cerrarCallejonLaPlata, esCallejonFalsoLaPlata } from './muroLaPlata'
import { parquesVillarroel } from './anchosVillarroel'
import { parqueJacha } from './anchosJacha'
import { calzadaNueva, contornoJardinera, jardineras } from './anchosPanamericana'

// La extracción inicial se cortaba en diagonal al oeste de 6 de Octubre.
// Prolongaciones de los mismos ejes, en la proyección local, hasta el
// siguiente cruce real (OSM 1144933807, 1144046238, 336000644, 1139011813).
// En la prolongación de Potosí el mapa separa las dos calzadas, sin
// rótulo. Ambas conservan el nombre al pasar Sargento Flores.
const movidos=new Map([
  // El eje de la calle entre las transversales al este de Tejerina quedaba doce
  // metros al oeste, dentro de las casas.
  ['272.78,19.65',[285.6,23.1]],['297.46,-79.37',[304.7,-77.5]],
  // Zona este: en el medio de las calles que callesMedidas estrecha (este/trazado.js).
  ['406.97,225.63',[405.7,225.3]],['420.87,177.11',[419.6,176.8]],
  ['47.53,441.53',[49,441.9]],['15.18,570.62',[16.3,570.9]],['-11.48,691.76',[-13.6,691.2]],['-40.7,803.83',[-42.8,803.3]],
  ['137.17,464.8',[138.6,465.2]],['103.13,593.6',[104.6,594]],['176.61,475.01',[178.1,475.4]],['143.13,603.53',[144.6,603.9]],
  ['216.33,485.22',[217.1,485.4]],['182.85,614.31',[183.6,614.5]],['255.48,495.44',[256.9,495.8]],['223.13,623.96',[224.6,624.3]],
  ['87.81,-68.02',[85.7,-68.6]],['71.64,-17.52',[69.5,-18.1]],
  ['330.37,34.97',[329.9,34.8]],['316.47,94.27',[314.8,93.8]],['302.57,145.34',[301.7,145.1]],
  // De La Rotonda al hospital, en el medio de las calles ya estrechadas (sureste/rotonda.js).
  ['-794.49,1624',[-793.4,1624.4]],['-817.75,1698.9',[-816.7,1699.2]],['-821.16,1738.33',[-820,1737.1]],
  ['-821.16,1782.59',[-819.6,1782.6]],['-822.01,1816.63',[-821,1816.8]],['-918.18,1733.51',[-917.8,1732.3]],
  ['-1214.64,1668.83',[-1213.5,1668.3]],['-1128.68,1702.3',[-1127.9,1701.7]],['-1184.86,1577.19',[-1183.7,1576]],
  ['-1096.63,1610.67',[-1095.6,1609.5]],['-1237.91,1734.36',[-1236.7,1734.8]],['-1236.2,1741.74',[-1235,1742.1]],
  ['-704.27,1347.4',[-703.5,1347.7]],['-734.91,1437.62',[-733.7,1438.0]],['-763.56,1528.11',[-762.1,1528.4]],['-1010.67,1353.36',[-1009.4,1353.8]],
  ['-1042.72,1446.13',[-1042.2,1446.3]],['-891.51,1591.38',[-891.4,1591.4]],['-856.62,1499.46',[-857.2,1499.6]],['-923.85,1682.16',[-922.8,1682.5]],['-963.86,1791.38',[-963,1792.4]],
  // Bajada de Cochabamba al paso a desnivel, por la calzada y no por el bordillo (sureste/trazado.js).
  ['-390.22,1032.78',[-389.6,1034.5]],
  // Ayacucho al llegar a la 6 de Agosto, en el medio de la calle ya estrechada.
  ['-336.32,1173.21',[-337,1175.2]],
  // Calzada norte de la avenida del Ejército en Raika Bakovic, donde el eje iba por la acera.
  ['-169.5,1079.3',[-170,1081.9]],
])
function rotular([nombre,tipo,puntos]) {
  const p=puntos.map(q=>movidos.get(q.join())??q), via=[nombre,tipo,p]
  if(!nombre && [p[0],p.at(-1)].some(([x,z])=>x===-354.47 && z===-173.28))
    return ['Potosí',tipo,p]
  if(!nombre && p[0][0]===-216.31 && p[0][1]===-260.1)return ['Pje. Barrientos',tipo,p]
  if(!nombre && p[0][0]===-239.29 && p[0][1]===-162.21)return ['Pje. Arcilia Ortuño',tipo,p]
  if(!nombre && p[0][0]===-656.04 && p[0][1]===702.54)return ['Diagonal',tipo,p]
  // El mapa escribe Backovic; las placas y las vistas, Bakovic.
  if(/Backovic/.test(nombre))return [nombre.replace('Backovic','Bakovic'),tipo,p]
  // Al sur de Aldana el eje del mapa sigue la fachada oeste y no la calzada: en
  // el satélite la calle es una cuesta de nueve metros que queda al este.
  if(nombre==='Soria Galvarro' && p.at(-1)[0]===-1057.48)
    return [nombre,tipo,[...p.slice(0,3),[-982.3,1571],[-1036.7,1725.4],[-1053.1,1776.7]]]
  return via
}

// El mapa une en una cuña sin ancho las tres isletas de la avenida Brasil y
// tapa los dos pasos de coches entre ellas. Al sur de la terminal ponía un
// triángulo de acera en la calzada de Raika Bakovic y dejaba sin losa la plataforma.
const partidas = {
  '142.29,376.5': medianaBrasil.map((m) => [0, isleta(...m)]),
  '25.62,361.27': [[0, plataformaTerminal]],
  // Panamericana: la jardinera entre las dos calzadas sustituye a la cuña y a la isleta.
  '-1559.42,1513.2': [[0, contornoJardinera(jardineras[0])]],
  '-1558.24,1514.4': [[0, contornoJardinera(jardineras[1])]],
  '-1409.46,1582.52': [[0, contornoJardinera(jardineras[2])]],
}

export default {
  ...data,
  blocks:data.blocks.flatMap(b=>partidas[b[1][0].join()]??[cerrarCallejonLaPlata(b)]),
  parks:data.parks.map(r=>parqueJacha(parquesVillarroel(pisoCancha(parqueNoreste(r))))),
  roads:[...data.roads.filter(r=>!esCallejonFalsoLaPlata(r) && !esPasajePadilla(r)).map(rotular),
    // OSM 314860175/176/184 y los tres tramos de gradas 918075833,
    // 918075837 y 397153585. La Plata enlaza con el pie de la cuesta.
    ['La Plata',5,[[-795.72,272.64],[-796.41,385.69],[-798.09,441.81],[-801.96,527.85],[-806.69,588.49]]],
    ['Presidente Montes',5,[[-856.14,277.18],[-848.68,295.99],[-841.75,337.27],[-841.46,387.13],
      [-847.49,520.17],[-849.41,527.93],[-867.4,596.72]]],
    ['León',2,[[-890.93,527.96],[-849.41,527.93],[-801.96,527.85]]],
    ['Rodriguez',2,[[-894.23,390.31],[-841.46,387.13],[-796.47,385.64]]],
    ['Tupiza',2,[[-926.59,600.25],[-895.58,595.64],[-867.4,596.72]]],
    ['Tupiza',5,[[-867.4,596.72],[-806.69,588.49]]],
    ['La Paz',6,[[-704.02,270.93],[-693.21,378.83],[-680.44,511.32],[-679.55,519.22],[-673.07,568.35]]],
    // Hay dos bocacalles distintas, separadas por unos diez metros
    // en La Paz. El callejón acaba dentro de la manzana de la 6.
    ['Montesinos',2,[[-802.72,770.07],[-708.81,776.02]]],
    ['Callejón Tupiza',2,[[-671.08,578],[-638.12,573.9],[-615.94,573.72]]],
    ['Tupiza',5,[[-806.69,588.49],[-731.64,576.76],[-673.07,568.35]]],
    ['Soria Galvarro',5,[[-764.96,271.91],[-755.62,385.36],[-737.32,523.92],[-731.64,576.76],[-725.27,647.79],[-720.45,708.68],[-716.13,755.29],[-708.81,776.02]]],
    ['León',5,[[-801.96,527.85],[-737.32,523.92],[-679.55,519.22]]],
    ['Aroma',5,[[-764.96,271.91],[-703.99,271.02]]],
    ['6 de Octubre',6,[[-457.17,-124.2],[-448.66,-170.73],[-445.82,-185.76],[-421.2,-342.4]]],
    ['Lira',5,[[-592.9,-124.9],[-457.17,-124.2]]],
    ['Av. Sargento Flores',6,[[-590.7,-193.2],[-448.66,-170.73]]],
    ['Av. Sargento Flores',6,[[-445.82,-185.76],[-590,-206.4]]],
    ['Av. Panamericana',5,calzadaNueva],
    ...callesSur,
    ...callesNorte,
  ].map(centrarLaPaz).map(centrarNoreste).map(centrarOeste).map(centrarMedidos).map(centrarContinuos)
}
