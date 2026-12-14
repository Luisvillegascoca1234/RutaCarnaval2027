import data from './route-data.json'
import views from './panoramas.json'

export const pad = (n) => String(n).padStart(2, '0')
export const media = (path) => globalThis.oruroAssets?.[path] ?? path
export const photo = (id) => media('/escenas/' + pad(id) + '.webp')
const rad = (x) => (x * Math.PI) / 180
export function distance([a, b], [c, d]) {
  const h =
    Math.sin(rad(c - a) / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(rad(d - b) / 2) ** 2
  return 12742000 * Math.asin(Math.sqrt(h))
}
export const km = (m) =>
  (m / 1000).toLocaleString('es-BO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' km'
const pictures = [9, 1, 2, 10, 11, 3, 12, 6, 13, 4, 5, 7, 15, 8]
const focus = [
  'Inicio de la entrada',
  'Banda de bronces',
  'Morenada',
  'Tobas',
  'La entrada',
  'Caporales',
  'Las polleras',
  'Llamerada',
  'La plaza principal',
  'Chinas morenas',
  'Tinku',
  'Diablada',
  'Rumbo al atrio',
  'La promesa',
]
const notes = [
  'Al despuntar la mañana, los conjuntos se ordenan por bloques. En la entrada del sábado de 2026 participaron las 52 instituciones afiliadas a la Asociación de Conjuntos del Folklore de Oruro.',
  'Los bombos marcan el paso y los platillos acentúan cada cambio. Escucha cómo se responden los bronces al activar la música del recorrido.',
  'La matraca en la mano y los trajes bordados dan a la morenada un ritmo visual propio. Las hileras avanzan con un balanceo pausado.',
  'En la danza de los tobas, los saltos y los cambios de dirección hacen oscilar los grandes tocados de plumas. La amplitud de la avenida deja espacio para abrir las filas.',
  'Desde las graderías se entiende la escala de la entrada. Cada conjunto alterna bloques de bailarines y músicos a lo largo de la recta.',
  'En los caporales, las botas con cascabeles subrayan los golpes de los pies. En el giro de la avenida las filas exteriores deben alargar el paso.',
  'Los giros abren las polleras y dejan ver el trabajo de las enaguas y los bordados. En las calles estrechas del centro, el público acompaña a pocos pasos.',
  'La llamerada evoca las caravanas de pastores del altiplano. Los danzantes llevan pequeñas figuras de llamas y hacen girar sus hondas.',
  'Al rodear la plaza, el frente de la fraternidad puede estar ya en otra calle mientras los últimos bloques apenas llegan a La Plata.',
  'El giro de las chinas morenas sigue el pulso de la banda. Al salir de la plaza las filas se reagrupan para retomar el ascenso por Bolívar.',
  'El tinku escénico recoge gestos del encuentro ritual del norte de Potosí. Los pasos firmes, la flexión de rodillas y los movimientos de brazos marcan su coreografía.',
  'Las máscaras de la diablada combinan cuernos, ojos saltones y figuras de animales. En la avenida Cívica se aprecian también las capas bordadas al girar.',
  'Al pie del cerro Pie de Gallo, la música acompaña el último tramo hacia el santuario. La explanada reúne a los bloques que llegan desde la Cívica.',
  'La visita a la Virgen del Socavón da sentido a la peregrinación del sábado. Después de bailar por la ciudad, muchos devotos se quitan la máscara para entrar en el templo.',
]
export const line = []
let along = 0
function append(point) {
  if (line.length) along += distance(line.at(-1), point)
  line.push(point)
}
export const stops = data.map((stop, i) => {
  const coord = [stop.lat, stop.lng]
  append(coord)
  const meter = along
  const vertex = line.length - 1
  stop.via?.forEach(append)
  const panorama = views.find((v) => v.name === stop.name)
  const view = panorama && { ...panorama, gap: distance(coord, [panorama.lat, panorama.lng]) }
  const url = new URL('https://www.google.com/maps/@')
  url.search = new URLSearchParams({
    api: '1',
    map_action: 'pano',
    viewpoint: coord.join(','),
    ...(view?.pano ? { pano: view.pano, heading: view.heading } : {}),
  })
  return {
    ...stop,
    coord,
    vertex,
    meter,
    view,
    url: url.href,
    image: photo(pictures[i]),
    focus: focus[i],
    note: notes[i],
  }
})
export const total = stops.at(-1).meter
export const count = stops.length
