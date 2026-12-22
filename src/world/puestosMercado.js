import * as T from 'three'
import { altitude, nivelarPredio } from './grade'
import { navesMercado } from './mercadoLopezNaves'
import { random } from './path'
import { tinte } from './piezasBolivarEste'
import { mercaderia } from './puestosMercadoGeneros'
import { puestos } from './puestosMercadoTrazado'

// Puestos callejeros del mercado Fermín López. La estructura de cada puesto
// (toldo, patas, mesa) va en la malla de su celda; el género y los detalles,
// en la malla cercana. Todo queda fusionado por celda, sin objetos sueltos.
const color = new T.Color(), lados = [-1, 1], fierro = 0x8b8d8c

// Herramientas de dibujo en los ejes del puesto: s a lo largo de la calle,
// y sobre el suelo y d hacia el comprador.
function lapiz(batch, cylinder, leaves, p) {
  // En los puestos que quedan en espejo hay que invertir el orden de los
  // vértices: la normal debe salir de la lona para que no se dé sombra sola.
  const giro = -Math.atan2(p.dz, p.dx), espejo = p.dx * p.nz - p.dz * p.nx < 0
  const pt = (s, y, d) => [p.x + p.dx * s + p.nx * d, y, p.z + p.dz * s + p.nz * d]
  const caja = (s, y, d, l, h, f, c, g = 0, rx = 0) => batch.box(...pt(s, y, d), l, h, f, c, giro + g, rx)
  return {
    pt, caja,
    tubo: (s, y, d, r, h, c) => batch.model(cylinder, ...pt(s, y, d), r, h, r, c),
    globo: (s, y, d, r, c, ry = r) => batch.model(leaves, ...pt(s, y, d), r, ry, r, c),
    paño: (a, b, c, d, col) => batch.quad(...(espejo ? [b, a, d, c] : [a, b, c, d]).map(q => pt(...q)), color.set(col)),
  }
}

function toldo(t, p) {
  const { caja, paño } = t, { w, f, tono, forma } = p, m = w / 2, F = f / 2, r = random(p.seed)
  const alto = 2.38 + r() * .16, bajo = 2.16, v = F + .3
  for (const s of lados) {
    caja(s * (m - .06), 1.12, F - .05, .045, 2.24, .045, fierro)
    caja(s * (m - .06), alto / 2, -F + .06, .045, alto, .045, fierro)
  }
  if (forma === 1) {
    // Lona a dos aguas sobre una vara central.
    paño([-m, bajo, v], [m, bajo, v], [m, alto + .14, 0], [-m, alto + .14, 0], tono)
    paño([-m, alto + .14, 0], [m, alto + .14, 0], [m, bajo, -F], [-m, bajo, -F], tinte(tono, .95))
  } else {
    // Lona tensada hacia el frente, con la comba de las cuerdas.
    const h = alto + .12
    paño([-m, bajo, v], [0, bajo - .05, v], [0, h - .07, -F], [-m, h, -F], tono)
    paño([0, bajo - .05, v], [m, bajo, v], [m, h, -F], [0, h - .07, -F], tinte(tono, .97))
  }
  paño([-m, bajo - .2, v + .01], [m, bajo - .2, v + .01], [m, bajo, v], [-m, bajo, v], tinte(tono, .87))
  if (forma === 2) paño([-m, .9, -F], [m, .9, -F], [m, alto, -F], [-m, alto, -F], tinte(tono, .8))
  // Mesa vestida con su mantel hasta el suelo.
  const tela = [0x5a7897, 0xa3625a, 0xddd5c2, 0x6a8770, 0x857060, 0xc6cacb][Math.floor(r() * 6)]
  caja(0, .4, .34, w - .24, .78, f * .5, tela)
  caja(0, .8, .34, w - .16, .035, f * .54, tinte(tela, .82))
  t.genero = { ancho: w - .3, y: .82, d: .34, fondo: f * .48, alto: bajo }
}

function caseta(t, p) {
  const { caja, paño } = t, { w, f, col, venta, lona } = p, m = w / 2, F = f / 2, h = 2.42
  const chapa = [0xaeb1ae, 0xa39a8c, 0xb7b9b4][p.seed % 3]
  for (const s of lados) caja(s * (m - .03), h / 2, 0, .06, h, f, col)
  caja(0, h / 2, -F + .03, w, h, .06, tinte(col, .8))
  paño([-m - .05, h - .04, F + .42], [m + .05, h - .04, F + .42], [m + .05, h + .22, -F], [-m - .05, h + .22, -F], chapa)
  caja(0, h - .16, F - .03, w, .3, .06, tinte(col, .95))
  if (!venta) { caja(0, 1.14, F - .05, w - .12, 1.96, .05, tinte(col, 1.06)); return }
  if (lona) {
    paño([-m, 2.02, F + 1], [m, 2.02, F + 1], [m, h - .1, F], [-m, h - .1, F], lona)
    paño([-m, 1.9, F + 1.01], [m, 1.9, F + 1.01], [m, 2.02, F + 1], [-m, 2.02, F + 1], tinte(lona, .85))
  }
  caja(0, .5, F - .4, w - .14, .74, .7, tinte(col, .75))
  for (const y of [1.1, 1.6]) caja(0, y, -F + .22, w - .16, .035, .32, 0x8b6b4c)
  t.genero = { ancho: w - .3, y: .88, d: F - .4, fondo: .62, alto: 2.05, estantes: [1.12, 1.62], de: -F + .22 }
}

function sombrilla(t, s, d, tonos, y = 2.05, r = 1.02) {
  t.tubo(s, y / 2 + .2, d, .022, y + .2, fierro)
  const p = (i, R, h) => [s + R * Math.sin(i * Math.PI / 4), h, d + R * Math.cos(i * Math.PI / 4)]
  for (let i = 0; i < 8; i++) {
    const c = tonos[i % tonos.length]
    t.paño(p(i, r * .5, y + .24), p(i + 1, r * .5, y + .24), p(i + 1, .02, y + .36), p(i, .02, y + .36), c)
    t.paño(p(i, r, y), p(i + 1, r, y), p(i + 1, r * .5, y + .24), p(i, r * .5, y + .24), c)
    t.paño(p(i, r, y - .13), p(i + 1, r, y - .13), p(i + 1, r, y), p(i, r, y), tinte(c, .85))
  }
}

function carro(t, p) {
  const { caja, paño } = t, { col, w, f } = p
  caja(0, .68, 0, w, .52, f, col); caja(0, .96, 0, w + .06, .05, f + .06, 0xe5e0d2)
  for (const s of lados) for (let i = 0; i < 8; i++) {
    // Ruedas de bicicleta a los costados, como octógonos macizos.
    const q = k => [Math.cos(k * Math.PI / 4) * .27 - .12, .28 + Math.sin(k * Math.PI / 4) * .27, s * (f / 2 + .04)]
    paño([-.12, .28, s * (f / 2 + .04)], q(i), q(i + 1), [-.12, .28, s * (f / 2 + .04)], i % 2 ? 0x3a3a3c : 0x59595b)
  }
  caja(w * .42, .24, 0, .05, .46, .05, fierro); caja(-w * .62, .86, 0, w * .3, .04, f * .8, fierro)
  sombrilla(t, .1, -.1, p.sombra)
  t.genero = { ancho: w - .1, y: .98, d: 0, fondo: f - .08, alto: 1.9 }
}

function kiosco(t, p) {
  const { caja, paño } = t, { w, f, col, abierto } = p, m = w / 2, F = f / 2
  if (!abierto) { caja(0, .95, 0, w, 1.9, f, col); caja(0, 1.94, 0, w + .12, .07, f + .12, tinte(col, .75)); caja(0, 1.2, F + .01, w * .7, .5, .03, tinte(col, .85)); return }
  caja(0, .5, 0, w, .98, f, col); caja(0, 1.5, -F + .04, w, 1.1, .06, tinte(col, .8))
  for (const s of lados) { caja(s * (m - .04), 1.5, 0, .06, 1.1, f, tinte(col, .9)) }
  paño([-m - .1, 2.12, F + .6], [m + .1, 2.12, F + .6], [m + .1, 2.3, -F], [-m - .1, 2.3, -F], tinte(col, 1.1))
  caja(0, 1.02, F - .2, w + .1, .05, .6, 0xdcc79f)
  t.genero = { ancho: w - .2, y: 1.05, d: F - .22, fondo: .5, alto: 2 }
}

function manta(t, p) {
  const { paño } = t, m = p.w / 2, F = p.f / 2, y = .17
  paño([-m, y, F], [m, y, F], [m, y, -F], [-m, y, -F], [0x5f7f9f, 0xa9625b, 0xdcd4c0, 0x708b72][p.seed % 4])
  t.genero = { ancho: p.w - .15, y, d: .1, fondo: p.f * .7, alto: 0 }
}
const formas = { toldo, caseta, carro, kiosco, manta }

// Dibuja un puesto y lo deja a plomo sobre la rasante de su centro.
function levantar(batch, cylinder, leaves, p, cerca) {
  const desde = batch.p.length, t = lapiz(batch, cylinder, leaves, p)
  if (cerca) {
    // Repetir la forma sin geometría sólo para conocer el plano del género.
    const nulo = { caja() {}, tubo() {}, globo() {}, paño() {}, pt: t.pt }
    formas[p.tipo](nulo, p)
    if (p.tipo === 'caseta' && !p.venta) for (let y = .3; y < 2.05; y += .16) t.caja(0, y, p.f / 2 - .018, p.w - .14, .022, .02, tinte(p.col, .8))
    // Ondas de la calamina, sobre el mismo plano inclinado del techo.
    if (p.tipo === 'caseta') for (let s = -p.w / 2; s < p.w / 2; s += .19) t.paño([s, 2.4, p.f / 2 + .43], [s + .07, 2.4, p.f / 2 + .43], [s + .07, 2.66, -p.f / 2], [s, 2.66, -p.f / 2], 0x8f938f)
    if (nulo.genero) mercaderia(t, p, nulo.genero)
  } else formas[p.tipo](t, p)
  // Los de la acera arrancan 13 cm más arriba que los de la calzada.
  const acera = p.d < 2.2 || p.d > 8.4 || p.tipo === 'caseta'
  if (acera && p.tipo !== 'manta') for (let i = desde + 1; i < batch.p.length; i += 3) batch.p[i] += .13
  nivelarPredio(altitude(p.x, p.z), batch.p, desde)
}

// Huella del puesto en discos: tres a lo largo y dos de fondo.
function huella(p, disco) {
  const r = Math.min(.5, p.f / 2 + .04), a = Math.max(0, p.w / 2 - r + .06), b = Math.max(0, p.f / 2 - r + .03)
  const n = Math.max(2, Math.ceil(2 * a / .62)), m = b > .12 ? 1 : 0
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
    const s = -a + 2 * a * i / n, d = m ? -b + 2 * b * j : 0
    disco(p.x + p.dx * s + p.nx * d, p.z + p.dz * s + p.nz * d, r)
  }
}

// Se llama al final de equiparCentro, con los postes y árboles ya puestos.
// Un puesto se retira si su propio sitio está ocupado o si, entre él y un
// poste de la acera, no quedan 2,2 m de paso.
export function puestosMercado(cell, disco, ocupado) {
  const porCelda = new Map()
  for (const p of puestos) {
    const libre = (s, d) => !ocupado(p.x + p.dx * s + p.nx * d, p.z + p.dz * s + p.nz * d)
    p.vivo = true
    for (let s = -p.w / 2; s <= p.w / 2 + .01 && p.vivo; s += p.w / 6) {
      for (let d = -p.f / 2; d <= p.f / 2; d += p.f / 4) if (!libre(s, d)) p.vivo = false
    }
    // El margen lateral deja sitio para rodear el poste por la calzada.
    if (p.pasillo) for (let s = -p.w / 2 - 1.6; s <= p.w / 2 + 1.6; s += .2) {
      for (let d = p.f / 2 + .1; d <= p.f / 2 + 2; d += .2) if (!libre(s, d)) p.vivo = false
    }
  }
  for (const p of puestos) {
    if (!p.vivo) continue
    huella(p, disco)
    const c = cell(p.x, p.z)
    if (!porCelda.has(c)) porCelda.set(c, [])
    porCelda.get(c).push(p)
  }
  for (const [c, lista] of porCelda) {
    ;(c.paseos ??= []).push((b, cyl, hojas) => { for (const p of lista) levantar(b, cyl, hojas, p, false) })
    ;(c.cercanos ??= []).push((b, cyl, hojas) => { for (const p of lista) levantar(b, cyl, hojas, p, true) })
  }
  navesMercado(conjunto(cell))
}

// Conjunto en ejes propios, como el de jardinesNorte.js, para las naves.
const conjunto = cell => (x, z, angulo, trazar) => {
  const cos = Math.cos(angulo), sin = Math.sin(angulo), pt = (s, y, d) => [x + s * cos - d * sin, y, z + s * sin + d * cos]
  const trazo = trazar()
  ;(cell(x + 40 * cos - 40 * sin, z + 40 * sin + 40 * cos).paseos ??= []).push((batch, cylinder) => trazo({
    caja: (s, y, d, l, h, f, c) => batch.box(...pt(s, y, d), l, h, f, c, -angulo),
    tubo: (s, y, d, r, h, c) => batch.model(cylinder, ...pt(s, y, d), r, h, r, c),
    paño: (a, b, c, d, col) => batch.quad(pt(...a), pt(...b), pt(...c), pt(...d), color.set(col)),
  }))
}

// Vendedoras detrás de su mesa y clientes delante. Usa su propia serie de
// azar: no cambia a los peatones ya sorteados en las demás calles.
export function genteMercado(people, open, add) {
  const r = random(70915), hueco = (x, z, m) => !people.some(q => Math.abs(q.x - x) < 5 && Math.abs(q.z - z) < 5 && Math.hypot(q.x - x, q.z - z) < m + q.reach)
  for (const p of puestos) {
    const k = r(), j = r(), q = r()
    if (p.vivo === false || p.tipo === 'caseta' && !p.venta || p.tipo === 'kiosco' && !p.abierto) continue
    const haciaCalle = Math.atan2(p.nx, p.nz), pos = (s, d) => [p.x + p.dx * s + p.nx * d, p.z + p.dz * s + p.nz * d]
    const alto = p.d < 2.2 || p.d > 8.4 ? .116 : .005
    if (k < .72) {
      const sentada = p.tipo === 'manta' || k < .22
      const [x, z] = pos((j - .5) * p.w * .4, p.tipo === 'caseta' ? 0 : p.tipo === 'manta' ? -p.f * .28 : p.tipo === 'carro' ? -.75 : -.5)
      add(x, alto, z, haciaCalle + (q - .5) * .5, { woman: true, skirt: k < .5, bag: false, reach: 0, local: true, jacket: [0x7c2f44, 0x355a86, 0x7a4d86, 0x2f6b5c, 0xa8545e][Math.floor(q * 5)] })
      const v = people.at(-1)
      Object.assign(v, { action: sentada ? 'seated' : 'sell', pack: false, cap: false, tote: false, lean: 0, nod: .6 + .5 * q,
        apron: v.skirt ? [0xb3d7ce, 0x8ba9c8, 0x557698, 0xf5eacb, 0xc3a4a7][Math.floor(j * 5)] : undefined,
        sunhat: k < .4 ? [0xefd39f, 0xf1ece0, 0xded8b9][Math.floor(j * 3)] : null })
    }
    if (r() < .5) {
      const [x, z] = pos((r() - .5) * p.w * .6, p.f / 2 + .52 + r() * .25)
      if (!open(x, z, false) || !hueco(x, z, .62)) continue
      add(x, alto, z, haciaCalle + Math.PI + (r() - .5) * .7, { local: true, shopping: true, reach: 0 })
      Object.assign(people.at(-1), { action: 'choose', nod: .6 + .5 * r(), lean: (r() - .5) * .1, tote: r() < .6, bagColor: [0xe3ded4, 0x99a6b2, 0xb57362][Math.floor(r() * 3)] })
    }
  }
}
