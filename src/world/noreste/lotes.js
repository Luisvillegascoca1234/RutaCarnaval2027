import { acera, predio } from '../predios'

// Casas corrientes de la zona escritas en una línea. Cada predio es
//   fin alto material [atributos] | elementos
// con las abscisas en metros desde el extremo izquierdo de la acera, mirando
// desde la calle. Los elementos los interpreta casaNe.js al levantar la casa;
// aquí sólo se lee lo que decide el volumen, para no cargar el arranque.
//
// Materiales: L ladrillo visto, A adobe, C revoque de cemento, P pintura,
// Z cerco de calamina, M muro ciego de ladrillo, T tapia de adobe, S solar
// abierto, J verja de jardín, V seto, U muro revocado. Los seis últimos y Z no
// tienen casa detrás.
// Atributos: R retiro del frente, F fondo del volumen, #color, y N desnivelado.
const colores = { L: 0xbd8b72, A: 0xb29676, C: 0xb3aea3, P: 0xd8cfba, Z: 0x8b8580, M: 0xba967a, T: 0xb29676, S: 0x9d8a70, J: 0xb9b2a4, V: 0x4c5a38, U: 0xd8cfba }
const hex = (t) => parseInt(t.length === 3 ? [...t].map((c) => c + c).join('') : t, 16)

export function lote(linea, desde = 0) {
  const [cabeza, elementos = ''] = linea.split('|')
  const [fin, alto, material, ...resto] = cabeza.trim().split(/\s+/)
  const tipo = material[0], ancho = +(fin - desde).toFixed(2), muro = 'ZMTSJVU'.includes(tipo)
  const color = material[1] === '#' ? hex(material.slice(2)) : colores[tipo]
  if (!(ancho > 0) || !(+alto > 0) || color == null) throw new Error('Predio mal escrito: ' + linea)
  const extras = { nivelar: true, sinPlaca: true, sinBajante: true, plainRoof: true, s0: desde, tipo, lote: elementos.trim() }
  if (muro) Object.assign(extras, { customBlock: true, muroHasta: 0 })
  for (const a of resto) {
    if (a[0] === 'R') extras.retiro = +a.slice(1)
    else if (a[0] === 'F') extras.fondo = +a.slice(1)
    else if (a === 'N') extras.nivelar = false
    else throw new Error('Atributo desconocido: ' + a + ' en ' + linea)
  }
  if (/(^|\s)r[ctouva]/.test(elementos.split('>')[0])) extras.customRoof = true
  return [predio(ancho, 'casaNe', +alto, color, [], extras), +fin]
}

const lotes = (texto, inicio = 0) => {
  const filas = []
  let s = inicio
  for (const linea of texto.split('\n')) {
    if (!linea.trim()) continue
    const [p, fin] = lote(linea, s)
    filas.push(p)
    s = fin
  }
  return filas
}

// Aceras cuya izquierda, vista desde la calle, es el oeste o el norte (izq) y
// aceras que se leen al revés que el orden de los predios (der). Si una ochava se
// lleva la esquina izquierda, `corte` es la abscisa donde empieza la fachada.
export const izq = (x, z, texto, opciones) => acera(x, z, lotes(texto), opciones)
export const der = (x, z, texto, { corte, ...opciones } = {}) => acera(x, z, lotes(texto, corte).reverse(), opciones)
// Predios sueltos para completar una acera que declara otra calle, en el orden
// en que los espera: `inversa` equivale a der.
export const fila = (texto, inicio, inversa) => inversa ? lotes(texto, inicio).reverse() : lotes(texto, inicio)
