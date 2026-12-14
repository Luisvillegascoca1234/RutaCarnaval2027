import * as T from 'three'

// Subida desde Presidente Montes hasta Petot. El cambio de rasante sigue
// los cruces de las manzanas. Pendiente inferida de las vistas de Mier y
// Bolívar, no una nivelación topográfica. La Cívica tiene su propia rampa.
const A = 0.958,
  B = 0.287,
  end = 368,
  slope = 0.066
export const uphill = (x, z) => -A * (x + 1040) - B * (z - 1131)
export const altitude = (x, z) => Math.max(0, Math.min(end, uphill(x, z))) * slope

// Un triángulo de calzada, de acera o de pintura no debe salvar el cambio
// de pendiente como una cuerda. Se subdividen sólo los que lo cruzan.
export function divideGrade(p, i, uv, rgb) {
  const levels = []
  for (let a = 0; a < p.length; a += 3) levels.push(uphill(p[a], p[a + 2]))
  for (const limit of [0, end]) {
    const n = i.length
    for (let j = 0; j < n; j += 3) {
      const a = i[j],
        b = i[j + 1],
        c = i[j + 2]
      if (
        Math.min(levels[a], levels[b], levels[c]) >= limit - 1e-6 ||
        Math.max(levels[a], levels[b], levels[c]) <= limit + 1e-6
      )
        continue
      const lower = [],
        upper = []
      for (const [u, v] of [
        [a, b],
        [b, c],
        [c, a],
      ]) {
        const h = levels[u] - limit,
          k = levels[v] - limit
        if (h <= 0) lower.push(u)
        if (h >= 0) upper.push(u)
        if (h * k < 0) {
          const t = h / (h - k),
            idx = levels.length
          for (const arr of [p, uv, rgb]) {
            if (!arr) continue
            const dim = arr === uv ? 2 : 3
            for (let d = 0; d < dim; d++)
              arr.push(arr[u * dim + d] * (1 - t) + arr[v * dim + d] * t)
          }
          levels.push(limit)
          lower.push(idx)
          upper.push(idx)
        }
      }
      i[j] = lower[0]
      i[j + 1] = lower[1]
      i[j + 2] = lower[2]
      i.push(upper[0], upper[1], upper[2])
      for (const q of [upper, lower]) if (q.length === 4) i.push(q[0], q[2], q[3])
    }
  }
}

export function gradedPavement() {
  const geo = new T.BufferGeometry()
  const p = [],
    uv = [],
    i = []
  for (let k = 0; k <= 36; k++)
    for (let j = 0; j <= 36; j++) {
      p.push(j * 100 - 2400, 0, k * 100 - 1100)
      uv.push(j / 36, 1 - k / 36)
      const a = k * 37 + j
      if (j && k) i.push(a - 38, a - 1, a - 37, a - 1, a, a - 37)
    }
  divideGrade(p, i, uv)
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(i)
  geo.computeVertexNormals()
  return geo
}

// El sistema local conserva y=0 al pie del caminante. Aplicamos el desnivel
// a cada vértice, incluidas instancias y vehículos, antes de la proyección.
// El mapa de sombras se calcula y se consulta en las mismas coordenadas locales.
const registered = new WeakSet()
const project = T.ShaderChunk.project_vertex.replace(
  'mvPosition = modelViewMatrix * mvPosition;',
  `
  vec2 roadPoint=(modelMatrix*mvPosition).xz;
  float elevation=clamp(dot(roadPoint+vec2(1040.,-1131.),vec2(-${A},-${B})),0.,${end}.);
  float eyeLevel=clamp(dot(cameraPosition.xz+vec2(1040.,-1131.),vec2(-${A},-${B})),0.,${end}.);
  mvPosition=modelViewMatrix*mvPosition;
  mvPosition.xyz+=viewMatrix[1].xyz*((elevation-eyeLevel)*${slope});
`,
)
function prepare(mat) {
  if (!mat || mat.isShaderMaterial || registered.has(mat)) return
  registered.add(mat)
  const previous = mat.onBeforeCompile,
    cache = mat.customProgramCacheKey()
  mat.onBeforeCompile = function (shader, renderer) {
    previous.call(this, shader, renderer)
    shader.vertexShader = shader.vertexShader.replace('#include <project_vertex>', project)
  }
  mat.customProgramCacheKey = () => cache + '-westGrade'
}
function install(obj) {
  if (Array.isArray(obj.material)) obj.material.forEach(prepare)
  else prepare(obj.material)
}
export function applyGrade(scene) {
  scene.traverseVisible(install)
}
