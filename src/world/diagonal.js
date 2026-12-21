import {acera,cuadra,predio as casa} from './predios'

const monte='MONTESINOS', diagonal='DIAGONAL', paz='LA PAZ'
const liso={plainRoof:true,sinBajante:true}
const zinc={...liso,roof:'zinc'}
const sinPlaca={...liso,sinPlaca:true}
const cps=ancho=>casa(ancho,'urgenciasPetrolera',10.963,0xe2ecdf,[],{...sinPlaca,customRoof:true})
const punta=ancho=>casa(ancho,'puntaDiagonal',4.437,0xe6ded7,[],{...sinPlaca,roof:'zinc'})
const amarilla=ancho=>casa(ancho,'amarillaLaPaz',4.29,0xe4ba6f,[],{...sinPlaca,roof:'zinc'})
export const frentesDiagonal=[
  ...cuadra(diagonal,'HERRERA',monte,
    acera(-668.48,709.33,[
      casa(4.723,'medicalDiagonal',13.917,0xb0665f,[],{...sinPlaca,customRoof:true}),
      casa(6.106,'noviasDiagonal',10.413,0xe3c7a0,[],{...sinPlaca,ladrilloVisto:true}),
      casa(9.146,'balconAzafran',10.313,0xd6b778,[],{...sinPlaca,customBlock:true,customRoof:true,muroHasta:3.48}),
      casa(11.332,'sastreriaDiagonal',7.349,0xc1ad97,[],sinPlaca),
      casa(7.047,'postigosDiagonal',10.349,0xdabe7d,[],{...sinPlaca,customBlock:true,customRoof:true,muroHasta:3.48}),
      casa(6.588,'bajanteDiagonal',9.831,0xe2d2a9,[],sinPlaca),
      casa(5.433,'escalonesDiagonal',7.338,0xdac79e,[],sinPlaca),
      casa(3.46,'proaSoria',10.316,0xe1d9c8,[],sinPlaca),
    ],{arboles:[16.077],poda:true,aparcar:[3.571,12.979,22.439,28.493,36.752,43.648,49.156],alBorde:true,postes:[]}),
    acera(-699.16,771.99,[
      punta(7.929),
      casa(4.59,'cabinasDiagonal',10.812,0xc68d4d,[],sinPlaca),
      casa(4.961,'viviendaPotosi',7.249,0xd6cdc2,[],{...liso,base:3.14,vuelo:.589,marco:0x463636,zocalo:0x9e7657,altoBase:2.977,pieza:'baldosa',
        vanos:[[.229,1.681,'reja',1.547],[.741,1.38,'madera',2.61,0x594639]],altos:[[.479,4.061,1.886,5.193]]}),
      casa(5.986,'modasGraciela',7.37,0xd5cabc,[],zinc),
      cps(28.634),
    ],{aparcar:[],postes:[1.211,22.722,50.609],transformador:2})),
  ...cuadra('HERRERA','SORIA GALVARRO','LA PAZ',
    acera(-714.13,713.68,[
      casa(2.148,'grisDeHerrera',5.463,0x8d9290,[],{...sinPlaca,roof:'zinc',pañoCiego:true}),
      casa(15.694,'alfeizaresHerrera',5.427,0x939894,[],{...sinPlaca,roof:'zinc'}),
      casa(9.449,'tallerFlex',4.063,0xac9f8c,[],{...sinPlaca,customRoof:true}),
      casa(10.103,'medicalDiagonal',13.917,0xb0665f,[],{...sinPlaca,customRoof:true,ocupacion:[[.796,1,.679]]}),
    ],{postes:[26.196],aparcar:[]})),
  ...cuadra(monte,'SORIA GALVARRO',paz,
    acera(-660.05,777.81,[
      cps(11.341),
      casa(10.838,'dosPortadasMontesinos',7.72,0xe8ded0,[],zinc),
      casa(8.458,'ocreMontesinos',10.376,0xd4ad7d,[],liso),
      amarilla(3.159),
    ],{aparcar:[],postes:[21.971]})),
  ...cuadra(monte,'SORIA GALVARRO',paz,
    acera(-690.03,783.74,[
      casa(14.711,'tejasRemendadas',3.682,0xddd2bd,[],{...sinPlaca,customRoof:true}),
      casa(5.511,'dosDintelesVerdes',3.586,0x487067,[],{...sinPlaca,customRoof:true}),
      casa(5.424,'barFox',3.719,0xbe9d7d,[],{...sinPlaca,customRoof:true,ocupacion:[[.071,.095,1.078]]}),
      casa(6.257,'cortinasVino',4.721,0xeadbcc,[],{...sinPlaca,ventana:true}),
    ],{aparcar:[6.448,14.935,26.623],postes:[26.478]}),
    acera(-658.54,788.8,[
      casa(2.19,'cortinasVino',4.721,0xeadbcc,[],{...sinPlaca,primera:true}),
    ],{sinEje:true}),
    acera(-657.16,790.5,[
      casa(4.435,'cortinasVino',4.721,0xeadbcc,[],sinPlaca),
    ],{sinEje:true})),
  // La calle angosta se ve sólo desde los cruces. En el centro se
  // estiman los vanos y el ancho de las casas entre las dos cornisas.
  ...cuadra(paz,'HERRERA',monte,
    acera(-644.21,778.08,[
      casa(7.687,'curvaDeLaPaz',4.317,0x89ada4,[],sinPlaca),
      casa(6.861,'viviendaPotosi',7.287,0xf1e8d9,[],{...zinc,base:3.553,vuelo:.469,marco:0x61483b,zocalo:0xa9998b,altoBase:1.119,
        vanos:[[.117,.966,'madera',2.611,0x834536],[.519,2.293,'reja',1.443],[.849,1.085,'madera',2.592,0x694736]],
        altos:[[.172,1.297,1.619],[.492,1.662,1.619],[.822,1.339,1.619]]}),
      casa(5.533,'ladrilloEnObra',13.857,0x59554c,[],{...liso,pisos:3,ladrilloVisto:true,revestir:0x807360,muro:'baldosa',estructura:0x51493d,ladrillo:0x746153,marco:0xc48747,
        vanos:[[.485,4.016,'cortinaMetal',2.847,0xbd8b53]],altos:[[.218,1.135,2],[.521,1.391,3],[.826,1.141,2]]}),
      casa(6.595,'viviendaPotosi',6.826,0x64a99a,[],{...zinc,marco:0x654439,altoBase:2.996,pieza:'piedra',zocalo:0x70675b,
        vanos:[[.261,2.408,'cochera',2.676,0x47635c],[.817,1.246,'madera',2.557,0x657b6d]],altos:[[.216,1.595],[.715,1.947]]}),
      casa(6.791,'revoqueGastado',4.716,0xd6bc95,[],{...liso,customRoof:true,metal:1,
        vanos:[[.204,1.185,'tabla'],[.651,2.035,'reja',1.315],[.903,.882,'tabla']],pinta:[.324,.463]}),
      casa(8.31,'viviendaPotosi',7.37,0xce9153,[],{...zinc,marco:0x914635,base:3.462,vuelo:.295,faja:3.52,
        vanos:[[.116,.945,'madera',2.421,0xab6c44],[.381,1.438,'reja'],[.719,2.531,'cochera',2.863,0x983e30]],
        altos:[[.196,2.103],[.493,1.911],[.809,2.179]]}),
      casa(7.6,'revoqueGastado',4.582,0xb09779,[],{...zinc,contador:.356,pinta:[.716,.929],
        vanos:[[.214,1.723,'madera',2.834],[.54,1.389,'tabla',2.76]]}),
      casa(16.784,'muroMontesinos',4.786,0xbdac97,[],{...sinPlaca,roof:'zinc'}),
    ],{aparcar:[],postes:[1.597,33.647]}),
    acera(-663.02,721.67,[
      punta(6.141),
      casa(6.578,'revoqueGastado',4.591,0xb78473,[],{...zinc,antepecho:1.981,
        vanos:[[.18,1.414,'reja',1.473],[.589,1.32,'madera'],[.856,1.041,'ventana',1.311]],contador:.418}),
      casa(7.429,'viviendaPotosi',7.372,0xe5d8bd,[],{...zinc,altoBase:1.036,marco:0x984c35,base:3.768,vuelo:.299,
        vanos:[[.196,1.667,'reja'],[.648,2.965,'cochera',2.816,0x974b3b]],altos:[[.294,2.066],[.734,2.215]]}),
      casa(7.219,'ladrilloEnObra',10.349,0xc97b5a,[],{...liso,ladrilloVisto:true,
        vanos:[[.187,1.521,'porton',2.476,0x91715c],[.677,2.461,'metal',2.578]],altos:[[.265,2.175],[.746,1.894]],contador:.386}),
      casa(5.877,'revoqueGastado',4.208,0xc3a477,[],{...zinc,customRoof:true,metal:1,
        vanos:[[.174,1.127,'reja',1.5],[.551,1.489,'tabla'],[.853,1.212,'tabla']],grieta:.336}),
      casa(6.485,'viviendaPotosi',7.273,0xd4aa6d,[],{...zinc,marco:0x76493a,zocalo:0xb78965,
        vanos:[[.143,1.08,'madera',2.674,0x9f6948],[.493,1.522,'reja'],[.787,1.446,'madera',2.727,0xb97741]],
        altos:[[.194,1.29],[.526,1.536],[.812,1.185]]}),
      amarilla(8.161),
    ],{postes:[13.593,37.591],semaforo:'inicio',rojo:true,frenteCruce:true,aparcar:[11.395,24.674,31.324,40.29]})),
]
