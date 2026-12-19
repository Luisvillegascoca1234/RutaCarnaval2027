import {cuadra,acera,predio as casa,puerta,local,porton,cortina} from './predios'

const calle='OBLITAS'
const quieta={sinInicio:true,sinFin:true,eje:'',aparcar:[]}
const patio={...quieta,sinEje:true}
const chapa=(c=0x834333)=>porton(c)
export const oblitas=[
  ...cuadra(calle,'6 DE OCTUBRE','POTOSÍ',
    acera(-391.37,15.78,[
      casa(14.35,'obraOblitas',14.49,'cemento',[],{customBlock:true,customRoof:true,muroHasta:0,sinPlaca:true}),
      casa(21.45,'obraOblitasEste',14.49,'cemento',[],{customBlock:true,muroHasta:0}),
      casa(15.72,'cocheraOblitas',3.975,'blanco',[],{customBlock:true}),
      casa(10.32,'ladrilloOblitas',16.79,'ladrillo',[],{customBlock:true,muroHasta:0}),
      casa(7.61,'viviendaPotosi',7.142,0xcf8d76,[],{marco:0x543c35,roof:'zinc',plainRoof:true,
        zocalo:0x954f3f,pieza:'estuco',vanos:[[.195,.979,'madera',2.77],[.742,1.94,'reja']],altos:[[.211,1.49],[.711,1.624]]}),
      casa(8.79,'viviendaPotosi',6.82,0xc68679,[],{marco:0x72453a,roof:'zinc',plainRoof:true,
        zocalo:0x874a44,pieza:'estuco',vanos:[[.225,2.594,'cochera',2.769,0x883a2d],[.653,.932,'madera',2.57]],altos:[[.413,2.651,1.59]]}),
    ],{postes:[.83,36.12,64.3],aparcar:[47.4,53.3]}),
    acera(-471.02,25.33,[
      casa(12.66,'dentalOblitas',4.581,0xc88e78,[],{plainRoof:true,roof:'zinc'}),
      casa(13.8,'rojaOblitas',4.581,0xc88e78,[],{plainRoof:true,roof:'zinc'}),
      casa(7.72,'celosiaOblitas',4.26,'cal'),
      casa(7.51,'adobeOblitas',5.743,0xc2a384,[],{roof:'tile',plainRoof:true}),
      casa(14.235,'tapiaPortonOblitas',3.984,0xd5bc98,[],{fondo:.43,roof:'zinc'}),
      casa(10.38,'rosaOblitas',5.47,0xd4ad99,[],{roof:'zinc',plainRoof:true}),
      casa(10.12,'rosaOblitas',7.26,0xd4ad99,[],{roof:'tile',plainRoof:true}),
    ],{postes:[1.29,30.8,65.42],aparcar:[]})),
  ...cuadra(calle,'POTOSÍ','PAGADOR',
    acera(-244.33,21.42,[
      casa(8.47,'adobe',4.37,'arena',[puerta(),puerta('malla'),puerta('porton')],{roof:'zinc',zocalo:0x978271,marco:0x483731}),
      casa(10,'vecindad',7.32,'salmon',[chapa(),puerta()]),
      casa(16,'patio',4.43,'marfil'),
      casa(18,'adobe',4.09,'tierra',[puerta(),chapa()]),
      casa(15,'ladrillo',11.73,'ladrillo'),
      casa(13,'galpon',4.13,'crema',[chapa(0x504841),puerta()]),
      casa(18.8,'ladrillo',10.86,'ladrillo',[puerta('porton'),chapa()]),
      casa(11.3,'tapial',3.63,'humo',[chapa(),puerta()]),
      casa(22.7,'tapiaOblitas',3.92,'salmon',[],{bandera:true,roof:'zinc'}),
    ],{aparcar:[91,116.5]}),
    acera(-379.79,29.85,[
      casa(16.3,'vanosOblitas',7.28,0xc6c5ba,[],{plainRoof:true}),
      casa(26.2,'escuela',7.33,'cal',[],{marco:0x755e4d,ejes:7}),
      casa(19.7,'cercaColegio',3.44,'piedra'),
      casa(21.3,'escuela',7.65,'cal',[],{marco:0x504544,ejes:6}),
      casa(25.1,'escuela',10.91,'cal',[],{marco:0x523f33,ejes:6,puerta:4}),
      casa(6.8,'galpon',4.11,'cemento',[chapa(0x634c37)]),
      casa(12.2,'ladrillo',7.92,'ladrillo',[puerta(),puerta('malla')],{zocalo:0x958871}),
    ],{aparcar:[27,93.2,102,118.2]})),
  ...cuadra(calle,'PAGADOR','VELASCO GALVARRO',
    acera(-199.53,22.14,[
      casa(9.8,'auza',7.67,0xd77c88,[],{plainRoof:true}),
      casa(11.6,'tapiaOblitas',3.92,'tierra'),
      casa(12,'vecindad',7.35,'taupe',[puerta(),chapa(0x757061)]),
    ],{sinFin:true,aparcar:[6.6,19.5],postes:[1.3,30.2]}),
    acera(-165.55,23.66,[
      casa(9.9,'mirador',10.8,'perla',[puerta(),chapa(0x568974)]),
      casa(16.5,'listones',7.49,'maiz',[puerta(),puerta('malla'),local('','visillo'),puerta()],{marco:0x758292,zocalo:0x7a8e99}),
    ],{sinInicio:true,aparcar:[7.6,15.7]}),
    acera(-236.01,32.16,[
      casa(11.3,'jardin',7.08,'ladrillo',[],{marco:0x654537}),
      casa(9.2,'ladrillo',7.51,'ladrillo',[chapa(0x66332d),local('','abarrotes')]),
      casa(7.4,'tapial',3.28,'rosa',[puerta('malla'),chapa(0x587057)]),
      casa(9.4,'vecindad',10.43,'piedra',[chapa(0x8a4333),cortina(0x8f463c),puerta()]),
    ],{sinFin:true,aparcar:[],bolardos:[.8,2.7,4.6,6.6]}),
    acera(-186.05,33.13,[
      casa(11.1,'cinta',7.58,'perla',[puerta(),chapa()]),
      casa(9.6,'tapial',4.12,'arena',[puerta('porton'),chapa()]),
      casa(14.2,'adobe',4.41,'marfil',[puerta(),chapa(),puerta('malla')]),
      casa(10.7,'casaHastial',4.23,'tierra',[],{retiro:1.7,roof:'zinc'}),
    ],{sinInicio:true,aparcar:[12.4,18.3,36.5]})),
  ...cuadra('PASAJE',calle,'VILLARROEL',
    acera(-196.85,32.79,[
      casa(16.4,'vecindad',10.43,'piedra'),
      casa(15,'tapial',3.82,'salmon',[chapa(0x54342c)]),
      casa(14.2,'jardin',7.82,'cal'),
      casa(17,'taller',4.7,'perla',[chapa(0xab6c4c),puerta()]),
      casa(22.2,'adobe',4.31,'tierra'),
      casa(17.2,'galpon',3.92,'damasco',[chapa(),puerta()]),
    ],{...quieta,aparcar:[21,27,57,76.3]}),
    acera(-209.58,135.38,[
      casa(18.2,'cinta',7.58,'perla'),
      casa(13.6,'vecindad',7.82,'crema'),
      casa(11.4,'tapial',3.75,'piedra',[puerta(),chapa()]),
      casa(13.4,'adobe',4.58,'cal',[chapa(),puerta()]),
      casa(11.9,'jardin',7.71,'salmon'),
      casa(17.2,'taller',4.66,'ladrillo',[chapa(),puerta(),chapa(0x55655b)]),
      casa(18.7,'adobe',4.38,'arena',[puerta(),chapa(0x7b4738)]),
    ],quieta)),
  ...cuadra('PASAJE',calle,'SARGENTO FLORES',
    acera(-191.92,22.27,[
      casa(12.6,'tapial',3.95,'arena',[chapa(0x4a705f),puerta()]),
      casa(14.3,'vecindad',7.54,'perla'),
      casa(16.4,'mirador',10.8,'perla',[puerta(),chapa(0x568974)]),
    ],patio),
    acera(-191.29,-21.63,[
      casa(16.1,'tapial',4.17,'salvia',[puerta(),chapa(0x8e3e36)]),
      casa(14.7,'patio',4.13,'arena'),
      casa(13.5,'vecindad',7.35,'taupe'),
    ],patio),
    acera(-159.6,-15.58,[casa(18,'cinta',7.48,'cal',[puerta(),chapa(0x8b413a),puerta('malla')])],patio),
    acera(-164.31,4.32,[casa(17.6,'listones',7.49,'maiz',[puerta(),local('','visillo'),chapa(0xa58d5d)],{marco:0x758292,zocalo:0x7a8e99})],patio)),
]
