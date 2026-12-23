import { REVOQUE } from './materia'
import { random } from './path'

const { sin, cos, PI, min, max, round } = Math
const oscurecer = (c, k) => [16, 8, 0].reduce((q, s) => q | round(((c >> s) & 255) * k) << s, 0)

// La misma mesura que `cityCore.marcarRevoque` aplica a los encalados: un parche
// claro no puede brillar más que la pared en la que está.
const mesura = (c) => {
  const [r, g, b] = [16, 8, 0].map((q) => (((c >> q) & 255) / 255) ** 2.2), v = .3 * r + .6 * g + .1 * b
  return v > .42 ? oscurecer(c, ((.42 + .5 * (v - .42)) / v) ** .4545) : c
}

// Una laguna del revoque: contorno mordido, lóbulos de distinto tamaño y la
// sombra del canto sólo por arriba, que es de donde viene la luz. `r` es el
// azar de la casa; `b` y `h`, lo que ocupa en total.
export function laguna({ quad }, r, x, y, b, h, c, d, canto = true) {
  c = mesura(c & 0xffffff)
  const n = b > .5 ? 14 : b > .22 ? 10 : 6
  const f = [r() * 6.28, r() * 6.28, r() * 6.28], ladeo = (r() - .5) * .5
  const p = Array.from({ length: n }, (_, i) => {
    const t = 2 * PI * i / n
    const q = .36 + .06 * sin(2 * t + f[0]) + .055 * sin(3 * t + f[1]) + .04 * sin(7 * t + f[2]) + .07 * (r() - .5)
    const u = cos(t) * q * b, v = sin(t) * q * h
    return [u + ladeo * v, v]
  })
  const en = ([u, v], sube = 0, z = d) => [x + u, y + v - sube, z]
  for (let i = 0; i < n; i += 2) quad([x, y, d], en(p[i]), en(p[i + 1]), en(p[(i + 2) % n]), REVOQUE | c)
  if (!canto || n < 10) return
  const sombra = REVOQUE | oscurecer(c, .55), z = d + .0045, grueso = min(.022, h * .07)
  for (let i = 0; i < n / 2; i++) {
    const a = p[i], e = p[i + 1]
    quad(en(a, grueso * sin(PI * i * 2 / n), z), en(e, grueso * sin(PI * (i + 1) * 2 / n), z), en(e, 0, z), en(a, 0, z), sombra)
  }
}

// Revoque caído en un recuadro: unas pocas lagunas y las migas que saltan
// alrededor. `n` es cuánto falta, en escamas de un palmo.
export function desconches(g, a0, a1, y0, y1, n, c, d = .014) {
  const { r } = g, L = a1 - a0, A = y1 - y0
  if (L < .15 || A < .1) return
  const focos = max(1, min(9, round(n / 8)))
  for (let i = 0; i < focos; i++) {
    const k = .45 + .75 * r()
    const b = min(L * .8, k * (.75 + .3 * r())), h = min(A * .85, b * (.45 + .5 * r()))
    const x = a0 + b * .5 + (L - b) * ((i + r()) / focos), y = y0 + h * .5 + (A - h) * r()
    laguna(g, r, x, y, b, h, c, d)
    for (let j = 0; j < 2; j++) {
      const t = 2 * PI * r(), s = .05 + .11 * r(), q = .52 + .2 * r()
      const u = x + cos(t) * b * q, v = y + sin(t) * h * q
      if (u - s > a0 && u + s < a1 && v - s > y0 && v + s < y1) laguna(g, r, u, v, s * 1.5, s, c, d)
    }
  }
}

// Remiendo de mortero: el mismo contorno, a ras y sin sombra de canto.
export const parche = (g, x, y, b, h, c, d, semilla) => laguna(g, random(round(semilla * 977) + 11), x, y, b, h, c, d, false)
