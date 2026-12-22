// Calzadas de bloque hexagonal como condición GLSL de ground.js: [semiancho, x, z, x, z…].
// Basta con que cubra hasta el cordón, la acera se dibuja encima. Cada calle se evalúa
// sólo dentro de su recuadro.
const n = (v) => v.toFixed(2)
export const hexagonales = (calles) => '(' + calles.map(([ancho, ...p]) => {
  const xs = p.filter((_, i) => !(i % 2)), zs = p.filter((_, i) => i % 2), tramos = []
  for (let i = 0; i + 3 < p.length; i += 2) {
    const [x, z, a, b] = p.slice(i, i + 4), largo = Math.hypot(a - x, b - z)
    tramos.push(`bloque(roadXY-vec2(${n(x)},${n(z)}),vec3(${((a - x) / largo).toFixed(5)},${((b - z) / largo).toFixed(5)},${n(largo)}),${n(ancho)})`)
  }
  return `(roadXY.x>${n(Math.min(...xs) - ancho)} && roadXY.x<${n(Math.max(...xs) + ancho)} && roadXY.y>${n(Math.min(...zs) - ancho)}` +
    ` && roadXY.y<${n(Math.max(...zs) + ancho)} && (${tramos.join('||')}))`
}).join('||') + ')'
