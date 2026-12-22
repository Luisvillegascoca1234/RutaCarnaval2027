import { registerStyles } from './calleCentroRuntime'
import { fachadasMercadoLopez } from './fachadasMercadoLopez'
import { fachadasWashingtonNorte } from './fachadasWashingtonNorte'
import { fachadasAyacuchoMercado } from './fachadasAyacuchoMercado'
import { fachadasCochabambaMercado } from './fachadasCochabambaMercado'
import { fachadasJuninMercado } from './fachadasJuninMercado'
import { fachadasMontesMercado } from './fachadasMontesMercado'
import { fachadasCaroNorte } from './fachadasCaroNorte'
import { fachadasCaroSur } from './fachadasCaroSur'
import { fachadasJuninSur } from './fachadasJuninSur'
import { fachadasMercadoBordes } from './fachadasMercadoBordes'
import { fachadasCamachoMercado } from './fachadasCamachoMercado'
import { fachadasCocW } from './fachadasCocW'
import { fachadasPlataMercado } from './fachadasPlataMercado'
import { fachadasLinaresMercado } from './fachadasLinaresMercado'
import { fachadasPetotMercado } from './fachadasPetotMercado'
import { fachadasCaroOeste } from './fachadasCaroOeste'
import { fachadasCochabambaLinares } from './fachadasCochabambaLinares'
import { fachadasAyacuchoRampa } from './fachadasAyacuchoRampa'
import { fachadasAyuW } from './fachadasAyuW'

// El mercado de arriba: las calles que rodean al Fermín López.
export const groups = [
  fachadasMercadoLopez,
  fachadasWashingtonNorte,
  fachadasAyacuchoMercado,
  fachadasCochabambaMercado,
  fachadasJuninMercado,
  fachadasMontesMercado,
  fachadasCaroNorte,
  fachadasCaroSur,
  fachadasJuninSur,
  fachadasMercadoBordes,
  fachadasCamachoMercado,
  fachadasCocW,
  fachadasPlataMercado,
  fachadasLinaresMercado,
  fachadasPetotMercado,
  fachadasCaroOeste,
  fachadasCochabambaLinares,
  fachadasAyacuchoRampa,
  fachadasAyuW,
]

registerStyles(groups)
