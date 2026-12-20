// En el alzado de la Matriz que mira a la plaza Castro y Padilla la
// nave principal remata en arco ojival-parabólico retranqueado tras una
// explanada, 7 gradas rojizas y el atrio elevado. A cada lado hay un
// ingreso más bajo con vitral ojival tripartito.
// El campanario, el edificio anexo de tres plantas y la verja perimetral
// están en matriz.js.
const { PI, sin, cos, acos, sqrt } = Math
const cal = 0xf1f1ef,
  calSombra = 0xe3e3df,
  piedra = 0x7e7a72,
  piedraClara = 0x959086,
  ocre = 0xb89c5a,
  ocreClaro = 0xcbb172,
  gris = 0xbab4aa,
  rojo = 0xbc3731,
  rojoOscuro = 0x742722,
  madera = 0xb07232,
  maderaMarco = 0x7e4c21,
  jamba = 0x676359
const lados = [-1, 1]

// Arco ojival-parabólico formado por dos arcos circulares que concurren en punta.
function arcoOjival(cx, ySpring, halfW, rise, segs) {
  const shift = (rise * rise - halfW * halfW) / (2 * halfW)
  const R = halfW + shift
  const thMax = acos(shift / R)
  const pts = []
  for (let i = 0; i <= segs; i++) {
    const f = i / segs
    if (f <= 0.5) {
      const th = thMax * (f * 2)
      pts.push([cx + (R * cos(th) - shift), ySpring + R * sin(th)])
    } else {
      const th = thMax * ((1 - f) * 2)
      pts.push([cx - (R * cos(th) - shift), ySpring + R * sin(th)])
    }
  }
  return pts
}

function vitral(g, detalle, x, y, b, h, d = 0.08) {
  const { panel, quad, line } = g
  const punta = Math.min(0.68, b * 0.72),
    f = y + h - punta
  const azul = 0x2f3b5b,
    union = 0xd6d1c6
  if (!detalle) {
    panel(x, (y + f) * 0.5, d, b, f - y, azul)
    quad([x - b * 0.5, f, d], [x + b * 0.5, f, d], [x, f + punta, d], [x, f + punta, d], azul)
    for (const s of lados) {
      line(x + s * b * 0.5, y, x + s * b * 0.5, f, d + 0.018, 0.042, gris)
      line(x + s * b * 0.5, f, x, f + punta, d + 0.02, 0.038, gris)
    }
    return
  }
  const steps = Math.max(3, Math.floor((h - punta) / 0.48))
  const paleta = [0x334873, 0x2c5c6b, 0x733a44, 0x3b4d78, 0x8a6d38, 0x2d416a]
  const tope = (i, k) => [x + i * b * 0.5, y + ((f - y) * k) / steps, d + 0.016]
  for (let i = 0; i < steps; i++) {
    const y0 = y + ((f - y) * i) / steps,
      y1 = y + ((f - y) * (i + 1)) / steps
    for (const k of lados) {
      quad(
        tope(0, i),
        tope(0.51 * k, i + 0.5),
        tope(0, i + 1),
        tope(-0.51 * k, i + 0.5),
        paleta[(i + (k > 0 ? 1 : 0)) % paleta.length],
      )
      for (const s of lados) line(x + k * b * 0.5, y0, x + (k - s) * b * 0.25, y1, d + 0.032, 0.024, union)
      line(x, y0, x + k * b * 0.5, y1, d + 0.028, 0.022, union)
    }
    panel(x, y0, d + 0.034, b, 0.022, union)
  }
  line(x, f - 0.02, x, y + h, d + 0.03, 0.032, union)
}

// Ventana ojival tripartita en cada nave lateral (fotos 2, 3 y 4).
function vitralLateral(g, detalle, cx, yBase, wTotal, hTotal) {
  const { box, panel, quad, line } = g
  const half = wTotal * 0.5
  const hSide = hTotal * 0.52
  const segs = 12
  const archY = (dx) => {
    const u = Math.min(1, Math.abs(dx) / half)
    return yBase + hSide + (hTotal - hSide) * sqrt(Math.max(0, 1 - u * u * 0.92)) * (1 - 0.16 * u)
  }
  if (!detalle) {
    // Fondo de vitral ojival oscuro dividido por dos parteluces blancos
    for (let i = 0; i < segs; i++) {
      const x0 = cx - half + (wTotal * i) / segs
      const x1 = cx - half + (wTotal * (i + 1)) / segs
      quad([x0, yBase, 0.06], [x1, yBase, 0.06], [x1, archY(x1 - cx), 0.06], [x0, archY(x0 - cx), 0.06], 0x2a3652)
    }
    // Dos parteluces verticales blancos característicos de los vanos laterales
    for (const s of lados) {
      const mx = cx + s * (wTotal * 0.185)
      const mh = archY(mx - cx) - yBase
      box(mx, yBase + mh * 0.5, 0.1, 0.13, mh, 0.12, cal)
    }
    // Borde del arco apuntado
    for (let i = 0; i < segs; i++) {
      const x0 = cx - half + (wTotal * i) / segs
      const x1 = cx - half + (wTotal * (i + 1)) / segs
      line(x0, archY(x0 - cx), x1, archY(x1 - cx), 0.11, 0.055, gris)
    }
    return
  }
  // Retícula romboidal clara sobre los tres paños del vitral lateral
  const union = 0xd6d1c6
  const bands = [
    [cx - half + 0.06, cx - wTotal * 0.25],
    [cx - wTotal * 0.12, cx + wTotal * 0.12],
    [cx + wTotal * 0.25, cx + half - 0.06],
  ]
  for (const [xL, xR] of bands) {
    const mid = (xL + xR) * 0.5,
      bw = xR - xL
    const topH = Math.min(archY(xL - cx), archY(xR - cx)) - yBase
    const rows = Math.max(2, Math.floor(topH / 0.52))
    for (let i = 0; i < rows; i++) {
      const y0 = yBase + (topH * i) / rows
      const y1 = yBase + (topH * (i + 1)) / rows
      const ym = (y0 + y1) * 0.5
      quad([mid, y0, 0.078], [xR, ym, 0.078], [mid, y1, 0.078], [xL, ym, 0.078], i % 2 ? 0x354d6e : 0x2d4062)
      line(mid, y0, xR, ym, 0.09, 0.024, union)
      line(xR, ym, mid, y1, 0.09, 0.024, union)
      line(mid, y1, xL, ym, 0.09, 0.024, union)
      line(xL, ym, mid, y0, 0.09, 0.024, union)
      panel(mid, y0, 0.092, bw, 0.02, union)
    }
  }
}

function roseton({ ring, line }, x, y, r, d = 0.22) {
  ring(x, y, d, 0.001, 0.001, r, 0x2d3857, 24)
  ring(x, y, d + 0.018, r - 0.01, r - 0.01, 0.075, ocre, 24)
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6
    line(x, y, x + cos(a) * r, y + sin(a) * r, d + 0.028, 0.022, 0xe5dfd0)
    ring(x + r * 0.64 * cos(a + PI / 12), y + r * 0.64 * sin(a + PI / 12), d + 0.024, 0.045, 0.045, 0.022, ocreClaro, 8)
  }
  ring(x, y, d + 0.036, 0.078, 0.078, 0.048, ocreClaro, 12)
}

function puertaCatedral(g, detalle, x, b, yFloor, hDoor, dWall = 0) {
  const { box, panel, quad, line } = g
  const yMid = yFloor + hDoor * 0.5
  const dDoor = dWall - 0.28
  if (!detalle) {
    // Derrame profundo en piedra gris-oliva alrededor del portal (fotos 2, 3 y 4)
    for (const s of lados) {
      box(x + s * (b * 0.5 + 0.14), yMid, dWall - 0.14, 0.28, hDoor, 0.36, jamba)
    }
    box(x, yFloor + hDoor + 0.09, dWall - 0.14, b + 0.56, 0.18, 0.36, jamba)
    // Hoja base en madera miel-dorada
    panel(x, yMid, dDoor, b, hDoor, madera)
    // Marco perimetral y parteluz central
    for (const s of lados) box(x + s * (b * 0.5 - 0.05), yMid, dDoor + 0.03, 0.1, hDoor, 0.07, maderaMarco)
    box(x, yMid, dDoor + 0.035, 0.09, hDoor, 0.08, maderaMarco)
    box(x, yFloor + hDoor - 0.06, dDoor + 0.03, b, 0.12, 0.07, maderaMarco)
    box(x, yFloor + hDoor * 0.63, dDoor + 0.035, b, 0.11, 0.075, maderaMarco)
    return
  }
  // Cuarterones verticales inferiores y arcos ojivales tallados en la parte superior (fotos 2 y 4)
  const yTransom = yFloor + hDoor * 0.63
  for (const s of lados) {
    const leafX = x + s * b * 0.245
    const leafW = b * 0.39
    // Tableros verticales bajos
    for (const k of [-0.24, 0.24]) {
      panel(leafX + k * leafW, yFloor + hDoor * 0.31, dDoor + 0.025, leafW * 0.38, hDoor * 0.52, 0x9b6127)
      box(leafX + k * leafW, yFloor + hDoor * 0.31, dDoor + 0.035, leafW * 0.42, 0.045, 0.03, maderaMarco)
    }
    // Tiradores de bronce
    box(x + s * 0.095, yFloor + 1.48, dDoor + 0.065, 0.036, 0.36, 0.05, 0xd4a652)
    // Moldura de arco apuntado tallada en el tercio superior de cada hoja
    const yArchTop = yFloor + hDoor - 0.14
    const lx0 = leafX - leafW * 0.45,
      lx1 = leafX + leafW * 0.45
    const segs = 8
    for (let i = 0; i < segs; i++) {
      const f0 = i / segs,
        f1 = (i + 1) / segs
      const px0 = lx0 + (lx1 - lx0) * f0,
        px1 = lx0 + (lx1 - lx0) * f1
      const q0 = 1 - Math.abs(f0 * 2 - 1),
        q1 = 1 - Math.abs(f1 * 2 - 1)
      const py0 = yTransom + 0.08 + (yArchTop - yTransom - 0.08) * sqrt(q0)
      const py1 = yTransom + 0.08 + (yArchTop - yTransom - 0.08) * sqrt(q1)
      line(px0, py0, px1, py1, dDoor + 0.045, 0.055, maderaMarco)
    }
    quad(
      [lx0, yTransom + 0.06, dDoor + 0.022],
      [lx1, yTransom + 0.06, dDoor + 0.022],
      [leafX, yArchTop - 0.06, dDoor + 0.022],
      [leafX, yArchTop - 0.06, dDoor + 0.022],
      0x9a5f26,
    )
  }
}

export function vitralesMier(g, detalle) {
  const { W, p, box, quad, panel, line } = g
  const dRet = p.retiro || 10.3
  const x = W * 0.504
  const a = 5.95 // Semiancho de la nave central (11.9 m total, ~54% del ancho)
  const yGround = 0.148
  const yAtrio = 1.195
  const wingH = 10.75
  const ySpring = 14.35
  const cima = 8.2
  const dNave = 0.22 // Resalte sutil del cuerpo central respecto de las naves laterales
  const naveDepth = 36.5

  if (!detalle) {
    // 1) Explanada inferior de loseta clara a nivel de acera (d = dRet .. dRet - 2.5)
    // Termina al ras de la línea municipal (d = dRet) sin solapar la acera.
    const dStepStart = dRet - 2.5
    const nSteps = 7
    const tread = 0.386
    const stepH = (yAtrio - yGround) / nSteps
    const dStepEnd = dStepStart - nSteps * tread

    // Losa base de la explanada (cierra el escalón de 3 cm con la acera para evitar sombras sueltas)
    box(W * 0.5, 0.115, dStepStart + 1.25, W + 0.36, 0.06, 2.5, 0xcfc2b0)
    // Pavimento de explanada con damero sutil crema/piedra (foto 4)
    const cols = 14,
      rows = 4
    const tileW = (W + 0.36) / cols,
      tileD = 2.5 / rows
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const tx0 = -0.2 + i * tileW,
          tx1 = tx0 + tileW
        const td0 = dStepStart + j * tileD,
          td1 = td0 + tileD
        const tc = (i + j) % 2 === 0 ? 0xd8cec0 : 0xcfc2b0
        quad([tx0, yGround, td0], [tx1, yGround, td0], [tx1, yGround, td1], [tx0, yGround, td1], tc)
      }
    }

    // 2) Escalinata de 7 peldaños rojizos con cantos claros (fotos 2, 3 y 4)
    for (let j = 0; j < nSteps; j++) {
      const yTop = yGround + (j + 1) * stepH
      const dFront = dStepStart - j * tread
      const dBack = dFront - tread - 0.04
      const wStep = W + 0.1 + (nSteps - 1 - j) * 0.28
      const xStep = W * 0.5 + ((nSteps - 1 - j) * 0.28) * 0.5
      // Cuerpo del peldaño (rojo ladrillo / terracota)
      box(xStep, yGround + ((j + 1) * stepH) * 0.5, (dFront + dBack) * 0.5, wStep, (j + 1) * stepH, tread + 0.04, j % 2 ? 0xa3453a : 0x9b3f35)
      // Contrahuella y canto claro horizontal muy marcado en las fotos
      box(xStep, yTop - 0.018, dFront - 0.015, wStep + 0.01, 0.036, 0.045, 0xe7ded1)
      // Canto claro de retorno en el costado derecho de cada grada (foto 2)
      box(xStep + wStep * 0.5 - 0.015, yTop - 0.018, (dFront + dBack) * 0.5, 0.038, 0.036, tread + 0.04, 0xe7ded1)
    }

    // 3) Plataforma superior del atrio elevado (d = dStepEnd .. 0, ~5.1 m de profundidad)
    box(W * 0.5, (yGround + yAtrio) * 0.5, dStepEnd * 0.5, W + 0.14, yAtrio - yGround, dStepEnd + 0.15, 0xc3b9aa)
    quad([-0.08, yAtrio + 0.004, 0.08], [W + 0.08, yAtrio + 0.004, 0.08], [W + 0.08, yAtrio + 0.004, dStepEnd], [-0.08, yAtrio + 0.004, dStepEnd], 0xcdc4b6)

    // 4) Cerramiento metálico derecho hacia el pasaje contiguo (reja negra de foto 2, sin muro ciego)
    // Baranda/reja oscura sobre el borde derecho del atrio y portón de reja al fondo junto a la nave derecha.
    const reja = 0x262b2c
    for (const yBar of [1.26, 2.35, 3.35]) {
      box(W + 0.05, yBar, dStepEnd * 0.5, 0.045, 0.045, dStepEnd, reja)
      box(W + 1.04, yBar, 0.12, 2.02, 0.045, 0.05, reja)
    }
    for (let k = 0; k <= 24; k++) {
      const dz = (dStepEnd * k) / 24
      box(W + 0.05, 2.32, dz, 0.03, 2.24, 0.03, reja)
    }
    for (let k = 0; k <= 12; k++) {
      box(W + 0.05 + (1.98 * k) / 12, 2.32, 0.12, 0.03, 2.24, 0.03, reja)
    }
    // Pavimento del pasaje lateral derecho entre la reja y el muro vecino
    quad([W + 0.04, yGround, -0.05], [W + 2.06, yGround, -0.05], [W + 2.06, yGround, dRet], [W + 0.04, yGround, dRet], 0xcbc1b3)

    // 5) Volumen principal de la Catedral: naves laterales + cuerpo central + nave abovedada
    // Parte superior por encima de la marquesina (y = 5.15 .. techo)
    const yCan = 5.15
    box(W * 0.5, (yCan + wingH) * 0.5, -5.8, W, wingH - yCan, 11.6, cal)
    box(W * 0.5, wingH + 0.08, -5.8, W + 0.18, 0.18, 11.8, calSombra)
    // Fondo de planta baja retranqueado detrás de los 4 portales para lograr derrames reales
    box(W * 0.5, yCan * 0.5, -6.15, W, yCan, 11.6, cal)

    // Cuerpo central proyectado levemente hacia adelante (dNave = 0.22)
    box(x, (yCan + ySpring) * 0.5, dNave - naveDepth * 0.5, a * 2, ySpring - yCan, naveDepth, cal)
    box(x, yCan * 0.5, dNave - 0.35 - naveDepth * 0.5, a * 2, yCan, naveDepth, cal)

    // Paños frontales de planta baja + zócalo de piedra gris entre los 4 portales
    const tL = x - (a + (W * 0.5 - a) * 0.52)
    const tR = x + (a + (W * 0.5 - a) * 0.52)
    const zH = 0.96,
      zY = yAtrio + zH * 0.5
    const wallSpan = (x0, x1, dFront) => {
      const w = x1 - x0
      if (w <= 0.05) return
      const xm = (x0 + x1) * 0.5
      box(xm, yCan * 0.5, dFront - 0.2, w, yCan, 0.4, cal)
      box(xm, zY, dFront + 0.03, w, zH, 0.08, piedra)
      box(xm, yAtrio + zH + 0.05, dFront + 0.055, w, 0.11, 0.13, piedraClara)
    }
    // Paños de naves laterales (dejan hueco limpio para puertas laterales)
    wallSpan(0, tL - 1.15, 0)
    wallSpan(tL + 1.15, x - a, 0)
    wallSpan(x + a, tR - 1.15, 0)
    wallSpan(tR + 1.15, W, 0)
    // Paños de nave central (dejan hueco limpio para las 2 puertas principales y sus jambas oscuras)
    wallSpan(x - a, x - 2.86, dNave)
    wallSpan(x + 2.86, x + a, dNave)
    // Retornos laterales del zócalo en el resalte de la nave central (d = 0 .. dNave)
    for (const s of lados) {
      box(x + s * a, zY, dNave * 0.5, 0.09, zH, dNave + 0.08, piedra)
      box(x + s * a, yAtrio + zH + 0.05, dNave * 0.5, 0.14, 0.11, dNave + 0.14, piedraClara)
    }
    // Hombros escalonados en el arranque del arco con remate ocre-dorado (fotos 2, 3 y 4)
    for (const s of lados) {
      box(x + s * (a + 0.22), ySpring - 0.14, dNave - 0.16, 0.52, 0.3, 0.62, cal)
      box(x + s * (a + 0.22), ySpring + 0.05, dNave - 0.14, 0.58, 0.12, 0.68, ocre)
    }

    // Bóveda ojival-parabólica de la nave principal (visible también sobre el anexo en foto 6!)
    const segs = 32
    const archPts = arcoOjival(x, ySpring, a, cima, segs)
    const archOut = arcoOjival(x, ySpring, a + 0.24, cima + 0.24, segs)
    for (let i = 0; i < segs; i++) {
      const [x0, y0] = archPts[i],
        [x1, y1] = archPts[i + 1]
      const [ox0, oy0] = archOut[i],
        [ox1, oy1] = archOut[i + 1]
      // Tímpano frontal y posterior blancos
      for (const tz of [dNave, dNave - naveDepth]) {
        quad([x, ySpring, tz], [x0, y0, tz], [x1, y1, tz], [x, ySpring, tz], cal)
      }
      // Cubierta abovedada plateada-clara (calamina clara visible tras el anexo en foto 6)
      quad(
        [x0, y0, dNave - 0.06],
        [x1, y1, dNave - 0.06],
        [x1, y1, dNave - naveDepth],
        [x0, y0, dNave - naveDepth],
        i % 2 ? 0xd4dade : 0xcbd2d7,
      )
      // Moldura ocre-dorada perimetral del gran arco de fachada (fotos 2, 3 y 4)
      quad([x0, y0, dNave + 0.12], [x1, y1, dNave + 0.12], [ox1, oy1, dNave + 0.12], [ox0, oy0, dNave + 0.12], ocre)
      quad([ox0, oy0, dNave + 0.12], [ox1, oy1, dNave + 0.12], [ox1, oy1, dNave - 0.22], [ox0, oy0, dNave - 0.22], ocreClaro)
      // Nervaduras transversales a lo largo de la cubierta
      for (let j = 1; j < 7; j++) {
        const zRib = dNave - j * 5.45
        quad(
          [x0, y0 + 0.05, zRib],
          [x1, y1 + 0.05, zRib],
          [x1, y1 + 0.05, zRib - 0.11],
          [x0, y0 + 0.05, zRib - 0.11],
          0x9ea6ac,
        )
      }
    }

    // Contrafuertes laterales color arena/ocre a los costados de la nave tras la fachada (fotos 2 y 4)
    const buttressWall = 0xcbb18d,
      buttressPier = 0xbfa27c
    for (const s of lados) {
      const bx = x + s * (a + 0.25)
      box(bx, 11.4, -17.5, 0.55, 6.2, 26.0, buttressWall)
      for (let j = 0; j < 6; j++) {
        const bz = -4.2 - j * 4.8
        box(bx + s * 0.48, 11.8, bz, 0.96, 6.8, 0.95, buttressPier)
        box(bx + s * 0.48, 15.25, bz, 1.04, 0.16, 1.04, ocre)
      }
    }

    // 7) Marquesina roja continua, sobresaliendo un poco más sobre el pórtico central (fotos 2, 3 y 4)
    box(W * 0.5, yCan, 0.36, W + 0.1, 0.15, 0.78, rojo)
    box(W * 0.5, yCan - 0.08, 0.34, W + 0.08, 0.05, 0.74, rojoOscuro)
    box(W * 0.5, yCan + 0.085, 0.36, W + 0.12, 0.045, 0.8, 0x99352f)
    // Resalte central de la marquesina sobre las dos puertas mayores
    box(x, yCan, dNave + 0.46, 6.95, 0.17, 1.04, rojo)
    box(x, yCan - 0.09, dNave + 0.44, 6.92, 0.05, 1.0, rojoOscuro)
    box(x, yCan + 0.09, dNave + 0.46, 7.0, 0.045, 1.06, 0x99352f)

    // 8) Pilastras verticales ocre-doradas con remates rojos y nervios blancos laterales
    for (const s of lados) {
      const t = x + s * (a + (W * 0.5 - a) * 0.5)
      // Dos grandes pilastras ocre flanqueando los vitrales centrales (fotos 2, 3 y 4)
      box(x + s * 3.28, 11.48, dNave + 0.11, 0.38, 12.45, 0.24, ocre)
      box(x + s * 3.28, 11.48, dNave + 0.235, 0.14, 12.2, 0.03, ocreClaro)
      box(x + s * 3.28, 17.78, dNave + 0.13, 0.46, 0.2, 0.32, rojo)
      // Tres nervios blancos verticales que rematan en pináculos sobre cada nave lateral
      for (const rx of [t - 1.48, t + 1.48, x + s * (a + 0.32)]) {
        box(rx, (yCan + wingH + 0.62) * 0.5, 0.11, 0.18, wingH + 0.62 - yCan, 0.22, cal)
      }
    }
  }

  // 9) Portales con puertas de madera miel, vitrales laterales tripartitos y 4 rosetones
  for (const s of lados) {
    const t = x + s * (a + (W * 0.5 - a) * 0.52)
    puertaCatedral(g, detalle, t, 2.05, yAtrio, 3.86, 0.02)
    puertaCatedral(g, detalle, x + s * 1.42, 2.34, yAtrio, 3.88, dNave + 0.02)
    vitralLateral(g, detalle, t, 5.26, 2.48, 3.55)
    if (detalle) {
      for (const dx of [0.94, 2.26]) roseton(g, x + s * dx, 6.22, 0.49, dNave + 0.04)
    }
  }
  // Machón central oscuro entre las dos puertas principales
  if (!detalle) {
    box(x, yAtrio + 1.94, dNave - 0.12, 0.52, 3.88, 0.38, jamba)
  }

  // 10) Tres cuerpos de 6 vitrales ojivales centrales + 5 parteluces ocre en el gran arco superior
  const stepX = 0.89
  for (let j = 0; j < 6; j++) {
    const vx = x + (j - 2.5) * stepX
    vitral(g, detalle, vx, 7.28, 0.66, 4.18, dNave + 0.05)
    vitral(g, detalle, vx, 11.88, 0.66, 3.92, dNave + 0.05)
    // Cuerpo superior siguiendo un arco ojival pronunciado
    const dist = Math.abs(j - 2.5)
    const topH = 4.22 - dist * dist * 0.34 - dist * 0.26
    vitral(g, detalle, vx, 16.22, 0.68, topH, dNave + 0.05)
  }
  if (!detalle) {
    // 5 parteluces verticales ocre que sobresalen ligeramente por encima del arco vitral (fotos 2, 3 y 4)
    for (let j = 0; j < 5; j++) {
      const mx = x + (j - 2) * stepX
      const dist = Math.abs(j - 2)
      const mh = 4.55 - dist * dist * 0.32
      box(mx, 16.1 + mh * 0.5, dNave + 0.12, 0.13, mh, 0.16, ocre)
    }
  } else {
    // Detalles sobre la marquesina: parlantes centrales, focos y mástil (fotos 2 y 4)
    for (const s of [-0.14, 0.14]) {
      box(x + s, 5.42, dNave + 0.58, 0.22, 0.22, 0.24, 0x26282a)
    }
    for (const sx of [-2.95, 2.95, -5.1, 5.1]) {
      line(x + sx, 5.26, x + sx + (sx > 0 ? 0.32 : -0.32), 5.82, dNave + 0.42, 0.035, 0x626669)
      box(x + sx + (sx > 0 ? 0.34 : -0.34), 5.86, dNave + 0.42, 0.22, 0.11, 0.14, 0x45494d)
    }
    // Fino asta/pararrayos central sobre los rosetones (fotos 2 y 3)
    line(x, 5.3, x, 10.6, dNave + 0.18, 0.025, 0x8f9498)
    // Sutiles juntas horizontales del revoque entre zócalo y marquesina (foto 2)
    for (let ry = 2.65; ry < 5.0; ry += 0.48) {
      for (const [xa, xb, dd] of [
        [0.05, 1.35, 0.04],
        [3.95, x - a, 0.04],
        [x - a + 0.05, x - 2.95, dNave + 0.04],
        [x + 2.95, x + a - 0.05, dNave + 0.04],
        [x + a, W - 3.95, 0.04],
        [W - 1.35, W - 0.05, 0.04],
      ]) {
        if (xb > xa + 0.2) line(xa, ry, xb, ry, dd, 0.014, 0xd8d7d2)
      }
    }
  }
}

export function lateralMatriz({ W, box }, detalle) {
  if (detalle) return
  // El chaflán, el retorno este del anexo y la verja perimetral se trazan
  // de forma continua desde matriz.js; aquí sólo enrasamos el pavimento
  // exterior entre la acera y la verja curva para cubrir la losa base.
  box(W * 0.5, 0.116, -1.275, W + 0.04, 0.06, 2.55, 0xd5cbbd)
}
