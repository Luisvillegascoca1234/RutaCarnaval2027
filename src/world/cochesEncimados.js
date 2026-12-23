// Las listas a mano y el tráfico generado de la avenida comparten calzada: al
// sumarlas, y al arrimar coches al bordillo real, dos podían quedar en el mismo
// sitio. Se conserva el primero que llegó.
function separados(a, b) {
  const x = b.x - a.x, z = b.z - a.z
  return [a, b].some((v) => [[v.c, -v.s, v.w], [v.s, v.c, v.l]].some(([u, w, medio]) =>
    Math.abs(x * u + z * w) >= medio + [a, b].reduce((n, q) => q === v ? n :
      n + Math.abs(q.c * u - q.s * w) * q.w + Math.abs(q.s * u + q.c * w) * q.l, 0)))
}

export function sinEncimar(cars) {
  const celdas = new Map(), clave = (i, j) => i * 4096 + j
  return cars.filter((v) => {
    const i = Math.floor(v.x / 12), j = Math.floor(v.z / 12)
    for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++)
      if ((celdas.get(clave(p, q)) || []).some((o) => !separados(o, v))) return false
    if (!celdas.has(clave(i, j))) celdas.set(clave(i, j), [])
    celdas.get(clave(i, j)).push(v)
    return true
  })
}
