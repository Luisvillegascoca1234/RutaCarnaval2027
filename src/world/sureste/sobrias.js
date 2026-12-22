// Fachadas de las cuadras sin fotografía a pie de calle. El lote, la cubierta y
// el número de plantas están medidos en el satélite; el reparto de vanos es una
// conjetura con los tipos que se ven en las cuadras vecinas, y no lleva rótulos.
import { c, tapia } from './notacion'

const hex = (k) => k.toString(16).padStart(6, '0')
const tono = (k, f) => hex([16, 8, 0].reduce((a, d) => a | Math.min(255, Math.max(0, Math.round((k >> d & 255) * f))) << d, 0))
const azar = (a) => () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const n = (v) => +v.toFixed(2)
const metales = ['8d9294', '6b4a38', '7a3430', '4f6a7a', '4a5a4a', '7d7468'], maderas = ['5b4032', '6b4a38', '7a3430', '4b4038', '3f5a50']

// Planta baja: puertas, rejas, portones o tiendas hasta llenar el ancho.
const oficio = { casa: 'PRGRDRPR', tienda: 'CTPCTC', mixta: 'GPCTRC', nave: 'GRGR' }
const anchos = { P: 1, D: 1.35, R: 1.4, G: 2.9, C: 2.4, T: 2.6 }
function bajos(s0, s1, r, modo, alto) {
  const o = [], serie = oficio[modo]
  let s = s0 + .35 + r() * .3, i = Math.floor(r() * serie.length)
  for (let k = 0; k < 14; k++, i++) {
    let t = serie[i % serie.length], w = anchos[t]
    if (s + w > s1 - .3) { if (s + 1.05 > s1 - .3 || o.some((q) => q[0] === 'P')) break; t = 'P'; w = 1 }
    const m = n(s + w / 2), h = n(Math.min(alto - .75, t === 'G' ? 2.75 : t === 'C' || t === 'T' ? 2.55 : 2.25))
    if (t === 'R') o.push(`R${m},${w},${n(1.1 + r() * .3)},1.05`)
    else if (t === 'T') o.push(`T${m},${w},${h}!${'araftb'[Math.floor(r() * 6)]}`)
    else if (t === 'C' || t === 'G') o.push(`${t}${m},${w},${h}:${metales[Math.floor(r() * 6)]}${t === 'G' && r() < .5 ? '!' + 'di'[Math.floor(r() * 2)] : ''}`)
    else o.push(`${t}${m},${w},${h}:${maderas[Math.floor(r() * 5)]}${r() < .3 ? '!m' : ''}`)
    s += w + .55 + r() * .9
  }
  return o
}
// Plantas altas: un mismo reparto de ventanas repetido en vertical.
function altos(s0, s1, r, plantas, y, paso, ancha) {
  if (!plantas) return []
  const W = s1 - s0, q = r(), F = ancha || q < .3, m = Math.max(1, Math.round(W / (F ? 3.7 : 2.7))), b = W / m
  const w = n(F ? Math.min(3, b - .7) : Math.min(1.9, Math.max(.8, b * (.44 + r() * .12)))), h = n(1.3 + r() * .25), y0 = n(y + .95)
  const op = ancha ? '!v' : q < .45 ? '!s' : q < .7 ? '!as' : q < .85 ? '!v' : '', c0 = ['', ':6a5444', ':ddd9d0', ':4a4038', ':7a4a36'][Math.floor(r() * 5)]
  return [`${F ? 'F' : 'V'}${n(s0 + b / 2)},${w},${h},${y0}${c0}*${m}+${n(b)}^${plantas}+${paso}${op}`]
}
const altura = (p, h1, h) => n(h1 + (p - 1) * h + (p > 1 ? .35 : .25))

function casa(s0, s1, tipo, p, color, techo, semilla) {
  const r = azar(semilla), W = s1 - s0, bajo = p === 1, h1 = bajo ? 3.5 + r() * .9 : 3.15, h = 2.85, k = color, v = []
  const H = altura(p, h1, h), osc = tono(k, .8), cla = tono(k, 1.12), opciones = { r: techo || 'l' }
  const cornisa = (c = osc, d = .25) => v.push(`=${s0},${s1},${n(H - .25)},${H},${d}:${c}`)
  const zocalo = (c = tono(k, .72), a = .65) => v.push(`#${s0},${s1},.1,${a}:${c}${r() < .4 ? '!p' : ''}`)
  if (tipo === 't') {
    const a = n(p === 1 ? 2.5 + r() * .5 : 3.3), g = n(s0 + W * (.3 + r() * .4))
    v.push(`=${s0},${s1},${n(a - .12)},${n(a + .05)},.1:${osc}`, `#${s0},${s1},.1,.5:${tono(k, .8)}!p`)
    if (r() < .75) v.push(`#${n(s0 + .3)},${n(s1 - .3)},.5,${n(a - .3)}:${tono(k, .92)}!d`)
    if (W > 5) v.push(`G${g},${n(Math.min(3.4, W * .5))},${n(a - .35)}:${metales[Math.floor(r() * 6)]}`)
    else if (W > 2) v.push(`P${n((s0 + s1) / 2)},1,2.1:${maderas[Math.floor(r() * 5)]}`)
    return tapia(s0, s1, a, k, v.join(' '))
  }
  if (tipo === 'a') { // adobe a la vista
    cornisa(osc, .35); zocalo('8d8272', .6); v.push(`#${s0},${s1},.6,${n(H - .3)}:${r() < .5 ? cla : tono(k, .9)}!d`, ...bajos(s0, s1, r, 'casa', h1))
  } else if (tipo === 'b' || tipo === 'p') { // casa baja revocada, o de tiendas
    cornisa(); zocalo(); v.push(...bajos(s0, s1, r, tipo === 'p' ? 'tienda' : r() < .6 ? 'casa' : 'mixta', h1))
    if (r() < .35) v.push(`=${s0},${s1},${n(H - .75)},${n(H - .62)},.08:${cla}`)
    if (tipo === 'p') v.push(`~${n(s0 + .3)},${n(s0 + W * .55)},2.95,.8:${['4f7ea8', 'b8433f', '3f8f5a', 'd98a45', 'e4e2da'][Math.floor(r() * 5)]}${r() < .5 ? '!r' : ''}`)
  } else if (tipo === 'n') { // nave o galpón
    cornisa(osc, .3); zocalo(undefined, .9); v.push(...bajos(s0, s1, r, 'nave', 4.2)); const m = Math.max(1, Math.round(W / 4.5))
    v.push(`F${n(s0 + W / m / 2)},${n(Math.min(3.4, W / m - .9))},.9,${n(H - 1.5)}:4b4f55*${m}+${n(W / m)}!o`)
  } else {
    const obra = tipo === 'o' || tipo === 'h'
    opciones.lad = 1; if (obra) opciones.r = techo || 'l'
    v.push(...bajos(s0, s1, r, r() < (W > 9 ? .7 : .5) ? 'mixta' : 'tienda', h1))
    if (obra) {
      const m = Math.max(2, Math.round(W / 3.6)), cal = r() < .6
      v.unshift(`L${s0},${s1},${cal ? h1 : .1},${H},${cal ? p - 1 : p},${m}`); if (cal) v.push(`#${s0},${s1},.1,.7:9a958a`)
      if (tipo === 'o') v.push(...altos(s0, s1, r, p - 1, h1, h), `=${s0},${s1},${n(h1 - .1)},${n(h1 + .12)},.3:a9a298`)
      else v.push(`#${n(s0 + .5)},${n(s0 + W / m - .4)},${n(h1 + .3)},${n(h1 + 2.3)}:352e2a*${m}+${n(W / m)}^${p - 1}+${h}`, `=${s0},${s1},${n(h1 - .1)},${n(h1 + .12)},.6:a9a298^${p - 1}+${h}`)
      v.push(`X${s0},${s1},${H},${Math.min(5, m)}`)
    } else if (tipo === 'm') { // miradores volados
      const m = Math.max(1, Math.round(W / 5)), b = W / m, y1 = n(H - .15)
      for (let i = 0; i < m; i++) v.push(`U${n(s0 + i * b + .35)},${n(s0 + (i + 1) * b - .35)},${n(h1 + .1)},${y1},.6:${hex(k)}`)
      v.push(`F${n(s0 + b / 2)},${n(b - 1.5)},1.5,${n(h1 + .9)}:${['4a4a50', '6a5444', 'ddd9d0'][Math.floor(r() * 3)]}*${m}+${n(b)}^${p - 1}+${h}!v`, `=${s0},${s1},${n(h1 - .15)},${n(h1 + .15)},.65:${osc}`, `=${s0},${s1},${n(H - .2)},${H},.65:${osc}`)
      if (r() < .6) v.push(`#${n(s0 + .5)},${n(s1 - .5)},${n(h1 + .3)},${n(h1 + .75)}:${osc}^${p - 1}+${h}`)
    } else if (tipo === 'e') { // edificio de fajas y paños de vidrio
      const a = r() < .5 ? s0 + W * .3 : s1 - W * .3, w = Math.min(2.6, W * .28)
      v.push(...altos(s0, n(a - w / 2 - .1), r, p - 1, h1, h, 1), ...altos(n(a + w / 2 + .1), s1, r, p - 1, h1, h, 1), `E${n(a)},${n(w)},${n(H - h1 - .8)},${n(h1 + .3)}:${['5f8fb0', '4f8f7a', '55646e'][Math.floor(r() * 3)]}`, `=${s0},${s1},${n(h1 - .1)},${n(h1 + .2)},.35:${osc}`)
      if (p > 2) v.push(`=${s0},${n(a - w / 2 - .15)},${n(h1 + h - .1)},${n(h1 + h + .1)},.12:${osc}^${p - 2}+${h}`)
      cornisa(osc, .3)
    } else if (tipo === 'q') { // arquería
      const m = Math.round(W / 3), b = W / m
      for (let j = 1; j < p; j++) v.push(`A${n(s0 + b / 2)},${n(b * .55)},1.2,${n(h1 + (j - 1) * h + .7)}*${m}+${n(b)}`)
      v.push(`=${s0},${s1},${n(h1 - .1)},${n(h1 + .15)},.25:${cla}`); cornisa(cla, .3)
    } else { // vivienda revocada
      v.push(...altos(s0, s1, r, p - 1, h1, h), `=${s0},${s1},${n(h1 - .1)},${n(h1 + .12)},.2:${r() < .5 ? cla : osc}`)
      cornisa(r() < .5 ? cla : osc); zocalo()
      if (r() < .25) v.push(`#${s0},${s1},.1,${n(h1 - .1)}:${tono(k, .84)}!${r() < .5 ? 'c' : 'h'}`)
      if (r() < .3 && p === 2) v.push(`|${n(s0 + .2)},${n(s1 - .2)},${H},.8,-.1:${osc}`)
    }
  }
  // Los paños de fondo van primero para no tapar los vanos.
  v.sort((a, b) => ('#LU'.includes(b[0])) - ('#LU'.includes(a[0])))
  if (!bajo && !obraVista(tipo) && r() < .2) v.push(`Q${n(s0 + W * .7)},.5,1.1`)
  return c(s0, s1, n(H), k, v.join(' '), opciones)
}
const obraVista = (t) => t === 'o' || t === 'h'

// Cada predio: 's1 tipo+plantas color [cubierta]', de izquierda a derecha
// mirando desde la calle; s0 es el final del anterior.
//   b casa baja · p de tiendas · a adobe · v vivienda · m miradores · e edificio
//   o ladrillo visto · h esqueleto de obra · q arquería · n nave · t tapia
export function fila(s, texto) {
  return texto.trim().split(/\s*\n\s*/).map((l, i) => {
    const [fin, t, color, techo] = l.split(/\s+/), s0 = s, k = parseInt(color, 16)
    s = +fin
    return casa(s0, s, t[0], +(t.slice(1) || 1), k, techo, Math.round(s0 * 977 + s * 131 + k + i))
  })
}
