import { altitude } from '../grade'
import { mezclaDe } from '../jardineria'
import { M, piezas } from './acabados'
import { CARTEL, HIERRO, CHAPA, TELA, MOLDURA } from '../materia'
import { seguirContinuo } from '../seguirMuro'

// Hospital Obrero Nº 4 (Caja Nacional de Salud), entre Av. Sargento Flores,
// Av. La Paz, calle Lira y la callejuela oeste. Planta, cubiertas y patios de
// la imagen satelital (Bing, Esri junio 2025) y las aéreas de Mapillary del
// 19-07-2025; fachadas, portada y carpintería de Street View (2015-2024).
const { abs, cos, sin, hypot, atan2, max, min, round, PI } = Math
const lados = [-1, 1]

const blanco = 0xcbccc4, crema = 0xcfcbbc, zocGris = 0x979388
const verdeCns = 0x26624d, verdeClaro = 0x3b8a64, techoVerde = 0x25685a
const techoAzul = 0x3a7cd0, techoGris = 0xbac2c6, techoClaro = 0xcfd4d4, techoOxido = 0x7c4f40
const marcoOsc = 0x344842
// Cortinas vistas en las fotos: azulonas en La Paz y cálidas hacia Lira.
// Cortinas y vidrios pintados: rosa, crema, ámbar y azul (Street View, Lira y Sargento Flores).
const telas = [['cristal', 0xd5dee4], ['cortina', 0xe88f98], ['visillo', 0xf0e6cc], ['cortina', 0xe9b968], ['cristal', 0xd5dee4], ['cortina', 0xa9c3dc], ['visillo', 0xe9a9a4]]
const acera = 0xd2cdc2, cesped = 0x56753f, piedra = 0x9c927d

// Polígono horizontal que sigue el relieve natural del suelo; el césped va liso.
const suelo = (g, pts, y, color) => piezas(g).piso(pts, y, color === cesped || color === 0x708552 ? null : M.losa, color)

// Césped sobre un suelo verde del recinto.
const prado = ({ verde }, pts, y) => verde.parche(pts.map(([s, d]) => [s, y + .02, d]), { ...mezclaDe(0x7d8a52), densidad: 1.6 })

const tramos = (pts, hacer) => {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = pts[i], [c, e] = pts[i + 1], L = hypot(c - a, e - b)
    if (L > .05) hacer((a + c) / 2, (b + e) / 2, L, atan2(-(e - b), c - a), [a, b], [c, e])
  }
}

// Cotas extremas de un bloque nivelado sobre la ladera (cotaAbsoluta: true).
function cotasBloque(x, z, giro, L, W) {
  const pt = (s, d) => altitude(x + s * cos(giro) - d * sin(giro), z + s * sin(giro) + d * cos(giro))
  const e = [pt(-L / 2, -W / 2), pt(L / 2, -W / 2), pt(-L / 2, W / 2), pt(L / 2, W / 2), pt(0, 0)]
  return { y0: max(...e) - .35, base: min(...e) - .6 }
}

// Ventana del hospital sobre el plano de un muro: marco verde, vidrio con su
// cortina, la sombra del dintel y el alféizar. eje y k dicen hacia dónde mira.
function ventana(p, eje, k, plano, c, y, ancho, alto, { marco = marcoOsc, tela = 0, hojas = 2 } = {}) {
  const { lamina } = p, [celda, tono] = telas[tela % 7]
  const sombra = [16, 8, 0].reduce((s, q) => s | round((tono >> q & 255) * .55) << q, 0)
  lamina(eje, k, plano, c, y, ancho + .16, alto + .16, .025, M.revoque, marco)
  lamina(eje, k, plano, c, y, ancho, alto, .04, celda, [tono, tono, sombra, sombra])
  for (let i = 1; i < hojas; i++) lamina(eje, k, plano, c + (i / hojas - .5) * ancho, y, .05, alto, .046, M.revoque, marco)
  lamina(eje, k, plano, c, y + alto * .2, ancho, .045, .046, M.revoque, marco)
  lamina(eje, k, plano, c, y - alto / 2 - .1, ancho + .26, .1, .075, M.losa, 0xc3c1b6)
  const z = plano + k * .075, q = (s, v) => (eje === 'd' ? [c + s * (ancho / 2 + .13), y - alto / 2 - .05, v] : [v, y - alto / 2 - .05, c - s * (ancho / 2 + .13)])
  p.cara(q(-k, z), q(k, z), q(k, plano), q(-k, plano), M.losa, 0xd4d2c8)
}
// Fila de ventanas repartidas entre s0 y s1 en una cara larga.
function filaVentanas(g, s0, s1, y, d, k, n, { ancho = 1.6, alto = 1.35, marco = marcoOsc, tono = 0 } = {}) {
  const p = piezas(g), paso = (s1 - s0) / n
  for (let i = 0; i < n; i++) ventana(p, 'd', k, d, s0 + (i + .5) * paso, y, ancho, alto, { marco, tela: i * 3 + tono * 7, hojas: ancho > 2.2 ? 3 : 2 })
}

// Cubierta a dos aguas con alero pintado de verde CNS y hastiales.
function cubiertaDosAguas(g, L, W, y, sube, color, { muro = blanco, vuelo = .45, alero = verdeCns, clara } = {}) {
  const { caja } = g, { cara } = piezas(g), a = L / 2 + vuelo, b = W / 2 + vuelo, t = y + sube, c2 = clara ?? (color - 0x070706)
  cara([-a, y, b], [a, y, b], [a, t, 0], [-a, t, 0], M.calamina, color)
  cara([a, y, -b], [-a, y, -b], [-a, t, 0], [a, t, 0], M.calamina, c2)
  for (const k of lados) {
    cara([k * L / 2, y, k * W / 2], [k * L / 2, y, -k * W / 2], [k * L / 2, t - .08, 0], [k * L / 2, t - .08, 0], M.revoque, muro)
    caja(0, y - .04, k * (W / 2 + vuelo * .6), L + vuelo * 2, .22, .16, MOLDURA | alero)
    caja(k * (L / 2 + .06), y - .06, 0, .18, .22, W + vuelo * 2, MOLDURA | alero)
  }
  caja(0, t + .04, 0, L + vuelo * 2, .12, .26, MOLDURA | alero)
}

// Extractor eólico / ventilador de techo y equipo de aire acondicionado (LOD cercano).
function extractor(g, s, y, d) {
  g.caja(s, y + .22, d, .58, .44, .58, CHAPA | 0x9aa0a4)
  g.tubo(s, y + .62, d, .34, .38, CHAPA | 0xc9ced0)
  g.globo(s, y + .84, d, .34, 0xd8dcde, .16)
}
function equipoAC(g, s, y, d, k) {
  g.caja(s, y, d + k * .26, .82, .56, .34, CHAPA | 0xd9d8d0)
  g.caja(s - .16, y, d + k * .44, .38, .38, .03, 0x3b4042)
}

// Ambulancia blanca de la CNS con franja verde y cruz verde.
function ambulancia(conjunto, x, z, giro) {
  conjunto(x, z, giro, () => ({ caja }) => {
    caja(0, .92, 0, 5.1, .92, 1.92, CHAPA | 0xf2f4f0)
    caja(-.5, 1.82, 0, 3.8, .92, 1.86, CHAPA | 0xf2f4f0)
    caja(1.75, 1.62, 0, .9, .62, 1.72, 0x2d3a42)
    caja(-.5, 1.18, 0, 3.84, .18, 1.95, CHAPA | verdeCns)
    caja(0, 2.34, 0, .28, .14, .95, 0x2456c4)
    for (const s of [-1.5, 1.55]) for (const d of lados) caja(s, .38, d * .88, .66, .66, .22, 0x1e2022)
  }, {
    entero: true,
    cercano: ({ caja }) => {
      // Cruces verdes en ambos costados y en el techo, faros y parabrisas.
      for (const k of lados) {
        caja(-.5, 1.72, k * .95, .72, .22, .03, CHAPA | verdeCns)
        caja(-.5, 1.72, k * .95, .22, .72, .03, CHAPA | verdeCns)
        caja(-1.6, 1.76, k * .94, .9, .54, .03, 0x2c3c44)
      }
      caja(-.5, 2.3, 0, .82, .03, .26, CHAPA | verdeCns)
      caja(-.5, 2.3, 0, .26, .03, .82, CHAPA | verdeCns)
      caja(2.56, .88, 0, .06, .26, 1.5, CHAPA | 0xd8dce0)
      caja(-2.56, 1.3, 0, .06, .16, 1.7, 0xb82e2c)
    },
  })
}

// Coche estacionado en el patio o estacionamiento del hospital.
function cochePatio(conjunto, x, z, giro, color) {
  conjunto(x, z, giro, () => ({ caja }) => {
    caja(0, .68, 0, 4.1, .58, 1.68, color)
    caja(-.18, 1.22, 0, 2.25, .52, 1.48, 0x2a3136)
    caja(-.18, 1.5, 0, 2.05, .07, 1.44, color)
    for (const s of [-1.25, 1.25]) for (const d of lados) caja(s, .34, d * .78, .58, .58, .18, 0x1e2022)
  }, { entero: true })
}

export function hospitalObrero(registrar) {
  // El recinto se midió con las calles ya a su ancho y toda su manzana se corrió después
  // casi lo mismo: va entero con ella, sin despegar un pabellón de otro ni de su muro.
  const [dx, dz] = [[-796, -207.7], [-790, -133.4]].reduce(([u, v], [x, z]) => { const [a, b] = seguirContinuo(x, z); return [u + (a - x) / 2, v + (b - z) / 2] }, [0, 0])
  const conjunto = (x, z, ...resto) => registrar(x + dx, z + dz, ...resto)
  // 1) Suelos diferenciados: estacionamiento oeste, jardinera trapezoidal blanca,
  //    patio jardín norte y atrio de acceso sobre Av. La Paz.
  conjunto(-800, -172, 0, (bloqueo, plantar) => {
    // Arbolado real del hospital (Bing + Mapillary 19-07-2025):
    // isleta oeste, jardín norte entre alas y frente arbolado sobre La Paz.
    for (const [x, z, h, f] of [
      [-825.5, -187, 8.5, 'copa'], [-824.5, -178, 7.6, 'copa'], [-823, -167, 8.2, 'copa'], [-819.5, -162, 6.8, 'copa'],
      [-813, -177, 7.4, 'copa'], [-815, -203, 9.2, 'copa'],
      [-780, -201, 10.5, 'copa'], [-776, -193, 11.2, 'copa'], [-782, -190, 9.5, 'pine'], [-775, -185, 8.8, 'copa'],
      [-756, -188, 10.4, 'pine'], [-755, -197, 8.4, 'copa'], [-758, -163, 7.6, 'copa'], [-756, -155, 6.8, 'copa'],
    ]) plantar(x + 800, z + 172, h, f)
    return (g) => {
      const p = (x, z) => [x + 800, z + 172], P = (pts) => pts.map((q) => p(...q))
      // Explanada oeste de estacionamiento y patio de servicio suroeste (losa gris-crema clara).
      suelo(g, P([[-843, -208], [-805, -205], [-798, -132], [-843, -132]]), .145, 0xcac5b9)
      // Juntas de dilatación y pasos en el estacionamiento oeste.
      for (const z of [-195, -180, -165, -150, -138]) g.caja(-24, .152, z + 172, 32, .01, .14, 0xaba599)
      // Jardinera trapezoidal blanca del estacionamiento (muy visible desde el aire).
      const isla = P([[-829.5, -195.5], [-824, -195.5], [-819.5, -163], [-823, -160], [-828.5, -168]])
      suelo(g, isla, .34, 0x708552); prado(g, isla, .34)
      tramos([...isla, isla[0]], (s, d, L, giro) => {
        g.caja(s, .28, d, L + .18, .28, .48, MOLDURA | 0xe8e5dc, giro)
        g.caja(s, .43, d, L + .22, .06, .54, MOLDURA | 0xf2f0e8, giro)
      })
      // Patio jardín interior entre las alas norte.
      suelo(g, P([[-788, -204], [-771, -201.5], [-771, -182], [-788, -182]]), .15, cesped); prado(g, P([[-788, -204], [-771, -201.5], [-771, -182], [-788, -182]]), .15)
      // Atrio de acceso frontal sobre Av. La Paz (adoquín/cemento claro + rampa ambulancias).
      suelo(g, P([[-761, -200], [-752.5, -199], [-748, -145], [-761, -145]]), .15, acera)
      // Jardineras verdes flanqueando la escalinata principal.
      suelo(g, P([[-758.5, -196.5], [-753.2, -195.8], [-752.2, -182], [-758.5, -182]]), .22, cesped); prado(g, P([[-758.5, -196.5], [-753.2, -195.8], [-752.2, -182], [-758.5, -182]]), .22)
      suelo(g, P([[-758.5, -169], [-751.5, -169], [-750.5, -152], [-758.5, -152]]), .22, cesped); prado(g, P([[-758.5, -169], [-751.5, -169], [-750.5, -152], [-758.5, -152]]), .22)
      // Calzada curva de acceso y salida de ambulancias (pavimento gris medio).
      suelo(g, P([[-759.5, -190], [-752.5, -197.5], [-752.2, -193], [-758.5, -185], [-758.5, -167], [-751, -161], [-751.5, -156], [-759.5, -164]]), .16, 0x9b9890)
    }
  }, { entero: true })

  // 2) Tinglado largo de estacionamiento sobre el borde oeste (x -846..-839.5, z -212..-135)
  //    y cobertizo + subestación eléctrica en el frente norte (Av. Sargento Flores).
  const Lting = 76, Wting = 6.2
  conjunto(-843.2, -173.5, 1.545, () => (g) => {
    const { y0, base } = cotasBloque(-843.2, -173.5, 1.545, Lting, Wting), h = 3.5
    // Pared trasera oeste y cubierta inclinada oxidada hacia el patio.
    piezas(g).caja(0, (base + y0 + h) / 2, Wting / 2 - .18, Lting, y0 + h - base, .32, 0xa89b88, M.bloque)
    piezas(g).cara([-Lting / 2, y0 + h + .3, Wting / 2], [Lting / 2, y0 + h + .3, Wting / 2], [Lting / 2, y0 + h - .5, -Wting / 2], [-Lting / 2, y0 + h - .5, -Wting / 2], M.calamina, techoOxido)
    for (let s = -Lting / 2 + 2; s <= Lting / 2 - 2; s += 6.2) g.caja(s, (base + y0 + h - .5) / 2, -Wting / 2 + .2, .16, y0 + h - .5 - base, .16, HIERRO | 0x5c5854)
  }, { cotaAbsoluta: true })

  // Cobertizo noroeste de calamina gris (visto sobre el muro de piedra en sv_hosp_flores_oeste)
  // y caseta de subestación eléctrica (sv_hosp_flores_porton).
  conjunto(-831.5, -208.5, .145, () => (g) => {
    const { y0, base } = cotasBloque(-831.5, -208.5, .145, 17, 7), h = 3.9
    piezas(g).caja(0, (base + y0 + h) / 2, 0, 17, y0 + h - base, 6.4, 0x8f8a82, M.revoque)
    piezas(g).cara([-8.8, y0 + h + .35, 3.6], [8.8, y0 + h + .35, 3.6], [8.8, y0 + h - .15, -3.6], [-8.8, y0 + h - .15, -3.6], M.calamina, 0x9aa0a2)
  }, { cotaAbsoluta: true })

  conjunto(-817.5, -206.8, .145, () => (g) => {
    const { y0, base } = cotasBloque(-817.5, -206.8, .145, 7.6, 5.2), h = 4.4
    piezas(g).caja(0, (base + y0 + h) / 2, 0, 7.6, y0 + h - base, 5.2, 0xa8a395, M.revoque)
    g.caja(0, y0 + h + .12, 0, 8.0, .18, 5.6, 0x726d66)
    // Murete de ladrillo visto que baja hacia el portón verde (sv_hosp_flores_porton.jpg).
    piezas(g).caja(5.6, (base + y0 + 2.4) / 2, -2.1, 3.6, y0 + 2.4 - base, .45, 0xa5624a, M.ladrillo)
  }, {
    cotaAbsoluta: true,
    cercano: (g) => {
      const { y0 } = cotasBloque(-817.5, -206.8, .145, 7.6, 5.2)
      // Subestación / racks de aisladores y canecillos del tejado vistos sobre la tapia en Street View.
      for (const s of [-5.2, -4.4, -3.6]) {
        g.tubo(s, y0 + 2.4, -.5, .07, 4.8, HIERRO | 0x7a7872)
        g.caja(s, y0 + 3.4, -.5, .36, .16, .9, CHAPA | 0x5c5f62)
      }
      g.caja(-4.4, y0 + 3.1, -.5, 2.2, .12, .12, CHAPA | 0x5c5f62)
      for (let s = -3.4; s <= 3.4; s += .85) g.caja(s, y0 + 4.34, -2.72, .12, .18, .38, HIERRO | 0x6c685e)
      // Juntas horizontales de encofrado y leve pátina en la caseta.
      for (const y of [y0 + 2.4, y0 + 3.4]) g.caja(0, y, -2.62, 7.6, .04, .03, HIERRO | 0x8d887c)
    },
  })

  // 3) ALA OESTE N-S (3 plantas + hastial con 3 galerías triples enmarcadas en verde CNS
  //    hacia Av. Sargento Flores + cubierta gris a dos aguas con extractores eólicos).
  {
    const cx = -804, cz = -185.5, giro = 1.545, L = 35, W = 13.6, h = 10.4
    const { y0, base } = cotasBloque(cx, cz, giro, L, W)
    conjunto(cx, cz, giro, () => (g) => {
      piezas(g).caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, blanco, M.revoque)
      piezas(g).caja(0, (base + y0 + 1.1) / 2, 0, L + .1, y0 + 1.1 - base, W + .1, zocGris, M.murete)
      cubiertaDosAguas(g, L, W, y0 + h, 2.4, techoGris, { clara: 0xaeb6ba })
      // Caras largas (oeste d>0 y este d<0): ventanas por planta, no bandas lisas.
      for (let p = 0; p < 3; p++) {
        const y = y0 + 1.9 + p * 3.1
        filaVentanas(g, -L / 2 + 2, L / 2 - 2, y, W / 2, 1, 9, { ancho: 1.75, alto: 1.45, tono: p * 2 })
        filaVentanas(g, -L / 2 + 2, L / 2 - 2, y, -W / 2, -1, 8, { ancho: 1.75, alto: 1.45, tono: p + 1 })
      }
      // Hastial norte (s = -L/2, el que mira de frente a Av. Sargento Flores en sv_hosp_flores_porton):
      // tres pisos de galerías triples acristaladas recercadas por marcos verdes finos + ventanita en el tímpano.
      const fn = -L / 2
      for (let p = 0; p < 3; p++) {
        const y = y0 + 2.0 + p * 3.05, b = p === 0 ? 5.6 : 8.6, al = 2.15
        // Fondo claro rehundido + 4 perfiles del marco verde perimetral (sin tapar los vidrios).
        g.caja(fn - .04, y, 0, .08, al, b, MOLDURA | 0xddd9cc)
        for (const k of lados) {
          g.caja(fn - .14, y + k * (al / 2 + .09), 0, .28, .18, b + .36, MOLDURA | verdeCns)
          g.caja(fn - .14, y, k * (b / 2 + .09), .28, al + .36, .18, MOLDURA | verdeCns)
        }
        // Tres vanos acristalados separados por machones claros; en planta baja, puerta rojiza a la izquierda.
        const vanos = p === 0 ? [-1.35, 1.35] : [-2.8, 0, 2.8]
        for (const d of vanos) {
          if (p === 0 && d > 0) piezas(g).lamina('s', -1, fn - .08, d, y - .06, 2, 2.02, .05, 'madera', 0xe08a7c)
          else ventana(piezas(g), 's', -1, fn - .08, d, y + .12, 2.1, 1.68, { marco: verdeCns, tela: [1, 3, 6, 2, 3, 1, 3][p * 3 + round(d / 2.8) + 1 & 7] ?? 2 })
        }
        if (p > 0) for (const d of [-1.4, 1.4]) g.caja(fn - .12, y, d, .14, al, .34, MOLDURA | 0xebe8df)
      }
      // Ventanita cuadrada del tímpano norte y marquesina del acceso norte.
      g.caja(fn - .06, y0 + h + 1.25, 0, .12, 1.15, 1.35, 0x343a3c)
      g.caja(fn - 1.4, y0 + 3.15, -1.6, 2.8, .22, 6.2, MOLDURA | verdeCns)
      for (const d of [-4.2, -1.6, 1.1]) g.caja(fn - 2.4, (base + y0 + 3.1) / 2, d, .24, y0 + 3.1 - base, .24, MOLDURA | verdeCns)
      // Letrero de urgencias colgado del canto (Street View, Sargento Flores).
      g.caja(fn - 2.86, y0 + 2.92, -1.6, .06, .62, 2.5, CARTEL | 0xb8323c)
    }, {
      cotaAbsoluta: true,
      inscripciones: (escribir) => escribir('EMERGENCIAS', 2.1, .3, 0xf4f1ea, (u, v) => [-L / 2 - 2.9, y0 + 2.92 + v, -1.6 + u]),
      cercano: (g) => {
        // Barandillas metálicas en las galerías del hastial norte + extractores en la cumbrera.
        const fn = -L / 2
        for (let p = 1; p < 3; p++) {
          const y = y0 + 1.4 + p * 3.05
          g.caja(fn - .34, y, 0, .05, .85, 8.2, HIERRO | 0x4a5250)
          for (let d = -3.8; d <= 3.8; d += .95) g.caja(fn - .34, y, d, .04, .9, .04, HIERRO | 0x353b3a)
        }
        for (const s of [-11, -3.5, 4, 11.5]) extractor(g, s, y0 + h + 2.35, 0)
      },
    })
  }

  // 4) PABELLÓN CENTRAL-NORTE DE TECHO VERDE (2 plantas, cubierta verde CNS 2025).
  {
    const cx = -791, cz = -193.5, giro = 1.545, L = 21, W = 11.8, h = 6.7
    const { y0, base } = cotasBloque(cx, cz, giro, L, W)
    conjunto(cx, cz, giro, () => (g) => {
      piezas(g).caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, blanco, M.revoque)
      cubiertaDosAguas(g, L, W, y0 + h, 1.15, techoVerde, { clara: 0x215e51 })
      for (let p = 0; p < 2; p++) filaVentanas(g, -L / 2 + 1.8, L / 2 - 1.8, y0 + 1.8 + p * 3.0, -W / 2, -1, 5, { ancho: 1.7, alto: 1.35 })
      // Testero norte hacia Sargento Flores: tapado por los cipreses en las fotos; vanos supuestos.
      g.caja(-L / 2 - .05, y0 + 3.45, 0, .1, .2, W + .1, MOLDURA | verdeCns)
      for (let p = 0; p < 2; p++) for (const d of [-3.7, 0, 3.7]) {
        ventana(piezas(g), 's', -1, -L / 2, d, y0 + 1.8 + p * 3.0, 1.7, 1.35, { tela: p * 3 + round(d) + 4 })
      }
    }, { cotaAbsoluta: true })
  }

  // 5) ALA NORESTE (junto a Av. La Paz y Sargento Flores): 2 plantas, cubierta
  //    verde CNS brillante (junio/julio 2025) y acceso de Emergencias / Ambulancias.
  {
    const cx = -766.5, cz = -191, giro = 1.466, L = 20, W = 12.8, h = 6.8
    const { y0, base } = cotasBloque(cx, cz, giro, L, W)
    conjunto(cx, cz, giro, () => (g) => {
      piezas(g).caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, blanco, M.revoque)
      g.caja(0, y0 + 3.45, 0, L + .18, .22, W + .18, MOLDURA | verdeCns)
      cubiertaDosAguas(g, L, W, y0 + h, 1.5, 0x43896c, { clara: 0x3c7d62 })
      // Cara este hacia Av. La Paz (d = -W/2): ventanas altas y acceso vidriado de emergencias.
      filaVentanas(g, -L / 2 + 1.6, L / 2 - 1.6, y0 + 5.0, -W / 2, -1, 5, { ancho: 1.75, alto: 1.3, tono: 2 })
      filaVentanas(g, -L / 2 + 1.6, 2.5, y0 + 1.8, -W / 2, -1, 3, { ancho: 2.1, alto: 1.5, tono: 1 })
      // Entrada vidriada de emergencias + alero verde en la mitad norte.
      g.caja(5.8, y0 + 1.5, -W / 2 - .06, 3.6, 2.7, .12, 0xd8dfd8)
      ventana(piezas(g), 'd', -1, -W / 2 - .12, 5.8, y0 + 1.5, 3.1, 2.4, { marco: 0xd8dfd8, hojas: 4 })
      g.caja(5.8, y0 + 3.05, -W / 2 - 1.1, 5.2, .22, 2.2, MOLDURA | verdeCns)
      // Cara norte hacia Sargento Flores (s = -L/2).
      for (const [d, y] of [[-1.75, 5], [1.75, 5], [-1.75, 1.8], [1.75, 1.8]]) ventana(piezas(g), 's', -1, -L / 2, d, y0 + y, 2.5, 1.4, { tela: round(d + y) + 2, hojas: 3 })
    }, {
      cotaAbsoluta: true,
      cercano: (g) => {
        // Rampa con baranda metálica verde frente a la puerta de emergencias.
        g.caja(5.8, y0 + .25, -W / 2 - 1.2, 6.2, .5, 2.4, 0xd2cec4)
        g.caja(5.8, y0 + 1.15, -W / 2 - 2.35, 6.2, .06, .06, HIERRO | verdeCns)
        for (const s of [2.8, 4.3, 5.8, 7.3, 8.8]) g.caja(s, y0 + .7, -W / 2 - 2.35, .05, .9, .05, HIERRO | verdeCns)
      },
    })
  }

  // 6) CUERPO CENTRAL TRANSVERSAL + TORRE PRINCIPAL DE ACCESO SOBRE AV. LA PAZ
  //    (fiel a sv_hosp_lapaz_frente.jpg: frontón con ventanita, emblema CNS,
  //     «HOSPITAL OBRERO Nº 4», 5 ventanas cuadradas, marquesina verde sobre
  //     4 columnas, escalinata central y terraza de instalaciones atrás).
  {
    const cx = -779, cz = -175, giro = -.06, L = 44, W = 13.8
    const { y0, base } = cotasBloque(cx, cz, giro, L, W)
    const yPortada = altitude(-757, -175)
    const hCuerpo = 10.6, hTorre = 12.2
    // Nivel de la portada principal: anclada a la cota real de La Paz (+1.2 m de escalinata).
    const basePortada = yPortada + 1.2
    const topTorre = basePortada + hTorre
    conjunto(cx, cz, giro, () => (g) => {
      // Cuerpo central E-O (de x=-801 a x=-767 -> s=-22..12).
      piezas(g).caja(-5, (base + y0 + hCuerpo) / 2, 0, 34, y0 + hCuerpo - base, W, blanco, M.revoque)
      // Cubierta metálica clara a dos aguas sobre tramo este-central (s=-10..12).
      {
        const s0 = -10, s1 = 12, ym = y0 + hCuerpo, sub = 2.0
        piezas(g).cara([s0, ym, W / 2 + .4], [s1, ym, W / 2 + .4], [s1, ym + sub, 0], [s0, ym + sub, 0], M.calamina, techoClaro)
        piezas(g).cara([s1, ym, -W / 2 - .4], [s0, ym, -W / 2 - .4], [s0, ym + sub, 0], [s1, ym + sub, 0], M.calamina, techoGris)
        for (const k of lados) g.caja(1, ym - .05, k * (W / 2 + .25), s1 - s0 + .4, .22, .16, MOLDURA | verdeCns)
      }
      // Torre técnica / caja de ascensores y terraza de tanques (s=-20..-9).
      piezas(g).caja(-14.5, (base + y0 + hCuerpo + 1.8) / 2, 1.2, 11, y0 + hCuerpo + 1.8 - base, W + 2.4, crema, M.revoque)
      g.caja(-14.5, y0 + hCuerpo + 1.9, 1.2, 11.4, .24, W + 2.8, 0xb8bcb8)
      piezas(g).caja(-13.5, y0 + hCuerpo + 3.0, 2.5, 5.2, 2.2, 4.6, blanco, M.revoque)
      g.caja(-13.5, y0 + hCuerpo + 4.15, 2.5, 5.6, .16, 5.0, MOLDURA | verdeCns)

      // TORRE PRINCIPAL DE ACCESO SOBRE AV. LA PAZ (s = 12..22, cara este en s = 22).
      const sT = 17, fE = 22
      piezas(g).caja(sT, (base + topTorre) / 2, 0, 10, topTorre - base, W + .6, crema, M.revoque)
      // Hastial triangular mirando a Av. La Paz + faldones laterales y alero verde oscuro.
      const subT = 2.25
      piezas(g).cara([12, topTorre, W / 2 + .7], [fE + .5, topTorre, W / 2 + .7], [fE + .5, topTorre + subT, 0], [12, topTorre + subT, 0], M.calamina, techoClaro)
      piezas(g).cara([fE + .5, topTorre, -W / 2 - .7], [12, topTorre, -W / 2 - .7], [12, topTorre + subT, 0], [fE + .5, topTorre + subT, 0], M.calamina, techoGris)
      piezas(g).cara([fE, topTorre, -W / 2 - .3], [fE, topTorre, W / 2 + .3], [fE, topTorre + subT - .06, 0], [fE, topTorre + subT - .06, 0], M.revoque, crema)
      g.caja(fE + .22, topTorre - .06, 0, .48, .3, W + 1.4, MOLDURA | verdeCns)
      // Ventanita cuadrada en el tímpano.
      g.caja(fE + .05, topTorre + 1.15, 0, .14, 1.1, 1.35, 0x3b4244)
      // Emblema circular CNS en relieve azul-verdoso encima del rótulo (sv_hosp_lapaz_frente.jpg).
      for (const [r, c, off] of [[.74, 0x4e7a84, .02], [.63, crema, .026]]) {
        const p = (i) => [fE + off, basePortada + 8.75 + r * sin(i * PI / 10), -r * cos(i * PI / 10)]
        for (let i = 0; i < 20; i++) g.paño(p(i), p(i + 1), [fE + off, basePortada + 8.75, 0], [fE + off, basePortada + 8.75, 0], c)
      }
      // 5 ventanas cuadradas bien separadas sobre la marquesina (sv_hosp_lapaz_frente.jpg).
      for (const d of [-4.6, -2.3, 0, 2.3, 4.6]) {
        ventana(piezas(g), 's', 1, fE, d, basePortada + 5.25, 1.22, 1.26, { marco: 0xb9c2c4, tela: 2 })
      }
      // Marquesina amplia en voladizo + 4 columnas verdes + vestíbulo vidriado.
      g.caja(fE + 2.1, basePortada + 3.62, 0, 4.4, .28, 9.6, MOLDURA | 0xdfe2dc)
      g.caja(fE + 4.25, basePortada + 3.62, 0, .18, .32, 9.8, MOLDURA | verdeCns)
      for (const k of lados) g.caja(fE + 2.1, basePortada + 3.62, k * 4.82, 4.4, .32, .16, MOLDURA | verdeCns)
      for (const d of [-4.1, -1.5, 1.5, 4.1]) g.caja(fE + 3.4, basePortada + 1.8, d, .26, 3.55, .26, MOLDURA | verdeCns)
      // Vestíbulo principal (puerta doble + ventanales a los lados).
      g.caja(fE + .06, basePortada + 1.6, 0, .12, 3.1, 8.2, 0x2c3436)
      g.caja(fE + .10, basePortada + 1.5, 0, .08, 2.8, 2.6, 0x1e2224)
      for (const d of [-2.8, 2.8]) ventana(piezas(g), 's', 1, fE + .12, d, basePortada + 1.65, 2.1, 2.5, { marco: 0x8b4a36, hojas: 3 })
      // Plataforma de acceso y escalinata central bajando hacia Av. La Paz (s = 22..29.5).
      piezas(g).caja(fE + 2.1, (yPortada + basePortada) / 2, 0, 4.5, basePortada - yPortada, 9.8, 0xd4d0c6, M.losa)
      for (let e = 0; e < 7; e++) {
        const yEsc = yPortada + .12 + e * .16, sEsc = fE + 7.2 - e * .45
        g.caja(sEsc, (yPortada + yEsc) / 2, 0, .48, yEsc - yPortada, 5.6, e % 2 ? 0xc8c4ba : 0xd0ccc2)
      }
      // Ventanas de las caras norte y sur del cuerpo central.
      for (let p = 0; p < 3; p++) {
        const y = y0 + 1.9 + p * 3.1
        filaVentanas(g, -9, 11, y, W / 2, 1, 5, { ancho: 1.8, alto: 1.35, tono: p })
        filaVentanas(g, -9, 11, y, -W / 2, -1, 5, { ancho: 1.8, alto: 1.35, tono: p + 2 })
      }
    }, {
      cotaAbsoluta: true,
      inscripciones: (escribir) => {
        escribir('HOSPITAL OBRERO Nº 4', 7.4, .56, 0x456e78, (u, v) => [22.14, basePortada + 7.62 + v, -u])
        escribir('CNS', .8, .4, 0x456e78, (u, v) => [22.14, basePortada + 8.75 + v, -u])
      },
      cercano: (g) => {
        // Pasamanos metálicos verdes en la escalinata, extractores eólicos y tanques en la terraza.
        for (const d of [-2.85, 0, 2.85]) g.viga([24.2, basePortada + .95, d], [29.4, yPortada + 1.05, d], .055, HIERRO | verdeCns)
        for (const s of [-7, -2.5, 2, 6.5, 10.5]) extractor(g, s, y0 + hCuerpo + 1.95, 0)
        // Tanques de agua negros y equipos HVAC sobre la terraza central (Mapillary 19-07-2025).
        for (const [s, d] of [[-17.2, -1.6], [-17.2, 0.2], [-17.2, 2.0]]) {
          g.tubo(s, y0 + hCuerpo + 2.65, d, .62, 1.3, 0x222428)
          g.globo(s, y0 + hCuerpo + 3.32, d, .62, 0x2c3034, .18)
        }
        for (const [s, d] of [[-12, -3.2], [-15.5, -3.5], [-10.5, 4.5]]) g.caja(s, y0 + hCuerpo + 2.4, d, 1.5, .9, 1.1, CHAPA | 0xd8d8d0)
      },
    })
  }

  // 7) GRAN BLOQUE SUR DE TECHO AZUL INTENSO (4 plantas + ático con lucernario
  //    y equipos AC sobre Calle Lira — protagonista de sv_hosp_lira_este y oeste).
  {
    const cx = -790, cz = -150, giro = 1.555, L = 30, W = 17.6, h = 12.6
    const { y0, base } = cotasBloque(cx, cz, giro, L, W)
    conjunto(cx, cz, giro, () => (g) => {
      piezas(g).caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, blanco, M.revoque)
      piezas(g).caja(0, (base + y0 + 1.0) / 2, 0, L + .1, y0 + 1.0 - base, W + .1, zocGris, M.murete)
      // Ático corrido de media planta bajo el faldón azul (sv_hosp_lira_oeste.jpg).
      piezas(g).caja(0, y0 + h + .7, 0, L - .6, 1.4, W - .8, crema, M.revoque)
      cubiertaDosAguas(g, L, W, y0 + h + 1.4, 2.2, techoAzul, { clara: 0x3370c0, muro: crema })
      // Cuerpo escalonado anexo al este (d < 0, 3 plantas).
      piezas(g).caja(1.5, (base + y0 + 9.4) / 2, -W / 2 - 2.6, 22, y0 + 9.4 - base, 5.2, blanco, M.revoque)
      piezas(g).cara([-9.8, y0 + 9.4, -W / 2 - 5.4], [12.8, y0 + 9.4, -W / 2 - 5.4], [12.8, y0 + 10.3, -W / 2], [-9.8, y0 + 10.3, -W / 2], M.calamina, 0x4486d8)
      // Cornisa verde perimetral bajo el ático.
      for (const k of lados) g.caja(0, y0 + h - .08, k * (W / 2 + .08), L + .3, .22, .18, MOLDURA | verdeCns)
      g.caja(L / 2 + .08, y0 + h - .08, 0, .18, .22, W + .3, MOLDURA | verdeCns)

      // Cara oeste (d = +W/2, vista desde Lira oeste en sv_hosp_lira_oeste.jpg):
      // ventanas rectangulares anchas por piso con cortinas cálidas (rosadas/amarillas).
      for (let p = 0; p < 3; p++) {
        const y = y0 + 2.1 + p * 3.25
        filaVentanas(g, -L / 2 + 2.2, L / 2 - 2.2, y, W / 2, 1, 6, { ancho: 2.6, alto: 1.5, tono: p + 1 })
      }
      // Ventanas del ático en la cara oeste.
      filaVentanas(g, -L / 2 + 2, L / 2 - 2, y0 + h + .72, W / 2 - .4, 1, 8, { ancho: 1.9, alto: .85, marco: verdeCns })
      // Cara este (d = -W/2, pisos altos vistos desde Lira este en sv_hosp_lira_este.jpg).
      for (let p = 0; p < 3; p++) {
        const y = y0 + 2.1 + p * 3.25
        filaVentanas(g, -L / 2 + 2, L / 2 - 2, y, -W / 2 - (p < 2 ? 5.2 : 0), -1, 7, { ancho: 1.55, alto: 1.55, tono: p * 3 })
      }
      // Testero sur (s = +L/2, mirando a Calle Lira — fiel a sv_hosp_lira_este.jpg):
      // ventanas asimétricas en los 3 pisos + 4 ventanas en el ático (NO ciego!).
      const fs = L / 2
      for (const [d, y, b, al, c] of [
        [3.6, y0 + 2.3, 1.9, 1.9, 4],
        [3.6, y0 + 5.9, 1.9, 1.9, 1],
        [-1.8, y0 + 5.9, 3.2, 1.9, 2],
        [3.6, y0 + 9.6, 1.9, 1.9, 0],
      ]) {
        ventana(piezas(g), 's', 1, fs, d, y, b, al, { marco: verdeCns, tela: c, hojas: b > 2 ? 3 : 2 })
      }
      for (const d of [-4.5, -1.6, 1.4, 4.4]) {
        ventana(piezas(g), 's', 1, fs - .3, d, y0 + h + .78, 1.72, .8, { marco: verdeCns, tela: round(d) + 5 })
      }
    }, {
      cotaAbsoluta: true,
      cercano: (g) => {
        const fs = L / 2
        // Unidades exteriores de aire acondicionado en el hastial sur (sv_hosp_lira_este.jpg).
        for (const d of [-5.8, -.1, 5.2]) {
          g.caja(fs + .26, y0 + h + .35, d, .36, .58, .85, CHAPA | 0xd8d6ce)
          g.caja(fs + .45, y0 + h + .35, d, .03, .38, .38, 0x3b4042)
        }
      },
    })
  }

  // 8) BLOQUE SURESTE (Av. La Paz y Calle Lira): ala larga de techo gris con
  //    planchas translúcidas amarillas (Mapillary julio 2025) + bloque esquina.
  {
    const cx = -765.5, cz = -151.5, giro = 1.47, L = 32, W = 12.6, h = 9.4
    const { y0, base } = cotasBloque(cx, cz, giro, L, W)
    conjunto(cx, cz, giro, () => (g) => {
      piezas(g).caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, blanco, M.revoque)
      g.caja(0, y0 + 3.3, 0, L + .16, .2, W + .16, MOLDURA | verdeCns)
      g.caja(0, y0 + 6.4, 0, L + .16, .2, W + .16, MOLDURA | verdeCns)
      cubiertaDosAguas(g, L, W, y0 + h, 1.85, techoGris, { clara: 0xc2c8cc })
      // Franjas translúcidas amarillentas sobre la falda este (muy distintivas en Mapillary 2025).
      for (const s of [-9, -2.5, 4, 10]) {
        piezas(g).cara([s + 1.2, y0 + h + .25, -W / 2 - .1], [s - 1.2, y0 + h + .25, -W / 2 - .1], [s - 1.2, y0 + h + 1.65, -.6], [s + 1.2, y0 + h + 1.65, -.6], M.calamina, 0xd9cf76)
      }
      for (let p = 0; p < 3; p++) {
        const y = y0 + 1.8 + p * 3.05
        filaVentanas(g, -L / 2 + 2, L / 2 - 2, y, -W / 2, -1, 7, { ancho: 1.7, alto: 1.35, tono: p })
        filaVentanas(g, -L / 2 + 2, L / 2 - 2, y, W / 2, 1, 6, { ancho: 1.65, alto: 1.3, tono: p + 1 })
      }
      // Cuerpo bajo adelantado hacia Av. La Paz (sv_hosp_lapaz_sur.jpg).
      piezas(g).caja(4.5, (base + y0 + 6.0) / 2, -W / 2 - 2.6, 11, y0 + 6.0 - base, 5.2, blanco, M.revoque)
      g.caja(4.5, y0 + 6.08, -W / 2 - 2.6, 11.4, .2, 5.5, MOLDURA | verdeCns)
      filaVentanas(g, -.4, 9.4, y0 + 4.4, -W / 2 - 5.2, -1, 3, { ancho: 2.0, alto: 1.4, tono: 2 })
    }, {
      cotaAbsoluta: true,
    })
  }

  // Cuerpo esquina Sureste (Av. La Paz y Calle Lira, sv_hosp_lapaz_sur.jpg).
  {
    const cx = -753.8, cz = -138.2, giro = -.06, L = 11.4, W = 9.8, h = 7.9
    const { y0, base } = cotasBloque(cx, cz, giro, L, W)
    conjunto(cx, cz, giro, () => (g) => {
      piezas(g).caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, blanco, M.revoque)
      g.caja(0, y0 + 4.15, 0, L + .18, .22, W + .18, MOLDURA | verdeCns)
      piezas(g).caja(0, (base + y0 + 1.0) / 2, 0, L + .12, y0 + 1.0 - base, W + .12, piedra, M.sillar)
      cubiertaDosAguas(g, L, W, y0 + h, 1.3, 0xd8dce0, { clara: 0xc8cdd0 })
      // Fachada este (hacia La Paz, s = +L/2): 3 grandes ventanas por planta (sv_hosp_lapaz_sur.jpg).
      for (const y of [y0 + 2.4, y0 + 5.8]) for (const d of [-3.0, 0, 3.0]) {
        ventana(piezas(g), 's', 1, L / 2, d, y, 1.75, 1.55, { tela: round(d + y * 2 - y0 * 2) + 3 })
      }
      // Fachada sur (hacia Lira, d = +W/2).
      for (const y of [y0 + 2.4, y0 + 5.8]) filaVentanas(g, -L / 2 + 1.4, L / 2 - 1.4, y, W / 2, 1, 3, { ancho: 1.8, alto: 1.5 })
    }, {
      cotaAbsoluta: true,
    })
  }

  // 9) Pabellones bajos de servicio (suroeste) + depósito de oxígeno/calderos.
  for (const [cx, cz, L, W, h, col] of [
    [-806.2, -152.5, 12.6, 11.5, 6.2, 0xd0d4d6],
    [-806, -140.2, 8.8, 7.6, 4.5, 0xdadcd8],
  ]) {
    const { y0, base } = cotasBloque(cx, cz, 1.55, L, W)
    conjunto(cx, cz, 1.55, () => (g) => {
      piezas(g).caja(0, (base + y0 + h) / 2, 0, L, y0 + h - base, W, crema, M.revoque)
      cubiertaDosAguas(g, L, W, y0 + h, 1.1, col, { alero: 0x5c6864, muro: crema })
      filaVentanas(g, -L / 2 + 1.5, L / 2 - 1.5, y0 + 2.1, W / 2, 1, 3, { ancho: 1.5, alto: 1.15 })
    }, { cotaAbsoluta: true })
  }
  // Tanque/estructura roja de servicios vista en Bing y Mapillary al oeste del bloque azul.
  conjunto(-816.2, -146.5, 0, () => (g) => {
    g.caja(0, 1.2, 0, 3.2, 2.4, 2.8, 0xb8382c)
    g.tubo(0, 3.4, 0, .55, 2.6, CHAPA | 0xd8dce0)
  }, { entero: true })

  // 10) Ambulancias CNS y vehículos en el estacionamiento y atrio.
  ambulancia(conjunto, -755.4, -187.5, -1.68) // rampa de salida de ambulancias (sv_hosp_lapaz_frente.jpg!)
  ambulancia(conjunto, -831.5, -145.5, .12)   // ambulancia en el estacionamiento oeste
  cochePatio(conjunto, -834, -184, .05, 0xe8e8e2)
  cochePatio(conjunto, -834.5, -172, .05, 0x3b4d60)
  cochePatio(conjunto, -834, -159, .05, 0xc8ccd0)
  cochePatio(conjunto, -818, -198, .12, 0x8d2f34)
  cochePatio(conjunto, -816, -203, .12, 0xdfe2e0)
  cochePatio(conjunto, -752.5, -158, 1.48, 0xe8eae6)

  // 11) Vida de acera sobre Av. La Paz frente al hospital (sv_hosp_lapaz_sur y sv_enfrente_hosp_lapaz):
  //     puesto callejero con sombrilla azul pegado al muro sureste y carrito con toldo amarillo enfrente.
  conjunto(-746.15, -142.5, 1.466, () => () => {}, {
    entero: true,
    cercano: ({ caja, tubo }) => {
      caja(0, .52, 0, 1.9, .88, .78, CHAPA | 0xd8dce0)
      caja(0, .98, 0, 2.0, .06, .86, 0x42689a)
      tubo(.3, 1.55, .05, .035, 1.9, HIERRO | 0x3b3d40)
      caja(.3, 2.38, .05, 2.2, .12, 1.7, TELA | 0x263f78, .12, .14)
    },
  })
  conjunto(-733.3, -173.5, 1.466, () => () => {}, {
    entero: true,
    cercano: ({ caja, tubo }) => {
      caja(0, .62, 0, 1.55, .92, .72, 0xdcb848)
      for (const s of [-.7, .7]) tubo(s, 1.45, .32, .025, .8, HIERRO | 0x4b4a46)
      caja(0, 2.25, .28, 2.5, .08, 1.35, TELA | 0xe8d984, 0, .38)
    },
  })
  // Señal blanca de «No Estacionar» junto a la portada central (sv_hosp_lapaz_frente.jpg).
  conjunto(-749.2, -172.0, -.10, () => () => {}, {
    entero: true,
    cercano: ({ caja, tubo }) => {
      tubo(0, 1.15, 0, .035, 2.3, HIERRO | 0x626668)
      caja(.04, 2.05, 0, .06, .62, .52, 0xf2f2ec)
      caja(.08, 2.12, 0, .02, .34, .34, 0xb82e2c)
    },
  })
}
