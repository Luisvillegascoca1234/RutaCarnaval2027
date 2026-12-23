import { acera, cuadra, predio } from '../predios'

// Notación de los predios de la zona sureste. s0 y s1 son metros desde el
// extremo izquierdo de la acera, mirando la fachada desde la calle, medidos
// sobre los mosaicos rectificados o el satélite (ver fuentes-sureste.md). Las
// piezas van en la misma abscisa, en fichas que interpreta piezas.js:
//   C cortina · G portón · P puerta · D puerta doble · T tienda abierta · M vidriera
//   Z zaguán · V ventana · R con reja · F corrida · B balcón · H hueco de obra
//   E muro cortina · J cancela · K bloque de vidrio · A arco · O ojo de buey
//   = relieve · # paño · U cuerpo volado · L ladrillo visto · X esperas
//   ~ toldo · | baranda · / línea · Y frontón · W cuerpo trasero · Q tanque · % género
const cubiertas = { t: ['tile', 0xb0674a], c: ['zinc', 0xa3a19c], l: ['flat', 0xb9b0a3] }
const largo = (h) => (h.length === 3 ? h.replace(/./g, '$&$&') : h)

export const c = (s0, s1, alto, color, v, { r = 'l', ...extras } = {}) => {
  const [tipo, tono] = r.split(':'), [roof, losa] = cubiertas[tipo]
  return predio(+(s1 - s0).toFixed(2), 'casaSe', alto, color, [], {
    s: [s0, s1], v, roof, losa: tono ? parseInt(largo(tono), 16) : losa, plainRoof: true, sinBajante: alto < 5, ...(extras.lad && { ladrilloVisto: true }), ...extras,
  })
}
// Muro o cerramiento sin casa detrás.
// Una tapia baja con la calle; nivelada, su última hilada se estiraría.
export const tapia = (s0, s1, alto, color, v = '', extras = {}) => c(s0, s1, alto, color, v, { fondo: .3, customRoof: true, sinPlaca: true, nivelar: false, ...extras })

// Los predios se anotan siempre de izquierda a derecha; el motor los pide de
// norte a sur y de oeste a este.
export const frente = (x, z, lado, predios, opciones = {}) =>
  acera(x, z, lado === 'O' || lado === 'S' ? [...predios].reverse() : predios, opciones)
// «PASAJE» nombra pasajes y patios sin rótulo conocido: sus paredes no llevan placa.
export const calle = (nombre, eje, desde, hasta, ...frentes) => cuadra(nombre, desde, hasta, ...frentes.map((f) => ({
  eje, ...f, ...(nombre === 'PASAJE' && { predios: f.predios.map((p) => ({ ...p, sinPlaca: true })) }),
})))
// Calles de fondo: no se abren al paseo.
export const cerrada = { sinEje: true, arboles: [], postes: [], aparcar: [] }

// Hilera de casetas de calamina: una letra por módulo. c = cerrada; el resto,
// abierta con su género (ver piezas.js). Un color por tramo.
export const casetas = (s0, s1, patron, color, alto = 2.45) => {
  const b = (s1 - s0) / patron.length, n = (v) => +v.toFixed(2)
  return [...patron].map((k, i) => {
    const s = n(s0 + (i + .5) * b)
    return k === 'c' ? `C${s},${n(b - .16)},${n(alto - .3)}:${color}` : `T${s},${n(b - .16)},${n(alto - .85)},.62!${k} #${n(s0 + i * b + .06)},${n(s0 + (i + 1) * b - .06)},.1,.62:${color} ~${n(s0 + i * b + .1)},${n(s0 + (i + 1) * b - .1)},${n(alto - .16)},.75:${color}!p`
  }).join(' ') + ` =${s0},${s1},${n(alto - .1)},${alto},.4:b9b6ae`
}
