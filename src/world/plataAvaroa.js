import { acera,cuadra,predio as casa } from './predios'

const plata='LA PLATA', tupiza='TUPIZA', soria='SORIA GALVARRO'
const liso={sinBajante:true,sinPlaca:true,plainRoof:true,nivelar:true}
const chapa={...liso,customRoof:true,metal:1}
const tapia={...liso,customBlock:true,customRoof:true,muroHasta:0}
export const casaDePaves=(ancho,opciones={})=>casa(ancho,'curvaDelPaves',10.427,0xefece4,[],{
  ...liso,nivelar:[-799.73,598.42],...opciones,
})

export const grisTupiza=ancho=>casa(ancho,'puertaDeTupiza',4.059,0xb5a694,[],{...liso,customRoof:true})
export const casaMarfilTupiza=ancho=>casa(ancho,'marfilTupiza',7.176,0xe6dfbe,[],{...liso,customRoof:true})
export const ochavaDeLeon=ancho=>casa(ancho,'blancaALaPlaza',6.966,0xede5d6,[],{...liso,customRoof:true})
export const puertaEnLaPlata=(ancho,opciones={})=>casa(ancho,'puertaEnLaPlata',3.954,0xd5c8b4,[],{...liso,...opciones})
export const plataAvaroa=[
  ...cuadra(plata,tupiza,'HERRERA',
    acera(-801.84,682.62,[
      casaDePaves(6.328),
      casa(11.116,'miradoresDeAvaroa',10.216,0xf0eddf,[],liso),
      casa(3.23,'revoqueGastado',3.617,0xd4c5b6,[],{...liso,vanos:[[.5,2.893,'cochera',3.089,0xa65d57]]}),
      casa(8.864,'ladrilloFrenteAlParque',6.432,0xbf6943,[],tapia),
      // En el primer tramo se distinguen las roscas de ladrillo sin revocar.
      // La puerta de hierro queda entre las dos series de arcos pintados.
      casa(12.616,'arcadasSanMiguel',4.483,0xb0836b,[],{...tapia,nivelar:false,vanos:6,visto:true}),
      casa(10.602,'arcadasSanMiguel',4.483,0xd5a68e,[],{...tapia,nivelar:false,vanos:5}),
      casa(4.309,'portonSanMiguel',6.164,0xd7a692,[],tapia),
      casa(8.481,'arcadasSanMiguel',4.483,0xd6a893,[],{...tapia,nivelar:false,vanos:4}),
      casa(20.222,'lienzoDeLaCuesta',3.932,0xb8927b,[],{...tapia,nivelar:false}),
    ],{postes:[1.893,22.824,44.654,65.83],aparcar:[14.16,36.141,65.218],arboles:[25.131,40.087,50.68,72.51],
      copas:['thin','bare','bare','copa'],setos:[[47.927,51.843,5,1.092],[57.421,64.34,7,1.221],[78.158,82.371,4,1.294]]})),
  ...cuadra(tupiza,plata,soria,
    acera(-799.62,594.18,[
      casaDePaves(6.955,{tupiza:true}),
      casa(10.267,'revoqueGastado',4.132,0xeee9df,[],{...chapa,marco:0x675144,altoBase:.593,
        vanos:[[.149,1.642,'reja',1.464],[.434,1.134,'madera',2.843],[.789,1.825,'reja',1.541]],cinta:3.482,
        reja:0xbcbab6,pinta:[.576,.746],contador:.67,flecha:.884}),
      casa(6.521,'revoqueGastado',3.874,0xd9c0ad,[],{...chapa,
        vanos:[[.219,1.471,'tabla',2.371],[.649,2.696,'cochera',2.782,0x8c4537]],pinta:[.344,.585],grieta:.803}),
      casa(7.412,'viviendaPotosi',6.966,0xc59373,[],{...liso,roof:'zinc',vuelo:.39,base:3.349,
        vanos:[[.276,1.333,'madera',2.765],[.679,2.296,'reja',1.616]],altos:[[.253,1.314,1.465,5.012],[.686,2.398,1.534,5.012]]}),
      casa(9.732,'revoqueGastado',3.917,0xc6ac94,[],{...chapa,
        vanos:[[.177,1.118,'madera'],[.537,1.284,'reja',1.431],[.843,1.157,'tabla',2.776]],pinta:[.238,.52],contador:.956}),
      casa(8.551,'revoqueGastado',4.984,0xbc9a7c,[],{...liso,customRoof:true,vanos:[[.231,1.966,'porton',3.271],[.725,1.481,'reja',1.652]],
        grieta:.548,cinta:4.116,teja:0x966d54}),
      grisTupiza(8.91),
    ],{postes:[18.821,47.369],aparcar:[24.115,42.849]}),
    acera(-738.34,571.74,[
      casa(15.829,'tapiaDeTupiza',4.215,0xcab494,[],{...tapia,tupiza:true}),
      casa(9.142,'revoqueGastado',3.934,0xb4a691,[],{...chapa,
        vanos:[[.31,2.313,'porton',2.776,0x614432],[.76,1.641,'tabla',2.482]],pinta:[.421,.762],grieta:.547}),
      casa(6.618,'revoqueGastado',4.164,0xd3bdaa,[],{...chapa,
        vanos:[[.235,1.468,'ventana'],[.682,1.319,'madera',2.649]],cinta:3.567,contador:.918}),
      casa(11.07,'revoqueGastado',5.917,0xc3ac96,[],{...liso,customRoof:true,vanos:[[.781,1.569,'tabla',2.583]],
        altos:[[.207,1.066,1.248,4.392],[.673,1.217,1.246,4.392]],grieta:.359,teja:0x8d5939,pinta:[.36,.735]}),
      casaMarfilTupiza(14.953),
    ],{postes:[5.468,38.556],aparcar:[]})),
  ...cuadra(soria,'LEÓN',tupiza,
    acera(-742.94,530.13,[
      ochavaDeLeon(2.951),
      casa(6.814,'fajasCarmesies',10.258,0xc23d4a,[],liso),
      casa(11.453,'laboratorioSoria',13.392,0xece6d3,[],{...liso,ocupacion:[[.049,.136,.597],[.787,.998,.903]]}),
      casa(7.234,'azulejosVerdesSoria',7.041,0xd4c5ac,[],{...liso,roof:'zinc'}),
      casa(4.442,'ventanasDelCedro',6.798,0xca8255,[],{...liso,roof:'zinc'}),
      casaMarfilTupiza(3.459),
    ],{postes:[1.443,9.898,24.673],arboles:[3.23,20.424,28.344,34.857],poda:true,aparcar:[4.225,16.154,30.855]})),
  ...cuadra(plata,'LEÓN',tupiza,
    acera(-798.36,581.12,[
      puertaEnLaPlata(9.595,{tapial:true}),
      casa(10.456,'patioDeLosTejados',8.331,0xe6d6c4,[],tapia),
      casa(1.641,'revoqueGastado',3.065,0xbabdac,[],{...chapa,vanos:[[.513,1.384,'cortinaMetal',2.983,0x66827b]]}),
      casa(21.937,'tapiaDeTupiza',3.618,0xd1bfa7,[],tapia),
    ],{postes:[],aparcar:[],sinSenal:true})),
  // Dos bocacalles enfrentadas. Las imágenes a pie de calle se detienen
  // en ambas esquinas. Particiones y puertas del centro estimadas.
  ...cuadra('LEÓN',plata,soria,
    acera(-794.53,534.77,[
      puertaEnLaPlata(5.063),
      casa(12.241,'revoqueGastado',3.657,0xe0d8c5,[],{...liso,customRoof:true,vanos:[
        [.122,1.428,'reja',1.311],[.352,1.419,'madera',2.494],[.662,1.256,'tabla',2.173],[.886,1.477,'reja',1.149]],
        zocalo:0xb69b82,teja:0xa86b4c,marco:0x873533,alero:0x85634c}),
      casa(6.849,'revoqueGastado',4.047,0xb9a08d,[],{...chapa,vanos:[[.511,3.171,'porton',2.836,0x96584e]],pinta:[.735,.919],contador:.211}),
      casa(8.173,'viviendaPotosi',6.485,0x799f96,[],{...liso,roof:'zinc',altos:[[.273,1.667,1.336,4.919],[.714,1.652,1.334,4.919]],
        vanos:[[.209,1.179,'reja'],[.803,1.614,'madera',2.649]],marco:0x4f645a,vuelo:.417,base:3.218}),
      ochavaDeLeon(14.638),
    ],{postes:[10.978,29.411],aparcar:[]})),
]
