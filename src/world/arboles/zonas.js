// Lo que cada calle tiene de propio, leído en Street View. Casi todo es de julio
// y agosto: de la foto salen especie, porte, altura y poda, y la hoja es la de
// febrero. tipo: porte del olmo. mocho: parte de la acera recién podada.
// especies: qué se planta en lugar de cada porte del trazado; «acera» vale por
// los tres de olmo.
const { max, min } = Math

// Pies múltiples de tallo fino, con alguna kiswara joven.
const kiswaras = (x, z, h) => ['kiswara', min(5.4, max(3.9, h * 0.66)), { ancho: 0.66 }]
const varales = (x, z, h, t) => (t < 0.72 ? ['varal', min(7, max(4.6, h * 0.86))] : kiswaras(x, z, h))
const conos = (x, z, h) => ['cono', min(3.4, max(2.5, h * 0.45)), { ancho: 0.88 }]
const frondosos = (x, z, h) => ['frondoso', min(9.5, max(5.2, h))]
const pinos = (x, z, h) => ['pinoAncho', min(12, max(8.6, h * 1.02))]
const ovalados = (x, z, h) => ['frondoso', min(4.6, max(3.6, h * 0.8))]

// La primera que contiene el pie manda sobre la calle.
export const zonas = [
  // Pinos viejos en fila contra el muro del cuartel, al norte de La Paz.
  { caja: [-770, -340, -752, -243], fuera: (x, z) => x > -752 + (z + 252) * 0.094, especies: { acera: (x, z, h) => pinos(x, z, 8.8 + (h - 5) * 0.9) } },
  // Arranque de Potosí: kiswaras grises entre olmos recién podados.
  { caja: [-400, -430, -250, -230], tipo: 'mocho', mocho: 1, especies: { copa: kiswaras, thin: kiswaras, pruned: kiswaras } },
  // Bolívar entre Linares y Petot: arbolitos de hoja estrecha.
  { caja: [-1545, 1080, -1400, 1160], especies: { acera: kiswaras } },
  // Plaza Castro y Padilla: copas en hoja y pie encalado.
  { caja: [-965, 1180, -850, 1300], especies: { acera: frondosos, copa: (x, z, h) => ['frondoso', max(4.4, h)] } },
  // Paseo del Colegio Anglo.
  { caja: [-900, 560, -770, 700], especies: { copa: frondosos } },
  // Parque Unión y su cuadra de Murguía.
  { caja: [-1520, 1280, -1290, 1430], especies: { copa: ovalados } },
  // Conos recortados en las dos aceras de Sargento Flores.
  { caja: [-190, -230, 190, -20], especies: { thin: conos, pruned: conos } },
]

export const calles = {
  '6 de Octubre': { tipo: 'olmo' },
  '6 de Agosto': { tipo: 'olmo' },
  'Av. Villarroel': { tipo: 'olmoAlto', mocho: 0 },
  'La Paz': { tipo: 'olmo', mocho: 0, especies: { pine: pinos } },
  'Velasco Galvarro': { tipo: 'olmo' },
  'San Felipe': { tipo: 'olmo', mocho: 0.5 },
  Lira: { tipo: 'olmoAlto' },
  'Av. del Ejército': { tipo: 'olmoAlto' },
  'Av. Brasil': { especies: { acera: varales } },
  '1 de Noviembre': { especies: { acera: varales } },
  Tejerina: { tipo: 'olmo', mocho: 0.5 },
}
