import { pagadorEstacion } from './pagadorEstacion'
import { cuadra, acera, predio as casa, puerta, porton, cortina, local } from './predios'
import {
  institutoAldana, patioAldana, tiendaSoriaAldana,
  adobeSeisAldana, tejaSeisAldana, obraSeisAldana, rejaSeisAldana,
  verdePotosiAldana, balconPotosiAldana, tapiaPotosiAldana, curvaPotosiAldana,
  nayjama, balconPagadorAldana, puntoEntelAldana, escuelaAldana, cafeAldana, puntaAldana,
} from './aldanaEsquinas'
import { contencionLaPlata, naveSoria } from './sureste/remates'
import { cotaMuroLaPlata } from './muroLaPlata'

const calle='ALDANA', soria='SORIA GALVARRO', seis='6 DE OCTUBRE', pot='POTOSÍ', pag='PAGADOR'
const vel='VELASCO GALVARRO'
const plano={plainRoof:true}
const patio={...plano,customBlock:true,muroHasta:0}
const libre={aparcar:[],postes:[]}
const barrio=(ancho,estilo,alto,color,locales,extras)=>casa(ancho,estilo,alto,color,locales,{nivelar:true,...extras})

// Descenso hacia Velasco Galvarro, de oeste a este. La fachada sur junto
// a La Plata es una sola contención: las casas se ven encima de la piedra.
export const aldana=[
  ...cuadra(calle,'LA PLATA',soria,
    acera(-988.6,1554.86,[
      institutoAldana(46.53),
      patioAldana(29.869),
    ],{aparcar:[11.18,17.74,24.08,30.73,50.6,57.11,64.01],postes:[1.42,39.18,68.14]}),
    acera(-1068.76,1545.32,[
      casa(79.16,'muroAldana',6.492,0xb8aa92,[],patio),
    ],libre)),
  ...cuadra(calle,soria,seis,
    acera(-897.15,1583.98,[
      tiendaSoriaAldana(10.34),
      casa(9.34,'mirador',9.66,'arena',[puerta(),porton(0x61403b)],{...plano,marco:0x5d493f,alero:0xe8e0ca}),
      casa(6.73,'vecindad',7.11,'piedra',[puerta('porton'),porton(0x543d35)],{marco:0x634537}),
      casa(9.62,'cinta',10.36,'humo',[cortina(0x436a87),puerta(),cortina(0x436a87)],{...plano,marco:0x36505a}),
      casa(16.52,'adobe',4.29,'arena',[puerta('malla'),puerta(),porton(0x54716a)],{zocalo:0x9c8d73}),
      casa(8.18,'adobe',4.13,0x928777,[puerta()],{zocalo:0x766c61}),
      adobeSeisAldana(14.99),
    ],{aparcar:[5.98,60.42,67.34],postes:[2.18,26.63,56.78]}),
    acera(-976.86,1569.3,[
      casa(25.88,'naveSoriaAldana',5.18,0xb5a181,[],patio),
      casa(23.32,'solarAldana',3.31,0xa8a295,[],patio),
      casa(17.22,'arcosAldana',8.141,0xc2b19c,[],{...plano,roof:'zinc'}),
      obraSeisAldana(12.345),
    ],{aparcar:[],postes:[21.42,49.95],sombrillas:[3.72]})),
  ...cuadra(calle,seis,pot,
    acera(-797.89,1617.27,[
      tejaSeisAldana(13.373),
      casa(9.574,'adobe',4.63,0x507784,[puerta(),local('','abarrotes'),puerta()],{zocalo:0xbfa575,moldura:0xddcfb3}),
      casa(5.238,'tapial',3.145,0xb9644e,[puerta()]),
      casa(14.33,'patioJardinAldana',3.421,0xe4e4d8,[],patio),
      casa(6.42,'tapial',3.71,'cemento',[porton(0x8e4032)]),
      casa(15.314,'adobe',4.56,'taupe',[puerta(),puerta('malla'),puerta(),puerta()],{roof:'zinc',zocalo:0x8c7661}),
      verdePotosiAldana(15.93),
    ],{aparcar:[8.12,14.35,51.98,58.35],postes:[7.34,53.19,75.12]}),
    acera(-885.8,1598.89,[
      rejaSeisAldana(7.044),
      casa(10.528,'altoAldana',17.61,0xbbb8b3,[],{...plano,ladrilloVisto:true}),
      casa(8.503,'canteriaAldana',9.41,'arena',[],plano),
      casa(8.214,'galeria',13.09,'perla',[porton(0xdddcd1),puerta()],{...plano,marco:0x81736b,alero:0xd5cdbd}),
      casa(9.826,'galeriaAldana',10.319,0xdad7ce,[],plano),
      casa(10.486,'adobe',4.348,'piedra',[porton(0x6d6157),puerta()],{zocalo:0x817366}),
      casa(8.347,'cornisa',4.086,'rosa',[puerta(),puerta('porton'),puerta()],{zocalo:0x75524c,roof:'zinc'}),
      casa(11.884,'casaRosadaAldana',6.724,0xba5c62,[],{...plano,roof:'zinc'}),
      tapiaPotosiAldana(9.65),
    ],{aparcar:[],postes:[1.97,24.27,56.11,81.41]})),
  ...cuadra(calle,pot,pag,
    acera(-656.17,1663.43,[
      balconPotosiAldana(17.318),
      casa(14.798,'obraVidrioAldana',21.462,'ladrillo',[],{...plano,ladrilloVisto:true}),
      casa(16.721,'dobleAldana',7.122,0xd7d8d0,[],{...plano,roof:'zinc'}),
      casa(10.814,'mirador',7.226,'ocre',[porton(0x664737),puerta()],{marco:0x844930}),
      casa(12.055,'vecindad',7.236,'rosaViejo',[puerta('malla'),porton(0xe3b474),puerta()],{marco:0x658175,zocalo:0xb17a6f}),
      casa(10.368,'adobe',4.26,'taupe',[porton(0x6a6758),puerta(),puerta('malla')],{zocalo:0x786654}),
      casa(8.56,'listones',10.71,'marfil',[porton(0x805746),puerta()],{...plano,ladrilloVisto:true,marco:0x485762}),
      casa(16.94,'bloquesAldana',7.814,0x958d75,[],plano),
      casa(4.269,'tapial',3.68,'marfil',[porton(0xb57032)]),
      nayjama(19.516),
    ],{aparcar:[7.42,14.89,42.2,48.9,61.63,70.91,80.51,90.62,97.05,103.38,114.62],postes:[3.686,35.23,68.62,97.54,124.063]}),
    acera(-791.02,1630.7,[
      curvaPotosiAldana(6.86),
      casa(11.89,'ladrillo',7.491,'ladrillo',[puerta(),porton(0x65422f),puerta('malla')],{marco:0xddd2bf}),
      casa(17.622,'arcosAldana',4.693,0xcdbca6,[],{...plano,roof:'zinc'}),
      casa(13.59,'taller',4.377,'humo',[porton(0xa47864),puerta('malla'),puerta('malla')],{zocalo:0xb8afa3}),
      casa(13.71,'mirador',7.658,'crema',[puerta(),puerta(),porton(0x643e2e)],{marco:0x745235,zocalo:0x99897a}),
      casa(12.884,'adobe',4.569,'perla',[puerta(),puerta('malla'),puerta()],{zocalo:0x854d44}),
      casa(9.311,'adobe',4.142,'arena',[puerta(),porton(0x997954)],{zocalo:0x795646,roof:'zinc'}),
      casa(6.211,'taller',4.592,'rosa',[puerta(),local('Coca-Cola','abarrotes','rojo',{bandera:'TIENDA',toldo:'liso'})]),
      casa(6.53,'adobe',4.361,'rosaViejo',[puerta(),puerta('malla')]),
      casa(8.82,'tapial',4.021,'cal',[puerta(),puerta()],{zocalo:0x8a7966}),
      casa(11.23,'porvenirAldana',4.437,'crema',[],{roof:'zinc'}),
      puntoEntelAldana(13.778),
    ],{aparcar:[],postes:[23.86,61.52,101.35,124.3],baldosas:true})),
  ...cuadra(calle,pag,vel,
    acera(-597.16,1683.06,[
      balconPagadorAldana(11.52),
      casa(22.467,'arcadaAldana',8.87,0xf0e2c9,[],{...plano,roof:'zinc'}),
      casa(12.714,'frenteRojoAldana',8.74,0xac5441,[],{...plano,roof:'tile'}),
    ],{sinFin:true,aparcar:[5.99,12.532,20.19,27.81,34.01,41.3],postes:[13.83]}),
    acera(-579.38,1688.19,[cafeAldana(15.46,false)],{sinInicio:true,aparcar:[6.98],postes:[13.08],paso:17.53}),
    acera(-648.55,1677.1,[
      escuelaAldana(25.734),
      puntaAldana(14.918),
    ],{aparcar:[],postes:[],baldosas:true})),
  // Los tramos de contención se prolongan hasta la primera junta
  // transversal en La Plata y hasta el portón del recinto de Soria.
  ...cuadra('LA PLATA',calle,'BALLIVIÁN',
    acera(-1089.19,1606.12,[
      casa(13.27,'escaleraAldana',4.23,0xa59881,[],{...patio,nivelar:{cota:cotaMuroLaPlata(0)}}),
      ...contencionLaPlata,
    ],{...libre,largoPaseo:13.871,sinFin:true})),
  ...cuadra(soria,calle,'BALLIVIÁN',
    acera(-992.08,1564.92,[
      casa(12.73,'retornoPiedraAldana',6.52,0xb9ac92,[],patio),
      casa(9.17,'adobe',5.648,0xb9a58c,[puerta(),puerta('malla')],{roof:'zinc'}),
      // Hasta Ballivián no llega ninguna panorámica: anchos, alturas y
      // cubiertas siguen el satélite; los vanos son supuestos.
      barrio(13.2,'cinta',7.4,0xaebfc6,[porton(0x4f6272),puerta(),cortina()],{marco:0x5a6470,zocalo:0x8d8f90}),
      barrio(12.4,'adobe',4.3,'taupe',[puerta(),puerta('malla')],{roof:'tile',zocalo:0x8d8270}),
      barrio(16.4,'galpon',8.6,0xc9c6bd,[porton(0x6a7076),puerta('metal')],{roof:'zinc',zocalo:0x9a968c}),
      barrio(11.6,'tapial',3.3,'arena',[porton(0x6d4a38)],{zocalo:0x8d8270}),
      barrio(10.4,'mirador',6.4,'ocre',[local('','abarrotes'),puerta()],{roof:'tile',marco:0x6f4a38,zocalo:0x97826a}),
      barrio(14.6,'tapial',3.6,'perla',[porton(0x59636a),puerta('metal')],{zocalo:0x9a9184}),
      barrio(13,'taller',5.1,'cemento',[porton(0x69665f),puerta()],{roof:'zinc'}),
      barrio(18.6,'vecindad',5.8,0xb98468,[puerta(),porton(0x6a4632),puerta('malla')],{roof:'tile',marco:0xd8c8ac,zocalo:0x8a7562}),
      barrio(11.4,'adobe',4.6,'marfil',[puerta(),puerta('malla')],{roof:'zinc',zocalo:0x9a8e7a}),
      barrio(19.8,'taller',6.2,'taupe',[porton(0x7a3f38),puerta(),porton(0x5f6466)],{roof:'zinc',zocalo:0x8d8270}),
    ],{...libre,largoPaseo:150,postes:[31,72,113],aparcar:[40,66,98,128]}),
    acera(-988.95,1602.81,[
      casa(14.79,'patioNaveAldana',5.138,0xa8987d,[],patio),
      casa(9.18,'tapial',4.11,'arena',[porton(0x773e36)]),
      ...naveSoria,
    ],{...libre,largoPaseo:24.573,sinFin:true})),
  ...pagadorEstacion,
]
