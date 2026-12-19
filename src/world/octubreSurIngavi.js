// El paseo incluye la plaza y el pasaje corto que pasa delante del
// templo y conecta Tarija con 6 de Octubre.
export function enIngavi(x, z) {
  if (z >= 1630 && z <= 1649 && x >= -909 && x <= -862) return true
  if (z < 1640 || z > 1705) return false
  const d = x + 0.293 * (z - 1646.78) + 881.02
  return d >= -4.7 && d <= 23.7
}

const olivo = 0x62833f,
  hierba = 0x8ca459,
  canto = 0xc4bba6,
  junta = 0x7f7665
const { hypot, cos, sin } = Math
const lados = [-1, 1]

function farola({ tubo, globo }, x, z) {
  tubo(x, 0.291, z, 0.111, 0.325, 0x5c716d)
  tubo(x, 1.873, z, 0.057, 3.47, 0x68888b)
  tubo(x, 3.621, z, 0.113, 0.177, 0x3e4c49)
  globo(x, 3.908, z, 0.253, 0xe9efdc)
}

function boj({ tubo, globo, paño }, x, z, h, k) {
  const r = h * 0.352
  tubo(x, h * 0.392, z, 0.076, h * 0.721, 0x715b45)
  globo(x, h * 0.816, z, r, k % 2 ? 0x436a37 : 0x527f42, r * 1.043)
  // Racimos cortos alrededor de la copa esférica recortada.
  const verdes = [0x52763d, 0x405e30, olivo, 0x557934, 0x678c47]
  for (let j = 0; j < 163; j++) {
    const a = j * 2.39996 + k,
      w = 1 - (2 * (j + 0.5)) / 163
    const v = Math.sqrt(1 - w * w) * (0.931 + 0.069 * sin(j * 123.79)),
      arco = 0.178 + 0.071 * cos(j * 3.17)
    const p = (f, t) => [x + r * v * cos(a + f), h * 0.826 + r * (w + t), z + r * v * sin(a + f)]
    paño(p(-arco, 0), p(0, 0.141), p(arco, 0.016), p(0, -0.152), verdes[(j + k) % verdes.length])
  }
}

function borde({ viga, paño }, a, b) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    l = hypot(dx, dz)
  const pt = (t, y, d) => [a[0] + t * dx - (d * dz) / l, y, a[1] + dz * t + (d * dx) / l]
  paño(pt(0, 0.129, 0), pt(1, 0.129, 0), pt(1, 0.467, 0), pt(0, 0.467, 0), canto)
  paño(pt(0, 0.467, 0), pt(1, 0.467, 0), pt(1, 0.467, 0.192), pt(0, 0.467, 0.192), 0xdfd4bd)
  paño(pt(0, 0.372, 0.191), pt(1, 0.372, 0.191), pt(1, 0.469, 0.191), pt(0, 0.469, 0.191), 0xa29682)
  viga(pt(0, 0.149, 0.003), pt(1, 0.149, 0.003), 0.045, 0x867863)
  const n = Math.ceil(l / 0.585)
  for (let k = 0; k < n; k++) {
    const f = k / n
    viga(pt(f, 0.158, 0), pt(f, 0.466, 0), 0.012, junta)
    viga(pt(f, 0.469, 0), pt(f, 0.469, 0.189), 0.012, 0x938771)
  }
}

function jardin(g, contorno, k) {
  const { paño } = g
  const centro = contorno.reduce(
    ([x, z], [a, b]) => [x + a / contorno.length, z + b / contorno.length],
    [0, 0],
  )
  for (let i = 0; i < contorno.length; i++) {
    const a = contorno[i],
      b = contorno[(i + 1) % contorno.length]
    borde(g, a, b)
    paño(
      [b[0], 0.411, b[1]],
      [a[0], 0.411, a[1]],
      [centro[0], 0.411, centro[1]],
      [centro[0], 0.411, centro[1]],
      k % 3 ? hierba : 0x849754,
    )
  }
}

// Curvas de los escalones y la escalinata se miden desde la puerta, sin
// tapar el paso transversal ni las dos aceras junto a la nave.
function atrio(bloqueo, plantar) {
  const a = 4.49,
    b = 3.1
  for (let j = -10; j <= 10; j++) {
    const s = (a * j) / 10,
      f = b * Math.sqrt(1 - (j / 10) ** 2)
    for (let t = 0; t < f; t += 0.517) bloqueo(s, -t, 0.307)
    bloqueo(s, -f + 0.157, 0.275)
  }
  plantar(-5.067, -2.175, 8.841, 'copa')
  return ({ caja }) => {
    for (const l of lados) {
      caja(-5.067 + l * 0.574, 0.176, -2.175, 0.158, 0.146, 1.314, canto)
      caja(-5.067, 0.176, -2.175 + l * 0.574, 1.011, 0.146, 0.158, canto)
    }
    caja(-5.067, 0.126, -2.175, 1.042, 0.033, 0.995, 0x78664e)
  }
}

export function plazaIngavi(conjunto, banco) {
  conjunto(-901.583, 1651.694, 0.27184, atrio)
  // El lado occidental de la plaza se ensancha hacia el sur, siguiendo
  // Tarija. Las dos orillas dejan libre el paseo central y tres cruces.
  conjunto(-881.02, 1646.7, 0.21374261, (bloqueo, plantar) => {
    const oeste = (d) => 1.636 - 0.115 * d,
      este = (d) => 18.361 - 0.041 * d,
      eje = (d) => 10.14 - 0.079 * d
    const macizos = [],
      bojes = [],
      luces = [],
      asientos = []
    for (const [i, [a, b]] of [
      [2.415, 10.284],
      [13.527, 22.508],
      [29.44, 38.88],
      [42.057, 49.916],
    ].entries()) {
      for (const lado of lados) {
        const menor = lado < 0 ? oeste : (d) => eje(d) + 2.64,
          mayor = lado < 0 ? (d) => eje(d) - 2.64 : este
        const mitad = (a + b) / 2
        const recta = [
          [menor(a) + 0.511, a],
          [mayor(a) - 0.511, a],
          [mayor(a + 0.511), a + 0.511],
          [mayor(b - 0.511), b - 0.511],
          [mayor(b) - 0.511, b],
          [menor(b) + 0.511, b],
          [menor(b - 0.511), b - 0.511],
          [menor(a + 0.511), a + 0.511],
        ]
        macizos.push(recta)
        for (let j = 0; j < recta.length; j++) {
          const [x, z] = recta[j],
            [u, v] = recta[(j + 1) % recta.length]
          const n = Math.ceil(hypot(x - u, z - v) / 0.353)
          for (let k = 0; k < n; k++) bloqueo(x + ((u - x) * k) / n, z + ((v - z) * k) / n, 0.294)
        }
        // Los discos interiores evitan que el buscador de caminos
        // considere césped transitable al muestrear una cuadrícula.
        const filas = Math.ceil((b - a) / 1.037)
        for (let j = 0; j < filas; j++) {
          const d = a + ((b - a) * (j + 0.5)) / filas,
            ancho = mayor(d) - menor(d)
          const columnas = Math.ceil(ancho / 1.042)
          for (let k = 0; k < columnas; k++)
            bloqueo(menor(d) + (ancho * (k + 0.5)) / columnas, d, 0.741)
        }
        const x = lado > 0 ? mayor(mitad) - 1.713 : menor(mitad) + 1.913
        plantar(x, mitad, 5.683 + (i % 3) * 0.607, i === 0 || i === 2 ? 'bare' : 'pruned')
        if ((i + lado) % 2 === 0) plantar(x - lado * 1.11, b - 1.471, 7.06, 'thin')
        for (const z of [a + 1.261, b - 1.254]) {
          const s = lado > 0 ? menor(z) + 1.141 : mayor(z) - 1.227
          bojes.push([s, z, 1.764 + 0.391 * cos(z), bojes.length])
        }
        const luz = [lado > 0 ? menor(b) - 0.395 : mayor(b) + 0.404, b - 0.516]
        luces.push(luz)
        bloqueo(...luz, 0.196)
        const z = i < 2 ? b + 0.436 : a - 0.441
        const s = (menor(z) + mayor(z)) / 2
        asientos.push([s, z, i < 2 ? -1 : 1])
        for (const j of [-0.874, -0.435, 0, 0.435, 0.874]) bloqueo(s + j, z, 0.259)
      }
    }
    return (g) => {
      for (const [k, macizo] of macizos.entries()) jardin(g, macizo, k)
      for (const fila of bojes) boj(g, ...fila)
      for (const fila of luces) farola(g, ...fila)
      for (const fila of asientos) banco(g, ...fila)
      // Cenefa de losetas cocidas a lo largo de los senderos.
      for (const lado of lados) {
        for (const [a, b] of [
          [0.619, 11.13],
          [12.71, 23.63],
          [28.394, 39.72],
          [41.147, 51.31],
        ]) {
          const p = (z, d) => [eje(z) + lado * (2.042 + d), 0.134, z]
          g.paño(p(a, 0), p(b, 0), p(b, 0.239), p(a, 0.239), 0xa58770)
          g.paño(p(a, 0.24), p(b, 0.24), p(b, 0.272), p(a, 0.272), canto)
        }
      }
    }
  })
}
