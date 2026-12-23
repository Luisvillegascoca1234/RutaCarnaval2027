import { isPhone } from '../gpuMemory'
import { CARTEL, CHAPA, TELA, VIDRIO } from '../materia'
import { remate, tejado, tigoMural, tinte, vano, zocalo } from '../mierPetotPiezas'
import { escalonar } from '../escalonar'
import { ventana } from '../carpinteria'
import { rejas } from '../edificiosPagador'
import { garabato } from '../potosiNorteCasas'
import { LAD, celosia, ceramica, corazon, costados, desgaste, esPiedra, juntas, ladrillos, ligera, mamposteria, materia, matiz, medianera, murete, obra, pared, rombos, voladizo } from './muros'
import { chapa, chapaAgua, chapaHastial } from './techos'
import { hormigonado } from './lote'

export { LAD }

// Casa corriente de la zona este, dibujada desde la notación de lote.js.
const lados = [-1, 1], cemento = 0xa9a49a, sombra = 0x2b2725
export const tonos = {
  m: 0x6b4632, c: 0x8a5a3a, v: 0x3f6f54, a: 0x3c5f8c, r: 0x7e3330, g: 0x84878a, n: 0x2e2d2e,
  b: 0xe6e4dc, o: 0x8a5f49, k: 0xcdbd9e, t: 0x4f9c98, z: 0x9fb0b8, y: 0xc9963f, p: 0xb98a95,
}
// Medidas por omisión de cada vano: ancho, alto y base sobre el piso.
const medidas = {
  p: [.95, 2.15, .08], d: [1.4, 2.3, .08], g: [2.8, 2.5, .06], m: [2.6, 2.5, .06], c: [2.6, 2.6, .08],
  t: [1.3, 2.3, .08], e: [2.4, 2.1, .35], v: [1.4, 1.25, 1], r: [1.4, 1.25, 1], k: [1, 1.2, 1],
  w: [2.4, 1.6, .75], j: [2.6, 2.3, .06], h: [1.5, 1.3, .95], b: [1.3, 2.15, .1], f: [3, 1.4, .9], x: [1.4, 1.25, .95], l: [3, 2, .1], a: [2.2, 2.35, .08], s: [1.6, 2.2, .1],
}
const leidos = new Map()
function leer(txt) {
  if (!leidos.has(txt)) leidos.set(txt, txt.trim().split(/\s+/).filter(Boolean).map((q) => {
    const m = /^([a-z])([\d.]+)?(?:x([\d.]+))?(?:\^([\d.]+))?(?:\*(\d+))?(?:@(-?[\d.]+)(?:-([\d.]+))?)?(?::([a-z]))?(?:\/(\w+))?$/.exec(q)
    if (!m) throw Error('Vano ilegible en la zona este: ' + q)
    const [, t, b, h, y, n, s, fin, c, o = ''] = m, base = medidas[t]
    return { t, b: +(b ?? base[0]), h: h && +h, y: y && +y, n: +(n ?? 1), s: s && +s, fin: fin && +fin, c, o }
  }))
  return leidos.get(txt)
}

// Coloca los vanos de una planta. X pasa una abscisa de la acera al lienzo.
function vanos(g, detalle, txt, piso, alto, X, p) {
  const { W, panel, box, frame, railing } = g, esc = p.o ? W / (p.o[1] - p.o[0]) : 1
  for (const q of leer(txt)) {
    const [, h0, y0] = medidas[q.t], h = Math.min(q.h ?? h0, alto - .12), ini = q.fin ? X(q.s) : 0, fin = q.fin ? X(q.fin) : W
    const y = piso + Math.min(q.y ?? y0, alto - h - .06), b = q.b * esc
    for (let i = 0; i < q.n; i++) {
      // Una reja más alta que el muro del antejardín es verja: se ve a través.
      if (p.tapia && q.t === 'r' && (q.y ?? y0) + (q.h ?? h0) > g.H) {
        const x = q.s != null && !q.fin ? X(q.s) : ini + (fin - ini) * (i + .5) / q.n, y = Math.max(g.H, q.y ?? y0), c = tonos[q.c] ?? tonos.n
        if (detalle) railing(x, y, -.14, b, Math.max(q.h ?? h0, .8), c)
        else for (const e of lados) box(x + e * b / 2, (y + (q.h ?? h0)) / 2, -.14, .14, y + (q.h ?? h0), .14, c)
        continue
      }
      const x = q.s != null && !q.fin ? X(q.s) : ini + (fin - ini) * (i + .5) / q.n
      const c = tonos[q.c] ?? p.carp ?? tonos.m, marco = q.o.includes('m') ? p.mold ?? 0xefebe0 : null, f = x / W
      const o = { ...(marco != null && { marco, ancho: .13 }), ...(q.o.includes('n') && { mont: .45 }), ...(q.o.includes('d') && { dintel: p.mold ?? 0xefebe0, sube: .12 }) }
      switch (q.t) {
        case 'p': vano(g, detalle, ['puerta', f, b, h, c, y, { hojas: 1, ...o }]); break
        case 'd': vano(g, detalle, ['puerta', f, b, h, c, y, { hojas: 2, ...o }]); break
        case 'g': vano(g, detalle, ['chapa', f, b, h, c, y, { hojas: b > 3.4 ? 4 : 2, ...o }]); break
        case 'm': vano(g, detalle, ['tablas', f, b, h, c, y, { hojas: 2, ...o }]); break
        case 'c': vano(g, detalle, ['cortina', f, b, h, tonos[q.c] ?? 0x8b8780, y, o]); break
        case 't': vano(g, detalle, ['tienda', f, b, h, c, y, o]); break
        case 'j': vano(g, detalle, ['tijera', f, b, h, c, y, o]); break
        case 'k': vano(g, detalle, ['bloque', f, b, h, c, y, o]); break
        case 'w': {
          // Mirador: cuerpo saliente con antepecho, losa y cristal también en los costados.
          const sale = .62, y0 = y - .62, y1 = y + h + .22, col = p.mira ?? p.ca ?? (p.lad ? LAD : p.f ?? p.color)
          if (!detalle) {
            if (col === LAD) voladizo(g, x - b / 2, x + b / 2, y0, y1, sale - .016); else box(x, (y0 + y1) / 2, sale / 2 - .008, b, y1 - y0, sale - .016, col)
            if (col === LAD) ladrillos(g, x - b / 2, x + b / 2, y0, y1, sale + .004, 0xfdf3e8)
            for (const e of [y0, y1]) box(x, e, sale / 2 + .04, b + .12, .14, sale + .1, p.losas ?? 0xc9c2b4)
            for (const s of lados) box(x + s * b / 2, y + h / 2, sale / 2, .05, h, sale - .2, 0x3a444c)
          }
          ventana(g, detalle, x, y + h / 2, b - .24, h, c, 'visillo', sale + .02, b > 1.9 ? 3 : 2)
          break
        }
        case 'v': case 'r': case 'e': case 'f': {
          const n = q.t === 'f' ? Math.max(2, Math.round(b / 1.1)) : b > 1.7 ? 3 : 2
          if (marco != null && !detalle) {
            for (const s of lados) box(x + s * (b + .15) / 2, y + h / 2, .03, .13, h + .3, .06, marco)
            for (const s of lados) box(x, y + h / 2 + s * (h + .15) / 2, .03, b, .13, .06, marco)
          }
          ventana(g, detalle, x, y + h / 2, b, h, c, q.t === 'e' ? 'cristal' : ['visillo', 'cortina', 'cristal'][(g.w.seed + i * 3) % 3], .03, n)
          if (detalle && q.t === 'r') rejas(g, x, y + h / 2, .15, b + .06, h + .04, p.reja ?? 0x3a3937)
          break
        }
        case 'b':
          ventana(g, detalle, x, y + h / 2, b, h, c, 'visillo', .03, 2)
          if (!detalle) box(x, piso - .02, .4, b + .7, .14, .8, p.losa2 ?? cemento)
          else {
            railing(x, piso + .06, .76, b + .64, .9, p.reja ?? 0x3a3937)
            for (const s of lados) box(x + s * (b + .64) / 2, piso + .96, .38, .04, .04, .76, p.reja ?? 0x3a3937)
          }
          break
        case 'h':
          // Vano de una obra, sin carpintería.
          if (!detalle) { panel(x, y + h / 2, .012, b, h, sombra); box(x, y - .04, .05, b + .1, .08, .1, cemento) }
          break
        case 'l':
          // Zócalo o paño de laja irregular.
          mamposteria(g, detalle, x - b / 2, x + b / 2, y, y + h, .014, 'laja')
          break
        case 'a': case 's':
          // Tienda abierta: el fondo en sombra con la mercadería; 's' es vitrina.
          if (!detalle) {
            panel(x, y + h / 2, .012, b, h, sombra)
            box(x, y + h + .06, .05, b + .16, .12, .1, c)
            for (const s of lados) box(x + s * (b + .06) / 2, y + h / 2, .04, .07, h, .08, c)
          } else {
            panel(x, y + h / 2 - .1, .02, b - .1, h - .3, 0xe8e4da, q.t === 's' ? 'oficina' : 'abarrotes')
            if (q.t === 'a') {
              // Mostrador con la mercadería a la vista, afiches o chapa pintada, y su tablero.
              const k = (g.w.seed + i) % 3, m = x - b * .22, a = b * .46
              box(m, .47 + y, .16, a, .8, .24, [0x8a6a4c, 0xb9b4a8, 0x5f7486][k])
              if (k < 2) panel(m, .5 + y, .286, a - .1, .6, 0xe4dfd2, k ? 'afiches' : 'abarrotes')
              else for (const s of lados) panel(m + s * a * .24, .47 + y, .286, a * .42, .62, 0x6d8394)
              box(m, .9 + y, .17, a + .08, .05, .32, 0xb9ab93)
            }
          }
          break
        case 'x':
          // Vano tapiado con ladrillo.
          if (!detalle) ladrillos(g, x - b / 2, x + b / 2, y, y + h, .012, 0xdcd9d0)
          else frame(x, y + h / 2, .03, b, h, cemento, .05, .03)
          break
      }
    }
  }
}

// La calamina natural brilla: los grises de la ortofoto se aclaran a pie de calle.
function calamina(c) {
  if (c == null) return c
  const v = [c >> 16, c >> 8 & 255, c & 255], claro = Math.max(...v) - Math.min(...v) < 44
  return claro ? v.reduce((s, q) => s * 256 + Math.round(q + (236 - q) * .52), 0) : c
}

function volumenPropio(g, h, fondo, c) {
  // Cuerpo retirado detrás de una tapia: tres muros y la losa.
  const { W, quad } = g
  quad([0, 0, 0], [0, 0, -fondo], [0, h, -fondo], [0, h, 0], c)
  quad([W, 0, -fondo], [W, 0, 0], [W, h, 0], [W, h, -fondo], c)
  quad([W, 0, -fondo], [0, 0, -fondo], [0, h, -fondo], [W, h, -fondo], c)
  quad([0, h, 0], [W, h, 0], [W, h, -fondo], [0, h, -fondo], tinte(0xb8b0a4, .96))
}

export function casaEs(g, detalle) {
  ligera(g)
  const { W, p, box, band, panel, label, railing } = g, H = g.H
  const [s0, s1] = p.o ?? [0, W], X = (s) => (s - s0) / (s1 - s0) * W
  const mat = p.lad === 1 ? 'ladrillo' : materia(p, p.f ?? p.color, H, g.w.seed), f = matiz(g, mat, p.f ?? p.color), plantas = Array.isArray(p.altas) ? p.altas : p.altas ? Array(p.n ?? 1).fill(p.altas) : []
  const base = plantas.length ? p.base ?? 2.9 : H, pret = p.pret ?? (p.cub ? .1 : .3)
  const hp = plantas.length ? (H - base - pret) / plantas.length : 0, vu = p.vu ?? 0, d = vu
  const arriba = vu ? ligera(g.plano(0, vu, W, vu)) : g, niveles = plantas.map((_, i) => base + i * hp)
  // El volumen volado queda 1,5 cm detrás de su revestimiento: con milímetros parpadean de lejos.
  const cuerpo = vu - .015
  if (!detalle) {
    if (p.lad === 1) {
      obra(g, 0, vu ? base : H, vu ? [] : [...niveles, H], 0)
      if (vu) { voladizo(g, 0, W, base, H, cuerpo); obra(g, base, H, [base + .22, ...niveles.slice(1), H], vu) }
    }
    else {
      pared(g, mat, 0, 0, vu ? base + .02 : p.lad ? base : H, W, f)
      if (vu && p.lad) voladizo(g, 0, W, base, H, cuerpo); else if (vu) box(W / 2, (base + H) / 2, cuerpo / 2, W, H - base, cuerpo, p.ca ?? f)
      if (p.lad) obra(g, base, H, [...niveles.slice(1), H], vu)
      else if (plantas.length && (p.ca || vu)) pared(g, p.ca ? materia({}, p.ca, H, g.w.seed) : mat, 0, base, H, W, p.ca ?? f, vu)
    }
    if (!p.tapia && !p.suelta) costados(g, p.color)
    if (p.losas != null) for (const y of niveles) band(y, .16, .1, p.losas, d)
    if (p.pilas) for (const [s, a, c, sale = .1, t, y0 = 0] of p.pilas) {
      box(X(s), (y0 + H) / 2, sale / 2 + d, a, H - y0, sale, c)
      if (t) mamposteria(g, false, X(s) - a / 2, X(s) + a / 2, y0, H, sale + d + .004, t)
    }
    const fondos = escalonar(p.pinta || [], .007, .001)
    for (const [i, [a, b, y0, y1, c, t]] of (p.pinta || []).entries()) {
      const x = (X(a) + X(b)) / 2, w = X(b) - X(a), q = (y0 >= base ? d : 0) + fondos[i]
      if (esPiedra[t]) { mamposteria(g, false, X(a), X(b), y0, y1, q, esPiedra[t]); continue }
      if (t === 'azulejos') { ceramica(g, X(a), X(b), y0, y1, q, c); continue }
      if (t === 'ladrillo') { ladrillos(g, X(a), X(b), y0, y1, q, c === 0xf3e3d8 ? 0xfdf3e8 : c); continue }
      t ? g.mosaico(x, (y0 + y1) / 2, q, w, y1 - y0, c, t, 2.3, 2.34) : pared(g, 'pintura', X(a), y0, y1, w, c, q)
    }
    for (const [y, a, c, sale = .1] of p.bandas || []) band(y, a, sale, c, y >= base ? d : 0)
    // Tierra de la franja abierta: hasta el fondo indicado.
    if (p.tierra) box(W / 2, .19, -p.tierra / 2, W, .06, p.tierra, 0xa8957c)
    if (p.tapia) box(W / 2, H + .04, -.14, W + .02, .1, .4, p.coro ?? tinte(f, .9))
    // Muro cortina: vidrio con retícula de nx por ny.
    for (const [a, b, y0, y1, c, nx = 3, ny = 4, sale = .05] of p.vid || []) {
      const x = (X(a) + X(b)) / 2, w = X(b) - X(a), q = y0 >= base ? d : 0
      box(x, (y0 + y1) / 2, q + sale / 2, w, y1 - y0, sale, VIDRIO | c)
      for (let i = 0; i <= nx; i++) box(X(a) + w * i / nx, (y0 + y1) / 2, q + sale, .06, y1 - y0, .07, CHAPA | tinte(c, 1.7))
      for (let i = 1; i < ny; i++) box(x, y0 + (y1 - y0) * i / ny, q + sale, w, .05, .07, CHAPA | tinte(c, 1.7))
    }
    // Hastiales pequeños en fila sobre el remate.
    for (const [a, b, sube, c, hondo = 5, arco] of p.gab || []) {
      const x0 = X(a) - .15, x1 = X(b) + .15, m = (x0 + x1) / 2, e = d + .35, { quad } = g
      if (arco) {
        // Remate de medio punto con el paño interior en sombra.
        const n = 10, q = (i, k, z) => [m - Math.cos(Math.PI * i / n) * (x1 - x0) / 2 * k, H + Math.sin(Math.PI * i / n) * sube * k, z]
        for (let i = 0; i < n; i++) {
          quad([m, H, e - .1], q(i + 1, .74, e - .1), q(i, .74, e - .1), [m, H, e - .1], arco)
          quad(q(i, .74, e), q(i, 1, e), q(i + 1, 1, e), q(i + 1, .74, e), c); quad(q(i, .74, e), q(i + 1, .74, e), q(i + 1, 1, e), q(i, 1, e), c)
          quad(q(i, 1, e), q(i + 1, 1, e), q(i + 1, 1, -hondo), q(i, 1, -hondo), tinte(c, .95)); quad([m, H, -hondo], q(i, 1, -hondo), q(i + 1, 1, -hondo), [m, H, -hondo], c)
        }
        continue
      }
      quad([X(a), H, d + .01], [X(b), H, d + .01], [m, H + sube, d + .01], [m, H + sube, d + .01], p.ca ?? f)
      for (const [u, k] of [[x0, .92], [x1, 1]]) quad([m, H + sube + .1, e], [u, H, e], [u, H, -hondo], [m, H + sube + .1, -hondo], tinte(c, k))
      for (const u of [x0, x1]) quad([m, H + sube + .1, e], [m, H + sube - .1, e], [u, H - .2, e], [u, H, e], tinte(c, .75))
    }
    for (const [s, y, r = .55] of p.tq || []) {
      g.round(X(s), y, y + 1, -2, r, 0x1f1f21, r, 10)
      g.round(X(s), y + 1, y + 1.2, -2, r, 0x28282b, .2, 10)
    }
  } else {
    if (!p.suelta || mat !== 'pintura') desgaste(g, mat, f, vu || p.lad || p.ca ? base : H, X)
    for (const [i, [a, b, y0, y1, , t]] of (p.pinta || []).entries()) if (esPiedra[t]) mamposteria(g, true, X(a), X(b), y0, y1, (y0 >= base ? d : 0) + escalonar(p.pinta, .007, .001)[i], esPiedra[t])
    for (const [s, a, , sale = .1, t, y0 = 0] of p.pilas || []) if (t) mamposteria(g, true, X(s) - a / 2, X(s) + a / 2, y0, H, sale + d + .004, t)
    for (const q of p.rombos || []) rombos(g, q, X)
    for (const q of p.juntas || []) juntas(g, q, X)
    for (const [s, y, r, c] of p.corazon || []) corazon(g, X(s), y, r, c)
    // Pintadas: [desde, hasta, altura, tinta, renglones].
    for (const [a, b, y, c, n = 1] of p.graf || []) for (let i = 0; i < n; i++) garabato(g, X(a) + i * .3, X(b) - i * .2, y - i * .34, c, .024)
    for (const s of p.med || []) { panel(X(s), 1.65, .04, .34, .44, 0xcfcdc5); panel(X(s), 1.71, .05, .18, .15, 0x34393a) }
    for (const [s, y, r, o] of p.tigo || []) tigoMural(g, X(s), y, r, o)
    for (const [i, [s, y, r, c]] of (p.disco || []).entries()) g.ring(X(s), y, .02 + i * .004 + (y > base ? d : 0), 0, 0, r, c, 22)
    if (p.varillas) for (let a = .13, n = Math.max(1, Math.round(W / 4)), i = 0; i <= n; i++)
      for (const k of lados) box(Math.min(W - .2, Math.max(.2, i * W / n)) + k * .07, H + .45, -.2, .025, .95, .025, 0x6d4a3a)
  }
  if (p.zoc && !p.zoc[2]) { if (!detalle) pared(g, 'pintura', 0, .04, p.zoc[0] + .04, W, p.zoc[1], .012) }
  else if (p.zoc) zocalo(g, detalle, 0, W, ...p.zoc)
  for (const q of p.celosia || []) celosia(g, detalle, q, X)
  if (p.verja) {
    // Verja sobre el murete del antejardín, entre pilares.
    const [alto, c] = p.verja, n = Math.max(1, Math.round(W / 3.2)), t = tinte(f, 1.12)
    murete(g, detalle, t)
    if (!detalle) {
      for (let i = 0; i <= n; i++) box(Math.min(W - .17, Math.max(.17, i * W / n)), (alto + .12) / 2, -.12, .34, alto + .12, .34, t)
    } else for (let i = 0; i < n; i++) railing((i + .5) * W / n, H + .04, -.12, W / n - .34, alto - H - .04, c)
  }
  if (p.baja) vanos(g, detalle, p.baja, 0, p.tapia ? Math.max(base, 2.9) : base, X, p)
  plantas.forEach((t, i) => t && vanos(arriba, detalle, t, niveles[i], hp, X, p))
  for (const [a, b, y, c = cemento, sale = .8, forja] of p.bal || []) {
    const x = (X(a) + X(b)) / 2, w = X(b) - X(a)
    if (!detalle) box(x, y - .02, d + sale / 2, w, .15, sale, c)
    else {
      const e = g.plano(0, d + sale - .05, W, d + sale - .05)
      if (forja === 'muro') box(x, y + .5, d + sale - .06, w, .92, .1, c)
      else e.railing(x, y + .06, 0, w - .06, .9, p.reja ?? 0x3a3937, !!forja)
    }
  }
  for (const [s, w, y, c, vuelo = .9] of p.toldos || []) if (!detalle) {
    const a = X(s) - w / 2, b = a + w
    g.quad([a, y, .05], [a, y - .4, vuelo], [b, y - .4, vuelo], [b, y, .05], TELA | c)
    g.quad([a, y - .39, vuelo], [a, y - .58, vuelo], [b, y - .58, vuelo], [b, y - .39, vuelo], TELA | tinte(c, .9))
  }
  // Rótulos: [texto, s, y, ancho, alto, fondo, tinta, resalte].
  for (const [t, s, y, a, h, fondo, tinta, sale = .06] of p.rot || []) {
    const q = sale + (y > base ? d : 0)
    if (!detalle) { if (fondo != null) sale > .05 ? box(X(s), y, q / 2 + (y > base ? d / 2 : 0), a, h, sale, CARTEL | fondo) : panel(X(s), y, q, a, h, CARTEL | fondo) }
    else if (t) String(t).split('|').forEach((r, i, l) => label(r, X(s), y + (l.length / 2 - i - .5) * h / l.length, q + .012, a * .92, h / l.length * (l.length > 1 ? .66 : .6), tinta))
  }
  if (p.cub) {
    const [tipo, sube = 1, color, vuelo = .35] = p.cub
    if (tipo === 'hastial') hastial(g, detalle, sube, color ?? 0x9a8a80, vuelo, d)
    else if (tipo === 'agua') agua(g, detalle, sube, color ?? 0x9a8a80, vuelo)
    else if (tipo !== 'plana') {
      // Las cubiertas bajas se ven desde la calle con toda su caída.
      const t = { tipo, sube: H < 5.4 && sube >= .5 ? Math.max(sube, Math.min(1.75, (p.fondo ?? 7) * .21)) : sube, vuelo: vuelo + d, color: tipo === 'teja' ? color : calamina(color), fondo: p.fondo, hastial: p.color }
      if (detalle && tipo !== 'teja') chapa(g, t)
      else tejado(g, detalle, t)
    }
  }
  remate(g, detalle)
  // Casa retirada tras la tapia.
  for (const q of [p.casa ?? []].flat()) {
    const a = q.s ? X(q.s[0]) : 0, b = q.s ? X(q.s[1]) : W, e = g.plano(a, -q.d, b, -q.d), hondo = q.hondo ?? 7
    if (q.marco) {
      // Obra abierta: losa, pilares y vigas, con el cielo detrás.
      const m = b - a, n = Math.max(1, Math.round(m / 3.8)), { h, base: y = 3 } = q
      if (!detalle) {
        if (y > .5) e.box(m / 2, y, -hondo / 2, m, .24, hondo, 0xb4aea3)
        for (const z of [-.15, -hondo + .15]) {
          for (let i = 0; i <= n; i++) e.box(Math.min(m - .12, Math.max(.12, i * m / n)), (i % 2 ? h : h - .3) / 2, z, .2, i % 2 ? h : h - .3, .2, q.marco)
          e.box(m / 2, h - .35, z, m, .22, .16, q.marco)
        }
        for (let i = 0; i <= n; i++) e.box(Math.min(m - .12, Math.max(.12, i * m / n)), h - .18, -hondo / 2, .14, .16, hondo + .5, q.marco)
      }
      continue
    }
    if (!detalle) {
      volumenPropio(e, q.h, hondo, q.lat && q.lat !== LAD ? q.lat : hormigonado)
      const c = q.lat ?? (q.h > 4.4 ? LAD : q.color), m = materia({}, c, q.h, g.w.seed)
      if (!isPhone()) for (const s of [false, true]) medianera(e, s, 0, { dz: hondo, h: q.h, c, mat: m })
    }
    casaEs({ ...e, H: q.h, w: { ...e.w, width: b - a }, p: { color: hormigonado, fondo: hondo, ...q, o: q.s ?? p.o, casa: null, suelta: 1 } }, detalle)
  }
}

// Fachada en piñón: la cubierta cae a los lados.
function hastial(g, detalle, sube, c, vuelo, d) {
  if (detalle) return chapaHastial(g, sube, c, vuelo, d)
  const { W, H, p, quad } = g, z = p.fondo ?? Math.min(7.5, W * .8), y = H + sube, m = W / 2
  for (const [e, col] of [[d + .01, p.ca ?? p.f], [-z, p.color]]) quad([0, H - .02, e], [W, H - .02, e], [m, y, e], [m, y, e], col)
  for (const s of lados) {
    const a = m + s * (m + vuelo * .6), k = sube / m * vuelo * .6
    quad([m, y + .06, d + vuelo], [a, H - k, d + vuelo], [a, H - k, -z - .1], [m, y + .06, -z - .1], s > 0 ? c : tinte(c, .9))
    quad([m, y + .06, d + vuelo], [m, y - .1, d + vuelo], [a, H - k - .16, d + vuelo], [a, H - k, d + vuelo], p.mold ?? tinte(c, .7))
  }
}
// Una sola agua hacia el patio o hacia la calle (sube negativo).
function agua(g, detalle, sube, c, vuelo) {
  if (detalle) return chapaAgua(g, sube, c, vuelo)
  const { W, H, p, quad } = g, z = p.fondo ?? Math.min(7.5, W * .8), y0 = H + .04, y1 = H + sube
  quad([-.05, y1, -z - .1], [W + .05, y1, -z - .1], [W + .05, y0, vuelo], [-.05, y0, vuelo], c)
  quad([-.05, y0 - .1, vuelo], [W + .05, y0 - .1, vuelo], [W + .05, y0, vuelo], [-.05, y0, vuelo], tinte(c, .7))
  for (const a of [0, W]) quad([a, H - .02, 0], [a, H - .02, -z], [a, y1, -z], [a, y0, 0], p.color)
}
