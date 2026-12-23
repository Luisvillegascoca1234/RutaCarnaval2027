import { rotonda } from '../esquinaCircular'
import { escalonar } from '../escalonar'
import { tinte } from '../mierPetotPiezas'

// Esquina de planta curva. p.v son bandas de arriba abajo separadas por
// espacios: y0,y1[,desde,hasta]:color!op, con desde y hasta en gajos (0–12).
//   sin op, paño liso · l ladrillo · w vidriera · c cortina metálica
//   v losa volada (el cuarto número es el vuelo) · t tienda
export const curva = (v) => v.trim().split(/\s+/).map((t) => {
  const [, q, c, o = ''] = /^([\d.,]+):([\da-f]+)(?:!(\w))?$/.exec(t)
  return [q.split(',').map(Number), parseInt(c.length === 3 ? c.replace(/./g, '$&$&') : c, 16), o]
})
export function curvaSe(g, detalle) {
  const { paño, pasos, punto, losa } = rotonda(g), W = Math.hypot(punto(1)[0] - punto(0)[0], punto(1)[1] - punto(0)[1])
  const bandas = curva(g.p.v), fondos = escalonar(bandas.map(([[y0, y1, a = 0, b = pasos], , o]) => (!o || o === 'l' ? [a, b, y0, y1] : null)), .012)
  for (const [k, [[y0, y1, a = 0, b = pasos], c, o]] of bandas.entries()) {
    const y = (y0 + y1) / 2, h = y1 - y0, d = fondos[k]
    if (o === 'v') { if (!detalle) losa(y0, h, a || .4, c); continue }
    for (let i = a; i < b; i++) {
      const l = paño(i)
      if (!detalle) {
        if (o === 'l') l.mosaico(W / 2, y, d, W + .01, h, c, 'ladrillo', 1.9, 1.9)
        else if (o === 'w') l.panel(W / 2, y, .02, W, h, 0xffffff, i % 3 ? 'visillo' : 'cristal')
        else if (o === 'c') l.panel(W / 2, y, .02, W, h, c, 'cortinaMetal')
        else if (o === 't') l.panel(W / 2, y, .02, W, h, 0xffffff, 'abarrotes')
        else l.panel(W / 2, y, d, W + .01, h, c, 'cemento')
      } else if (o === 'w') {
        for (const t of [0, .7, 1]) l.panel(W / 2, y0 + h * t, .05, W, .06, c)
        l.panel(0, y, .05, .06, h, c)
        if (i === b - 1) l.panel(W, y, .05, .06, h, c)
      } else if (o === 'c' && i % 3 === 0) l.panel(0, y, .04, .08, h, tinte(c, .6))
    }
  }
}
export const piezasCurvas = { curvaSe }
