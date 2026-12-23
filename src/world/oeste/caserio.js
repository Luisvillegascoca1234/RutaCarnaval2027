import { altitude, cerroLibre } from '../grade'
import { hillFloor } from '../hill'
import { huellas } from './huellas'
import { seguirTrazado } from '../seguirMuro'
import * as M from './materia'

// Las casas que se ven por encima de las fachadas, desde las calles altas y
// desde el cerro: volumen, cubierta y ventanas menudas sobre la huella real.
const muros = [0xa8876b, 0xb08d70, 0x9c7d63, 0xa98c6d, 0xb39878, 0x98806a, 0xb5a58f, 0xcfc4ae, 0xa8876b, 0xb39072, 0x9f8468, 0xc2b59f]
// Los tonos pálidos van revocados; el resto, ladrillo sin revocar o adobe.
const palidos = [6, 7, 11]
const lado = 48, terraplen = [0x85705a, 0x7b6751, 0x8f7a62]
// Suelo que se ve: la rasante más el relieve del Pie de Gallo donde aflora.
const suelo = (x, z) => altitude(x, z) + hillFloor(x, z)
const num = (s) => parseInt(s, 36)
const oscuro = (c, f) => [16, 8, 0].reduce((q, s) => q | Math.min(255, Math.round(((c >> s) & 255) * f)) << s, 0)

// Cada casa se desplaza entera lo que la esquina suya que más arrastra el muro.
function conSuMuro(casa) {
  const { x, z, w, d, a } = casa, u = Math.cos(a), v = Math.sin(a)
  let mayor = 0
  for (const [s, t] of [[0, 0], [-w, -d], [w, -d], [w, d], [-w, d]]) {
    const X = x + s * u - t * v, Z = z + s * v + t * u, [A, B] = seguirTrazado(X, Z), m = Math.hypot(A - X, B - Z)
    if (m > mayor) { mayor = m; casa.x = x + A - X; casa.z = z + B - Z }
  }
}

// enCerro separa las que se levantan sobre el cerro (ladera.js) de las que están
// entre las manzanas.
export function caserioOeste(conjunto, enCerro = false) {
  const celdas = new Map()
  for (const h of huellas.match(/\w{15}/g)) {
    const x = num(h.slice(0, 3)) / 2 - 2000, z = num(h.slice(3, 6)) / 2 + 400
    // Evitar solapes con el pabellón histórico y el coliseo cubierto del Anglo Americano.
    if (x > -1606 && x < -1556 && z > 1142 && z < 1180) continue
    // En el cerro abierto ya las reparte hill.js sobre su propio relieve.
    if (cerroLibre(x, z) > (z < 615 || x > -1460 ? .3 : .9)) continue
    if (hillFloor(x, z) > .5 !== enCerro) continue
    const c = h.slice(12).replace(/./g, '$&$&')
    const casa = { x, z, w: num(h.slice(6, 8)) / 4, d: num(h.slice(8, 10)) / 4, a: num(h[10]) * Math.PI / 36, n: +h[11], c: parseInt(c, 16), k: (Math.imul(Math.round(x * 2), 7919) ^ Math.imul(Math.round(z * 2), 104729)) >>> 0 }
    conSuMuro(casa)
    const id = Math.floor(x / lado) + ',' + Math.floor(z / lado)
    if (!celdas.has(id)) celdas.set(id, [])
    celdas.get(id).push(casa)
  }
  for (const [id, casas] of celdas) {
    const [X, Z] = id.split(',').map((q) => (+q + .5) * lado)
    // De cerca, la misma casa un dedo más ancha con la materia de cada cara.
    const cercano = () => {
      const alza = ([x, y, z]) => [x + X, y + .015, z + Z]
      const piel = (a, b, c, d, color, clase = 0) => M.caraEnCota(alza(a), alza(b), alza(c), alza(d), color, clase)
      for (const c of casas) if (c.w <= 12) casa(piel, { ...c, w: c.w + .02, d: c.d + .02 }, X, Z, true)
    }
    conjunto(X, Z, 0, () => ({ paño }) => { for (const c of casas) (c.w > 12 ? nave : casa)(paño, c, X, Z) }, { cotaAbsoluta: true, cercano })
  }
}

// Polideportivo cubierto: zócalo de hormigón hasta la explanada, costados
// abiertos entre pilares y bóveda de chapa con su franja de luz. El largo, el
// ancho y la cubierta son los del satélite; la altura, estimada.
function nave(paño, { x, z, w, d, a, c }, X, Z) {
  const u = Math.cos(a), v = Math.sin(a), P = (s, y, t) => [x + s * u - t * v - X, y, z + s * v + t * u - Z]
  const cotas = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([s, t]) => suelo(x + s * u - t * v, z + s * v + t * u))
  const bajo = Math.min(...cotas) - .5, F = Math.min(...cotas) * .6 + Math.max(...cotas) * .4, H = F + 5.6, zocalo = 0xb0a89a, pilar = 0x7f8a8c, dentro = 0x4c4f4e
  const lado = (s, t, S, T, n) => {
    paño(P(s, bajo, t), P(S, bajo, T), P(S, F, T), P(s, F, t), terraplen[0]); paño(P(s, F, t), P(S, F, T), P(S, F + 1.1, T), P(s, F + 1.1, t), zocalo)
    for (let k = 0; k < n; k++) { const f = (q) => [s + (S - s) * q, t + (T - t) * q], [e, g] = f(k / n), [E, G] = f((k + .12) / n), [i, j] = f((k + 1) / n); paño(P(e, F + 1.1, g), P(E, F + 1.1, G), P(E, H, G), P(e, H, g), pilar); paño(P(E, F + 1.1, G), P(i, F + 1.1, j), P(i, H - .9, j), P(E, H - .9, G), dentro); paño(P(E, H - .9, G), P(i, H - .9, j), P(i, H, j), P(E, H, G), 0xa9adab) }
  }
  lado(-w, -d, w, -d, 6); lado(w, -d, w, d, 4); lado(w, d, -w, d, 6); lado(-w, d, -w, -d, 4)
  const arco = [[-1.05, 0], [-.72, 1.7], [-.28, 2.75], [.28, 2.75], [.72, 1.7], [1.05, 0]], tonos = [oscuro(c, .8), oscuro(c, .88), 0xf0efe9, oscuro(c, .84), oscuro(c, .76)]
  arco.slice(1).forEach(([t, h], k) => { const [T, g] = arco[k]; paño(P(w + .6, H + g, T * d), P(-w - .6, H + g, T * d), P(-w - .6, H + h, t * d), P(w + .6, H + h, t * d), tonos[k]); for (const s of [-w, w]) { paño(P(s, H, T * d), P(s, H, t * d), P(s, H + h, t * d), P(s, H + g, T * d), 0x9da3a2); paño(P(s, H, t * d), P(s, H, T * d), P(s, H + g, T * d), P(s, H + h, t * d), 0x9da3a2) } })
}

function casa(paño, { x, z, w, d, a, n, c, k }, X, Z, cerca) {
  const u = Math.cos(a), v = Math.sin(a), P = (s, y, t) => [x + s * u - t * v - X, y, z + s * v + t * u - Z]
  const cotas = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([s, t]) => suelo(x + s * u - t * v, z + s * v + t * u))
  const bajo = Math.min(...cotas), alto = Math.max(...cotas), F = Math.max(bajo, alto - 1.4) + .15, H = F + 2.65 * n, y0 = bajo - .5
  // En la cuesta la casa se apoya en un terraplén de piedra, no en un muro de su color.
  const muro = muros[k % 12], pie = F - bajo > 1.4 ? F - .1 : y0, piedra = terraplen[k % 3]
  const obra = palidos.includes(k % 12) ? M.ESTUCO : n > 1 || k >> 8 & 1 ? M.LADRILLO : M.ADOBE
  const rojiza = (c >> 16 & 255) > (c & 255) * 1.45, chapa = rojiza && k >> 9 & 1 ? M.TEJA : M.CALAMINA
  const q = (s, t, S, T) => { paño(P(s, pie, t), P(S, pie, T), P(S, H, T), P(s, H, t), muro, obra); if (pie > y0) paño(P(s, y0, t), P(S, y0, T), P(S, pie, T), P(s, pie, t), piedra, M.PIEDRA) }
  q(-w, -d, w, -d); q(w, -d, w, d); q(w, d, -w, d); q(-w, d, -w, -d)
  // Las cubiertas pardas y sin brillo suelen ser losas; el resto, chapa o teja.
  const claro = (c >> 16 & 255) + (c >> 8 & 255) + (c & 255), forma = k >> 5 & 7
  if (n > 1 && forma < 3 && claro < 560) {
    paño(P(-w, H, -d), P(w, H, -d), P(w, H, d), P(-w, H, d), c, M.HORMIGON)
    for (const [s, t, S, T] of [[-w, -d, w, -d], [w, -d, w, d], [w, d, -w, d], [-w, d, -w, -d]]) paño(P(s, H, t), P(S, H, T), P(S, H + .35, T), P(s, H + .35, t), oscuro(muro, .92), obra)
  } else {
    const e = .3, sube = .22 * Math.min(d, 5), o = oscuro(c, .9)
    if (forma < 6) {
      paño(P(-w - e, H - .06, -d - e), P(w + e, H - .06, -d - e), P(w + e, H + sube, 0), P(-w - e, H + sube, 0), c, chapa)
      paño(P(w + e, H - .06, d + e), P(-w - e, H - .06, d + e), P(-w - e, H + sube, 0), P(w + e, H + sube, 0), o, chapa)
      for (const s of [-w, w]) paño(P(s, H, -d), P(s, H, d), P(s, H + sube, 0), P(s, H + sube, 0), muro, obra)
    } else {
      paño(P(-w - e, H - .02, -d - e), P(w + e, H - .02, -d - e), P(w + e, H + sube, d + e), P(-w - e, H + sube, d + e), c, chapa)
      for (const s of [-w, w]) paño(P(s, H, -d), P(s, H, d), P(s, H + sube, d), P(s, H + sube, d), muro, obra)
      paño(P(-w, H, d), P(w, H, d), P(w, H + sube, d), P(-w, H + sube, d), muro, obra)
    }
  }
  const m = Math.max(1, Math.round(w / 1.9)), vidrio = 0x3a3f44
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    if ((k >> (i * 3 + j)) % 4 === 0) continue
    const s = -w + (j + .5) * 2 * w / m, y = F + 2.65 * i + .95
    for (const q of [-1, 1]) {
      const vano = (l, r, h, H, v, col, clase) => { const t = q * (d + v); paño(P(s + l, y + h, t), P(s + r, y + h, t), P(s + r, y + H, t), P(s + l, y + H, t), col, clase) }
      vano(-.55, .55, 0, 1.05, .03, vidrio)
      if (!cerca) continue
      // Marco, alféizar y dos hojas; alguna con visillo.
      vano(-.62, .62, -.1, 1.1, .036, 0x8d8478, M.HORMIGON)
      vano(-.53, .53, .02, 1.03, .046, k >> 4 & 1 ? 0x5b4434 : 0xb9b6ac, M.CHAPA)
      for (const m of [-1, 1]) vano(m * .27 - .22, m * .27 + .22, .08, .97, .056, (k >> i + j + (m > 0) & 3) === 1 ? 0x9b978c : 0x2b3036)
    }
  }
}
