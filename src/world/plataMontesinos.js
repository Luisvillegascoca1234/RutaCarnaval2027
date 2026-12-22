import { altaPresidente } from './prediosPresidente'
import { acera,cuadra,predio as casa } from './predios'

const plata='LA PLATA',monte='MONTESINOS'
const liso={sinBajante:true,sinPlaca:true,plainRoof:true}
const zinc={...liso,roof:'zinc'}
const vieja={...liso,customRoof:true,metal:1}
const tigo=casa(11.658,'azulLaPlata',4.448,0x30459a,[],vieja)

export const casaSobreLaRoca=(ancho,ocupacion=[])=>casa(ancho,'medianeraDeRoca',13.413,0xe3d7c5,[],{
  ...liso,nivelar:[-784.67,723.1],ocupacion,
})

export const plataMontesinos=[
  ...cuadra(plata,monte,'CARO',
    acera(-811.16,776.55,[
      casa(10.24,'revoqueGastado',7.413,0xb46f48,[],{...zinc,marco:0x81513c,
        vanos:[[.166,1.414,'madera'],[.514,1.581,'reja'],[.856,1.347,'madera']],
        altos:[[.137,1.458,1.689,5.383],[.486,1.461,1.689,5.384],[.822,1.438,1.683,5.38]],cinta:3.797}),
      tigo,
    ],{postes:[],aparcar:[]}),
    acera(-808.05,799.93,[
      casa(18.824,'galeriaAltaPlata',8.241,0xe4cca0,[],zinc),
      casa(8.73,'rosaLaPlata',6.933,0xc88a7f,[],liso),
    ],{postes:[],aparcar:[],sinSenal:true})),
  ...cuadra('CARO','PRESIDENTE MONTES',plata,
    acera(-818.68,796.37,[
      altaPresidente(25.437),
      casa(5.387,'revoqueGastado',8.412,0xb7afa2,[],{...zinc,nivelar:true,marco:0x7b402e,
        vanos:[[.513,3.87,'cortinaMetal',2.972,0x9d584e]],altos:[[.524,1.316,2.344,5.284]],grieta:.803}),
      casa(10.643,'revoqueGastado',6.903,0xb0a79a,[],{...liso,nivelar:true,marco:0x714436,
        vanos:[[.175,1.462,'reja',1.257],[.467,1.456,'madera'],[.694,1.284,'reja',1.235],[.925,1.043,'madera',2.393]],
        altos:[[.174,1.247,.947,5.342],[.517,1.331,.917,5.37],[.892,1.331,.972,5.392]],contador:.811,cinta:4.547,pinta:[.147,.357]}),
      casa(10.846,'casasDelEstanque',4.958,0xd9d3bd,[],{...liso,nivelar:true,marco:0x734432,
        chapa:0x978572,customRoof:true,canal:0x746859,desgaste:.597,grieta:.737,
        vanos:[[.194,1.513,'reja',1.416],[.471,1.312,'madera',2.862],[.785,1.561,'reja',1.484]],cinta:3.457}),
      casa(5.881,'revoqueGastado',3.946,0x48947f,[],{...liso,nivelar:true,customRoof:true,teja:0x926c4c,
        vanos:[[.253,1.253,'tabla',2.612,0x5b8065],[.802,1.108,'porton',2.246,0x315279]],grieta:.451,contador:.61}),
      casa(6.282,'obraAbierta',16.924,0xb17c61,[],{...liso,nivelar:true,customBlock:true,muroHasta:0,
        base:3.353,pisos:4,pilares:[.026,.489,.974],machon:.741,pretiles:[1.146,1.193,.986,.742],
        vanos:[[.5,5.65,'cochera',2.8,0x969a95]]}),
      casa(10.736,'manitosCaro',9.744,0xbe9b69,[],{...liso,nivelar:true}),
      casa(10.417,'revoqueGastado',3.712,0xddd7c7,[],{...liso,nivelar:true,marco:0x654539,
        vanos:[[.104,1.183,'reja',1.563],[.403,1.163,'madera',2.243],[.797,2.812,'porton',2.722,0x785653]],
        contador:.513,pinta:[.506,.636]}),
      {...tigo,width:10.089},
    ],{postes:[8.646,41.597,63.207,82.309],aparcar:[12.672,48.221],sinInicio:true}),
    acera(-914.26,778.23,[
      casa(14.168,'revoqueGastado',4.887,0xb9b0a2,[],{...liso,nivelar:true,marco:0x625342,
        vanos:[[.516,1.377,'porton',2.359,0x838b86]],cinta:3.328,pinta:[.71,.926],grieta:.387}),
      casa(10.148,'torreOnduladaCaro',19.192,0xe5d4bb,[],{...liso,ladrilloVisto:true,nivelar:true}),
      casa(6.038,'revoqueGastado',3.591,0xa29583,[],{...liso,nivelar:true,
        vanos:[[.549,4.092,'cochera',2.843,0x9b6354]],customRoof:true,metal:1,flecha:.368}),
      casa(5.823,'revoqueGastado',3.651,0xe4dace,[],{...liso,nivelar:true,
        vanos:[[.219,1.071,'porton',2.41,0x985d50],[.639,1.387,'reja',1.312]],pinta:[.726,.967],
        teja:0xa15942,customRoof:true,flecha:.62}),
      casa(3.514,'revoqueGastado',3.387,0xdecdba,[],{...liso,nivelar:true,vanos:[[.453,2.35,'porton',2.559,0x884a47]]}),
      casa(17.639,'revoqueGastado',4.712,0xc68883,[],{...liso,nivelar:true,
        vanos:[[.082,1.263,'madera',2.492],[.237,1.572,'reja',1.474],[.451,1.679,'reja',1.479],
          [.704,1.726,'reja',1.514],[.909,1.216,'tabla',2.531]],antepecho:1.814,marco:0x774338,
        reja:0xd3ba95,cinta:3.697,pinta:[.723,.847],grieta:.524}),
      casa(16.756,'estriasCaro',7.413,0xc2d2c3,[],{...liso,nivelar:true}),
      casa(6.913,'revoqueGastado',3.254,0xcebfb2,[],{...liso,nivelar:true,vanos:[[.722,1.243,'madera',2.302]],pinta:[.124,.447]}),
      casa(8.136,'casasDelEstanque',4.211,0xe5d9cb,[],{...liso,nivelar:true,marco:0x825644,
        vanos:[[.591,2.741,'porton',2.808,0xa47369]],chapa:0xafa68f,customRoof:true,alto:.876}),
      casa(3.726,'casasDelEstanque',3.562,0xe0d1b9,[],{...liso,nivelar:true,marco:0x726256,
        vanos:[[.4,1.3,'porton',2.46,0xa2a19b]],chapa:0xc0c5c1,customRoof:true}),
      casa(3.25,'miradoresCaroPlaM',9.35,0xe3ebe6,[],{...liso,nivelar:true,customBlock:true,customRoof:true,muroHasta:0,sinPlaca:true}),
    ],{postes:[6.28,34.561,72.353],aparcar:[38.57,79.228],sinInicio:true})),
  // En el extremo de Herrera se sube entre la roca y un mirador
  // acristalado. No hay imagen intermedia por estas gradas.
  ...cuadra(plata,'HERRERA',monte,
    acera(-787.83,728.04,[
      casaSobreLaRoca(4.1,[[0,1,2.1]]),
    ],{sinEje:true}),
    acera(-796.25,766.72,[
      casaSobreLaRoca(10.442),
      casa(9.19,'casaDeGradas',5.12,0xbc9d7f,[],{...zinc,base:1.797,marco:0x704237,
        vanos:[[.36,1.365,2.587,'madera'],[.777,1.163,1.469]],medidor:.547,tubo:true}),
      casa(7.141,'ladrilloEnObra',10.434,0xc58873,[],{...liso,pisos:2,altos:[[.239,1.631,3],[.739,1.838,3]],
        vanos:[[.246,1.526,'madera',2.561],[.699,1.776,'reja',1.398]],fierros:[[.075,.834],[.893,.963]]}),
      casa(12.818,'revoqueGastado',10.371,0xd0b696,[],{...zinc,
        vanos:[[.169,2.211,'reja'],[.522,1.413,'madera'],[.732,1.515,'reja']],
        altos:[[.207,1.688,1.713,5.212],[.5,1.687,1.718,5.212],[.833,1.687,1.718,5.212],
          [.202,1.694,1.414,8.139],[.471,1.821,1.414,8.139],[.836,1.822,1.414,8.139]],
        cinta:3.502,contador:.363}),
    ],{postes:[],aparcar:[],sinSenal:true})),
]
