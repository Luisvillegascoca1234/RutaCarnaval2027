import { ventana } from './carpinteria'
import { volumen, cuatroAguas, dosAguas, verja, cipresViejo, suelo, teja, cal, hierro } from './colegiosPiezas'

// Pabellón histórico y jardín del Colegio Anglo Americano en la acera oeste
// de Baptista (esquina Sucre), y su frente de tapia y reja sobre Sucre hacia
// el cerro. Modelado según fotos recientes del usuario, panorámicas de agosto
// de 2015 y vista satelital.
const lados = [-1, 1]
const blanco = 0xf5f3ec, blancoSombra = 0xe7e4da, zocaloGris = 0x8d887d, zocaloOsc = 0x747067
const tejaRosada = 0xd6847b, tejaClara = 0xe2978d, tejaOscura = 0xba6960, caballete = 0xc97369
const maderaOsc = 0x3b241e, maderaClara = 0x52342b, rejaNegra = 0x1d1f22, piedraLosa = 0xc9c2b6
const cespedA = 0x597d3b, cespedB = 0x547737, cespedC = 0x5e823f, tierra = 0x6d5c48

// Faldones a cuatro aguas con caballete, limatesas, alero blanco y, de cerca,
// hiladas de teja rosada y bocas de canal bajo el borde.
function techoTejaRosada(g, detalle, a0, a1, d0, d1, y, alto, vuelo = .52) {
  const { quad, box, line } = g
  const A0 = a0 - vuelo, A1 = a1 + vuelo, D0 = d0 + vuelo, D1 = d1 - vuelo
  const ancho = A1 - A0, fondo = D0 - D1, top = y + alto, am = (A0 + A1) / 2, dm = (D0 + D1) / 2
  if (!detalle) {
    // Alero y sofito blanco bajo la teja.
    box(am, y - .04, dm, ancho - .06, .08, fondo - .06, blancoSombra)
    cuatroAguas(g, a0, a1, d0, d1, y, alto, tejaRosada, vuelo)
    // Caballete y remates de cumbrera.
    if (ancho >= fondo) {
      const xA = A0 + fondo / 2, xB = A1 - fondo / 2
      box((xA + xB) / 2, top + .05, dm, Math.max(.3, xB - xA) + .12, .12, .22, caballete)
    } else {
      const zA = D0 - ancho / 2, zB = D1 + ancho / 2
      box(am, top + .05, (zA + zB) / 2, .22, .12, Math.max(.3, zA - zB) + .12, caballete)
    }
    return
  }
  // Canales de teja y limatesas sólo en el nivel de detalle cercano.
  const trazo = (p, q, col = tejaOscura) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2]
    const l = Math.hypot(dx, dy, dz) || 1
    // Pequeño listón sobre el faldón para dar relieve a cada canal de teja.
    const nx = -dz / l * .035, nz = dx / l * .035
    quad([p[0] - nx, p[1] + .035, p[2] - nz], [p[0] + nx, p[1] + .035, p[2] + nz],
      [q[0] + nx, q[1] + .035, q[2] + nz], [q[0] - nx, q[1] + .035, q[2] - nz], col)
  }
  if (ancho >= fondo) {
    const xA = A0 + fondo / 2, xB = A1 - fondo / 2
    // Limatesas.
    for (const [e, c] of [[[A0, y, D0], [xA, top, dm]], [[A1, y, D0], [xB, top, dm]],
      [[A0, y, D1], [xA, top, dm]], [[A1, y, D1], [xB, top, dm]]]) trazo(e, c, caballete)
    // Canales del faldón frontal (hacia el jardín) y costados visibles.
    for (let x = A0 + .22; x < A1 - .14; x += .28) {
      const f = Math.min(1, Math.min(x - A0, A1 - x) / (fondo / 2))
      const yr = y + alto * f, dr = D0 - (fondo / 2) * f
      trazo([x, y, D0], [x, yr, dr], Math.round(x * 3) % 2 ? tejaOscura : tejaClara)
      box(x, y + .02, D0 - .02, .12, .08, .08, caballete)
    }
    for (let z = D1 + .28; z < D0 - .18; z += .34) {
      const f = Math.min(1, Math.min(D0 - z, z - D1) / (fondo / 2))
      const yr = y + alto * f
      trazo([A0, y, z], [A0 + (fondo / 2) * f, yr, z], tejaOscura)
      trazo([A1, y, z], [A1 - (fondo / 2) * f, yr, z], tejaOscura)
    }
  } else {
    const zA = D0 - ancho / 2, zB = D1 + ancho / 2
    for (const [e, c] of [[[A0, y, D0], [am, top, zA]], [[A1, y, D0], [am, top, zA]],
      [[A0, y, D1], [am, top, zB]], [[A1, y, D1], [am, top, zB]]]) trazo(e, c, caballete)
    for (let x = A0 + .22; x < A1 - .14; x += .28) {
      const f = Math.min(1, Math.min(x - A0, A1 - x) / (ancho / 2))
      trazo([x, y, D0], [x, y + alto * f, D0 - (ancho / 2) * f], Math.round(x * 3) % 2 ? tejaOscura : tejaClara)
      box(x, y + .02, D0 - .02, .12, .08, .08, caballete)
    }
    for (let z = D1 + .24; z < D0 - .14; z += .32) {
      const f = Math.min(1, Math.min(D0 - z, z - D1) / (ancho / 2))
      trazo([A0, y, z], [A0 + (ancho / 2) * f, y + alto * f, z], tejaOscura)
      trazo([A1, y, z], [A1 - (ancho / 2) * f, y + alto * f, z], tejaOscura)
    }
  }
}

// Pilastra cilíndrica adosada con basa, fuste, collarín, capitel y medallón.
function pilastra(g, detalle, a, d, zoc, H) {
  const { round, box } = g
  if (!detalle) {
    round(a, zoc + .16, H - .42, d, .28, blanco, .26, 10)
    box(a, zoc + .12, d, .64, .24, .64, blancoSombra)
    box(a, H - .32, d, .66, .22, .66, blanco)
    return
  }
  box(a, zoc + .26, d, .58, .08, .58, blanco)
  box(a, H - .44, d, .58, .07, .58, blancoSombra)
  box(a, H - .14, d, .72, .12, .72, blanco)
}

// Fila de ménsulas bajo la cornisa a lo largo de un tramo frontal o lateral.
function mensulasFrontales(g, a0, a1, y, d, paso = .34) {
  for (let a = a0 + paso * .5; a < a1 - .08; a += paso) {
    g.box(a, y, d + .09, .09, .14, .18, blanco)
    g.box(a, y - .07, d + .05, .08, .07, .1, blancoSombra)
  }
}
function mensulasLaterales(g, a, d0, d1, y, dir, paso = .34) {
  for (let d = d1 + paso * .5; d < d0 - .08; d += paso) {
    g.box(a + dir * .09, y, d, .18, .14, .09, blanco)
    g.box(a + dir * .05, y - .07, d, .1, .07, .08, blancoSombra)
  }
}

// Ventana alta con marco de madera oscura, reja negra tupida y balaustres
// blancos empotrados debajo, como en las dos alas del pabellón.
function ventanaPabellon(g, detalle, a, d, conBalaustres = true) {
  const { box, panel } = g, b = 2.42, h = 1.88, y = 2.58
  if (!detalle) {
    // Recerco hondo (remetido detrás del vidrio para evitar solapes) y vidrio oscuro.
    box(a, y, d - .09, b + .2, h + .16, .14, blancoSombra)
    panel(a, y, d + .025, b, h, 0x22272c, 'cristal')
    box(a, y - h / 2 - .06, d + .07, b + .28, .11, .2, blanco)
    if (conBalaustres) {
      // Nicho oscuro para los balaustres blancos y pilar central.
      panel(a, 1.24, d + .018, 1.72, .48, 0x4b4a45)
      box(a, 1.24, d + .055, .18, .5, .1, blanco)
      box(a, .98, d + .06, 1.84, .08, .14, blanco)
    }
    return
  }
  // Bastidor y cuadrícula de madera oscura (4 columnas × 5 filas).
  for (const s of lados) {
    box(a + s * (b / 2 - .04), y, d + .055, .08, h, .05, maderaOsc)
    box(a, y + s * (h / 2 - .04), d + .055, b, .08, .05, maderaOsc)
  }
  for (let i = 1; i < 4; i++) box(a - b / 2 + b * i / 4, y, d + .055, .055, h, .045, maderaOsc)
  for (let j = 1; j < 5; j++) box(a, y - h / 2 + h * j / 5, d + .055, b, .045, .045, maderaOsc)
  // Reja negra exterior de barrotes finos y traviesas.
  const nv = 12, nh = 9
  for (let i = 1; i < nv; i++) panel(a - b / 2 + b * i / nv, y, d + .1, .022, h, rejaNegra)
  for (let j = 1; j < nh; j++) panel(a, y - h / 2 + h * j / nh, d + .1, b, .022, rejaNegra)
  // Balaustres blancos torneados en dos grupos de cuatro bajo el alféizar.
  if (conBalaustres) {
    for (const s of lados) {
      for (let k = 0; k < 4; k++) {
        const bx = a + s * (.2 + k * .185)
        box(bx, 1.24, d + .06, .065, .44, .065, blanco)
        box(bx, 1.19, d + .065, .108, .17, .09, blanco)
        box(bx, 1.38, d + .065, .085, .06, .08, blancoSombra)
      }
    }
  }
}

// Letrero en relieve: sombra proyectada detrás y letra gris grafito adelantada.
function rotuloRelieve(g, texto, a, y, d, ancho, alto) {
  g.label(texto, a + .03, y - .03, d + .022, ancho, alto, 0x9b978c)
  g.label(texto, a, y, d + .055, ancho, alto, 0x35373b)
}

// Puerta central doble de madera oscura con vidrios laterales y montante.
function portadaCentral(g, detalle, eje, d, zoc) {
  const { box, panel } = g, Wp = 3.24, y0 = zoc + .28, y1 = 3.52, ym = 3.04
  if (!detalle) {
    box(eje, (y0 + y1) / 2, d - .09, Wp + .2, y1 - y0 + .14, .14, blancoSombra)
    // Puerta doble de madera oscura al centro y paños acristalados a los lados.
    panel(eje, (y0 + ym) / 2, d + .025, 1.46, ym - y0, maderaOsc, 'madera')
    for (const s of lados) {
      panel(eje + s * 1.18, (y0 + 1.88) / 2, d + .025, .86, 1.88 - y0, maderaOsc, 'madera')
      panel(eje + s * 1.18, (1.88 + ym) / 2, d + .025, .86, ym - 1.88, 0x22272c, 'cristal')
    }
    panel(eje, (ym + y1) / 2, d + .025, Wp, y1 - ym, 0x22272c, 'cristal')
    return
  }
  // Marcos, montantes, cuarterones y vidrieras de las hojas dobles.
  for (const x of [-Wp / 2, -.73, 0, .73, Wp / 2]) box(eje + x, (y0 + y1) / 2, d + .055, .08, y1 - y0, .05, maderaOsc)
  for (const y of [y0, 1.88, ym, y1]) box(eje, y, d + .055, Wp + .08, .08, .05, maderaOsc)
  // Cuarterones bajos y cristales altos en las dos hojas de la puerta.
  for (const s of lados) {
    const hx = eje + s * .365
    box(hx, 1.5, d + .055, .5, .56, .03, maderaClara)
    panel(hx, 2.45, d + .05, .5, .96, 0x262d32, 'cristal')
    for (const dy of [2.18, 2.45, 2.72]) box(hx, dy, d + .065, .52, .035, .03, maderaOsc)
    box(hx, 2.45, d + .065, .035, .96, .03, maderaOsc)
    // Tiradores dorados/metálicos.
    box(eje + s * .09, 2.02, d + .085, .03, .14, .035, 0xc9b47a)
    // Retícula de vidrios laterales (3 columnas × 3 filas).
    for (const dx of [-.28, .28]) box(eje + s * 1.18 + dx, (1.88 + ym) / 2, d + .055, .04, ym - 1.88, .04, maderaOsc)
    for (const dy of [2.26, 2.64]) box(eje + s * 1.18, dy, d + .055, .86, .04, .04, maderaOsc)
  }
  // Montante corrido con 8 divisiones.
  for (let i = 1; i < 8; i++) box(eje - Wp / 2 + Wp * i / 8, (ym + y1) / 2, d + .055, .045, y1 - ym, .045, maderaOsc)
}

// Pabellón histórico: cuerpo central, dos alas delanteras simétricas, alas
// extremas remetidas (sur y norte) y dos alas posteriores hacia el coliseo,
// todo ortogonal según la planta real del satélite y las fotos del usuario.
function cuerpoPabellon(g, detalle, eje) {
  const { box, quad, panel, round } = g
  const zoc = .88, H = 4.65, cumbre = 6.72
  const dC = -19.8, dB = -29.8, dF = -15.2, dR = -34.2
  const alaIzq = [eje - 9.1, eje - 4.0], alaDer = [eje + 4.0, eje + 9.1]
  const cIzq = eje - 6.55, cDer = eje + 6.55

  if (!detalle) {
    // Cuerpo central y dos alas delanteras simétricas (ANGLO y SCHOOL).
    volumen(g, eje - 4.1, eje + 4.1, dC, dB, 0, H, blanco)
    volumen(g, eje - 4.14, eje + 4.14, dC + .04, dB - .04, 0, zoc, zocaloGris)
    for (const [a0, a1] of [alaIzq, alaDer]) {
      volumen(g, a0, a1, dF, dB, 0, H, blanco)
      volumen(g, a0 - .04, a1 + .04, dF + .04, dB - .04, 0, zoc, zocaloGris)
      // Molduras horizontales del entablamento y friso.
      box((a0 + a1) / 2, zoc + .04, (dF + dB) / 2, a1 - a0 + .14, .08, dF - dB + .14, blanco)
      box((a0 + a1) / 2, 3.82, dF + .05, a1 - a0 + .16, .09, .14, blancoSombra)
      box((a0 + a1) / 2, 4.48, dF + .08, a1 - a0 + .22, .12, .2, blanco)
      // Molduras en los retornos hacia el cuerpo central.
      for (const s of lados) {
        const ax = s < 0 ? a0 : a1
        box(ax + s * .05, 3.82, (dF + dC) / 2, .12, .09, dF - dC, blancoSombra)
        box(ax + s * .07, 4.48, (dF + dC) / 2, .16, .12, dF - dC, blanco)
      }
      // Dos pilastras clásicas en las esquinas frontales de cada ala.
      pilastra(g, false, a0 + .22, dF - .12, zoc, H)
      pilastra(g, false, a1 - .22, dF - .12, zoc, H)
    }
    // Molduras horizontales del cuerpo central.
    box(eje, zoc + .04, dC + .05, 8.2, .08, .12, blanco)
    box(eje, 3.82, dC + .05, 8.2, .09, .14, blancoSombra)
    box(eje, 4.48, dC + .08, 8.2, .12, .2, blanco)

    // Alas extremas remetidas (sur con 3 ventanas, norte con ventana alta).
    const sur0 = eje - 12.6, sur1 = alaIzq[0] + .15
    const nor0 = alaDer[1] - .15, nor1 = eje + 12.6
    for (const [a0, a1] of [[sur0, sur1], [nor0, nor1]]) {
      volumen(g, a0, a1, dC + .3, dB + .4, 0, H - .12, blanco)
      volumen(g, a0 - .04, a1 + .04, dC + .34, dB + .36, 0, zoc, zocaloGris)
      box((a0 + a1) / 2, H - .22, dC + .35, a1 - a0 + .14, .12, .18, blanco)
    }
    // Alas posteriores simétricas (visibles desde vista aérea y el oeste).
    for (const [a0, a1] of [alaIzq, alaDer]) {
      volumen(g, a0, a1, dB, dR, 0, H, blanco)
      volumen(g, a0 - .04, a1 + .04, dB + .04, dR - .04, 0, zoc, zocaloGris)
    }

    // Cubiertas a cuatro aguas de teja rosada sobre el cuerpo central y todas las alas.
    techoTejaRosada(g, false, sur0, nor1, dC, dB, H, cumbre - H, .55)
    for (const [a0, a1] of [alaIzq, alaDer]) {
      techoTejaRosada(g, false, a0, a1, dF, dC - .4, H, 1.85, .52)
      techoTejaRosada(g, false, a0, a1, dB + .4, dR, H, 1.85, .52)
    }
    // Descanso alto, pretiles de terraza y escalinata central de 8 peldaños.
    const yLand = zoc + .28 // 1.16 m
    volumen(g, eje - 2.35, eje + 2.35, dC + 1.8, dC, 0, yLand, zocaloGris)
    // Piso claro del descanso.
    suelo(g, eje - 2.3, eje + 2.3, dC + 1.76, dC + .02, yLand + .01, piedraLosa)
    // Pretiles laterales del descanso.
    for (const s of lados) {
      volumen(g, eje + s * 1.48, eje + s * 2.35, dC + 1.82, dC + 1.58, yLand, 2.02, blanco)
      box(eje + s * 1.92, 2.05, dC + 1.7, .96, .08, .32, blancoSombra)
    }
    // 8 peldaños anchos de hormigón/piedra desde d = -15.32 hasta d = -18.0.
    const nEsc = 8, dEsc0 = dC + 4.48, dEsc1 = dC + 1.8, paso = (dEsc0 - dEsc1) / nEsc
    for (let k = 0; k < nEsc; k++) {
      const yTop = .16 + (yLand - .16) * (k + 1) / nEsc
      const dk = dEsc0 - k * paso
      volumen(g, eje - 1.38, eje + 1.38, dk, dEsc1, .14, yTop, k % 2 ? piedraLosa : 0xc2bbb0)
      box(eje, yTop - .02, dk + .01, 2.76, .04, .04, 0x9b958b)
    }
    // Pretiles blancos inclinados flanqueando la escalinata y pilares de remate.
    for (const s of lados) {
      const px = eje + s * 1.54, wP = .34
      // Cara inclinada del pretil (sube de y=1.08 en la base a y=2.06 arriba).
      const yA = 1.08, yB = 2.06
      for (const side of lados) {
        const xx = px + side * wP / 2
        quad([xx, .14, side > 0 ? dEsc0 : dEsc1], [xx, .14, side > 0 ? dEsc1 : dEsc0],
          [xx, side > 0 ? yB : yA, side > 0 ? dEsc1 : dEsc0],
          [xx, side > 0 ? yA : yB, side > 0 ? dEsc0 : dEsc1], blanco)
      }
      quad([px - wP / 2, yA, dEsc0], [px + wP / 2, yA, dEsc0],
        [px + wP / 2, yB, dEsc1], [px - wP / 2, yB, dEsc1], blancoSombra)
      // Pilar superior con capitel y asta blanca de bandera.
      volumen(g, px - .24, px + .24, dEsc1 + .24, dEsc1 - .24, .14, 2.16, blanco)
      box(px, 2.2, dEsc1, .6, .1, .6, blancoSombra)
      round(px, 2.24, 4.55, dEsc1, .026, 0xefede6, .018, 6)
      // Pilar inferior con capitel.
      volumen(g, px - .22, px + .22, dEsc0 + .22, dEsc0 - .22, .14, 1.18, blanco)
      box(px, 1.22, dEsc0, .54, .09, .54, blancoSombra)
    }
    // Ventanas del ala extrema sur (3 ventanas en fila, foto 12) y norte.
    for (let k = 0; k < 3; k++) {
      const wx = sur0 + .68 + k * 1.12
      panel(wx, 2.48, dC + .32, .84, 1.48, 0x262b30, 'cristal')
    }
    panel((nor0 + nor1) / 2, 2.55, dC + .32, 1.18, 1.85, 0x262b30, 'cristal')
  } else {
    // Detalle cercano: tejas, ménsulas, pilastras, rótulos en relieve y retornos.
    techoTejaRosada(g, true, eje - 12.6, eje + 12.6, dC, dB, H, cumbre - H, .55)
    for (const [a0, a1] of [alaIzq, alaDer]) {
      techoTejaRosada(g, true, a0, a1, dF, dC - .4, H, 1.85, .52)
      techoTejaRosada(g, true, a0, a1, dB + .4, dR, H, 1.85, .52)
      pilastra(g, true, a0 + .22, dF - .12, zoc, H)
      pilastra(g, true, a1 - .22, dF - .12, zoc, H)
      mensulasFrontales(g, a0, a1, 4.38, dF, .34)
      // Medallones pequeños sobre el capitel de las pilastras interiores.
      for (const px of [a0 + .22, a1 - .22]) box(px, 4.18, dF + .08, .12, .12, .08, blancoSombra)
    }
    mensulasFrontales(g, eje - 4.0, eje + 4.0, 4.38, dC, .34)
    mensulasLaterales(g, alaIzq[1], dF, dC, 4.38, 1, .34)
    mensulasLaterales(g, alaDer[0], dF, dC, 4.38, -1, .34)
    // Rótulos en relieve ANGLO · AMERICAN · SCHOOL.
    rotuloRelieve(g, 'ANGLO', cIzq, 4.16, dF, 2.45, .38)
    rotuloRelieve(g, 'AMERICAN', eje, 4.16, dC, 3.1, .35)
    rotuloRelieve(g, 'SCHOOL', cDer, 4.16, dF, 2.65, .38)
    // Retornos interiores de las alas: ventanita y cartelito verde oscuro a la izquierda.
    const retIzq = g.plano(alaIzq[1], dF, alaIzq[1], dC)
    ventana(retIzq, true, 2.2, 2.55, .95, 1.65, maderaOsc, 'cristal', .03, 2)
    box(alaIzq[1] + .18, 3.38, dF - 1.4, .34, .32, .88, 0x2e4a3d)
    const retDer = g.plano(alaDer[0], dC, alaDer[0], dF)
    ventana(retDer, true, 2.2, 2.55, .95, 1.65, maderaOsc, 'cristal', .03, 2)
    // Marcos y rejas de las alas extremas sur y norte.
    const sur0 = eje - 12.6, nor0 = alaDer[1] - .15, nor1 = eje + 12.6
    for (let k = 0; k < 3; k++) {
      const wx = sur0 + .68 + k * 1.12
      ventana(g, true, wx, 2.48, .84, 1.48, maderaOsc, 'cristal', dC + .33, 2)
    }
    ventana(g, true, (nor0 + nor1) / 2, 2.55, 1.18, 1.85, maderaOsc, 'cristal', dC + .33, 2)
  }

  // Ventanas principales de las dos alas con reja negra y balaustres blancos.
  ventanaPabellon(g, detalle, cIzq, dF, true)
  ventanaPabellon(g, detalle, cDer, dF, true)
  // Portada central y ventanas altas flanqueándola.
  portadaCentral(g, detalle, eje, dC, zoc)
  for (const s of lados) {
    const wx = eje + s * 2.75
    ventana(g, detalle, wx, 2.52, 1.04, 1.82, maderaOsc, 'cristal', dC + .03, 2)
    if (detalle) {
      for (let i = 1; i < 6; i++) panel(wx - .52 + 1.04 * i / 6, 2.52, dC + .095, .02, 1.82, rejaNegra)
      for (let j = 1; j < 8; j++) panel(wx, 1.61 + 1.82 * j / 8, dC + .095, 1.04, .02, rejaNegra)
    }
  }
}

// Grupo de cactus columnares andinos (Trichocereus) sobre un montículo de
// tierra, con cúpula roma y sutiles costillas verticales.
function cactusColumnares(g, detalle, x, d, columnas) {
  const { round, box } = g
  if (!detalle) {
    round(x, .16, .31, d, .54, tierra, .36, 7)
    for (const [dx, dz, h, r, c] of columnas) {
      const yTop = .24 + h
      round(x + dx, .24, yTop - .06, d + dz, r, c, r * .94, 8)
      round(x + dx, yTop - .06, yTop - .015, d + dz, r * .94, 0x4b6b3b, r * .7, 8)
      round(x + dx, yTop - .015, yTop + .018, d + dz, r * .7, 0x567743, r * .25, 8)
    }
    return
  }
  // Costillas finas de espinas sólo de cerca, en tono verde oliva suave.
  for (const [dx, dz, h, r] of columnas) {
    if (h < .75) continue
    for (let k = 0; k < 5; k++) {
      const ang = k * Math.PI * 2 / 5 + .25
      box(x + dx + Math.cos(ang) * r * .93, .24 + h * .48, d + dz + Math.sin(ang) * r * .93, .01, h * .84, .01, 0x6c8256)
    }
  }
}

// Arbusto frondoso de ramaje ligero y orgánico con hojas en abanico (sin
// conos ni bloques poliédricos).
function arbusto(g, x, d, h, r, tono = 0x355829) {
  const { round, line, quad } = g
  const paleta = [tono, 0x456e34, 0x2f4f24, 0x527c3b, 0x3c612d]
  // Tallos ramificados desde la base.
  for (let k = 0; k < 4; k++) {
    const t = k * 1.65 + .3
    line(x, .18, x + Math.cos(t) * r * .45, .18 + h * (.5 + .15 * (k % 2)), d + Math.sin(t) * r * .45, .06, 0x564433)
  }
  // Núcleos internos discretos y nube ligera de hojas sueltas.
  for (let j = 0; j < 5; j++) {
    const ang = j * 2.4 + .5, rad = j ? r * .42 : 0
    const cx = x + Math.cos(ang) * rad, cy = .18 + h * (.42 + .14 * (j % 3)), cz = d + Math.sin(ang) * rad
    const cr = r * (.34 + .06 * (j % 2))
    round(cx, cy - cr * .6, cy + cr * .5, cz, cr * .45, 0x2c4a22, cr * .5, 6)
    for (let q = 0; q < 14; q++) {
      const w = q * 2.399 + j * 1.1, v = (q / 13) * 1.7 - .8, c = Math.sqrt(Math.max(.05, 1 - v * v))
      const R = cr * (.85 + .65 * ((q * 7 + j) % 5) / 4), l = .16 + .09 * (q % 3), a = .07 + .04 * (q % 2)
      const gx = Math.cos(w), gd = Math.sin(w), O = [cx + gx * R * c, cy + cr * v * 1.1, cz + gd * R * c]
      const P = (e, m) => [O[0] - gd * e - gx * v * m, O[1] + c * m, O[2] + gx * e - gd * v * m]
      quad(P(0, l), P(-a, 0), P(0, -l * .7), P(a, 0), paleta[(q + j) % paleta.length])
    }
  }
}

// Árbol caducifolio podado de ramas finas y copa rala (como en la foto 12).
function arbolPodado(g, x, d, h, copa) {
  const { round, line, quad } = g, corteza = 0x5d4b3b
  round(x, .16, h * .34, d, .21, corteza, .16, 7)
  const paleta = [0x6e8546, 0x7e9350, 0x59703a, 0x899a58]
  for (let k = 0; k < 8; k++) {
    const t = k * 2.399 + .3, abre = copa * (.38 + .26 * ((k * 3) % 4) / 3), sube = h * (.68 + .26 * (k % 3) / 2)
    const p = (u) => [x + Math.cos(t) * abre * u ** 1.35, h * .32 + (sube - h * .32) * u, d + Math.sin(t) * abre * u ** 1.35]
    let a = p(0)
    for (let i = 1; i <= 4; i++) {
      const b = p(i / 4)
      line(a[0], a[1], b[0], b[1], (a[2] + b[2]) / 2, .13 - .025 * i, corteza)
      a = b
    }
    // Ramillas finas con racimos sueltos de follaje ligero (sin cilindros romos).
    for (let j = 0; j < 2; j++) {
      const [X, Y, D] = p(.72 + .24 * j), rr = copa * (.24 + .06 * j)
      round(X, Y - rr * .38, Y, D, rr * .06, 0x526835, rr * .36, 6)
      round(X, Y, Y + rr * .38, D, rr * .36, 0x627a41, rr * .06, 6)
      for (let q = 0; q < 20; q++) {
        const w = q * 2.399 + k * 1.3 + j, v = (q / 19) * 1.7 - .8, c = Math.sqrt(Math.max(.05, 1 - v * v))
        const R = rr * (.7 + .65 * ((q * 5 + k) % 4) / 3), l = .2 + .1 * (q % 3), s = .08 + .03 * (q % 2)
        const gx = Math.cos(w), gd = Math.sin(w), O = [X + gx * R * c, Y + rr * v * .9, D + gd * R * c]
        const P = (e, m) => [O[0] - gd * e - gx * v * m, O[1] + c * m, O[2] + gx * e - gd * v * m]
        quad(P(0, l), P(-s, 0), P(0, -l * .75), P(s, 0), paleta[(q + k) % 4])
      }
    }
  }
}

// Valla de estacas blancas con travesaños horizontales y pilares de esquina.
function estacas(g, detalle, a0, d0, a1, d1) {
  const { box, quad } = g, dx = a1 - a0, dz = d1 - d0, L = Math.hypot(dx, dz)
  const h = .92
  if (!detalle) {
    // Travesaños horizontales y postes cada 2,2 m visibles a media distancia.
    const nx = -dz / L * .025, nz = dx / L * .025
    for (const y of [.38, .72]) {
      quad([a0 - nx, y, d0 - nz], [a1 - nx, y, d1 - nz], [a1 - nx, y + .065, d1 - nz], [a0 - nx, y + .065, d0 - nz], blanco)
      quad([a1 + nx, y, d1 + nz], [a0 + nx, y, d0 + nz], [a0 + nx, y + .065, d0 + nz], [a1 + nx, y + .065, d1 + nz], blancoSombra)
    }
    const np = Math.max(1, Math.round(L / 2.2))
    for (let i = 0; i <= np; i++) {
      const u = i / np
      box(a0 + dx * u, .16 + (h + .08) / 2, d0 + dz * u, .11, h + .08, .11, blanco)
    }
    return
  }
  // Estacas blancas apuntadas cada 0,21 m en el nivel de detalle cercano.
  const n = Math.max(2, Math.round(L / .21))
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = a0 + dx * u, z = d0 + dz * u
    box(x, .16 + h * .46, z, .085, h * .88, .045, blanco)
    box(x, .16 + h * .95, z, .052, .11, .045, blanco)
  }
}

// Verja de hierro de Baptista con puerta peatonal abierta hacia el interior.
function verjaAbierta(g, detalle, a0, a1, d, g0, g1) {
  const { box, railing } = g, murete = .58, alto = 1.66, paso = 2.65
  const tramo = (s0, s1) => {
    const L = s1 - s0, n = Math.max(1, Math.round(L / paso))
    if (!detalle) {
      box((s0 + s1) / 2, murete / 2, d, L, murete, .26, 0xaba599)
      for (let i = 0; i <= n; i++) box(s0 + L * i / n, (murete + alto + .18) / 2, d, .36, murete + alto + .18, .36, 0xbab4a8)
      return
    }
    for (let i = 0; i < n; i++) {
      const x0 = s0 + L * i / n + .18, x1 = s0 + L * (i + 1) / n - .18
      railing((x0 + x1) / 2, murete, d, x1 - x0, alto - .08, 0xf2f1eb)
    }
    for (let i = 0; i <= n; i++) box(s0 + L * i / n, murete + alto + .21, d, .44, .09, .44, 0xd4cfc4)
  }
  tramo(a0, g0)
  tramo(g1, a1)
  // Hojas de la reja abiertas 90° hacia dentro para invitar a entrar al jardín.
  if (!detalle) {
    box((g0 + g1) / 2, .14, d - .15, g1 - g0, .06, .7, piedraLosa)
    for (const gx of [g0, g1]) box(gx, (murete + alto + .26) / 2, d, .42, murete + alto + .26, .42, 0xc4beb2)
  } else {
    for (const gx of [g0, g1]) {
      box(gx, murete + alto + .3, d, .5, .1, .5, 0xd9d4c9)
      const hoja = g.plano(gx + (gx === g0 ? .18 : -.18), d - .1, gx + (gx === g0 ? .18 : -.18), d - 1.28)
      hoja.railing(.59, .18, 0, 1.15, murete + alto - .22, 0xf2f1eb)
    }
  }
}

// Jardín completo del pabellón histórico sobre Baptista, esquina con Sucre.
// a=0 en la esquina de Sucre, a=W hacia Bolívar, d<0 hacia el cerro.
function angloPabellon(g, detalle) {
  const { W, box, panel, quad } = g, eje = 13.4, g0 = W - 4.1, g1 = W - 1.4
  verjaAbierta(g, detalle, 0, W, -.18, g0, g1)

  if (!detalle) {
    // Prados de césped verde vivo en paños que se adaptan al terreno.
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
      const x0 = .3 + (W - .6) * i / 6, x1 = .3 + (W - .6) * (i + 1) / 6
      const z0 = -.35 - 3.8 * j, z1 = -.35 - 3.8 * (j + 1)
      suelo(g, x0, x1, z0, z1, .18, [cespedA, cespedB, cespedC][(i + j) % 3])
    }
    // Sendero de losas desde el portón abierto hasta el eje central y recto a la escalinata.
    suelo(g, g0 - .1, g1 + .1, -.25, -3.5, .215, piedraLosa)
    suelo(g, eje - 1.4, g1 + .1, -1.2, -3.5, .215, piedraLosa)
    suelo(g, eje - 1.4, eje + 1.4, -3.5, -15.35, .215, piedraLosa)
    // Patio trasero pavimentado junto a la esquina norte (donde forman los alumnos).
    suelo(g, eje + 9.2, W - .2, -11.5, -26, .21, 0xc8c2b6)
    // Bordillos oscuros a ambos lados del sendero central de losas.
    for (const s of lados) box(eje + s * 1.45, .21, -9.4, .14, .09, 11.9, 0x6f6c64)

    // Edificio anexo blanco del costado sur (junto a Sucre, foto 12 y Street View).
    volumen(g, .2, 2.8, -4.4, -16.8, 0, 2.95, blanco)
    volumen(g, .16, 2.85, -4.35, -16.85, 0, .78, zocaloGris)
    box(1.5, 2.92, -10.6, 2.8, .12, 12.6, blancoSombra)
    // Alero inclinado rosado hacia el jardín y faldón sobre la cubierta.
    quad([2.8, 2.95, -4.2], [2.8, 2.95, -16.9], [3.62, 2.42, -16.9], [3.62, 2.42, -4.2], tejaRosada)
    quad([.15, 3.05, -4.3], [2.85, 2.95, -4.3], [2.85, 2.95, -16.9], [.15, 3.05, -16.9], 0xc98c82)
    // Vitrinas de avisos y ventanas bajo el alero del anexo sur.
    for (const dz of [-6.4, -9.2, -12.0, -14.6]) {
      box(2.83, 1.72, dz, .06, 1.05, 1.48, maderaOsc)
      box(2.86, 1.72, dz, .03, .92, 1.34, 0xd9d2c4)
    }

    // Muro blanco del patio norte (oculta la medianera del vecino) y anexo blanco
    // de dos plantas al fondo norte (visible a la derecha en foto 12 y satélite).
    volumen(g, W - .35, W + .05, -6.5, -24.5, 0, 2.75, blanco)
    box(W - .15, 2.8, -15.5, .48, .1, 18.2, blancoSombra)
    volumen(g, W - 2.0, W + 4.4, -22.2, -31.8, 0, 6.2, blanco)
    box(W + 1.2, 6.28, -27.0, 6.6, .18, 9.8, blancoSombra)
    box(W + 1.2, 3.25, -22.16, 6.4, .14, .12, blancoSombra)
    // Tanques de agua sobre la azotea del anexo norte.
    for (const dx of [W - .4, W + 1.6]) {
      g.round(dx, 6.35, 7.45, -25.0, .55, 0x3a3e42, .52, 8)
    }

    // Árboles grandes: ciprés/conífera alto en la esquina interior entre
    // «AMERICAN» y «SCHOOL» (como en foto 11, dejando ambos letreros legibles).
    cipresViejo(g, eje + 3.2, -12.6, 15.6, 3.6, .42, 7)
    cipresViejo(g, eje + 8.6, -5.8, 16.4, 4.4, .68, 8)
    arbolPodado(g, 6.0, -8.5, 9.2, 3.0)
    cipresViejo(g, 1.8, -15.8, 11.2, 2.4, .32, 5)

    // Arbustos naturales flanqueando la escalinata y tras la valla derecha (foto 11).
    arbusto(g, eje - 3.1, -16.9, 2.45, 1.0, 0x365b2b)
    arbusto(g, eje + 3.0, -17.1, 2.5, .95, 0x3e6631)
    arbusto(g, eje + 3.6, -8.8, 1.55, 1.15, 0x315427)
    arbusto(g, eje + 3.3, -5.0, 1.05, .75, 0x3e6631)
    arbusto(g, eje - 3.5, -15.4, .9, .45, 0x467236)
  } else {
    // Juntas de las losas del sendero central.
    for (let z = -3.8; z > -15.2; z -= 1.15) box(eje, .225, z, 2.75, .01, .035, 0x989185)
    box(eje, .225, -9.4, .035, .01, 11.8, 0x989185)
    // Detalle de hojas de aviso dentro de las vitrinas del anexo sur.
    for (const dz of [-6.4, -9.2, -12.0, -14.6]) {
      for (const o of [-.35, 0, .35]) box(2.88, 1.76, dz + o, .02, .34, .24, 0xf2efe6)
    }
    // Detalle de pintura escolar suave en el muro blanco norte (foto 12).
    for (const [dz, dy, c] of [[-13.5, 1.5, 0xc84a3c], [-14.2, 1.7, 0x3f7bb0], [-14.9, 1.4, 0xd8a838], [-15.5, 1.6, 0x4c8a4a]]) {
      box(W - .37, dy, dz, .04, .32, .32, c)
    }
    // Ventanas con marco en la cara frontal del anexo blanco norte.
    for (const vx of [W - .6, W + 1.2, W + 3.0]) {
      ventana(g, true, vx, 4.7, 1.25, 1.3, maderaOsc, 'cristal', -22.14, 2)
      ventana(g, true, vx, 1.9, 1.25, 1.3, maderaOsc, 'cristal', -22.14, 2)
    }
  }

  // Valla de estacas blancas a ambos lados del sendero central y cerrando el prado derecho.
  estacas(g, detalle, eje - 1.62, -3.5, eje - 1.62, -15.1)
  estacas(g, detalle, eje + 1.62, -3.5, eje + 1.62, -15.1)
  estacas(g, detalle, eje + 1.62, -11.4, W - .5, -11.4)
  estacas(g, detalle, eje + 1.62, -3.5, g0 - .4, -3.5)

  // Hilera de cactus columnares en primer plano del jardín izquierdo y junto al anexo.
  const c1 = 0x3b5831, c2 = 0x47673a, c3 = 0x314b29
  const gruposCactus = [
    [4.4, -1.7, [[0, 0, 1.15, .072, c1], [.2, .11, .92, .065, c2], [-.18, .09, .78, .065, c3], [.07, -.16, 1.02, .068, c2], [-.14, -.12, .62, .06, c1]]],
    [6.1, -1.9, [[0, 0, 1.48, .078, c2], [.22, -.07, 1.12, .07, c1], [-.2, .12, .98, .068, c3], [.09, .18, .78, .062, c2], [-.06, -.2, 1.26, .072, c1]]],
    [7.7, -1.7, [[0, 0, 1.35, .075, c1], [.18, .12, 1.08, .068, c3], [-.2, -.05, .88, .066, c2], [.06, -.18, 1.62, .08, c2], [-.13, .18, .66, .06, c1]]],
    [9.4, -2.0, [[0, 0, 1.78, .082, c2], [.22, .05, 1.32, .072, c1], [-.22, .1, 1.18, .07, c3], [.07, -.18, 1.0, .068, c2], [-.16, -.14, 1.42, .074, c1], [.32, -.1, .8, .064, c3]]],
    [10.8, -2.1, [[0, 0, 1.18, .072, c1], [.16, .1, .95, .066, c2], [-.16, -.09, .74, .062, c3], [.04, -.16, 1.04, .068, c1]]],
    // Grupo junto al anexo sur y ala izquierda (foto 12).
    [3.3, -15.6, [[0, 0, 1.45, .072, c1], [.18, .13, 1.05, .065, c2], [-.14, -.18, 1.18, .068, c3]]],
    [2.5, -18.2, [[0, 0, 1.18, .07, c2], [.22, .07, .92, .064, c1], [-.2, .09, .82, .062, c3]]],
  ]
  for (const [cx, cd, cols] of gruposCactus) cactusColumnares(g, detalle, cx, cd, cols)

  // Pabellón histórico principal.
  cuerpoPabellon(g, detalle, eje)
}

// Frente sobre Sucre al oeste de Baptista: tapia ocre con remate de teja
// roja (33 m) y verja blanca doblando la esquina hacia el jardín del pabellón.
// a=0 al oeste, a=W en la esquina de Baptista.
function angloSucreOeste(g, detalle) {
  const { W, box } = g, h = 2.68, corte = Math.max(12, W - 11.4)
  if (!detalle) {
    volumen(g, 0, corte, 0, -.32, 0, h, 0xeadbc0)
    dosAguas(g, 0, corte, .14, -.44, h, .26, teja, { paralela: true, vuelo: .06 })
    box(corte / 2, .22, .02, corte, .44, .05, 0x9c907e)
    // Pilastra blanca donde termina la tapia y nace la reja de la esquina.
    box(corte, (h + .45) / 2, -.16, .48, h + .45, .48, blanco)
    // Franja verde de borde tras la verja de la esquina.
    suelo(g, corte, W, -.3, -3.8, .18, cespedA)
  } else {
    // Canales de teja sobre la tapia de Sucre.
    for (let x = .25; x < corte - .1; x += .36) box(x, h + .08, .12, .12, .1, .08, teja)
  }
  verja(g, detalle, corte, W, -.18, { murete: .58, alto: 1.66, muro: 0xaba599, pilar: 0xbab4a8, barra: 0xf2f1eb, paso: 2.65 })
}

// Tramo oeste de Sucre junto al coliseo cubierto del Anglo Americano: muro
// perimetral del campus, portón de servicio y edificio de aulas de dos plantas
// con cubierta terracota, según imagen satelital. a=0 al oeste.
function angloColiseoSucre(g, detalle) {
  const { W, box, panel } = g, h = 2.75
  if (!detalle) {
    // Muro perimetral del campus con coronación de teja y machones.
    volumen(g, 0, W, 0, -.32, 0, h, 0xeadbc0)
    dosAguas(g, 0, W, .12, -.42, h, .24, teja, { paralela: true, vuelo: .05 })
    box(W / 2, .24, .02, W, .48, .05, 0x9b8f7d)
    for (let x = 0; x <= W; x += 6.4) box(x, h / 2, -.14, .42, h + .1, .42, 0xe2d4b8)
    // Portón metálico de acceso lateral al coliseo.
    panel(W - 5.2, 1.35, .025, 3.2, 2.55, 0x526470, 'metal')
    // Bloque de aulas de dos plantas en el sector oeste (tras la tapia).
    volumen(g, 2.0, 16.5, -2.5, -14.5, 0, 6.4, blanco)
    box(9.25, 6.48, -8.5, 14.9, .2, 12.4, blancoSombra)
    cuatroAguas(g, 2.0, 16.5, -2.5, -14.5, 6.55, 1.45, 0xb85e46, .5)
    // Patio y jardineras entre el bloque oeste y la cancha sintética.
    suelo(g, 0, W, -.32, -16, .16, 0xc7c0b3)
  } else {
    for (let x = 3.8; x < 15.2; x += 2.6) {
      ventana(g, true, x, 4.7, 1.75, 1.35, maderaOsc, 'cristal', -2.47, 3)
      ventana(g, true, x, 1.85, 1.75, 1.35, maderaOsc, 'cristal', -2.47, 3)
    }
    for (let k = 0; k < 5; k++) box(W - 6.6 + k * .7, 1.35, .04, .04, 2.5, .04, 0x394750)
  }
}

export const pabellonAngloEstilos = { angloPabellon, angloSucreOeste, angloColiseoSucre }
