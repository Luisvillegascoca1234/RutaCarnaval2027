// Edificio continuo de bloques de piedra en la esquina NE de Potosí y
// 1.º de Noviembre: frente sobre Potosí (junto a Torre Saunas), chaflán
// y prolongación completa por 1.º de Noviembre hasta el linde exacto con
// la casa amarilla n.º 339 (casaSalinasNoviembre.js).

const lados = [-1, 1]

const C = {
  // Bloques de piedra gris-arena-oliva (calibrados con Street View 2019/2024)
  piedra: 0xc2b99f,
  piedraPlinto: 0xb7ae95,
  piedraSombra: 0x8f8876,
  piedraFondo: 0x9b9381,

  // Faja lisa de cemento gris y molduras/alféizares
  cementoFaja: 0x9f9c94,
  alfeizar: 0xaea99c,
  cornisa: 0xaca79a,
  albardilla: 0xb1ab9d,
  techo: 0x9c988f,

  // Carpintería de madera y puertas
  marcoVentana: 0x3b2622,
  maderaOscura: 0x4f332c,
  maderaOscuraTab: 0x5d3d35,
  maderaOscuraLuz: 0x714c42,
  maderaGranate: 0x7c3b34,
  maderaGranateTab: 0x8d463e,
  maderaGranateLuz: 0xa1554c,
  maderaNatural: 0x94663b,
  maderaNaturalTab: 0xa77749,
  maderaNaturalLuz: 0xba8a5b,
  maderaSombra: 0x2a1814,

  // Rejas de hierro rojo-óxido y herrajes
  rejaRoja: 0x873c32,
  hierro: 0x2c2927,
  cable: 0x252321,

  // Vidrios y visillos
  vidrioOscuro: 0x343a40,
  vidrioClaro: 0x626b70,
  visillo: 0xebe6da,
  visilloVerde: 0x769978,
  blanco: 0xf0ede5,

  // Letreros observados (2019/2024)
  letreroNegro: 0x242627,
  letreroBorde: 0xd8d5cc,
  egoVerde: 0x5ab068,
  tertuliaRojo: 0xc85d4c,
  tertuliaCrema: 0xe6d6c3,
}

// Cotas verticales compartidas por los tres paños (en metros)
const H_TOTAL = 8.42
const Y_SUELO = 0.12
const Y_PLINTO = 1.08
const Y_W1_BOT = 1.12
const Y_W1_TOP = 2.66
const Y_FAJA0 = 2.66
const Y_FAJA1 = 3.36
const Y_W2_BOT = 4.92
const Y_W2_TOP = 6.32
const Y_CORN0 = 6.48
const Y_CORN1 = 6.72
const Y_TECHO = 7.94

// Profundidades y ángulo exacto de los dos quiebros del chaflán (46,72° -> tan 23,36° = 0,432)
const D_REC = -0.22
const D_PLINTO = 0.055
const D_BORDILLO_PLINTO = 0.085
const D_FAJA = 0.018
const D_CORNISA = 0.075
const D_ALBARDILLA = 0.09
const MITER = 0.432

// Tamaño del módulo de piedra en el atlas (4×9 sillares -> ~0,38 × 0,265 m cada uno)
const SW_PIEDRA = 1.52
const SH_PIEDRA = 2.4
const SW_CEMENTO = 3.2
const SH_CEMENTO = 3.2

// Volumetría interior y cubierta común continua sin huecos tras el chaflán ni
// reboses hacia Torre Saunas (Potosí x=0) ni Casa Salinas (1.º de Noviembre x=W).
function volumenYTecho(g, modo) {
  const { W, quad, box, mosaico } = g
  const H = H_TOTAL
  const dIn = D_REC - 0.02
  const dz = 7.5
  const esp = 0.28 // espesor del pretil de cubierta

  if (modo === 'ochava') {
    // Triángulo exacto delimitado por las dos bisectrices hasta su vértice común
    const dApex = -(W * 0.5) / MITER
    const xApex = W * 0.5
    // Muro interior de respaldo detrás de los vanos rehundidos
    const lIn = -dIn * MITER
    const rIn = W + dIn * MITER
    quad([lIn, 0, dIn], [rIn, 0, dIn], [rIn, H, dIn], [lIn, H, dIn], C.piedraFondo)
    // Cubierta común interior al pretil
    const lPar = esp * MITER
    const rPar = W - esp * MITER
    quad([lPar, Y_TECHO, -esp], [rPar, Y_TECHO, -esp], [xApex, Y_TECHO, dApex], [xApex, Y_TECHO, dApex], C.techo)
    // Cara interior del pretil y remate superior
    quad([rPar, Y_TECHO, -esp], [lPar, Y_TECHO, -esp], [lPar, H, -esp], [rPar, H, -esp], C.piedraFondo)
    quad([0, H, 0], [W, H, 0], [rPar, H, -esp], [lPar, H, -esp], C.albardilla)
    return
  }

  const pot = modo === 'potosi'
  // Punto de convergencia de las bisectrices y esquina trasera común (d = -7,5)
  const dApex = -4.04
  const aApex = pot ? W - 1.745 : 1.745
  const aBack = pot ? 3.089 : 5.419

  // Muro de respaldo continuo detrás de los vanos rehundidos (sin sobresalir en extremos)
  const x0In = pot ? 0 : -dIn * MITER
  const x1In = pot ? W + dIn * MITER : W
  quad([x0In, 0, dIn], [x1In, 0, dIn], [x1In, H, dIn], [x0In, H, dIn], C.piedraFondo)

  // Muro trasero hacia el patio interior y medianera extrema (a ras del vecino)
  if (pot) {
    quad([aBack, 0, -dz], [0, 0, -dz], [0, H, -dz], [aBack, H, -dz], C.piedraFondo)
    quad([0, 0, -dz], [0, 0, 0], [0, H, 0], [0, H, -dz], C.piedraFondo)
    // Cubierta común continua (dos cuadriláteros que empalman en dApex y aBack)
    const rPar = W - esp * MITER
    quad([0, Y_TECHO, -esp], [rPar, Y_TECHO, -esp], [aApex, Y_TECHO, dApex], [0, Y_TECHO, dApex], C.techo)
    quad([0, Y_TECHO, dApex], [aApex, Y_TECHO, dApex], [aBack, Y_TECHO, -dz], [0, Y_TECHO, -dz], C.techo)
    // Cara interior y corona del pretil frontal
    quad([rPar, Y_TECHO, -esp], [0, Y_TECHO, -esp], [0, H, -esp], [rPar, H, -esp], C.piedraFondo)
    quad([0, H, 0], [W, H, 0], [rPar, H, -esp], [0, H, -esp], C.albardilla)
    // Pretil lateral norte junto a Torre Saunas y pretil trasero sólido
    box(esp * 0.5, (Y_TECHO + H) * 0.5, -dz * 0.5, esp, H - Y_TECHO, dz, C.albardilla)
    box(aBack * 0.5, (Y_TECHO + H) * 0.5, -dz + esp * 0.5, aBack, H - Y_TECHO, esp, C.albardilla)
  } else {
    quad([W, 0, -dz], [aBack, 0, -dz], [aBack, H, -dz], [W, H, -dz], C.piedraFondo)
    // Medianera este exactamente a ras del linde con Casa Salinas (x = W)
    quad([W, 0, 0], [W, 0, -dz], [W, H, -dz], [W, H, 0], C.piedraFondo)
    // Cubierta común continua
    const lPar = esp * MITER
    quad([lPar, Y_TECHO, -esp], [W, Y_TECHO, -esp], [W, Y_TECHO, dApex], [aApex, Y_TECHO, dApex], C.techo)
    quad([aApex, Y_TECHO, dApex], [W, Y_TECHO, dApex], [W, Y_TECHO, -dz], [aBack, Y_TECHO, -dz], C.techo)
    // Cara interior y corona del pretil frontal
    quad([W, Y_TECHO, -esp], [lPar, Y_TECHO, -esp], [lPar, H, -esp], [W, H, -esp], C.piedraFondo)
    quad([0, H, 0], [W, H, 0], [W, H, -esp], [lPar, H, -esp], C.albardilla)
    // Pretil lateral este (sin invadir Casa Salinas) y pretil trasero sólido
    box(W - esp * 0.5, (Y_TECHO + H) * 0.5, -dz * 0.5, esp, H - Y_TECHO, dz, C.albardilla)
    box((aBack + W) * 0.5, (Y_TECHO + H) * 0.5, -dz + esp * 0.5, W - aBack, H - Y_TECHO, esp, C.albardilla)
  }
}

// Banda horizontal continua con inglete exacto en los extremos que dan al chaflán
function bandaInglete(g, y0, y1, d, extL, extR, color, tile = null) {
  const { W, quad, mosaico } = g
  const x0 = extL ? -d * MITER : 0
  const x1 = extR ? W + d * MITER : W
  if (tile) {
    mosaico((x0 + x1) * 0.5, (y0 + y1) * 0.5, d, x1 - x0, y1 - y0, color, tile, tile === 'piedra' ? SW_PIEDRA : SW_CEMENTO, tile === 'piedra' ? SH_PIEDRA : SH_CEMENTO)
  } else {
    quad([x0, y0, d], [x1, y0, d], [x1, y1, d], [x0, y1, d], color)
  }
  // Cara superior e inferior
  quad([x0, y1, d], [x1, y1, d], [W, y1, 0], [0, y1, 0], color)
  quad([0, y0, 0], [W, y0, 0], [x1, y0, d], [x0, y0, d], C.piedraSombra)
  // Cierres laterales cuando no hay chaflán (extremo junto a edificio vecino)
  if (!extL) quad([0, y0, 0], [0, y0, d], [0, y1, d], [0, y1, 0], C.piedraSombra)
  if (!extR) quad([W, y0, d], [W, y0, 0], [W, y1, 0], [W, y1, d], C.piedraSombra)
}

// Jambas y dintel rehundidos en piedra alrededor de un vano
function huecoPiedra(g, x0, x1, y0, y1, dFront = 0) {
  const { quad } = g
  const dBack = D_REC
  // Jamba izquierda (+x hacia el vano)
  quad([x0, y0, dFront], [x0, y0, dBack], [x0, y1, dBack], [x0, y1, dFront], C.piedraSombra)
  // Jamba derecha (-x hacia el vano)
  quad([x1, y0, dBack], [x1, y0, dFront], [x1, y1, dFront], [x1, y1, dBack], C.piedraSombra)
  // Cabezal interior
  quad([x0, y1, dBack], [x1, y1, dBack], [x1, y1, dFront], [x0, y1, dFront], C.piedraSombra)
}

// Alféizar saliente de hormigón/piedra bajo una ventana
function alfeizar(g, x0, x1, y, dFront, vuelo = 0.11, alto = 0.085, extra = 0.06) {
  const { box } = g
  const d0 = D_REC
  const d1 = dFront + vuelo
  box((x0 + x1) * 0.5, y - alto * 0.5, (d0 + d1) * 0.5, x1 - x0 + extra * 2, alto, d1 - d0, C.alfeizar)
}

// Tramo de zócalo saliente de piedra con su bocel superior (sólo entre puertas)
function tramoPlinto(g, x0, x1, extL, extR) {
  if (x1 - x0 < 0.02) return
  const { mosaico, quad } = g
  const a0 = extL ? x0 - D_PLINTO * MITER : x0
  const a1 = extR ? x1 + D_PLINTO * MITER : x1
  const b0 = extL ? x0 - D_BORDILLO_PLINTO * MITER : x0
  const b1 = extR ? x1 + D_BORDILLO_PLINTO * MITER : x1
  const yCap0 = Y_PLINTO - 0.055
  const yCap1 = Y_PLINTO + 0.04

  mosaico((a0 + a1) * 0.5, (Y_SUELO + yCap0) * 0.5, D_PLINTO, a1 - a0, yCap0 - Y_SUELO, C.piedraPlinto, 'piedra', SW_PIEDRA, SH_PIEDRA)
  // Retornos laterales del plinto (limpios en las jambas de puertas)
  if (!extL) quad([x0, Y_SUELO, 0], [x0, Y_SUELO, D_PLINTO], [x0, yCap0, D_PLINTO], [x0, yCap0, 0], C.piedraSombra)
  if (!extR) quad([x1, Y_SUELO, D_PLINTO], [x1, Y_SUELO, 0], [x1, yCap0, 0], [x1, yCap0, D_PLINTO], C.piedraSombra)
  // Bocel / alféizar corrido del plinto
  quad([b0, yCap0, D_BORDILLO_PLINTO], [b1, yCap0, D_BORDILLO_PLINTO], [b1, yCap1, D_BORDILLO_PLINTO], [b0, yCap1, D_BORDILLO_PLINTO], C.alfeizar)
  quad([b0, yCap1, D_BORDILLO_PLINTO], [b1, yCap1, D_BORDILLO_PLINTO], [x1, yCap1, 0], [x0, yCap1, 0], C.alfeizar)
  quad([x0, yCap0, 0], [x1, yCap0, 0], [b1, yCap0, D_BORDILLO_PLINTO], [b0, yCap0, D_BORDILLO_PLINTO], C.piedraSombra)
  if (!extL) quad([x0, yCap0, 0], [x0, yCap0, D_BORDILLO_PLINTO], [x0, yCap1, D_BORDILLO_PLINTO], [x0, yCap1, 0], C.piedraSombra)
  if (!extR) quad([x1, yCap0, D_BORDILLO_PLINTO], [x1, yCap0, 0], [x1, yCap1, 0], [x1, yCap1, D_BORDILLO_PLINTO], C.piedraSombra)
}

// Ventana de planta alta: madera marrón oscuro en cuadrícula 4×3 o 6×3 con visillos
function ventanaAlta(g, detalle, xc, w, cols = 4, opts = {}) {
  const { panel, box } = g
  const x0 = xc - w * 0.5
  const x1 = xc + w * 0.5
  const y0 = Y_W2_BOT
  const y1 = Y_W2_TOP
  const h = y1 - y0
  const yc = (y0 + y1) * 0.5
  const dGlass = D_REC + 0.015

  if (!detalle) {
    huecoPiedra(g, x0, x1, y0, y1, 0)
    alfeizar(g, x0, x1, y0, 0, 0.11, 0.085, 0.07)
    // Fondo de vidrio y visillo claro tras los cuarterones
    panel(xc, yc, dGlass, w, h, C.vidrioOscuro)
    panel(xc, yc, dGlass + 0.005, w - 0.08, h - 0.08, C.visillo, 'visillo')
    // Marco exterior oscuro
    const t = 0.055
    for (const s of lados) {
      box(xc + s * (w - t) * 0.5, yc, dGlass + 0.025, t, h, 0.05, C.marcoVentana)
      box(xc, yc + s * (h - t) * 0.5, dGlass + 0.025, w, t, 0.05, C.marcoVentana)
    }
    // Parteluz central de las dos hojas
    box(xc, yc, dGlass + 0.028, 0.052, h, 0.05, C.marcoVentana)
    return
  }

  // Cuadrícula fina de palillería (cols × 3 filas)
  const dm = dGlass + 0.038
  for (let i = 1; i < cols; i++) {
    if (i * 2 === cols) continue
    panel(x0 + (w * i) / cols, yc, dm, 0.036, h - 0.06, C.marcoVentana)
  }
  for (let j = 1; j < 3; j++) {
    panel(xc, y0 + (h * j) / 3, dm, w - 0.06, 0.036, C.marcoVentana)
  }
  // Pequeño extractor blanco observado en el cuarto superior derecho de U2
  if (opts.extractor) {
    box(x1 - 0.19, y1 - 0.24, dm + 0.035, 0.26, 0.34, 0.08, 0xd8d5cc)
    panel(x1 - 0.19, y1 - 0.24, dm + 0.078, 0.18, 0.24, 0x7b7870)
  }
}

// Ventana de planta baja con marco de madera y reja horizontal de hierro rojo-óxido
function ventanaBaja(g, detalle, xc, w, opts = {}) {
  const { panel, box } = g
  const x0 = xc - w * 0.5
  const x1 = xc + w * 0.5
  const y0 = Y_W1_BOT
  const y1 = Y_W1_TOP
  const h = y1 - y0
  const yc = (y0 + y1) * 0.5
  const dGlass = D_REC + 0.015

  if (!detalle) {
    huecoPiedra(g, x0, x1, y0, y1, 0)
    // Plano interior de alféizar desde el plinto hasta el vidrio
    g.quad([x0, y0, D_BORDILLO_PLINTO], [x1, y0, D_BORDILLO_PLINTO], [x1, y0 + 0.02, D_REC], [x0, y0 + 0.02, D_REC], C.alfeizar)
    const tint = opts.verde ? C.visilloVerde : opts.claro ? 0xcfcac0 : C.visillo
    panel(xc, yc, dGlass, w, h, C.vidrioOscuro)
    panel(xc, yc, dGlass + 0.006, w - 0.08, h - 0.08, tint, opts.verde ? 'cortina' : 'visillo')
    // Marco exterior de madera café-rojiza
    const t = 0.055
    for (const s of lados) {
      box(xc + s * (w - t) * 0.5, yc, dGlass + 0.024, t, h, 0.048, C.maderaGranate)
      box(xc, yc + s * (h - t) * 0.5, dGlass + 0.024, w, t, 0.048, C.maderaGranate)
    }
    box(xc, yc, dGlass + 0.026, 0.048, h, 0.048, C.maderaGranate)
    return
  }

  // Palillería de madera interior
  const dm = dGlass + 0.036
  for (let i = 1; i < 4; i++) {
    if (i === 2) continue
    panel(x0 + (w * i) / 4, yc, dm, 0.026, h - 0.06, C.maderaGranate)
  }
  for (let j = 1; j < 3; j++) {
    panel(xc, y0 + (h * j) / 3, dm, w - 0.06, 0.026, C.maderaGranate)
  }
  // Reja exterior de barras horizontales de hierro rojo-óxido (rasgo típico de la fachada)
  const dReja = -0.045
  for (let j = 1; j <= 8; j++) {
    const ry = y0 + (h * j) / 9
    box(xc, ry, dReja, w - 0.02, 0.022, 0.022, C.rejaRoja)
  }
  for (const f of [0.22, 0.5, 0.78]) {
    box(x0 + w * f, yc, dReja - 0.008, 0.024, h - 0.02, 0.022, C.rejaRoja)
  }
}

// Puerta peatonal rehundida de dos hojas de madera (oscura, granate o barnizada natural)
function puertaMadera(g, detalle, xc, w, estilo = 'granate', opts = {}) {
  const { panel, box, label } = g
  const x0 = xc - w * 0.5
  const x1 = xc + w * 0.5
  const y0 = Y_SUELO + 0.08
  const y1 = Y_W1_TOP
  const h = y1 - y0
  const yc = (y0 + y1) * 0.5
  const dDoor = D_REC + 0.018

  const pal = estilo === 'natural'
    ? [C.maderaNatural, C.maderaNaturalTab, C.maderaNaturalLuz, 4]
    : estilo === 'oscura'
      ? [C.maderaOscura, C.maderaOscuraTab, C.maderaOscuraLuz, 2]
      : [C.maderaGranate, C.maderaGranateTab, C.maderaGranateLuz, 2]
  const [base, tab, luz, filas] = pal

  if (!detalle) {
    huecoPiedra(g, x0, x1, Y_SUELO, y1, 0)
    // Umbral de piedra/hormigón en la base
    box(xc, Y_SUELO + 0.04, (D_REC + 0.04) * 0.5, w, 0.08, 0.04 - D_REC, C.alfeizar)
    panel(xc, yc, dDoor, w, h, base)
    const fT = 0.055
    for (const s of lados) {
      box(xc + s * (w - fT) * 0.5, yc, dDoor + 0.018, fT, h, 0.036, C.maderaSombra)
      box(xc, yc + s * (h - fT) * 0.5, dDoor + 0.018, w, fT, 0.036, C.maderaSombra)
    }
    box(xc, yc, dDoor + 0.018, 0.044, h, 0.036, C.maderaSombra)
    // Cuarterones en relieve
    const colW = (w - fT * 2) * 0.5
    const innerH = h - fT * 2
    for (let c = 0; c < 2; c++) {
      const px = x0 + fT + (c + 0.5) * colW
      if (filas === 2) {
        // Dos tableros desiguales (inferior más corto, superior largo, como en chaflán y 349)
        const ySplit = y0 + fT + innerH * 0.36
        const tramos = [[y0 + fT + 0.05, ySplit - 0.04], [ySplit + 0.04, y1 - fT - 0.05]]
        for (const [ya, yb] of tramos) {
          const ph = yb - ya
          const pw = colW - 0.14
          panel(px, (ya + yb) * 0.5, dDoor + 0.008, pw, ph, C.maderaSombra)
          box(px, (ya + yb) * 0.5, dDoor + 0.016, pw - 0.04, ph - 0.04, 0.016, tab)
          panel(px, yb - 0.03, dDoor + 0.026, pw - 0.05, 0.014, luz)
        }
      } else {
        // Cuatro tableros apilados (puertas de madera natural 378 y ego)
        const rowH = innerH / 4
        for (let r = 0; r < 4; r++) {
          const py = y0 + fT + (r + 0.5) * rowH
          const pw = colW - 0.14
          const ph = rowH - 0.09
          panel(px, py, dDoor + 0.008, pw, ph, C.maderaSombra)
          box(px, py, dDoor + 0.016, pw - 0.04, ph - 0.04, 0.016, tab)
          panel(px, py + ph * 0.42, dDoor + 0.026, pw - 0.05, 0.014, luz)
        }
      }
    }
    return
  }

  // Detalle fino: junta central, picaporte y numeración si corresponde
  panel(xc, yc, dDoor + 0.036, 0.014, h - 0.1, C.maderaSombra)
  box(xc + 0.08, y0 + 1.02, dDoor + 0.045, 0.07, 0.026, 0.04, 0x3b3835)
  if (opts.numero) {
    label(opts.numero, x0 + 0.25, y1 - 0.26, dDoor + 0.038, 0.34, 0.125, C.blanco)
  }
}

// Portón cochera de 4 hojas y montante acristalado en el frente de calle Potosí
function portonPotosi(g, detalle, xc, w) {
  const { panel, box } = g
  const x0 = xc - w * 0.5
  const x1 = xc + w * 0.5
  const y0 = Y_SUELO + 0.04
  const yMid = 2.18
  const y1 = Y_W1_TOP
  const dDoor = D_REC + 0.018

  if (!detalle) {
    huecoPiedra(g, x0, x1, Y_SUELO, y1, 0)
    box(xc, Y_SUELO + 0.02, (D_REC + 0.04) * 0.5, w, 0.04, 0.04 - D_REC, C.alfeizar)
    // Cuerpo de madera de 4 hojas (4 columnas × 4 filas de tableros)
    const hBody = yMid - y0
    const yc = (y0 + yMid) * 0.5
    panel(xc, yc, dDoor, w, hBody, C.maderaOscura)
    const fT = 0.05
    for (const s of lados) {
      box(xc + s * (w - fT) * 0.5, yc, dDoor + 0.018, fT, hBody, 0.036, C.maderaSombra)
      box(xc, yc + s * (hBody - fT) * 0.5, dDoor + 0.018, w, fT, 0.036, C.maderaSombra)
    }
    const innerW = w - fT * 2
    const innerH = hBody - fT * 2
    const colW = innerW / 4
    const rowH = innerH / 4
    for (let c = 0; c < 4; c++) {
      const px = x0 + fT + (c + 0.5) * colW
      if (c > 0) box(x0 + fT + c * colW, yc, dDoor + 0.016, 0.036, innerH, 0.03, C.maderaSombra)
      for (let r = 0; r < 4; r++) {
        const py = y0 + fT + (r + 0.5) * rowH
        const pw = colW - 0.1
        const ph = rowH - 0.08
        panel(px, py, dDoor + 0.008, pw, ph, C.maderaSombra)
        box(px, py, dDoor + 0.016, pw - 0.03, ph - 0.03, 0.016, C.maderaOscuraTab)
      }
    }
    // Montante superior dividido en vanos estrechos
    const hTop = y1 - yMid
    const yt = (yMid + y1) * 0.5
    panel(xc, yt, dDoor, w, hTop, C.vidrioOscuro)
    box(xc, yMid, dDoor + 0.022, w, 0.06, 0.045, C.maderaSombra)
    box(xc, y1 - 0.025, dDoor + 0.022, w, 0.05, 0.045, C.maderaSombra)
    return
  }

  // Palillería del montante superior (8 casillas verticales)
  const hTop = y1 - yMid
  const yt = (yMid + y1) * 0.5
  for (let i = 0; i <= 8; i++) {
    box(x0 + (w * i) / 8, yt, dDoor + 0.024, 0.036, hTop, 0.04, C.maderaOscura)
  }
  panel(xc, (y0 + yMid) * 0.5, dDoor + 0.034, 0.016, yMid - y0 - 0.08, C.maderaSombra)
}

// Paño de piedra continuo en una franja vertical, saltando una lista ordenada de huecos
function panoConHuecos(g, y0, y1, huecos, d = 0) {
  const { W, mosaico } = g
  let cur = 0
  for (const [xa, xb] of huecos) {
    if (xa - cur > 0.01) {
      mosaico((cur + xa) * 0.5, (y0 + y1) * 0.5, d, xa - cur, y1 - y0, C.piedra, 'piedra', SW_PIEDRA, SH_PIEDRA)
    }
    cur = Math.max(cur, xb)
  }
  if (W - cur > 0.01) {
    mosaico((cur + W) * 0.5, (y0 + y1) * 0.5, d, W - cur, y1 - y0, C.piedra, 'piedra', SW_PIEDRA, SH_PIEDRA)
  }
}

// Armazón común de fachada: piedra corrida, plinto, faja de cemento gris,
// cornisa intermedia y parapeto alto con albardilla a la misma altura en las 3 caras.
function estructuraFachada(g, detalle, modo, bajos, altos) {
  const { W, mosaico } = g
  const extL = modo === 'ochava' || modo === 'noviembre'
  const extR = modo === 'ochava' || modo === 'potosi'

  if (!detalle) {
    volumenYTecho(g, modo)

    // 1. Planta baja: zócalo saliente entre puertas + paño de piedra entre vanos
    const puertas = bajos.filter((b) => b.tipo !== 'ventana').map((b) => [b.xc - b.w * 0.5, b.xc + b.w * 0.5])
    let cur = 0
    for (const [xa, xb] of puertas) {
      tramoPlinto(g, cur, xa, cur === 0 && extL, false)
      cur = xb
    }
    tramoPlinto(g, cur, W, cur === 0 && extL, extR)

    const huecosBajos = bajos.map((b) => [b.xc - b.w * 0.5, b.xc + b.w * 0.5])
    panoConHuecos(g, Y_PLINTO, Y_W1_TOP, huecosBajos, 0)

    // 2. Faja corrida de cemento gris liso sobre dinteles de planta baja
    bandaInglete(g, Y_FAJA0, Y_FAJA1, D_FAJA, extL, extR, C.cementoFaja, 'cemento')

    // 3. Antepecho de piedra entre la faja y las ventanas altas
    mosaico(W * 0.5, (Y_FAJA1 + Y_W2_BOT) * 0.5, 0, W, Y_W2_BOT - Y_FAJA1, C.piedra, 'piedra', SW_PIEDRA, SH_PIEDRA)

    // 4. Franja de ventanas altas con machones de piedra
    const huecosAltos = altos.map((a) => [a.xc - a.w * 0.5, a.xc + a.w * 0.5])
    panoConHuecos(g, Y_W2_BOT, Y_W2_TOP, huecosAltos, 0)

    // 5. Friso sobre ventanas altas + moldura continua + parapeto alto de piedra + albardilla
    mosaico(W * 0.5, (Y_W2_TOP + Y_CORN0) * 0.5, 0, W, Y_CORN0 - Y_W2_TOP, C.piedra, 'piedra', SW_PIEDRA, SH_PIEDRA)
    bandaInglete(g, Y_CORN0, Y_CORN1, D_CORNISA, extL, extR, C.cornisa)
    mosaico(W * 0.5, (Y_CORN1 + (H_TOTAL - 0.12)) * 0.5, 0, W, H_TOTAL - 0.12 - Y_CORN1, C.piedra, 'piedra', SW_PIEDRA, SH_PIEDRA)
    bandaInglete(g, H_TOTAL - 0.12, H_TOTAL, D_ALBARDILLA, extL, extR, C.albardilla)
  }

  for (const b of bajos) {
    if (b.tipo === 'ventana') ventanaBaja(g, detalle, b.xc, b.w, b)
    else if (b.tipo === 'porton') portonPotosi(g, detalle, b.xc, b.w)
    else puertaMadera(g, detalle, b.xc, b.w, b.estilo, b)
  }
  for (const a of altos) {
    ventanaAlta(g, detalle, a.xc, a.w, a.cols ?? 4, a)
  }
}

// ============================================================================
// DETALLES ESPECÍFICOS OBSERVADOS EN STREET VIEW (2019 / 2024)
// ============================================================================
function detallesPotosi(g) {
  const { W, box, panel, label, line } = g
  // Letrero en banderola "La Tertulia" sobre el portón (visto en 2019 y 2024)
  const sx = W * 0.16
  const sy = 3.85
  const sl = 1.08
  const sh = 0.68
  const sd = 0.12 + sl * 0.5
  for (const ky of [-0.26, 0.26]) box(sx, sy + ky, 0.08, 0.05, 0.05, 0.16, C.hierro)
  box(sx, sy, sd, 0.13, sh, sl, C.letreroBorde)
  box(sx, sy, sd, 0.142, sh - 0.04, sl - 0.04, C.letreroNegro)
  for (const s of lados) {
    const giro = -s * Math.PI * 0.5
    label('La Tertulia', sx + s * 0.078, sy + 0.09, sd, sl * 0.84, 0.18, C.tertuliaRojo, giro)
    label('Como en Casa', sx + s * 0.078, sy - 0.14, sd, sl * 0.68, 0.085, C.tertuliaCrema, giro)
  }
  // Cables pegados bajo la moldura superior hasta el chaflán
  for (const y of [6.46, 6.53]) line(0, y, W + D_CORNISA * MITER, y, 0.09, 0.018, C.cable)
}

function detallesOchava(g) {
  const { W, box, panel, line } = g
  // Pequeña placa metálica de numeración junto a la puerta de esquina (2019)
  panel(W * 0.86, 2.22, 0.012, 0.16, 0.11, 0xc9c6bc)
  // Dos soportes metálicos pequeños en la arista superior derecha
  for (const y of [5.48, 5.92]) box(W * 0.87, y, 0.06, 0.14, 0.04, 0.12, C.hierro)
  // Cables continuos cruzando la moldura del chaflán
  for (const y of [6.46, 6.53]) line(-D_CORNISA * MITER, y, W + D_CORNISA * MITER, y, 0.09, 0.018, C.cable)
}

function detallesNoviembre(g, xPuerta378, xPuertaEgo) {
  const { W, box, panel, label, line, ring } = g

  // Desagüe circular metálico en el plinto entre las dos primeras ventanas (2019)
  ring(W * 0.098, 0.78, D_PLINTO + 0.02, 0.065, 0.065, 0.03, C.hierro, 10)
  panel(W * 0.098, 0.78, D_PLINTO + 0.014, 0.12, 0.12, 0x1b1918)

  // Caja de medidor eléctrico con rejilla en el plinto a la izquierda de la puerta 378
  const xm = xPuerta378 - 1.12
  box(xm, 0.64, D_PLINTO + 0.035, 0.36, 0.42, 0.07, C.hierro)
  panel(xm, 0.64, D_PLINTO + 0.074, 0.3, 0.36, 0xc7c4b8)
  line(xm - 0.13, 0.48, xm + 0.13, 0.8, D_PLINTO + 0.078, 0.018, C.hierro)
  line(xm - 0.13, 0.8, xm + 0.13, 0.48, D_PLINTO + 0.078, 0.018, C.hierro)

  // Letrero oscuro "ego" (Empresa Constructora y Consultora) sobre la puerta junto a Casa Salinas
  const lx = xPuertaEgo + 0.04
  const ly = 3.16
  const lw = 1.56
  const lh = 0.88
  box(lx, ly, D_FAJA + 0.03, lw + 0.03, lh + 0.03, 0.055, C.letreroBorde)
  panel(lx, ly, D_FAJA + 0.062, lw, lh, C.letreroNegro)
  panel(lx, ly - 0.27, D_FAJA + 0.066, lw - 0.08, 0.015, 0x999890)
  label('ego', lx - 0.36, ly + 0.12, D_FAJA + 0.07, 0.72, 0.38, C.egoVerde)
  label('EMPRESA CONSTRUCTORA', lx - 0.36, ly - 0.14, D_FAJA + 0.07, 0.72, 0.065, 0xcfcfc8)
  label('DISEÑO ARQUITECTÓNICO', lx + 0.38, ly + 0.28, D_FAJA + 0.07, 0.68, 0.062, C.blanco)
  label('CÁLCULO ESTRUCTURAL', lx + 0.38, ly + 0.15, D_FAJA + 0.07, 0.68, 0.062, C.blanco)
  label('CONSTRUCCIÓN', lx + 0.38, ly + 0.02, D_FAJA + 0.07, 0.56, 0.062, C.blanco)
  label('PERITAJES Y AVALÚOS', lx + 0.38, ly - 0.11, D_FAJA + 0.07, 0.66, 0.062, C.blanco)

  // Haz de cables pegados a la moldura superior enlazando con los de Casa Salinas (6,42-6,58 m)
  const tramos = 12
  for (const [yBase, flecha] of [[6.46, 0.06], [6.53, 0.09]]) {
    for (let i = 0; i < tramos; i++) {
      const t0 = i / tramos
      const t1 = (i + 1) / tramos
      const a0 = i === 0 ? -D_CORNISA * MITER : t0 * W
      const a1 = t1 * W
      const yA = yBase - flecha * 4 * t0 * (1 - t0)
      const yB = yBase - flecha * 4 * t1 * (1 - t1)
      line(a0, yA, a1, yB, 0.09, 0.018, C.cable)
    }
  }

  // Farol público adosado a la fachada cerca del linde con Casa Salinas (visto en 2019 y 2026)
  const fx = W - 0.85
  box(fx, 7.62, 0.05, 0.18, 0.18, 0.1, C.hierro)
  box(fx, 7.89, 1.0, 0.05, 0.05, 1.94, 0x80807b, 0.26)
  box(fx, 8.15, 1.98, 0.24, 0.1, 0.52, 0x9c9b95)
  box(fx, 8.09, 1.98, 0.18, 0.03, 0.36, 0xf2ebd4)
}

export function piedraNoviembre(g, detalle) {
  const { W, p } = g

  if (p.ochava) {
    const bajos = [{ tipo: 'puerta', estilo: 'granate', xc: W * 0.5, w: Math.min(1.46, W * 0.44) }]
    const altos = [{ xc: W * 0.5, w: Math.min(1.78, W * 0.54), cols: 6 }]
    estructuraFachada(g, detalle, 'ochava', bajos, altos)
    if (detalle) detallesOchava(g)
    return
  }

  if (p.calle === 'POTOSÍ') {
    const bajos = [
      { tipo: 'porton', xc: W * 0.21, w: 2.54 },
      { tipo: 'ventana', xc: W * 0.54, w: 1.48 },
      { tipo: 'ventana', xc: W * 0.82, w: 1.76 },
    ]
    const altos = [
      { xc: W * 0.21, w: 1.42, cols: 4 },
      { xc: W * 0.54, w: 1.54, cols: 4 },
      { xc: W * 0.82, w: 1.76, cols: 6 },
    ]
    estructuraFachada(g, detalle, 'potosi', bajos, altos)
    if (detalle) detallesPotosi(g)
    return
  }

  // Frente continuo por 1.º de Noviembre: 9 ejes observados de oeste (chaflán) a este (Casa Salinas)
  const x378 = W * 0.515
  const xEgo = W * 0.946
  const bajos = [
    { tipo: 'ventana', xc: W * 0.058, w: 1.62 },
    { tipo: 'ventana', xc: W * 0.138, w: 1.62 },
    { tipo: 'puerta', estilo: 'oscura', xc: W * 0.24, w: 1.44 },
    { tipo: 'ventana', xc: W * 0.395, w: 1.72, claro: true },
    { tipo: 'puerta', estilo: 'natural', xc: x378, w: 1.42, numero: '378' },
    { tipo: 'ventana', xc: W * 0.66, w: 1.66 },
    { tipo: 'puerta', estilo: 'granate', xc: W * 0.765, w: 1.44 },
    { tipo: 'ventana', xc: W * 0.865, w: 1.68, verde: true },
    { tipo: 'puerta', estilo: 'natural', xc: xEgo, w: 1.42 },
  ]
  const altos = [
    { xc: W * 0.058, w: 1.5 },
    { xc: W * 0.138, w: 1.5, extractor: true },
    { xc: W * 0.24, w: 1.52 },
    { xc: W * 0.395, w: 1.56 },
    { xc: x378, w: 1.52 },
    { xc: W * 0.66, w: 1.52 },
    { xc: W * 0.765, w: 1.54 },
    { xc: W * 0.865, w: 1.54 },
    { xc: xEgo, w: 1.5 },
  ]
  estructuraFachada(g, detalle, 'noviembre', bajos, altos)
  if (detalle) detallesNoviembre(g, x378, xEgo)
}
