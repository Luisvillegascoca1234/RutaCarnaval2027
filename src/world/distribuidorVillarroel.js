import * as T from 'three'
import { bridgeConcrete } from './textures'

// Coordenadas locales en metros. El eje +x va de Velasco a Backovic y
// -z apunta al costado de Sargento Flores. Los extremos se ajustan a las
// bocacalles del plano. Rasante, radios y apoyos se estiman de las fotos.
const origen = { x: -78, z: 172, yaw: -0.246 }
const ancho = 7.6,
  alto = 7.65,
  lados = [-1, 1]
const hormigon = 0xb4aea2,
  sombra = 0x837e76,
  canto = 0xd3cdbf
const calzada = 0x77797a,
  pintura = 0xf5f3e5,
  negro = 0x25282b,
  oro = 0xffbc19
const luz = new T.Color(2.4, 2.8, 3.1)

// Pendiente constante entre acuerdos parabólicos en la base y la coronación.
function rasante(t) {
  const k = 0.14
  const curva = t < k ? (t * t) / (2 * k) : t > 1 - k ? 1 - k - (1 - t) ** 2 / (2 * k) : t - k / 2
  return 0.028 + ((alto - 0.028) * curva) / (1 - k)
}
const desvio = (x) => 0.00184 * Math.min(0, x + 20) ** 2
const oblicuidad = 0.515
const escalaNorte = Math.hypot(1, oblicuidad)
const ejeNorte = (t) => -2 - oblicuidad * (t - ancho)
const altura = (x, z) =>
  z < -24
    ? rasante(Math.min(1, (94 + z) / 70))
    : rasante(Math.min(1, (x + 82) / 66, (137 - x) / 95))
const principal = (x, d, h = 0) => [x, altura(x, 0) + h, d + desvio(x)]
const salida = (t, d, h = 0) => [ejeNorte(t) + d * escalaNorte, altura(0, -t) + h, -t]

// El paso inferior queda abierto entre estribos, incluso bajo la bifurcación.
export function muroVillarroel(x, z) {
  if (x < -164 || x > 62 || z < 60 || z > 220) return false
  const a = x - origen.x,
    b = z - origen.z
  const c = Math.cos(origen.yaw),
    s = Math.sin(origen.yaw)
  const u = a * c - b * s,
    v = a * s + b * c
  return (
    (((u >= -82 && u <= -24) || (u >= 58 && u <= 137)) && Math.abs(v - desvio(u)) < ancho + 0.12) ||
    (-v >= 31 && -v <= 94 && Math.abs(u - ejeNorte(-v)) < 4.12 * escalaNorte)
  )
}

// Los fustes centrales flanquean la jardinera baja de la 6 de Agosto.
function pilares(dibujar) {
  for (const x of [-15, 11, 39])
    for (const d of lados) dibujar(principal(x, x === 11 ? 0.68 + d * 4.44 : d * 3.82))
  dibujar(salida(19, 0), Math.atan2(1, -oblicuidad))
}

function apoyos({ box, round }, block) {
  function pila([x, y, z], giro = 0) {
    block(x, z, 1.06)
    box(hormigon, x, (y - 1.55) / 2, z, 1.56, y - 1.55, 1.54, 0, giro)
    box(sombra, x, 0.14, z, 1.88, 0.28, 1.86, 0, giro)
    round(hormigon, x, y - 2.04, z, 0.98, 1.26, 1.59, 8, giro)
    const centro = x === 11 ? Math.sign(z) * 3.82 : z
    box(hormigon, x, y - 1.54, centro, 2.09, 0.6, 6.33, 0, giro)
    for (const lado of lados) {
      const a = x + lado * 2.25 * Math.sin(giro),
        b = centro + lado * 2.25 * Math.cos(giro)
      box(negro, a, y - 1.18, b, 0.63, 0.16, 0.61, 0, giro)
    }
  }
  pilares(pila)
}

// Superficies continuas con secciones compartidas. Una sola malla para
// los tres accesos, el intradós, las defensas y la pintura vial.
function tablero(group) {
  const pos = [],
    colors = [],
    indices = [],
    uv = [],
    reflejos = []
  const color = new T.Color()
  function quad(tone, a, b, c, d) {
    // La cara superior recibe el sesgo de sombra hacia arriba también en
    // la salida, cuyo orden de recorrido se invierte respecto al tronco.
    if ((b[2] - a[2]) * (d[0] - a[0]) < (b[0] - a[0]) * (d[2] - a[2])) {
      const tmp = b
      b = d
      d = tmp
    }
    color.set(tone)
    const i = pos.length / 3
    for (const [x, y, z] of [a, b, c, d]) {
      pos.push(x, y, z)
      colors.push(color.r, color.g, color.b)
      uv.push((x + 0.61 * y) / 4, (z + 0.79 * y) / 4)
    }
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  function banda(p, a, b, d, e, h, k, tone) {
    quad(tone, p(a, d, h), p(a, e, k), p(b, e, k), p(b, d, h))
  }
  function tramo(p, inicio, fin, w, estribo) {
    for (let i = inicio; i < fin; i++) {
      banda(p, i, i + 1, -w, w, 0, 0, calzada)
      banda(p, i, i + 1, -w, w, -0.42, -0.42, sombra)
      if (estribo) {
        for (const s of lados) {
          const d = s * (w - 0.23)
          const a = p(i, d, -0.38),
            b = p(i + 1, d, -0.38)
          const pared = (p, y, r) => [p[0] + (w === 4 ? r : 0) * s, y, p[2] + (w === 4 ? 0 : r) * s]
          quad(hormigon, a, b, pared(b, 0, 0), pared(a, 0, 0))
          if (Math.min(a[1], b[1]) > 0.28) {
            quad(
              0x928b80,
              pared(a, 0.23, 0.018),
              pared(b, 0.23, 0.018),
              pared(b, 0, 0.018),
              pared(a, 0, 0.018),
            )
            if (i % 5 === 0) {
              const c = p(i + 0.035, d, -0.39)
              quad(
                sombra,
                pared(a, a[1], 0.014),
                pared(c, c[1], 0.014),
                pared(c, 0.22, 0.014),
                pared(a, 0.22, 0.014),
              )
            }
          }
        }
      } else {
        for (let j = -w + 1.8; j < w; j += 3.8) {
          for (const s of lados)
            banda(p, i, i + 1, j + 0.23 * s, j + 0.23 * s, -0.42, -1.11, 0x958f83)
          banda(p, i, i + 1, j - 0.23, j + 0.23, -1.11, -1.11, 0x736f68)
        }
      }
    }
    if (estribo) {
      const t = inicio === -82 ? fin : inicio
      const a = p(t, 0.23 - w, -0.4),
        b = p(t, w - 0.23, -0.4)
      quad(sombra, a, b, [b[0], 0, b[2]], [a[0], 0, a[2]])
    }
  }
  tramo(principal, -82, -24, ancho, true)
  tramo(principal, -24, 58, ancho, false)
  tramo(principal, 58, 137, ancho, true)
  tramo(salida, 24, 31, 4, false)
  tramo(salida, 31, 94, 4, true)

  // Bordes de la boca, tangentes a la Villarroel y después al ramal.
  // Se abren sólo sobre la calzada norte, sin cortar el separador central.
  function enlace(t, s) {
    const x = s < 0 ? -16 : 22,
      fin = salida(24, s * 4)[0],
      r = 1 - t
    return [
      r ** 3 * x +
        3 * r * r * t * (x - s * 11) +
        3 * r * t * t * (fin + 10 * oblicuidad) +
        t ** 3 * fin,
      alto,
      -ancho * r * r * (1 + 2 * t) - 3 * r * t * t * 14 - 24 * t ** 3,
    ]
  }
  for (let j = 0; j < 24; j++) {
    const a = j / 24,
      b = (j + 1) / 24
    for (const h of [0, -0.42]) {
      const punto = (t, s) => {
        const v = enlace(t, s)
        v[1] += h
        return v
      }
      quad(h ? sombra : calzada, punto(a, -1), punto(b, -1), punto(b, 1), punto(a, 1))
    }
  }

  // Recorrer cada defensa por longitud de arco para mantener el paso de
  // los chevrones y las luminarias también en los dos radios de giro.
  function defensa(linea, signo, central = false) {
    const dist = [0]
    for (let i = 1; i < linea.length; i++) {
      const a = linea[i - 1],
        b = linea[i]
      dist.push(dist[i - 1] + Math.hypot(b[0] - a[0], b[2] - a[2]))
    }
    const total = dist.at(-1)
    function punto(t, d, h) {
      let i = 1
      while (i < dist.length - 1 && dist[i] < t) i++
      const a = linea[i - 1],
        b = linea[i],
        l = dist[i] - dist[i - 1],
        u = (t - dist[i - 1]) / l
      const x = a[0] + (b[0] - a[0]) * u - (signo * d * (b[2] - a[2])) / l
      const z = a[2] + (b[2] - a[2]) * u + (signo * d * (b[0] - a[0])) / l
      return [x, altura(x, z) + h, z]
    }
    const w = central ? 0.19 : 0.43
    for (let j = 1; j < dist.length; j++) {
      const a = dist[j - 1],
        b = dist[j]
      const f = (d, e, h, k, c) => banda(punto, a, b, d, e, h, k, c)
      if (!central) {
        f(0, 0, -0.46, 0.64, hormigon)
        f(-0.02, -0.02, -0.16, -0.07, canto)
        f(w + 0.19, w + 0.3, 0.012, 0.012, pintura)
      }
      f(0, w, 0.64, 0.64, canto)
      f(w, w + 0.13, 0.12, 0, sombra)
      f(w, w, 0.12, 0.64, oro)
      f(w, w, 0.64, 0.74, negro)
      f(0, w, 0.74, 0.74, 0x666869)
    }
    for (const t of [0, total]) {
      const p = (d, h, r = 0) => punto(t + (t === 0 ? -r : r), d, h)
      quad(canto, p(0, -0.01), p(w, -0.01), p(w, 0.74), p(0, 0.74))
      quad(
        negro,
        p(0.03, 0.1, 0.008),
        p(w - 0.03, 0.1, 0.008),
        p(w - 0.03, 0.56, 0.008),
        p(0.03, 0.56, 0.008),
      )
      quad(
        oro,
        p(0.03, 0.1, 0.016),
        p(w - 0.03, 0.36, 0.016),
        p(w - 0.03, 0.56, 0.016),
        p(0.03, 0.3, 0.016),
      )
    }
    for (let t = 0.14; t + 0.95 < total; t += 1.08) {
      const v = (a, h) => punto(t + a, w + 0.014, h)
      for (const h of [0.12, 0.64]) {
        const giro = central ? signo : signo === 1 && t < 67 ? -1 : 1
        const a = (x, y) => v(giro === 1 ? x : 0.9 - x, y)
        quad(negro, a(0.03, h), a(0.54, h), a(0.84, 0.38), a(0.33, 0.38))
      }
    }
    for (let t = 0.8; t + 0.62 < total; t += 2.6) {
      banda(punto, t - 0.09, t + 0.65, w + 0.014, w + 0.014, 0.645, 0.73, negro)
      banda(punto, t, t + 0.56, w + 0.021, w + 0.021, 0.655, 0.716, luz)
      // La luz rasante de cada módulo se abre sobre el asfalto.
      if (t + 1.6 < total) {
        for (const [a, d] of [
          [-1, 0.02],
          [1, 0.02],
          [1.75, 3.7],
          [-1.75, 3.7],
        ])
          reflejos.push(...punto(Math.max(0, Math.min(total, t + 0.28 + a)), w + d, 0.047))
      }
      if (!central) {
        banda(punto, t, t + 0.09, -0.01, -0.01, 0.65, 0.97, negro)
        banda(punto, t - 0.8, Math.min(t + 1.8, total), -0.01, -0.01, 0.95, 1.02, negro)
        banda(punto, t - 0.8, Math.min(t + 1.8, total), -0.01, 0.085, 1.02, 1.02, canto)
      }
    }
  }
  const puntos = (a, b, fn) =>
    Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => fn(a + i * Math.sign(b - a)))
  defensa(
    puntos(-82, 137, (x) => principal(x, ancho)),
    -1,
  )
  for (const s of lados) {
    const x = s < 0 ? -16 : 22
    defensa(
      [
        ...puntos(s < 0 ? -82 : 137, x, (i) => principal(i, -ancho)),
        ...puntos(1, 23, (i) => enlace(i / 24, s)),
        ...puntos(24, 94, (i) => salida(i, 4 * s)),
      ],
      -s,
    )
    defensa(
      puntos(-82, 137, (x) => principal(x, 0)),
      s,
      true,
    )
  }

  function flecha(p, t, d, s) {
    const v = (a, b) => p(t + s * a, d + b, 0.026)
    for (let i = -2; i < 1; i++)
      quad(pintura, v(i, -0.115), v(i + 1, -0.115), v(i + 1, 0.115), v(i, 0.115))
    quad(pintura, v(2.3, 0), v(0.68, 0.56), v(0.95, 0), v(0.68, -0.56))
  }
  for (let x = -78; x < 135; x += 6)
    for (const s of lados) {
      if (s < 0 && x >= -18 && x < 23) continue
      banda(principal, x, x + 2.9, 3.67 * s, 3.8 * s, 0.018, 0.018, pintura)
    }
  for (const s of lados)
    for (const x of [-68, -39, 33, 73, 119])
      for (const d of [2.02, 5.41]) flecha(principal, x, d * s, s)
  // Flecha de desvío en el carril exterior que sale hacia Sargento Flores.
  for (let i = 0; i < 8; i++) {
    const p = (j, r) =>
      principal(
        21 - r * Math.sin((j * Math.PI) / 16),
        -7.16 + r * Math.cos((j * Math.PI) / 16),
        0.029,
      )
    quad(pintura, p(i, 1.63), p(i, 1.86), p(i + 1, 1.86), p(i + 1, 1.63))
  }
  const giro = (x, z) => principal(x, z, 0.029)
  quad(pintura, giro(19.25, -7.91), giro(18.77, -6.68), giro(19.25, -6.89), giro(19.73, -6.68))
  for (let i = 25; i < 91; i += 6) banda(salida, i, i + 2.8, -0.064, 0.064, 0.018, 0.018, pintura)
  for (const i of [30, 61, 85]) for (const d of lados) flecha(salida, i, d * 1.74, 1)

  // Franjas diagonales al pie de los pilares.
  function franjas([x, , z], giro = 0) {
    for (let j = 0; j < 4; j++) {
      const a = giro + (j * Math.PI) / 2,
        c = Math.cos(a),
        s = Math.sin(a)
      const p = (u, y, r = 0.79) => [x + c * u + s * r, y, z - s * u + c * r]
      quad(oro, p(-0.79, 0.28), p(0.79, 0.28), p(0.79, 1.92), p(-0.79, 1.92))
      for (let k = 0; k < 3; k++) {
        const v = (d, h) => p(-0.79 + (k + d) * 0.526, h, 0.802)
        quad(negro, v(0, 0.28), v(0.5, 0.28), v(1, 1.92), v(0.5, 1.92))
      }
    }
  }
  pilares(franjas)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const material = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    map: bridgeConcrete(),
  })
  material.color.setScalar(1.7)
  const mesh = new T.Mesh(geometry, material)
  mesh.castShadow = mesh.receiveShadow = true
  group.add(mesh)
  iluminacion(group, reflejos)
}

// Los haces de los pretiles se encienden al atardecer en una sola pasada.
function iluminacion(group, pos) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 96
  const ctx = canvas.getContext('2d')
  const halo = ctx.createRadialGradient(48, 0, 0, 48, 0, 48)
  halo.addColorStop(0, 'rgba(221,242,255,.86)')
  halo.addColorStop(0.29, 'rgba(182,218,255,.35)')
  halo.addColorStop(1, 'rgba(137,192,255,0)')
  ctx.scale(1, 2)
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, 96, 48)
  const uv = [],
    indices = []
  for (let i = 0; i < pos.length / 3; i += 4) {
    uv.push(0, 1, 1, 1, 1, 0, 0, 0)
    indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  const mat = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(canvas),
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  mat.forceSinglePass = true
  const mesh = new T.Mesh(geo, mat)
  mesh.onBeforeRender = (_, scene) => {
    mat.opacity = scene.userData.sunDirection?.x < 0 ? 0.66 : 0
  }
  group.add(mesh)
}

export function distribuidorVillarroel(place) {
  const puente = place(origen, apoyos, 365, false, tablero)
  puente.name = 'Distribuidor Villarroel · Sargento Flores'
  puente.userData.viaduct = true
  puente.userData.distribuidor = true
}
