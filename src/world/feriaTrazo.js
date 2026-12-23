// Bolívar, de la 6 de Agosto a media cuadra hacia Raika Bakovic: diez predios que
// el paseo mide todos en el mismo punto, así que se reconocen por su sitio. Las
// tiendas y los puestos son los de las fotografías de calle de agosto de 2015.
// Al norte son edificios; al sur, una fila baja de calamina (feriaCalamina.js).
// Puesto: posición en el frente (0–1, de izquierda a derecha), ancho en metros,
// género de la mesa, color del toldo y si cuelga género de la vara.
const norte = [
  [-368.1, [[0.2, 2.9, 'ropa', 0xd8d2c2, 1], [0.82, 2.3, 'telas', 0x3a6fa5, 0]]],
  [-357.9, [[0.17, 2.7, 'ropa', 0xe0dccf, 1], [0.5, 2.9, 'telas', 0xd9d5c8, 1], [0.84, 2.3, 'perfumeria', 0xcfd3d2, 0]]],
  [-347, [[0.82, 2.2, 'ropa', 0xc9682f, 1]]],
  [-336.1, []],
  [-325.1, [[0.5, 1.9, 'golosinas', 0x3f6fa8, 1]]],
].map(([x, puestos], i) => ({ x, puestos, clave: -5001 - i }))
const sur = [
  [-373.5, [[0.86, 1.9, 'frutas', 0xd5dde0, 0]]],
  [-362.4, [[0.5, 2.1, 'gorras', 0xc7a7ae, 1]]],
  [-351.2, [[0.24, 2.7, 'mochilas', 0x8d8577, 1]]],
  [-340.1, [[0.16, 2.6, 'gorras', 0x80858f, 1]]],
  [-328.9, [[0.16, 2.6, 'ropa', 0x3d5f9e, 1], [0.8, 2.9, 'golosinas', 0xe3e0d6, 1]]],
].map(([x, puestos], i) => ({ x, puestos, clave: 5001 + i, calamina: true }))

// Detrás de esa fila y hacia la 6 de Agosto no hay casas: es el terreno del
// ferrocarril, con un cerco bajo de adobe a los dos lados del pasaje. El puesto
// que dobla la esquina es de los mismos, de poco fondo.
export function cercoFerrocarril(x, z, u) {
  if (x < -402 || x > -365 || z < 1449 || z > 1500 || u > 0.9) return
  return Math.hypot(x + 380.3, z - 1451.4) < 3 ? { fondo: 2.3 } : { tapia: true, h: 2.1, customBlock: true, customRoof: true, plainRoof: true, warehouse: true }
}

export function feriaEn(x, z, u) {
  if (x < -380 || x > -318 || z < 1434 || z > 1467 || Math.abs(u) < 0.9) return
  return (u > 0 ? sur : norte).find((s) => Math.abs(s.x - x) < 4)
}
