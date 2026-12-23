import { cespedVivo } from './jardinFachada'
// Colegio Alemán, Sucre entre Soria Galvarro y 6 de Octubre. Fachada
// posterior a la reforma, según dos fotos nocturnas recientes: aplacado de
// travertino, cuerpo central escalonado entre dos machones de laja,
// marquesina blanca con focos, gradas de granito y jardineras bajas.
// El predio se dibuja con retiro. El plano de origen es el muro de la
// puerta, al fondo del zaguán, y las alas avanzan hasta la línea de la
// cuadra. Así el acceso queda realmente rehundido bajo la marquesina.
const travertino = 0xeadcc2, laja = 0xcfba95, granito = 0x565355, pulido = 0x3f3e42
const blanco = 0xf5f1e8, crema = 0xece1c8, led = 0xffeebd, acero = 0xb6b9ba
const negro = 0x26272a, marmol = 0x63656a, cesped = 0x5d7b40
const lados = [-1, 1]
const suelo = 0.12
const ancho = 9.4, machon = 1.25, interior = ancho - 2 * machon
const alemania = [0x1d1d1f, 0xcf2a22, 0xf3c22b], bolivia = [0xcf2a22, 0xf3c22b, 0x1f8748]

// Paño acanalado con su tira de luz, alféizar, vidrio rehundido con
// recercado claro y dintel enrasado. Niveles: arranque del paño, alféizar,
// cabeza del vidrio y coronación del dintel.
function vano(g, detalle, x, b, R, [y0, y1, y2, y3]) {
  const { box, panel, mosaico, frame } = g
  const luz = y2 - y1 - 0.07, yc = y1 + 0.07 + luz / 2
  if (!detalle) {
    box(x, (y0 + y1) / 2, (R - 0.08) / 2, b, y1 - y0, R - 0.08, blanco)
    panel(x, (y0 + y1) / 2, R - 0.07, b, y1 - y0, 0xfbf6ea, 'metal')
    box(x, y1 + 0.035, R / 2 + 0.025, b + 0.04, 0.07, R + 0.05, crema)
    panel(x, yc, R - 0.27, b, luz, 0xc9d0d5, 'cristal')
    frame(x, yc, R + 0.012, b - 0.22, luz - 0.22, crema, 0.11, 0.28)
    box(x, (y2 + y3) / 2, R / 2, b, y3 - y2, R, travertino)
    mosaico(x, (y2 + y3) / 2, R + 0.012, b, y3 - y2, travertino, 'piedra', 2.4, 1.62)
    return
  }
  const bw = b - 0.22, h = luz - 0.22
  for (const s of lados) {
    panel(x + s * (bw / 2 - 0.028), yc, R - 0.262, 0.056, h, negro)
    panel(x, yc + s * (h / 2 - 0.028), R - 0.262, bw, 0.056, negro)
  }
  panel(x, yc, R - 0.262, 0.045, h, negro)
  box(x, y1 - 0.028, R - 0.052, b - 0.1, 0.028, 0.04, led)
}

// Un ala es una retícula de machones y dinteles enrasados sobre un
// zócalo de granito. Las hiladas del aplacado continúan de una pieza a
// la siguiente.
function ala(g, detalle, x0, x1, n, R, alto) {
  const { box, mosaico } = g
  const paso = (x1 - x0) / n, pw = 0.86
  if (!detalle) {
    box((x0 + x1) / 2, suelo + 0.28, R / 2 + 0.02, x1 - x0, 0.56, R + 0.04, granito)
    for (let k = 0; k <= n; k++) {
      const l = Math.max(x0, x0 + k * paso - pw / 2), r = Math.min(x1, x0 + k * paso + pw / 2)
      box((l + r) / 2, alto / 2, R / 2, r - l, alto, R, travertino)
      mosaico((l + r) / 2, (alto + 0.7) / 2, R + 0.012, r - l, alto - 0.7, travertino, 'piedra', 2.4, 1.62)
    }
    box((x0 + x1) / 2, alto + 0.04, R - 0.17, x1 - x0, 0.08, 0.46, crema)
  } else box((x0 + x1) / 2, alto + 0.1, R + 0.03, x1 - x0, 0.035, 0.05, led)
  for (let i = 0; i < n; i++) {
    const x = x0 + (i + 0.5) * paso
    vano(g, detalle, x, paso - pw, R, [0.7, 1.5, 3.92, 4.5])
    vano(g, detalle, x, paso - pw, R, [4.5, 5.56, 7.8, alto])
  }
}

// Asta inclinada hacia la calle con la bandera caída. Cada franja cuelga
// de un tercio de la driza, por eso los colores bajan en diagonal.
function bandera(g, x, R, s, colores) {
  const { box, quad } = g
  const giro = 0.27, largo = 5.4, sn = Math.sin(giro), cs = Math.cos(giro)
  const yc = suelo + 0.3 + (cs * largo) / 2, dc = R + 0.62 + (sn * largo) / 2
  box(x, yc, dc, 0.06, largo, 0.06, acero, -giro)
  const cima = [yc + (cs * largo) / 2, dc + (sn * largo) / 2]
  box(x, cima[0] + 0.05, cima[1] + 0.015, 0.11, 0.11, 0.11, 0xd9c27a)
  const punto = (k, t) => [
    x + s * (0.78 * t + 0.07 * Math.sin(7 * t + 2 * k)),
    cima[0] - 0.1 - k * 1.5 * cs - 2.1 * t * (1 - 0.1 * k),
    cima[1] - (0.1 + k * 1.5) * sn - 0.22 * t + 0.11 * t * Math.sin(9 * t + 3 * k),
  ]
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 6; i++)
      quad(punto(j / 3, i / 6), punto(j / 3, (i + 1) / 6), punto((j + 1) / 3, (i + 1) / 6), punto((j + 1) / 3, i / 6), colores[j])
}

const cipres = (g, x, d, h) => g.planta('recortado', [[x, suelo + 0.34, d]], [0.33, h, 0.33], { forma: 1.8 })

export function aleman(g, detalle) {
  const { W, H, p, box, panel, mosaico, quad, label, ring } = g
  const R = p.retiro, F = R + 0.42
  const c = W * 0.5625, xi = interior / 2, alto = H + 0.3, hombro = H + 0.95, cima = H + 1.6
  const umbral = suelo + 0.64
  ala(g, detalle, 0, c - ancho / 2, 5, R, alto)
  ala(g, detalle, c + ancho / 2, W, 3, R, alto)

  // Cuerpo alto entre los machones: cuatro vanos separados por pilastras
  // blancas que suben desde la marquesina hasta casi la coronación.
  const paso = interior / 4
  for (let i = 0; i < 4; i++) vano(g, detalle, c - xi + (i + 0.5) * paso, paso - 0.3, R, [4.4, 5.56, 7.85, cima])

  if (!detalle) {
    for (let k = 0; k <= 4; k++) {
      const x = c - xi + k * paso
      const l = Math.max(c - xi, x - 0.15), r = Math.min(c + xi, x + 0.15)
      box((l + r) / 2, (4.4 + cima) / 2, R / 2, r - l, cima - 4.4, R, travertino)
      if (k % 4 === 0) continue
      box(x, (4.4 + H + 0.55) / 2, (R + F) / 2, 0.24, H + 0.55 - 4.4, 0.42, blanco)
      box(x, H + 0.6, (R + F) / 2 + 0.02, 0.32, 0.1, 0.5, crema)
    }
    // El escalonado se ve desde las esquinas: el cuerpo alto y los
    // hombros de los machones siguen sobre la azotea.
    box(c, (H + cima) / 2, -1.25, interior, cima - H, 2.5, travertino)
    box(c, cima + 0.04, R - 0.17, interior + 0.06, 0.08, 0.46, crema)
    for (const s of lados) {
      const x = c + s * (xi + machon / 2)
      box(x, hombro / 2, F / 2, machon, hombro, F, laja)
      mosaico(x, hombro / 2 + 0.3, F + 0.012, machon, hombro - 0.6, laja, 'piedra', 1.24, 0.92)
      box(x, (H + hombro) / 2, -1.25, machon, hombro - H, 2.5, laja)
      box(x, hombro + 0.04, F - 0.17, machon + 0.06, 0.08, 0.46, crema)
      box(x, suelo + 0.28, F / 2 + 0.02, machon + 0.04, 0.56, F + 0.04, granito)
    }

    // Marquesina de dos capas. La inferior forma el cielo del zaguán.
    box(c, 4.15, (R + 1.75) / 2, interior + 0.7, 0.5, R + 1.75, blanco)
    box(c, 3.84, (R + 1.5) / 2, interior + 0.3, 0.12, R + 1.5, crema)
    box(c, 4.43, R + 0.9, interior + 0.82, 0.07, 1.82, crema)
    for (const s of lados) box(c + s * (xi - 0.02), (umbral + 3.78) / 2, R / 2, 0.05, 3.78 - umbral, R, blanco)

    // Rellano de granito pulido y tres peldaños hasta la acera.
    box(c, suelo + 0.32, F / 2, interior, 0.64, F, pulido)
    for (let k = 1; k <= 3; k++) {
      const h = 0.64 - 0.16 * k
      box(c, suelo + h / 2, F + 0.32 * k - 0.16, interior, h, 0.32, granito)
    }
    box(c, umbral + 1.45, 0.11, 3.7, 2.9, 0.22, marmol)
    panel(c, umbral + 1.32, 0.226, 3.2, 2.64, 0xd3d9dd, 'cristal')

    // Jardineras blancas a ambos lados de las gradas.
    for (const s of lados) {
      const a = c + s * xi, b = s < 0 ? 0.3 : W - 0.3
      const x = (a + b) / 2, largo = Math.abs(b - a)
      box(x, suelo + 0.2, R + 0.66, largo, 0.4, 1.32, blanco)
      const l = Math.min(a, b) + 0.11, r = Math.max(a, b) - 0.11, y = suelo + 0.405
      quad([l, y, R + 0.1], [r, y, R + 0.1], [r, y, R + 1.21], [l, y, R + 1.21], cesped)
      cespedVivo(g, l, r, R + 1.2, R + 0.12, y, 0x74824c)
      cipres(g, a + s * 0.42, R + 0.86, 1.72)
      cipres(g, a + s * 1.18, R + 0.9, 1.48)
    }
    return
  }

  // Tiras de luz en la coronación, en la marquesina y bajo cada huella.
  box(c, cima + 0.1, R + 0.03, interior, 0.035, 0.05, led)
  box(c, 3.905, R + 1.52, interior + 0.3, 0.03, 0.03, led)
  for (let k = 0; k <= 3; k++)
    panel(c, umbral - 0.16 * k - 0.04, F + 0.32 * k + 0.004, interior - 0.08, 0.03, led)
  for (const [d, n] of [[R + 1.22, 6], [R * 0.45, 4]])
    for (let i = 0; i < n; i++) {
      const x = c + ((i + 0.5) / n - 0.5) * (interior - 0.5)
      quad([x - 0.075, 3.776, d - 0.075], [x + 0.075, 3.776, d - 0.075], [x + 0.075, 3.776, d + 0.075], [x - 0.075, 3.776, d + 0.075], led)
    }

  // Barandillas de tubo entre las pilastras, delante del paño acanalado.
  for (let i = 0; i < 4; i++)
    for (const y of [4.72, 4.98, 5.24]) box(c - xi + (i + 0.5) * paso, y, F - 0.07, paso - 0.24, 0.034, 0.034, acero)

  // Carpintería de la puerta: dos hojas, fijos laterales y montante.
  for (const x of [-1.6, -0.95, 0, 0.95, 1.6]) panel(c + x, umbral + 1.32, 0.233, x ? 0.07 : 0.04, 2.64, negro)
  for (const y of [0.03, 2.28, 2.61]) panel(c, umbral + y, 0.233, 3.2, 0.07, negro)
  for (const s of lados) box(c + s * 0.14, umbral + 1.18, 0.27, 0.035, 0.92, 0.035, acero)

  // Relieve de arcos en los muros blancos a los lados de la portada.
  for (const s of lados)
    for (const r of [0.82, 1.14, 1.46]) ring(c + s * (xi - 0.05), umbral, 0.02, r, r * 1.35, 0.06, 0xd6cfbf, 28)

  for (const s of lados) {
    const x = c + s * (xi + machon / 2)
    // Tira vertical en la arista exterior de cada machón.
    panel(x + s * (machon / 2 + 0.24), (0.9 + alto) / 2, R + 0.016, 0.035, alto - 1.1, led)
    bandera(g, x + s * 0.18, R, s, s < 0 ? alemania : bolivia)
  }
  const x = c + xi + machon / 2
  box(x, 2.62, F + 0.02, 0.86, 0.46, 0.04, 0x75603f)
  panel(x, 2.62, F + 0.042, 0.8, 0.4, 0xd9cdb0)
  label('COLEGIO ALEMÁN', x, 2.68, F + 0.047, 0.7, 0.085, 0x3a3128)
  label('ORURO', x, 2.52, F + 0.047, 0.3, 0.07, 0x3a3128)
}
