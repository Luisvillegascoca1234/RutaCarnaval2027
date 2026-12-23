import { streetSides } from './casasMontes'
import { bankDetails, bankPaint } from './mercantil'
import { cathedralPaint, cathedral, linderosMatriz, opticalStore } from './matriz'
import { bisaPaint, bisaDetails, largoBisa } from './bisa'
import { hotelPaint, hotelDetails } from './mierHotel'
import { pharmacyPaint, pharmacyDetails } from './mierBotica'
import * as T from 'three'
import { HIERRO, MOLDURA, PIEDRA, TABLA, Tinta } from './materia'
import { isCoarse, isPhone, lazyCanvasTexture } from './gpuMemory'
import { random } from './path'

// Elevaciones propias. El origen de cada alzado es la esquina inferior izquierda.
// Los cristales y los anuncios se proyectan sobre planos independientes en 3D.
const sheets = {
  fortaleza: [3696, 455, 396, 150, 4, 1.27],
  zona: [2564, 1803, 224, 240, 1, 1],
  calleMier: [3330, 1604, 164, 91, 1, 0.55],
  calleMontes: [3330, 1699, 164, 91, 1, 0.55],
  flecha: [3330, 1796, 164, 91, 1, 0.55],
  afiche: [3330, 1892, 164, 153, 1, 1],
  optica: [3794, 904, 298, 181, 3.05, 1.52],
  galeria: [0, 0, 2048, 900, 20, 8.67],
  farmacia: [2048, 0, 1240, 900, 12, 8.26],
  huari: [3288, 0, 600, 240, 3, 1.2],
  botica: [3288, 240, 600, 210, 3, 1.05],
  placa: [3288, 450, 400, 160, 1, 0.4],
  torre: [0, 900, 768, 276, 21, 7.56],
  sideHotel: [0, 1184, 768, 856, 22, 25.34],
  upperHotel: [3795, 1376, 298, 658, 9.8, 25.34],
  fassil: [1960, 1810, 600, 117, 4.5, 1],
  hotelSign: [1960, 1934, 600, 112, 4.5, 1],
  cola: [3800, 1090, 260, 244, 2, 0.71],
  bisa: [768, 900, 884, 576, largoBisa, 9.98],
  bisaLateral: [1656, 900, 288, 716, 4, 9.98],
  bisaRotulo: [768, 1481, 350, 137, 1.9, 0.9],
  envio: [1124, 1481, 350, 137, 2, 0.8],
  bisaVidrio: [1481, 1481, 171, 137, 1.53, 2.32],
  bancoBalcon: [1948, 900, 422, 900, 3.85, 12.9],
  bancoCartela: [2376, 900, 422, 900, 3.85, 12.9],
  vidrio: [2798, 900, 350, 700, 1, 2],
  persiana: [3148, 900, 350, 700, 1, 2],
  local: [768, 1620, 810, 428, 12.5, 10.35],
  chaflan: [3498, 900, 290, 1030, 4.224, 12.9],
  bancoAtm: [3500, 1936, 286, 108, 1.72, 0.46],
  retorno: [1578, 1620, 366, 421, 12.5, 8.67],
  estante: [2930, 1610, 396, 428, 1.76, 2.11],
  letrero: [2802, 1605, 110, 438, 0.314, 1.91],
  venta: [3288, 610, 700, 280, 3, 1.2],
}
const bays = [1.6, 4.55, 7.69, 11.41, 16.91]
// En el teléfono el atlas va a un cuarto, pero no todo por igual: cada pieza
// lleva la escala que pide la distancia a la que se mira, en filas de 1024.
const movil = {
  galeria: 0.28, farmacia: 0.3, sideHotel: 0.3, upperHotel: 0.3, torre: 0.3, bisa: 0.4,
  bisaLateral: 0.3, local: 0.3, chaflan: 0.3, retorno: 0.45, vidrio: 0.2, persiana: 0.2,
  bisaVidrio: 0.35, letrero: 0.3, afiche: 0.4, zona: 0.3, calleMier: 0.5, calleMontes: 0.5,
  flecha: 0.5, optica: 0.7, huari: 0.35, botica: 0.35, fassil: 0.5, hotelSign: 0.5, cola: 0.5,
  bisaRotulo: 0.4, envio: 0.4, bancoAtm: 0.5, fortaleza: 0.6,
}
let plano = null
function trazado() {
  if (plano) return plano
  const k = isPhone() ? 0.25 : isCoarse() ? 0.5 : 1
  plano = { W: 4096 * k, H: 2048 * k, borde: 1.5 * k, sitio: {} }
  if (!isPhone()) {
    for (const [id, m] of Object.entries(sheets)) plano.sitio[id] = m.slice(0, 4).map((v) => v * k)
    return plano
  }
  const piezas = Object.entries(sheets)
    .map(([id, m]) => [id, Math.round(m[2] * (movil[id] ?? k)), Math.round(m[3] * (movil[id] ?? k))])
    .sort((a, b) => b[2] - a[2])
  // Primer hueco donde quepa, fila a fila; lo bajo rellena encima de lo alto.
  const filas = []
  let alto = 0
  for (const [id, w, h] of piezas) {
    let sitio = null
    for (const f of filas) {
      const c = f.columnas.find((q) => q.w >= w && q.y + h <= f.y + f.h)
      if (c) {
        sitio = [c.x, c.y]
        c.y += h + 2
        break
      }
      if (f.x + w <= plano.W) {
        sitio = [f.x, f.y]
        f.columnas.push({ x: f.x, y: f.y + h + 2, w })
        f.x += w + 2
        break
      }
    }
    if (!sitio) {
      sitio = [0, alto]
      filas.push({ y: alto, h, x: w + 2, columnas: [{ x: 0, y: alto + h + 2, w }] })
      alto += h + 2
    }
    plano.sitio[id] = [...sitio, w, h]
  }
  plano.H = Math.ceil(alto / 4) * 4
  plano.borde = 0.75
  return plano
}
export function createMierAtlas() {
  return lazyCanvasTexture(
    () => {
      const canvas = document.createElement('canvas'),
        { W, H, sitio } = trazado()
      canvas.width = W
      canvas.height = H
      // Pintado con la gráfica a este tamaño, el atlas cuelga algunos controladores Intel
      // y se pierde el contexto WebGL: en el teléfono se pinta por software.
      const c = canvas.getContext('2d', { willReadFrequently: isPhone() }),
        r = random(766)
  const rect = (x, y, w, h, fill) => {
    c.fillStyle = fill
    c.fillRect(x, y, w, h)
  }
  const grad = (x, y, w, h, colors, vertical = true) => {
    const g = c.createLinearGradient(x, y, x + (vertical ? 0 : w), y + (vertical ? h : 0))
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    rect(x, y, w, h, g)
  }
  const text = (str, x, y, size, color, max, font = 'bold 100px Georgia') => {
    c.save()
    c.translate(x, y)
    c.scale(size / 100, -size / 100)
    c.textAlign = 'center'
    c.font = font
    c.fillStyle = color
    c.fillText(str, 0, 0, (max * 100) / size)
    c.restore()
  }
  function arch(x, y, w, h, color) {
    c.fillStyle = color
    c.beginPath()
    c.rect(x - w / 2, y, w, h)
    c.arc(x, y + h, w / 2, 0, Math.PI)
    c.fill()
  }
  const clear = '#25151000',
    shade = '#23120f99',
    cream = '#ffefd1'
  const relief = (x, y, w, h) => {
    grad(x - 0.12, y - 0.12, w + 0.24, 0.27, [clear, shade, clear])
    grad(x - 0.15, y, 0.3, h, [clear, shade, clear], false)
    grad(x + w - 0.15, y, 0.3, h, [clear, shade, clear], false)
    grad(x - 0.13, y + h - 0.16, w + 0.26, 0.32, [clear, shade, clear])
  }
  function weather(w, h) {
    for (let i = 0; i < 1450; i++) {
      const x = r() * w,
        y = r() ** 2 * h,
        s = (0.09 + r() * 0.47) * (1 - (0.66 * y) / h)
      if (y > 4.15 && (x < 13.3 || r() < 0.44)) continue
      const col = ['#d5cdc185', '#afa4908a', '#99897b61', '#eee1d2a0', '#878077a8'][i % 5]
      for (let j = 0; j < 29; j++) {
        const a = x + (r() + r() - 1) * s,
          b = y + (r() + r() - 1) * s * 0.69
        const radius = 0.012 + r() * s * (y > 3.5 ? 0.168 : 0.238)
        c.beginPath()
        for (let k = 0; k < 11; k++) {
          const theta = (k * 6.283185) / 11,
            extent = radius * (0.49 + r() * 0.7)
          c.lineTo(a + Math.cos(theta) * extent * 1.24, b + Math.sin(theta) * extent * 0.71)
        }
        c.closePath()
        c.fillStyle =
          y < 3 && x > 12
            ? ['#c6c6c29f', '#95918e96', '#ece5dfbd', '#b1a69991', '#89827d69'][i % 5]
            : col
        c.fill()
        if (j % 7 === 0) {
          c.lineWidth = 0.0035
          c.strokeStyle = '#68533f53'
          c.stroke()
        }
      }
    }
    for (let i = 0; i < 8200; i++)
      rect(r() * w, r() * h, 0.007 + r() * 0.055, r() * 0.032, i % 2 ? '#fffddd50' : '#2a140f35')
    for (let i = 0; i < 130; i++)
      rect(r() * w, h - 0.65, 0.011 + r() * 0.05, -(r() ** 3) * 4, '#63372515')
    const lime = random(122)
    for (const [x, y, rx, ry] of [
      [15.83, 4.65, 0.47, 0.93],
      [17.94, 4.95, 0.26, 0.77],
      [18.86, 2.77, 0.69, 1.48],
      [15.31, 1.436, 0.562, 1.14],
      [12.407, 0.866, 0.189, 0.648],
      [19.426, 0.669, 0.51, 0.921],
      [17.924, 6.63, 0.341, 0.349],
    ]) {
      for (let k = 0; k < 200; k++) {
        const a = lime() * 6.2832,
          r = lime()
        let u = x + r * Math.sin(a) * rx,
          v = y + r * Math.cos(a) * ry
        c.beginPath()
        for (let l = 0; l < 9; l++) {
          u += (lime() - 0.492) * 0.092
          v += (lime() - 0.494) * 0.105
          c.lineTo(u, v)
        }
        c.lineWidth = 0.012
        c.strokeStyle = '#73563e54'
        c.stroke()
        c.fillStyle = ['#d3cebc83', '#7667576d', '#f5f1e38e', '#aa987b85'][k % 4]
        c.fill()
      }
    }
    // The paint has broken off along the lower masonry courses. The
    // recessed mortar joints continue through the exposed plaster.
    const grit = random(761)
    for (let y = 0.38; y < 3.62; y += 0.42) {
      for (let x = 12.1; x < 20; x += 0.012) {
        const d = 0.009 + grit() * 0.019
        if (grit() < 0.84) {
          rect(x, y - 0.017, 0.016, d, '#55382c6d')
          rect(x, y + d - 0.013, 0.014, 0.015 + grit() * 0.03, '#f8f1e19b')
        }
        if (grit() < 0.042) rect(x, y - 0.003, 0.009, 0.05 + grit() ** 3 * 0.29, '#49382c4d')
      }
    }
    for (let k = 0; k < 27; k++) {
      let x = grit() * w,
        y = k % 3 === 0 ? 8.37 : 3.39
      c.beginPath()
      c.moveTo(x, y)
      for (let j = 0; j < 18; j++) {
        x += 0.1 * (grit() - 0.48)
        y -= 0.09 * grit()
        c.lineTo(x, y)
      }
      c.strokeStyle = '#5e483433'
      c.lineWidth = 0.009
      c.stroke()
    }
  }
  const glass = (x, y, w, h) => {
    grad(x, y, w, h, ['#545457', '#938d80', '#55504b', '#31282c', '#20222b'])
    for (let k = 0; k < 40; k++)
      rect(x + (k * w) / 40, y, w / 40, 0.9 + r() * 0.03, 'rgba(207,203,188,' + r() * 0.4 + ')')
    c.save()
    c.beginPath()
    c.rect(x, y, w, h)
    c.clip()
    c.globalAlpha = 0.72
    for (let i = -1; i <= 3; i++) {
      const a = x + i * 0.7
      rect(a, y + 0.98, 0.65, 0.15, cream)
      arch(a + 0.34, y + 1.13, 0.7, 0.19, cream)
      arch(a + 0.34, y + 1.13, 0.56, 0.19, '#3d3a3c')
      rect(a + 0.31, y + 1.09, 0.06, 0.52, cream)
      rect(a, y + 1.66, 0.73, 0.047, cream)
    }
    c.restore()
    rect(x, y, w, h, '#1f252e3b')
    grad(x, y, w, h, ['#21191600', '#0b11182a', '#181211d0'])
  }
  for (const [id, [, , , , w, h]] of Object.entries(sheets)) {
    const [left, top, width, height] = sitio[id]
    c.save()
    c.translate(left, top + height)
    c.scale(width / w, -height / h)
    c.beginPath()
    c.rect(0, 0, w, h)
    c.clip()
    if (id === 'galeria' || id === 'farmacia') {
      const main = id === 'galeria'
      grad(
        0,
        0,
        w,
        h,
        main
          ? ['#857358', '#c99757', '#dfa346', '#e5a54e', '#e2a44c', '#cc984e']
          : ['#926b42', '#d78f41', '#c98738', '#aa672e'],
      )
      for (let y = 0.38; y < h; y += 0.42) {
        rect(0, y, w, 0.016, '#70411d55')
        rect(0, y - 0.015, w, 0.016, '#fffde363')
        if (y < 3.45)
          for (let a = 0; a < w; a += 1.35)
            rect(a + ((y / 0.42) % 2 < 1 ? 0.32 : 0.92), y, 0.012, 0.42, '#6936263d')
      }
      if (main) weather(w, h)
      grad(0, 0, w, 0.57, ['#534f4b', '#827f76', '#918978'])
      for (let a = 0.3; a < w; a += 0.8 + r() * 0.35) {
        rect(a, 0, 0.014, 0.56, '#302726ad')
        rect(a + 0.014, 0, 0.016, 0.545, '#fff8de58')
      }
      grad(0, 0, w, 0.98, ['#16142099', clear])
      grad(0, h - 1.01, w, 0.8, [clear, shade])
      grad(0, 2.6, main ? 13.1 : w, main ? 1.46 : 0.99, [clear, '#281816ad'])
      if (main) {
        // Encuentros del revoque con las jambas y los conductores.
        grad(15.681, 3.761, 2.387, 0.441, [clear, '#271d1388'])
        grad(16.002, 3.952, 2.121, 0.183, [clear, '#120d0ad1'])
        grad(12.19, 2.832, 1.221, 1.176, [clear, '#2a16106f'])
        grad(19.391, 0.095, 0.562, 7.991, [clear, '#48321d95'], false)
        grad(16.203, 3.407, 3.695, 0.281, [clear, '#54351851', clear])
        grad(13.1, 3.75, 0.64, 4.21, ['#3a201069', clear], false)
        grad(15.91, 3.77, 2.2, 0.52, [clear, '#37211c86'])
        for (const [i, x] of bays.entries()) {
          const door = i === 1 || i === 3,
            b = door ? 0.13 : 0.84,
            ww = door ? 1.33 : i === 4 ? 2.28 : 1.87
          relief(x - ww / 2, b, ww, 3.05 - b)
          rect(x - ww / 2, b, ww, 3.05 - b, '#48342d')
          if (!door) {
            glass(x - ww / 2 + 0.085, 0.91, ww - 0.17, 1.79)
            for (let j = 0; j < 23; j++)
              rect(
                x - ww / 2 + 0.094 + (j * (ww - 0.19)) / 23,
                2.73,
                (ww - 0.19) / 42,
                0.26,
                '#6a5041',
              )
          } else {
            grad(x - 0.57, b, 1.14, 2.5, ['#302927', '#0b090b', '#1e1713', '#1a1110', '#2f221f'])
            for (let j = 0; j < 7; j++) rect(x - 0.57, 2.6 + j * 0.055, 1.14, 0.029, '#302524')
            rect(x - 0.53, 0.25, 0.11, 2.36, '#352724')
          }
        }
        rect(9.73, 1.81, 0.65, 1.44, '#743421')
        grad(9.76, 1.86, 0.58, 1.35, ['#ecc775', '#bc3934', '#8a1916', '#261913'])
        text('HUARI', 10.05, 3, 0.117, cream, 0.51)
        relief(16.02, 4.22, 1.72, 2.77)
        rect(16.02, 4.22, 1.72, 2.77, '#542d28')
        for (const x of [16.49, 17.27]) {
          arch(x, 5.06, 0.712, 1.39, '#24202a')
          arch(x, 5.09, 0.632, 1.3, '#2d4a5e')
          for (let i = 0; i < 3; i++) rect(x - 0.305 + i * 0.218, 4.24, 0.184, 0.73, '#70433c')
        }
      } else {
        for (const x of [1.88, 4.44, 6.87, 8.83, 10.59]) {
          const door = x !== 4.44
          relief(x - 0.76, 0.16, 1.52, 2.45)
          rect(x - 0.76, door ? 0.12 : 1.05, 1.52, door ? 2.55 : 1.56, '#49281f')
          if (x === 1.88 || x === 4.44) {
            rect(x - 0.7, 0.87, 1.4, 1.77, '#282226')
            for (let j = 0; j < 6; j++) {
              const y = 1.18 + j * 0.245
              for (let k = 0; k < 12; k++)
                rect(
                  x - 0.68 + k * 0.112,
                  y,
                  0.092,
                  0.11 + r() * 0.114,
                  ['#f4edda', '#ad4345', '#57afb4', '#9fbc88', '#ece2bb', '#6989d6'][
                    Math.floor(r() * 6)
                  ],
                )
              rect(x - 0.7, y - 0.024, 1.4, 0.033, '#c3bdb3')
            }
            rect(x - 0.7, 0.87, 1.4, 1.77, '#25222679')
            if (x === 4.44) rect(x - 0.7, 1.63, 1.4, 0.73, '#b5d7fa44')
          } else
            for (let j = 0; j < 10; j++) rect(x - 0.68 + j * 0.136, 0.24, 0.107, 2.31, '#5f3427')
        }
        arch(10.6, 0, 1.64, 2.05, '#231718')
      }
    } else if (id === 'vidrio' || id === 'persiana') {
      grad(0, 0, 1, 2, ['#413f38', '#776d5b', '#645e50', '#393c40', '#1e2634'])
      if (id === 'vidrio') {
        arch(0.5, 0.044, 0.715, 1.04, '#201822a3')
        arch(0.5, 0.18, 0.626, 0.95, '#3528319e')
        rect(0.488, 0, 0.034, 1.5, '#262126a1')
      }
      for (let i = 0; i < 75; i++) {
        const u = r(),
          y = r() * 0.79
        rect(
          u,
          y,
          0.007 + r() * 0.049,
          0.01 + r() * 0.12,
          ['#6a584e43', '#423c2e71', '#b09a6737'][i % 3],
        )
      }
      grad(0, 0, 1, 2, ['#19263263', '#67616116', '#13141455', '#12131dd9'])
      grad(0, 0, 1, 2, [shade, clear, '#fdf3cd23', clear, shade], false)
      if (id === 'persiana')
        for (let i = 0; i < 15; i++)
          rect(i / 15, 0, 1 / 15, 2, 'rgba(205,189,150,' + (0.2 + r() * 0.32) + ')')
    } else if (id === 'huari') {
      rect(0, 0, w, h, '#1a2227')
      text('HUARI', 1.98, 0.66, 0.49, '#bd3447', 1.85, '900 100px Arial')
      text('Pureza de origen', 1.98, 0.35, 0.222, '#e7d6aa', 1.9, 'italic bold 100px Georgia')
      text('CONFITERÍA CENTER', 1.5, 0.058, 0.231, cream, 2.8, 'bold 100px Arial')
      c.save()
      c.translate(0.54, 0.75)
      c.rotate(0.78)
      c.strokeStyle = '#e2d6b7'
      c.lineWidth = 0.048
      c.beginPath()
      for (let i = 0; i < 15; i++)
        c.lineTo(
          ((i + 1) % 4 < 2 ? -1 : 1) * (0.32 - Math.floor(i / 2) * 0.045),
          ((i + 2) % 4 < 2 ? -1 : 1) * (0.32 - Math.floor((i + 1) / 2) * 0.045),
        )
      c.stroke()
      c.restore()
    } else if (['botica', 'venta', 'estante', 'letrero'].includes(id)) {
      pharmacyPaint(id, { c, w, h, rect, grad, text })
    } else if (id === 'placa') {
      rect(0, 0, w, h, '#df961d')
      rect(0.04, 0.05, 0.26, 0.3, '#19181c')
      text('766', 0.17, 0.15, 0.107, cream, 0.24)
      text('ADOLFO MIER', 0.64, 0.21, 0.11, '#241914', 0.61)
      text('O R U R O', 0.64, 0.09, 0.082, '#39281a', 0.55)
    } else if (
      ['torre', 'local', 'sideHotel', 'upperHotel', 'fassil', 'hotelSign', 'cola'].includes(id)
    ) {
      hotelPaint(id, { c, w, h, rect, text, grad, r })
    } else if (id === 'fortaleza' || id === 'optica') {
      cathedralPaint(id, { w, h, rect, text, c })
    } else if (id.startsWith('bisa') || id === 'envio') {
      bisaPaint(id, { c, w, h, rect, arch, text, grad, r })
    } else if (id === 'zona') {
      rect(0, 0, 1, 1, '#cba67a')
      for (const [r, col] of [
        [0.492, '#273237'],
        [0.471, '#c3c6be'],
        [0.455, '#135186'],
        [0.395, '#1d3960'],
      ]) {
        c.beginPath()
        c.arc(0.5, 0.5, r, 0, Math.PI * 2)
        c.fillStyle = col
        c.fill()
      }
      text('COTEOR', 0.5, 0.702, 0.109, '#dce2e0', 0.511, 'bold 100px Arial')
      text('Zona', 0.5, 0.403, 0.206, '#f5eee2', 0.67, 'italic bold 100px Arial')
      text('Trece', 0.5, 0.224, 0.194, '#f4eee1', 0.661, 'italic bold 100px Arial')
    } else if (id === 'calleMier' || id === 'calleMontes' || id === 'flecha') {
      rect(0, 0, w, h, '#174364')
      rect(0, 0.342, w, 0.208, '#dee5da')
      text('Oruro', 0.229, 0.399, 0.092, '#173152', 0.418)
      text('tigo', 0.825, 0.404, 0.154, '#29527a', 0.309, 'bold 100px Arial')
      if (id === 'flecha') {
        rect(0.23, 0.138, 0.633, 0.06, cream)
        c.fillStyle = cream
        c.beginPath()
        c.moveTo(0.05, 0.17)
        c.lineTo(0.329, 0.297)
        c.lineTo(0.329, 0.051)
        c.fill()
      } else {
        text(
          id === 'calleMier' ? 'Calle Adolfo Mier' : 'Presidente Montes',
          0.5,
          0.153,
          0.115,
          '#e8eee5',
          0.892,
          'bold 100px Arial',
        )
        text('ORURO', 0.5, 0.051, 0.061, cream, 0.357, 'bold 100px Arial')
      }
    } else if (id === 'afiche') {
      rect(0, 0, 1, 1, '#232625')
      text('CENTER', 0.5, 0.827, 0.142, cream, 0.915)
      for (let i = 0; i < 5; i++) {
        rect(
          0.061,
          0.088 + i * 0.141,
          0.88,
          0.133,
          ['#7c4738', '#e7be8f', '#667578', '#544869', '#908563'][i],
        )
        for (let j = 0; j < 3; j++)
          rect(0.122, 0.114 + i * 0.141 + j * 0.033, 0.324 + r() * 0.413, 0.016, '#fffed5')
      }
    } else if (id === 'retorno') {
      grad(0, 0, w, h, ['#846e5d', '#c89858', '#e5b35f', '#cc9848'])
      weather(w, h)
      for (let y = 0.4; y < h; y += 0.433) rect(0, y, w, 0.019, '#71452f66')
      grad(0, 0, w, 0.55, ['#615849', '#897967'])
      for (const x of [1.79, 4.73, 7.72, 10.58]) {
        relief(x - 0.67, 0.13, 1.34, 2.9)
        grad(x - 0.67, 0.13, 1.34, 2.9, ['#20100e', '#492923', '#291916'])
        for (let j = 0; j < 4; j++) rect(x - 0.62 + j * 0.31, 0.21, 0.28, 2.27, '#674138')
        rect(x - 0.7, 4.16, 1.4, 2.46, '#633f31')
        rect(x - 0.56, 4.21, 1.12, 2.19, '#262223')
        rect(x - 0.53, 4.21, 0.28, 2.19, '#76463c')
        if (x === 10.58) {
          grad(x - 0.824, 0.125, 1.648, 3.111, ['#2b2420', '#54483b', '#1c1b18', '#594635'])
          for (let i = 0; i < 21; i++) rect(x - 0.808 + 0.078 * i, 2.783, 0.036, 0.44, '#826249')
          for (let j = 0; j < 2; j++) {
            const a = x - 0.721 + j * 0.737
            grad(a, 0.143, 0.661, 2.421, ['#896f50', '#332619', '#c1ac8a', '#35261e', '#191b1a'])
            for (let i = 0; i < 6; i++) rect(a + i * 0.111, 0.196, 0.04, 0.58, '#453329')
            for (let i = 0; i < 12; i++) rect(a + 0.081, 0.978 + i * 0.063, 0.548, 0.024, '#5f503b')
            rect(a, 4.149, 0.688, 2.379, '#49372a')
            arch(a + 0.344, 4.347, 0.593, 1.613, '#252833')
            rect(a + 0.058, 5.09, 0.553, 0.043, '#a0804f')
            rect(a + 0.059, 5.94, 0.556, 0.029, '#a0804f')
          }
        }
      }
    } else {
      bankPaint(id, { c, rect, grad, text, w, h, r })
    }
    c.restore()
  }
      return canvas
    },
    (tex) => {
      tex.anisotropy = 8
      tex.colorSpace = T.SRGBColorSpace
      if (!isPhone()) return
      const { W, H, sitio } = trazado()
      tex.userData.piezas = Object.entries(sitio).map(([id, [x, y, w, h]]) => [[x / W, y / H, w / W, h / H], sheets[id].slice(0, 4)])
    },
  )
}

export function mierFacade(atlas, models, w, pt, box) {
  const { h } = w,
    id = w.front.feature
  const width = id === 'galeria' ? sheets.galeria[4] : w.width
  const sx = w.width / width,
    s = w.width / 2
  const matriz = id === 'matriz' && linderosMatriz(w)
  const b = (x, y, z, size, ...rest) => {
    if (matriz) [x, z, size] = matriz.pieza(x, z, size)
    box(s - x * sx, y, z, size * sx, ...rest)
  }
  const p = (x, y, z) => {
    if (matriz) [x, z] = matriz.punto(x, z)
    return pt(s - x * sx, y, z)
  }
  const color = new Tinta()
  const quad = (a, g, c, d, col) => models.quad(p(...a), p(...g), p(...c), p(...d), color.set(col))
  const arbol = (x, z, h, especie, o) => {
    const [X, , Z] = p(x, 0, z)
    models.arboleda?.plantar(X, 0.05, Z, h, especie, o)
  }
  function surface(name, x, y, d, right, top, end = d) {
    const { W, H, borde, sitio } = trazado(),
      [u, v, sw, sh] = sitio[name]
    atlas.quad(
      p(x, y, d),
      p(right, y, end),
      p(right, top, end),
      p(x, top, d),
      undefined,
      (u + borde) / W,
      (u + sw - borde) / W,
      1 - (v + sh - borde) / H,
      1 - (v + borde) / H,
    )
  }
  if (id === 'jardin') return
  if (id === 'optica') return opticalStore({ b, surface, width, side: w.v < -0.9 })
  if (id !== 'callejon' && id !== 'matriz' && id !== 'bisaLateral' && id !== 'banco')
    surface(id, 0, 0.01, 0, width, h)
  const rail = HIERRO | 0x302527,
    oak = TABLA | 0x3f231e,
    wood = TABLA | 0x65392f,
    white = MOLDURA | 0xfff0da,
    limestone = MOLDURA | 0xeed6ac
  function wire(a, g, weight = 0.018, col = rail) {
    const off = (v) => [v[0], v[1] + weight, v[2]]
    quad(a, g, off(g), off(a), col)
    quad(a, g, [g[0] + weight, g[1], g[2] + weight], [a[0] + weight, a[1], a[2] + weight], col)
  }
  const band = (y, sy, z, depth, col = white) => b(s, y, z, width, sy, depth, col)
  function scroll(x, y, d, rx, ry, weight, col = rail) {
    let old
    for (let i = 0; i <= 20; i++) {
      const a = (i * Math.PI) / 10,
        z = [x + rx * Math.cos(a), y + ry * Math.sin(a), d]
      if (old) wire(old, z, weight, col)
      old = z
    }
  }
  function arch(x, y, d, r, t, col) {
    const arc = (a, l) => [x + Math.cos(a) * l, y + Math.sin(a) * l, d]
    for (let j = 0; j < 18; j++) {
      const a = (j * Math.PI) / 18,
        f = ((j + 1) * Math.PI) / 18
      quad(arc(a, r), arc(f, r), arc(f, r + t), arc(a, r + t), col)
    }
  }
  if (id === 'callejon') return streetSides({ b, wire, quad, surface, band, arch, w })
  if (id === 'matriz') return cathedral({ b, wire, quad, arch, surface, arbol, linderos: matriz })
  function column(x) {
    for (const [y, ht] of [
      [1.81, 3.48],
      [5.91, 4.18],
    ]) {
      b(x, y, 0.081, 0.33, ht, 0.169, 0xd1b999)
      for (let i = -2; i <= 2; i++) b(x + i * 0.064, y, 0.18, 0.036, ht, 0.055, white)
      for (const [o, ww] of [
        [-0.17, 0.39],
        [-0.11, 0.43],
        [0.014, 0.52],
        [0.12, 0.57],
      ])
        b(x, y + ht / 2 + o, 0.12, ww, 0.082, 0.283, white)
      for (const k of [-1, 1])
        scroll(x + k * 0.166, y + ht / 2 - 0.042, 0.27, 0.083, 0.085, 0.027, limestone)
    }
  }
  function gallery(left, right, n, light) {
    const y = light ? 3.47 : 4.19,
      hi = light ? 7.72 : 7.88,
      d = light ? 1.05 : 1.159
    const l = right - left,
      mid = left + l / 2,
      dx = l / n
    b(mid, y - 0.107, d / 2, l + 0.11, 0.19, d + 0.12, oak)
    b(mid, y + 0.49, d - 0.049, l, 1.03, 0.14, oak)
    b(mid, y - 0.16, d + 0.055, l + 0.12, 0.046, 0.048, 0xa08a6c)
    b(mid, y - 0.06, d + 0.073, l + 0.12, 0.028, 0.035, 0x331f1a)
    b(mid, y + 0.47, 0.08, l, 1.04, 0.18, wood)
    for (const yy of [
      y - 0.13,
      y + 0.046,
      y + 0.98,
      y + 1.07,
      hi - 0.132,
      hi - 0.045,
      hi + 0.083,
    ]) {
      b(mid, yy, d, l + 0.136, 0.068, 0.138, yy === y - 0.13 ? 0x94685a : wood)
      for (const a of [left, right]) b(a, yy, d * 0.5, 0.095, 0.073, d, wood)
    }
    b(mid, hi, d / 2, l + 0.27, 0.17, d + 0.31, oak)
    b(mid, hi + 0.12, d / 2, l + 0.33, 0.055, d + 0.38, 0x342123)
    for (const x of [left, right]) {
      b(x, y + 0.5, d / 2, 0.11, 1, d, wood)
      surface('persiana', x, y + 1, 0.01, x, hi, d)
      b(x, (y + 1 + hi) / 2, d / 2, 0.08, hi - y - 1, 0.056, light ? white : oak)
      b(x, (y + 1 + hi) / 2, d * 0.5, 0.11, 0.055, d, wood)
    }
    for (let i = 0; i <= n; i++) {
      const x = left + dx * i
      b(x, (hi + y) / 2, d, 0.119, hi - y, 0.129, oak)
      b(x, (hi + y) / 2, d + 0.068, 0.057, hi - y - 0.18, 0.022, wood)
      b(x, y - (light ? 0.181 : 0.237), d * 0.46, 0.131, light ? 0.142 : 0.22, d + 0.08, 0x46271f)
      b(x, y - (light ? 0.234 : 0.319), d * 0.4, 0.148, 0.046, d * 0.845, 0x2f1e13)
      b(x, y + 0.516, d + 0.084, 0.046, 0.914, 0.03, 0x351e14)
      if (i === n) break
      const m = x + dx / 2
      surface(i % 5 === 3 ? 'persiana' : 'vidrio', x, y + 1.07, d - 0.033, x + dx, hi)
      b(m, y + 0.52, d + 0.033, dx - 0.21, 0.796, 0.025, i % 3 === 0 ? 0x71534a : 0x68483c)
      for (const k of [-1, 1]) {
        b(m + k * (dx / 2 - 0.138), y + 0.52, d + 0.057, 0.043, 0.824, 0.027, 0x87513c)
        b(m, y + 0.52 + k * 0.381, d + 0.053, dx - 0.23, 0.051, 0.03, 0x835341)
      }
      if (light) {
        for (let j = 0; j < 2; j++)
          b(
            x + dx * (0.445 + 0.11 * j),
            (hi + y + 1) / 2,
            d + 0.018,
            0.04,
            hi - y - 1.18,
            0.054,
            white,
          )
        for (const yy of [4.84, 7.295, 7.51]) b(m, yy, d + 0.022, dx - 0.116, 0.037, 0.05, white)
      } else {
        const spring = hi - 0.66
        b(m, 6.52, d, 0.89 * dx, 0.061, 0.089, oak)
        b(m, 6.55, d + 0.042, 0.89 * dx, 0.015, 0.012, 0x855848)
        for (const dir of [-1, 1]) {
          b(m + dir * dx * 0.39, 6.315, d + 0.037, 0.036, 2.046, 0.033, wood)
          b(m + dir * dx * 0.44, spring - 0.088, d + 0.04, 0.067, 0.138, 0.055, 0x795140)
        }
        arch(m, spring, d + 0.049, dx * 0.377, 0.031, 0x865a45)
        arch(m, spring, d + 0.011, dx * 0.376, 0.096, wood)
        for (const sign of [-1, 1])
          for (let j = 0; j < 8; j++) {
            const a = (j * Math.PI) / 16,
              fa = a + Math.PI / 16
            const xy = (q) => [
              m + sign * Math.cos(q) * dx * 0.484,
              spring + Math.sin(q) * dx * 0.484,
              d,
            ]
            quad(xy(a), xy(fa), [xy(fa)[0], hi, d], [xy(a)[0], hi, d], oak)
          }
      }
    }
  }
  if (id === 'galeria') {
    band(8.07, 0.175, 0.07, 0.27, 0xcaaa81)
    band(8.24, 0.173, 0.17, 0.39)
    band(8.4, 0.093, 0.243, 0.498, limestone)
    band(8.63, 0.083, 0.079, 0.31)
    for (let x = 0.34; x < width; x += 0.59) {
      b(x, 8.03, 0.197, 0.114, 0.253, 0.213, 0xe9d6b8)
      b(x, 7.966, 0.242, 0.089, 0.098, 0.156, limestone)
      b(x, 7.896, 0.193, 0.152, 0.042, 0.243, 0xb18e61)
      b(x, 8.11, 0.224, 0.165, 0.046, 0.246, 0xe0c099)
      for (const side of [-1, 1])
        for (let k = 0; k < 9; k++) {
          const point = (a) => [
            x + side * 0.068,
            7.959 + 0.063 * Math.sin(a * 0.57),
            0.261 + 0.071 * Math.cos(a * 0.57),
          ]
          wire(point(k), point(k + 1), 0.015, 0x977959)
        }
    }
    for (let x = 0.1; x < width; x += 3.82) {
      b(x, 8.633, 0.102, 0.261, 0.569, 0.321, 0xc69966)
      b(x, 8.902, 0.102, 0.295, 0.073, 0.379, 0x936c49)
      b(x, 8.84, 0.107, 0.299, 0.053, 0.338, 0xe8cca5)
      b(x, 8.638, 0.269, 0.175, 0.275, 0.018, 0xdba874)
    }
    // Muro bajo el mirador, piezas de remate y jambas.
    for (let i = 0; i < 12; i++) {
      b(1.454 + i * 1.023, 3.995, 0.51, 0.198, 0.206, 1.202, 0x291b13)
      b(1.454 + i * 1.023, 3.894, 0.456, 0.209, 0.066, 1.038, 0x563623)
    }
    gallery(1.09, 13.31, 12, false)
    // Estratos sobre la viga e hilera de modillones tallados.
    for (const [y, d, col] of [
      [8.124, 0.246, 0x9a7953],
      [8.301, 0.365, 0xc5a781],
      [8.342, 0.444, 0xf1d7af],
      [8.477, 0.271, 0x9d7955],
      [8.524, 0.242, 0xddb47a],
    ])
      band(y, 0.035, d, 0.125, col)
    // La cubierta de zinc del mirador vuelve hacia la cornisa en pendiente.
    for (const x of [1.09, 13.31]) {
      const a = x === 1.09 ? x - 0.067 : x + 0.067
      quad([a, 7.966, 0], [a, 7.966, 1.205], [a, 7.992, 1.205], [a, 8.261, 0], 0x9c6633)
      wire([a, 8.247, 0], [a, 7.99, 1.21], 0.035, 0x3b2922)
      // Par de arcos en el testero lateral y montantes del paño de madera.
      for (const center of [0.298, 0.862]) {
        for (let j = 0; j < 14; j++) {
          const sill = (q, r) => [
            a,
            7.419 + Math.sin((q * Math.PI) / 14) * r,
            center + r * Math.cos((q * Math.PI) / 14),
          ]
          quad(sill(j, 0.225), sill(j + 1, 0.225), sill(j + 1, 0.274), sill(j, 0.274), oak)
          quad(
            sill(j, 0.274),
            sill(j + 1, 0.274),
            [a, 7.884, sill(j + 1, 0.274)[2]],
            [a, 7.884, sill(j, 0.274)[2]],
            wood,
          )
        }
        for (const v of [-1, 1]) {
          b(a, 6.345, center + 0.245 * v, 0.063, 2.202, 0.036, oak)
          b(a, 4.746, center + 0.214 * v, 0.054, 0.825, 0.036, 0x754838)
          b(a, 4.746 + v * 0.4, center, 0.059, 0.031, 0.422, 0x754838)
        }
      }
    }
    quad([1, 7.992, 1.21], [13.394, 7.992, 1.21], [13.394, 8.264, 0], [1, 8.264, 0], 0x503933)
    column(19.88)
    for (const [i, x] of bays.entries()) {
      const door = i === 1 || i === 3,
        base = door ? 0.146 : 0.826,
        ww = door ? 1.34 : i === 4 ? 2.33 : 1.91
      for (const k of [-1, 1]) {
        b(x + (k * ww) / 2, (3.08 + base) / 2, 0.021, 0.065, 3.08 - base, 0.076, 0xd5c8b3)
        b(x + k * (ww / 2 - 0.061), (3.08 + base) / 2, 0.035, 0.062, 3.08 - base, 0.086, wood)
      }
      b(x, 3.084, 0.035, ww + 0.09, 0.053, 0.088, white)
      if (!door) {
        b(x, 1.816, 0.063, 0.052, 1.873, 0.082, wood)
        for (const yy of [0.91, 2.18, 2.67]) b(x, yy, 0.064, ww - 0.109, 0.052, 0.088, 0x523328)
        b(x, 0.788, 0.067, ww + 0.125, 0.128, 0.212, 0x998a7b)
        for (const j of [-1, 1]) {
          wire([x + j * 1.48, 0.59, 0.029], [x + j * 0.94, 1.19, 0.104], 0.036, 0x534839)
          wire([x + j * 1.48, 0.58, 0.029], [x + j * 1.22, 0.58, 0.037], 0.034, 0x534839)
        }
        if (i === 4) {
          scroll(x + 0.546, 2.256, 0.117, 0.18, 0.211, 0.028, white)
          for (let j = -4; j <= 4; j++)
            b(x + 0.546, 2.256 + j * 0.039, 0.116, 0.28 - 0.01 * j * j, 0.034, 0.015, 0xdcd9d2)
          for (let j = 0; j < 4; j++)
            b(x + 0.546, 2.234 + j * 0.028, 0.131, 0.192, 0.009, 0.013, 0x5e848a)
        }
      }
    }
    surface('afiche', 0.338, 1.771, 0.133, 1.121, 3.163)
    const x = 16.9
    // Ménsula de piedra con remates de hierro curvo a ambos lados.
    b(x, 4.22, 0.226, 2.12, 0.212, 0.626, 0x95836b)
    b(x, 4.108, 0.18, 2.015, 0.048, 0.57, 0x8a6133)
    b(x, 4.348, 0.228, 2.202, 0.048, 0.705, 0xeacdad)
    const rust = 0x341e1c,
      chip = random(416)
    for (let i = 0; i < 100; i++) {
      const xx = x - 1.024 + chip() * 2.023
      const y = 4.18 + chip() * 0.108
      const d = 0.543 + i * 0.00005
      quad(
        [xx, y, d],
        [xx + 0.01 + chip() * 0.062, y - 0.028, d],
        [xx + 0.04, y + 0.047, d],
        [xx - 0.018, y + chip() * 0.036, d],
        [0x978c7e, 0xd9c8b3, 0x84705b, 0xc5baa1][i % 4],
      )
    }
    for (const k of [-1, 1]) {
      b(x + k * 0.86, 5.596, 0.033, 0.063, 2.83, 0.092, 0xe8d2b4)
      b(x + k * 0.803, 5.601, 0.047, 0.038, 2.737, 0.09, wood)
      b(x + k * 0.985, 4.972, 0.291, 0.024, 1.224, 0.024, rail)
      b(x + k * 0.985, 5.592, 0.282, 0.048, 0.044, 0.535, rust)
      b(x + k * 0.39, 5.058, 0.038, 0.716, 0.05, 0.075, oak)
      arch(x + k * 0.39, 6.4, 0.047, 0.316, 0.046, oak)
      for (let j = 0; j < 3; j++) {
        const z = 0.106 + 0.15 * j
        for (let l of [-1, 1]) {
          let old
          for (let i = 0; i <= 24; i++) {
            const t = i / 24
            const v = [
              x + k * (1.041 + Math.sin(t * Math.PI * 2) * 0.12),
              4.387 + t * 1.185,
              z + l * 0.088 * Math.sin(2 * Math.PI * t),
            ]
            if (old) wire(old, v, 0.024, 0x241619)
            old = v
          }
        }
      }
    }
    for (const k of [-1, 1]) {
      for (const l of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const y = 4.518 + i * 0.422
          scroll(x + k * 1.048, y, 0.54, 0.061, 0.112, 0.021, rust)
          wire([x + k * 1.05, y, 0.509], [x + k * 0.897, y + l * 0.222, 0.535], 0.015, rust)
        }
      }
      wire([x + k * 1.135, 1.617, 0.09], [x + k * 1.737, 0.968, 0.039], 0.037, 0x5c5041)
      wire([x + k * 1.761, 0.961, 0.036], [x + k * 1.188, 1.527, 0.093], 0.014, 0x332620)
    }
    for (const k of [-1, 1]) {
      const ends = x + k * 1.063
      for (const h of [4.438, 5.554]) b(ends, h, 0.267, 0.044, 0.058, 0.547, 0x351c17)
      for (const depth of [0.14, 0.367]) {
        for (const sign of [-1, 1]) {
          let prev
          for (let j = 0; j <= 32; j++) {
            const angle = (j * Math.PI) / 16
            const pt = [
              ends + k * 0.047,
              4.985 + sign * (0.472 + 0.089 * Math.cos(angle)),
              depth + 0.091 * Math.sin(angle),
            ]
            if (prev) wire(prev, pt, 0.022, 0x221513)
            prev = pt
          }
        }
      }
    }
    b(x, 5.63, 0.041, 0.051, 2.62, 0.077, wood)
    b(x, 7.009, 0.035, 1.814, 0.071, 0.106, 0xebd8b7)
    for (const y of [4.385, 5.603]) b(x, y, 0.533, 2.067, 0.04, 0.046, rust)
    for (let j = -4; j <= 4; j++) {
      const a = x + j * 0.229
      b(a, 4.983, 0.53, 0.023, 1.2, 0.026, rust)
      for (const l of [-1, 1]) {
        let old
        for (let i = 0; i <= 28; i++) {
          const t = i / 28
          const v = [
            a + l * (0.088 * Math.sin(Math.PI * t) + 0.029 * Math.sin(3 * Math.PI * t)),
            4.39 + t * 1.199,
            0.536 + 0.01 * Math.sin(2 * Math.PI * t),
          ]
          if (old) wire(old, v, 0.015, rust)
          old = v
        }
      }
      for (const y of [4.5, 5.479]) scroll(a + 0.045, y, 0.55, 0.056, 0.063, 0.012)
    }
    surface('placa', 13.41, 2.88, 0.026, 14.3, 3.19)
    for (let i = 0; i < 8; i++) {
      let old
      for (let j = 0; j <= 24; j++) {
        const q = j / 24,
          yy = i < 4 ? 3.79 + 0.045 * i : 7.51 + 0.048 * (i - 4)
        const a = [
          q * width,
          yy -
            (0.15 + 0.038 * i) * Math.abs(Math.sin(2 * Math.PI * q)) +
            0.048 * Math.sin(17 * q + i),
          0.164 + 0.021 * i,
        ]
        if (old) wire(old, a, i < 4 ? 0.019 : 0.014, i % 2 ? 0x40291e : 0x312921)
        old = a
      }
    }
    for (let i = 0; i < 7; i++) {
      const u = 18.161 + i * 0.034
      wire([u, 3.64, 0.129], [u + 0.24, 3.887 + 0.022 * i, 0.158], 0.016)
      wire([u + 0.24, 3.887 + 0.022 * i, 0.158], [20, 3.693 + 0.049 * i, 0.173], 0.015)
      wire([18.09 + i * 0.036, 3.64, 0.179], [19.942, 3.338 + 0.036 * i, 0.234], 0.015, 0x483e31)
    }
    for (let i = 0; i < 4; i++) {
      wire([18.2 + i * 0.039, 3.66, 0.13], [19.2, 7.77, 0.22], 0.014)
      scroll(18.23 + i * 0.011, 3.66 + i * 0.026, 0.23, 0.136 - i * 0.015, 0.12, 0.016)
      wire([0.5, 7.54 + i * 0.082, 0.2], [-17.35, 6.86 + i * 0.043, 22.3 + i * 0.13], 0.018)
    }
    // Conductores tensados entre el tensor de la cornisa y la ochava.
    for (let k = 0; k < 3; k++) {
      let prev
      for (let j = 0; j <= 26; j++) {
        const t = j / 26
        const p = [
          -6.1 + 25.35 * t,
          9.018 + k * 0.31 - 4 * t * (1 - t) * (1.11 + k * 0.28),
          0.27 + 1.03 * (1 - t),
        ]
        if (prev) wire(prev, p, 0.011, 0x493a30)
        prev = p
      }
    }
    // El pescante del alumbrado sale del tercio central del mirador.
    wire([7.93, 7.38, 1.17], [7.93, 7.769, 5.346], 0.058, 0x645c4a)
    wire([7.93, 7.422, 1.17], [7.93, 7.804, 5.346], 0.025, 0xbbb89c)
    b(7.93, 7.42, 1.185, 0.176, 0.224, 0.118, 0x56513d)
    b(7.93, 7.756, 5.28, 0.169, 0.061, 0.399, 0x534c40)
    b(7.93, 7.714, 5.28, 0.152, 0.038, 0.381, white)
    wire([8.09, 8.32, 0.32], [7.93, 7.77, 5.29], 0.011)
    // Señal en el extremo de la acera de la confitería.
    b(0.55, 1.962, 1.28, 0.058, 3.81, 0.058, 0x38453c)
    for (let j = 0; j < 20; j++) {
      const point = (a) => [0.55, 3.77 + Math.sin(a) * 0.24, 1.33 + Math.cos(a) * 0.255]
      quad(
        [0.55, 3.77, 1.33],
        point((j * Math.PI) / 10),
        point(((j + 1) * Math.PI) / 10),
        [0.55, 3.77, 1.33],
        0xb82127,
      )
    }
    surface('cola', 0.554, 3.695, 1.552, 0.554, 3.85, 1.108)
    surface('cola', 0.547, 3.695, 1.108, 0.547, 3.85, 1.552)
    // Farol de la esquina, pantalla metálica y difusor opalino
    const inox = 0x888880
    wire([0.53, 4.71, 0.01], [0.53, 4.91, 0.5], 0.044, inox)
    wire([0.53, 4.91, 0.5], [0.53, 4.89, 0.82], 0.045, inox)
    wire([0.53, 4.89, 0.82], [0.53, 4.68, 0.82], 0.053, inox)
    b(0.53, 4.69, 0.82, 0.144, 0.12, 0.144, inox)
    const ring = (a, r, y) => [0.53 + Math.cos(a) * r, y, 0.82 + Math.sin(a) * r]
    for (let k = 0; k < 16; k++) {
      const a = (k * Math.PI) / 8,
        g = a + Math.PI / 8
      for (const [r0, y0, r1, y1, col] of [
        [0.072, 4.7, 0.35, 4.573, inox],
        [0.35, 4.573, 0.35, 4.55, 0xa7aca6],
        [0.29, 4.55, 0.207, 4.4, 0xe6dfca],
        [0.207, 4.4, 0.096, 4.35, 0xefe9d0],
        [0.096, 4.35, 0, 4.347, 0xdadacc],
      ])
        quad(ring(a, r0, y0), ring(g, r0, y0), ring(g, r1, y1), ring(a, r1, y1), col)
    }
    for (const d of [1.46, 5.15]) b(0.19, 6.18, d, 0.092, 1.442, 0.071, rail)
    wire([0.19, 7.97, 0.24], [0.19, 6.93, 5.15], 0.027)
    wire([0.19, 7.95, 0.24], [0.19, 6.93, 3.1], 0.023)
    b(0.19, 6.88, 2.72, 0.097, 0.066, 5.44, rail)
    b(0.19, 6.12, 3.61, 0.123, 1.485, 3.48, 0x1b1919)
    surface('huari', 0.258, 5.38, 5.335, 0.258, 6.86, 1.885)
    surface('huari', 0.123, 5.38, 1.885, 0.123, 6.86, 5.335)
  } else if (id === 'farmacia') {
    gallery(0.26, width - 0.17, 9, true)
    for (const a of [0.97, 2.82, 5.92, 7.79, 9.58, 11.53]) column(a)
    pharmacyDetails({ b, quad, wire, surface, arch, width, white, wood, oak })
  } else if (id === 'torre' || id === 'local') {
    hotelDetails(id, { b, quad, wire, surface, width, h })
  } else if (id === 'bisa' || id === 'bisaLateral') {
    bisaDetails({
      b,
      wire,
      quad,
      surface,
      width,
      side: id === 'bisaLateral',
      lateralEnd: w.front.lateralEnd,
      arch,
      scroll,
      band,
    })
  } else if (id === 'retorno') {
    for (const at of [-1, 1]) {
      b(10.58 + at * 0.828, 4.68, 0.219, 0.113, 1.269, 0.549, 0xc69b5a)
      b(10.58 + at * 0.806, 1.733, 0.032, 0.084, 3.191, 0.139, 0xd4bb8c)
    }
    for (const y of [4.224, 4.461, 4.698, 4.935, 5.15])
      b(10.58, y, 0.416, 1.614, 0.024, 0.027, 0x534032)
    b(11.036, 1.859, 1.407, 0.062, 3.592, 0.066, 0xa4a9a4)
    for (const [t, id] of [
      [3.288, 'calleMier'],
      [2.811, 'calleMontes'],
    ]) {
      b(11.036, t + 0.163, 1.407, 0.797, 0.415, 0.04, 0x3c4556)
      surface(id, 10.641, t - 0.044, 1.431, 11.431, t + 0.371)
      surface(id, 11.431, t - 0.044, 1.381, 10.641, t + 0.371)
      b(11.036, t + 0.163, 1.407, 0.041, 0.413, 0.802, 0x415d70)
      surface('flecha', 11.062, t - 0.044, 1.804, 11.062, t + 0.371, 1.005)
      surface('flecha', 11.01, t - 0.044, 1.005, 11.01, t + 0.371, 1.804)
    }
    surface('zona', 8.921, 2.624, 0.048, 9.693, 3.417)
    for (const y of [8.04, 8.21, 8.5]) band(y, 0.123, 0.151, 0.36, limestone)
    for (let i = 0; i < 5; i++) b(0.25 + i * 2.99, 8.35, 0.142, 0.319, 0.78, 0.333, 0xbd8942)
    for (const x of [1.79, 4.73, 7.72, 10.58]) {
      b(x, 4.097, 0.244, 1.75, 0.161, 0.57, 0xc39956)
      b(x, 5.19, 0.477, 1.7, 0.035, 0.044, rail)
      b(x, 6.65, 0.071, 1.58, 0.084, 0.16, 0xefe1c3)
      for (const dx of [-1, 1]) {
        b(x + dx * 0.754, 5.405, 0.047, 0.077, 2.47, 0.113, 0xc9a47b)
        b(x + dx * 0.706, 1.662, 0.054, 0.07, 3.03, 0.142, limestone)
      }
      if (x === 10.58) continue
      for (let j = -5; j <= 5; j++) {
        b(x + j * 0.16, 4.687, 0.466, 0.023, 0.987, 0.022, rail)
        scroll(x + j * 0.16, 4.677, 0.466, 0.067, 0.217, 0.015, rail)
      }
    }
    for (let j = 0; j < 6; j++)
      wire([0, 3.62 + 0.069 * j, 0.21], [width, 3.48 + 0.071 * j, 0.26], 0.013)
  } else {
    bankDetails({
      b,
      wire,
      quad,
      scroll,
      band,
      surface,
      width,
      h,
      corner: id === 'chaflan',
      mier: w.u < -0.9,
    })
  }
}
