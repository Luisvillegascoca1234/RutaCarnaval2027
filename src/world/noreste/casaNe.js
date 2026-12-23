import { altitude } from '../grade'
import { lados, remate, tejado, tigoMural, tinte, vano, zocalo } from '../mierPetotPiezas'
import { setoVivo } from '../jardinFachada'
import { isPhone } from '../gpuMemory'
import { REVOQUE } from '../materia'
import { M, adobes, pared, pilar } from './acabados'

// Alzado de las casas corrientes de la zona a partir de la línea que las
// describe (ver lotes.js). Elementos, separados por espacios:
//   v w b o x p q g t c e l m   vanos  tipo s[,s..][:anchoxalto][@base][#color][!marcas]
//       ventana, con reja, pavés, hueco, tapiado, puerta, puerta de chapa, portón
//       de chapa, portón de tablas, cortina, tienda, balconera, muro cortina
//       marcas: m recercado, d cornisa, p alféizar, u púas,
//       r tienda de ropa y bordados en lugar de abarrotes
//   f y[,y..][#color]           cantos de losa          k s[,s..][#color]  columnas
//   z alto[#color][p|m|s|b]     zócalo                  i a-b:y0-y1[#color][L|A|C]  paño
//   n y:vuelo[:a-b]             planta volada; lo que tenga base por encima va delante
//   r c|t|o|u|v|a[:sube][:vuelo][#color]  cubierta: chapa, teja, onda, un agua,
//                               plana, y a dos aguas con el hastial a la calle
//   y a-b:y0-y1                 celosía de ladrillos al tresbolillo
//   u a-b:y0-y1[#color]         camuflaje pintado de los muros del regimiento; con
//                               color, el de fondo gris y manchas de ese tono
//   h s[,s..]  esperas          T s[,s..]  tanques      j a-b:y  balcón corrido
//   P|K|Q[#color]  remate en pretil, cornisa o losa
//   "TEXTO":s,y:anchoxalto#tinta[/#fondo]    rótulo
//   O s,y:r                     mural redondo de Tigo
//   *                           vanos repartidos por la fachada sin foto
//   > a-b:d:alto:material[#color][:plantas]  cuerpo a d metros del frente; los
//                               elementos que siguen se dibujan en su cara
const hormigon = 0xa9a398, oscuro = 0x2b2826
const hex = (t) => parseInt(t.length === 3 ? [...t].map((c) => c + c).join('') : t, 16)
const nums = (t) => t.split(',').map(Number)
const casos = {
  v: ['ventana', 1.4, 1.25, 1, 0x4a4038], w: ['reja', 1.4, 1.25, 1, 0x4a4038], b: ['bloque', .8, 1, 1.2, 0], o: ['hueco', 1.4, 1.25, 1, 0],
  x: ['tapiado', 1.4, 1.25, 1, 0], p: ['puerta', .95, 2.1, .06, 0x6a4a35], q: ['chapa', .95, 2.1, .06, 0x5d6266], g: ['chapa', 2.8, 2.4, .06, 0x6b5a50],
  t: ['tablas', 2.6, 2.3, .06, 0x7a6248], c: ['cortina', 2.6, 2.5, .08, 0x8e8c86], e: ['tienda', 2, 2.2, .06, 0x6a4a35], l: ['balconera', 1.3, 2.1, 0, 0x4a4038], m: ['cristalera', 2, 2, 1, 0x3c4a58],
}
const propios = { L: 0xbd8b72, M: 0xba967a, A: 0xb29676, T: 0xb29676, C: 0xb3aea3, P: 0xd8cfba, U: 0xd8cfba }
const texturas = { A: ['estuco', 5.2, 4.4], T: ['estuco', 5.2, 4.4], C: ['cemento', 6, 5], U: ['estuco', 5, 4] }

function leer(texto) {
  const o = { vanos: [], losas: [], pilares: [], panos: [], textos: [], esperas: [], tanques: [], balcones: [], celosias: [], camuflajes: [], murales: [] }
  for (const t of texto.match(/"[^"]*"\S*|\S+/g) || []) {
    const c = t[0], r = t.slice(1)
    if (c === '"') {
      const [, palabra, s, y, b, h, tinta, fondo] = t.match(/^"([^"]*)":([\d.]+),([\d.]+):([\d.]+)x([\d.]+)#(\w+)(?:\/#(\w+))?$/)
      o.textos.push([palabra, +s, +y, +b, +h, hex(tinta), fondo && hex(fondo)])
    } else if (casos[c]) {
      const [, ss, b, h, y, color, marcas = ''] = r.match(/^([\d.,]+)(?::([\d.]+)x([\d.]+))?(?:@([\d.]+))?(?:#(\w+))?(?:!(\w+))?$/)
      const [tipo, B, H, Y, C] = casos[c]
      for (const s of nums(ss)) o.vanos.push([tipo, s, +(b ?? B), +(h ?? H), color ? hex(color) : C, +(y ?? Y), marcas])
    } else if (c === 'f' || c === 'k') {
      const estilo = c === 'k' && /[ms]$/.test(r) ? r.slice(-1) : ''
      const [ss, color] = (estilo ? r.slice(0, -1) : r).split('#')
      for (const s of nums(ss)) o[c === 'f' ? 'losas' : 'pilares'].push([s, color ? hex(color) : hormigon, estilo])
    } else if (c === 'h' || c === 'T') o[c === 'h' ? 'esperas' : 'tanques'].push(...nums(r))
    else if (c === 'z') { const [, a, , color, tipo] = r.match(/^([\d.]+)(#(\w{6}|\w{3}))?([pmsb])?$/); o.zocalo = [+a, color ? hex(color) : 0x8f8877, tipo] }
    else if (c === 'i') { const [, a, b, y0, y1, color, tipo] = r.match(/^([\d.]+)-([\d.]+):([\d.]+)-([\d.]+)(?:#(\w{6}|\w{3}))?([LACS])?$/); o.panos.push([+a, +b, +y0, +y1, color && hex(color), tipo]) }
    else if (c === 'y') {
      const calada = r.endsWith('p')
      const [q, color] = (calada ? r.slice(0, -1) : r).split('#'), [ab, y] = q.split(':')
      o.celosias.push([...[...ab.split('-'), ...y.split('-')].map(Number), color && hex(color), calada])
    }
    else if (c === 'u') { const [q, color] = r.split('#'), [ab, y] = q.split(':'); o.camuflajes.push([...[...ab.split('-'), ...y.split('-')].map(Number), color && hex(color)]) }
    else if (c === 'n') { const [y, v, ab] = r.split(':'); o.vuelo = [+y, +v, ...(ab ? ab.split('-').map(Number) : [])] }
    else if (c === 'r') { const [q, color] = r.split('#'), [tipo, sube, vuelo] = q.split(':'); o.techo = { tipo, sube: sube && +sube, vuelo: vuelo && +vuelo, color: color && hex(color) } }
    else if (c === 'j') { const [ab, y] = r.split(':'); o.balcones.push([...ab.split('-').map(Number), +y]) }
    else if ('PKQ'.includes(c)) o.remate = [{ P: 'pretil', K: 'cornisa', Q: 'losa' }[c], r[0] === '#' ? hex(r.slice(1)) : hormigon]
    else if (c === 'O') { const [q, radio] = r.split(':'); o.murales.push([...nums(q), +radio]) }
    else if (c === '*') o.auto = +(r || 0) || 1
    else throw new Error('Elemento desconocido: ' + t)
  }
  return o
}
const leidos = new Map()
const datos = (texto) => {
  if (!leidos.has(texto)) {
    const [frente, ...cuerpos] = texto.split('>')
    leidos.set(texto, {
      frente: leer(frente),
      cuerpos: cuerpos.map((c) => {
        const [, a, b, d, alto, m, color, plantas] = c.match(/^\s*([\d.]+)-([\d.]+):(-?[\d.]+):([\d.]+):([LACP])(?:#(\w+))?(?::(\d+))?(?:\s|$)/)
        return { a: +a, b: +b, d: +d, alto: +alto, tipo: m, color: color ? hex(color) : propios[m], plantas: +(plantas || 0), o: leer(c.trim().replace(/^\S+/, '')) }
      }),
    })
  }
  return leidos.get(texto)
}

// Paño de muro con su aparejo. El revoque y el cemento van en el atlas del
// centro, donde la pintura salta (patina.js); la obra vista, en acabados.js.
const pintado = (c) => { const v = [c >> 16, c >> 8 & 255, c & 255], m = Math.max(...v); return m - Math.min(...v) < m * .2 || v[1] > v[0] || v[2] > v[1] }
function lienzo(g, a0, a1, y0, y1, tipo, color, d) {
  if (a1 - a0 < .02 || y1 - y0 < .02) return
  const c = color ?? propios[tipo], t = texturas[tipo]
  if (tipo === 'M' || tipo === 'L') pared(g, a0, a1, y0, y1, d, pintado(c) ? M.bloque : M.ladrillo, c)
  else if (tipo === 'S') pared(g, a0, a1, y0, y1, d, M.sillar, c)
  else if (t) g.mosaico((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c, t[0], t[1], t[2])
  else g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, c)
}
// El barro del revoque se cae y deja los adobes a la vista: bloques pardos de
// dos palmos, con el canto del revoque mordido y en sombra por arriba, como en
// Soria Galvarro 5043 y La Paz 494. Las lagunas del pie descansan en `suelo`.
const ADOBE = [0xa5896c, 0x97795e, 0xae9478]
function caidos(g, a0, a1, H, color, d, suelo = .02) {
  // Azar propio: el del predio reparte los vanos igual en las dos pasadas.
  let k = 0
  const q = () => { const t = Math.sin(g.p.s0 * 3.7 + g.W * 1.3 + ++k * 12.9) * 4375.8; return t - Math.floor(t) }
  const N = isPhone() ? 10 : 14, barro = REVOQUE | tinte(color, .8), sombra = REVOQUE | tinte(color, .42)
  for (let a = a0 + .3 + q(), n = 0; a < a1 - 1.2 && n < 6; a += 3 + 5 * q(), n++) {
    const b = Math.min(a1 - a - .1, 1.1 + 1.7 * q()), h = Math.min((H - suelo) * .5, .6 + 1.1 * q()), pie = n % 3 > 0
    const x = a + b / 2, y = pie ? suelo + h * (.2 + .15 * q()) : H - h * .5 - .12, f = [q() * 6.28, q() * 6.28, q() * 6.28], c = ADOBE[n % 3]
    const p = Array.from({ length: N }, (_, i) => {
      const t = 2 * Math.PI * i / N, r = .4 + .06 * Math.sin(2 * t + f[0]) + .06 * Math.sin(3 * t + f[1]) + .04 * Math.sin(5 * t + f[2]) + .09 * (q() - .5)
      return [Math.cos(t) * r * b, Math.sin(t) * r * h]
    })
    // El contorno se corta en el suelo o en el zócalo.
    const en = ([u, v], e = 1, z = d) => [x + u * e, Math.max(suelo, y + v * e), z]
    for (let i = 0; i < N; i += 2) {
      const [r, s, t] = [p[i], p[i + 1], p[(i + 2) % N]]
      g.quad(en([0, 0]), en(r), en(s), en(t), barro)
      adobes(g, [en([0, 0], 1, d + .005), en(r, .88, d + .005), en(s, .88, d + .005), en(t, .88, d + .005)], c)
    }
    for (let i = 0; i < N / 2; i++) {
      const r = p[i], s = p[i + 1], l = (v) => .035 * Math.sin(Math.PI * v * 2 / N), baja = ([u, v], e) => [u * .97, v * .97 - e]
      if (y + Math.min(r[1], s[1]) > suelo + .05) g.quad(en(baja(r, l(i)), 1, d + .01), en(baja(s, l(i + 1)), 1, d + .01), en(baja(s, 0), 1, d + .01), en(baja(r, 0), 1, d + .01), sombra)
    }
  }
}
const prisma = (g, a0, a1, y0, y1, d0, d1, c) => g.box((a0 + a1) / 2, (y0 + y1) / 2, (d0 + d1) / 2, a1 - a0, y1 - y0, Math.abs(d1 - d0), c)

function hueco(g, detalle, [tipo, a, b, h, c, y0]) {
  const { panel, box, line } = g, y = y0 + h / 2
  if (tipo === 'hueco') {
    if (!detalle) { panel(a, y, .02, b, h, oscuro); panel(a, y0 - .04, .03, b + .16, .08, hormigon) }
    else for (const s of lados) panel(a + s * (b / 2 - .05), y, .03, .1, h, 0x5a4a40)
  } else if (tipo === 'tapiado') {
    if (!detalle) lienzo(g, a - b / 2, a + b / 2, y0, y0 + h, 'L', 0xc79b80, .02)
    else for (const s of lados) panel(a + s * b / 2, y, .024, .03, h, 0x6a5648)
  } else if (!detalle) {
    panel(a, y, .02, b + .1, h + .1, tinte(c, .7)); panel(a, y, .03, b, h, 0xaebfce, 'cristal')
  } else {
    const n = Math.max(1, Math.round(b / 1.1)), m = Math.max(1, Math.round(h / 1.2))
    for (let k = 0; k <= n; k++) panel(a - b / 2 + k * b / n, y, .04, .06, h, c)
    for (let k = 0; k <= m; k++) panel(a, y0 + k * h / m, .04, b, .06, c)
  }
}

function abertura(g, detalle, v) {
  const [tipo, a, b, h, c, y0, marcas] = v
  if (['hueco', 'tapiado', 'cristalera'].includes(tipo)) return hueco(g, detalle, v)
  const o = {}
  if (marcas.includes('m')) o.marco = tinte(g.p.color, 1.12)
  if (marcas.includes('d')) o.dintel = true
  if (marcas.includes('p')) o.poyo = 0xb5afa2
  if (marcas.includes('u')) o.puas = true
  if (marcas.includes('r')) o.tile = 'ropa'
  if (tipo === 'chapa' && b > 1.4) o.hojas = b > 3 ? 4 : 2
  vano(g, detalle, [tipo, a / g.W, b, h, c, y0, o])
}

// Vanos de una fachada sin foto: la cuenta sale del ancho y de las plantas y
// la semilla del predio decide cuáles son puerta, portón o ventana.
function repartir(g, H) {
  const { W, r } = g, plantas = Math.max(1, Math.round(H / 2.85)), n = Math.max(1, Math.round(W / 3.1)), paso = W / n, lista = []
  const marco = [0x4a4038, 0xe8e4da, 0x6a4a35, 0x3f5160][Math.floor(r() * 4)], porton = W > 6 ? Math.floor(r() * n) : -1, puerta = porton < 0 ? Math.floor(r() * n) : (porton + 1) % n
  const chapa = [0x6b5a50, 0x7d3b34, 0x3f5a70, 0x4f6353, 0x77736c][Math.floor(r() * 5)], b = Math.min(1.6, paso * .5) * (.85 + r() * .3)
  for (let k = 0; k < plantas; k++) for (let i = 0; i < n; i++) {
    const a = (i + .5) * paso
    if (!k && i === porton) lista.push(['chapa', a, Math.min(2.9, paso * .85), 2.35, chapa, .06, ''])
    else if (!k && i === puerta) lista.push(['puerta', a, .95, 2.1, 0x5e4433, .06, ''])
    else if (k || r() < .75) lista.push(['ventana', a, b, 1.2, marco, k * H / plantas + 1, r() < .4 ? 'p' : ''])
  }
  return lista
}

const calaminas = [0xb9b2a8, 0xa86a58, 0xcac6be, 0x8f7b6c, 0xb0685a, 0xa59a8e, 0xd0d2d2]
// Casa detrás de un muro o de un jardín: su volumen, una cubierta a un agua y
// las ventanas que asoman.
function cuerpo(g, detalle, c, s, k) {
  const baja = !c.o.techo && c.alto <= 3.7
  // Las casas bajas llegan a la medianera: su calamina sigue en la vecina.
  const x0 = s(c.a) - (baja ? .22 : 0), x1 = s(c.b) + (baja ? .22 : 0), f = -c.d, fondo = baja ? Math.min(8.4, Math.max(6.6, (x1 - x0) * .9)) : Math.min(8, Math.max(4, (x1 - x0) * .8))
  const q = g.plano(x0, f, x1, f), cara = { ...q, H: c.alto, p: { ...g.p, color: c.color, tipo: c.tipo, s0: c.a, width: c.b - c.a, fondo } }
  if (!detalle) {
    prisma(g, x0, x1, 0, c.alto, f - .02, f - fondo, c.color)
    lienzo(q, 0, q.W, 0, c.alto, c.tipo, c.color, .006)
    // Las medianeras de ladrillo asoman sobre las casas vecinas.
    if (c.tipo === 'L') for (const m of [g.plano(x0, f - fondo, x0, f), g.plano(x1, f, x1, f - fondo)]) lienzo(m, 0, m.W, Math.min(2.4, c.alto * .4), c.alto, 'L', c.color, .008)
    if (!c.o.techo && !baja) g.quad([x0 - .15, c.alto + .02, f + .25], [x1 + .15, c.alto + .02, f + .25], [x1 + .15, c.alto + .5, f - fondo - .1], [x0 - .15, c.alto + .5, f - fondo - .1], 0x9a9189)
  }
  // Las casas bajas llevan calamina a dos aguas y, las del Barrio Jardín, un
  // lucernario corrido con sus tres ventanas a media falda.
  const sube = baja ? 1.45 : 1.3
  if (baja) tejado(cara, detalle, { tipo: 'onda', sube, vuelo: .55, color: calaminas[Math.floor((c.a * 7 + x1 * 3 + c.color % 11) % calaminas.length)], fondo })
  if ((baja || c.o.techo) && c.plantas === 1 && c.tipo === 'P' && x1 - x0 > 4.6 && c.alto < 3.3) {
    const l = Math.min(4.8, q.W * .6), a = q.W * .52, y = c.alto + sube * .62, d = -fondo * .36
    if (!detalle) { q.box(a, y + .42, d - .7, l, 1.05, 1.5, tinte(c.color, 1.04)); q.box(a, y + .98, d - .6, l + .3, .1, 1.95, 0x9a4a40) }
    else for (const u of [-1, 0, 1]) q.panel(a + u * l * .31, y + .56, d + .07, l * .25, .48, 0x33312f)
  }
  const n = Math.max(1, Math.round((x1 - x0) / 3))
  for (let j = 0; j < c.plantas; j++) for (let i = 0; i < n; i++) hueco(cara, detalle, ['cristalera', (i + .5) * q.W / n, 1.3, 1.15, 0x4a4038, c.alto * j / c.plantas + 1.05])
  // Los costados se ven al pasar: un par de ventanas por planta.
  if (c.plantas) for (const lado of [g.plano(x0, f - fondo, x0, f), g.plano(x1, f, x1, f - fondo)])
    for (let j = 0; j < c.plantas; j++) for (const u of [.28, .72]) hueco(lado, detalle, ['cristalera', u * lado.W, 1.2, 1.1, 0x4a4038, c.alto * j / c.plantas + 1.05])
  vestir(cara, detalle, c.o, (a) => (a - c.a) * k, k)
}

function solar(g, detalle, H) {
  // Lote sin muro: montones de tierra y adobes sueltos.
  const { W, r, box } = g
  if (detalle) return
  if (H < .3) return
  for (let k = 0, n = Math.max(2, Math.round(W / 3)); k < n; k++) {
    const a = (k + .5) * W / n + (r() - .5), h = H * .3 * (.5 + r()), l = 1.2 + r() * 1.4, col = [0x9d8a70, 0x8b7a62, 0xab9676][k % 3], d = -1.2 - 2 * r()
    box(a, h * .3, d, l, h * .6, 1.1 + r(), col); box(a + (r() - .5) * .4, h * .6, d, l * .62, h * .8, .7 + r() * .4, col)
  }
}

// Seto vivo recortado.
const seto = (g, detalle, H) => detalle || setoVivo(g, 0, g.W, 0, -.35, .85, H)

// Piñón a la calle: el triángulo del muro y los dos faldones hacia el fondo.
function hastial(g, detalle, sube, vuelo, fondo, c) {
  const { W, H, p, quad, line } = g, m = W / 2, y = H - vuelo * sube / m, x0 = -vuelo, x1 = W + vuelo, d = .32
  if (detalle) {
    for (const [a, b] of [[x0, m], [x1, m]]) line(a, y, b, H + sube, d + .01, .16, tinte(c, .6))
    return
  }
  quad([0, H, .004], [W, H, .004], [m, H + sube, .004], [m, H + sube, .004], p.color)
  quad([x0, y, d], [m, H + sube, d], [m, H + sube, -fondo], [x0, y, -fondo], c)
  quad([m, H + sube, d], [x1, y, d], [x1, y, -fondo], [m, H + sube, -fondo], tinte(c, .92))
  quad([W, H, -fondo], [0, H, -fondo], [m, H + sube, -fondo], [m, H + sube, -fondo], p.color)
}

// Todo lo que va sobre el lienzo de una fachada, propia o de un cuerpo retirado.
function vestir(g, detalle, o, s, k) {
  const { W, H, p, box, line, round, panel } = g, tipo = p.tipo, propio = p.color
  // La planta volada es otro lienzo por delante, con su cara inferior.
  let arriba = g, yv = Infinity
  if (o.vuelo) {
    const [y0, v, a = p.s0, b = p.s0 + p.width] = o.vuelo, x0 = s(a), x1 = s(b)
    yv = y0 - .05
    arriba = { ...g.plano(0, v, W, v), H, p }
    if (!detalle) {
      prisma(g, x0, x1, y0, H, -.05, v - .01, tinte(p.color, .97))
      lienzo(arriba, x0, x1, y0, H, tipo, propio, .006)
      lienzo(g, 0, x0, y0, H, tipo, propio, .006)
      lienzo(g, x1, W, y0, H, tipo, propio, .006)
    }
  }
  const plano = (y) => (y >= yv ? arriba : g)
  if (!detalle) {
    for (const [a, b, y0, y1, c] of o.camuflajes) {
      const x0 = s(a), x1 = s(b), zoc = y0 < .06 && y1 > .4 ? Math.min(y1 - .1, y1 - y0 > 1.2 ? .36 : .24) : 0
      pared(g, x0, x1, y0 + zoc, y1, .009, M.camuBloque, c ? 0x8e8d84 : 0xb5884c)
      if (zoc > 0) pared(g, x0, x1, y0, y0 + zoc, .013, M.bloque, 0x2b2723)
    }
    // Un paño pintado encima de otro se adelanta un poco: así no parpadean.
    const capas = []
    o.panos.forEach(([a, b, y0, y1, c, t], i) => {
      capas[i] = Math.max(0, ...capas.map((n, j) => { const q = o.panos[j]; return Math.min(b, q[1]) - Math.max(a, q[0]) > .05 && Math.min(y1, q[3]) - Math.max(y0, q[2]) > .02 ? n + 1 : 0 }))
      lienzo(plano(y0), s(a), s(b), y0, y1, t || 'P', c, .011 + .006 * capas[i])
    })
    for (const [a, b, y0, y1, cap, calada] of o.celosias) if (calada) {
      const x0 = s(a), x1 = s(b), h = y1 - y0
      panel((x0 + x1) / 2, (y0 + y1) / 2, .014, x1 - x0, h, 0x2d2b28)
      box((x0 + x1) / 2, y1 - .04, -.06, x1 - x0 + .08, .09, .34, cap ?? 0xb8b1a0)
      box((x0 + x1) / 2, y0 + .03, -.06, x1 - x0 + .04, .06, .32, 0xada696)
    }
    for (const [y, c] of o.losas) plano(y).box(W / 2, y, .025, W, .2, .05, c)
    for (const [a, c, estilo] of o.pilares) {
      const x = Math.min(W - .13, Math.max(.13, s(a)))
      if (estilo === 'm') {
        // Pilar camuflado de la verja militar con filos naranjas y albardilla.
        pilar(g, x, .52, .3, H + .03, -.24, .12, M.camuRevoque, 0xb5884c)
        pilar(g, x, .55, 0, .3, -.255, .135, M.bloque, 0x2b2723)
        for (const q of [-.25, .25]) box(x + q, H / 2, .125, .07, H + .06, .04, 0xd0602a)
        box(x, H + .06, -.06, .62, .09, .44, 0xc8c2b2)
      } else if (estilo === 's') {
        // Pilar de piedra sillar del Hospital Obrero con sombrero verde CNS (al ras para rótulos).
        pilar(g, x, .72, 0, H + .14, -.36, .042, M.sillar, o.panos.find((q) => q[5] === 'S')?.[4] ?? o.zocalo?.[1] ?? 0xb6a382)
        box(x, H + .18, -.16, .82, .1, .48, c)
      } else if (o.vuelo) { box(x, o.vuelo[0] / 2, .02, .25, o.vuelo[0], .05, c); arriba.box(x, (o.vuelo[0] + H) / 2, .02, .25, H - o.vuelo[0], .05, c) }
      else box(x, H / 2, .02, .25, H, .05, c)
    }
    for (const a of o.tanques) { round(s(a), H + .5, H + 1.5, -2, .55, 0x1f1f21, .55, 10); round(s(a), H + 1.5, H + 1.7, -2, .55, 0x28282c, .2, 10); box(s(a), H + .25, -2, 1.3, .5, 1.3, 0x8d8577) }
    for (const [a, b, y] of o.balcones) box(s((a + b) / 2), y - .08, .42, (b - a) * k, .16, .84, hormigon)
  } else {
    for (const a of o.esperas) for (const [u, v] of [[-.08, -.05], [.08, -.05], [0, -.2]]) line(s(a) + u, H, s(a) + u * 1.6, H + .75 + v, -.1 + v, .025, 0x6b4634)
    for (const [a, b, y0, y1, , calada] of o.celosias) {
      if (calada) {
        for (let q = a + .18; q < b - .08; q += .36) box(s(q), (y0 + y1) / 2, -.04, .09, y1 - y0 - .08, .22, 0xd4ccb8)
      } else {
        for (let y = y0 + .1, j = 0; y < y1; y += .21, j++) for (let q = a + (j % 2 ? .3 : .12); q < b; q += .36) panel(s(q), y, .012, .15, .11, j % 5 ? 0xd9cdb8 : 0x6d5a4a)
      }
    }
    // Detalles cercanos en pilares militares y del hospital (manchas y farolitos).
    for (const [a, c, estilo] of o.pilares) {
      const x = Math.min(W - .13, Math.max(.13, s(a)))
      if (estilo === 'm') {
        box(x, H + .2, -.06, .06, .22, .06, 0x22201e)
        box(x, H + .38, -.06, .24, .26, .24, 0x2a2826)
        panel(x, H + .38, .066, .16, .18, 0xd8dcd6)
      } else if (estilo === 's') {
        box(x, H + .38, -.16, .06, .34, .06, c)
        box(x, H + .62, -.16, .22, .24, .22, 0xdce2d8)
        box(x, H + .76, -.16, .28, .06, .28, c)
      }
    }
    for (const [a, b, y] of o.balcones) g.railing(s((a + b) / 2), y, .8, (b - a) * k, .9, 0x4b4038)
  }
  // Zócalos de piedra, en una sola pieza con su canto.
  const cantera = o.zocalo && 'pms'.includes(o.zocalo[2] ?? '-')
  if (cantera && !detalle) { pared(g, 0, W, .02, o.zocalo[0] + .04, .012, M.sillar, o.zocalo[1]); panel(W / 2, o.zocalo[0] + .06, .018, W, .05, tinte(o.zocalo[1], 1.06)) }
  if (o.zocalo && !cantera) zocalo(g, detalle, 0, W, o.zocalo[0], o.zocalo[1], o.zocalo[2] === 'b' ? 'baldosa' : undefined)
  for (const [t, a, ...v] of o.auto ? [...sobreCuesta(g, H, repartir(g, H)).map(([q, a, ...v]) => [q, a / k + p.s0, ...v]), ...o.vanos] : o.vanos) abertura(plano(v[3]), detalle, [t, s(a), ...v])
  for (const [palabra, a, y, b, h, tinta, fondo] of o.textos) {
    if (!detalle) { if (fondo != null) plano(y).panel(s(a), y, .05, b + .2, h + .16, fondo) } else plano(y).label(palabra, s(a), y, .07, b, h, tinta)
  }
  if (detalle) for (const [a, y, radio] of o.murales) tigoMural(plano(y), s(a), y, radio)
  if (o.techo) {
    const { tipo: t, sube = 1.3, vuelo = .35, color } = o.techo, v = o.vuelo ? o.vuelo[1] : 0, fondo = p.fondo ?? Math.min(7.5, W * .8)
    if (t === 'a') hastial(g, detalle, sube, vuelo, fondo, color ?? 0x8a7f76)
    else if (t === 'u') { if (!detalle) { g.quad([-.1, H + .02, vuelo + v], [W + .1, H + .02, vuelo + v], [W + .1, H + sube, -fondo], [-.1, H + sube, -fondo], color ?? 0x9a9189); for (const a of [.02, W - .02]) g.quad([a, H, 0], [a, H, -fondo], [a, H + sube, -fondo], [a, H + sube, -fondo], tinte(p.color, .9)) } }
    else if (t === 'v') { if (!detalle) { g.quad([0, H, v], [W, H, v], [W, H, -fondo], [0, H, -fondo], color ?? 0x9d978c); for (const a of [.12, W - .12]) box(a, H + .3, -.12, .24, .6, .24, hormigon) } }
    else tejado(g, detalle, { tipo: { c: 'chapa', t: 'teja', o: 'onda' }[t], sube, vuelo: vuelo + v, color, fondo })
  }
  if (o.remate) remate({ ...arriba, p: { ...p, remate: o.remate[0], remateColor: o.remate[1] } }, detalle)
}

// Junto a una escalinata la casa sigue a nivel y el suelo sube por delante. En las
// fachadas sin foto cada puerta guarda su alto sobre el peldaño que tiene delante,
// las ventanas del lado alto suben con él y el vano que ya no cabe se ciega.
function sobreCuesta(g, H, vanos) {
  if (g.p.nivelar !== true) return vanos
  const cota = (a) => { const [x, , z] = g.pt(a, 0, 0); return altitude(x, z) }, centro = cota(g.W / 2), sube = (a) => cota(a) - centro
  if (Math.max(Math.abs(sube(0)), Math.abs(sube(g.W))) < .6) return vanos
  const tope = Math.min(H, ...vanos.map((v) => v[5]).filter((y) => y > 2.6)) - .25
  return vanos.flatMap(([t, a, b, h, c, y, ...r]) => {
    const d = sube(a), filo = Math.max(sube(a - b / 2), sube(a + b / 2))
    if (y > 2.6) return y - filo > .6 ? [[t, a, b, h, c, y, ...r]] : []
    if (y < .5) { const alto = Math.min(tope - y, h + filo); return alto - d > 1.85 ? [[t, a, b, alto, c, y, ...r]] : [] }
    const base = Math.max(y, Math.min(y + d, tope - h))
    return base - filo > .5 ? [[t, a, b, h, c, base, ...r]] : []
  })
}

export function casaNe(g, detalle) {
  const { W, H, p, box, panel } = g, { frente: o, cuerpos } = datos(p.lote), tipo = p.tipo, k = W / p.width
  const s = (a) => (a - p.s0) * k
  for (const c of cuerpos) cuerpo(g, detalle, c, s, k)
  if (tipo === 'S') return solar(g, detalle, H)
  if (tipo === 'V') return seto(g, detalle, H)
  const muro = 'ZMTJU'.includes(tipo), alto = tipo === 'J' ? Math.min(H - .3, Math.max(Math.min(.8, H * .4), o.zocalo ? o.zocalo[0] : 0)) : H
  const lumJ = ((p.color >> 16) * .299 + ((p.color >> 8) & 255) * .587 + (p.color & 255) * .114) / 255
  const colorBaseJ = tipo === 'J' && o.zocalo && o.zocalo[0] >= alto - .05 ? o.zocalo[1] : p.color
  if (!detalle) {
    if (tipo === 'Z') panel(W / 2, H / 2, 0, W, H, p.color, 'metal')
    else if (muro) {
      // Cerramiento sin casa: muro de doble cara con su albardilla.
      prisma(g, 0, W, 0, alto, -.02, -.24, tinte(colorBaseJ, .92))
      lienzo(g, 0, W, 0, alto, tipo, colorBaseJ, -.004)
      if (tipo === 'T') { caidos(g, 0, W, alto, p.color, .008, o.zocalo?.[0]); box(W / 2, alto + .05, -.12, W, .12, .42, 0x8b765c) }
      if (tipo === 'M' || tipo === 'U') box(W / 2, alto + .03, -.12, W, .07, .32, hormigon)
    } else {
      lienzo(g, 0, W, 0, o.vuelo ? o.vuelo[0] : H, tipo, p.color, tipo === 'A' ? 0 : .006)
      if (tipo === 'A') caidos(g, 0, W, H, p.color, .009, o.zocalo?.[0])
    }
  } else if (tipo === 'Z') {
    for (let a = .12; a < W; a += .24) panel(a, H / 2, .012, .05, H, tinte(p.color, a % .48 < .24 ? .72 : 1.15))
    for (let a = 0; a <= W; a += 2.4) box(Math.min(W - .05, a + .05), H / 2, -.08, .09, H + .1, .09, 0x5d4c3c)
  } else if (tipo === 'J') g.railing(W / 2, alto, -.12, W, H - alto, lumJ < .42 ? p.color : 0x4b4f52)
  vestir(g, detalle, o, s, k)
}
