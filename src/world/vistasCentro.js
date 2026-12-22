import center from './vistasCentro.json'
import noreste from './noreste/vistas.json'
import este from './este/vistas.json'
import sureste from './sureste/vistas.json'
import oeste from './oeste/vistas.json'

// Una misma toma puede mirar a más de un edificio. La clave del enlace es
// estable al añadir otras vistas a la calle o al cambiar el orden del paseo.
const interestShortcuts = new Map([
  ['#el-socavon', 'socSantuario'],
  ['#el-tobogan', 'socTobogan'],
  ['#avenida-civica', 'civExplanada'],
])
const primaryShortcuts = new Map([
  ['#plaza-sur', 'plazaCalle'],
  ['#6-de-octubre', 'comOPeniel'],
  ['#potosi', 'potMier'],
  ['#pagador', 'pagBanco'],
])
const shortcuts = new Map([...interestShortcuts, ...primaryShortcuts])

export function panoramaLinks({ pano, lat, lng, heading, pitch }) {
  return {
    url: `https://www.google.com/maps/@?api=1&map_action=pano&pano=${pano}&heading=${heading}&pitch=${pitch}`,
    embedUrl: `https://www.google.com/maps/embed?pb=!3m2!1ses!2sbo!4v1797106302065!5m2!1ses!2sbo!6m8!1m7!1s${pano}!2m2!1d${lat}!2d${lng}!3f${heading}!4f${pitch}!5f0.7820865974627469`,
  }
}

export const streetGroups = new Map()
export const streetViews = [...center, ...noreste, ...este, ...sureste, ...oeste].map((entry) => {
  if (!streetGroups.has(entry.street)) streetGroups.set(entry.street, [])
  const group = streetGroups.get(entry.street)
  const view = { eye: 2.8, fov: 69, ...entry, index: group.length, ...panoramaLinks(entry) }
  group.push(view)
  return view
})
export const streetById = new Map(streetViews.map((view) => [view.id, view]))
export const interestZones = [...interestShortcuts.values()]
  .map((id) => streetById.get(id))
  .filter(Boolean)
export const primaryStreets = [...primaryShortcuts.values()]
  .map((id) => streetById.get(id))
  .filter(Boolean)
const featured = new Set([...interestZones, ...primaryStreets].map((v) => v.street))
export const otherStreets = [...streetGroups.values()]
  .map((group) => group[0])
  .filter((v) => !featured.has(v.street))
  .sort((a, b) => a.street.localeCompare(b.street, 'es'))

export function streetLink(hash) {
  const id = shortcuts.get(hash)
  if (id) return streetById.get(id)
  const m = /^#calle-(.+?)(?:-(izquierda|derecha|atras))?$/.exec(hash)
  if (!m) return
  try {
    const base = streetById.get(decodeURIComponent(m[1]))
    if (base) return orientStreet(base, m[2])
  } catch {
    // Ignorar un fragmento mal codificado y abrir el paseo normal.
  }
}

// Fuera del desfile los giros son respecto del encuadre elegido, también
// cuando la cámara mira en diagonal hacia una esquina.
export function orientStreet(view, direction) {
  const base = streetById.get(view.id)
  if (!direction) return base
  const offset = { izquierda: -90, derecha: 90, atras: 180 }[direction]
  const heading = (base.heading + offset + 360) % 360
  const pitch = direction === 'atras' ? 8 : 14
  const next = { ...base, direction, heading, pitch, elevationCorrection: 0 }
  return { ...next, ...panoramaLinks(next) }
}
