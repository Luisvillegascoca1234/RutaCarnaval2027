import { LAD } from './casas'
import { antejardin, lote, tapia } from './lote'

// Lotes sin panorámica: el ancho, la altura aproximada, el patio y el color de
// la cubierta se leen en la ortofoto; el revoque y los vanos son estimados,
// sobrios y sin rótulos. Cada pieza es: tipo, abscisa donde termina, letra del
// muro y letra de la cubierta. Por ejemplo 'j9.6cn' es una casa con antejardín
// hasta los 9,6 m, muro crema y calamina natural.
//   m muro con portón   w muro ciego   j antejardín   b una planta   h galpón
//   d dos plantas   t tres   q cuatro   p cinco
const muros = { a: 0xb39d7c, b: 0xe3dfd5, c: 0xd6c8a8, g: 0xaaa296, l: LAD, r: 0xa8564a, s: 0xcf9a82, v: 0xa3bda6, y: 0xd3b373, z: 0xb0c4cc, k: 0x9a7a62 }
const techos = { n: 0xa9a299, p: 0xa3abad, k: 0x96705c, r: 0xb0524a, o: 0xc4824a, y: 0xc7ab62, v: 0x93aa90, a: 0x646f9c, w: 0xd6d4cd }
const carpinterias = ['m', 'n', 'b', 'c', 'g', 'r'], portones = ['r', 'n', 'v', 'g', 'm', 'a']
const pisos = { d: 1, t: 2, q: 3, p: 4 }

export function serie(ini, texto) {
  let a = ini
  return texto.trim().split(/\s+/).map((q, i) => {
    const m = /^([mwjbhdtqp])([\d.]+)([abcglrsvyzk])([npkroyvaw])?$/.exec(q)
    if (!m) throw Error('Lote ilegible en la zona este: ' + q)
    const [, tipo, f, cm, ct] = m, fin = +f, w = fin - a, x = a, col = muros[cm], techo = techos[ct ?? 'n']
    const r = Math.round(fin * 7 + ini * 3 + i * 5), carp = carpinterias[r % 6], porton = portones[(r >> 1) % 6], zurdo = r % 2
    const en = (d) => +(zurdo ? x + d : fin - d).toFixed(2), dato = { cub: ['chapa', .7 + (r % 3) * .15, techo] }
    a = fin
    if (tipo === 'w') return tapia(fin, 2.2 + (r % 4) * .12, col, '', cm === 'a' && w > 5 ? { rota: [[x + 1, fin - 1, .3, 2, Math.min(8, Math.round(w / 2))]] } : {})
    if (tipo === 'm') {
      const puerta = w > 4.4 ? `g${2.4 + (r % 3) * .3}x2.2@${en(2.2)}:${porton}${w > 9 ? ` p.9x1.9@${en(6)}:${carp}` : ''}` : w > 1.9 ? `p.9x1.9@${en(w / 2)}:${porton}` : ''
      return tapia(fin, 2.4 + (r % 4) * .12, col, puerta, w > 6 ? { casa: { d: 4 + r % 3, h: 3 + (r % 3) * .3, hondo: 6, color: muros[['c', 'b', 'g', 's'][r % 4]], s: [x + w * .16, fin - w * .12], cub: dato.cub } } : {})
    }
    if (tipo === 'j') {
      const n = w > 11 ? 3 : 2
      return antejardin(fin, 1.2 + (r % 4) * .14, muros[['g', 'k', 's', 'c'][r % 4]], `g1x1.5@${en(1.8)}:${porton}${w > 8 ? ` g2.2x1.6@${en(w - 2)}:${porton}` : ''}`,
        { color: col, baja: `v1.5x1*${n}:${carp} p@${en(w / 2)}:${carp}`, cub: dato.cub, d: 2.6 + (r % 3) * .4 })
    }
    if (tipo === 'b') return lote(fin, 2.9 + (r % 4) * .13, col, w < 4.2 ? `p@${en(1.1)}:${carp} v1x1@${en(w - 1.1)}:${carp}`
      : r % 3 ? `p@${en(1.3)}:${carp} v1.4x1.1@${en(3.4)}:${carp}${w > 8 ? ` g2.4x2.2@${en(w - 2)}:${porton}` : ''}`
        : `g2.3x2.2@${en(1.7)}:${porton} p@${en(w - 1)}:${carp}${w > 8 ? ` v1.4x1.1@${en(w - 3.4)}:${carp}` : ''}`, null, { zoc: [.5 + (r % 3) * .1, 0xa59b8c], fondo: 7, ...dato })
    if (tipo === 'h') return lote(fin, 4.6, col, `g3.4x3.4@${en(w / 2)}:${porton} v1.2x.7^2.4@${en(1.4)}:n`, null, { cub: ['hastial', 1.7, techo], fondo: 12 })
    // Casas de pisos: planta baja con garaje, tiendas cerradas o vivienda.
    const n = pisos[tipo], van = Math.max(1, Math.round(w / 3.5)), lad = cm === 'l', vu = [0, .35, .5, .3][r % 4]
    const bajos = w < 5 ? `g2.2x2.3@${en(1.6)}:${porton} p@${en(w - .9)}:${carp}` : [
      `g2.5x2.3@${en(1.9)}:${porton} p@${en(4)}:${carp}${w > 7 ? ` v1.4x1.2@${en(w - 1.6)}:${carp}` : ''}`,
      `c2.2x2.4@${en(1.7)} ${w > 7.4 ? `c2.2x2.4@${en(4.4)} ` : ''}p@${en(w - 1)}:${carp}`,
      `r1.4x1.2@${en(1.5)}:${carp} p1x2.2@${en(3.2)}:${porton} g2.4x2.3@${en(w - 1.6)}:${porton}`,
    ][r % 3]
    const alto = [`v1.6x1.3*${van}:${carp}`, `f${Math.min(3, w / van - .9).toFixed(1)}x1.4*${van}:${carp}`, `v1.4x1.4*${van}:${carp}/m`][r % 3]
    return lote(fin, 2.9 + n * 2.75 + (r % 3) * .2, col, bajos, Array(n).fill(alto), {
      base: 2.8, vu, lad: lad ? 1 : 0, lat: lad || r % 3 ? LAD : col, fondo: n > 1 ? 10 : 8,
      ...(lad ? { zoc: [2.6, 0xa69c8e] } : { zoc: [.5, 0xa59b8c], ...(n > 1 && { losas: 0xb9b2a5 }) }), ...(n === 1 && ct ? { cub: ['chapa', .6, techo] } : {}), ...(n > 1 && r % 2 && { tq: [[x + w * .3, 2.9 + n * 2.75]] }),
    })
  })
}

// Fila de puestos cerrados con calamina, como los del mercado de la terminal.
export const puestos = (ini, fin, paso = 3, techo = 0x4a6f9c) => {
  const n = Math.max(1, Math.round((fin - ini) / paso)), a = (fin - ini) / n
  return Array.from({ length: n }, (_, i) => lote(+(ini + (i + 1) * a).toFixed(2), 2.6 + (i % 3) * .12, [0x5b7fa6, 0x8fa3ad, 0x4f6f94, 0xb0a796][i % 4],
    `c${(a - .7).toFixed(1)}x2.1@${(ini + (i + .5) * a).toFixed(2)}:${['z', 'a', 'g', 't'][i % 4]}`, null, { cub: ['agua', .35, i % 4 === 3 ? 0xa3abad : techo, .7], fondo: 3.2 }))
}
