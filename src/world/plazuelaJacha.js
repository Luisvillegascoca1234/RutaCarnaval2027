import * as T from 'three'
import { isPhone } from './gpuMemory'

// Coordenadas reales de la Plazuela Jach'a Flores (pedestal de la estatua),
// calibradas con Bing z19, Esri 2025-06-21 y panorámicas Street View.
// El eje +v corre paralelo a la calzada oeste hacia el sur; +u apunta al este.
export const JACHA_POS = { x: -77.8, z: 240.5 }
export const JACHA_YAW = -0.04

// Borde este de la terraza en coordenadas locales, paralelo a la vía férrea
// (~1,65 m al oeste del eje de rieles en z 196…273).
export const uBordeEste = (v) => 15.5 + (-17.4 * (v + 43.5)) / 76.3
export const YAW_BORDE_ESTE = Math.atan2(-17.4, 76.3)

// Contorno elevado de la plazuela (y = 0,14 m), en sentido horario (u, v) para normales +Y.
export const CONTORNO_PLAZUELA = [
  [-6.0, -49.2], // NO (junto a Villarroel)
  [14.7, -45.0], // NE (paralelo al distribuidor)
  [15.5, -43.5], // chaflán NE junto a la vía
  [-1.9, 32.8], // hombro SE ante Aroma
  [-3.1, 35.4], // punta sur este
  [-5.1, 35.4], // punta sur oeste
  [-6.0, 33.1], // hombro SO junto a la calzada oeste
]

// Pórtico metálico de señalización sobre la calzada este (visible en 2015–2025).
// Columna oeste en el borde de la plazuela; columna este en la nueva acera este.
const PORTICO_A = [5.25, -1.2]
const PORTICO_B = [18.9, 2.25]
const PORTICO_H = 5.45

export function porticoJachaMasonry({ box, beam, round }, block) {
  const acero = 0xa4a9ad
  const aceroOscuro = 0x767c80
  const baseCol = 0x8b867e
  const dx = PORTICO_B[0] - PORTICO_A[0]
  const dz = PORTICO_B[1] - PORTICO_A[1]
  const L = Math.hypot(dx, dz)
  const ux = dx / L
  const uz = dz / L

  // Dos columnas tubulares dobles con pedestal de hormigón.
  for (const [cx, cz] of [PORTICO_A, PORTICO_B]) {
    round(baseCol, cx, 0.25, cz, 0.24, 0.5, 0.2, 10)
    round(acero, cx, (PORTICO_H + 1.15) * 0.5, cz, 0.115, PORTICO_H + 1.15, 0.1, 10)
    block(cx, cz, 0.32)
  }

  // Celosía horizontal superior (cuerda inferior, superior y diagonales).
  const y0 = PORTICO_H
  const y1 = PORTICO_H + 1.08
  beam(acero, [PORTICO_A[0], y0, PORTICO_A[1]], [PORTICO_B[0], y0, PORTICO_B[1]], 0.068, 6)
  beam(acero, [PORTICO_A[0], y1, PORTICO_A[1]], [PORTICO_B[0], y1, PORTICO_B[1]], 0.068, 6)
  const pasos = 12
  for (let i = 0; i <= pasos; i++) {
    const t = i / pasos
    const x = PORTICO_A[0] + dx * t
    const z = PORTICO_A[1] + dz * t
    beam(aceroOscuro, [x, y0, z], [x, y1, z], 0.036, 4)
    if (i < pasos) {
      const t2 = (i + 1) / pasos
      const x2 = PORTICO_A[0] + dx * t2
      const z2 = PORTICO_A[1] + dz * t2
      const ya = i % 2 === 0 ? y0 : y1
      const yb = i % 2 === 0 ? y1 : y0
      beam(aceroOscuro, [x, ya, z], [x2, yb, z2], 0.03, 4)
    }
  }
  // Bastidor trasero del letrero (cubre ~84 % del vano central sobre la calzada).
  const mx = (PORTICO_A[0] + PORTICO_B[0]) * 0.5 + ux * 0.35
  const mz = (PORTICO_A[1] + PORTICO_B[1]) * 0.5 + uz * 0.35
  const yawPanel = -Math.atan2(dz, dx)
  box(0x8a8f92, mx, (y0 + y1) * 0.5, mz, L * 0.78, 1.38, 0.06, 0, yawPanel)
}

export function porticoJachaCartel(parent) {
  const s = isPhone() ? 0.5 : 1
  const cv = document.createElement('canvas')
  cv.width = 512 * s
  cv.height = 128 * s
  const c = cv.getContext('2d')
  if (s !== 1) c.scale(s, s)

  c.fillStyle = '#5a6065'
  c.fillRect(0, 0, 512, 128)

  const verde = '#1d6b47'
  const amarillo = '#d9a528'
  const blanco = '#f3f1ea'
  const oscuro = '#1c1f22'

  const panel = (x, y, w, h, bg, borde = blanco) => {
    c.fillStyle = bg
    c.fillRect(x, y, w, h)
    c.strokeStyle = borde
    c.lineWidth = 3
    c.strokeRect(x + 2, y + 2, w - 4, h - 4)
  }

  // 1. Izquierda: Barrios Mineros / Av. Sargento Flores
  panel(4, 8, 134, 112, verde)
  c.fillStyle = blanco
  c.beginPath()
  c.moveTo(22, 26)
  c.lineTo(38, 22)
  c.lineTo(32, 34)
  c.lineTo(42, 48)
  c.lineTo(35, 54)
  c.lineTo(25, 39)
  c.lineTo(18, 43)
  c.closePath()
  c.fill()
  c.textAlign = 'center'
  c.font = 'bold 14px Arial'
  c.fillText('BARRIOS', 88, 30, 86)
  c.fillText('MINEROS', 88, 48, 86)
  c.font = 'bold 11px Arial'
  c.fillText('AV. SARGENTO FLORES', 74, 72, 120)
  c.font = '10px Arial'
  c.fillText('REGIMIENTO CAMACHO', 74, 90, 120)
  c.fillText('FACULTAD DE MEDICINA', 74, 106, 120)

  // 2. Gálibo 4.5 m
  panel(142, 8, 56, 112, amarillo, oscuro)
  c.fillStyle = oscuro
  c.font = 'bold 24px Arial'
  c.fillText('4.5m', 170, 72, 48)

  // 3. Centro: Avenida Héroes del Chaco / Av. Villarroel
  panel(202, 8, 132, 112, verde)
  c.fillStyle = blanco
  c.font = 'bold 14px Arial'
  c.fillText('AVENIDA', 268, 28, 116)
  c.fillText('HÉROES DEL CHACO', 268, 46, 120)
  c.font = '10px Arial'
  c.fillText('AV. VILLARROEL', 238, 72, 62)
  c.fillText('HOSPITAL', 238, 88, 62)
  c.fillText('TERMINAL', 302, 72, 56)
  c.fillText('CIRCUNVALACIÓN', 302, 88, 60)
  // Esquema de distribuidor/rotonda
  c.strokeStyle = blanco
  c.lineWidth = 3
  c.beginPath()
  c.arc(268, 84, 10, 0, Math.PI * 2)
  c.stroke()
  c.beginPath()
  c.moveTo(268, 94)
  c.lineTo(268, 112)
  c.moveTo(268, 60)
  c.lineTo(268, 74)
  c.stroke()

  // 4. Señal de rotonda
  panel(338, 8, 52, 112, amarillo, oscuro)
  c.strokeStyle = oscuro
  c.lineWidth = 5
  c.beginPath()
  c.arc(364, 64, 16, 0.3, Math.PI * 1.85)
  c.stroke()

  // 5. Derecha: Av. Héroes del Chaco / Autoventa / Salida a La Paz
  panel(394, 8, 114, 112, verde)
  c.fillStyle = blanco
  c.font = 'bold 11px Arial'
  c.fillText('AV. HÉROES DEL CHACO', 442, 34, 86)
  c.font = 'bold 13px Arial'
  c.fillText('AUTOVENTA', 442, 64, 82)
  c.font = 'bold 11px Arial'
  c.fillText('SALIDA A LA PAZ', 442, 92, 86)
  // Flecha arriba
  c.fillRect(491, 46, 8, 54)
  c.beginPath()
  c.moveTo(495, 22)
  c.lineTo(483, 48)
  c.lineTo(507, 48)
  c.closePath()
  c.fill()

  const map = new T.CanvasTexture(cv)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4

  const dx = PORTICO_B[0] - PORTICO_A[0]
  const dz = PORTICO_B[1] - PORTICO_A[1]
  const L = Math.hypot(dx, dz)
  const ux = dx / L
  const uz = dz / L
  const mx = (PORTICO_A[0] + PORTICO_B[0]) * 0.5 + ux * 0.35
  const mz = (PORTICO_A[1] + PORTICO_B[1]) * 0.5 + uz * 0.35
  const yawPanel = -Math.atan2(dz, dx)
  // Cara sur mirando hacia Aroma (+z local de la señal)
  const nx = -uz
  const nz = ux
  const face = new T.Mesh(
    new T.PlaneGeometry(L * 0.77, 1.32),
    new T.MeshLambertMaterial({ map }),
  )
  face.position.set(mx + nx * 0.045, PORTICO_H + 0.54, mz + nz * 0.045)
  face.rotation.y = yawPanel
  parent.add(face)

  return () => {
    face.removeFromParent()
    face.geometry.dispose()
    face.material.dispose()
    map.dispose()
  }
}

// Bordillo perimetral de piedra (0..0,14 m) y borde raso de hormigón al este de la vía férrea.
export function bordilloYViaPlazuela({ box }) {
  const piedra = 0x9b9286
  const canto = 0xbfb5a5
  const pts = CONTORNO_PLAZUELA
  for (let i = 0; i < pts.length; i++) {
    const [x0, z0] = pts[i]
    const [x1, z1] = pts[(i + 1) % pts.length]
    const len = Math.hypot(x1 - x0, z1 - z0)
    const yaw = Math.atan2(x1 - x0, z1 - z0)
    // Normal hacia el interior del polígono (horario en x,z -> interior a la derecha)
    const nx = -(z1 - z0) / len
    const nz = (x1 - x0) / len
    const mx = (x0 + x1) * 0.5 + nx * 0.09
    const mz = (z0 + z1) * 0.5 + nz * 0.09
    box(piedra, mx, 0.072, mz, 0.18, 0.144, len + 0.04, 0, yaw)
    box(canto, mx, 0.146, mz, 0.2, 0.016, len + 0.04, 0, yaw)
  }

  // Borde raso de hormigón separando el lecho de la vía férrea del asfalto este (z 197…273).
  // Queda a 0,024 m sin obstáculo para no interferir con el desfile ni vehículos.
  const v0 = -42.5
  const v1 = 32.5
  const u0 = uBordeEste(v0) + 3.05
  const u1 = uBordeEste(v1) + 3.05
  const lenVia = Math.hypot(u1 - u0, v1 - v0)
  const yawVia = Math.atan2(u1 - u0, v1 - v0)
  box(0x8f877b, (u0 + u1) * 0.5, 0.014, (v0 + v1) * 0.5, 0.28, 0.026, lenVia, 0, yawVia)
}
