import * as T from 'three'
import { sample, profileAt, underBridge } from './path'
import { enAcera } from './enAcera'

const { cos, sin } = Math

// Cruces donde se despejan las farolas y se ubican los semáforos elevados.
const cruces = [204, 292, 336, 416, 558, 673, 755, 786, 840, 901, 1026, 1093, 1223, 1319, 1384, 1490]

// Farolas rojas metálicas de la Av. 6 de Agosto en ambas aceras.
export function farolasSeisAgosto(batch, cylinder, blocked) {
  const rojo = 0xb12b28
  const baseCol = 0x898076
  const banda = 0xdcd6c8
  const caja = 0x5c6166
  const foco = 0xfff1cf

  for (const side of [-1, 1]) {
    const inicio = side === 1 ? 208 : 308
    for (let m = inicio; m <= 1445; m += 29.5) {
      if (underBridge(m)) continue
      if (cruces.some((c) => Math.abs(c - m) < 11.5)) continue
      const p = sample(m)
      const cs = cos(p.yaw),
        sn = sin(p.yaw)
      const perfil = profileAt(m)
      const baseOff = side * ((side === 1 ? perfil.left : perfil.right) + 0.55)
      let x = p.x + baseOff * cs
      let z = p.z - baseOff * sn

      const vale = (u, v) =>
        enAcera(u, v) &&
        enAcera(u - side * 0.25 * cs, v + side * 0.25 * sn) &&
        !blocked(u, v)

      if (!vale(x, z)) {
        let ok = false
        for (const ds of [0, 2, -2, 4, -4]) {
          for (const dd of [0.3, 0.7, 1.2]) {
            const u = p.x + (baseOff + side * dd) * cs + ds * sn
            const v = p.z - (baseOff + side * dd) * sn + ds * cs
            if (vale(u, v)) {
              x = u
              z = v
              ok = true
              break
            }
          }
          if (ok) break
        }
        if (!ok) continue
      }

      const h = 8.65
      const arm = -side
      const box = (a, y, b, w, H, d, col, pitch = 0) =>
        batch.box(x + a * cs + b * sn, y, z - a * sn + b * cs, w, H, d, col, p.yaw, pitch)

      // Pedestal de hormigón, fuste rojo esbelto y collares metálicos.
      batch.model(cylinder, x, 0.18, z, 0.145, 0.36, 0.145, baseCol)
      batch.model(cylinder, x, h * 0.5, z, 0.078, h, 0.078, rojo)
      for (const y of [0.46, 1.32, h - 0.65])
        batch.model(cylinder, x, y, z, 0.088, 0.075, 0.088, y < 2 ? banda : 0x4b4c50)

      // Brazo rojo continuo inclinado hacia la calzada y luminaria rectangular LED.
      batch.box(
        x + arm * 0.85 * cs,
        h - 0.14,
        z - arm * 0.85 * sn,
        0.068,
        0.068,
        1.72,
        rojo,
        p.yaw + arm * Math.PI * 0.5,
        -0.22,
      )
      box(arm * 1.72, h + 0.05, 0, 0.78, 0.115, 0.3, caja)
      box(arm * 1.74, h - 0.015, 0, 0.64, 0.04, 0.24, foco)
    }
  }

  // Farolas rojas de la acera oeste frente a la Plazuela Jach'a Flores (z 205…274).
  const yawO = -0.04
  const csO = cos(yawO),
    snO = sin(yawO)
  for (const z of [212, 242, 273.5]) {
    const x = -89.15 - (z - 185.53) * 0.0401 - 0.65
    if (!enAcera(x, z) || blocked(x, z)) continue
    const h = 8.65
    const boxO = (a, y, b, w, H, d, col, pitch = 0) =>
      batch.box(x + a * csO + b * snO, y, z - a * snO + b * csO, w, H, d, col, yawO, pitch)
    batch.model(cylinder, x, 0.18, z, 0.145, 0.36, 0.145, baseCol)
    batch.model(cylinder, x, h * 0.5, z, 0.078, h, 0.078, rojo)
    for (const y of [0.46, 1.32, h - 0.65])
      batch.model(cylinder, x, y, z, 0.088, 0.075, 0.088, y < 2 ? banda : 0x4b4c50)
    batch.box(
      x + 0.85 * csO,
      h - 0.14,
      z - 0.85 * snO,
      0.068,
      0.068,
      1.72,
      rojo,
      yawO + Math.PI * 0.5,
      -0.22,
    )
    boxO(1.72, h + 0.05, 0, 0.78, 0.115, 0.3, caja)
    boxO(1.74, h - 0.015, 0, 0.64, 0.04, 0.24, foco)
  }
}

// Semáforos elevados con doble cabezal y contador digital en los cruces
// semaforizados de la Av. 6 de Agosto (Rodríguez, León, 1.º de Nov., Caro,
// Av. del Ejército, Ayacucho y Junín; Aroma no tiene semáforo en la realidad).
const crucesSemaforo = [
  // [metro, ambosLados, verdeSur, verdeNorte, cuentaSur, cuentaNorte]
  [416, true, true, true, [3, 2], [2, 6]], // Rodríguez (ref. foto nocturna)
  [558, true, true, false, [2, 4], [1, 9]], // León
  [673, true, true, true, [3, 5], [2, 1]], // 1.º de Noviembre
  [1026, true, true, true, [2, 2], [1, 8]], // Caro
  [1093, true, false, true, [1, 6], [2, 9]], // Av. del Ejército
  [1223, true, true, false, [2, 5], [1, 2]], // Ayacucho
  [1319, false, true, true, [1, 8], [1, 8]], // Junín (lado oeste)
]

const segmentosDigito = [
  [0, 2, 3, 4, 5, 6], // 0
  [4, 6], // 1
  [0, 1, 2, 4, 5], // 2
  [0, 1, 2, 4, 6], // 3
  [1, 3, 4, 6], // 4
  [0, 1, 2, 3, 6], // 5
  [0, 1, 2, 3, 5, 6], // 6
  [0, 4, 6], // 7
  [0, 1, 2, 3, 4, 5, 6], // 8
  [0, 1, 2, 3, 4, 6], // 9
]

function buscarAcera(m, side) {
  const p = sample(m)
  const cs = cos(p.yaw),
    sn = sin(p.yaw)
  const perfil = profileAt(m)
  const base = side * ((side === 1 ? perfil.left : perfil.right) + 0.55)
  for (const ds of [0, 1.2, -1.2, 2.5, -2.5, 4, -4]) {
    for (const dd of [0, 0.35, 0.8, 1.3]) {
      const a = base + side * dd
      const x = p.x + a * cs + ds * sn
      const z = p.z - a * sn + ds * cs
      if (enAcera(x, z)) return { p: sample(m + ds), a }
    }
  }
  return { p, a: base }
}

export function semaforosSeisAgosto(place) {
  const posteCol = 0x2f4d45
  const negro = 0x202528
  const visera = 0x16191c
  const verdeBrillo = new T.Color(0.14, 2.5, 1.55)
  const rojoBrillo = new T.Color(2.4, 0.22, 0.16)

  function portico(m, side, verde, digitos) {
    // side = -1 (oeste, tráfico sur -> frente -Z); side = +1 (este, tráfico norte -> frente +Z).
    const { p, a } = buscarAcera(m, side)
    const dir = -side // +1 hacia el este desde poste oeste; -1 hacia el oeste desde poste este
    const frente = side < 0 ? -1 : 1
    const alcance = side < 0 ? 6.65 : 6.15

    place(
      p,
      ({ box, beam, round }, block) => {
        // Poste principal en la acera y brazo elevado sobre ambos carriles.
        round(posteCol, a, 3.15, 0, 0.112, 6.3, 0.082, 10)
        round(0x7c7a74, a, 0.24, 0, 0.16, 0.48, 0.145, 10)
        block(a, 0, 0.15)
        const codo = a + dir * 0.58
        const punta = a + dir * alcance
        beam(posteCol, [a, 6.18, 0], [codo, 6.58, 0], 0.082, 8)
        beam(posteCol, [codo, 6.58, 0], [punta, 6.58, 0], 0.074, 8)

        const cabezal = (x, y) => {
          box(negro, x, y, 0, 0.44, 1.24, 0.34)
          for (let i = -1; i <= 1; i++) {
            const h = y + i * 0.385
            box(visera, x, h + 0.17, frente * 0.26, 0.43, 0.044, 0.24)
            beam(0x2d3234, [x, h, frente * 0.14], [x, h, frente * 0.195], 0.158, 12)
            const activo = (i === -1 && verde) || (i === 1 && !verde)
            const col =
              i === -1
                ? activo
                  ? verdeBrillo
                  : 0x224136
                : i === 1
                  ? activo
                    ? rojoBrillo
                    : 0x5c221e
                  : 0x6f5525
            beam(col, [x, h, frente * 0.195], [x, h, frente * 0.212], 0.128, 12)
          }
        }

        // Dos cabezales elevados (uno por carril) y un cabezal auxiliar en el poste.
        const x1 = a + dir * 2.55
        const x2 = a + dir * (alcance - 0.35)
        const xMid = (x1 + x2) * 0.5
        for (const cx of [x1, x2]) {
          beam(posteCol, [cx, 6.58, 0], [cx, 6.15, 0], 0.046, 6)
          cabezal(cx, 5.75)
        }
        cabezal(a + dir * 0.24, 3.35)

        // Contador digital central entre los dos cabezales elevados.
        beam(posteCol, [xMid, 6.58, 0], [xMid, 6.26, 0], 0.044, 6)
        box(negro, xMid, 5.95, 0, 0.94, 0.72, 0.26)
        const brillo = verde ? verdeBrillo : rojoBrillo
        const apagado = 0x3b3835
        digitos.forEach((d, idx) => {
          const ox = xMid + (idx === 0 ? -0.21 : 0.21) * frente
          const segs = segmentosDigito[d] || segmentosDigito[8]
          for (let k = 0; k < 3; k++)
            box(segs.includes(k) ? brillo : apagado, ox, 5.95 + 0.22 * (1 - k), frente * 0.142, 0.23, 0.036, 0.022)
          for (let k = 3; k < 7; k++) {
            const sx = (k % 2 ? -0.125 : 0.125) * frente
            const sy = k < 5 ? 0.11 : -0.11
            box(segs.includes(k) ? brillo : apagado, ox + sx, 5.95 + sy, frente * 0.142, 0.034, 0.19, 0.022)
          }
        })
      },
      165,
      true,
    )
  }

  for (const [m, ambos, vSur, vNorte, cSur, cNorte] of crucesSemaforo) {
    // En Ejército los pórticos van junto a las cebras, fuera del tablero.
    portico(m === 1093 ? 1107.5 : m + 8.5, -1, vSur, cSur)
    if (ambos) portico(m === 1093 ? 1081.5 : m - 8.5, 1, vNorte, cNorte)
  }
}
