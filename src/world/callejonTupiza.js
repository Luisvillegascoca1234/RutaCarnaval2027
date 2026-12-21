import { cuadra,acera,predio as casa } from './predios'

const liso={plainRoof:true,sinBajante:true}
const zinc={...liso,roof:'zinc'}
const teja={...liso,customRoof:true}
const angosto={aparcar:[],postes:[],adoquin:true,sinFin:true}
const remate={...angosto,sinInicio:true,sinEje:true}
const cierre=(x,z,puerta=false)=>acera(x,z,[
  casa(2.11,'fondoTupiza',4.826,0xc39e7d,[],{...liso,puerta,sinPlaca:true,fondo:3.23}),
],remate)

export const callejonTupiza=[
  ...cuadra('LA PAZ','LEÓN','CALLEJÓN TUPIZA',
    acera(-663.86,573.27,[
      casa(3.44,'huariLeon',6.337,0xaf7248,[],{...zinc,sinPlaca:true}),
      casa(6.837,'viviendaPotosi',4.189,0xdaaf78,[],{...zinc,altoBase:.807,faja:3.8,zocalo:0x8a8072,marco:0x62382c,
        vanos:[[.141,1.281,'madera'],[.441,1.368,'madera'],[.802,1.78,'reja',1.238]]}),
      casa(6.529,'blancaRancheria',9.87,0xefeadd,[],liso),
      casa(18.632,'patioTerracota',3.747,0x9e5035,[],{...zinc,fondo:.896}),
      casa(5.055,'tiendaTupiza',3.836,0x9ecdd2,[],teja),
      casa(7.93,'centroArt',4.064,0xdca46f,[],{...zinc,art:true}),
      casa(6.448,'centroArt',4.736,0xe7ba86,[],{...liso,sinPlaca:true}),
    ],{aparcar:[],arboles:[4.827,9.225,20.31,43.293],poda:true,postes:[29.358],paso:52.314})),
  // Las vistas desde La Paz documentan la entrada y los cambios de
  // altura. Las divisiones tras el primer quiebre son aproximadas.
  ...cuadra('CALLEJÓN TUPIZA','LA PAZ','FONDO',
    acera(-632.28,569.91,[
      casa(8.846,'revoqueGastado',4.736,0xe7ba86,[],{...zinc,altoBase:1.081,vanos:[],grieta:.476,sinPlaca:true}),
      casa(7.596,'viviendaPotosi',6.217,0xbca685,[],{...liso,marco:0x845139,vanos:[[.201,1.782,'cochera',2.453],[.716,1.136,'reja']],
        altos:[[.204,1.344,1.184],[.686,1.856,1.235]]}),
      casa(9.783,'ladrilloEnObra',10.02,0xc37357,[],{...liso,ladrilloVisto:true,pisos:2,marco:0x825334,
        vanos:[[.268,2.692,'cochera',2.684],[.745,1.221,'madera',2.343]],altos:[[.212,1.316],[.742,1.728]],fierros:[[.1,.641],[.89,.831]]}),
      casa(5.558,'revoqueGastado',3.411,0xcb9c77,[],{...teja,cumbrera:2.62,vanos:[[.274,1.278,'tabla'],[.72,1.347,'reja']]}),
    ],angosto),
    acera(-662.86,580.31,[
      casa(6.19,'entelTupiza',3.138,0xcfbbad,[],{...zinc,sinPlaca:true,callejon:true}),
      casa(6.739,'revoqueGastado',3.283,0xc9a89c,[],{...teja,metal:1,flecha:.61,vanos:[[.171,1.125,'tabla'],[.763,1.026,'porton',2.223,0x76a79f]]}),
      casa(8.384,'viviendaPotosi',7.684,0xbea084,[],{...liso,marco:0x66422b,vanos:[[.417,3.138,'cochera',2.86,0x845942],[.851,1.274,'madera',2.491]],
        altos:[[.382,2.477],[.772,1.28]],base:3.313,vuelo:.387,faja:6.885}),
      casa(5.821,'viviendaPotosi',6.842,0xf1ebe2,[],{...liso,vanos:[[.331,1.194,'reja'],[.721,1.23,'madera']],altos:[[.53,2.436]]}),
    ],angosto),
    acera(-615.79,569.7,[
      casa(8.263,'viviendaPotosi',6.763,0xe8d4b6,[],{...zinc,marco:0x896d5a,vanos:[[.282,2.519,'cochera',2.781],[.801,1.323,'reja']],
        altos:[[.231,1.486],[.57,1.147],[.824,1.316]]}),
      casa(8.168,'revoqueGastado',4.117,0xc2ab8e,[],{...teja,contador:.303,grieta:.722,vanos:[[.17,1.325,'tabla'],[.599,1.56,'reja']]}),
    ],{...angosto,sinInicio:true}),
    acera(-634.27,577.44,[
      casa(9.852,'revoqueGastado',3.976,0xbfaa99,[],{...teja,vanos:[[.196,1.479,'madera'],[.797,1.463,'tabla']],pinta:[.366,.571]}),
      casa(8.814,'ladrilloEnObra',6.437,0xc37551,[],{...liso,pisos:1,ladrilloVisto:true,vanos:[[.371,2.743,'metal',2.654],[.84,1.165,'madera',2.682]],altos:[[.391,2.561]]}),
    ],{...angosto,sinInicio:true}),
    cierre(-615.7,577.2),cierre(-613.27,576.16),cierre(-612.17,573.41,true),cierre(-613.34,570.68)),
]
