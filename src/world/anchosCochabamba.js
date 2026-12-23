// El acceso de un carril deja dos pasos laterales entre Velasco y la 6.
// Los bordillos y las fachadas se deslizan por las calles transversales.
const bordes = new Map([
  ['-389.26,1026.65', -1.95], ['-294.93,1049.32', -1.95],
  ['-391.77,1044.92', 9.15], ['-299.42,1066.9', 9.8],
  ['-387.33,1025.35', -3.8], ['-296.03,1047.52', -3.85],
  ['-390.72,1046.71', 11.1], ['-301.26,1068.01', 12.1],
])
export function ajustarCochabamba(ring, fuente) {
  if (!ring.some(([x, z]) => x > -397 && x < -290 && z > 1020 && z < 1075)) return ring
  if (!fuente.some(p => bordes.has(p.join()))) return ring
  const c = Math.cos(0.247), s = Math.sin(0.247)
  return ring.map(([x, z], i) => {
    const d = bordes.get(fuente[i].join())
    if (d == null) return ring[i]
    const delta = d - ((z - 1058.1) * c - (x + 285.7) * s)
    return [x - s * delta, z + c * delta]
  })
}
