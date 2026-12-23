import * as T from 'three'
import { altitude } from './grade'
import { firmesLadera } from './oeste/caminosLadera'
import { aceraCuesta, anchoBanda, bandaCasas, baseCuesta, lomo, nivelCuesta, seccionCuesta, seccionesCuesta } from './pisoCuesta'

// La malla y la cámara interpolan los mismos quiebros. Al partir
// las losas se puede doblar la cuesta sin deformar los bordillos.
const cortes=[0,.711,2.282,4.147,6.212,8.723,10]
function seccion(d){
  const [,o,e]=seccionCuesta(d)
  const a=o+anchoBanda,b=e-bandaCasas(d)
  const pt=(x,t)=>[x,nivelCuesta(x,d)+t,d]
  const piso=x=>pt(x,lomo(d)),cordon=x=>pt(x,aceraCuesta(d))
  const calle=cortes.map(k=>piso(a+(b-a)*k/10))
  return {calle,bordes:[[cordon(o),cordon(a),piso(a)],[cordon(e),cordon(b),piso(b)]]}
}
export function secciones(){
  const ds=seccionesCuesta.map(p=>p[0])
  ds.push(-13.704,-13.186,-12.668,-21.2,-19.34)
  ds.sort((a,b)=>a-b)
  const pasos=[seccion(ds[0])]
  for(let i=1;i<ds.length;i++){
    const a=ds[i-1],b=ds[i],n=Math.ceil((b-a)/1.179)
    for(let j=1;j<=n;j++)pasos.push(seccion(a+(b-a)*j/n))
  }
  return pasos
}

// La calzada lleva el mismo asfalto que las demás calles: la malla usa el
// material del suelo, que toma el dibujo de la posición en el plano.
export function calzadaCuesta(){
  const p=[],uv=[],indices=[],n=cortes.length
  secciones().forEach(({calle},j)=>calle.forEach(([x,y,d],i)=>{
    const X=x+baseCuesta[0],Z=d+baseCuesta[1],k=j*n+i
    p.push(X,y-altitude(X,Z),Z)
    uv.push((X+2400)/3600,1-(Z+1100)/3600)
    if(i&&j)indices.push(k-n-1,k-1,k-n,k-1,k,k-n)
  }))
  const cuesta=p.length
  firmesLadera(p,uv,indices)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  // Los caminos de la ladera miran al cielo, como el resto del suelo.
  const {normal}=geo.attributes
  for(let k=cuesta/3;k<normal.count;k++)normal.setXYZ(k,0,1,0)
  return geo
}
