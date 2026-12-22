import { acera,cuadra,predio as casa } from './predios'
import { caroNorte } from './caroNorte'

const liso={sinBajante:true,sinPlaca:true,plainRoof:true,nivelar:true}
const montes='PRESIDENTE MONTES'
const casasAltas={...liso,roof:'zinc',marco:0x6a4838,altoBase:1.344,cinta:4.117}

export const altaPresidente=(b,escalera=false)=>casa(b,'casonaPresidente',8.657,
  escalera?0xd0d6c8:0xb5cabc,[],{...liso,nivelar:[-897.3,772.03],escalera,numero:escalera?undefined:'796'})
export const ingresoPresidente=(b,escalera=false)=>casa(b,'esquinaEscalinata',3.841,0xead6ae,[],
  {...liso,customRoof:true,nivelar:[-919.35,762.4],escalera})

const ingresoTorre=(b,extras={})=>casa(b,'torreEnMontes',22.465,0xf0eae0,[],
  {...liso,nivelar:[-906.21,738.56],fondo:13.343,...extras})
const baja=(b,h,c,vanos,chapa,extra={})=>casa(b,'casasDelEstanque',h,c,[],{
  ...liso,marco:0x805443,altoBase:.621,zocalo:0x98816c,vanos,customRoof:true,chapa,
  canal:0x624b3e,fondo:8.368,antepecho:1.692,...extra,
})
const barda=(b,h,c,vanos,extra={})=>casa(b,'revoqueGastado',h,c,[],{...liso,vanos,marco:0x694731,...extra})

export const prediosPresidente=[
  ...cuadra(montes,'WASHINGTON','MONTESINOS',
    acera(-896.424,688.226,[
      baja(7.124,3.576,0x9e9c89,[[.233,1.062,'madera'],[.597,2.633,'tabla',2.669,0x715044]],0x989b9c,
        {grieta:.866,pinta:[.14,.765],desgaste:.53}),
      baja(7.382,3.481,0xc7828a,[[.211,1.228,'madera',2.324],[.747,1.296,'reja',1.3]],0x6e625b,
        {grieta:.618,repuestos:[[.139,1.537,0xd1c9b9],[.865,.717,0x9f7459]],pinta:[.372,.511],desgaste:.254}),
      baja(6.917,3.674,0xd2bda4,[[.246,1.396,'reja',1.185],[.46,1.219,'madera'],[.813,1.166,'reja',1.286]],
        0x8f7360,{contador:.58,cinta:3.065,desgaste:.844}),
      baja(8.373,6.289,0xe6ddd1,[[.685,3.19,'cochera',2.893,0x74402d],[.223,1.929,'reja',1.499]],0xb6654e,
        {cinta:3.425,altos:[[.267,1.543,1.142,4.794],[.663,2.343,1.231,4.787]],fondo:12.46,alto:.732}),
      baja(6.106,3.896,0xc8b8a2,[[.227,1.158,'madera',2.269],[.511,1.432,'reja',1.389],[.824,1.185,'madera',2.551]],
        0xc1bdb0,{repuestos:[[.056,1.432,0x898282]],grieta:.619}),
      casa(6.76,'miradorChocolate',7.217,0xe5cfaa,[],{...liso,roof:'zinc',fondo:10.352}),
      ingresoTorre(7.53),
    ],{postes:[5.123,18.432,46.58],arboles:[11.25,23.563],copas:['bare','copa'],aparcar:[15.13,26.329,36.191,42.372],sinFin:true})),
  ...cuadra('WASHINGTON','WASHINGTON',montes,
    acera(-955.91,689.47,[
      baja(6.839,3.715,0xdac8a7,[[.688,1.539,'madera'],[.274,1.286,'reja',1.27]],0x907466,{grieta:.092}),
      barda(11.39,9.745,0xd9bc98,[[.14,1.133,'madera'],[.562,3.325,'cochera',2.894],[.874,1.468,'reja']],{
        cinta:3.744,altos:[[.197,2.274,1.506,5.086],[.514,2.458,1.511,5.096],[.815,2.378,1.512,5.091],
          [.197,2.274,1.412,8.125],[.514,2.458,1.414,8.129],[.815,2.378,1.424,8.123]]}),
    ],{postes:[],aparcar:[],sinInicio:true,sinFin:true}),
    acera(-937.72,687.75,[
      barda(8.143,6.964,0xd7c4a1,[[.303,2.087,'reja'],[.726,1.614,'madera']],{
        altos:[[.232,2.017,1.464,5.03],[.662,2.589,1.457,5.032]],cinta:3.279}),
      casa(10.229,'torreDelPatio',24.622,0xe1b0bb,[],{...liso,customBlock:true,nivelar:true,muroHasta:0}),
      barda(7.214,3.491,0xb5957a,[[.521,3.11,'porton',2.819,0x844232]],{pinta:[.181,.337]}),
      baja(9.113,3.84,0xb8a68b,[[.274,1.296,'madera'],[.732,1.514,'reja',1.391]],0x928575,
        {grieta:.718,repuestos:[[.074,.921,0xbab6a3]]}),
      baja(6.518,3.576,0x9e9c89,[[.311,1.422,'reja',1.2],[.795,1.238,'madera']],0x989b9c,{pinta:[.443,.982]}),
    ],{postes:[8.119,34.782],aparcar:[13.118,24.619],sinInicio:true})),
  ...cuadra(montes,'MONTESINOS','CARO',
    acera(-912.16,767.78,[
      casa(9.27,'revoqueGastado',4.442,0xc5b89c,[],{...liso,customRoof:true,metal:1,
        altoBase:.751,vanos:[[.416,1.234,'tabla'],[.736,1.68,'reja']],grieta:.836,contador:.532}),
      altaPresidente(14.982,true),
    ],{sinEje:true}),
    acera(-906.92,740.34,[
      ingresoTorre(6.214,{escalera:true,fondo:8.41}),
      casa(6.592,'revoqueGastado',5.162,0xd2c3a4,[],{...casasAltas,cinta:0,marco:0x624531,vanos:[[.278,1.286,'madera'],[.746,1.852,'reja']]}),
      casa(6.949,'ladrilloEnObra',12.187,0xbf845f,[],{...liso,pisos:3,
        pilares:[.031,.967],altos:[[.488,1.812,3]],vanos:[[.316,1.574,'madera',2.778]],fierros:[[.061,.534],[.953,.947]]}),
      ingresoPresidente(5.843,true),
    ],{sinEje:true}),
    acera(-907.45,737.31,[
      ingresoTorre(3.082,{retorno:true,fondo:5.316}),
    ],{sinEje:true})),
  ...cuadra('CARO','WASHINGTON',montes,
    acera(-919.35,765.4,[
      ...caroNorte,
      casa(7.614,'revoqueGastado',4.28,0x488d88,[],{...liso,marco:0x644e3f,customRoof:true,metal:1,
        vanos:[[.362,1.453,'reja',1.468],[.767,1.328,'madera']],grieta:.587,contador:.903}),
      ingresoPresidente(7.317),
    ],{postes:[19.6,52],aparcar:[14,27,40,62],arboles:[],sinInicio:true})),
]
