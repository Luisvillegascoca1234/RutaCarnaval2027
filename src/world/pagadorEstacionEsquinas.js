import { predio } from './predios'

const esquina=(estilo,h,color,extras)=>(ancho=1)=>
  predio(ancho,estilo,h,color,[],{plainRoof:true,...extras})

// En la esquina norte está el edificio 3 de Julio. La portada con
// escalinata de la FNI da a Pagador, al otro lado de Ballivián.
export function casonaBallivian(ancho=1){
  const bultos=ancho>2&&ancho<30?{ocupacion:[[.714,.845,.753]]}:{}
  return predio(ancho,'casonaBallivian',4.523,0xd8924b,[],{plainRoof:true,customRoof:true,...bultos})
}
export const fniBallivian=esquina('fniBallivian',5.469,0xe0d4bd,{roof:'zinc'})
export const esquinaGris=esquina('esquinaGrisPagador',4.543,0xbec5c8)
export const ochavaTigo=esquina('ochavaTigoVelasco',4.227,0xa7a99c,{ocupacion:[[.229,.787,.739]]})
