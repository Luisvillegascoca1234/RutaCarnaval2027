import {cuadra,acera,predio as casa,local,puerta} from './predios'

const potosi='POTOSÍ'
export const potosiComercial=[
  ...cuadra(potosi,'MONTESINOS','CARO',
    acera(-533.88,812.18,[
      casa(25.664,'casaOcrePotosi',6.417,0xd8b273,[],{roof:'zinc',plainRoof:true}),
      casa(33.141,'sanCristobalPotosi',9.288,0xa3463d,[],{plainRoof:true,roof:'zinc',fondo:10.61}),
      casa(13.752,'jesusMaria',13.964,0xf0d7a4,[],{plainRoof:true,alturaPlaca:3.715}),
    ],{aparcar:[5.673,11.572,19.75,26.12,32.427,38.82,45.283,51.672,58.111,65.132],postes:[3.62,29.91,63.94]}),
    acera(-554.72,888.79,[
      casa(18.26,'ochavaMontesinos',10.512,0xe2dac9,[],{roof:'zinc',plainRoof:true,sinBajante:true}),
      casa(5.918,'fertecoPotosi',4.693,'humo',[],{roof:'zinc',sinBajante:true}),
      casa(10.841,'rejaNaranjaPotosi',10.036,0x72a884,[],{plainRoof:true,sinBajante:true}),
      casa(8.115,'arkidosPotosi',7.264,'cal',[],{roof:'zinc',sinBajante:true,plainRoof:true}),
      casa(12.93,'dintelesPotosi',5.716,'crema',[],{roof:'zinc',plainRoof:true}),
      casa(9.142,'almacenPotosi',4.716,'gris',[],{roof:'zinc',ocupacion:[[.128,.335,.51]]}),
      casa(11.261,'regalosCaro',5.081,'cal',[],{roof:'zinc',plainRoof:true,sinBajante:true}),
    ],{aparcar:[6.038,45.12],postes:[17.934,42.82],arboles:[65.789,71.821]})),
  ...cuadra(potosi,'CARO','COCHABAMBA',
    acera(-567.99,895.59,[
      casa(13.673,'colmena',8.631,0xc46a5e,[],{roof:'zinc',plainRoof:true}),
      casa(11.764,'cristiana',8.419,'cal',[],{plainRoof:true,roof:'zinc'}),
      casa(26.391,'americano',8.605,'humo',[],{plainRoof:true,roof:'zinc',fondo:10.517}),
      casa(7.127,'bordadosPotosi',4.451,'salvia',[],{plainRoof:true,roof:'zinc',sinBajante:true}),
      casa(6.278,'portonCochaPotosi',4.608,'humo',[],{plainRoof:true,roof:'zinc',sinBajante:true}),
      casa(10.536,'pensionPotosi',4.649,0x547c90,[],{roof:'zinc'}),
      casa(5.713,'avenidaCochabamba',10.684,'marfil',[local('FOTO','malla','amarillo'),puerta()],{ejes:2,plainRoof:true}),
    ],{aparcar:[26.79,32.138,38.572,44.61,50.947,57.17,63.68,70.841],postes:[13.28,49.178,69.877],semaforo:'inicio',colegio:true,conos:[8.673,12.58,15.104]}),
    acera(-575.23,983.27,[
      casa(14.123,'tapiaAntigua',4.927,0xcabea2,[],{customRoof:true,sinBajante:true,plainRoof:true}),
      casa(6.418,'balconFrenteAmericano',7.296,'cal',[],{plainRoof:true,sinBajante:true,roof:'zinc'}),
      casa(6.061,'franjaRojaPotosi',10.317,'cal',[],{plainRoof:true,sinBajante:true}),
      casa(8.791,'pizzaGamarra',8.719,0x8c9792,[],{plainRoof:true,sinBajante:true,ocupacion:[[.167,.276,.771]]}),
      casa(7.384,'galeriaCremaPotosi',7.078,0xe6d8ad,[],{plainRoof:true,sinBajante:true}),
      casa(13.691,'azulPotosi',26.587,'cal',[],{plainRoof:true,fondo:14.173}),
      casa(6.887,'graficarsPotosi',4.883,'arena',[],{roof:'zinc'}),
      casa(7.358,'patioMutual',4.496,'arena',[],{customBlock:true,customRoof:true,muroHasta:0}),
      casa(9.124,'mutualPotosi',14.46,'arena',[],{customBlock:true,customRoof:true,muroHasta:3.696,alturaPlaca:3.166}),
    ],{aparcar:[8.618,14.641,28.316],postes:[3.319,37.892,58.546],semaforo:'fin',rojo:true})),
]
