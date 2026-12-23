import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { random } from './path'
import { materiales, pintarMaterial, soltarCampos } from './celdasCentro'
import { pintarVitrina } from './vitrinasCentro'

// Muestras dibujadas, independientes de la altura de la casa. El atlas no
// contiene fotografías. Una celda es un paño, una hoja o una vitrina.
const tiles = [
  'cristal','visillo','cortina','oficina','verde','espejo','malla','madera',
  'libros','botica','telas','ropa','abarrotes','celulares','gastronomia','optica',
  'metal','cortinaMetal','cochera','porton','piedra','ladrillo','estuco','cemento',
  'frutas','zapatos','ferreteria','repuestos','afiches','azulejos','baldosa','lona',
]
export const swatches = Object.fromEntries(tiles.map((name,i)=>{
  const u=(i%8)/8, v=1-Math.floor(i/8)/4
  return [name,[u+.0009,u+.1241,v-.2482,v-.0018]]
}))

function bakeCentro(scale) {
  const lado = Math.round(384 * scale)
  const cv = document.createElement('canvas')
  cv.width = lado * 8
  cv.height = lado * 4
  // En memoria normal: se escribe punto a punto y sólo se sube una vez.
  const c = cv.getContext('2d', { willReadFrequently: true })
  const r = random(19564)
  for (const [i, name] of tiles.entries()) {
    const x = (i % 8) * lado, y = Math.floor(i / 8) * lado
    if (materiales[name]) {
      pintarMaterial(c, name, x, y, lado)
      continue
    }
    c.save()
    c.beginPath()
    c.rect(x, y, lado, lado)
    c.clip()
    c.translate(x, y)
    c.scale(scale, scale)
    pintarVitrina(c, name, r)
    c.restore()
  }
  soltarCampos()
  return cv
}

let cachedCentro=null
export function materialesCentro() {
  const scale = isPhone() ? .375 : isCoarse() ? .5 : 1
  if(cachedCentro && cachedCentro.scale===scale) return cachedCentro.tex
  const tex=new T.CanvasTexture(null)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=isCoarse() ? 4 : 12
  let cv=null
  let baked=false
  Object.defineProperty(tex.source,'data',{
    configurable:true,
    enumerable:true,
    get(){
      if(!baked){
        baked=true
        cv=bakeCentro(scale)
      }
      return cv
    },
    set(v){
      cv=v
    },
  })
  releaseCanvasOnUpload(tex)
  tex.addEventListener('dispose',()=>{
    if(cachedCentro?.tex===tex) cachedCentro=null
    if(cv){ cv.width=0; cv.height=0; cv=null }
  })
  cachedCentro={scale,tex}
  return tex
}
