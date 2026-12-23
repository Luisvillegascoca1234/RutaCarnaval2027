import * as T from 'three'
import { isPhone } from './gpuMemory'
import { divideGrade } from './grade'
import { softenDistance } from './oruroHorizon'
import { random } from './path'
import { laminaHojas, laminaSuelo, manchaSuelo } from './jardineriaLaminas'

// Todo lo bajo que crece en Oruro: arbustos, setos y bolas recortadas, matas,
// flores, cactus, agaves, césped y tierra. Una malla y un material por celda:
// primero los cuerpos opacos, que dan la sombra, y detrás las hojas sueltas.
const { sin, cos, PI, hypot, max, min, abs, floor, ceil, round, sqrt } = Math
const TAU = 2 * PI
// La U del suelo cae fuera de las láminas: con ella el material sabe qué pintar.
const SUELO = 1
const color = new T.Color()

// Columna y fila de cada dibujo en la lámina de cuatro por cuatro.
const LAMINA = {
  cipres: [0, 0], hojaMata: [1, 0], ramaCipres: [2, 0], ramaCipres2: [3, 0],
  brote: [0, 1], brote2: [1, 1], brote3: [2, 1], broteFino: [3, 1],
  cesped: [0, 2], cesped2: [1, 2], paja: [2, 2], paja2: [3, 2],
  flores: [0, 3], rosas: [1, 3], cactus: [2, 3],
}
const casilla = ([c, f]) => [c / 4 + 0.003, 0.75 - f / 4 + 0.003, 0.244]
const madera = [0.753, 0.128, 0.119], penca = [0.878, 0.128, 0.119], seca = [0.753, 0.003, 0.119], lisa = [0.9, 0.04, 0.05]

// Tonos de las fotos llevados a febrero, con lluvia: verde hondo de ciprés,
// ligustro más claro y boj, siempre algo apagados por el polvo.
const ESPECIES = {
  cipres: { cuerpo: 'cipres', ramas: ['ramaCipres', 'ramaCipres2'], tonos: [0x949f73, 0x89986a, 0xa1a678, 0x829462], largo: 0.085, ancho: 0.13, lejos: 30, cerca: 80, tumbado: 1, hueco: 0.95, fondo: 0.02, sale: 0.24, paso: 0.6, tijera: true },
  ligustro: { cuerpo: 'hojaMata', ramas: ['brote', 'brote2', 'brote3'], tonos: [0x9fae77, 0xadb57c, 0x93a771, 0xb2b780], largo: 0.24, ancho: 0.19, lejos: 22, cerca: 64, tumbado: 1.05, hueco: 0.84, fondo: 0.07, sale: 0.5, paso: 0.9, tijera: true },
  boj: { cuerpo: 'hojaMata', ramas: ['broteFino', 'brote3'], tonos: [0x99ab74, 0xa7b37b, 0x8da46e], largo: 0.13, ancho: 0.13, lejos: 22, cerca: 72, tumbado: 1.1, hueco: 0.9, fondo: 0.04, sale: 0.42, paso: 0.75, tijera: true },
  tola: { cuerpo: 'cipres', ramas: ['broteFino', 'ramaCipres'], tonos: [0xa3a67c, 0x989e78, 0xb1ae86], largo: 0.2, ancho: 0.16, lejos: 20, cerca: 16, tumbado: 0.7, hueco: 0.8, fondo: 0.08, paso: 0.8 },
}

// Bajo la tijera los brotes largos quedan a medio crecer.
const especieLarga = (esp) => esp.largo > 0.22
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unidad = (a) => {
  const l = hypot(...a) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}

export class Vivero {
  movil = isPhone()
  p = []
  n = []
  c = []
  u = []
  i = []
  hojas = []
  cerca = []
  punto(p, n, r, g, b, u, v) {
    this.p.push(p[0], p[1], p[2])
    this.n.push(n[0], n[1], n[2])
    this.c.push(r, g, b)
    this.u.push(u, v)
    return this.p.length / 3 - 1
  }

  // Lo menudo sólo existe en el nivel de detalle cercano.
  alAcercarse(dibujar) {
    this.cerca.push(dibujar)
  }

  // Lámina curva de una hoja, un brote o una mata: nace en el pie, sigue la
  // dirección y cae por su peso. La luz viene de la normal del conjunto.
  lamina(pie, dir, largo, ancho, giro, normal, [u0, v0, l], tono, { caida = 0, tramos = 1, abajo = 0.62, punta = 1, traves, abanico = this.movil } = {}) {
    const lado = unidad(cruz(dir, abs(dir[1]) > 0.96 ? [1, 0, 0] : [0, 1, 0]))
    const otro = cruz(dir, lado), cg = cos(giro), sg = sin(giro)
    const w = [0, 1, 2].map((k) => (traves ? traves[k] : lado[k] * cg + otro[k] * sg) * ancho * 0.5)
    // La hierba, y en el teléfono toda ramilla, son tres vértices: el dibujo se abre desde el pie.
    if (abanico && tramos === 1 && !traves) {
      const a = this.punto(pie, normal, tono[0] * abajo, tono[1] * abajo, tono[2] * abajo, u0 + l / 2, v0)
      const q = [0, 1, 2].map((k) => pie[k] + dir[k] * largo - (k === 1 ? caida * largo : 0))
      for (const s of [-1, 1]) this.punto(q.map((x, k) => x + s * w[k] * punta), normal, tono[0] * 1.12, tono[1] * 1.12, tono[2] * 1.12, u0 + (l * (1 + s)) / 2, v0 + l)
      this.hojas.push(a, a + 2, a + 1)
      return
    }
    let previo = -1
    for (let k = 0; k <= tramos; k++) {
      const t = k / tramos, s = largo * t, baja = caida * largo * t * t, f = abajo + (1.12 - abajo) * t
      const q = [pie[0] + dir[0] * s, pie[1] + dir[1] * s - baja, pie[2] + dir[2] * s]
      const e = 1 + (punta - 1) * t, v = v0 + l * t
      const a = this.punto([q[0] - w[0] * e, q[1] - w[1] * e, q[2] - w[2] * e], normal, tono[0] * f, tono[1] * f, tono[2] * f, u0, v)
      this.punto([q[0] + w[0] * e, q[1] + w[1] * e, q[2] + w[2] * e], normal, tono[0] * f, tono[1] * f, tono[2] * f, u0 + l, v)
      if (previo >= 0) this.hojas.push(previo, previo + 1, a + 1, previo, a + 1, a)
      previo = a
    }
  }

  // Cuerpo cerrado entre esfera y caja, algo irregular. `forma` 2 es una
  // bola; 5, un dado de cantos blandos. La lámina se repite cada `paso`
  // metros, girada al azar, para que la hoja conserve su tamaño.
  cuerpo(centro, medio, forma, giro, tile, tono, { rugoso = 0.05, semilla = 1, n = 4, oscuro = 0.5, paso = 0.6 } = {}) {
    const [u0, v0, l] = tile, cg = cos(giro), sg = sin(giro), menor = min(...medio)
    const caras = [[0, 1, 2, 1], [0, 1, 2, -1], [2, 1, 0, 1], [2, 1, 0, -1], [0, 2, 1, 1]]
    // Con lados largos el redondeo sólo afecta a los extremos.
    const largos = medio.map((m) => max(1, m / menor))
    const cortes = medio.map((m, k) => {
      const q = max(1, min(16, round((2 * m) / paso))), extremo = max(1, ceil(n / (largos[k] > 1.5 ? 3 : q)))
      return Array.from({ length: q }, (_, i) => [-1 + (2 * i) / q, 2 / q, i === 0 || i === q - 1 || largos[k] < 1.5 ? extremo : 1])
    })
    let azar = floor(abs(semilla) * 977) + 5
    for (const [a, b, c, signo] of caras) for (const [a0, al, an] of cortes[a]) for (const [b0, bl, bn] of cortes[b]) {
      const inicio = this.p.length / 3
      azar = (azar * 1103 + 12345) % 65536
      const gira = (azar >> 6) & 3
      for (let j = 0; j <= bn; j++) for (let i = 0; i <= an; i++) {
        const d = [0, 0, 0]
        d[a] = a0 + (al * i) / an
        d[b] = b0 + (bl * j) / bn
        d[c] = signo
        const e = d.map((x, k) => Math.sign(x) * max(0, 1 - (1 - abs(x)) * largos[k]))
        const m = (abs(e[0]) ** forma + abs(e[1]) ** forma + abs(e[2]) ** forma) ** (1 / forma)
        const o = d.map((x, k) => x - (e[k] - e[k] / m) / largos[k])
        let normal = unidad(e.map((x, k) => (Math.sign(x) * abs(x / m) ** (forma - 1)) / min(medio[k], menor * 1.6)))
        const P = o.map((x, k) => x * medio[k]), f3 = sin(P[0] * 4.7 + semilla) + sin(P[1] * 5.3 + semilla * 1.7) + sin(P[2] * 5.1 + semilla * 2.3)
        const bulto = rugoso * f3 * 0.6 * menor
        const x = P[0] + normal[0] * bulto, y = P[1] + normal[1] * bulto, z = P[2] + normal[2] * bulto
        const f = (oscuro + (1 - oscuro) * (0.5 + 0.5 * o[1])) * (1 + 0.06 * f3)
        normal = [normal[0] * cg + normal[2] * sg, normal[1], -normal[0] * sg + normal[2] * cg]
        const sol = f * (1.03 - 0.16 * normal[2])
        this.punto([centro[0] + x * cg + z * sg, centro[1] + y, centro[2] - x * sg + z * cg], normal,
          tono[0] * sol, tono[1] * sol, tono[2] * sol, u0 + l * [i / an, 1 - j / bn, 1 - i / an, j / bn][gira], v0 + l * [j / bn, i / an, 1 - j / bn, 1 - i / an][gira])
      }
      for (let j = 0; j < bn; j++) for (let i = 0; i < an; i++) {
        const k = inicio + j * (an + 1) + i
        this.i.push(k, k + 1, k + an + 2, k, k + an + 2, k + an + 1)
      }
    }
  }

  // Bulto bajo y redondo que sólo da fondo a una mata: trece vértices.
  cupula([x, y, z], radio, alto, giro, [u0, v0, l], tono, semilla = 0) {
    const inicio = this.p.length / 3, m = 6
    for (const [h, q, f] of [[0, 0.72, 0.45], [0.5, 1, 0.8]]) for (let k = 0; k < m; k++) {
      const a = giro + (k * TAU) / m, R = radio * q * (1 + 0.16 * sin(semilla + k * 2.3)), n = unidad([cos(a), h * 1.2 - 0.1, sin(a)])
      this.punto([x + cos(a) * R, y + alto * h, z + sin(a) * R], n, tono[0] * f, tono[1] * f, tono[2] * f, u0 + l * (0.5 + 0.48 * q * cos(a)), v0 + l * (0.5 + 0.48 * q * sin(a)))
    }
    const cima = this.punto([x, y + alto, z], [0, 1, 0], ...tono, u0 + l / 2, v0 + l / 2)
    for (let k = 0; k < m; k++) {
      const a = inicio + k, b = inicio + ((k + 1) % m)
      this.i.push(a, a + m, b + m, a, b + m, b, a + m, cima, b + m)
    }
  }

  // Hojas que asoman por toda la superficie de un cuerpo y rompen su silueta.
  // `parte` dice cuántas por metro cuadrado; las de cerca completan el follaje.
  pelo(centro, medio, forma, giro, esp, tonos, densidad, r, talla = 1) {
    const cg = cos(giro), sg = sin(giro)
    const area = 4 * (medio[0] * medio[1] + medio[1] * medio[2] + 0.7 * medio[0] * medio[2]) * (forma > 3 ? 1.6 : 1.05)
    const total = max(6, round(area * densidad))
    const [A, B, C] = [medio[1] * medio[2], 0.8 * medio[0] * medio[2], medio[0] * medio[1]]
    for (let k = 0; k < total; k++) {
      // Reparto por el área de cada cara para no dejar calvas en los setos.
      let o
      if (forma > 3) {
        const s = r() * (2 * A + B + 2 * C), a = 2 * r() - 1, b = 2 * r() - 1
        o = s < 2 * A ? [s < A ? 1 : -1, a, b] : s < 2 * A + B ? [a, 1, b] : [a, b, s < 2 * A + B + C ? 1 : -1]
        const e = [abs(o[0]), abs(o[1]), abs(o[2])].map((x, i) => max(0, 1 - (1 - x) * max(1, medio[i] / min(...medio))))
        const m = (e[0] ** forma + e[1] ** forma + e[2] ** forma) ** (1 / forma)
        o = o.map((x, i) => x - (Math.sign(x) * (e[i] - e[i] / m) * min(...medio)) / medio[i])
      } else {
        const y = 1 - 1.86 * ((k + r()) / total), a = k * 2.39996 + r(), q = sqrt(max(0, 1 - y * y))
        o = [cos(a) * q, y, sin(a) * q]
        const m = (abs(o[0]) ** forma + abs(o[1]) ** forma + abs(o[2]) ** forma) ** (1 / forma)
        o = o.map((x) => x / m)
      }
      let n = unidad(o.map((x, i) => (Math.sign(x) * abs(x) ** (forma - 1)) / medio[i]))
      const q = o.map((x, i) => x * max(medio[i] * esp.hueco - 0.01, medio[i] - esp.fondo - 0.022))
      const P = [centro[0] + q[0] * cg + q[2] * sg, centro[1] + q[1], centro[2] - q[0] * sg + q[2] * cg]
      n = [n[0] * cg + n[2] * sg, n[1], -n[0] * sg + n[2] * cg]
      // La tijera deja las hojas casi tumbadas sobre la cara; se escapa alguna.
      let t = unidad([r() - 0.5, r() * 0.9 - 0.12, r() - 0.5])
      const tum = esp.tumbado * (0.75 + 0.5 * r()), suelta = !esp.tijera || r() < 0.05, sale = suelta ? 0.55 : esp.sale * (0.7 + 0.8 * r())
      if (!suelta) {
        const c = t[0] * n[0] + t[1] * n[1] + t[2] * n[2]
        t = unidad(t.map((x, i) => x - n[i] * c))
      }
      const dir = unidad([n[0] * sale + t[0] * tum, n[1] * sale + t[1] * tum + (suelta ? 0.1 : 0), n[2] * sale + t[2] * tum])
      const luz = unidad([n[0] + (r() - 0.5) * 0.5, n[1] + 0.32, n[2] + (r() - 0.5) * 0.5])
      const largo = esp.largo * talla * (especieLarga(esp) ? 0.72 : 1) * (0.72 + 0.6 * r()), claro = (0.68 + 0.34 * (0.5 + 0.5 * o[1])) * (0.84 + 0.32 * r()) * (1.03 - 0.16 * n[2])
      const tono = tonos[floor(r() * tonos.length)]
      this.lamina(P, dir, largo, esp.ancho * talla * (0.8 + 0.4 * r()), r() * PI, luz,
        casilla(LAMINA[esp.ramas[floor(r() * esp.ramas.length)]]), [tono[0] * claro, tono[1] * claro, tono[2] * claro], { abajo: 0.6 })
    }
  }

  tallo(a, b, r0, r1, tono, lados = 4) {
    const eje = unidad([b[0] - a[0], b[1] - a[1], b[2] - a[2]])
    const x = unidad(cruz(eje, abs(eje[1]) > 0.96 ? [1, 0, 0] : [0, 1, 0])), z = cruz(eje, x)
    const k0 = this.p.length / 3, l = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    for (let k = 0; k <= lados; k++) {
      const g = (k * TAU) / lados, n = [0, 1, 2].map((j) => x[j] * cos(g) + z[j] * sin(g))
      for (const [q, w, v] of [[a, r0, 0], [b, r1, min(1, l * 2)]])
        this.punto([q[0] + n[0] * w, q[1] + n[1] * w, q[2] + n[2] * w], n, ...tono, madera[0] + (madera[2] * k) / lados, madera[1] + madera[2] * v)
      if (k < lados) this.i.push(k0 + 2 * k, k0 + 2 * k + 1, k0 + 2 * k + 3, k0 + 2 * k, k0 + 2 * k + 3, k0 + 2 * k + 2)
    }
  }

  // Bola, cúpula o dado de tijera. `y` es el pie; el tallo asoma si `pie` > 0.
  recortado(x, y, z, [rx, alto, rz], { especie = 'cipres', forma = 2.3, giro = 0, semilla = x * 7.3 + z * 3.1, pie = 0, talla = 1 } = {}) {
    const esp = ESPECIES[especie], r = random(abs(round(semilla * 131)) + 7)
    const base = tinte(esp.tonos[floor(r() * esp.tonos.length)], 0.9 + 0.2 * r())
    const tonos = [base, matiz(base, 1.16, 0.96), matiz(base, 0.86, 1.02), matiz(base, 1.06, 0.8)]
    const medio = [rx, alto / 2, rz], centro = [x, y + pie + alto / 2, z]
    if (pie > 0.02) this.tallo([x, y - 0.03, z], [x, y + pie + alto * 0.3, z], 0.035 + rx * 0.05, 0.03, tinte(0x9a8468))
    this.cuerpo(centro, medio.map((m) => max(m * esp.hueco, m - esp.fondo)), forma, giro, casilla(LAMINA[esp.cuerpo]), matiz(base, 0.95), { semilla: r() * 9, rugoso: forma > 3 ? 0.025 : 0.045, paso: esp.paso, n: (max(rx, alto / 2, rz) < 0.36 ? 3 : forma < 5 && max(rx, alto / 2, rz) > 0.62 ? 6 : 4) - (this.movil ? 1 : 0) })
    const s1 = floor(r() * 1e6), s2 = floor(r() * 1e6)
    this.pelo(centro, medio, forma, giro, esp, tonos, esp.lejos * (this.movil ? 0.5 : 1), random(s1), talla * (this.movil ? 1.3 : 1))
    this.alAcercarse((v) => v.pelo(centro, medio, forma, giro, esp, tonos, esp.cerca * (v.movil ? 0.25 : 0.82), random(s2), talla * (v.movil ? 1.2 : 1)))
  }

  // Seto entre dos puntos, con la tijera algo floja: ni la arista ni el
  // costado son rectos del todo.
  seto(a, b, ancho, alto, { especie = 'cipres', forma = 5, semilla = a[0] * 3.7 + a[2] * 5.3, talla = 1 } = {}) {
    const l = hypot(b[0] - a[0], b[2] - a[2]), giro = Math.atan2(-(b[2] - a[2]), b[0] - a[0])
    this.recortado((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, [l / 2, alto, ancho / 2], { especie, forma, giro, semilla, talla })
  }

  // Arbusto que abre en vaso desde varios pies, sin tijera: el de las
  // jardineras de Potosí. Tres masas oscuras dentro y brotes hacia arriba.
  vaso(x, y, z, alto, { ancho = alto * 0.92, especie = 'ligustro', semilla = x * 5.1 + z * 9.7, ralo = 0 } = {}) {
    const esp = ESPECIES[especie], r = random(abs(round(semilla * 113)) + 3)
    const base = tinte(esp.tonos[floor(r() * esp.tonos.length)], 0.92 + 0.2 * r())
    const tonos = [base, matiz(base, 1.14, 0.92), matiz(base, 0.84, 1.05), matiz(base, 1.05, 0.78)]
    const pies = 5 + floor(r() * 3), corteza = tinte(0xb09a7a), giro = r() * TAU, tallos = []
    const esc = min(1.15, 0.62 + alto * 0.32)
    for (let k = 0; k < pies; k++) {
      const a = giro + (k * TAU) / pies + (r() - 0.5) * 0.7, abre = ancho * (0.2 + 0.2 * r())
      const f = [x + cos(a) * 0.05 * alto, y - 0.02, z + sin(a) * 0.05 * alto]
      const h = [x + cos(a) * abre, y + alto * (0.5 + 0.2 * r()), z + sin(a) * abre]
      if (!this.movil || k % 2 === 0) this.tallo(f, h, 0.02 * esc, 0.008, corteza, 3)
      tallos.push([f, h, a])
    }
    for (let k = 0; k < 3; k++) {
      const a = giro + k * 2.1 + r(), d = ancho * 0.12, s = ancho * (0.16 + 0.03 * r())
      this.cuerpo([x + cos(a) * d, y + alto * (0.46 + (alto > 1.8 ? 0.04 : 0.05) * k), z + sin(a) * d], [s, min(alto * (0.16 + 0.03 * r()), alto > 1.8 ? ancho * 0.22 : 9), s], 2, r() * 6, casilla(LAMINA[esp.cuerpo]),
        matiz(base, alto > 1.8 ? 0.92 : 0.7), { rugoso: 0.13, semilla: r() * 9, oscuro: alto > 1.8 ? 0.6 : 0.42, n: alto > 1.3 && !this.movil ? 3 : 2 })
    }
    const brotes = (v, r, n) => {
      for (let k = 0; k < n; k++) {
        const [f, h, a0] = tallos[k % pies], t = 0.28 + 0.78 * sqrt(r()), a = a0 + (r() - 0.5) * 1.9
        const fuera = ancho * 0.36 * r() ** 0.7 * t
        const P = [x + (h[0] - x) * t * 0.55 + cos(a) * fuera, f[1] + (h[1] - f[1]) * t * (0.86 + 0.42 * r()), z + (h[2] - z) * t * 0.55 + sin(a) * fuera]
        const abre = (0.12 + 0.66 * r()) * (0.45 + fuera / (0.3 * ancho)) + (1 - t) * 0.35
        const dir = unidad([cos(a) * abre, 0.95, sin(a) * abre])
        const e = [(P[0] - x) / ancho, (P[1] - y - alto * 0.42) / alto, (P[2] - z) / ancho]
        const n1 = unidad([e[0] * 1.7 + (r() - 0.5) * 0.4, e[1] + 0.5, e[2] * 1.7 + (r() - 0.5) * 0.4])
        const claro = (0.58 + 0.5 * min(1, (P[1] - y) / alto)) * (0.84 + 0.32 * r()), tono = tonos[floor(r() * 4)]
        const sube = min(1, (y + alto * 1.02 - P[1]) / (alto * 0.3))
        const largo = esp.largo * esc * (1.15 + 0.6 * r()) * max(0.45, sube) * (v.movil ? 1.25 : 1)
        v.lamina(P, dir, largo, esp.ancho * esc * (1 + 0.4 * r()) * (v.movil ? 1.3 : 1), r() * PI, n1, casilla(LAMINA[esp.ramas[floor(r() * esp.ramas.length)]]),
          tono.map((q) => q * claro), { caida: 0.08 * r(), abajo: 0.55 })
      }
    }
    const cuantos = (1 - ralo) * (54 + 46 * ancho * alto) * (alto > 1.8 ? 1.2 : 1), s1 = floor(r() * 1e6), s2 = floor(r() * 1e6)
    brotes(this, random(s1), round(cuantos * (this.movil ? 0.32 : 0.6)))
    this.alAcercarse((v) => brotes(v, random(s2), round(cuantos * (v.movil ? 0.35 : 1.2))))
  }

  // Mata que se descuelga de un muro. `mira` apunta hacia la calle.
  colgante(x, y, z, radio, largo, [mx, mz], { semilla = x * 4.7 + z * 8.3 } = {}) {
    const esp = ESPECIES.ligustro, r = random(abs(round(semilla * 101)) + 11), pies = 5 + floor(r() * 3)
    const ramas = Array.from({ length: pies }, (_, k) => {
      const t = ((k + r()) / pies) * 2 - 1, cae = largo * (0.55 + 0.45 * r()) * (1 - 0.35 * t * t)
      return [radio * t, cae, 0.1 + 0.16 * r(), 0.04 + 0.12 * r()]
    })
    const punto = ([s, cae, fuera, sube], t) => {
      const e = fuera * Math.sin(min(1, t * 2.2) * PI * 0.62), l = s * (0.55 + 0.45 * t)
      return [x - mz * l + mx * e, y + sube * (1 - (2.4 * t - 0.5) ** 2) - cae * t * t ** 0.3, z + mx * l + mz * e]
    }
    for (const q of ramas) for (let k = 0; k < 3; k++) this.tallo(punto(q, k / 3), punto(q, (k + 1) / 3), 0.012 - 0.003 * k, 0.009 - 0.003 * k, tinte(0xa58f6e), 3)
    const hojas = (v, r, n) => {
      for (let k = 0; k < n; k++) {
        const q = ramas[k % pies], t = 0.04 + 0.96 * r(), P = punto(q, t), a = (r() - 0.5) * 2.2, sale = 0.25 + 0.6 * r()
        const dir = unidad([mx * sale - mz * a, 0.45 - 1.5 * t * r() - 0.35 * t, mz * sale + mx * a])
        const e = tinte(esp.tonos[k % 4], (0.6 + 0.45 * r()) * (1.02 - 0.2 * t))
        v.lamina(P, dir, 0.17 + 0.15 * r(), 0.15 + 0.06 * r(), r() * PI, unidad([mx + a * 0.3 * -mz, 0.7, mz + a * 0.3 * mx]), casilla(LAMINA[esp.ramas[k % 3]]), r() < 0.14 ? matiz(e, 1.05, 0.72) : e, { caida: 0.2 * r(), abajo: 0.6 })
      }
    }
    const cuantas = pies * (7 + 11 * largo), s1 = floor(r() * 1e6), s2 = floor(r() * 1e6)
    hojas(this, random(s1), round(cuantas))
    this.alAcercarse((v) => hojas(v, random(s2), round(cuantas * (v.movil ? 0.3 : 1.2))))
  }

  // Mata de hierba o de paja brava: láminas en abanico desde el mismo pie. La
  // paja de los jardines, `'verde'`, es la misma mata con riego.
  mata(x, y, z, alto, { paja = false, hojas = paja ? 9 : 3, tono = paja === 'verde' ? 0xa9b873 : paja ? 0xcfc4a2 : 0xa2b276, r = random(abs(round((x * 17 + z * 31) * 10))) } = {}) {
    const base = tinte(tono, 0.85 + 0.3 * r()), g = r() * TAU
    const dibujos = paja ? [LAMINA.paja, LAMINA.paja2] : [LAMINA.cesped, LAMINA.cesped2]
    for (let k = 0; k < hojas; k++) {
      const a = g + (k * TAU) / hojas + (r() - 0.5) * 0.6, abre = paja ? 0.15 + 0.5 * r() : 0.08 + 0.16 * r()
      const dir = unidad([cos(a) * abre, 1, sin(a) * abre]), f = 0.85 + 0.3 * r()
      this.lamina([x + cos(a) * alto * 0.06, y - 0.012, z + sin(a) * alto * 0.06], dir, alto * (0.8 + 0.35 * r()), alto * (paja ? 0.95 : 1.5), paja ? (r() - 0.5) * 0.8 + PI / 2 * (k % 2) : r() * 0.5,
        unidad([cos(a) * 0.25, 1, sin(a) * 0.25]), casilla(dibujos[k % 2]), base.map((q) => q * f), { caida: paja ? 0.16 : 0.05, tramos: paja ? 2 : 1, abajo: 0.5 })
    }
  }

  // Macizo de flor: varias matas desiguales que se tocan, con la hoja hacia
  // arriba y corolas de distinto tamaño repartidas por toda la copa. Los
  // rosales llevan menos flores y más grandes.
  flores(x, y, z, radio, alto, tono, op = {}) {
    this.floresDe(true, x, y, z, radio, alto, tono, op)
    this.alAcercarse((v) => v.floresDe(false, x, y, z, radio, alto, tono, op))
  }

  // De lejos basta el cuerpo con una de cada tres láminas; el resto se añade
  // al acercarse con el mismo sorteo.
  floresDe(lejos, x, y, z, radio, alto, tono, { semilla = x * 3 + z * 7, rosas = false, densidad = 1 } = {}) {
    const poner = (k) => (this.movil ? k % 3 === (lejos ? 0 : 1) && (lejos || k % 2) : (k % 3 === 0) === lejos)
    const r = random(abs(round(semilla * 97)) + 5), esp = ESPECIES.boj, vivo = tinte(tono), gris = (vivo[0] + vivo[1] + vivo[2]) / 3
    const flor = vivo.map((c) => c * 0.8 + gris * 0.16), matas = radio < 0.2 ? 2 : 3 + floor(r() * 2), giro = r() * TAU
    for (let m = 0; m < matas; m++) {
      const a0 = giro + (m * TAU) / matas + r() * 0.8, d0 = radio * (0.4 + 0.22 * r()), R = radio * (0.42 + 0.26 * r()), H = alto * (0.62 + 0.5 * r())
      const X = x + cos(a0) * d0, Z = z + sin(a0) * d0, base = tinte(0xa3b37a, 0.85 + 0.3 * r()), tonos = [base, matiz(base, 1.15, 0.9), matiz(base, 0.8, 1.05)]
      const vuelta = r() * 6, bulto = r() * 9
      if (lejos && (!this.movil || m % 2 === 0)) this.cupula([X, y - 0.02, Z], R * 0.5, H * 0.42, vuelta, casilla(LAMINA.hojaMata), matiz(base, 0.42), bulto)
      const hojas = round(16 + R * R * 180)
      for (let k = 0; k < hojas; k++) {
        const h = 1 - (k + r()) / hojas, a = k * 2.39996 + r(), q = sqrt(1 - h * h), abre = 0.2 + 1.3 * q * (0.4 + 0.6 * r())
        const P = [X + cos(a) * q * R * 0.5, y + H * (0.01 + 0.44 * h), Z + sin(a) * q * R * 0.5], e = tonos[k % 3], f = (0.62 + 0.4 * h) * (0.85 + 0.3 * r())
        const largo = H * (0.43 + 0.28 * r()), vuelta = r() * PI
        if (poner(k)) this.lamina(P, unidad([cos(a) * abre, 0.85, sin(a) * abre]), largo, H * 0.42 + 0.04, vuelta, unidad([cos(a) * q * 0.8, h + 0.5, sin(a) * q * 0.8]),
          casilla(LAMINA[esp.ramas[k % 2]]), e.map((c) => c * f), { abajo: 0.55 })
      }
      const n = max(2, round(R * R * (rosas ? 66 : 115) * densidad))
      for (let k = 0; k < n; k++) {
        const h = 1 - 0.82 * ((k + r()) / n), a = k * 2.39996 + r() * 1.4, q = sqrt(1 - h * h) * (0.85 + 0.3 * r())
        const N = unidad([cos(a) * q * 0.7 + (r() - 0.5) * 1.3, 0.35 + 0.35 * h, sin(a) * q * 0.7 + (r() - 0.5) * 1.3])
        const dir = unidad(cruz(N, [cos(k * 5), 0.2, sin(k * 5)])), s = (rosas ? 0.085 : 0.075) + 0.1 * r() ** 1.5, f = 0.72 + 0.36 * r()
        const P = [X + cos(a) * q * R * 0.95 - (dir[0] * s) / 2, y + H * (0.34 + 0.52 * h + 0.2 * r()) - (dir[1] * s) / 2, Z + sin(a) * q * R * 0.95 - (dir[2] * s) / 2]
        if (poner(k)) this.lamina(P, dir, s, s, 0, unidad([N[0] * 0.6, N[1] + 0.5, N[2] * 0.6]), casilla(rosas ? LAMINA.rosas : LAMINA.flores), flor.map((c) => c * f), { abajo: 0.95, traves: cruz(N, dir) })
      }
    }
  }

  // Cardón: columna acanalada gris verdosa, parda al pie. Uno de cada cinco
  // echa brazos.
  cactus(x, y, z, alto, { radio = 0.075 + alto * 0.028, giro = x + z, brazos = abs(floor(x * 13.7 + z * 7.1)) % 5 ? 0 : 1 + (abs(floor(z * 5)) % 2), tono = 0xb3b5a6 } = {}) {
    const cae = [sin(giro * 3) * 0.035, cos(giro * 5) * 0.035]
    const [u0, v0, l] = casilla(LAMINA.cactus), base = tinte(tono), lomos = 9
    const columna = (tramos, eje, r0, cierra) => {
      const inicio = this.p.length / 3, m = lomos * 2, n = eje.length
      let largo = 0
      for (let j = 0; j < n; j++) {
        if (j) largo += hypot(...[0, 1, 2].map((k) => eje[j][k] - eje[j - 1][k]))
        const t = unidad([0, 1, 2].map((k) => eje[min(n - 1, j + 1)][k] - eje[max(0, j - 1)][k]))
        const a = unidad(cruz(t, abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), b = cruz(t, a)
        const c = cierra(tramos[j]), f = 0.78 + (0.3 * j) / n, pardo = max(0, 1 - (eje[j][1] - y) / (0.2 + alto * 0.13))
        for (let k = 0; k <= m; k++) {
          const g = (k * TAU) / m, w = r0 * c * (k % 2 ? 0.8 : 1), q = [0, 1, 2].map((s) => a[s] * cos(g) + b[s] * sin(g))
          this.punto([0, 1, 2].map((s) => eje[j][s] + q[s] * w), unidad(q.map((s, i) => s * (0.25 + c) + t[i] * (1 - c))), base[0] * f * (1 + 0.12 * pardo), base[1] * f * (1 - 0.17 * pardo), base[2] * f * (1 - 0.36 * pardo),
            u0 + (l * k) / m, v0 + l * abs(((largo * 1.7) % 2) - 1))
          if (j && k) {
            const d = inicio + j * (m + 1) + k
            this.i.push(d - m - 2, d - m - 1, d, d - m - 2, d, d - 1)
          }
        }
      }
    }
    const cabeza = (t) => (t < 0.86 ? 0.88 + 0.12 * sin(t * 3.4) : sqrt(max(0.002, 1 - ((t - 0.86) / 0.14) ** 2)))
    const T0 = [0, 0.2, 0.42, 0.62, 0.78, 0.88, 0.94, 0.98, 1]
    columna(T0, T0.map((t) => [x + cae[0] * alto * t * t, y + alto * t, z + cae[1] * alto * t * t]), radio, cabeza)
    for (let k = 0; k < brazos; k++) {
      const a = giro + k * 2.5, h = alto * (0.34 + 0.13 * k), s = radio * 2.5, sube = alto * (0.34 - 0.06 * k)
      const e = [[0, 0], [0.55, 0.02], [0.92, 0.12], [1, 0.3], [1, 0.6], [1, 0.84], [1, 0.95], [1, 1]]
      columna([0, 0.1, 0.2, 0.4, 0.7, 0.88, 0.97, 1], e.map(([d, v]) => [x + cos(a) * s * d, y + h + sube * v, z + sin(a) * s * d]), radio * 0.72, cabeza)
    }
  }

  // Roseta de pencas acanaladas, con las secas caídas al pie.
  agave(x, y, z, radio, { tono = 0xaeb3a2, semilla = x * 11 + z, hojas = 20 } = {}) {
    const r = random(abs(round(semilla * 53)) + 11), base = tinte(tono, 0.92 + 0.16 * r())
    for (let k = 0; k < hojas; k++) {
      const q = k / hojas, a = k * 2.39996, alza = 0.12 + 1.25 * q ** 0.8, largo = radio * (1.08 - 0.32 * q) * (0.9 + 0.2 * r()), w = radio * 0.115 * (1.1 - 0.3 * q)
      const vieja = k < 3, [u0, v0, l] = vieja ? seca : penca, d = [cos(a), sin(a)], lado = [-sin(a), cos(a)], f0 = 0.55 + 0.45 * q
      const inicio = this.p.length / 3
      for (let j = 0; j <= 4; j++) {
        const t = j / 4, c = alza * (1 - 0.34 * t) - (vieja ? 0.25 : 0), s = largo * t
        const e = w * (t < 0.3 ? 0.72 + t : 1.02 * (1 - ((t - 0.3) / 0.7) ** 1.7)) + 0.002
        const cx = x + d[0] * (0.05 * radio + s * cos(c)), cz = z + d[1] * (0.05 * radio + s * cos(c)), cy = max(y + 0.02, y + 0.06 * radio + s * sin(c))
        const f = f0 * (0.72 + 0.4 * t), N = [d[0] * -sin(c) * 0.5, 1, d[1] * -sin(c) * 0.5]
        for (const m of [-1, 0, 1]) this.punto([cx + lado[0] * e * m, cy + (m ? e * 0.42 : 0), cz + lado[1] * e * m], unidad([N[0] - lado[0] * m * 0.6, 1, N[2] - lado[1] * m * 0.6]), base[0] * f, base[1] * f, base[2] * f, u0 + (l * (m + 1)) / 2, v0 + l * t)
        if (j) for (const m of [0, 1]) {
          const b = inicio + j * 3 + m
          this.i.push(b - 3, b - 2, b + 1, b - 3, b + 1, b)
        }
      }
    }
  }

  // Suelo de jardín. El fragmento funde césped y tierra con el ruido de la
  // lámina: el vértice sólo dice cuánto se pisa (0 césped, 1 tierra), cuánto
  // se seca y cuánta luz recibe. `desgaste` es un número, una lista por
  // vértice o una función del punto.
  tierra(puntos, caras, { desgaste = 0.25, seco = 0.4, luz = 1 } = {}) {
    const w = porVertice(desgaste, puntos), claro = porVertice(luz, puntos), p = puntos.flat(), i = []
    const c = puntos.flatMap((_, k) => [max(0, min(1, w[k])), 0.5 * claro[k], seco])
    for (const [a, b, d] of caras) {
      const [A, B, C] = [puntos[a], puntos[b], puntos[d]]
      const arriba = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]) > 0
      if (arriba) i.push(a, b, d)
      else i.push(a, d, b)
    }
    if (!this.absoluta) divideGrade(p, i, null, c)
    const k = this.p.length / 3
    for (let q = 0; q < p.length; q += 3) this.punto([p[q], p[q + 1], p[q + 2]], [0, 1, 0], c[q], c[q + 1], c[q + 2], SUELO, 0)
    for (const q of i) this.hojas.push(k + q)
  }

  // Hierba suelta sobre un suelo ya puesto, donde la tierra no asoma.
  hierba(puntos, caras, { desgaste = 0.25, seco = 0.4, densidad = 3.5, alto = 0.085, maleza = 0.02, silvestres = 0.03, cepas = [] } = {}) {
    if (!densidad) return
    const w = porVertice(desgaste, puntos)
    this.alAcercarse((v) => {
      const total = caras.reduce((q, [a, b, c]) => q + abs((puntos[b][0] - puntos[a][0]) * (puntos[c][2] - puntos[a][2]) - (puntos[b][2] - puntos[a][2]) * (puntos[c][0] - puntos[a][0])) / 2, 0)
      // En un prado grande la lámina basta: allí la hierba suelta se reparte más.
      const factor = (this.movil ? 0.2 : 1) * min(1, 1300 / (total * densidad))
      for (const [a, b, c] of caras) {
        const [A, B, C] = [puntos[a], puntos[b], puntos[c]]
        const area = abs((B[0] - A[0]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[0] - A[0])) / 2
        const r = random(abs(round((A[0] * 7 + B[2] * 13 + C[0] * 3) * 10)) + 1)
        const n = min(900, floor(area * densidad * factor + r()))
        for (let k = 0; k < n; k++) {
          let s = r(), t = r()
          if (s + t > 1) [s, t] = [1 - s, 1 - t]
          const P = [0, 1, 2].map((q) => A[q] + (B[q] - A[q]) * s + (C[q] - A[q]) * t)
          if (pisado(w[a] + (w[b] - w[a]) * s + (w[c] - w[a]) * t, P[0], P[2]) > 0.2 + 0.5 * r()) continue
          if (cepas.some(([x, z, q]) => hypot(P[0] - x, P[2] - z) < q * (0.45 + 0.3 * r()))) continue
          // Crece a rodales: aquí recién segado, allá ya crecido.
          const rodal = 0.62 + 0.85 * manchaSuelo(P[2] * 0.19 + 0.6, P[0] * 0.19)
          v.matojo(P, alto * rodal * (0.65 + 0.8 * r()) * (r() < maleza ? 2.1 : 1), seco, k, r)
          if (r() < silvestres) v.silvestre(P, r)
        }
      }
    })
  }
  // Dos o tres láminas abiertas desde el mismo pie.
  matojo(P, h, seco, k, r) {
    const a = r() * TAU, f = 0.8 + 0.3 * r(), tono = tinte(r() < seco * 0.6 ? 0xc2b495 : [0x90a35f, 0xa6ad6b, 0x7f985a][k % 3], f)
    for (let j = 0; j < (k % 2 ? 2 : 3); j++) {
      const g = a + j * 2.1 + r() * 0.5, ab = 0.35 + 0.7 * r()
      this.lamina([P[0], P[1] - 0.006, P[2]], unidad([cos(g) * ab, 1, sin(g) * ab]), h * (0.8 + 0.4 * r()), h * 1.25, (r() - 0.5) * 0.5, [0, 1, 0], casilla(k % 2 ? LAMINA.cesped : LAMINA.cesped2), tono, { abajo: 0.7, caida: 0.12, abanico: true })
    }
  }

  // Flor de campo a ras del césped: diente de león, trébol y malva.
  silvestre([x, y, z], r) {
    const a = r() * TAU, s = 0.09 + 0.08 * r(), d = [cos(a), 0.1, sin(a)]
    this.lamina([x - (d[0] * s) / 2, y + 0.045 + 0.04 * r(), z - (d[2] * s) / 2], d, s, s, 0, [0, 1, 0], casilla(LAMINA.flores), tinte([0xe3bd3f, 0xe9e4d3, 0xe3bd3f, 0xb98fb4][floor(r() * 4)], 0.9), { abajo: 1, traves: [-d[2], 0, d[0]] })
  }

  // Hierba que se arrima al murete y lo desborda, para que el suelo no acabe
  // en una línea recta. `orilla` es una polilínea.
  fleco(orilla, { desgaste = 0.3, seco = 0.4, alto = 0.085, porMetro = 4 } = {}) {
    if (!porMetro) return
    this.alAcercarse((v) => {
      const r = random(abs(round((orilla[0][0] * 11 + orilla[0][2] * 5) * 10)) + 3)
      for (let q = 1; q < orilla.length; q++) {
        const A = orilla[q - 1], B = orilla[q], l = hypot(B[0] - A[0], B[2] - A[2]), n = floor(l * porMetro * (this.movil ? 0.2 : 1) + r())
        for (let k = 0; k < n; k++) {
          const t = r(), P = [0, 1, 2].map((j) => A[j] + (B[j] - A[j]) * t)
          const tapa = pisado(desgaste * 0.8, P[0], P[2])
          if (tapa > 0.25 + 0.75 * r()) continue
          v.matojo(P, alto * (0.7 + 0.9 * r()) * (r() < 0.07 ? 1.7 : 1), seco, k, r)
        }
      }
    })
  }

  // Lecho plantado entre dos orillas con el mismo número de puntos. Se comba
  // un poco en el centro, se pela junto al murete y alrededor de cada tronco
  // (`troncos`: [x, z, radio]). Ningún tramo repite la mezcla del anterior.
  // `flor` reparte por él macizos de esos colores y matas verdes.
  lecho(A, B, op) {
    const { desgaste, seco, orilla = 0.24, bombeo = 0.035, hunde = 0.018, troncos = [], densidad, alto, maleza, silvestres, porMetro, fleco = true, paso = 1.7, margen = 0, borde = [0.13, 0.13], flor } = deVerano(op)
    if (margen) [A, B] = [A, B].map((l, k) => l.map((p, i) => {
      const q = (k ? A : B)[i], ancho = hypot(q[0] - p[0], q[2] - p[2])
      return ancho > margen * 2.4 ? medio3(p, q, margen / ancho) : p
    }))
    const filas = []
    for (let k = 0; k < A.length; k++) {
      if (k) {
        const l = max(hypot(A[k][0] - A[k - 1][0], A[k][2] - A[k - 1][2]), hypot(B[k][0] - B[k - 1][0], B[k][2] - B[k - 1][2])), n = max(1, ceil(l / paso))
        for (let q = 1; q < n; q++) filas.push([medio3(A[k - 1], A[k], q / n), medio3(B[k - 1], B[k], q / n)])
      }
      filas.push([A[k], B[k]])
    }
    const puntos = [], caras = [], w = [], luz = []
    filas.forEach(([a, b], k) => {
      const ancho = hypot(b[0] - a[0], b[2] - a[2]) || 1, e = min(0.3, orilla / ancho)
      const us = [0, e, 0.5, 1 - e, 1]
      us.forEach((u, q) => {
        const p = medio3(a, b, u), canto = q === 0 || q === 4, onda = manchaSuelo(p[0] * 0.031 + 0.2, p[2] * 0.031)
        p[1] += canto ? -hunde : bombeo * (q === 2 ? 1 : 0.55) * (0.5 + onda)
        puntos.push(p)
        let d = desgaste + (onda - 0.5) * 0.34 + (canto ? borde[q / 4] : 0)
        w.push(d)
        luz.push(canto ? 0.74 : 1)
      })
      if (k) for (let q = 0; q < 4; q++) {
        const j = (k - 1) * 5 + q
        caras.push([j, j + 1, j + 6], [j, j + 6, j + 5])
      }
    })
    this.tierra(puntos, caras, { desgaste: w, seco, luz })
    const cepas = this.alcorques(troncos, puntos, caras, w, seco)
    this.hierba(puntos, caras, { desgaste: w, seco, densidad, alto, maleza, silvestres, cepas })
    if (flor) this.macizos(filas, flor, cepas)
    if (fleco) for (const u of [0, 1]) this.fleco(filas.map(([a, b]) => {
      const ancho = hypot(b[0] - a[0], b[2] - a[2]) || 1, p = medio3(a, b, u ? 1 - 0.045 / ancho : 0.045 / ancho)
      p[1] -= hunde * 0.8
      return p
    }), { desgaste, seco, alto, porMetro })
  }

  // Tierra al pie de cada tronco. Es un disco posado en el lecho: en su borde
  // vale lo mismo que el césped de debajo y la mancha se funde sola.
  alcorques(troncos, puntos, caras, w, seco) {
    const sobre = (x, z) => {
      for (const [a, b, c] of caras) {
        const [A, B, C] = [puntos[a], puntos[b], puntos[c]], x0 = B[0] - A[0], z0 = B[2] - A[2], x1 = C[0] - A[0], z1 = C[2] - A[2], det = x0 * z1 - x1 * z0
        if (abs(det) < 1e-9) continue
        const s = ((x - A[0]) * z1 - x1 * (z - A[2])) / det, t = (x0 * (z - A[2]) - (x - A[0]) * z0) / det
        if (s >= 0 && t >= 0 && s + t <= 1) return [A[1] + (B[1] - A[1]) * s + (C[1] - A[1]) * t, w[a] + (w[b] - w[a]) * s + (w[c] - w[a]) * t]
      }
    }
    const cepas = []
    for (const [x, z, radio] of troncos) {
      const pie = sobre(x, z)
      if (!pie) continue
      const R = radio * 0.95, n = this.movil ? 6 : 8, vueltas = this.movil ? [1] : [0.5, 1], p = [[x, pie[0] + 0.022, z]], d = [1.05], luz = [0.8], f = [], g = x * 3 + z
      for (const [j, q] of vueltas.entries()) for (let k = 0; k < n; k++) {
        const a = g + ((k + j / 2) * TAU) / n
        let e = R * q, h = null
        for (let v = 0; v < 5 && !(h = sobre(x + cos(a) * e, z + sin(a) * e)); v++) e *= 0.72
        h ??= pie
        p.push([x + cos(a) * e, h[0] + (q < 1 ? 0.018 : 0.006), z + sin(a) * e])
        d.push(q < 1 ? 0.62 : h[1])
        luz.push(q < 1 ? 0.92 : 1)
      }
      for (let k = 0; k < n; k++) {
        const s = (k + 1) % n
        f.push([0, k + 1, s + 1])
        if (vueltas[1]) f.push([k + 1, s + 1, n + 1 + k], [s + 1, n + 1 + s, n + 1 + k])
      }
      this.tierra(p, f, { desgaste: d, seco, luz })
      cepas.push([x, z, R])
    }
    return cepas
  }

  // Macizos y matas repartidos a trechos desiguales a lo largo de un lecho.
  macizos(filas, tonos, cepas) {
    const [a0, b0] = filas[0], r = random(abs(round((a0[0] * 7 + b0[2] * 3) * 10)) + 17)
    let falta = 1.2 + 2.5 * r()
    for (let k = 1; k < filas.length; k++) {
      const [a, b] = filas[k - 1], [c, d] = filas[k], l = hypot(c[0] - a[0], c[2] - a[2])
      while (falta < l) {
        const ancho = hypot(b[0] - a[0], b[2] - a[2]), u = 0.5 + (r() - 0.5) * max(0, 1 - 0.85 / ancho), t = falta / l
        const [x, y, z] = medio3(medio3(a, c, t), medio3(b, d, t), u), q = r()
        falta += 2.4 + 5.2 * r()
        if (cepas.some(([X, Z, R]) => hypot(x - X, z - Z) < R * 0.7)) continue
        if (q < 0.62) this.flores(x, y, z, 0.2 + 0.14 * r(), 0.26 + 0.14 * r(), tonos[floor(r() * tonos.length)])
        else if (q < 0.8) this.vaso(x, y - 0.01, z, 0.5 + 0.3 * r(), { especie: 'boj' })
        else this.mata(x, y, z, 0.26 + 0.16 * r(), { hojas: 6 })
      }
      falta -= l
    }
  }

  // El mismo suelo dentro de un contorno cualquiera, sin agujeros. En una
  // cuesta que no es plana, `anillos` da los contornos interiores con su cota.
  parche(anillo, op) {
    let { desgaste, seco, orilla = 0.26, bombeo = 0.03, hunde = 0.018, troncos = [], densidad, alto, maleza, silvestres, porMetro, fleco = true, paso = 2, anillos } = deVerano(op), borde = []
    anillo.forEach((p, k) => {
      const q = anillo[(k + 1) % anillo.length], n = max(1, ceil(hypot(q[0] - p[0], q[2] - p[2]) / paso))
      for (let j = 0; j < n; j++) borde.push(medio3(p, q, j / n))
    })
    const plano = (l) => l.map((p) => new T.Vector2(p[0], p[2]))
    if (T.ShapeUtils.area(plano(borde)) < 0) {
      borde = borde.reverse()
      anillos = anillos?.map((a) => a.slice().reverse())
    }
    const n = borde.length, area = T.ShapeUtils.area(plano(borde)), dentro = min(orilla, area / n / 1.2)
    const interior = borde.map((p, k) => {
      const a = borde[(k + n - 1) % n], b = borde[(k + 1) % n], x = b[0] - a[0], z = b[2] - a[2], l = hypot(x, z) || 1
      return [p[0] - (z / l) * dentro, p[1], p[2] + (x / l) * dentro]
    })
    const mal = T.ShapeUtils.area(plano(interior)) <= 0, puntos = borde.concat(mal ? [] : interior), caras = []
    if (!mal) for (let k = 0; k < n; k++) {
      const j = (k + 1) % n
      caras.push([k, j, n + j], [k, n + j, n + k])
    }
    let base = mal ? 0 : n
    for (const a of anillos || []) {
      const sig = puntos.length
      puntos.push(...a)
      for (let k = 0; k < n; k++) {
        const j = (k + 1) % n
        caras.push([base + k, base + j, sig + j], [base + k, sig + j, sig + k])
      }
      base = sig
    }
    if (anillos) for (let k = 1; k < n - 1; k++) caras.push([base, base + k, base + k + 1])
    else for (const f of T.ShapeUtils.triangulateShape(plano(mal ? borde : interior), [])) caras.push(f.map((q) => q + base))
    const w = [], luz = []
    puntos.forEach((p, k) => {
      const canto = k < n, onda = manchaSuelo(p[0] * 0.031 + 0.2, p[2] * 0.031)
      let d = desgaste + (onda - 0.5) * 0.34 + (canto ? 0.13 : 0)
      w.push(d)
      luz.push(canto ? 0.76 : 1)
    })
    const final = puntos.map((p, k) => [p[0], p[1] + (k < n ? -hunde : bombeo), p[2]])
    this.tierra(final, caras, { desgaste: w, seco, luz })
    this.hierba(final, caras, { desgaste: w, seco, densidad, alto, maleza, silvestres, cepas: this.alcorques(troncos, final, caras, w, seco) })
    if (fleco) this.fleco(borde.concat([borde[0]]).map((p, k) => {
      const q = (mal ? borde : interior)[k % n], t = min(1, 0.05 / dentro)
      return [p[0] + (q[0] - p[0]) * t, p[1] - hunde * 0.8, p[2] + (q[2] - p[2]) * t]
    }), { desgaste, seco, alto, porMetro })
  }

  mesh(material) {
    const g = new T.BufferGeometry(), sombra = this.i.length
    g.setIndex(this.i.concat(this.hojas))
    // Posición y lámina en dos bytes, normal y color en uno: casi un tercio de
    // memoria. La malla va centrada y escalada; en una celda el paso es de 2 mm.
    const n = this.p.length / 3, puntos = new Int16Array(n * 4), centro = [0, 0, 0], caja = [0, 1, 2].map((j) => {
      let a = Infinity, b = -Infinity
      for (let k = j; k < n * 3; k += 3) {
        a = min(a, this.p[k])
        b = max(b, this.p[k])
      }
      centro[j] = n ? (a + b) / 2 : 0
      return n ? (b - a) / 2 : 0
    }), escala = max(0.1, ...caja)
    const normal = new Int8Array(n * 4), tono = new Uint8Array(n * 4), uv = new Uint16Array(n * 2)
    for (let k = 0; k < n; k++) {
      for (let j = 0; j < 3; j++) {
        puntos[k * 4 + j] = round(((this.p[k * 3 + j] - centro[j]) / escala) * 32767)
        normal[k * 4 + j] = round(this.n[k * 3 + j] * 127)
        tono[k * 4 + j] = round(max(0, min(1, this.c[k * 3 + j])) * 255)
      }
      tono[k * 4 + 3] = 255
      for (let j = 0; j < 2; j++) uv[k * 2 + j] = round(max(0, min(1, this.u[k * 2 + j])) * 65535)
    }
    g.setAttribute('position', new T.BufferAttribute(puntos, 4, true))
    g.setAttribute('normal', new T.BufferAttribute(normal, 4, true))
    g.setAttribute('color', new T.BufferAttribute(tono, 4, true))
    g.setAttribute('uv', new T.BufferAttribute(uv, 2, true))
    g.userData.sinCortes = true
    const mesh = new T.Mesh(g, material)
    mesh.name = 'Jardín'
    mesh.position.set(...centro)
    mesh.scale.setScalar(escala)
    mesh.receiveShadow = true
    mesh.castShadow = sombra > 0
    // La sombra la da el cuerpo opaco; las hojas sueltas saldrían como tarjetas.
    mesh.onBeforeShadow = () => g.setDrawRange(0, sombra)
    mesh.onAfterShadow = () => g.setDrawRange(0, Infinity)
    return mesh
  }
}

function tinte(hex, f = 1) {
  color.set(hex)
  return [color.r * f, color.g * f, color.b * f]
}
// Más claro o más oscuro, y más o menos azulado.
const matiz = ([r, g, b], f, frio = 1) => [r * f, g * f, b * f * frio]

const medio3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const porVertice = (q, puntos) => (Array.isArray(q) ? q : puntos.map((p, k) => (typeof q === 'function' ? q(p, k) : q)))

// El juego pasa en febrero, con las lluvias. La foto dice dónde hay césped y
// dónde se pisa; aquí reverdece. Laderas y baldíos siguen secos con `secano`.
function deVerano({ desgaste = 0.3, seco = 0.4, secano, ...op } = {}) {
  const cada = (q, f) => (Array.isArray(q) ? q.map(f) : typeof q === 'function' ? (...p) => f(q(...p)) : f(q))
  return secano ? { ...op, desgaste, seco } : { ...op, desgaste: cada(desgaste, (d) => 0.1 + 0.27 * d), seco: 0.05 + 0.24 * seco }
}

// Mezcla de césped y tierra que corresponde al color con que se midió un
// jardín: del verde regado al pardo sin riego.
export function mezclaDe(hex) {
  const v = max(0, min(1, (((hex >> 8) & 255) / (hex >> 16) - 0.82) / 0.4))
  return { desgaste: 0.76 - 0.56 * v, seco: 0.85 - 0.55 * v }
}

// Las mismas piezas en los ejes propios de un conjunto. `pt` lleva de sus
// medidas al mapa y `angulo` es lo que gira el conjunto.
export function jardinEn(vivero, pt, angulo = 0) {
  const p3 = (p) => pt(...p), troncos = (op) => (op?.troncos ? { ...op, troncos: op.troncos.map(([s, d, r]) => {
    const [x, , z] = pt(s, 0, d)
    return [x, z, r]
  }) } : op)
  return {
    vivero,
    desde: (s0, y0, d0) => jardinEn(vivero, (s, y, d) => pt(s + s0, y + y0, d + d0), angulo),
    // Mata redonda dada por su centro, como las esferas a las que sustituye.
    bola: (s, y, d, r, ry = r, op = {}) => vivero.recortado(...pt(s, y - ry, d), [r, 2 * ry, r], { especie: 'ligustro', forma: 2.4, ...op }),
    recortado: (s, y, d, medidas, op = {}) => vivero.recortado(...pt(s, y, d), medidas, { ...op, giro: (op.giro || 0) - angulo }),
    seto: (a, b, ...resto) => vivero.seto(p3(a), p3(b), ...resto),
    ...Object.fromEntries(['vaso', 'mata', 'flores', 'cactus', 'agave'].map((k) => [k, (s, y, d, ...resto) => vivero[k](...pt(s, y, d), ...resto)])),
    lecho: (a, b, op) => vivero.lecho(a.map(p3), b.map(p3), troncos(op)),
    parche: (anillo, op) => vivero.parche(anillo.map(p3), { ...troncos(op), ...(op?.anillos && { anillos: op.anillos.map((a) => a.map(p3)) }) }),
    // Suelo de malla propia, con su hierba suelta.
    suelo: (puntos, caras, op) => {
      const p = puntos.map(p3)
      op = deVerano(op)
      vivero.tierra(p, caras, op)
      vivero.hierba(p, caras, op)
    },
    fleco: (orilla, op) => vivero.fleco(orilla.map(p3), op),
  }
}

// Cuánta tierra asoma en un punto: la misma cuenta que hace el fragmento.
export function pisado(w, x, z) {
  const m = manchaSuelo(x * 0.121, z * 0.121) * 0.62 + manchaSuelo(z * 0.41 + 3.1, x * 0.41) * 0.38
  const t = max(0, min(1, (w + (m - 0.5) * 1.25 - 0.36) / 0.28))
  return t * t * (3 - 2 * t)
}

let compartido = null
let usos = 0
export function tomarVerde() {
  usos++
  if (compartido) return compartido
  const hojas = laminaHojas(isPhone() ? 0.375 : 0.625), suelo = laminaSuelo(isPhone() ? 256 : 512)
  const mat = new T.MeshLambertMaterial({ vertexColors: true, map: hojas, alphaTest: 0.42, side: T.DoubleSide, alphaToCoverage: true })
  mat.userData.suelo = suelo
  const lado = isPhone() ? 384 : 640
  mat.onBeforeCompile = (s) => {
    s.uniforms.laminaSuelo = { value: suelo }
    s.fragmentShader = 'uniform sampler2D laminaSuelo;\n' + s.fragmentShader
      .replace('#include <color_fragment>', '')
      .replace('#include <map_fragment>', `
      // El punto del mapa sale de la posición en la cámara, que ya viaja.
      vec3 enMundo=cameraPosition-vViewPosition*mat3(viewMatrix);
      vec2 uvX=dFdx(vMapUv),uvY=dFdy(vMapUv);
      vec2 q=enMundo.xz,qX=dFdx(q),qY=dFdy(q);
      if(vMapUv.x>.999){
        vec3 a=textureGrad(laminaSuelo,q*.61,qX*.61,qY*.61).rgb;
        vec3 b=textureGrad(laminaSuelo,vec2(q.y,-q.x)*.271+.37,qX.yx*.271,qY.yx*.271).rgb;
        float m1=textureGrad(laminaSuelo,q*.121,qX*.121,qY*.121).b,m2=textureGrad(laminaSuelo,q.yx*.41+vec2(3.1,0.),qX.yx*.41,qY.yx*.41).b;
        float m=m1*.62+m2*.38;
        float briznas=mix(a.r,b.r,.34),grano=mix(a.g,b.g,.4);
        float w=smoothstep(.36,.64,vColor.r+(m-.5)*1.25+(.5-briznas)*.34);
        float sequia=smoothstep(.2,.85,vColor.b*.9+(m2-.5)*.9+(b.r-.5)*.5);
        float luzHoja=briznas*briznas*1.2;
        // Tres verdes: césped tierno, césped maduro y rodales hondos de trébol.
        vec3 verde=mix(mix(vec3(.03,.046,.013),vec3(.208,.302,.082),luzHoja),mix(vec3(.042,.052,.016),vec3(.325,.352,.112),luzHoja),smoothstep(.3,.72,m2*.65+b.r*.35));
        verde=mix(verde,mix(vec3(.02,.036,.012),vec3(.138,.222,.068),luzHoja),.6*smoothstep(.56,.8,m1));
        vec3 paja=mix(vec3(.085,.062,.027),vec3(.44,.345,.165),briznas*briznas*1.1);
        vec3 hierba=mix(verde,paja,sequia*.8);
        vec3 tierra=mix(vec3(.09,.06,.037),vec3(.36,.268,.18),grano)*(.82+.36*m1);
        tierra=mix(tierra,paja*.8,.22*smoothstep(.62,.8,b.r));
        diffuseColor.rgb=mix(hierba,tierra,w)*vColor.g*2.;
      }else{
        vec4 h=textureGrad(map,vMapUv,uvX,uvY);
        // Al alejarse, el promedio de la lámina adelgaza las hojas: se compensa.
        float nivel=max(0.,.5*log2(max(dot(uvX,uvX),dot(uvY,uvY))*${lado * lado}.));
        h.a*=1.+.27*min(nivel,4.);
        // La hierba suelta se retira poco a poco antes de que su celda pierda el detalle.
        if(vMapUv.y>.25&&vMapUv.y<.5&&vMapUv.x<.5)h.a*=1.-smoothstep(${isPhone() ? '26.,52.' : '48.,92.'},distance(enMundo.xz,cameraPosition.xz));
        diffuseColor.rgb*=h.rgb*vColor.rgb;
        diffuseColor.a*=h.a;
      }`)
      .replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'))
  }
  mat.customProgramCacheKey = () => 'jardin-v5-' + lado
  softenDistance(mat)
  return (compartido = mat)
}
export function soltarVerde(mat) {
  if (!mat || mat !== compartido || --usos > 0) return
  usos = 0
  mat.map.dispose()
  mat.userData.suelo.dispose()
  mat.dispose()
  compartido = null
}

// Lo plantado en un conjunto que no sale de las celdas de la ciudad. Se
// siembra en coordenadas del mapa, para que el relieve parta bien los
// triángulos, y se cuelga de su grupo deshaciendo el giro.
export function huerto(grupo) {
  const { x, z } = grupo.position, yaw = grupo.rotation.y, c = cos(yaw), s = sin(yaw)
  const vivero = new Vivero(), alcance = isPhone() ? 78 : 122
  let mat = null, raiz = null, brotes = null, cerca = []
  return {
    verde: jardinEn(vivero, (u, y, d) => [x + u * c + d * s, y, z - u * s + d * c], -yaw),
    montar() {
      cerca = vivero.cerca
      if (!vivero.p.length && !cerca.length) return
      mat = tomarVerde()
      raiz = new T.Group()
      raiz.rotation.y = -yaw
      raiz.position.set(z * s - x * c, 0, -x * s - z * c)
      raiz.add(vivero.mesh(mat))
      grupo.add(raiz)
    },
    // La hierba suelta y las hojas menudas sólo existen de cerca.
    acercar(distancia) {
      if (!raiz || !cerca.length) return
      if (!brotes && distancia < alcance) {
        const v = new Vivero()
        for (const sembrar of cerca) sembrar(v)
        raiz.add((brotes = v.mesh(mat)))
      } else if (brotes && distancia > alcance + 12) {
        raiz.remove(brotes)
        brotes.geometry.dispose()
        brotes = null
      }
    },
    soltar: () => soltarVerde(mat),
  }
}
// Para las pasadas que sólo miden obstáculos.
export const sinJardin = new Proxy({}, { get: () => () => {} })

export { lisa }
