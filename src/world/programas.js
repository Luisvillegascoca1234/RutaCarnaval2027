import { BackSide, DoubleSide, FrontSide, MeshDepthMaterial } from 'three'

// En Windows cada programa tarda de 40 a 900 ms en compilarse, y dibujar con uno que
// aún no está para la página. Aquí se piden todos juntos en cuanto su malla entra en
// escena: el navegador los reparte entre hilos y la malla no se dibuja hasta tener
// el suyo.
const ESPERA_INICIAL = 12000, ESPERA_SALTO = 4000

// Lo que cambia de programa sin cambiar de material.
const tipo = ({ isInstancedMesh, isSkinnedMesh, instanceColor, geometry }) =>
  (isInstancedMesh ? 1 : 0) + (isSkinnedMesh ? 2 : 0) + (instanceColor ? 4 : 0) + (geometry?.attributes.color?.itemSize === 4 ? 8 : 0)

export function createProgramas(renderer) {
  const vistos = new WeakMap()
  // Materiales a medio compilar y mallas apartadas, con las capas que tenían.
  const pendientes = new Set(), apartadas = new Map()
  let nuevas = [], salto = null, tope = 0, dibujado = false
  // `compile` recorre lo que se le da y toma las luces y la niebla de la escena.
  const compilar = (mallas, camera, scene) => renderer.compile({ traverse: (f) => mallas.forEach(f), traverseVisible() {} }, camera, scene)
  // Los programas con que se dibujan las sombras, que `compile` no conoce.
  const sombras = new Map()

  const esNuevo = (mat, clase) => {
    let v = vistos.get(mat)
    if (!v) vistos.set(mat, (v = { clases: 0, version: mat.version }))
    // three sube la versión en cada cuadro de lo transparente a dos caras.
    if (v.version !== mat.version && !(mat.transparent && mat.side === DoubleSide && !mat.forceSinglePass)) {
      v.version = mat.version
      v.clases = 0
    }
    const marca = 1 << clase
    if (v.clases & marca) return false
    v.clases |= marca
    return true
  }
  // Al quedar listo se leen sus uniformes: a mitad del dibujo habría que esperar a que
  // la gráfica acabase con todo lo pedido antes.
  const compilado = (mat) => {
    const programas = renderer.properties.get(mat).programs
    if (!programas) return true
    for (const p of programas.values()) if (!p.isReady()) return false
    for (const p of programas.values()) {
      p.getUniforms()
      p.getAttributes()
    }
    return true
  }
  // El mismo material de profundidad que arma three en WebGLShadowMap.
  const conSombra = (obj, mat) => {
    const recorte = mat.alphaToCoverage ? 0.5 : mat.alphaTest
    const side = mat.shadowSide ?? (mat.side === DoubleSide ? DoubleSide : mat.side === FrontSide ? BackSide : FrontSide)
    const clave = [tipo(obj), side, !!mat.map, recorte > 0].join()
    if (sombras.has(clave)) return null
    const material = new MeshDepthMaterial({ side, map: mat.map, alphaTest: recorte })
    sombras.set(clave, material)
    return Object.create(obj, { material: { value: material } })
  }
  function prepararSombras(camera, scene) {
    const mallas = nuevas.filter((o) => o.castShadow && !o.customDepthMaterial).flatMap((o) => [o.material].flat().map((m) => conSombra(o, m))).filter(Boolean)
    if (!mallas.length) return
    const { fog } = scene
    scene.fog = null
    compilar(mallas, camera, scene)
    scene.fog = fog
    for (const { material } of mallas) {
      material.map = null
      pendientes.add(material)
    }
  }
  const materiales = (obj, f) => (Array.isArray(obj.material) ? obj.material.some(f) : f(obj.material))
  const falta = (mat) => pendientes.has(mat)

  return {
    // Devuelve true mientras convenga seguir enseñando la imagen anterior.
    preparar(scene, camera, saltando) {
      nuevas = []
      const miradas = []
      scene.traverseVisible((obj) => {
        if (!obj.material || apartadas.has(obj)) return
        const clase = tipo(obj)
        let nuevo = false
        materiales(obj, (mat) => {
          nuevo = esNuevo(mat, clase) || nuevo
        })
        if (nuevo) nuevas.push(obj)
        if (nuevo || (pendientes.size && materiales(obj, falta))) miradas.push(obj)
      })
      if (nuevas.length) {
        compilar(nuevas, camera, scene)
        prepararSombras(camera, scene)
        for (const obj of nuevas)
          materiales(obj, (mat) => {
            if (!compilado(mat)) pendientes.add(mat)
          })
      }
      for (const mat of pendientes) if (compilado(mat)) pendientes.delete(mat)
      for (const obj of miradas)
        if (materiales(obj, falta)) {
          apartadas.set(obj, obj.layers.mask)
          obj.layers.disableAll()
        }
      for (const [obj, capas] of apartadas)
        if (!materiales(obj, falta)) {
          obj.layers.mask = capas
          apartadas.delete(obj)
        }
      if (saltando || (!dibujado && !salto)) {
        salto = new Set(apartadas.keys())
        tope = performance.now() + (dibujado ? ESPERA_SALTO : ESPERA_INICIAL)
      }
      if (salto) {
        for (const obj of salto) if (!apartadas.has(obj)) salto.delete(obj)
        if (salto.size && performance.now() < tope) return true
        salto = null
      }
      dibujado = true
      return false
    },
  }
}
