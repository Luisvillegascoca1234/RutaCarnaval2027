import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { random } from './path'
import { materiales, pintarMaterial, prepararCampos, soltarCampos } from './celdasCentro'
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

const escala = () => isPhone() ? .375 : isCoarse() ? .5 : 1

function* pintar(cv, scale) {
  const lado = cv.width / 8
  // En memoria normal: se escribe punto a punto y sólo se sube una vez.
  const c = cv.getContext('2d', { willReadFrequently: true })
  const r = random(19564)
  yield* prepararCampos()
  for (const [i, name] of tiles.entries()) {
    const x = (i % 8) * lado, y = Math.floor(i / 8) * lado
    if (materiales[name]) {
      yield* pintarMaterial(c, name, x, y, lado)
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
    yield
  }
  soltarCampos()
}

// El lienzo que se está pintando. Sólo hay uno: los campos de ruido son comunes.
let obra = null
function empezar(scale) {
  if (obra?.scale === scale) return obra
  const cv = document.createElement('canvas')
  cv.width = Math.round(384 * scale) * 8
  cv.height = Math.round(384 * scale) * 4
  return obra = { scale, cv, pasos: pintar(cv, scale) }
}
function terminar(scale) {
  const { cv, pasos } = empezar(scale)
  while (!pasos.next().done);
  obra = null
  return cv
}

// Pinta el atlas a ratos de unos milisegundos mientras baja el resto del
// centro. Si la primera casa llega antes, materialesCentro() lo termina.
export async function adelantarCentro() {
  if (cachedCentro) return
  const mia = empezar(escala()), canal = new MessageChannel()
  let sigue
  canal.port1.onmessage = () => sigue()
  for (let fin = false; !fin && obra === mia;) {
    for (const t = performance.now(); !fin && performance.now() - t < 6;) fin = mia.pasos.next().done
    await new Promise((ok) => {
      sigue = ok
      canal.port2.postMessage(0)
    })
  }
  canal.port1.close()
}

let cachedCentro=null
export function materialesCentro() {
  const scale = escala()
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
        cv=terminar(scale)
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
