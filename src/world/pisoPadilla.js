// Plano local en metros. El origen es la esquina de Adolfo Mier con el
// costado oeste del jardín. s crece hacia Soria y d hacia Bolívar.
export const giroPadilla = .313
const c = Math.cos(giroPadilla), s = Math.sin(giroPadilla)
export const puntoPadilla = (x, z) => [-919.03 + x*c - z*s, 1184.84 + x*s + z*c]
export const origenPadilla = '-919.03,1184.84'

// El extracto incluye dos ejes peatonales y una vuelta por la plaza como
// vías sin nombre. Ninguna de las tres pertenece a la red de calzadas.
const pasajes = new Set(['-969.53,1229.66', '-943.15,1273.64', '-966.69,1236.19'])
export const esPasajePadilla = ([nombre, , p]) => !nombre && pasajes.has(p[0].join())

// Una sola acera alrededor de las tres fincas y de la fuente. Se conservan
// las líneas de los cuatro bordillos exteriores y se redondean al rematar.
const aceras = new Set(['-942.61,1179.47', '-972.35,1260.89', '-911.23,1279.57', '-894.24,1280.22'])
export const esAceraPadilla = fuente => aceras.has(fuente[0].join())
export const bordePadilla = [
  [0,0], [57.87,.05], [60.89,2.96], [58.1,55.15],
  [56.65,88], [37.29,88.31], [-28.05,89.39],
  [-26.61,51.06], [-24.7,-.88], [-2.2,-2.04],
].map(p => puntoPadilla(...p))

// Alineaciones interiores medidas en el plano de la plaza. Los extremos
// sobre Bolívar se deslizan por su línea de fachada, sin cambiar la calle.
export const banco = .3, coteor = 10.8, ejePanamericano = (banco + coteor) / 2
const muros = new Map([
  ['-941.68,1181.27', [null, null, [-2.14,53], [-24.47,53]]],
  ['-970.4,1259.91', [null, [-24.83,62.5], [banco,62.5], [banco,86.81]]],
  ['-921.58,1252.97', [[19.1,62.5], [20.55,64], [35,64], null, [coteor,86.65], [coteor,62.5]]],
])
export function desplazarPadilla(ring, fuente, tipo) {
  const puntos = tipo && muros.get(fuente[0].join())
  return puntos ? ring.map((p,i) => puntos[i] ? puntoPadilla(...puntos[i]) : p) : ring
}
