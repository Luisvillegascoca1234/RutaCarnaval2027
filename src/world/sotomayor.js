import { potosiEste, potosiOeste } from './noreste/colas'
import { fila } from './noreste/lotes'
import { acera, cuadra, predio as casa, puerta, porton, local, cortina } from './predios'

const liso={plainRoof:true}
const retiro={customBlock:true,muroHasta:0,sinPlaca:true}
const sur='SOTOMAYOR',seis='6 DE OCTUBRE',pot='POTOSÍ',pasaje='ARCILIA ORTUÑO'
const adobe=(b,c,...vanos)=>casa(b,'adobe',4.183,c,vanos,{roof:'zinc',marco:0x80563e})
const antiguo=(b,c,h,vanos,altos=[],extra={})=>casa(b,'viviendaPotosi',h,c,[],{...liso,vanos,altos,...extra})
const verja=(b,c,teja=false,extra={})=>casa(b,'casitasSotomayor',3.874,c,[],{...retiro,teja,...extra})
const cochera=(b,c,tono=0x733830)=>casa(b,'tapial',3.784,c,[porton(tono)],{roof:'zinc'})
const perfileria=(b,c,tono)=>casa(b,'vecindad',6.847,c,[puerta(),porton()],{ejes:3,marco:tono,...liso})

// Del portón en ochava de Polimédica al edificio con el espejo azul.
// Las antiguas tapias dan a patios y no llevan frentes de tiendas.
export const sotomayor=[
  ...cuadra(sur,seis,pot,
    acera(-323.42,-332.56,[
      casa(18.56,'calaminaSoto',2.369,0x9c9380,[],{...liso,customRoof:true,sinPlaca:true}),
      casa(10.23,'tapial',3.723,0xc3a68b,[puerta()],{roof:'zinc'}),
      antiguo(6.017,0xb1a18e,5.924,[[.162,.805,'madera'],[.46,.885,'madera'],[.76,1.133,'madera']],[[.384,1.276,.731],[.69,1.029,.803]],{restos:true}),
      casa(6.424,'ladrillo',10.144,'ladrillo',[puerta(),cortina(0x915246)],{ejes:2,marco:0x734939,zocalo:0x82432e,azulejos:true}),
      casa(6.371,'adobe',3.904,'cal',[puerta('metal'),puerta()],{marco:0xd9ccb4}),
      casa(10.564,'azulejoSoto',7.212,0xe9e3d5,[],liso),
      casa(12.589,'pisosSoto',7.072,0x9baf96,[],{...liso,ladrilloVisto:true,marco:0x27665b}),
      casa(16.932,'polimedica',10.653,0xeee3b8,[],{...liso,customRoof:true,bandera:true,alturaPlaca:3.027}),
    ],{aparcar:[53.594],postes:[.99,39.51,72.71]}),
    acera(-414.57,-333.34,[
      casa(13.75,'espejoSotomayorNorte',17.32,0xe1cbb0,[],{...liso,fondo:10.48}),
      casa(5.95,'espejoSotomayorNorte',14.02,0xc4c495,[],{...liso,ladrilloVisto:true,fondo:10.48}),
      adobe(12.782,'arena',puerta(),puerta(),puerta()),
      cochera(3.517,'arena',0xad4647),
      casa(7.74,'ladrillo',6.858,'ladrillo',[local('','visillo'),puerta(),puerta()],{ejes:2,...liso,marco:0x643d36}),
      casa(9.31,'listones',9.785,'ladrillo',[porton(0x6d3c31),puerta(),cortina()],{marco:0xa47255,ejes:2,ladrilloVisto:true}),
      casa(4.12,'tapial',3.675,'piedra',[cortina(0xbfc4c5)]),
      casa(11.48,'pisosSoto',7.186,0xcd8472,[],{...liso,ladrilloVisto:true}),
      antiguo(15.38,0xcdbda6,5.453,[[.171,1.447,'reja',1.614],[.632,1.101,'reja']],[],{zocalo:0xab927d,restos:true,roof:'zinc'}),
    ],{aparcar:[],postes:[1.115,36.448,76.592]})),
  ...cuadra(sur,pot,pasaje,
    acera(-160.7,-312.68,[
      casa(10.287,'smileSoto',7.694,0xd0a96f,[],liso),
      perfileria(7.612,'humo',0x716157),
      casa(11.082,'vanosSoto',7.539,'marfil',[],liso),
      adobe(7.264,'maiz',puerta('porton'),puerta()),
      antiguo(15.52,0xb6a892,6.623,[[.133,1.244,'reja'],[.394,1.065,'madera'],[.58,1.034,'madera'],[.801,2.809,'porton']],[[.174,1.501],[.399,1.561],[.611,1.224],[.821,1.436]],{faja:3.242,moldura:0xbfac97}),
      casa(10.164,'balcones',6.721,0x6eb5a8,[puerta(),local('','visillo'),puerta()],{marco:0x7b4537,moldura:0xe7dbcf,ejes:2,roof:'zinc'}),
      casa(12.237,'ladrillo',7.142,'ladrillo',[puerta(),porton(0xb08759)],{marco:0x663631,bandera:true}),
      antiguo(8.156,'cemento',7.07,[[.177,.987,'malla'],[.561,3.276,'metal',2.998,0x644d41]],[[.188,1.263],[.523,2.67],[.821,1.114]],{zocalo:0x7b6650}),
      casa(9.055,'guindaSoto',11.186,0xbd4150,[],liso),
      perfileria(8.162,0x7baf8f,0xe3dcbe),
      perfileria(9.689,0xe4d4b0,0x795734),
      cochera(5.781,'salmon'),
      casa(12.111,'jardin',7.697,'damasco'),
      casa(5.935,'tapial',3.715,'arena',[porton(0xa64536)],{roof:'zinc'}),
      antiguo(9.137,0xcaba9d,4.56,[[.119,.947,'madera'],[.329,1.033,'reja'],[.681,.946,'madera']],[],{restos:true,altoBase:.52,zocalo:0x94928d,roof:'zinc'}),
    ],{sinFin:true,adoquin:true,postes:[1.352,28.29,71.47,96.553,124.07],aparcar:[19.32,46.2,53.23,111.33,119.913]}),
    acera(-306.99,-319.82,[
      casa(10.663,'pisosSoto',6.543,0xd9b186,[],{...liso,revocado:true}),
      casa(5.826,'vecindad',7.844,0xa85a40,[puerta('porton')],{ejes:1,marco:0x774b3d,ladrilloVisto:true}),
      verja(11.771,0xdaca9d,true),
      verja(11.718,0xe1ae63,false,{portadaTeja:true}),
      casa(7.49,'adobe',4.158,0xb08b6e,[puerta(),puerta()],{roof:'zinc'}),
      cochera(4.331,'ocre',0x517857),
      adobe(9.374,0xd49e61,puerta(),puerta('porton')),
      verja(10.33,0xe6d5bc,true),
      verja(10.517,0xe2cfaf),
      casa(15.97,'tapiaOrtu',4.122,0xe5decc,[],{lateral:true,plainRoof:true,fondo:2.133}),
    ],{adoquin:true,arboles:[72.374,84.688,89.38],poda:true,postes:[18.9,48.44,85.215],aparcar:[]}),
    acera(-201.08,-306.51,[
      casa(11.728,'lateralOrtu',3.775,0xbaa98e,[],{plainRoof:true,fondo:2.133}),
      casa(9.251,'tapial',3.87,'cal',[puerta(),porton(0x873f32)]),
      verja(10.499,0xc9b4a2,false,{portadaTeja:true}),
      casa(10.6,'chaletSoto',4.713,0xe19f93,[],{...retiro,customRoof:true}),
    ],{adoquin:true,sinInicio:true,sinFin:true,aparcar:[8,14.016]})),

  ...cuadra(sur,'VÁSQUEZ',seis,
    acera(-426.94,-350.07,[
      ...fila('6.2 8.4 C#968f82 | Q f2.9,5.7 v.9:1.5x1.9@3.4 v4.6:.9x1.7@3.5 v.9:1.5x1.5@6.2 v4.6:.9x1.4@6.2 w.7:1x1.2@1.3#5f262c w3.6:.8x.8@1.7#5f262c'),
      casa(11.92,'mirador',7.228,'rosaViejo',[puerta(),porton(0x964b3a)],{...liso,marco:0x996f5a}),
      casa(15.73,'adobe',4.635,0xe5b470,[puerta(),puerta(),puerta()],{marco:0x804b35}),
      casa(5.614,'jardin',9.484,0xc56854,[],{...liso,marco:0x8c3934}),
      cochera(4.891,'arena',0x964738),
      casa(13.355,'tapial',3.526,'ladrillo',[],{roof:'zinc'}),
      casa(9.066,'oficinas',10.278,0xbb8362,[puerta(),porton()],{...liso,marco:0x753934}),
      casa(11.299,'ladrillo',7.494,'ladrillo',[puerta(),puerta(),porton()],{ejes:3,marco:0xf4e2c1}),
      perfileria(12.223,0x6cb3ab,0xeae0ce),
      antiguo(16.873,0x7cbcbf,6.975,[[.098,1.447,'reja'],[.312,1.498,'reja'],[.486,1.142,'madera'],[.732,1.479,'madera'],[.896,1.051,'madera']],[[.14,2.122],[.32,1.721],[.61,1.667],[.85,1.693]],{faja:3.308,moldura:0xd4e8df}),
      casa(8.356,'mirador',7.275,0x96c8bd,[porton(),puerta()],{ejes:2,marco:0x385e54}),
      casa(22.414,'salmonSoto',7.125,0xd99581,[],{...liso,roof:'zinc'}),
    ],{adoquin:true,aparcar:[18.443,66.431,92.88,101.92,137.332],postes:[4.984,42.578,71.91,102,129.94],eje:4.1}),
    acera(-575.61,-356.31,[
      antiguo(11.79,'cemento',5.075,[[.282,2.41,'porton'],[.67,1.513,'reja']],[],{bandera:true}),
      casa(12.388,'adobe',4.989,0xcbb798,[puerta(),puerta()],{marco:0xe6d5c1}),
      casa(11.495,'ladrillo',10.247,'ladrillo',[cortina(),puerta()],{...liso,ladrilloVisto:true}),
      casa(6.212,'adobe',3.634,'ocre',[puerta()]),
      antiguo(12.143,'cal',5.152,[[.118,1.249,'reja'],[.459,2.562,'metal',2.819,0xb95641],[.807,1.271,'madera']],[],{bandera:true,marco:0x874033,moldura:0x884738,faja:3.791}),
      casa(11.415,'tapial',3.669,'arena',[puerta(),porton(0x9c4f47)]),
      perfileria(10.279,'perla',0x805244),
      adobe(11.544,'tierra',puerta(),puerta(),porton()),
      casa(9.581,'vecindad',6.098,0x8c8b76,[puerta(),porton()],{ejes:2}),
      antiguo(12.704,'taupe',4.766,[[.256,.874,'madera'],[.876,3.176,'metal',2.956,0x508b3a]],[],{restos:true}),
      antiguo(10.698,0x898d86,5.638,[[.189,1.417,'reja'],[.568,1.131,'madera'],[.818,1.073,'madera']],[],{restos:true,faja:3.752}),
      antiguo(4.412,'humo',6.509,[[.414,1.225,'cortinaMetal',2.618,0xa2604f]],[[.456,1.736]]),
      casa(18.435,'odontologiaSotoNorte',7.056,0xd2cabc,[],liso),
    ].map(p=>({...p,fondo:6.4})),{adoquin:true,postes:[7.36,33.41,71.538,102.11,131.51],aparcar:[],eje:4.1})),
  // La esquina de la clínica, al norte del último cruce transitable.
  // El tramo de Potosí hasta Santa Cruz está en noreste/colas.js.
  ...cuadra(pot,'SANTA CRUZ',sur,
    acera(-291.25,-452.44,[
      ...potosiOeste,
      casa(10.701,'adobe',4.715,'piedra',[puerta(),puerta()]),
      casa(11.262,'vecindad',7.524,'cemento',[puerta(),puerta(),porton()]),
      casa(11.183,'adobe',4.043,0xbbb0a0,[puerta(),puerta(),puerta()]),
      casa(5.267,'portadaTejas',3.912,'cal',[],liso),
      casa(7.982,'polimedica',10.653,0xeee3b8,[],{...liso,customRoof:true}),
    ],{sinInicio:true,sinEje:true}),
    acera(-304.22,-330.15,[
      ...potosiEste,
      casa(13.506,'ladrillo',7.632,'ladrillo',[porton(),puerta()]),
      casa(9.949,'cinta',7.27,0xe4ddcd,[puerta(),puerta(),local('','visillo')],{marco:0x754232,ejes:3}),
      casa(10.772,'smileSoto',7.694,0xd0a96f,[],liso),
    ],{sinInicio:true,sinEje:true})),
]
