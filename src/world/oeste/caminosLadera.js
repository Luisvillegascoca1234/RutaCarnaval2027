import { altitude } from '../grade'
import { cotaCerro } from '../hill'
import { caminos } from './caminos'

// Donde el cerro cubre un camino cerrado, el firme va sobre la roca. El lado de
// arriba entra un poco en la ladera y el de abajo se sostiene con un muro, que en
// las pistas de tierra es la propia roca cortada.
const { max, min, hypot, exp } = Math
// Cada paño de muro cambia un poco de tono.
const tono = (c, k) => { const f = .9 + .2 * ((k * 7919 % 97) / 97); return [16, 8, 0].reduce((q, b) => q | min(255, Math.round((c >> b & 255) * f)) << b, 0) }
const suelo = (x, z) => max(altitude(x, z), cotaCerro(x, z))

function perfil({ ancho, firme, puntos }) {
  const m = ancho / 2, n = puntos.length, f = firme.limpio ? 1.05 : firme.muro ? .7 : .45
  const P = puntos.map(([x, z], i) => {
    const [a, b] = puntos[max(0, i - 1)], [c, d] = puntos[min(n - 1, i + 1)], l = hypot(c - a, d - b) || 1
    const u = -(d - b) / l, v = (c - a) / l
    const ancho = [-f, -f / 2, 0, f / 2, f].map((w) => [x + u * m * w, z + v * m * w])
    return { x, z, u, v, alto: max(...ancho.map((q) => suelo(...q))), tapado: ancho.some((q) => cotaCerro(...q) > altitude(...q) + .1) }
  })
  // La subida se reparte: la rodadura no sigue cada resalte de la roca.
  P.forEach((p, i) => {
    let s = 0, w = 0
    for (let k = max(0, i - 5); k <= min(n - 1, i + 5); k++) { const g = exp(-((k - i) ** 2) / 9); s += P[k].alto * g; w += g }
    p.y = max(s / w, p.alto) + .14
  })
  P.forEach((p, i) => (p.visto = [-2, -1, 0, 1, 2].some((k) => P[i + k]?.tapado)))
  return P
}

let perfiles
const conPerfil = () => (perfiles ??= caminos.map((camino) => ({ ...camino, P: perfil(camino) })))
const rodadura = ({ ancho, firme }) => ancho / 2 - (firme.borde ? 1.1 : 0)

// Por donde se pisa: se añade a una malla con el material del suelo, que pone el dibujo
// de cada firme según la tabla de pisos/ciudad.js.
export function firmesLadera(p, uv, indices) {
  for (const camino of conPerfil()) {
    const { P } = camino, r = rodadura(camino)
    let n = -1
    P.forEach((a, k) => {
      if (!a.visto) return (n = -1)
      const m = p.length / 3
      for (const w of [-r, 0, r]) {
        const x = a.x + a.u * w, z = a.z + a.v * w
        p.push(x, a.y - altitude(x, z), z)
        uv.push((x + 2400) / 3600, 1 - (z + 1100) / 3600)
      }
      if (n >= 0) for (const j of [0, 1]) indices.push(n + j, n + j + 1, m + j, n + j + 1, m + j + 1, m + j)
      n = m
    })
  }
}

// Los bordillos, los muros y los taludes que lo sostienen.
export function caminosLadera(conjunto) {
  for (const camino of conPerfil()) {
    const { P, ancho, firme } = camino, m = ancho / 2, r = rodadura(camino)
    for (let i = 0; i < P.length - 1; i += 10) {
      const tramo = P.slice(i, i + 11)
      if (!tramo.some((p, k) => k && p.visto && tramo[k - 1].visto)) continue
      const cierra = firme.tope && i + 11 >= P.length
      const [X, Z] = [tramo[tramo.length >> 1].x, tramo[tramo.length >> 1].z]
      conjunto(X, Z, 0, () => ({ paño }) => {
        const en = (p, w, y) => [p.x + p.u * w - X, y, p.z + p.v * w - Z]
        for (let k = 1; k < tramo.length; k++) {
          const a = tramo[k - 1], b = tramo[k]
          if (!a.visto || !b.visto) continue
          for (const s of [-1, 1]) {
            const cara = (p, q, w, W, dy, DY, col) => s > 0
              ? paño(en(p, w, dy[0]), en(p, W, DY[0]), en(q, W, DY[1]), en(q, w, dy[1]), col)
              : paño(en(q, -w, dy[1]), en(q, -W, DY[1]), en(p, -W, DY[0]), en(p, -w, dy[0]), col)
            if (firme.borde) {
              const y = [a.y + .14, b.y + .14]
              cara(a, b, r, r, [a.y, b.y], y, firme.talud)
              cara(a, b, r, m, y, y, firme.borde)
            }
            const y = firme.borde ? .14 : 0
            const pie = (p) => {
              const w = s * (m + 1)
              return min(p.y, suelo(p.x + p.u * w, p.z + p.v * w)) - .5
            }
            cara(a, b, m, m + (firme.muro ? .12 : .7), [a.y + y, b.y + y], [pie(a), pie(b)], tono(firme.talud, i + k))
          }
        }
        if (!cierra) return
        // El muro del fondo, de lado a lado y con su canto.
        const q = tramo.at(-1), h = q.y + firme.tope, bajo = (w) => min(q.y, suelo(q.x + q.u * w, q.z + q.v * w)) - .5
        const g = .3, atras = ([x, y, z]) => [x + q.v * g, y, z - q.u * g]
        const [A, B, C, D] = [en(q, -m, h), en(q, m, h), en(q, m, bajo(m)), en(q, -m, bajo(-m))]
        paño(D, C, B, A, tono(firme.borde, 1)); paño(atras(C), atras(D), atras(A), atras(B), tono(firme.talud, 2))
        paño(A, B, atras(B), atras(A), firme.borde); paño(C, atras(C), atras(B), B, firme.talud); paño(atras(D), D, A, atras(A), firme.talud)
      }, { cotaAbsoluta: true })
    }
  }
}
