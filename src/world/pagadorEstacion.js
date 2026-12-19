import { acera, cuadra, predio as casa, puerta, porton, cortina, local } from './predios'
import { puntoEntelAldana, escuelaAldana, puntaAldana } from './aldanaEsquinas'
import { casonaBallivian, fniBallivian, esquinaGris } from './pagadorEstacionEsquinas'

const pag='PAGADOR', ball='BALLIVIÁN', vel='VELASCO GALVARRO'
const ald='ALDANA', san='SAN FELIPE'
const plano={plainRoof:true}, patio={...plano,customBlock:true,muroHasta:0}
const extremo={sinFin:true,aparcar:[]}

export const pagadorEstacion=[
  ...cuadra(pag,ald,ball,
    acera(-658.65,1673.77,[
      puntoEntelAldana(9.334),
      casa(8.121,'rosaEntel',4.837,0xd3a38d,[],{roof:'zinc'}),
      casa(10.184,'panoramaPagador',3.138,0x776754,[],patio),
      casonaBallivian(37.453),
    ],{postes:[3.2,29.78,62.13],aparcar:[14.74,21.63,31.49,38.121,51.67,58.06]}),
    acera(-664.53,1743.96,[
      {...escuelaAldana(8.725),ocupacion:[[.171,.389,.922],[.502,.725,.922]]},
      casa(25.663,'balconesFni',10.238,0xe5dfd5,[],plano),
      casa(11.11,'postaPagador',4.651,0xf0ede3,[],{roof:'zinc'}),
      casa(6.762,'tejaInternet',4.128,0xd6c7b0,[],{roof:'tile'}),
      casa(13.182,'internetPagador',4.49,0xe3dccf,[],plano),
    ],{postes:[7.987,43.987,62.243],aparcar:[13.46,20.22,29.48,56.13]})),
  // Las casas continúan hasta el último vértice del mapa. El radio de
  // paso termina allí, antes de los frentes artificiales del recorte.
  ...cuadra(pag,ball,san,
    acera(-677.87,1753.39,[
      fniBallivian(38.65),
      casa(13.66,'portadaFni',7.561,0xe7d4ad,[],{...patio,sinPlaca:true}),
      {...fniBallivian(19.74),alaSur:true},
    ],{...extremo,ensanche:1.617,baldosas:'damero',largoPaseo:50.5,postes:[2.83,29.16],
      arboles:[.958,6.09,14.592,18.949,22.47,27.23,32.6,37.154],poda:true}),
    acera(-687.11,1828.55,[
      esquinaGris(25.578),
      casa(17.811,'copiasPagador',4.32,0xcf8b81,[],{roof:'zinc'}),
      casa(11.71,'tigoPagador',4.218,0x3764a0,[],plano),
      casa(9.315,'blancoPagador',4.376,0xd3cec5,[],plano),
      casa(9.618,'farmaciaPagadorSur',8.691,0xc8806c,[],{...plano,ladrilloVisto:true}),
    ],{sinFin:true,largoPaseo:51.62,postes:[2.783,37.672],aparcar:[6.51,19.31,25.84,39.614,46.237]})),
  // Los dos primeros vanos de la antigua partición del solar dan
  // continuidad a la fábrica baja de la UTO hacia San Felipe.
  ...cuadra(san,'POTOSÍ',pag,
    acera(-697.28,1825.55,[
      {...fniBallivian(23.067),alaSur:true,sinPlaca:true},
    ],{sinEje:true,sinInicio:true,retorno:'inicio',conservar:8})),
  ...cuadra(ball,pag,vel,
    acera(-618.72,1749.18,[
      casa(9.011,'publicidadPagador',4.49,0xe3dccf,[],plano),
      casa(12.019,'tallerBallivian',4.128,0xc2ab8d,[],{roof:'tile'}),
      casa(9.693,'ladrillo',10.626,'ladrillo',[puerta(),porton(0x60352d)],plano),
      casa(15.344,'surtidorBallivian',3.41,'humo',[],patio),
    ],{sinFin:true,postes:[9.12,37.94],aparcar:[20.637,27.77]}),
    acera(-667.15,1754.33,[
      esquinaGris(10.489),
      casa(5.761,'tapial',4.328,'humo',[puerta()],{zocalo:0x858c89}),
      casa(13.843,'blancoBallivian',18.831,0xe6e9e5,[],plano),
      casa(8.875,'galeria',10.26,'perla',[puerta(),porton(0x655154)],{...plano,marco:0x527280}),
      casa(8.564,'ladrillo',11.013,'ladrillo',[cortina(),puerta(),local('','abarrotes')],{...plano,marco:0x924642}),
      casa(8.948,'tapial',4.683,'arena',[porton(0x80473b)],{zocalo:0xa79686}),
      casa(9.915,'muroTigoVelasco',4.227,0xb2ac96,[],plano),
    ],{baldosas:true,postes:[2.613,28.367,52.261],aparcar:[],sombrillas:[62.43]})),
  // La primera pared acompaña el patio y no tiene eje de calzada.
  ...cuadra(vel,ald,ball,
    acera(-603.66,1692.06,[
      puntaAldana(13.27),
      casa(17.11,'patioEstacionAldana',7.95,0xc7c3b7,[],{...plano,ocupacion:[[.636,.756,.924],[.843,.963,.924]]}),
      casa(23.667,'surtidorVelasco',4.786,0xb1ada0,[],patio),
    ],{sinEje:true,sinFin:true})),
  ...cuadra(vel,ball,san,
    acera(-597.82,1762.98,[
      casa(21.83,'muralVelasco',4.227,0xaaa393,[],plano),
      casa(27.334,'miradorVelascoSur',8.75,0xada491,[],{...plano,roof:'zinc',ocupacion:[[.811,.87,.519]]}),
      casa(10.35,'medianeraVelasco',6.484,0x9e9583,[],{...plano,roof:'zinc'}),
      casa(26.09,'arcosVelascoSur',7.638,0xa59b89,[],{...plano,roof:'zinc'}),
    ],{...extremo,largoPaseo:64.48,postes:[1.694,30.68,59.423]})),
  // Una medianera de la antigua partición sobresalía a través de
  // las ventanas de la casona. El arco gira ahora con la esquina.
  ...cuadra(san,pag,vel,
    acera(-618.75,1848.68,[
      casa(13.336,'arcosVelascoSur',7.638,0xa59b89,[],{...plano,roof:'zinc',sinPlaca:true}),
    ],{sinEje:true,sinInicio:true,retorno:'inicio',conservar:5})),
  // Vuelta del muro ferroviario en el corte del plano. Sin eje nuevo
  // ni ampliación del paseo por San Felipe.
  ...cuadra(san,vel,'ESTACIÓN',
    acera(-517.24,1878.26,[
      casa(38.53,'tapiaFerroviaria',3.125,0xbfb5a3,[],{...patio,retornoVias:true,sinPlaca:true}),
    ],{sinEje:true,sinFin:true,retorno:'fin',conservar:4})),
  // El frente del ferrocarril atraviesa la prolongación de Ballivián.
  ...cuadra(vel,ald,san,
    acera(-603.56,1853.1,[
      casa(21.844,'portadaAndenAldana',6.38,0xb89683,[],patio),
      casa(8.241,'verjaSurAldana',3.14,0xae8874,[],patio),
      casa(4.783,'casetaAndenAldana',3.229,0x91bfaa,[],patio),
      casa(6.665,'ladrilloEstacion',14.672,'ladrillo',[],{...plano,ladrilloVisto:true}),
      casa(10.237,'puertasAnden',3.277,'piedra',[],patio),
      casa(8.499,'ladrilloEstacion',13.66,'ladrillo',[],{...plano,ladrilloVisto:true,bodega:true}),
      casa(36.62,'tapiaFerroviaria',3.125,0xbfb5a3,[],patio),
      casa(31.755,'tapiaFerroviaria',3.125,0xbfb5a3,[],{...patio,segundo:true}),
      casa(33.799,'tapiaFerroviaria',3.125,0xbfb5a3,[],{...patio,tienda:true,ocupacion:[[.713,.795,.769]]}),
    ],{...extremo,largoPaseo:134.37,sinInicio:true,postes:[26.62,66.227,116.12],poda:true,
      arboles:[32.717,39.716,46.438,53.194,59.625,69.741,75.284,81.112,88.306,94.767,101.765,108.377,114.043,122.387,129.061]})),
]
