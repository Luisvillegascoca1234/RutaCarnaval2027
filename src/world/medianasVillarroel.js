// Medianas, jardines centrales, pórticos y bordillos de la Av. Villarroel.
// Cubre las variaciones reales de oeste a este (fuentes-anchos.md):
//   1. Bordillos continuos de las alamedas y paseo del tramo oeste (6 de Octubre – Velasco).
//   2. Mediana ajardinada de ~10,1 m de Av. Brasil hasta Av. Tacna (cuatro tramos cortados
//      en Tejerina, el borde este y la transversal de x≈452): dos hileras alternas de
//      arriates trapeciales de ladrillo rojo con remate continuo claro y llagas, paseo
//      central adoquinado, bancos, farolas dobles con fuste inferior rojo y faroles rojos
//      de copa blanca.
//   3. Pórtico semafórico verde en Av. Brasil y pórtico metálico + semáforos en Av. Tacna.
//   4. Mediana angosta de 3,0 m al este de Av. Tacna (césped, árboles jóvenes y farolas dobles).
import { arriate, losas, suelo } from './este/plazas'
import { lienzo } from './este/piezas'
import { parquesVillarroel } from './anchosVillarroel'

const rojo = 0xb23a36
const muroRojo = 0xa94a40
const remate = 0xe0d6ca
const juntaBlanca = 0xe7dfd4
const acero = 0xa6a8a5
const verdeSenal = 0x2f5a46
const madera = 0x7a5b44
const hierro = 0x2f3133
const losaA = 0xc2ada2
const losaB = 0xb8a399
const losaC = 0xc8b4a9
const cordon = 0xb26256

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
  const tonos = [0x58763e, 0x678348, 0x738c4f]
  globo(s, y + 0.16, d, 0.27, tonos[k % 3], 0.22)
  globo(s + 0.2, y + 0.12, d + 0.14, 0.21, tonos[(k + 1) % 3], 0.17)
  globo(s - 0.18, y + 0.13, d - 0.12, 0.2, tonos[(k + 2) % 3], 0.16)
}

// Remate superior continuo claro sobre el contorno del arriate trapecial.
function remateArriate({ viga }, fuera, dentro, h) {
  const pts = [...fuera, ...[...dentro].reverse()]
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % pts.length]
    viga([a[0], h + 0.025, a[1]], [b[0], h + 0.025, b[1]], 0.23, remate)
  }
}

// Mediana ajardinada de ~10,1 m de ancho entre Brasil y Av. Tacna.
// s va a lo largo del eje del tramo (0..largo); d positivo apunta al sur.
function medianaAjardinada(largo, ancho, { colision = true, semillas = 0 } = {}) {
  const m = ancho / 2
  const margen = 2.4
  const util = Math.max(12, largo - margen * 2)
  const n = Math.max(2, Math.round(util / 14.5))
  const paso = util / n
  return (obstaculo, arbol) => {
    const arboles = []
    for (let i = 0; i < n; i++) {
      const a = margen + i * paso + 0.6
      const b = a + paso - 3.6
      const c = (a + b) / 2
      if (colision) {
        // Bloqueo sólo dentro de los arriates laterales; el paseo central (|d| < 1,6) queda libre.
        for (let s = a + 1.4; s < b - 1.2; s += 2.2) obstaculo(s, m - 1.5, 1.35)
        if (i < n - 1) {
          const aN = a + paso * 0.5
          const bN = b + paso * 0.5
          for (let s = aN + 1.4; s < bN - 1.2; s += 2.2) obstaculo(s, -m + 1.5, 1.35)
        }
        obstaculo(b + 1.8, 2.75, 0.55)
      }
      if ((i + semillas) % 2 === 0) arboles.push([c, m - 1.6, 2.6 + ((i + semillas) % 3) * 0.45])
      if (i < n - 1 && (i + semillas) % 2 === 1)
        arboles.push([c + paso * 0.5, -m + 1.6, 2.5 + ((i + semillas) % 3) * 0.4])
    }
    for (const [s, d, h] of arboles) arbol(s, d, h, 'copa')
    // Farolas altas dobles en el eje cada ~28 m.
    const nDobles = Math.max(2, Math.round(largo / 28))
    const dobles = Array.from(
      { length: nDobles },
      (_, i) => margen + 3 + (i * (largo - margen * 2 - 6)) / Math.max(1, nDobles - 1),
    )
    if (colision) for (const s of dobles) obstaculo(s, 0, 0.25)

    return (g) => {
      const { paño, caja } = g
      // Losa adoquinada con cabeceras achaflanadas para paso peatonal en cada cruce.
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
      losas(paño, [[ch, -m], [largo - ch, -m], [largo - ch, m], [ch, m]], n * 5, 4, 0.16, [losaA, losaB, losaC, losaB])
      suelo(paño, [[0, -m + ch], [ch, -m], [ch, m], [0, m - ch]], 0.16, losaB)
      suelo(paño, [[largo - ch, -m], [largo, -m + ch], [largo, m - ch], [largo - ch, m]], 0.16, losaB)
      borde.forEach((p, i) => {
        const q = borde[(i + 1) % borde.length]
        lienzo(paño, p, q, 0, 0.16, cordon)
        lienzo(paño, q, p, 0, 0.16, cordon)
      })
      for (const d of [-m + 0.1, m - 0.1]) caja(largo / 2, 0.165, d, largo - ch * 2, 0.03, 0.2, cordon)

      // Dos hileras alternas de arriates trapeciales de ladrillo rojo con remate continuo claro.
      for (let i = 0; i < n; i++) {
        const a = margen + i * paso + 0.6
        const b = a + paso - 3.6
        const verdeS = i % 2 ? 0x73884b : 0x6a8044
        const verdeN = i % 2 ? 0x6a8044 : 0x768b4e
        const fueraS = [[a, m - 0.22], [b, m - 0.22]]
        const dentroS = [[a + 1.5, 1.75], [b - 1.5, 1.75]]
        arriate(g, fueraS, dentroS, {
          h: 0.45,
          muro: muroRojo,
          junta: muroRojo,
          relleno: verdeS,
          llagas: juntaBlanca,
        })
        remateArriate(g, fueraS, dentroS, 0.45)
        mataCompuesta(g, a + (b - a) * 0.25, 0.42, m - 1.5, i)
        mataCompuesta(g, a + (b - a) * 0.74, 0.42, m - 1.65, i + 1)

        if (i < n - 1) bancoMediana(g, b + 1.8, 2.75, 1)
        farolCopa(g, b + 0.4, 2.1)

        if (i < n - 1) {
          const aN = a + paso * 0.5
          const bN = b + paso * 0.5
          const fueraN = [[aN, -m + 0.22], [bN, -m + 0.22]]
          const dentroN = [[aN + 1.5, -1.75], [bN - 1.5, -1.75]]
          arriate(g, fueraN, dentroN, {
            h: 0.45,
            muro: muroRojo,
            junta: muroRojo,
            relleno: verdeN,
            llagas: juntaBlanca,
          })
          remateArriate(g, fueraN, dentroN, 0.45)
          mataCompuesta(g, aN + (bN - aN) * 0.28, 0.42, -m + 1.55, i + 2)
          mataCompuesta(g, aN + (bN - aN) * 0.72, 0.42, -m + 1.45, i)
          farolCopa(g, aN - 0.5, -2.1)
        }
      }
      for (const s of dobles) farolaDoble(g, s, 0)
    }
  }
}

// Mediana angosta de 3,0 m al este de Av. Tacna (césped, árboles jóvenes y farolas dobles).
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
        const col = i % 2 ? 0x6b8245 : 0x768a4c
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
    obstaculo(0, 0, 0.22)
    return (g) => {
      const { tubo, caja, viga, globo } = g
      // Semáforo en la punta oeste de la mediana.
      tubo(0, 2.5, 0, 0.07, 5.0, verdeSenal)
      caja(0, 4.75, 0, 0.26, 0.9, 0.3, 0x262b28)
      globo(-0.14, 5.0, 0, 0.08, 0xc83a32)
      globo(-0.14, 4.48, 0, 0.08, 0x35b868)
      // Pórtico verde sobre la calzada sur con paneles direccionales.
      const d0 = 4.6
      const d1 = 12.6
      for (const d of [d0, d1]) tubo(6.2, 2.8, d, 0.09, 5.6, verdeSenal)
      viga([6.2, 5.45, d0], [6.2, 5.45, d1], 0.09, verdeSenal)
      viga([6.2, 5.95, d0 + 0.4], [6.2, 5.95, d1 - 0.4], 0.06, verdeSenal)
      // Paneles informativos verde y amarillo (sin textos inventados).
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
    // Semáforos en esquinas opuestas del cruce con Av. Tacna.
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

function tramoMediana(conjunto, p0, p1, ancho, opciones) {
  const dx = p1[0] - p0[0]
  const dz = p1[1] - p0[1]
  const largo = Math.hypot(dx, dz)
  const giro = Math.atan2(dz, dx)
  const mx = (p0[0] + p1[0]) * 0.5
  const mz = (p0[1] + p1[1]) * 0.5
  const mitad = largo * 0.5
  const base = medianaAjardinada(largo, ancho, opciones)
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

  // Tramo 6A: Av. Brasil – Tejerina (sobre losa bi=712 ensanchada a ~10,1 m).
  tramoMediana(conjunto, [186.3, 244.6], [265.2, 263.8], 10.0, { colision: true, semillas: 0 })

  // Tramo 6B: Tejerina – Borde Este (sobre losa bi=714 ensanchada a ~10,1 m).
  tramoMediana(conjunto, [278.4, 266.9], [384.4, 295.4], 10.0, { colision: true, semillas: 1 })

  // Tramo 7A-1: Borde Este oeste (hasta transversal x≈450).
  tramoMediana(conjunto, [400.5, 298.4], [444.5, 309.7], 10.2, { colision: false, semillas: 2 })

  // Tramo 7A-2: Borde Este este hasta antes del cruce con Av. Tacna (x≈506).
  tramoMediana(conjunto, [458.5, 313.3], [506.0, 325.4], 10.2, { colision: false, semillas: 3 })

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
