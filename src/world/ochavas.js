import { ajustarPagadorSotomayor } from './pagadorSotomayorTrazado'
import { ajustarAldana } from './aldanaTrazado'
import { ajustarPotosiNorte } from './potosiNorteTrazado'
import { ajustarOctubreSur } from './octubreSurTrazado'
import { ajustarOctubreNorte } from './octubreNorteTrazado'
import { puntosArco } from './esquinaCircular'
import {predio,local,puerta,cortina} from './predios'

// Intersecciones donde la puerta, la rotonda acristalada o la farmacia
// miran al cruce. Retranquear también el bordillo, conservando 1,5 m
// de acera. Los accesos quedan dentro del mismo polígono de colisión.
export const ochavas=new Map()
function bisel(x,z,a,b,corte,calle,frente){
  ochavas.set([x,z].join(),{corte,frente:{...frente,calle,ochava:true}})
  ochavas.set([a,b].join(),frente.curva ? {corte:corte+1.5,bordillo:true} : {corte:corte-.87})
}
bisel(-696.56,264.42,-697.96,265.97,2.204,'AROMA',predio(1,'bordadosAroma',12.962,0x928c7e,[],{plainRoof:true,sinPlaca:true}))
bisel(-696.4,277.67,-698.05,276.22,2.082,'AROMA',predio(1,'esquinaParqueAroma',4.632,0x7eb191,[],{plainRoof:true,roof:'zinc',sinBajante:true}))
bisel(-613.24,118.82,-611.84,120.29,1.674,'BELZU',predio(1,'colegioMedico',13.38,0xe5c086,[],{plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-862.4,1492.23,-861.47,1494.07,2.88,'6 DE OCTUBRE',predio(1,'entradaObispado',5.92,'rojo'))
bisel(-847.25,1496.8,-849.2,1497.77,2.36,'6 DE OCTUBRE',predio(1,'cespaSeis',7.46,0xe59c69,[],{plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-365.74,503.55,-363.92,502.21,1.956,'PAGADOR',predio(1,'sillarPagador',7.68,0x447349,[],{plainRoof:true,sinBajante:true}))
bisel(-866.1,1502.19,-864.13,1501.21,1.714,'6 DE OCTUBRE',predio(1,'sillarMurguiaSeis',4.17,0xb3a085,[],{plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-850.94,1506.76,-851.84,1504.91,2.54,'6 DE OCTUBRE',predio(1,'tigoMurguiaSeis',7.88,0xb1afa7,[],{plainRoof:true,sinPlaca:true,sinBajante:true}))
bisel(-770.26,1531.6,-768.36,1530.61,1.765,'POTOSÍ',predio(1,'marfilMurguia',6.963,0xe9ddc4,[],{plainRoof:true,sinPlaca:true,sinBajante:true}))
bisel(-705.75,120.79,-707.14,122.32,1.776,'BELZU',predio(1,'heladosBelzu',11.193,0xb05c48,[],{plainRoof:true,ladrilloVisto:true,sinPlaca:true}))
bisel(-704.64,136.67,-706.23,135.2,2.226,'BELZU',predio(1,'bordadosVeloz',4.843,0xbca98e,[],{sinPlaca:true,roof:'tile',sinBajante:true}))
bisel(-760.11,1534.67,-761.09,1532.81,4.27,'POTOSÍ',predio(1,'vidrioMurguia',22.83,'crema',[],{plainRoof:true}))
bisel(-756.88,1524.57,-758.77,1525.57,1.96,'POTOSÍ',predio(1,'coca',4.38,'rojo'))
bisel(-674.88,1248.61,-673.93,1250.43,2.55,'POTOSÍ',predio(1,'sillaresParis',13.264,0xb5a28c,[],{plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-664.63,1251.44,-666.59,1252.46,2.79,'POTOSÍ',predio(1,'ladrilloMier',17.42,'ladrillo',[local('','abarrotes')],{plainRoof:true}))
bisel(-678.19,1257.97,-676.24,1256.95,2.71,'POTOSÍ',predio(1,'joyas',4.61,'crema',[local('JOYERÍA','optica','azul')],{plainRoof:true}))
bisel(-731.4,1444.08,-732.39,1442.25,2.19,'POTOSÍ',predio(1,'atenasSucrePotosi',7.37,0x9c938e,[],{plainRoof:true,sinPlaca:true}))
bisel(-741.58,1441.12,-739.69,1440.13,1.91,'POTOSÍ',predio(1,'servitelPotosi',4.35,0xd4a556,[],{plainRoof:true,roof:'zinc',sinPlaca:true}))
bisel(-833.7,1413.18,-831.74,1412.19,3.46,'6 DE OCTUBRE',predio(1,'giroTorre',37.7,'perla',[],{plainRoof:true}))

bisel(-233.47,21.6,-235.37,23.07,2.38,'PAGADOR',predio(1,'auza',7.67,0xd77c88,[],{plainRoof:true}))
bisel(-246.86,31.98,-244.97,30.51,2.25,'PAGADOR',predio(1,'ladrillo',7.92,'ladrillo',[local('EXPRESS','abarrotes','amarillo')]))
bisel(-236.01,32.16,-237.18,30.64,2.32,'PAGADOR',predio(1,'ladrillo',7.08,'ladrillo',[local('','porton')]))
bisel(-268.59,165.54,-269.71,163.92,2.57,'PAGADOR',predio(1,'piedraVillarroel',13.37,'cal',[],{plainRoof:true}))
bisel(-309.82,277.98,-307.93,276.57,2.35,'PAGADOR',predio(1,'sofia',7.58,'cal'))
bisel(-334.46,377.04,-333.3,378.59,2.31,'PAGADOR',predio(1,'construccion',10.27,'ladrillo',[],{plainRoof:true}))
bisel(-323.71,377.74,-325.59,379.09,2.82,'PAGADOR',predio(1,'flores',5.34,'ladrillo'))
bisel(-326.31,388.16,-327.45,386.57,2.39,'PAGADOR',predio(1,'galponRodriguez',7.98,'cemento'))
bisel(-231.03,395.8,-229.11,394.45,3.34,'VELASCO GALVARRO',predio(1,'vidrioRodriguez',14.81,'ladrillo'))
bisel(-228.29,385.39,-227.15,386.99,2.24,'VELASCO GALVARRO',predio(1,'adobe',5.37,'rojo',[local('CENTRO ODONTOLÓGICO','malla','viva')]))
bisel(-363.34,493.13,-362.19,494.75,4.25,'PAGADOR',predio(1,'cimar',7.82,'arena'))
bisel(-352.76,494.53,-354.61,495.75,2.74,'PAGADOR',predio(1,'mollo',7.68,'teja'))
bisel(-394.11,634.39,-392.93,636.01,2.7,'PAGADOR',predio(1,'brayhan',7.72,0xc89e66,[],{customBlock:true,muroHasta:0,plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-397.11,644.75,-395.08,643.44,2.3,'PAGADOR',predio(1,'adobe',4.32,'humo',[local('','madera')],{roof:'zinc'}))
bisel(-383.44,635.17,-385.28,636.57,3.6,'PAGADOR',predio(1,'monopol',17.65,0x457eb2))
bisel(-293.06,639.99,-291.9,641.56,2.86,'VELASCO GALVARRO',predio(1,'adobe',4.69,'arena',[local('FARMACIA VIRGEN DE LA SALETTE','botica','blanco',{bandera:'FARMACIA'})]))
bisel(-295.92,650.45,-293.94,649.06,3.32,'VELASCO GALVARRO',predio(1,'vecindad',7.91,'rosa',[local('PALACIO DEL T’IMPU','gastronomia','rojo',{reja:true})],{ejes:1,marco:0xf2e2d6}))
bisel(-282.25,640.34,-284.14,641.81,3.44,'VELASCO GALVARRO',predio(1,'mirador',7.67,'rojo',[local('','cochera','gris',{color:0xe1e7de})],{ejes:1,marco:0xf7eee7}))
bisel(-285,650.89,-286.11,649.37,2.71,'VELASCO GALVARRO',predio(1,'mirador',7.43,'menta',[local('','malla')],{ejes:1,marco:0x70422f}))
bisel(-386.22,645.63,-387.27,644.08,2.48,'PAGADOR',predio(1,'madcasPagador',13.81,'blanco',[],{marco:0xa85742,plainRoof:true,sinBajante:true}))
bisel(-417.49,704.42,-416.43,705.97,2.4,'PAGADOR',predio(1,'sanLuis',7.54,'ocre'))
bisel(-406.54,705.16,-408.59,706.51,4.02,'PAGADOR',predio(1,'doradaHerrera',10.62,0xcd945b))
bisel(-409.68,715.55,-410.84,713.96,4.09,'PAGADOR',predio(1,'blancaHerrera',7.77,'cal'))
bisel(-314.09,712.25,-312.99,713.84,3.53,'VELASCO GALVARRO',predio(1,'talleresHerrera',17.49,'ladrillo',[local('','cortinaMetal')]))
bisel(-316.98,722.66,-315.07,721.3,2.862,'VELASCO GALVARRO',predio(1,'casaHerrera',7.84,0xd4a04a,[],{roof:'zinc'}))
bisel(-303.3,713.13,-305.26,714.47,3.29,'VELASCO GALVARRO',predio(1,'copiasHerrera',10.94,'ladrillo'))
bisel(-306.24,723.52,-307.37,721.92,3.36,'VELASCO GALVARRO',predio(1,'mora',15.97,'blanco'))
bisel(-521.05,1119.92,-519.25,1118.95,2.94,'PAGADOR',predio(1,'esquinaVerde',4.48,'salvia'))
bisel(-600.62,1480.35,-601.69,1478.45,2.84,'PAGADOR',predio(1,'verdeSucrePagador',7.79,'blanco',[],{plainRoof:true,sinPlaca:true}))
bisel(-621.59,1564.75,-623.39,1565.78,2.58,'PAGADOR',predio(1,'construccion',13.76,'cemento'))
bisel(-631.76,1561.73,-630.68,1563.62,4.4,'PAGADOR',predio(1,'giroMurguia',28.83,'cal',[],{plainRoof:true}))

bisel(-469.48,916.19,-468.41,918.12,2.82,'PAGADOR',predio(1,'sillares',8.29,'cemento',[local('FERRETERÍA MARTÍNEZ','ferreteria','blanco')],{plainRoof:true}))
bisel(-471.92,926.55,-470.15,925.54,3.537,'PAGADOR',predio(1,'rotondaCaro',23.76,'cal',[],{plainRoof:true}))
bisel(-494.75,1015.73,-492.94,1014.67,2.35,'PAGADOR',predio(1,'adobe',4.14,'crema',[local('IMPRENTA SANDOVAL','afiches','azul')],{zocalo:0x99816d}))
bisel(-480.09,1022.2,-481.18,1020.38,1.83,'PAGADOR',predio(1,'adobe',5.096,'crema',[local('FERRETERÍA','ferreteria','gris')],{roof:'zinc',zocalo:0x978877}))
bisel(-503.37,1114.58,-505.17,1115.58,2.68,'PAGADOR',predio(1,'vecindad',11.12,'crema',[local('','cortinaMetal')],{marco:0x773d33,plainRoof:true}))

// Cruces de Junín, de oeste a este.
bisel(-735.35,1138.6,-734.47,1140.51,2.3,'6 DE OCTUBRE',predio(1,'gestores',11.84,'arena',[local('','abarrotes')]))
bisel(-720.33,1143.56,-722.3,1144.52,2.52,'6 DE OCTUBRE',predio(1,'gata',8.15,'arena',[local('LAZOS','ropa','marino')],{roof:'tile'}))
bisel(-723.82,1153.68,-724.81,1151.81,2.23,'6 DE OCTUBRE',predio(1,'cornisa',8.18,'cal',[local('PEKES','cortinaMetal','morado',{color:0x376451})],{marco:0x356452,ejes:1,roof:'flat'}))
bisel(-635.58,1169.62,-637.51,1170.54,3.74,'POTOSÍ',predio(1,'upo',26.78,'ladrillo',[],{plainRoof:true}))
bisel(-639.2,1179.69,-640.12,1177.79,2.94,'POTOSÍ',predio(1,'proveedora',25.21,'ladrillo',[],{plainRoof:true}))
bisel(-649.29,1176.42,-647.35,1175.45,2.55,'POTOSÍ',predio(1,'casaPiedra',9.18,'marfil'))
bisel(-527.71,1208.11,-529.52,1209.12,2.79,'PAGADOR',predio(1,'balcones',8.56,'marfil',[local('VIDRIERÍA JHOANA','cristal','blanco')],{marco:0x723d33}))
bisel(-458.21,1229.8,-457.17,1231.7,2.49,'VELASCO GALVARRO',predio(1,'esquinaVerde',4.57,'crema'))
bisel(-461.03,1240.13,-459.2,1239.13,2.45,'VELASCO GALVARRO',predio(1,'construccion',14.32,'ladrillo'))

bisel(-746.84,1228.74,-748.72,1229.77,3.573,'6 DE OCTUBRE',predio(1,'clubMier',9.91,'granate',[],{plainRoof:true}))
bisel(-762.01,1224.34,-761.02,1226.21,2.353,'6 DE OCTUBRE',predio(1,'balcones',8.54,'marfil',[local('GIFTICK','cortinaMetal','marino',{color:0x9e4c43})],{ejes:1,marco:0x813a3c,roof:'flat'}))
bisel(-750.03,1238.13,-750.94,1236.32,2.372,'6 DE OCTUBRE',predio(1,'vecindad',7.94,'cal',[local('CASA REGUERIN','celulares','viva')],{ejes:1,marco:0x4f5454}))
bisel(-667.95,1260.8,-668.9,1258.98,2.365,'POTOSÍ',predio(1,'jeanCarloPotosi',4.66,0xdecfb0,[],{plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-562.03,1279.78,-560.95,1281.64,2.13,'PAGADOR',predio(1,'cornisa',4.72,'crema',[local('SOFÍA','gastronomia','rojo')],{roof:'zinc'}))
bisel(-546.82,1284.08,-548.62,1285.12,2.37,'PAGADOR',predio(1,'vecindad',8.34,'cal',[local('EL ESPECIAL','gastronomia','amarillo')]))
bisel(-818.52,1417.68,-819.44,1415.83,2.411,'6 DE OCTUBRE',predio(1,'donaElySeis',10.41,0xe7d3ae,[],{plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-830,1403.22,-829.09,1405.04,2.347,'6 DE OCTUBRE',predio(1,'esquinaPrismaSeis',7.4,'cal',[],{plainRoof:true,sinBajante:true,sinPlaca:true,curva:2.347}))
bisel(-814.81,1407.73,-816.78,1408.69,2.119,'6 DE OCTUBRE',predio(1,'biblicaSeis',10.64,0xe3d7bd,[],{plainRoof:true,sinBajante:true,sinPlaca:true}))
bisel(-738.28,1431.05,-737.33,1432.91,2.17,'POTOSÍ',predio(1,'esquinaTiendaPotosi',4.26,0xcc8e74,[],{roof:'zinc',sinBajante:true,sinPlaca:true}))
bisel(-728.09,1434,-730.02,1435.02,2.18,'POTOSÍ',predio(1,'nenitaPotosi',4.19,0xc32d35,[],{plainRoof:true,roof:'tile',sinBajante:true,sinPlaca:true}))
bisel(-608.22,1467.09,-607.14,1468.95,2.49,'PAGADOR',predio(1,'balconCerrado',8.77,0xd8a24f,[],{plainRoof:true,ocupacion:[[.149,.589,.719]]}))
bisel(-598.03,1470.05,-599.84,1471.07,3.43,'PAGADOR',predio(1,'marquis',7.59,'cal',[],{plainRoof:true}))

bisel(-767.03,1521.5,-766.05,1523.37,2.46,'POTOSÍ',predio(1,'libreriaABC',8.4,'piedra',[],{plainRoof:true}))
bisel(-634.28,1572.04,-632.49,1571.01,3.353,'PAGADOR',predio(1,'esquinaVerdeMurguia',14.82,'cal',[],{plainRoof:true}))

// Retornos de Velasco Galvarro
const velasco='VELASCO GALVARRO'
bisel(-347.82,838.25,-346.73,839.99,4.24,velasco,predio(1,'salmonMontesinos',19.15,'damasco'))
bisel(-337.44,840.46,-339.29,841.58,2.51,velasco,predio(1,'capitol',4.91,'cal',[],{roof:'zinc'}))
bisel(-350.53,848.52,-348.67,847.35,3.35,velasco,predio(1,'adobe',4.79,'ocre',[local('','madera')],{zocalo:0x965432}))
bisel(-340.15,850.72,-341.23,848.93,3.72,velasco,predio(1,'rejasMontesinos',7.74,'crema'))
bisel(-376.35,947.73,-375.31,949.67,3.96,velasco,predio(1,'torreVino',20.98,'damasco'))
bisel(-379.14,957.98,-377.31,957.02,2.482,velasco,predio(1,'vecindad',7.62,'cal',[local('','cortinaMetal','rojo',{color:0x95412f})],{marco:0xc47b4d}))
bisel(-369.09,961.4,-370.1,959.47,3.58,velasco,predio(1,'construccion',18.5,'cemento',[local('','abarrotes','rojo')]))
bisel(-398.59,1026.17,-397.54,1027.97,3.065,velasco,predio(1,'tecnoquimica',4.69,'crema',[],{roof:'tile'}))
bisel(-387.33,1025.35,-389.26,1026.65,3.57,velasco,predio(1,'cristalCochabamba',13.55,'cal',[local('','ferreteria','gris',{muestras:true}),local('','cortinaMetal')]))
bisel(-405.45,1040.74,-403.58,1039.66,5.04,velasco,predio(1,'curvaCochabamba',26.32,'cal',[local('','ferreteria'),local('','abarrotes')]))
bisel(-390.72,1046.71,-391.77,1044.92,4.18,velasco,predio(1,'talleresHerrera',17.42,'ladrillo',[local('','ferreteria','gris',{muestras:true})]))
bisel(-432.89,1137.05,-431.87,1138.95,2.32,velasco,predio(1,'andes',4.69,'cal'))
bisel(-417.12,1139.34,-418.96,1140.33,4.24,velasco,predio(1,'luminex',21.63,'crema'))
bisel(-435.74,1147.27,-433.92,1146.28,2.954,velasco,predio(1,'adobe',4.19,'cal',[local('TODO CERÁMICA','ferreteria','blanco',{muestras:true})],{zocalo:0x2e7286}))

bisel(-527.28,1491.71,-526.21,1493.61,2.63,velasco,predio(1,'ferbo',5.24,'marfil',[],{roof:'zinc'}))
bisel(-261.61,509.3,-260.51,511,2.24,velasco,predio(1,'tapial',3.43,'arena',[local('','cochera','gris',{color:0xe6dabc})]))
bisel(-251.15,511.22,-253.01,512.37,2.77,velasco,predio(1,'vecindad',7.3,'cal',[local('','abarrotes')],{marco:0x8a5144,zocalo:0x8a5144}))
bisel(-191.28,282.92,-192.44,281.4,4.32,velasco,predio(1,'alojamientoAroma',12.96,0xf2d2ce,[],{plainRoof:true}))
bisel(-217.57,386.24,-219.46,387.6,3.01,velasco,predio(1,'esquinaRodriguez',17.736,'ladrillo',[],{plainRoof:true}))
bisel(-220.28,396.66,-221.41,395.07,2.32,velasco,predio(1,'sillares',8.339,'arena',[local('','madera')],{marco:0xe7ddd2,ejes:1}))
// Soria Galvarro, Ayacucho y Junín.
const soria='SORIA GALVARRO'
bisel(-781.7,1017.01,-783.66,1017.93,2.994,soria,predio(1,'patino',12.52,0xd78669,[],{plainRoof:true,fondo:5.8}))
bisel(-796.73,1012.07,-795.83,1013.93,3.32,soria,predio(1,'donato',11.97,'perla',[],{plainRoof:true}))
bisel(-785.39,1026.95,-786.3,1025.06,3.04,soria,predio(1,'miradorMadera',8.23,'rosaViejo',[],{roof:'zinc',plainRoof:true}))
bisel(-688.56,1059.84,-689.43,1057.9,3.42,'6 DE OCTUBRE',predio(1,'jeannette',8.87,'cal',[],{plainRoof:true}))
bisel(-684.97,1049.86,-686.86,1050.75,2.326,'6 DE OCTUBRE',predio(1,'esquinaNaranja',14.2,0xe28446,[],{plainRoof:true}))
bisel(-815.31,1110.11,-817.23,1111.02,2.795,soria,predio(1,'balcones',8.91,'marfil',[local('LUIS','malla','agua')],{ejes:1,marco:0x624433,roof:'zinc'}))
bisel(-830.27,1105.02,-829.35,1106.9,2.176,soria,predio(1,'arcosJunin',9.57,'ocre',[],{plainRoof:true}))
bisel(-833.76,1115.14,-831.86,1114.18,2.683,soria,predio(1,'esquinaNaranjo',5.644,'caramelo',[],{plainRoof:true}))
bisel(-860.08,1194.60,-859.11,1196.46,2.98,soria,predio(1,'unionSoria',15.41,0xd58d60,[],{plainRoof:true}))
bisel(-844.95,1199.17,-846.85,1200.16,2.44,soria,predio(1,'itescaa',10.12,'rosaViejo',[],{plainRoof:true}))
bisel(-703.43,1054.51,-701.48,1053.58,2.556,'6 DE OCTUBRE',predio(1,'rosario',8.65,'cal'))
bisel(-699.85,1044.53,-698.91,1046.43,2.671,'6 DE OCTUBRE',predio(1,'madison',7.84,'gris'))
bisel(-603.56,1080.74,-605.41,1081.7,3.149,'POTOSÍ',predio(1,'aquarella',7.813,'cal',[],{plainRoof:true}))
// Conjunto de la UTO en Cochabamba.
bisel(-657.32,968.16,-658.26,966.28,3.347,'6 DE OCTUBRE',predio(1,'federacion',12.378,'cal',[],{plainRoof:true}))
bisel(-672.35,963.29,-670.44,962.33,2.413,'6 DE OCTUBRE',predio(1,'casonaCochabamba',9.439,'humo',[local('','madera')],{plainRoof:true,roof:'tile'}))
bisel(-653.67,958.2,-655.65,959.14,2.442,'6 DE OCTUBRE',predio(1,'vecindad',11.601,'humo',[local('MADISON','madera','rojo')],{marco:0x336e5a,zocalo:0xc04439}))
bisel(-587.98,990.56,-586.13,989.58,3.823,'POTOSÍ',predio(1,'esquinaFacultad',10.837,'marfil',[],{plainRoof:true}))
bisel(-585.43,980.24,-584.3,982.18,3.103,'POTOSÍ',predio(1,'avenidaCochabamba',10.684,'marfil',[local('FOTO','malla','amarillo')],{plainRoof:true}))
bisel(-575.23,983.27,-576.99,984.35,2.515,'POTOSÍ',predio(1,'mutual',4.39,'arena',[],{plainRoof:true}))
bisel(-577.81,993.55,-578.84,991.73,2.633,'POTOSÍ',predio(1,'coralCochabamba',4.98,'rosaViejo',[local('tigo','abarrotes','tigo')],{roof:'tile',plainRoof:true}))
bisel(-914.02,1390.06,-914.97,1388.23,3.725,soria,predio(1,'blancaSucre',27.12,'cal',[],{plainRoof:true}))
bisel(-956.69,1464.52,-955.73,1466.35,2.8,soria,predio(1,'casaRosa',5.859,'rosa',[],{plainRoof:true,roof:'tile'}))
bisel(-960.25,1474.53,-958.29,1473.52,3.471,soria,predio(1,'casaMurguia',8.72,0xe0a82e,[],{plainRoof:true}))
bisel(-945.03,1478.89,-945.96,1477.05,2.67,soria,predio(1,'donaFiloMurguia',11.2,0xc2b9a5,[],{plainRoof:true}))
const plata='LA PLATA'
bisel(-1007.07,1360.1,-1008.01,1358.22,3.194,plata,predio(1,'salteñas',5.08,'crema',[],{plainRoof:true,roof:'tile'}))
bisel(-1003.63,1350.07,-1005.54,1351.03,3.864,plata,predio(1,'progresoPlata',18.33,0xb6414b,[],{plainRoof:true}))
bisel(-1038.94,1452.68,-1039.93,1450.85,4.213,plata,predio(1,'noya',13.935,0xe3ad85,[],{plainRoof:true,fondo:6.72}))
bisel(-1136.07,1412.11,-1135.16,1413.99,3.145,'PRESIDENTE MONTES',predio(1,'arcosMontes',10.693,0xe2c79f,[],{plainRoof:true}))
bisel(-1139.55,1422.12,-1137.66,1421.17,2.331,'PRESIDENTE MONTES',predio(1,'cinta',7.982,'teja',[local('','abarrotes')],{marco:0x783b2a,ejes:1}))
const seis='6 DE OCTUBRE'
bisel(-668.73,953.32,-667.85,955.18,2.626,seis,predio(1,'internetCeleste',9.581,'cielo',[local('PLOTTER','libros','negro',{vertical:'PLOTTER'})],{ejes:1,plainRoof:true}))
bisel(-637.06,872.25,-635.1,871.35,2.911,seis,predio(1,'vecindad',7.83,'arena',[local('ARDENTÍA','gastronomia','oro')],{ejes:1,marco:0x73523d}))
bisel(-622.11,877.39,-622.98,875.52,2.387,seis,predio(1,'adobe',4.704,'cal',[cortina(0x9c9b92)],{moldura:0xece7da,zocalo:0x9f4039}))
bisel(-747.71,927.54,-749.65,928.49,2.829,soria,predio(1,'adobe',4.616,0x9aba6f,[puerta('porton')],{marco:0x80463d}))
bisel(-751.41,937.49,-752.3,935.62,2.61,soria,predio(1,'torreCochabamba',25.91,'gris',[],{plainRoof:true}))
bisel(-766.4,932.46,-764.45,931.54,2.458,soria,predio(1,'balconCorrido',8.38,'ocre',[local('Zona PC','celulares','viva')],{marco:0x883d3d,ejes:1}))
bisel(-717.35,844.05,-718.26,842.15,2.93,soria,predio(1,'vecindad',7.746,'cal',[puerta('porton')],{marco:0x49493c,ejes:1}))
bisel(-732.23,838.74,-730.31,837.84,3.139,soria,predio(1,'alfredos',8.874,0xe88d77,[],{plainRoof:true}))
bisel(-633.45,862.28,-632.51,864.2,3.217,seis,predio(1,'naranjaCaro',8.284,0xd98146,[],{plainRoof:true}))
bisel(-618.51,867.42,-620.41,868.37,4.51,seis,predio(1,'ypfb',11.238,0xe5c495,[],{curva:4.51,plainRoof:true}))
bisel(-564.83,885.47,-563.99,887.33,4.429,'POTOSÍ',predio(1,'jesusMaria',13.964,0xf0d7a4,[],{curva:4.429,plainRoof:true}))
bisel(-567.99,895.59,-566.26,894.59,3.127,'POTOSÍ',predio(1,'colmena',8.631,0xc46a5e,[],{plainRoof:true,roof:'zinc'}))

bisel(-596.53,801.47,-597.54,799.77,2.974,seis,predio(1,'blancaMontecinos',5.767,'cal',[],{plainRoof:true}))
bisel(-613,800.91,-611.04,799.79,2.659,seis,predio(1,'vivaCaro',5.701,'cal',[],{nombre:'PUNTO VIVA',plainRoof:true}))
bisel(-593.66,791.2,-595.49,792.41,3.873,seis,predio(1,'sanAndres',8.781,0xe9a392,[],{curva:3.873,plainRoof:true}))
bisel(-608.58,785.7,-607.47,787.47,2.613,seis,predio(1,'juanMendoza',14.722,0xe7cfae,[],{plainRoof:true}))

bisel(-533.88,812.18,-531.76,811.02,3.044,'POTOSÍ',predio(1,'casaOcrePotosi',6.417,0xd8b273,[],{roof:'zinc',plainRoof:true}))
bisel(-523.2,814.14,-524.1,812.43,2.826,'POTOSÍ',predio(1,'vecindad',10.826,'cal',[puerta('porton')],{plainRoof:true,ejes:1,marco:0x67412c,zocalo:0x947f64}))
bisel(-529.73,802.13,-528.79,803.82,3.711,'POTOSÍ',predio(1,'construccion',17.639,'cemento',[],{plainRoof:true}))

bisel(-573.25,706.79,-574.42,705.23,2.797,seis,predio(1,'premier',8.717,0xb7aca0,[],{plainRoof:true,roof:'zinc'}))
bisel(-589.46,706.6,-587.55,705.07,2.052,seis,predio(1,'adobe',4.999,'humo',[puerta('madera')],{marco:0x863b32,zocalo:0x965044,roof:'zinc'}))
bisel(-489.64,700.6,-488.57,702.16,2.75,'POTOSÍ',predio(1,'vecindad',7.93,'crema',[puerta()],{ejes:1,marco:0x684337,zocalo:0x854d3b,plainRoof:true}))
bisel(-493.54,711.01,-491.37,709.62,3.177,'POTOSÍ',predio(1,'esquinaFranja',7.357,'cal',[],{plainRoof:true,bandera:true}))
bisel(-482.37,711.6,-483.36,710.04,3.076,'POTOSÍ',predio(1,'siembra',10.74,'damasco',[],{plainRoof:true,bandera:true}))
bisel(-478.67,701.18,-480.71,702.57,2.634,'POTOSÍ',predio(1,'vecindad',7.992,'ocre',[local('EVENTOS','telas','vino')],{ejes:1,marco:0x763f2d,zocalo:0x7e4431,bandera:true}))
bisel(-519.13,804.16,-521.19,805.27,2.518,'POTOSÍ',predio(1,'aulasSaracho',8.927,'crema',[],{plainRoof:true,roof:'zinc'}))

// Esquinas desde la farmacia Premier al Cine Imperio
bisel(-587.32,695.96,-586,697.44,5.419,seis,predio(1,'curvaHerrera',20.493,'crema',[],{plainRoof:true,curva:5.419}))
bisel(-571.44,696.27,-573.13,697.68,2.613,seis,predio(1,'blancaHerreraOeste',8.38,'cal',[],{plainRoof:true,curva:2.613}))
bisel(-580.02,637.97,-578.28,636.2,3.283,seis,predio(1,'sanGerardo',5.854,'maiz',[],{plainRoof:true}))
bisel(-563.94,636.75,-565.26,635.23,2.955,seis,predio(1,'adelaida',10.898,'cemento',[],{plainRoof:true,customBlock:true,muroHasta:7.117}))
bisel(-559.74,503.19,-557.97,501.48,3.511,seis,predio(1,'ciemLeon',17.419,0xb9795e,[],{plainRoof:true,ladrilloVisto:true}))
bisel(-543.55,501.79,-544.85,500.36,3.771,seis,predio(1,'popularLeon',17.737,'ladrillo',[],{plainRoof:true,ladrilloVisto:true}))
bisel(-562.44,626.17,-564.18,627.64,2.483,seis,predio(1,'vamesEsquina',9.668,'arena',[],{plainRoof:true}))
bisel(-469.01,638.22,-466.94,636.75,3.272,'POTOSÍ',predio(1,'curvaRosaNoviembre',8.678,0xcb8a76,[],{curva:3.272,plainRoof:true}))
bisel(-455.59,628.31,-457.32,629.65,2.546,'POTOSÍ',predio(1,'piedraNoviembre',8.418,'arena',[],{plainRoof:true}))
bisel(-445.28,496.81,-443.51,495.21,3.047,'POTOSÍ',predio(1,'playZoneLeon',19.205,'ladrillo',[],{plainRoof:true,ladrilloVisto:true}))
bisel(-434.57,496.93,-435.83,495.31,1.818,'POTOSÍ',predio(1,'granitoLeon',4.654,0xbeae95,[],{plainRoof:true}))
bisel(-323.42,-332.56,-322.32,-330.86,3.253,'POTOSÍ',
 predio(1,'polimedica',7.362,0xeee3b8,[],{curva:3.253,plainRoof:true,sinPlaca:true,customBlock:true,muroHasta:0}))
bisel(-304.22,-330.15,-306.08,-328.87,2.846,'POTOSÍ',predio(1,'smileSoto',7.694,0xd0a96f,[],{plainRoof:true}))
bisel(-326.34,-321.34,-324.22,-323.14,2.747,'POTOSÍ',predio(1,'dintelAntiguo',5.453,0xcdbda6,[],{plainRoof:true,roof:'zinc'}))
bisel(-220.73,-265.92,-219.55,-264.28,2.316,'PJE. BARRIENTOS',predio(1,'torreBarrientos',13.518,0xbd3346,[],{plainRoof:true}))
ajustarOctubreSur(null,bisel)
ajustarOctubreNorte(null,bisel)
ajustarPotosiNorte(null,bisel)
ajustarPagadorSotomayor(null,bisel)
ajustarAldana(null,bisel)
const contornos=new WeakMap()
export const contorno=ring=>contornos.get(ring)??ring
export function cortarEsquinas(ring,original){
  const puntos=[], base=[]
  for(const [i,p] of ring.entries()) {
    const spec=ochavas.get(original[i].join())
    if(!spec) {
      puntos.push(p)
      base.push(original[i])
      continue
    }
    const lados=[]
    for(const lado of [-1,1]){
      const [x,z]=p, [a,b]=ring[(i+lado+ring.length)%ring.length]
      const t=spec.corte/Math.hypot(x-a,z-b)
      lados.push([x+(a-x)*t,z+(b-z)*t])
    }
    if(spec.bordillo)lados.splice(1,0,...puntosArco(lados[0],lados[1],spec.corte))
    for(const q of lados){
      puntos.push(q)
      base.push(original[i])
    }
  }
  if(base.some(p=>ochavas.get(p.join())?.frente?.curva)){
    const silueta=[]
    for(const [i,p] of puntos.entries()){
      silueta.push(p)
      const radio=ochavas.get(base[i].join())?.frente?.curva
      if(radio && base[i]===base[i+1])silueta.push(...puntosArco(p,puntos[i+1],radio))
    }
    contornos.set(puntos,silueta)
  }
  return [puntos,base]
}
