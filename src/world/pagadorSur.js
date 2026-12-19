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
      casa(16.015,'vecindad',6.77,'ocre',[puerta(),local('tigo','celulares','tigo'),local('JERUSALÉN','abarrotes','blanco',{bandera:'JERUSALÉN'}),puerta('madera')],{marco:0xe9e4da,alero:0xa7947a,ejes:4,roof:'zinc'}),
      casa(4.141,'adobe',4.44,'crema',[],{ciego:true,zocalo:0x977e63}),
    ],{semaforo:'inicio',baldosas:'damero',postes:[27.83,54.37,73.81]}),
    acera(-478.95,1006.2,[
      casa(9.792,'adobe',4.45,'marfil',[puerta(),local('HU-AL AUTOPARTS','repuestos','blanco'),puerta()],{zocalo:0x9e463e}),
      casa(10.397,'sucursalesPagador',10.86,0xd4c5b3,[],{plainRoof:true}),
      casa(17.428,'deliziaPagador',9.775,'cal',[],{plainRoof:true}),
      casa(12.11,'boston',8.86,0xd69d55,[ferreteria(''),pasaje(),ropa('')],{plainRoof:true}),
      casa(3.35,'puestoBoston',4.226,'crema',[],{roof:'tile',ocupacion:[[.528,.626,.537]]}),
      casa(4.216,'taller',4.422,'ladrillo',[cortina(0xe9e8df)],{zocalo:0xc9a796}),
      casa(8.71,'electroPagador',6.383,'rosa',[],{plainRoof:true}),
      casa(10.297,'adobe',4.76,'cal',[puerta(),cortina(0x9d7569),cortina(0x986c58),imprenta('IMPRENTA','blanco')],{zocalo:0x906557}),
    ],{baldosas:'damero',postes:[21.772,59.571,76.653],semaforo:'fin'})),
  ...cuadra(calle,'COCHABAMBA','AYACUCHO',
    acera(-494.75,1015.73,[
      casa(14.4,'muralSanMiguel',4.14,'crema',[],{roof:'tile',ocupacion:[[.403,.487,.661],[.677,.739,.66]]}),
      casa(20.28,'imprentasMundial',4.742,'arena',[],{roof:'tile',ocupacion:[[.941,.977,.312]]}),
      casa(10.47,'talleresJuventud',4.627,'crema',[],{roof:'zinc'}),
      casa(15.75,'talleresUniversal',4.579,'cal',[],{roof:'tile',ocupacion:[[.721,.754,.676]]}),
      casa(3.937,'portonFaboce',3.261,0xb6202b,[],{sinBajante:true}),
      casa(13.69,'montecinosPagador',15.542,0xd5ac8a,[],{plainRoof:true}),
      casa(4.583,'cinta',10.891,'salmon',[imprenta('GRÁFICA LAGUNAS','blanco'),puerta()],{marco:0x7a6455}),
      casa(9.03,'serigrafiaPagador',11.37,'arena',[],{marco:0x6e5135}),
    ],{semaforo:'fin',postes:[1.422,35.51,60.504,82.852]}),
    acera(-503.37,1114.58,[
      casa(13.55,'ferreteriaCochabamba',5.096,'crema',[],{roof:'zinc'}),
      casa(4.957,'patioElecom',3.341,'humo',[],{retiro:4.086,fondo:5.69,plainRoof:true,sinBajante:true}),
      casa(9.562,'elecomPagador',10.867,'cal',[],{plainRoof:true,ladrilloVisto:true,fondo:9.5}),
      casa(5.827,'cornisa',5.149,'marfil',[imprenta('PRESTIGIO','agua'),imprenta('IMPRENTA','marino')],{roof:'zinc'}),
      casa(12.749,'pinturasPagador',5.178,'cal',[],{roof:'zinc',ocupacion:[[.392,.425,.66],[.551,.612,.66]]}),
      casa(8.149,'humferPagador',17.088,'cal',[],{fondo:11.642,plainRoof:true,sinBajante:true}),
      casa(8.623,'ferrantiPagador',17.052,'rosa',[],{plainRoof:true,sinBajante:true,ocupacion:[
        [.071,.19,.603],[.242,.281,.727],[.593,.685,.659],[.79,.966,.659],
      ]}),
      casa(8.289,'santiniPagador',16.884,'cal',[],{plainRoof:true,sinBajante:true}),
      casa(8.791,'pepePagador',10.106,0xd99077,[puerta(),ropa('','blanco'),ropa('','gris',{parte:1.41})],{roof:'tile'}),
      casa(10.402,'vecindad',11.12,'crema',[ferreteria('LOS ANDES','blanco'),puerta(),local('','abarrotes')],{marco:0x773d33,alero:0x9e4737,ejes:2}),
    ],{...ventas,semaforo:'inicio',postes:[22.673,38.519,48.442,74.218]})),
  ...cuadra(calle,'AYACUCHO','JUNÍN',
    acera(-521.05,1119.92,[
      casa(14.83,'llavesPagador',4.48,'salvia'),
      casa(8.773,'tresPuertas',5.679,0xd67c52,[],{roof:'tile',plainRoof:true}),
      casa(6.295,'gonver',7.149,'maiz',[],{plainRoof:true,ladrilloVisto:true}),
      casa(3.395,'portal',4.76,0xbc644f,[local('HerbaMar','botica','verde')],{roof:'zinc'}),
      casa(15.157,'escorpions',4.76,0xbc644f,[],{roof:'zinc',ocupacion:[[.826,.843,.819],[.954,.968,.819]]}),
      casa(14.712,'mebes',10.728,'arena',[],{plainRoof:true}),
      casa(8.438,'mirador',11.25,0x819366,[porton(0x7e9684),ferreteria('VIRGEN DEL SOCAVÓN','blanco'),puerta()],{marco:0xc3bda7,azulejos:true,zocalo:0x58635d}),
      casa(6.364,'sanJosePagador',10.178,'rosa',[],{plainRoof:true}),
      casa(4.678,'balcones',8.12,'crema',[cortina(0x93725d),puerta()],{marco:0x673e2e,ejes:1}),
    ],{...ventas,semaforo:'inicio',postes:[6.827,30.184,48.821,64.872]}),
    acera(-527.71,1208.11,[
      casa(8.72,'tapial',3.18,'humo',[porton(0x8c7867)]),
      casa(5.98,'tapial',6.686,0xe0c9b2,[cortina(0xa06450),ferreteria('')],{plainRoof:true}),
      casa(10.831,'papirosPagador',10.8,'cal',[],{plainRoof:true,ocupacion:[[.303,.394,.624]]}),
      casa(15.949,'arenales',24.72,'cal',[],{plainRoof:true,ocupacion:[[.042,.079,.48],[.209,.251,.48]]}),
      casa(8.767,'blasoPagador',10.332,'ladrillo',[],{plainRoof:true,ladrilloVisto:true}),
      casa(8.02,'prismaPagador',13.49,'crema',[ropa(''),local('','malla')],{terraza:true,plainRoof:true}),
      casa(7.49,'prismaPagador',13.49,'rosa',[imprenta('PRISMA','oro'),imprenta('IMPRENTA CENTRAL','blanco')],{plainRoof:true}),
      casa(19.1,'balcones',8.56,'marfil',[local('','cristal'),cortina(),puerta(),cortina(),cortina()],{ejes:5,marco:0x743934,alero:0xede5d3}),
    ],{...ventas,semaforo:'fin',postes:[18.941,49.248,72.682]})),
  ...cuadra(calle,'JUNÍN','ADOLFO MIER',
    acera(-545.37,1213.41,[
      casa(16.93,'fotoJunin',4.12,'marfil',[],{roof:'zinc',ocupacion:[[.793,.934,.663]]}),
      casa(14.65,'impactoPagador',4.496,'arena',[],{plainRoof:true,ocupacion:[[.677,.743,.576],[.85,.96,.54]]}),
      casa(9.92,'restaurantPagador',4.716,'crema',[],{roof:'tile'}),
      casa(5.83,'portal',4.524,'rosa',[local('','afiches'),local('FARMACIA','botica','vino')],{roof:'zinc'}),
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
    acera(-562.64,1289.88,[casa(1,'tapial',4.57,'cal')],{ochava:true}),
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
      casa(4.31,'adobe',3.48,0x253885,[local('REXCELL','celulares','tigo'),cortina(0x333686)]),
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
      casa(20.3,'esquinaVerdeMurguia',14.82,'cal',[],{plainRoof:true}),
      casa(12.5,'adobe',4.17,'crema',[puerta(),cortina(),porton()]),
      casa(15.9,'listones',14.13,'damasco',[local('IDEPRO','oficina','blanco',{reja:true}),local('','oficina','gris',{reja:true}),puerta()],{marco:0xe08e47}),
      casa(11.2,'taller',4.65,'crema',[porton(0x315079),puerta()]),
      casa(16.8,'adobe',4.12,'marfil',[puerta(),puerta('porton'),puerta()]),
      nayjama(17.6),
    ],ventas),
    acera(-646.07,1666.75,[
      casa(21.1,'portal',8.89,'esmeralda',[],{ejes:5,marco:0x61463a,moldura:0xd5ad80,zocalo:0xac8564}),
      casa(11.8,'adobe',4.26,'arena',[puerta('porton'),puerta()]),
      casa(16.3,'tapial',3.42,'cemento',[porton(0xd6d0bf),porton(0x707776),porton(0x8b8c80)]),
      casa(17.5,'adobe',4.2,'cal',[puerta(),puerta('porton'),puerta()]),
      casa(12.4,'ladrillo',11.12,'ladrillo',[porton(),puerta()]),
      balconPagadorAldana(15.1),
    ],{semaforo:'inicio'})),
]
