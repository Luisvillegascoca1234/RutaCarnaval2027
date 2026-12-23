import * as T from 'three'
import { isPhone, lazyCanvasTexture } from '../gpuMemory'
import { random } from '../path'

// Un solo lienzo para todos los árboles de la ciudad. Dos tiras de corteza a
// la izquierda, que se repiten hacia arriba, y doce ramilletes: tres varas de
// olmo, tres de hoja ancha, tres de hoja menuda, dos de aguja y uno de ciprés
// por parejas de filas. Los tonos son casi neutros: el verde lo pone la malla.
export const LADO = 1024
export const CORTEZA = { olmo: 0, conifera: 1 }
export const HOJA = { vara: [0, 1, 2], ancha: [3, 4], menuda: [5, 6], aguja: [7, 8], cipres: [9, 10], brote: [11] }
// Las coordenadas van en enteros de 16 bits; textura.repeat las devuelve a 0-1.
export const PASO_UV = 4096
const { sin, cos, PI, min, max, sqrt } = Math

const gris = (v, r = 1, g = 1, b = 1) =>
  `rgb(${[r, g, b].map((k) => max(0, min(255, Math.round(v * k)))).join()})`

// Corteza periódica en los dos sentidos dentro de una tira de 128 de ancho.
function corteza(c, x0, r, conifera) {
  c.save()
  c.beginPath()
  c.rect(x0, 0, 128, LADO)
  c.clip()
  c.fillStyle = conifera ? '#b9a592' : '#c2b8a8'
  c.fillRect(x0, 0, 128, LADO)
  const trazo = (x, y, dibuja) => {
    for (const a of [-120, 0, 120]) for (const b of [-LADO, 0, LADO]) {
      if (x + a < -30 || x + a > 158 || y + b < -170 || y + b > LADO + 60) continue
      c.save()
      c.translate(x0 + 4 + x + a, y + b)
      dibuja()
      c.restore()
    }
  }
  // Manchas anchas de líquen y polvo.
  for (let i = 0; i < 70; i++) {
    const x = r() * 120, y = r() * LADO, a = 12 + r() * 26, b = 20 + r() * 60
    const col = r() < 0.5 ? 'rgba(236,226,206,.13)' : 'rgba(72,56,46,.12)'
    trazo(x, y, () => {
      c.fillStyle = col
      c.beginPath()
      c.ellipse(0, 0, a, b, 0, 0, 2 * PI)
      c.fill()
    })
  }
  if (conifera) {
    // Placas estrechas y largas separadas por grietas finas.
    for (let i = 0; i < 1150; i++) {
      const x = r() * 120, y = r() * LADO, a = 2.6 + r() * 4.4, b = 9 + r() * 24, giro = (r() - 0.5) * 0.22
      const luz = 138 + r() * 74, k = r()
      trazo(x, y, () => {
        c.rotate(giro)
        c.fillStyle = 'rgba(64,46,38,.5)'
        placa(c, 1.1, 1.5, a, b)
        c.fillStyle = gris(luz, 1.02, 0.91 + k * 0.05, 0.82 + k * 0.08)
        placa(c, 0, 0, a * 0.86, b * 0.95)
      })
    }
  } else {
    // Crestas entrelazadas en rombo, como la corteza vieja del olmo.
    for (let i = 0; i < 620; i++) {
      const x = r() * 120, y = r() * LADO, l = 16 + r() * 46, w = 1.2 + r() * 2.8, q = (r() < 0.5 ? -1 : 1) * (3 + r() * 9), k = r()
      trazo(x, y, () => {
        c.lineCap = 'round'
        c.strokeStyle = `rgba(74,60,50,${0.2 + 0.3 * k})`
        c.lineWidth = w
        c.beginPath()
        c.moveTo(0, 0)
        c.bezierCurveTo(q * 0.2, l * 0.3, q * 0.9, l * 0.6, q, l)
        c.stroke()
        c.strokeStyle = `rgba(248,240,226,${0.14 + 0.26 * k})`
        c.lineWidth = w * 0.7
        c.beginPath()
        c.moveTo(-w, 0)
        c.bezierCurveTo(q * 0.2 - w, l * 0.3, q * 0.9 - w, l * 0.6, q - w, l)
        c.stroke()
      })
    }
  }
  for (let i = 0; i < 1500; i++) {
    const x = r() * 120, y = r() * LADO, l = 2 + r() * 9
    const col = r() < 0.5 ? 'rgba(255,246,228,.16)' : 'rgba(44,32,26,.2)'
    trazo(x, y, () => {
      c.fillStyle = col
      c.fillRect(0, 0, 1 + r() * 1.4, l)
    })
  }
  c.restore()
}

function placa(c, x, y, a, b) {
  c.beginPath()
  c.moveTo(x, y - b)
  c.bezierCurveTo(x + a * 1.2, y - b * 0.7, x + a, y + b * 0.6, x + a * 0.2, y + b)
  c.bezierCurveTo(x - a, y + b * 0.8, x - a * 1.2, y - b * 0.5, x, y - b)
  c.fill()
}

// Vara de olmo: escoba abierta desde el pie, con ramillas alternas.
function vara(c, r, conHoja) {
  const hojas = []
  const rama = (x, y, a, l, w, nivel) => {
    const pasos = nivel ? 5 : 11
    let u = x, v = y, ang = a
    const curva = (r() - 0.5) * 0.05 - (ang * 0.2) / pasos
    for (let i = 0; i < pasos; i++) {
      ang += curva + (i % 2 ? 1 : -1) * 0.045 * r()
      const p = u + (sin(ang) * l) / pasos, q = v - (cos(ang) * l) / pasos, t = i / pasos
      c.strokeStyle = gris(116 + 74 * t + 34 * nivel + r() * 22, 1, 0.955, 0.875)
      c.lineWidth = max(1.05, w * (1 - 0.68 * t))
      c.beginPath()
      c.moveTo(u, v)
      c.lineTo(p, q)
      c.stroke()
      if (nivel < 2 && i > (nivel ? 0 : 1) && r() < 0.86) {
        const lado = i % 2 ? 1 : -1
        rama(p, q, ang + lado * (0.3 + 0.36 * r()), l * (nivel ? 0.4 : 0.34 - 0.14 * t) * (0.6 + 0.7 * r()), w * 0.5, nivel + 1)
      }
      if (conHoja && i > 1) hojas.push([p, q, ang + (r() - 0.5) * 2])
      u = p
      v = q
    }
  }
  c.lineCap = 'round'
  const n = 3
  for (let i = 0; i < n; i++) rama((i - 1) * 3, 0, ((i + 0.5) / n - 0.5) * 0.94 + (r() - 0.5) * 0.14, 170 + 48 * r(), 3.7, 0)
  for (const [x, y, a] of hojas) {
    if (r() < 0.42) continue
    hoja(c, x, y, a, 7 + 7 * r(), 0.38, 150 + 96 * r(), r)
  }
}

function hoja(c, x, y, a, l, ancho, luz, r) {
  c.save()
  c.translate(x, y)
  c.rotate(a)
  const w = l * ancho
  for (const s of [-1, 1]) {
    c.fillStyle = gris(luz * (s < 0 ? 0.86 : 1.05), 0.985, 1, 0.86)
    c.beginPath()
    c.moveTo(0, 0)
    c.quadraticCurveTo(s * w * 1.35, -l * 0.42, 0, -l)
    c.fill()
  }
  c.strokeStyle = gris(min(255, luz * 1.22), 1, 1, 0.88)
  c.lineWidth = max(0.6, l * 0.035)
  c.beginPath()
  c.moveTo(0, l * 0.14)
  c.lineTo(0, -l * 0.9)
  c.stroke()
  c.restore()
}

// Ramillete: ramillas de largo desigual que salen de un nudo y se bifurcan,
// con hoja menuda alterna. El borde queda deshilachado, con cielo entre medias.
function ramillete(c, r, ramas, largo, ancho, radio) {
  c.translate(0, -122)
  c.lineCap = 'round'
  const hojas = []
  const ramilla = (x, y, a, l, nivel) => {
    const n = max(3, Math.round(l / (largo * 0.5)))
    let u = x, v = y, ang = a
    for (let i = 1; i <= n; i++) {
      ang += (r() - 0.5) * 0.34
      const p = u + (cos(ang) * l) / n, q = v + (sin(ang) * l) / n, t = i / n, lejos = Math.hypot(p, q) / radio
      if (lejos > 1.06) return
      c.strokeStyle = '#7d6c55'
      c.lineWidth = max(0.9, 2.4 * (1 - 0.6 * t) - nivel * 0.6)
      c.beginPath()
      c.moveTo(u, v)
      c.lineTo(p, q)
      c.stroke()
      for (const s of i === n ? [-1, 0, 1] : [-1, 1]) if (r() < 0.92)
        hojas.push([p, q, ang + PI / 2 + s * (0.42 + 0.6 * r()), largo * (0.66 + 0.5 * r()) * (1.12 - 0.3 * lejos), lejos])
      if (nivel < 2 && i > 1 && i < n && r() < (nivel ? 0.24 : 0.5)) ramilla(p, q, ang + (r() < 0.5 ? -1 : 1) * (0.45 + 0.6 * r()), l * (0.3 + 0.3 * r()) * (1.15 - t * 0.5), nivel + 1)
      u = p
      v = q
    }
  }
  for (let i = 0; i < ramas; i++) ramilla(0, 0, (i * 2 * PI) / ramas + (r() - 0.5) * 0.6, radio * (i % 2 ? 0.44 + 0.3 * r() : 0.76 + 0.3 * r()), 0)
  // Primero las de dentro, en sombra; las de la punta quedan encima y claras.
  hojas.sort((p, q) => p[4] - q[4] + (r() - 0.5) * 0.5)
  hojas.forEach(([x, y, a, l, lejos], i) => {
    if (Math.hypot(x, y) + l > 124) return
    const t = i / hojas.length
    hoja(c, x, y, a, l, ancho * (0.85 + 0.3 * r()), 96 + 42 * t + 14 * lejos + 66 * r(), r)
  })
}

// Rama en hoja: abanico de ramillas finas con hojas pequeñas, calado por dentro.
function ramita(c, r) {
  const hojas = []
  c.lineCap = 'round'
  const rama = (x, y, a, l, w, nivel) => {
    const pasos = max(3, Math.round(l / 13))
    let u = x, v = y, ang = a
    for (let i = 1; i <= pasos; i++) {
      ang += (r() - 0.5) * 0.34
      const p = u + (sin(ang) * l) / pasos, q = v - (cos(ang) * l) / pasos, t = i / pasos
      if (Math.abs(p) > 112 || q < -236 || q > -4) return
      c.strokeStyle = '#77664f'
      c.lineWidth = max(0.9, w * (1 - 0.6 * t))
      c.beginPath()
      c.moveTo(u, v)
      c.lineTo(p, q)
      c.stroke()
      if (nivel || t > 0.42) for (const s of i === pasos ? [-1, 0, 1] : [-1, 1])
        if (r() < 0.9) hojas.push([p, q, ang + s * (0.5 + 0.6 * r()), 9.5 + 6 * r(), -q / 240 + 0.3 * t])
      if (nivel < 2 && i > 1 && i < pasos && r() < (nivel ? 0.3 : 0.78)) rama(p, q, ang + (i % 2 ? 1 : -1) * (0.55 + 0.5 * r()), l * (0.3 + 0.32 * r()) * (1.2 - 0.5 * t), w * 0.6, nivel + 1)
      u = p
      v = q
    }
  }
  for (let i = 0; i < 6; i++) rama(0, 0, (i - 2.5) * 0.46 + (r() - 0.5) * 0.2, 148 + 62 * r() - 12 * Math.abs(i - 2.5), 2.8, 0)
  hojas.sort((p, q) => p[4] - q[4] + (r() - 0.5) * 0.7)
  hojas.forEach(([x, y, a, l, alto], i) => hoja(c, x, y, a, l, 0.42 + 0.14 * r(), 88 + 34 * (i / hojas.length) + 26 * alto + 74 * r(), r))
}

// Pino: ramilla con brotes que se levantan en la punta, vestidos de manojos de
// aguja corta. Entre brote y brote queda cielo.
function aguja(c, r) {
  const brotes = []
  c.lineCap = 'round'
  const brote = (x, y, a, l, w, vuelve, desde) => {
    const pts = []
    let u = x, v = y, ang = a
    for (let i = 0; i <= 8; i++) {
      pts.push([u, v, ang])
      ang -= (vuelve * ang) / 8
      u += (sin(ang) * l) / 8
      v -= (cos(ang) * l) / 8
    }
    c.strokeStyle = '#6a5642'
    c.lineWidth = w
    c.beginPath()
    for (const [p, q] of pts) c.lineTo(p, q)
    c.stroke()
    brotes.push([pts, desde])
    return pts
  }
  const guia = brote(0, 0, (r() - 0.5) * 0.3, 196, 3.6, 0.3, 0.62)
  for (let i = 0; i < 9; i++) {
    const lado = i % 2 ? 1 : -1, t = 0.12 + (0.7 * i) / 8, [x, y, a] = guia[Math.round(t * 8)]
    const l = (112 - 74 * t) * (0.72 + 0.4 * r()), otro = brote(x, y, a + lado * (1.02 + 0.3 * r()), l, 2, 0.5, 0.36)
    if (l > 62) brote(otro[4][0], otro[4][1], otro[4][2] + lado * 0.7, l * 0.46, 1.6, 0.5, 0.2)
  }
  const agujas = []
  for (const [pts, desde] of brotes) for (let k = 0; k < 9; k++) {
    // Manojo: tres o cuatro agujas que nacen juntas y miran hacia la punta.
    const t = (desde + (1 - desde) * (k / 8)) * 8, i = min(7, Math.floor(t)), f = t - i
    const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f
    for (const s of k === 8 ? [-1, 0, 1] : [-1, 1]) for (let j = 0; j < 3.5; j++) {
      const a = pts[i][2] + s * (0.22 + 0.72 * r()), l = 15 + 13 * r()
      agujas.push([x, y, a, l, (0.4 + 0.45 * (k / 8)) * (0.5 + 0.7 * r())])
    }
  }
  agujas.sort((p, q) => p[4] - q[4])
  for (const [x, y, a, l, luz] of agujas) {
    const p = x + sin(a) * l, q = y - cos(a) * l
    if (Math.abs(p) > 123 || q < -243) continue
    c.strokeStyle = gris(34 + 176 * luz, 0.96, 1, 0.8)
    c.lineWidth = 1.2
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(p, q)
    c.stroke()
  }
}

// Ramaje de ciprés: abanico plumoso de ramillas cortas y gruesas.
function ciprés(c, r) {
  c.lineCap = 'round'
  const rama = (x, y, a, l, w, nivel) => {
    const pasos = nivel ? 6 : 10
    let u = x, v = y, ang = a
    for (let i = 0; i < pasos; i++) {
      ang += (r() - 0.5) * 0.3
      const p = u + (sin(ang) * l) / pasos, q = v - (cos(ang) * l) / pasos, t = i / pasos
      c.strokeStyle = nivel === 0 && t < 0.4 ? '#6d5a42' : gris(86 + 62 * nivel * t + 34 * nivel + 40 * r(), 0.97, 1, 0.78)
      c.lineWidth = max(2.3, w * (1 - 0.5 * t))
      c.beginPath()
      c.moveTo(u, v)
      c.lineTo(p, q)
      c.stroke()
      if (nivel < 2) for (const s of [-1, 1])
        if (r() < 0.84) rama(p, q, ang + s * (0.42 + 0.62 * r()), l * (nivel ? 0.38 : 0.4) * (1.02 - 0.55 * t) * (0.4 + 0.95 * r()), w * 0.74, nivel + 1)
      u = p
      v = q
    }
  }
  for (const a of [-0.62, 0.6, -0.05]) rama(0, 0, a + (r() - 0.5) * 0.12, 128 + (a > -0.1 && a < 0 ? 62 : 22) + 14 * r(), 5, 0)
}

function pintar(c) {
  c.clearRect(0, 0, LADO, LADO)
  for (let n = 0; n < 12; n++) {
    const r = random(9176 + n * 331)
    c.save()
    const x = 256 + (n % 3) * 256, y = Math.floor(n / 3) * 256
    c.beginPath()
    c.rect(x + 3, y + 3, 250, 250)
    c.clip()
    c.translate(x + 128, y + 250)
    if (n < 3) vara(c, r, false)
    else if (n < 5) ramillete(c, r, 11, 17, 0.27, 104)
    else if (n < 7) ramita(c, r)
    else if (n < 9) aguja(c, r)
    else if (n < 11) ciprés(c, r)
    else vara(c, r, true)
    c.restore()
  }
  // El color de la hoja sigue, casi transparente, por fuera de cada recorte.
  // Sin él los niveles lejanos de la textura mezclan el borde con negro.
  c.save()
  c.globalCompositeOperation = 'destination-over'
  c.fillStyle = 'rgba(158,150,122,.035)'
  c.fillRect(256, 0, 768, LADO)
  c.restore()
  corteza(c, 0, random(4127), false)
  corteza(c, 128, random(8841), true)
}

export function atlasArboles() {
  const lado = isPhone() ? LADO / 2 : LADO
  return lazyCanvasTexture(
    () => {
      const lienzo = document.createElement('canvas')
      lienzo.width = lienzo.height = lado
      const c = lienzo.getContext('2d')
      c.scale(lado / LADO, lado / LADO)
      pintar(c)
      return lienzo
    },
    (textura) => {
      textura.colorSpace = T.SRGBColorSpace
      textura.wrapS = textura.wrapT = T.RepeatWrapping
      textura.repeat.set(1 / PASO_UV, 1 / PASO_UV)
      textura.anisotropy = isPhone() ? 2 : 4
    },
  )
}
