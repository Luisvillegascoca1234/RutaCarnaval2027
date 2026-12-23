// Lo que cada calle tiene de propio, leído en Street View (casi todo de julio
// y agosto, con los olmos pelados; el juego es en febrero). hoja: parte de la
// acera ya brotada. tipo: porte de los que siguen de varas. especies: qué se
// planta en lugar de cada porte del trazado; «acera» vale por los tres de olmo.
const { max, min } = Math

// Pies múltiples de tallo fino. Los que tienen hoja son kiswaras jóvenes.
const kiswaras = (x, z, h) => ['kiswara', min(5.4, max(3.9, h * 0.66)), { ancho: 0.66 }]
const varales = (x, z, h, t) => (t < 0.72 ? ['varal', min(7, max(4.6, h * 0.86))] : kiswaras(x, z, h))
const conos = (x, z, h) => ['cono', min(3.4, max(2.5, h * 0.45)), { ancho: 0.88 }]
const frondosos = (x, z, h) => ['frondoso', min(9.5, max(5.2, h))]
const ovalados = (x, z, h) => ['frondoso', min(4.6, max(3.6, h * 0.8))]

// La primera que contiene el pie manda sobre la calle.
export const zonas = [
  // Plazuela de la Ranchería: olmos con el brote anaranjado.
  { caja: [-770, 490, -630, 610], especies: { acera: 'brote' } },
  // Arranque de Potosí: kiswaras grises entre olmos desmochados.
  { caja: [-400, -430, -250, -230], tipo: 'mocho', hoja: 0.3, especies: { copa: kiswaras, thin: kiswaras, pruned: kiswaras } },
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
  '6 de Octubre': { hoja: 0.66 },
  'Av. Villarroel': { tipo: 'olmoAlto', hoja: 0.66 },
  'La Paz': { tipo: 'olmo', hoja: 0.66 },
  'Velasco Galvarro': { tipo: 'olmo', hoja: 0.62 },
  'San Felipe': { tipo: 'mocho', hoja: 0.55 },
  Lira: { tipo: 'olmoAlto', hoja: 0.6 },
  'Av. del Ejército': { tipo: 'olmoAlto', hoja: 0.6 },
  'Av. Brasil': { especies: { acera: varales } },
  '1 de Noviembre': { especies: { acera: varales } },
  Tejerina: { tipo: 'mocho', hoja: 0.4 },
}
