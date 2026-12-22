import { cuadra, acera, predio, puerta, porton, local } from './predios'

// Barrio alto entre la prolongación de Aldana y Ballivián. Anchos y vanos de
// las aceras con panorámica (agosto de 2015) salen de alzados rectificados
// sobre la línea municipal; suman lo que mide cada arista con dos o tres
// metros de error repartido. Los predios van de oeste a este y de norte a
// sur. Las tres ochavas de Presidente Montes están en ochavas.js.
// La calle entre Montes y La Plata no tiene rótulo ni placa a la vista: se
// usa el nombre de Aldana, que es la que continúa. En el mapa tampoco tiene
// nombre, y por eso sus aceras piden el eje de las vías anónimas (`anonima`).
const aldana = 'ALDANA', montes = 'PRESIDENTE MONTES', plata = 'LA PLATA', ball = 'BALLIVIÁN', soria = 'SORIA GALVARRO'
const casa = (ancho, estilo, alto, color, extras = {}) => predio(ancho, estilo, alto, color, [], { plainRoof: true, roof: 'flat', sinBajante: true, nivelar: true, ...extras })
// Casas corrientes estimadas con el satélite, donde no llega ninguna vista.
const comun = (ancho, estilo, alto, color, locales, extras = {}) => predio(ancho, estilo, alto, color, locales, { nivelar: true, ...extras })
const propia = { customRoof: true }
const libre = { customBlock: true, customRoof: true, muroHasta: 0, sinPlaca: true }
const vertice = (x, z, extras = {}) => ({ nivelar: [x, z], sinPlaca: true, ...extras })
const sobria = { aparcar: [], postes: [], arboles: [] }
const anonima = { eje: '' }
const rincon = { ...sobria, sinEje: true }

export const ballivianSur = [
  ...cuadra(aldana, montes, plata,
    // Acera norte: casa de tablilla, torre en obra, garajes, casa crema larga,
    // cuerpo volado, verde desconchada, frente gris y esquina de cornisa curva.
    acera(-1100.18, 1603.65, [
      casa(15.3, 'tablillaBlancaBalS', 8.1, 0xe9e6db, libre),
      casa(10, 'torreOcreBalS', 21.4, 0xbd8648, libre),
      casa(6.6, 'ladrilloCrudoBalS', 5.9, 0xa8654c),
      casa(3.6, 'tejadilloRejaBalS', 3.4, 0xd8d2c4, libre),
      casa(17.3, 'cremaLargaBalS', 5.6, 0xdcc598),
      casa(10.4, 'cremaVoladaBalS', 6.2, 0xe3cda2),
      casa(7.4, 'verdeDesconchadaBalS', 5.1, 0x9db491),
      casa(4.1, 'cementoGrisBalS', 4.3, 0x9b9184),
      casa(8.3, 'cornisaCurvaBalS', 5.2, 0xe4e4df, { ...propia, sinPlaca: true }),
    ], { ...anonima, aparcar: [47, 70], postes: [16.2, 52.6], arboles: [] }),
    // Acera sur: esquina azul, adobe de teja, tapia, tabique tallado, blanca
    // estrecha, gravilla, casa gris de calamina, edificio ocre, muro amarillo,
    // adobe caído y solar de planchas.
    acera(-1181.07, 1584.3, [
      casa(4.6, 'azulTigoAldanaBalS', 5.05, 0x2b48a6, vertice(-1181.07, 1584.3, propia)),
      casa(6.1, 'adobeTejaBalS', 5.05, 0xbcb09c, propia),
      casa(6.5, 'adobePortonBalS', 4, 0xa79a86),
      casa(3.1, 'ladrilloTalladoBalS', 3.35, 0xa35f50),
      casa(7.9, 'blancaAngostaBalS', 5.9, 0xe2ddd2),
      casa(6.4, 'guijarroPortalBalS', 4.6, 0x8f887c),
      casa(14.4, 'grisCalaminaBalS', 3.75, 0x9f978a, propia),
      casa(6.9, 'guijarroOcreBalS', 8.55, 0x9d8a68, { retiro: .6 }),
      casa(12.3, 'amarillaLargaBalS', 4.4, 0xcbc3a0),
      casa(4.7, 'adobeCaidoBalS', 4, 0x9a7560, libre),
      casa(9.3, 'solarCalaminaAldanaBalS', 2.3, 0x8f8577, libre),
    ], { ...anonima, aparcar: [], postes: [2.4, 27.6, 71], arboles: [] }),
  ),
  // Tramo corto al oeste de Montes, antes de las gradas.
  ...cuadra(aldana, 'WASHINGTON', montes,
    acera(-1213.83, 1570.91, [
      casa(6.2, 'pardaBanderaBalS', 4.25, 0x9b8a72, propia),
      casa(6.2, 'veterinariaBalS', 3.35, 0xdcdad2),
      casa(9.2, 'adobeAltoAldanaBalS', 4.6, 0xc0b6a5, propia),
      casa(2.2, 'litigioLadoBalS', 6.35, 0xb09a80, vertice(-1191.87, 1580.02, propia)),
    ], { ...sobria, ...anonima }),
  ),
  ...cuadra(montes, aldana, ball,
    // Acera oeste: esquina y casa larga en litigio, casa gris de dos puertas,
    // cemento a un agua, garaje de ladrillo, muro sobre roca y estructura.
    acera(-1191.87, 1580.02, [
      casa(8, 'litigioMontesBalS', 6.35, 0xb09a80, vertice(-1191.87, 1580.02, propia)),
      casa(21.5, 'litigioLargaBalS', 3.35, 0xd6c7a6, { customRoof: true, fondo: 5 }),
      casa(13.1, 'grisDosPuertasBalS', 3.9, 0xa19786),
      casa(11.2, 'cementoAguaBalS', 7.4, 0x988e82, libre),
      casa(9.2, 'garajeLadrilloBalS', 5.5, 0xa88570),
      casa(7.6, 'ladrilloRocaBalS', 6, 0xa56a50, libre),
      casa(15.4, 'esqueletoMontesBalS', 25, 0x9f978a, libre),
    ], { aparcar: [13, 24.6, 63], postes: [40.6, 86.3], arboles: [] }),
    // Acera este: esquina azul, adobes, casa rojiblanca, casona de arcos,
    // jardín con reja, adobe de rollizos, tapias y esquina anaranjada.
    acera(-1207.59, 1665.89, [
      casa(4.2, 'azulTigoMontesBalS', 5.05, 0x2b48a6, vertice(-1181.07, 1584.3, propia)),
      casa(5.4, 'adobeRollizosBalS', 6.15, 0xab957a, propia),
      casa(6.8, 'adobePortadaBalS', 4, 0x9f978b, propia),
      casa(7.4, 'rojiblancaBalS', 6.6, 0xeceae4, libre),
      casa(17.5, 'casonaArcosBalS', 6.75, 0xcabfa8, propia),
      casa(11.3, 'jardinRejaBalS', 2.95, 0xe3e1da, libre),
      casa(10.8, 'adobeVigaBalS', 6.15, 0xbba589, propia),
      casa(10.6, 'tapiaMontesBalS', 4.05, 0xb5a28a, propia),
      casa(2.9, 'tapiaBajaBalS', 2.9, 0xab9274, propia),
      casa(5.7, 'naranjaMontesBalS', 6.2, 0xcf7450, vertice(-1207.59, 1665.89, propia)),
    ], { aparcar: [], postes: [77.6], arboles: [] }),
  ),
  ...cuadra(plata, aldana, ball,
    // Acera oeste: solar, edificio de seis plantas, crema y rosa, farmacia,
    // rosada de teja, casa azul en tres cuerpos, parda de chimenea y esquina roja.
    acera(-1103.61, 1613.69, [
      casa(7.5, 'solarCalaminaPlataBalS', 2.1, 0x978a78, libre),
      casa(6.5, 'oscuraSeisBalS', 16.95, 0xb56f52, { ladrilloVisto: true, fondo: 11 }),
      casa(6.8, 'cremaRosaBalS', 11.5, 0xdccfa8),
      casa(7.8, 'farmaciaTurnoBalS', 7.3, 0xc19a76, propia),
      casa(6, 'rosaTejaBalS', 4.5, 0xb8686c, propia),
      casa(6.2, 'azulFinalBalS', 5.2, 0x7fa6b8, propia),
      casa(11.2, 'azulLargaBalS', 4.55, 0x7fa6b8, propia),
      casa(3.8, 'azulArcoBalS', 3.8, 0x7fa6b8, propia),
      casa(8.2, 'pardaLadrillosBalS', 6.2, 0xa39275),
      casa(4.2, 'pardaPuertaBalS', 4.9, 0xa39275),
      casa(5.9, 'tejaChimeneaBalS', 3.5, 0xa99878, propia),
      casa(12.9, 'rojaMolleBalS', 4.35, 0xc77860, { sinPlaca: true }),
    ], { aparcar: [34, 50.6, 58], postes: [1.6, 45, 84.6], arboles: [79.4] }),
    // Acera este: gravilla con escalera, blanca escalonada, parda, rosada de
    // ventanas chicas, adobe rosado de escalera, verde de capotas,
    // franjas de baldosa y edificio blanco de aletas.
    acera(-1121.35, 1698.3, [
      casa(10.7, 'guijarroEscaleraBalS', 7, 0xd8c6a0, { sinPlaca: true }),
      casa(9.6, 'escalonadaBalS', 8.7, 0xe5e4df),
      casa(8.3, 'guijarroPardoBalS', 7, 0x93887a, propia),
      casa(8.1, 'rosaVentanasBalS', 7.4, 0xcba795),
      casa(9.7, 'adobeRosadoBalS', 6, 0xc4aa9a, propia),
      casa(15.3, 'verdeCapotasBalS', 11.8, 0x3f8a74, libre),
      casa(11.6, 'salmonFranjasBalS', 8.7, 0xddc89f),
      casa(12.2, 'blancaAletasBalS', 12.05, 0xdedad2, { sinPlaca: true }),
    ], { aparcar: [16.5, 24.6, 38], postes: [28.4, 62.5], arboles: [] }),
  ),
  ...cuadra(ball, montes, plata,
    // Acera norte: esquina anaranjada, adobe ciego, local verde, tienda de
    // ladrillo, roja larga, menta, celosía, amarilla alta y roja de calamina.
    acera(-1138.97, 1692.61, [
      casa(7.2, 'naranjaBallivianBalS', 4.3, 0xcf7450, vertice(-1207.59, 1665.89, { ...propia, fondo: 5 })),
      casa(9.2, 'adobeCiegoBalS', 4.9, 0xa68b6b),
      casa(4.7, 'puntoVerdeBalS', 3.75, 0x86b96a, propia),
      casa(4.1, 'ladrilloTiendaBalS', 7.5, 0xb08c78),
      casa(14.2, 'rojaLargaBalS', 4.2, 0xcb8579),
      casa(10.8, 'mentaBallivianBalS', 4.8, 0xacc9ae, libre),
      casa(4.6, 'ocreCelosiaBalS', 3.1, 0xe0b464, libre),
      casa(10.3, 'amarillaAltaBalS', 7.4, 0xe3b562),
      casa(6.3, 'rojaCalaminaBalS', 3.1, 0xc77860, propia),
    ], { aparcar: [34, 47.6], postes: [22.6, 53.4], arboles: [], sinFin: true }),
    // Quiebro: remate de la casa de calamina y muro de la esquina de La
    // Plata, con la placa de la calle.
    acera(-1131.89, 1694.51, [casa(3.4, 'rojaPuertaBalS', 3.1, 0xc77860, propia), casa(3.9, 'placaBallivianBalS', 4.35, 0xc77860, { sinPlaca: true })], { ...sobria, sinInicio: true }),
  ),
  // Gradas: los tres primeros frentes se ven desde La Plata; el resto sigue
  // las cubiertas del satélite con casas corrientes.
  ...cuadra(ball, plata, soria,
    acera(-1060.88, 1717.19, [
      casa(10, 'costadoGradasBalS', 11.2, 0xdedad2, { sinPlaca: true }),
      casa(8, 'costadoAltoBalS', 12.9, 0xdedad2),
      casa(11, 'curvaSalmonBalS', 9.2, 0xcf9478),
      comun(10.6, 'adobe', 4.4, 0xb8a488, [puerta(), puerta('malla'), puerta()], { roof: 'zinc', zocalo: 0x8d8270 }),
      comun(9, 'ladrillo', 6.2, 'ladrillo', [porton(0x6d4a3a), puerta('malla')], { marco: 0xd8d0c2 }),
      comun(6.8, 'tapial', 3.5, 'arena', [puerta()], { zocalo: 0x8d8270 }),
      comun(8, 'taller', 4.8, 'humo', [puerta(), porton(0x77706a)], { roof: 'zinc', zocalo: 0x9a9184 }),
    ], { ...sobria, sinFin: true }),
    acera(-1047.7, 1719.1, [
      comun(13.3, 'vecindad', 8.3, 'marfil', [puerta(), puerta('malla'), porton(0x6d5a4c)], { marco: 0x7a6654, zocalo: 0x9a8e7a }),
    ], { ...rincon, sinInicio: true }),
  ),
  ...cuadra(soria, aldana, ball,
    // Acera este, al sur del patio de la nave. El pabellón de cubierta granate
    // y la tapia con árboles siguen el satélite; las casas son corrientes.
    acera(-1033.26, 1725.64, [
      comun(12, 'galpon', 5.2, 0xc0b296, [porton(0x6d5444)], { roof: 'zinc', zocalo: 0x9a8e7a }),
      casa(17, 'tapiaArbolesBalS', 3.4, 0xc9bca2, libre),
      casa(28, 'pabellonGranateBalS', 6.6, 0xcdc2ab, libre),
      comun(7, 'taller', 4.1, 'perla', [puerta(), porton(0x7a7670)], { roof: 'zinc', zocalo: 0x9a9184 }),
      comun(12.4, 'mirador', 5.9, 'ocre', [porton(0x6a4632), puerta(), puerta('malla')], { marco: 0x7a5040, zocalo: 0x977a5c }),
      comun(10.6, 'tapial', 3.4, 'arena', [porton(0x7a5038), puerta()], { zocalo: 0x8d8270 }),
      comun(14, 'taller', 5, 'cemento', [porton(0x69665f), puerta('malla'), puerta()], { roof: 'zinc' }),
      comun(7, 'adobe', 4.4, 'taupe', [puerta(), local('', 'abarrotes')], { roof: 'zinc', zocalo: 0x8d8270 }),
    ], { ...sobria, largoPaseo: 104 }),
    // Entrante: en OpenStreetMap es una cancha. Costados, fondo y rincones.
    acera(-996.56, 1623.91, [casa(23, 'muroPatioBalS', 5.15, 0xc9bca2, { sinPlaca: true })], rincon),
    acera(-974.88, 1631.53, [casa(1.5, 'rinconPatioBalS', 5.15, 0xc9bca2, { sinPlaca: true })], rincon),
    acera(-973.4, 1631.38, [casa(1.7, 'rinconPatioBalS', 5.15, 0xc9bca2, { sinPlaca: true })], rincon),
    acera(-972.29, 1630.15, [casa(18.1, 'naveSoriaBalS', 6.6, 0xa8654c, { ...propia, sinPlaca: true, fondo: 13 })], rincon),
    acera(-966.31, 1613.06, [casa(1.8, 'rinconPatioBalS', 5.15, 0xc9bca2, { sinPlaca: true })], rincon),
    acera(-966.51, 1611.23, [casa(24, 'muroPatioBalS', 5.15, 0xc9bca2, { sinPlaca: true })], rincon),
  ),
  // Callejón escalonado sin nombre que sale de La Plata.
  ...cuadra(plata, aldana, ball,
    acera(-1092.7, 1616.41, [casa(20.3, 'terrazaCallejonBalS', 7, 0xd8c6a0, libre)], { ...sobria, ...anonima }),
    acera(-1072.48, 1618.52, [casa(3.8, 'muroCallejonBalS', 2.6, 0x8d8272, libre)], rincon),
    acera(-1068.81, 1617.44, [casa(4.2, 'muroCallejonBalS', 2.6, 0x8d8272, libre)], rincon),
    acera(-1066.83, 1613.79, [casa(4.2, 'muroCallejonBalS', 2.6, 0x8d8272, libre)], rincon),
    acera(-1068.01, 1609.81, [casa(3.8, 'muroCallejonBalS', 2.6, 0x8d8272, libre)], rincon),
    acera(-1071.38, 1607.98, [casa(17.9, 'torreonLadrilloBalS', 7, 0xb8694a, { sinPlaca: true })], { ...sobria, ...anonima }),
  ),
]
