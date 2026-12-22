import { acera, cuadra, predio } from './predios'

// Camacho, Petot y Linares entre Bolívar y Sucre, según las panorámicas de
// Street View de agosto de 2015 (fuentes-centro.md).
// Los predios van de norte a sur. Cada uno guarda en `s` las abscisas de
// su alzado, en metros desde Bolívar: [borde izquierdo, borde derecho]
// mirando desde la calle, así que en la vereda oeste s baja de izquierda a
// derecha. Los vanos se anotan con esas mismas abscisas y cotas en metros
// (formato en piezasTransversalesSucre.js).
// Petot y Linares están medidas en alzados ortorrectificados; Camacho solo
// tiene vistas oblicuas y sus cotas son estimadas (±2 m a lo largo).
const casa=(s0,s1,estilo,alto,color,extras={})=>predio(Math.abs(s1-s0),estilo,alto,color,[],
  {nivelar:true,sinBajante:true,plainRoof:true,customRoof:!!extras.techos,s:[s0,s1],...extras})
const medida=(s0,s1,alto,color,extras)=>casa(s0,s1,'medidaTsu',alto,color,extras)
const propio={customBlock:true,customRoof:true,muroHasta:0,sinPlaca:true}
// Puntos de nivel compartidos con las fachadas a la Bolívar.
const esquinaPetotO=[-1347.48,1156.19], esquinaPetotE=[-1347,1164], ochavaLinares=[-1431.39,1131.91]

const blanco=0xf2efe8, guindo=0x74363a, gris=0x8e9090

// Vanos repetidos: misma ventana en varias abscisas y plantas.
const fila=(tipo,centros,b,y0,y1,o)=>centros.map(s=>[tipo,s-b/2,s+b/2,y0,y1,o])

const camachoEste=[
  // Casa crema de la esquina: parapeto con cornisas granate y cinco vanos.
  medida(0,18,5,0xe8dfc4,{
    zocalo:[.55,0x8a4a40],
    fajas:[[3.62,3.82,.16,0x9c6650],[4.84,5.04,.2,0x9c6650]],
    comun:{marco:0x5b4030,rec:0xf3eee0,banda:.2,reja:0x4a3a34,tela:'cortina'},
    vanos:[...fila('v',[2.7,6.2,9.5],1.25,.95,2.75),['p',12.4,13.7,.12,2.85,{col:0x6a4632,montante:.4}],...fila('v',[16.3],1.25,.95,2.75)],
    panos:[[8,11.2,.55,.95,0xcfbf9c,'cemento']],
  }),
  // Tres plantas en obra, de una sola ventana por piso.
  medida(18,21.8,8,0xa9a49a,{
    textura:['cemento',0xb5b0a6,3,3,0,8],
    fajas:[[2.7,2.92,.12,0x5f5a55],[5.35,5.57,.12,0x5f5a55]],
    medianeras:[['izq',4.9,0xb98873],['der',7.6,0xb98873]],
    comun:{marco:0x4a4540,tela:'cristal'},
    vanos:[['k',18.6,21.1,.12,2.4,{col:0x8b8880}],['v',19,20.8,3.7,4.9],['v',19,20.8,6.3,7.5]],
  }),
  // Bloque claro con machón blanco, pretil volado y toldo rojo.
  casa(21.8,31.1,'toldoRojoCamachoTsu',10,0xcfcac0,{
    medianeras:[['izq',8,0xb98873]],
    comun:{marco:0x3c3937,alf:0xe8e4da,tela:'cristal'},
    vanos:[['k',22.1,23.3,.12,2.4,{col:0x9a968c}],['l',24.7,27.6,.12,2.3,{tela:'abarrotes'}],['p',28.3,29.3,.12,2.3,{col:0x5a4236}],
      ...[3.9,6.75].flatMap(y=>fila('v',[24.7,27,29.6],1.45,y,y+1.35))],
  }),
  // Cuatro plantas de ladrillo enfoscado a medias.
  medida(31.1,36.1,12,0xb79f8d,{
    fajas:[2.8,5.75,8.7].map(y=>[y,y+.22,.14,0x9d968c]),
    medianeras:[['izq',10.2,0xb98873]],
    comun:{marco:0x4b433d,tela:'cortina'},
    vanos:[['k',31.5,33.9,.12,2.4,{col:0x7f8a90}],['p',34.4,35.4,.12,2.3,{col:0x5a4236}],
      ...[3.8,6.75,9.7].flatMap(y=>fila('v',[32.4,34.8],1.35,y,y+1.35))],
  }),
  casa(36.1,50.6,'curvosCamachoTsu',13,blanco,propio),
  // Casa beige de dos plantas, coronada por hiladas de ladrillo.
  medida(50.6,64.1,6.9,0xdccfb5,{
    zocalo:[.7,0x9c9080],
    fajas:[[3.25,3.4,.08,0xb9a98d],[6.45,6.92,.12,0xc08470]],
    medianeras:[['der',4.5,0xb98873]],
    comun:{marco:0x4a3d36,reja:0x3b3532,barras:'c',alf:0xb9a98d,tela:'cristal'},
    vanos:[['k',51,53.6,.12,2.6,{col:0x7d868c}],['p',54.5,55.6,.12,2.5,{col:0x5e4a3e,montante:.35}],['k',56.5,59.3,.12,2.6,{col:0x8c887e}],['k',60.4,63.3,.12,2.6,{col:0x6f7f8c}],
      ...fila('v',[52.6,55.7,58.4,61.6],1.3,4.15,5.75)],
  }),
  // Casa amarilla de la esquina con Sucre: dos faldones de teja, el del
  // sur blanqueado y más alto.
  medida(64.1,85.4,4.3,0xe0a44e,{
    zocalo:[.62,0x8a7462,'piedra'],
    panos:[[80.9,85.4,.62,.92,0x8a7462,'piedra']],
    fajas:[[3.72,3.92,.1,0xf1ede2]],
    techos:[{t:'teja',a1:16.8,y:3.95,alto:1.35,vuelo:.5,c:0xc9917f,canal:0x55302a,sofito:0xe9dfca,hastial:0xe0a44e},
      {t:'teja',a0:16.8,y:4.3,alto:1.7,vuelo:.5,c:0xe0d8cc,canal:0x55302a,sofito:0xe9dfca,hastial:0xe0a44e}],
    bajantes:[[64.5,0x55302a,0,3.9],[80.8,0x55302a,0,4.2]],
    comun:{marco:0x4a2a26,rec:0xf1ede2,banda:.24,cornisa:true,reja:0x4a2a26,tela:'cortina'},
    vanos:[['p',65.6,66.8,.12,2.6,{col:0x5a302a,montante:.4}],['v',69.9,70.9,1,2.6],['p',73.7,74.9,.12,2.6,{col:0x5a302a,montante:.4}],
      ['p',77.9,79.1,.12,2.6,{col:0x5a302a,montante:.4}],['v',82.2,83.6,1.95,3.05,{barras:'h',cornisa:false}]],
  }),
]

const camachoOeste=[
  // Casona crema de la esquina con Bolívar, coronada en terracota.
  medida(19,0,6,0xeee7d3,{
    zocalo:[.8,0xa49a88],
    fajas:[[4.76,4.96,.18,0x8f5a43],[5.86,6.06,.24,0x8f5a43]],
    bajantes:[[8.7,0xa7a9a6,0,4.8],[13.6,0xa7a9a6,0,4.8]],
    comun:{marco:0x5a3a2c,reja:0x4a332a,alf:0xd7c9a9,tela:'cortina',travesano:[.24]},
    vanos:[['v',1.6,3.1,1.3,3.45,{alf:0xcfc2a6}],...fila('v',[6.4,10.95,16.3],1.25,1.2,3.57)],
  }),
  // Casa granate con cortinas metálicas.
  medida(30,19,5.4,0x8c4246,{
    panos:[[19.1,29.9,0,3,0xb4aea2,'cemento']],
    fajas:[[3,3.16,.1,0x6e3236],[5.2,5.42,.12,0x6e3236]],
    comun:{marco:0x4a2c2a,tela:'cortina'},
    vanos:[...[[19.6,22.4],[23.2,26],[26.8,29.4]].map(([a,b],i)=>['k',a,b,.12,2.7,{col:[0x9d9c98,0x8b8c8a,0xa9a59b][i]}]),
      ...fila('v',[21,24.6,28.1],1.2,3.65,4.8)],
  }),
  // Casa ocre con un taller abierto y toldo de dos colores.
  medida(38,30,4.8,0xc9a368,{
    zocalo:[.7,0x94806a],
    fajas:[[4.6,4.82,.12,0x9b7a4c]],
    comun:{marco:0x5a4232,reja:0x3d3532,tela:'cristal'},
    vanos:[['l',30.6,33.6,.05,2.7,{tela:'repuestos',vidrio:0x5d5852}],['p',34.3,35.3,.12,2.4,{col:0x5a3f30}],['v',36,37.3,1.15,2.5]],
    toldo:[30.4,33.9,0xb7352f,0x2f7a4d],
  }),
  casa(45,38,'cementoCamachoTsu',11,0xa9a196,propio),
  // Casa crema de una planta alta, vanos con marco blanco.
  medida(55,45,5.3,0xe6d9b9,{
    zocalo:[.65,0x9f9482],
    fajas:[[4.35,4.5,.12,0xf1ece0],[5.1,5.32,.18,0xd2c19b]],
    comun:{marco:0x5b4334,rec:0xf4f1e8,banda:.18,cornisa:true,reja:0x4a3b33,tela:'cortina'},
    vanos:[...fila('v',[46.9,53.1],1.15,1.1,3.3),['p',49.3,50.7,.12,3.3,{col:0x5f3f2e,montante:.55}]],
  }),
  // Casa amarillenta con remiendos de cemento y puertas gris azulado.
  medida(66,55,6.2,0xd9c08c,{
    zocalo:[.5,0x9a8f7d],
    panos:[[56.1,59,2.7,4.4,0xb0aaa0,'cemento'],[61.8,65.2,.5,1.5,0xaaa499,'cemento'],[62.8,64.3,4.4,5.7,0xb7afa1,'cemento']],
    fajas:[[5.98,6.22,.12,0xb39c6e]],
    comun:{marco:0x54606a,tela:'cristal'},
    vanos:[...fila('p',[57,60.4,63.9],1.15,.12,2.3,{col:0x6c7d8a,est:'nervio'}),...fila('v',[58.7,62.3],1.1,3.9,5.1)],
  }),
  // Casa vieja de adobe: teja oscurecida, cal arriba y rojo abajo.
  medida(77,66,3.4,0xe3d8c6,{
    panos:[[66,77,0,1.35,0xa5574a],[70.2,72.1,1.35,2.2,0xb79a7c,'estuco']],
    fajas:[[1.33,1.39,.03,0x7e3f37]],
    techos:[{t:'teja',y:3.4,alto:1.6,vuelo:.55,c:0xa4674f,sofito:0x5d4636,hastial:0xb39a80,cumbrera:.5}],
    comun:{marco:0x5b4334,reja:0x3f3733,tela:'cortina'},
    vanos:[['p',67.7,68.8,.12,2.35,{col:0x614231}],['v',72.6,73.7,1.1,2.35],['v',75.2,76.4,1.1,2.35]],
  }),
  // Casa verde de la esquina con Sucre: baldosa gris entre dos franjas.
  medida(85.7,77,5.5,0x8aa886,{
    zocalo:[1.1,0x78a294],
    panos:[[77,85.7,1.1,2.9,0xb9b7a8,'baldosa']],
    fajas:[[2.88,2.96,.04,0xeef0e8],[4.94,5.04,.05,0xeef0e8],[5.3,5.52,.16,0x8da588]],
    cuerpos:[78.6,80.3,82,83.7].map(s=>[s-.05,s+.05,2.96,4.95,.03,0xe9ede2]),
    bajantes:[[77.8,0x7f9c7c,0,5.3]],
    comun:{marco:0x6a3a32,reja:0xa23a30,barras:'v',alf:0xd9d9d0,tela:'cortina'},
    vanos:[['v',78.3,79.3,1.4,2.85],['p',80.9,82,.12,2.6,{col:0x7a4034,filas:5}],['v',83,85.1,1.4,2.85]],
  }),
]

const petotOeste=[
  // Pilastras azul pizarra; el segundo paño queda a ras, con visera.
  casa(18.45,2.55,'azulPetotTsu',7.6,0xe0dbcf,{nivelar:esquinaPetotO,
    ejes:[0,2.05,5.95,9.85,12.35,15.9],rehundidos:[1],
    vanos:[['v',1.42,1.45,1.5],['b',4.25,2.6,2.6],['v',7.57,1.75,1.5],['v',10.22,.95,1.5],['v',12,.9,1.5],['b',13.85,1.3,2.55]]}),
  casa(21.65,18.45,'azulPetotTsu',10.2,0xe0dbcf,{
    ejes:[0,3.2],vanos:[['b',.9,1.2,2.7],['v',2.5,1.2,1.45]]}),
  casa(25,21.65,'vidrioPetotTsu',15.2,0xa8604a,propio),
  // Casa rosada de dos portones blancos, perfilada en rojo.
  medida(32.6,25,6.15,0xd3bba6,{
    zocalo:[.28,0x9a9186],
    panos:[[28.15,29.05,.28,2.7,0xb3aca1,'cemento']],
    fajas:[[3.28,3.42,.07,0xb5543f],[5.98,6.18,.14,0xa8452f]],
    bajantes:[[32.45,0xa8452f,0,6.05]],
    comun:{marco:0xefece4,rec:0xb5543f,banda:.09,alf:0xb5543f,tela:'cortina'},
    vanos:[['p',25.35,28,.1,2.85,{col:0xeeebe3,montante:.35,hojas:4}],['p',29.4,31.3,.12,3.05,{col:0xeeebe3,montante:.4,hojas:3}],
      ['v',25.9,27.9,4.25,5.4,{hojas:3}],['v',29.9,31.5,4.25,5.4]],
  }),
  casa(35.15,32.6,'pasajePetotTsu',5.4,0xd8cfbf,propio),
  casa(46.15,35.15,'informaticaPetotTsu',6,0xc3c3bc,{
    zocalo:[1.2,0x9b9c97],zocaloFilo:0xd8522e,
    panos:[[35.25,37,1.9,4,0xe0552c],[39,40.55,2.4,3.9,0xe0552c],[41.9,43.3,1.8,3.85,0xe0552c],[45,46.1,1.8,3.85,0xe0552c]],
    fajas:[[1.35,1.62,.02,0xe9e8e1],[4.4,4.52,.05,0xcf4a30],[5.86,6.06,.12,0xb8412f]],
    comun:{marco:0x3d3a38,rec:0xeceae2,banda:.12,reja:0x3a3634,barras:'c',tela:'cristal'},
    vanos:[['v',36.9,38.2,1.7,2.9],['v',43.6,44.9,1.7,2.8],['p',40.7,41.8,.15,2.75,{col:0x5f3a2a,filas:4}]],
  }),
  casa(52.05,46.15,'portonTejaPetotTsu',3.95,0x7e8271,propio),
  // Casa gris de portón metálico, con la pintada «Mi princesa».
  medida(59,52.05,6.7,0xb9b7af,{
    textura:['cemento',0xc4c2ba,3.4,3.3,0,6.7],
    zocalo:[1.3,0x9a9a94,'cemento'],
    fajas:[[5.2,5.36,.1,0xa9a79f],[6.5,6.72,.12,0xa3a19a]],
    comun:{marco:0x5b534c,tela:'cristal'},
    vanos:[['p',55.9,58,.2,3.35,{col:gris,est:'nervio',hojas:2}]],
    textos:[[53.8,2.35,'Anarquia',0x2c2c34,.3,.06],[54.2,1.6,'MI PRINCESA',0x2c2c34,.2],[52.7,1.6,'POR ESO',0x5f6a78,.15]],
    cuerpos:[52.4,52.9,53.4,53.9,54.4,54.9,55.4].map(s=>[s-.03,s+.03,.05,1.28,.045,0x7f7f7b]),
  }),
  // Casa verde pálida, con el muro alto lavado por la lluvia.
  medida(64,59,6.2,0xc9c7be,{
    zocalo:[1.2,0x8d7867],
    panos:[[59,64,1.2,3.15,0xb9cba8],[60.4,62.6,4,6,0xb6b2a8,'cemento'],[63,64,3.4,5.2,0xbab6ab,'cemento']],
    fajas:[[3.12,3.2,.04,0xa8b898],[6.02,6.22,.1,0xaaa69c]],
    comun:{marco:0x5a3a34,tela:'cortina'},
    vanos:[['p',59.15,60.1,.15,2.5,{col:0x3b302c}],['v',60.7,62.3,1.4,2.7,{rec:0xa8443a,banda:.1,reja:0x4a3b38,barras:'c'}]],
  }),
  // Tienda blanca de bandas rojas y toldo del mismo color.
  medida(71.3,64,5.4,0xc4c1b8,{
    panos:[[64,71.3,0,3.4,blanco],[64,71.3,.05,.7,0xc22d2f],[64,71.3,1,1.3,0xc22d2f],[65.45,66.2,2.25,2.7,0xc22d2f]],
    fajas:[[5.2,5.42,.1,0xa5a197]],
    comun:{marco:0x57504a,tela:'cristal'},
    vanos:[['k',64.05,65.15,.1,2.45,{col:0x9aa0a2}],['l',66.3,67.5,.1,2.45,{tela:'abarrotes'}],['v',68.3,70.1,1.7,2.7,{reja:0x4c4844,barras:'c'}]],
    toldo:[65.4,70.6,0xc4262c,0xc4262c],
  }),
  // Casona «Cacao» de la esquina: dos plantas, cuatro ventanas altas.
  medida(87.3,71.3,9.4,0xd6cbbb,{
    zocalo:[2.05,0x9a8a74],
    panos:[[71.3,87.3,2.05,4.25,0xe4ddd0],[74,76,5.9,7.6,0xbfb09e,'cemento'],[82.2,83.7,4.7,6.4,0xbdae9b,'cemento'],[78,79.4,.1,1.5,0x85755f]],
    fajas:[[4.2,4.42,.14,0xb7a893],[8.85,9.05,.22,0xb9ab97],[9.05,9.42,.12,0xc6b8a5]],
    comun:{marco:0x6f7268,tela:'cortina',alf:0xb9a48c},
    vanos:[...fila('v',[72.9,76.7,80.9,84.7],1.1,5.7,7.8,{rec:0xd8cbb8,banda:.14}),
      ...fila('v',[76.9,80.6,84.6],1.2,2.1,3.8,{travesano:[.3]}),['p',72.4,73.7,.15,3.7,{col:0x5c4838,montante:.6}]],
    cuerpos:[72.9,76.7,80.9,84.7].map(s=>[s-.65,s+.65,5,5.58,.12,0xb98f72]),
    pintadas:[[82,84.6,.75,1.45,[null,0x4fa9a4,0x2f6f78],'dacb'],[75.6,77.3,.7,1.25,[null,0x6fb4aa,0x34606a],'ebc']],
  }),
]

const petotEste=[
  casa(.6,20.7,'torreRosaPetotTsu',15.6,0xc47e7c,{...propio,nivelar:esquinaPetotE}),
  // Casa blanca baja, de faldón rosado y canalón naranja.
  medida(20.7,30.85,4.05,0xeee6d8,{
    zocalo:[.3,0x55504b],
    fajas:[[3.6,3.9,.1,0xd9d8d2]],
    techos:[{t:'teja',y:4.05,alto:1.4,vuelo:.4,c:0xd99a86,canal:0xd9692e,sofito:0xe9e0d0,hastial:0xe6dccb}],
    comun:{marco:guindo,alf:0xd9692e,tela:'cortina'},
    textos:[[22.6,.85,'STRIKE',0x35604a,.26,.05]],
    vanos:[['c',20.9,21.45,1,2.65],['v',22,23.85,1.3,2.55],['p',25,25.95,.15,2.65,{col:guindo,est:'rombo'}],['c',26.5,27.05,1,2.65],
      ['p',27.5,28.35,.15,2.6,{col:0x2c2b2d,est:'nervio'}],['v',28.9,29.9,1.3,2.55],['c',30.1,30.6,1,2.65]],
  }),
  // Tapia blanca con portón de rombos; detrás, una casa a un agua.
  casa(30.85,40,'tapiaPetotTsu',3.8,0xf1ece2,propio),
  casa(40,56.2,'setoPetotTsu',3.3,0xd8cfc0,propio),
  casa(56.2,66,'chaletCurvoPetotTsu',9.4,blanco,propio),
  // Tapias rosadas, con murales, hasta la esquina de Sucre.
  casa(66,70.3,'tapiaRosaPetotTsu',3.3,0xd9a79a,{...propio,
    vanos:[['p',66.3,68.4,.12,2.55,{col:0x7a3b3c,est:'nervio'}]]}),
  casa(70.3,76.3,'tapiaRosaPetotTsu',4.2,0xd9a294,{...propio,teja:true,
    pintadas:[[70.7,75.9,.6,2.9,[0x5c86b4,0xdfe7ea,0x24406e],'cabde']]}),
  casa(76.3,88.2,'tapiaRosaPetotTsu',4.2,0xd9a294,{...propio,teja:true,repisa:true,kiosko:85,
    vanos:[['p',76.5,78.8,.12,2.7,{col:0x6e4330,est:'nervio'}]],
    pintadas:[[79.1,82.7,.6,2.9,[0x4a83bd,0xa9d8e8,0x1d3f6c],'caebdeca'],[83,87.6,.6,2.8,[0xd08447,0xf0dc92,0x7c3a28],'badce']]}),
]

const linaresEste=[
  casa(2.2,18.2,'chaletLinaresTsu',6.9,0xecdcbb,{...propio,nivelar:ochavaLinares}),
  // Casona blanca desgastada, de parapeto con el ladrillo al aire.
  medida(18.2,28.85,6.65,0xe6ddcd,{
    zocalo:[1.05,0x9c9484,'piedra'],
    panos:[[18.7,20.1,2.2,4.6,0xbdb5a7,'estuco'],[23.9,24.9,1.1,3.2,0xb9b0a1,'estuco'],
      ...[[18.3,18.75],[21.75,22.2],[24.5,25.1],[27.8,28.6]].map(([a,b])=>[a,b,5.35,6.5,0xc79a82,'estuco'])],
    fajas:[[5.05,5.25,.2,0xd9d2c5],[5.25,5.33,.12,0xb7afa1],[6.55,6.7,.14,0xb9b1a3]],
    cuerpos:[18.45,21.95,25.4,28.6].map(s=>[s-.2,s+.2,5.25,6.65,.1,0xc6beb0]),
    comun:{marco:guindo,reja:0xe4e0d6,alf:0xc2baac,tela:'cortina'},
    vanos:[['v',20.2,21.2,1.4,3.7],['p',22.4,23.6,.2,3.65,{col:0x96342c,montante:.6,filas:4}],['v',25.1,25.95,1.1,3.7],['v',26.6,27.5,1.1,3.7]],
  }),
  medida(28.85,36.4,4.9,0xa69a80,{
    zocalo:[1.1,0xa8957c,'laja'],zocaloFilo:0x9a6250,
    fajas:[[4.7,4.92,.12,0x8d8168]],
    comun:{marco:0x6b4a38,reja:blanco,barras:'h',tela:'cortina'},
    vanos:[['p',29.1,30.1,.15,3.4,{col:0x6a4330,montante:.55}],['v',32,33.1,1.2,2.9],['v',33.6,34.6,1.2,2.9]],
  }),
  casa(36.4,46.9,'jardinBlancoTsu',3.4,0xf1ede2,propio),
  // Casa naranja, nº 1655, con cubierta de calamina.
  medida(46.9,61.75,3.55,0xdb9862,{
    zocalo:[.7,0xa8957c,'laja'],
    techos:[{t:'zinc',y:3.55,alto:1.05,vuelo:.45,c:0xc3c9ca,canal:0xd9d8d2,sofito:0x8a5e40,hastial:0xdb9862}],
    comun:{marco:0x6a3e2a,rec:0xf1ede6,banda:.16,reja:blanco,barras:'h',tela:'cortina'},
    vanos:[['p',47.3,49.9,.15,2.8,{col:0x86654c,hojas:4,filas:5}],['p',50.3,51.5,.15,2.75,{col:0x7b573f,filas:5,hojas:2,montante:.35}],['v',53.3,55,1.5,2.75],['v',58.2,60,1.5,2.75]],
    panos:[[51.75,52.15,2.86,3.04,0xeceae4]],
    textos:[[51.95,2.95,'1655',0x2d2d2d,.12]],
  }),
  // Casona gris de la esquina con Sucre, de cornisa parda.
  medida(61.75,87.4,6.6,0xccc1b2,{
    textura:['estuco',0xd3c7b5,3,3.2,0,3.3],
    zocalo:[.95,0xa8957c,'laja'],
    fajas:[[3.26,3.36,.04,0xa49c90],[5.3,5.7,.24,0x9c6d50],[6.42,6.62,.14,0x9c6d50]],
    comun:{marco:0x8f3b2f,reja:blanco,barras:'h',tela:'cortina',alf:0xa39a8c},
    vanos:[['v',63.95,65.1,1.2,3.35],['p',66.7,67.95,.15,3.3,{col:0x8f3329,montante:.6}],['v',70,71.1,1.2,3.35],['v',74.85,75.9,1.2,3.35],
      ['v',78.3,79.7,1.2,3.35],['v',84.6,86,1.2,3.35]],
  }),
]

export const transversalesSucre=[
  ...cuadra('CAMACHO','BOLÍVAR','SUCRE',
    acera(-1276.94,1268.97,camachoEste,{aparcar:[6,12,18.5,25,33,41,47,59,66,73],postes:[2.4,44]}),
    acera(-1257.86,1185.47,camachoOeste,{aparcar:[]}),
  ),
  ...cuadra('PETOT','BOLÍVAR','SUCRE',
    acera(-1347.48,1156.19,petotOeste,{aparcar:[12,27,47,61,75],postes:[1.8,55.5],
      arboles:[4.6,16.6,24.4,28.6,37.9,41.3,59.3,69.7,74.2,81.7],poda:true}),
    acera(-1367.42,1242.25,petotEste,{aparcar:[33],postes:[3,53.3],
      arboles:[24,29,40.6,49,67.2,72.2,80.6],poda:true,sombrillas:[13,18.5]}),
  ),
  ...cuadra('LINARES','BOLÍVAR','SUCRE',
    acera(-1432.91,1133.26,[casa(0,2.03,'ochavaLinaresTsu',3,0xecdcbb,{...propio,nivelar:ochavaLinares})],{sinEje:true,aparcar:[]}),
    acera(-1458.8,1215.21,linaresEste,{aparcar:[],postes:[19.5,45.1,63.6,85],arboles:[15.9,23.5,31.5,51.2,59.3,77]}),
  ),
]
