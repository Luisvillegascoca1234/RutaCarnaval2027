// Pisos de la primera mitad del recorrido: 6 de Agosto, calle Bolívar y el mercado.
// Cada fila sale de mirar las dos aceras en el visor oficial de Street View.
import { seisDeAgosto } from '../arbolesSueltos'
import { cruces } from '../calzadaSeisAgosto'
import { profileAt, random, sample } from '../path'
import { GRIETA, PARCHE_VIEJO, REGISTRO, SUMIDERO, TAPA, VALVULA, tonoDeParche } from './pintura'
import { boca, cuadra, red } from './red'
import { CEMENTO, HEXAGONAL, MOSAICO, PANO_ROJO, RECUADRO } from './tipos'
import { pasoPeatonal, usoDeCalle } from './uso'

const ESTE = 1, OESTE = -1, PI2 = Math.PI / 2

export const calzadas = [
  // Bloque hexagonal de hormigón de la Villarroel, hasta los raíles.
  [HEXAGONAL, 10.6, -41.5, 159.6, -49.6, 188],
]

const alBorde = (m, lado) => (lado > 0 ? profileAt(m).left : profileAt(m).right)
// Punto del recorrido: metro y separación del eje, positiva a la izquierda del que baila.
const enRuta = (m, d) => {
  const { x, z, yaw } = sample(m)
  return [x + d * Math.cos(yaw), z - d * Math.sin(yaw)]
}
// Acera del recorrido de un metro a otro, por el bordillo de ese lado.
function acera(tipo, lado, desde, hasta, color = null) {
  const n = Math.max(1, Math.round((hasta - desde) / 40))
  return [tipo, color, ...Array.from({ length: n + 1 }, (_, k) => desde + ((hasta - desde) * k) / n).flatMap((m) => enRuta(m, lado * alBorde(m, lado)))]
}
// Acera de una bocacalle: eje de (x, z) a (a, b) y medio ancho; positivo, a la derecha.
function orilla(tipo, semi, x, z, a, b, color = null) {
  const L = Math.hypot(a - x, b - z), u = (-(b - z) / L) * semi, v = ((a - x) / L) * semi
  return [tipo, color, x + u, z + v, a + u, b + v]
}

export const aceras = [
  // 6 de Agosto: paños de cemento con el recuadro rojo, hasta el Ejército.
  acera(PANO_ROJO, ESTE, 190, 1016),
  acera(PANO_ROJO, OESTE, 292, 850),
  acera(CEMENTO, OESTE, 850, 936, 0xb5b0a6), // levantada y vuelta a vaciar, sin recuadros
  acera(PANO_ROJO, OESTE, 936, 1086),
  // Desde ahí, cemento corrido y roto.
  acera(CEMENTO, ESTE, 1036, 1484, 0xa29c91),
  acera(CEMENTO, OESTE, 1102, 1484, 0xa29c91),
  // Bolívar: cemento vaciado a los dos lados; sólo la vereda norte de la última cuadra
  // lleva la loseta de botones, y la de enfrente está más vieja.
  acera(CEMENTO, ESTE, 1497, 2004),
  acera(CEMENTO, OESTE, 1497, 2004),
  acera(MOSAICO, OESTE, 2016, 2100, 0xaea28e),
  acera(CEMENTO, ESTE, 2016, 2100, 0x969189),
  // Mercado: paños rojos y grises de todo el ancho.
  orilla(RECUADRO, 4.6, -452, 1237, -471, 1310), // Velasco Galvarro oeste, de Junín a Adolfo Mier
  orilla(RECUADRO, 4, -512, 1117, -536, 1210), // Pagador oeste, de Ayacucho a Junín
  orilla(RECUADRO, 4, -536, 1210, -555, 1286), // y de Junín a Adolfo Mier
  orilla(RECUADRO, -4, -536, 1210, -555, 1286),
  orilla(RECUADRO, 3.4, -471, 1310, -555, 1286, 0x9d978c), // Adolfo Mier norte, muy lavado
  orilla(CEMENTO, 3.3, -555, 1286, -603, 1473), // Pagador oeste, hasta Sucre
  orilla(CEMENTO, 4.4, -471, 1310, -520, 1498), // Velasco Galvarro oeste
  orilla(RECUADRO, 4, -512, 1117, -460, 1134.6), // Ayacucho sur, desde Pagador; cerca de Velasco ya es gris
]

// Bordillo amarillo: en las fotos de esta zona sólo lo lleva la acera norte de la cuadra
// de Soria Galvarro a La Plata. null donde manda la regla general.
export function bordilloAmarillo(x, z) {
  const norte = 1288 + (x + 889) * 0.292 - z
  if (x > -974 && x < -896 && norte > 0 && norte < 8) return true
  if (x > -974 && x < -225 && z > 1100 && z < 1490 && norte < (x < -893 ? 0 : 1e3)) return false
  return null
}

// Cruces de la avenida: las cuadras van de uno a otro.
const avenida = [292, 415, 558, 674, 754, 901, 1026, 1093, 1223, 1319, 1490]
// Rampas de garaje, delante de los portones: metro, lado y ancho.
const rampas = [[237, ESTE, 3.2], [339.3, OESTE, 4.6], [944.3, OESTE, 3]]

export function marcas(e) {
  const r = random(20270)
  // Tapas de agua y teléfono, siempre en la franja del bordillo.
  const medidor = (punto, giro) => e.enAcera(r() < 0.3 ? VALVULA : REGISTRO, ...punto(0.55 + 0.5 * r()), giro, 0.3 + 0.22 * r(), 0.42 + 0.3 * r(), 0xe9e4d8)
  // Las dos calzadas de la 6 de Agosto, a los lados de la vía.
  avenida.slice(1).forEach((fin, i) => {
    const a = avenida[i] + 11, L = fin - 11 - a
    for (const lado of [ESTE, OESTE]) {
      const borde = alBorde(a + L / 2, lado), semi = (borde - 1.9) / 2, eje = lado * (1.9 + semi)
      const punto = (s, d) => enRuta(a + s, eje + d)
      usoDeCalle(e, { punto, L, semi, giro: sample(a + L / 2).yaw, semilla: 611 + fin * 3 + lado, obra: fin > 1093 ? 1.6 : 0.8, sumideros: false })
      for (const m of [a + 1, fin - 12]) e.poner(SUMIDERO, ...enRuta(m, lado * (alBorde(m, lado) - 0.26)), sample(m).yaw, 0.44, 0.9)
      for (let s = 8 + 16 * r(); s < L - 6; s += 22 + 26 * r()) medidor((d) => enRuta(a + s, lado * (borde + d)), sample(a + s).yaw)
      // Al pie de los raíles la mezcla se deshace y se vuelve a tapar.
      for (let s = 4 + 20 * r(); s < L - 4; s += 16 + 34 * r()) {
        const largo = 1.4 + 3.6 * r() ** 2
        e.poner(PARCHE_VIEJO, ...enRuta(a + s, lado * (1.95 + 0.3 * r())), sample(a + s).yaw, 0.6 + 0.7 * r(), largo, tonoDeParche(r()), [0.4 * r(), -0.4 * r()])
        if (r() < 0.5) e.poner(GRIETA, ...enRuta(a + s + largo, lado * 2.6), sample(a + s).yaw + 0.5 * (r() - 0.5), 2.2, 0.6)
      }
    }
  })
  // Franjas que se pintan para el Carnaval a los lados de la vía, casi idas: se cortan antes
  // de cada paso peatonal.
  const tintes = [0x86706e, 0x737f87, 0xa09270]
  cruces.slice(1, 11).forEach((fin, i) => {
    for (const lado of [ESTE, OESTE]) {
      const filas = 1 + Math.floor(r() * 2.6), primera = Math.floor(r() * 3)
      for (let f = 0; f < filas; f++)
        for (let m = cruces[i] + 19, viva = true; m < fin - 19; m += 4.1)
          if ((viva = r() < (viva ? 0.88 : 0.3))) e.poner(Math.floor(r() * 4), ...enRuta(m, lado * (2.35 + 0.42 * f)), sample(m).yaw, 0.27, 4.45, tintes[(primera + f) % 3])
    }
  })
  for (const [x, z] of seisDeAgosto) e.enAcera(PARCHE_VIEJO, x, z, 0.26, 0.95, 0.95, 0x7b6653)
  for (const [m, lado, ancho] of rampas) {
    const p = enRuta(m, lado * alBorde(m, lado)), q = enRuta(m, 0), L = Math.hypot(q[0] - p[0], q[1] - p[1])
    e.rampa(p, [(q[0] - p[0]) / L, (q[1] - p[1]) / L], ancho, 0.5, 0xf0e9dd)
  }

  // Bolívar, de la 6 de Agosto a La Plata.
  for (const arco of red().arcos) {
    const [x, z] = arco.puntos[0]
    if (arco.nombre !== 'Bolívar' || x < -900 || x > -480) continue
    const c = cuadra(arco)
    usoDeCalle(e, { ...c, obra: x > -600 ? 1.7 : 1 })
    for (const lado of [ESTE, OESTE]) for (let s = 4 + 10 * r(); s < c.L - 4; s += 12 + 18 * r()) medidor((d) => c.punto(s, lado * (c.semi + d)), c.giro)
  }
  // Pasos y rayas: cruce, rumbo de la calle, tono de la pintura y si lleva raya de parar.
  const nueva = 0xe6e2d8, usada = 0xc9c5bb, ida = 0xaaa69d
  for (const [x, z, rumbo, color, alto = 1] of [
    [-497, 1406, 106, ida, 0], [-581, 1382, 286, usada], [-581, 1382, 196, ida], [-704, 1347, 286, nueva, 0], [-704, 1347, 196, usada, 0],
    [-790, 1321, 286, usada, 0], [-790, 1321, 196, ida], [-790, 1321, 106, usada, 0], [-890, 1290, 286, nueva, 0], [-890, 1290, 16, nueva, 0],
    [-536, 1210, 196, usada, 0],
  ]) pasoPeatonal(e, { ...boca(x, z, rumbo), s: 1.6, alto, color, semilla: Math.abs(x + rumbo) })
  // Rayas de parar sueltas.
  for (const [x, z, rumbo] of [[-581, 1382, 16], [-704, 1347, 106]]) {
    const { punto, semi, giro } = boca(x, z, rumbo)
    for (const k of [-1, 1]) e.poner(k + 1, ...punto(1.2, (k * semi) / 2), giro + PI2, 0.4, semi - 0.25, usada)
  }
  // El paso de Bolívar con Pagador: tapa grande, rejilla larga y válvula entre las franjas.
  {
    const { punto, giro } = boca(-581, 1382, 286)
    e.poner(TAPA, ...punto(0.9, -2.1), 0.7, 1.15, 1.15)
    e.poner(SUMIDERO, ...punto(1.7, -0.7), giro, 0.95, 2.1)
    e.poner(VALVULA, ...punto(1.3, 0.5), 0, 0.46, 0.46)
  }
  // Tapa y sumideros al salir de los cruces siguientes, ya pasada La Plata.
  for (const m of [2111, 2205, 2397.6, 2685.2]) {
    e.poner(TAPA, ...enRuta(m, 2.1), 1.9, 0.84, 0.84)
    if (m > 2300) for (const lado of [ESTE, OESTE]) e.poner(SUMIDERO, ...enRuta(m, lado * (alBorde(m, lado) - 0.27)), sample(m).yaw, 0.46, 0.95)
  }
  // Rejillas en las esquinas donde se ven.
  for (const [x, z, rumbo, lado] of [[-704, 1347, 286, -1], [-790, 1321, 286, 1], [-536, 1210, 196, 1]]) {
    const { punto, semi, giro } = boca(x, z, rumbo)
    e.poner(SUMIDERO, ...punto(-0.6, lado * (semi + 0.1)), giro + 0.5 * lado, 0.6, 1.1)
  }
}
