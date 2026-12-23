import { marca } from './carpinteria'
import { CHAPA } from './materia'
import { cal, hierro, lados } from './octubreNortePiezas'

// Laja de tamaños desiguales. Desfasar las hiladas y compartir los
// vértices evita el dibujo de ladrillo en los zócalos y en Parri Burguer.
export function lajas(g, a, b, y, h, d, tonos, paso = .43) {
  const { r, quad } = g
  const m = Math.max(1, Math.round(h / paso)), n = Math.max(1, Math.round((b - a) / paso))
  const hilada = j => Array.from({ length: n + 1 }, (_, i) => [
    a + (b - a) * (i === 0 || i === n ? i : i + (j % 2 ? .17 : -.17) + .36 * (r() - .5)) / n,
    y + h * (j === 0 || j === m ? j : j + .62 * (r() - .5)) / m,
  ])
  let fila = hilada(0)
  for (let j = 1; j <= m; j++) {
    const siguiente = hilada(j)
    for (let i = 0; i < n; i++) {
      const p = [fila[i], fila[i+1], siguiente[i+1], siguiente[i]]
      const c = tonos[Math.floor(r() * tonos.length)], z = d + .01 * r()
      // Recortar las cuatro puntas de cada piedra. El mortero queda visto.
      const punto = (k, t) => {
        const v = p[k % 4], u = p[(k + 1) % 4]
        const f = (t ? .86 : .05) + .08 * r()
        return [v[0] + (u[0] - v[0]) * f, v[1] + (u[1] - v[1]) * f, z]
      }
      const [A,B,C,D,E,F,G,H] = p.flatMap((_, k) => [punto(k, 0), punto(k, 1)])
      quad(A, B, C, D, c)
      quad(A, D, E, H, c)
      quad(H, E, F, G, c)
      g.line(...A.slice(0, 2), ...B.slice(0, 2), z + .002, .012, 0x776251)
    }
    fila = siguiente
  }
}

// Aviso perpendicular de dos caras. Ambos lados se leen en su sentido
// de marcha, también al acercarse casi paralelo a la pared.
export function saliente(g, x, y, ancho, alto, fondo, pintar) {
  const vuelo = .21 + ancho / 2
  for (const s of lados) {
    g.box(x, y + s * (alto * .5 - .101), vuelo / 2, .062, .071, vuelo, hierro)
  }
  g.box(x, y, vuelo, .137, alto, ancho, fondo)
  for (const s of lados) {
    const cara = g.plano(x + s * .073, vuelo + s * ancho / 2, x + s * .073, vuelo - s * ancho / 2)
    pintar(cara)
  }
}

export function prohibido(g, x, y, d) {
  g.panel(x, y, d, .381, .464, cal)
  g.label('E', x, y, d + .008, .132, .189, hierro)
  g.ring(x, y, d + .012, .135, .142, .028, 0xb83430)
  g.line(x - .102, y + .106, x + .103, y - .107, d + .016, .031, 0xb83430)
}

export function calamina(g, detalle, color, nervio, fondo, altura, vuelo = .57) {
  const { W, H, quad, box } = g
  color = marca(CHAPA, color)
  nervio = marca(CHAPA, nervio)
  const p = (a, t, alza = 0) => [a, H + t * altura + alza, vuelo - t * fondo]
  if (!detalle) {
    quad(p(0,0), p(W,0), p(W,1), p(0,1), color)
    quad(p(0,1), p(W,1), p(W,2,-2*altura), p(0,2,-2*altura), color)
    for (const x of [0, W]) quad(p(x,0), p(x,1), p(x,2,-2*altura), p(x,0), g.p.color)
    box(W/2, H - .057, vuelo - .035, W, .114, .142, nervio)
    box(W/2, H + altura + .046, vuelo - fondo, W, .082, .192, nervio)
    return
  }
  const m = Math.round(W / .148)
  for (let i = 0; i < m; i++) {
    const x = (i + .5) * W / m
    quad(p(x-.027,0,.004),p(x,0,.039),p(x,1,.039),p(x-.027,1,.004),nervio)
    quad(p(x,0,.039),p(x+.027,0,.004),p(x+.027,1,.004),p(x,1,.039),color)
  }
  for (let x = .25; x < W; x += .72) box(x,H-.097,vuelo/2,.079,.114,vuelo,0x6e5445,.19)
}
