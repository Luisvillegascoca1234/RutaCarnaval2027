import {acera,cuadra,predio as casa} from './predios'

const plata='LA PLATA', leon='LEÓN', tupiza='TUPIZA', presidente='PRESIDENTE MONTES'
const liso={plainRoof:true,sinBajante:true,sinPlaca:true,nivelar:true}
const pilar=[-811.867,582.899]
const frente=(w,h,c,vanos,altos=[],extras={})=>casa(w,'revoqueGastado',h,c,[],{
  ...liso,vanos,altos,marco:0x604432,roof:'zinc',...extras,
})
const esquina=(w,lp)=>casa(w,'hormigonTupiza',7.922,0xb39477,[],{
  ...liso,nivelar:pilar,ocupacion:lp?[[0,.355,.761]]:[[.547,1,.757]],posteRotulos:lp?[4.491,1.318]:undefined,
})
const coral=w=>casa(w,'rombosDeLeon',7.354,0xd78269,[],{...liso,nivelar:[-807.879,532.542],roof:'zinc'})

export const plataLeon=[
  ...cuadra(plata,leon,tupiza,
    acera(-807.879,532.542,[
      coral(13.913),
      casa(15.587,'tiendaDeLaPlata',7.144,0xcdba93,[],{...liso,roof:'zinc'}),
      casa(3.729,'portonDelPilar',3.261,0xa35142,[],liso),
      esquina(17.284,true),
    ],{postes:[.985,15.883,32.731],aparcar:[],sinSenal:true})),
  ...cuadra(tupiza,presidente,plata,
    acera(-811.867,582.899,[
      frente(7.78,7.471,0xb0957d,[[.189,1.083,'tabla'],[.599,1.767,'reja',1.293]],[[.211,1.47,1.321,5.338],[.662,1.625,1.299,5.338]],{cinta:3.447}),
      frente(9.112,7.774,0xe1cdb2,[[.251,2.316,'porton',2.573],[.873,1.136,'madera']],[[.362,1.329,1.124,5.584],[.769,1.346,1.184,5.584]],{altoBase:1.182}),
      frente(14.31,7.548,0xe0994d,[[.168,1.117,'tabla'],[.483,1.476,'madera'],[.767,1.127,'tabla']],
        [[.16,2.173,1.177,5.377],[.48,2.164,1.177,5.377],[.769,2.109,1.177,5.377]],
        {altoBase:1.302,marco:0x4c3930,zocalo:0x77726a,contador:.673}),
      frente(1.731,7.841,0xaa896b,[],[],{pinta:[.119,.896]}),
      esquina(14.69,false),
    ],{postes:[9.891,35.74],paso:45.768,aparcar:[22.154],sinInicio:true})),
  ...cuadra(leon,presidente,plata,
    acera(-844.241,532.603,[
      frente(9.66,4.243,0xd1bea0,[[.196,1.333,'reja'],[.625,1.236,'madera']]),
      frente(7.07,6.511,0xb7755f,[[.501,2.473,'porton',3.12]],[[.24,1.317,1.376,4.943],[.731,1.34,1.325,4.943]]),
      frente(11.514,4.23,0xb4a087,[[.739,1.432,'tabla']],[],{grieta:.621}),
      coral(8.235),
    ],{sinEje:true})),
]
