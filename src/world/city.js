import * as centroGrid from './centroGrid'
import { createCityCore } from './cityCore'

export function createCity(scene, options = {}) {
  return createCityCore(scene, { ...options, centroGrid })
}
