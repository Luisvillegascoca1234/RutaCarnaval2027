import { acera,cuadra,predio as casa } from './predios'

const soria='SORIA GALVARRO'
const remate={sinBajante:true,sinPlaca:true,plainRoof:true}
const zinc={...remate,roof:'zinc'}
const proa={...remate}
const poste={postes:[],aparcar:[],sinSenal:true}
export const soriaHerrera=[
  ...cuadra(soria,'HERRERA','MONTESINOS',
    acera(-725.74,714.82,[
      casa(9.481,'cenefaDeSoria',12.612,0xaca08e,[],{...remate,nivelar:[-725.74,714.82]}),
      casa(14.199,'cuarteronesDeSoria',4.702,0xdacbb2,[],zinc),
      casa(5.532,'revoqueGastado',7.328,0xc19478,[],{...zinc,cinta:3.629,
        vanos:[[.178,1.211,'madera',2.917],[.548,1.106,'reja',1.407],[.864,1.051,'tabla',2.732]],
        altos:[[.567,2.417,1.658,5.249]],contador:.731}),
      casa(12.712,'arcoDoradoSoria',4.612,0xd1bfaa,[],zinc),
    ],{postes:[14.212],aparcar:[9.656,15.832,24.481]}),
    acera(-721.87,756.55,[
      casa(6.992,'arcoDoradoSoria',4.612,0xd3c3aa,[],{...zinc,final:true}),
      casa(6.665,'casaLetreros',8.143,0x88a58e,[],zinc),
    ],{...poste,postes:[13.277]}),
    acera(-710.39,754.03,[
      casa(9.483,'grisDeHerrera',5.463,0x8d9290,[],zinc),
      casa(12.335,'edificioElFaro',29.044,0xe8e1d6,[],{...remate,customBlock:true,customRoof:true,muroHasta:0}),
      casa(6.229,'muroJuntoAlFaro',3.384,0xd38963,[],{...remate,fondo:1.177}),
      casa(6.817,'marcosAltosSoria',7.186,0xd3c5ae,[],zinc),
      casa(3.77,'proaSoria',10.316,0xe1d9c8,[],{...proa,codo:true}),
    ],{postes:[29.073],aparcar:[],baldosas:true}),
    acera(-707.16,763.19,[
      casa(3.801,'proaSoria',10.316,0xe1d9c8,[],proa),
    ],{...poste,sinEje:true})),
]
