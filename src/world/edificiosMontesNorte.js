import { ventana, balcon } from './carpinteria'
import { plantaBaja, banderola } from './localesCentro'
import { rejas } from './edificiosPagador'

const lados = [-1, 1]
const cal = 0xf4f0e4
const marfil = 0xe8ddc6
const metal = 0x3b3d3f
const nogal = 0x5c3626
const tricolor = [0xc22b32, 0xf2c230, 0x1e7d4b]

// Esquina SW de Cochabamba y Soria Galvarro: casona colonial amarilla viva
// de 2 pisos con balcón corrido de madera y zócalo granate (Pinky / Daniel).
function pinkyCocha(g, detalle) {
  const { W, H, box, band, panel, label, railing } = g
  const granate = 0x7d302e
  const n = Math.max(3, Math.round(W / 3.8))
  const b = W / n
  if (!detalle) {
    band(0.55, 1.1, 0.08, granate)
    band(4.05, 0.24, 0.45, cal)
    band(H - 0.16, 0.3, 0.36, cal)
    box(W * 0.5, 4.18, 0.34, W * 0.88, 0.16, 0.68, cal)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 1.75, 0.08, b * 0.55, 3.05, i === 0 ? 0x363433 : nogal, i === 0 ? 'cortina' : 'madera')
    }
  } else {
    railing(W * 0.5, 4.72, 0.62, W * 0.84, 0.86, 0xd8a89a, true)
    label('PINKY', W * 0.45, 4.68, 0.68, 2.2, 0.36, 0xe85d88)
    banderola(g, W * 0.78, 3.65, 'DANIEL', 'azul')
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 5.95, 1.35, 1.9, cal, 'visillo', 0.09, 2)
  }
}

// Esquina NE de Cochabamba y La Plata: edificio verde esmeralda vivo con
// zócalo crema apanelado y banderola azul vertical FARMACIA.
function farmaciaClaraCocha(g, detalle) {
  const { W, H, box, band, panel } = g
  const crema = 0xd8d3be
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(0.65, 1.3, 0.09, crema)
    for (let i = 0; i <= 8; i++) box(W * (i / 8), 0.65, 0.12, 0.12, 1.3, 0.08, 0xedeae0)
    band(4.2, 0.24, 0.28, cal)
    band(H - 0.16, 0.28, 0.34, cal)
    panel(W * 0.26, 1.75, 0.09, 2.6, 3.1, 0x623b2c, 'porton')
    panel(W * 0.7, 1.85, 0.09, 2.4, 2.9, 0x263a35, 'cristal')
  } else {
    banderola(g, W * 0.62, 3.65, 'FARMACIA', 'azul', true, 1.85, 0.38)
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 6.05, 1.45, 1.85, cal, 'oficina', 0.09, 3)
  }
}

// Fachada ocre de Cochabamba con el inconfundible pilar de mosaicos turquesa
// esculpido, portón rojo y letreros ABOGADO / KALOS.
function pilarTurquesaCocha(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const turquesa = 0x168d89
  const n = Math.max(3, Math.round(W / 4.0))
  const b = W / n
  if (!detalle) {
    band(0.45, 0.9, 0.08, 0x998e77)
    band(4.1, 0.24, 0.26, marfil)
    band(H - 0.16, 0.28, 0.32, marfil)
    // Pilar característico revestido en venecitas turquesas con hornacina.
    box(W * 0.22, 1.65, 0.22, 0.85, 3.3, 0.42, turquesa)
    box(W * 0.22, 2.05, 0.36, 0.52, 0.68, 0.18, 0x7e7a70)
    panel(W * 0.45, 1.75, 0.09, 2.1, 3.1, 0xb82e2a, 'porton')
    panel(W * 0.78, 1.75, 0.09, 1.85, 3.1, nogal, 'madera')
  } else {
    const ab = 'ABOGADO'
    for (let k = 0; k < ab.length; k++) {
      label(ab[k], W * 0.68, 3.12 - k * 0.24, 0.14, 0.24, 0.2, 0xb52d2a)
    }
    banderola(g, W * 0.36, 3.9, 'KALOS', 'marino', true, 1.35, 0.36)
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 5.95, 1.35, 1.85, nogal, 'visillo', 0.08, 2)
  }
}

// Esquina NW de Cochabamba y La Plata: edificio gris/beige de 3 pisos con
// cartel corporativo blanco-azul ENTEL y pancarta SECRET.COM.
function entelSecretCocha(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(3.85, 0.26, 0.34, 0x625d55)
    band(7.15, 0.22, 0.28, 0x625d55)
    band(H - 0.16, 0.28, 0.32, 0x625d55)
    // Local ENTEL hacia la esquina este (x=W mirando al norte).
    box(W * 0.76, 3.15, 0.18, W * 0.42, 0.96, 0.16, 0xf2f0eb)
    panel(W * 0.76, 1.35, 0.1, W * 0.36, 2.55, 0x26323a, 'cristal')
    // Local SECRET.COM hacia el oeste.
    box(W * 0.28, 3.18, 0.18, W * 0.44, 0.88, 0.14, 0x3b2c4e)
    panel(W * 0.28, 1.35, 0.1, W * 0.36, 2.55, 0x292d33, 'cristal')
  } else {
    label('entel', W * 0.76, 3.15, 0.29, 2.8, 0.52, 0x0b73c4)
    label('SECRET.COM', W * 0.28, 3.18, 0.28, 3.4, 0.42, 0xf2d144)
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * b
    ventana(g, detalle, x, 5.45, b * 0.72, 1.85, metal, 'oficina', 0.08, 3)
    ventana(g, detalle, x, 8.75, b * 0.72, 1.85, metal, 'oficina', 0.08, 3)
  }
}

// Torre moderna blanca de 6 pisos en Cochabamba sur (entre La Plata y Montes),
// con franja vertical coral y locales vidriados abajo.
function torreBlancaCocha(g, detalle) {
  const { W, H, box, band, panel } = g
  const pisos = 5
  const n = Math.max(4, Math.round(W / 3.8))
  const b = W / n
  if (!detalle) {
    band(3.7, 0.28, 0.32, 0xd8d7d2)
    band(H - 0.18, 0.36, 0.38, cal)
    // Franja lateral coral característica en el extremo oeste.
    box(W * 0.08, H * 0.54, 0.18, W * 0.15, H * 0.88, 0.26, 0xe2727e)
    for (let i = 0; i < n; i++) {
      panel((i + 0.5) * b, 1.8, 0.08, b * 0.82, 3.3, 0x2a363f, 'espejo')
    }
    for (let p = 0; p < pisos; p++) {
      const y = 5.2 + p * 2.95
      band(y - 1.15, 0.22, 0.24, 0xdeddd8)
      for (let i = 0; i < n; i++) {
        panel((i + 0.5) * b, y, 0.08, b * 0.74, 1.75, 0x2c4254, 'espejo')
      }
    }
  }
}

// Esquina SE de Cochabamba y Presidente Montes (envuelve ambas calles):
// casona neoclásica BLANCA con balaustres y cartel azul ILUMINACIONES ANVILED.
function anviledCocha(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const azul = 0x155db8
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(0.45, 0.9, 0.08, 0xc8c7c0)
    band(4.35, 0.28, 0.36, cal)
    band(H - 0.22, 0.42, 0.46, cal)
    for (let i = 0; i <= n; i++) box(i * b, H * 0.5, 0.1, 0.26, H, 0.18, cal)
    // Local azul ANVILED en la esquina.
    const ax = g.p.esquinaIzq ? W * 0.22 : W * 0.78
    box(ax, 3.35, 0.22, 3.6, 0.88, 0.16, azul)
    panel(ax, 1.45, 0.1, 2.8, 2.65, 0x243447, 'cristal')
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      if (Math.abs(x - ax) > 2.2) panel(x, 1.75, 0.08, 1.9, 3.0, 0x45494c, 'cortina')
    }
  } else {
    const ax = g.p.esquinaIzq ? W * 0.22 : W * 0.78
    label('ILUMINACIONES', ax, 3.55, 0.33, 3.1, 0.22, cal)
    label('ANVILED', ax, 3.18, 0.33, 2.6, 0.32, 0xf5d64a)
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * b
    ventana(g, detalle, x, 6.45, 1.42, 2.05, cal, 'visillo', 0.09, 3)
    if (!detalle) {
      box(x, 4.95, 0.22, 1.65, 0.75, 0.24, cal)
    }
  }
}

// Esquina NE de Montes y Cochabamba (BIOMATICA): almohadillado ocre con
// escaparate negro-plateado moderno BIOMATICA.
function biomaticaMontes(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    for (let y = 0.7; y < 4.0; y += 0.65) band(y, 0.04, 0.06, 0x9b824e)
    band(4.25, 0.26, 0.32, 0xd8c38a)
    band(H - 0.18, 0.32, 0.38, 0xd8c38a)
    const bx = g.p.esquinaIzq ? W * 0.26 : W * 0.74
    box(bx, 1.95, 0.16, 4.2, 3.9, 0.22, 0x202226)
    panel(bx, 1.45, 0.28, 2.3, 2.7, 0x16181c, 'cristal')
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      if (Math.abs(x - bx) > 2.6) panel(x, 1.75, 0.09, 1.85, 3.0, nogal, 'madera')
    }
  } else {
    const bx = g.p.esquinaIzq ? W * 0.26 : W * 0.74
    label('BIOMATICA', bx, 3.25, 0.3, 3.2, 0.36, 0xdcdcdc)
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 6.15, 1.4, 1.85, nogal, 'visillo', 0.08, 2)
  }
}

// Esquina NE de Presidente Montes y Ayacucho: inconfundible edificio revestido
// en cerámica NARANJA VIVA con tiendas de iluminación LED y toldo naranja.
function naranjaLedMontes(g, detalle) {
  const { W, H, box, band, panel, quad, label } = g
  const naranja = 0xe26218
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(2.0, 4.0, 0.1, naranja)
    band(4.15, 0.24, 0.28, 0xf2a65a)
    band(H - 0.16, 0.28, 0.32, cal)
    // Toldo naranja en ángulo y vitrinas iluminadas LED.
    quad([W * 0.18, 3.05, 0.12], [W * 0.82, 3.05, 0.12], [W * 0.82, 2.55, 1.1], [W * 0.18, 2.55, 1.1], 0xd95616)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 1.45, 0.12, b * 0.65, 2.65, 0x222730, 'cristal')
      // Tiras luminosas LED blancas/azules en las jambas.
      box(x - b * 0.34, 1.45, 0.18, 0.08, 2.5, 0.06, 0xf4f9ff)
      box(x + b * 0.34, 1.45, 0.18, 0.08, 2.5, 0.06, 0x5ec8ff)
    }
  } else {
    banderola(g, W * 0.22, 3.55, 'LED', 'azul', false, 1.25, 0.42)
    banderola(g, W * 0.68, 3.7, 'BAÑO', 'rojo', true, 1.35, 0.34)
    label('ILUMINACION LED', W * 0.5, 3.52, 0.18, Math.min(6.5, W * 0.62), 0.34, cal)
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 6.1, 1.55, 1.9, metal, 'oficina', 0.09, 3)
  }
}

// Esquina SE de Presidente Montes y Ayacucho: casa gris de 1 piso con el mural
// reivindicativo en blanco, negro y rojo "LA LUCHA CONTINUA...".
function luchaMontes(g, detalle) {
  const { W, H, box, band, panel, label } = g
  if (!detalle) {
    band(0.45, 0.9, 0.08, 0x625e57)
    band(H - 0.14, 0.26, 0.28, 0xbab6ad)
    // Mural "LA LUCHA CONTINUA..." en el paño norte (x=0 mirando al este!).
    const mx = W * 0.28
    const mw = Math.min(5.8, W * 0.42)
    panel(mx, 2.05, 0.1, mw, 2.15, 0x1e1f22)
    box(mx, 1.28, 0.12, mw, 0.68, 0.04, 0xb82428)
    // Portón y ventanas hacia el sur.
    panel(W * 0.64, 1.65, 0.09, 2.35, 2.95, 0x3b3632, 'porton')
    panel(W * 0.86, 1.9, 0.09, 1.5, 1.7, 0x2c3033, 'cristal')
  } else {
    label('LA LUCHA', W * 0.28, 2.72, 0.16, 4.2, 0.36, 0xeae6de)
    label('CONTINUA...', W * 0.28, 1.28, 0.17, 4.4, 0.36, 0xf2ebe0)
  }
}

// Esquina SW de Presidente Montes y Ayacucho: edificio comercial de 3 pisos
// envuelto en malla/vidrio turquesa-menta vivo.
function musicaMontes(g, detalle) {
  const { W, H, box, band, panel } = g
  const menta = 0x4ca896
  const n = Math.max(3, Math.round(W / 4.0))
  const b = W / n
  if (!detalle) {
    band(3.75, 0.24, 0.28, 0xd8ebe5)
    band(7.45, 0.22, 0.28, 0xd8ebe5)
    band(H - 0.16, 0.28, 0.32, 0xd8ebe5)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 1.7, 0.08, b * 0.78, 3.1, 0x2c3234, 'cristal')
      panel(x, 5.6, 0.12, b * 0.86, 3.1, menta, 'espejo')
      panel(x, 9.25, 0.12, b * 0.86, 3.1, menta, 'espejo')
    }
  }
}

// Edificio de 2 pisos terracota/ladrillo con letrero rojo-blanco FARMACIA SAN AGUSTÍN
// en la acera oeste de Presidente Montes llegando a Junín.
function farmaciaAgustinMontes(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const n = Math.max(4, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(0.45, 0.9, 0.08, 0x72594a)
    band(4.1, 0.24, 0.26, marfil)
    band(H - 0.16, 0.28, 0.32, marfil)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 1.65, 0.09, 2.0, 2.95, i === 1 ? 0x2c4a3c : 0x3a322d, i === 1 ? 'botica' : 'cortina')
    }
  } else {
    // Letrero saliente icónico FARMACIA SAN AGUSTÍN (rojo sobre blanco).
    box(W * 0.42, 4.35, 1.15, 0.12, 1.05, 2.1, cal)
    for (const s of lados) {
      label('FARMACIA', W * 0.42 + s * 0.08, 4.66, 1.15, 1.85, 0.24, 0xc82424, -s * Math.PI / 2)
      label('SAN', W * 0.42 + s * 0.08, 4.35, 1.15, 0.95, 0.24, 0xc82424, -s * Math.PI / 2)
      label('AGUSTIN', W * 0.42 + s * 0.08, 4.04, 1.15, 1.85, 0.24, 0xc82424, -s * Math.PI / 2)
    }
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 6.0, 1.4, 1.85, 0x5c3c2e, 'visillo', 0.08, 2)
  }
}

// Esquina SW de Presidente Montes y Junín: casona crema/menta con Comercial Miley
// y el balcón cajón cerrado de madera oscura sobresaliendo en el segundo piso.
function mileyMontes(g, detalle) {
  const { W, H, box, band, panel, label } = g
  if (!detalle) {
    band(1.85, 3.7, 0.06, 0x9fd8c4)
    band(0.45, 0.9, 0.09, 0x868173)
    band(4.15, 0.22, 0.28, marfil)
    band(H - 0.16, 0.28, 0.34, marfil)
    panel(W * 0.72, 1.65, 0.1, 2.2, 2.95, 0x5b3528, 'porton')
    panel(W * 0.3, 1.75, 0.1, 2.4, 2.9, 0x3b3532, 'cristal')
    // Balcón cajón cerrado de madera oscura al lado sur (x=0 mirando al oeste!).
    const bx = W * 0.24
    box(bx, 5.95, 0.56, 3.6, 2.7, 1.05, 0x5a3926)
    panel(bx, 6.15, 1.1, 3.1, 1.55, 0x2d373d, 'visillo')
    box(bx, 7.38, 0.62, 3.85, 0.2, 1.22, 0x452b1c)
  } else {
    label('COMERCIAL MILEY', W * 0.72, 3.55, 0.16, 3.4, 0.36, 0x6b3a2c)
  }
  ventana(g, detalle, W * 0.65, 6.0, 1.35, 1.75, nogal, 'visillo', 0.08, 2)
  ventana(g, detalle, W * 0.85, 6.0, 1.35, 1.75, nogal, 'visillo', 0.08, 2)
}

// Edificio monumental neoclásico de piedra almohadillada SENATER (Presidente Montes 1582):
// gran pórtico con columnas, ventanales altos con reja y letrero azul/blanco SENATER.
function senaterMontes(g, detalle) {
  const { W, H, box, band, panel, arch, label } = g
  const piedra = 0xd6cdb8
  const n = Math.max(5, Math.round(W / 4.4))
  const b = W / n
  if (!detalle) {
    band(0.7, 1.4, 0.16, 0xa8a18e)
    for (let y = 1.6; y < 5.6; y += 0.62) band(y, 0.04, 0.14, 0xb7ae98)
    band(5.9, 0.34, 0.44, piedra)
    band(H - 0.3, 0.55, 0.58, piedra)
    // Columnas / pilastras monumentales almohadilladas.
    for (let i = 0; i <= n; i++) {
      box(i * b, H * 0.5, 0.22, 0.56, H, 0.42, piedra)
    }
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      const arco = i === 2 || i === 3
      panel(x, arco ? 2.6 : 2.9, 0.1, 2.0, arco ? 4.4 : 2.9, 0x26292c, 'cristal')
      arch(x, arco ? 4.7 : 4.3, 0.22, 1.0, 0.72, 0.22, piedra, 0x26292c)
    }
  } else {
    banderola(g, W * 0.45, 5.25, 'SENATER', 'azul', false, 1.8, 0.62)
    box(W * 0.58, 1.55, 0.22, 1.25, 1.75, 0.06, cal)
    label('REGISTRO CIVIL', W * 0.58, 1.95, 0.27, 1.1, 0.18, 0xb82828)
    for (let i = 0; i < n; i++) {
      if (i !== 2 && i !== 3) rejas(g, (i + 0.5) * b, 2.9, 0.22, 2.0, 2.9, metal)
    }
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 8.6, 1.65, 2.45, 0x5c4b3b, 'oficina', 0.12, 3)
  }
}

// Edificio LA CASONA en Presidente Montes este (llegando a Adolfo Mier):
// planta baja revestida en cerámica verde botella brillante, piso alto blanco y cartel La Casona.
function casonaVerdeMontes(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const verdeBotella = 0x1b5949
  const n = Math.max(4, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(2.05, 4.1, 0.1, verdeBotella)
    band(4.25, 0.24, 0.32, cal)
    band(H - 0.16, 0.3, 0.36, cal)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 1.7, 0.12, 1.85, 2.95, i === n - 1 ? 0xdad8d2 : nogal, i === n - 1 ? 'cortina' : 'madera')
    }
  } else {
    banderola(g, W * 0.35, 3.95, 'LA CASONA', 'rojo', false, 1.65, 0.48)
    box(W * 0.3, 5.8, 0.32, 0.04, 1.6, 0.04, metal)
    g.flag(W * 0.3, 6.2, 0.35, 0.95, 0.62, tricolor)
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 6.2, 1.45, 1.85, nogal, 'visillo', 0.09, 2)
  }
}

export const edificiosMontesNorte = {
  pinkyCocha,
  farmaciaClaraCocha,
  pilarTurquesaCocha,
  entelSecretCocha,
  torreBlancaCocha,
  anviledCocha,
  biomaticaMontes,
  naranjaLedMontes,
  luchaMontes,
  musicaMontes,
  farmaciaAgustinMontes,
  mileyMontes,
  senaterMontes,
  casonaVerdeMontes,
}
