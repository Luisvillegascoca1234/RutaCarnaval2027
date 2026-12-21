import {cuadra,acera,predio as casa,puerta,local,porton,cortina} from './predios'

const calle='AROMA',pag='PAGADOR',vel='VELASCO GALVARRO'
const chapa=(color=0x7b3833)=>porton(color)

const liso={plainRoof:true}
const limpio={...liso,sinBajante:true}
const abierto={customBlock:true,muroHasta:0}
const mural={...limpio,customRoof:true,fondo:1.45}
export const aroma=[
  ...cuadra(calle,'LA PAZ','PRESIDENTE MONTES',
    acera(-696.4,277.67,[
      casa(21.17,'esquinaParqueAroma',4.632,0x7eb191,[],{...limpio,roof:'zinc',alturaPlaca:3.337}),
      casa(10.891,'granateAroma',7.03,0x9a4143,[],limpio),
      casa(10.305,'viejaAroma',4.483,0xcab9a2,[],{...limpio,roof:'zinc'}),
      casa(12.875,'viejaAroma',4.142,0xd9b375,[],{...limpio,roof:'tile',ocre:true}),
      casa(4.235,'portadaFaroles',3.166,0xd4c1a7,[],abierto),
      casa(10.2,'viejaAroma',3.812,0xe9e2d3,[],{...limpio,blanca:true,fondo:2.131}),
      casa(8.692,'cofradiaAroma',11.637,0xc47a57,[],{...limpio,fondo:18.269}),
      casa(4.137,'cancelAroma',3.18,0x963f37,[],{...limpio,fondo:.276}),
      casa(16.832,'casaCurvaAroma',3.142,0xb5a28f,[],abierto),
      casa(13.358,'casetasAroma',3.292,0xe6dfca,[],{...abierto,ocupacion:[[.04,.29,.724],[.45,.979,.786]],sinPlaca:true}),
      casa(15.811,'viverosParque',3.43,0xa1a189,[],abierto)
    ],{sinFin:true,arboles:[82.694,89.698,97.377,108.485,114.914],poda:true,macetas:[70.979,76.516],aparcar:[],postes:[68.51,101.481]})),
  ...cuadra(calle,'LA PAZ','6 DE OCTUBRE',
    acera(-521.16,259.71,[
      casa(29.52,'bordadosAroma',12.962,0x928c7e,[],{...limpio,fondo:12.722,alturaPlaca:3.13}),
      casa(3.65,'tapial',3.629,'maiz',[porton(0xc26532)],{roof:'zinc'}),
      casa(7.348,'torreBordados',18.19,0xcb6549,[],{...limpio,ladrilloVisto:true,fondo:24.6}),
      casa(7.58,'torreBordados',16.045,0xb04355,[],{...limpio,roja:true,ladrilloVisto:true,fondo:15.38}),
      casa(9.05,'azulBarro',3.777,0x8b9b96,[],{...limpio,roof:'zinc',ocupacion:[[.46,.533,.437]]}),
      casa(11.614,'calaminaClaymor',2.996,0x927562,[],abierto),
      casa(17.14,'claymor',16.728,0xc78b51,[],{...limpio,fondo:24.161}),
      casa(17.214,'monteCarlo',16.227,0xcfcab9,[],{...limpio,fondo:17.31,ocupacion:[[.678,.869,.941]]}),
      casa(2.584,'tapial',3.112,'arena',[porton(0x7a4635)],{fondo:1.151}),
      casa(23.41,'tapiaBanderaAroma',5.917,0xd2b68a,[],{...limpio,bandera:false,roof:'tile'}),
      casa(8.69,'balconParque',6.238,0xe9decb,[],liso),
      casa(10.611,'adobeFrenteParque',4.97,0xb7ad93,[],{...limpio,uto:true,roof:'tile'}),
      casa(11.84,'adobeFrenteParque',4.973,0x9c9e83,[],{...limpio,roof:'tile'}),
      casa(2.59,'tiendaBarrioAroma',4.975,0xc9c8be,[],limpio),
      casa(4.719,'vivaAromaNorte',4.978,0x91b75d,[],liso),
    ],{aparcar:[12.68,19.515,30.784,41.266,54.584,91.961,121.952,145.759,154.13,161.619],
      mensulas:[1.606,1.606],elevarCable:1.529,postes:[4.519,28.754,67.856,110.361,119.982,149.352,165.597]})),
  ...cuadra(calle,'6 DE OCTUBRE','POTOSÍ',
    acera(-416.48,262.18,[
      casa(15.984,'lateralFarmaciaAroma',8.829,0x5f9d90,[],liso),
      casa(10.894,'ceramicaAroma',9.783,0xe9d8bc,[],liso),
      casa(17.096,'hastialesAroma',6.083,0xe4d9be,[],abierto),
      casa(11.976,'patioAroma',2.969,0xba604c,[],abierto),
      casa(8.91,'manaAroma',4.773,0xe6b7a0,[],{...liso,ocupacion:[[.395,.478,1.128]]}),
      casa(17.97,'champagnePotosi',9.134,0xcf9956,[],{...liso,alturaPlaca:3.648})
    ],{postes:[2.481,32.537,60.215,78.119],aparcar:[3.94,18.8,34.72,42.238,48.17,61.246,71.34]}),
    acera(-506.72,270.28,[
      casa(2.696,'tiendaAromaNorte',4.864,0xb83034,[],{...liso,roof:'tile'}),
      casa(13.82,'ocreAroma',3.95,0xdbcead,[],{...limpio,roof:'tile'}),
      casa(15.511,'tapialAroma',3.426,0x414b51,[],mural),
      casa(3.155,'tapialAroma',3.391,0x894138,[],{...mural,puerta:true}),
      casa(8.493,'tapialAroma',3.468,0x739db5,[],{...mural,azul:true}),
      casa(9.617,'rosaAromaOeste',8.64,0xf3d5cb,[],{...limpio,ladrilloVisto:true}),
      casa(6.829,'licoreriaAroma',7.343,0xf1eee3,[],{...liso,negra:true}),
      casa(5.618,'licoreriaAroma',7.36,0xeeeeea,[],liso),
      casa(6.938,'viviendaPotosi',7.509,0xe5ded2,[],{...liso,vanos:[[.194,1.17,'madera',2.906],[.741,1.78,'cochera',2.646,0xaa5e4c]],altos:[[.191,1.237,1.079,4.925],[.719,1.728,1.139,4.886]],marco:0xd2c8bb,zocalo:0xac9983}),
      casa(10.912,'verdeAromaPotosi',7.389,0xc7dda8,[],{...liso,alturaPlaca:3.637})
    ],{postes:[],aparcar:[]})),
  ...cuadra(calle,'POTOSÍ',pag,
    acera(-307.13,267.5,[
      casa(16.523,'torreAromaPotosi',31.263,0xe8a274,[],{plainRoof:true,customRoof:true,fondo:16.3,alturaPlaca:2.639}),
      casa(8.91,'guincheAroma',10.53,0xad6b4a,[],{customBlock:true,muroHasta:0}),
      casa(9.96,'ripioAroma',6.07,0xece1cf,[],{customBlock:true,muroHasta:0}),
      casa(10.15,'solAroma',10.55,0xd7cabc,[],{plainRoof:true,ladrilloVisto:true}),
      casa(10.6,'dameroAroma',9.051,0xd5a35b,[],{plainRoof:true,ladrilloVisto:true}),
      casa(10.12,'tapiaCoral',3.56,0xc04b40,[],{plainRoof:true,fondo:3.32}),
      casa(5.86,'miradorAroma',9.67,0xb86951,[],{plainRoof:true,ladrilloVisto:true}),
      casa(17.77,'casaAroma',7.64,0xa0b9a0,[],{bandera:true,plainRoof:true}),
    ],{arboles:[75.82,85.42],poda:true,postes:[16.64,31.28,37.04,64.03,72.04,92.15],
      aparcar:[21.35,69.78,82.31],paso:92.9}),
    acera(-407.05,273.16,[
      casa(22.091,'celosiaAroma',7.55,0xce806a,[],{customBlock:true,muroHasta:2.921,alturaPlaca:2.476}),
      casa(12.44,'sillaresAroma',6.33,0xf5ecdc,[],{customBlock:true,muroHasta:0}),
      casa(10.614,'rosaAroma',9.865,0xd2929c,[],{plainRoof:true}),
      casa(10.916,'curvosAroma',12.61,0xac6b55,[],{customBlock:true,muroHasta:0}),
      casa(8.86,'cremaAroma',4.56,0xe2cea5,[],{plainRoof:true}),
      casa(8.051,'dakoAroma',4.8,0xd5c6b3,[],{plainRoof:true}),
      casa(20.15,'sofia',7.58,'cal',[],{plainRoof:true}),
    ],{aparcar:[],postes:[]})),
  ...cuadra(calle,pag,vel,
    acera(-264.96,268.22,[
      casa(12.3,'vecindad',7.51,'crema',[local('','abarrotes'),puerta('malla'),puerta()],{marco:0x7a3a2c,zocalo:0x926651}),
      casa(8.6,'adobe',4.66,'salmon',[puerta(),chapa()]),
      casa(10.2,'vecindad',7.49,'crema',[puerta('porton'),local('','malla')]),
    ],{arboles:[16.4,23.8],sinFin:true,aparcar:[18.1],paso:2.181}),
    acera(-199.44,271.97,[
      casa(13.8,'chapasAroma',3.53,'cemento'),
      casa(16.83,'portonesAroma',10.87,'ladrillo',[],{plainRoof:true}),
      casa(10.3,'adobe',4.17,'piedra',[puerta(),chapa(0x885d53)]),
      casa(13.9,'vecindad',7.75,'humo',[local('','abarrotes'),puerta(),puerta('malla')]),
    ],{arboles:[10.4,18.7,34.8,43.1],sinInicio:true,poda:true,aparcar:[13.4,21.7,41.5]}),
    acera(-298.99,278.36,[
      casa(19.3,'tapiaAromaPagador',3.29,0xbdb2a2,[],{retorno:true,sinPlaca:true}),
      casa(12.7,'patio',4.33,'perla',[puerta(),chapa()]),
      casa(6.1,'adobe',4.17,'arena',[puerta(),puerta('malla')]),
    ],{sinFin:true,aparcar:[]}),
    acera(-261.05,278.87,[
      casa(14.2,'adobe',4.17,'arena',[puerta(),puerta('malla'),puerta()]),
      casa(10.8,'vecindad',7.22,'cemento',[chapa(0x7c654e),puerta('porton')]),
      casa(15,'tapial',4.47,'gris',[puerta(),puerta('malla'),puerta()]),
      casa(12.2,'adobe',4.31,'cal',[puerta(),puerta('porton')],{zocalo:0xb33f35}),
      casa(7.26,'galpon',5.34,'tierra',[cortina(),puerta()]),
    ],{arboles:[8.6,14.8,23.4,38.7,45.2],poda:true,sinInicio:true,aparcar:[22,41.1,48.3]})),
]
