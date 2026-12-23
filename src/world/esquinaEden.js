import { HIERRO, MOLDURA, PIEDRA, SILLAR, TABLA } from './materia'
import { arcoEsquina } from './esquinaCircular'

const hueso = MOLDURA | 0xf3e6d3, sombra = MOLDURA | 0xb5a998, hierro = HIERRO | 0x363537
const piedra = SILLAR | 0xb4bcb6, marco = TABLA | 0x805b3e, azul = 0x264551
const lados = [-1, 1]

// Bolívar y Presidente Montes. El acceso está cortado a 45°, pero la
// carpintería del piso alto, el balcón y las dos cornisas giran sobre él.
// La cuerda de la puerta sigue siendo el límite transitable de la esquina.
export function esquinaEden(g, detalle) {
  const { W, box, panel, line, quad, ring, frame } = g
  const centro = W / 2
  const { punto, pasos } = arcoEsquina(W, 2.6, 16)
  const vertice = (i, y, vuelo) => {
    const [x, d] = punto(i, vuelo)
    return [x, y, d]
  }
  function faja(abajo, arriba, vuelo, color, fondo = 0) {
    for (let i = 0; i < pasos; i++) {
      const a = vertice(i, abajo, vuelo), b = vertice(i + 1, abajo, vuelo)
      const c = vertice(i + 1, arriba, vuelo), d = vertice(i, arriba, vuelo)
      quad(a, b, c, d, color)
      if (vuelo > fondo) {
        quad(a, vertice(i, abajo, fondo), vertice(i + 1, abajo, fondo), b, color)
        quad(d, c, vertice(i + 1, arriba, fondo), vertice(i, arriba, fondo), color)
      }
    }
  }

  if (!detalle) {
    panel(centro, 2.8, .01, W, 5.6, piedra)
    panel(centro, 2.23, .056, 2.23, 4.2, 0x1c2c25)
    panel(centro, 2.24, .066, 2.075, 4.083, 0xb7c7bb, 'verde')
    frame(centro, 2.225, .214, 2.236, 4.18, hueso, .132, .195)
    for (const lado of lados) {
      box(centro + lado * 1.526, .592, .064, .606, 1.08, .129, PIEDRA | 0x9d9484)
      box(centro + lado * 1.526, 1.135, .087, .606, .137, .179, sombra)
    }
    // Dos machones y tres paños tangentes, con la hoja central más ancha.
    faja(5.55, 10.25, 0, piedra)
    faja(5.43, 5.56, 1.06, sombra)
    faja(5.55, 5.735, 1.16, hueso)
    faja(10.01, 10.241, .414, hueso)
    faja(10.24, 10.68, .553, 0xfff6e5)
    faja(10.68, 10.858, .712, hueso)
    faja(10.858, 11.568, .045, azul)
    faja(11.556, 11.736, .413, hueso)
    faja(11.728, 12.679, .015, azul)
    faja(12.677, 12.965, .342, hueso)
    const cierre = (i, f) => {
      const [x, d] = punto(i)
      return [centro + (x - centro) * f, 12.96 + (1 - f) * 2.91, -1.46 + (d + 1.46) * f]
    }
    for (let i = 0; i < pasos; i++) {
      for (const [a, b] of [[1, .86], [.86, .56], [.56, .096]]) {
        quad(cierre(i, a), cierre(i + 1, a), cierre(i + 1, b), cierre(i, b),
          i % 2 ? 0x8498aa : 0x95a6b4)
      }
    }
    g.round(centro, 15.526, 15.927, -1.46, .53, hierro, .067, 12)
    for (const i of [1, 5, 11, 15]) {
      const [x, d] = punto(i, .54)
      box(x, 5.234, d, .317, .431, .471, hueso)
      box(x, 4.979, d - .109, .234, .142, .282, sombra)
    }
  }

  for (const [a, b] of [[2, 5.6], [5.6, 10.4], [10.4, 14]]) {
    const cara = g.plano(...punto(a, .089), ...punto(b, .089))
    const x = cara.W / 2
    if (!detalle) {
      cara.panel(x, 7.421, 0, cara.W, 2.92, marco)
      cara.panel(x, 7.421, .018, cara.W - .14, 2.732, 0xf7eee1, 'visillo')
    } else {
      cara.frame(x, 7.421, .109, cara.W - .12, 2.748, marco, .063, .102)
      for (const y of [6.71, 7.866, 8.569]) cara.panel(x, y, .118, cara.W, .058, marco)
      for (const f of [.25, .5, .75]) cara.panel(cara.W * f, 7.42, .121, .033, 2.752, marco)
    }
  }

  if (!detalle) return
  for (const y of [5.828, 8.918, 9.028, 9.846, 10.36, 10.52, 11.473, 12.76]) {
    const vuelo = y < 9.9 ? .174 : y < 10.8 ? .583 : y < 12 ? .133 : .379
    faja(y, y + .054, vuelo, hueso, vuelo - .11)
  }
  for (let i = 0; i < pasos; i++) {
    const tramo = g.plano(...punto(i, 1.025), ...punto(i + 1, 1.025))
    tramo.railing(tramo.W / 2, 5.738, 0, tramo.W, .824, hierro, true)
    if (i % 4 === 0) {
      const [x, d] = punto(i, .105)
      box(x, 11.946, d, .067, 1.836, .067, 0x726b5e)
    }
  }
  for (const i of [0, 4, 12, 16]) {
    const [x, d] = punto(i, 1.025)
    box(x, 6.135, d, .22, .925, .223, hueso)
    box(x, 6.632, d, .269, .114, .266, hueso)
    box(x, 5.852, d, .292, .204, .286, hueso)
  }
  // Letras verdes recortadas, sin caja. Escarapela sobre la cancela.
  const trazo = (x, y, u, v) => {
    line(centro + x, y - .035, centro + u, v - .035, .193, .179, 0x3b4231)
    line(centro + x, y, centro + u, v, .217, .124, 0xaeca45)
  }
  for (const x of [-.89, .271]) {
    trazo(x - .259, 4.958, x, 4.709)
    trazo(x, 4.709, x + .304, 5.122)
  }
  trazo(-.492, 4.691, -.188, 5.128)
  trazo(.55, 4.712, .899, 5.111)
  trazo(.899, 5.111, 1.181, 4.715)
  for (const [r, color] of [[.435, 0xc83832], [.299, 0xffc637], [.17, 0x37774c]]) {
    ring(centro, 3.088, .15 - r * .078, r - .149, r - .149, .152, color, 28)
  }
  for (const lado of lados) {
    line(centro, 2.933, centro + lado * .256, 2.198, .102, .135, 0xb22e2d)
    ring(centro + lado * 1.105, 4.249, .237, .118, .162, .071, hueso)
    box(centro + lado * 1.058, 1.316, .233, .076, 2.315, .095, hierro)
    box(centro + lado * .806, 9.44, .863, .038, 2.37, .045, hierro, -.56)
    g.flag(centro + lado * .806, 9.956, 1.21, -.875, .631,
      lado < 0 ? [0xe7b92b, 0x274992, 0xb52428] : [0x31518d, 0xfff6ed, 0xcb3435])
  }
  g.grille(centro, 1.296, .231, 2.09, 2.26, .321, 0xd5d2c8)
  box(centro, 2.466, .252, 2.211, .071, .099, hierro)
}

// Cartel con canto oscuro, borde dorado y cinco letras sobre discos,
// separado de la cúpula. Se lee desde la recova y al andar por Bolívar.
export function rotuloEden(g, detalle, x) {
  const { ring, label, quad, box } = g
  const oro = 0xecc78c, fondo = 0x203948
  if (!detalle) {
    const vertices = [[-2.66, -.18], [-2.66, .28], [0, 1.258], [2.66, .28], [2.66, -.18], [0, -1.258]]
    for (let i = 0; i < vertices.length; i++) {
      const p = (j, d) => [x + vertices[j % 6][0], 14.31 + vertices[j % 6][1], d]
      quad(p(i, .153), p(i + 1, .153), [x, 14.31, .153], [x, 14.31, .153], fondo)
      quad(p(i, .153), p(i, -.31), p(i + 1, -.31), p(i + 1, .153), 0x423a32)
    }
    for (const s of lados) box(x + s * 1.399, 14.25, -.291, .069, 2.268, .113, hierro)
    ring(x, 14.31, .166, 0, 0, .766, oro, 28)
    ring(x, 14.31, .177, .81, .81, .04, oro, 28)
    return
  }
  label('Edén', x, 14.294, .207, 1.296, .367, fondo)
  label('Plaza', x - 1.609, 14.342, .204, .99, .237, oro)
  for (const [i, letra] of [...'HOTEL'].entries()) {
    const a = x + (i - 2) * .553
    ring(a, 15.503, .17, 0, 0, .278, hueso, 16)
    ring(a, 15.503, .18, .243, .243, .033, hierro, 16)
    label(letra, a, 15.51, .196, .315, .312, fondo)
    const b = x + 1.165 + (i % 3) * .432 + (i > 2 ? .188 : 0)
    for (let j = 0; j < 5; j++) {
      const v = (k) => [b + .117 * Math.sin(k * Math.PI * .4), 14.486 - (i > 2 ? .35 : 0) + .117 * Math.cos(k * Math.PI * .4), .207]
      quad(v(j), v(j + 2), v(j + 3), v(j), oro)
    }
  }
}
