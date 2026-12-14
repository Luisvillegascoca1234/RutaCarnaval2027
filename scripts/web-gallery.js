import { cp, readFile, writeFile, mkdir } from 'node:fs/promises'
await mkdir('dist/vistas', { recursive: true })
await cp('vistas/registro', 'dist/vistas/registro', { recursive: true })
for (const name of ['Fachadas.html', 'Oruro-a-pie.html']) {
  const source = await readFile('vistas/' + name, 'utf8')
  await writeFile(
    'dist/vistas/' + name,
    source.replaceAll('../Carnaval%20de%20Oruro.html#', '../index.html#'),
  )
}
for (const file of [
  'Heroes',
  'Esquina',
  'Villarroel',
  'Bolivar-Camacho',
  'Petot',
  'Civica',
  'Bisa',
  'Catedral',
  '735-Adolfo-Mier',
  'Farmacia',
  '766-Adolfo-Mier',
  '766-Entrada',
  '794-Adolfo-Mier',
  'Pagador-mercado',
  'Mercado-flores',
  'Campero',
  'Velasco',
  'Bolivar',
  'Junin',
  'Atrio',
  'Tramo-1',
  'Tramo-2',
  'Tramo-3',
  'Tramo-4',
]) {
  await cp('vistas/' + file + '.jpg', 'dist/vistas/' + file + '.jpg')
}
