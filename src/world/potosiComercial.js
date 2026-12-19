import {cuadra,acera,predio as casa,local,cortina,porton,puerta} from './predios'

const potosi='POTOSÍ',octubre='6 DE OCTUBRE'
const crema={ejes:4,marco:0x67412c,zocalo:0x947f64,plainRoof:true}
export const potosiComercial=[
  ...cuadra(potosi,'MONTESINOS','CARO',
    acera(-533.88,812.18,[
      casa(25.664,'casaOcrePotosi',6.417,0xd8b273,[],{roof:'zinc',plainRoof:true}),
      casa(33.141,'sanCristobalPotosi',9.288,0xa3463d,[],{plainRoof:true,roof:'zinc',fondo:10.61}),
      casa(13.752,'jesusMaria',13.964,0xf0d7a4,[],{plainRoof:true,alturaPlaca:3.715}),
    ],{aparcar:[5.673,11.572,19.75,26.12,32.427,38.82,45.283,51.672,58.111,65.132],postes:[3.62,29.91,63.94]}),
    acera(-554.72,888.79,[
      casa(18.072,'vecindad',10.826,'cal',[local('','malla'),puerta(),puerta('malla'),puerta('porton'),puerta('malla')],crema),
      casa(5.387,'adobe',4.347,'humo',[puerta('porton'),local('FERTEC','celulares','blanco')],{roof:'zinc',marco:0x457077}),
      casa(10.417,'vecindad',11.635,0x73a778,[puerta(),local('','cristal','gris',{reja:true}),puerta('porton')],{ejes:3,marco:0xbf5731,zocalo:0x984f28,bandera:true}),
      casa(8.418,'cinta',7.326,'cal',[porton(0xa16a45),puerta('malla'),local('','ropa')],{ejes:2,marco:0x443d33,zocalo:0x71473f}),
      casa(12.229,'adobe',5.419,'crema',[puerta('malla'),puerta('malla'),puerta('porton'),puerta()],{roof:'zinc',zocalo:0x956146,marco:0x7b4731,bandera:true}),
      casa(9.423,'sillares',4.891,'gris',[local('','abarrotes','amarillo',{toldo:'liso'}),local('ENGLISH','madera','blanco'),local('FOTOCOPIAS','porton','verde',{bandera:'FOTOCOPIAS'})],{marco:0x7c4433,zocalo:0xaa302d}),
      casa(13.158,'adobe',4.861,'cal',[puerta('malla'),puerta('malla'),puerta('porton'),puerta('malla')],{roof:'zinc',marco:0x293f4c,zocalo:0x314e60}),
    ],{aparcar:[6.038,45.12],postes:[22.52,42.82],arboles:[66.07,74.161],semaforo:'fin'})),
  ...cuadra(potosi,'CARO','COCHABAMBA',
    acera(-567.99,895.59,[
      casa(13.673,'colmena',8.631,0xc46a5e,[],{roof:'zinc',plainRoof:true}),
      casa(11.764,'cristiana',8.419,'cal',[],{plainRoof:true,roof:'zinc'}),
      casa(26.391,'americano',8.605,'humo',[],{plainRoof:true,roof:'zinc',fondo:10.517}),
      casa(7.127,'adobe',4.451,'salvia',[puerta(),local('ROPA Y CONFECCIONES','ropa','celeste'),puerta('porton')],{marco:0x306345,roof:'zinc'}),
      casa(6.278,'adobe',4.608,'humo',[cortina(0x605347),puerta('porton')],{zocalo:0x837965,roof:'zinc'}),
      casa(10.536,'pensionPotosi',4.649,0x547c90,[],{roof:'zinc'}),
      casa(5.713,'avenidaCochabamba',10.684,'marfil',[local('FOTO','malla','amarillo'),puerta()],{ejes:2,plainRoof:true}),
    ],{aparcar:[26.79,32.138,38.572,44.61,50.947,57.17,63.68,70.841],postes:[13.28,49.178,69.877],semaforo:'inicio',colegio:true,conos:[8.673,12.58,15.104]}),
    acera(-575.23,983.27,[
      casa(16.52,'tapiaAntigua',4.927,0xcabea2,[],{roof:'tile',plainRoof:true}),
      casa(6.914,'balconCorrido',7.296,'cal',[puerta(),puerta('malla'),puerta('porton')],{ejes:2,bandera:true,marco:0x734a3a,roof:'zinc'}),
      casa(5.073,'listones',11.277,'cal',[puerta(),porton(0x835036)],{ejes:1,marco:0xbc4536,alero:0xbb4734}),
      casa(9.193,'mirador',7.794,'humo',[puerta(),local('GAMARRA','gastronomia','rojo'),local('PIZZA','gastronomia','azul')],{ejes:2,marco:0x804234,zocalo:0x778a89}),
      casa(7.474,'mirador',7.377,'arena',[puerta(),puerta('malla'),puerta('porton')],{marco:0x914535,zocalo:0x8c4837,ejes:2}),
      casa(13.691,'azulPotosi',26.587,'cal',[],{plainRoof:true,fondo:14.173}),
      casa(6.887,'adobe',4.883,'arena',[local('GRÁFICAS','libros','rojo'),puerta('porton')],{roof:'zinc',marco:0x844435}),
      casa(7.358,'patioMutual',4.496,'arena',[],{customBlock:true,customRoof:true,muroHasta:0}),
      casa(9.124,'mutualPotosi',14.46,'arena',[],{customBlock:true,customRoof:true,muroHasta:3.696,alturaPlaca:3.166}),
    ],{aparcar:[8.618,14.641,28.316],postes:[3.319,37.892,58.546],semaforo:'fin',rojo:true})),
]
