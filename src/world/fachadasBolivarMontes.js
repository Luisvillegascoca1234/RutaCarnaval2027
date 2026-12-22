import { balaustrada, banderaBolivia, blanco, caja, canales, colgante, faldon, hoja, lados, letrero, medioPunto, pano, recuadro, vano, zocalo } from './piezasBolivarEste'

// Bolívar entre Washington y Presidente Montes. Medidas tomadas sobre los
// alzados rectificados de las panorámicas de agosto de 2015: en la acera norte
// a=0 está al oeste (Washington) y en la sur al este (esquina del BCP).

// ---------------------------------------------------------------------------
// Acera norte: manzana del Comando Departamental de la Policía.
// ---------------------------------------------------------------------------
const verde = 0x7aa67c, cremaP = 0xeadfbf, negro = 0x343735

// Ala oeste (25 m): garita volada sobre la esquina de Washington, tres
// ventanas de arco con reja blanca y cuatro hornacinas ciegas.
function cuartelBolE(g, detalle) {
  const { H, box, band, panel, line } = g
  if (!detalle) {
    band(0.27, 0.54, 0.03, negro)
    band(3.85, 0.13, 0.11, cremaP)
    band(H - 0.12, 0.26, 0.18, cremaP)
    // Garita crema con mirillas, apoyada en jabalcones de madera.
    box(0.2, 6.35, -0.85, 2.6, 3.4, 2.5, cremaP)
    box(0.2, 8.1, -0.85, 2.75, 0.14, 2.65, 0xd9cca6)
    box(0.2, 4.62, -0.85, 2.7, 0.12, 2.6, 0xd2c49c)
    panel(24.1, 2.2, 0.02, 0.45, 0.75, blanco)
  } else {
    for (const a of [-0.6, 0.25, 1.05]) panel(a, 6.7, 0.41, 0.42, 0.2, 0x2e2d2b)
    for (const a of [-0.7, 0.2, 1.15]) {
      line(a, 3.95, a, 4.6, 0.1, 0.13, 0xd8cba2)
      box(a, 4.3, 0.2, 0.12, 0.62, 0.26, 0xd8cba2)
    }
  }
  for (const x of [2.75, 7.3, 10.1]) {
    // Antepecho y rosca crema con la reja blanca de barrotes horizontales.
    if (!detalle) caja(g, x - 0.78, x + 0.78, 0.98, 1.18, 0, 0.15, cremaP)
    medioPunto(g, detalle, x - 0.58, x + 0.58, 1.18, 2.76, { marco: cremaP, reja: null, fondo: 0xddd0ab })
    if (detalle) {
      for (let k = 0; k < 11; k++) panel(x, 1.26 + k * 0.115, 0.08, 1.12, 0.04, 0xf1f1ec)
      for (const a of [-0.45, -0.15, 0.15, 0.45]) panel(x + a, 1.82, 0.085, 0.03, 1.2, 0xf1f1ec)
    }
  }
  for (const x of [13.1, 16.45, 19.4, 22.4]) medioPunto(g, detalle, x - 0.66, x + 0.66, 0.55, 2.86, { marco: cremaP, ciego: true, rim: 0.14, d: 0.1 })
}

// Portada: pilastras pareadas, entablamento, ático y arco de acceso, con el
// rótulo vertical «POLICÍA» colgado de la pilastra oeste.
function portadaPoliciaBolE(g, detalle) {
  const { W, box, band } = g
  if (!detalle) {
    band(0.24, 0.48, 0.05, negro)
    for (const [a0, a1] of [[0.02, 0.62], [0.78, 1.42], [W - 1.42, W - 0.78], [W - 0.62, W - 0.02]]) caja(g, a0, a1, 0.1, 5.1, 0, 0.26, cremaP)
    for (const a of [0.72, W - 0.72]) box(a, 0.4, 0.15, 1.5, 0.75, 0.36, 0x8d8c80)
    caja(g, -0.08, W + 0.08, 5.0, 5.35, 0, 0.42, cremaP)
    caja(g, -0.02, W + 0.02, 5.35, 5.72, 0, 0.32, 0xdccfa6)
    // Ático: paño verde con coronación crema y dados sobre las pilastras.
    caja(g, 0, W, 5.72, 7.05, -0.5, 0.08, verde)
    caja(g, -0.06, W + 0.06, 7.05, 7.5, -0.56, 0.22, cremaP)
    for (const a of [0.74, W - 0.74]) box(a, 7.45, -0.16, 1.55, 0.75, 0.9, 0xdccfa6)
  }
  medioPunto(g, detalle, 1.95, 3.95, 0.05, 4.05, { marco: cremaP, rim: 0.3, reja: null, arranque: 3.05, fondo: 0xd9cda8, d: 0.14 })
  if (!detalle) {
    // Zaguán gris a la vista tras la hoja oscura entreabierta.
    pano(g, 2.0, 3.9, 0.08, 2.95, 0x8f948f, 0.06)
    pano(g, 2.0, 2.75, 0.08, 2.92, 0x3a3029, 0.075, 'porton')
    pano(g, 3.1, 3.55, 0.1, 2.3, 0x3c4242, 0.07)
    box(2.95, 3.0, 0.1, 2.0, 0.12, 0.08, 0xcfc39c)
  }
  colgante(g, detalle, 1.0, 4.35, 8.1, 0.45, 1.25, 0xf2f1ec, [['POLICÍA', 0.42, 0x1d1d1d]], { vertical: true, marco: 0x1d1d1d })
}

// Ala este (20 m): seis puertas de arco con reja blanca y abanico.
function arqueriaPoliciaBolE(g, detalle) {
  const { H, band } = g
  if (!detalle) {
    band(0.22, 0.44, 0.03, negro)
    band(4.45, 0.13, 0.11, cremaP)
    band(H - 0.13, 0.28, 0.2, cremaP)
  }
  for (const x of [2.6, 5.9, 9.55, 12.35, 15.15, 18.8]) {
    medioPunto(g, detalle, x - 0.68, x + 0.68, 0.42, 3.4, { marco: cremaP, rim: 0.28, abanico: true, d: 0.13 })
    if (!detalle) pano(g, x - 0.6, x + 0.6, 0.45, 1.25, 0xe9e8e2, 0.045)
  }
}

// FELCC (28 m): dos plantas. Abajo siete puertaventanas de barrotes blancos
// en recuadros crema y la entrada; arriba ocho ventanas con paño crema.
function felccBolE(g, detalle) {
  const { H, band, panel } = g
  if (!detalle) {
    band(0.4, 0.8, 0.03, negro)
    band(0.86, 0.07, 0.05, cremaP)
    band(3.45, 0.12, 0.13, cremaP)
    band(H - 0.13, 0.28, 0.24, cremaP)
    for (const x of [1.9, 4.9, 8.4, 16.8, 20.1, 23.3, 26.6]) pano(g, x - 1.1, x + 1.1, 0.9, 3.38, cremaP, 0.012)
    pano(g, 10.45, 11.1, 0.1, 3.38, cremaP, 0.012)
    pano(g, 13.9, 14.45, 0.1, 3.38, cremaP, 0.012)
    recuadro(g, 11.42, 13.42, 0.1, 2.8, 0.32, verde, 0.14)
    pano(g, 11.42, 13.42, 0.1, 2.8, 0x2c2723, 0.02)
    pano(g, 12.75, 13.38, 0.1, 2.7, 0x4b3326, 0.035, 'porton')
    pano(g, 14.55, 14.97, 1.95, 2.55, 0x2f63b0, 0.05)
  } else {
    panel(14.76, 2.28, 0.062, 0.24, 0.32, blanco)
    for (const a of [11.42, 13.42]) panel(a, 1.45, 0.16, 0.05, 2.7, 0x3b2a20)
  }
  for (const x of [1.9, 4.9, 8.4, 16.8, 20.1, 23.3, 26.6])
    hoja(g, detalle, x - 0.65, x + 0.65, 2.65, 0xe8e7e0, { tile: 'cristal', marco: 0xf2f2ee, y0: 0.55, reja: 0xf4f4f0 })
  for (const [x, hojas, b] of [[1.8, 2, 1.4], [5.7, 4, 2.6], [8.1, 2, 1.2], [12.3, 3, 2.1], [16.6, 2, 1.4], [19.3, 4, 2.9], [23.1, 2, 1.4], [25.9, 4, 2.5]]) {
    if (!detalle) pano(g, x - b / 2 - 0.16, x + b / 2 + 0.16, 4.05, 6.45, cremaP, 0.012)
    vano(g, detalle, x - b / 2, x + b / 2, 4.15, 5.35, 0xf3f3ef, { hojas, tile: 'visillo', d: 0.03 })
  }
  colgante(g, detalle, 10.0, 3.7, 8.2, 0.35, 1.15, 0xf0efe8, [['FELCC', 0.55, 0x23743d]], { vertical: true, marco: 0x1f1f1f })
}

// Primera crujía de la Gobernación sobre Bolívar: muro gris liso, balcón de
// balaustres y vano de medio punto con abanico. El arco de la esquina lo
// dibuja la pieza de la plaza.
function gobernacionBolE(g, detalle) {
  const { H, box, band, panel, arch } = g
  const moldura = 0xf5ecd9, marfil = 0xe6dcca, x = 1.75, b = 1.2
  if (!detalle) {
    band(0.3, 0.6, 0.06, 0x7d868c)
    band(4.9, 0.1, 0.1, marfil)
    band(H - 0.95, 0.2, 0.36, moldura)
    band(H - 0.62, 0.12, 0.28, marfil)
    band(H - 0.22, 0.44, 0.3, moldura)
    caja(g, 0, 0.3, 0.1, H - 0.4, 0, 0.12, moldura)
    // Puertaventana de medio punto con impostas, rosca doble y clave.
    panel(x, 6.55, 0.03, b, 2.2, 0xffffff, 'visillo')
    arch(x, 7.65, 0.14, b / 2, 0.6, 0.26, moldura, 0x3a4248, 14, 0.1)
    for (const s of lados) {
      box(x + s * (b / 2 + 0.13), 6.5, 0.07, 0.26, 2.3, 0.14, moldura)
      box(x + s * (b / 2 + 0.13), 7.62, 0.12, 0.42, 0.14, 0.24, marfil)
    }
    box(x, 8.6, 0.14, 0.34, 0.5, 0.26, moldura)
  } else {
    g.frame(x, 6.55, 0.1, b, 2.2, moldura, 0.06, 0.08)
    panel(x, 6.55, 0.06, 0.06, 2.2, moldura)
    for (const t of [0.8, Math.PI / 2, Math.PI - 0.8]) g.line(x, 7.65, x + Math.cos(t) * 0.58, 7.65 + Math.sin(t) * 0.58, 0.06, 0.05, moldura)
  }
  balaustrada(g, detalle, 0.62, 2.95, 5.2, moldura, 0.6)
}

// ---------------------------------------------------------------------------
// Acera sur, de este a oeste: a=0 al este.
// ---------------------------------------------------------------------------

// Casa blanca de tres plantas junto al BCP: puerta de arco con gradas y dos
// juegos de vitrinas de cantos redondeados de la «Tienda Hindú».
function boutiqueBolE(g, detalle) {
  const { W, H, box, band, frame } = g
  const marco = 0x55463c
  if (!detalle) {
    band(H - 0.09, 0.2, 0.2, 0xb9756a)
    band(6.15, 0.45, 0.02, 0xd6d3cb)
    band(5.88, 0.1, 0.12, blanco)
    band(6.42, 0.1, 0.12, blanco)
    for (const k of [0, 1]) caja(g, 0.7 - k * 0.1, 1.9 + k * 0.1, 0.04, 0.38 - k * 0.18, 0, 0.3 + k * 0.28, 0xb9b3a8)
    box(2.3, 4.2, 0.05, 0.16, 8.2, 0.1, 0xe9e7e0)
  }
  medioPunto(g, detalle, 0.92, 1.68, 0.38, 2.85, { marco: 0xe6e2d9, rim: 0.12, tile: 'porton', reja: null, fondo: 0x5a2f22, d: 0.11 })
  for (const x of [2.6, 6.0]) {
    if (!detalle) {
      for (const [a0, a1, y0, y1, tile] of [[0, 0.34, 1.55, 2.68, 'telas'], [0.72, 1.8, 2.08, 2.92, 'ropa'], [0.78, 1.74, 1.28, 1.76, 'telas'], [2.12, 2.46, 1.55, 2.68, 'telas']]) {
        pano(g, x + a0 - 0.05, x + a1 + 0.05, y0 - 0.05, y1 + 0.05, 0x3a2c2a, 0.02)
        pano(g, x + a0, x + a1, y0, y1, 0xffffff, 0.034, tile)
      }
      pano(g, x + 0.8, x + 1.72, 2.68, 2.88, 0xc0387a, 0.045)
    } else {
      g.label('TIENDA HINDÚ', x + 1.26, 2.78, 0.055, 0.86, 0.12, blanco)
      for (const [a, y, b, h] of [[1.26, 2.5, 1.08, 0.84], [1.26, 1.52, 0.96, 0.48]]) frame(x + a, y, 0.06, b, h, 0xdedbd3, 0.05, 0.07)
    }
  }
  hoja(g, detalle, W - 0.72, W - 0.14, 2.6, 0x7a4a34, { tile: 'madera' })
  for (const [a0, a1] of [[2.8, 3.75], [4.0, 4.95], [6.3, 7.3], [7.5, 8.5]]) vano(g, detalle, a0, a1, 3.95, 4.75, marco, { hojas: 3 })
  for (const x of [4.5, 8.1]) vano(g, detalle, x - 0.6, x + 0.6, 6.9, 7.6, marco, { hojas: 2, tile: 'cortina' })
}

// Dos plantas: ventanal corrido de marcos rojizos sobre las tiendas de Viva
// (zócalo verde lima) y Tigo (frente azul).
function vivaTigoBolE(g, detalle) {
  const { W, H, band, ring } = g
  const rojizo = 0x7a3b2e, azul = 0x24439a
  if (!detalle) {
    band(H - 0.1, 0.22, 0.14, 0xe4d9d2)
    band(H - 0.62, 0.1, 0.1, rojizo)
    band(4.08, 0.12, 0.12, rojizo)
    caja(g, 0, W, 3.0, 3.16, 0, 0.72, blanco)
    zocalo(g, 1.12, 0x9ccb3e, null, 0.02, 0.1, 2.95)
    pano(g, 0.35, 2.65, 1.35, 2.8, 0xb8d870, 0.03)
    pano(g, 0.5, 2.5, 1.5, 2.65, 0xffffff, 0.045, 'afiches')
    // Tigo: frente azul con la puerta al centro y dos discos blancos.
    caja(g, 4.2, 5.62, 0.1, 2.95, 0, 0.1, azul)
    caja(g, 6.72, W - 0.05, 0.1, 2.95, 0, 0.1, azul)
    caja(g, 5.62, 6.72, 2.55, 2.95, 0, 0.1, azul)
    pano(g, 5.62, 6.72, 0.1, 2.55, 0xffffff, 0.03, 'celulares')
    zocalo(g, 0.55, 0xd9d6cc, 'piedra', 0.025, 0.1, 2.95)
  } else {
    for (const x of [4.95, W - 0.3]) {
      ring(x, 1.75, 0.112, 0.02, 0.02, 0.24, blanco, 14)
      g.label('tigo', x, 1.76, 0.125, 0.4, 0.16, azul)
    }
    g.label('VIVA', 1.5, 2.9, 0.05, 1.2, 0.2, 0x5b9a28)
  }
  hoja(g, detalle, 3.12, 4.08, 2.75, 0x8a5a3a, { tile: 'madera', marco: rojizo })
  for (let i = 0; i < 4; i++) vano(g, detalle, 0.2 + i * 1.68, 0.2 + (i + 1) * 1.68 - 0.1, 4.25, 5.35, rojizo, { hojas: 3, tile: 'visillo' })
  banderaBolivia(g, detalle, 3.3, 3.85)
}

// Tienda Porvenir (17 m): bajo de piedra gris labrada, losa corrida y planta
// alta rosada con cuatro ventanas de antepecho de ladrillo y dintel crema.
function porvenirBolE(g, detalle) {
  const { W, H, band, mosaico, box } = g
  if (!detalle) {
    mosaico(W / 2, 1.6, 0.01, W, 3.15, 0xd3d1ca, 'piedra', 1.5, 0.95)
    caja(g, -0.02, W + 0.02, 3.2, 3.42, 0, 0.55, 0xd9d0b4)
    band(H - 0.09, 0.2, 0.16, 0xeae0c4)
  }
  for (const [x, b] of [[2.5, 1.95], [7.3, 1.9], [12.7, 1.95], [16.0, 1.25]]) {
    if (!detalle) {
      caja(g, x - b / 2 - 0.12, x + b / 2 + 0.12, 5.1, 5.42, 0, 0.1, 0xe9dfc4)
      mosaico(x, 3.72, 0.03, b + 0.2, 0.6, 0xcfa79b, 'ladrillo', 1.2, 0.9)
      for (const s of lados) caja(g, x + s * (b / 2 + 0.07) - 0.05, x + s * (b / 2 + 0.07) + 0.05, 4.02, 5.1, 0, 0.09, 0xd2c49a)
    }
    vano(g, detalle, x - b / 2, x + b / 2, 4.05, 5.1, 0xf0f0ec, { hojas: 3, tile: x > 5 && x < 10 ? 'cortinaMetal' : 'visillo' })
  }
  if (!detalle) {
    // De este a oeste: tienda Haier, Western Union, cortina y las dos puertas.
    pano(g, 1.35, 3.25, 0.1, 2.35, 0x2a2724, 0.03)
    pano(g, 1.5, 3.1, 0.9, 2.2, 0xffffff, 0.04, 'oficina')
    pano(g, 5.65, 7.45, 0.1, 2.85, 0x3a2c22, 0.03)
    pano(g, 7.7, 9.2, 0.1, 2.85, 0x3a2c22, 0.03)
    pano(g, 11.65, 13.75, 0.1, 2.8, 0x77746d, 0.03, 'cortinaMetal')
    pano(g, 15.35, 15.95, 0.1, 2.6, 0x6e4636, 0.03, 'porton')
    pano(g, 15.4, 15.9, 1.3, 2.3, 0xffffff, 0.045, 'afiches')
    pano(g, 16.05, 16.9, 0.1, 2.75, 0x4a3022, 0.03, 'porton')
    pano(g, 14.7, 15.2, 2.05, 2.5, 0x9fc6dc, 0.03)
    box(2.35, 2.72, 0.09, 2.15, 0.78, 0.14, blanco)
    caja(g, 1.27, 3.42, 2.33, 2.52, 0, 0.17, 0x1e4f9c)
  } else {
    g.label('Haier', 1.95, 2.85, 0.17, 0.95, 0.34, 0x1e4f9c)
    g.label('PORVENIR S.A.', 2.6, 2.43, 0.18, 1.5, 0.12, blanco)
    g.label('dalu', 14.95, 2.28, 0.04, 0.4, 0.18, 0xc23a30)
  }
  hoja(g, detalle, 5.75, 6.65, 2.7, 0x7a5134, { tile: 'madera', montante: 0.5 })
  hoja(g, detalle, 8.0, 8.95, 2.7, 0x7a5134, { tile: 'madera', montante: 0.5 })
  if (!detalle) pano(g, 5.8, 6.5, 1.6, 2.5, 0xe9c22b, 0.05)
  colgante(g, detalle, 6.2, 4.35, 5.05, 0.3, 1.75, 0xf0bd22, [['WESTERN', 0.24, 0x111111, 0.15], ['UNION', 0.24, 0x111111, -0.16]], { marco: 0x1b1a18 })
}

// Muro bajo con alero de calamina (14 m): puerta roja de rombos, tablero
// salmón de IBEX, puerta de madera y el disco de «Encomiendas y giros».
function aleroCalaminaBolE(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    pano(g, 0, 1.3, 0.05, H, 0xdedad0, 0.01, 'cemento')
    pano(g, 1.3, 4.0, 0.05, 2.35, 0xcfc9bd, 0.01, 'cemento')
    zocalo(g, 0.55, 0xc2bdb1, 'cemento', 0.014, 5.6, W)
    pano(g, 2.15, 3.85, 0.95, 2.45, 0xe0a184, 0.04)
    pano(g, 4.0, 5.55, 0.1, 2.35, 0x6b3b28, 0.03)
    pano(g, 4.25, 4.95, 1.0, 2.2, 0xffffff, 0.045, 'afiches')
    caja(g, 0, W, H - 0.1, H + 0.02, 0, 0.12, 0xb8b1a3)
    faldon(g, 0, W, H + 0.02, 1.0, 3.6, 0x9ea6a4, { vuelo: 0.62, canto: 0x7fa39d, hastial: 0x9b8a72 })
    // Disco amarillo colgante de las encomiendas.
    box(W - 0.5, 4.05, 0.35, 0.05, 0.05, 0.7, 0x333333)
    for (const s of lados) box(W - 0.5 + s * 0.02, 3.5, 0.78, 0.05, 1.0, 1.0, 0xe2b956)
  } else {
    canales(g, 0, W, H + 0.02, 1.0, 3.6, [0xb4bcba, 0x8e9896, 0xa9a298], { vuelo: 0.62, paso: 0.45 })
    g.label('SERVICIO DE COURIER', 3.0, 2.15, 0.055, 1.5, 0.15, 0xf6efe4)
    g.label('IBEX', 2.75, 1.4, 0.055, 0.8, 0.28, 0xf6efe4)
    for (const s of lados) {
      const giro = (-s * Math.PI) / 2, a = W - 0.5 + s * 0.056
      g.label('ENCOMIENDAS', a, 3.8, 0.78, 0.86, 0.12, 0x4a3a1c, giro)
      g.label('T', a, 3.5, 0.78, 0.3, 0.3, 0x4a3a1c, giro)
      g.label('GIROS', a, 3.2, 0.78, 0.6, 0.12, 0x4a3a1c, giro)
    }
    panel(11.1, 0.6, 0.03, 0.34, 0.42, 0x8d8a82)
  }
  hoja(g, detalle, 0.08, 0.86, 2.5, 0xa1544a, { tile: 'porton', marco: 0x7c3d36 })
  if (detalle) g.grille(0.47, 1.3, 0.05, 0.74, 2.3, 0.2, 0x7f3b33)
  hoja(g, detalle, 5.0, 5.48, 2.2, 0x5b3322, { tile: 'madera' })
  hoja(g, detalle, 9.25, 10.25, 2.15, 0x7a5236, { tile: 'madera', hojas: 2 })
}

// Casona de una planta alta (Maukas, 24 m): muro blanco con tres hiladas
// pardas, friso salmón y cinco puertas granate en recuadros salmón. La
// esquina de Washington es a=W, con el chaflán marcado por su arista parda.
function maukasBolE(g, detalle) {
  const { W, H, band, panel } = g
  const salmon = 0xcb9684, pardo = 0x9a5a4a, granate = 0x7e3530
  if (!detalle) {
    pano(g, 0, W, 4.45, H, salmon)
    band(H - 0.06, 0.12, 0.12, 0x8d4a3e)
    caja(g, 0, W, 4.22, 4.47, 0, 0.07, 0xf3efe6)
    for (const y of [3.05, 2.08, 1.1]) band(y, 0.05, 0.02, pardo)
    pano(g, 0, W, 0.03, 0.38, salmon, 0.012)
    pano(g, W - 2.24, W - 2.15, 0.38, 4.2, pardo, 0.016)
  }
  for (const [x, b] of [[2.0, 1.42], [5.05, 1.2], [10.3, 1.45], [15.3, 1.4], [20.35, 1.4]]) {
    if (!detalle) recuadro(g, x - b / 2, x + b / 2, 0.05, 2.9, 0.33, 0xbf8a7a, 0.05)
    hoja(g, detalle, x - b / 2, x + b / 2, 2.9, granate, { tile: x === 15.3 ? 'cochera' : 'porton', marco: 0x5c2520, montante: x === 15.3 ? 0 : 0.95 })
    if (detalle && x !== 15.3) {
      for (let k = 1; k < 4; k++) panel(x - b / 2 + (b * k) / 4, 2.42, 0.07, 0.035, 0.9, granate)
      panel(x, 2.42, 0.07, b, 0.035, granate)
    }
  }
  if (!detalle) recuadro(g, W - 1.6, W - 0.52, 1.35, 2.62, 0.13, 0xbf8a7a, 0.05, true)
  if (!detalle) pano(g, W - 1.6, W - 0.52, 1.35, 2.62, granate, 0.03, 'porton')
  if (!detalle) pano(g, 16.7, 17.05, 0.9, 1.35, 0xdad7cf, 0.02)
  colgante(g, detalle, 8.7, 3.5, 4.72, 0.4, 1.4, 0x1d1b1a, [['MAUKAS', 0.2, 0xe9852d, -0.22], ['ROSTICERÍA', 0.09, 0xe9852d, -0.42]])
  if (detalle) for (const s of lados) {
    // Olla estilizada del letrero.
    const giro = (-s * Math.PI) / 2
    g.label('O', 8.7 + s * 0.085, 4.32, 0.9, 0.5, 0.44, 0xd96a2a, giro)
  }
}

export const fachadasBolivarMontes = {
  cuartelBolE,
  portadaPoliciaBolE,
  arqueriaPoliciaBolE,
  felccBolE,
  gobernacionBolE,
  boutiqueBolE,
  vivaTigoBolE,
  porvenirBolE,
  aleroCalaminaBolE,
  maukasBolE,
}
