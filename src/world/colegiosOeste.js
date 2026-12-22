import { acera, cuadra, predio, puerta, porton } from './predios'

// Entorno de los colegios Anglo Americano, Santa María Magdalena Postel y
// del coliseo del Colegio Alemán, entre Bolívar, Murguía, Camacho y el
// pie del cerro al oeste de Baptista. Panorámicas de agosto de 2015 y
// cartografía en fuentes-centro.md. Los predios van de oeste a este en
// Sucre, Bolívar y Murguía y de norte a sur en Baptista, Linares, Petot
// y Camacho, como los dibuja surveyedLots.
const sucre='SUCRE', bap='BAPTISTA', lin='LINARES', bol='BOLÍVAR'
const pet='PETOT', cam='CAMACHO', mur='MURGUÍA', sinNombre='CALLE SIN NOMBRE'
const propio={customBlock:true,muroHasta:0,sinPlaca:true,sinBajante:true}
const zinc={roof:'zinc'}
// Petot no tiene eje cartografiado entre Sucre y Murguía. El paso queda
// a cargo de las aceras de las dos calles transversales.
const sinEje={sinEje:true}
// La rasante sube 8,5 m entre Linares y Baptista (escarpa de grade.js).
// Cada predio se nivela a la cota de su frente y el zócalo absorbe la
// diferencia; en llano la corrección es nula.
const casa=(ancho,estilo,alto,color,locales,extras={})=>
  predio(ancho,estilo,alto,color,locales,{nivelar:true,...extras})

export const colegiosOeste=[
  // Manzana del Anglo Americano.
  ...cuadra(sucre,bap,lin,
    acera(-1468.97,1212.2,[
      casa(23.2,'angloSucre',11.2,0xf1ead8,[],propio),
      casa(34.3,'muroTigoAnglo',2.86,0x3f6fae,[],propio),
      casa(16.2,'pabellonesLin',5,0xeeebe3,[],{...propio,customRoof:true,plainRoof:true}),
    ],{colegio:true,aparcar:[8.6,15.4,31.5],postes:[3.2,37.6,63.8],arboles:[22.4,46.6,60.1,69.6],poda:true})),
  ...cuadra(bap,bol,sucre,
    acera(-1524.04,1148.44,[
      casa(6.2,'adobe',4.3,'cal',[puerta()],{...zinc,marco:0xe9e6dc,zocalo:0xcfc8ba}),
      casa(33.57,'angloPrimaria',7.42,0xeee2c4,[],propio),
    ],{colegio:true,escolar:12.6,aparcar:[9.5,16.2,23,29.8],postes:[2.4,33.1],arboles:[19.6,36.2],poda:true}),
    acera(-1539.66,1191.29,[
      casa(26.43,'angloAmericano',11.4,0xf0e8d2,[],propio),
    ],{colegio:true,escolar:4.8,postes:[1.2],sombrillas:[9.6]}),
    acera(-1551.74,1198.69,[
      casa(55.14,'flancoColiseo',13.6,0xf1ece0,[],propio),
    ],{aparcar:[9.8,16.4,23.2],postes:[3.6,41.7],arboles:[29.1,35.6,48.2],poda:true,paso:3.6,flecha:{s:8.8,sentido:-1,raya:5.5,desv:.55}}),
    acera(-1539.27,1254.52,[
      casa(49.78,'tapiaTenis',4.45,0xf1efe6,[],propio),
    ],{postes:[.95,43.5],aparcar:[]})),
  ...cuadra(bap,bol,sucre,acera(-1510.42,1111.07,[casa(2.13,'angloEsquina',4.64,0xf3f0e6,[],propio)],sinEje)),
  ...cuadra(bol,bap,lin,
    acera(-1508.83,1109.66,[
      casa(27,'angloBolivar',4.64,0xf3f0e6,[],propio),
      casa(17,'torreDecoBolivar',10.6,0xf2efe6,[],propio),
      casa(8.6,'negroLin',6.8,0xf2efe8,[],propio),
      casa(3.3,'portonLin',2.4,0x7a5a56,[],propio),
      casa(11.4,'naranjaLin',9.7,0xe3a57f,[],propio),
    ],{colegio:true,escolar:3.4,aparcar:[34.5,46.6,55.2],postes:[1.5,23.8,47.5],arboles:[12.6,29.4,60.3]})),
  // Baptista al sur de la casa club y la calle sin nombre (OSM 571401937)
  // que cierra el club por el sur. Sin panorámicas: tapias según el
  // contorno del club en OSM y casas genéricas al este.
  ...cuadra(bap,sucre,sinNombre,
    acera(-1540.52,1266.93,[casa(12.47,'clubTenis',3.92,0xeeece3,[],propio)],{arboles:[9.6],poda:true}),
    acera(-1545.11,1278.87,[casa(12.79,'cercoTenis',2.3,0xeeece3,[],propio)],{arboles:[6.4],poda:true}),
    acera(-1553.33,1295.75,[casa(18.78,'cercoTenis',2.3,0xeeece3,[],propio)],{arboles:[4.2,13.6],poda:true})),
  ...cuadra(sinNombre,bap,lin,
    acera(-1502.11,1312.59,[
      casa(35.6,'cercoTenis',2.3,0xeeece3,[],propio),
      casa(6.2,'adobe',4.12,0xd9c9a8,[puerta(),puerta()],{...zinc,marco:0x6c3b2f}),
      casa(6.1,'cinta',6.42,0xe9e1cf,[porton(0x5a3a3e),puerta()],{marco:0x5c3b2b}),
      casa(6.02,'cinta',7.42,0xe9dfc4,[puerta()],{marco:0x6b4030}),
    ],sinEje)),

  // Coliseo del Colegio Alemán y la vereda norte frente a su terraza.
  ...cuadra(sucre,'SUCRE ALTA',bap,
    acera(-1625.62,1175.33,[
      casa(40.49,'terrazaColiseo',3.44,0x9a8b78,[],propio),
      casa(37,'coliseoAleman',13.6,0xf1ece0,[],propio),
    ],{aparcar:[48.6,55.6],postes:[8.2,44.9,73.4],arboles:[14.6,21.2,27.6,34.2,40.6,59.4,65.9,72.2],poda:true}),
    acera(-1549.81,1188.19,[
      casa(32,'galpon',6.82,0xc9c2b4,[porton(0x6f6a63),puerta()],{...zinc,zocalo:0x9a948c}),
      casa(44.15,'muroTejaSucre',4.62,0xefe4cc,[],propio),
    ],{postes:[12.3,52.1],aparcar:[20.6,28.1]})),

  // Murguía frente al parque Postel y su vereda sur.
  ...cuadra(mur,pet,cam,
    acera(-1311.89,1343.26,[
      casa(26,'postelAulas',11.2,0xe9dcc0,[],propio),
      casa(30,'postelPortada',7.6,0xe8d9b5,[],propio),
      casa(25.5,'naranjaPos',9.4,0xcf7a45,[],{...propio,customRoof:true,plainRoof:true}),
    ],{...sinEje,colegio:true})),
]
