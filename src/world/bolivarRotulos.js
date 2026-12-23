// Letreros de los locales entre La Plata y Pagador, leídos en las vistas a pie
// de calle. Cada uno se pinta en su proporción real y ocupa en el atlas el
// sitio que le toca por tamaño: ninguna letra se estira.
import * as T from 'three'
import { isPhone, lazyCanvasTexture } from './gpuMemory'
import { random } from './path'
import { HIERRO } from './materia'
import { VIVO, CUERO, una, caja2d, degradado, forma, elipse, trazo, redondo, rotulo, grano, resplandor, celular, zapato, camara, lentes } from './bolivarObjetos'

const marino = '#253a72', azul = '#1f67a8', lima = '#a9c23a', papel = '#fbf6e8', carmin = '#b3222c', tinta = '#1f242e'
const serif = 'Georgia, "Liberation Serif", serif'
// Predio, posición en el frente (0–1), altura del centro, ancho, alto y vuelo
// en metros; título, bajada, fondo y tinta.
const signs = [
  [1701, 0.695, 3.021, 2.484, 1.021, 0.637, 'JHACIEL - CEL', 'tigo', marino],
  [1701, 0.694, 2.396, 2.548, 0.243, 0.996, 'AQUÍ TIGO', '', '#d2d8d3', '#244e99'],
  [1701, 0.897, 2.812, 1.769, 0.612, 0.44, 'H-D', 'LACOSTE · POLO · DIESEL', '#dce0d5', '#27523e'],
  [1717, 0.68, 2.99, 3.3, 0.72, 0.42, 'HUARI', 'CERVEZA', carmin, '#f7e3a1'],
  [1725, 0.124, 2.967, 2.49, 0.762, 0.428, 'SAMSUNG', 'VENTA DE CELULARES', '#2f86b9'],
  [1725, 0.708, 2.93, 2.762, 0.79, 0.408, 'REY SHOPPING', 'ACCESORIOS', '#30305f'],
  [1725, 0.919, 2.742, 1.076, 0.382, 0.431, 'Banco Unión', '', '#303562'],
  [1725, 0.656, 3.901, 2.757, 0.789, 0.381, 'aquí', '', '#f1efe8', '#2f86b9'],
  [-1714, 0.31, 2.98, 2.95, 0.78, 0.42, 'FARMACIA', 'SAN JORGE', '#8d4a80', '#dbe8a6'],
  [-1719, 0.381, 3.779, 4.03, 1.004, 0.409, 'VIVA', 'MEG@NET', lima],
  [-1719, 0.387, 2.584, 4.003, 0.213, 0.992, 'VIVA×5', '', '#96b42f'],
  [-1727, 0.305, 2.99, 4.6, 0.74, 0.4, 'XCLUSIVO', '', '#26262c', '#e9e2d2'],
  [-1738, 0.572, 4.545, 5.79, 1.556, 0.55, 'MODA EN PIE', 'Calzados de confort', '#254061'],
  [-1738, 0.625, 2.972, 4.28, 0.653, 0.378, 'MODA EN PIE', 'Calzados de confort', '#21568e'],
  [1738, 0.829, 3.899, 3.683, 0.923, 0.491, 'FUJI COLOR', 'FOTOS DIGITALES   Nº 357', '#1f8a50'],
  [1738, 0.969, 3.592, 0.894, 0.462, 0.529, 'Nikon', '', '#f7c62f', tinta],
  [1738, 0.219, 2.897, 6.652, 0.705, 0.526, 'Tip Top', 'HELADOS · CONFITERÍA', '#e8b3a8', '#7a2430'],
  [1752, 0.49, 3.302, 2.397, 0.893, 0.424, 'BOLÍVAR', 'EDIFICIO', '#5a9ad0', '#14304f'],
  [1752, 0.834, 2.994, 3.872, 0.773, 0.357, 'Zona Casual', 'MODA', '#931d57'],
  [-1752, 0.087, 3.817, 2.816, 1.219, 0.861, 'ARCÁNGEL', 'MIGUEL', '#512626', '#f5dfa6'],
  [-1752, 0.626, 2.992, 5.873, 0.731, 0.423, 'Zona Casual', '', '#9cc3c9', '#23566b'],
  [-1752, 0.463, 1.781, 1.054, 1.538, 0.451, 'Zona Casual', 'MODA', '#3f8ba9'],
  [-1768, 0.123, 3.013, 2.019, 1.167, 0.403, 'INTERNET', 'FOTOCOPIAS', '#ead5ab', '#8a3b2c'],
  [-1768, 0.547, 3.39, 5.238, 0.974, 0.414, 'NUEVA CEL', 'tigo', '#2c4a94'],
  [-1768, 0.884, 3.391, 3.285, 0.842, 0.715, 'GREYMAR CELL', 'tigo', '#263f86'],
  [-1768, 0.884, 2.682, 3.285, 0.541, 0.835, 'Aquí Tigo', '', '#f1efe6', '#263f86'],
  [1763, 0.634, 2.984, 2.226, 0.491, 0.426, 'OUTDOOR', 'ACCESORIOS', '#2f7397'],
  [1763, 0.411, 2.984, 2.369, 0.485, 0.425, 'SPORT', 'EQUIPAMIENTO', '#d5e1db', '#33483f'],
  [1772, 0.188, 3.143, 3.544, 1.007, 0.389, 'R-DUS CEL', 'tigo', azul],
  [1772, 0.514, 3.163, 2.431, 0.971, 0.415, 'mayorista', 'autorizado', '#efe6cf', '#183962'],
  [1772, 0.845, 3.02, 2.62, 0.78, 0.4, 'ROMAN', 'JEANS', marino],
  [1780, 0.287, 3.224, 3.553, 1.151, 0.415, 'Silvia', 'Moda & Stilo', '#b8232f'],
  [1787, 0.119, 3.063, 2.426, 0.913, 0.444, 'VIVA', 'YAJCEL', '#eef0e2'],
  [1787, 0.495, 2.98, 2.7, 0.56, 0.4, 'REGAL', '', '#5a3426', '#e0b765'],
  [-1787, 0.31, 2.98, 3.7, 0.72, 0.4, 'PUNTO IDEAL', '', '#e4dbce', '#2d3338'],
  [-1779, 0.138, 3.378, 2.324, 1.582, 0.439, 'Canela', 'MODA', '#6a3f33'],
  [-1794, 0.541, 3.45, 3.337, 0.819, 0.503, 'Abdías López', '', '#f3f1e8', '#23549a'],
  [-1808, 0.315, 3.073, 2.475, 0.739, 0.487, 'Bata', '', '#f3eee2', '#c21f2e'],
  [-1812, 0.81, 2.98, 3.4, 0.76, 0.42, 'Bata', '', '#f3eee2', '#c21f2e'],
  [1808, 0.814, 2.987, 3.435, 0.771, 0.411, 'ROCK MANIA', 'Poleras · Rock · Punk', '#202326', '#d9d0c0'],
  [1808, 0.677, 1.339, 1.011, 1.762, 0.503, 'PERSONALIZA', 'TUS TAZAS', '#195495'],
  [1814, 0.859, 3.027, 3.137, 0.681, 0.423, 'VIVA', 'estás vivo', lima],
  [1829, 0.419, 3.131, 3.432, 1.012, 0.419, 'entel', 'Líder en telecomunicaciones', '#f0f0ea'],
  [1829, 0.641, 1.514, 1.497, 1.452, 0.474, 'entel', '', '#f0f0ea'],
  [1829, 0.145, 2.98, 3.1, 0.72, 0.4, 'Punto tigo', '', marino],
  [-1829, 0.194, 3.476, 4.153, 1.416, 0.677, 'Infantil', 'Divierte tu mundo', '#e7e0ca'],
  [-1829, 0.539, 3.238, 3.272, 0.906, 0.457, 'FhusionCel', 'Protectores de pantalla y estuches', '#2f5069'],
  [-1843, 0.411, 3.143, 3.372, 0.927, 0.43, 'ESM', 'ESCENCIA SPA MÉDICO', '#dcdcd6', '#7d3a78'],
  [1842, 0.69, 3.179, 7.624, 1.228, 0.517, 'Punto tigo', 'ACHO CEL', '#1c6ea6'],
  [1842, 0.389, 1.396, 1.458, 1.946, 0.497, 'ACCICELL', 'TELEFONÍA', '#cf3a2f'],
  [1842, 0.965, 1.412, 1.171, 1.942, 0.51, 'SERVICIO', 'TÉCNICO', '#b13030'],
  [1856, 0.481, 3.016, 4.128, 0.764, 0.437, 'entel', 'www.entel.bo', '#f0f0ea'],
  [1856, 0.322, 1.491, 0.989, 2.179, 0.418, 'TÉCNICO', 'CELULARES', '#e8c22f', '#282d4c'],
  [1856, 0.83, 2.99, 2.7, 0.76, 0.42, 'Polar', 'AGENCIA', '#23272a', '#4fb56d'],
  [1867, 0.395, 3.026, 6.151, 0.901, 0.404, 'Los Andes ProCredit', '', '#f5f2ea', '#b32634'],
  [1873, 0.507, 3.945, 2.596, 1.041, 0.938, 'Mary', 'Uñas Bonitas', '#78382e', '#f0cbaa'],
  [1873, 0.511, 2.98, 2.284, 0.756, 0.537, 'GALERÍA', 'IRMA', '#322d42', '#f0c74b'],
  [1873, 0.842, 3.133, 1.967, 0.791, 0.506, 'HILDA', 'tigo', marino],
  [-1879, 0.645, 2.98, 3.9, 0.74, 0.4, 'SONY', '', '#1d1d21', '#eceae4'],
  [-1887, 0.231, 3.001, 3.813, 0.832, 0.408, 'VIVA', 'estás vivo', lima],
  [-1887, 0.71, 2.98, 4.7, 0.76, 0.4, 'FARMACIA', 'SAN MIGUEL', '#f3f1e9', '#b8242f'],
  [1896, 0.825, 2.99, 3.6, 0.76, 0.42, 'ATHLETIC', 'STORE', '#e5702b'],
  [1901, 0.11, 2.99, 2.45, 0.56, 0.42, 'ATHLETIC', 'STORE', '#e5702b'],
  [1901, 0.87, 2.99, 2.8, 0.76, 0.42, 'ÓPTICA', '', carmin],
  [-1896, 0.165, 2.99, 3, 0.74, 0.42, 'Punto tigo', '', marino],
  [-1896, 0.56, 3.12, 3.9, 1.16, 0.5, 'Óptica', 'Nueva Visión', '#b8202c'],
  [-1899, 0.845, 2.99, 3.3, 0.74, 0.42, 'Punto tigo', '', marino],
  [1917, 0.655, 2.99, 2.6, 0.62, 0.42, 'VIVA', 'estás vivo', lima],
  [1922, 0.35, 2.99, 4, 0.78, 0.42, 'VIVA', 'estás vivo', lima],
  [1922, 0.633, 3.034, 2.946, 0.829, 0.471, 'Musimundo', 'tigo money', '#f3c93f', '#24386f'],
  [1922, 0.884, 3.066, 2.578, 0.739, 0.471, 'entel', 'Líder en telecomunicaciones', '#f0f0ea'],
  [1922, 0.884, 2.52, 2.469, 0.36, 0.471, 'FLASHEO', 'DE CELULARES', '#e9f0f2', '#1d2a45'],
  [-1922, 0.675, 3.0, 4.2, 0.8, 0.42, 'VIVA', 'estás vivo', lima],
  [-1922, 0.151, 3.104, 2.776, 0.638, 0.471, 'YUMI', '', '#8f3a24', '#f6cb6d'],
  [1934, 0.1, 3.1, 2.62, 0.56, 0.476, 'FOTO SHOP', 'LABORATORIO FOTOGRÁFICO DIGITAL', '#2a2226', '#f4ead6'],
  [1934, 0.377, 3.826, 3.521, 0.576, 1.075, 'EDIFICIO PINTO', '', '#ede8da', '#3b352f'],
  [1934, 0.595, 2.99, 3.3, 0.74, 0.42, 'Punto tigo', '', marino],
  [1934, 0.826, 5.182, 3.0, 0.86, 0.774, 'CENTRO DENTAL', '', '#c5d8d7', '#12486b'],
  [-1936, 0.35, 3.0, 4.5, 0.78, 0.42, 'Punto tigo', 'LA CATALANA', marino],
  [-1936, 0.615, 2.97, 3.1, 0.7, 0.42, 'VIVA', 'estás vivo', lima],
  [-1936, 0.601, 3.729, 2.87, 0.489, 0.471, 'YANBAL', '', '#c97f6d'],
  [1947, 0.4, 3.0, 3.9, 0.82, 0.42, 'ATHLETIC', 'STORE', '#e5702b'],
  [1959, 0.685, 2.996, 3.5, 0.74, 0.42, 'LITO KIDS', '', '#cfe0c8'],
  [1970, 0.484, 3.009, 6.05, 0.829, 0.41, 'Manaco', 'Símbolo de calidad', '#f6f0e1', '#c4222d'],
  [1970, 0.875, 3.05, 2.62, 0.62, 0.36, 'Punto tigo', '', marino],
  [1985, 0.54, 3.05, 4.7, 0.98, 0.5, 'FARMACIA', 'Americana', '#c4232f'],
  [1999, 0.5, 3.27, 11.2, 0.9, 0.498, 'Banco Ecofuturo', '', '#4cae3c'],
  [2004, 0.5, 3.27, 12.1, 0.9, 0.498, 'Banco Ecofuturo', '', '#4cae3c'],
  [-1999, 0.525, 2.99, 4.4, 0.76, 0.42, 'MODA CELULAR', '', '#2b7669', '#f7efd9'],
  // Frente de la marquesina del colegio.
  [-1963, 0.745, 3.17, 5.3, 0.98, 1.01, 'LA FUENTE DEL SABER', 'LIBRERÍA Y PAPELERÍA', '#e2662e', '#fff6dc'],
  [-1950, 0.175, 3.17, 4.0, 0.94, 1.01, 'RUNNER', 'ROPA DEPORTIVA', '#e4e0d3', '#23486e'],
  [-1950, 0.795, 2.5, 1.7, 0.4, 0.42, 'Codecell', '', '#7f9a3a', '#f7f4e2'],
  [-1950, 0.86, 3.17, 3.3, 0.94, 1.01, 'Punto tigo', '', marino],
  // De la Soria Galvarro a la plaza; las tablas las pone laPlataStudies.js.
  [2025, 0.5805, 3.62, 3.3, 0.95, 0.4, 'CTI MOVIL', 'tigo', '#2350a8'],
  [2025, 0.589, 2.975, 1.7, 0.31, 0.3, 'SERVICIO TÉCNICO', '', '#17191c', '#e8c86a'],
  [2025, 0.8086, 2.95, 0.42, 1.25, 0.385, 'BAÑO', 'PÚBLICO', '#f4f0e6', '#c9302c'],
  [2037, 0.1598, 4.659, 3.378, 1.345, 0.4, 'El Negrito', '', '#f2e2bd', '#1f7a48'],
  [2049, 0.5, 3.429, 9.974, 0.989, 0.4, 'FARMACIA SANTA MARTA', '', '#eceae4'],
  [2049, 0.3617, 2.3, 0.36, 0.58, 0.2, 'TURNO', 'FARMACIA DE', '#f1efe8', '#c9302c'],
  [2060, 0.4715, 3.113, 2.242, 1.046, 0.392, 'DEFENSORÍA DEL PUEBLO', '', '#f4f2ec', '#2f3438'],
  [2060, 0.8383, 3.587, 3.764, 1.171, 0.4, 'Grupo Fortaleza', '', '#1c3a94'],
  [-2043, 0.908, 0.72, 1.1, 1.07, 0.99, 'entel', '', '#f0f0ea'],
  [-2043, 0.869, 7.6, 2.3, 0.72, 0.372, 'entel', 'Líder en telecomunicaciones', '#f0f0ea'],
  // De la 6 de Agosto a media cuadra.
  [-5003, 0.21, 2.99, 4.2, 0.8, 0.42, 'VIVA', 'SESITEL', lima],
  [-5004, 0.23, 3.0, 4.3, 0.8, 0.42, 'GALERÍA ORURO', '', '#5f7fae'],
  [-5004, 0.73, 3.0, 4.9, 0.82, 0.42, 'POLLOS AL SPIEDO', 'BROASTER', '#c9502a', '#ffe58a'],
  [-5005, 0.2, 3.0, 3.9, 0.8, 0.42, 'FARMACIA', 'ESTRELLA BLANCA', '#f3f1e9'],
  [-5005, 0.5, 2.99, 1.5, 0.56, 0.36, 'BAÑO PÚBLICO', '', '#17452f', '#8df2b4'],
  [-5005, 0.8, 1.42, 1.85, 1.85, 0.115, 'WELLA', '', '#c4232f'],
  [5001, 0.21, 2.0, 4.0, 0.3, 1.345, 'AMPLIFICACIÓN Y SONIDO', '', '#2f6b52', '#f4f1e2'],
  [5001, 0.57, 2.1, 2.9, 0.5, 0.3, 'VIVA', 'estás vivo', lima],
  [5004, 0.53, 3.06, 4.0, 0.72, 0.46, 'KRISTELL - CELL', 'tigo', marino],
  [5005, 0.48, 2.98, 2.5, 0.56, 0.5, 'REPOSTERÍA', 'CASETA Nº 39', '#d9ccaa', '#35507a'],
]
const arco = ['#d8343b', '#f0b429', '#5fae4a', '#2d8fc4', '#7a5bb0']

function tigo(g, x, y, alto, fondo) {
  // Aro abierto y la palabra dentro; las bolas de color van aparte.
  g.strokeStyle = papel
  g.lineWidth = alto * 0.05
  g.beginPath()
  g.ellipse(x, y, alto * 0.72, alto * 0.44, -0.06, 0.5, 6.05)
  g.stroke()
  rotulo(g, 'tigo', x, y - alto * 0.03, alto * 0.62, papel, { ancho: alto * 1.2 })
  trazo(g, papel, alto * 0.05, [[x + alto * 0.27, y - alto * 0.3], [x + alto * 0.36, y - alto * 0.37], [x + alto * 0.45, y - alto * 0.29]])
}
function bolas(g, x, y, s) {
  for (const [a, b, r, c] of [[-0.42, 0.12, 0.3, '#5fae4a'], [0.05, 0.3, 0.24, '#f0c62f'], [0.0, -0.22, 0.26, '#d8343b'], [0.42, 0.02, 0.2, '#58b4dd'], [0.36, -0.34, 0.12, '#f0b429']]) {
    elipse(g, x + a * s, y + b * s, r * s, r * s, c)
    elipse(g, x + (a - r * 0.3) * s, y + (b - r * 0.35) * s, r * s * 0.35, r * s * 0.25, '#ffffff40')
  }
}
function viva(g, x, y, alto, c) {
  const e = alto * 0.62, p = (k, t) => [x + (k - 2) * e * 0.93, y + (t - 0.5) * alto]
  g.lineCap = 'round'
  for (const l of [[p(0, 0), p(0.5, 1), p(1, 0)], [p(1.42, 0), p(1.42, 1)], [p(1.85, 0), p(2.35, 1), p(2.85, 0)], [p(3, 1), p(3.5, 0), p(4, 1)]]) trazo(g, c, alto * 0.2, l)
}
function entel(g, x, y, a, b, letra = 1) {
  elipse(g, x + 2, y + 3, a, b, '#00000033')
  elipse(g, x, y, a, b, '#2a6fa3')
  elipse(g, x, y, a * 0.965, b * 0.94, '#f3f8fb')
  g.save()
  g.beginPath()
  g.ellipse(x, y, a * 0.925, b * 0.885, 0, 0, 7)
  g.clip()
  degradado(g, x - a, y - b, 2 * a, 2 * b, ['#69b9e2', '#1f6fae', '#0e4379'])
  elipse(g, x - a * 0.2, y - b * 0.78, a * 0.9, b * 0.5, '#ffffff2e')
  g.restore()
  rotulo(g, 'entel', x, y + b * 0.04, b * 0.98 * letra, '#ffffff', { peso: 'italic bold', ancho: a * 1.5 })
  trazo(g, '#ffffff', b * 0.07, [[x + a * 0.05, y - b * 0.45], [x + a * 0.22, y - b * 0.66, x + a * 0.4, y - b * 0.62]])
}
function afichePoste(g, r, w, h, a, b, tono) {
  degradado(g, 0, 0, w, h, ['#ffffff24', '#00000033'])
  rotulo(g, a, w / 2, h * 0.075, h * 0.082, tono, { ancho: w * 0.9 })
  rotulo(g, b, w / 2, h * 0.155, h * 0.062, tono, { ancho: w * 0.86 })
  caja2d(g, w * 0.06, h * 0.2, w * 0.88, h * 0.012, tono)
  if (b === 'TUS TAZAS') {
    for (let i = 0; i < 6; i++) {
      const x = w * (i % 2 ? 0.72 : 0.28), y = h * (0.33 + 0.23 * Math.floor(i / 2)), s = w * 0.17, c = una(r, VIVO)
      g.strokeStyle = '#f4f1e8'
      g.lineWidth = s * 0.2
      g.beginPath()
      g.arc(x + s * 1.02, y, s * 0.42, -1.5, 1.5)
      g.stroke()
      redondo(g, x - s, y - s * 0.9, s * 2, s * 1.9, s * 0.2, '#f8f5ec')
      degradado(g, x - s, y - s * 0.9, s * 2, s * 1.9, ['#00000026', '#ffffff00', '#0000002e'], true)
      elipse(g, x, y - s * 0.86, s, s * 0.2, '#cfcabd')
      elipse(g, x, y + s * 0.1, s * 0.5, s * 0.5, c)
    }
    return
  }
  const n = Math.max(2, Math.round(w / 74)), alto = (w / n) * 1.5, filas = Math.max(1, Math.floor((h * 0.6) / (alto + 10)))
  for (let j = 0; j < filas; j++) for (let i = 0; i < n; i++) celular(g, r, (w * (i + 0.5)) / n - alto * 0.26, h * 0.235 + (j + 1) * (alto + 9), alto)
  caja2d(g, 0, h * 0.86, w, h * 0.14, tono)
  rotulo(g, 'REPARACIÓN', w / 2, h * 0.9, h * 0.042, '#1b2a55', { ancho: w * 0.84 })
  rotulo(g, 'REPUESTOS · FUNDAS', w / 2, h * 0.952, h * 0.034, '#1b2a55', { ancho: w * 0.84 })
}

const dibujos = {
  BAÑO(g, r, w, h, b, fondo, tono) {
    ;[...'BAÑO'].forEach((s, i) => {
      rotulo(g, s, w / 2 + 2, h * (0.13 + i * 0.205) + 2, w * 0.62, '#7d1d1a55')
      rotulo(g, s, w / 2, h * (0.13 + i * 0.205), w * 0.62, tono)
    })
    rotulo(g, b, w / 2, h * 0.925, w * 0.19, tono, { ancho: w * 0.86 })
  },
  TURNO(g, r, w, h, b, fondo, tono) {
    caja2d(g, w * 0.08, h * 0.07, w * 0.07, h * 0.13, tono)
    caja2d(g, w * 0.045, h * 0.115, w * 0.14, h * 0.042, tono)
    rotulo(g, b, w * 0.58, h * 0.085, h * 0.062, tono, { ancho: w * 0.72 })
    rotulo(g, 'TURNO', w * 0.58, h * 0.175, h * 0.09, tono, { ancho: w * 0.72 })
    caja2d(g, w * 0.17, h * 0.27, w * 0.66, h * 0.64, '#fdfdf8')
    for (let i = 0; i < 11; i++) caja2d(g, w * 0.22, h * (0.32 + i * 0.05), w * (0.3 + r() * 0.26), h * 0.014, i === 3 ? '#2d7a4a' : '#5b6470')
  },
  // Letras de acero pulido clavadas en una faja blanca.
  'FARMACIA SANTA MARTA'(g, r, w, h, b) {
    for (let i = 0; i < 9; i++) degradado(g, r() * w, h * 0.1, 3 + r() * 5, h * (0.4 + r() * 0.5), ['#6b665c00', '#6b665c2b', '#6b665c00'])
    const y = h * 0.53, t = h * 0.6, a = { ancho: w * 0.9, letra: serif }
    rotulo(g, 'FARMACIA SANTA MARTA', w / 2 + 9, y + 9, t, '#3a383655', a)
    for (let i = 5; i > 0; i--) rotulo(g, 'FARMACIA SANTA MARTA', w / 2 + i, y + i, t, '#4a4d50', a)
    const m = g.createLinearGradient(0, -t * 0.42, 0, t * 0.42)
    for (const [k, c] of [[0, '#f4f6f6'], [0.3, '#b3bbc0'], [0.46, '#6e777d'], [0.52, '#3f474d'], [0.6, '#9a9285'], [0.82, '#d9d4c8'], [1, '#8c9296']]) m.addColorStop(k, c)
    rotulo(g, 'FARMACIA SANTA MARTA', w / 2, y, t, m, a)
  },
  'DEFENSORÍA DEL PUEBLO'(g, r, w, h, b, fondo, tono) {
    const x = w / 2, y = h * 0.4, s = h * 0.29
    ;['#8f2f2c', '#2f7a68', '#6a9460', '#cdb27c'].forEach((c, i) => {
      const p = (i - 1) * 1.5708 + 0.05, q = p + 1.47
      g.beginPath()
      g.moveTo(x + 3 * Math.cos((p + q) / 2), y + 3 * Math.sin((p + q) / 2))
      g.arc(x, y, s, p, q)
      g.closePath()
      g.fillStyle = c
      g.fill()
      for (const k of [0.45, 0.7]) {
        g.beginPath()
        g.arc(x, y, s * k, p + 0.15, q - 0.15)
        g.strokeStyle = '#f4f2ec'
        g.lineWidth = s * 0.06
        g.stroke()
      }
    })
    rotulo(g, 'DEFENSORÍA DEL PUEBLO', x, h * 0.81, h * 0.125, tono, { ancho: w * 0.9, peso: 'normal' })
    rotulo(g, 'ESTADO PLURINACIONAL DE BOLIVIA', x, h * 0.915, h * 0.055, '#8a9096', { ancho: w * 0.7, peso: 'normal' })
  },
  // Lona azul con el elefante blanco de la empresa y su filete rojo.
  'Grupo Fortaleza'(g, r, w, h) {
    const e = h * 0.0062, x = w * 0.77, y = h * 0.14, p = (a, b) => [x + a * e, y + b * e]
    forma(g, '#f4f4f0', [p(0, 34), [...p(4, 6), ...p(34, 4)], [...p(60, 2), ...p(66, 26)], p(68, 60), p(56, 60), p(54, 44), p(40, 46), p(40, 62), p(27, 62), p(25, 44), p(12, 42)])
    forma(g, '#f4f4f0', [p(12, 42), [...p(-12, 44), ...p(-15, 20)], [...p(-14, 4), ...p(4, 6)], p(16, 14)])
    forma(g, '#f4f4f0', [p(-14, 24), [...p(-26, 40), ...p(-22, 64)], p(-15, 62), [...p(-17, 44), ...p(-6, 38)]])
    forma(g, '#c9d2e8', [p(0, 12), [...p(16, 8), ...p(14, 26)], [...p(8, 34), ...p(0, 26)]])
    elipse(g, ...p(-9, 18), 2.2 * e, 2.4 * e, '#1c3a94')
    caja2d(g, w * 0.06, h * 0.72, w * 0.88, h * 0.035, '#d8343b')
    rotulo(g, 'Grupo Fortaleza', w * 0.06, h * 0.44, h * 0.29, papel, { lado: 'left', ancho: w * 0.6 })
  },
  'El Negrito'(g, r, w, h, b, fondo, tono) {
    // Tres platos servidos y el óvalo de la casa.
    const x = w * 0.27, y = h * 0.5
    elipse(g, x + 3, y + 4, w * 0.235, h * 0.4, '#5a3a1c4d')
    elipse(g, x, y, w * 0.235, h * 0.4, '#e2b33f')
    elipse(g, x, y, w * 0.222, h * 0.365, tono)
    elipse(g, x, y, w * 0.206, h * 0.325, '#e2b33f')
    elipse(g, x, y, w * 0.2, h * 0.31, '#14603a')
    rotulo(g, 'El', x - w * 0.09, y - h * 0.12, h * 0.17, papel, { peso: 'italic bold', letra: serif })
    rotulo(g, 'Negrito', x + 2, y + h * 0.075, h * 0.25, '#1a1a1a66', { peso: 'italic bold', letra: serif, ancho: w * 0.35 })
    rotulo(g, 'Negrito', x, y + h * 0.065, h * 0.25, papel, { peso: 'italic bold', letra: serif, ancho: w * 0.35 })
    ;[['#c98a3f', '#7a4420'], ['#f0c062', '#b7462c'], ['#e8d9b0', '#6d8f3a']].forEach(([c, d], i) => {
      const px = w * (0.6 + i * 0.15), py = h * (i % 2 ? 0.62 : 0.42), s = h * 0.25
      elipse(g, px + 2, py + 4, s, s * 0.62, '#5a3a1c4d')
      elipse(g, px, py, s, s * 0.62, '#fbf8ef')
      elipse(g, px, py, s * 0.76, s * 0.45, '#e4ddcc')
      for (let k = 0; k < 9; k++) elipse(g, px + (r() - 0.5) * s * 0.95, py - s * 0.05 + (r() - 0.5) * s * 0.42, s * (0.12 + r() * 0.12), s * (0.08 + r() * 0.07), k % 3 ? c : d)
      for (let k = 0; k < 5; k++) trazo(g, '#f3cf72', s * 0.06, [[px + s * (0.15 + k * 0.08), py + s * 0.2], [px + s * (0.3 + k * 0.08), py - s * 0.14]])
      elipse(g, px - s * 0.4, py + s * 0.12, s * 0.15, s * 0.1, '#5f9a3d')
    })
  },
  VIVA(g, r, w, h, sub, fondo) {
    const claro = fondo.startsWith('#e'), c = claro ? '#7fa62b' : '#fdfdf4'
    if (claro) forma(g, '#8fb832', [[w * 0.56, h], [w * 0.62, h * 0.4, w * 0.8, h * 0.05], [w * 0.92, 0], [w, 0], [w, h]])
    else elipse(g, w * 1.0, h * 0.62, h * 0.62, h * 0.95, '#2d3f8c'), elipse(g, w - h * 0.62, h * 1.02, h * 0.34, h * 0.3, '#f6f7ea')
    const grande = sub === 'estás vivo', s = grande ? h * 0.5 : h * 0.44, x = grande ? w * 0.4 : w * 0.6
    viva(g, x, h * (grande ? 0.42 : 0.4), s, claro ? '#ffffff' : c)
    if (claro) viva(g, x, h * 0.4, s * 0.97, '#4d7a1d')
    rotulo(g, 'estás vivo', x + s * 0.5, h * 0.82, h * 0.19, claro ? '#ffffff' : '#36402a', { peso: 'normal' })
    if (!grande) rotulo(g, sub, w * 0.2, h * 0.5, h * 0.24, '#2f3f4b', { ancho: w * 0.32 })
  },
  'VIVA×5'(g, r, w, h) {
    for (let i = 0; i < 5; i++) viva(g, (w * (i + 0.5)) / 5, h * 0.48, h * 0.44, '#fdfdf4')
  },
  entel(g, r, w, h, sub, fondo) {
    if (h > w * 0.6) return entel(g, w / 2, h * 0.47, w * 0.44, h * 0.3)
    forma(g, '#2a6fa3', [[0, 0], [w * 0.34, 0], [w * 0.2, h * 0.12, w * 0.12, h * 0.3], [w * 0.05, h * 0.42, 0, h * 0.44]])
    rotulo(g, sub.startsWith('www') ? sub : 'www.entel.bo', w * 0.115, h * 0.12, h * 0.11, '#ffffff', { ancho: w * 0.2 })
    entel(g, w * 0.5, h * 0.44, Math.min(w * 0.2, h * 0.62), h * 0.35)
    const n = [['móvil', '#c2362f'], ['mega 10', '#2f79ae'], ['4G', '#3c4046'], ['ancha', '#d98a2b']]
    n.forEach(([s, c], i) => {
      const x = w * [0.09, 0.22, 0.78, 0.91][i], y = h * (i % 3 ? 0.68 : 0.6)
      elipse(g, x, y, h * 0.19, h * 0.15, c)
      rotulo(g, s, x, y, h * 0.12, '#ffffff', { ancho: h * 0.32 })
    })
    if (!sub.startsWith('www')) rotulo(g, sub, w / 2, h * 0.9, h * 0.1, '#4a5660', { peso: 'normal' })
  },
  'Aquí Tigo'(g, r, w, h) {
    for (let i = 0; i < 9; i++) elipse(g, 20 + i * w * 0.065, h * (0.32 + (i % 2) * 0.22), h * 0.27, h * 0.3, arco[i % 5])
    rotulo(g, 'Aquí Tigo', w * 0.79, h * 0.42, h * 0.38, '#263f86', { ancho: w * 0.36 })
    caja2d(g, 0, h * 0.78, w, h * 0.22, '#263f86')
    for (let x = 14; x < w; x += h * 0.62) rotulo(g, 'tigo', x + 8, h * 0.885, h * 0.17, papel)
  },
  'Punto tigo'(g, r, w, h, sub) {
    const total = h * (sub ? 0 : 2.9), x = sub ? w * 0.05 : (w - total) / 2
    rotulo(g, 'Punto', x, h * 0.5, h * 0.33, papel, { lado: 'left', peso: 'normal' })
    tigo(g, x + h * 1.62, h * 0.48, h * 0.8)
    bolas(g, x + h * 2.62, h * 0.46, h * 0.36)
    if (sub) rotulo(g, sub, (x + h * 2.95 + w) / 2, h * 0.5, h * 0.33, '#cfe9fb', { ancho: w - x - h * 3.1 })
  },
  Infantil(g, r, w, h, sub) {
    degradado(g, 0, 0, w, h, ['#f3ecdc', '#bfe0ea', '#5fb0cf'])
    for (let i = 0; i < 5; i++) forma(g, '#ffffff38', [[w * (0.1 + i * 0.2), h], [w * (0.2 + i * 0.2), 0], [w * (0.26 + i * 0.2), 0], [w * (0.2 + i * 0.2), h]])
    redondo(g, w * 0.05, h * 0.08, w * 0.17, h * 0.19, 9, '#5f9a3d')
    rotulo(g, 'Zona', w * 0.135, h * 0.18, h * 0.16, papel, { peso: 'italic bold', letra: serif })
    ;[...'Infantil'].forEach((s, i) => {
      const x = w * (0.09 + i * 0.079)
      rotulo(g, s, x + 3, h * 0.48 + 4, h * 0.4, '#1b2a3a66', { giro: (i % 2 ? 1 : -1) * 0.08 })
      rotulo(g, s, x, h * 0.48, h * 0.4, arco[i % 5], { giro: (i % 2 ? 1 : -1) * 0.08 })
    })
    redondo(g, w * 0.13, h * 0.72, w * 0.46, h * 0.19, h * 0.09, '#5f9a3d')
    rotulo(g, sub, w * 0.36, h * 0.82, h * 0.12, papel)
    for (let i = 0; i < 3; i++) {
      // Tres pelotas y dos zapatitos en vez de las figuras de la lona.
      const x = w * (0.76 + i * 0.09), y = h * (0.35 + (i % 2) * 0.18), s = h * 0.12
      elipse(g, x, y, s, s, arco[(i + 1) % 5])
      trazo(g, '#ffffffcc', s * 0.16, [[x - s * 0.7, y - s * 0.4], [x, y + s * 0.3, x + s * 0.8, y - s * 0.2]])
    }
    zapato(g, w * 0.72, h * 0.88, h * 0.24, 'deporte', '#e65d8b')
    zapato(g, w * 0.85, h * 0.88, h * 0.24, 'deporte', '#2d8fc4')
  },
  FhusionCel(g, r, w, h, sub) {
    rotulo(g, 'FhusionCel', w * 0.34 + 3, h * 0.31 + 3, h * 0.36, '#0f1c28', { letra: serif, ancho: w * 0.6 })
    rotulo(g, 'FhusionCel', w * 0.34, h * 0.31, h * 0.36, '#ef6a55', { letra: serif, ancho: w * 0.6 })
    for (let i = 0; i < 4; i++) celular(g, r, w * (0.68 + i * 0.075), h * 0.55, h * 0.44)
    rotulo(g, sub, w / 2, h * 0.67, h * 0.14, '#f3d97c', { ancho: w * 0.92 })
    rotulo(g, 'Audífonos · Cargadores · Memorias · Baterías', w / 2, h * 0.85, h * 0.11, '#f3e9c4', { ancho: w * 0.92 })
  },
  Canela(g, r, w, h) {
    rotulo(g, 'Canela', w / 2, h * 0.14, h * 0.19, '#ffdcca', { peso: 'italic bold', letra: serif })
    for (let i = 0; i < 4; i++) {
      const x = w * (0.14 + i * 0.24), y = h * 0.3, c = arco[i]
      elipse(g, x, y + h * 0.06, h * 0.05, h * 0.065, '#caa07c')
      forma(g, c, [[x - h * 0.13, y + h * 0.17], [x, y + h * 0.1, x + h * 0.13, y + h * 0.17], [x + h * 0.11, y + h * 0.44], [x - h * 0.11, y + h * 0.44]])
      for (let j = 0; j < 4; j++) caja2d(g, x - h * 0.1, y + h * (0.2 + j * 0.06), h * 0.2, h * 0.018, papel)
      for (const s of [-1, 1]) forma(g, '#262a3a', [[x, y + h * 0.44], [x + s * h * 0.11, y + h * 0.44], [x + s * h * 0.1, y + h * 0.68], [x + s * h * 0.03, y + h * 0.68]])
    }
  },
  'MODA EN PIE'(g, r, w, h, sub) {
    if (h < w * 0.2) {
      rotulo(g, 'MODA EN PIE', w / 2, h * 0.37, h * 0.44, papel, { ancho: w * 0.7 })
      rotulo(g, sub, w / 2, h * 0.76, h * 0.22, '#d9e4ee', { peso: 'italic', letra: serif })
      return [0.09, 0.8].forEach((k) => zapato(g, w * k, h * 0.76, w * 0.11, 'formal', '#8a5a37'))
    }
    degradado(g, 0, 0, w, h, ['#22385a', '#5b7c92', '#c3cfcb'])
    caja2d(g, w * 0.82, 0, w * 0.18, h, '#a13461')
    rotulo(g, 'MODA EN PIE', w * 0.41, h * 0.17, h * 0.24, papel, { ancho: w * 0.74 })
    rotulo(g, sub, w * 0.6, h * 0.36, h * 0.11, '#eef2ee', { peso: 'italic', letra: serif })
    ;['El regalo que', 'papá va a usar', 'todos los días'].forEach((s, i) => rotulo(g, s, w * 0.65, h * (0.55 + i * 0.13), h * 0.1, '#1a2233', { peso: 'normal' }))
    zapato(g, w * 0.07, h * 0.86, w * 0.36, 'cordon', '#7a4a2b')
    for (const k of [0.48, 0.92]) zapato(g, w * 0.84, h * k, w * 0.14, 'taco', '#231b22')
  },
  'ARCÁNGEL'(g, r, w, h) {
    caja2d(g, 0, 0, w, h, '#8a4038')
    forma(g, '#3b2726', [[w * 0.06, h * 0.2], [w * 0.12, h * 0.08], [w * 0.88, h * 0.08], [w * 0.94, h * 0.2], [w * 0.94, h * 0.8], [w * 0.88, h * 0.92], [w * 0.12, h * 0.92], [w * 0.06, h * 0.8]], '#d9b45b', 4)
    rotulo(g, 'EDIFICIO', w / 2, h * 0.22, h * 0.12, '#f0d79a', { letra: serif })
    for (const [s, y] of [['ARCÁNGEL', 0.46], ['MIGUEL', 0.74]]) {
      rotulo(g, s, w / 2 + 3, h * y + 4, h * 0.25, '#150d0c', { letra: serif, ancho: w * 0.8 })
      rotulo(g, s, w / 2, h * y, h * 0.25, '#f5dfa6', { letra: serif, ancho: w * 0.8 })
    }
  },
  'LITO KIDS'(g, r, w, h) {
    degradado(g, 0, 0, w, h, ['#dcead6', '#b7d3b0'])
    elipse(g, h * 0.55, h * 0.5, h * 0.36, h * 0.36, '#c8323a')
    elipse(g, h * 0.55, h * 0.56, h * 0.22, h * 0.24, '#f3d2ae')
    for (const s of [-1, 1]) elipse(g, h * (0.55 + s * 0.09), h * 0.53, h * 0.028, h * 0.04, '#2a1a18'), elipse(g, h * (0.55 + s * 0.4), h * 0.36, h * 0.12, h * 0.1, '#c8323a')
    trazo(g, '#a8323a', h * 0.025, [[h * 0.47, h * 0.66], [h * 0.55, h * 0.73, h * 0.63, h * 0.66]])
    const s = [...'LITO KIDS'], paso = (w - h * 1.15) / 9.2
    s.forEach((c, i) => {
      if (c === ' ') return
      const x = h * 1.15 + paso * (i + 0.5), y = h * (0.5 + (i % 2 ? 0.06 : -0.05))
      redondo(g, x - paso * 0.46, y - h * 0.31, paso * 0.92, h * 0.62, 5, ['#d8343b', '#f0b429', '#3f9c56', '#2d7fc1', '#e2662e'][i % 5])
      rotulo(g, c, x, y + h * 0.02, h * 0.5, papel, { giro: i % 2 ? 0.07 : -0.07, ancho: paso * 0.8 })
    })
  },
  'Óptica'(g, r, w, h, sub) {
    resplandor(g, w * 0.5, h * 0.4, w * 0.5, h * 0.7, '#ff6a4a4d')
    lentes(g, w * 0.17, h * 0.46, w * 0.26, '#fbf4e2', '#7f1520')
    rotulo(g, 'Óptica', w * 0.62, h * 0.34, h * 0.46, '#fdf8ea', { letra: serif, peso: 'italic bold' })
    rotulo(g, sub, w * 0.62, h * 0.68, h * 0.25, '#ffd66b', { letra: serif, peso: 'italic bold' })
    rotulo(g, 'La solución para tus ojos', w * 0.62, h * 0.88, h * 0.1, '#fbe3cf', { peso: 'normal' })
  },
  FARMACIA(g, r, w, h, sub, fondo) {
    if (sub === 'Americana') {
      caja2d(g, 0, h * 0.64, w, h * 0.36, '#27387c')
      caja2d(g, 0, h * 0.62, w, h * 0.03, papel)
      rotulo(g, 'FARMACIA', w * 0.5, h * 0.33, h * 0.5, papel, { peso: 'italic bold' })
      return rotulo(g, sub, w * 0.68, h * 0.81, h * 0.25, papel)
    }
    const claro = fondo === '#f3f1e9', x = h * 0.55, c = claro ? '#1f8a5b' : '#dbe8a6'
    caja2d(g, x - h * 0.1, h * 0.2, h * 0.2, h * 0.6, c)
    caja2d(g, x - h * 0.3, h * 0.4, h * 0.6, h * 0.2, c)
    rotulo(g, 'FARMACIA', (x + h * 0.35 + w) / 2, h * 0.34, h * 0.42, claro ? '#1f6f86' : '#dbe8a6', { ancho: w - h * 1.2, letra: serif })
    rotulo(g, sub, (x + h * 0.35 + w) / 2, h * 0.73, h * 0.32, claro ? '#b8242f' : '#f6efdc', { ancho: w - h * 1.2 })
  },
  WELLA(g, r, w, h) {
    // Pintado sobre la cortina: disco blanco con la melena de tres ondas.
    for (let y = 0; y < h; y += h / 24) caja2d(g, 0, y, w, h / 48, '#0000001f')
    elipse(g, w / 2, h / 2, w * 0.47, h * 0.47, '#f6f1ea')
    for (let i = 0; i < 3; i++) trazo(g, '#c4232f', h * 0.035, [[w * 0.24, h * (0.38 + i * 0.065)], [w * 0.4, h * (0.27 + i * 0.065), w * 0.52, h * (0.38 + i * 0.065)], [w * 0.64, h * (0.47 + i * 0.065), w * 0.77, h * (0.34 + i * 0.065)]])
    rotulo(g, 'WELLA', w / 2, h * 0.67, h * 0.17, '#c4232f', { peso: 'italic bold', ancho: w * 0.6 })
  },
  'Banco Ecofuturo'(g, r, w, h) {
    // Verde con filete blanco, letras azules y dos figuras con los brazos en
    // alto, como en la esquina de la Soria Galvarro.
    degradado(g, 0, 0, w, h, ['#5cbb52', '#46a340'])
    for (const y of [h * 0.03, h * 0.94]) caja2d(g, 0, y, w, h * 0.03, '#f4f7ee')
    const figura = (x, y, s, c) => {
      elipse(g, x, y - s * 0.66, s * 0.15, s * 0.15, c)
      forma(g, c, [[x - s * 0.62, y - s * 0.98], [x - s * 0.3, y - s * 0.52, x, y - s * 0.44], [x + s * 0.34, y - s * 0.52, x + s * 0.66, y - s * 0.86], [x + s * 0.36, y - s * 0.3, x + s * 0.24, y - s * 0.12], [x + s * 0.27, y + s * 0.42], [x - s * 0.3, y + s * 0.42], [x - s * 0.26, y - s * 0.12], [x - s * 0.4, y - s * 0.5, x - s * 0.62, y - s * 0.98]])
    }
    const n = Math.round(w / (h * 4.2)), paso = w / n
    for (let i = 0; i < n; i++) {
      const x = paso * (i + 0.5) - h * 1.62
      caja2d(g, paso * i - h * 0.015, h * 0.03, h * 0.03, h * 0.94, '#f4f7ee')
      caja2d(g, x + h * 0.34, h * 0.24, h * 0.24, h * 0.5, '#2f8f4c')
      figura(x + h * 0.27, h * 0.6, h * 0.52, '#f0a45c')
      figura(x + h * 0.42, h * 0.72, h * 0.46, '#5a3a6a')
      rotulo(g, 'Banco', x + h * 0.88, h * 0.31, h * 0.32, '#24427d', { lado: 'left' })
      rotulo(g, 'PYME', x + h * 1.95, h * 0.33, h * 0.17, '#f3b06a', { lado: 'left' })
      rotulo(g, 'Ecofuturo', x + h * 0.86, h * 0.68, h * 0.46, '#24427d', { lado: 'left' })
    }
  },
  'Los Andes ProCredit'(g, r, w, h) {
    for (let i = 0; i < 4; i++) {
      g.strokeStyle = arco[i === 1 ? 0 : i]
      g.lineWidth = h * 0.055
      g.beginPath()
      g.ellipse(h * (0.72 + i * 0.04), h * (0.48 + i * 0.03), h * (0.36 - i * 0.08), h * (0.34 - i * 0.075), -0.5, 2.2, 6.2)
      g.stroke()
    }
    rotulo(g, 'Los Andes ProCredit', w * 0.56, h * 0.5, h * 0.48, '#b32634', { peso: 'italic bold', ancho: w * 0.78 })
    caja2d(g, 0, h * 0.93, w, h * 0.07, '#b32634')
  },
  'FUJI COLOR'(g, r, w, h, sub) {
    rotulo(g, 'FUJI COLOR', w * 0.44, h * 0.36, h * 0.46, papel, { ancho: w * 0.76 })
    rotulo(g, sub, w * 0.44, h * 0.77, h * 0.2, '#ffe27a', { ancho: w * 0.8 })
    caja2d(g, w * 0.87, 0, w * 0.13, h, '#c8323a')
    camara(g, w * 0.79, h * 0.8, w * 0.17)
  },
  'FOTO SHOP'(g, r, w, h, sub) {
    ;[...'FOTO SHOP'].forEach((s, i) => rotulo(g, s, w * (0.07 + i * 0.053), h * 0.62, h * 0.46, ['#e65d8b', '#5fae4a', '#f0b429', '#58b4dd', '', '#d8343b', '#5fae4a', '#58b4dd', '#e65d8b'][i] || papel))
    rotulo(g, sub, w / 2, h * 0.19, h * 0.2, papel, { ancho: w * 0.92 })
    ;['FOTOESTUDIO DIGITAL', 'FOTO LIBRO · FOTO LIENZO'].forEach((s, i) => rotulo(g, s, w * 0.72, h * (0.52 + i * 0.25), h * 0.17, '#f3b9b0', { ancho: w * 0.42 }))
  },
  FLASHEO(g, r, w, h) {
    rotulo(g, 'DECODIFICACIÓN · FLASHEO', w / 2, h * 0.3, h * 0.36, tinta, { ancho: w * 0.94 })
    rotulo(g, 'DE CELULARES — SERVICIO TÉCNICO', w / 2, h * 0.73, h * 0.27, '#1f5f96', { ancho: w * 0.94 })
  },
  Musimundo(g, r, w, h, sub, fondo, c) {
    elipse(g, h * 0.62, h * 0.5, h * 0.42, h * 0.36, papel)
    rotulo(g, 'tigo', h * 0.62, h * 0.4, h * 0.3, '#24386f')
    rotulo(g, 'money', h * 0.62, h * 0.62, h * 0.18, '#5b8a2c')
    rotulo(g, 'Musimundo', (h * 1.1 + w) / 2, h * 0.52, h * 0.42, c, { ancho: w - h * 1.3 })
  },
  ESM(g, r, w, h, sub, fondo, c) {
    rotulo(g, 'ESM', w / 2, h * 0.31, h * 0.5, c, { peso: 'italic bold', letra: serif })
    trazo(g, c, h * 0.022, [[w * 0.3, h * 0.5], [w * 0.5, h * 0.62, w * 0.72, h * 0.44]])
    rotulo(g, sub, w / 2, h * 0.76, h * 0.25, c, { ancho: w * 0.92 })
  },
}
function general(g, r, w, h, a, b, tono) {
  const cursiva = ['Mary', 'Silvia', 'Bata', 'Manaco', 'Zona Casual', 'Tip Top', 'Polar', 'YUMI'].includes(a)
  const o = { letra: cursiva || ['BOLÍVAR', 'GALERÍA', 'REGAL', 'EDIFICIO PINTO'].includes(a) ? serif : 'Arial', peso: cursiva ? 'italic bold' : 'bold', ancho: w * 0.9 }
  const arriba = ['BOLÍVAR', 'Polar'].includes(a), y = b ? (arriba ? 0.62 : 0.39) : 0.51, s = b ? 0.54 : 0.64
  const sombra = parseInt(tono.slice(1, 3), 16) > 140 ? '#00000059' : '#0000001f'
  rotulo(g, a, w / 2 + h * 0.015, h * (y + 0.025), h * s, sombra, o)
  rotulo(g, a, w / 2, h * y, h * s, tono, o)
  if (b) rotulo(g, b, w / 2, h * (arriba ? 0.2 : 0.81), h * 0.22, tono, { ...o, ancho: w * 0.86, peso: cursiva ? 'italic' : 'bold' })
  if (a === 'Tip Top')
    for (const k of [0.09, 0.91])
      for (const [i, c] of ['#f6e8c8', '#8a4a2c', '#e58ea0'].entries()) {
        // Copas de helado a los lados.
        elipse(g, w * k + (i - 1) * h * 0.15, h * (i === 1 ? 0.28 : 0.4), h * 0.15, h * 0.15, c)
        if (i === 2) forma(g, '#c98f4e', [[w * k - h * 0.27, h * 0.47], [w * k + h * 0.27, h * 0.47], [w * k, h * 0.96]])
      }
}
function draw(g, r, w, h, [, , , , , , a, b, fondo, tono = papel]) {
  caja2d(g, 0, 0, w, h, fondo)
  degradado(g, 0, 0, w, h, ['#ffffff24', '#ffffff00', '#0000001f'])
  if (b === 'tigo') {
    const x = w - h * 1.05
    bolas(g, w - h * 0.24, h * 0.5, h * 0.52)
    tigo(g, x, h * 0.48, h * 0.84)
    rotulo(g, a, (x - h * 0.6) / 2 + h * 0.04, h * 0.5, h * 0.34, papel, { ancho: x - h * 0.85 })
  } else if (dibujos[a]) dibujos[a](g, r, w, h, b, fondo, tono)
  else if (h > w * 0.65 && a !== 'Canela' && a !== 'Zona Casual') afichePoste(g, r, w, h, a, b, tono)
  else if (h > w) {
    // Paño vertical colgado del pilar.
    g.save()
    g.translate(w / 2, h * 0.44)
    elipse(g, 0, 0, w * 0.43, h * 0.33, '#ffffff1f')
    rotulo(g, 'Zona', 0, -h * 0.09, w * 0.27, papel, { peso: 'italic bold', letra: serif, giro: -0.1 })
    rotulo(g, 'Casual', 0, h * 0.07, w * 0.27, papel, { peso: 'italic bold', letra: serif, giro: -0.1 })
    g.restore()
    rotulo(g, b, w / 2, h * 0.9, w * 0.13, '#e6f2f4')
  } else general(g, r, w, h, a, b, tono)
  // Lona al sol: ondas suaves, polvo abajo, ojales y borde.
  for (let i = 0; i < w / 90; i++) {
    const x = r() * w, k = 14 + r() * 34
    degradado(g, x, 0, k, h, ['#ffffff00', r() > 0.5 ? '#ffffff14' : '#0000000f', '#ffffff00'], true)
  }
  degradado(g, 0, h * 0.72, w, h * 0.28, ['#4d3e2c00', '#4d3e2c33'])
  grano(g, r, 0, 0, w, h, (w * h) / 700, ['#ffffff24', '#2b20141f'], 1.6)
  caja2d(g, 0, 0, w, 2.5, '#ffffff66')
  caja2d(g, 0, h - 3, w, 3, '#00000066')
  for (const x of [6, w - 6]) for (const y of [7, h - 7]) elipse(g, x, y, 2.6, 2.6, '#6d6a63'), elipse(g, x, y, 1.2, 1.2, '#1c1b1a')
}

// Acomodo por filas de alto parecido en una hoja de 2048 unidades de ancho.
// Los de una misma marca comparten dibujo si su proporción es casi la misma, y
// los que cuelgan altos o son larguísimos llevan menos puntos por metro.
const ANCHO = 2048, sitio = [], igual = []
let ALTO = 0
{
  const firma = (s) => s.slice(6).join('|'), orden = []
  signs.forEach((s, i) => {
    const j = signs.findIndex((q, n) => n < i && igual[n] === undefined && firma(q) === firma(s) && Math.abs(Math.log((q[3] * s[4]) / (q[4] * s[3]))) < 0.17)
    if (j >= 0) return (igual[i] = j)
    const D = s[3] > 9 ? 100 : s[2] > 3.6 ? 84 : s[3] > 5 ? 96 : 118
    orden.push([Math.ceil(s[3] * D) + 4, Math.ceil(s[4] * D) + 4, i])
  })
  orden.sort((a, b) => b[1] - a[1])
  const filas = []
  for (const [w, h, i] of orden) {
    let f = filas.find((q) => q.x + w <= ANCHO && q.h >= h)
    if (!f) filas.push((f = { x: 0, y: ALTO, h })), (ALTO += h)
    sitio[i] = [f.x + 2, f.y + 2, w - 4, h - 4]
    f.x += w
  }
  ALTO = Math.ceil(ALTO / 4) * 4
  igual.forEach((j, i) => (sitio[i] = sitio[j]))
}

export function bolivarSigns(scene, coarse) {
  const k = (isPhone() ? 736 : coarse ? 1024 : 2048) / ANCHO
  const vertices = [],
    indices = [],
    uv = []
  function attach(key, a, b, u, v, W) {
    for (let j = 0; j < signs.length; j++) {
      const [id, x, y, w, h, d] = signs[j]
      if (id !== key) continue
      const n = vertices.length / 3, [sx, sy, sw, sh] = sitio[j]
      for (const [s, t] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]) {
        const dx = W * (0.5 - x) + w * (0.5 - s)
        vertices.push(a + u * dx + v * d, y + h * (0.5 - t), b + v * dx - u * d)
        uv.push((sx + 0.6 + s * (sw - 1.2)) / ANCHO, 1 - (sy + 0.6 + t * (sh - 1.2)) / ALTO)
      }
      indices.push(n, n + 2, n + 1, n, n + 3, n + 2)
    }
  }
  function finish() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const tex = lazyCanvasTexture(
      () => {
        const canvas = document.createElement('canvas')
        const C = canvas.getContext('2d')
        canvas.width = ANCHO * k
        canvas.height = Math.ceil(ALTO * k)
        signs.forEach((sign, i) => igual[i] === undefined && pintarRotulo(C, i, k))
        return canvas
      },
      (t) => {
        t.colorSpace = T.SRGBColorSpace
        t.anisotropy = 8
      },
    )
    const mat = new T.MeshLambertMaterial({ map: tex, side: T.DoubleSide })
    const panel = new T.Mesh(geo, mat)
    panel.name = 'Letreros entre Pagador y Potosí'
    panel.receiveShadow = true
    scene.add(panel)
    return () => {
      scene.remove(panel)
      geo.dispose()
      tex.dispose()
      mat.dispose()
    }
  }
  return { attach, finish }
}
export const hojaRotulos = () => [ANCHO, ALTO, signs.length]
export function pintarRotulo(g, i, k) {
  const [x, y, w, h] = sitio[i], [, , , largo, alto] = signs[i]
  g.save()
  g.scale(k, k)
  g.translate(x, y)
  g.beginPath()
  g.rect(-1, -1, w + 2, h + 2)
  g.clip()
  g.scale(w / (largo * 200), h / (alto * 200))
  draw(g, random(4001 + i * 97), largo * 200, alto * 200, signs[i])
  g.restore()
}

export const rotulosDe = (key) => signs.filter(([id]) => id === key)
export function signFrames(key, W, box) {
  for (const [id, u, y, w, h, d] of signs) {
    if (id !== key) continue
    const x = W * (0.5 - u)
    box(x, y, d - 0.095, w + 0.03, h + 0.029, 0.158, HIERRO | 0x676056)
    for (const s of [-1, 1]) box(x + w * 0.422 * s, y, d * 0.487, 0.074, 0.129, d * 0.904, HIERRO | 0x615447)
  }
}
