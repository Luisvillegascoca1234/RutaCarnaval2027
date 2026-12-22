// Arte pintado en lienzo y placa conmemorativa para el Pasaje Panamericano
// junto a la Plaza Manuel de Castro y Padilla:
//  - Cara sur (hacia Bolívar): Mural del IV Centenario «Oruro, ayer, hoy y mañana»
//    (2006, Ricardo Rocha Guzmán y Jaime Calizaya Ajhuacho, auspiciado por COTEOR).
//  - Cara norte (hacia la plaza): Estandarte carmesí «1606 – Acta de Fundación de
//    la ciudad – 2006» con los cuatro retratos y dedicatoria de COTEOR Ltda.
//  - Placa de bronce del Monumento a la Mujer Boliviana (1977).
import * as T from 'three'
import { lazyCanvasTexture } from './gpuMemory'

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return [canvas, canvas.getContext('2d')]
}

// Retrato pictórico al óleo con modelado de claro-oscuro, facciones esculpidas y
// esfumado en la base para integrarse con el fondo del mural o del estandarte.
function drawPortrait(c, x, y, s, opts) {
  const {
    skin = '#d6a47e',
    hi = '#f0cba7',
    shadow = '#8b5739',
    deep = '#4e2d1d',
    hair = '#2e1d14',
    beard = false,
    cap = false,
    glasses = false,
    ruff = false,
    collar = null,
    coat = '#493125',
    facing = 1,
    female = false,
    fade = null,
  } = opts
  c.save()
  c.translate(x, y)
  c.scale(s, s)

  // Halo suave pictórico detrás del busto
  if (fade) {
    const aura = c.createRadialGradient(0, 8, 12, 0, 8, 56)
    aura.addColorStop(0, fade)
    aura.addColorStop(1, 'rgba(0,0,0,0)')
    c.fillStyle = aura
    c.beginPath()
    c.arc(0, 8, 56, 0, Math.PI * 2)
    c.fill()
  }

  // Hombros y ropaje con sombreado lateral y esfumado inferior pictórico
  const coatG = c.createLinearGradient(-34, 30, 34, 62)
  coatG.addColorStop(0, coat)
  coatG.addColorStop(0.55, coat)
  coatG.addColorStop(1, deep)
  c.fillStyle = coatG
  c.beginPath()
  c.moveTo(-34, 56)
  c.quadraticCurveTo(-29, 32, -10, 26)
  c.lineTo(10, 26)
  c.quadraticCurveTo(29, 32, 34, 56)
  c.closePath()
  c.fill()

  if (ruff) {
    for (let i = -5; i <= 5; i++) {
      c.fillStyle = i % 2 ? '#efe7d6' : '#d2c6b0'
      c.beginPath()
      c.ellipse(i * 4.2, 34 + Math.abs(i) * 0.65, 5.2, 4.0, i * 0.09, 0, Math.PI * 2)
      c.fill()
    }
  } else if (collar) {
    c.fillStyle = collar
    c.beginPath()
    c.moveTo(-13, 28)
    c.lineTo(-10, 44)
    c.lineTo(0, 50)
    c.lineTo(10, 44)
    c.lineTo(13, 28)
    c.closePath()
    c.fill()
    c.fillStyle = '#53433a'
    c.beginPath()
    c.moveTo(-4, 38)
    c.lineTo(0, 54)
    c.lineTo(4, 38)
    c.closePath()
    c.fill()
  }

  // Cuello modelado
  const neckG = c.createLinearGradient(-10, 20, 10, 20)
  neckG.addColorStop(0, shadow)
  neckG.addColorStop(0.5, skin)
  neckG.addColorStop(1, deep)
  c.fillStyle = neckG
  c.fillRect(-9.5, 18, 19, 16)
  // Sombra proyectada por la mandíbula
  c.fillStyle = 'rgba(46, 22, 14, 0.42)'
  c.beginPath()
  c.ellipse(0, 22, 11, 5.5, 0, 0, Math.PI * 2)
  c.fill()

  // Melena / volumen posterior del cabello
  c.fillStyle = hair
  c.beginPath()
  c.moveTo(-22, 8)
  c.bezierCurveTo(-26, -18, -16, -32, 0, -31)
  c.bezierCurveTo(16, -32, 26, -18, 22, 8)
  c.quadraticCurveTo(18, 24, 12, 24)
  c.lineTo(-12, 24)
  c.quadraticCurveTo(-18, 24, -22, 8)
  c.closePath()
  c.fill()
  if (female) {
    c.beginPath()
    c.ellipse(-18, 16, 9, 17, 0.14, 0, Math.PI * 2)
    c.ellipse(18, 16, 9, 17, -0.14, 0, Math.PI * 2)
    c.fill()
  }

  // Orejas
  c.fillStyle = shadow
  c.beginPath()
  c.ellipse(-18.5, 1, 3.6, 6.2, -0.1, 0, Math.PI * 2)
  c.ellipse(18.5, 1, 3.6, 6.2, 0.1, 0, Math.PI * 2)
  c.fill()

  // Cráneo y mandíbula esculpida (óvalo alargado clásico, pómulos y mentón fino)
  const faceG = c.createRadialGradient(-5 * facing, -10, 3, 2 * facing, 2, 31)
  faceG.addColorStop(0, hi)
  faceG.addColorStop(0.45, skin)
  faceG.addColorStop(0.82, shadow)
  faceG.addColorStop(1, deep)
  c.fillStyle = faceG
  c.beginPath()
  c.moveTo(-17.5, -7)
  c.bezierCurveTo(-18, -24, -10, -29.5, 0, -29.5)
  c.bezierCurveTo(10, -29.5, 18, -24, 17.5, -7)
  c.bezierCurveTo(17, 7, 11, 20.5, 0, 24.5)
  c.bezierCurveTo(-11, 20.5, -17, 7, -17.5, -7)
  c.closePath()
  c.fill()

  // Pómulos, cuencas oculares y sombra lateral de la nariz
  c.fillStyle = 'rgba(54, 28, 16, 0.28)'
  c.beginPath()
  c.ellipse(-6.8 + 2.2 * facing, -3.5, 5.8, 3.2, 0, 0, Math.PI * 2)
  c.ellipse(6.8 + 2.2 * facing, -3.5, 5.8, 3.2, 0, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = 'rgba(248, 224, 188, 0.22)'
  c.beginPath()
  c.ellipse(-8.0 + 1.5 * facing, 3.2, 4.8, 3.0, -0.2, 0, Math.PI * 2)
  c.ellipse(8.0 + 1.5 * facing, 3.2, 4.8, 3.0, 0.2, 0, Math.PI * 2)
  c.fill()

  // Gorra / birrete colonial o peinado con pinceladas de luz
  if (cap) {
    const capG = c.createLinearGradient(-24, -32, 22, -12)
    capG.addColorStop(0, '#444852')
    capG.addColorStop(0.5, '#202229')
    capG.addColorStop(1, '#121318')
    c.fillStyle = capG
    c.beginPath()
    c.ellipse(0, -21, 25.5, 11.5, -0.07 * facing, 0, Math.PI * 2)
    c.fill()
    c.strokeStyle = 'rgba(185, 192, 202, 0.32)'
    c.lineWidth = 1.6
    c.beginPath()
    c.arc(-3 * facing, -22, 16, Math.PI * 1.05, Math.PI * 1.85)
    c.stroke()
  } else {
    c.fillStyle = hair
    c.beginPath()
    c.moveTo(-18.5, -8)
    c.bezierCurveTo(-20, -25, -10, -32, 0.5, -31)
    c.bezierCurveTo(12, -31.5, 20, -23, 18.5, -8)
    c.quadraticCurveTo(12, -18.5, 2, -19.5)
    c.quadraticCurveTo(-11, -19.5, -18.5, -8)
    c.closePath()
    c.fill()
    // Mechones iluminados al óleo
    c.strokeStyle = 'rgba(176, 146, 108, 0.3)'
    c.lineWidth = 1.4
    for (let k = -9; k <= 9; k += 4.5) {
      c.beginPath()
      c.moveTo(k - 3.5, -26)
      c.quadraticCurveTo(k, -22, k + 3.5, -18)
      c.stroke()
    }
  }

  // Cejas, párpados, iris y brillo ocular (escala naturalista al óleo)
  const ex = 2.2 * facing
  for (const dx of [-6.6, 6.6]) {
    c.strokeStyle = hair
    c.lineWidth = 1.9
    c.beginPath()
    c.moveTo(ex + dx - 4.0, -7.4)
    c.quadraticCurveTo(ex + dx, -9.4, ex + dx + 4.0, -7.0)
    c.stroke()
    c.fillStyle = '#ddd3c2'
    c.beginPath()
    c.ellipse(ex + dx, -3.6, 3.0, 1.5, 0, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#241711'
    c.beginPath()
    c.arc(ex + dx + 0.4 * facing, -3.6, 1.35, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#f2e8d8'
    c.beginPath()
    c.arc(ex + dx - 0.4, -4.1, 0.42, 0, Math.PI * 2)
    c.fill()
    c.strokeStyle = deep
    c.lineWidth = 1.15
    c.beginPath()
    c.moveTo(ex + dx - 3.3, -3.9)
    c.quadraticCurveTo(ex + dx, -5.6, ex + dx + 3.3, -3.9)
    c.stroke()
  }
  if (glasses) {
    c.strokeStyle = '#3c342b'
    c.lineWidth = 1.4
    c.strokeRect(ex - 11.8, -6.8, 9, 7.2)
    c.strokeRect(ex + 2.8, -6.8, 9, 7.2)
    c.beginPath()
    c.moveTo(ex - 2.8, -3.4)
    c.lineTo(ex + 2.8, -3.4)
    c.stroke()
  }

  // Puente nasal con luz y sombra lateral
  c.strokeStyle = hi
  c.lineWidth = 1.8
  c.beginPath()
  c.moveTo(ex - 0.6 * facing, -5.5)
  c.lineTo(ex + 1.2 * facing, 5.0)
  c.stroke()
  c.strokeStyle = shadow
  c.lineWidth = 1.5
  c.beginPath()
  c.moveTo(ex + 1.4 * facing, -4.5)
  c.lineTo(ex + 2.8 * facing, 5.2)
  c.quadraticCurveTo(ex, 7.6, ex - 2.6 * facing, 5.6)
  c.stroke()

  // Barba y bigote (estilo siglo XVII)
  if (beard) {
    const bG = c.createLinearGradient(0, 6, 0, 29)
    bG.addColorStop(0, hair)
    bG.addColorStop(1, '#180f0a')
    c.fillStyle = bG
    c.beginPath()
    c.moveTo(-16.5, 4)
    c.bezierCurveTo(-17, 19, -8, 28, 0, 29.5)
    c.bezierCurveTo(8, 28, 17, 19, 16.5, 4)
    c.quadraticCurveTo(10, 12, 0, 11.5)
    c.quadraticCurveTo(-10, 12, -16.5, 4)
    c.closePath()
    c.fill()
    // Bigote cincelado
    c.strokeStyle = '#1d120c'
    c.lineWidth = 2.6
    c.beginPath()
    c.moveTo(ex - 8.5, 11.5)
    c.quadraticCurveTo(ex, 8.2, ex + 8.5, 11.5)
    c.stroke()
  }

  // Labios modelados
  c.fillStyle = female ? '#a24642' : '#85463b'
  c.beginPath()
  c.ellipse(ex, 13.6, 5.2, 1.8, 0, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = deep
  c.lineWidth = 1.0
  c.beginPath()
  c.moveTo(ex - 5.2, 13.6)
  c.quadraticCurveTo(ex, 14.5, ex + 5.2, 13.6)
  c.stroke()

  c.restore()
}

// Puma andino rugiendo (figura característica junto al rostro indígena Uru)
function drawPuma(c, x, y, s, stony = false) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  const fur = stony ? '#9d937e' : '#a9825c',
    dark = stony ? '#5c5446' : '#65442b',
    hi = stony ? '#c2b9a4' : '#cfa87e'
  // Cuello y cráneo felino esculpido en piedra/ocre
  const g = c.createRadialGradient(-4, -4, 4, 0, 2, 34)
  g.addColorStop(0, hi)
  g.addColorStop(0.65, fur)
  g.addColorStop(1, dark)
  c.fillStyle = g
  c.beginPath()
  c.ellipse(0, 2, 26, 20, -0.15, 0, Math.PI * 2)
  c.fill()
  // Orejas redondeadas echadas atrás
  c.fillStyle = dark
  c.beginPath()
  c.ellipse(-18, -14, 7, 5.5, -0.5, 0, Math.PI * 2)
  c.ellipse(-2, -16, 7, 5.5, -0.2, 0, Math.PI * 2)
  c.fill()
  // Hocico abierto rugiendo
  c.fillStyle = fur
  c.beginPath()
  c.ellipse(18, -2, 13, 8, 0.1, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = stony ? '#3f201e' : '#4e1918'
  c.beginPath()
  c.ellipse(19, 8, 12, 8.5, 0.15, 0, Math.PI * 2)
  c.fill()
  // Lengua y colmillos
  c.fillStyle = '#8b3536'
  c.beginPath()
  c.ellipse(18, 11, 7, 3.5, 0.1, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#e8e0cf'
  for (const [tx, ty, dir] of [
    [25, 2, 1],
    [14, 2, 1],
    [24, 15, -1],
    [14, 15, -1],
  ]) {
    c.beginPath()
    c.moveTo(tx - 2, ty)
    c.lineTo(tx, ty + 4.8 * dir)
    c.lineTo(tx + 2, ty)
    c.closePath()
    c.fill()
  }
  // Nariz y ojo fiero
  c.fillStyle = '#2d1c16'
  c.beginPath()
  c.ellipse(27, -4, 4, 2.8, 0.1, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = stony ? '#d4c390' : '#e8c456'
  c.beginPath()
  c.ellipse(7, -6, 3.4, 2.0, -0.2, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#1b110d'
  c.beginPath()
  c.arc(7.5, -6, 1.3, 0, Math.PI * 2)
  c.fill()
  c.restore()
}

// Cara SUR (hacia calle Bolívar): Mural «Oruro, ayer, hoy y mañana» (8m x 3m)
function drawSouthMural() {
  return lazyCanvasTexture(
    () => {
      const [canvas, c] = makeCanvas(1024, 384)

  // 1. Fondo pictórico andino (cielo azulado al amanecer sobre cerros y horizonte)
  const sky = c.createLinearGradient(0, 0, 1024, 290)
  sky.addColorStop(0, '#c7b888')
  sky.addColorStop(0.28, '#9eb5c4')
  sky.addColorStop(0.58, '#87adc7')
  sky.addColorStop(0.84, '#6d94b5')
  sky.addColorStop(1, '#587fa0')
  c.fillStyle = sky
  c.fillRect(0, 0, 1024, 384)

  // Resplandor cálido dorado central
  const glow = c.createRadialGradient(480, 155, 25, 480, 175, 420)
  glow.addColorStop(0, 'rgba(248, 224, 158, 0.85)')
  glow.addColorStop(0.55, 'rgba(224, 177, 114, 0.45)')
  glow.addColorStop(1, 'rgba(128, 92, 62, 0.1)')
  c.fillStyle = glow
  c.fillRect(0, 0, 1024, 384)

  // Silueta de serranía altiplánica y ciudad moderna al fondo derecho
  c.fillStyle = 'rgba(84, 106, 130, 0.48)'
  c.beginPath()
  c.moveTo(0, 108)
  c.lineTo(130, 74)
  c.lineTo(250, 96)
  c.lineTo(395, 78)
  c.lineTo(540, 102)
  c.lineTo(680, 72)
  c.lineTo(830, 88)
  c.lineTo(1024, 62)
  c.lineTo(1024, 210)
  c.lineTo(0, 210)
  c.closePath()
  c.fill()

  // Arquitectura futurista / moderna en el cielo central-derecho («mañana»)
  c.fillStyle = 'rgba(205, 218, 228, 0.38)'
  for (const [bx, by, bw, bh] of [
    [545, 26, 26, 72],
    [575, 16, 32, 84],
    [612, 34, 22, 66],
    [640, 20, 38, 78],
    [682, 40, 26, 60],
  ]) {
    c.fillRect(bx, by, bw, bh)
  }

  // 2. Estratos minerales de tierra rojiza y raíces a lo largo de la base
  const earth = c.createLinearGradient(0, 265, 0, 384)
  earth.addColorStop(0, '#c6935d')
  earth.addColorStop(0.45, '#9d6642')
  earth.addColorStop(0.8, '#6e4532')
  earth.addColorStop(1, '#4c3227')
  c.fillStyle = earth
  c.fillRect(0, 275, 1024, 109)

  // Ondas pictóricas minerales en la franja inferior
  for (let i = 0; i < 6; i++) {
    c.strokeStyle = ['#d9a667', '#b45c3c', '#7c4e38', '#4f6d73', '#c88d52', '#8f523a'][i]
    c.lineWidth = 7 - i * 0.7
    c.beginPath()
    for (let x = 0; x <= 1024; x += 32) {
      const y = 315 + i * 11 + Math.sin(x * 0.011 + i * 1.1) * 9
      if (x === 0) c.moveTo(x, y)
      else c.lineTo(x, y)
    }
    c.stroke()
  }

  // 3. Extremo superior izquierdo: Virgen del Socavón y santuario / carnaval
  const halo = c.createRadialGradient(54, 48, 4, 54, 48, 42)
  halo.addColorStop(0, 'rgba(255, 240, 178, 0.95)')
  halo.addColorStop(1, 'rgba(255, 220, 130, 0)')
  c.fillStyle = halo
  c.beginPath()
  c.arc(54, 48, 42, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#b93433'
  c.beginPath()
  c.moveTo(54, 24)
  c.lineTo(36, 78)
  c.lineTo(72, 78)
  c.closePath()
  c.fill()
  c.fillStyle = '#255c82'
  c.beginPath()
  c.moveTo(54, 32)
  c.lineTo(44, 76)
  c.lineTo(64, 76)
  c.closePath()
  c.fill()
  c.fillStyle = '#efd2b0'
  c.beginPath()
  c.arc(54, 26, 6.5, 0, Math.PI * 2)
  c.fill()

  // Templo colonial del Socavón / portada de piedra a la izquierda
  c.fillStyle = '#e7d8bc'
  c.fillRect(88, 48, 128, 42)
  c.fillRect(102, 24, 18, 56)
  c.fillStyle = '#c59d6c'
  c.beginPath()
  c.moveTo(102, 24)
  c.lineTo(111, 10)
  c.lineTo(120, 24)
  c.closePath()
  c.fill()

  // Portada de piedra barroca abajo a la izquierda
  c.fillStyle = '#d7c3a1'
  c.fillRect(14, 212, 72, 78)
  c.fillStyle = '#5c4636'
  c.beginPath()
  c.arc(50, 268, 14, Math.PI, Math.PI * 2)
  c.lineTo(64, 290)
  c.lineTo(36, 290)
  c.closePath()
  c.fill()
  c.fillStyle = '#a44835'
  c.beginPath()
  c.moveTo(8, 215)
  c.lineTo(50, 188)
  c.lineTo(92, 215)
  c.closePath()
  c.fill()

  // Árbol retorcido y jinete al galope (izquierda media)
  c.strokeStyle = '#75533a'
  c.lineWidth = 14
  c.beginPath()
  c.moveTo(175, 320)
  c.quadraticCurveTo(172, 245, 205, 195)
  c.stroke()
  c.lineWidth = 8
  c.beginPath()
  c.moveTo(178, 250)
  c.quadraticCurveTo(148, 210, 128, 195)
  c.stroke()
  c.fillStyle = '#8b4e30'
  c.beginPath()
  c.ellipse(215, 168, 34, 16, -0.25, 0, Math.PI * 2)
  c.fill()
  c.beginPath()
  c.ellipse(246, 148, 14, 8, -0.5, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#4a3529'
  c.fillRect(204, 128, 15, 26)
  c.fillStyle = '#d7a580'
  c.beginPath()
  c.arc(212, 122, 7, 0, Math.PI * 2)
  c.fill()

  // 4. Trío de intelectuales / figuras históricas a la izquierda del centro
  drawPortrait(c, 200, 118, 0.72, {
    skin: '#d9b292',
    hair: '#695343',
    glasses: true,
    coat: '#86715b',
    female: true,
  })
  drawPortrait(c, 260, 114, 0.76, {
    skin: '#cfa17d',
    hair: '#4a3022',
    beard: true,
    coat: '#463228',
    collar: '#e8e0cf',
  })
  drawPortrait(c, 315, 120, 0.72, {
    skin: '#e0bc9d',
    hair: '#4a3428',
    female: true,
    coat: '#b6977d',
  })

  drawPortrait(c, 42, 155, 0.56, { skin: '#d8ae8b', hair: '#38251a', beard: true, ruff: true, coat: '#493129' })
  drawPortrait(c, 96, 155, 0.56, { skin: '#d6aa86', hair: '#2e2018', beard: true, ruff: true, coat: '#543b2c' })

  // 5. FOCO CENTRAL: Arcoíris tricolor y Faro de Conchupata
  const arcCx = 602,
    arcCy = 158
  for (const [r, col, w] of [
    [82, '#c82b2e', 11],
    [71, '#e89b2d', 11],
    [60, '#f0d23c', 11],
    [49, '#2e914e', 11],
    [38, '#2b6ea3', 8],
  ]) {
    c.strokeStyle = col
    c.lineWidth = w
    c.beginPath()
    c.arc(arcCx, arcCy, r, Math.PI * 0.85, Math.PI * 1.65)
    c.stroke()
  }

  c.fillStyle = '#9aa8a6'
  c.beginPath()
  c.moveTo(618, 92)
  c.lineTo(632, 92)
  c.lineTo(646, 212)
  c.lineTo(604, 212)
  c.closePath()
  c.fill()
  c.fillStyle = '#d8dfd7'
  c.fillRect(622, 74, 6, 22)

  // Fundador alzando el estandarte rojo
  c.fillStyle = '#334152'
  c.fillRect(500, 166, 22, 42)
  c.beginPath()
  c.moveTo(500, 174)
  c.lineTo(474, 206)
  c.lineTo(504, 202)
  c.closePath()
  c.fill()
  c.fillStyle = '#d7a882'
  c.beginPath()
  c.arc(512, 156, 8, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = '#6c5334'
  c.lineWidth = 2.4
  c.beginPath()
  c.moveTo(530, 225)
  c.lineTo(578, 162)
  c.stroke()
  c.fillStyle = '#c42e35'
  c.beginPath()
  c.moveTo(578, 162)
  c.lineTo(614, 178)
  c.lineTo(568, 198)
  c.closePath()
  c.fill()

  // Gran busto superior: Sebastián Pagador
  drawPortrait(c, 444, 102, 1.38, {
    skin: '#cfa07b',
    shadow: '#8f5d3e',
    hair: '#694731',
    coat: '#b88454',
    facing: 1,
  })

  // Gran busto central en primer plano: Don Manuel de Castro y Padilla (frente despejada y barba)
  drawPortrait(c, 386, 192, 1.48, {
    skin: '#cfa47e',
    hi: '#e7c39c',
    shadow: '#805236',
    hair: '#281a12',
    beard: true,
    cap: false,
    ruff: true,
    coat: '#2b4d46',
    facing: -1,
  })

  // Mineros con cascos y fogata/estrella luminosa debajo del centro
  const fire = c.createRadialGradient(574, 286, 4, 574, 286, 42)
  fire.addColorStop(0, 'rgba(255, 244, 184, 0.92)')
  fire.addColorStop(0.55, 'rgba(238, 166, 78, 0.55)')
  fire.addColorStop(1, 'rgba(180, 92, 48, 0)')
  c.fillStyle = fire
  c.beginPath()
  c.arc(574, 286, 42, 0, Math.PI * 2)
  c.fill()
  for (const [mx, my, col] of [
    [522, 266, '#708496'],
    [556, 245, '#b64a3e'],
    [586, 246, '#b64a3e'],
    [614, 250, '#a6433c'],
  ]) {
    c.fillStyle = col
    c.beginPath()
    c.ellipse(mx, my + 12, 11, 16, 0, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#e6c25b'
    c.beginPath()
    c.arc(mx, my - 5, 8, Math.PI, Math.PI * 2)
    c.fill()
  }

  // 6. Mitad derecha: Sacerdote, rostro indígena Uru, puma y llama
  c.fillStyle = '#e5dcc8'
  c.fillRect(686, 165, 36, 56)
  c.fillStyle = '#c24339'
  c.fillRect(700, 165, 8, 56)
  c.fillStyle = '#d3a682'
  c.beginPath()
  c.arc(704, 155, 8, 0, Math.PI * 2)
  c.fill()

  drawPortrait(c, 796, 102, 1.32, {
    skin: '#ad7a53',
    shadow: '#6e472d',
    hair: '#322015',
    coat: '#9b7b58',
    facing: -1,
  })
  drawPuma(c, 858, 134, 0.88, false)

  // Altiplano dorado y serranía cálida con siluetas ecuestres («Oruro, mañana»)
  const mesa = c.createLinearGradient(875, 76, 1020, 175)
  mesa.addColorStop(0, '#d8aa72')
  mesa.addColorStop(0.55, '#bd8351')
  mesa.addColorStop(1, '#8c5a39')
  c.fillStyle = mesa
  c.beginPath()
  c.moveTo(868, 174)
  c.quadraticCurveTo(912, 126, 958, 118)
  c.quadraticCurveTo(992, 112, 1024, 134)
  c.lineTo(1024, 186)
  c.lineTo(868, 186)
  c.closePath()
  c.fill()
  // Destello blanco/dorado de arquitectura contemporánea y jinetes lejanos en la meseta
  c.fillStyle = 'rgba(246, 236, 206, 0.62)'
  c.beginPath()
  c.moveTo(912, 146)
  c.lineTo(932, 106)
  c.lineTo(944, 146)
  c.closePath()
  c.fill()
  c.fillStyle = '#5c4130'
  for (const [hx, hy] of [
    [968, 96],
    [986, 92],
    [1002, 102],
  ]) {
    c.beginPath()
    c.ellipse(hx, hy + 8, 8, 4.5, -0.1, 0, Math.PI * 2)
    c.fill()
    c.fillRect(hx - 2, hy - 4, 4, 10)
  }

  drawPortrait(c, 830, 208, 1.24, {
    skin: '#c48f68',
    shadow: '#7c4f34',
    hair: '#2a1c14',
    collar: '#ece7da',
    coat: '#a58c78',
    facing: 1,
  })
  drawPortrait(c, 902, 202, 0.78, { skin: '#b58462', hair: '#402c20', beard: true, coat: '#635348' })
  drawPortrait(c, 938, 250, 0.72, { skin: '#d0a886', hair: '#75685a', glasses: true, coat: '#766151' })
  drawPortrait(c, 978, 252, 0.74, { skin: '#cf9f7c', hair: '#3b291f', coat: '#6d503d' })

  c.fillStyle = 'rgba(244, 232, 204, 0.08)'
  c.fillRect(0, 0, 1024, 384)
  c.strokeStyle = 'rgba(42, 30, 22, 0.35)'
  c.lineWidth = 6
  c.strokeRect(3, 3, 1018, 378)
      return canvas
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
    },
  )
}

// Cara NORTE (hacia Plaza Manuel de Castro y Padilla):
// Estandarte carmesí «1606 – Acta de Fundación de la ciudad – 2006» / COTEOR Ltda.
function drawNorthBanner() {
  return lazyCanvasTexture(
    () => {
      const [canvas, c] = makeCanvas(1024, 384)

  // Fondo rojo carmesí institucional (idéntico a la fotografía del Pasaje Panamericano)
  const bg = c.createLinearGradient(0, 0, 1024, 384)
  bg.addColorStop(0, '#9a1826')
  bg.addColorStop(0.5, '#ae1f2e')
  bg.addColorStop(1, '#861522')
  c.fillStyle = bg
  c.fillRect(0, 0, 1024, 384)

  const vig = c.createRadialGradient(512, 192, 180, 512, 192, 580)
  vig.addColorStop(0, 'rgba(255,255,255,0.06)')
  vig.addColorStop(1, 'rgba(38,4,8,0.34)')
  c.fillStyle = vig
  c.fillRect(0, 0, 1024, 384)

  // Cuatro retratos pictóricos grandes en las esquinas (tonos óleo ocre/oliva/piedra como en foto real)
  // Arriba izquierda: Sebastián Pagador
  drawPortrait(c, 134, 122, 1.82, {
    skin: '#b7946a',
    hi: '#d7ba90',
    shadow: '#735334',
    deep: '#3a2617',
    hair: '#4f3522',
    coat: '#6c4728',
    collar: '#d8cfb8',
    facing: 1,
    fade: 'rgba(65, 10, 14, 0.38)',
  })
  // Abajo izquierda: Don Manuel de Castro y Padilla (frente despejada y barba, sin boina)
  drawPortrait(c, 84, 290, 1.78, {
    skin: '#bea180',
    hi: '#dcc29e',
    shadow: '#76563b',
    deep: '#362317',
    hair: '#241710',
    beard: true,
    cap: false,
    collar: '#e0d8c6',
    coat: '#262d32',
    facing: -1,
    fade: 'rgba(42, 8, 12, 0.4)',
  })
  // Arriba derecha: Rostro indígena Uru y puma esculpidos en tono pétreo ocre-gris
  drawPortrait(c, 856, 100, 1.72, {
    skin: '#b7ab94',
    hi: '#d8cfbc',
    shadow: '#7c705b',
    deep: '#453d30',
    hair: '#695f4d',
    coat: '#8b7e68',
    facing: -1,
    fade: 'rgba(60, 12, 16, 0.36)',
  })
  drawPuma(c, 918, 152, 1.15, true)
  // Abajo derecha: Tomás Barrón / patriota orureño
  drawPortrait(c, 922, 292, 1.82, {
    skin: '#b69870',
    hi: '#d5bc92',
    shadow: '#6f5537',
    deep: '#362618',
    hair: '#241812',
    collar: '#e5dfd1',
    coat: '#767468',
    facing: -1,
    fade: 'rgba(45, 8, 12, 0.4)',
  })

  // Encabezado: 1606   Acta de Fundación de la ciudad   2006
  c.fillStyle = '#f4e3c4'
  c.textAlign = 'left'
  c.font = 'bold 34px Georgia, serif'
  c.fillText('1606', 216, 48)

  c.textAlign = 'right'
  c.fillText('2006', 796, 48)

  c.textAlign = 'center'
  c.font = 'italic bold 30px Georgia, serif'
  c.fillStyle = '#f8e9cb'
  c.fillText('Acta de Fundación de la ciudad', 506, 46)

  // Extracto caligráfico del Acta de Fundación (1 de noviembre de 1606)
  c.fillStyle = '#f6ebd7'
  c.font = 'italic 14.5px Georgia, serif'
  const acta = [
    'En el asiento minero de San Miguel de Oruro, miércoles primero, día del mes de noviembre, año de nuestra redención',
    'mil seiscientos y seis, el Señor Licenciado Don Manuel de Castro y Padilla, del consejo del Rey Nuestro Señor, en su',
    'cancillería Real de la Plata, poblador y fundador de este dicho asiento, salió de la casa de su morada y con el',
    'acompañamiento del Capitán Francisco Roco de Villagutiérrez, Corregidor y Justicia Mayor de la provincia de Paria,',
    'y de muchos vecinos y moradores, estandartes y habitantes en él, fue a la Iglesia Mayor, a donde se dijo la Misa del',
    'Espíritu Santo cantada, y hubo un sermón; después de dicho oficio, bajó del Altar Mayor el sacerdote que la dijo, al',
    'lugar donde estaba puesto el sitial con una sobremesa de damasco carmesí y una almohada de terciopelo carmesí encima',
    'de él y otra a los pies, donde el dicho sacerdote, con el misal en la mano abierto y el dicho Licenciado Don Manuel de',
    'Castro y Padilla hincado de rodillas le tomó el siguiente juramento...',
  ]
  acta.forEach((line, i) => c.fillText(line, 512, 86 + i * 19.5, 575))

  c.font = 'italic bold 16px Georgia, serif'
  c.fillStyle = '#faf0d7'
  c.textAlign = 'left'
  c.fillText('Castro y Padilla dijo:', 224, 274)
  c.font = 'italic 15.5px Georgia, serif'
  c.fillText('«La muy noble y leal Villa de San Felipe de Austria, por el Rey Don Felipe, nuestro Señor y por sus sucesores', 252, 294, 545)
  c.fillText('en la Corona de Castilla, León y el Perú... ¡Que Dios guarde muchos años!»', 298, 313, 505)

  // Logotipo COTEOR (óvalo y letras azul real con filete claro para contraste)
  c.strokeStyle = '#c8d9f0'
  c.lineWidth = 4.5
  c.beginPath()
  c.ellipse(244, 344, 50, 20, -0.1, 0, Math.PI * 2)
  c.stroke()
  c.strokeStyle = '#14386c'
  c.lineWidth = 3
  c.stroke()
  c.textAlign = 'center'
  c.font = 'bold 28px Arial, sans-serif'
  c.strokeStyle = 'rgba(245, 238, 224, 0.55)'
  c.lineWidth = 2.5
  c.strokeText('COTEOR', 298, 353)
  c.fillStyle = '#123261'
  c.fillText('COTEOR', 298, 353)

  // Dedicatoria institucional
  c.textAlign = 'left'
  c.fillStyle = '#ffffff'
  c.font = 'bold 18px Arial, sans-serif'
  c.fillText('Nuestro homenaje al IV centenario de fundación de la ciudad de Oruro', 378, 342, 438)
  c.font = 'bold 17px Arial, sans-serif'
  c.fillStyle = '#f6e7c8'
  c.fillText('COOPERATIVA DE TELECOMUNICACIONES DE ORURO LTDA.', 378, 364, 438)

  c.strokeStyle = 'rgba(42, 10, 14, 0.55)'
  c.lineWidth = 5
  c.strokeRect(2.5, 2.5, 1019, 379)
      return canvas
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
    },
  )
}

// Placa de bronce del pedestal del Monumento a la Mujer Boliviana (1977)
function drawWomanPlaque() {
  return lazyCanvasTexture(
    () => {
      const [canvas, c] = makeCanvas(512, 384)
  const g = c.createLinearGradient(0, 0, 512, 384)
  g.addColorStop(0, '#a8843f')
  g.addColorStop(0.5, '#8a682c')
  g.addColorStop(1, '#684c1d')
  c.fillStyle = g
  c.fillRect(0, 0, 512, 384)

  c.strokeStyle = '#dfbe74'
  c.lineWidth = 14
  c.strokeRect(14, 14, 484, 356)
  c.strokeStyle = '#4e3714'
  c.lineWidth = 4
  c.strokeRect(26, 26, 460, 332)

  c.fillStyle = '#f6e1a6'
  c.textAlign = 'center'
  c.font = 'bold 22px Georgia, serif'
  const lines = [
    'LA FEDERACIÓN DE LAS',
    'ASOCIACIONES CRISTIANAS',
    'FEMENINAS DE BOLIVIA',
    'EN HOMENAJE A LA MÁS BELLA',
    'CREACIÓN DEL SUPREMO HACEDOR',
  ]
  lines.forEach((l, i) => c.fillText(l, 256, 86 + i * 38, 430))
  c.font = 'bold 34px Georgia, serif'
  c.fillStyle = '#fff0be'
  c.fillText('— LA MUJER —', 256, 304)
  c.font = 'bold 20px Georgia, serif'
  c.fillStyle = '#e5c67a'
  c.fillText('ORURO · 1977', 256, 342)
      return canvas
    },
    (tex) => {
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
    },
  )
}

// Escultura en bronce patinado del Monumento a la Mujer Boliviana (1977)
// modelada con superficies suaves de revolución y curvas tubulares (sin facetas).
function buildWomanStatue(holder, x, baseY, z) {
  const g = new T.Group()
  g.position.set(x, baseY, z)

  const bronze = new T.MeshStandardMaterial({
    color: 0x9c7a40,
    metalness: 0.56,
    roughness: 0.36,
  })
  const bronzeDark = new T.MeshStandardMaterial({
    color: 0x674e26,
    metalness: 0.52,
    roughness: 0.44,
  })
  const bronzeHi = new T.MeshStandardMaterial({
    color: 0xb79352,
    metalness: 0.6,
    roughness: 0.3,
  })

  const add = (geo, mat, pos = null, scale = null, rot = null) => {
    const m = new T.Mesh(geo, mat)
    if (pos) m.position.set(...pos)
    if (scale) m.scale.set(...scale)
    if (rot) m.rotation.set(...rot)
    m.castShadow = true
    m.receiveShadow = true
    g.add(m)
    return m
  }
  const limb = (pts, r, mat = bronze) => {
    const curve = new T.CatmullRomCurve3(pts.map((q) => new T.Vector3(...q)))
    return add(new T.TubeGeometry(curve, 14, r, 10, false), mat)
  }

  // Peana circular de bronce
  add(new T.CylinderGeometry(0.28, 0.31, 0.08, 20), bronzeDark, [0, 0.04, 0])

  // Pierna derecha (+x, apoyo erguido) y pierna izquierda (-x, flexionada ligeramente hacia atrás)
  limb(
    [
      [0.08, 0.07, -0.02],
      [0.085, 0.36, -0.045],
      [0.08, 0.72, -0.02],
    ],
    0.056,
    bronze,
  )
  limb(
    [
      [-0.08, 0.14, 0.15],
      [-0.1, 0.42, 0.02],
      [-0.075, 0.72, 0.0],
    ],
    0.053,
    bronze,
  )
  add(new T.SphereGeometry(0.052, 10, 8), bronze, [0.08, 0.09, -0.05], [0.9, 0.55, 1.5])
  add(new T.SphereGeometry(0.048, 10, 8), bronze, [-0.08, 0.13, 0.17], [0.85, 0.55, 1.4])

  // Cuerpo estilizado con túnica drapeada ceñida (perfil continuo de revolución)
  const profile = [
    [0.11, 0.56],
    [0.155, 0.68],
    [0.18, 0.8],
    [0.145, 0.92],
    [0.105, 1.03],
    [0.135, 1.15],
    [0.155, 1.24],
    [0.14, 1.32],
    [0.068, 1.36],
    [0.048, 1.45],
  ].map(([r, y]) => new T.Vector2(r, y))
  add(new T.LatheGeometry(profile, 22), bronze, [0, 0, -0.01], [1.0, 1.0, 0.74])

  // Relieve suave del busto y pliegue diagonal delicado de la túnica sobre las caderas
  add(new T.SphereGeometry(0.062, 12, 10), bronzeHi, [0.056, 1.21, -0.085], [1.0, 0.96, 0.85])
  add(new T.SphereGeometry(0.062, 12, 10), bronzeHi, [-0.056, 1.21, -0.085], [1.0, 0.96, 0.85])
  limb(
    [
      [0.148, 0.82, -0.05],
      [0.02, 0.72, -0.11],
      [-0.132, 0.65, -0.04],
      [-0.132, 0.75, 0.065],
      [0.02, 0.86, 0.092],
      [0.14, 0.85, 0.015],
    ],
    0.016,
    bronzeHi,
  )

  // Hombros, cabeza esculpida mirando al norte (-z) y cabellera ondulada
  add(new T.SphereGeometry(0.058, 12, 10), bronze, [0.15, 1.31, -0.01])
  add(new T.SphereGeometry(0.058, 12, 10), bronze, [-0.15, 1.31, -0.01])
  add(new T.SphereGeometry(0.102, 16, 14), bronzeHi, [0, 1.56, -0.02], [0.88, 1.14, 0.96])
  add(new T.SphereGeometry(0.114, 14, 12), bronzeDark, [0, 1.57, 0.038], [0.98, 1.12, 0.92])
  add(new T.SphereGeometry(0.066, 12, 10), bronzeDark, [0, 1.47, 0.082], [1.05, 0.85, 0.78])

  // Brazo derecho (+x) alzado triunfalmente hacia lo alto con laurel/llama en la mano
  limb(
    [
      [0.15, 1.31, -0.01],
      [0.27, 1.54, -0.03],
      [0.36, 1.82, -0.04],
      [0.4, 2.02, -0.04],
    ],
    0.037,
    bronze,
  )
  add(new T.ConeGeometry(0.032, 0.16, 10), bronzeHi, [0.41, 2.11, -0.04], [0.85, 1, 0.6], [0, 0, -0.14])

  // Brazo izquierdo (-x) descendiendo suavemente hacia afuera
  limb(
    [
      [-0.15, 1.31, -0.01],
      [-0.27, 1.12, -0.02],
      [-0.37, 0.93, -0.05],
      [-0.42, 0.83, -0.06],
    ],
    0.035,
    bronze,
  )
  add(new T.SphereGeometry(0.032, 10, 8), bronzeHi, [-0.43, 0.81, -0.06], [0.8, 1.4, 0.6])

  holder.add(g)
}

// Textura alfa de ramaje frondoso para el arbolito ornamental de la esquina NO de COTEOR
function drawLeafSprig() {
  const [canvas, c] = makeCanvas(256, 256)
  c.strokeStyle = '#4e3e2d'
  c.lineWidth = 4
  c.beginPath()
  c.moveTo(128, 246)
  c.quadraticCurveTo(124, 152, 128, 42)
  c.stroke()
  const greens = ['#3c5a2f', '#4c6e38', '#5c7e42', '#334d27', '#6a8a4b']
  for (let i = 0; i < 86; i++) {
    const a = i * 2.39996
    const rad = Math.sqrt((i + 0.5) / 86) * 98
    const lx = 128 + Math.cos(a) * rad * 0.95
    const ly = 124 + Math.sin(a) * rad * 0.96
    c.save()
    c.translate(lx, ly)
    c.rotate(a + 0.6)
    c.fillStyle = greens[i % greens.length]
    c.beginPath()
    c.ellipse(0, 0, 15 + (i % 4) * 2.8, 8.5 + (i % 3) * 1.8, 0, 0, Math.PI * 2)
    c.fill()
    c.restore()
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}

function buildPlanterTree(holder, x, baseY, z) {
  const g = new T.Group()
  g.position.set(x, baseY, z)

  const barkMat = new T.MeshLambertMaterial({ color: 0x5c4a38 })
  const branch = (pts, r) => {
    const curve = new T.CatmullRomCurve3(pts.map((q) => new T.Vector3(...q)))
    const m = new T.Mesh(new T.TubeGeometry(curve, 10, r, 7, false), barkMat)
    m.castShadow = true
    g.add(m)
  }
  // Tronco ligeramente orgánico y 4 ramas principales
  branch(
    [
      [0, 0, 0],
      [0.03, 0.55, -0.02],
      [-0.02, 1.15, 0.02],
      [0.01, 1.65, 0],
    ],
    0.072,
  )
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + 0.4
    branch(
      [
        [0, 1.22, 0],
        [Math.cos(a) * 0.28, 1.68, Math.sin(a) * 0.28],
        [Math.cos(a) * 0.55, 2.08, Math.sin(a) * 0.55],
      ],
      0.034,
    )
  }

  // Copa con planos frondosos alfa-recortados (coherente con los árboles de la plaza)
  const leafTex = drawLeafSprig()
  const leafMat = new T.MeshLambertMaterial({
    map: leafTex,
    alphaTest: 0.38,
    side: T.DoubleSide,
  })
  const cardGeo = new T.PlaneGeometry(1.12, 1.12)
  for (let i = 0; i < 24; i++) {
    const a = i * 2.39996
    const t = i / 24
    const rad = 0.62 * Math.sqrt(1 - (t - 0.48) * (t - 0.48) * 2.2)
    const m = new T.Mesh(cardGeo, leafMat)
    m.position.set(Math.cos(a) * rad, 1.58 + t * 1.38, Math.sin(a) * rad)
    m.rotation.set(0.32 * Math.sin(i * 1.7), a + 0.6, 0.28 * Math.cos(i * 1.3))
    const sc = 0.78 + (i % 5) * 0.1
    m.scale.set(sc, sc, sc)
    m.castShadow = true
    g.add(m)
  }
  holder.add(g)
}

export function attachMuralPadilla(holder, opts) {
  const {
    muralX,
    muralY,
    muralZ,
    muralW,
    muralH,
    plaqueX,
    plaqueY,
    plaqueZ,
    planterX,
    planterZ,
  } = opts

  // Cara sur (hacia calle Bolívar): Mural «Oruro, ayer, hoy y mañana»
  const southTex = drawSouthMural()
  const southMesh = new T.Mesh(
    new T.PlaneGeometry(muralW, muralH),
    new T.MeshLambertMaterial({ map: southTex }),
  )
  southMesh.position.set(muralX, muralY, muralZ + 0.082)
  holder.add(southMesh)

  // Cara norte (hacia Plaza Castro y Padilla): Estandarte carmesí 1606–2006 / COTEOR
  const northTex = drawNorthBanner()
  const northMesh = new T.Mesh(
    new T.PlaneGeometry(muralW, muralH),
    new T.MeshLambertMaterial({ map: northTex }),
  )
  northMesh.rotation.y = Math.PI
  northMesh.position.set(muralX, muralY, muralZ - 0.082)
  holder.add(northMesh)

  // Cubierta liviana curva translúcida de policarbonato sobre el marco del mural
  const canopyGeo = new T.CylinderGeometry(
    1.15,
    1.15,
    muralW + 0.36,
    12,
    1,
    true,
    Math.PI * 0.26,
    Math.PI * 0.48,
  )
  canopyGeo.rotateZ(Math.PI / 2)
  const canopyMat = new T.MeshLambertMaterial({
    color: 0xdbe7ee,
    transparent: true,
    opacity: 0.34,
    side: T.DoubleSide,
    depthWrite: false,
  })
  const canopy = new T.Mesh(canopyGeo, canopyMat)
  canopy.position.set(muralX, muralY + muralH * 0.5 + 0.32 - 1.15, muralZ)
  holder.add(canopy)

  // Placa de bronce legible en la cara norte del pedestal del Monumento a la Mujer
  const plaqueTex = drawWomanPlaque()
  const plaque = new T.Mesh(
    new T.PlaneGeometry(0.62, 0.46),
    new T.MeshLambertMaterial({ map: plaqueTex }),
  )
  plaque.rotation.y = Math.PI
  plaque.position.set(plaqueX, plaqueY, plaqueZ - 0.515)
  holder.add(plaque)

  // Escultura en bronce del Monumento a la Mujer Boliviana y arbolito de la jardinera
  buildWomanStatue(holder, plaqueX, 2.265, plaqueZ)
  buildPlanterTree(holder, planterX, 0.46, planterZ)
}
