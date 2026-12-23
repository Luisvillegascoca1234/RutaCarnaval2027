// Prendas colgadas en percha para puestos y tiendas: polera, chompa, camisa y
// vestido. El cuerpo es una malla que cae del hombro y se va plegando hacia el
// bajo; las mangas, medio tubo con la espalda plana. No depende de ningún otro género, para que
// la usen por igual el mercado de la Bolívar y las tiendas del sur.
// s corre a lo largo de la vara, y sube y d sale hacia quien mira.
import { isPhone } from './gpuMemory'

const { sin, cos, PI, abs, min, max, round } = Math
const lados = [-1, 1], fino = !isPhone()
// Aclara u oscurece sin perder la materia que lleva el color.
function tono(c, f) {
  let r = c - (c % 16777216)
  for (const k of [16, 8, 0]) r += min(255, round(((c >> k) & 255) * f)) << k
  return r
}
const tramo = (t, puntos) => {
  let i = 1
  while (i < puntos.length - 1 && t > puntos[i][0]) i++
  const [a, u] = puntos[i - 1], [b, v] = puntos[i], k = max(0, min(1, (t - a) / (b - a)))
  return u + (v - u) * k * k * (3 - 2 * k)
}
// Ancho del cuerpo de hombro a bajo, escote, pliegues, filas de la malla y
// mangas [largo, separación, grueso]. Las filas cortas son las del teléfono.
const cortes = {
  polera: { ancho: [[0, 0.62], [0.2, 0.58], [1, 0.62]], escote: 0.07, onda: 0.02, n: 2.2, filas: [0, 0.1, 0.3, 0.42, 0.7, 1], cortas: [0, 0.3, 0.42, 1], manga: [0.34, 0.12, 0.15] },
  chompa: { ancho: [[0, 0.62], [0.25, 0.62], [0.88, 0.66], [1, 0.57]], escote: 0.045, onda: 0.013, n: 1.7, filas: [0, 0.1, 0.27, 0.33, 0.42, 0.48, 0.9, 1], cortas: [0, 0.3, 0.45, 1], manga: [0.8, 0.085, 0.14] },
  camisa: { ancho: [[0, 0.6], [0.2, 0.58], [1, 0.64]], escote: 0.08, onda: 0.021, n: 2.6, filas: [0, 0.1, 0.36, 0.68, 1], cortas: [0, 0.4, 1], manga: [0.74, 0.08, 0.125] },
  vestido: { ancho: [[0, 0.54], [0.12, 0.5], [0.36, 0.36], [0.42, 0.38], [0.72, 0.72], [1, 0.94]], escote: 0.06, onda: 0.045, n: 3.6, filas: [0, 0.07, 0.2, 0.36, 0.41, 0.6, 0.93, 1], cortas: [0, 0.36, 0.42, 1], manga: [0.23, 0.1, 0.15] },
}
const columnas = fino ? [-1, -0.74, -0.48, -0.25, -0.1, 0.1, 0.25, 0.48, 0.74, 1] : [-1, -0.55, -0.2, 0.2, 0.55, 1]
const cuello = 0.27

export function prenda({ paño, viga }, s, y, d, w, h, c, { tipo = 'polera', franja, frente = 1, semilla = 0, percha = 0x8d9190 } = {}) {
  const p = cortes[tipo] ?? cortes.polera, filas = fino ? p.filas : p.cortas
  const azar = (k) => { const v = sin((semilla + 1) * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v) }
  // Cada una cuelga un poco girada y no del todo a plomo.
  const gira = (azar(1) - 0.5) * 0.62, ladea = (azar(2) - 0.5) * 0.07, fase = azar(3) * 2, cg = cos(gira), sg = sin(gira)
  const pon = (x, v, e) => [s + (x + v * ladea) * cg + e * sg, y - v, d + (e * cg - x * sg) * frente]
  const pliegue = (k, t) => PI * (p.n * k + fase + 0.25 * t)
  const q = (k, t, e = 0) => {
    const a = abs(k), x = (k * tramo(t, p.ancho) * w) / 2, r = (1 - t) ** 3
    const hombro = 0.1 * max(0, (a - cuello) / (1 - cuello)) ** 1.25 * r
    const boca = p.escote * max(0, 1 - (a / cuello) ** 2) * (1 - t) ** 9
    const f = cos(pliegue(k, t)), amp = p.onda * (w / 0.42) * max(0, t) ** 1.4
    return pon(x, h * (t + hombro + boca) + t ** 5 * f * amp * 0.75, e + 0.075 * w * (1 - a ** 3) - 0.012 * a + f * amp)
  }
  // Las caras se ordenan solas para mirar siempre hacia fuera.
  const cara = (a, b, m, n, col) => {
    const z = (b[0] - a[0]) * (n[1] - a[1]) - (b[1] - a[1]) * (n[0] - a[0]) + (m[0] - b[0]) * (n[1] - b[1]) - (m[1] - b[1]) * (n[0] - b[0])
    z * frente < 0 ? paño(b, a, n, m, col) : paño(a, b, m, n, col)
  }
  // Gancho y hombros de la percha, que asoman por el escote.
  viga(pon(0, -0.075, 0), pon(0, 0.01, 0), 0.009, percha)
  if (fino) viga(pon(-0.12 * w, 0.02 * h, 0), pon(0.12 * w, 0.02 * h, 0), 0.014, 0x9a7148)

  const claro = franja === undefined ? undefined : tono(franja, 1.25)
  for (let j = 0; j < filas.length - 1; j++) {
    const t0 = filas[j], t1 = filas[j + 1], t = (t0 + t1) / 2, ultima = j === filas.length - 2
    let base = c
    if (tipo === 'polera' && franja !== undefined && t > 0.3 && t < 0.42) base = franja
    if (tipo === 'chompa') {
      if (franja !== undefined && t > 0.27 && t < 0.48) base = fino && t > 0.33 && t < 0.42 ? claro : franja
      if (fino && ultima) base = tono(c, 0.84)
    }
    if (tipo === 'vestido') {
      if (t > 0.36 && t < 0.42) base = franja ?? tono(c, 0.6)
      if (fino && ultima) base = franja ?? tono(c, 1.35)
    }
    for (let i = 0; i < columnas.length - 1; i++) {
      const a = columnas[i], b = columnas[i + 1], k = (a + b) / 2
      const raya = tipo === 'camisa' && franja !== undefined && i % 2 === 1 ? franja : base
      // El lado del pliegue que da la espalda a la luz va más oscuro.
      const luz = 1.02 - 0.15 * min(1, t * 1.6) * sin(pliegue(k, t)) - 0.13 * k ** 6 - (t < 0.12 ? 0 : 0.03)
      cara(q(a, t1), q(b, t1), q(b, t0), q(a, t0), tono(raya, luz))
    }
  }

  // Mangas: medio tubo que cae pegado al cuerpo, con el codo apenas doblado.
  const [largo, abre, grueso] = p.manga, hw = (tramo(0.1, p.ancho) * w) / 2, corta = largo < 0.4
  const m = fino ? 4 : 2, u = largo * (0.94 + azar(4) * 0.1)
  for (const l of lados) {
    const k = abre * w * (0.9 + azar(5 + l) * 0.35)
    // Cada aro: distancia al eje, altura, cuánto se tumba, media altura y fondo.
    const sisa = [hw * 0.93, 0.09 + (0.12 * w) / h, 0.05, 0.12 * w, -0.075]
    const eje = corta
      ? [sisa, [hw + k, u, 0.62, 0.05 * w, -0.05]]
      : [sisa, [hw + k * 0.75, 0.44, 0.9, 0.03 * w, -0.045], [hw + k, u, 1, 0.012 * w, -0.02]]
    // Puño en la polera y la chompa: el último tramo, del color de la franja.
    const fin = eje.at(-1), previo = eje.at(-2), corte = corta ? 0.76 : 0.9
    if (fino) eje.splice(-1, 0, fin.map((v, i) => previo[i] + (v - previo[i]) * corte))
    const aro = ([x, v, plano, alto, e], i, n) => {
      const r = grueso * w * (1 - (corta ? 0.12 : 0.36) * (n / (eje.length - 1)))
      const g = (PI * i) / m, co = cos(g)
      // Al nacer el aro es vertical, como la sisa; en el puño, casi horizontal.
      return pon(l * (x + co * r * plano), h * v - co * alto, e * w + sin(g) * r)
    }
    for (let n = 0; n < eje.length - 1; n++) {
      const puño = fino && n === eje.length - 2
      const base = !puño ? c : tipo === 'vestido' || tipo === 'camisa' ? tono(c, 0.92) : franja ?? tono(c, 0.8)
      for (let i = 0; i < m; i++) {
        const luz = (l < 0 ? 0.98 : 0.86) - 0.09 * (m > 2 ? abs(i - 1.2) : i)
        cara(aro(eje[n + 1], i, n + 1), aro(eje[n + 1], i + 1, n + 1), aro(eje[n], i + 1, n), aro(eje[n], i, n), tono(base, luz))
      }
      // La espalda de la manga: sin ella se ve la calle a través al mirarla de lado.
      cara(aro(eje[n + 1], 0, n + 1), aro(eje[n + 1], m, n + 1), aro(eje[n], m, n), aro(eje[n], 0, n), tono(base, 0.74))
    }
    if (fino) cara(aro(fin, 0, eje.length - 1), aro(fin, 2, eje.length - 1), aro(fin, 4, eje.length - 1), aro(fin, 4, eje.length - 1), tono(c, 0.35))
  }

  // Cuello: primero la espalda en sombra que se ve por el escote.
  const boca = columnas.filter((k) => abs(k) < cuello)
  for (let i = 0; i < boca.length - 1; i++) {
    const a = boca[i], b = boca[i + 1], atras = (k) => { const v = q(k, 0, -0.1 * w); v[1] = y - 0.004 * h - 0.02 * h * (1 - (k / cuello) ** 2); return v }
    cara(q(a, 0), q(b, 0), atras(b), atras(a), tono(c, 0.42))
    if (tipo === 'camisa') continue
    const alto = tipo === 'chompa' ? 0.05 : 0.028, col = tipo === 'vestido' ? 0xf1ece0 : tono(tipo === 'chompa' ? c : franja ?? c, 0.8)
    const baja = (k) => q(k, 0, 0.007).map((v, n) => (n === 1 ? v - (tipo === 'chompa' ? 0.012 : alto) * h : v)), sube = (k) => q(k, 0, 0.009).map((v, n) => (n === 1 ? v + (tipo === 'chompa' ? 0.038 : 0) * h : v))
    cara(baja(a), baja(b), sube(b), sube(a), col)
  }
  if (!fino) return
  if (tipo === 'camisa') {
    // Dos puntas, tapeta con botones y bolsillo.
    for (const l of lados) cara(q(l * 0.02, 0.02, 0.012), q(l * 0.2, 0.085, 0.02), q(l * 0.33, 0, 0.014), q(l * 0.24, -0.02, 0.006), tono(c, l < 0 ? 1.12 : 1))
    for (let j = 1; j < filas.length - 1; j++) cara(q(-0.045, filas[j + 1], 0.007), q(0.05, filas[j + 1], 0.007), q(0.05, filas[j], 0.007), q(-0.045, filas[j], 0.007), tono(c, 1.1))
    for (let j = 0; j < 5; j++) { const t = 0.16 + j * 0.17; cara(q(-0.018, t + 0.014, 0.013), q(0.024, t + 0.014, 0.013), q(0.024, t, 0.013), q(-0.018, t, 0.013), 0xf2eee2) }
    cara(q(0.3, 0.43, 0.012), q(0.66, 0.43, 0.012), q(0.66, 0.28, 0.008), q(0.3, 0.28, 0.008), tono(c, 0.9))
    cara(q(0.3, 0.3, 0.018), q(0.66, 0.3, 0.018), q(0.66, 0.275, 0.014), q(0.3, 0.275, 0.014), tono(c, 0.72))
  } else if (tipo === 'chompa' && franja !== undefined) {
    // Rombos tejidos sobre la banda clara.
    for (let i = -3; i <= 3; i++) { const k = i * 0.27; cara(q(k - 0.09, 0.375, 0.007), q(k, 0.412, 0.007), q(k + 0.09, 0.375, 0.007), q(k, 0.338, 0.007), i % 2 ? tono(c, 0.85) : tono(franja, 0.7)) }
  } else if (tipo === 'polera' && franja === undefined) {
    // Estampado al pecho: un hexágono de dos tonos y su renglón debajo.
    const tinta = ((c >> 8) & 255) > 150 ? tono(c, 0.45) : 0xeae4d2
    cara(q(-0.17, 0.39, 0.007), q(0.17, 0.39, 0.007), q(0.31, 0.315, 0.007), q(-0.31, 0.315, 0.007), tono(tinta, 0.78))
    cara(q(-0.31, 0.315, 0.007), q(0.31, 0.315, 0.007), q(0.17, 0.24, 0.007), q(-0.17, 0.24, 0.007), tinta)
    cara(q(-0.31, 0.45, 0.007), q(0.31, 0.45, 0.007), q(0.31, 0.42, 0.007), q(-0.31, 0.42, 0.007), tinta)
  }
}
