// Ajustes de trazado (muros y bordillos) de las avenidas anchas del norte:
// Av. La Paz (tramo norte), Av. Sargento Flores, Potosí norte y barrio norte.
// Capa independiente de anchosMedidos.json (entra por startBlocks.js y seguirMuro.js).
const DET_MIN = 0.08
const clave = ([x, z]) => x + ',' + z

// Eje recto de Sargento Flores entre La Paz (x -737) y Potosí (x -360),
// alineado con la isleta central y los cruces de 6 de Octubre y Potosí.
const SF_X0 = -436.93
const SF_Z0 = -176.94
const SF_UX = 0.992202
const SF_UZ = 0.124658
// Normal hacia el sur (+z).
const SF_NX = -SF_UZ
const SF_NZ = SF_UX

const lineaSF = (d) => ({
  px: SF_X0 + SF_NX * d,
  pz: SF_Z0 + SF_NZ * d,
  ux: SF_UX,
  uz: SF_UZ,
})

function lineaEntre(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { px: a[0], pz: a[1], ux: (b[0] - a[0]) / L, uz: (b[1] - a[1]) / L }
}

// Reglas por arista en el contorno original (`fuente`):
// clave 'x0,z0|x1,z1' -> { px, pz, ux, uz } (línea destino de esa arista).
// Al mover una arista, sus extremos se recalculan intersectando con las aristas
// vecinas (conservando intacto el ancho de las calles transversales).
const aristasPorTipo = [new Map(), new Map()]

function fijarArista(tipo, a, b, linea, extra = {}) {
  const spec = { ...linea, ...extra }
  aristasPorTipo[tipo].set(clave(a) + '|' + clave(b), spec)
  aristasPorTipo[tipo].set(clave(b) + '|' + clave(a), spec)
}

// --- 1. Av. La Paz norte (z -225 a -530): aceras arboladas reales (~3,4–4,3 m) ---
// Los muros (incluido el Regimiento Camacho) se conservan; sólo se acercan los
// bordillos a la calzada real (~14,1–16,2 m de bordillo a bordillo).
// Cuadra Sargento Flores – Sotomayor, bordillo oeste (Regimiento Camacho)
fijarArista(0, [-765.11, -383.49], [-756.72, -239.95], lineaEntre([-768.85, -384.12], [-754.27, -242.83]))
// Cuadra Sargento Flores – Sotomayor, bordillo este (FCEFA / Tigo)
fijarArista(0, [-743.76, -238.42], [-752.13, -381.75], lineaEntre([-740.20, -242.83], [-751.85, -379.32]))
// Cuadra norte de Sotomayor, bordillo oeste (Regimiento Camacho)
fijarArista(0, [-785.88, -493.15], [-775.27, -394.22], lineaEntre([-776.25, -492.04], [-767.05, -393.92]))
// Cuadra norte de Sotomayor, bordillo este
fijarArista(0, [-752.02, -394.6], [-734.61, -536.23], lineaEntre([-750.35, -390.90], [-761.55, -522.62]))

// --- 2. Av. Sargento Flores (Hospital Obrero a Potosí) ---
// Frente del Hospital Obrero: sólo bordillo norte (acera real ~3,1 m, muro intacto).
fijarArista(0, [-839.11, -217.09], [-753.97, -201.39], lineaEntre([-849.45, -217.55], [-753.20, -203.30]))

// La Paz – Vásquez: 22,4 m entre muros, 16,8 m entre bordillos (dos calzadas de 7,15 m + mediana 2,5 m).
fijarArista(1, [-597.56, -215.71], [-742.33, -239.7], lineaSF(-11.0))
fijarArista(0, [-596.13, -213.95], [-743.76, -238.42], lineaSF(-8.4))
fijarArista(0, [-740.94, -199.72], [-597.34, -187.3], lineaSF(8.4))
fijarArista(1, [-739.3, -198.07], [-598.89, -185.93], lineaSF(11.4))

// Vásquez – 6 de Octubre (captura 17): antes 32,5 m entre muros -> real 22,4 m.
fijarArista(1, [-452.41, -194.68], [-581.8, -213.21], lineaSF(-11.0))
fijarArista(0, [-451.16, -192.99], [-583.36, -211.91], lineaSF(-8.4))
fijarArista(0, [-587.12, -186.15], [-456.17, -165.44], lineaSF(8.4))
fijarArista(1, [-585.68, -184.41], [-457.93, -164.2], lineaSF(11.4))

// 6 de Octubre – Potosí: antes 31,5 m entre muros -> real 22,4 m.
// En la esquina con Potosí hay un quiebre corto (v3->v4) que desliza sobre Potosí.
fijarArista(1, [-361.51, -182.21], [-436.76, -192.5], lineaSF(-11.0), { ejeInicio: [-0.236, 0.972] })
fijarArista(0, [-359.66, -180.45], [-438.48, -191.22], lineaSF(-8.4), { ejeInicio: [-0.236, 0.972] })
fijarArista(0, [-443.4, -163.68], [-362.36, -154.34], lineaSF(8.4))
fijarArista(1, [-442.18, -162.03], [-364.09, -153.02], lineaSF(11.4))

// La isleta de bordillo entre 6 de Octubre y Potosí se centra en el eje exacto (ancho 2,50 m).
fijarArista(0, [-436.78, -178.149], [-364.75, -169.09], lineaSF(-1.25))
fijarArista(0, [-365.056, -166.697], [-437.07, -175.73], lineaSF(1.25))

// --- 3. Potosí norte (Sotomayor a Facultad Técnica, z -330 a -590) ---
// Sotomayor – Santa Cruz: antes 20,4 m entre muros (bloque este 2,5 m al oeste) -> real 22,9 m.
fijarArista(0, [-306.08, -328.87], [-275.56, -451.774], lineaEntre([-304.1, -329.77], [-273.73, -452.08]))
fijarArista(1, [-304.22, -330.15], [-274.426, -450.085], lineaEntre([-301.04, -332.54], [-272.0, -449.48]))

// Norte de Santa Cruz (Facultad Técnica): antes 16,3 m entre muros -> real 22,8 m (dos calzadas de ~8,5 m).
fijarArista(0, [-258.01, -591.8], [-287.21, -461.41], lineaEntre([-261.33, -592.54], [-290.53, -462.15]))
fijarArista(1, [-259.41, -592.42], [-288.38, -463.06], lineaEntre([-263.21, -593.27], [-292.19, -463.91]))
fijarArista(0, [-274.04, -459.3], [-245.03, -588.88], lineaEntre([-271.11, -458.64], [-242.1, -588.22]))
fijarArista(1, [-272.23, -460.54], [-243.5, -588.84], lineaEntre([-268.81, -459.78], [-240.08, -588.08]))

// --- 4. Repaso del barrio norte (diferencias sistemáticas fiables > 0,7 m) ---
// Oblitas al oeste de La Paz: la cuadra se estrechaba hacia el oeste (10,1 m vs 12,2 m reales);
// se enderezan los muros en el extremo oeste conservando los bordillos (7,0 m reales).
fijarArista(1, [-730.6, 10.94], [-818.21, 14.33], lineaEntre([-731.44, 10.43], [-814.69, 16.4]))
fijarArista(1, [-817.49, 30.11], [-728.89, 26.69], lineaEntre([-816.9, 27.8], [-727.12, 23.31]))
// Prolongación Velasco Galvarro norte (z -455 a -373): calzada antes 10,2 m -> real ~8,9 m.
fijarArista(0, [-63.37, -455.55], [-86.06, -373.21], lineaEntre([-65.07, -457.18], [-86.53, -373.39]))
fijarArista(0, [-77.78, -374.66], [-55.94, -453.91], lineaEntre([-77.72, -374.83], [-55.96, -453.31]))

// Vértices auxiliares del quiebre corto en la esquina norte de Potosí y Sargento Flores
// para que acompañen la línea de Potosí al bajar la fachada sur del bloque.
const ajusteDirecto = [
  new Map([['-360.34,-184.15', [-359.95, -177.95]]]),
  new Map([['-361.87,-184.19', [-363.20, -180.45]]]),
]

function intersectar(a, b) {
  const det = a.ux * b.uz - a.uz * b.ux
  if (Math.abs(det) <= DET_MIN) return null
  const dx = b.px - a.px
  const dz = b.pz - a.pz
  const t = (dx * b.uz - dz * b.ux) / det
  return [a.px + t * a.ux, a.pz + t * a.uz]
}

export function desplazarNorte(ring, fuente, tipo) {
  const mapa = aristasPorTipo[tipo]
  const directos = ajusteDirecto[tipo]
  if ((!mapa?.size && !directos?.size) || !fuente || ring.length !== fuente.length) return ring

  const n = ring.length
  const aristas = new Array(n)
  let tocado = false

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const [x0, z0] = ring[i]
    const [x1, z1] = ring[j]
    const L = Math.hypot(x1 - x0, z1 - z0)
    const ux = L > 1e-6 ? (x1 - x0) / L : 0
    const uz = L > 1e-6 ? (z1 - z0) / L : 0
    const regla = mapa.get(clave(fuente[i]) + '|' + clave(fuente[j]))
    if (regla) {
      aristas[i] = { px: regla.px, pz: regla.pz, ux: regla.ux, uz: regla.uz, L, movida: true, regla }
      tocado = true
    } else {
      aristas[i] = { px: x0, pz: z0, ux, uz, L, movida: false, regla: null }
    }
  }

  const tieneDirecto = fuente.some((p) => directos.has(clave(p)))
  if (!tocado && !tieneDirecto) return ring

  return ring.map((p, i) => {
    const fijo = directos.get(clave(fuente[i]))
    if (fijo) return fijo
    const prev = aristas[(i - 1 + n) % n]
    const cur = aristas[i]
    if (!prev.movida && !cur.movida) return p
    let a = prev
    let b = cur
    if (cur.movida && cur.regla.ejeInicio && !prev.movida) {
      a = { px: p[0], pz: p[1], ux: cur.regla.ejeInicio[0], uz: cur.regla.ejeInicio[1] }
    }
    if (prev.movida && prev.regla.ejeFin && !cur.movida) {
      b = { px: p[0], pz: p[1], ux: prev.regla.ejeFin[0], uz: prev.regla.ejeFin[1] }
    }
    const q = intersectar(a, b)
    if (q) return q
    const ex = prev.px + prev.ux * prev.L
    const ez = prev.pz + prev.uz * prev.L
    return [(ex + cur.px) * 0.5, (ez + cur.pz) * 0.5]
  })
}
