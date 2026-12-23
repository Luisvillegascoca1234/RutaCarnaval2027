import { CARTEL, CHAPA, HIERRO, MADERA, PERSIANA } from './materia'
import { random } from './path'
import { cortinaRelieve, hojaRelieve, portonRelieve } from './carpinteriasSur'
import { surtido } from './surtidoTiendas'

// Puertas y cortinas de las casas corrientes. Cada vano saca de su semilla la
// clase, la pintura y el modelo: así dos vecinas no repiten la misma hoja, y de
// lejos y de cerca es la misma pieza.
const barniz = [0xd9cbc0, 0xb9a598, 0x96857b, 0x7c6c66, 0xe6d6c2]
const oleo = [0x43584a, 0x54382a, 0x36506a, 0x66302c, 0xb3a386, 0x6c5a47, 0x3f3a36]
const lamina = [0x62676a, 0x4a4e50, 0x43594b, 0x8d918c, 0x34455c, 0x68332f, 0x9c937d, 0x5a4a44, 0x7b8285]
const forja = [0x2b2d2e, 0x2b2d2e, 0xd6d2c6, 0x33483c]
const persianas = [0x827f78, 0x6f6d69, 0x8e8a80, 0x5f6970, 0x746857, 0x7b7c7a, 0x595854, 0x665e52]
// Tono medio de las muestras, para pasar de tinte a color propio.
const natural = { madera: 0x73452e, porton: 0x684330 }, LAMINA = 0xbdbdbd
const mezcla = (a, b) => [16, 8, 0].reduce((s, k) => s | (Math.round((((a >> k) & 255) * ((b >> k) & 255)) / 255) << k), 0)

const semilla = (w, i) => (((w.seed | 0) % 9973) * 31 + i * 577 + 7) >>> 0

export function hoja(w, i, tile, color) {
  const s = semilla(w, i), t = (s * 7919) % 100
  // Un color puesto a mano se pensó como tinte de la muestra: se respeta.
  if (color && natural[tile]) return { s, tile, color }
  if (color) return { s, color: mezcla(color, LAMINA), materia: CHAPA, metal: true }
  if (t < 14 && tile === 'madera') return { s, tile, color: 0x8f7d73, reja: HIERRO | forja[s % forja.length] }
  if (t < 40) return { s, tile, color: barniz[s % barniz.length] }
  if (t < 64) return { s, color: oleo[s % oleo.length], materia: MADERA }
  return { s, color: lamina[s % lamina.length], materia: CHAPA, metal: true }
}
export const persiana = (w, i, color) => PERSIANA | (color ? mezcla(color, LAMINA) : persianas[semilla(w, i) % persianas.length])

// El paño entero, que es lo único que se ve desde la esquina.
export function hojaLejos(g, p, x, y, b, h, d) {
  if (p.tile) g.panel(x, y, d, b, h, p.color, p.tile)
  else g.panel(x, y, d, b, h, p.materia | p.color)
  if (p.reja) reja(g, p, x, y - h / 2, b, h, 0.15, false)
}
// Reja de seguridad delante de la hoja: barrotes, tres pletinas y la chapa de
// abajo, que tapa hasta la rodilla.
function reja({ panel, box }, { reja: c }, x, y0, b, h, z, fino) {
  const n = Math.max(5, Math.round(b / 0.125)), zocalo = 0.46
  for (let i = 1; i < n; i++) {
    const X = x - b / 2 + (b * i) / n
    if (fino) box(X, y0 + zocalo + (h - zocalo) / 2, z, 0.018, h - zocalo, 0.018, c)
    else panel(X, y0 + zocalo + (h - zocalo) / 2, z, 0.02, h - zocalo, c)
  }
  if (!fino) return panel(x, y0 + zocalo / 2, z, b, zocalo, c)
  for (const t of [zocalo + 0.02, 1.02, h * 0.7, h - 0.05]) box(x, y0 + t, z + 0.004, b, 0.036, 0.024, c)
  box(x, y0 + zocalo / 2 + 0.02, z - 0.004, b - 0.02, zocalo - 0.04, 0.012, c)
  for (const s of [-1, 1]) box(x + (s * b) / 2 - s * 0.02, y0 + h / 2, z, 0.036, h, 0.03, c)
}

// Lo que se ve a menos de sesenta metros: tableros, refuerzos, candados.
export function hojaCerca(g, p, x, y0, b, h, z) {
  const c = p.tile ? mezcla(natural[p.tile] || natural.madera, p.color) : p.color
  if (b > 2.5) return portonRelieve(g, x, y0, b, h, c, z, p.s)
  hojaRelieve(g, x, y0, b, h, c, z, b > 1.05 ? 2 : 1, p.s, !!p.metal)
  if (p.reja) reja(g, p, x, y0, b, h, 0.158, true)
}

// Escaparate de un estudio: retratos, grupos y cerros enmarcados. De lejos
// bastan los marcos y sus fondos; las figuras son del nivel menudo.
export const esEstudio = (c) => c.material === 'afiches' && /FOTO|COLOR/.test(c.nombre) && !/COPIA/.test(c.nombre)
export function escaparateFotos(g, i, { x, b, h, puerta }, fino) {
  const n = Math.max(1, Math.round(b / 1.5)), v = b / n
  for (let k = 0; k < n; k++) {
    const X = x - b / 2 + v * (k + 0.5), paso = n > 1 && Math.abs(X - puerta) < 0.05
    retratos(g, X, paso ? 0.55 : 0.4, v * (paso ? 0.82 : 1) - 0.06, h - (paso ? 1.2 : 0.79), fino ? 0.072 : 0.042, semilla(g.w, i) + k * 71, fino)
  }
}
const pieles = [0xb98360, 0xa06a48, 0xcf9d78], ropas = [0x2f4a7a, 0x8c2f35, 0xe8e2d4, 0x3b3b40, 0x5b7a4a, 0xc9a13b]
const telones = [0x6f8aa0, 0xb8a78c, 0x4f5a55, 0xcfd6da]
function retratos({ panel, quad }, x, y0, b, h, z, s, fino) {
  const r = random(s), una = (l) => l[Math.floor(r() * l.length)]
  const falda = (o, y, a, c, alto, d, color) => quad([o - a, y, d], [o + a, y, d], [o + c, y + alto, d], [o - c, y + alto, d], CARTEL | color)
  panel(x, y0 + h / 2, z, b, h, CARTEL | 0xd9d2c2)
  for (let y = y0 + 0.07; y < y0 + h - 0.24;) {
    const alto = Math.min(y0 + h - y - 0.05, 0.27 + r() * 0.26)
    for (let a = x - b / 2 + 0.05; a < x + b / 2 - 0.16;) {
      const ancho = Math.min(x + b / 2 - a - 0.04, alto * (r() < 0.6 ? 0.76 : 1.34)), m = a + ancho / 2, n = y + alto / 2
      const B = ancho - 0.036, H = alto - 0.036, k = ancho > alto ? 3 : 1
      panel(m, n, z + 0.006, ancho, alto, CARTEL | una([0x2b2320, 0x8a6236, 0xc7a65a, 0xefebe0]))
      if (k > 1 && r() < 0.6) {
        const c = m + (r() - 0.5) * B * 0.4
        panel(m, n + H * 0.16, z + 0.011, B, H * 0.68, CARTEL | 0x86b2cf)
        panel(m, n - H * 0.34, z + 0.011, B, H * 0.32, CARTEL | 0x7d6a43)
        if (fino) falda(c, n - H * 0.19, B * 0.33, 0.02, H * 0.43, z + 0.016, 0x5a5148)
      } else {
        panel(m, n, z + 0.011, B, H, CARTEL | una(telones))
        for (let i = 0; i < k; i++) {
          const o = m + (i - (k - 1) / 2) * B * 0.3, t = Math.min(B * (k > 1 ? 0.3 : 0.62), H * 0.52), piel = una(pieles), ropa = una(ropas)
          if (!fino) continue
          falda(o, n - H / 2, t * 0.5, t * 0.27, H * 0.4, z + 0.016, ropa)
          panel(o, n + H * 0.15, z + 0.021, t * 0.5, H * 0.38, CARTEL | 0x221a17)
          panel(o, n + H * 0.1, z + 0.026, t * 0.38, H * 0.32, CARTEL | piel)
        }
      }
      a += ancho + 0.035
    }
    y += alto + 0.045
  }
}

const generos = new Set(['libros', 'botica', 'telas', 'ropa', 'abarrotes', 'celulares', 'gastronomia', 'frutas', 'zapatos', 'ferreteria', 'repuestos'])

// Un hueco de la planta baja, tal como lo reparte `plantaBaja`.
export function localCerca(g, i, hueco) {
  const { c, x, b, h } = hueco, { w } = g, m = c.material, s = semilla(w, i), y0 = 0.125
  if (m === 'cortinaMetal') cortinaRelieve(g, x, y0, b - 0.09, h - 0.05, persiana(w, i, c.color) & 0xffffff, 0.052, s)
  else if (m === 'cochera' || m === 'metal') portonRelieve(g, x, y0, b - 0.09, h - 0.05, hoja(w, i, m, c.color).color, 0.052, s)
  else if (m === 'madera' || m === 'porton') hojaCerca(g, hoja(w, i, m, c.color), x, y0, b - 0.09, h > 2.7 ? h - 0.49 : h - 0.05, 0.052)
  else if (esEstudio(c)) escaparateFotos(g, i, hueco, true)
  else if (generos.has(m) && !c.reja && b > 1.1 && s % 5 < 3) surtido(g, m, x, 0.125, b, Math.min(h, 2.5), 0.12, s, { paso: b > 1.5 ? 0.78 : 0.4 })
}
