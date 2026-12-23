// Segunda tanda de vanos para la Bolívar: otras dos trastiendas de ropa y cinco
// vitrinas más, para que dos tiendas de la misma cuadra no enseñen lo mismo.
import {
  TELA, VIVO, CUERO, una, caja2d, degradado, forma, elipse, trazo, redondo, rotulo, tubo, zapato, prenda, maniqui,
  cajita, mochila, gorra, libros, olla, aviso, celular, marco, resplandor, silla,
} from './bolivarObjetos'

const A = 320
const pastel = ['#e9a7b5', '#a7c9df', '#f0dca0', '#b8d8b4', '#f3efe6', '#c9b3dc', '#e8776f', '#2b2b33', '#d94f7c']
const abrigo = ['#2b2b2f', '#4a3a2c', '#5b6147', '#24314a', '#7c2230', '#8a6a4a', '#3b3f46', '#a8875d']

function maleta(g, x, y, w, h, c) {
  trazo(g, '#8c9094', 2.4, [[x + w * 0.32, y - h], [x + w * 0.32, y - h * 1.28], [x + w * 0.68, y - h * 1.28], [x + w * 0.68, y - h]])
  redondo(g, x, y - h, w, h - 5, w * 0.12, c)
  degradado(g, x, y - h, w, h - 5, ['#ffffff38', '#00000000', '#00000047'], true)
  for (let i = 1; i < 5; i++) caja2d(g, x + (w * i) / 5, y - h + 5, 1.6, h - 15, '#00000040')
  caja2d(g, x + 2, y - h * 0.55, w - 4, 2, '#0000004d')
  redondo(g, x + w * 0.38, y - h * 0.8, w * 0.24, h * 0.1, 2, '#d9dcd9')
  for (const k of [0.16, 0.84]) elipse(g, x + w * k, y - 3, 4, 3.4, '#17181b')
}
function televisor(g, x, y, w) {
  const h = w * 0.6
  caja2d(g, x + w * 0.36, y - 5, w * 0.28, 5, '#23262a')
  redondo(g, x, y - h - 5, w, h, 3, '#16181c')
  degradado(g, x + 4, y - h - 1, w - 8, h - 9, ['#2f6fa8', '#7db4d8', '#5f9a4c'])
  forma(g, '#3f7a3a', [[x + 4, y - 13], [x + w * 0.3, y - h * 0.5], [x + w * 0.52, y - h * 0.32], [x + w * 0.76, y - h * 0.6], [x + w - 4, y - 13]])
  forma(g, '#ffffff33', [[x + 4, y - h - 1], [x + w * 0.4, y - h - 1], [x + 4, y - h * 0.3]])
}
function licuadora(g, x, y, h, c) {
  const w = h * 0.42
  redondo(g, x, y - h * 0.34, w, h * 0.34, 4, c)
  degradado(g, x, y - h * 0.34, w, h * 0.34, ['#ffffff4d', '#00000059'], true)
  for (let i = 0; i < 3; i++) elipse(g, x + w * (0.28 + i * 0.22), y - h * 0.13, 2, 2, '#f4f1e6')
  forma(g, '#cfe0e8b3', [[x + w * 0.18, y - h * 0.36], [x + w * 0.02, y - h * 0.9], [x + w * 0.98, y - h * 0.9], [x + w * 0.82, y - h * 0.36]], '#eef5f8', 1.2)
  caja2d(g, x + w * 0.02, y - h, w * 0.96, h * 0.1, '#22252a')
  trazo(g, '#dfeaf0', 2.4, [[x + w * 0.96, y - h * 0.8], [x + w * 1.22, y - h * 0.68, x + w * 0.9, y - h * 0.46]])
}
function plancha(g, x, y, w, c) {
  forma(g, c, [[x, y - 5], [x + w * 0.1, y - w * 0.4, x + w * 0.5, y - w * 0.42], [x + w * 0.9, y - w * 0.4], [x + w, y - 5]])
  forma(g, '#ffffff40', [[x + w * 0.14, y - w * 0.2], [x + w * 0.2, y - w * 0.36, x + w * 0.5, y - w * 0.38], [x + w * 0.5, y - w * 0.3]])
  forma(g, '#1b1d21', [[x + w * 0.34, y - w * 0.24], [x + w * 0.42, y - w * 0.34], [x + w * 0.76, y - w * 0.34], [x + w * 0.78, y - w * 0.24]])
  caja2d(g, x - 2, y - 5, w + 4, 4, '#d5d9db')
}
function radio(g, x, y, w, c) {
  const h = w * 0.52
  trazo(g, '#a9aeb2', 1.6, [[x + w * 0.14, y - h], [x + w * 0.42, y - h * 1.6]])
  redondo(g, x, y - h, w, h, 5, c)
  for (const k of [0.23, 0.77]) {
    elipse(g, x + w * k, y - h * 0.44, h * 0.32, h * 0.32, '#0f1114')
    elipse(g, x + w * k, y - h * 0.44, h * 0.2, h * 0.2, '#4c5157')
  }
  caja2d(g, x + w * 0.4, y - h * 0.8, w * 0.2, h * 0.24, '#bfe3c0')
  for (let i = 0; i < 3; i++) caja2d(g, x + w * (0.4 + i * 0.075), y - h * 0.38, w * 0.05, h * 0.1, '#e2e4e2')
}
function globo(g, x, y, s) {
  trazo(g, '#8a5a34', 3, [[x - s * 0.36, y - 3], [x + s * 0.36, y - 3]])
  trazo(g, '#c79f4a', 2.4, [[x, y - 3], [x, y - s * 0.24]])
  elipse(g, x, y - s * 0.66, s * 0.43, s * 0.43, '#2f79b5')
  for (const [a, b, m, n] of [[-0.14, -0.8, 0.13, 0.12], [-0.04, -0.56, 0.08, 0.15], [0.17, -0.72, 0.16, 0.16], [0.22, -0.46, 0.09, 0.07]]) elipse(g, x + a * s, y + b * s, m * s, n * s, '#7fae58', 0.4)
  elipse(g, x - s * 0.16, y - s * 0.82, s * 0.12, s * 0.09, '#ffffff66')
  g.strokeStyle = '#c79f4a'
  g.lineWidth = 2.4
  g.beginPath()
  g.arc(x, y - s * 0.66, s * 0.47, -1.2, 1.9)
  g.stroke()
}
function mapa(g, x, y, w, h) {
  caja2d(g, x, y, w, h, '#bcdcea')
  forma(g, '#e3b04b', [[x + w * 0.3, y + h * 0.12], [x + w * 0.58, y + h * 0.16], [x + w * 0.78, y + h * 0.42], [x + w * 0.72, y + h * 0.72], [x + w * 0.4, y + h * 0.88], [x + w * 0.24, y + h * 0.52]], '#7a4a22', 1)
  forma(g, '#5f9a4c', [[x + w * 0.3, y + h * 0.12], [x + w * 0.58, y + h * 0.16], [x + w * 0.62, y + h * 0.42], [x + w * 0.28, y + h * 0.46]])
  forma(g, '#c4524a', [[x + w * 0.27, y + h * 0.5], [x + w * 0.46, y + h * 0.48], [x + w * 0.42, y + h * 0.86], [x + w * 0.36, y + h * 0.8]])
  for (const v of [y - 3, y + h - 2]) caja2d(g, x - 4, v, w + 8, 5, '#6b4427')
}
function camiseta(g, r, x, y, w, h, c, c2, n) {
  prenda(g, r, x, y, w, h, c, { tipo: 'polera', clase: 'pecho', c2 })
  rotulo(g, String(n), x, y + h * 0.62, h * 0.32, c2)
}

// Anuncio sin letras: se puede espejar. Un teléfono grande y sus ondas.
function anuncio(g, r, x, y, w, h, c) {
  caja2d(g, x - 3, y - 3, w + 6, h + 6, '#8b9296')
  degradado(g, x, y, w, h, [c, '#ffffff', c])
  caja2d(g, x, y, w, h, c + 'b0')
  for (const k of [0.62, 0.46, 0.3]) elipse(g, x + w / 2, y + h * 0.48, w * k, h * k * 0.8, '#ffffff33')
  celular(g, r, x + w * 0.28, y + h * 0.84, h * 0.7)
  caja2d(g, x, y + h * 0.88, w, h * 0.12, '#fbf8ec')
}
function planta(g, x, y, h) {
  forma(g, '#a8593a', [[x - h * 0.17, y - h * 0.3], [x + h * 0.17, y - h * 0.3], [x + h * 0.12, y], [x - h * 0.12, y]])
  caja2d(g, x - h * 0.19, y - h * 0.34, h * 0.38, h * 0.06, '#c4724c')
  for (let i = 0; i < 9; i++) {
    const a = -1.2 + i * 0.3, u = Math.sin(a) * h * 0.42, v = h * (0.62 + 0.3 * Math.cos(a))
    forma(g, i % 2 ? '#3f7a43' : '#2c5c35', [[x - 3, y - h * 0.32], [x + u * 0.4 - 8, y - v * 0.8, x + u, y - v], [x + u * 0.5 + 8, y - v * 0.6, x + 4, y - h * 0.32]])
  }
}
const reloj = (g, x, y, s) => {
  elipse(g, x, y, s, s, '#23262a')
  elipse(g, x, y, s * 0.86, s * 0.86, '#f6f4ea')
  trazo(g, '#23262a', s * 0.12, [[x, y], [x, y - s * 0.6]])
  trazo(g, '#23262a', s * 0.12, [[x, y], [x + s * 0.44, y + s * 0.14]])
}

export const masCuadros = ({ sala, pared, canto, colgadas, doblada, estante, gondola, vidrio, mostrador, clavijero, filaCelulares }) => ({
  phoneIn2(g, r, w, k) {
    // Telefónica clara: anuncios en una pared, cajas en la otra y un mostrador
    // corrido. Sin letras, para poder espejarla.
    const cajas = (q, tonos) => (x, y, b, h) => { for (let z = x + 3; z < x + b - 24; z += 29) cajita(q, r, z, y, 25, h * (0.66 + r() * 0.2), una(r, tonos)) }
    sala(g, k, w, {
      fondo: 3.6,
      izq(q, a, h) {
        pared(q, a, h, '#eceae2')
        estante(q, r, 0, 96, a, 230, 4, '#dfe3e4', cajas(q, ['#2b2f36', '#f4f1e8', '#2d7fc1', '#e2662e', '#8a4fa3']))
        mostrador(q, r, 0, 340, a, 190, filaCelulares(q, r), '#b9c1c4')
      },
      der(q, a, h) {
        pared(q, a, h, '#eceae2')
        ;['#2d7fc1', '#3f9c56', '#e2662e', '#8a4fa3'].forEach((c, i) => anuncio(q, r, 22 + i * 176, 106, 132, 196, c))
        mostrador(q, r, 0, 340, a, 190, filaCelulares(q, r), '#b9c1c4')
      },
      atras(q, a, h) {
        pared(q, a, h, '#f3f1ea')
        caja2d(q, 0, 0, a, 116, '#a9b0b3')
        caja2d(q, 0, 116, a, 7, '#fffdf2')
        estante(q, r, 30, 146, a - 60, 176, 3, '#dfe3e4', cajas(q, ['#2b2f36', '#f4f1e8', '#d8343b', '#2d7fc1', '#f0b429']))
        mostrador(q, r, 60, 356, a - 120, 176, filaCelulares(q, r), '#b9c1c4')
      },
      piso: '#8e9294', junta: '#64696c', techo: '#e4e3dc', luces: 3, sombra: 0.28,
    })
    for (const [x, y, s] of [[232, 470, 1], [372, 470, 1]]) {
      // Banquetas altas.
      elipse(g, x + 22, y, 26, 5, '#00000059')
      caja2d(g, x + 19, y - 66, 6, 64, '#b9bfc2')
      elipse(g, x + 22, y - 3, 19, 4, '#9aa1a5')
      redondo(g, x, y - 78 * s, 44, 14, 6, '#26292e')
      caja2d(g, x + 4, y - 77 * s, 36, 3, '#ffffff40')
    }
  },
  phoneIn3(g, r, w, k) {
    // Puesto angosto: fundas colgadas hasta el techo y mostrador en la puerta.
    const muro = (tonos) => (q, a, h) => { pared(q, a, h, '#dcdad2'); clavijero(q, r, 0, 60, a, 270, tonos); caja2d(q, 0, 340, a, 200, '#8a8f93') }
    sala(g, k, w, {
      fondo: 2.8, izq: muro(['#e2662e', '#f0b429', '#d8343b']), der: muro(['#1fa3a3', '#2d7fc1', '#3f9c56']),
      atras(q, a, h) {
        pared(q, a, h, '#e9e6dc')
        caja2d(q, 0, 0, a, 110, '#a9b0b3')
        clavijero(q, r, 24, 128, a - 48, 230, VIVO)
        caja2d(q, 0, 372, a, 168, '#7f8589')
      },
      piso: '#9d8f7c', junta: '#73675a', luces: 2, sombra: 0.3,
    })
    // Fundas colgadas del dintel y mostrador de vidrio con repisas.
    for (let i = 0; i < 9; i++) { const x = 12 + i * 34, c = una(r, VIVO); trazo(g, '#9aa1a5', 1.2, [[x + 11, 0], [x + 11, 26]]); redondo(g, x, 26, 23, 44, 4, c); redondo(g, x + 5, 31, 7, 9, 2, '#1c1d22'); degradado(g, x, 26, 23, 44, ['#ffffff4d', '#00000000', '#00000033'], true) }
    mostrador(g, r, 6, 306, 214, 172, filaCelulares(g, r), '#c3cacc')
    celular(g, r, 26, 302, 40)
    cajita(g, r, 62, 302, 34, 30, '#e2662e')
    caja2d(g, 150, 276, 46, 26, '#2a2d31')
    caja2d(g, 154, 280, 38, 14, '#9fc7a4')
  },
  bankIn(g, r, w, k) {
    // Sala de cajas: ventanillas con vidrio, fila con cinta y piso encerado.
    const muro = (q, a, h) => {
      pared(q, a, h, '#e3e2da', '#4e5459')
      caja2d(q, 0, 330, a, 210, '#c9cbc6')
      caja2d(q, 0, 326, a, 5, '#8d949a')
      for (let x = 90; x < a - 160; x += 260) { caja2d(q, x, 130, 150, 150, '#868d92'); degradado(q, x + 6, 136, 138, 138, [una(r, ['#7fb0c9', '#e3b95a', '#8fbf83']), '#f4f0e2', una(r, ['#5f7f95', '#b5734b', '#5f9a4c'])]); elipse(q, x + 75, 236, 34, 34, '#fbf6e8b0') }
    }
    sala(g, k, w, {
      fondo: 4.6, izq: muro, der: muro,
      atras(q, a, h) {
        pared(q, a, h, '#dfe0da', '#4e5459')
        caja2d(q, 0, 0, a, 120, '#a9b0b3')
        caja2d(q, 14, 340, a - 28, 186, '#8f7a62')
        for (let i = 0; i < 3; i++) {
          const x = 20 + (i * (a - 40)) / 3, b = (a - 40) / 3
          caja2d(q, x + 6, 160, b - 12, 180, '#9fb9c2')
          degradado(q, x + 6, 160, b - 12, 180, ['#ffffff66', '#5f7f8c66'])
          elipse(q, x + b / 2, 244, i === 1 ? 27 : 22, i === 1 ? 32 : 24, '#1b1512')
          elipse(q, x + b / 2, 255, 19, 24, ['#a87a5a', '#b98a68', '#96694c'][i])
          forma(q, ['#24314a', '#3f6f8c', '#33413a'][i], [[x + b / 2 - 40, 340], [x + b / 2 - 34, 288, x + b / 2, 280], [x + b / 2 + 34, 288, x + b / 2 + 40, 340]])
          forma(q, '#f4f1e8', [[x + b / 2 - 9, 281], [x + b / 2 + 9, 281], [x + b / 2, 312]])
          caja2d(q, x + b * 0.3, 322, b * 0.4, 14, '#2a2d31')
          caja2d(q, x + b * 0.24, 132, b * 0.52, 20, '#1b1d21')
          caja2d(q, x + b * 0.4, 138, b * 0.2, 8, i === 1 ? '#d8343b' : '#5fd06a')
          caja2d(q, x + b - 5, 150, 10, 376, '#b9bfc2')
        }
        caja2d(q, 8, 334, a - 16, 11, '#d6d2c4')
      },
      piso: '#d3d0c6', junta: '#a9a69b', techo: '#e8e7e0', luces: 4, sombra: 0.22,
    })
    for (const [x, y, h] of [[52, 472, 118], [150, 440, 92], [226, 418, 74]]) {
      elipse(g, x, y, h * 0.17, h * 0.045, '#3a3d42')
      caja2d(g, x - h * 0.025, y - h, h * 0.05, h, '#c9cfd2')
      caja2d(g, x - h * 0.045, y - h, h * 0.09, h * 0.07, '#54595e')
    }
    trazo(g, '#8f1d2b', 7, [[54, 366], [104, 392, 150, 358]])
    trazo(g, '#8f1d2b', 5, [[150, 358], [190, 370, 226, 351]])
    planta(g, 278, 470, 150)
  },
  deskIn2(g, r, w, k) {
    // Sala de espera: sillas contra la pared, recepción de madera y diplomas.
    sala(g, k, w, {
      fondo: 4,
      izq(q, a, h) {
        pared(q, a, h, '#d9e0d8', '#6f5a45')
        for (let x = 60; x < a - 120; x += 190) marco(q, r, x, 150, 104, 84, '#6b4427')
        for (let x = 40; x < a - 80; x += 104) { redondo(q, x, 356, 84, 76, 8, '#35557d'); redondo(q, x - 3, 430, 90, 16, 5, '#27405f'); for (const d of [8, 72]) caja2d(q, x + d, 446, 6, 78, '#8c9498') }
      },
      der(q, a, h) {
        pared(q, a, h, '#d9e0d8', '#6f5a45')
        for (let i = 0; i < 3; i++) { caja2d(q, 60 + i * 236, 130, 170, 392, '#8a6547'); degradado(q, 60 + i * 236, 130, 170, 392, ['#ffffff24', '#00000038']); caja2d(q, 74 + i * 236, 146, 142, 176, '#a77d58'); caja2d(q, 74 + i * 236, 338, 142, 170, '#a77d58'); elipse(q, 212 + i * 236, 330, 6, 6, '#d9b45b') }
      },
      atras(q, a, h) {
        pared(q, a, h, '#c4d2cc', '#6f5a45')
        caja2d(q, 40, 130, 140, 170, '#6b4427')
        degradado(q, 48, 138, 124, 154, ['#a9d3e6', '#f3e6bd', '#6f8f4e'])
        reloj(q, a - 92, 170, 40)
        caja2d(q, a - 160, 250, 130, 64, '#8a6547')
        libros(q, r, a - 154, 308, 118, 50)
        caja2d(q, 20, 380, a - 40, 150, '#9a7048')
        caja2d(q, 12, 372, a - 24, 12, '#e4d5b7')
      },
      piso: '#b98a5c', junta: '#8a6240', luces: 3, sombra: 0.32,
    })
    // Recepción en primer plano, con monitor de espaldas y folletos.
    caja2d(g, 178, 352, 142, 128, '#9a7048')
    degradado(g, 178, 352, 142, 128, ['#ffffff38', '#0000004d'])
    for (let i = 0; i < 3; i++) { caja2d(g, 188 + i * 44, 370, 38, 98, '#00000040'); caja2d(g, 190 + i * 44, 372, 35, 95, '#ae8156') }
    caja2d(g, 170, 344, 150, 10, '#efe3c8')
    redondo(g, 244, 298, 58, 38, 3, '#26292e')
    caja2d(g, 268, 336, 12, 9, '#26292e')
    for (let i = 0; i < 4; i++) caja2d(g, 186 + i * 12, 322 - (i % 2) * 4, 10, 22 + (i % 2) * 4, una(r, VIVO))
    planta(g, 44, 472, 140)
  },
  parlantes(g, r) {
    // Cajas acústicas, consola y amplificadores sobre tarima.
    degradado(g, 0, 0, A, 160, ['#2a3340', '#1b222b', '#3a3f45'])
    const cono = (x, y, s) => {
      elipse(g, x, y, s, s, '#0b0c0e')
      elipse(g, x, y, s * 0.9, s * 0.9, '#3c4147')
      elipse(g, x, y, s * 0.78, s * 0.78, '#17191c')
      elipse(g, x, y, s * 0.5, s * 0.5, '#24272b')
      elipse(g, x - s * 0.1, y - s * 0.12, s * 0.26, s * 0.24, '#5b6168')
      for (let i = 0; i < 6; i++) elipse(g, x + s * 0.94 * Math.cos(i * 1.047), y + s * 0.94 * Math.sin(i * 1.047), 1.6, 1.6, '#c3c8cb')
    }
    for (const [x, w, h, c] of [[4, 72, 146, '#1c1d21'], [82, 58, 122, '#4a2f22'], [248, 68, 146, '#1c1d21']]) {
      redondo(g, x, 154 - h, w, h, 4, c)
      degradado(g, x, 154 - h, w, h, ['#ffffff2b', '#00000000', '#00000059'], true)
      for (const [a, b] of [[x + 4, 158 - h], [x + w - 4, 158 - h], [x + 4, 150], [x + w - 4, 150]]) elipse(g, a, b, 4, 4, '#a9afb3')
      cono(x + w / 2, 154 - h * 0.3, w * 0.38)
      cono(x + w / 2, 154 - h * 0.66, w * 0.24)
      redondo(g, x + w * 0.2, 154 - h * 0.94, w * 0.6, h * 0.1, 3, '#0d0e10')
      caja2d(g, x + w * 0.44, 154 - h * 0.93, w * 0.12, h * 0.08, '#6b7177')
    }
    // Torre de amplificadores y consola con perillas.
    for (let i = 0; i < 4; i++) {
      const y = 126 - i * 27
      redondo(g, 146, y, 96, 25, 2, i % 2 ? '#b4babd' : '#26292e')
      for (let j = 0; j < 4; j++) elipse(g, 157 + j * 13, y + 12, 4.6, 4.6, i % 2 ? '#2a2d31' : '#c9ced1'), caja2d(g, 156.4 + j * 13, y + 8, 1.4, 4, i % 2 ? '#f4f1e8' : '#1b1d21')
      caja2d(g, 206, y + 5, 30, 14, '#0c1210')
      for (let j = 0; j < 7; j++) caja2d(g, 208 + j * 4, y + 17 - 3 - r() * 7, 3, 3 + r() * 6, j > 5 ? '#e2452e' : '#6fd36b')
    }
    forma(g, '#33383e', [[146, 45], [152, 22], [236, 22], [242, 45]])
    for (let j = 0; j < 12; j++) for (let k = 0; k < 3; k++) elipse(g, 155 + j * 7, 27 + k * 6, 1.9, 1.7, VIVO[(j + k) % 8])
    caja2d(g, 0, 154, A, 6, '#8a6547')
  },
  doorB(g, r) {
    // Puerta de dos hojas con vidrios altos, visillo y reja de fierro.
    const B = 480
    const veta = (x, y, w, h, c) => {
      caja2d(g, x, y, w, h, c)
      for (let i = 0; i < w * 0.6; i++) caja2d(g, x + r() * w, y, 0.5 + r() * 1.4, h, una(r, ['#00000014', '#0000001f', '#ffffff17', '#5a2c101f']))
    }
    veta(0, 0, A, B, '#bd9674')
    for (const x of [0, A - 18]) degradado(g, x, 0, 18, B, ['#00000073', '#00000000', '#00000059'], true)
    // Montante con abanico de hierro.
    caja2d(g, 20, 14, 280, 74, '#1f2934')
    forma(g, '#dfeaf026', [[40, 88], [92, 14], [150, 14], [98, 88]])
    for (let i = 0; i <= 8; i++) trazo(g, '#17191c', 3, [[160, 90], [160 + 170 * Math.cos((Math.PI * i) / 8), 90 - 96 * Math.sin((Math.PI * i) / 8)]])
    g.save(); g.beginPath(); g.rect(20, 14, 280, 74); g.clip()
    elipse(g, 160, 90, 26, 20, '#17191c')
    g.restore()
    veta(14, 86, 292, 15, '#a98262')
    caja2d(g, 14, 100, 292, 3, '#00000080')
    for (const x of [20, 162]) {
      veta(x, 104, 138, 376, '#c7a07c')
      caja2d(g, x, 104, 2, 376, '#ffffff4d')
      // Vidrio con visillo plisado.
      caja2d(g, x + 20, 124, 98, 178, '#00000094')
      caja2d(g, x + 23, 127, 93, 173, '#28333d')
      for (let i = 0; i < 12; i++) degradado(g, x + 23 + i * 7.75, 150, 7.75, 150, ['#e9e2d0', '#a89f8b', '#e9e2d0'], true)
      degradado(g, x + 23, 127, 93, 173, ['#0b1016b3', '#0b101630', '#0b10164d'])
      forma(g, '#ffffff2b', [[x + 23, 260], [x + 80, 127], [x + 104, 127], [x + 40, 300], [x + 23, 300]])
      caja2d(g, x + 67, 127, 5, 173, '#a98262')
      for (const y of [184, 242]) caja2d(g, x + 23, y, 93, 5, '#a98262'), caja2d(g, x + 23, y + 5, 93, 2, '#00000073')
      // Tablero inferior en relieve.
      for (const [y, h] of [[318, 26], [356, 100]]) {
        caja2d(g, x + 18, y, 102, h, '#00000085')
        veta(x + 21, y + 3, 98, h - 4, '#b08a68')
        caja2d(g, x + 27, y + 8, 86, h - 15, '#00000052')
        veta(x + 28, y + 9, 84, h - 17, '#d1aa86')
        caja2d(g, x + 28, y + 9, 84, 2, '#ffffff59')
      }
    }
    caja2d(g, 156, 102, 7, 378, '#0000008c')
    caja2d(g, 150, 104, 8, 376, '#b9926f')
    caja2d(g, 150, 104, 1.6, 376, '#ffffff59')
    redondo(g, 168, 296, 9, 46, 4, '#c79f4a')
    caja2d(g, 170, 298, 2, 42, '#fff0bd')
    elipse(g, 172, 352, 3.4, 4.6, '#1b1512')
    caja2d(g, 60, 325, 46, 10, '#c79f4a')
    caja2d(g, 64, 329, 38, 2.4, '#2a2016')
    degradado(g, 0, 440, A, 40, ['#2a1a1000', '#2a1a10a6'])
  },
  clothIn2(g, r, w, k) {
    // Tienda de dama: paredes blancas con nichos, vestidos y mesa de saldos.
    sala(g, k, w, {
      fondo: 3.6,
      izq(q, a, h) {
        pared(q, a, h, '#efeae4')
        for (let x = 24; x < a - 60; x += 150) {
          colgadas(q, r, x, 130, 132, 190, { tonos: pastel, paso: 30, ancho: 72, tipos: ['vestido', 'vestido', 'polera'] })
          for (let y = 388; y < 500; y += 44) { caja2d(q, x - 4, y, 140, 5, '#c9a277'); for (let z = x; z < x + 118; z += 44) doblada(q, r, z, y, 38, 27, pastel) }
        }
      },
      der(q, a, h) {
        pared(q, a, h, '#efeae4')
        canto(q, r, 10, 126, a - 18, 158, pastel)
        for (let y = 330; y < 500; y += 54) { caja2d(q, 6, y + 24, a - 12, 5, '#c9a277'); for (let z = 14; z < a - 40; z += 50) doblada(q, r, z, y + 24, 42, 34, pastel) }
      },
      atras(q, a, h) {
        pared(q, a, h, '#7d5a86')
        rotulo(q, 'NUEVA COLECCIÓN', a / 2, 108, 40, '#fbeef4', { ancho: a - 90 })
        colgadas(q, r, 40, 166, a - 80, 140, { tonos: pastel, paso: 60, ancho: 104, tipos: ['vestido', 'camisa', 'chompa'] })
        caja2d(q, 60, 372, a - 120, 140, '#e9e2d6')
        for (let z = 70; z < a - 110; z += 58) doblada(q, r, z, 372, 48, 46, pastel)
      },
      piso: '#cfc9c0', junta: '#a39b90', techo: '#dedad2', luces: 3, sombra: 0.3,
    })
    elipse(g, 332, 474, 96, 9, '#00000066')
    caja2d(g, 246, 410, 172, 62, '#d9c7ae')
    degradado(g, 246, 410, 172, 62, ['#ffffff3b', '#0000004d'])
    caja2d(g, 240, 404, 184, 8, '#efe4d2')
    for (let i = 0; i < 4; i++) doblada(g, r, 248 + i * 43, 404, 38, 30, pastel)
    aviso(g, r, 300, 426, 64, 34, ['Bs. 50'], '#f6d33c', '#c0272d')
    maniqui(g, r, 96, 474, 334, { arriba: '#d94f7c', abajo: '#2b2b33', tipo: 'vestido', falda: true, piel: '#efe4d6' })
  },
  clothIn3(g, r, w, k) {
    // Casacas y sombreros sobre tabla oscura.
    const tabla = (q, a, h) => { pared(q, a, h, '#8f6844', '#3b2718'); for (let y = 0; y < h; y += 30) caja2d(q, 0, y, a, 2, '#00000038') }
    sala(g, k, w, {
      fondo: 3.4,
      izq(q, a, h) { tabla(q, a, h); canto(q, r, 8, 118, a - 14, 200, abrigo); for (let z = 16; z < a - 40; z += 46) zapato(q, z, 470, 40, 'cordon', una(r, CUERO)) },
      der(q, a, h) { tabla(q, a, h); canto(q, r, 8, 118, a - 14, 200, abrigo); caja2d(q, 6, 402, a - 12, 6, '#c9a277'); for (let z = 14; z < a - 50; z += 54) doblada(q, r, z, 402, 46, 46, abrigo) },
      atras(q, a, h) {
        tabla(q, a, h)
        for (const y of [150, 214]) { caja2d(q, 24, y, a - 48, 5, '#c9a277'); for (let z = 52; z < a - 30; z += 56) gorra(q, z, y, 46, una(r, abrigo)) }
        colgadas(q, r, 34, 258, a - 68, 180, { tonos: abrigo, paso: 62, ancho: 112, tipos: ['casaca', 'casaca', 'saco', 'chompa'] })
      },
      piso: '#8d8478', junta: '#625a50', techo: '#b9b1a2', luces: 2,
    })
    maniqui(g, r, 74, 474, 318, { arriba: '#5b6147', abajo: '#24314a', tipo: 'casaca' })
  },
  sport(g, r) {
    // Camisetas con número, pelotas y zapatillas.
    vidrio(g)
    tubo(g, 160, 13, 246)
    caja2d(g, 0, 38, A, 4, '#aeb3b3')
    const colores = [['#c8232c', '#f7f3e8'], ['#f2c12e', '#1f5f3a'], ['#2d7fc1', '#f7f3e8'], ['#1f7a45', '#f5d63c'], ['#f2efe6', '#2a3f86']]
    colores.forEach(([c, d], i) => camiseta(g, r, 34 + i * 63, 48, 76, 100, c, d, [9, 10, 7, 11, 8][i]))
    for (let i = 0; i < 3; i++) prenda(g, r, 56 + i * 104, 170, 96, 108, una(r, ['#1e2638', '#2b2b2f', '#7c2230', '#33716f']), { tipo: 'casaca', clase: 'pecho', c2: '#ece6d9' })
    estante(g, r, 0, 282, A, 84, 1, '#c9ccc8', (x, y, b) => {
      for (let i = 0; i < 6; i++) {
        const a = x + 26 + i * ((b - 46) / 5)
        if (i % 2) zapato(g, a - 24, y, 50, 'deporte', una(r, VIVO))
        else {
          const c = ['#f4f1e8', '#d9762c', '#f4f1e8'][i / 2]
          elipse(g, a, y - 20, 20, 20, c)
          for (let j = 0; j < 5; j++) elipse(g, a + 12 * Math.cos(j * 1.26), y - 20 + 12 * Math.sin(j * 1.26), 4.4, 4.4, '#1d1f24')
          elipse(g, a - 7, y - 28, 6, 4, '#ffffff66')
        }
      }
    })
    gondola(g, 0, 372, A, 108, '#264d7a')
    rotulo(g, 'ROPA DEPORTIVA', 160, 418, 29, '#fdf6e0', { ancho: 280 })
    rotulo(g, 'EQUIPOS · CONJUNTOS', 160, 452, 16, '#f6d33c', { ancho: 270 })
  },
  bags2(g, r) {
    // Cinturones colgados, billeteras y maletas con ruedas.
    vidrio(g)
    tubo(g, 160, 13, 240)
    caja2d(g, 10, 34, A - 20, 5, '#aeb3b3')
    for (let x = 18; x < A - 14; x += 14.5) {
      const c = una(r, CUERO), l = 128 + r() * 16
      caja2d(g, x, 40, 7, l, c)
      caja2d(g, x, 40, 2, l, '#ffffff2e')
      redondo(g, x - 2, 38, 11, 12, 2, '#d4b468')
      caja2d(g, x + 1.5, 42, 4, 5, '#2a2320')
      for (let y = l - 14; y < l + 24; y += 7) caja2d(g, x + 2.6, y, 1.8, 1.8, '#00000080')
    }
    estante(g, r, 0, 196, A, 62, 1, '#c9b28c', (x, y) => {
      for (let i = 0; i < 9; i++) { const c = una(r, CUERO); redondo(g, x + 6 + i * 34, y - 22, 29, 22, 3, c); caja2d(g, x + 6 + i * 34, y - 12, 29, 1.6, '#ffffff2e'); caja2d(g, x + 30 + i * 34, y - 14, 5, 5, '#d4b468') }
    })
    gondola(g, 0, 452, A, 28, '#4b4540')
    let x = 8
    for (const [b, h, c] of [[82, 164, '#b3232d'], [64, 130, '#2a3f6b'], [74, 148, '#26282d'], [60, 116, '#7d4c86']]) { maleta(g, x, 452, b, h, c); x += b + 9 }
    aviso(g, r, 226, 288, 74, 32, ['MALETAS'], '#f6d33c', '#1d1a18')
  },
  hogar2(g, r) {
    // Electrodomésticos con su precio.
    vidrio(g)
    tubo(g, 160, 13, 250)
    estante(g, r, 0, 26, A, 350, 4, '#cfd2d0', (x, y, b, h, i) => {
      if (i === 0) for (let j = 0; j < 3; j++) televisor(g, x + 6 + j * 104, y, 94)
      else if (i === 1) for (let j = 0; j < 7; j++) licuadora(g, x + 8 + j * 44, y, 66, una(r, ['#f0eee8', '#c8232c', '#26282d', '#e4a531']))
      else if (i === 2) for (let j = 0; j < 4; j++) radio(g, x + 6 + j * 78, y, 68, una(r, ['#26282d', '#b3b7ba', '#8f1d2b', '#2a3f6b']))
      else for (let j = 0; j < 5; j++) j % 2 ? olla(g, x + 6 + j * 62, y, 52, 40, '#b9bcbd') : plancha(g, x + 6 + j * 62, y, 52, una(r, ['#2d7fc1', '#d8d9d6', '#c8232c']))
      for (let j = 0; j < 4; j++) aviso(g, r, x + 26 + j * 78, y + 1, 26, 11, ['Bs. ' + [180, 95, 240, 320][(i + j) % 4]], '#ffe45c')
    })
    // Cocina a gas al pie.
    caja2d(g, 0, 378, A, 102, '#1b1d21')
    for (const a of [8, 166]) {
      redondo(g, a, 384, 146, 92, 4, '#e9e8e2')
      for (let j = 0; j < 4; j++) elipse(g, a + 24 + j * 33, 396, 7, 7, '#2a2c30'), caja2d(g, a + 23 + j * 33, 390, 2, 6, '#f4f1e8')
      redondo(g, a + 12, 412, 122, 52, 4, '#24272c')
      forma(g, '#ffffff2e', [[a + 18, 460], [a + 50, 416], [a + 74, 416], [a + 42, 460]])
      caja2d(g, a + 20, 408, 106, 4, '#b9bcbd')
    }
  },
  paper2(g, r) {
    // Librería: mapas, globos, cartulinas, cuadernos y estuches de colores.
    vidrio(g)
    tubo(g, 160, 13, 250)
    mapa(g, 14, 34, 84, 96)
    mapa(g, 222, 34, 84, 96)
    for (let i = 0; i < 3; i++) globo(g, 128 + i * 33, 128, 46)
    estante(g, r, 0, 134, A, 232, 4, '#b48a56', (x, y, b, h, i) => {
      if (i === 0) for (let j = 0; j < 24; j++) { const c = VIVO[j % 8]; caja2d(g, x + 4 + j * 13, y - 44, 11, 44, c); elipse(g, x + 9.5 + j * 13, y - 44, 5.5, 3, '#fbf6e8'); elipse(g, x + 9.5 + j * 13, y - 44, 2.6, 1.4, '#00000066') }
      else if (i === 1) libros(g, r, x, y, b, h * 0.9)
      else if (i === 2)
        for (let j = 0; j < 6; j++) {
          // Cajas de lápices de colores abiertas.
          const a = x + 6 + j * 52
          redondo(g, a, y - 42, 46, 42, 3, una(r, VIVO))
          for (let q = 0; q < 10; q++) { caja2d(g, a + 4 + q * 3.9, y - 36, 3, 22, VIVO[(q + j) % 8]); forma(g, '#eccb98', [[a + 4 + q * 3.9, y - 36], [a + 5.5 + q * 3.9, y - 41], [a + 7 + q * 3.9, y - 36]]) }
          caja2d(g, a, y - 15, 46, 15, '#fbf6e8')
        }
      else for (let j = 0; j < 7; j++) j % 3 === 2 ? mochila(g, x + 22 + j * 44, y, 46, una(r, VIVO)) : cajita(g, r, x + 4 + j * 44, y, 36, 40, una(r, VIVO))
    })
    gondola(g, 0, 370, A, 110, '#2f5f9a')
    rotulo(g, 'LIBRERÍA · PAPELERÍA', 160, 414, 25, '#fdf6e0', { ancho: 290 })
    rotulo(g, 'MAPAS · TEXTOS · CUADERNOS', 160, 448, 15, '#ffd66b', { ancho: 280 })
  },
  railB(g, r) {
    // Blusas y polleras por color, chalinas y sombreros.
    vidrio(g)
    tubo(g, 160, 13, 236)
    for (let i = 0; i < 5; i++) {
      const x = 36 + i * 62, c = una(r, ['#2a2320', '#5a3423', '#8a6a4a', '#1c1d22', '#c9b28c'])
      elipse(g, x, 60, 29, 6, c)
      forma(g, c, [[x - 15, 59], [x - 13, 34, x, 33], [x + 13, 34, x + 15, 59]])
      caja2d(g, x - 15, 52, 30, 5, '#00000059')
    }
    caja2d(g, 0, 67, A, 5, '#c9b28c')
    colgadas(g, r, 6, 92, A - 12, 118, { tonos: ['#f3efe6', '#e9a7b5', '#a7c9df', '#d94f7c', '#7d5a86', '#33716f'], paso: 40, ancho: 78, tipos: ['camisa', 'chompa', 'camisa'] })
    caja2d(g, 0, 228, A, 4, '#aeb3b3')
    for (let i = 0; i < 9; i++) {
      // Polleras plisadas.
      const x = 6 + i * 34.6, c = una(r, ['#8f2b46', '#33716f', '#51405c', '#b64a32', '#2d5fa8', '#1e2638'])
      forma(g, c, [[x + 7, 232], [x + 28, 232], [x + 36, 330], [x - 1, 330]])
      for (let j = 0; j < 6; j++) trazo(g, j % 2 ? '#ffffff26' : '#00000047', 1.6, [[x + 9 + j * 3.6, 234], [x + 1 + j * 6.6, 329]])
      caja2d(g, x - 1, 321, 37, 4, '#e2c06a80')
    }
    estante(g, r, 0, 338, A, 60, 1, '#c9b28c', (x, y, b) => { for (let z = x + 3; z < x + b - 40; z += 52) doblada(g, r, z, y, 46, 40, TELA) })
    gondola(g, 0, 402, A, 78, '#5d3b52')
    for (let i = 0; i < 6; i++) { const c = una(r, pastel); forma(g, c, [[8 + i * 52, 402], [52 + i * 52, 402], [46 + i * 52, 446], [30 + i * 52, 452], [14 + i * 52, 446]]); for (let j = 0; j < 5; j++) caja2d(g, 16 + i * 52 + j * 6.4, 446, 2, 9, c) }
  },
})
