import { ShapeUtils, Vector2 } from 'three'
import { aldeasNoreste } from './aldeas'
import { baldioNoreste } from './baldio'
import { cuartelesNoreste } from './cuarteles'
import { esquinaCurvaNoreste } from './esquinaCurva'
import { ferrocarrilNoreste } from './ferrocarril'
import { plazasNoreste } from './plazas'
import { aparcadosRecintos, recintosNoreste } from './recintos'
import { dentro, patios } from './trazado'

// Tierra apisonada de los dos recintos abiertos, en losetas que siguen su contorno,
// con manchas de paja brava. Cada grupo queda en su celda.
function terreno(conjunto, borde, color, matas) {
  const lado = 11, grupo = 5 * lado, xs = borde.map((p) => p[0]), zs = borde.map((p) => p[1])
  for (let X = Math.min(...xs); X < Math.max(...xs); X += grupo) for (let Z = Math.min(...zs); Z < Math.max(...zs); Z += grupo) {
    const filas = []
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
      const x = X + i * lado, z = Z + j * lado
      if (![[x, z], [x + lado, z], [x, z + lado], [x + lado, z + lado]].every(([a, b]) => dentro(borde, a, b))) continue
      const previa = filas.at(-1)
      if (previa && previa[2] === j && previa[1] === i) previa[1]++
      else filas.push([i, i + 1, j])
    }
    if (filas.length) conjunto(X, Z, 0, () => ({ paño, verde }) => {
      for (const [a, b, j] of filas) {
        if (color != null) paño([a * lado, .15, (j + 1) * lado], [b * lado, .15, (j + 1) * lado], [b * lado, .15, j * lado], [a * lado, .15, j * lado], color)
        for (let k = 0; k < matas * (b - a); k++) {
          const t = Math.abs(Math.sin(X * 3.1 + Z * 1.7 + a * 5.3 + j * 9.7 + k * 12.9)), r = .5 + t * .9, s = (a + (b - a) * (t * 7.3 % 1)) * lado, d = (j + t * 13.7 % 1) * lado
          for (let q = 0; q < 1 + k % 3; q++) verde.mata(s + r * .5 * Math.sin(q * 2.4 + t * 9), .14, d + r * .5 * Math.cos(q * 2.4 + t * 9), .32 + r * .22 - q * .05, { paja: true, hojas: 6 })
        }
      }
    })
  }
}

// Tierra y grava de la vía, entre los dos sentidos de la avenida: el contorno
// se corta en franjas para que cada una se dibuje con su celda.
function explanada(conjunto, contorno, z0, z1, color, piedras = true) {
  const cortar = (pts, z, k, eje = 1) => pts.flatMap((a, i) => {
    const b = pts[(i + 1) % pts.length], da = (a[eje] - z) * k, db = (b[eje] - z) * k, t = da / (da - db), corte = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    return da >= 0 ? (db < 0 ? [a, corte] : [a]) : db >= 0 ? [corte] : []
  })
  // Los recintos anchos se parten también a lo ancho.
  const xs = contorno.map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs)
  if (x1 - x0 > 90) {
    for (let x = x0; x < x1; x += 60) { const parte = cortar(cortar(contorno, x, 1, 0), x + 60, -1, 0); if (parte.length > 2) explanada(conjunto, parte, z0, z1, color, piedras) }
    return
  }
  const franja = 22
  const alBorde = (x, z) => Math.min(...contorno.map(([a, b], i) => {
    const [c, d] = contorno[(i + 1) % contorno.length], t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1)))
    return Math.hypot(a + (c - a) * t - x, b + (d - b) * t - z)
  }))
  for (let z = z0; z < z1; z += franja) {
    const fin = Math.min(z1, z + franja), pts = cortar(cortar(contorno, z, 1), fin, -1)
    if (pts.length < 3) continue
    const X = pts.reduce((t, p) => t + p[0], 0) / pts.length, Z = (z + fin) / 2, v = pts.map(([a, b]) => new Vector2(a - X, b - Z))
    const caras = ShapeUtils.triangulateShape(v, [])
    conjunto(X, Z, 0, () => ({ paño, globo }) => {
      for (const t of caras) {
        const [a, b, c] = t.map((i) => v[i]), giro = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x), q = (p) => [p.x, .15, p.y]
        paño(...(giro < 0 ? [q(a), q(b), q(c), q(c)] : [q(a), q(c), q(b), q(b)]), color)
        // Manchas de grava y piedras sueltas.
        const area = piedras ? Math.abs(giro) / 2 : 0
        for (let k = 0; k < area / 6; k++) {
          const h = (n) => Math.abs(Math.sin(a.x * 7.1 + b.y * 3.3 + k * 12.9 + n * 41.7) * 9731) % 1, r = Math.sqrt(h(1)), w = h(2)
          const x = a.x * (1 - r) + b.x * r * (1 - w) + c.x * r * w, y = a.y * (1 - r) + b.y * r * (1 - w) + c.y * r * w, m = h(3)
          // Las manchas de grava no asoman por fuera del contorno.
          globo(x, .13, y, m > .45 ? .07 + .14 * h(4) : Math.min(.4 + .8 * h(4), alBorde(x + X, y + Z)), m > .45 ? [0x857a6e, 0x9d9183][k % 2] : [0xa8957f, 0xb7a38e, 0xa18e79][k % 3], m > .45 ? .08 : .03)
        }
      }
    })
  }
}
const mediana = [[80.84, -452.43], [90.97, -450.35], [92.74, -434.28], [93.03, -413.52], [96.59, -386.1], [94.6, -380.83], [90.94, -371.13], [86.41, -359.12], [80.16, -332.93], [76.98, -333.67], [81.72, -363.1], [83.73, -395.03], [83.16, -428.63]]
const aldeas = [[234.5, -290.5], [229.8, -283.4], [215.4, -226.6], [177.2, -237.7], [172.2, -252.8], [147.9, -307.6], [111.2, -385.1], [107.6, -414.4], [107.3, -435.3], [106.5, -442.5], [113.2, -441.1], [155.9, -427.9], [197.1, -410.5], [236.4, -389.2], [273.4, -364.2], [307.8, -335.6], [333.5, -309.6], [326.7, -283.3], [327.9, -278.8], [368.1, -268.1], [370.4, -264.5], [247.6, -294.8]]
// El borde oeste queda tras el bordillo de la mediana, sin pisar la calzada.
const playa = [[35.1, -228.7], [47, -247.4], [54.6, -267.1], [60.2, -287.5], [73.1, -321.3], [76.7, -320.59], [51.6, -229]]

// Árboles, postes, escaleras, muros y puestos de la zona noreste.
// conjunto(x, z, giro, dibujar) es el de jardinesNorte.js.
export function conjuntosNoreste(conjunto) {
  terreno(conjunto, patios[0], 0xb7a283, .5)
  explanada(conjunto, aldeas, -443, -226, 0xb39c76, false)
  terreno(conjunto, patios[1], null, 1.4)
  explanada(conjunto, mediana, -452, -333, 0xb09c88)
  explanada(conjunto, playa, -321, -230, 0xb09c88)
  // Terreno de la futura plaza, sin pavimentar.
  explanada(conjunto, [[103.3, -373.5], [102, -365.8], [96.4, -352.9], [90.2, -319.6], [91.4, -318], [129, -308.9], [133.2, -310.6]], -373.5, -308.9, 0xb39f88)
  plazasNoreste(conjunto)
  ferrocarrilNoreste(conjunto)
  aldeasNoreste(conjunto)
  baldioNoreste(conjunto)
  cuartelesNoreste(conjunto)
  esquinaCurvaNoreste(conjunto)
  recintosNoreste(conjunto)
}

// Coches parados: aparcado(x, z, giro, tipo, color, franja, extension). La
// extensión es un identificador de grupo y no puede repetirse entre zonas.
export function aparcadosNoreste(aparcado) {
  aparcadosRecintos(aparcado)
}
