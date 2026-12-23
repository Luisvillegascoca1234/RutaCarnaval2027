import { random } from './path'

// Materiales del atlas del centro calculados punto a punto. u y v van de 0 a 1,
// con v hacia abajo. Las tramas de muro casan por los cuatro bordes porque se
// repiten en paños grandes; por eso no llevan ninguna mancha reconocible.
const { sin, cos, PI, abs, min, max, floor } = Math
const LADO = 384

const azar = new Float32Array(256), orden = new Uint8Array(256)
{
  const r = random(48611)
  for (let i = 0; i < 256; i++) {
    azar[i] = r()
    orden[i] = i
  }
  for (let i = 255; i > 0; i--) {
    const j = floor(r() * (i + 1)), t = orden[i]
    orden[i] = orden[j]
    orden[j] = t
  }
}
const suerte = (n) => azar[orden[n & 255]]
const mezcla = (a, b, t) => a + (b - a) * t
const paso = (a, b, x) => {
  const t = min(1, max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
// Ruido suave sobre una red de p × q nudos que se cierra sobre sí misma.
function ruido(x, y, p, q, s) {
  const i = floor(x), j = floor(y)
  let a = x - i, b = y - j
  a *= a * (3 - 2 * a)
  b *= b * (3 - 2 * b)
  const I = ((i % p) + p) % p, J = ((j % q) + q) % q
  const f = orden[(J + s * 31) & 255], g = orden[(((J + 1) % q) + s * 31) & 255], K = (I + 1) % p
  return mezcla(
    mezcla(azar[orden[(I + f) & 255]], azar[orden[(K + f) & 255]], a),
    mezcla(azar[orden[(I + g) & 255]], azar[orden[(K + g) & 255]], a), b)
}
function octavas(u, v, p, q, n, s) {
  let t = 0, k = .5, suma = 0
  for (let i = 0; i < n; i++, p *= 2, q *= 2, k *= .5) {
    t += k * ruido(u * p, v * q, p, q, s + i)
    suma += k
  }
  return t / suma
}
// Campos comunes a todas las celdas. Calcularlos una vez en lugar de punto por
// punto deja el atlas en una fracción del tiempo. Se sueltan al terminar.
// Los generadores ceden cada pocas filas para que quien pinta reparta el trabajo.
let campo, fino, relieve
export function* prepararCampos() {
  campo = new Float32Array(256 * 256)
  fino = new Float32Array(LADO * LADO)
  relieve = new Float32Array(LADO * LADO)
  for (let j = 0, k = 0; j < 256; j++) {
    for (let i = 0; i < 256; i++, k++) campo[k] = octavas(i / 256, j / 256, 4, 4, 5, 1)
    if (j % 8 === 7) yield
  }
  for (let j = 0, k = 0; j < LADO; j++) {
    for (let i = 0; i < LADO; i++, k++) fino[k] = ruido(i / 2, j / 2, 192, 192, 8)
    if (j % 16 === 15) yield
  }
  for (let j = 0, k = 0; j < LADO; j++) for (let i = 0; i < LADO; i++, k++)
    relieve[k] = fino[k] - fino[((j + 1) % LADO) * LADO + ((i + 1) % LADO)]
}
export function soltarCampos() {
  campo = fino = relieve = null
}
// p y q múltiplos de 4 para que la mancha case en los bordes de la celda.
const manchas = (u, v, p, q, s) => campo[(((v * q * 64 + s * 91) & 255) << 8) + ((u * p * 64 + s * 37) & 255)]
const punto = (u, v, s) => ((v * LADO + s * 71) | 0) % LADO * LADO + ((u * LADO + s * 53) | 0) % LADO
const arena = (u, v, s) => fino[punto(u, v, s)]
// Relieve de grano: la diferencia entre dos puntos vecinos hace de luz rasante.
const grano = (u, v, s) => 1.3 * relieve[punto(u, v, s)]
const golpes = (u, v, p, s, d = .55) => ruido(u * p, v * p, p, p, s) - ruido(u * p + d, v * p + d, p, p, s)

const o = [0, 0, 0]
const color = (c, k = 1) => {
  o[0] = c[0] * k
  o[1] = c[1] * k
  o[2] = c[2] * k
}
const sobre = (c, t, k = 1) => {
  o[0] = mezcla(o[0], c[0] * k, t)
  o[1] = mezcla(o[1], c[1] * k, t)
  o[2] = mezcla(o[2], c[2] * k, t)
}
const luz = (k) => {
  o[0] *= k
  o[1] *= k
  o[2] *= k
}

// Vidrio con el cielo en lo alto y la acera de enfrente, sin detalle, abajo.
function vidrio(u, v, alto, medio, bajo, nubes, s) {
  const tejados = .56 + .11 * (ruido(u * 5, 0, 5, 1, s) - .5) + .035 * (ruido(u * 13, 0, 13, 1, s + 3) - .5)
  const t = paso(tejados - .05, tejados + .06, v)
  color(alto, 1 + .22 * paso(0, .5, v))
  if (nubes) {
    const n = paso(.47, .78, manchas(u + .12 * v, v, 4, 4, s + 7))
    sobre([198, 209, 214], n * nubes * (1 - t))
  }
  sobre(medio, t)
  sobre(bajo, t * paso(tejados + .1, 1, v))
  // Reflejo sesgado, polvo pegado al marco y el rastro del último trapo.
  luz(1 + .1 * paso(.1, 0, abs(u + .34 * v - .47)) + .06 * paso(.05, 0, abs(u + .34 * v - .68)))
  const borde = min(u, 1 - u, (1 - v) * .9, v + .03)
  const polvo = paso(.1, 0, borde + .03 * manchas(u, v, 12, 12, s + 5)) * .2 + .07 * paso(.5, .85, manchas(u, v, 8, 4, s + 11)) + .14 * paso(.88, 1, v)
  sobre([151, 143, 128], polvo * (.75 + .5 * manchas(u, v, 64, 64, s)))
}

function tela(u, v, pliegues, s) {
  const x = u * pliegues + 1.7 * ruido(u * 6, v * .6, 6, 2, s) + .35 * v * (ruido(u * 9, 1, 9, 2, s + 2) - .5)
  const f = x - floor(x), hondo = .55 + .45 * suerte(floor(x) + s * 7)
  // Un pliegue es ancho y claro a un lado y cae de golpe en sombra al otro.
  return 1 - hondo * (.62 * paso(.52, .93, f) + .2 * paso(.2, 0, f)) - .1 * abs(v - .45)
}

// Seis huecos de Oruro: terroso y rosado, con alguna pieza más cocida. Tono y
// aparejo leídos en las medianeras de Rodríguez 557 y Velasco Galvarro 913.
const LADRILLOS = [[177, 124, 102], [187, 137, 115], [164, 112, 92], [180, 140, 122], [171, 128, 111], [179, 114, 90], [191, 146, 124], [168, 119, 99]]
const TRABA = [0, .5, .05, .54, -.04, .47, .02, .55, -.03, .49, .06, .52, -.05, .5]
const HILADAS = [0, .52, .21, .7, .37, .88, .11, .6, .31]
const CALIZA = [[227, 225, 218], [216, 213, 205], [234, 231, 223], [207, 205, 199], [222, 217, 207]]

// Filo de una pieza de muro: luz en los cantos altos y sombra en los bajos.
function bisel(a, b, A, B, t) {
  let k = 0
  if (b < t) k += 1 - b / t
  if (a < t) k += .6 - .6 * a / t
  if (B - b < t) k -= 1 - (B - b) / t
  if (A - a < t) k -= .6 - .6 * (A - a) / t
  return k
}

const VETA = [[73, 41, 29], [126, 73, 47], [158, 97, 63]]
function madera(u, v, x, y, s) {
  // x corre a través de la fibra y y a lo largo, en puntos de la celda.
  const torcida = x + 5 * ruido(x / 40, y / 90, 10, 5, s) + 9 * ruido(x / 130, y / 210, 3, 2, s + 4)
  const anillo = ruido(torcida / 3.1, y / 150, 124, 3, s + 1), fina = ruido(torcida / 1.05, y / 34, 250, 12, s + 2)
  const t = .55 * anillo + .45 * fina
  color(VETA[1], .9 + .2 * ruido(x / 60, y / 60, 7, 7, s + 6))
  sobre(VETA[0], .72 * paso(.5, .2, t))
  sobre(VETA[2], .7 * paso(.55, .85, t))
}

const chapa = (u, v, s) => 1 + .06 * (manchas(u, v, 4, 4, s) - .5) + .07 * grano(u, v, s + 5)
const OXIDO = [128, 74, 44]

export const materiales = {
  cristal(u, v) {
    vidrio(u, v, [50, 63, 76], [27, 31, 36], [38, 41, 44], .1, 3)
  },
  verde(u, v) {
    vidrio(u, v, [54, 98, 93], [30, 62, 60], [52, 91, 85], .22, 21)
  },
  espejo(u, v) {
    vidrio(u, v, [70, 104, 125], [38, 57, 70], [62, 79, 91], .32, 40)
  },
  visillo(u, v) {
    const x = u * 384, y = v * 384
    const f = tela(u, v, 23, 9)
    color([229, 222, 207], .5 + .5 * f)
    // Trama del encaje y cenefa calada. Lo que se transparenta es más oscuro.
    const punto = (.5 + .5 * sin(x * .9)) * (.5 + .5 * sin(y * .9))
    luz(1 - .1 * punto)
    const X = ((x + 24) % 48) - 24, Y = (y % 62) - 31
    if (X * X + Y * Y < 290) luz(1 + .07 * paso(2.4, 0, abs(Math.sqrt(X * X + Y * Y * .64) - 9 - 4 * cos(5 * Math.atan2(Y, X)))))
    const bajo = y - 322 - 6 * abs(sin(x * PI / 32))
    if (bajo > 0) luz(1 - .2 * paso(3, 0, abs(bajo - 5)) - .24 * (.5 + .5 * cos(x * PI / 8)) * paso(9, 14, bajo) * paso(36, 30, bajo))
    luz(1 - .55 * paso(13, 5, y))
    luz(.9 + .18 * paso(.24, 0, abs(u + .4 * v - .45)))
    sobre([60, 68, 76], .2 + .1 * v)
  },
  cortina(u, v) {
    const lado = min(u, 1 - u), abierta = .305 - .02 * paso(.05, .8, v) + .004 * sin(v * 11 + (u < .5 ? 0 : 2))
    materiales.cristal(u, v)
    luz(.72 + .28 * v)
    if (lado < abierta) {
      const f = tela(lado, v, 27, u < .5 ? 5 : 14)
      color([188, 177, 158], (.4 + .56 * f) * (.86 + .14 * paso(0, .12, abierta - lado)))
      luz(1 + .06 * grano(u, v, 8) - .4 * paso(.05, 0, v))
      sobre([52, 58, 66], .14)
    } else luz(1 - .45 * paso(.05, 0, lado - abierta))
  },
  oficina(u, v) {
    materiales.cristal(u, v)
    luz(.8)
    const y = v * 384, fin = 290 + 4 * u
    if (y < fin) {
      const n = floor(y / 10), f = y / 10 - n, caida = suerte(n * 5 + 3)
      const l = f + .05 * (caida - .5)
      color([160, 156, 146], .6 + .42 * paso(0, .3, l) - .26 * paso(.45, .74, l) + .06 * (caida - .5))
      if (l > .76) sobre([38, 42, 47], .85)
      luz(1 - .12 * paso(.25, 1, abs(u - .5) * 2) + .07 * (ruido(u * 30, n, 30, 40, 6) - .5))
      for (const k of [.13, .5, .87]) if (abs(u - k) < .004) sobre([184, 179, 167], .8)
      if (y < 14) color([150, 147, 139], .7 + .3 * paso(0, 5, y))
    } else if (y < fin + 6) color([178, 173, 163], .8)
    else luz(1 - .4 * paso(18, 0, y - fin - 6))
    luz(1 + .12 * paso(.12, 0, abs(u + .34 * v - .47)))
  },
  malla(u, v) {
    // Cortina enrollable de varilla: se adivina el local oscuro por detrás.
    const x = u * 16, y = v * 32, j = floor(y)
    color([31, 31, 33], .75 + .5 * manchas(u, v, 4, 4, 2) + .3 * paso(.35, .1, abs(v - .3)))
    const onda = .26 * cos(2 * PI * (x + (j % 2) * .5)), d = abs(y - j - .5 - onda)
    const varilla = paso(.2, .1, d)
    sobre([56, 55, 54], paso(.34, .18, abs(y - j - .62 - onda)) * .5, .5)
    sobre([171, 168, 158], varilla, .74 + .4 * paso(.12, -.1, y - j - .5 - onda) + .16 * grano(u, v, 4))
    const g = x * 2 - floor(x * 2)
    if (abs(g - .5) > .44) sobre([128, 125, 118], varilla * .7)
    sobre(OXIDO, .35 * varilla * paso(.6, .78, manchas(u, v, 8, 8, 9)))
  },
  madera(u, v) {
    const x = u * 384, y = v * 384, k = x < 192 ? 0 : 1, a = x - 13 - 189 * k
    const j = min(2, max(0, floor((y - 7) / 124))), b = y - 13 - 124 * j
    const dentro = min(a, 169 - a, b, 111 - b)
    const travesano = dentro < 0 && (b < 0 || b > 111) && a > 0 && a < 169
    if (travesano) madera(u, v, y, x, 3 + k)
    else madera(u, v, x, y, dentro > 13 ? 8 + j + 3 * k : 2 + k)
    luz(1.06)
    if (dentro > 0) {
      if (dentro < 3.2) luz(b < 3.2 || a < 3.2 ? .38 : .62)
      else if (dentro < 13) {
        const arriba = b === dentro, izquierda = a === dentro, bajo = 111 - b === dentro
        luz(arriba ? 1.13 : izquierda ? 1.05 : bajo ? .74 : .86)
      } else luz(1.02 + .13 * paso(16, 13, dentro) * (b < 60 ? 1 : -1))
    } else if (dentro > -2.4) luz(1.14)
    if (abs(x - 192) < 1.8) color([26, 15, 11])
    else if (abs(x - 192) < 4.5) luz(x < 192 ? .8 : 1.2)
    // Barniz comido por el sol y por los zapatos.
    const gasto = paso(.5, .74, manchas(u, v, 4, 4, 12)) * .22 + paso(.86, 1, v + .1 * (ruido(u * 24, v * 9, 24, 9, 3) - .5)) * .42
    sobre([171, 134, 104], gasto * (.5 + ruido(x / 2, y / 9, 192, 43, 8)) * .7)
  },
  porton(u, v) {
    const x = u * 384, y = v * 384, n = floor(x / 32), a = x - n * 32
    madera(u, v, x + 57 * n, y + 130 * suerte(n + 9), 4 + (n % 5))
    luz(.88 + .26 * suerte(n * 3 + 1))
    luz(1 + .2 * paso(5, 2.5, abs(a - 4)) - .3 * paso(26, 30, a))
    if (a < 1.7) color([23, 14, 11])
    // Peinazos clavados por detrás: sólo asoman las cabezas de los clavos.
    for (const h of [48, 192, 336]) for (const c of [9, 23]) {
      const d = Math.hypot(a - c, y - h - 3 * suerte(n + c))
      if (d < 2) color([48, 42, 40], y < h ? 1.6 : 1)
      else if (abs(a - c) < 1.5 && y > h && y < h + 40) sobre([44, 25, 20], .35 * (1 - (y - h) / 40))
    }
    const gasto = paso(.5, .76, manchas(u, v, 8, 4, 17)) * .24 + paso(.84, 1, v + .16 * (suerte(n + 4) - .5)) * .5
    sobre([166, 134, 108], gasto * (.45 + ruido(x / 2, y / 12, 192, 32, 5)) * .75)
  },
  metal(u, v) {
    // Calamina: dos planchas solapadas por celda y una fila de clavos por correa.
    const x = u * 18, onda = cos(2 * PI * x), lado = sin(2 * PI * x)
    color([200, 202, 202], .8 + .17 * onda - .12 * lado + .13 * paso(.8, 1, onda * .8 - lado * .6))
    luz(chapa(u, v, 6))
    const h = u * 2 - floor(u * 2)
    if (h < .012) luz(.52)
    else if (h < .03) luz(1.14)
    if (abs(v - .5) < .004) luz(.62)
    sobre(OXIDO, .42 * paso(.57, .8, manchas(u, v, 24, 8, 13)) * (.3 + .7 * ruido(u * 150, v * 30, 150, 30, 2)))
    const n = floor(x), clavo = x - n - .5
    if (n % 3 === 1) for (const f of [.24, .74]) {
      const b = (v - f) * 384, a = clavo * 21.3, baja = b - 3
      if (Math.hypot(a, b) < 2.7) color([112, 104, 98], b < 0 ? 1.35 : .8)
      else if (baja > 0 && baja < 58) sobre(OXIDO, .55 * paso(3.4, .6, abs(a + 1.2 * sin(baja * .12 + n))) * (1 - baja / 58))
    }
  },
  cortinaMetal(u, v) {
    const y = v * 35, n = floor(y), hundida = manchas(u, v, 4, 4, 8) - .5
    const f = y - n + .16 * hundida
    color([194, 193, 189], .62 + .5 * paso(.03, .3, f) - .1 * paso(.32, .6, f) - .34 * paso(.72, .97, f))
    luz((.96 + .09 * suerte(n + 40)) * (1 + .5 * hundida * .3) * chapa(u, v, 31))
    luz(1 + .05 * (ruido(u * 14, n * 3, 14, 105, 3) - .5))
    // Roces de subir y bajar, óxido en las guías y barro en el último metro.
    sobre([126, 122, 118], .24 * paso(.62, .9, ruido(u * 190, v * 7, 190, 7, 7)) * ruido(u * 9, v * 3, 9, 3, 12))
    const orilla = min(u, 1 - u)
    luz(1 - .34 * paso(.035, 0, orilla))
    sobre(OXIDO, (.5 * paso(.09, 0, orilla) + .55 * paso(.86, 1, v)) * paso(.44, .66, manchas(u, v, 24, 24, 19)))
    sobre([139, 126, 108], .4 * paso(.76, 1, v) * (.4 + .8 * manchas(u, v, 8, 8, 23)))
    luz(1 - .42 * paso(.1, 0, v))
  },
  cochera(u, v) {
    const x = u * 384, y = v * 384
    const a = abs(x - 4 - 125 * min(3, floor((x + 58) / 125))), b = abs(y - 4 - 123 * min(3, floor((y + 57) / 123)))
    const w = x / 15, f = w - floor(w)
    color([188, 187, 184], .84 + .2 * paso(.06, .3, f) - .3 * paso(.8, .98, f))
    luz(chapa(u, v, 11))
    const marco = min(a, b)
    if (marco < 5) {
      color([176, 174, 171], a < b ? .98 : 1.04)
      luz(chapa(u, v, 14))
      if (b < 5) luz(1.1 - .05 * ((y - 4 + 123) % 123 > 60 ? 1 : 0))
      if (marco > 3.6) luz(1.12)
    } else if (marco < 9) luz(.68 + .32 * paso(5, 9, marco))
    const s = Math.hypot(a - 0, b - 0)
    if (s < 3) luz(1.1)
    sobre(OXIDO, .55 * paso(.53, .74, manchas(u, v, 24, 16, 27)) * (.18 + .7 * paso(12, 3, marco) + .5 * paso(.86, 1, v)))
    sobre([140, 128, 111], .36 * paso(.8, 1, v) * (.4 + manchas(u, v, 12, 8, 29)))
    luz(1 - .3 * paso(.07, 0, v))
  },
  piedra(u, v) {
    const y = v * 9, j = floor(y), X = u * 4 + HILADAS[j], i = floor(X), id = (i % 4) + 4 * j + 60
    const a = (X - i) * 96, b = (y - j) * 42.67, n = 2.4 * (ruido(u * 90, v * 90, 90, 90, 5) - .5)
    const d = min(min(a, 96 - a), min(b, 42.67 - b)) + n
    color(CALIZA[floor(suerte(id) * 5)], .97 + .07 * suerte(id + 99))
    // Cara desbastada: golpes de puntero y poros, más hondos en unas piezas.
    const golpe = .5 + .8 * suerte(id + 33)
    luz(1 + .2 * golpe * golpes(u, v, 48, 3, .6) + .22 * golpe * golpes(u, v, 128, 7) + .16 * (manchas(u + .3 * suerte(id), v, 8, 8, 2) - .5))
    if (arena(u, v, 8) > .87) luz(.84)
    luz(1 + .1 * bisel(a, b, 96, 42.67, 6))
    const junta = paso(2.6, 1.1, d)
    sobre([150, 142, 131], junta, .78 + .2 * arena(u, v, 9) - .3 * paso(3, .5, b))
  },
  ladrillo(u, v) {
    const y = v * 14, j = floor(y), X = u * 10 + TRABA[j] + 10, i = floor(X), id = (i % 10) + 10 * j
    const a = (X - i) * 38.4, b = (y - j) * 27.43, n = 1.3 * (ruido(u * 96, v * 96, 96, 96, 4) - .5)
    const canto = min(a, 38.4 - a) + n, lecho = min(b, 27.43 - b) + n, d = min(canto, lecho)
    color(LADRILLOS[floor(suerte(id + 5) * 8)], .94 + .12 * suerte(id + 120))
    // Estrías de la extrusión y arenilla; sólo alguna pieza sale quemada.
    luz(1 + .03 * sin(b * 1.36 + suerte(id) * 6) + .1 * (manchas(u, v, 16, 16, 6) - .5) + .2 * grano(u, v, 3))
    if (suerte(id + 70) > .92) luz(.87)
    if (arena(u, v, 2) > .88) luz(.84)
    luz(1 + .09 * bisel(a, b, 38.4, 27.43, 2.6))
    // Mortero gris a ras, con rebabas, y huecos en sombra donde faltó mezcla.
    const rebaba = .34 * paso(.62, .8, manchas(u, v, 20, 28, 15)) * paso(6, 1.6, d)
    const junta = max(rebaba, paso(2.1, 1, d)), vacia = canto < lecho && suerte(id + 33) > .62 ? .42 : 0
    sobre([163, 152, 138], junta, .84 + .24 * arena(u, v, 10) - .3 * paso(2.6, .5, b) * (rebaba > .2 ? 0 : 1) - vacia)
  },
  estuco(u, v) {
    color([243, 240, 235])
    // Fratasado: grano de arena y pasadas de llana cruzadas, muy tendidas.
    const giro = manchas(u, v, 4, 4, 3)
    luz(1 + .1 * grano(u, v, 6) + .06 * (manchas(u + .06 * giro, v, 12, 28, 5) - .5))
    luz(1 + .05 * (manchas(u, v, 4, 4, 8) - .5))
    if (ruido(u * 96, v * 96, 96, 96, 9) > .9) luz(.95)
  },
  cemento(u, v) {
    color([242, 240, 236])
    luz(1 + .08 * (manchas(u, v, 4, 4, 1) - .5) + .07 * grano(u, v, 4) + .06 * golpes(u, v, 40, 7, .5))
    const poro = ruido(u * 128, v * 128, 128, 128, 11)
    if (poro > .89) luz(.9)
  },
  azulejos(u, v) {
    const x = u * 6, y = v * 6, i = floor(x), j = floor(y), id = i + 6 * j + 13
    const a = (x - i) * 64, b = (y - j) * 64, d = min(a, 64 - a, b, 64 - b)
    // Esmalte: cada pieza queda un pelo girada y devuelve otra luz.
    const brillo = (suerte(id) - .5) * (a - 32) / 32 + (suerte(id + 50) - .5) * (b - 32) / 32
    color([236, 235, 230], .955 + .05 * suerte(id + 90) + .045 * brillo)
    luz(1 + .1 * (paso(4.4, 2.2, b) + .6 * paso(4.4, 2.2, a)) - .13 * (paso(4.4, 2.2, 64 - b) + .6 * paso(4.4, 2.2, 64 - a)))
    sobre([176, 170, 158], paso(1.9, .9, d), .84 + .3 * manchas(u, v, 24, 24, 6))
  },
  baldosa(u, v) {
    const x = u * 6, y = v * 6, i = floor(x), j = floor(y), id = i + 6 * j + 140
    const a = (x - i) * 64, b = (y - j) * 64, d = min(a, 64 - a, b, 64 - b) + .7 * (ruido(u * 96, v * 96, 96, 96, 2) - .5)
    // Gres mate: aguas distintas en cada losa y chispas de la pasta.
    const q = suerte(id), agua = manchas(q < .5 ? u + q : v + q, q < .5 ? v : u, 8, 16, 4 + (id % 3))
    color([224, 219, 210], .945 + .06 * suerte(id + 31) + .17 * (agua - .5))
    sobre([198, 186, 168], .3 * paso(.56, .72, agua))
    luz(1 + .055 * grano(u, v, 5))
    luz(1 + .05 * paso(4, 2, b) - .08 * paso(4, 2, 64 - b))
    sobre([148, 140, 128], paso(1.7, .7, d), .8 + .3 * manchas(u, v, 32, 32, 9))
  },
  lona(u, v) {
    const x = u * 384, y = v * 384
    color([246, 244, 238])
    luz(1 + .035 * sin(x * 1.57) * (y % 4 < 2 ? 1 : -1))
    luz(1 + .16 * (manchas(u, v, 8, 4, 5) - .5) - .07 * paso(.6, .95, sin(u * 2 * PI * 4 + 2 * v)))
    const paneo = x % 96
    if (paneo < 2.4) luz(.84)
    else if (paneo < 6) luz(1.03)
    luz(1 - .32 * paso(.09, 0, v) - .1 * paso(.9, 1, v))
    if (abs(y - 360) < 1.3 && x % 7 < 4) luz(.84)
    sobre([170, 156, 132], .3 * paso(.55, .85, manchas(u, v, 4, 4, 16)))
  },
}

// El teléfono dibuja la celda a 144 puntos: se promedian cuatro muestras por
// punto en las que llevan juntas o varillas, para que no queden a saltos.
const LINEAS = new Set(['oficina', 'malla', 'madera', 'metal', 'cortinaMetal', 'piedra', 'ladrillo', 'azulejos', 'baldosa'])
export function* pintarMaterial(c, nombre, x0, y0, n) {
  const f = materiales[nombre], img = c.createImageData(n, n), d = img.data
  const m = n < 300 && LINEAS.has(nombre) ? 2 : 1, q = 1 / (m * m)
  for (let j = 0, k = 0; j < n; j++) {
    for (let i = 0; i < n; i++, k += 4) {
      let R = 0, G = 0, B = 0
      for (let t = 0; t < m; t++) for (let s = 0; s < m; s++) {
        f((i + (s + .5) / m) / n, (j + (t + .5) / m) / n)
        R += o[0]
        G += o[1]
        B += o[2]
      }
      d[k] = R * q
      d[k + 1] = G * q
      d[k + 2] = B * q
      d[k + 3] = 255
    }
    if (j % 8 === 7) yield
  }
  c.putImageData(img, x0, y0)
}
