import {cuadra,acera,predio as casa} from './predios'
import {altitude} from './grade'

const soria='SORIA GALVARRO', monte='MONTESINOS'
const liso={plainRoof:true,sinBajante:true}
const esquina={...liso,sinPlaca:true}
const zinc={...liso,roof:'zinc'}
const propia={...esquina,customRoof:true}
const puna=casa(23.61,'casaPuna',10.596,0xc4a587,[],{...esquina,roof:'zinc'})
const farmacia=casa(10.964,'padreSharbel',7.601,0xbe8878,[],esquina)
// Las casas entre La Plata y la de Puña se dibujan enteras en oeste/caroMedia.js.
const enCuesta={...liso,sinPlaca:true,customBlock:true,customRoof:true,muroHasta:0,roof:'flat',oe:{},
  nivelar:{cota:Math.round(altitude(-808.05,799.93))}}
export const soriaCaro=[
  ...cuadra(soria,monte,'CARO',
    acera(-717.68,779.22,[
      farmacia,
      casa(5.153,'muroDeBebidas',7.74,0x3e6384,[],liso),
      casa(6.48,'dintelDoblementeAlto',9.889,0xe9cea5,[],liso),
      puna,
    ],{aparcar:[],postes:[],semaforo:'fin',frenteCruce:true,rojo:true}),
    acera(-714.28,833.9,[
      casa(4.168,'tapiaSoria',3.228,0xb7a183,[],{...propia,customBlock:true,muroHasta:0}),
      casa(5.366,'dosPuertasSoria',4.611,0xb7ada2,[],zinc),
      casa(4.766,'cueroSoria',6.962,0xdfd6bf,[],propia),
      casa(3.912,'balconCerradoSoria',6.984,0xc0ac88,[],propia),
      casa(2.569,'revoqueGastado',3.672,0xb88d86,[],{...zinc,vanos:[[.462,1.775,'porton',2.531,0x954a47]],contador:.91}),
      casa(10.242,'rosaConDesconchones',7.626,0xb7766c,[],zinc),
      casa(6.832,'grisEnSoria',7.117,0xbcb6aa,[],liso),
      casa(8.634,'fajasDeCaro',5.177,0xeee5d3,[],propia),
    ],{aparcar:[10.973,24.177,41.112],postes:[3.71,36.758]})),
  ...cuadra(monte,soria,'LA PAZ',
    acera(-703.27,786.98,[
      casa(6.48,'cercoConAfiches',2.896,0x9e8f7a,[],{...propia,customBlock:true,muroHasta:0,esquina:true}),
    ],{sinEje:true}),
    acera(-698.69,782.39,[
      casa(8.761,'cercoConAfiches',3.23,0x9e8f7a,[],{...propia,customBlock:true,muroHasta:0}),
    ],{postes:[],aparcar:[],sinSenal:true})),
  ...cuadra('CARO','LA PLATA',soria,
    acera(-729.25,828.54,[
      casa(12.6,'rosaLaPlata',6.933,0xc88a7f,[],esquina),
      casa(7.9,'ruinaCaroOe',6.9,0xa09488,[],enCuesta),
      casa(10.75,'grisCaroOe',7.1,0xa89c8f,[],enCuesta),
      casa(6.85,'cremaCaroOe',6.8,0xdac69c,[],enCuesta),
      casa(8.8,'adobeVentaOe',6.4,0xa2866c,[],enCuesta),
      casa(13.03,'tigoCaroOe',4.2,0x2b4aa8,[],enCuesta),
      {...puna,width:21.28},
    ],{postes:[],aparcar:[],sinInicio:true})),
]
