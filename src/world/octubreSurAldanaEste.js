import { ventana } from './carpinteria'
import { vano, garabato } from './potosiNorteCasas'
import { cal, blanco, hierro, lados, vidrios, revestir, fronton, rombo } from './octubreNortePiezas'
import { nogal, madera, puerta, medidor, ventanaBaja, sillar } from './octubreSurOficios'

// El consultorio rosado tiene dos pliegues continuos de vidrio celeste
// entre las ventanas blancas y una última habitación sobre la derecha.
function odontologiaPotosiSur(g, detalle) {
  const { W, H, p, band, box, quad, panel, plano, label } = g
  if (!detalle) {
    box(W / 2, (H + 3.237) / 2, 0.226, W, H - 3.237, 0.488, p.color)
    band(3.335, 0.184, 0.557, blanco)
    for (let i = 0; i < 4; i++) box(W * (0.024 + i * 0.309), 3.024, 0.211, 0.193, 0.537, 0.504, cal)
    box(0.816 * W, H + 0.867, -2.863, 0.347 * W, 1.979, 6.623, p.color)
    box(0.815 * W, H + 1.858, -2.783, 0.354 * W, 0.174, 6.71, cal)
    fronton(g, W * 0.816, H + 1.911, W * 0.347, 0.667, p.color, 0.584)
    fronton(g, W * 0.176, H - 0.021, W * 0.222, 0.72, p.color, 0.586)
    for (let i = 0; i < 4; i++) {
      const a = W * (0.285 + 0.089 * i),
        b = a + W * 0.089
      quad([a, H, 0.461], [b, H, 0.461], [(a + b) / 2, H + 0.259, 0.461], [a, H, 0.461], p.color)
    }
    // Zócalo alto con ladrillos cerámicos de colores alternados.
    revestir(g, 3.108, 0xaca092, 'piedra')
    box(0.516 * W, 3.48, 0.642, 0.406 * W, 0.828, 0.213, 0xf1eed9)
    panel(W * 0.363, 3.486, 0.761, 0.736, 0.833, 0x559791)
  } else {
    for (let i = 0; i < 20; i++)
      for (let j = 0; j < 11; j++) {
        const a = (i * W) / 20 + (j % 2 ? 0.199 : 0.053),
          y = 0.304 + j * 0.257
        if (a > W - 0.258) continue
        const c = [0xbbaca0, 0xc9bb9b, 0x7f8280, 0x8f7363, 0xad917a]
        panel(a + 0.129, y, 0.023, W / 20 - 0.022, 0.241, c[Math.floor(g.r() * c.length)])
      }
    const x = 0.363 * W
    g.ring(x, 3.473, 0.777, 0.212, 0.244, 0.043, cal, 16)
    label('C', x, 3.461, 0.781, 0.275, 0.231, cal)
    label('CONSULTORIO ODONTOLÓGICO', 0.553 * W, 3.651, 0.779, W * 0.291, 0.105, 0x315d56)
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++)
        panel(W * (0.437 + 0.065 * i), 3.46 - j * 0.057, 0.778, 0.412 - j * 0.083, 0.017, 0x79938b)
    }
  }
  for (let i = 0; i < 3; i++) {
    const y = 5.407 + i * 3.144
    if (!detalle) {
      band(6.502 + i * 3.143, 0.124, 0.572, cal)
      for (let k = 0; k < 3; k++)
        for (let s of lados) {
          const h = 1.039 - k * 0.241
          box(W * (0.5 + s * (0.434 - k * 0.046)), y - 1.941 + h / 2, 0.492, 0.134, h, 0.062, cal)
        }
    }
    for (let a of [0.174, 0.826]) {
      const x = W * a,
        b = W * 0.231
      ventana(g, detalle, x, y, b, 1.759, blanco, 'visillo', 0.51, a > 0.5 ? 5 : 4)
      if (detalle)
        for (const s of lados) {
          const t = x + s * b * 0.371
          panel(t, y, 0.584, 0.025, 1.746, blanco)
          for (let j = 0; j < 3; j++) panel(t, y - 0.546 + j * 0.328, 0.594, 0.538, 0.031, blanco)
        }
    }
    // Cada tramo se mide de izquierda a derecha, también cuando
    // vuelve al muro. Así los parteluces quedan por fuera del vidrio.
    const pliegues = [
      [0.342, 0.527],
      [0.403, 0.527],
      [0.437, 0.779],
      [0.481, 0.779],
      [0.5, 0.649],
      [0.531, 0.835],
      [0.576, 0.835],
      [0.602, 0.527],
      [0.658, 0.527],
    ]
    for (let j = 0; j < pliegues.length - 1; j++) {
      const [x, d] = pliegues[j],
        [a, z] = pliegues[j + 1]
      const cara = plano(x * W, d, a * W, z),
        alto = j > 0 && j < 7
      vidrios(
        cara,
        detalle,
        cara.W / 2,
        y - (alto ? 0.157 : 0),
        cara.W + 0.013,
        alto ? 2.396 : 2.066,
        0.018,
        0x81bbd2,
        false,
        1,
        0x9bafb4,
      )
      if (!detalle) cara.box(cara.W / 2, y + 1.09, 0, cara.W + 0.028, 0.151, 0.135, cal)
    }
  }
  ventana(g, detalle, 0.818 * W, H + 0.833, 0.217 * W, 1.275, blanco, 'visillo', 0.484, 5)
  for (let [a, b] of [
    [0.072, 0.096],
    [0.411, 0.104],
  ]) {
    ventanaBaja(g, detalle, W * a, W * b, 1.843, 1.616, cal)
    if (detalle) g.grille(W * a, 1.843, 0.229, W * b, 1.585, 0.367, blanco)
  }
  puerta(g, detalle, W * 0.215, W * 0.178, 2.69, 0xb5b7af, cal, 0.061)
  puerta(g, detalle, W * 0.553, W * 0.158, 2.71, 0xb38c66, 0xc7aa8e, 0.051)
  vano(g, detalle, W * 0.841, W * 0.241, 2.683, cal, 'porton', 0xdcd8d1)
  if (detalle) {
    const x = W * 0.841
    for (let s of lados)
      for (let k = 0; k < 4; k++)
        g.line(
          x + s * (0.14 + 0.282 * k),
          2.799,
          x + s * (0.058 + 0.191 * k),
          0.197,
          0.144,
          0.067,
          cal,
        )
  }
}

function sillarPotosiSur(g, detalle) {
  const { W, H, box, panel } = g
  sillar(g, detalle, 2.865, 0xb29975, 0xccbfad, 7, 0.641)
  if (!detalle) {
    box(W / 2, (H + 2.877) / 2, 0.157, W, H - 2.877, 0.341, 0xd8cebc)
    for (let j = 0; j < 13; j++) {
      panel(
        ((j + 0.5) * W) / 13,
        4.699,
        0.331,
        W / 13,
        3.193,
        j % 3 === 0 ? 0xd9c8b0 : 0xe4dbcc,
        'cemento',
      )
    }
    g.band(H - 0.083, 0.147, 0.515, 0x795a42)
  }
  for (let s of lados) {
    const x = W * (0.5 + 0.282 * s)
    ventana(g, detalle, x, 5.099, W * 0.282, 1.298, madera, 'visillo', 0.373, 7)
    if (!detalle) {
      const a = W * (0.5 + s * 0.091)
      panel(a, 4.477, 0.347, 0.487, 2.663, 0xc8907d, 'cemento')
      g.frame(a, 4.477, 0.391, 0.487, 2.663, 0xe9e1ce, 0.053, 0.07)
      box(a, 1.917, 0.045, 0.13, 0.111, 0.081, 0x59463f)
    }
  }
  ventana(g, detalle, W * 0.499, 5.192, 0.839, 1.158, nogal, 'cortina', 0.363)
  for (const [i, t] of [0.096, 0.304, 0.491, 0.728, 0.911].entries()) {
    puerta(g, detalle, W * t, W * (i === 2 ? 0.099 : 0.135), 2.582, 0x6c3a33, 0x9f8766, 0.062)
  }
}

function portonPotosiSur(g, detalle) {
  const { W, H, panel, line } = g
  if (!detalle) {
    revestir(g, 0.687, 0x97775f)
    g.band(H - 0.118, 0.139, 0.429, 0xad9380)
    panel(0.605 * W, 1.586, 0.052, W * 0.739, 2.692, 0x8f3e21, 'porton')
    g.quad(
      [W * 0.235, 2.92, 0.054],
      [W * 0.976, 2.92, 0.054],
      [W * 0.604, 3.304, 0.054],
      [W * 0.235, 2.92, 0.054],
      0x824626,
    )
  } else {
    for (let s of lados) {
      line(W * 0.604, 3.302, W * (0.604 + 0.377 * s), 2.926, 0.089, 0.047, hierro)
      for (let i = 0; i < 11; i++) {
        const y = 3.322 - 0.037 * i
        const x = W * (0.604 + 0.0342 * i * s)
        line(x, y - 0.095, x, y + 0.178, 0.092, 0.026, hierro)
        line(
          W * 0.605,
          0.209 + i * 0.282,
          W * (0.604 + 0.363 * s),
          0.209 + i * 0.245,
          0.102,
          0.018,
          0x633919,
        )
      }
    }
  }
  vano(g, detalle, 0.118 * W, 0.777, 2.451, 0x725a38, 'metal', 0x873b2c)
  ventana(g, detalle, W * 0.596, 4.819, W * 0.452, 1.366, 0x625441, 'espejo', 0.059, 3)
}

function arenaPotosiSur(g, detalle) {
  const { W, H, box, panel } = g
  if (!detalle) {
    box(0.391 * W, (H + 3.619) / 2, 0.297, W * 0.779, H - 3.619, 0.623, 0xf2ede6)
    box(0.126 * W, (H + 3.619) / 2, 0.321, W * 0.251, H - 3.619, 0.663, 0xccb291)
    box(0.759 * W, (H + 3.612) / 2, 0.259, W * 0.088, H - 3.612, 0.592, 0xe4ba7a)
    g.band(H - 0.049, 0.128, 0.811, 0xc6ad81)
    for (let i = 0; i < 9; i++) {
      const h = 2.937 + g.r() * 0.43,
        x = (W * (i + 0.5)) / 9
      panel(x, 0.119 + h / 2, 0.049, W / 9, h, i % 2 ? 0xabb3b5 : 0xbcc3bc, 'cortinaMetal')
    }
    panel(W / 2, 3.359, 0.035, W, 0.592, 0x56524c)
  } else {
    for (let i = 0; i < 17; i++) {
      const x = (W * (i + 0.5)) / 17
      panel(x, 1.866 + 0.527 * g.r(), 0.068, 0.481, 0.566, 0xa2a8b8, 'afiches')
      for (let k = -2; k <= 2; k++) panel(x + k * 0.136, 1.641, 0.081, 0.017, 2.918, 0x727676)
    }
    g.railing(W / 2, 0.107, 0.59, W - 0.135, 1.976, 0x9d8054)
    for (let i = 0; i < 12; i++)
      box(((i + 0.5) * W) / 12, 1.141, 0.588, 0.043, 2.062, 0.051, 0xae915b)
  }
  for (let i = 0; i < 4; i++) {
    const y = 5.728 + i * 3.161
    for (let [x, b, d, n] of [
      [0.125, 0.045, 0.713, 1],
      [0.36, 0.215, 0.637, 4],
      [0.594, 0.212, 0.637, 4],
      [0.859, 0.11, 0.058, 2],
    ]) {
      const h = x < 0.152 ? 0.472 : x > 0.82 ? 1.587 : 2.151
      vidrios(g, detalle, x * W, y, b * W, h, d, 0x6e7e88, false, n, 0x373f3f)
      if (!detalle) {
        box(x * W, y - h / 2 - 0.062, d + 0.036, b * W + 0.139, 0.128, 0.195, 0x7d7563)
        if (x > 0.81) box(0.899 * W, y + 0.918, 0.061, 0.202 * W, 0.184, 0.166, 0xe1bc85)
      }
      if (detalle && n === 4) panel(x * W, y - 0.484, d + 0.053, b * W, 0.045, 0x393d3a)
    }
    if (detalle) g.ring(W * 0.216, y - 0.438, 0.677, 0, 0.016, 0.038, hierro, 7)
  }
}

// Publicidad antigua pintada directamente sobre el estuco. Los colores
// se mantienen lavados, como en la referencia tomada en agosto de 2015.
function dobleColaSur(g, detalle) {
  const { W, H, band, box, panel, frame, arch, label, ring } = g
  if (!detalle) {
    revestir(g, 1.148, 0xa69c90)
    band(1.171, 0.109, 0.113, 0xcebfab)
    band(H - 0.124, 0.263, 0.337, 0xa7a197)
    for (let j = 0; j < 4; j++)
      panel(((j + 0.5) * W) / 4, 4.276, 0.009, W / 4, 6.2, 0xe8e2d8, 'estuco')
  } else {
    const tinta = 0x9caba2
    for (let x of [0.221 * W, 0.8 * W]) {
      const b = W * 0.271
      panel(x, 3.937, 0.026, b, 2.327, 0xd0cfc5, 'estuco')
      frame(x, 3.937, 0.044, b, 2.327, tinta, 0.058, 0.032)
      label('Doble', x, 4.619, 0.057, b * 0.748, 0.606, tinta)
      label('COLA', x, 3.997, 0.063, b * 0.478, 0.495, 0x909b8d)
      arch(x + 0.822, 2.851, 0.088, 0.625, 0.709, 0.02, tinta, tinta, 11, 0.038)
    }
    const x = W * 0.092
    panel(x, 1.994, 0.029, 2.343, 1.447, 0xaabad0, 'estuco')
    for (let s of lados) {
      rombo(g, x + s * 0.395, 2.386, 0.637, 0.458, 0.041, 0x839368)
      ring(x + s * 0.334, 2.086, 0.054, 0, 0.022, 0.507, 0xc58959, 18)
    }
    label('TAMPICO', x, 2.157, 0.074, 1.691, 0.334, 0xf6ead1)
    label('PUNCH', x + 0.214, 1.873, 0.071, 1.051, 0.182, cal)
    const a = W * 0.388
    arch(a, 1.499, 0.054, 0.87, 1.011, 0.153, 0xcab575, null, 12, 0.031)
    for (let i = -3; i <= 3; i++)
      panel(a + i * 0.285, 1.985, 0.067, 0.203, 0.317, 0x45464a, 'afiches')
    garabato(g, 0.581 * W, 0.784 * W, 1.211, 0x5e5e57, 0.043)
    garabato(g, 0.614 * W, 0.787 * W, 1.34, 0x86877e, 0.041)
    garabato(g, 0.899 * W, 0.976 * W, 1.583, 0x595a5a)
    for (let i = 0; i < 4; i++) {
      const x = (0.411 + 0.164 * i) * W
      for (let j = 0; j < 9; j++) {
        const y = 1.97 + 0.267 * j
        g.line(
          x + Math.sin(j) * 0.1,
          y,
          x + Math.sin(j + 1) * 0.1,
          y + 0.268,
          0.081,
          0.016,
          0x998d7c,
        )
      }
    }
  }
  for (let [j, t] of [0.216, 0.521, 0.841].entries()) {
    const x = W * t,
      b = W * (j === 1 ? 0.105 : 0.163)
    ventana(
      g,
      detalle,
      x,
      5.967,
      b,
      1.356,
      0xb5aca0,
      j === 1 ? 'espejo' : 'visillo',
      0.046,
      j === 1 ? 2 : 4,
    )
    if (detalle) {
      g.frame(x, 5.967, 0.144, b + 0.08, 1.395, 0xcfc6b6, 0.127, 0.147)
      for (let k = 0; k < 2; k++) panel(x, 5.517 + 0.321 * k, 0.131, b, 0.029, 0x999c93)
    }
    if (j < 2) puerta(g, detalle, x, 1.45, 2.469, j ? 0x854230 : 0x773d36, 0xc8bcaf, 0.075)
    else {
      vano(g, detalle, x, 1.239, 2.456, 0x9a8978, 'cortina', 0x49323e)
      if (detalle) {
        panel(x - 0.412, 1.123, 0.144, 0.256, 1.936, 0xb56983, 'visillo')
        for (let i of [-1, 1]) {
          const a = x + i * 1.114,
            c = i > 0 ? 0x537a5b : 0x72503a
          box(a, 0.556, 0.547, 0.47, 0.056, 0.408, c)
          box(a, 0.797, 0.328, 0.468, 0.467, 0.064, c)
          for (let s of lados)
            for (let k of lados)
              box(a + s * 0.191, 0.336, 0.542 + 0.185 * k, 0.038, 0.439, 0.039, c)
        }
      }
    }
  }
}

function vinoPotosiSur(g, detalle) {
  const { W, H, box, band, panel } = g
  sillar(g, detalle, 1.113, 0x644943, 0xd0c6bb, 3, 0.569)
  if (!detalle) {
    box(W / 2, (H + 3.176) / 2, 0.21, W, H - 3.176, 0.459, 0xb9666b)
    band(3.342, 0.162, 0.476, 0xf3ddd2)
    band(H - 0.305, 0.233, 0.523, 0xe1d8c0)
    band(H - 0.102, 0.13, 0.706, 0x753934)
    for (let i = 0; i < 4; i++)
      box((W * (i + 0.079)) / 3.182, 3.138, 0.171, 0.183, 0.408, 0.386, 0x9a4940)
  } else {
    garabato(g, W * 0.45, W * 0.518, 1.225, 0x595349)
    garabato(g, W * 0.7, W * 0.765, 1.348, 0x62443b)
    medidor(g, W * 0.478, 1.037)
  }
  for (let t of [0.157, 0.495, 0.832]) {
    const x = t * W,
      b = 0.278 * W
    ventana(g, detalle, x, 5.105, b, 1.638, 0x6d3a36, 'visillo', 0.484, 5)
    if (detalle) {
      g.frame(x, 5.105, 0.619, b + 0.103, 1.715, 0xf3e0c6, 0.061, 0.074)
      for (let s of lados) panel(x + s * b * 0.333, 5.107, 0.574, b * 0.357, 0.048, 0x6b3730)
    }
  }
  puerta(g, detalle, W * 0.063, 0.861, 2.764, 0x853e34, cal, 0.078)
  puerta(g, detalle, W * 0.285, W * 0.279, 2.794, 0x864539, cal, 0.082)
  puerta(g, detalle, W * 0.592, 1.492, 2.556, 0x6e372d, cal, 0.102)
  ventanaBaja(g, detalle, W * 0.864, W * 0.209, 1.865, 1.36)
}

export const potosiAldanaEste = {
  dobleColaSur,
  vinoPotosiSur,
  odontologiaPotosiSur,
  sillarPotosiSur,
  portonPotosiSur,
  arenaPotosiSur,
}
