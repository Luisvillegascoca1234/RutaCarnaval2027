import { enPatiosNorte } from './octubreNorteTrazado'
import { enAndenAldana } from './aldanaTrazado'
import { enPatiosColegios } from './colegiosTrazado'
import { enPatiosZonas } from './zonas'
import { enPatiosBolivarOeste } from './bolivarOesteTrazado'
import { enMercadoLopez } from './mercadoLopezNaves'
import { enPatiosWashingtonNorte } from './colegioSucre'
import { enSolaresMercado } from './solaresMercado'
import { enHospital } from './patiosHospital'
import { enPatiosArceSur } from './patiosArceSur'
import { enCierreMuroLaPlata } from './muroLaPlata'
import { topeInterior } from './interioresBajos'
import { contornoPrevio } from './startBlocks'
import { seguirTrazado } from './seguirMuro'
import * as T from 'three'
import { isPhone } from './gpuMemory'
import { random, nearest, sample } from './path'

// All roof finishes share the façade atlas so the entire block still uses two draws.
function drawRoofs(c) {
  const r = random(551)
  for (let type = 0; type < 4; type++) {
    c.save()
    c.translate(512 * type, 1638)
    c.beginPath()
    c.rect(0, 0, 512, 410)
    c.clip()
    c.fillStyle = '#f9f6ef'
    c.fillRect(0, 0, 512, 410)
    if (type < 2) {
      // Courses of overlapping clay tiles, and corrugated zinc sheets.
      const period = type ? 7 : 11
      const stripHeight = type ? 130 : 26
      const rib = document.createElement('canvas')
      rib.width = period
      rib.height = 1
      const rc = rib.getContext('2d')
      const g = rc.createLinearGradient(0, 0, period, 0)
      g.addColorStop(0, '#3726276b')
      g.addColorStop(0.36, '#50433e0d')
      g.addColorStop(0.65, '#fffbf4a6')
      g.addColorStop(1, '#5a454c28')
      rc.fillStyle = g
      rc.fillRect(0, 0, period, 1)
      c.fillStyle = c.createPattern(rib, 'repeat')
      c.fillRect(0, 0, 512, 410)
      const w = type ? period * 6 : period
      const darkLine = new Path2D(),
        lightLine = new Path2D(),
        zincSeam = type ? new Path2D() : null
      for (let y = 0; y < 410; y += stripHeight) {
        for (let x = 0; x < 512; x += w) {
          c.fillStyle = 'rgba(79,37,12,' + r() * 0.16 + ')'
          c.fillRect(x, y, w, stripHeight)
          if (type) {
            for (let k = 0; k < 3; k++) zincSeam.rect(x + k * 14 + 2, y + 4, 2, 2.3)
          }
        }
        darkLine.rect(0, y, 512, type ? 1.6 : 3)
        lightLine.rect(0, y + 3, 512, 0.92)
      }
      c.fillStyle = '#2d191859'
      c.fill(darkLine)
      c.fillStyle = '#fffdee6e'
      c.fill(lightLine)
      if (type) {
        for (let x = 0; x < 512; x += w) zincSeam.rect(x, 0, 1.2, 410)
        c.fillStyle = '#663a2250'
        c.fill(zincSeam)
      }
    } else {
      // Weathered concrete terraces and translucent skylights.
      const cell = type === 2 ? 88 : 48
      if (type === 3) {
        c.fillStyle = '#6a8ca0'
        c.fillRect(0, 0, 512, 410)
      }
      const grid = new Path2D()
      for (let x = 0; x < 512; x += cell)
        for (let y = 0; y < 410; y += cell) {
          c.fillStyle = 'rgba(37,29,26,' + r() * 0.14 + ')'
          c.fillRect(x, y, cell, cell)
          grid.rect(x, y, cell, cell)
        }
      c.lineWidth = type === 2 ? 1.1 : 3
      c.strokeStyle = type === 2 ? '#635a5666' : '#deddd3'
      c.stroke(grid)
    }
    for (let i = 0; i < 200; i++) {
      c.fillStyle = 'rgba(47,24,11,' + r() * 0.06 + ')'
      c.fillRect(r() * 512, r() * 410, 1 + r() * 12, 1 + r() * 58)
    }
    for (const y of [0, 410]) {
      const edge = c.createLinearGradient(0, y, 0, y === 0 ? 25 : 385)
      edge.addColorStop(0, '#2a15134a')
      edge.addColorStop(1, '#2a151300')
      c.fillStyle = edge
      c.fillRect(0, y === 0 ? 0 : 385, 512, 25)
    }
    c.restore()
  }
}

export function roofAtlas(texture) {
  const scale = isPhone() ? 0.5 : 1
  const dim = 2048 * scale
  if (texture._drawFacades && !texture._baked) {
    const drawFacades = texture._drawFacades
    let canvas = null
    Object.defineProperty(texture.source, 'data', {
      configurable: true,
      enumerable: true,
      get() {
        if (!canvas) {
          texture._baked = true
          canvas = document.createElement('canvas')
          canvas.width = canvas.height = dim
          const c = canvas.getContext('2d')
          if (scale !== 1) c.scale(scale, scale)
          c.save()
          c.beginPath()
          c.rect(0, 0, 2048, 1638)
          c.clip()
          c.scale(1, 1638 / 2048)
          drawFacades(c)
          c.restore()
          drawRoofs(c)
        }
        return canvas
      },
      set(v) {
        canvas = v
      },
    })
    texture.addEventListener('dispose', () => {
      canvas = null
    })
    return texture
  }
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = dim
  const c = canvas.getContext('2d')
  if (scale !== 1) c.scale(scale, scale)
  c.drawImage(texture.image, 0, 0, 2048, 1638)
  drawRoofs(c)
  texture.image = canvas
  texture.needsUpdate = true
  return texture
}

export const clay = [0xc57551, 0xcc6247, 0xc36e58, 0xad5845, 0xcd7757, 0xc05e3e]
const zinc = [0xb8bcc1, 0xbcbab2, 0xa39d98, 0xd2cbbf, 0x899eab, 0x92b1be, 0xbb6346, 0xb88470]
const concrete = [0xb8afa1, 0xd6c4ac, 0xbdb7b2, 0xcab9b4]
const walls = [0xc68267, 0xcc8861, 0xce9578, 0x996650, 0xe6be95, 0xcfbba6, 0xd4b9ab]
const dark = new T.Color()
const color = new T.Color()
function pick(palette, r) {
  return palette[Math.floor(r() * palette.length)]
}

// Fit a sloped or flat cap over each lot. All local coordinates run from the street
// edge (depth 0) toward the courtyard (negative depths).
export function rooftop(models, faces, pt, w, dz, yaw, cylinder, west, cortes) {
  const { seed, h, width, warehouse } = w
  const r = random(seed ^ 0x699b)
  const kind = r()
  const surface =
    { tile: 0, zinc: 1, flat: 2 }[w.front?.roof] ??
    (warehouse ? 1 : kind < (west ? 0.49 : 0.27) ? 0 : kind < 0.71 ? 1 : 2)
  const sorteo = pick([clay, zinc, concrete][surface], r)
  const col = w.front?.losa ?? sorteo // canto de azotea observado
  color.set(col).multiplyScalar(0.92 + 0.17 * r())
  const base = h + 0.12 + r() * 0.16
  const s = width * 0.5
  const box = (x, y, z, sw, sh, sd, material) =>
    models.box(...pt(x, y, z), sw, sh, sd, material, yaw)
  if (w.front?.customRoof) return
  const edgeA = 0.33,
    edgeB = -dz - 0.33
  const xm = s + 0.08
  // Sobre las ochavas, seguir el mismo trapecio de las medianeras en
  // la fascia, el caballete y los dos faldones. El tanque queda dentro.
  const [izq,der]=cortes||[0,0]
  const borde=(x,z)=>x+(x<0?izq:-der)*Math.max(0,Math.min(1,-z/dz))
  const esquina=(x,y,z)=>pt(borde(x,z),y,z)
  if(cortes) {
    const ring=[[-xm,edgeA],[xm,edgeA],[xm,edgeB],[-xm,edgeB]]
    const vertex=(i,y)=>esquina(ring[i%4][0],y,ring[i%4][1])
    for(let i=0;i<4;i++)models.quad(vertex(i,h-.08),vertex(i+1,h-.08),vertex(i+1,base),vertex(i,base),color)
    models.quad(vertex(0,base),vertex(1,base),vertex(2,base),vertex(3,base),color)
    models.quad(vertex(3,h-.08),vertex(2,h-.08),vertex(1,h-.08),vertex(0,h-.08),color)
  }else box(0, (base + h - 0.08) / 2, -dz * 0.5, width + 0.12, base - h + 0.08, dz + 0.62, col)
  if (width < 3) return
  const plane = (a, b, ya, yb, type = surface, tint = color, lo = -xm, hi = xm) => {
    const u = type * 0.25
    faces.quad(
      esquina(hi, ya, a),
      esquina(lo, ya, a),
      esquina(lo, yb, b),
      esquina(hi, yb, b),
      tint,
      u + 0.001,
      u + 0.249,
      0.001,
      0.199,
    )
  }
  if (surface < 2) {
    const ridge = -dz * (0.44 + r() * 0.13)
    const top = base + (0.14 + r() * 0.12) * dz
    plane(edgeA, ridge, base, top)
    plane(edgeB, ridge, base, top)
    dark.copy(color).multiplyScalar(0.78)
    for (const x of [-xm, xm]) {
      models.quad(
        esquina(x, base, edgeB),
        esquina(x, base, edgeA),
        esquina(x, top, ridge),
        esquina(x, top, ridge),
        dark,
      )
    }
    const a=borde(-xm,ridge), b=borde(xm,ridge)
    box((a+b)/2, top, ridge, b-a, 0.13, 0.24, col)
    if(cortes)return
    if (surface === 1 && (warehouse || r() < 0.44)) {
      const shift = (r() - 0.5) * s
      const end = -dz * 0.34
      plane(
        -0.45,
        end,
        base + 0.065 + ((top - base) * (0.45 + edgeA)) / (edgeA - ridge),
        base + 0.065 + ((top - base) * (edgeA - end)) / (edgeA - ridge),
        3,
        color.set(0xeeeeee),
        shift - 1.21,
        shift + 1.21,
      )
    }
    if (!warehouse && r() < 0.35) {
      const x = (r() - 0.5) * width * 0.68
      box(x, base + 0.92, -1.26, 0.56, 1.94, 0.65, 0x995944)
      box(x, base + 1.89, -1.26, 0.69, 0.16, 0.77, 0xcdc6b8)
    }
  } else {
    plane(edgeA, edgeB, base + 0.012, base + 0.012)
    if (w.plainRoof || (cortes && w.front?.calle)) return
    const mano = pick(walls, r), trim = w.front?.pretil ?? mano
    if (cortes) {
      // Pretil sobre el mismo trapecio que las paredes.
      const planta = [[-s, 0.24], [s, 0.24], [s, edgeB + 0.09], [-s, edgeB + 0.09]], alto = base + 0.495
      dark.set(trim)
      planta.forEach((a, i) => {
        const b = planta[(i + 1) % 4], q = (p, k, y) => esquina(p[0] * (1 - k / s), y, p[1] + (p[1] > 0 ? -k : k))
        models.quad(q(a, 0, base), q(b, 0, base), q(b, 0, alto), q(a, 0, alto), dark)
        models.quad(q(a, 0, alto), q(b, 0, alto), q(b, 0.22, alto), q(a, 0.22, alto), dark)
        models.quad(q(a, 0.22, base), q(b, 0.22, base), q(b, 0.22, alto), q(a, 0.22, alto), dark)
      })
      return
    }
    for (const side of [-1, 1]) {
      box(side * (s - 0.12), base + 0.24, -dz * 0.5, 0.24, 0.51, dz + 0.46, trim)
      box(0, base + 0.24, -dz * 0.5 + side * (dz * 0.5 + 0.14), width, 0.51, 0.21, trim)
    }
    if (width < 6) return
    const side = r() < 0.5 ? -1 : 1
    const px = side * (s - 1.67)
    const pz = -dz + 1.55
    const canopy = r() < 0.45 ? 2.19 : 0.48
    box(px, base + canopy / 2, pz, 2.38, canopy, 2.32, 0xb69885)
    box(px, base + canopy, pz, 2.56, 0.16, 2.62, 0xd1cbc1)
    models.model(cylinder, ...pt(px, base + canopy + 0.9, pz), 0.79, 1.63, 0.79, 0x46505a)
    models.model(cylinder, ...pt(px, base + canopy + 1.76, pz), 0.51, 0.14, 0.51, 0x303338)
    if (r() < 0.38) {
      box(-px, base + 0.475, -2.1, 2.18, 0.96, 2.1, 0xada79a)
      plane(-0.94, -3.24, base + 0.84, base + 1.37, 3, color.set(0x8692ae), -px - 1.19, -px + 1.19)
    }
  }
}

// Infill is restricted to the non-walkable polygon, including its courtyard holes.
// Use its longest edge as the local axis, with a circular clearance test that keeps
// the full footprint away from streets regardless of their angle to the block.
// La malla se reparte sobre el trazado previo a la medida de los anchos, donde se
// anotaron los patios sin casas. Luego cada casa acompaña a su muro.
export function subdivide(actuales, inside, cell, seed) {
  const rings = actuales.map(contornoPrevio)
  let longest = 0,
    ox = 0,
    oz = 0,
    u = 0,
    v = 0
  const edges = []
  for (const ring of rings)
    for (let i = 0; i < ring.length; i++) {
      const [x, z] = ring[i],
        [a, b] = ring[(i + 1) % ring.length]
      const dx = a - x,
        dz = b - z,
        d = Math.hypot(dx, dz)
      if (d > 0.001) edges.push([x, z, dx / d, dz / d, d])
      if (d > longest) {
        longest = d
        ox = x
        oz = z
        u = dx / d
        v = dz / d
      }
    }
  if (longest < 9) return
  const tx = [],
    tz = []
  for (const [x, z] of rings[0]) {
    tx.push((x - ox) * u + (z - oz) * v)
    tz.push(-(x - ox) * v + (z - oz) * u)
  }
  const x0 = Math.min(...tx),
    z0 = Math.min(...tz)
  const width = Math.max(...tx) - x0,
    depth = Math.max(...tz) - z0
  const nx = Math.round((width - 9) / 12),
    nz = Math.round((depth - 9) / 11)
  if (nx <= 0 || nz <= 0) return
  const sw = (width - 9) / nx,
    sd = (depth - 9) / nz
  const r = random(seed)
  const safe = Math.hypot(sw, sd) * 0.5 + 0.15
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const a = x0 + 4.5 + (i + 0.5) * sw,
        b = z0 + 4.5 + (j + 0.5) * sd
      const x = ox + a * u - b * v,
        z = oz + a * v + b * u
      if (!inside(x, z, rings[0]) || rings.slice(1).some((h) => inside(x, z, h))) continue
      let clear = true
      for (const [ex, ez, eu, ev, d] of edges) {
        const along = Math.max(0, Math.min(d, (x - ex) * eu + (z - ez) * ev))
        const deltaX = x - ex - eu * along,
          deltaZ = z - ez - ev * along
        if (deltaX * deltaX + deltaZ * deltaZ < safe * safe) {
          clear = false
          break
        }
      }
      if (!clear) continue
      const rotate = r() < 0.34
      const [X, Z] = seguirTrazado(x, z)
      const semilla = 1 + Math.floor(r() * 1e8)
      // La que quedaría montada sobre un muro que ha avanzado, sobra.
      if (actuales !== rings && [-1, 1].some((p) => [-1, 1].some((q) => !inside(X + 0.45 * (p * sw * u - q * sd * v), Z + 0.45 * (p * sw * v + q * sd * u), actuales[0])))) continue
      cell(X, Z).yards.push({
        x: X,
        z: Z,
        previo: [x, z],
        u: rotate ? -v : u,
        v: rotate ? u : v,
        sw: rotate ? sd : sw,
        sd: rotate ? sw : sd,
        seed: semilla,
      })
    }
}

export function interior(models, faces, lot, leaves, cylinder) {
  const { u, v, sw, sd, seed, previo: [x, z] } = lot
  if (enAndenAldana(x,z) || enPatiosNorte(x,z) || enPatiosColegios(x,z) || enPatiosBolivarOeste(x,z) || enMercadoLopez(x,z) || enPatiosWashingtonNorte(x,z) || enSolaresMercado(x,z) || enHospital(x,z) || enPatiosArceSur(x,z) || enPatiosZonas(x,z) || enCierreMuroLaPlata(x,z)) return
  // Jardín rosado de Sucre, abierto detrás de su verja.
  if (Math.hypot(x+1149.27,z-1325.91)<1) return
  // Patio interior y cubierta a cuatro aguas de la esquina de Ballivián y Tarija.
  if (Math.hypot(x+907.88,z-1753.51)<2) return
  // Patio arbolado y cubierta a dos aguas del Museo de Arte Sacro.
  if (x> -794 && x< -746 && z>628 && z<655 || x> -795 && x< -779 && z>618 && z<678) return
  // El cobertizo rojo del patio ya se ve por encima de la tapia del Faro.
  if (Math.hypot(x+854.34,z-767.49)<1) return
  // Talleres y patios comunicados del recinto original de la FNI.
  if (x > -796 && x < -686 && z > 1745 && z < 1812) return
  if (x > -746 && x < -681 && z > 1712 && z < 1744) return
  // La torre de Economía y el solar de al lado enseñan la medianera entera.
  if(x> -634 && x< -618 && z>1058 && z<1068)return
  // Fachadas del solar de calamina y el patio del 480 sobre Aroma.
  if(z>240 && z<264 && (x> -640 && x< -587 || x> -485 && x< -447))return
  if(z>272 && z<295 && x> -616 && x< -561)return
  if(z>=295 && z<372 && x> -593-(z-295)*.143 && x< -562)return
  // El pabellón de Belzu y su sala histórica tienen patios abiertos.
  if (x > -604 && x < -501 && z > 131 && z < 164) return
  // El muro oriental del frontón se recorta sobre el patio de juego.
  if(x> -405 && x< -364 && z> -221 && z< -181)return
  // Casitas pareadas y patios de Barrientos.
  if(x> -321 && x< -271 && z> -318 && z< -273) return
  // El depósito de la CNS se ve sobre un patio sin casas interiores.
  if(x> -234 && x< -194 && z> -202 && z< -161) return
  if(x> -333 && x< -316 && z> -344 && z< -331) return
  // Retiro del Materno Infantil y taller de la esquina de Potosí.
  if (x>-318 && x< -255 && z> -212 && z< -166) return
  if (x> -336 && x<= -318 && z> -192 && z< -176) return
  // Edificio de esquina del BCP en Bolívar y Presidente Montes.
  if (Math.hypot(x + 1087.29, z - 1249.44) < 2) return
  // Ni el patio con cocheras del BNB ni el jardín del colegio de
  // Murguía tienen las viviendas interiores de una manzana corriente.
  if (Math.hypot(x+1019.23,z-1334.42)<15.915 ) return
  // Atrio abierto y nave de la Capilla San Francisco sobre la calle Bolívar.
  if (x > -874 && x < -852 && z > 1273 && z < 1291) return
  // Jardín, edificio anexo con campanario, atrio y nave de la Catedral de Oruro.
  const catX = (x + 939.25) * 0.9666 + (z - 1171.67) * 0.2564
  const catZ = -(x + 939.25) * 0.2564 + (z - 1171.67) * 0.9666
  if ((catX > -1 && catX < 31 && catZ < 0 && catZ > -23) || (catX >= 28 && catX < 54 && catZ < 0 && catZ > -47)) return
  // Dos canchas cubiertas y el patio entre las aulas de Jesús María.
  // Origen en el extremo norte del costado que da a Pagador.
  if(z>35 && z<127){
    const s=-.233*(x+247.38)+.972*(z-34.17)
    const d=-.972*(x+247.38)-.233*(z-34.17)
    if(s>13 && s<63 && d>5 && d<41)return
    if(s>64 && s<91 && d>4 && d<18)return
  }
  // Patios detrás de los hastiales blancos y las lucarnas de calamina.
  if(z>75 && z<122 && x+.24*z> -223 && x+.24*z< -197)return
  // Los dos jardines retranqueados al sur de Villarroel.
  if(z>177 && z<218 && x+.269*z> -252 && x+.269*z< -234)return
  // Taller de vehículos junto al mural del lado este de Pagador.
  if(z>352 && z<365 && x+.248*z> -230 && x+.248*z< -215)return
  // Los descansos de la escalera del 6 de Junio dan al patio de
  // Pagador. Evitar que una cubierta interior tape el segundo tramo.
  if(z>429 && z<454 && x+.248*z> -262 && x+.248*z< -240)return
  // El contrafrente de tierra de la obra de 1.º de Noviembre y la
  // cochera de Lira se ven desde la calle por los portones abiertos.
  if(x> -558 && x< -545 && z>641 && z<651)return
  if(z> -112 && z< -99 && x> -389 && x< -378)return
  // La cubierta de chapa de la casa esquinera de Herrera queda
  // continua hasta la obra contigua, sin una segunda cumbrera de teja.
  if (Math.hypot(x+598.93,z-714.83)<1) return
  // Desde el solar entre cinco arcos y el consultorio se ve la pared
  // de adobe del fondo, a ras del cobertizo.
  if (Math.hypot(x+597.13,z-662.55)<1) return
  // Los dos hastiales y el patio de Potosí tras la tapia de Lira.
  if (z > -118 && z < -34 && x+.1432*z > -373 && x+.1432*z < -349) return
  // Jardín del laboratorio y la entrada de calamina junto a Pagador.
  if (z > -117 && ((x > -261 && x < -236 && z < -96) ||
    (x > -306 && x < -255 && z < -104))) return
  if(x > -469 && x < -403 && z > -5 && z < 15) return
  // El claustro, la cubierta de aulas y el solar en construcción junto al 490.
  if(x> -498 && x< -429 && z>145 && z<183) return
  if(x> -481 && x< -458 && z>99 && z<116) return
  // Cancha del colegio España y el retiro de la casa opuesta.
  if(z>148 && z<195 && x+.118*z > -417 && x+.118*z < -386) return
  if(z>153 && z<177 && x > -395 && x < -306) return
  if(z>103 && z<125 && x > -361 && x < -320) return
  // Retiro entre la ACFO y el chalet de Potosí.
  if(z>188 && z<244 && x+.118*z > -375 && x+.118*z < -360) return
  if(z>271 && z<291 && x+.107*z > -380 && x+.107*z < -361) return
  if(z>406 && z<428 && x+.137*z > -395 && x+.137*z < -375) return
  const este=.95684*(x+1128.49)+.29072*(z-1425.61)
  const sur=.95684*(z-1425.61)-.29072*(x+1128.49)
  if(este>0 && este<82.5 && sur>0 && sur<27.3) return
  if (z > 40 && z < 162 && x + 0.26 * z < 0 && x + 0.26 * z > -45) return
  if (z > 0 && z < 47 && x + 0.26 * z > 8 && x + 0.26 * z < 45) {
    models.box(lot.x, 1.67, lot.z, sw, 3.24, sd, 0xa38f7b, Math.atan2(-v, u))
    return
  }
  if (x > -590 && x < -462 && z > 1290 && z < 1410) {
    const { meter } = nearest(x, z)
    if (meter > 1610 && meter < 1687 && z < sample(meter).z) {
      models.box(lot.x, 1.76, lot.z, sw + 0.03, 3.5, sd + 0.03, 0xa29b90, Math.atan2(-v, u))
      return
    }
  }
  const r = random(seed),
    yaw = Math.atan2(-v, u)
  const pt = (a, y, b) => [lot.x + a * u + b * v, y, lot.z + a * v - b * u]
  const box = (a, y, b, w, h, d, col) => models.box(...pt(a, y, b), w, h, d, col, yaw)
  const courtyard = r() < 0.235
  const w = sw * (courtyard ? 0.44 : 0.77 + 0.22 * r()),
    d = sd * (0.68 + 0.31 * r())
  // Al sur de la obra de Junín las crujías de Velasco son de una
  // planta. La cubierta del fondo queda por debajo del alero de teja.
  const trasPortales = z > 1251 && z < 1277 && x + .274*z > -136 && x + .274*z < -124
  // La calamina de la tintorería de Ayacucho cubre un ala baja
  // que continúa hacia el interior hasta el patio del portón.
  const trasTintoreria = z > 1099 && z < 1119 && x + .339*z > -232 && x + .339*z < -219
  // Tras una fachada baja ninguna casa interior sobresale hacia la calle.
  const tope = topeInterior(x, z)
  const libre =
    trasPortales || trasTintoreria || (x > -352 && x < -331 && z > 277 && z < 303)
      ? 2.943
      : x > -1034 && x < -1016 && z > 1120 && z < 1148
      ? 5.78
      : (r() < 0.52 ? 3.1 : r() < 0.81 ? 6.35 : 9.57) + r() * 0.53
  const h = Math.min(libre, tope)
  const cx = (sw - w) * 0.48,
    cz = (sd - d) * 0.5
  const col = pick(walls, r)
  box(cx, h * 0.5, cz, w, h, d, col)
  const flat = r() < 0.18
  const alza = flat ? 0 : 0.84 + 0.68 * r()
  const peak = h + (h < libre || tope < Infinity ? Math.min(alza, 0.75) : alza)
  const roof = r() < 0.52 ? 0 : 1
  color.set(pick(roof ? zinc : clay, r))
  const lo = cx - w * 0.5,
    hi = cx + w * 0.5
  const mid = cz + d * (r() - 0.5) * 0.18
  for (const side of [-1, 1]) {
    const edge = cz + side * d * 0.5
    faces.quad(
      pt(hi, h + 0.065, edge),
      pt(lo, h + 0.065, edge),
      pt(lo, peak + 0.065, mid),
      pt(hi, peak + 0.065, mid),
      color,
      roof * 0.25 + 0.001,
      roof * 0.25 + 0.249,
      0.001,
      0.199,
    )
    if (!flat) {
      const end = cx + side * w * 0.5
      models.quad(
        pt(end, h, cz - d * 0.5),
        pt(end, h, cz + d * 0.5),
        pt(end, peak + 0.065, mid),
        pt(end, peak + 0.065, mid),
        dark.set(col),
      )
    }
  }
  if (courtyard) {
    const tx = -sw * 0.27,
      tz = -sd * 0.04
    box(tx, 0.17, 0, sw * 0.5, 0.04, sd * 0.92, pick(concrete, r))
    if (r() < 0.63) {
      models.model(cylinder, ...pt(tx, 1.62, tz), 0.19, 3.2, 0.19, 0x694d3d)
      models.model(leaves, ...pt(tx, 3.6, tz), 2.31, 2.19, 2.47, 0x748247, yaw)
    } else box(tx, 1.52, -sd * 0.34, sw * 0.45, 3, sd * 0.26, pick(zinc, r))
  }
}
