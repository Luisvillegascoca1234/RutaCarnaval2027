import {cuadra,acera,predio as casa,puerta,local,cortina,porton} from './predios'

const calle='RODRÍGUEZ',pag='PAGADOR',vel='VELASCO GALVARRO'
const chapa=(c=0x7d4237)=>porton(c)
export const rodriguez=[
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
