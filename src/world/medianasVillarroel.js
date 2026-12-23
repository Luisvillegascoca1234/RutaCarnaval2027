// Medianas, jardines centrales, pórticos y bordillos de la Av. Villarroel.
// Cubre las variaciones reales de oeste a este (fuentes-anchos.md):
//   1. Bordillos continuos de las alamedas y paseo del tramo oeste (6 de Octubre – Velasco).
//   2. Mediana ajardinada de ~10,1 m de Av. Brasil hasta Av. Tacna (cuatro tramos cortados
//      en Tejerina, el borde este y la transversal de x≈452): piso de adoquín rosado
//      pequeño en diagonal (reutilizando walkMat en cityCore.js), dos hileras alternas
//      que combinan arriates trapeciales de ladrillo rojo con remate claro y tramos de
//      talud de césped irregular con borde de tierra pisada (como en la panorámica de
//      Av. Brasil hacia el este), bancos, farolas dobles y faroles rojos de copa blanca.
//   3. Pórtico semafórico verde en Av. Brasil y pórtico metálico + semáforos en Av. Tacna.
//   4. Mediana angosta de 3,0 m al este de Av. Tacna (césped, árboles jóvenes y farolas dobles).
import { arriate, suelo } from './este/plazas'
import { lienzo } from './este/piezas'
import { parquesVillarroel } from './anchosVillarroel'
import { desconches } from './desconche'
import { isPhone } from './gpuMemory'
import { REVOQUE, REVOQUE_VIEJO } from './materia'
import { random } from './path'

const rojo = 0xb23a36
// Revoque pintado: la pintura salta y la humedad sube del césped, y cada color
// de la lista envejece a su manera.
const rojosMuro = [0xa64c41, 0xb05a4c, 0x9f463d, 0xad5346].map((c) => REVOQUE_VIEJO | c)
const muroRojo = rojosMuro[0]
// El remate es cemento vaciado por piezas, cada una de su amasada.
const remates = [0xbdb1a3, 0xb3a797, 0xc4b9ab, 0xaba091, 0xb9ac9b].map((c) => REVOQUE | c)
const juntaBlanca = REVOQUE | 0xcfc5b8
const acero = 0xa6a8a5
const verdeSenal = 0x2f5a46
const madera = 0x7a5b44
const hierro = 0x2f3133
const cordon = REVOQUE_VIEJO | 0xa95f54
const juntaPiso = 0xb49c92
const tierraBase = 0x8e795e
const tierraOscura = 0x7e6a52
const tierraClara = 0x9b866a
const hierbaA = 0x6b7c43
const hierbaB = 0x748248
const hierbaSeca = 0x84824e

function tinte(col, f) {
  const r = Math.min(255, Math.max(0, Math.round(((col >> 16) & 255) * f)))
  const g = Math.min(255, Math.max(0, Math.round(((col >> 8) & 255) * f)))
  const b = Math.min(255, Math.max(0, Math.round((col & 255) * f)))
  return (r << 16) | (g << 8) | b
}

// Contornos achaflanados de las cuatro medianas ajardinadas del este para que
// cityCore.js pinte su suelo con walkMat (adoquín pequeño, cero texturas nuevas).
const tramosEste = [
  { p0: [185.5, 244.7], p1: [265.8, 264.1], ancho: 10.0, colision: true, semillas: 0, norteAbierto: true },
  { p0: [277.3, 266.6], p1: [385.3, 295.2], ancho: 10.0, colision: true, semillas: 1, norteAbierto: false },
  { p0: [400.5, 298.4], p1: [444.5, 309.7], ancho: 10.2, colision: true, semillas: 2, norteAbierto: true },
  { p0: [458.5, 313.3], p1: [506.0, 325.4], ancho: 10.2, colision: true, semillas: 3, norteAbierto: false },
]

function contornoTramo({ p0, p1, ancho }) {
  const dx = p1[0] - p0[0]
  const dz = p1[1] - p0[1]
  const largo = Math.hypot(dx, dz)
  const yaw = Math.atan2(dz, dx)
  const c = Math.cos(yaw)
  const s = Math.sin(yaw)
  const m = ancho / 2 - 0.06
  const ch = 1.4
  const pt = (u, v) => [p0[0] + u * c - v * s, p0[1] + u * s + v * c]
  return {
    origin: p0,
    yaw,
    ring: [
      pt(ch, -m),
      pt(largo - ch, -m),
      pt(largo, -m + ch),
      pt(largo, m - ch),
      pt(largo - ch, m),
      pt(ch, m),
      pt(0, m - ch),
      pt(0, -m + ch),
    ],
  }
}

export const pisosMedianasVillarroel = tramosEste.map(contornoTramo)

// Farol municipal corto de fuste rojo con pantalla blanca de cono invertido.
function farolCopa({ tubo, globo }, s, d) {
  tubo(s, 0.25, d, 0.14, 0.34, 0x8e8a83)
  tubo(s, 1.9, d, 0.055, 3.6, rojo)
  tubo(s, 3.78, d, 0.16, 0.26, 0xeae7dd)
  globo(s, 3.98, d, 0.28, 0xdcdad0, 0.08)
}

// Farola alta doble del eje central: base roja (~2,7 m), fuste galvanizado (~8,8 m) y dos brazos.
function farolaDoble({ tubo, caja, viga }, s, d) {
  tubo(s, 0.22, d, 0.16, 0.3, 0x8d8a83)
  tubo(s, 1.45, d, 0.08, 2.5, rojo)
  tubo(s, 5.75, d, 0.065, 6.2, acero)
  for (const k of [-1, 1]) {
    viga([s, 8.75, d], [s, 8.92, d + k * 1.45], 0.06, acero)
    caja(s, 8.9, d + k * 1.65, 0.28, 0.12, 0.64, 0xdedbd2)
  }
}

// Banco de listones de madera sobre patas oscuras, mirando hacia el paseo central.
function bancoMediana({ caja }, s, d, lado) {
  caja(s, 0.48, d, 1.75, 0.07, 0.44, madera)
  caja(s, 0.82, d + lado * 0.22, 1.75, 0.36, 0.06, madera)
  for (const k of [-0.68, 0.68]) caja(s + k, 0.28, d, 0.07, 0.42, 0.42, hierro)
}

// Mata orgánica de tres brotes bajos para evitar volúmenes geométricos sueltos.
function mataCompuesta({ globo }, s, y, d, k = 0) {
  const tonos = [0x546c38, 0x607740, 0x6b7f46]
  globo(s, y + 0.11, d, 0.25, tonos[k % 3], 0.14)
  globo(s + 0.2, y + 0.08, d + 0.13, 0.2, tonos[(k + 1) % 3], 0.11)
  globo(s - 0.18, y + 0.09, d - 0.11, 0.19, tonos[(k + 2) % 3], 0.1)
}

// Remate superior fino (~5,5 cm de espesor y 25 cm de ancho) sobre un contorno de murete.
function remateContorno({ paño }, pts, h, cerrado = true, desfase = 0) {
  const fin = cerrado ? pts.length : pts.length - 1
  const hw = 0.125
  const y0 = h - 0.005
  const y1 = h + 0.055
  for (let i = 0; i < fin; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % pts.length]
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (l < 0.04) continue
    const tx = (q[0] - p[0]) / l
    const tz = (q[1] - p[1]) / l
    const ux = -tz
    const uz = tx
    const ext = 0.08
    const p0 = [p[0] - tx * ext + ux * desfase, p[1] - tz * ext + uz * desfase]
    const q0 = [q[0] + tx * ext + ux * desfase, q[1] + tz * ext + uz * desfase]
    const a1 = [p0[0] + ux * hw, p0[1] + uz * hw]
    const b1 = [q0[0] + ux * hw, q0[1] + uz * hw]
    const a2 = [p0[0] - ux * hw, p0[1] - uz * hw]
    const b2 = [q0[0] - ux * hw, q0[1] - uz * hw]
    const tono = (k) => remates[(i * 2 + k * 3 + Math.floor(Math.abs(p[0]) * 1.7)) % 5]
    const piezas = isPhone() ? 1 : Math.max(1, Math.round(l / 1.7))
    const en = (a, b, k) => [a[0] + ((b[0] - a[0]) * k) / piezas, a[1] + ((b[1] - a[1]) * k) / piezas]
    for (let k = 0; k < piezas; k++) {
      const [c1, d1, c2, d2] = [en(a1, b1, k), en(a1, b1, k + 1), en(a2, b2, k), en(a2, b2, k + 1)]
      lienzo(paño, c1, d1, y0, y1, tono(k))
      lienzo(paño, d2, c2, y0, y1, tono(k))
      suelo(paño, [c1, d1, d2, c2], y1, tono(k))
    }
    lienzo(paño, a2, a1, y0, y1, tono(0))
    lienzo(paño, b1, b2, y0, y1, tono(piezas - 1))
  }
}

// Revoque caído al pie de las dos caras largas de un arriate: patadas, riego y
// salitre. El muro ocupa los 20 cm a la izquierda del contorno.
function revoqueCaido({ paño }, contorno, h, semilla) {
  if (isPhone()) return
  const r = random(semilla)
  const centro = contorno.reduce((c, p) => [c[0] + p[0] / contorno.length, c[1] + p[1] / contorno.length], [0, 0])
  contorno.forEach((p, i) => {
    const q = contorno[(i + 1) % contorno.length]
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (l < 4) return
    const t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]
    const dentro = (centro[0] - p[0]) * -t[1] + (centro[1] - p[1]) * t[0] > 0
    // Cara vista: la del contorno o la opuesta, siempre de izquierda a derecha.
    const [o, u, sale] = dentro ? [q, [-t[0], -t[1]], 0] : [p, t, 0.2]
    const en = ([x, y, d]) => [o[0] + u[0] * x - u[1] * (sale + d), y, o[1] + u[1] * x + u[0] * (sale + d)]
    const quad = (a, b, c, d, color) => paño(en(a), en(b), en(c), en(d), color)
    desconches({ quad, r }, 0.3, l - 0.3, 0.09, h - 0.04, 14 + r() * 16, r() < 0.5 ? 0xa89c8c : 0x9a8b7a, 0.008)
  })
}

// Muro simple de ladrillo rojo con llagas claras y remate superior fino.
function mureteAbierto(g, pts, h = 0.42) {
  const { paño } = g
  const w = 0.2
  for (let i = 0; i < pts.length - 1; i++) {
    const p = pts[i]
    const q = pts[i + 1]
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (l < 0.05) continue
    const nx = (-(q[1] - p[1]) / l) * (w / 2)
    const nz = ((q[0] - p[0]) / l) * (w / 2)
    const a1 = [p[0] + nx, p[1] + nz]
    const b1 = [q[0] + nx, q[1] + nz]
    const a2 = [p[0] - nx, p[1] - nz]
    const b2 = [q[0] - nx, q[1] - nz]
    lienzo(paño, a1, b1, 0.14, h, muroRojo)
    lienzo(paño, b2, a2, 0.14, h, muroRojo)
    if (i === 0) lienzo(paño, a2, a1, 0.14, h, muroRojo)
    if (i === pts.length - 2) lienzo(paño, b1, b2, 0.14, h, muroRojo)
    const pasos = Math.floor(l / 1.15)
    for (let j = 0; j < pasos; j++) {
      const t = ((j + 0.5) * 1.15) / l
      const mx = p[0] + (q[0] - p[0]) * t
      const mz = p[1] + (q[1] - p[1]) * t
      const tx = ((q[0] - p[0]) / l) * 0.032
      const tz = ((q[1] - p[1]) / l) * 0.032
      for (const k of [-1, 1]) {
        const ox = nx * k * 1.12
        const oz = nz * k * 1.12
        const p1 = [mx + ox - tx * k, 0.15, mz + oz - tz * k]
        const p2 = [mx + ox + tx * k, 0.15, mz + oz + tz * k]
        paño(p1, p2, [p2[0], h, p2[2]], [p1[0], h, p1[2]], juntaBlanca)
      }
    }
  }
  remateContorno(g, pts, h, false)
}

// Bloqueo continuo a lo largo de un segmento (evita atravesar cualquier murete).
function bloquearSegmento(obstaculo, a, b, paso = 0.46, r = 0.44) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n = Math.max(1, Math.ceil(l / paso))
  for (let i = 0; i <= n; i++) {
    const t = i / n
    obstaculo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, r)
  }
}

function bloquearArriate(obstaculo, fuera, dentro) {
  const pts = [...fuera, ...[...dentro].reverse()]
  for (let i = 0; i < pts.length; i++) {
    bloquearSegmento(obstaculo, pts[i], pts[(i + 1) % pts.length])
  }
  // Relleno interior para impedir clics o teletransporte dentro del parterre.
  const sMin = Math.min(...pts.map((p) => p[0])) + 0.9
  const sMax = Math.max(...pts.map((p) => p[0])) - 0.9
  const dMid = (fuera[0][1] + dentro[0][1]) * 0.5
  for (let s = sMin; s <= sMax; s += 1.4) obstaculo(s, dMid, 1.15)
}

// Pequeña mancha orgánica irregular pegada a la superficie yFn(s, d) sin flotar ni proyectar bordes.
function brizna(paño, s, d, yFn, w, a, col) {
  const x = Math.cos(a) * w
  const z = Math.sin(a) * w
  const pts = [
    [s - z * 0.58, d + x * 0.58],
    [s + x, d + z],
    [s + z * 0.65, d - x * 0.65],
    [s - x * 0.88, d - z * 0.88],
  ]
  paño(
    [pts[0][0], yFn(pts[0][0], pts[0][1]), pts[0][1]],
    [pts[1][0], yFn(pts[1][0], pts[1][1]), pts[1][1]],
    [pts[2][0], yFn(pts[2][0], pts[2][1]), pts[2][1]],
    [pts[3][0], yFn(pts[3][0], pts[3][1]), pts[3][1]],
    col,
  )
}

// Textura orgánica de césped altiplánico y calvas de tierra pisada sobre un arriate amurallado.
function texturaTierraEnArriate({ paño, tubo }, a, b, dFuera, dDentro, y, seed, conArbol = false) {
  const r = random(seed)
  const dir = Math.sign(dFuera - dDentro)
  const ancho = Math.abs(dFuera - dDentro)
  // Motas bajas y pegadas al suelo (2-5 mm) rompiendo el relleno plano del arriate.
  let j = 0
  for (let s = a + 1.0; s < b - 1.0; s += 0.36 + r() * 0.34, j++) {
    const borde = s < a + 2.1 || s > b - 2.1 ? 0.45 : 0.24
    const d = dDentro + dir * (borde + r() * Math.max(0.4, ancho - borde - 0.3))
    const w = 0.1 + r() * 0.15
    const p = r()
    const col = p < 0.2 ? tinte(tierraBase, 0.94 + 0.1 * r()) : p < 0.5 ? tinte(hierbaSeca, 0.92 + 0.14 * r()) : tinte(hierbaA, 0.9 + 0.18 * r())
    const y0 = y + 0.002 + (j % 3) * 0.001
    brizna(paño, s, d, () => y0, w, r() * Math.PI, col)
  }
  if (conArbol) tubo((a + b) * 0.5, y + 0.012, dFuera - dir * 1.43, 0.62, 0.025, tierraOscura)
}

// Talud abierto de césped irregular con borde de tierra pisada junto al cordón
// y murete rojo interior separando el paseo adoquinado (panorámica Av. Brasil).
function geometriaTalud(a, b, m, lado) {
  // lado: -1 norte, +1 sur
  const dExt = lado * (m - 0.14)
  const dInt = lado * 1.78
  const muretePts = [
    [a + 0.2, lado * (m - 1.15)],
    [a + 1.35, dInt],
    [b - 1.35, dInt],
    [b - 0.2, lado * (m - 1.15)],
  ]
  return { dExt, dInt, muretePts }
}

function dibujarTaludIrregular(g, a, b, m, lado, seed, conArbol = false) {
  const { paño, tubo, globo } = g
  const r = random(seed)
  const { dExt, dInt, muretePts } = geometriaTalud(a, b, m, lado)
  mureteAbierto(g, muretePts, 0.42)

  const L = b - a
  const segs = Math.max(18, Math.round(L / 0.45))
  const sPts = Array.from({ length: segs + 1 }, (_, i) => a + (L * i) / segs)
  const dMuro = (s) => {
    if (s < a + 1.35) {
      const t = Math.max(0, (s - a - 0.2) / 1.15)
      return lado * (m - 1.15) + (dInt - lado * (m - 1.15)) * t
    }
    if (s > b - 1.35) {
      const t = Math.max(0, (b - 0.2 - s) / 1.15)
      return lado * (m - 1.15) + (dInt - lado * (m - 1.15)) * t
    }
    return dInt
  }

  // Perfil ondulado y natural del borde de césped (tierra pisada en esquinas y orilla del cordón).
  const f1 = 1.8 + r() * 1.2
  const f2 = 4.5 + r() * 2.4
  const f3 = 8.5 + r() * 3.0
  const ph1 = r() * 6.28
  const ph2 = r() * 6.28
  const ph3 = r() * 6.28
  const dCespedExt = sPts.map((s, i) => {
    const u = i / segs
    const esquina = Math.exp(-u * 8.5) + Math.exp(-(1 - u) * 8.5)
    const onda =
      0.26 * Math.sin(u * Math.PI * f1 + ph1) +
      0.16 * Math.sin(u * Math.PI * f2 + ph2) +
      0.09 * Math.sin(u * Math.PI * f3 + ph3)
    const retiro = Math.max(0.16, 0.48 + esquina * 0.85 + onda)
    return dExt - lado * retiro
  })
  const dCespedInt = sPts.map((s, i) => {
    const u = i / segs
    const m0 = dMuro(s)
    const retiro = (u < 0.08 || u > 0.92 ? 0.34 : 0.1) + 0.07 * (0.5 + 0.5 * Math.sin(u * Math.PI * 5 + ph2))
    return m0 + lado * retiro
  })

  // Altura continua del talud (suave lomo desde el cordón hacia el pie del murete).
  const yTalud = (s, d) => {
    const m0 = dMuro(s)
    const denom = m0 - dExt
    const frac = Math.abs(denom) > 0.05 ? Math.max(0, Math.min(1, (d - dExt) / denom)) : 0.5
    return 0.162 + 0.118 * Math.sin(frac * Math.PI * 0.72)
  }

  for (let i = 0; i < segs; i++) {
    const s0 = sPts[i]
    const s1 = sPts[i + 1]
    const m0 = dMuro(s0)
    const m1 = dMuro(s1)
    // Base continua de tierra pisada (tono cálido uniforme con suave variación orgánica).
    suelo(
      paño,
      [
        [s0, dExt, 0.162],
        [s1, dExt, 0.162],
        [s1, m1, yTalud(s1, m1)],
        [s0, m0, yTalud(s0, m0)],
      ],
      0.2,
      tinte(tierraBase, 0.96 + 0.06 * r()),
    )
    // Manto irregular de césped encima, dejando a la vista la tierra pisada en orilla y cabeceras.
    const c0 = dCespedExt[i]
    const c1 = dCespedExt[i + 1]
    const n0 = dCespedInt[i]
    const n1 = dCespedInt[i + 1]
    if (lado * (c0 - n0) > 0.16 && lado * (c1 - n1) > 0.16) {
      const colH = tinte(hierbaA, 0.97 + 0.05 * r())
      suelo(
        paño,
        [
          [s0, c0, yTalud(s0, c0) + 0.005],
          [s1, c1, yTalud(s1, c1) + 0.005],
          [s1, n1, yTalud(s1, n1) + 0.006],
          [s0, n0, yTalud(s0, n0) + 0.006],
        ],
        0.24,
        colH,
      )
    }
  }

  // Dos calvas orgánicas de tierra pisada pegadas a la rasante del talud (sin flotar).
  for (let c = 0; c < 2; c++) {
    const sc = a + L * (0.27 + c * 0.44 + (r() - 0.5) * 0.08)
    const dc = lado * (m - 1.5 - r() * 0.65)
    const rx = 0.42 + r() * 0.34
    const rz = 0.24 + r() * 0.2
    const pts = Array.from({ length: 6 }, (_, i) => {
      const ang = (i * Math.PI * 2) / 6 + r() * 0.35
      const rad = 0.78 + r() * 0.35
      const sx = sc + Math.cos(ang) * rx * rad
      const dz = dc + Math.sin(ang) * rz * rad
      return [sx, dz, yTalud(sx, dz) + 0.009]
    })
    suelo(paño, pts, 0.24, c % 2 ? tierraBase : tierraClara)
  }

  // Motas finas y matas bajas rasantes al talud rompiendo la línea entre hierba y tierra pisada.
  let k = 0
  for (let s = a + 0.6; s < b - 0.6; s += 0.32 + r() * 0.28, k++) {
    const u = (s - a) / L
    const idx = Math.min(segs - 1, Math.floor(u * segs))
    const f = u * segs - idx
    const cEdge = dCespedExt[idx] * (1 - f) + dCespedExt[idx + 1] * f
    const nEdge = dCespedInt[idx] * (1 - f) + dCespedInt[idx + 1] * f
    // Pequeños mechones y briznas rasantes pegados exactamente a yTalud (3-5 mm).
    const dBorde = cEdge + lado * ((r() - 0.5) * 0.28)
    const dy = 0.008 + (k % 3) * 0.001
    const colB =
      r() < 0.38
        ? tinte(tierraBase, 0.94 + 0.1 * r())
        : tinte(r() < 0.45 ? hierbaSeca : hierbaB, 0.9 + 0.16 * r())
    brizna(paño, s, dBorde, (sx, dz) => yTalud(sx, dz) + dy, 0.09 + r() * 0.12, r() * Math.PI, colB)

    // Algún manojo bajo 3D de pasto altiplánico en el borde irregular (sin sombras flotantes).
    if (k % 5 === 0) {
      const dm = cEdge - lado * (0.1 + r() * 0.25)
      globo(s, yTalud(s, dm) + 0.02, dm, 0.14 + r() * 0.06, r() < 0.4 ? hierbaSeca : hierbaA, 0.055)
    }

    if (lado * (cEdge - nEdge) > 0.45 && r() < 0.55) {
      const dMid = nEdge + (cEdge - nEdge) * (0.18 + r() * 0.64)
      const p = r()
      const colM =
        p < 0.25
          ? tinte(tierraBase, 0.94 + 0.1 * r())
          : p < 0.6
            ? tinte(hierbaSeca, 0.92 + 0.14 * r())
            : tinte(hierbaA, 0.9 + 0.18 * r())
      brizna(paño, s, dMid, (sx, dz) => yTalud(sx, dz) + 0.009 + (k % 3) * 0.001, 0.1 + r() * 0.14, r() * Math.PI, colM)
    }
  }
  if (conArbol) {
    const sc = (a + b) * 0.5
    const dc = lado * (m - 1.65)
    tubo(sc, yTalud(sc, dc) + 0.012, dc, 0.65, 0.025, tierraOscura)
  }
}

// Juntas finas de expansión enmarcando el paseo central y cabeceras del adoquín rosado.
function juntasAdoquin({ paño }, largo, m) {
  const y = 0.15
  const ch = 1.4
  const w = 0.015
  for (const d of [-1.55, 1.55]) {
    suelo(
      paño,
      [
        [ch, d - w],
        [largo - ch, d - w],
        [largo - ch, d + w],
        [ch, d + w],
      ],
      y,
      juntaPiso,
    )
  }
  for (const s of [3.2, largo - 3.2]) {
    suelo(
      paño,
      [
        [s - w, -m + 0.22],
        [s + w, -m + 0.22],
        [s + w, m - 0.22],
        [s - w, m - 0.22],
      ],
      y,
      juntaPiso,
    )
  }
}

// Mediana ajardinada de ~10,1 m de ancho entre Brasil y Av. Tacna.
// s va a lo largo del eje del tramo (0..largo); d positivo apunta al sur.
function medianaAjardinada(largo, ancho, { colision = true, semillas = 0, norteAbierto = false } = {}) {
  const m = ancho / 2
  const margen = 2.4
  const util = Math.max(12, largo - margen * 2)
  const n = Math.max(2, Math.round(util / 14.5))
  const paso = util / n
  const esTaludNorte = (i) => norteAbierto || (i + semillas) % 2 === 0

  return (obstaculo, arbol) => {
    const arboles = []
    for (let i = 0; i < n; i++) {
      const a = margen + i * paso + 0.6
      const b = a + paso - 3.6
      const c = (a + b) / 2
      const fueraS = [[a, m - 0.22], [b, m - 0.22]]
      const dentroS = [[a + 1.5, 1.75], [b - 1.5, 1.75]]
      if (colision) {
        bloquearArriate(obstaculo, fueraS, dentroS)
        if (i < n - 1) obstaculo(b + 1.8, 2.75, 0.58)
        obstaculo(b + 0.4, 2.1, 0.28)
      }
      if ((i + semillas) % 2 === 0) arboles.push([c, m - 1.65, 2.6 + ((i + semillas) % 3) * 0.45])

      if (i < n - 1) {
        const aN = a + paso * 0.5
        const bN = b + paso * 0.5
        if (colision) {
          if (esTaludNorte(i)) {
            // Bloquear todo el murete rojo interior del talud + postes; la hierba del borde no se atraviesa por muro.
            const { muretePts } = geometriaTalud(aN, bN, m, -1)
            for (let k = 0; k < muretePts.length - 1; k++) {
              bloquearSegmento(obstaculo, muretePts[k], muretePts[k + 1])
            }
          } else {
            const fueraN = [[aN, -m + 0.22], [bN, -m + 0.22]]
            const dentroN = [[aN + 1.5, -1.75], [bN - 1.5, -1.75]]
            bloquearArriate(obstaculo, fueraN, dentroN)
          }
          obstaculo(aN - 0.5, -2.1, 0.28)
        }
        if ((i + semillas) % 2 === 1)
          arboles.push([c + paso * 0.5, -m + 1.65, 2.5 + ((i + semillas) % 3) * 0.4])
      }
    }
    for (const [s, d, h] of arboles) arbol(s, d, h, 'copa')
    // Farolas altas dobles en el eje cada ~28 m.
    const nDobles = Math.max(2, Math.round(largo / 28))
    const dobles = Array.from(
      { length: nDobles },
      (_, i) => margen + 3 + (i * (largo - margen * 2 - 6)) / Math.max(1, nDobles - 1),
    )
    if (colision) for (const s of dobles) obstaculo(s, 0, 0.28)

    return (g) => {
      const { paño, caja } = g
      // Cordón exterior rojizo envolviendo la losa de adoquín rosado (walkMat en cityCore.js).
      const ch = 1.4
      const borde = [
        [ch, -m],
        [largo - ch, -m],
        [largo, -m + ch],
        [largo, m - ch],
        [largo - ch, m],
        [ch, m],
        [0, m - ch],
        [0, -m + ch],
      ]
      borde.forEach((p, i) => {
        const q = borde[(i + 1) % borde.length]
        lienzo(paño, p, q, 0, 0.155, cordon)
        lienzo(paño, q, p, 0, 0.155, cordon)
      })
      for (const d of [-m + 0.09, m - 0.09]) caja(largo / 2, 0.152, d, largo - ch * 2, 0.024, 0.18, cordon)
      juntasAdoquin(g, largo, m)

      // Dos hileras alternas: arriates trapeciales con manchas de tierra y taludes irregulares.
      for (let i = 0; i < n; i++) {
        const a = margen + i * paso + 0.6
        const b = a + paso - 3.6
        const verdeS = i % 2 ? hierbaA : hierbaB
        const verdeN = i % 2 ? hierbaB : hierbaA
        const fueraS = [[a, m - 0.22], [b, m - 0.22]]
        const dentroS = [[a + 1.5, 1.75], [b - 1.5, 1.75]]
        arriate(g, fueraS, dentroS, {
          h: 0.44,
          muro: rojosMuro[(i + semillas) % 4],
          junta: rojosMuro[(i + semillas) % 4],
          relleno: verdeS,
          llagas: juntaBlanca,
        })
        remateContorno(g, [...fueraS, ...[...dentroS].reverse()], 0.44, true, 0.1)
        revoqueCaido(g, [...fueraS, ...[...dentroS].reverse()], 0.44, 611 + semillas * 53 + i * 7)
        texturaTierraEnArriate(g, a, b, m - 0.22, 1.75, 0.38, 9101 + semillas * 97 + i * 13, (i + semillas) % 2 === 0)
        mataCompuesta(g, a + (b - a) * 0.24, 0.39, m - 1.55, i)
        mataCompuesta(g, a + (b - a) * 0.76, 0.39, m - 1.65, i + 1)

        if (i < n - 1) bancoMediana(g, b + 1.8, 2.75, 1)
        farolCopa(g, b + 0.4, 2.1)

        if (i < n - 1) {
          const aN = a + paso * 0.5
          const bN = b + paso * 0.5
          const arbolN = (i + semillas) % 2 === 1
          if (esTaludNorte(i)) {
            dibujarTaludIrregular(g, aN, bN, m, -1, 4301 + semillas * 131 + i * 19, arbolN)
            mataCompuesta(g, aN + (bN - aN) * 0.32, 0.24, -m + 1.85, i + 2)
          } else {
            const fueraN = [[aN, -m + 0.22], [bN, -m + 0.22]]
            const dentroN = [[aN + 1.5, -1.75], [bN - 1.5, -1.75]]
            arriate(g, fueraN, dentroN, {
              h: 0.44,
              muro: rojosMuro[(i + semillas + 2) % 4],
              junta: rojosMuro[(i + semillas + 2) % 4],
              relleno: verdeN,
              llagas: juntaBlanca,
            })
            remateContorno(g, [...fueraN, ...[...dentroN].reverse()], 0.44, true, 0.1)
            revoqueCaido(g, [...fueraN, ...[...dentroN].reverse()], 0.44, 853 + semillas * 53 + i * 7)
            texturaTierraEnArriate(g, aN, bN, -m + 0.22, -1.75, 0.38, 7207 + semillas * 83 + i * 17, arbolN)
            mataCompuesta(g, aN + (bN - aN) * 0.26, 0.39, -m + 1.55, i + 2)
            mataCompuesta(g, aN + (bN - aN) * 0.74, 0.39, -m + 1.45, i)
          }
          farolCopa(g, aN - 0.5, -2.1)
        }
      }
      for (const s of dobles) farolaDoble(g, s, 0)
    }
  }
}

// Mediana angosta de 3,0 m al este de Av. Tacna (césped, tierra en bordes, árboles y farolas dobles).
function medianaAngosta(largo, ancho = 3.0) {
  const m = ancho / 2
  const nArboles = Math.max(2, Math.floor(largo / 18))
  const nFarolas = Math.max(2, Math.round(largo / 28))
  return (_, arbol) => {
    for (let i = 0; i < nArboles; i++) {
      const s = 9 + i * ((largo - 18) / Math.max(1, nArboles - 1))
      arbol(s, 0, 3.0 + (i % 3) * 0.4, 'copa')
    }
    return (g) => {
      const { paño, caja } = g
      const ch = 0.8
      const borde = [
        [ch, -m],
        [largo - ch, -m],
        [largo, 0],
        [largo - ch, m],
        [ch, m],
        [0, 0],
      ]
      borde.forEach((p, i) => {
        const q = borde[(i + 1) % borde.length]
        lienzo(paño, p, q, 0, 0.22, 0xa89f96)
        lienzo(paño, q, p, 0, 0.22, 0xa89f96)
      })
      for (const d of [-m + 0.08, m - 0.08]) caja(largo / 2, 0.22, d, largo - ch * 2, 0.06, 0.16, 0xb8aca0)
      const segs = Math.max(4, Math.round(largo / 12))
      for (let i = 0; i < segs; i++) {
        const s0 = ch + (i * (largo - ch * 2)) / segs
        const s1 = ch + ((i + 1) * (largo - ch * 2)) / segs
        const col = i % 3 === 0 ? hierbaSeca : i % 2 ? hierbaA : hierbaB
        paño([s0, 0.22, -m + 0.16], [s1, 0.22, -m + 0.16], [s1, 0.3, 0], [s0, 0.3, 0], col)
        paño([s0, 0.3, 0], [s1, 0.3, 0], [s1, 0.22, m - 0.16], [s0, 0.22, m - 0.16], col)
        if (i % 2 === 0) mataCompuesta(g, (s0 + s1) * 0.5, 0.26, 0, i)
      }
      suelo(paño, [[0, 0], [ch, -m], [ch, m]], 0.22, 0x9e958a)
      suelo(paño, [[largo, 0], [largo - ch, m], [largo - ch, -m]], 0.22, 0x9e958a)
      for (let i = 0; i < nFarolas; i++) {
        const s = 14 + i * ((largo - 28) / Math.max(1, nFarolas - 1))
        farolaDoble(g, s, 0)
      }
    }
  }
}

// Semáforo simple de brazo (cabeza vertical con sus tres ópticas).
function semaforoBrazo({ tubo, caja, viga, globo }, s, d, dirBrazo = 1) {
  tubo(s, 2.7, d, 0.08, 5.4, verdeSenal)
  viga([s, 5.2, d], [s, 5.5, d + dirBrazo * 3.1], 0.075, verdeSenal)
  const db = d + dirBrazo * 2.5
  caja(s, 5.15, db, 0.26, 0.92, 0.32, 0x262b28)
  for (const [dy, c] of [[0.28, 0xc83a32], [0, 0xd8a832], [-0.28, 0x35b868]]) {
    globo(s - 0.14, 5.15 + dy, db, 0.08, c)
    globo(s + 0.14, 5.15 + dy, db, 0.08, c)
  }
}

// Pórtico semafórico y de señalización de la calzada sur junto a Av. Brasil (visto en Street View).
function porticoBrasil() {
  return (obstaculo) => {
    obstaculo(0, 0, 0.24)
    return (g) => {
      const { tubo, caja, viga, globo } = g
      tubo(0, 2.5, 0, 0.07, 5.0, verdeSenal)
      caja(0, 4.75, 0, 0.26, 0.9, 0.3, 0x262b28)
      globo(-0.14, 5.0, 0, 0.08, 0xc83a32)
      globo(-0.14, 4.48, 0, 0.08, 0x35b868)
      const d0 = 4.6
      const d1 = 12.6
      for (const d of [d0, d1]) tubo(6.2, 2.8, d, 0.09, 5.6, verdeSenal)
      viga([6.2, 5.45, d0], [6.2, 5.45, d1], 0.09, verdeSenal)
      viga([6.2, 5.95, d0 + 0.4], [6.2, 5.95, d1 - 0.4], 0.06, verdeSenal)
      caja(6.15, 5.4, d0 + 1.8, 0.07, 0.95, 2.3, 0x2a6648)
      caja(6.15, 5.4, d0 + 4.3, 0.07, 0.95, 2.2, 0x2a6648)
      caja(6.15, 5.4, d0 + 6.4, 0.07, 0.95, 1.4, 0xd8a832)
    }
  }
}

// Pórtico metálico aéreo en el lado este del cruce con Av. Tacna + semáforos de cruce.
function porticoTacna(ancho = 20.5) {
  const m = ancho / 2
  return () => (g) => {
    const { tubo, caja, viga } = g
    for (const d of [-m, m]) {
      tubo(0, 3.1, d, 0.13, 6.2, acero)
      tubo(0, 0.25, d, 0.24, 0.5, 0x8f8c85)
    }
    for (const y of [5.5, 6.15]) viga([0, y, -m], [0, y, m], 0.09, acero)
    for (let d = -m + 1.2; d < m - 0.8; d += 2.2) {
      viga([0, 5.5, d], [0, 6.15, d + 1.1], 0.05, acero)
      viga([0, 6.15, d + 1.1], [0, 5.5, d + 2.2], 0.05, acero)
    }
    caja(0.08, 5.82, -2.5, 0.08, 1.05, 8.2, 0x6f7e77)
    semaforoBrazo(g, -23.5, -14.8, 1)
    semaforoBrazo(g, -4.5, 11.4, -1)
  }
}

// Bordillo continuo para las tres alamedas/paseos del tramo oeste ensanchados,
// anclado en el centro de cada parque para cargarse en su propia celda.
function bordilloParque(conjunto, claveOrigen) {
  const pts = parquesVillarroel([claveOrigen.split(',').map(Number)])
  if (pts.length < 4) return
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length
  const cz = pts.reduce((a, p) => a + p[1], 0) / pts.length
  const rel = pts.map(([x, z]) => [x - cx, z - cz])
  conjunto(
    cx,
    cz,
    0,
    () => ({ paño }) => {
      for (let i = 0; i < rel.length; i++) {
        const a = rel[i]
        const b = rel[(i + 1) % rel.length]
        lienzo(paño, a, b, 0, 0.145, 0xc8bfb2)
        lienzo(paño, b, a, 0, 0.145, 0xc8bfb2)
      }
    },
    { entero: true },
  )
}

function tramoMediana(conjunto, { p0, p1, ancho, colision, semillas, norteAbierto }) {
  const dx = p1[0] - p0[0]
  const dz = p1[1] - p0[1]
  const largo = Math.hypot(dx, dz)
  const giro = Math.atan2(dz, dx)
  const mx = (p0[0] + p1[0]) * 0.5
  const mz = (p0[1] + p1[1]) * 0.5
  const mitad = largo * 0.5
  const base = medianaAjardinada(largo, ancho, { colision, semillas, norteAbierto })
  conjunto(
    mx,
    mz,
    giro,
    (obstaculo, arbol) => {
      const draw = base(
        (s, d, r) => obstaculo(s - mitad, d, r),
        (s, d, h, f) => arbol(s - mitad, d, h, f),
      )
      return (g) => {
        const sh = (s) => s - mitad
        const pt = (p) => [p[0] - mitad, p[1], p[2]]
        draw({
          caja: (s, y, d, ...rest) => g.caja(sh(s), y, d, ...rest),
          tubo: (s, y, d, ...rest) => g.tubo(sh(s), y, d, ...rest),
          globo: (s, y, d, ...rest) => g.globo(sh(s), y, d, ...rest),
          paño: (a, b, c, d, col) => g.paño(pt(a), pt(b), pt(c), pt(d), col),
          viga: (a, b, ...rest) => g.viga(pt(a), pt(b), ...rest),
        })
      }
    },
    { entero: true },
  )
}

export function medianasVillarroel(conjunto) {
  // Bordillos perimetrales de las tres alamedas oeste (6 de Octubre – Velasco Galvarro).
  for (const clave of ['-410.93,129.45', '-284.12,140.23', '-187.94,147.89']) {
    bordilloParque(conjunto, clave)
  }

  // Semáforo y pórtico vial al este de la Rotonda Ex-Terminal / Av. Brasil.
  conjunto(186.8, 244.8, 0.244, porticoBrasil(), { entero: true })

  // Cuatro tramos de mediana ajardinada de ~10–10,2 m entre Av. Brasil y Av. Tacna.
  for (const t of tramosEste) tramoMediana(conjunto, t)

  // Cruce Av. Tacna (x≈506..536) abierto, con pórtico metálico y semáforos.
  conjunto(529.0, 330.8, 0.26, porticoTacna(20.0), { entero: true })

  // Tramo 7B: Este de Av. Tacna (cinturón), mediana angosta de 3,0 m en dos tramos.
  for (const [p0, p1] of [
    [[537.5, 333.0], [591.0, 347.2]],
    [[591.0, 347.2], [644.0, 361.4]],
  ]) {
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
    conjunto(p0[0], p0[1], Math.atan2(p1[1] - p0[1], p1[0] - p0[0]), medianaAngosta(L, 3.0), { entero: true })
  }
}
