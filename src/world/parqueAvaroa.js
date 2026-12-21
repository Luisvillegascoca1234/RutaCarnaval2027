import { farolesAvaroa, limitesMobiliario } from './farolesAvaroa'
import { avisoKiosco, kioscoAvaroa } from './kioscoAvaroa'
import { monumentoAvaroa } from './peanaAvaroa'
import { centroAvaroa } from './pisoAvaroa'
import { limitesPaseos, paseosAvaroa } from './paseosAvaroa'
import { limitesTopater, topater } from './topater'

export function parqueAvaroa(conjunto){
  conjunto(...centroAvaroa,0,kioscoAvaroa,{inscripciones:avisoKiosco})
  conjunto(...centroAvaroa,0,monumentoAvaroa,{cotaAbsoluta:true})
  conjunto(...centroAvaroa,0,(disco,arbol)=>{
    limitesTopater(disco)
    limitesMobiliario(disco)
    limitesPaseos(disco,arbol)
    return g=>{
      paseosAvaroa(g)
      topater(g)
      farolesAvaroa(g)
    }
  })
}
