import {cuadra,acera,predio as casa,puerta,local,porton,cortina} from './predios'
import { lote } from './noreste/lotes'
import { pazEste } from './noreste/colas'

const calle='VILLARROEL'
const arbolada=arboles=>({arboles,poda:true})
const reja=(b)=>casa(b,'verjaRoja',7.54,'crema',[],{plainRoof:true,retiro:1.68})
const esquina=(b)=>casa(b,'piedraVillarroel',13.37,'cal',[],{plainRoof:true})
const pasaje={sinInicio:true,sinFin:true,eje:''}

const belzu={ensanche:1.23,baldosas:true}
const medico=b=>casa(b,'colegioMedico',13.38,0xe5c086,[],{plainRoof:true,sinPlaca:true,sinBajante:true})
const abierto={customBlock:true,muroHasta:0,sinPlaca:true}
export const villarroel=[
  ...cuadra('LA PAZ','OBLITAS','BELZU',
    acera(-705.75,120.79,[
      casa(13.02,'tapial',3.17,'crema',[puerta(),porton()]),
      casa(15.93,'cinta',7.25,'marfil',[puerta(),cortina(),porton()]),
      casa(11.23,'adobe',4.58,'crema',[puerta(),puerta('porton')]),
      casa(13.642,'listones',11.653,'tierra',[puerta(),puerta(),cortina()],{marco:0x714231}),
      casa(30.75,'galeria',11.422,'cal',[puerta(),porton(),puerta(),cortina(),puerta('malla')],{marco:0x805248}),
      casa(9.624,'heladosBelzu',11.193,0xb05c48,[],{plainRoof:true,ladrilloVisto:true}),
    ],{sinEje:true})),
  ...cuadra('LA PAZ','BELZU','AROMA',
    acera(-696.56,264.42,[
      casa(16.349,'adobe',4.753,'piedra',[local('BORDADOS','ropa','blanco'),local('BORDADOS','telas','azul'),puerta('malla')],{roof:'tile'}),
      casa(9.083,'adobe',4.327,'crema',[puerta(),porton()]),
      casa(14.557,'cinta',7.438,'salmon',[puerta(),cortina(),puerta()]),
      casa(15.973,'ladrillo',9.874,'ladrillo',[porton(),puerta()]),
      ...pazEste,
    ],{sinEje:true})),
  ...cuadra('BELZU','LA PAZ','VÁSQUEZ',
    acera(-613.24,118.82,[
      casa(13.966,'heladosBelzu',11.193,0xb05c48,[],{plainRoof:true,ladrilloVisto:true}),
      casa(9.39,'ocreBelzu',6.833,0xdba757,[],{plainRoof:true}),
      casa(8.964,'cinta',6.711,0xe1ae93,[puerta(),puerta('malla'),porton()],{plainRoof:true}),
      casa(9.287,'rojaBelzu',6.826,0xbf613f,[],{plainRoof:true}),
      casa(6.194,'turquesaBelzu',6.645,0x4c988f,[],{plainRoof:true,roof:'zinc'}),
      casa(11.218,'portadaBelzu',6.33,0xecead8,[],{plainRoof:true,roof:'tile'}),
      casa(12.997,'ingenierosBelzu',5.987,0xf4eadc,[],abierto),
      medico(18.451),
    ],{...belzu,arboles:[12.36,15.812,19.91,25.15,39.133,45.635,52.571,59.287,66.23,72.85,79.26,84.63],poda:true,postes:[.761,40.791,77.456],aparcar:[32.12,47.63,68.38,75.18],semaforo:'inicio'}),
    acera(-704.64,136.67,[
      casa(10.56,'aleroBelzu',4.259,0xc2ae91,[],{plainRoof:true,customRoof:true}),
      casa(9.498,'tapial',3.879,'piedra',[porton(0x92463a)],{roof:'zinc'}),
      casa(11.837,'cuartosBelzu',7.061,0xd9bc9f,[],{plainRoof:true}),
      casa(19.095,'cuartosBelzu',4.821,0xaea190,[],{roof:'zinc'}),
      casa(4.376,'tapial',5.037,'cemento',[porton(0x909396)],{roof:'zinc'}),
      casa(12.198,'balconBelzu',7.102,0xbdb9ae,[],{roof:'zinc',plainRoof:true}),
      casa(13.412,'patio',3.951,0x9b846b,[porton(0x403f3a),puerta('malla'),puerta()],{plainRoof:true}),
      casa(9.43,'cinta',6.934,'cal',[puerta(),puerta('porton')],{marco:0x29675d,plainRoof:true}),
    ],{...belzu,arboles:[19.9,27.05,34.279,49.846,69.179,74.916,78.772,83.734],poda:true,postes:[4.71,44.86,81.54],aparcar:[8.7,37.188,44.022,86.28]})),
  ...cuadra('VÁSQUEZ','OBLITAS','BELZU',
    acera(-606.44,24.88,[
      // Muro del Liceo Antofagasta y casa vecina, vistos desde la esquina de Oblitas.
      lote('16.71 3.1 U#9fc4dc | i0.55-2.45:1.15-2.75#eceeee i3.25-5.15:1.15-2.75#eceeee i5.95-7.85:1.15-2.75#eceeee i9.25-11.15:1.15-2.75#eceeee i11.45-13.35:1.15-2.75#eceeee i13.75-15.65:1.15-2.75#eceeee i8.3-8.75:0-3.1#eceeee i16.2-16.65:0-3.1#eceeee o1.5,4.2,6.9,10.2,12.4,14.7:1.6x1.4@1.25#4a3c32 z.6#eceeee')[0],
      lote('10 7.2 P#e6e2dc | Q#b5483c f3.1#b5483c v1.8,4.9,8.1:2x1.3@4.3#3a302c w1.6,8:1.5x1.2 g5:2.6x2.4#6a2a2c z1#d9a898')[0],
      casa(14.477,'tapial',4.13,'piedra',[puerta(),porton(0x98897a)]),
      casa(10.821,'adobe',4.62,'arena',[cortina(),puerta()]),
      casa(12.371,'cinta',7.948,'blanco',[puerta(),porton(),puerta()]),
      casa(11.58,'patio',3.91,'marfil',[puerta(),porton(0x84826b),puerta('malla')]),
      medico(14.742)
    ],{sinEje:true})),
  ...cuadra('BELZU','VÁSQUEZ','6 DE OCTUBRE',
    acera(-502.15,121.62,[
      casa(26.18,'tapiaVerdeBelzu',4.62,0xdac6ac,[],{roof:'tile',sinBajante:true}),
      casa(16.92,'tapiaDalence',5.1,0xceae89,[],{roof:'zinc',sinBajante:true}),
      casa(35,'aulasBelzu',10.38,0xcd7954,[],{plainRoof:true,ladrilloVisto:true,sinBajante:true,fondo:9.94}),
      casa(14.03,'ventanasDalence',7.105,0xe6c799,[],{plainRoof:true,sinBajante:true}),
      casa(5.28,'verjaDalence',2.59,0x9e8873,[],abierto),
    ],{...belzu,postes:[2.06,25.83,49.51,79.31],aparcar:[30.91,37.22,43.54,54.48,67.21]}),
    acera(-600.99,134.65,[
      casa(25.19,'pabellonMaterno',10.526,0xd9e0bd,[],abierto),
      casa(18.35,'hospitalMaterno',10.733,0xe3e0d8,[],abierto),
      casa(11.08,'tanqueMaterno',4.46,0xc0d8ca,[],{plainRoof:true,sinBajante:true,customRoof:true}),
      casa(43.13,'pabellonAntiguo',5.48,0xf7f2e5,[],abierto),
    ],{...belzu,postes:[15.43,43.26,90.98],aparcar:[7.63,13.676]})),
  ...cuadra('VÁSQUEZ','BELZU','PATIO DEL HOSPITAL',
    acera(-603.67,178.71,[
      casa(26.84,'costadoMaterno',10.526,0xd7debf,[],abierto),
      casa(18.519,'tapial',3.831,0xede6d4,[porton(0x275347)],{roof:'tile'}),
    ],{sinEje:true,sinFin:true})),
  ...cuadra(calle,'6 DE OCTUBRE','POTOSÍ',
    acera(-399.73,117.34,[
      casa(7.26,'farmaciaBelzu',13.716,0xf1efe2,[],{plainRoof:true,alturaPlaca:3.071}),
      casa(14.32,'obra490',4.313,0xb6a28d,[],{customBlock:true,sinBajante:true}),
      casa(10.871,'disfraces',7.136,0xab415a,[],{plainRoof:true,sinBajante:true}),
      casa(9.723,'casaInclinada',4.498,0xd6bf9c,[],{plainRoof:true,customRoof:true}),
      casa(14.236,'circulosVillarroel',5.464,0xf4f2e9,[],{plainRoof:true,customRoof:true,sinBajante:true}),
      casa(9.899,'emaus',4.443,0xeae6da,[],{plainRoof:true,sinBajante:true}),
      casa(7.712,'adobeTallado',4.402,0xb7a387,[],{roof:'zinc',sinBajante:true}),
      casa(8.1,'adobeVillarroel',4.284,0xc48d7b,[],{roof:'tile',alturaPlaca:3.37}),
    ],{...arbolada([8.11,19.984,26.145,31.935,39.371,51.273,59.93,66.543,71.285,78.212]),
      ensanche:1.936,baldosas:true,semaforo:'fin',frenteCruce:true,rojo:true,postes:[10.863,37.022,63.281],aparcar:[13.52,18.79,72.92]}),
    acera(-488.71,146.61,[
      casa(5.45,'verjaEspana',2.97,0xf4e4cf,[],{customBlock:true,muroHasta:0,sinPlaca:true}),
      casa(6.43,'muroEspana',10.866,0xf4e4cf,[],{plainRoof:true,customBlock:true,ocupacion:[[.173,.486,1.063],[.663,.957,1.091]]}),
      casa(30.931,'espanaVillarroel',10.747,0xf4e4cf,[],{plainRoof:true,sinBajante:true,fondo:10.13,customRoof:true}),
      casa(16.74,'anexoEspana',3.56,0xf2ddc4,[],{customBlock:true}),
      casa(22.45,'canchaEspana',3.765,0xe1d3c1,[],{customBlock:true,alturaPlaca:2.96,ocupacion:[[.055,.148,.954],[.375,.452,.954],[.648,.743,.954]]}),
    ],{...arbolada([6.38,13.73,19.64,26.842,41.117,46.336,53.51,64.617,73.136,78.48]),
      ensanche:1.936,baldosas:true,colegio:true,paso:80.752,escolar:26.01,baranda:[28.251,40.238],
      postes:[9.223,47.987,80.344],aparcar:[13.29,24.44,45.66,56.36]})),
  ...cuadra(calle,'POTOSÍ','PAGADOR',
    acera(-270.27,129.67,[
      casa(8.941,'heladeriaVillarroel',7.375,0xe8ae54,[],{plainRoof:true,customRoof:true,alturaPlaca:3.626}),
      casa(21.274,'murosPintadosVillarroel',4.481,0xdba65d,[],{plainRoof:true,roof:'zinc',sinBajante:true}),
      casa(30.441,'casaRojaVillarroel',4.787,0xcd9a76,[],{customBlock:true,muroHasta:0}),
      casa(52.7,'colegioJesusMaria',11.62,'taupe',[],{retiro:3.67,plainRoof:true}),
    ],{...arbolada([8.716,15.3,22.8,28.961,39.2,47,56.2,65.7,82.4,92.5,101.2,109.43]),
      postes:[.732,26.08,34.987,81.811],aparcar:[34.1,94.3,101.7],
      colegio:true,escolar:57.2,baranda:[67.6,77.4],sombrillas:[62.24,79.85],paso:83.1}),
    acera(-392.96,153.14,[
      casa(12.119,'casaParqueUnion',7.57,'cal',[],{customBlock:true,muroHasta:3.193,alturaPlaca:2.835}),
      casa(16.281,'portonBlancoVillarroel',7.392,0xd3cbba,[],{customBlock:true,muroHasta:2.916}),
      casa(28.173,'cercaPiedraVillarroel',7.484,'cal',[],{customBlock:true,muroHasta:0}),
      casa(33.763,'jardinHastialesVillarroel',6.857,0xdccbad,[],{customBlock:true,muroHasta:0}),
      casa(21.8,'retornoChalet',7.53,'marfil',[],{customBlock:true,muroHasta:0,plainRoof:true,sinPlaca:true}),
    ],{...arbolada([11.93,24,32,40,51.2,59.8,68.1,78.6,85.7,99,106]),
      semaforo:'inicio',frenteCruce:true,postes:[4.038,39.376,67.574,89.727],aparcar:[31.618,59.931,99.47]})),
  ...cuadra(calle,'PAGADOR','VELASCO GALVARRO',
    acera(-220.14,133.99,[
      reja(16.32),casa(11.43,'patio',4.23,'salmon',[porton(0x7b372c),puerta('malla')]),
      casa(11.83,'tapial',3.92,'arena',[puerta(),porton(0x6d3828)]),
    ],{...arbolada([5.21,11.2,17.61,24.74,32.1,37.6]),aparcar:[5.96],sinFin:true,semaforo:'inicio'}),
    acera(-167.37,142.45,[
      casa(17.2,'adobe',4.38,'arena',[puerta('porton'),local('','abarrotes'),puerta()],{roof:'zinc'}),
      casa(11.4,'casaHastial',4.23,'crema',[],{retiro:.82,roof:'zinc'}),
      casa(14.2,'patio',4.42,'humo',[puerta(),porton(0x4c7160),puerta('malla')]),
    ],{...arbolada([4.82,10,18.7,24.5,31.45,37.72]),sinInicio:true,aparcar:[]}),
    acera(-268.59,165.54,[
      esquina(9.56),casa(14.81,'balconesBlancos',13.98,'cal',[],{plainRoof:true}),
      casa(4.9,'tapial',3.38,'piedra',[porton(0x7e372e)]),
    ],{...arbolada([6.26,14.42,22.7]),sinFin:true,aparcar:[],semaforo:'inicio',frenteCruce:true,rojo:true}),
    acera(-228.83,169.46,[
      casa(23.34,'torreVillarroel',21.25,'marfil',[],{plainRoof:true,fondo:11.3}),
      casa(8.4,'galpon',3.15,'cemento',[porton(0x748681),puerta('porton')]),
      casa(11.8,'balconCorrido',8.26,'perla',[puerta(),porton(0x7d3728)],{roof:'tile',marco:0x9f5448}),
      casa(11.15,'cinta',10.57,'salmon',[puerta(),local('VICKY','ropa','rojo')]),
    ],{...arbolada([4.21,12.43,18.1,24.32,32.8,39.82,46.2]),sinInicio:true,aparcar:[34.6,46.3]})),
  ...cuadra('PASAJE',calle,'AROMA',
    acera(-239.51,168.43,[
      casa(12.3,'tapial',3.38,'piedra',[porton(0x7e372e),puerta()]),
      casa(13.8,'vecindad',7.84,'humo'),
      casa(12.6,'taller',4.19,'ladrillo',[puerta('porton'),porton()]),
      casa(16.3,'ladrillo',8.38,'ladrillo'),
      casa(15.31,'galpon',4.76,'cal',[puerta(),porton(0x423e37)]),
      casa(18.24,'cinta',10.44,'salmon'),
      casa(16.28,'vecindad',7.49,'crema'),
    ],{...pasaje,aparcar:[18.3,41.7,49.3,81.2]}),
    acera(-254.13,268.67,[
      casa(15.6,'torreVillarroel',21.25,'cal',[],{plainRoof:true,fondo:10.42}),
      casa(20,'tapial',3.94,'arena',[porton(0x736868),puerta(),puerta('malla')]),
      casa(16.7,'patio',4.23,'marfil'),
      casa(15.31,'ladrillo',7.88,'ladrillo'),
      casa(18.62,'vecindad',7.36,'piedra'),
      casa(15.66,'galpon',3.53,'cemento',[porton(0x956247),porton(),puerta('porton')]),
    ],{...pasaje,aparcar:[26.3,42.5,66.3]})),
]
