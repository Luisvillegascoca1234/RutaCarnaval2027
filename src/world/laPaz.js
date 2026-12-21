import { cuadra, acera, predio as casa } from './predios'

const liso={plainRoof:true,sinBajante:true}
const zinc={...liso,roof:'zinc'}
const lateral={...liso,laPaz:true,sinPlaca:true}
const parque={paseo:true,postes:[],aparcar:[]}
export const laPaz=[
  // Calle de las Artes. Los trajes se exhiben junto al zócalo, sin
  // ocupar la franja exterior de la acera ni tapar los dos accesos.
  ...cuadra('LA PAZ','AROMA','RODRÍGUEZ',
    acera(-686.97,373.61,[
      casa(15.31,'muroVerdeAroma',4.632,0x7eb191,[],{...zinc,ocupacion:[[.342,.485,.546]]}),
      casa(13.91,'rojoBordadores',7.109,0xb5635c,[],liso),
      casa(13.47,'universoIllimani',7.883,0xe7cf9d,[],{...liso,ocupacion:[[.042,.206,.752],[.563,.622,.761]]}),
      casa(5.634,'arteNativo',4.215,0xc9b195,[],{...liso,customRoof:true}),
      casa(6.657,'patioRejaRoja',6.759,0xababa4,[],{...liso,retiro:1.138,ocupacion:[[.588,.861,.177]]}),
      casa(15.804,'altosCantera',7.286,0xc8b399,[],{plainRoof:true}),
      casa(13.557,'intiRaymi',6.592,0xf2eee5,[],zinc),
      casa(6.486,'licoreriaRodriguez',10.65,0xe0c7aa,[],lateral),
    ],{postes:[20.63,54.33,88.41],aparcar:[]}),
    acera(-711.13,279.03,[
      casa(3.945,'ochavaCola',5.438,0xdbc9ab,[],zinc),
      casa(4.791,'karem',6.582,0xead9bd,[],zinc),
      casa(8.974,'tallerMiradores',13.087,0xc7c2ba,[],{...liso,ocupacion:[[.884,.984,.778]]}),
      casa(5.312,'tallerCurvo',12.524,0xe8dece,[],liso),
      casa(7.945,'bordadosSocavon',6.898,0xcf9c63,[],zinc),
      casa(6.093,'yola',4.531,0xb4cfce,[],zinc),
      casa(11.796,'revoqueBordados',5.491,0xb8a387,[],{...liso,roof:'tile'}),
      casa(11.857,'milenium',7.055,0xd6a570,[],zinc),
      casa(11.037,'saludGremial',10.124,0x67bda9,[],{...liso,retiro:.998,ocupacion:[[.295,.612,1.115]]}),
      casa(2.702,'viviendaPotosi',3.414,0x8d9695,[],{...liso,fondo:1.414,marco:0x66615c,vanos:[[.498,2.467,'metal',3.134,0x999ca2]]}),
      casa(12.558,'federacionOruro',8.584,0xe3c7aa,[],{...liso,sinPlaca:true}),
    ],{postes:[12.76,43.69,85.17],aparcar:[20.09,61.76]})),

  ...cuadra('LA PAZ','RODRÍGUEZ','LEÓN',
    acera(-673.8,505.23,[
      casa(15.25,'curvaTerracota',4.85,0xcf826d,[],lateral),
      casa(8.392,'viviendaPotosi',4.566,0xc9ccc1,[],{...liso,pieza:'ladrillo',altoBase:4.271,marco:0x928579,zocalo:0xd5d4c3,
        vanos:[[.257,1.351,'madera',2.844,0xe3cab0],[.798,2.887,'porton',3.56,0xb58c83]]}),
      casa(8.99,'blancaBodega',7.174,0xcb9068,[],liso),
      casa(4.624,'viviendaPotosi',3.39,0x999994,[],{...liso,fondo:.796,marco:0x8e8a83,vanos:[
        [.36,2.987,'metal',3.102,0x9da7a3],[.835,1.198,'metal',2.917,0x939e9a]]}),
      casa(4.324,'viviendaPotosi',3.287,0xac9b84,[],{...liso,fondo:.81,marco:0x645045,vanos:[[.492,3.787,'cochera',2.741,0x824840]]}),
      casa(6.89,'obraLaPaz',13.182,'ladrillo',[],{customBlock:true,muroHasta:0,plainRoof:true}),
      casa(3.667,'arcoCochera',6.627,0xf3efe6,[],zinc),
      casa(14.364,'bordadosRios',10.751,0xd0c1a7,[],zinc),
      casa(3.136,'revoqueGastado',4.41,0xede2d2,[],{...liso,customRoof:true,cumbrera:2.65,vanos:[[.496,2.113,'madera',2.836,0x1b614a]]}),
      casa(10.714,'galeriaDeTaller',6.312,0xe7d6c4,[],zinc),
      casa(10.737,'revoqueGastado',4.334,0xb3a692,[],{...liso,customRoof:true,pinta:[.301,.465],contador:.29,
        vanos:[[.168,1.199,'tabla',2.741],[.567,1.173,'tabla',2.637],[.883,1.256,'madera',2.616]]}),
      casa(4.81,'revoqueGastado',3.438,0xcebba1,[],{...liso,customRoof:true,metal:1,flecha:.53,cumbrera:2.63,
        contador:.384,pinta:[.648,.897],vanos:[[.179,.993,'madera',2.107],[.56,1.177,'madera',2.11]]}),
      casa(9.73,'revoqueGastado',4.661,0xc7b69f,[],{...liso,customRoof:true,teja:0xa87b64,grieta:.673,
        vanos:[[.162,1.393,'reja',1.16],[.451,1.219,'tabla',2.948,0x659381],[.875,1.068,'tabla',2.344,0x457956]]}),
      casa(10.118,'grisLeon',9.982,0xc8c3b3,[],{...liso,sinPlaca:true}),
    ],{postes:[39.51,80.79,105.84],aparcar:[52.19,69.79,97.81]}),
    acera(-700.33,387.19,[
      casa(10.076,'portadaVerdeRodriguez',5.374,0xe4dac3,[],{...zinc,sinPlaca:true}),
      casa(10.824,'revoqueGastado',6.786,0xbcae96,[],{...zinc,contador:.71,cinta:4.147,grieta:.61,
        vanos:[[.133,1.251,'tabla',2.829],[.428,2.183,'madera',2.593,0x9f835f],[.856,1.281,'madera',2.821,0x284c3b]],
        altos:[[.221,1.259,1.189],[.782,1.098,1.174]]}),
      casa(6.304,'paredHuari',3.581,0xbc9b74,[],{...liso,fondo:.829}),
      casa(9.819,'pacha',4.365,0x539888,[],{...liso,customRoof:true}),
      casa(7.217,'torreFarmacia',13.471,'ladrillo',[],{...liso,ladrilloVisto:true}),
      casa(9.596,'farmaciaRoja',4.744,0xbd3b35,[],liso),
      casa(9.457,'zocaloTurquesa',4.462,0x94d1bb,[],{...liso,roof:'tile'}),
      casa(5.542,'revoqueGastado',6.763,0xc7b596,[],{...zinc,cinta:3.659,grieta:.647,
        vanos:[[.331,1.859,'madera',2.77,0x743229]],altos:[[.489,2.462,1.112]]}),
      casa(11.948,'canteraLeon',5.268,0xb29770,[],{...liso,customRoof:true}),
      casa(6.294,'tallerEsmeralda',10.674,0x2e9685,[],liso),
      casa(6.487,'fortalezaLeon',9.819,0xe1af79,[],liso),
      casa(7.125,'tallerCobalto',7.939,0x21538f,[],liso),
      casa(4.065,'revoqueGastado',4.586,0xe3d4c4,[],{...zinc,vanos:[[.398,1.379,'reja',2.184]],grieta:.758}),
      casa(7.193,'ladrilloEnObra',10.014,'ladrillo',[],{...liso,marco:0xdbceb6,mirador:[.286,2.87],altos:[[.761,2.699,5]],
        vanos:[[.138,1.312,'madera',2.673],[.452,2.194,'porton',2.711,0x9baca2],[.795,2.37,'telas',2.944]],afiche:.913,ladrilloVisto:true}),
      casa(10.196,'cajaPetrolera',16.79,0xd0a16b,[],{...liso,sinPlaca:true}),
    ],{postes:[8.997,36.46,79.37,114.6],aparcar:[27.51,39.71,62.77,89.64]})),

  ...cuadra('LA PAZ','TUPIZA','1 DE NOVIEMBRE',
    acera(-650.28,637.45,[
      casa(7.783,'entelTupiza',3.138,0xc39173,[],{...liso,customRoof:true,sinPlaca:true}),
      casa(9.186,'fotocopiasTupiza',4.182,0xcfc5b5,[],liso),
      casa(12.849,'orlasLaPaz',9.825,'cal',[],liso),
      casa(13.473,'sillaresLaPaz',7.244,0xc3af8d,[],{...liso,roof:'zinc'}),
      casa(9.783,'esquinaSillar',5.248,0xb09a7c,[],{...liso,sinPlaca:true}),
    ],{postes:[16.93,50.56],aparcar:[]}),
    acera(-679.26,575.37,[
      casa(5.347,'curvaRancheria',9.811,0xe3d6c6,[],{...liso,sinPlaca:true}),
      casa(8.867,'comercialMaldonado',15.752,'ladrillo',[],{...liso,ladrilloVisto:true}),
      casa(6.479,'megaRico',7.839,0xd69282,[],liso),
      casa(6.098,'revoqueGastado',4.739,0xe4ceb1,[],{...zinc,alero:0x833f32,cinta:3.684,grieta:.75,pinta:[.838,.979],
        vanos:[[.325,2.739,'madera',2.864],[.693,1.147,'madera',2.786,0x675239]]}),
      casa(12.661,'lomeriaOruro',6.929,0xf0dfc2,[],zinc),
      casa(11.724,'lajaVerde',7.192,0xf2e2c7,[],zinc),
      casa(8.781,'miradorNoviembre',9.943,0xe1d8c4,[],{...zinc,sinPlaca:true}),
    ],{postes:[14.736,41.268,56.92],aparcar:[48.537,56.21]})),

  ...cuadra('LEÓN','SORIA GALVARRO','LA PAZ',acera(-727.42,530.01,[],parque)),
  ...cuadra('TUPIZA','SORIA GALVARRO','LA PAZ',acera(-684.71,563.8,[],parque)),
  ...cuadra('SORIA GALVARRO','LEÓN','TUPIZA',acera(-724.01,563.49,[],parque)),
  ...cuadra('LA PAZ','LEÓN','TUPIZA',acera(-685.83,525.94,[],parque)),
]
