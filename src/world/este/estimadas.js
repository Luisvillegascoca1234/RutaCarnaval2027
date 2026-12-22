import { calle, este, lote, norte, oeste, sur, tapia } from './lote'
import { puestos, serie } from './serie'

// Calles de la zona este sin panorámica de frente. Se leen en la ortofoto
// lote a lote (ver serie.js); donde una panorámica de la esquina deja ver el
// arranque de la calle, ese tramo se ha copiado de ella.
const anonima = { eje: '' }, cerrada = { sinEje: true, sinInicio: true, sinFin: true, arboles: [], postes: [], aparcar: [] }
const E = (clave, texto, o = anonima) => este(clave, serie(0, texto), o), O = (clave, texto, o = anonima) => oeste(clave, serie(0, texto), o)
const N = (clave, texto, o = anonima) => norte(clave, serie(0, texto), o), S = (clave, texto, o = anonima) => sur(clave, serie(0, texto), o)
const crema = 0xdccfae

export const estimadas = [
  // Al norte de la avenida Villarroel.
  ...calle('TRANSVERSAL NORTE 1', 'RAIKA BAKOVIC', 'AV. BRASIL',
    // Desde la avenida se ven la valla de la esquina y la casa de ladrillo en obra.
    sur('26.68,-79.08', [...serie(0, 'b15.6gp b21gn m28.6gw m35.8rr'),
      lote(48.2, 8.9, 0xb5745d, 'g2.6x2.4@38:n p@41:n g2.6x2.4@45.4:n', ['h2.8x1.6*3', 'h2.8x1.6*3'], { base: 2.9, lad: 1, vu: .8, pret: .1, fondo: 10, cub: ['chapa', 1.3, 0x8a7f76], lat: 0xb5745d }),
      tapia(56.4, 3, 0x8c8f90, 'g2x2.95*4@48.2-56.4:z', { coro: 0x7a7672 })], anonima),
    S('91.37,-61.75', 'm3gn d12.4lp t23sa t34bn m36.2gn')),
  ...calle('PASAJE SIN SALIDA', 'RAIKA BAKOVIC', 'RAIKA BAKOVIC',
    E('76.6,-15.62', 'm2gn d10.4bn m14an b24.4gp m29gn d35.6bw m42an d48.4so'),
    O('81.12,-64.49', 'b6sk j18.8cp m25.6gn b41.4bp m47.9gn'),
    sur('66.82,-15.03', serie(0, 'w4.2a'), cerrada), sur('69.99,-12.35', serie(0, 'w4.1g'), cerrada)),
  ...calle('TRANSVERSAL NORTE 2', 'RAIKA BAKOVIC', 'SARGENTO TEJERINA',
    // En la esquina de Raika, casa gris de dos plantas con antejardín enrejado.
    sur('126.5,-12.65', [...serie(0, 'w13.8a q28gw t36.6lk b41gn m45an d51.4bw p64.6ry d70yw m75cy d87gn'),
      tapia(101, 1.1, 0xc9c2b4, 'r3x1.5^1@89.6:n p.9x2@92:n r3x1.5^1@94.6:n r3x1.5^1@98.6:n', { casa: { d: 2, h: 6, color: 0xb0a896, hondo: 9, baja: 'v1.6*3:n', altas: 'v2.2x1.3@89.4:c v2x1.3@93:c e4x1.4@97.6:c', base: 3, vu: .6, bandas: [[3, .7, 0xbdb5a4, .06]] } })], anonima),
    S('234.03,17.05', 'b5gn m10.6gp m16gk p38.3ro'),
    S('271.56,24.81', 'w20a d24.6za b32yw w42g b49.6gw m51.7gn'),
    S('336.21,44.68', 'j14.6yv m23.6rr b30lk m36gn j48.5gw'),
    S('393.34,59.79', 'm13.6sr m32.6ak m44.4gn t51bw j54.9gp')),
  ...calle('TRANSVERSAL NORTE 3', 'RAIKA BAKOVIC', 'SARGENTO TEJERINA',
    N('210.68,62.44', 'm3.4ar t12.6ln t19.4lp d27bn b31an d40lp m43gk t52.6lp b57gp d62bn w69.6a m71gn d79gp b86cn d98.6lr m100.1an'),
    // Tapia de cemento y galpón amarillo con mural vistos desde Raika.
    S('111.43,46.31', 'd10.4bp m14.6gw d20sk t25.4lp m34ak b44gn m50gn d65.4gn t69lk h79.8yw b85gp b92.4cp w100a'),
    N('310.01,87.2', 'm4gk b10.4yk m23bn t36gw t48.6gp m54.6ay w59.6a b65.6gp b72gp t86.6bw m91.8gn'),
    S('218.15,75.35', 'm18.6gn w28.6a h40bn t46bw m51.6an b63gw b70gp m71.6gn d90so m92gn')),
  ...calle('TRANSVERSAL NORTE 4', 'RAIKA BAKOVIC', 'SARGENTO TEJERINA',
    N('197.25,111.74', 'j9cp j20cp m34an b42sk b48gp q56.6cn m63.6an b71.4yv m75gn b79.4gp d87.4lk j99.7vv', { eje: '', arboles: [13.6, 19] }),
    // Edificio claro de seis plantas y casa de esquina con tejas, vistos desde Raika.
    sur('98.25,96.19', [...serie(0, 'w4.4a b12.4lk w28c h37ga m48.4cn d54.8gw'),
      lote(73, 18.4, 0xe3dfd0, 'g2.6x2.4@58:n v1.6x1.2@62:n d1.4@65:n g2.6x2.4@70:n', Array(5).fill('f2.6x1.4*5:n'), { base: 3.2, vu: .4, losas: 0xd3cdbd, lat: 0xcda75c, fondo: 15 }),
      ...[79.4, 86].map((a) => tapia(a, 2.4, crema, '', { coro: 0xc4a58e, pilas: [[a - .3, .4, 0xc9b48c, .08], [a - 3.4, .4, 0xc9b48c, .08]] })),
      tapia(99.7, 2.4, crema, '', { coro: 0xc4a58e, casa: { d: 3, h: 6.4, color: 0xe0d6bd, s: [87, 98.6], hondo: 10, baja: 'v1.6*3:m', altas: 'v1.6x1.4*3:m', base: 3, cub: ['teja', 1.4, 0xb07a66], pilas: [[88, .5, 0xc9a978, .3], [94, .5, 0xc9a978, .3]], pinta: [[95, 98.6, 0, 6.2, 0xb0805c, 'piedra']] } })], anonima),
    N('296.3,138.28', 'q22lk b33yo b43.6yk m53bn t60.6gw b72yn d82sn m92gn'),
    S('204.75,124.72', 'b12gw m14gn d20.6cn b30gp b39.4bw m47gn b58.6lk m68.6gk j83.4cn m91.8gn'),
    N('358.03,154.82', 'd10.6ro m19.6gk t33gw w47a m48.1gn'),
    S('308.71,152.57', 'd12so m16.6gn b22.6gk b42gp b52.6lk d59sk m70.6gp h82.6gw m91gn b100bw b109.3gn'),
    N('417.27,170.69', 'b4.6gp m13.6an b19.6gp b31gk m41cn b48gk m50.7gn')),
  ...calle('TRANSVERSAL NORTE 5', 'AV. BRASIL', 'SARGENTO TEJERINA',
    N('282.78,185.59', 'm4gn b8.6bn b14.6gp m23.6gk b31gp d42ga b53bp b62gn b70gp m78bw d90rr m90.9gn'),
    S('192.23,172.52', 'm9.4lk w20l w31l w41l m46.5lk'),
    N('403.32,219.11', 'b13gw m20gk b28.6gp b34so m39.6gk d48yo m58lk w69.6a m80gk b89gp b100ga m109.3gk'),
    S('295.37,200.01', 'd13.6sr b21gn m32.6yk t35ln m41gn b51.6sn b61bn b70.6sn b81yn h92bw m109.2gn')),
  ...calle('PROLONGACIÓN BRASIL', 'AV. VILLARROEL', 'TRANSVERSAL NORTE 2',
    E('220.93,65.12', 'p13.6ro q22.6yo p29.6gk m40.6gk b47gk m49.8gn'),
    E('207.48,114.48', 'd12yo q22.6ln m31gk m40.6bn'),
    E('194.92,162.26', 'm2gk m13.6cn d22.6gp m30gk b38.8gp'),
    este('179.66,220.52', [10, 20, 30, 40, 49.6].map((a) => tapia(a, 2.5, 0xb0755f, '', { pilas: [[a - .3, .3, 0xa79f93, .06], [a - 5, .3, 0xa79f93, .06]] })), anonima),
    O('223.73,14.54', 'd11.4rr t22bn w36a w49.6a'),
    O('207.89,72.67', 'j8.6vv m19gk b22gk b32gv b40.5gp'),
    // Cierre de la empresa de agua: muro crema largo y, detrás, sus galpones.
    oeste('194.51,121.98', [...puestos(0, 11.2, 2.8), ...[27, 38.6, 50.2, 62, 74, 86].map((a, i) => tapia(a, 2.6, 0xd6c9a8, i === 3 ? 'g4x2.5@55:g' : '', { coro: 0xb9ab8c, pilas: [3, 7.6, 11.2].map((k) => [a - k, .3, 0xc4b58f, .06]), ...(i < 3 && { casa: { d: 2, h: 4.4, color: 0xd0cabc, s: [i ? a - 11 : 12, a - .6], hondo: 9, cub: ['chapa', 1.3, [0x8a8fae, 0xb9b3c4, 0x7a80a6][i]] } }) })), ...serie(86, 'b92.6lk m98.5an')], anonima)),
  ...calle('SARGENTO TEJERINA', 'AV. VILLARROEL', 'TRANSVERSAL NORTE 2',
    E('324.13,96.21', 'b11.6gp m17gn w28v t30.4gn m36.6ak b46yk m52.9gn', {}),
    E('311.57,142.37', 'm2.6an b10.4gp m20gk b28gn b36.4yk d47.8ro', {}),
    E('298.03,189.74', 'j13.6gp m20.6gk b25.6bw t33.6bw w38.7g', {}),
    E('285.77,241.41', 'w9.4a m12gk b17.6ak m23.6gn d35sp d42.5sk', {}),
    O('321.52,38.1', 'm4gk j13.6gw m15.4gn t21.6lk w42a m50.4an', {}),
    O('307.41,97.48', 'd13so m15.6gn b20.6gp q30lk d40yy m42.3gn', {}),
    O('293.44,148.48', 'b7rr q20.6lk d30.4sk b36.6bw m38.6gn', {})),
  ...calle('PARALELA ESTE A TEJERINA', 'AV. VILLARROEL', 'TRANSVERSAL NORTE 2',
    E('368.27,157.56', 'j13.6gp d24lw m40.4lk m50.4an j62.4gw q75.6bn m85gk d91sk b98gp m100.9an'),
    // Las tres últimas piezas salen en la foto de la esquina; la obra redonda está en borde.js.
    este('398.11,279.8', [...serie(0, 'j19.6gp j30gk j42gn m51gp b65sk'),
      lote(84.6, 12.4, 0xc9b9a0, 'g4x2.3@68.4:n f3x1@72.6:g d2x2.4@76.6:c g2.6x2.4@79.4:b p1.1x2.3@81.4:c p1.1x2.3@83:c', Array(3).fill('v1.9x1.5@70.2:m f2.8x1.5@78:n v1.7x1.5@82.8:m'), {
        base: 3, ca: 0xdcd0b6, vu: .6, zoc: [.9, 0x9c6a54], pinta: [[65.1, 66.2, 3.1, 11.1, 0x9c5f50], [73.1, 74.1, 3.1, 11.1, 0x9c5f50], [75.7, 76.1, 3.1, 11.1, 0x7e3a34], [79.8, 80.2, 3.1, 11.1, 0x7e3a34]],
        bandas: [[3, .18, 0x8a3a34, .12], [11.7, 1.2, 0xdcd0b6, .4], [12.3, .14, 0x7e4a40, .5]], lat: 0xb5745d, fondo: 12, tq: [[70, 12.4, .8]] }),
      lote(93, 6.9, 0xb5745d, 'g3.8x2.4@86.8:o g3.6x2.4@90.8:z', 'h3.6x2^.4@86.9 h3.4x2^.4@90.9', { base: 3.1, lad: 1, vu: .7, varillas: 1, pret: 1, fondo: 7 }),
      tapia(99.8, .14, 0xb5aea2, '', { coro: 0xb5aea2 })], anonima),
    O('383.09,57.08', 'm11.6gn b18gn m35gk j42gn j52gk j61.6gp m72gk q77.6ln b84.6yo j100.9gv'),
    O('414.28,180.86', 'm9lk t19.6rr b23.6so d29bw d37.6sk m39.8an'),
    // La manzana acaba en punta: ese final es vereda.
    oeste('400.51,229.33', [tapia(11.4, .14, 0xb5aea2, '', { coro: 0xb5aea2 }), ...serie(11.4, 'b20.6gp m26lk t37rr d46sk m49.4gn')], anonima)),
  ...calle('BORDE ESTE', 'TRANSVERSAL NORTE 2', 'TRANSVERSAL NORTE 4',
    O('446.38,73.81', 'b4.6gp b12gk m22an j31cn m34.6gk j46cp j56.6cn m60.6gk j69.4sk m74gk j86.6sn d95.6rr w101.2a')),

  // Callejones entre Raika Bakovic y Avenida Brasil. Sin árboles: la acera no llega a un metro.
  ...calle('CALLEJÓN ENTRE RAIKA Y BRASIL', 'RODRIGUEZ', 'HERRERA',
    E('21.59,566.87', 'm6gk j20.4sp j33.6cn b38.4sy t50.4ln m64gk j75.8rr j85cn j95.6bn j106.4cn m110.6gn d120lp m122.4an', { eje: '', postes: [30, 82] }),
    O('41.07,445.47', 'b10.8yv m14an d19.6cn j27.6gn m40.4lk q48.6bw m61.4gk q67.4bw m72gn d78.6gn m84lk j101cn m106gk j117gp m122.6gn', { eje: '', arboles: [], postes: [56, 104] }),
    E('-5.24,688.07', 'b8cn m12.6gp m20.8an b32.4gp j44.4cn j54.4yy j66.8bp j77.6cn j87.6cn b98gn d103.4lp m109.4yy q113.5lk', { eje: '', postes: [33, 88] }),
    O('8.86,574.7', 'm5.4an j15cn j25.4bp j36cp j46.4sr j58.6yv j67.6cn m72an b79.4gk d91.4ga m104.4lk m113.5cn', { eje: '', arboles: [], postes: [59.4] }),
    E('-34.24,800.06', 'm7.6gn m13an j21.6cn j32lp j37.4yo j46gp b57gn j69.4cv j80rr b83.4rr m93gn j105.1an', { eje: '', postes: [22, 70] }),
    O('-18.04,695.88', 'm14.6gk t26.4bw j33.6cn m36an b41sr m47gn m60.6lk q68.4lk d80.6rr j91.6cn m96gp b104.8cn', { eje: '', postes: [46, 92] })),

  // Calles paralelas al este de Avenida Brasil, entre Rodríguez y León.
  ...calle('PARALELA 1 A BRASIL', 'RODRIGUEZ', 'LEÓN',
    E('109.63,589.75', 'm10ak m20.6lk j29.6cn j36.4cn b40.4yo j47.6gp j53gn j63cn j75cn t85.6ln m92gk b97gp m112gk d121so m122.6gn'),
    // Los últimos 17 m, junto a León, son una franja de tierra con un cordón de piedra y las casas detrás.
    oeste('130.68,468.61', [...serie(0, 'd12.4gn m29.6gk d35lk m41gn b55bw j66.6cn m70gk b79.4gp j93.4yv b101.6gp m105.6lk'),
      tapia(122.7, .3, 0x9a8f80, '', { coro: 0x8a7f70, tierra: 3.7, casa: { d: 3.6, h: 2.7, hondo: 6, color: 0xc4b395, s: [105.6, 115.4], baja: 'p@107.4:r v1.2x.9@110.4:m', cub: ['chapa', .7, 0xa39a8f] } })], anonima)),
  ...calle('PARALELA 2 A BRASIL', 'RODRIGUEZ', 'LEÓN',
    E('149.58,599.79', 'm12gn b21.4gp j31cn j42cn j54.4sk j63.6gp j75gn j82.6gp b93.6sn d105.4rr q115.6lk d122.3gp'),
    O('170.14,478.82', 'b10.6gn m15.6gk j34.6cn j46.4cn t51.6gp m61.6gk b64.8rr d69.8bp j78.8cn b85sk j91cn d100yo m104gk d114.6gp m122.2gn')),
  ...calle('PARALELA 3 A BRASIL', 'RODRIGUEZ', 'LEÓN',
    E('189.33,610.41', 'b3yy d12.4so m24gk j30gn d41yo m46gn d53.6gw m56gn q68.6bw m85.4gk d93yy m100gk b110.4gn w122.6a'),
    O('209.85,489.09', 'b11cn m33.6gk q43.6sn m46.6ak b52.6vv b59.6gp b70.6so d77.6bw b81gp j91cn m98.6gk b103.6gn b114.6cn m122.6ak')),
  ...calle('PARALELA 4 A BRASIL', 'RODRIGUEZ', 'LEÓN',
    E('229.55,620.17', 'd9rr t16.6gn m31gk j43.6cn j53.4cn j64.8cw j76cn j88sk j97cn j106cn m110gp b122bp'),
    O('249.05,499.23', 'b4vv b15gw b28.4bv m36gk d41.6gp j51.6gp j56gn j66.4cn m70gk d79sk j92cn m103.6gk d119.6sy m122gn')),
  // Pasajes entre 1 de Noviembre y Herrera: no figuran en el mapa de OSM.
  ...calle('PASAJE 1', '1 DE NOVIEMBRE', 'HERRERA',
    E('48.26,822.14', 'm12.4gn b20sr t32.6rr m38gk j43gn m47gn t54.6so m59gk j68.6gp m73.6gk b80.6gw t93bw m98.6lk d106sk', cerrada),
    O('68.67,717.85', 'm4.6lk b10.6bw j20.6cn j35gn b41.4gp m49gk j59cn d68.4gw b75lk j83.6gn m92so w106l', cerrada)),
  ...calle('PASAJE 2', '1 DE NOVIEMBRE', 'HERRERA',
    E('88.52,832.98', 'm6rk j22yo b26.4yo b33.6sr m38gk j48.4lk b57.4so m62gk j71cn j79.6cn m85gn j95bn m106gn', cerrada),
    O('107.29,728.27', 'd7.6cw m12.6gn j21cn m23.6gk j28.6gp j44.6cv d60.6so j69.6cn m73gn j78.6bn m86rk j101ra m106gn', cerrada)),
  ...calle('PASAJE 3', '1 DE NOVIEMBRE', 'HERRERA',
    E('127.19,843.33', 'm8bn j13gp j23cn j29.6gp b34.6so t45.6rr b54.6sk w66a m75.6gk j82.6gp j94gp j104cn m106.4gp', cerrada),
    O('148.27,738.9', 'm3gn d11.6sw m16.6gp j21.6gp m24gk b28.6gw j39.6gn j46.6cn m50lk j58.6gp j71cn b84.6gk d90bw b99.4bw m106.4an', cerrada)),
  ...calle('PASAJE 4', '1 DE NOVIEMBRE', 'HERRERA',
    E('167,853.42', 'j17vp m29gk d37gp m41gk b47yo j57cn j70cn d80.6gp j93.4gn d106.2yo', cerrada),
    O('185.31,748.48', 'd13.6rn m21.6ak j29gp m39.6gk b47rr j58.6cn j70.6cn t84.6gw j93bn m99.6bn m106.2rn', cerrada)),

  ...calle('TEJERINA', 'AROMA B', 'RODRIGUEZ',
    E('246.94,432.03', 'j12.6bp m25gk t28.6gw m32gk b35.6gw d39.2lk', {}),
    O('246.7,391.5', 'd7lk b15.6gw t25.6gy b35lk m39.1gk', {}),
    O('234.11,439.56', 'm7.6gk b17gp b26gp m29gk b37.6gw b43.4sn', {})),
]
