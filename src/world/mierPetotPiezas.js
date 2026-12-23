import { medianeras } from './medianeras'
import { escalonar } from './escalonar'
import { Color } from 'three'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { garabato } from './potosiNorteCasas'
import { calaminas, jirones, pegada } from './cercosCalle'
import { carpinteria, con } from './piezasBolivarEste'
import { CARTEL, CHAPA, HIERRO, MADERA, MOLDURA, PIEDRA, de } from './materia'

// Piezas de las fachadas de Adolfo Mier entre Washington y la Cívica:
// carpintería pintada, portales, zócalos, cubiertas y pintura mural. Las
// comparten las casas corrientes (casaMierO) y los estilos singulares de
// fachadasMierPetot.js. Coordenadas de alzado.js: a de izquierda a derecha
// mirando desde la acera, y sobre la acera, d positivo hacia la calle.
export const lados = [-1, 1]
export const cal = 0xf4f1e8, hierro = 0x363636, sombra = 0x2f2a27, tiza = 0xf4f1e8
const tricolor = [0xc22b32, 0xf2c230, 0x1e7d4b]

const tintes = new Map(), color = new Color()
export function tinte(c, k) {
  const id = c * 4 + k
  if (!tintes.has(id)) tintes.set(id, color.set(c).multiplyScalar(k).getHex() | (c & ~0xffffff))
  return tintes.get(id)
}

// ---------------------------------------------------------------------
// Molduras y recercados
// ---------------------------------------------------------------------
export function cornisaVano({ box }, x, y, b, color) {
  const c = con(MOLDURA, color)
  box(x, y + .05, .06, b, .1, .12, c)
  box(x, y + .145, .1, b + .13, .09, .2, c)
  box(x, y + .22, .13, b + .26, .06, .27, c)
}

const lajas = de(PIEDRA, [0xcabf9f, 0xb9a88c, 0xd8ccb6, 0xb39488, 0xa9a18d, 0xc2b08f])
// Aplacado de piedra en piezas de tonos mezclados alrededor de un vano.
function enchape(g, detalle, x, base, b, h, m = .27, dintel = true) {
  const { panel, r } = g
  if (!detalle) {
    for (const s of lados) panel(x + s * (b + m) / 2, base + h / 2, .03, m, h, 0xa89a80)
    if (dintel) panel(x, base + h + m / 2, .03, b + 2 * m, m, 0xa89a80)
    return
  }
  const filas = Math.round(h / .23), cols = Math.round((b + 2 * m) / .3)
  for (const s of lados) for (let j = 0; j < filas; j++) {
    const corte = j % 2 ? .6 : .4
    for (const [u, k] of [[corte / 2, corte], [(1 + corte) / 2, 1 - corte]])
      panel(x + s * (b / 2 + m * u), base + (j + .5) * h / filas, .038, m * k - .016, h / filas - .016, lajas[Math.floor(r() * 6)])
  }
  if (dintel) for (let i = 0; i < cols; i++)
    panel(x - b / 2 - m + (i + .5) * (b + 2 * m) / cols, base + h + m / 2, .038, (b + 2 * m) / cols - .016, m - .016, lajas[Math.floor(r() * 6)])
}

export function numero({ panel, label }, x, y, txt, d = .05) {
  panel(x, y, d, .36, .19, 0x1d2536)
  label(txt, x, y, d + .008, .3, .12, tiza)
}

// Aviso de garaje: la E tachada sobre chapa blanca.
export function garaje({ panel, label, ring, line }, x, y, d, h = .5) {
  panel(x, y, d, h * .68, h, CARTEL | 0xf4f3ee)
  ring(x, y - h * .02, d + .006, h * .2, h * .2, h * .045, 0xb8262a, 14)
  label('E', x, y - h * .02, d + .008, h * .3, h * .26, 0x20242c)
  line(x - h * .16, y - h * .2, x + h * .16, y + h * .16, d + .01, h * .04, 0xb8262a)
}

// ---------------------------------------------------------------------
// Vanos: [tipo, f, ancho, alto, color, base, opciones]. f es la posición
// del eje en fracción del frente. Opciones: marco (recercado pintado),
// piedra (aplacado), dintel (cornisa), hojas y cuart (tableros por hoja),
// mont (alto del montante acristalado), vidrio (paño alto acristalado),
// num (número de la casa), fija (paño fijo sobre la cortina metálica).
// ---------------------------------------------------------------------
const deVentana = new Set(['ventana', 'reja', 'rombos', 'bloque', 'balconera'])

export function vano(g, detalle, [tipo, f, b, h, c = 0x5e3f2e, y0, o = {}]) {
  const { W, p, panel, box, frame, line, railing, label } = g
  const x = f * W, base = y0 ?? (deVentana.has(tipo) ? 1 : .1), y = base + h / 2, techo = base + h
  if (!detalle) {
    if (o.marco != null) {
      const m = o.ancho ?? .15
      for (const s of lados) box(x + s * (b + m) / 2, y + m / 2, .03, m, h + m, .06, con(MOLDURA, o.marco))
      box(x, techo + m / 2, .03, b, m, .06, con(MOLDURA, o.marco))
    }
    if (o.dintel) cornisaVano(g, x, techo + (o.sube ?? .28), b + .6, o.dintel === true ? p.moldura ?? cal : o.dintel)
    if (o.poyo != null) box(x, base - .05, .09, b + .34, .11, .2, con(MOLDURA, o.poyo))
  } else if (o.num && tipo !== 'portal') numero(g, x + (o.dn ?? 0), techo + (o.yn ?? .15), o.num, .07)
  if (o.piedra) enchape(g, detalle, x, base, b, h, .27, o.arco == null)
  if (o.arco != null && !detalle) {
    // Tímpano y arquivolta rebajada, pintados, sobre jambas de piedra.
    g.arch(x, techo, .1, b / 2 + .18, o.arco, .2, cal, tinte(cal, .93), 18, .08)
  }

  switch (tipo) {
    case 'ventana': case 'reja': case 'rombos':
      ventana(g, detalle, x, y, b, h, c, o.tile || 'visillo', .03, o.hojas ?? (b > 1.5 ? 3 : 2))
      if (detalle && tipo === 'reja') rejas(g, x, y, .15, b + .05, h + .04, o.reja ?? p.reja ?? hierro)
      if (detalle && tipo === 'rombos') rombos(g, x, y, b, h, o.reja ?? 0xcfcac2)
      if (detalle && o.cuadros) for (let k = 1; k < o.cuadros; k++) panel(x, y - h / 2 + h * k / o.cuadros, .104, b, .035, c)
      return
    case 'bloque':
      if (!detalle) panel(x, y, .02, b, h, 0xa9c3c2)
      else {
        for (let k = 1; k * .19 < h; k++) panel(x, base + k * .19, .03, b, .018, 0xe7ece8)
        for (let k = 1; k * .19 < b; k++) panel(x - b / 2 + k * .19, y, .03, .018, h, 0xe7ece8)
      }
      return
    case 'balconera':
      // Ventana hasta el suelo con contraventana y barandilla baja.
      ventana(g, detalle, x, y, b, h, c, 'visillo', .03, 2)
      if (!detalle) return
      for (let k = 1; k < 5; k++) panel(x, base + h * k / 5, .106, b, .04, c)
      panel(x, base + .62, .108, b, .1, c)
      railing(x, base + .04, .2, b, .72, c)
      return
    case 'portal':
      return portal(g, detalle, x, base, b, h, c, o)
    case 'cortina':
      if (!detalle) {
        const fija = o.fija ?? 0
        panel(x, y, .014, b + .08, h + .05, sombra)
        panel(x, y - fija / 2, .026, b, h - fija, c, 'cortinaMetal')
        if (fija) panel(x, techo - fija / 2, .03, b, fija - .05, tinte(c, .8), 'metal')
        panel(x, techo - .06, .036, b, .12, tinte(c, .35))
      } else {
        for (const s of lados) panel(x + s * (b / 2 - .03), y, .05, .06, h, con(CHAPA, tinte(c, .7)))
        box(x, base + .06, .05, b - .1, .08, .05, con(CHAPA, tinte(c, .6)))
      }
      return
    case 'tijera':
      if (!detalle) {
        panel(x, y, .016, b + .06, h + .05, 0x211d1b)
        panel(x, base + h * .3, .022, b * .9, h * .56, 0x4c4038)
        return
      }
      c = con(HIERRO, c)
      frame(x, y, .12, b, h, c, .05, .06)
      for (let k = 0, n = Math.round(b / .13); k <= n; k++) {
        const a = x - b / 2 + k * b / n
        panel(a, y, .1, .035, h, c)
        if (k < n) for (let j = 0; j < 4; j++) {
          const t = base + .12 + j * h * .24
          line(a, t, a + b / n, t + h * .2, .11, .018, c)
          line(a + b / n, t, a, t + h * .2, .11, .018, c)
        }
      }
      return
    case 'tienda':
      // Puerta abierta de una tienda de barrio, con mercadería a la vista.
      if (!detalle) {
        panel(x, y, .016, b + .06, h + .04, 0x1c1816)
        panel(x, y - h * .06, .024, b - .08, h * .86, 0xffffff, o.tile || 'abarrotes')
      } else frame(x, y, .07, b, h, c, .07, .08)
      return
    default:
      return hojas(g, detalle, tipo, x, base, b, h, c, o)
  }
}

function rombos({ panel, frame, line, ring }, x, y, b, h, color) {
  const c = con(HIERRO, color)
  frame(x, y, .15, b, h, c, .035, .05)
  panel(x, y, .13, .05, h, c)
  const n = Math.max(2, Math.round(b / .42)), m = Math.max(3, Math.round(h / .42)), q = b / n, k = h / m
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const a = x - b / 2 + (i + .5) * q, t = y - h / 2 + (j + .5) * k
    for (const s of lados) line(a - s * q / 2, t - k / 2, a + s * q / 2, t + k / 2, .15, .022, c)
  }
  for (const s of [-.24, .06, .3]) ring(x, y + h * s, .16, .09, .09, .025, c, 10)
}

// Hojas de puerta y portón pintadas. No usan la muestra de madera del
// atlas, que ennegrece los colores claros: un paño liso y los tableros.
function hojas(g, detalle, tipo, x, base, b, h, color, o) {
  const c = tipo === 'chapa' ? con(CHAPA, color) : tipo === 'tablas' || tipo === 'espiga' ? con(MADERA, color) : carpinteria(color)
  const { panel, box, frame, line } = g
  const mont = o.mont ?? 0, alto = h - mont, y = base + alto / 2, techo = base + h
  const n = o.hojas ?? (tipo === 'porton' ? 4 : b > 1.15 ? 2 : 1), q = b / n
  const oscuro = tinte(c, .5)
  if (!detalle) {
    panel(x, base + h / 2, .012, b + .1, h + .06, sombra)
    panel(x, y, .026, b, alto, tipo === 'chapa' ? color : tinte(c, .96), tipo === 'chapa' ? 'metal' : undefined)
    if (mont) panel(x, techo - mont / 2, .024, b, mont, 0x55585a, 'cristal')
    if (o.vidrio) panel(x, base + alto * (1 - o.vidrio / 2) - .06, .032, b - .16, alto * o.vidrio, 0x8b9092, 'cristal')
    if (o.pano) panel(x + b * .25, base + alto * .55, .032, b * .42, alto * .8, 0x9aa2a4, 'cristal')
    panel(x, techo - .05, .034, b, .1, tinte(c, .32))
    return
  }
  frame(x, base + h / 2, .075, b, h, tinte(c, .85), .06, .09)
  if (mont) {
    panel(x, techo - mont, .05, b, .07, c)
    for (let k = 1; k < n * 2; k++) panel(x - b / 2 + k * q / 2, techo - mont / 2, .046, .035, mont, c)
    panel(x, techo - mont / 2, .046, b, .035, c)
  }
  for (let i = 1; i < n; i++) panel(x - b / 2 + i * q, y, .046, .035, alto, oscuro)
  if (tipo === 'chapa') {
    for (const t of [.08, .5, .94]) panel(x, base + alto * t, .04, b, .06, tinte(c, .72))
    if (o.puas) for (let k = 0, m = Math.round(b / .16); k <= m; k++) line(x - b / 2 + k * b / m, techo, x - b / 2 + (k + .5) * b / m, techo + .24, .04, .02, 0x4a4542)
  } else if (tipo === 'tablas') {
    for (let k = 1, m = Math.round(b / .15); k < m; k++) panel(x - b / 2 + k * b / m, y, .034, .014, alto, oscuro)
    for (const t of [.14, .86]) panel(x, base + alto * t, .038, b, .09, tinte(c, .8))
  } else if (tipo === 'espiga') {
    // Tablas en espiga: cada hoja sube hacia el centro del portón.
    const paso = .17, pares = Math.max(1, Math.round(b / 1.3)), ala = b / pares / 2
    for (let i = 0; i < pares; i++) for (const s of lados) {
      const eje = x - b / 2 + (2 * i + 1) * ala
      for (let t = -ala * .8; t < alto; t += paso) {
        const t0 = Math.max(0, t), t1 = Math.min(alto, t + ala * .8)
        const u = v => eje + s * ala * (1 - (v - t) / (ala * .8))
        if (t1 > t0) line(u(t0), base + t0, u(t1), base + t1, .036, .016, tinte(c, .55))
      }
      panel(eje, y, .038, .03, alto, tinte(c, .5))
    }
  } else {
    const cuart = o.cuart ?? 3, m = .075, vid = o.vidrio ? alto * o.vidrio : 0
    for (let i = 0; i < n; i++) {
      if (o.pano && i === n - 1) continue
      const a = x - b / 2 + (i + .5) * q, util = alto - vid - m, k = util / cuart
      for (let j = 0; j < cuart; j++) {
        const t = base + m / 2 + (j + .5) * k
        panel(a, t, .036, q - 2 * m, k - m, tinte(c, .6))
        panel(a, t + .01, .042, q - 2 * m - .07, k - m - .08, tinte(c, 1.12))
      }
      if (vid) { panel(a, techo - mont - vid - .03, .046, q, .06, c); panel(a, techo - mont - vid / 2 - .06, .046, .03, vid, c) }
    }
    const tirador = n > 1 ? n / 2 : 1
    for (const s of n > 1 ? lados : [-1]) box(x - b / 2 + tirador * q + s * .1, base + 1.02, .07, .035, .15, .05, 0xb9975a)
  }
  if (o.aviso) garaje(g, x + (o.da ?? 0), base + alto * .7, .06)
  box(x, base - .03, .13, b + .12, .08, .28, 0xa39b8e)
}

// Portada de medio punto: hojas hasta la imposta, abanico de radios,
// jambas con capitel y arquivolta doble. h es el alto de la imposta.
function portal(g, detalle, x, base, b, h, color, o) {
  const c = con(MADERA, color)
  const { panel, box, arch, line, p } = g
  const m = con(MOLDURA, o.marco ?? p.moldura ?? cal), y = base + h, R = b / 2
  if (!detalle) {
    panel(x, base + h / 2, .02, b, h, c)
    arch(x, y, .13, R, R, .24, m, tinte(c, .3), 20, .11)
    arch(x, y, .19, R + .15, R + .15, .13, tinte(m, 1.05), null, 20, .06)
    for (const s of lados) {
      box(x + s * (R + .14), base + h / 2 - .05, .08, .3, h + .1, .16, m)
      box(x + s * (R + .15), y - .02, .13, .44, .13, .26, m)
      box(x + s * (R + .15), y - .15, .1, .37, .08, .2, m)
      box(x + s * (R + .14), base + .2, .1, .36, .5, .2, tinte(m, .92))
    }
    return
  }
  for (let k = 1, n = Math.round(b / .17); k < n; k++) panel(x - R + k * b / n, base + h / 2, .03, .014, h, tinte(c, .55))
  panel(x, base + h / 2, .036, .06, h, tinte(c, .8))
  for (const t of [.05, .55, 1]) panel(x, base + h * t, .036, b, .09, tinte(c, .82))
  for (let k = 1; k < 8; k++) { const t = Math.PI * k / 8; line(x + .2 * Math.cos(t), y + .2 * Math.sin(t), x + R * Math.cos(t), y + R * Math.sin(t), .034, .03, c) }
  g.ring(x, y, .036, .2, .2, .05, c, 16)
  if (o.num) numero(g, x + R * .72, y + .02, o.num, .05)
  box(x, base - .03, .13, b + .12, .08, .28, 0xa39b8e)
}

// ---------------------------------------------------------------------
// Zócalos: liso, 'piedra' (hiladas del atlas), 'sillar' (aplacado de tonos
// mezclados), 'mamposteria' (cantos irregulares con mortero de cal) y
// 'baldosa' (piezas pintadas con junta blanca).
// ---------------------------------------------------------------------
const cantos = de(PIEDRA, [0xb3a68c, 0xc4b798, 0xa89a80, 0xd0c4a6, 0xb9a585, 0xbfb49f])
export function zocalo(g, detalle, a0, a1, h, c, tipo, junta = 0xf0efea) {
  const { panel, mosaico, box, r } = g
  const m = (a0 + a1) / 2, L = a1 - a0, b = .04, d = .012
  if (!detalle) {
    if (tipo === 'piedra') mosaico(m, b + h / 2, d, L, h, c, 'piedra', 2.3, 1.15)
    else panel(m, b + h / 2, d, L, h, c, tipo === 'mamposteria' ? 'cemento' : undefined)
    if (tipo === 'piedra' || tipo === 'sillar') panel(m, b + h + .02, .011, L, .05, tinte(c, 1.06))
    return
  }
  if (tipo === 'mamposteria' || tipo === 'sillar') {
    const muestra = tipo === 'sillar' ? lajas : cantos, alto = tipo === 'sillar' ? .24 : .27
    const filas = Math.max(1, Math.round(h / alto)), k = h / filas
    for (let j = 0; j < filas; j++) for (let a = a0 + (j % 2) * .17; a < a1 - .1;) {
      const w = Math.min(a1 - a, tipo === 'sillar' ? .3 + r() * .12 : .3 + r() * .4), s = tipo === 'sillar' ? .008 : .03
      const q = tipo === 'sillar' ? 0 : (r() - .5) * .07
      panel(a + w / 2, b + (j + .5) * k + q, d + .006, w - 2 * s, k - 2 * s - Math.abs(q), muestra[Math.floor(r() * 6)])
      a += w
    }
  } else if (tipo === 'baldosa') {
    const filas = Math.max(1, Math.round(h / .31)), k = h / filas
    for (let j = 0; j <= filas; j++) panel(m, b + j * k, d + .006, L, .035, junta)
    for (let j = 0; j < filas; j++) for (let a = a0 + (j % 2) * .22; a < a1; a += .44) panel(a, b + (j + .5) * k, d + .006, .035, k, junta)
  }
}

// ---------------------------------------------------------------------
// Cubierta de dos aguas que asoma sobre el muro: 'teja' colonial, 'chapa'
// ondulada u 'onda' (plancha de fibrocemento con canto ondulado).
// {tipo, sube, vuelo, color, fondo, fascia:[alto,color], parches, agua,
// cresta}. agua: 'izq' o 'der' achaflana ese extremo como una limatesa.
// Sustituye a la cubierta genérica (customRoof) y cierra el volumen que
// extruye el motor, el mismo que calcula cityCore: min(7,5 m, 0,8·ancho).
// ---------------------------------------------------------------------
export function tejado(g, detalle, t, y = g.H, a0 = 0, a1 = g.W) {
  const { p, box, quad, r } = g
  const { tipo = 'chapa', sube = 1.6, vuelo = .45 } = t
  const m0 = g.w && !p.customBlock ? medianeras(g.w) : null
  // Nunca más hondo que el volumen: lo que sobra es una lámina en el aire.
  const fondo = Math.min(t.fondo ?? p.fondo ?? Math.min(7.5, g.W * .8), m0?.dz ?? Infinity)
  const c = t.color ?? (tipo === 'teja' ? 0xa9775f : 0x9a8a80), oscuro = tinte(c, .7)
  const L = a1 - a0, m = (a0 + a1) / 2, y0 = y - .03, y1 = y + sube, dr = -fondo / 2, db = -fondo - .15
  const izq = t.agua === 'izq' || t.agua === 'ambas' ? Math.min(L * .45, -dr) : 0
  const der = t.agua === 'der' || t.agua === 'ambas' ? Math.min(L * .45, -dr) : 0
  const e0 = izq ? a0 - vuelo : a0, e1 = der ? a1 + vuelo : a1
  // En una esquina la medianera va a inglete y el faldón se corta con ella:
  // entero, asomaría en voladizo sobre la casa de la otra calle.
  const k0 = m0 && !izq && a0 < .05 ? m0.fin / m0.dz : 0, k1 = m0 && !der && a1 > g.W - .05 ? m0.inicio / m0.dz : 0
  const i0 = (d) => k0 * Math.max(0, -d), i1 = (d) => k1 * Math.max(0, -d)
  if (!detalle) {
    const c0 = a0 + izq + i0(dr), c1 = a1 - der - i1(dr)
    quad([c0, y1, dr], [c1, y1, dr], [e1, y0, vuelo], [e0, y0, vuelo], c)
    quad([c1, y1, dr], [c0, y1, dr], [e0 + i0(db), y0, db], [e1 - i1(db), y0, db], tinte(c, .9))
    for (const [corte, a, e, k] of [[izq, a0, e0, izq], [der, a1, e1, -der]])
      if (corte) quad([e, y0, vuelo], [e, y0, db], [a + k, y1, dr], [a + k, y1, dr], tinte(c, .95))
      else {
        const q = (d) => a === a0 ? a + .03 + i0(d) : a - .03 - i1(d)
        quad([q(0), y0, vuelo * .2], [q(db), y0, db], [q(dr), y1 - .03, dr], [q(dr), y1 - .03, dr], t.hastial ?? p.color ?? cal)
      }
    box((c0 + c1) / 2, y1 + .03, dr, c1 - c0 + .06, .1, .26, t.cresta ?? c)
    // Tabla de alero y cielo del vuelo.
    if (t.fascia) box(m, y0 - t.fascia[0] / 2, vuelo * .5, L, t.fascia[0], vuelo * .95, t.fascia[1])
    else box(m, y0 - .05, vuelo * .45, L, .06, vuelo * .86, tinte(p.tabla ?? 0x6d5a4a, .9))
    return
  }
  const T = (a) => Math.min(1, izq ? (a - e0) / (izq + vuelo) : 1, der ? (e1 - a) / (der + vuelo) : 1,
    k0 ? ((a - a0) / k0 + vuelo) / (vuelo - dr) : 1, k1 ? ((a1 - a) / k1 + vuelo) / (vuelo - dr) : 1)
  const en = (a, u, dy = .02) => {
    const d = vuelo + (dr - vuelo) * u
    return [k0 || k1 ? Math.max(a0 + i0(d), Math.min(a1 - i1(d), a)) : a, y0 + (y1 - y0) * u + dy, d]
  }
  const tira = (a, w, u0, u1, col, dy) => quad(en(a - w / 2, u1, dy), en(a + w / 2, u1, dy), en(a + w / 2, u0, dy), en(a - w / 2, u0, dy), col)
  for (const [f0, f1, u0, u1, col] of t.parches || []) quad(en(a0 + f0 * L, u1, .012), en(a0 + f1 * L, u1, .012), en(a0 + f1 * L, u0, .012), en(a0 + f0 * L, u0, .012), col)
  const paso = tipo === 'teja' ? .29 : tipo === 'onda' ? .3 : .2
  for (let a = e0 + paso / 2; a < e1 - .04; a += paso) {
    const u = T(a)
    if (u < .04) continue
    tira(a, paso * (tipo === 'teja' ? .42 : .34), 0, u, oscuro, .02)
    // Bocas de la teja y canto ondulado de la plancha.
    if (tipo !== 'chapa') box(a + paso / 2, y0 + .035, vuelo + .015, paso * .6, .1, .08, tinte(c, 1.06))
  }
  const largo = Math.hypot(vuelo - dr, sube), hilada = tipo === 'teja' ? .37 : tipo === 'onda' ? 1.1 : 1.7
  if (!izq && !der) for (let u = hilada / largo; u < .98; u += hilada / largo) { const [, q, d] = en(0, u), l = a0 + i0(d), r = a1 - i1(d); box((l + r) / 2, q, d, r - l, .04, .05, oscuro) }
  if (tipo === 'teja') for (let k = 0, n = Math.round(L * 3.4); k < n; k++) {
    // Tejas repuestas y con líquenes.
    const a = a0 + (Math.floor(r() * (L / paso - 1)) + 1) * paso, u = Math.floor(r() * (largo / hilada - 1)) * hilada / largo
    tira(a, paso * .56, u + .01, Math.min(1, u + hilada / largo), [0xc79a80, 0x8d7767, 0xbd8a72, 0xa59080][Math.floor(r() * 4)], .035)
  }
}

// Remates del muro sin cubierta a la vista.
export function remate(g, detalle) {
  const { W, H, p, band, box } = g, c = con(MOLDURA, p.remateColor ?? cal)
  switch (p.remate) {
    case 'pretil':
      if (!detalle) band(H - .05, .12, .18, c, -.04)
      break
    case 'cornisa':
      // Losa de hormigón con canecillos y tablas de sombra bajo el vuelo.
      if (!detalle) {
        band(H - .1, .2, .46, c)
        band(H - .3, .2, .3, tinte(c, .55))
        band(H - .46, .1, .12, c)
      } else for (let a = .25; a < W; a += .46) box(a, H - .27, .2, .1, .14, .36, tinte(c, .42))
      break
    case 'losa':
      if (!detalle) { band(H - .06, .16, .5, c); band(H - .17, .06, .12, tinte(c, .8)) }
      break
  }
}

// ---------------------------------------------------------------------
// Pintura mural
// ---------------------------------------------------------------------
// Logotipo de Tigo en minúsculas: aro blanco, burbujas y la sonrisa. Las
// letras se dibujan a trazos porque el alfabeto del juego es de capitales.
export function tigoMural(g, x, y, r, { aro = true, burbujas = 'izq', d = .03, c = tiza } = {}) {
  const { ring, line } = g
  const disco = (u, v, s, col) => ring(x + r * u, y + r * v, d, 0, 0, r * s, col, 16)
  if (burbujas === 'izq') { disco(-1.75, .16, .13, 0xd0423f); disco(-1.45, -.1, .33, 0x86b83c); disco(-1.05, .06, .5, 0xe2c052) }
  if (burbujas === 'alto') { disco(-.62, 1.72, .17, 0xd98a94); disco(-1.02, 1.2, .38, 0xb9d3a6); disco(-.72, .72, .55, 0xe6dcae) }
  if (aro) { ring(x, y, d + .004, 0, 0, r, 0x2a43a4, 24); ring(x, y, d + .008, r, r * .97, .045 * r + .012, c, 28) }
  const e = d + .014, w = .125 * r, X = u => x + r * u, Y = v => y + r * v
  const t = (a, b, u, v) => line(X(a), Y(b), X(u), Y(v), e, w, c)
  t(-.62, .36, -.62, -.1); t(-.6, -.13, -.44, -.13); t(-.72, .17, -.44, .17)
  t(-.28, .2, -.28, -.18); ring(X(-.28), Y(.36), e, 0, 0, r * .075, c, 10)
  ring(X(.02), Y(.02), e, r * .1, r * .11, r * .1, c, 16); t(.17, .2, .17, -.24); t(.17, -.28, -.1, -.33)
  ring(X(.5), Y(.02), e, r * .1, r * .11, r * .1, c, 16)
  // Sonrisa bajo las letras y tilde sobre la o.
  for (const [cx, cy, rr, a, b] of [[.34, -.2, .3, 200, 330], [.5, .22, .17, 20, 160]]) for (let k = 0; k < 6; k++) {
    const q = i => (a + (b - a) * i / 6) * Math.PI / 180
    t(cx + rr * Math.cos(q(k)), cy + rr * Math.sin(q(k)), cx + rr * Math.cos(q(k + 1)), cy + rr * Math.sin(q(k + 1)))
  }
}

// Desconchones: cuadriláteros irregulares que dejan ver el revoque.
// Contorno roto alrededor de un punto, recortado a su paño: diez puntas, cinco caras.
function mordida(quad, x, y, b, h, c, d, [a0, a1, y0, y1], semilla) {
  const p = (i) => { const k = Math.sin((i % 10) * 7.13 + semilla) * 43758.5453, q = .55 + .5 * (k - Math.floor(k)), t = Math.PI * i / 5; return [Math.min(a1, Math.max(a0, x + Math.cos(t) * b * q)), Math.min(y1, Math.max(y0, y + Math.sin(t) * h * q)), d] }
  for (let i = 0; i < 10; i += 2) quad([x, y, d], p(i), p(i + 1), p(i + 2), c)
}
export function roturas(g, a0, a1, y0, y1, n, c, d = .034) {
  const { quad, r } = g
  for (let k = 0; k < n; k++) {
    const x = a0 + r() * (a1 - a0), y = y0 + r() * (y1 - y0), b = .08 + r() * .3, h = .05 + r() * .2
    mordida(quad, x, y, b * 1.12, h * 1.2, c, d, [a0, a1, y0, y1], r() * 40 + r() + r() + r())
  }
}

// Dibujos pintados junto a los rótulos: [nombre, f, y, escala].
const dibujos = {
  // Triángulo de Sika y el albañil de casco con el pulgar en alto.
  sika(g, x, y, k) {
    const { quad, ring, label, line, panel } = g, d = .036, piel = 0xe9c7a0, a = x + .78 * k
    quad([x - 1.12 * k, y - .72 * k, d], [x + .12 * k, y - .72 * k, d], [x - .5 * k, y + .42 * k, d], [x - .5 * k, y + .42 * k, d], 0xb06a78)
    label('SIKA', x - .5 * k, y - .46 * k, d + .008, .78 * k, .3 * k, 0xe9d2a0)
    panel(x - .02 * k, y + .3 * k, d, .56 * k, .26 * k, 0xf2efe6)
    label('SIKA', x - .02 * k, y + .3 * k, d + .008, .4 * k, .14 * k, 0x9a4a6a)
    panel(a, y - .42 * k, d, .5 * k, .62 * k, 0xb8864a)
    for (const s of lados) panel(a + s * .13 * k, y - .36 * k, d + .005, .07 * k, .74 * k, 0x7d5a32)
    ring(a, y + .12 * k, d + .004, 0, 0, .21 * k, piel, 14)
    ring(a, y + .2 * k, d + .008, 0, 0, .2 * k, 0xdca044, 14)
    panel(a, y + .15 * k, d + .012, .56 * k, .06 * k, 0xc98a34)
    for (const s of lados) panel(a + s * .07 * k, y + .07 * k, d + .012, .04 * k, .05 * k, 0x3a2f2a)
    line(a - .22 * k, y - .22 * k, a - .44 * k, y - .06 * k, d + .006, .11 * k, 0xb8864a)
    ring(a - .47 * k, y + .02 * k, d + .008, 0, 0, .09 * k, piel, 10)
    line(a - .47 * k, y + .04 * k, a - .45 * k, y + .18 * k, d + .01, .06 * k, piel)
  },
  // Medallón del soldador con su careta.
  soldador(g, x, y, k) {
    const { ring, panel } = g, d = .036
    ring(x, y, d, 0, 0, .66 * k, 0x86aecb, 22)
    panel(x, y - .3 * k, d + .006, .62 * k, .5 * k, 0xe7ebea)
    panel(x + .04 * k, y + .14 * k, d + .008, .34 * k, .42 * k, 0x5f7f97)
    panel(x + .04 * k, y + .18 * k, d + .012, .24 * k, .1 * k, 0x1d2a35)
    ring(x, y, d + .01, .66 * k, .66 * k, .035, 0x4f7fa5, 22)
  },
  chispas(g, x, y, k) {
    const { panel, line } = g, d = .036
    panel(x, y, d, 1.05 * k, .9 * k, 0xb9ccd8)
    for (let i = 0; i < 9; i++) line(x + .1 * k, y - .05 * k, x + .5 * k * Math.cos(i * .7), y + .4 * k * Math.sin(i * .7), d + .006, .02, 0xf6f8f6)
    panel(x + .22 * k, y + .2 * k, d + .008, .3 * k, .12 * k, 0x4a6a80)
  },
  // Estallido con las siglas del MAS y casilla marcada.
  estallido(g, x, y, k) {
    const { quad, label } = g, d = .036
    for (let i = 0; i < 9; i++) {
      const t = i * 2 * Math.PI / 9, q = .2, p = (a, m) => [x + Math.cos(a) * m * k, y + Math.sin(a) * m * k * 1.15, d]
      quad([x, y, d], p(t - q, .3), p(t, .58), p(t + q, .3), tiza)
    }
    g.ring(x, y, d + .004, 0, 0, .34 * k, 0x2a6cb0, 14)
    label('MAS', x, y, d + .01, .62 * k, .26 * k, tiza, 0, .5)
  },
  casilla(g, x, y, k) {
    const { frame, line, label } = g, d = .036
    frame(x, y, d + .01, .8 * k, 1.9 * k, tiza, .045, .012)
    label('MAS', x, y + .55 * k, d + .006, .66 * k, .26 * k, tiza)
    frame(x, y - .45 * k, d + .01, .5 * k, .55 * k, tiza, .04, .012)
    line(x - .16 * k, y - .45 * k, x - .02 * k, y - .62 * k, d + .01, .05, tiza)
    line(x - .02 * k, y - .62 * k, x + .26 * k, y - .22 * k, d + .01, .05, tiza)
  },
  // Matraz de laboratorio pintado en ocre, con el letrero cruzado.
  matraz(g, x, y, k) {
    const { ring, line, label } = g, d = .036, c = 0xc9973a
    ring(x, y - .12 * k, d, .46 * k, .46 * k, .045, c, 24)
    for (const s of lados) { line(x + s * .13 * k, y + .85 * k, x + s * .13 * k, y + .42 * k, d, .045, c); line(x + s * .13 * k, y + .42 * k, x + s * .56 * k, y - .48 * k, d, .045, c) }
    line(x - .56 * k, y - .48 * k, x + .56 * k, y - .48 * k, d, .045, c); line(x - .2 * k, y + .86 * k, x + .2 * k, y + .86 * k, d, .05, c)
    label('ALCOS', x, y - .08 * k, d + .008, .72 * k, .19 * k, c)
  },
  // Lona de herramientas: amoladora y soldadora sobre bandas onduladas.
  herramientas(g, x, y, k) {
    const { panel, line, ring } = g, d = .044
    for (const [v, s] of [[.5, 1], [-.02, -1], [-.55, 1]]) line(x - .55 * k, y + v * k, x + .55 * k, y + (v - .1 * s) * k, d, .022, 0xc0353a)
    panel(x + .28 * k, y + .68 * k, d, .4 * k, .16 * k, 0x5d6f78); ring(x + .42 * k, y + .62 * k, d, .05 * k, .05 * k, .04 * k, 0x8d9aa0, 10)
    panel(x - .25 * k, y + .3 * k, d, .5 * k, .13 * k, 0x59646c)
    panel(x + .28 * k, y - .22 * k, d, .42 * k, .3 * k, 0xc22f2c); panel(x + .28 * k, y - .22 * k, d + .006, .3 * k, .1 * k, 0x2a2224)
    for (let i = 0; i < 4; i++) panel(x + (-.44 + .12 * i) * k, y - .32 * k, d, .08 * k, .36 * k, [0x3a6fae, 0x3f8a58, 0x3a6fae, 0x2e4d86][i])
  },
}

// ---------------------------------------------------------------------
// Casa corriente descrita por sus datos (ver mierPetot.js). Las
// posiciones llegan en fracción del frente, de izquierda a derecha.
// ---------------------------------------------------------------------
export function casaMierO(g, detalle) {
  const { W, H, p, panel, mosaico, box, label, lamp, round, frame, line } = g
  if (!detalle) {
    const fondos = escalonar((p.pinta || []).map(([f0, f1, y0, y1]) => [f0 * W, f1 * W, y0, y1]), .01)
    for (const [i, [f0, f1, y0, y1, c, t, sw = 2.1, sh = 1.05]] of (p.pinta || []).entries()) {
      const x = (f0 + f1) / 2 * W, b = (f1 - f0) * W
      t ? mosaico(x, (y0 + y1) / 2, fondos[i], b, y1 - y0, c, t, sw, sh) : panel(x, (y0 + y1) / 2, fondos[i], b, y1 - y0, c)
    }
    for (const [f, ancho, c, sale = .14] of p.pilastras || []) box(f * W, H / 2, sale / 2, ancho, H, sale, con(MOLDURA, c))
    for (const [y, h, c, sale = .14] of p.bandas || []) g.band(y, h, sale, con(MOLDURA, c))
    for (const [f, y0, y1, c = 0x7d6a5c] of p.bajantes || []) box(f * W, (y0 + y1) / 2, .1, .11, y1 - y0, .11, c)
    for (const [f, y, b, h, c, d = .03] of p.placas || []) panel(f * W, y, d, b, h, c)
    for (const [f, d, y, r = .55, h = 1.15] of p.tanques || []) {
      // Tanque de agua negro sobre un tablado de madera.
      round(f * W, y, y + h * .8, d, r, 0x1d1d1f, r, 12)
      round(f * W, y + h * .8, y + h, d, r, 0x26262a, r * .4, 12)
      box(f * W, y - .06, d, r * 4.4, .1, r * 2.8, 0x7a6350)
      for (const s of lados) box(f * W + s * r * 1.7, y - .4, d + r, .09, .7, .09, 0x6a5444)
    }
    for (const [f, alto, c = 0xd2c3a2] of p.chimeneas || []) {
      box(f * W, H + alto / 2, -1.7, .46, alto, .46, c)
      box(f * W, H + alto + .05, -1.7, .58, .1, .58, tinte(c, .9))
      box(f * W, H + alto + .16, -1.7, .4, .14, .4, tinte(c, .5))
    }
    for (const [f0, f1, y0, y1, c, sale = .6] of p.faldones || []) {
      // Frente de chapa nervada, volado sobre ménsulas.
      box((f0 + f1) / 2 * W, (y0 + y1) / 2, sale - .04, (f1 - f0) * W, y1 - y0, .08, c)
      box((f0 + f1) / 2 * W, y0 + .03, sale / 2, (f1 - f0) * W, .05, sale, 0xb9bcb8)
    }
  } else {
    for (const [f0, f1, y, c = 0x2a2a2e] of p.garabatos || []) garabato(g, f0 * W, f1 * W, y, c, .036)
    for (const f of p.faroles || []) lamp(f * W, p.farolY ?? 2.6, .24)
    for (const [f, y, r, o] of p.tigos || []) tigoMural(g, f * W, y, r, o)
    for (const [f, y, b = .34, h = .44, c = 0xd8d6cf] of p.medidores || []) {
      panel(f * W, y, .035, b, h, c)
      frame(f * W, y, .06, b, h, 0x3a3b3c, .025, .03)
      panel(f * W, y + h * .14, .045, b * .5, h * .34, 0x34393a)
    }
    for (const [f0, f1, y0, y1, c, sale = .6] of p.faldones || []) {
      for (let a = f0 * W + .15; a < f1 * W; a += .3) panel(a, (y0 + y1) / 2, sale + .006, .045, y1 - y0, tinte(c, .62))
      for (let a = f0 * W + .6; a < f1 * W; a += 2.2) line(a, y0 - .42, a, y0 + .02, sale * .5, .04, 0x9a9a92)
    }
    for (const [f0, f1, y0, y1, paso, c, vertical] of p.lineas || []) {
      if (vertical) for (let a = f0 * W + paso; a < f1 * W; a += paso) panel(a, (y0 + y1) / 2, .014, .016, y1 - y0, c)
      else for (let y = y0; y <= y1 + .01; y += paso) panel((f0 + f1) / 2 * W, y, .014, (f1 - f0) * W, .018, c)
    }
    if (p.bandera != null) g.flag(p.bandera * W, 4.2, .75, 1.0, .72, tricolor)
  }
  // Solar cerrado con calaminas y afiches de una misma campaña.
  if (p.calaminaAfichada) {
    const { tonos, campanas, filas = 3, y0 = .35 } = p.calaminaAfichada, semilla = g.w.seed
    calaminas(g, detalle, .3, W - .3, H - .02, .03, { semilla, tonos, desnivel: .12, rojas: .15 })
    if (detalle) { pegada(g, .4, W - .4, y0, filas, .075, campanas, { semilla, b: .46, h: .64, falta: .1 }); jirones(g, .4, W - .4, y0 + filas * .5, filas * .55, .095, { semilla, densidad: 22 }) }
  }
  for (const [f0, f1, h, c, tipo, junta] of p.zocs || []) zocalo(g, detalle, f0 * W, f1 * W, h, c, tipo, junta)
  if (p.zoc) zocalo(g, detalle, 0, W, ...p.zoc)
  for (const v of p.vanos || []) vano(g, detalle, v)
  if (!detalle) {
    for (const [txt, f, y, ancho, alto, , { fondo, d = .03 } = {}] of p.textos || [])
      if (fondo != null && txt) panel(f * W, y, d, ancho + .2, alto + .16, con(CARTEL, fondo))
    for (const [f, y, b, h, c] of p.manchas || []) roturasFijas(g, f * W, y, b, h, c)
  } else {
    for (const [f0, f1, y0, y1, n, c] of p.roturas || []) roturas(g, f0 * W, f1 * W, y0, y1, n, c)
    for (const [n, f, y, k] of p.dibujos || []) dibujos[n](g, f * W, y, k)
    for (const [txt, f, y, ancho, alto, c, { d = .03, roll = 0 } = {}] of p.textos || []) label(txt, f * W, y, d + .014, ancho, alto, c, 0, roll)
  }
  if (p.balcon) {
    // Balcón corrido de losa y baranda de hierro: [f0, f1, y].
    const [f0, f1, y] = p.balcon, m = (f0 + f1) / 2 * W, b = (f1 - f0) * W
    if (!detalle) box(m, y, .42, b, .16, .84, 0xa9a49a)
    else g.railing(m, y + .08, .8, b, .95, 0x5a4a42, true)
  }
  if (p.tejado) tejado(g, detalle, p.tejado)
  remate(g, detalle)
}

// Parche de revoque o de cal de contorno torcido.
function roturasFijas({ quad }, x, y, b, h, c) {
  mordida(quad, x, y, b * .66, h * .66, c, .009, [x - b * .6, x + b * .6, y - h * .55, y + h * .6], x * 3.1 + y)
}
