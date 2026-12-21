import {cuadra,acera,predio as casa,puerta,local,cortina,porton} from './predios'

const calle='RODRÍGUEZ',pag='PAGADOR',vel='VELASCO GALVARRO'
const chapa=(c=0x7d4237)=>porton(c)
const liso={plainRoof:true,sinBajante:true}
const zinc={...liso,roof:'zinc'}
const patio={...liso,customBlock:true,muroHasta:0}
export const rodriguez=[
  ...cuadra(calle,'SORIA GALVARRO','LA PAZ',
    acera(-701.88,371.45,[
      casa(4.931,'viviendaPotosi',5.722,0xa39883,[],{...liso,marco:0x6b6655,vanos:[[.387,2.812,'cortinaMetal',3.287,0x757165]]}),
      casa(6.927,'viviendaPotosi',10.173,0xc3d18f,[],{...liso,marco:0x587042,base:3.477,vuelo:.741,faja:6.629,
        pieza:'baldosa',zocalo:0x677364,altoBase:3.391,vanos:[[.216,1.907,'cortinaMetal',2.966],[.687,2.798,'cortinaMetal',2.928]],
        altos:[[.304,1.632,1.318,5.241],[.758,1.37,1.647,5.077],[.265,1.71,1.673,8.25],[.733,1.673,1.772,8.233]]}),
      casa(9.562,'revoqueGastado',4.177,0xe1ddca,[],{...zinc,altoBase:.484,cinta:2.899,grieta:.716,
        vanos:[[.128,1.429,'madera',2.578],[.391,1.476,'reja',1.182],[.693,1.156,'reja'],[.887,1.126,'madera',2.573]]}),
      casa(14.925,'salonGremial',6.766,0xe3c9a6,[],zinc),
      casa(8.032,'federacionOruro',8.584,0xe3c7aa,[],{...liso,rodriguez:true,sinPlaca:true}),
    ],{postes:[1.37,43.07],aparcar:[11.19,29.83]}),
    acera(-748.75,391.15,[
      casa(11.527,'revoqueGastado',4.893,0xb5a389,[],{...liso,customRoof:true,metal:1,grieta:.633,pinta:[.147,.481],
        vanos:[[.207,.926,'reja',1.434],[.889,1.733,'metal',3.318,0x898579]]}),
      casa(8.88,'viviendaPotosi',4.917,0xeee4d7,[],{...liso,marco:0x478069,faja:3.52,moldura:0x447f69,
        vanos:[[.358,3.22,'cochera',3.063,0x6eaa98],[.814,1.176,'madera',2.63,0x519478]]}),
      casa(5.362,'viviendaPotosi',7.843,0xe2e0d6,[],{...liso,faja:4.754,marco:0x418768,vanos:[[.321,1.718,'reja',1.879]],altos:[[.48,2.88]]}),
      casa(20.1,'portadaVerdeRodriguez',5.374,0xe4dac3,[],{...liso,roof:'zinc',rodriguez:true}),
    ],{postes:[8.49,36.75],aparcar:[]})),
  // La calle gira ligeramente frente a la Policlínica. El quiebre cae
  // entre las dos puertas de la churrasquería. Conservar los dos paños,
  // también en los miradores que enfrentan la esquina del parque.
  ...cuadra(calle,'LA PAZ','6 DE OCTUBRE',
    acera(-579.91,370.79,[
      casa(8.46,'licoreriaRodriguez',10.65,0xe0c7aa,[],liso),
      casa(7.27,'adobeRodriguez',4.39,0xc6a887,[],{...liso,customRoof:true,doble:true}),
      casa(10.34,'miradorDurazno',9.88,0xe9ab74,[],liso),
      casa(9.74,'losasRodriguez',21.34,'ladrillo',[],patio),
      casa(9.31,'adobeRodriguez',4.13,0xd1b69a,[],{...liso,customRoof:true}),
      casa(8.41,'reynoDeDios',6.52,0xe2ab68,[],{...liso,roof:'zinc'}),
      casa(6.45,'tapialCarrito',4.05,0xe9e1cf,[],{...liso,roof:'zinc',ocupacion:[[.22,.49,.78]]}),
      casa(16.84,'clubNTC',5.44,0xf2eee2,[],{...liso,retiro:.37,ocupacion:[[.4,.586,.548]]}),
      casa(16.99,'medianeraClub',6.87,0xb97054,[],{...liso,ocupacion:[[.56,.81,.375]]}),
      casa(10.16,'farmamundo',5.15,0xcdb699,[],{...liso,sinPlaca:true,retiro:.43,ocupacion:[[.343,.58,.637]]}),
    ],{sinFin:true,poda:true,arboles:[65.42,75.96,82.81,90.55],postes:[4.15,36.3,78.93,94.75],
      aparcar:[8.74,15.16,23.6,41.76,72.4,82.89,90.05]}),
    acera(-685.34,384.48,[
      casa(12.97,'curvaTerracota',4.85,0xcf826d,[],liso),
      casa(13.65,'balconesRosa',6.98,0xf2d8c8,[],liso),
      casa(8.87,'patioRosa',3.2,0xbab0a0,[],patio),
      casa(4.84,'portonPoliclinica',3.9,'cemento',[],liso),
      casa(8.89,'bodegaPoliclinica',6.64,0xe9d6b6,[],liso),
      casa(10.93,'policlinicaOruro',4.06,0xf5e6de,[],patio),
      casa(5.18,'parriBurguer',3.49,0xb4906d,[],{...liso,retiro:.325,customRoof:true,garaje:true}),
    ],{sinFin:true,postes:[1.16,26.53,52.19],doblePoste:2,aparcar:[6.93,17.24,35.81,43.89]}),
    acera(-616.89,381.28,[
      casa(6.57,'parriBurguer',3.49,0xb4906d,[],{...liso,retiro:.325,customRoof:true}),
      casa(21.85,'calaminaSalmon',3.42,0xf6e4be,[],{...liso,customRoof:true,fondo:9.87}),
      casa(3.48,'pasoMiradores',3.24,'blanco',[],patio),
      casa(3.63,'miradoresRodriguez',25.08,0xe3dbce,[],{...liso,alaOeste:true,fondo:12.82}),
    ],{sinInicio:true,sinFin:true,postes:[13.11,30.94],aparcar:[10.47,22.18]}),
    acera(-581.36,381.41,[
      casa(3.86,'miradoresRodriguez',25.08,0xe3dbce,[],{...liso,fondo:12.82}),
      casa(10.42,'balconesArco',16.45,0xf7ede2,[],liso),
      casa(4.1,'puertaTejada',3.38,'cal',[],patio),
      casa(8.93,'deportesRodriguez',13.93,0xf1e0c2,[],{...liso,ladrilloVisto:true,ocupacion:[[.356,.411,.419],[.585,.65,.419]]}),
      casa(7.39,'puertasMalva',7.17,0xe5dbc8,[],liso),
      casa(5.38,'retornoEntel',8.652,0xdabd98,[],{...liso,sinPlaca:true}),
    ],{sinInicio:true,postes:[4.66,24.41,39.06],aparcar:[7.68,19.83,30.52]})),
  // Las panorámicas alcanzan las dos bocacalles. La secuencia interior
  // se estima a partir de la silueta, los aleros y las entradas visibles.
  ...cuadra(calle,'6 DE OCTUBRE','POTOSÍ',
    acera(-428.45,373.15,[
      casa(11.4,'sagradoNorte',11.434,0xd8c4a7,[],{plainRoof:true}),
      casa(9.35,'adobe',4.137,'cemento',[puerta('malla'),chapa()],{roof:'zinc'}),
      casa(8.96,'bajaRodriguez',4.42,'cal',[],{plainRoof:true}),
      casa(10.24,'vecindad',7.22,'arena',[puerta(),chapa(0x825548),puerta('malla')]),
      casa(12.92,'galeriaLeon',7.41,0xd4a66d,[],{roof:'zinc',plainRoof:true}),
      casa(12.51,'cinta',10.17,'marfil',[chapa(0x7c4842),puerta(),cortina()],{ejes:3}),
      casa(12.81,'vecindad',7.03,'ocre',[puerta(),chapa(),puerta('malla')],{marco:0x7a513c}),
      casa(8.15,'esquinaCalPotosi',4.154,0xcdb4a5,[],{roof:'zinc',alturaPlaca:3.524})
    ],{semaforo:'inicio',frenteCruce:true,verde:true,postes:[19.7,45.8,69.6],aparcar:[]}),
    acera(-522.73,381.73,[
      casa(14.07,'blancaRodriguez',8.12,'humo',[],{plainRoof:true}),
      casa(8.51,'adobe',4.41,'salmon',[puerta(),chapa(0xc69248)],{roof:'tile'}),
      casa(10.77,'bajaRodriguez',4.73,'cal',[],{plainRoof:true,roof:'zinc'}),
      casa(10.81,'casaRodriguez',4.58,'arena',[],{roof:'zinc'}),
      casa(9.59,'vecindad',6.92,'piedra',[puerta(),chapa(0x754538),puerta('malla')]),
      casa(7.54,'tapial',3.7,'humo',[chapa(0x82624d)]),
      casa(12.25,'adobe',4.22,'cal',[puerta(),puerta('porton'),puerta()],{roof:'zinc'}),
      casa(12.79,'alerosRodriguezPotosi',6.737,0xe1ded0,[],{plainRoof:true,roof:'zinc',alturaPlaca:2.672})
    ],{postes:[6.86,39.58,74.17],aparcar:[5.73,11.52,17.66,35.49,57.16,66.78]})),
  ...cuadra(calle,'POTOSÍ',pag,
    acera(-334.46,377.04,[
      casa(10.13,'triangulosPotosi',3.126,0xc27571,[],{plainRoof:true}),
      casa(9.76,'hastialRodriguez',6.21,0xe0b969,[],{plainRoof:true,customRoof:true,fondo:10.67}),
      casa(6.12,'pilastrasRodriguez',6.73,0xe9d6bd,[],{plainRoof:true}),
      casa(15.34,'galeriaRodriguez',9.84,0xcf9063,[],{customBlock:true,muroHasta:0}),
      casa(8.78,'bajaRodriguez',4.37,0xc27453,[],{plainRoof:true,roja:true}),
      casa(8.89,'bajaRodriguez',4.44,0xece3cc,[],{plainRoof:true}),
      casa(3.96,'cocheraRodriguez',3.46,0xe6e2d8,[],{customBlock:true,muroHasta:0}),
      casa(14.28,'construccion',10.27,'ladrillo',[],{plainRoof:true}),
    ],{aparcar:[29.64,54.92],postes:[],discontinua:true}),
    acera(-419.09,384.05,[
      casa(10.72,'policromiaRodriguez',6.864,0xb4aca2,[],{plainRoof:true,alturaPlaca:2.676}),
      casa(5.186,'tanqueRodriguez',6.43,0xd0b485,[],{plainRoof:true}),
      casa(12.68,'aleroRodriguez',4.63,0xb9a890,[],{plainRoof:true,customRoof:true}),
      casa(8.26,'blancoRodriguez',6.59,0xf2e9db,[],{plainRoof:true}),
      casa(7.23,'esquinaCruda',9.218,'ladrillo',[],{plainRoof:true,ladrilloVisto:true}),
      casa(15.86,'vueloRodriguez',7.487,0xe7c79b,[],{plainRoof:true}),
      casa(17.46,'casaRodriguez',5.123,'piedra',[],{roof:'zinc'}),
    ],{aparcar:[],postes:[14.98,48.25,79.35]})),
  ...cuadra(calle,pag,vel,
    acera(-228.29,385.39,[
      casa(16.4,'flores',5.34,'ladrillo',[],{plainRoof:true}),
      casa(15.4,'adobe',4.52,'maiz',[chapa(),puerta(),puerta('malla')]),
      casa(9.3,'adobe',4.28,'perla',[local('TIENDA','abarrotes','rojo'),puerta()]),
      casa(11.1,'ladrillo',10.44,'ladrillo',[chapa(),puerta()]),
      casa(11.5,'cinta',7.93,'perla',[puerta(),chapa(0x4c5954),puerta()]),
      casa(13.3,'vecindad',7.61,'crema',[puerta('malla'),puerta()]),
      casa(19.2,'tapial',5.37,'rojo',[puerta('malla'),puerta(),puerta('malla')],{zocalo:0xb7a38b}),
    ],{aparcar:[13.3,21.7,40.7,64.49],postes:[12.13,43.92,80.77]}),
    acera(-326.31,388.16,[
      casa(22.4,'galponRodriguez',7.98,'cemento',[],{plainRoof:true}),
      casa(16.4,'construccion',14.14,'ladrillo',[],{plainRoof:true}),
      casa(10.7,'adobe',4.55,'taupe',[puerta(),chapa(0x555957)]),
      casa(13.9,'cinta',8.54,'perla',[chapa(0x653e2a),puerta(),local('','cristal')]),
      casa(10.2,'ladrillo',8.19,'ladrillo'),
      casa(19.4,'vidrioRodriguez',14.81,'ladrillo',[],{plainRoof:true}),
    ],{semaforo:'inicio',frenteCruce:true,doble:true,rojo:true,aparcar:[35.8,42.4,60.8,81.22],postes:[24.2,73.61]})),
]
