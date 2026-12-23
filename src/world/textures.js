import { pintarPlaza } from './frentePlaza'
import { marcasSeisAgosto } from './calzadaSeisAgosto'
import { divideGrade } from './grade'
import * as T from 'three'
import { isPhone } from './gpuMemory'
import { random, sample, nodes, profileAt } from './path'

function texture(w, h, draw, repeat = false) {
  const scale = isPhone() && Math.max(w, h) >= 1024 ? 0.5 : 1
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(w * scale)
  canvas.height = Math.round(h * scale)
  const c = canvas.getContext('2d')
  if (scale !== 1) c.scale(scale, scale)
  draw(c)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  if (repeat) tex.wrapS = tex.wrapT = T.RepeatWrapping
  return tex
}

function lazyTexture(w, h, draw, repeat = false) {
  const tex = new T.CanvasTexture(null)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  if (repeat) tex.wrapS = tex.wrapT = T.RepeatWrapping
  let canvas = null
  Object.defineProperty(tex.source, 'data', {
    configurable: true,
    enumerable: true,
    get() {
      if (!canvas) {
        tex._baked = true
        const scale = isPhone() && Math.max(w, h) >= 1024 ? 0.5 : 1
        canvas = document.createElement('canvas')
        canvas.width = Math.round(w * scale)
        canvas.height = Math.round(h * scale)
        const c = canvas.getContext('2d')
        if (scale !== 1) c.scale(scale, scale)
        draw(c)
      }
      return canvas
    },
    set(v) {
      canvas = v
    },
  })
  tex.addEventListener('dispose', () => {
    canvas = null
  })
  return tex
}

// Cached 256×256 tileable noise stamp replaces getImageData/putImageData GPU readbacks.
// 256 divides 512, 1024 and 2048 evenly so wrapped repeats remain seamless.
let gritTile = null
function getGritTile() {
  if (gritTile) return gritTile
  const n = 256
  const cv = document.createElement('canvas')
  cv.width = cv.height = n
  const ctx = cv.getContext('2d')
  const img = ctx.createImageData(n, n)
  const data = img.data
  const rand = random(91827)
  for (let i = 0; i < data.length; i += 4) {
    const u = rand() * 2 - 1
    const v = u >= 0 ? 255 : 0
    data[i] = v
    data[i + 1] = v
    data[i + 2] = v
    data[i + 3] = Math.round(Math.abs(u) * 255)
  }
  ctx.putImageData(img, 0, 0)
  gritTile = cv
  return cv
}

function grit(c, w, h, rand, strength) {
  const ox = Math.floor(rand() * 256)
  const oy = Math.floor(rand() * 256)
  c.save()
  c.globalCompositeOperation = 'source-atop'
  c.globalAlpha = Math.min(1, strength / 255)
  c.translate(ox, oy)
  c.fillStyle = c.createPattern(getGritTile(), 'repeat')
  c.fillRect(-ox, -oy, w, h)
  c.restore()
}

// Reusable 112×96 staggered brick stamp (8 bricks × 16 rows = 128 varied bricks + mortar).
let brickTile = null
function getBrickTile() {
  if (brickTile) return brickTile
  const w = 112,
    h = 96
  const cv = document.createElement('canvas')
  cv.width = w
  cv.height = h
  const c = cv.getContext('2d')
  const r = random(3910)
  for (let y = 0; y < h; y += 6) {
    const shift = -(y % 12)
    for (let x = shift; x < w; x += 14) {
      c.fillStyle = 'rgba(70,22,8,' + r() * 0.2 + ')'
      c.fillRect(x, y, 13, 5)
    }
  }
  c.fillStyle = '#f9ddd65c'
  c.beginPath()
  for (let y = 0; y < h; y += 6) c.rect(0, y, w, 0.65)
  c.fill()
  c.fillStyle = '#ffe5d345'
  c.beginPath()
  for (let y = 0; y < h; y += 6) {
    for (let x = -(y % 12); x < w; x += 14) c.rect(x, y, 1, 6)
  }
  c.fill()
  brickTile = cv
  return cv
}

function drawFacades(c) {
  const r = random(391)
  const tones = [
    '#d78b5f',
    '#c3694a',
    '#d78c62',
    '#d19175',
    '#fff0c9',
    '#e6be79',
    '#d8e5d9',
    '#9bbec6',
    '#ffdfac',
    '#ffdccb',
    '#f2b66b',
    '#e7dcd1',
    '#f0e8bf',
    '#8cb9bd',
    '#edb5a3',
    '#faf3df',
  ]
  const shops = [
    'FERRETERÍA',
    'SALTEÑAS',
    'MERCADO',
    'SASTRERÍA',
    'LA ORUREÑA',
    'ALTIPLANO',
    'HOSTAL',
    'ARTESANÍAS',
    'FARMACIA',
    'PANADERÍA',
    'CAFÉ ORURO',
    'LA VILLA',
    'EL SOCAVÓN',
    'BORDADOS',
    'HELADERÍA',
    'CONFITERÍA',
  ]
  const box = (color, x, y, w, h) => {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  const brickPattern = c.createPattern(getBrickTile(), 'repeat')
  for (let i = 0; i < 16; i++) {
    c.save()
    c.translate(512 * (i % 4), 512 * Math.floor(i / 4))
    c.beginPath()
    c.rect(0, 0, 512, 512)
    c.clip()
    const brick = i < 4
    const trim = brick ? '#c2ab95' : i % 3 ? '#fff3db' : '#e3cead'
    const dark = ['#493333', '#1e3540', '#394446', '#423a34'][i % 4]
    box(tones[i], 0, 0, 512, 512)
    if (brick) {
      const ox = (i * 28) % 112
      const oy = (i * 24) % 96
      c.save()
      c.translate(ox, oy)
      c.fillStyle = brickPattern
      c.fillRect(-ox, -oy, 512, 512)
      c.restore()
    }
    for (let j = 0; j < 80; j++)
      box('rgba(70,35,11,' + r() * 0.06 + ')', r() * 512, r() * 512, 2 + r() * 9, r() * 80)
    for (let f = 0; f < 4; f++) {
      const y = f * 128
      box('#493a3040', 0, y, 512, 11)
      box(trim, 0, y, 512, 5)
      for (const x of [0, 496]) box(trim, x, y, 16, 128)
      if (f === 3) break
      const n = i % 3 === 1 ? 3 : 4
      const w = n === 3 ? 112 : 74
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) * 512) / n - w / 2
        const yy = y + 24
        box('#2d201c4b', x + 3, yy + 4, w + 8, 89)
        box(trim, x - 5, yy - 5, w + 10, 88)
        box(dark, x, yy, w, 79)
        const g = c.createLinearGradient(x, yy, x + w / 3, yy + 76)
        g.addColorStop(0, '#4e708b')
        g.addColorStop(0.5, '#395363')
        g.addColorStop(0.51, '#20333c')
        g.addColorStop(1, '#393d3a')
        box(g, x + 4, yy + 3, w - 8, 72)
        if (r() < 0.5) {
          box('#fff7db9c', x + 5, yy + 4, w * 0.18, 71)
          box('#fff7db9c', x + w * 0.78, yy + 4, w * 0.18, 71)
        }
        box(dark, x + w / 2 - 2, yy, 4, 79)
        box(dark, x, yy + 24, w, 3)
        box('#f9e7ce', x - 8, yy + 80, w + 16, 6)
        if (i > 7) {
          box(trim, x - 9, yy - 12, w + 18, 8)
          c.fillStyle = '#30282a'
          for (let k = 0; k < w; k += 8) c.fillRect(x + k, yy + 55, 2.5, 24)
          box('#292427', x - 2, yy + 54, w + 5, 4)
        }
      }
    }
    const accent = ['#9a2824', '#1c6c68', '#21476b', '#255a3b', '#a9452a'][i % 5]
    box('#74665e', 0, 469, 512, 43)
    box('#302e2c', 24, 424, 464, 88)
    for (let j = 0; j < 4; j++) {
      const xx = 30 + j * 115
      if (r() < 0.46) {
        box('#8d8883', xx, 425, 110, 86)
        c.fillStyle = '#3a333375'
        for (let y = 428; y < 510; y += 4) c.fillRect(xx, y, 110, 1)
      } else {
        box('#273442', xx, 425, 109, 87)
        c.fillStyle = '#8fada628'
        for (let k = 0; k < 12; k++) c.fillRect(xx + 5 + r() * 90, 439 + r() * 45, 5, 22)
        box('#929391', xx + 51, 425, 3, 87)
        box('#536472', xx, 429, 109, 11)
      }
    }
    box('#403530', 18, 390, 476, 38)
    box(accent, 21, 392, 470, 31)
    c.textAlign = 'center'
    c.font = 'bold 26px Georgia'
    c.fillStyle = '#fff3c3'
    c.fillText(shops[i], 256, 417)
    box('#17181559', 0, 498, 512, 14)
    c.restore()
  }
  grit(c, 2048, 2048, r, 14)
}

export const facades = () => {
  const tex = lazyTexture(2048, 2048, drawFacades)
  tex._drawFacades = drawFacades
  return tex
}

// Wrapped noise at several scales. Interpolate coarse grids on the canvas,
// sharing their edge samples so there is no seam in the 12 m road repeat.
function weather(c, n, r, layers) {
  const grain = document.createElement('canvas')
  c.save()
  c.globalCompositeOperation = 'overlay'
  for (const [count, alpha] of layers) {
    const dim = count + 2
    grain.width = grain.height = dim
    const cg = grain.getContext('2d'),
      data = cg.createImageData(dim, dim),
      buf = data.data
    const total = count * count
    const dots = new Uint8Array(total)
    for (let k = 0; k < total; k++) dots[k] = (r() * 256) | 0
    let i = 0
    for (let y = 0; y < dim; y++) {
      const row = (y < count ? y : y - count) * count
      for (let x = 0; x < dim; x++) {
        const tone = dots[row + (x < count ? x : x - count)]
        buf[i++] = tone
        buf[i++] = tone
        buf[i++] = tone
        buf[i++] = 255
      }
    }
    cg.putImageData(data, 0, 0)
    c.globalAlpha = alpha
    c.drawImage(grain, 1, 1, count, count, 0, 0, n, n)
  }
  c.restore()
}

function fracture(c, r, x, y, angle, count, weight) {
  const p = new Path2D()
  p.moveTo(x, y)
  for (let k = 0; k < count; k++) {
    const dir = angle + 1.96 * (r() - 0.5),
      length = 1 + r() * 6
    x += Math.cos(dir) * length
    y += Math.sin(dir) * length
    if (x < 1 || x > 1023 || y < 1 || y > 1023) break
    p.lineTo(x, y)
    if (weight > 0.9 && r() < 0.047)
      fracture(c, r, x, y, dir + (r() > 0.5 ? 1.02 : -0.98), count * 0.28, weight * 0.52)
  }
  c.lineCap = c.lineJoin = 'round'
  c.lineWidth = weight * 3.4
  c.strokeStyle = '#44372d16'
  c.stroke(p)
  c.lineWidth = weight
  c.strokeStyle = '#2f28217b'
  c.stroke(p)
  c.save()
  c.translate(0.8, 1.1)
  c.lineWidth = weight * 0.7
  c.strokeStyle = '#fff6d944'
  c.stroke(p)
  c.restore()
}

// Árido fino y nubes de cemento sobre el color de cada pieza del viaducto.
export const bridgeConcrete = () =>
  texture(512, 512, (c) => {
    const r = random(201709)
    c.fillStyle = '#c9c9c9'
    c.fillRect(0, 0, 512, 512)
    weather(c, 512, r, [[5, .12], [17, .09], [48, .11], [133, .13], [321, .15]])
    grit(c, 512, 512, r, 39)
  }, true)

// Hormigón a la intemperie de los dos viaductos: chorreras, nubes de fraguado,
// tongadas con sus huecos de encofrado y barro al pie. El sitio y la cara salen
// de la posición de cámara, así que no hay varying ni lectura de más, y las
// piezas sin coordenadas de textura toman el mismo árido que el tablero.
export function hormigonViejo() {
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, map: bridgeConcrete() })
  mat.color.setScalar(1.66)
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = `
      float azarH(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float nubeH(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
        return mix(mix(azarH(i),azarH(i+vec2(1,0)),f.x),mix(azarH(i+vec2(0,1)),azarH(i+1.),f.x),f.y);}
      ` + shader.fragmentShader
        .replace('#include <map_fragment>', `
      mat3 giroH=mat3(viewMatrix);
      vec3 sitioH=cameraPosition-vViewPosition*giroH;
      float techoH=abs((normalize(vNormal)*giroH).y);
      // Coordenada que rodea los fustes sin salto.
      vec2 mH=vec2((sitioH.x+1.7*sitioH.z)*.71,sitioH.y);
      diffuseColor*=texture2D(map,(techoH>.7?sitioH.xz:mH)*.27);`)
        .replace('#include <color_fragment>', `#include <color_fragment>
      {
      float lejosH=length(vViewPosition),pared=1.-smoothstep(.5,.85,techoH);
      float gris=1.-smoothstep(.05,.14,max(vColor.r,max(vColor.g,vColor.b))-min(vColor.r,min(vColor.g,vColor.b)));
      float nube=nubeH(mH*vec2(.31,.43)+7.),ancha=nubeH(vec2(mH.x*.83,mH.y*.07)),hilo=nubeH(vec2(mH.x*5.7,mH.y*.21+ancha*4.));
      vec3 c=diffuseColor.rgb;
      c*=1.+pared*gris*(.34*(nube-.5)+.13*(hilo-.5));
      float agua=smoothstep(.5,.86,.62*ancha+.46*hilo)*pared*gris;
      c*=1.-agua*vec3(.36,.38,.41);
      c+=.085*pared*gris*smoothstep(.72,.95,nubeH(vec2(mH.x*3.1+40.,mH.y*.17))*(.6+.5*nube));
      // Tongadas de encofrado con sus huecos; se pierden con la distancia.
      vec2 q=vec2(mH.x/1.3,mH.y/1.22);
      float fila=floor(q.y),cerca=pared*gris*clamp(1.25-lejosH*.028,0.,1.);
      c*=1.+pared*gris*.09*(azarH(vec2(fila,floor(q.x*.5)))-.5);
      q=fract(q);
      c*=1.-cerca*(.26*(1.-smoothstep(.004,.012+.0011*lejosH,abs(q.y-.02)))+.42*(1.-smoothstep(.014,.02+.001*lejosH,length((q-.5)*vec2(1.3,1.22)))));
      // Barro y salpicaduras, con el borde a distinta altura.
      float pie=exp(-max(0.,sitioH.y-.05)*(3.3-2.*nube))*pared*(1.-smoothstep(120.,190.,lejosH));
      diffuseColor.rgb=mix(c,c*vec3(.6,.51,.41)+vec3(.012,.008,.004),pie*.8);
      }`)
  }
  mat.customProgramCacheKey = () => 'hormigon-viejo-1'
  return mat
}

// Tono propio de cada paño entre juntas.
export const tonoPaño = (n, lado) => 0.93 + 0.13 * Math.abs(Math.sin(n * 78.233 + lado * 12.9) * 43758.5 % 1)

export const pavement = (walk = false) =>
  texture(
    1024,
    1024,
    (c) => {
      const r = random(walk ? 37 : 676)
      c.fillStyle = walk ? '#756e65' : '#8c8a85'
      c.fillRect(0, 0, 1024, 1024)
      if (walk) {
        const tileGrad = c.createLinearGradient(0, 0, 44, 58)
        tileGrad.addColorStop(0, '#aea69a')
        tileGrad.addColorStop(0.27, '#bcb3a9')
        tileGrad.addColorStop(1, '#b6aca1')
        const darkSpecs = new Path2D(),
          warmSpecs = new Path2D()
        for (let x = 0; x < 1024; x += 64)
          for (let y = 0; y < 1024; y += 64) {
            const t = r() * 0.11
            c.save()
            c.translate(x, y)
            c.fillStyle = tileGrad
            c.beginPath()
            c.roundRect(0.64, 0.66, 62.7, 62.7, 0.84 + r() * 1.5)
            c.fill()
            c.fillStyle = 'rgba(56,43,31,' + t + ')'
            c.fillRect(1, 1, 62, 62)
            c.fillStyle = '#eee0ca8c'
            c.fillRect(2, 1, 60, 1.2)
            c.fillRect(1, 2, 1.3, 60)
            c.fillStyle = '#4a3e3645'
            c.fillRect(3, 61, 58, 2)
            c.fillRect(61, 3, 2, 58)
            c.restore()
            if (r() < 0.052) fracture(c, r, x, y + r() * 51, 0.7 - r() * 1.4, 18, 0.91)
            for (let k = 0; k < 9; k++) {
              const target = k % 2 ? darkSpecs : warmSpecs
              if (k % 4) target.rect(x + r() * 64, y + r() * 2.6, r() * 3, r() * 2.6)
              else target.rect(x + r() * 2, y + r() * 64, r() * 1.9, r() * 4)
            }
          }
        c.fillStyle = '#31271d54'
        c.fill(darkSpecs)
        c.fillStyle = '#674d323c'
        c.fill(warmSpecs)
      } else {
        for (let i = 0; i < 15; i++) {
          const x = 166 + r() * 692,
            y = 133 + r() * 737
          fracture(c, r, x, y, r() * Math.PI * 2, 12 + Math.round(r() * 39), 0.49 + r() * 0.96)
        }
      }
      weather(c, 1024, r, [
        [7, 0.057],
        [19, 0.051],
        [45, 0.042],
        [89, 0.048],
        [243, 0.068],
        [476, 0.071],
      ])
      // Baked aggregate, pinholes and the occasional small cluster of eroded grit
      // rendered once onto a seamless 512×512 stamp with 3 batched color passes.
      const stamp = document.createElement('canvas')
      stamp.width = stamp.height = 512
      const sc = stamp.getContext('2d')
      const darkPath = new Path2D(),
        lightPath = new Path2D(),
        shadowPath = new Path2D()
      const count = walk ? 512 : 1275
      for (let i = 0; i < count; i++) {
        const x = r() * 512,
          y = r() * 512,
          n = r() < 0.967 ? 1 : 11
        for (let j = 0; j < n; j++) {
          const a = (x + r() * 17) % 512,
            b = (y + r() * 11) % 512,
            t = r() ** 3
          ;(r() > 0.48 ? darkPath : lightPath).rect(a, b, 1 + t * 2, 1 + t)
          shadowPath.rect(a, b + 1 + t, 1 + t, 0.88)
        }
      }
      sc.fillStyle = '#130e0969'
      sc.fill(darkPath)
      sc.fillStyle = '#fff7e373'
      sc.fill(lightPath)
      sc.fillStyle = '#10101430'
      sc.fill(shadowPath)
      c.fillStyle = c.createPattern(stamp, 'repeat')
      c.fillRect(0, 0, 1024, 1024)
      grit(c, 1024, 1024, r, walk ? 23 : 32)
    },
    true,
  )

function pavers() {
  return lazyTexture(
    512,
    512,
    (c) => {
      const r = random(183)
      c.fillStyle = '#645e55'
      c.fillRect(0, 0, 512, 512)
      const hex = new Path2D()
      for (let k = 0; k < 6; k++) {
        const t = (k * Math.PI) / 3
        if (k === 0) hex.moveTo(Math.sin(t) * 28.85, Math.cos(t) * 20.8)
        else hex.lineTo(Math.sin(t) * 28.85, Math.cos(t) * 20.8)
      }
      hex.closePath()
      const hexGrad = c.createLinearGradient(-22, -15, 22, 15)
      hexGrad.addColorStop(0, '#c6b7a3')
      hexGrad.addColorStop(0.07, '#a69b8c')
      hexGrad.addColorStop(0.94, '#978c7e')
      hexGrad.addColorStop(1, '#75685a')
      // Villarroel: staggered six-sided concrete sets up to the tracks.
      for (let j = -1; j <= 16; j++)
        for (let i = -1; i <= 10; i++) {
          const x = i * 51.2 + (j & 1) * 25.6,
            y = j * 32
          c.save()
          c.translate(x, y)
          c.fillStyle = hexGrad
          c.fill(hex)
          c.fillStyle = 'rgba(57,41,22,' + r() * 0.119 + ')'
          c.fill(hex)
          c.restore()
        }
      weather(c, 512, r, [
        [9, 0.081],
        [27, 0.072],
        [116, 0.076],
        [237, 0.087],
      ])
      grit(c, 512, 512, r, 43)
    },
    true,
  )
}

function roadwayAtlas(rects) {
  const layout = [
    [0, 0, 0, 122, 679],
    [1, 124, 0, 122, 679],
    [2, 248, 0, 122, 679],
    [3, 372, 0, 122, 679],
    [4, 498, 0, 254, 680],
    [5, 756, 0, 254, 680],
    [6, 0, 684, 336, 336],
    [7, 347, 690, 215, 332],
    [8, 570, 686, 452, 334],
  ]
  for (const [id, x, y, w, h] of layout) {
    rects[id] = [
      (x + 0.5) / 1024,
      1 - (y + h - 0.5) / 1024,
      (x + w - 0.5) / 1024,
      1 - (y + 0.5) / 1024,
    ]
  }
  return lazyTexture(1024, 1024, (c) => {
    const r = random(97311 ^ 0x5a5a)
    function cell(id, paint) {
      const [, x, y, w, h] = layout[id]
      c.save()
      c.translate(x, y)
      c.beginPath()
      c.rect(0, 0, w, h)
      c.clip()
      paint(w, h)
      c.restore()
    }
    // Pre-baked 122×170 paint-wear mask stamped via destination-out instead of 19.6k individual rects.
    const wearMask = document.createElement('canvas')
    wearMask.width = 122
    wearMask.height = 170
    const wc = wearMask.getContext('2d')
    const pHalf = new Path2D(),
      pStrong = new Path2D(),
      pCluster = new Path2D()
    for (let k = 0; k < 905; k++) {
      const edge = k % 4 === 0
      const x = edge ? (k % 8 === 0 ? 116 : 0) : r() * 122
      ;(r() > 0.5 ? pHalf : pStrong).rect(
        x,
        r() * 170,
        0.74 + r() ** 3 * (edge ? 12 : 4),
        1 + r() ** 4 * 12,
      )
    }
    for (let k = 0; k < 12; k++) {
      const x = r() * 122,
        y = r() * 170
      for (let j = 0; j < 27; j++)
        pCluster.rect(x + r() * 9, (y + r() * 29) % 170, 1 + r() * 2, 1 + r() * 8)
    }
    wc.fillStyle = '#0007'
    wc.fill(pHalf)
    wc.fillStyle = '#000c'
    wc.fill(pStrong)
    wc.fillStyle = '#000a'
    wc.fill(pCluster)

    // Faded longitudinal strokes, holes and irregular edges of old road paint.
    for (let i = 0; i < 4; i++)
      cell(i, (w, h) => {
        c.fillStyle = '#fffef2'
        c.fillRect(3, 3, w - 6, h - 6)
        const sA = new Path2D(),
          sB = new Path2D()
        for (let k = 0; k < 123; k++) {
          ;(r() > 0.57 ? sA : sB).rect(r() * w, 0, 0.64 + r() ** 4 * 3.2, h)
        }
        c.fillStyle = '#43382c0d'
        c.fill(sA)
        c.fillStyle = '#4c403113'
        c.fill(sB)
        c.globalCompositeOperation = 'destination-out'
        for (let j = 0; j < 46; j++) {
          c.fillStyle = 'rgba(0,0,0,' + r() * 0.31 + ')'
          const x = r() * w,
            y = r() * h
          c.fillRect(x, y, r() * 7, 29 + r() * 329)
        }
        const flipX = (i & 1) !== 0
        const flipY = (i & 2) !== 0
        const yOff = (i * 43) % 170
        c.save()
        if (flipX) {
          c.translate(w, 0)
          c.scale(-1, 1)
        }
        if (flipY) {
          c.translate(0, h)
          c.scale(1, -1)
        }
        for (let y = -yOff; y < h; y += 170) c.drawImage(wearMask, 0, y)
        c.restore()
      })
    // Paired traces of tyres, plus dark dust in the gutter.
    for (const id of [4, 5])
      cell(id, (w, h) => {
        const g = c.createLinearGradient(0, 0, w, 0)
        if (id === 4) {
          g.addColorStop(0, '#302b2300')
          g.addColorStop(0.18, '#302b2322')
          g.addColorStop(0.42, '#302b2300')
          g.addColorStop(0.6, '#302b2300')
          g.addColorStop(0.82, '#302b2322')
          g.addColorStop(1, '#302b2300')
        } else {
          g.addColorStop(0, '#18100b00')
          g.addColorStop(0.39, '#271d1418')
          g.addColorStop(0.86, '#392e254b')
          g.addColorStop(1, '#24191403')
        }
        c.fillStyle = g
        c.fillRect(0, 0, w, h)
        c.globalCompositeOperation = 'source-atop'
        const lightStreak = new Path2D(),
          darkStreak = new Path2D()
        for (let k = 0; k < 1330; k++) {
          ;(r() > 0.5 ? lightStreak : darkStreak).rect(
            r() * w,
            r() * h,
            1 + r() * 3,
            4 + r() ** 2 * 98,
          )
        }
        c.fillStyle = '#bea78948'
        c.fill(lightStreak)
        c.fillStyle = '#28222238'
        c.fill(darkStreak)
        c.globalCompositeOperation = 'destination-in'
        const f = c.createLinearGradient(0, 0, 0, h)
        f.addColorStop(0, '#0000')
        f.addColorStop(0.13, '#000')
        f.addColorStop(0.84, '#000')
        f.addColorStop(1, '#0000')
        c.fillStyle = f
        c.fillRect(0, 0, w, h)
      })
    // Cast-iron access cover, with a toothed ring and diagonal grip pattern.
    cell(6, () => {
      c.translate(168, 168)
      const circle = (size, col) => {
        c.beginPath()
        c.arc(0, 0, size, 0, 2 * Math.PI)
        c.fillStyle = col
        c.fill()
      }
      circle(164, '#312d265b')
      circle(153, '#443b31')
      circle(144, '#7d7669')
      circle(138, '#2b2825')
      circle(132, '#655e54')
      c.rotate(0.59)
      c.save()
      c.clip()
      const studDark = new Path2D(),
        studLight = new Path2D()
      for (let i = -7; i <= 7; i++)
        for (let j = -7; j <= 7; j++) {
          studDark.rect(i * 21 - 8, j * 21 - 7, 14, 14)
          studLight.rect(i * 21 - 8, j * 21 + 5, 14, 3)
        }
      c.fillStyle = '#403837'
      c.fill(studDark)
      c.fillStyle = '#b0a492'
      c.fill(studLight)
      c.restore()
      circle(62, '#372e27')
      circle(56, '#777165')
      c.fillStyle = '#403837'
      c.font = 'bold 22px Arial'
      c.textAlign = 'center'
      c.fillText('ORURO', 0, 7)
      for (let i = 0; i < 12; i++) {
        c.rotate(Math.PI / 6)
        c.fillRect(-3, 140, 7, 7)
      }
    })
    cell(7, (w, h) => {
      c.fillStyle = '#453e36'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#796e5f'
      c.fillRect(6, 6, w - 12, h - 12)
      c.fillStyle = '#221e19'
      c.fillRect(13, 14, w - 26, h - 28)
      for (let j = 0; j < 11; j++) {
        c.fillStyle = '#655c50'
        c.fillRect(12, 34 + j * 26, w - 24, 9)
        c.fillStyle = '#928a7c'
        c.fillRect(12, 34 + j * 26, w - 24, 3)
      }
      c.fillStyle = '#7a7065'
      c.fillRect(98, 12, 14, h - 24)
    })
    // Individual oil and bitumen repairs break up the base ground repeat.
    cell(8, () => {
      for (let i = 0; i < 83; i++) {
        const x = 206 + (r() - 0.5) * 237,
          y = 161 + (r() - 0.5) * 131,
          size = r() ** 3 * 84 + 2
        const g = c.createRadialGradient(x, y, 0, x, y, size)
        g.addColorStop(0, '#251b1443')
        g.addColorStop(0.67, '#30231b19')
        g.addColorStop(1, '#372a2000')
        c.fillStyle = g
        c.fillRect(x - size, y - size, 2 * size, 2 * size)
      }
      const oilA = new Path2D(),
        oilB = new Path2D()
      for (let i = 0; i < 138; i++) {
        ;(r() > 0.41 ? oilA : oilB).rect(
          37 + r() * 345,
          19 + r() * 279,
          1 + r() ** 3 * 4,
          1 + r() ** 3 * 7,
        )
      }
      c.fillStyle = '#2e231b63'
      c.fill(oilA)
      c.fillStyle = '#64524474'
      c.fill(oilB)
    })
    grit(c, 1024, 1024, r, 52)
  })
}

// Shared metres, bay count, spacing, angle and unoccupied spaces around the plaza.
export const plazaBays = [
  [2120.17, 25, 2.749, 1.36, [6, 11, 12, 17, 23]],
  [2212.95, 26, 2.661, 1.321, [1, 5, 9, 13, 17, 21, 24]],
  [2309.91, 26, 2.559, 1.379, [2, 7, 8, 11, 12, 13, 16, 19, 20, 24]],
]

// Ground decals are one draw call, independent of both cars and carnival mode.
export function createStreetSurface(scene, marcasCentro) {
  const rects = [],
    r = random(97311),
    atlas = roadwayAtlas(rects, r)
  const positions = [],
    uv = [],
    colors = [],
    indices = [],
    col = new T.Color()
  function stamp(id, m, d, w, h, color = 0xffffff, turn = 0) {
    const p = sample(m)
    stampAt(id, p.x+d*Math.cos(p.yaw), p.z-d*Math.sin(p.yaw), p.yaw+turn, w, h, color)
  }
  function stampAt(id, x, z, a, w, h, color) {
    const u = Math.cos(a), v = Math.sin(a), n = positions.length / 3
    const [l, b, t, f] = rects[id]
    const y = id < 4 ? 0.005 : id < 6 ? 0.002 : 0.006
    col.set(color)
    for (const [i, j] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      positions.push(x + (i * u * w + j * v * h) * 0.5, y, z + (j * u * h - i * v * w) * 0.5)
      colors.push(col.r, col.g, col.b)
      uv.push(i === -1 ? l : t, j === -1 ? b : f)
    }
    indices.push(n, n + 2, n + 1, n, n + 3, n + 2)
  }
  for (let m = 9; m < 2830; m += 14.1) {
    const { left, right } = profileAt(m)
    if ((m > 2189 && m < 2216) || (m > 2288 && m < 2308)) continue
    // Pasada la avenida las calzadas de hasta diez metros llevan un solo eje.
    const eje = m > 1490 ? 5 : 4.2
    for (const s of [-1, 1]) {
      const edge = s > 0 ? left : right
      if (!nodes.some((n) => Math.abs(n.meter - m) < 10))
        stamp(5, m, s * (edge - 0.562), s * 1.071, 15.7)
      if (edge < eje && s === 1) continue
      const offset = edge < eje ? 0.047 : s * (edge > 9 ? 4.72 : 1.844)
      stamp(4, m, offset + (r() - 0.5) * 0.16, 2.28, 16.9)
    }
    if (r() > 0.44)
      stamp(
        8,
        m + r() * 7,
        (r() - 0.5) * 4,
        0.56 + r() * 2.33,
        0.74 + r() * 1.56,
        0xffffff,
        r() * 6,
      )
  }
  for (let m = 31; m < 2830; m += 49 + r() * 33) {
    const { left, right } = profileAt(m)
    if ((m > 2190 && m < 2216) || (m > 2287 && m < 2308)) continue
    const s = r() > 0.5 ? -1 : 1
    stamp(7, m, s * ((s > 0 ? left : right) - 0.42), 0.369, 0.749)
    if (r() > 0.41) stamp(6, m + r() * 8, s * 1.14, 0.817, 0.817, 0xe7ded7, r() * 6)
  }
  for (const [start, count, step, angle] of plazaBays) {
    for (let i = 0; i <= count; i++) {
      const m = start + step * (i - 0.5)
      stamp(i % 4, m, 3.695, 0.084, 4.91, 0xebe5d8, angle)
      if (i < count) stamp(i % 4, m + step * 0.5 - 0.532, 1.341, 0.091, step * 0.746, 0xece5d7)
    }
  }
  // Crossing of the north arm of Presidente Montes at the corner bank. The route
  // turns at this junction, so the stripes follow the axis of the side street.
  const montes = (d, s) => [-1036.1 + d * 0.962 - s * 0.273, 1138 + d * 0.273 + s * 0.962, -0.2765]
  for (let i = 0; i < 6; i++)
    stampAt(i % 4, ...montes((i - 2.5) * 0.79 - 0.1, 0), 0.407, 2.459, 0xe3dfd2)
  stampAt(0, ...montes(-0.1, -1.92), 4.7, 0.249, 0xebe7dc)
  const crossings = nodes.slice(1, 11).map((n) => n.meter - 8.5)
  crossings.push(546.84, 669.71, 764.46, 1092.73, 2401.6)
  for (const m of crossings) {
    // Los pasos de las ochavas se trazan de bordillo a bordillo en pintarPlaza.
    if (m > 2189 && m < 2392) continue
    if (Math.abs(m - 1681.8) < 0.5 || (m > 195 && m < 1495)) continue
    const { left, right } = profileAt(m)
    for (let i = -Math.floor((right - 0.61) / 0.837); i <= Math.floor((left - 0.61) / 0.837); i++)
      stamp(
        Math.floor(r() * 4),
        m,
        i * 0.837,
        0.447,
        2.746,
        r() > 0.5 ? 0xf7efe2 : 0xeee5d8,
        r() * 0.014 - 0.007,
      )
    const span = (left + right - 0.85) / 4
    for (let i = 0; i < 4; i++)
      stamp(
        Math.floor(r() * 4),
        m - 2.053,
        -right + 0.425 + (i + 0.5) * span,
        0.276,
        span + 0.04,
        0xede5dc,
        Math.PI * 0.5,
      )
  }
  pintarPlaza(stampAt)
  if (marcasCentro) marcasCentro(stampAt)
  const marcasSeis = marcasSeisAgosto(scene, stamp, r, stampAt)
  divideGrade(positions, indices, uv, colors)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const mat = new T.MeshLambertMaterial({
    map: atlas,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -0.65,
    polygonOffsetUnits: -1,
  })
  const markings = new T.Mesh(geometry, mat)
  markings.name = 'Pintura vial y desgaste'
  markings.receiveShadow = true
  markings.renderOrder = -6
  scene.add(markings)
  const q = sample(189.2),
    map = pavers()
  map.repeat.set(6.2, 6.91)
  const surface = new T.Mesh(
    new T.PlaneGeometry(21.25, 29.52).rotateX(-Math.PI / 2),
    new T.MeshLambertMaterial({
      map,
      polygonOffset: true,
      polygonOffsetUnits: -1,
      polygonOffsetFactor: -0.3,
    }),
  )
  surface.position.set(q.x, 0.001, q.z)
  surface.rotation.y = q.yaw
  surface.receiveShadow = true
  scene.add(surface)
  return {
    dispose() {
      marcasSeis.dispose()
      for (const obj of [markings, surface]) {
        obj.removeFromParent()
        obj.geometry.dispose()
        obj.material.map.dispose()
        obj.material.dispose()
      }
    },
  }
}

// Common exposed medianeras: brick courses and grey mortar between concrete beams.
// Multiplying the map by a vertex tint gives differently weathered clay and plaster.
export const masonrySurface = () =>
  lazyTexture(
    1024,
    1024,
    (c) => {
      const r = random(57155)
      c.fillStyle = '#b9aba4'
      c.fillRect(0, 0, 1024, 1024)
      const tones = Array.from(
        { length: 16 },
        () => 'hsl(' + (18 + r() * 10) + ', ' + (5 + r() * 11) + '%, ' + (72 + r() * 22) + '%)',
      )
      const buckets = tones.map(() => new Path2D())
      const shade = new Path2D()
      for (let j = 0; j < 48; j++) {
        const y = (j * 1024) / 48
        const shift = (j % 2) * 0.5
        for (let i = -1; i < 24; i++) {
          const x = (1024 * (i + shift)) / 24
          buckets[(r() * 16) | 0].rect(x, y, 41.6, 20.1)
          shade.rect(x, y, 41.6, 2)
          if (r() < 0.4) shade.rect(x + r() * 30, y + r() * 8, 5 + r() * 6, 0.9)
        }
      }
      for (let k = 0; k < 16; k++) {
        c.fillStyle = tones[k]
        c.fill(buckets[k])
      }
      c.fillStyle = '#44272019'
      c.fill(shade)
      for (const y of [0, 512]) {
        c.fillStyle = '#cbc8c4'
        c.fillRect(0, y, 1024, 32)
        c.fillStyle = '#584a4359'
        c.fillRect(0, y + 32, 1024, 3)
        c.fillRect(0, y, 1024, 1.5)
        c.fillStyle = '#5440330b'
        c.beginPath()
        for (let j = 0; j < 62; j++) c.rect(r() * 1024, y + 18, r() * 12, r() * 165)
        c.fill()
      }
      for (const x of [0, 488]) {
        c.fillStyle = '#d6d2cc'
        c.fillRect(x, 0, 32, 1024)
        c.fillStyle = '#54423830'
        c.fillRect(x + 31.5, 0, 2, 1024)
      }
      grit(c, 1024, 1024, r, 31)
    },
    true,
  )
