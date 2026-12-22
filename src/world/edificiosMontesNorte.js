import { ventana } from './carpinteria'
import { banderola } from './localesCentro'

const cal = 0xf4f0e4
const marfil = 0xe8ddc6
const nogal = 0x5c3626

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

// Las tres casonas de Cochabamba hacia La Plata y Soria Galvarro; las cuadras
// de Presidente Montes se rehicieron en fachadasMontesMercado.js.
export const edificiosMontesNorte = { pinkyCocha, farmaciaClaraCocha, pilarTurquesaCocha }
