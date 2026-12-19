import { predio } from './predios'

// Un solo alzado para la ochava y sus dos retornos. Las medidas de cada
// frente son independientes y los tres paños comparten el nivel de las losas.
const esquina = (estilo,h,color,extras) =>
  (ancho=1) => predio(ancho,estilo,h,color,[],{plainRoof:true,...extras})

export const institutoAldana = esquina('institutoAldana',8.83,0xe9eae5,{customRoof:true})
export const patioAldana = esquina('patioAldana',3.67,0xe0b795)
export const tiendaSoriaAldana = esquina('tiendaSoriaAldana',9.34,0xe4dfd5)
export const adobeSeisAldana = esquina('adobeSeisAldana',4.45,0xbbae9d,{roof:'tile'})
export const tejaSeisAldana = esquina('tejaSeisAldana',4.38,0xb9553c,{roof:'tile'})
export const obraSeisAldana = esquina('obraSeisAldana',7.05,0xd8cfc4)
export const rejaSeisAldana = esquina('rejaSeisAldana',4.31,0xe2dfd6,{roof:'zinc'})
export const verdePotosiAldana = esquina('verdePotosiAldana',10.43,0x509e90)
export const balconPotosiAldana = esquina('balconPotosiAldana',8.37,0xe0c5af,{roof:'tile'})
export const tapiaPotosiAldana = esquina('tapiaPotosiAldana',3.28,0xb65750)
export const curvaPotosiAldana = esquina('curvaPotosiAldana',13.09,0xe5dfd1)
export const nayjama = esquina('nayjama',11.91,0xe7d5b5)
export const balconPagadorAldana = esquina('balconPagadorAldana',8.87,0xd98b72,{roof:'zinc'})
export const puntoEntelAldana = esquina('puntoEntelAldana',21.38,0xe8e4dc)
export const escuelaAldana = esquina('escuelaAldana',7.62,0xd9d9d4)
export const cafeAldana = (ancho=1,puesto=true) =>
  predio(ancho,'cafeAldana',8.74,0xad533e,[],{
    plainRoof:true,roof:'tile',ocupacion:puesto&&ancho>1?[[.038,.211,.924]]:[],
  })
export const puntaAldana = esquina('puntaAldana',15.46,0xc6beae)
