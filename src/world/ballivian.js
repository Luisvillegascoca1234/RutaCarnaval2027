import { acera, cuadra, predio as casa, porton, puerta } from './predios'
import { casonaBallivian, fniBallivian } from './pagadorEstacionEsquinas'

// Los remates de la manzana se leen en las dos panorámicas de agosto.
// El aula y la casona se sitúan con las plantas OSM 487807138 y 277456163.
// El reparto de predios y patios de la parte intermedia es aproximado.
const plano={plainRoof:true}
const cerrado={...plano,sinBajante:true}
export const ballivian=cuadra('BALLIVIÁN','POTOSÍ','PAGADOR',
  acera(-675.19,1742.95,[
    casa(3.33,'ocrePotosiSur',6.486,0xd6b78a,[],{...plano,roof:'zinc',sinPlaca:true}),
    casa(12.394,'rojaBallivian',6.211,0xa74237,[],{...cerrado,roof:'zinc'}),
    casa(3.886,'portalBallivian',5.912,0xa5463a,[],{...cerrado,roof:'zinc'}),
    casa(7.324,'cuartosBallivian',4.324,0xd0bb9d,[],{...plano,roof:'tile'}),
    casa(14.468,'tierraBallivian',8.213,0xaf6743,[],{...plano,roof:'tile'}),
    casa(9.783,'vidrioBallivian',8.312,0xe7e0d2,[],cerrado),
    casa(14.65,'patio',4.62,'piedra',[puerta(),porton(0x6b5e4b),puerta('malla')],{roof:'tile'}),
    casa(11.268,'cuartosBallivian',4.728,0xd0b090,[],{...plano,roof:'zinc'}),
    casa(8.511,'portonBallivian',5.401,0xbd8c52,[],cerrado),
    casa(24.5,'tapiaBallivian',5.383,0xc59655,[],{...cerrado,fondo:2.99}),
    {...casonaBallivian(25.17),fondo:10.64,ocupacion:[[.054,.381,1.118],[.383,.457,.83],[.529,.613,.831],[.714,.855,.766]]},
  ],{arboles:[58.859,63.044,69.718],postes:[2.518,38.105,73.619,106.336],aparcar:[19.16,24.818,57.336,67.962]}),
  acera(-815.86,1744,[
    casa(12.698,'centroPotosiSur',6.836,0xf2cabb,[],plano),
    casa(13.47,'obraBallivian',16.651,0xce8866,[],{...cerrado,ladrilloVisto:true,customRoof:true,fondo:13.799}),
    casa(20.241,'talleresFni',6.572,0xcfba93,[],{...cerrado,roof:'zinc'}),
    casa(19.55,'tapiaFni',4.552,0xe5decd,[],{...cerrado,fondo:1.034,customRoof:true}),
    casa(28.76,'anexoFni',6.517,0xe1ceae,[],{...cerrado,roof:'zinc',fondo:11.768}),
    {...fniBallivian(36.66),color:0xf2edde,fondo:11.588,sinBajante:true},
  ],{ensanche:.66,baldosas:'facultad',postes:[16.315,47.265,75.321,105.188,129.284],
    aparcar:[21.5,28.12,35.758,58.162,82.765,92.73],arboles:[39.38,50.919,59.631],poda:true})
)
