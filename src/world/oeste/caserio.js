import { altitude, cerroLibre } from '../grade'
import { hillFloor } from '../hill'
import { huellas } from './huellas'

// Las casas que se ven por encima de las fachadas, desde las calles altas y
// desde el cerro: volumen, cubierta y ventanas menudas sobre la huella real.
const muros = [0xa8876b, 0xb08d70, 0x9c7d63, 0xa98c6d, 0xb39878, 0x98806a, 0xb5a58f, 0xcfc4ae, 0xa8876b, 0xb39072, 0x9f8468, 0xc2b59f]
const lado = 48
// Suelo que se ve: la rasante más el relieve del Pie de Gallo donde aflora.
const suelo = (x, z) => altitude(x, z) + hillFloor(x, z)
const num = (s) => parseInt(s, 36)
const oscuro = (c, f) => [16, 8, 0].reduce((q, s) => q | Math.min(255, Math.round(((c >> s) & 255) * f)) << s, 0)

export function caserioOeste(conjunto) {
  const celdas = new Map()
  for (const h of huellas.match(/\w{15}/g)) {
    const x = num(h.slice(0, 3)) / 2 - 2000, z = num(h.slice(3, 6)) / 2 + 400
    // En el cerro abierto ya las reparte hill.js sobre su propio relieve.
    if (cerroLibre(x, z) > (z < 615 || x > -1460 ? .3 : .9)) continue
    const c = h.slice(12).replace(/./g, '$&$&')
    const casa = { x, z, w: num(h.slice(6, 8)) / 4, d: num(h.slice(8, 10)) / 4, a: num(h[10]) * Math.PI / 36, n: +h[11], c: parseInt(c, 16), k: (Math.imul(Math.round(x * 2), 7919) ^ Math.imul(Math.round(z * 2), 104729)) >>> 0 }
    const id = Math.floor(x / lado) + ',' + Math.floor(z / lado)
    if (!celdas.has(id)) celdas.set(id, [])
    celdas.get(id).push(casa)
  }
  for (const [id, casas] of celdas) {
    const [X, Z] = id.split(',').map((q) => (+q + .5) * lado)
    conjunto(X, Z, 0, () => ({ paño }) => { for (const c of casas) casa(paño, c, X, Z) }, { cotaAbsoluta: true })
  }
}

function casa(paño, { x, z, w, d, a, n, c, k }, X, Z) {
  const u = Math.cos(a), v = Math.sin(a), P = (s, y, t) => [x + s * u - t * v - X, y, z + s * v + t * u - Z]
  const cotas = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([s, t]) => suelo(x + s * u - t * v, z + s * v + t * u))
  const bajo = Math.min(...cotas), alto = Math.max(...cotas), F = Math.max(bajo, alto - 1.4) + .15, H = F + 2.65 * n, y0 = bajo - .5
  const muro = muros[k % 12], q = (s, t, S, T) => paño(P(s, y0, t), P(S, y0, T), P(S, H, T), P(s, H, t), muro)
  q(-w, -d, w, -d); q(w, -d, w, d); q(w, d, -w, d); q(-w, d, -w, -d)
  // Las cubiertas pardas y sin brillo suelen ser losas; el resto, chapa o teja.
  const claro = (c >> 16 & 255) + (c >> 8 & 255) + (c & 255), forma = k >> 5 & 7
  if (n > 1 && forma < 3 && claro < 560) {
    paño(P(-w, H, -d), P(w, H, -d), P(w, H, d), P(-w, H, d), c)
    for (const [s, t, S, T] of [[-w, -d, w, -d], [w, -d, w, d], [w, d, -w, d], [-w, d, -w, -d]]) paño(P(s, H, t), P(S, H, T), P(S, H + .35, T), P(s, H + .35, t), oscuro(muro, .92))
  } else {
    const e = .3, sube = .22 * Math.min(d, 5), o = oscuro(c, .9)
    if (forma < 6) {
      paño(P(-w - e, H - .06, -d - e), P(w + e, H - .06, -d - e), P(w + e, H + sube, 0), P(-w - e, H + sube, 0), c)
      paño(P(w + e, H - .06, d + e), P(-w - e, H - .06, d + e), P(-w - e, H + sube, 0), P(w + e, H + sube, 0), o)
      for (const s of [-w, w]) paño(P(s, H, -d), P(s, H, d), P(s, H + sube, 0), P(s, H + sube, 0), muro)
    } else {
      paño(P(-w - e, H - .02, -d - e), P(w + e, H - .02, -d - e), P(w + e, H + sube, d + e), P(-w - e, H + sube, d + e), c)
      for (const s of [-w, w]) paño(P(s, H, -d), P(s, H, d), P(s, H + sube, d), P(s, H + sube, d), muro)
      paño(P(-w, H, d), P(w, H, d), P(w, H + sube, d), P(-w, H + sube, d), muro)
    }
  }
  const m = Math.max(1, Math.round(w / 1.9)), vidrio = 0x3a3f44
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    if ((k >> (i * 3 + j)) % 4 === 0) continue
    const s = -w + (j + .5) * 2 * w / m, y = F + 2.65 * i + .95
    for (const t of [-d - .03, d + .03]) paño(P(s - .55, y, t), P(s + .55, y, t), P(s + .55, y + 1.05, t), P(s - .55, y + 1.05, t), vidrio)
  }
}
