import { acera, cuadra, predio as casa, local, puerta, pasaje, porton, cortina } from './predios'
import { ensancheSucre, retiroAleman } from './sucreTrazado'

const calle='SUCRE', seis='6 DE OCTUBRE', pot='POTOSÍ', pag='PAGADOR'
// Balizas negras con ranura de luz, cada 3 m, desde el ala oeste del
// Colegio Alemán hasta la esquina de la torre.
const balizas=Array.from({length:14},(_,i)=>33.4+i*3.05)
export const sucre=[
  ...cuadra(calle,'SORIA GALVARRO',seis,
    acera(-830,1403.22,[
      casa(16.8,'mirador',14.16,'marfil',[puerta(),cortina(),local('','cristal'),porton()],{marco:0xa38262}),
      casa(11.1,'tapial',4.75,'rosa',[porton(0xbd9355),puerta()]),
      casa(17.3,'cornisa',5.16,'salvia',[puerta(),puerta('porton'),puerta(),local('','malla')],{moldura:0xebe4d0,bandera:true,zocalo:0x775d51}),
      casa(14.9,'arcosSucre',8.34,'limon',[],{plainRoof:true}),
      casa(19.2,'granSucre',8.88,0xead0a1,[],{plainRoof:true}),
      casa(7.6,'prisma',7.4,'cal',[],{plainRoof:true,sinBajante:true}),
    ],{aparcar:[7.5,14.1,23,33,43],semaforo:'fin',postes:[3.5,34.8,81.7],escolar:56.43,bolardos:[60,64,72.5,76.8],discontinua:true}),
    acera(-914.02,1390.06,[
      casa(13.615,'blancaSucre',27.12,'cal',[],{plainRoof:true}),
      casa(19.476,'educacion',10.53,'maiz',[],{plainRoof:true}),
      casa(31.25,'aleman',9.7,'cal',[],{plainRoof:true,retiro:retiroAleman,sinBajante:true}),
      casa(19.7,'costadoTorre',37.7,'perla',[],{plainRoof:true}),
    ],{aparcar:[10.5,69.5,76.45],colegio:true,ensanche:ensancheSucre,balizas,postes:[6.44,26.9,76.5],sombrillas:[17.6]})),
  ...cuadra(calle,seis,pot,
    acera(-738.28,1431.05,[
      casa(8.9,'biblicaSeis',10.64,0xe3d7bd,[],{plainRoof:true}),
      casa(17.3,'adobe',4.18,'marfil',[puerta('porton'),puerta(),puerta(),puerta('malla')],{roof:'zinc',marco:0x90453f,zocalo:0xac725a}),
      casa(13.9,'adobe',4.66,'ocre',[puerta(),pasaje('TRADICIÓN ORUREÑA','oro'),cortina(0x987c64),puerta()],{zocalo:0xa39683}),
      casa(17.8,'casona',8.64,'perla',[local('PLOTTER','oficina','verde',{vertical:'PLOTTER'}),puerta(),local('SASTRERÍA','telas','blanco'),puerta(),local('OXÍGENO','ropa','negro',{bandera:'OXÍGENO'})],{marco:0x743931,zocalo:0x45566c,roof:'zinc'}),
      casa(6.97,'cornisa',4.81,'crema',[puerta(),local('','ropa'),puerta('porton')],{moldura:0xaf6755}),
      casa(16.73,'esquinaTiendaPotosi',4.26,0xcc8e74,[],{roof:'zinc',sinPlaca:true,sinBajante:true}),
    ],{aparcar:[29.2,42.2,61.3],postes:[18.6,50.8,74.2]}),
    acera(-818.52,1417.68,[
      casa(21.8,'donaElySeis',10.41,0xe7d3ae,[],{plainRoof:true}),
      casa(16.2,'adobe',4.34,'humo',[puerta(),puerta(),local('DISAC','oficina','blanco'),puerta()],{marco:0x71382b,zocalo:0x855846}),
      casa(11.8,'mirador',10.51,'blanco',[local('tigo','celulares','tigo'),puerta(),local('VIVA','celulares','viva',{toldo:'liso'})],{marco:0x545a5b}),
      casa(15.4,'adobe',4.56,'agua',[puerta('porton'),local('BURGUER QUICK','gastronomia','amarillo'),puerta()]),
      casa(17.5,'servitelPotosi',4.35,0xd4a556,[],{plainRoof:true,roof:'zinc',alturaPlaca:3.227}),
    ],{aparcar:[12,18.7],colegio:true,sombrillas:[5.17]})),
  ...cuadra(calle,pot,pag,
    acera(-608.22,1467.09,[
      casa(16.5,'nenitaPotosi',4.19,0xc32d35,[],{plainRoof:true,customRoof:true,sinBajante:true,sinPlaca:true}),
      casa(11.4,'vecindad',7.48,'arena',[],{ejes:4,marco:0x70473a,zocalo:0x84766b}),
      casa(12.6,'balcones',8.83,'salmon',[puerta(),puerta('porton'),puerta()],{ejes:3,marco:0x623e37,moldura:0xeee6dc}),
      casa(14.3,'casona',8.56,'maiz',[puerta(),pasaje('HOTEL REPOSTERO','marino'),puerta(),local('','malla')],{marco:0x726548,alero:0xf1e6cd}),
      casa(8.2,'tapial',4.13,'rojo',[porton(0x963d2e),puerta()]),
      casa(15.9,'sillares',5.72,'damasco',[cortina(),cortina(),cortina(),porton(0x6c4630)],{moldura:0xfff3da}),
      casa(12.1,'sillares',9.73,'damasco',[cortina(),cortina(),cortina()],{moldura:0xf5ead3}),
      casa(16.4,'adobe',4.56,'ocre',[puerta(),local('MUEBLERÍA TERCEROS','malla','azul'),puerta('porton'),local('','abarrotes')],{roof:'zinc'}),
      casa(15.7,'casona',8.77,0xd8a24f,[],{ejes:4,marco:0x553427,zocalo:0x735f54}),
    ],{aparcar:[10.3,17.2,24.4,31.2,37.7,51.6,69.4,84.1,90.4,105.9,113.3],baldosas:true}),
    acera(-731.4,1444.08,[
      casa(12.5,'atenasSucrePotosi',7.37,0x9c938e,[],{plainRoof:true,alturaPlaca:3.028}),
      casa(10.2,'cinta',7.47,'blanco',[porton(0xd9d6c7),pasaje('CROWN','verde'),porton(0xccc7b8)],{marco:0xede7da,azulejos:true,zocalo:0xdac4a9}),
      casa(12.7,'taller',5.38,'crema',[porton(0xc8bfc0),local('IMCRUZ','oficina','blanco',{bandera:'IMCRUZ'}),local('','oficina')],{zocalo:0xcfb791,azulejos:true}),
      casa(9.1,'cornisa',5.24,'cal',[puerta(),local('','oficina'),cortina()]),
      casa(13.7,'cornisa',5.93,'marfil',[puerta(),local('SPIEDO','gastronomia','amarillo',{bandera:'SPIEDO'}),puerta('porton')],{bandera:true,moldura:0xf9f7ee}),
      casa(10.9,'tapial',4.73,'cal',[puerta(),porton(),cortina()]),
      casa(14.5,'mirador',11.31,'blanco',[puerta(),pasaje('SAN MIGUEL','rojo'),local('RESIDENCIAL','oficina','blanco',{bandera:'RESIDENCIAL SAN MIGUEL'})]),
      casa(8.9,'tapial',4.24,'damasco',[puerta('porton'),puerta()]),
      casa(13.8,'adobe',4.66,'arena',[puerta(),puerta(),puerta('porton')],{roof:'zinc'}),
      casa(16.5,'adobe',4.58,'crema',[puerta(),local('INALITA','abarrotes','blanco'),puerta(),local('MASTIF','ropa','blanco')],{zocalo:0x96352e,roof:'zinc'}),
    ],{aparcar:[],baranda:[83.3,90.1],sombrillas:[55,97,109]})),
  ...cuadra(calle,pag,'VELASCO GALVARRO',
    acera(-527.28,1491.71,[
      casa(13.6,'vecindad',7.59,'cal',[local('HOTEL','oficina','blanco',{vertical:'HOTEL'}),puerta(),local('','telas'),puerta()],{marco:0x56443b}),
      casa(21.7,'vecindad',7.83,'crema',[local('HANDICRAFTS','telas','blanco'),cortina(),local('','abarrotes'),puerta(),cortina(),local('','telas')],{marco:0x714335,ejes:6}),
      casa(10.8,'sillares',7.49,'marfil',[pasaje(),local('CONFECCIONES','telas','negro'),puerta()]),
      casa(11.3,'adobe',4.4,'maiz',[local('COLCHONES GUS MAR','telas','marino',{toldo:'liso'}),puerta(),local('CITEC','telas','blanco',{bandera:'COLCHONES'})]),
      casa(14.6,'ferbo',5.24,'marfil',[],{roof:'zinc'}),
    ],{aparcar:[6.18,13,19.5,26.4,33.4,48,59.5,65.4]}),
    acera(-600.62,1480.35,[
      casa(12.8,'verdeSucrePagador',7.79,'blanco',[],{plainRoof:true,sinBajante:true}),
      casa(13.2,'cinta',10.82,'blanco',[puerta('malla'),local('EXPRESO','oficina','blanco',{vertical:'RESIDENCIAL'}),puerta(),cortina()],{marco:0x7b3530,zocalo:0x913735}),
      casa(13.7,'muebles',14.68,'salmon',[local('','madera'),puerta(),local('','malla'),puerta()],{bandera:true}),
      casa(11.9,'muebles',14.75,'rosaViejo',[puerta(),local('','oficina'),local('','madera')],{curvo:true}),
      casa(8.6,'muebles',14.31,'arena',[puerta('porton'),pasaje()]),
      casa(11.7,'muebles',17.4,'cal',[local('MUEBLES','malla','vino'),puerta(),local('','madera')]),
    ],{aparcar:[]})),
]
