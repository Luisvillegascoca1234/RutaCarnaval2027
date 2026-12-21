import { grisTupiza } from './plataAvaroa'
import { cuadra,acera,predio as casa } from './predios'

const liso={plainRoof:true,sinBajante:true}
const esquina={...liso,sinPlaca:true}
const zinc={...liso,roof:'zinc'}
const penny={...esquina,customRoof:true}
const ladera='SORIA GALVARRO'
const nov='1 DE NOVIEMBRE'

// En Tupiza sólo se ven las bocacalles, el arbolado y el perfil
// intermedio desde ambos cruces. La división interior es aproximada.
export const soriaRancheria=[
  ...cuadra('TUPIZA',ladera,'LA PAZ',
    acera(-724.83,581.43,[
      casa(10.512,'ladrilloEstetica',15.681,'ladrillo',[],{...esquina,tupiza:true,ladrilloVisto:true}),
      casa(6.618,'revoqueGastado',4.635,0xdaccb1,[],{...zinc,vanos:[[.366,1.483,'madera'],[.782,1.332,'reja']],contador:.59}),
      casa(8.38,'viviendaPotosi',6.858,0xb39372,[],{...zinc,vanos:[[.244,2.834,'porton',2.963,0x8f6641],[.793,1.268,'madera']],
        altos:[[.191,1.672],[.526,1.631],[.809,1.377]],vuelo:.378,base:3.3}),
      casa(4.442,'revoqueGastado',3.688,0xc5a285,[],{...liso,customRoof:true,vanos:[[.527,2.682,'tabla',2.613,0x714839]]}),
      casa(10.392,'curvaRancheria',9.811,0xe3d6c6,[],{...esquina,tupiza:true}),
    ],{aparcar:[11.742,25.342],arboles:[6.251,15.439,29.378,36.191],poda:true,postes:[.912,24.256]})),

  ...cuadra(ladera,'TUPIZA',nov,
    acera(-719.66,641.38,[
      casa(8.838,'ladrilloEstetica',15.681,'ladrillo',[],{...esquina,ladrilloVisto:true}),
      casa(14.438,'ladrilloEstetica',12.575,'ladrillo',[],{...esquina,ladrilloVisto:true,porton:true}),
      casa(11.073,'revoqueGastado',4.658,0xd3a097,[],{...liso,customRoof:true,grieta:.41,contador:.351,pinta:[.532,.793],
        vanos:[[.164,1.146,'madera'],[.482,1.418,'reja'],[.897,1.349,'tabla']]}),
      casa(10.57,'revoqueGastado',4.398,0xb9a78e,[],{...liso,customRoof:true,metal:1,vanos:[[.146,1.129,'madera'],[.473,2.411,'tabla',2.755,0xaf4336]],pinta:[.715,.968]}),
      casa(12.813,'casaCico',4.81,0xe3bd83,[],{...zinc,sinPlaca:true}),
    ],{aparcar:[15.743,28.142],postes:[.976,34.622]}),
    acera(-737.17,582.58,[
      grisTupiza(4.317),
      casa(4.867,'viviendaPotosi',6.674,0xebe0c9,[],{...zinc,marco:0x473435,vuelo:.409,base:3.53,
        vanos:[[.419,3.151,'madera',3.178],[.876,.816,'madera',3.175]],altos:[[.5,4.233,1.516,5.397]]}),
      casa(15.12,'arcoSoria',4.848,0xe4b472,[],zinc),
      casa(33.802,'alaPenny',6.338,0xf0dab2,[],{...penny,ventanas:7}),
      casa(10.672,'portadaPenny',6.338,0xf0dab2,[],{...penny,entrada:true}),
      casa(26.732,'alaPenny',6.338,0xf0dab2,[],{...penny,ventanas:6,izquierdaPenny:true}),
      // Sólo se ven los extremos de esta calle. El cuerpo intermedio
      // entre Penny y la ochava naranja es una estimación.
      casa(7.989,'revoqueGastado',6.238,0xb98864,[],{...zinc,cinta:3.199,nivelar:true,vanos:[[.182,1.213,'madera'],[.46,1.396,'reja'],[.817,1.991,'porton']],
        altos:[[.211,1.196,1.443,4.573],[.537,1.137,1.447,4.573],[.856,1.132,1.461,4.573]]}),
      casa(14.38,'ochavaAzulSoria',7.978,0xbc784a,[],{...esquina,nivelar:[-733.25,704],customRoof:true}),
    ],{aparcar:[31.684,46.784,104.12],postes:[4.037,43.11,78.789,114.211]})),
  ...cuadra(ladera,nov,'HERRERA',
    acera(-713.79,703.03,[
      casa(8.634,'esquinaSalmon',5.864,0xc5796d,[],{...zinc,sinPlaca:true}),
      casa(13.488,'viviendaPotosi',4.687,0xe0caab,[],{...zinc,marco:0x688166,altoBase:1.261,zocalo:0x91a291,
        vanos:[[.099,1.321,'madera'],[.268,1.173,'reja',1.874],[.57,1.489,'reja',1.934],[.836,2.572,'cochera',2.773]]}),
      casa(6.973,'revoqueGastado',4.493,0xb9a984,[],{...liso,customRoof:true,metal:1,vanos:[[.206,1.197,'madera'],[.59,2.228,'porton',2.835,0x905342]],contador:.377}),
      casa(15.346,'frontonHerrera',5.591,0xcb9681,[],{...esquina,customRoof:true}),
    ],{postes:[41.836],aparcar:[21.673,27.749,35.438]})),
  ...cuadra('LA PAZ',nov,'HERRERA',
    acera(-648.59,697.1,[
      casa(12.688,'revoqueCurvo',6.966,0xe2d9c7,[],{...zinc,sinPlaca:true}),
      casa(5.979,'revoqueGastado',4.894,0x9faaa0,[],{...zinc,marco:0x675443,jamba:0xd6d6c9,teja:0x87715b,
        vanos:[[.262,1.216,'tabla',3.07],[.791,1.583,'tabla',3.108]],contador:.563,altoBase:.449}),
      casa(12.271,'terrazasAniles',12.938,0xb2755c,[],{...esquina,ladrilloVisto:true}),
      casa(8.71,'rosadaLaPaz',6.936,0xe7dccc,[],esquina),
      casa(5.531,'muroDelVentanuco',4.262,0xb8ad98,[],esquina),
    ],{postes:[13.304,43.579],aparcar:[6.718,23.311,34.478]}),
    acera(-668.05,650.23,[
      casa(7.229,'adobeOchavado',6.714,0xe0d6c3,[],{...zinc,sinPlaca:true}),
      casa(7.412,'viviendaPotosi',9.694,0xb05a56,[],{...liso,marco:0x433e3b,vuelo:.753,base:3.188,faja:6.374,
        vanos:[[.22,2.271,'cochera',2.912],[.536,1.196,'madera'],[.817,1.726,'reja',1.857]],
        altos:[[.215,2.177,1.674,4.988],[.693,2.398,1.734,4.984],[.215,2.177,1.762,8.165],[.693,2.398,1.716,8.165]]}),
      casa(7.687,'revoqueGastado',4.592,0x73906c,[],{...liso,customRoof:true,teja:0x926747,vanos:[[.218,1.207,'madera'],[.599,1.681,'reja']]}),
      casa(11.111,'revoqueGastado',4.557,0xc6ac90,[],{...esquina,customRoof:true,metal:1,teja:0x928777,altoBase:.711,jamba:0xb8a38a,grieta:.457,pinta:[.591,.786],
        vanos:[[.131,1.626,'madera',2.969,0x815036],[.469,1.19,'madera',2.572,0x2f615b],[.857,1.006,'reja',1.449]]}),
      casa(11.202,'listelesLaPaz',7.517,0xeae2d5,[],esquina),
    ],{aparcar:[],postes:[12.339],semaforo:'fin',rojo:true,frenteCruce:true})),

]
