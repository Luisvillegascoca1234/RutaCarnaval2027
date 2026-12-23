import * as T from 'three'
import { isPhone } from './gpuMemory'
import { sample, profileAt, random } from './path'
import { divideGrade } from './grade'

const { cos, sin, PI } = Math

// Señalización horizontal diaria de la Av. 6 de Agosto (Villarroel a Bolívar):
// líneas discontinuas blancas, pasos de cebra abiertos ante la vía férrea,
// líneas de parada, «PARE», rombo amarillo escolar y flechas de giro.

// Cruces donde se interrumpe la línea de carril discontinua.
export const cruces = [204, 292, 416, 558, 673, 755, 786, 901, 929, 1026, 1093, 1223, 1319, 1384, 1490]

function atlasSimbolos() {
  const s = isPhone() ? 0.5 : 1
  const cv = document.createElement('canvas')
  cv.width = cv.height = 512 * s
  const c = cv.getContext('2d')
  if (s !== 1) c.scale(s, s)
  const r = random(6082026)

  function desgastar(x0, y0, w, h, n = 420) {
    c.save()
    c.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < n; i++) {
      c.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.24})`
      c.fillRect(x0 + r() * w, y0 + r() * h, 1 + r() * 5, 1 + r() * 7)
    }
    c.restore()
  }

  // Cuadrante (0,0): «PARE» en pintura vial blanca alargada.
  c.save()
  c.fillStyle = '#ece9e1'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.translate(128, 128)
  c.scale(1.02, 2.05)
  c.font = '900 84px Arial, sans-serif'
  c.fillText('PARE', 0, 3, 228)
  c.restore()
  desgastar(0, 0, 256, 256, 360)

  // Cuadrante (256,0): rombo amarillo de cruce escolar/peatonal con siluetas.
  c.save()
  c.translate(384, 128)
  c.beginPath()
  c.moveTo(0, -114)
  c.lineTo(114, 0)
  c.lineTo(0, 114)
  c.lineTo(-114, 0)
  c.closePath()
  c.fillStyle = 'rgba(202, 158, 42, 0.19)'
  c.fill()
  c.strokeStyle = '#d9ac36'
  c.lineWidth = 14
  c.stroke()
  // Borde interior fino.
  c.beginPath()
  c.moveTo(0, -94)
  c.lineTo(94, 0)
  c.lineTo(0, 94)
  c.lineTo(-94, 0)
  c.closePath()
  c.strokeStyle = '#c99c2c'
  c.lineWidth = 4
  c.stroke()
  // Dos siluetas caminando dentro del rombo, como en la foto del tren.
  c.fillStyle = '#daae38'
  const silueta = (ox, oy, sc) => {
    c.save()
    c.translate(ox, oy)
    c.scale(sc, sc)
    c.beginPath()
    c.arc(0, -34, 10.5, 0, PI * 2)
    c.fill()
    // Torso y mochila
    c.beginPath()
    c.roundRect(-10, -21, 20, 31, 5)
    c.fill()
    // Piernas en paso
    c.lineWidth = 9
    c.lineCap = 'round'
    c.strokeStyle = '#daae38'
    c.beginPath()
    c.moveTo(-4, 8)
    c.lineTo(-15, 38)
    c.moveTo(5, 8)
    c.lineTo(16, 36)
    c.stroke()
    // Brazos
    c.lineWidth = 7.5
    c.beginPath()
    c.moveTo(-8, -14)
    c.lineTo(-22, 4)
    c.moveTo(8, -14)
    c.lineTo(22, 0)
    c.stroke()
    c.restore()
  }
  silueta(-21, 4, 0.96)
  silueta(22, 10, 0.8)
  c.restore()
  desgastar(256, 0, 256, 256, 460)

  // Cuadrante (0,256): flecha curva de giro a la derecha.
  c.save()
  c.translate(0, 256)
  c.fillStyle = '#ebe8e0'
  c.strokeStyle = '#ebe8e0'
  c.lineCap = 'butt'
  c.lineWidth = 28
  c.beginPath()
  c.moveTo(92, 240)
  c.lineTo(92, 146)
  c.quadraticCurveTo(92, 82, 154, 78)
  c.lineTo(176, 78)
  c.stroke()
  // Punta de flecha hacia la derecha.
  c.beginPath()
  c.moveTo(234, 78)
  c.lineTo(164, 34)
  c.lineTo(164, 122)
  c.closePath()
  c.fill()
  c.restore()
  desgastar(0, 256, 256, 256, 360)

  // Cuadrante (256,256): flecha recta de frente.
  c.save()
  c.translate(256, 256)
  c.fillStyle = '#ebe8e0'
  c.fillRect(112, 92, 32, 148)
  c.beginPath()
  c.moveTo(128, 18)
  c.lineTo(74, 106)
  c.lineTo(182, 106)
  c.closePath()
  c.fill()
  c.restore()
  desgastar(256, 256, 256, 256, 320)

  const tex = new T.CanvasTexture(cv)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export function marcasSeisAgosto(scene, stamp, r, stampAt) {
  // 1. Líneas discontinuas blancas de carril en ambas calzadas (despejando
  // cruces, «PARE» y rombos escolares para no pisar la pintura).
  const sinLinea = [
    [392, 439],
    [525, 588],
    [649, 695],
    [885, 950],
    [1003, 1047],
  ]
  for (let m = 208; m < 1312; m += 6.8) {
    if (cruces.some((c) => Math.abs(c - m) < 13.5)) continue
    if (sinLinea.some(([a, b]) => m >= a && m <= b)) continue
    const gastado = m > 1225
    const col = gastado ? 0xc8c5bd : r() > 0.5 ? 0xebe8e0 : 0xe0ddd4
    // Calzada este (sentido norte): centrada entre la vía férrea y el bordillo este,
    // empalmando de +0,6 m junto a Jach'a Flores a +5,15 m al sur de m 335.
    const tEste = Math.max(0, Math.min(1, (m - 285) / 50))
    stamp(Math.floor(r() * 4), m, 0.6 + 4.55 * tEste, 0.14, 3.1, col)
    if (m > 310) {
      const tOeste = Math.max(0, Math.min(1, (m - 310) / 14))
      stamp(Math.floor(r() * 4), m, -6.5 + 1.15 * tOeste, 0.14, 3.1, col)
    }
  }
  // Línea discontinua central en la calzada oeste junto a la Plazuela Jach'a Flores.
  if (stampAt) {
    for (let z = 198; z <= 268; z += 6.8) {
      const x = -85.5 - (z - 191) * 0.04
      const col = r() > 0.5 ? 0xebe8e0 : 0xe0ddd4
      stampAt(Math.floor(r() * 4), x, z, -0.04, 0.14, 3.1, col)
    }
  }

  // 2. Pasos de cebra y líneas de parada respetando la franja de la vía férrea.
  const cebra = (m, lados = [-1, 1], tenue = false) => {
    const { left, right } = profileAt(m)
    for (const s of lados) {
      const limite = (s > 0 ? left : right) - 0.65
      for (let d = 2.05; d <= limite; d += 0.86) {
        const col = tenue ? 0xcac6bc : r() > 0.5 ? 0xf2eee6 : 0xe6e1d7
        stamp(Math.floor(r() * 4), m, s * d, 0.44, 2.85, col, (r() - 0.5) * 0.012)
      }
    }
  }
  const parada = (m, s, tenue = false) => {
    const { left, right } = profileAt(m)
    const inicio = 1.9
    const fin = (s > 0 ? left : right) - 0.55
    const ancho = fin - inicio
    const piezas = 2
    const paso = ancho / piezas
    const col = tenue ? 0xcbc7be : 0xeeeae1
    for (let i = 0; i < piezas; i++) {
      stamp(
        Math.floor(r() * 4),
        m,
        s * (inicio + (i + 0.5) * paso),
        0.34,
        paso + 0.04,
        col,
        PI * 0.5,
      )
    }
  }

  // Cruce de Aroma y bocacalle transversal este según las vistas de calle reales
  // (calzada oeste al norte y al sur de Aroma, bocacalle Aroma oeste y transversal este).
  if (stampAt) {
    const cebraMundo = (x0, z0, dx, dz, n, yaw, ancho = 0.43, largo = 2.75) => {
      for (let i = 0; i < n; i++) {
        const t = n > 1 ? i / (n - 1) - 0.5 : 0
        const col = r() > 0.5 ? 0xf0ece3 : 0xe4dfd5
        stampAt(
          Math.floor(r() * 4),
          x0 + dx * t,
          z0 + dz * t,
          yaw + (r() - 0.5) * 0.012,
          ancho,
          largo,
          col,
        )
      }
    }
    // Calzada oeste al norte de Aroma, junto a la placa sur de la plazuela.
    cebraMundo(-88.9, 274.5, 5.8, -0.23, 8, -0.04, 0.42, 2.7)
    // Calzada oeste al sur de Aroma, deteniéndose ante el triángulo de adoquín raso.
    cebraMundo(-90.3, 288.2, 6.4, -0.82, 8, -0.13, 0.44, 2.85)
    // Bocacalle oeste de la calle Aroma.
    cebraMundo(-96.0, 279.5, -0.35, 4.9, 7, PI * 0.5 + 0.02, 0.42, 2.6)
    // Bocacalle transversal este (junto a la esquina verde y blanca).
    cebraMundo(-80.2, 325.4, -1.0, 4.8, 7, PI * 0.5 - 0.25, 0.42, 2.65)
  }

  for (const [mN, mS] of [
    [405.5, 426], // Rodríguez
    [547.5, 567.5], // León (U.E. 10 de Febrero)
    [662.5, 682.5], // 1.º de Noviembre
    [1016.5, 1035.5], // Caro
    [1081.5, 1107.5], // Av. del Ejército
    [1213.5, 1232.5], // Ayacucho
  ]) {
    cebra(mN, [-1, 1])
    parada(mN - 2.4, -1)
    cebra(mS, [-1, 1])
    parada(mS + 2.4, 1)
  }
  // Herrera es un cruce escalonado (oeste en 755, este en 786).
  cebra(747, [-1])
  parada(744.6, -1)
  cebra(794, [1])
  parada(796.4, 1)
  // Montesinos (pasarela) y cruce escolar U.E. Mario Flores (foto del tren).
  cebra(891, [-1, 1])
  parada(888.6, -1)
  cebra(930.5, [-1, 1])
  parada(928.1, -1)
  parada(932.9, 1)
  // Zona de feria hacia Junín y Adolfo Mier (pasos más gastados).
  cebra(1312, [-1, 1], true)
  cebra(1378, [-1, 1], true)

  // 3. Símbolos pintados sobre el asfalto: «PARE», rombo amarillo y flechas.
  const positions = [],
    uv = [],
    colors = [],
    indices = []
  const quads = [
    [0.01, 0.49, 0.51, 0.99], // 0: PARE
    [0.51, 0.99, 0.51, 0.99], // 1: rombo amarillo
    [0.01, 0.49, 0.01, 0.49], // 2: flecha curva derecha
    [0.51, 0.99, 0.01, 0.49], // 3: flecha recta
  ]
  const rgb = new T.Color()

  // dir = +1 sentido sur (calzada oeste), dir = -1 sentido norte (calzada este).
  function simbolo(tipo, m, d, ancho, largo, dir, flipX = false, tint = 0xffffff) {
    const p = sample(m)
    const fx = dir * sin(p.yaw),
      fz = dir * cos(p.yaw)
    const rx = -dir * cos(p.yaw),
      rz = dir * sin(p.yaw)
    const cx = p.x + d * cos(p.yaw),
      cz = p.z - d * sin(p.yaw)
    const hw = ancho * 0.5,
      hl = largo * 0.5
    const y = 0.011
    const n = positions.length / 3
    for (const [sr, sf] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      positions.push(cx + sr * hw * rx + sf * hl * fx, y, cz + sr * hw * rz + sf * hl * fz)
    }
    const [u0, u1, v0, v1] = quads[tipo]
    const a = flipX ? u1 : u0,
      b = flipX ? u0 : u1
    uv.push(a, v0, b, v0, b, v1, a, v1)
    rgb.set(tint)
    for (let i = 0; i < 4; i++) colors.push(rgb.r, rgb.g, rgb.b)
    indices.push(n, n + 1, n + 2, n, n + 2, n + 3)
  }

  // Rombo amarillo escolar y «PARE» ante U.E. Mario Flores (foto del tren) y U.E. 10 de Febrero.
  simbolo(1, 918.5, -5.3, 4.6, 5.5, 1)
  simbolo(0, 925.4, -5.3, 4.6, 2.2, 1)
  simbolo(0, 935.8, 5.1, 4.5, 2.2, -1)
  simbolo(1, 943.5, 5.1, 4.6, 5.5, -1)

  simbolo(1, 534.5, -5.3, 4.5, 5.4, 1)
  simbolo(0, 541.8, -5.3, 4.6, 2.2, 1)
  simbolo(0, 572.4, 5.1, 4.5, 2.2, -1)
  simbolo(1, 580.0, 5.1, 4.5, 5.4, -1)

  // «PARE» adicionales antes de pasos principales.
  for (const [m, d, dir] of [
    [400.0, -5.3, 1],
    [431.4, 5.1, -1],
    [657.0, -5.3, 1],
    [687.8, 5.1, -1],
    [1011.0, -5.3, 1],
    [1040.8, 5.1, -1],
  ])
    simbolo(0, m, d, 4.4, 2.1, dir)

  // Flechas de giro y de frente ante los cruces (Rodríguez, León, 1.º de Nov.,
  // Herrera, Caro, Av. del Ejército y Ayacucho).
  for (const [m, d, dir, tipo, flip = false] of [
    // Rodríguez (referencia foto nocturna)
    [437.5, 6.4, -1, 2],
    [437.5, 3.4, -1, 3],
    [394.0, -6.7, 1, 2],
    [394.0, -3.7, 1, 3],
    // León
    [587.0, 6.4, -1, 2],
    [587.0, 3.4, -1, 3],
    [526.5, -6.7, 1, 2],
    [526.5, -3.7, 1, 3],
    // 1.º de Noviembre
    [694.0, 6.4, -1, 2],
    [694.0, 3.4, -1, 3],
    [650.5, -6.7, 1, 2],
    [650.5, -3.7, 1, 3],
    // Herrera (flecha curva en calzada este y oeste)
    [802.5, 5.8, -1, 2],
    [802.5, 3.3, -1, 3],
    [738.0, -6.6, 1, 2],
    [738.0, -3.7, 1, 3],
    // Caro
    [1046.5, 6.2, -1, 2],
    [1046.5, 3.3, -1, 3],
    [1004.5, -6.6, 1, 2],
    [1004.5, -3.7, 1, 3],
    // Av. del Ejército
    [1116.0, 6.4, -1, 2],
    [1116.0, 3.6, -1, 3],
    [1072.0, -6.6, 1, 2],
    [1072.0, -3.7, 1, 3],
    // Ayacucho
    [1240.0, 5.8, -1, 2],
    [1240.0, 3.3, -1, 3],
    [1204.5, -6.5, 1, 2],
  ])
    simbolo(tipo, m, d, 2.3, 4.3, dir, flip)

  divideGrade(positions, indices, uv, colors)
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()

  const map = atlasSimbolos()
  const mat = new T.MeshLambertMaterial({
    map,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -0.8,
    polygonOffsetUnits: -1,
  })
  const mesh = new T.Mesh(geo, mat)
  mesh.name = 'Señalización vial Av. 6 de Agosto'
  mesh.receiveShadow = true
  mesh.renderOrder = -5
  scene.add(mesh)

  return {
    dispose() {
      scene.remove(mesh)
      geo.dispose()
      map.dispose()
      mat.dispose()
    },
  }
}
