// Esquinas ochavadas de la zona sureste: vértice de la línea municipal, vértice
// del bordillo, corte sobre cada calle, nombre de la placa y alzado del paño.
import { ochavasBrasil } from './ochavasBrasil'
import { ochavasCentro } from './ochavasCentro'
import { ochavasFondo } from './ochavasFondo'
import { ochavasNorte } from './ochavasNorte'
import { ochavasRaika } from './ochavasRaika'

export const chaflanes = [...ochavasRaika, ...ochavasBrasil, ...ochavasNorte, ...ochavasCentro, ...ochavasFondo]
