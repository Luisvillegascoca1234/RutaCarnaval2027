import { AMBAR, goteo, pintarPlaza } from './frentePlaza'
import { marcasSeisAgosto } from './calzadaSeisAgosto'
import * as T from 'three'
import { ACEITE, Estampas } from './pisos/pintura'
import { materialEn } from './pisos/plano'
import { usoDeCruces } from './pisos/uso'
import * as rutaEste from './pisos/rutaEste'
import * as rutaOeste from './pisos/rutaOeste'
import * as ciudad from './pisos/ciudad'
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

// Shared metres, bay count, spacing, angle and unoccupied spaces around the plaza.
export const plazaBays = [
  [2120.17, 25, 2.749, 1.36, [6, 11, 12, 17, 23]],
  [2212.95, 26, 2.661, 1.321, [1, 5, 9, 13, 17, 21, 24]],
  [2309.91, 26, 2.559, 1.379, [2, 7, 8, 11, 12, 13, 16, 19, 20, 24]],
]

// Ground decals are one draw call, independent of both cars and carnival mode.
export function createStreetSurface(scene, marcasCentro) {
  const r = random(97311),
    e = new Estampas()
  const stampAt = (id, x, z, a, w, h, color) => e.poner(id, x, z, a, w, h, color)
  function stamp(id, m, d, w, h, color = 0xffffff, turn = 0) {
    const p = sample(m)
    e.poner(id, p.x + d * Math.cos(p.yaw), p.z - d * Math.sin(p.yaw), p.yaw + turn, w, h, color)
  }
  for (let m = 31; m < 2830; m += 49 + r() * 33) {
    const { left, right } = profileAt(m)
    if ((m > 2190 && m < 2216) || (m > 2287 && m < 2308)) continue
    const s = r() > 0.5 ? -1 : 1, tapa = r() > 0.41 && [r() * 8, r() * 6]
    // De la Villarroel a La Plata los pone rutaEste.js en su sitio.
    if (m > 200 && m < 2106) continue
    stamp(7, m, s * ((s > 0 ? left : right) - 0.42), 0.369, 0.749)
    if (tapa) stamp(6, m + tapa[0], s * 1.14, 1.02, 1.02, 0xffffff, tapa[1])
  }
  for (const [start, count, step, angle] of plazaBays) {
    for (let i = 0; i <= count; i++) {
      const m = start + step * (i - 0.5)
      stamp(i % 4, m, 3.695, 0.1, 4.91, AMBAR, angle)
      if (i === count) continue
      stamp(i % 4, m + step * 0.5 - 0.532, 1.341, 0.1, step * 0.746, 0xece5d7)
      goteo((...p) => stamp(ACEITE, m + step * 0.5 + p[0], 4.6 + p[1], p[2], p[3]), i + start)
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
  if (marcasCentro) marcasCentro(stampAt, e)
  const marcasSeis = marcasSeisAgosto(scene, stamp, r, stampAt)
  usoDeCruces(e, (x, z) => !materialEn(x, z))
  for (const zona of [rutaEste, rutaOeste, ciudad]) zona.marcas?.(e, stamp)
  const markings = e.malla('Pintura vial y desgaste', -6)
  scene.add(markings)
  return {
    dispose() {
      marcasSeis.dispose()
      markings.removeFromParent()
      markings.geometry.dispose()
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
