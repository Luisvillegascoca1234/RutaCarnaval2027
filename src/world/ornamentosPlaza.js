// Detalles que sólo se montan al aproximarse desde el jardín de la plaza.
const hueso = 0xfff1d8, cal = 0xfff9ea, bronce = 0xa58757
const hierro = 0x214d4b, reflejo = 0x47827b, sombra = 0xa78055
const lados = [-1, 1]
const { sin, cos, PI } = Math

// El centro de la herrería tiene dos aros concéntricos y tres travesaños.
// En el acceso se recoge una hoja, como en la vista de 719 Bolívar.
export function forjaMunicipal(g, x, base, y, radio, acceso) {
  const { box, panel, line, ring } = g
  const z = .394
  const pasos = acceso ? 14 : 12
  for (let j = 0; j <= pasos; j++) {
    const f = (2 * j / pasos - 1) * .953
    const a = x + f * radio
    const cima = y + .718 * Math.sqrt(1 - f * f)
    const pie = acceso && j > pasos / 2 ? y - .165 : base + .093
    panel(a, (cima + pie) / 2, z, .031, cima - pie, hierro)
    if (j % 2 === 0) {
      line(a - .044, y - .018, a, y + .146, z + .009, .039, bronce)
      line(a + .044, y - .018, a, y + .146, z + .01, .039, bronce)
    }
    if (j === pasos || acceso && f >= 0) continue
    const b = a + radio / pasos
    for (const h of [base + .367, 2.43, y - .278])
      ring(b, h, z + .019, .059, .097, .019, reflejo, 8)
  }
  for (const h of [base + .091, base + .54, 2.264, 2.583, y - .425, y - .136, y + .048]) {
    const media = acceso && h < y - .14
    box(media ? x - radio / 2 : x, h, z + .009, radio * (media ? 1 : 1.987), .045, .052, hierro)
  }
  const alto = acceso ? y + .18 : y - .186
  for (const r of [.264, .318]) ring(x, alto, z + .044, r, r * 1.04, .032, reflejo, 16)
  for (const s of lados) {
    ring(x + s * .407, alto, z + .04, .087, .111, .029, hierro)
    line(x + s * .499, alto, x + s * .596, alto + .102, z + .04, .026, reflejo)
  }
  if (acceso) {
    panel(x + radio * .475, 2.081, .236, radio * .972, 3.678, 0x171617)
    panel(x + radio * .845, 2.216, .256, .16, 3.432, 0x593d26)
    box(x, 2.189, .433, .089, 3.416, .086, hierro)
    panel(x - radio * .506, .93, .451, radio * .92, 1.033, hierro)
    for (const y of [.708, 1.09, 1.96, 2.69, 3.459]) {
      ring(x - radio / 2, y, .467, .142, .118, .029, reflejo)
      for (const s of lados) ring(x - radio / 2 + s * .216, y, .469, .073, .076, .023, bronce, 8)
    }
    box(x - .136, 1.772, .503, .042, .289, .052, bronce)
  }
}

export function cartelasMunicipio(g, n, frente) {
  const { W, box, panel, ring, line, label } = g
  const paso = W / n
  for (let j = 0; j < n; j++) {
    const x = (j + .5) * paso
    for (let i = 0; i < 4; i++) {
      const y = .284 + i * .312
      const a = x - paso / 2 + .341 + (i % 2) * .536
      for (let b = a; b < x + paso / 2; b += 1.072) panel(b, y, .125, .02, .298, 0x797872)
    }
    for (const s of lados) {
      const a = x + s * 1.237
      ring(a, 10.132, .284, .147, .202, .086, cal)
      ring(a, 10.132, .292, .076, .134, .059, hueso)
      for (let k = 0; k < 3; k++) {
        const y = 9.799 - k * .093
        for (const d of lados) line(a, y - .108, a + d * (.164 - k * .036), y, .275, .076, cal)
      }
      box(a, 10.368, .175, .562, .119, .269, hueso)
      if (j !== 0 && j !== n - 1 && !(frente && j === 3)) continue
      const b = x + s * (frente && j === 3 ? 1.42 : 1.206)
      // Ménsulas con voluta y hoja colgante bajo la losa.
      box(b, 5.302, .471, .34, .451, .288, hueso)
      ring(b, 5.47, .641, .109, .137, .052, cal)
      for (const d of lados) line(b + d * .153, 5.396, b, 4.952, .622, .078, cal)
      ring(b, 4.991, .637, 0, 0, .078, hueso)
    }
  }
  if (!frente) return
  panel(W / 2, 10.207, .346, 12.67, .626, 0xe6bd7b)
  label('MUNICIPALIDAD DE ORURO', W / 2 + .026, 10.183, .364, 10.881, .338, sombra)
  label('MUNICIPALIDAD DE ORURO', W / 2, 10.218, .383, 10.881, .338, cal)
  for (const s of lados) {
    box(W / 2 + s * 1.414, 3.444, .161, .498, .324, .13, 0x514b3e)
    panel(W / 2 + s * 1.414, 3.445, .234, .434, .266, 0xbb9356)
    for (let i = 0; i < 3; i++) panel(W / 2 + s * 1.414, 3.526 - i * .068, .243, .301, .023, hierro)
    box(W / 2 + s * 1.233, 6.538, 1.117, .602, .751, .324, 0xedca95)
  }
  box(W / 2, 6.527, 1.113, .503, .761, .319, 0xecd09e)
  // Bandera a cuadros sobre el balcón central, al lado del pabellón rojo.
  const colores = [0xf8f4de, 0xeac129, 0xdb762d, 0xac2239, 0x724582, 0x2c558e, 0x44945c]
  const v = (i, j) => {
    const t = i / 7
    return [W / 2 - .629 - t * 1.418, 10.207 - j * .164 - .304 * t + .104 * sin(9 * t),
      1.037 + .159 * sin(9 * t + j * .086)]
  }
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++)
    g.quad(v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1), colores[(i - j + 7) % 7])
}

// Paños de cable sujeto a la fachada. La flecha queda entre las grampas,
// sin atravesar los balcones ni cruzar el eje de la Entrada.
export function tendidoPlaza(g, h, d, vanos) {
  const { W, line, panel } = g
  const ancho = W / vanos
  for (let j = 0; j < vanos; j++) {
    const a = j * ancho
    panel(a + .041, h, d, .079, .197, 0x46413a)
    for (let k = 0; k < 3; k++) {
      const y = (t) => h - .043 * k - (.082 + k * .034 + .045 * (j % 2)) * sin(PI * t)
      for (let i = 0; i < 6; i++)
        line(a + i * ancho / 6, y(i / 6), a + (i + 1) * ancho / 6, y((i + 1) / 6),
          d + .016 * k, .021, 0x49443e)
    }
  }
}

// Rosetas en relieve del Palais, con pétalos y hojas que se leen a contraluz.
export function roseta(g, x, y, d, r) {
  const { ring, quad } = g
  for (let i = 0; i < 8; i++) {
    const p = (a, f, z) => [x + r * f * cos((i + a) * PI / 4), y + r * f * sin((i + a) * PI / 4), d + z * r]
    quad(p(-.49, .53, 0), p(0, .98, .07), p(.49, .53, 0), p(0, .15, .37), i % 2 ? hueso : cal)
  }
  ring(x, y, d + .32 * r, 0, 0, r * .266, cal, 9)
}
