import { acera, cuadra, predio } from './predios'

// Bolívar entre Camacho y Baptista (ruta del carnaval) y la acera oeste
// de Camacho entre Adolfo Mier y Bolívar. Los predios van de oeste a este
// en la Bolívar y de norte a sur en Camacho; en los estilos, a=0 es la
// izquierda mirando desde la calle (este en la acera sur). Fachadas de
// las panorámicas de agosto de 2015; fuentes en fuentes-centro.md.
const bol='BOLÍVAR', cam='CAMACHO', pet='PETOT', lin='LINARES', bap='BAPTISTA', mier='ADOLFO MIER'

// En el juego la calle sube 20 m de Camacho a Baptista. Cada predio se nivela a la
// cota de su frente; las casas que doblan la esquina comparten referencia
// con el predio de la transversal.
const casa=(ancho,estilo,alto,color,extras={})=>
  predio(ancho,estilo,alto,color,[],{nivelar:true,plainRoof:true,sinBajante:true,...extras})
const propio={customBlock:true,muroHasta:0,sinPlaca:true,sinBajante:true}
const suyo={customRoof:true}
// Cubierta de calamina a dos aguas a la vista desde la calle.
const chapa=(alto,fondo=8,c=0xb7bbb7)=>({customRoof:true,fondo,falda:[alto,fondo,c]})
// Casa de vanos medidos (ver vanosBolO).
const vanos=(ancho,alto,color,lista,extras={})=>casa(ancho,'vanosBolO',alto,color,{vanos:lista,...extras})
const bei=[-1263.5,1172.5], petotSE=[-1347,1164], petotSO=[-1347.48,1156.19], linares=[-1431.39,1131.91]
const petotNO=[-1350.4,1146], linaresNE=[-1427.2,1123.78]

const blanco=0xf2f0ea, granate=0x7a2a22, nogal=0x5b352e

export const bolivarOeste=[
  ...cuadra(bol,pet,cam,
    // Acera norte: torre crema y naranja de Petot, casa baja, casa de
    // franjas naranjas, Toyosa, tapia de Tigo, mirador terracota y el
    // Bolivian English Institute tras el jardín de Camacho.
    acera(-1254.2,1175.39,[
      casa(11.4,'esquinaPetotBolO',13.6,0xeddcb0,propio),
      vanos(5,3.35,0xf0eee8,[['w',2,.85,2.2,1.25,'visillo',4],['p',4.3,0,.95,1.85,0x5a2f28]],
        {...suyo,fondo:7,falda:[.9,7,0xb7bbb7],alero:[.35,granate],zoc:[.35,0xc9c2b4],marco:0x4a2c26,
          textos:[['El Kiwi',1.6,.55,.9,.2,0x3a3a40]]}),
      casa(4,'naranjaBlancaBolO',8.2,0xf4ecd6,{ala:true,fondo:9}),
      casa(6.8,'naranjaBlancaBolO',10.4,0xf4ecd6,{fondo:10}),
      casa(24,'toyosaBolO',8.2,blanco,propio),
      casa(14.1,'muroTigoBolO',3.9,0x2f4f9e,propio),
      casa(4.2,'galeriaVidrioBolO',5.75,0xb0603f,{fondo:9}),
      casa(9.6,'beiBolO',5.9,0xe9dcc0,{...propio,nivelar:bei}),
      casa(5.3,'jardinCamachoBolO',3,0x7b9148,{...propio,nivelar:bei}),
    ],{aparcar:[],arboles:[],postes:[17.4,51.6,75]}),
    // Acera sur: edificio curvo rosa y blanco de Petot, tapia y portón de
    // listones, casas bajas, ABOPANE, el edificio de ladrillo y la casona
    // de la buhardilla.
    acera(-1338.66,1159.77,[
      casa(13,'torreCurvaBolO',13.5,0xc47e7c,{...propio,nivelar:petotSE}),
      casa(2.2,'tapiaBolO',2.75,0xa9a79f,{...propio,tapia:[0x9c9a92,'piedra'],tono:0xc9c7c0,trasera:2.8}),
      casa(4.1,'tapiaBolO',2.7,0xa9a093,{...propio,tapia:[0xb5ab9b],hoja:[2.05,3.2,2.35,0xd9b45a,'listones'],pilar:0xa39b8c,trasera:3}),
      vanos(5.6,3.1,0xf1eee6,[['w',1.55,.9,1.4,1,'visillo',3],['p',4.65,0,1.2,1.75,0x6a2f2a]],
        {zoc:[.35,0x7a3a38],marco:0x5a3a30,fajas:[[3.05,.12,.12,0xb9b8a0]],textos:[['REINA',.45,1.8,.75,.2,0xc4506a]]}),
      casa(6.1,'franjaRojaBolO',5.3,blanco),
      vanos(5.9,5.25,0xf4f2ec,[['w',1.4,3.4,1.9,1.2,'visillo',4],['w',4.4,3.4,1.85,1.25,'visillo',4],
        ['r',1.35,.95,1.75,1.15,'cristal',3],['g',4.5,0,2.4,2,0xd8985a]],
        {...chapa(.8),marco:0xb07a3e,cuerpos:[[0,5.9,2.4,5.15,.4,0xf4f2ec]],fajas:[[5.2,.14,.62,0xd9dcda],[2.42,.12,.44,0xe2ded4]],
          verja:[0,5.9,1.5,0xf6f5f0,.42],pilares:[[.12,1.75],[1.9,1.75],[3.2,1.75],[5.78,1.75]]}),
      vanos(5.1,5.5,0xdfa183,[['w',.95,3.75,1.25,1.1,'cortina',2],['w',3.35,3.7,2,1.15,'cortina',4],
        ['w',1.8,.4,2.5,1.45,'afiches',3],['p',4.2,0,.95,1.95,0x9c2f2c]],
        {...chapa(.8),marco:0x7a4434,cuerpos:[[0,5.1,2.55,5.4,.42,0xe0a78a]],fajas:[[5.42,.18,.7,0xb9907c],[2.58,.12,.46,0xc98a70]],
          placas:[[2.55,1.25,5.1,2.5,0xc98468]],verja:[.05,5.05,1.35,0xa03c38,.44]}),
      casa(13.5,'abopaneBolO',4.75,0xa99c88,{fondo:8}),
      casa(13.1,'torreLadrilloBolO',24.7,0xb98a74,{ladrilloVisto:true,fondo:12}),
      casa(16.2,'casonaBuhardaBolO',6.4,0xf4f1e8,{fondo:9}),
    ],{aparcar:[20.5,27.2,34,40.8,55,61.8,68.6,75.4],postes:[1.8,34.9,65.2],arboles:[]}),
  ),

  ...cuadra(cam,mier,bol,
    // Camacho, acera oeste: costado de la Caja de Salud de la Banca
    // Privada, chalé de balcón de madera, jardín arbolado e instituto.
    acera(-1224.47,1093.05,[
      casa(18,'cajaCamachoBolO',8,0xf3f1ea,{...propio,nivelar:[-1234.5,1089.66]}),
      casa(13,'chaleCamachoBolO',5.5,0xc3bbab,propio),
      casa(31.34,'jardinCipresBolO',5.6,0xdcc59a,propio),
      casa(25.2,'beiCamachoBolO',5.9,0xe9dcc0,{...propio,nivelar:bei}),
    ],{aparcar:[21,27.8,36,42.8,49.6,57],postes:[19.2,48.5],arboles:[]}),
  ),

  ...cuadra(bol,lin,pet,
    // Acera norte, del pasaje a Petot. Los 13 m junto al pasaje no se ven
    // en ninguna panorámica: dos casas bajas estimadas por satélite.
    acera(-1345.36,1147.53,[
      // La casa genérica del pasaje llega hasta este frente: fondo mínimo.
      vanos(6.4,3.6,0xd9b0a4,[['g',1.9,0,2.6,2.25,0x6b4a3a],['p',4,0,.95,2.15,0x6b4632],['r',5.4,1,1.1,1.3]],
        {fondo:1.2,zoc:[.5,0x9a8f84],fajas:[[3.5,.16,.18,0xc79c90]]}),
      vanos(6.6,3.7,0xe6d6c0,[['r',1.4,1,1.2,1.4],['p',3.4,0,1.05,2.2,0x6b4632],['r',5.3,1,1.2,1.4]],
        {...suyo,fondo:7,falda:[1,7,0xb9beba],alero:[.4,0x7a5a45],zoc:[.7,0x9b9082,'piedra']}),
      casa(7,'torreRosadaBolO',15.4,0xdba7a6,{fondo:13}),
      vanos(5.5,5.6,0xf0ede4,[['w',1.6,3.5,1.4,1.2],['w',4,3.5,1.4,1.2],['p',1.3,0,1,2.2,0x5a3a2e],['r',3.8,1,1.8,1.3]],
        {...suyo,fondo:8,falda:[1.3,8,0xb7bbb7],alero:[.35,0x8a8780],zoc:[.5,0x9a8f82],fajas:[[2.95,.12,.08,0xd8d2c4]]}),
      casa(9,'torreBeigeBolO',15.7,0xdcb98a,{fondo:15}),
      vanos(3.8,6.3,0xd9b67c,[['w',1.9,3.8,1.9,1.4,'visillo',3],['p',1,0,1,2.25,0x2f4f8c],['r',2.8,1.05,1.1,1.3]],
        {fondo:9,zoc:[.6,0x8c7a62],recerco:0xe9d5a8,fajas:[[3.15,.16,.12,0xe9d5a8],[6.15,.22,.22,0xe9d5a8],[5.75,.1,.1,0xc79f66]]}),
      vanos(11,7,0xeadfc4,[['w',2,3.95,1.45,1.5,'cristal',2],['w',5.4,3.95,1.45,1.5,'cortina',2],['w',9,3.95,1.45,1.5,'cristal',2],
        ['r',2,1.25,1.5,1.45,'cristal',2],['p',5.5,0,1.15,2.45,0x3a3330],['r',9,1.25,1.5,1.45,'cristal',2]],
        {fondo:10,marco:0x6a5a4a,recerco:0xf6f3ea,zoc:[1.15,0x5a5c5c,'baldosa'],
          fajas:[[6.9,.2,.24,0xe2d6b8],[6.5,.1,.12,0xd6c8a6],[3.25,.1,.06,0xd9cdae]],bajantes:[[.15,0x8f8a80]]}),
      casa(15.5,'galeriaPetotBolO',6.4,0xeeebe3,{...propio,nivelar:petotNO}),
    ],{aparcar:[8,41,48,55],arboles:[],postes:[4,30.6,62.4]}),
    // Entre el pasaje y Linares: casa rosada de teja.
    acera(-1414.7,1126.9,[
      casa(12.88,'rosaPasajeBolO',7.2,0xc99a88,{...propio,nivelar:linaresNE}),
    ],{aparcar:[],postes:[1.6]}),
    // Acera sur: torre en obra, galería amarilla, casa baja, pilastras
    // verdes, balcones de vidrio y la casa azul de Petot.
    acera(-1413.56,1136.36,[
      casa(16,'torreObraBolO',27.2,0xb0664a,{ladrilloVisto:true,fondo:14}),
      casa(12,'galeriaAmarillaBolO',6.8,0xe6d3a0,{fondo:9}),
      vanos(11,3.7,0xf0eee6,[['r',1.5,1,1.3,1.4],['p',3.6,0,1.05,2.2,0x6b4632],['r',5.7,1,1.3,1.4],['g',8.9,0,2.5,2.3,0x6a4a3a]],
        {...chapa(.9),zoc:[.6,0x9c948a],fajas:[[3.6,.16,.16,0xdcd6c8]]}),
      casa(10,'pilastrasVerdesBolO',9.2,0xf3f3ee,{fondo:10}),
      casa(6,'balconesGrisBolO',11.4,0xb9b2a2,{fondo:10}),
      casa(14,'casaAzulBolO',7.6,0xe6e2d7,{fondo:9,nivelar:petotSO}),
    ],{aparcar:[24,31,45,52,59],arboles:[],postes:[15.8,38]}),
    // Chalé de Linares; el pabellón de la esquina va en transversalesSucre.
    acera(-1431.39,1131.91,[
      casa(18.38,'chaleBolivarBolO',6.9,0xecdcbb,{...propio,nivelar:linares}),
    ],{aparcar:[],postes:[5.4]}),
  ),

  ...cuadra(bol,bap,lin,
    acera(-1442.46,1119.66,[
      casa(5.7,'balconCremaBolO',5.9,0xe6d3a8,{fondo:7}),
      casa(7.5,'tarjasCremaBolO',9.3,0xe9d8ad,{fondo:9}),
      vanos(7.9,5.55,0xf3f1ec,[['g',2,0,2.7,2.25,0x5b352e],['w',1.95,3.6,2.4,1.15,'visillo',4],['w',5.95,3.65,2.3,1.2,'visillo',4],
        ['p',5.05,0,1,2.4,0x4a2c26],['r',6.75,1.2,1.05,1.2,'cristal',2]],
        {fondo:8,marco:nogal,zoc:[.5,0xb4aa9a,'piedra'],fajas:[[5.5,.2,.3,0x6a3a30],[3.2,.12,.08,0xe2ddd2]],
          bajantes:[[7.75,0x6a4436]],asta:[5.3,3.3]}),
      vanos(7.6,5.65,0xece2c6,[['w',1.45,3.85,2.35,1.15,'cortina',3],['w',4.95,3.85,3.4,1.15,'cortina',5],
        ['g',1.5,0,2.65,2.35,0x5b352e],['p',3.85,0,1.1,2.35,0x5b352e],['r',5.85,1.1,1.95,1.3,'cortina',3]],
        {fondo:8,marco:nogal,cuerpos:[[0,7.6,2.95,5.55,.28,0xece2c6]],fajas:[[5.6,.16,.45,0x8a7a68],[2.97,.1,.32,0xd9cca8]],
          placas:[[1.45,3.4,2.4,.72,0xecd5c8,'ladrillo',.295],[4.95,3.4,3.5,.72,0xecd5c8,'ladrillo',.295],[6,.75,3.1,1.5,0x9d9586]],
          bajantes:[[7.45,0x6a4436]]}),
      vanos(14.7,5.85,0xf4f1ea,[['r',2.55,3.35,2.9,1.4,'visillo',4],['r',7.2,3.4,2.6,1.25,'visillo',4],['r',10.2,3.4,1.7,1.25,'visillo',3],['r',12.75,3.45,2.3,1.35,'visillo',4],
        ['g',2.6,0,2.95,2.15,0x5b2f2a],['r',7.3,.75,2.6,1.3,'visillo',4],['p',10.4,0,1.35,2,0x5b2f2a],['r',12.8,1.05,2.4,1.4,'visillo',4]],
        {fondo:9,marco:nogal,reja:0x3a2c28,
          cuerpos:[[0,4.75,2.4,5.75,.22,0xf4f1ea]],
          fajas:[[5.78,.18,.55,granate],[2.6,.09,.08,0x7a4a3a,4.95,14.7]],
          placas:[[.55,1.15,1,2.3,0xbcae98,'piedra'],[4.5,1.15,.85,2.3,0xbcae98,'piedra'],[5.5,1.2,.9,2.4,0xbcae98,'piedra'],[9.2,1.2,1,2.4,0xbcae98,'piedra'],[14.3,1.2,.8,2.4,0xbcae98,'piedra'],[8.8,.35,5.8,.7,0xbcae98,'piedra']],
          bajantes:[[4.95,0xe2ddd2],[14.55,0x6a4436]]}),
      casa(2.6,'portonTejadilloBolO',2.6,0xa9654a,propio),
      casa(14,'chaleOcreBolO',3.3,0xd49a45,propio),
      casa(4.2,'cremaViejaBolO',9.2,0xdccaa2,propio),
    ],{aparcar:[9.6,24,31,45.6,52.4],arboles:[8.6,18.9,27.6,36.8,40.6],poda:true,postes:[.9,24.6,34.4,63.2]}),
  ),
]
