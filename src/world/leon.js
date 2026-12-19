import {cuadra,acera,predio as casa,puerta,local,porton,cortina} from './predios'
const calle='LEÓN',pag='PAGADOR'
const chapa=(c=0x964439)=>porton(c)
const repuestos=(texto,tinta)=>local(texto,'repuestos',tinta)

export const leon=[
  // Entre las dos bocacalles sólo se distinguen desde las esquinas
  // el perfil del alero, la galería y algunos vanos de los paños bajos.
  ...cuadra(calle,'6 DE OCTUBRE','POTOSÍ',
    acera(-443.67,486.11,[
      casa(12.56,'tiendaLeonNorte',10.65,0xdca967,[],{plainRoof:true}),
      casa(10.18,'casaFajasLeon',10.283,0xd8ad71,[],{plainRoof:true,roof:'tile'}),
      casa(11.02,'galeriaLeon',7.41,0xd4a66d,[],{roof:'zinc',plainRoof:true}),
      casa(7.681,'viviendaPotosi',6.123,0xac9881,[],{marco:0x745337,roof:'tile',plainRoof:true,altoBase:1.106,
        vanos:[[.19,1.542,'madera',3.212],[.598,2.691,'cochera',3.34,0x685346]],altos:[[.594,1.234,.822,4.83]]}),
      casa(11.043,'portal',5.481,0xc49b72,[puerta(),puerta('porton'),puerta()],{roof:'zinc',ejes:3,marco:0x89613d}),
      casa(6.725,'mirador',8.421,0xb59a7d,[puerta('malla'),cortina(0x614338)],{ejes:1,marco:0x6e4f36}),
      casa(9.526,'viviendaPotosi',5.34,0xc6aa84,[],{marco:0x81593b,roof:'zinc',vanos:[[.182,1.296,'reja',1.647],[.433,1.282,'madera',2.643],[.754,2.427,'porton',2.71,0x654434]]}),
      casa(17.436,'aleroHundido',4.826,0xc19867,[],{customBlock:true,muroHasta:0}),
      casa(10.25,'almacenLeonPotosi',6.975,0xdcdcd3,[],{plainRoof:true,alturaPlaca:3.421}),
    ],{aparcar:[6.87,12.46,18.32,24.27,30.55,36.44,47.58,54.67],postes:[.95,32.16,55.1],paso:.124}),
    acera(-543.55,501.79,[
      casa(13.261,'popularLeon',17.737,'ladrillo',[cortina(0xb8aba3),puerta('malla'),cortina(0x88776e),puerta('porton')],{plainRoof:true,ladrilloVisto:true}),
      casa(7.864,'oficinas',12.4,'marfil',[puerta(),puerta('malla'),chapa(0x77624a)],{marco:0xa8794a,azulejos:true}),
      casa(12.489,'cinta',8.314,'cal',[chapa(0xceccc2),puerta('malla'),cortina(0xb5ac96)],{marco:0x764331,zocalo:0x95887b,ejes:3}),
      casa(13.468,'viviendaPotosi',4.383,'arena',[],{marco:0x775c47,roof:'tile',vanos:[[.144,2.373,'porton',2.981,0x7c4941],[.419,1.105,'reja'],[.611,1.214,'madera',2.878],[.85,1.273,'reja']]}),
      casa(8.896,'vecindad',7.516,0xaf8b79,[puerta('malla'),cortina(0x996743),puerta()],{ejes:3,marco:0x493f32}),
      casa(10.146,'ladrillo',10.432,'ladrillo',[chapa(0x864235),puerta('malla'),puerta()]),
      casa(11.465,'enrejadaLeon',5.919,0xd8c6ab,[],{plainRoof:true,roof:'zinc'}),
      casa(16.42,'playZoneLeon',19.205,'ladrillo',[],{plainRoof:true,ladrilloVisto:true,fondo:14.32,alturaPlaca:4.109}),
    ],{aparcar:[64.56],postes:[1.8,36.63,66.12,86.26]})),
  ...cuadra(calle,'LA PAZ','6 DE OCTUBRE',
    acera(-558.02,492.33,[
      casa(6.88,'portal',4.427,'maiz',[puerta(),puerta()],{marco:0x864138,zocalo:0xb44932,ejes:2}),
      casa(6.097,'cinta',8.126,'cal',[puerta(),chapa(0x804e39)],{marco:0xb0906b,ejes:2}),
      casa(14.773,'viviendaPotosi',7.211,0xd58a69,[],{altos:[[.114,1.403],[.35,1.36],[.612,1.432],[.864,1.11]],
        vanos:[[.212,1.29,'madera',2.925],[.513,2.46,'porton',2.71,0x813c34],[.795,1.345,'reja']],roof:'zinc',zocalo:0x98644c,marco:0x734832}),
      casa(16.285,'enrejadaLeon',7.053,0xccc1ad,[],{plainRoof:true,roof:'zinc'}),
      casa(5.47,'enrejadaLeon',5.23,0xb3a796,[],{plainRoof:true}),
      casa(6.139,'enrejadaLeon',5.23,0xe0dfd7,[],{zocalo:0xd49239,plainRoof:true}),
    ],{sinInicio:true,postes:[4.51,31.44],aparcar:[],semaforo:'fin',rojo:true,frenteCruce:true}),
    acera(-616.2,509.49,[
      casa(12.845,'ladrillo',8.37,'ladrillo',[puerta(),chapa(0x60554d),puerta('malla')]),
      casa(9.11,'listones',10.98,0xddccc1,[cortina(),puerta('malla'),cortina(0x8c7664)],{marco:0x6d4937,alero:0xd89554}),
      casa(10.271,'casona',8.514,0xd7b484,[puerta(),chapa(0x6c4831),puerta('porton')],{marco:0x774837,ejes:3,roof:'zinc'}),
      casa(7.239,'cinta',10.924,'marfil',[puerta('porton'),puerta(),cortina()],{ejes:2,marco:0x744a37}),
      casa(14.147,'ciemLeon',17.419,0xb9795e,[puerta('porton'),cortina(0x85ad4f),puerta('malla'),cortina(0xbd2627)],{plainRoof:true,ladrilloVisto:true}),
    ],{sinInicio:true,aparcar:[6.24,13.67,21.29,28.55,36.39,42.96],postes:[7.53,35.662]})),
  ...cuadra(calle,'POTOSÍ',pag,
    acera(-363.34,493.13,[
      casa(16.47,'piedraLeonPotosi',7.062,0xc4b29f,[],{plainRoof:true,alturaPlaca:3.421}),
      casa(15.5,'ladrillo',10.12,'ladrillo',[chapa(),puerta()]),
      casa(11.5,'taller',4.58,'crema',[puerta(),cortina(0xae4c3a)]),
      casa(12.9,'cinta',7.59,'marfil',[puerta(),repuestos('AUTOPARTES','rojo'),puerta('porton')]),
      casa(12.4,'cimar',7.82,'arena',[],{plainRoof:true}),
    ],{aparcar:[16.6,31.9,37.7,44.2,50.4,56.9],postes:[17,48]}),
    acera(-434.57,496.93,[
      casa(8.126,'granitoLeon',4.654,0xbeae95,[],{plainRoof:true,alturaPlaca:3.109}),
      casa(6.756,'tapial',4.913,0x456da5,[chapa(0x38547c),puerta()],{zocalo:0x495374}),
      casa(11.1,'adobe',4.24,'taupe',[chapa(),puerta()]),
      casa(9.7,'cinta',7.52,'agua',[puerta(),cortina()]),
      casa(16.2,'listones',7.62,'perla',[cortina(0x56575a),puerta('porton'),repuestos('REPUESTOS','vino')]),
      casa(17.4,'verdeLeon',7.68,0x447349,[repuestos('','gris'),puerta(),chapa(0x8d3836),puerta('malla')],{marco:0xf0efe2,zocalo:0x8b8674,azulejos:true}),
    ],{aparcar:[],postes:[9.23,38.92]})),
  ...cuadra(calle,pag,'VELASCO GALVARRO',
    acera(-261.61,509.3,[
      casa(26.8,'mollo',7.68,'teja',[],{plainRoof:true}),
      casa(13.3,'galpon',4.12,'cal',[chapa(0x7c4135),puerta()]),
      casa(15.2,'ladrillo',10.68,'ladrillo',[puerta(),chapa(0x516954)]),
      casa(12.8,'cinta',7.67,'perla',[chapa(),puerta('malla')]),
      casa(12.1,'adobe',4.54,'arena',[puerta(),puerta('malla')]),
      casa(10.1,'tapiaOblitas',4.17,'tierra',[],{roof:'zinc'}),
    ],{aparcar:[10.3,18.4,29.7,56.4,62.2,73.3],paso:1.2,postes:[1.05,37.5,78.9]}),
    acera(-355.18,504.88,[
      casa(16.2,'casaRodriguez',4.33,'perla',[],{roof:'zinc'}),
      casa(17.3,'vecindad',7.48,'perla',[puerta(),chapa(),puerta()]),
      casa(11.8,'galpon',4.41,'ladrillo',[chapa(),puerta('malla')]),
      casa(12.9,'oficinas',12.53,'humo',[puerta(),repuestos('','azul'),chapa(0x33665e)]),
      casa(11.7,'tapial',4.38,'humo',[chapa(0x386997),chapa(0x377757)]),
      casa(10.2,'adobe',4.76,'gris',[puerta(),puerta('malla')]),
      casa(12.3,'vecindad',7.71,'cal',[puerta(),local('','abarrotes','rojo',{toldo:'liso'})],{zocalo:0xb53f36}),
    ],{aparcar:[15.4,37.4,70.6,82.3],postes:[11.47,53,84.3]})),
]
