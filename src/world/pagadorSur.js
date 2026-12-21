import { nayjama, balconPagadorAldana } from './aldanaEsquinas'
import {cuadra,acera,predio as casa,local,cortina,porton,puerta,pasaje} from './predios'

const calle='PAGADOR'
const ferreteria=(s,c='azul',extra)=>local(s,'ferreteria',c,extra)
const imprenta=(s,c='blanco',extra)=>local(s,'libros',c,extra)
const ropa=(s,c='azul',extra)=>local(s,'ropa',c,extra)
const ventas={baldosas:true}

// Una única secuencia define los puestos dibujados y los claros de paso.
// El último paño de la puerta de Bolívar se conserva con la ruta.
function campero(ancho,lonas,rubros){
  const accesos=rubros.flatMap((r,i)=>r==='cerrado'||r==='paso'?[i]:[])
  return casa(ancho,'campero',3.45,'arena',[],{lonas,rubros,accesos,customRoof:true})
}

export const pagadorSur=[
  ...cuadra(calle,'CARO','COCHABAMBA',
    acera(-471.92,926.55,[
      casa(11.66,'rotondaCaro',23.76,'cal',[puerta(),cortina(),local('','abarrotes'),cortina()],{plainRoof:true}),
      casa(13.94,'hormipret',7.462,0xc65d55,[],{plainRoof:true,ocupacion:[[.52,.592,.643],[.745,.806,.713],[.953,.999,.341]]}),
      casa(21.94,'emisaPagador',12.674,'cal',[],{plainRoof:true,sinBajante:true,ocupacion:[[.671,.799,.734]]}),
      casa(8.32,'maquiconstPagador',4.621,0x377ba3,[],{roof:'tile'}),
      casa(14.83,'jerusalenPagador',6.77,0xe0ac6c,[],{customRoof:true,sinBajante:true}),
      casa(3.089,'ferromin',4.44,0xd2be9d,[],{customRoof:true,sinBajante:true,sinPlaca:true,ocupacion:[[.398,.852,.749]]}),
    ],{semaforo:'inicio',baldosas:'damero',postes:[27.83,54.37,73.81]}),
    acera(-478.95,1006.2,[
      casa(7.512,'hualPagador',4.45,'marfil',[],{sinBajante:true,sinPlaca:true}),
      casa(10.397,'sucursalesPagador',10.86,0xd4c5b3,[],{plainRoof:true}),
      casa(17.428,'deliziaPagador',9.775,'cal',[],{plainRoof:true}),
      casa(12.11,'boston',8.86,0xd69d55,[ferreteria(''),pasaje(),ropa('')],{plainRoof:true}),
      casa(3.35,'puestoBoston',4.226,'crema',[],{roof:'tile',ocupacion:[[.528,.626,.537]]}),
      casa(4.216,'persianaPagador',4.422,0xc99882,[],{sinBajante:true}),
      casa(8.71,'electroPagador',6.383,'rosa',[],{plainRoof:true}),
      casa(8.02,'impactoCochabamba',4.76,'cal',[],{customRoof:true,sinBajante:true,sinPlaca:true}),
    ],{baldosas:'damero',postes:[21.772,59.571,76.653],semaforo:'fin'})),
  ...cuadra(calle,'COCHABAMBA','AYACUCHO',
    acera(-494.75,1015.73,[
      casa(14.4,'muralSanMiguel',4.14,'crema',[],{roof:'tile',ocupacion:[[.403,.487,.661],[.677,.739,.66]]}),
      casa(20.28,'imprentasMundial',4.742,'arena',[],{roof:'tile',ocupacion:[[.941,.977,.312]]}),
      casa(10.47,'talleresJuventud',4.627,'crema',[],{roof:'zinc'}),
      casa(15.75,'talleresUniversal',4.579,'cal',[],{roof:'tile',ocupacion:[[.721,.754,.676]]}),
      casa(3.937,'portonFaboce',3.261,0xb6202b,[],{sinBajante:true}),
      casa(13.69,'montecinosPagador',15.542,0xd5ac8a,[],{plainRoof:true}),
      casa(4.583,'lagunasPagador',10.891,0xd18b5d,[],{plainRoof:true,sinBajante:true}),
      casa(7.592,'serigrafiaPagador',11.37,'arena',[],{marco:0x6e5135,plainRoof:true}),
    ],{semaforo:'fin',postes:[1.422,35.51,60.504,85.026]}),
    acera(-503.37,1114.58,[
      casa(13.55,'ferreteriaCochabamba',5.096,'crema',[],{roof:'zinc'}),
      casa(4.957,'patioElecom',3.341,'humo',[],{retiro:4.086,fondo:5.69,plainRoof:true,sinBajante:true}),
      casa(9.562,'elecomPagador',10.867,'cal',[],{plainRoof:true,ladrilloVisto:true,fondo:9.5}),
      casa(5.827,'prestigioPagador',5.149,0xecdabe,[],{roof:'zinc',sinBajante:true}),
      casa(12.749,'pinturasPagador',5.178,'cal',[],{roof:'zinc',ocupacion:[[.392,.425,.66],[.551,.612,.66]]}),
      casa(8.149,'humferPagador',17.088,'cal',[],{fondo:11.642,plainRoof:true,sinBajante:true}),
      casa(8.623,'ferrantiPagador',17.052,'rosa',[],{plainRoof:true,sinBajante:true,ocupacion:[
        [.071,.19,.603],[.242,.281,.727],[.593,.685,.659],[.79,.966,.659],
      ]}),
      casa(8.289,'santiniPagador',16.884,'cal',[],{plainRoof:true,sinBajante:true}),
      casa(8.791,'pepePagador',10.106,0xd99077,[puerta(),ropa('','blanco'),ropa('','gris',{parte:1.41})],{roof:'tile'}),
      casa(10.402,'andesPagador',11.12,'crema',[],{plainRoof:true,sinBajante:true}),
    ],{...ventas,semaforo:'inicio',postes:[22.673,38.519,48.442,74.218]})),
  ...cuadra(calle,'AYACUCHO','JUNÍN',
    acera(-521.05,1119.92,[
      casa(14.83,'llavesPagador',4.48,'salvia'),
      casa(8.773,'tresPuertas',5.679,0xd67c52,[],{roof:'tile',plainRoof:true}),
      casa(6.295,'gonver',7.149,'maiz',[],{plainRoof:true,ladrilloVisto:true}),
      casa(3.395,'herbamarPagador',4.76,0xbc644f,[],{roof:'zinc',sinBajante:true,ocupacion:[[.022,.267,.523],[.677,.923,.502]]}),
      casa(15.157,'escorpions',4.76,0xbc644f,[],{roof:'zinc',ocupacion:[[.826,.843,.819],[.954,.968,.819]]}),
      casa(14.712,'mebes',10.728,'arena',[],{plainRoof:true}),
      casa(8.438,'vidrieriaSocavon',11.25,0x849361,[],{plainRoof:true,sinBajante:true}),
      casa(6.364,'sanJosePagador',10.178,'rosa',[],{plainRoof:true}),
      casa(2.713,'lanaJunin',8.12,0xe9d2a6,[],{roof:'tile',plainRoof:true,sinBajante:true,sinPlaca:true}),
    ],{...ventas,semaforo:'inicio',postes:[6.827,30.184,48.821,64.872]}),
    acera(-527.71,1208.11,[
      casa(8.72,'solarAyacucho',2.88,0xb29374,[],{customBlock:true,muroHasta:0,customRoof:true,sinBajante:true,sinPlaca:true}),
      casa(5.98,'medianeraPapiros',6.686,0xe0c9b2,[],{plainRoof:true,sinBajante:true,ocupacion:[[.682,.977,.478]]}),
      casa(10.831,'papirosPagador',10.8,'cal',[],{plainRoof:true,ocupacion:[[.303,.394,.624]]}),
      casa(15.949,'arenales',24.72,'cal',[],{plainRoof:true,ocupacion:[[.042,.079,.48],[.209,.251,.48]]}),
      casa(8.767,'blasoPagador',10.332,'ladrillo',[],{plainRoof:true,ladrilloVisto:true}),
      casa(8.02,'prismaPagador',13.49,'crema',[ropa(''),local('','malla')],{terraza:true,plainRoof:true}),
      casa(7.49,'prismaPagador',13.49,'rosa',[imprenta('PRISMA','oro'),imprenta('IMPRENTA CENTRAL','blanco')],{plainRoof:true}),
      casa(19.1,'vidrieriaJhoana',8.56,0xe5decb,[],{plainRoof:true,sinBajante:true,ocupacion:[[.873,.987,.53]]}),
    ],{...ventas,semaforo:'fin',postes:[18.941,49.248,72.682]})),
  ...cuadra(calle,'JUNÍN','ADOLFO MIER',
    acera(-545.37,1213.41,[
      casa(16.93,'fotoJunin',4.12,'marfil',[],{roof:'zinc',ocupacion:[[.793,.934,.663]]}),
      casa(14.65,'impactoPagador',4.496,'arena',[],{plainRoof:true,ocupacion:[[.677,.743,.576],[.85,.96,.54]]}),
      casa(9.92,'restaurantPagador',4.716,'crema',[],{roof:'tile'}),
      casa(5.83,'farmaciaCinthya',4.724,0xe8d9bc,[],{plainRoof:true,roof:'zinc',sinBajante:true}),
      casa(19.57,'snacksPagador',4.72,0xbf6550,[],{roof:'zinc',ocupacion:[[.314,.363,.398]]}),
    ],ventas),
    acera(-546.82,1284.08,[
      casa(17.32,'cecbolPagador',5.18,'cal',[],{roof:'zinc',sinPlaca:true}),
      casa(11.74,'verdeJuninPagador',7.949,'menta',[],{roof:'zinc'}),
      casa(9.42,'galeriaCenterPagador',5.038,'cal',[],{roof:'zinc',ocupacion:[[.054,.142,.482]]}),
      casa(25.82,'luzPagador',8.34,'cal',[],{roof:'tile'}),
    ],{...ventas,semaforo:'fin'})),
  ...cuadra(calle,'ADOLFO MIER','BOLÍVAR',
    // El chaflán de La Moderna ya viene como arista en la cartografía.
    acera(-562.64,1289.88,[casa(1,'modernaMier',4.57,'cal',[],{ochava:true,customRoof:true,sinBajante:true,sinPlaca:true})],{ochava:true}),
    acera(-562.26,1290.99,[
      casa(11.12,'lechera',4.57,'cal',[],{roof:'zinc',ocupacion:[[.439,.511,.61],[.832,.984,.61]]}),
      casa(14.144,'espaColor',4.689,0xc36d53,[],{roof:'zinc',ocupacion:[
        [.012,.071,.417],[.193,.251,.417],[.489,.532,.417],[.534,.633,.693],
      ]}),
      casa(18.062,'manaco',6.994,'cal',[],{roof:'zinc',ocupacion:[[.662,.709,.355]]}),
      casa(7.663,'fujiPagador',16.385,0xb8a58e,[],{plainRoof:true}),
      casa(7.378,'ramColor',16.413,0xdc9f81,[],{plainRoof:true,ocupacion:[
        [.038,.139,.414],[.389,.492,.414],[.564,.695,.662],
      ]}),
      casa(5.63,'fotoPlanet',13.526,'arena',[],{plainRoof:true,ocupacion:[[.006,.137,.39],[.55,.687,.39]]}),
      casa(5.021,'alvarez',4.43,'arena',[],{roof:'zinc',ocupacion:[[.019,.162,.409],[.461,.626,.409],[.833,.983,.409]]}),
      casa(14.508,'galaxia',32.65,'crema',[],{plainRoof:true,ocupacion:[[.291,.368,.781]]}),
      casa(4.31,'rexcellPagador',3.48,0x263d7a,[],{customRoof:true,sinBajante:true,sinPlaca:true}),
    ],{...ventas,semaforo:'fin',postes:[2.69,16.51,35.919,70.91]}),
    acera(-574.79,1378.49,[
      campero(26.2,'rojas',['fruta','cerrado','paso','comida','cerrado','cerrado','fruta','fruta','fruta']),
      campero(25.2,'blancas',['fruta','despensa','despensa','despensa','ropa','fruta','paso','cerrado']),
      campero(23.6,'azules',['cerrado','juguetes','ropa','ropa','cerrado','ropa','paso','bazar']),
    ],{retorno:'fin',mercado:true})),
  ...cuadra(calle,'BOLÍVAR','SUCRE',
    acera(-587.48,1385.15,[
      casa(21.415,'coloniaPagador',4.08,'crema',[],{roof:'zinc'}),
      casa(7.785,'nuevaImagen',13.257,0xe3b78e,[],{plainRoof:true}),
      casa(42.451,'universo',8.77,0xd8a24f,[],{roof:'tile',plainRoof:true,sinBajante:true}),
    ],{retorno:'inicio',...ventas,postes:[16.114,43.859,67.923,81.437]}),
    acera(-598.03,1470.05,[
      casa(6.731,'urbanStop',19.174,'cal',[],{plainRoof:true,sinBajante:true}),
      casa(6.574,'pollosPagador',4.331,'cal',[],{roof:'zinc'}),
      casa(16.884,'occidente',11.971,'cal',[],{plainRoof:true,retiro:1.285,sinBajante:true}),
      casa(27.985,'casaVaqueros',7.59,'cal',[],{roof:'zinc',sinBajante:true}),
    ],{retorno:'inicio',conservar:2,...ventas})),
  ...cuadra(calle,'SUCRE','MURGUÍA',
    acera(-610.8,1477.38,[
      casa(16.242,'persianasSucre',4.58,'crema',[],{roof:'zinc'}),
      casa(25.746,'piazza',7.92,'salvia',[],{roof:'zinc',sinBajante:true,ocupacion:[[.254,.306,.59]]}),
      casa(19.203,'tiendaLimpieza',4.62,'arena',[],{roof:'zinc'}),
      casa(11.649,'primavera',17.86,'caramelo',[],{plainRoof:true,sinBajante:true}),
      casa(12.933,'torreMurguia',28.83,'cal',[],{plainRoof:true,sinBajante:true}),
    ],{semaforo:'fin',...ventas,postes:[8.141,22.213,40.031,61.896,81.935]}),
    acera(-621.59,1564.75,[
      casa(12.43,'verdeSucrePagador',7.79,'blanco',[],{plainRoof:true,sinBajante:true}),
      casa(15.592,'homeCenter',8.85,'rosa',[],{plainRoof:true,sinBajante:true}),
      casa(11.454,'dintelRosa',4.62,0xf2ddd4,[],{roof:'tile'}),
      casa(3.647,'tapialMural',3.08,'cal',[],{plainRoof:true}),
      casa(13.884,'portonMural',4.068,'cal',[],{roof:'tile',sinBajante:true}),
      casa(17.911,'frisoBandera',8.44,'cal',[],{plainRoof:true,sinBajante:true,ocupacion:[[.299,.744,.622]]}),
      casa(8.838,'construccion',13.76,'cemento',[],{plainRoof:true,sinBajante:true,costadoMural:true}),
    ])),
  ...cuadra(calle,'MURGUÍA','ALDANA',
    acera(-634.28,1572.04,[
      casa(11.77,'esquinaVerdeMurguia',14.82,'cal',[],{plainRoof:true}),
      casa(10.428,'guadalquivir',4.181,0xd9c7b1,[],{customRoof:true,sinBajante:true}),
      casa(24.766,'camaraMineria',13.927,0xe9dfc5,[],{
        plainRoof:true,ladrilloVisto:true,sinBajante:true,ocupacion:[[.001,.506,1.08],[.506,.596,.911],[.699,.999,1.08]],
      }),
      casa(14.063,'colchones',4.118,0xdfd9cb,[],{roof:'zinc',ocupacion:[[.739,.991,.842]]}),
      casa(5.72,'parqueoGalaxia',3.68,0x907656,[],{customBlock:true,muroHasta:0,sinPlaca:true}),
      casa(5.018,'farmaciaGalaxia',4.329,0xbfa88a,[],{sinBajante:true}),
      nayjama(16.509),
    ],{...ventas,postes:[3.841,31.922,53.927,86.711],sinSenal:true}),
    acera(-646.07,1666.75,[
      casa(19.987,'casonaMurguia',8.207,0x398b7c,[],{roof:'zinc',plainRoof:true,sinBajante:true,sinPlaca:true,ocupacion:[[.689,.736,.466]]}),
      casa(4.298,'tapiaBandera',4.942,0xb1997f,[],{plainRoof:true,sinBajante:true,sinPlaca:true}),
      casa(5.142,'puertaTejas',4.267,0xa9957b,[],{customRoof:true,sinBajante:true,sinPlaca:true}),
      casa(15.497,'cortinasRojas',4.77,0xbba68b,[],{customRoof:true,sinBajante:true}),
      casa(15.704,'obraChapas',3.277,0xb6ae9c,[],{customBlock:true,muroHasta:0,sinPlaca:true}),
      casa(14.225,'portadaBlanca',4.123,0xf1ebdf,[],{customRoof:true,sinBajante:true}),
      balconPagadorAldana(14.284),
    ],{semaforo:'inicio',frenteCruce:true,rojo:true,sinSenal:true,postes:[22.714,44.272,80.64]})),
]
