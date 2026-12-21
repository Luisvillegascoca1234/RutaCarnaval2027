import { acera,cuadra,predio as casa } from './predios'

const liso={plainRoof:true,sinBajante:true,sinPlaca:true,nivelar:true}
const vieja=(b,h,color,vanos,otros)=>casa(b,'casasDelEstanque',h,color,[],{
  ...liso,vanos,marco:0x694635,altoBase:.633,zocalo:0xa0907c,...otros,
})
const chapa={chapa:0x806b5d,canal:0x6f5747,customRoof:true}

// Alineación sur de la plazoleta en las dos vistas aéreas. Los anchos
// relativos, el fondo de los patios y las alturas son aproximaciones.
export const frenteExplanada=[
  ...cuadra('MONTESINOS','PRESIDENTE MONTES','LA PLATA',
    acera(-901.39,746.05,[
      vieja(15.982,4.397,0xe0d8c5,
        [[.113,1.918,'reja',1.158],[.374,2.351,'reja',1.228],[.594,2.186,'reja',1.194],[.913,1.903,'reja',1.214]],
        {...chapa,antepecho:1.813,desgaste:.463,grieta:.229,bajada:.783,avisos:.969,
          repuestos:[[.136,.721,0x9f9180],[.546,.883,0xaca299]]}),
      vieja(11.35,4.263,0xcfc3a8,
        [[.064,1.034,'madera',2.376],[.257,1.668,'reja',1.359],[.719,1.188,'madera',2.433],[.949,.812,'reja',1.163]],
        {...chapa,chapa:0x706c69,canal:0x626261,contador:.557,avisos:.423,grieta:.611,
          repuestos:[[.211,.682,0x90877e],[.689,.739,0xafa49c]]}),
      casa(6.981,'azoteaEstanque',5.964,0xe1d9c6,[],{...liso,customRoof:true,chapa:0xbbc0bf,canal:0x90989b,
        alto:.394,fondo:9.914,repuestos:[[.344,1.324,0xc2ac7c]]}),
    ],{postes:[12.018,26.474],doblePoste:1,aparcar:[],sinInicio:true,sinFin:true}),
    acera(-868.15,754.14,[
      vieja(8.288,3.193,0xe4c988,
        [[.174,.984,'madera',2.542],[.545,2.002,'reja',1.237]],{remate:1,antepecho:1.627,contador:.906}),
      vieja(6.676,3.271,0xc9c2b4,[[.132,1.124,'tabla',2.36],[.724,1.873,'porton',2.524,0x977352]],
        {remate:1,bajada:.314,avisos:.498}),
      casa(14.251,'tapiaEstanque',2.834,0xab9474,[],{...liso,fondo:1.172}),
      vieja(19.821,4.17,0xebd9ae,
        [[.112,1.286,'madera',2.486],[.26,1.978,'reja',1.119],[.532,1.344,'tabla',2.416,0x885733],
          [.671,2.148,'reja',1.093],[.872,1.694,'porton',2.415,0x9b6335]],
        {...chapa,chapa:0x866d61,canal:0x745c52,desgaste:.405,antepecho:2.086,altoBase:.497,contador:.793,
          repuestos:[[.144,.826,0xac9483],[.52,.964,0xb4927b],[.729,.779,0xb6aaa3],[.906,.694,0x7f7061]]}),
      vieja(4.791,3.373,0xead2b2,[[.415,1.553,'reja',1.138]],{...chapa,chapa:0xb26554,canal:0x9b5847}),
      vieja(7.583,7.413,0xb46f48,
        [[.245,1.186,'madera'],[.715,1.792,'reja']],{nivelar:[-811.16,776.55],cinta:3.797,
          altos:[[.232,1.427,1.634,5.382],[.718,1.419,1.639,5.382]],roof:'zinc'}),
    ],{postes:[3.85,29.172,54.76],aparcar:[],sinInicio:true,sinFin:true})),
]
