// Regenera src/world/interioresBajos.js. Las casas interiores de cada
// manzana son genéricas y a veces asoman, altas y de color terracota, tras
// una fachada baja que en la fotografía recorta el cielo o el cerro. Para las
// aceras levantadas predio a predio se anota el alto de cada frente bajo y
// roofs.js limita con él los volúmenes que quedan detrás.
//   node scripts/interiores.js
import { writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const modulos = [
  'colegiosOeste', 'sucreColegios', 'linaresColegios', 'bolivarEste', 'bolivarOeste', 'sucreMontes', 'enlaceSocavon', 'mierPetot',
  'transversalesSucre', 'washington', 'mercadoLopez', 'washingtonNorte', 'ayacuchoMercado', 'cochabambaMercado', 'juninMercado',
  'montesMercado', 'camachoMercado', 'plataMercado', 'mercadoBordes', 'caroCochabambaOeste', 'ayacuchoJuninOeste', 'petotMercado',
  'linaresMercado', 'ballivianSur', 'murguiaSur', 'caroSur', 'hospitalSur', 'sanFelipe', 'arceSur', 'caroOeste', 'cochabambaLinares', 'ayacuchoRampa', 'petotSur',
  // Zonas: fichero dentro de su carpeta y nombre de la lista.
  ['noreste/aceras', 'acerasNoreste'], ['este/aceras', 'acerasEste'], ['sureste/aceras', 'acerasSureste'], ['oeste/aceras', 'acerasOeste'],
]
const alto = 6.9
const server = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false }, logLevel: 'error', appType: 'custom' })
try {
  const cargar = (n) => server.ssrLoadModule(`/src/world/${n}.js`)
  const { originalRing } = await cargar('lineaMunicipal')
  // Con las manzanas del borde oeste, que no están en city.json.
  const ciudad = (await cargar('startBlocks')).default
  const aristas = new Map()
  for (const [tipo, ...anillos] of ciudad.blocks) {
    if (tipo !== 1) continue
    for (const anillo of anillos) {
      const r = originalRing(anillo)
      r.forEach((a, k) => aristas.set(a.join(), [a, r[(k + 1) % r.length]]))
    }
  }
  const filas = []
  for (const [fichero, lista] of modulos.map((m) => (Array.isArray(m) ? m : [m, m])))
    for (const acera of (await cargar(fichero))[lista]) {
      const arista = aristas.get([acera.x, acera.z].join())
      if (!arista) continue
      const [[x, z], [c, d]] = arista, largo = Math.hypot(c - x, d - z), u = (c - x) / largo, v = (d - z) / largo
      // Los predios van de oeste a este y de norte a sur; aquí, desde a.
      const invertir = Math.abs(v) > Math.abs(u) ? v > 0 : u > 0
      const predios = invertir ? acera.predios : [...acera.predios].reverse()
      // De una media cuadra (`conservar`) sólo cuenta su tramo de la acera.
      const propio = predios.reduce((s, p) => s + p.width, 0), escala = acera.conservar ? 1 : largo / propio
      const tramos = []
      let s = acera.conservar && (acera.retorno === 'inicio') === invertir ? largo - propio : 0
      for (const p of predios) {
        const fin = s + p.width * escala
        if (p.h <= alto) {
          const tope = +Math.max(2.6, p.h - 1.2).toFixed(1), previo = tramos.at(-1)
          if (previo && previo[2] === tope && previo[1] === +s.toFixed(1)) previo[1] = +fin.toFixed(1)
          else tramos.push([+s.toFixed(1), +fin.toFixed(1), tope])
        }
        s = fin
      }
      if (tramos.length) filas.push([+x.toFixed(1), +z.toFixed(1), +u.toFixed(4), +v.toFixed(4), ...tramos.flat()])
    }
  await writeFile('src/world/interioresBajos.js', `// Generado por scripts/interiores.js: no editar a mano.
// Cada fila es una acera: vértice inicial, dirección y, por cada frente
// bajo, abscisas de inicio y fin y altura máxima de lo que queda detrás.
const filas = ${JSON.stringify(filas).replaceAll('],[', '],\n  [').replace('[[', '[\n  [').replace(']]', '],\n]')}
const fondo = 23
export function topeInterior(x, z) {
  let tope = Infinity
  for (const f of filas) {
    const dx = x - f[0], dz = z - f[1], s = dx * f[2] + dz * f[3], d = dz * f[2] - dx * f[3]
    if (d < 0 || d > fondo || s < -4) continue
    for (let k = 4; k < f.length; k += 3) if (s > f[k] - 4 && s < f[k + 1] + 4) tope = Math.min(tope, f[k + 2])
  }
  return tope
}
`)
  console.log(filas.length + ' aceras')
} finally {
  await server.close()
}
