import { ventana, balcon } from './carpinteria'
import { plantaBaja, banderola } from './localesCentro'
import { rejas } from './edificiosPagador'

const lados = [-1, 1]
const cal = 0xf4f0e4
const marfil = 0xe8ddc6
const metal = 0x3b3d3f
const nogal = 0x5c3626
const tricolor = [0xc22b32, 0xf2c230, 0x1e7d4b]

// Esquina noroeste de Washington y Bolívar: casona neoclásica de 3 pisos
// amarillo mostaza con frontones blancos y balcón curvo en la esquina.
function amarilloWashington(g, detalle) {
  const { W, H, box, band, panel, quad } = g
  const amarillo = 0xecc044
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(0.45, 0.9, 0.08, 0xb8ad98)
    band(4.18, 0.24, 0.34, cal)
    band(7.72, 0.2, 0.28, cal)
    band(H - 0.18, 0.32, 0.42, cal)
    for (let i = 0; i <= n; i++) box(i * b, H * 0.5, 0.09, 0.26, H, 0.16, cal)
    // Portón de madera al centro y puerta + balcón curvo en la esquina sur (Bolívar, x=0).
    panel(W * 0.52, 1.75, 0.08, 2.55, 3.3, nogal, 'porton')
    box(W * 0.52, 3.55, 0.22, 3.05, 0.28, 0.38, cal)
    panel(W * 0.14, 1.65, 0.08, 1.75, 3.1, nogal, 'madera')
    // Balcón curvo blanco con balaustres sobre la esquina sur.
    box(W * 0.14, 4.24, 0.56, 2.55, 0.2, 1.1, cal)
    box(W * 0.14, 5.08, 0.96, 2.5, 0.14, 0.16, cal)
    for (let k = -4; k <= 4; k++) box(W * 0.14 + k * 0.26, 4.66, 0.96, 0.08, 0.78, 0.08, cal)
    void amarillo
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * b
    if (Math.abs(x - W * 0.52) > 1.8 && Math.abs(x - W * 0.14) > 1.5) {
      ventana(g, detalle, x, 2.35, 1.45, 1.65, nogal, 'visillo', 0.08, 2)
      if (!detalle) {
        // Frontón triangular blanco sobre cada ventana baja.
        quad([x - 0.96, 3.24, 0.22], [x + 0.96, 3.24, 0.22], [x, 3.66, 0.22], [x, 3.66, 0.22], cal)
      }
    }
    ventana(g, detalle, x, 5.9, 1.42, 1.85, nogal, 'visillo', 0.08, 2)
    ventana(g, detalle, x, 9.35, 1.38, 1.65, nogal, 'visillo', 0.08, 2)
    if (!detalle) {
      quad([x - 0.92, 6.9, 0.2], [x + 0.92, 6.9, 0.2], [x, 7.28, 0.2], [x, 7.28, 0.2], cal)
    }
  }
}

// Templo Parroquial Cristo Resucitado (acera oeste de Washington):
// nave blanca con cubierta inclinada de teja, arcos ojivales tras verja
// de piedra y torre campanario cuadrada al costado sur.
function iglesiaWashington(g, detalle) {
  const { W, H, box, band, panel, quad, label, arch } = g
  const techo = 0xa95243
  const piedra = 0x8f887d
  // Mirando hacia el oeste: x=0 es SUR (nave), centro-norte es torre, x=W es NORTE (portal).
  const torreX = W * 0.56
  const torreW = Math.min(4.6, W * 0.21)
  if (!detalle) {
    box(W * 0.25, 0.62, 0.14, W * 0.5, 1.24, 0.26, piedra)
    band(H - 0.15, 0.24, 0.34, cal)
    quad([0, H, 0.15], [W * 0.48, H, 0.15], [W * 0.48, H + 2.5, -3.2], [0, H + 2.5, -3.2], techo)
    // Tres ventanales arqueados en la nave blanca (lado sur).
    for (let i = 0; i < 3; i++) {
      const vx = W * (0.1 + i * 0.14)
      panel(vx, 2.85, 0.08, 1.4, 2.5, 0x2c3439, 'cristal')
      arch(vx, 4.1, 0.16, 0.72, 0.65, 0.18, 0x7d766c, 0x2c3439)
    }
    // Torre campanario cuadrada de 3 cuerpos.
    const torreH = 15.2
    box(torreX, torreH * 0.5, 0.05, torreW, torreH, 3.6, 0xede8dc)
    for (const ty of [7.6, 10.9, 14.9]) box(torreX, ty, 0.2, torreW + 0.34, 0.26, 3.9, cal)
    for (const s of lados) {
      const ax = torreX + s * torreW * 0.21
      panel(ax, 12.4, 1.88, torreW * 0.26, 1.9, 0x28292b)
      arch(ax, 13.35, 1.92, torreW * 0.13, 0.42, 0.12, cal, 0x28292b)
    }
    box(torreX, torreH + 0.72, 0.05, 0.12, 1.35, 0.12, metal)
    box(torreX, torreH + 0.92, 0.05, 0.72, 0.11, 0.12, metal)
    // Portal arqueado "TEMPLO PARROQUIAL CRISTO RESUCITADO" al norte (derecha).
    const px = W * 0.82
    box(px, 2.95, 0.16, 4.8, 5.9, 0.28, 0xeae5da)
    panel(px, 2.05, 0.32, 2.55, 3.55, 0x5c3728, 'porton')
    arch(px, 3.8, 0.36, 1.28, 1.0, 0.22, 0x7c746a, 0x4b2c20)
  } else {
    label('TEMPLO PARROQUIAL', W * 0.82, 5.45, 0.38, 4.1, 0.22, 0x383430)
    label('CRISTO RESUCITADO', W * 0.82, 5.16, 0.38, 4.2, 0.22, 0x383430)
    rejas(g, W * 0.25, 1.85, 0.22, W * 0.46, 1.25, metal)
  }
}

// Edificio institucional ladrillo/terracota y pilares crema al norte de la iglesia.
function ladrilloWashington(g, detalle) {
  const { W, H, box, band, panel } = g
  const vino = 0x995850
  const n = Math.max(4, Math.round(W / 3.4))
  const b = W / n
  if (!detalle) {
    band(0.45, 0.9, 0.08, 0xe8d99a)
    band(4.2, 0.34, 0.26, cal)
    band(H - 0.24, 0.48, 0.36, cal)
    for (let i = 0; i <= n; i++) box(i * b, H * 0.5, 0.16, 0.38, H, 0.3, cal)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 6.2, 0.06, b - 0.45, 3.6, vino, 'ladrillo')
      panel(x, 2.35, 0.06, b - 0.45, 2.9, vino, 'ladrillo')
    }
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * b
    ventana(g, detalle, x, 2.35, b * 0.54, 1.75, metal, 'oficina', 0.1, 3)
    ventana(g, detalle, x, 6.1, b * 0.54, 2.25, metal, 'oficina', 0.1, 3)
    if (detalle) rejas(g, x, 2.35, 0.18, b * 0.56, 1.75, metal)
  }
}

// Tramo norte oeste de Washington hasta Adolfo Mier: comercios bajos,
// agencia de viajes BoA y toldo rojo en la esquina.
function boaWashington(g, detalle) {
  const { W, H, box, band, panel, label, quad } = g
  // Mirando hacia el oeste: x=0 es SUR (clínica), centro es BoA, x=W es NORTE (toldo rojo).
  if (!detalle) {
    band(0.4, 0.8, 0.06, 0x9c988f)
    band(H - 0.12, 0.24, 0.22, 0xbab7ae)
    // Sector sur: clínica / ambulancia blanco con cruz roja.
    box(W * 0.2, H * 0.5, 0.06, W * 0.36, H, 0.08, 0xf3f2ee)
    panel(W * 0.2, 1.45, 0.1, W * 0.22, 2.6, 0x3b444a, 'porton')
    box(W * 0.33, 2.95, 0.13, 0.55, 0.18, 0.05, 0xc92828)
    box(W * 0.33, 2.95, 0.13, 0.18, 0.55, 0.05, 0xc92828)
    // Agencia BoA en el centro-norte.
    box(W * 0.54, 3.25, 0.16, W * 0.28, 0.92, 0.14, 0x1b4e8f)
    panel(W * 0.54, 1.48, 0.08, W * 0.24, 2.55, 0x2a4559, 'cristal')
    // Toldo rojo junto a la esquina norte (Adolfo Mier).
    quad([W * 0.72, 2.75, 0.08], [W * 0.94, 2.75, 0.08], [W * 0.94, 2.25, 1.05], [W * 0.72, 2.25, 1.05], 0xc92c29)
    panel(W * 0.83, 1.45, 0.08, W * 0.2, 2.55, 0x2f3538, 'cristal')
  } else {
    label('BoA', W * 0.54, 3.42, 0.25, 1.6, 0.44, 0xf2c53d)
    label('AGENCIA DE VIAJES', W * 0.54, 2.98, 0.25, 2.6, 0.18, cal)
  }
}

// Acera este de Washington (mitad sur): fachada lateral del Comando Departamental
// de Policía — muro crema con zócalo de ladrillo y grandes ventanales arqueados oscuros.
function comandoWashington(g, detalle) {
  const { W, H, box, band, panel, arch, label } = g
  const n = Math.max(5, Math.round(W / 5.4))
  const b = W / n
  if (!detalle) {
    band(0.62, 1.24, 0.12, 0xb98d62)
    band(H - 0.2, 0.36, 0.32, marfil)
    // Portón verde del Garaje Comando al norte (x = 0 lado norte mirando desde la calle es W derecha! Wait:
    // En acera este mirando hacia el este, izquierda = NORTE (x=0), derecha = SUR (x=W).)
    panel(W * 0.08, 1.95, 0.09, 3.8, 3.6, 0x1b4733, 'porton')
    for (let k = 0; k < 4; k++) {
      box(W * 0.15, 0.45 + k * 0.34, 0.16, 0.45, 0.17, 0.18, k % 2 ? 0x1e2022 : 0xebb924)
    }
    for (let i = 1; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 2.65, 0.09, b * 0.56, 2.85, 0x1d252b, 'espejo')
      arch(x, 4.05, 0.18, b * 0.28, 0.85, 0.2, 0xd8c8a2, 0x1d252b)
      box(x, 1.22, 0.18, b * 0.62, 0.14, 0.24, 0xcbb68e)
    }
  } else {
    label('POLICÍA BOLIVIANA', W * 0.56, 4.68, 0.18, 4.8, 0.24, 0x3b483b)
  }
}

// Esquina sureste de Washington y Adolfo Mier (envuelve ambas calles):
// casona crema-menta pálido con zócalo gris granítico alto, almohadillado
// horizontal y portón rojizo hacia Washington.
function mentaWashington(g, detalle) {
  const { W, H, box, band, panel } = g
  const zocalo = 0x676b6c
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(0.95, 1.9, 0.1, zocalo)
    for (let y = 2.4; y < H - 0.8; y += 0.72) band(y, 0.04, 0.06, 0xc7cfb2)
    band(4.45, 0.24, 0.28, cal)
    band(H - 0.18, 0.32, 0.36, cal)
    if (g.p.portonRojo) {
      panel(W * 0.68, 1.85, 0.12, 3.1, 3.45, 0x874535, 'porton')
    }
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * b
    if (!(g.p.portonRojo && Math.abs(x - W * 0.68) < 2.1)) {
      ventana(g, detalle, x, 2.95, 1.35, 1.75, cal, 'oficina', 0.09, 2)
    }
    ventana(g, detalle, x, 6.65, 1.35, 2.05, cal, 'oficina', 0.09, 2)
  }
}

// U.E. Juana Azurduy de Padilla (esquina NE de Washington y Adolfo Mier):
// 3 pisos amarillo crema pálido, planta baja azul vivo, ventanas azules
// con rejas y banderas bolivianas en el segundo piso.
function juanaAzurduy(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const azul = 0x1758a8
  const n = Math.max(4, Math.round(W / 4.0))
  const b = W / n
  if (!detalle) {
    band(1.82, 3.64, 0.08, azul)
    band(3.75, 0.24, 0.26, cal)
    band(7.35, 0.22, 0.24, cal)
    band(H - 0.16, 0.32, 0.36, cal)
    for (let i = 0; i <= n; i++) box(i * b, H * 0.5, 0.1, 0.28, H, 0.18, 0xdfd8aa)
    // Ingreso escolar en esquina oeste (x = 0 mirando desde Adolfo Mier hacia el norte).
    panel(W * 0.14, 1.65, 0.1, 2.8, 3.1, 0x202936, 'porton')
  } else {
    label('U.E. JUANA AZURDUY DE PADILLA', W * 0.52, 7.62, 0.26, Math.min(12.5, W * 0.72), 0.34, azul)
    for (const fx of [W * 0.28, W * 0.52, W * 0.76]) {
      box(fx, 6.2, 0.35, 0.04, 1.8, 0.04, metal)
      g.flag(fx, 6.65, 0.38, 1.05, 0.68, fx > W * 0.6 ? [0xb52334] : tricolor)
    }
  }
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * b
    if (i > 0) {
      ventana(g, detalle, x, 2.25, b * 0.58, 1.55, azul, 'oficina', 0.1, 3)
      if (detalle) rejas(g, x, 2.25, 0.18, b * 0.6, 1.58, metal)
    }
    ventana(g, detalle, x, 5.45, b * 0.58, 1.65, azul, 'oficina', 0.09, 3)
    ventana(g, detalle, x, 9.05, b * 0.58, 1.65, azul, 'oficina', 0.09, 3)
  }
}

// Fachada naranja-terracota "Departamental ... Oruro" en Adolfo Mier norte
// (entre Juana Azurduy y Banco Mercantil), con puertas turquesa y banderas.
function departamentalMier(g, detalle) {
  const { W, H, box, band, panel, label } = g
  const turquesa = 0x3b8686
  const n = Math.max(4, Math.round(W / 3.6))
  const b = W / n
  if (!detalle) {
    band(0.42, 0.84, 0.08, 0xa86442)
    band(H - 0.2, 0.36, 0.26, 0xe8a472)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      if (i % 2 === 0) panel(x, 1.55, 0.09, 1.55, 2.85, turquesa, 'madera')
      else {
        panel(x, 1.95, 0.09, 1.45, 1.75, 0x2c3e44, 'cristal')
        box(x, 1.05, 0.14, 1.65, 0.14, 0.18, turquesa)
      }
    }
  } else {
    label('DEPARTAMENTAL DE ORURO', W * 0.44, H - 0.85, 0.16, Math.min(9.5, W * 0.68), 0.34, 0x245a82)
    banderola(g, W * 0.78, 3.15, 'FOTO', 'agua')
    box(W * 0.52, 3.4, 0.32, 0.04, 1.6, 0.04, metal)
    g.flag(W * 0.52, 3.8, 0.35, 0.95, 0.62, tricolor)
  }
}

// Extensión neoclásica crema del Banco Mercantil Santa Cruz hacia Adolfo Mier oeste:
// arcos altos con rejas oscuras y zócalo gris piedra.
function bancoAnexoMier(g, detalle) {
  const { W, H, box, band, panel, arch } = g
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(0.68, 1.36, 0.12, 0x9aa096)
    band(5.85, 0.28, 0.36, marfil)
    band(H - 0.22, 0.38, 0.44, marfil)
    for (let i = 0; i <= n; i++) box(i * b, H * 0.5, 0.12, 0.32, H, 0.22, marfil)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * b
      panel(x, 2.85, 0.09, 1.85, 2.85, 0x24282b, 'cristal')
      arch(x, 4.25, 0.19, 0.92, 0.82, 0.2, marfil, 0x24282b)
    }
  } else {
    for (let i = 0; i < n; i++) rejas(g, (i + 0.5) * b, 2.85, 0.18, 1.85, 2.85, 0x222528)
  }
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, (i + 0.5) * b, 7.65, 1.55, 2.15, 0x5c4636, 'visillo', 0.1, 3)
  }
}

// Esquina suroeste de Adolfo Mier y Presidente Montes:
// edificio crema con arcos, cartel Reactiva TIC y el mural folclórico azul/amarillo.
function muralMier(g, detalle) {
  const { W, H, box, band, panel, label, quad, arch } = g
  if (!detalle) {
    band(0.55, 1.1, 0.08, 0x7c503a)
    band(4.6, 0.26, 0.32, cal)
    band(H - 0.18, 0.34, 0.38, cal)
    // En acera sur mirando al sur, izquierda (x=0) es ESTE (Presidente Montes) y derecha (x=W) es OESTE!
    // Mural colorido "EL PODER DE TUS BRAZOS ORURO" junto a la esquina este (Presidente Montes).
    const mx = W * 0.28
    const mw = W * 0.44
    panel(mx, 2.25, 0.11, mw, 3.1, 0x2f68b5)
    // Formas geométricas vivas del mural (cerro/sol amarillo, figura fucsia, diablo/careta dorada).
    quad([mx - mw * 0.45, 0.75, 0.14], [mx + mw * 0.1, 0.75, 0.14], [mx - mw * 0.05, 3.45, 0.14], [mx - mw * 0.45, 2.95, 0.14], 0xe8b62b)
    quad([mx - mw * 0.12, 0.75, 0.15], [mx + mw * 0.32, 0.75, 0.15], [mx + mw * 0.24, 2.7, 0.15], [mx - mw * 0.06, 2.45, 0.15], 0xd94b7a)
    quad([mx + mw * 0.18, 1.65, 0.16], [mx + mw * 0.44, 1.65, 0.16], [mx + mw * 0.4, 3.25, 0.16], [mx + mw * 0.22, 3.25, 0.16], 0xdf7c2e)
    // Panel Reactiva TIC más al oeste (derecha mirando al sur).
    panel(W * 0.76, 2.25, 0.11, W * 0.36, 3.0, 0xf2eee6)
    quad([W * 0.58, 0.8, 0.13], [W * 0.94, 0.8, 0.13], [W * 0.88, 1.75, 0.13], [W * 0.58, 2.15, 0.13], 0x8e2c2e)
    arch(W * 0.06, 2.9, 0.16, 0.65, 0.55, 0.15, cal, 0x2a2d30)
  } else {
    label('ORURO', W * 0.28, 0.96, 0.18, 3.2, 0.3, 0xf2d144)
    label('Reactiva TIC', W * 0.76, 2.68, 0.18, 3.4, 0.42, 0x70262b)
    label('PYMES - ORURO', W * 0.76, 2.08, 0.18, 2.6, 0.2, 0x8c3b2b)
  }
  const n = Math.max(3, Math.round(W / 4.2))
  for (let i = 0; i < n; i++) {
    ventana(g, detalle, W * (i + 0.5) / n, 6.45, 1.35, 1.9, 0x624432, 'visillo', 0.08, 2)
  }
}

// Esquina noroeste de Washington y Adolfo Mier (visible al fondo subiendo Washington):
// edificio de 4 pisos de ladrillo visto con ventanas oscuras y la torre blanca
// con franjas horizontales coral/rojas detrás.
function torreFranjas(g, detalle) {
  const { W, H, box, band, panel } = g
  const ladrillo = 0xa95b48
  const n = Math.max(3, Math.round(W / 4.2))
  const b = W / n
  if (!detalle) {
    band(1.85, 3.7, 0.06, 0xd8c8a8)
    for (let p = 0; p < 3; p++) {
      const y = 5.1 + p * 3.15
      band(y, 1.35, 0.12, ladrillo)
      panel(W * 0.5, y + 1.45, 0.08, W * 0.92, 1.65, 0x29333d, 'espejo')
    }
    band(H - 0.18, 0.34, 0.28, ladrillo)
    for (let i = 0; i <= n; i++) box(i * b, H * 0.5, 0.14, 0.32, H, 0.2, ladrillo)
    // Torre blanca con franjas horizontales coral/rojas que sobresale por detrás.
    if (g.p.torre) {
      const tx = W * 0.42
      const tw = Math.min(11.5, W * 0.62)
      box(tx, H + 5.8, -5.5, tw, 11.6, 6.8, 0xf2f0eb)
      for (const fy of [H + 2.0, H + 4.8, H + 7.6, H + 10.2]) {
        box(tx, fy, -5.5, tw + 0.14, 0.85, 6.94, 0xd95f52)
      }
    }
  }
  if (!g.p.torre) {
    for (let i = 0; i < n; i++) {
      ventana(g, detalle, (i + 0.5) * b, 2.0, b * 0.65, 2.5, metal, 'oficina', 0.1, 3)
    }
  } else {
    plantaBaja(g, detalle, g.p.locales, 3.55)
  }
}

export const edificiosWashington = {
  amarilloWashington,
  iglesiaWashington,
  ladrilloWashington,
  boaWashington,
  comandoWashington,
  mentaWashington,
  juanaAzurduy,
  departamentalMier,
  bancoAnexoMier,
  muralMier,
  torreFranjas,
}
