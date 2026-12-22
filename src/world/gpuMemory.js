import * as T from 'three'

// Detect coarse-pointer devices and distinguish phones (<= 520 CSS px short side,
// e.g. iPhone 14 at 390x844) from tablets (iPad mini >= 744 px) and desktop.
export function isCoarse() {
  return typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches
}

export function isPhone() {
  if (!isCoarse()) return false
  const w = typeof innerWidth === 'number' ? innerWidth : 9999
  const h = typeof innerHeight === 'number' ? innerHeight : 9999
  return Math.min(w, h) <= 520
}

const hookedTextures = new WeakSet()
const preparedMaterials = new WeakSet()
const preparedGeometries = new WeakSet()

const TEX_SLOTS = [
  'map',
  'alphaMap',
  'roughnessMap',
  'metalnessMap',
  'normalMap',
  'bumpMap',
  'emissiveMap',
]

function shrinkCanvas(src) {
  if (typeof HTMLCanvasElement !== 'undefined' && src instanceof HTMLCanvasElement) {
    if (src.width > 0 || src.height > 0) {
      src.width = 0
      src.height = 0
    }
  }
}

function shrinkUploadedCanvas(tex) {
  if (tex.userData?.keepCanvas || tex.userData?._lazyManaged) return
  shrinkCanvas(tex.source?.data)
}

// Create a CanvasTexture whose 2D <canvas> is painted lazily only when Three.js
// actually uploads it to WebGL (i.e. when a mesh enters the frustum), and whose
// backing store is shrunk to 0x0 immediately after upload or on dispose.
export function lazyCanvasTexture(paint, setup) {
  const tex = new T.CanvasTexture(null)
  tex.userData._lazyManaged = true
  let cv = null
  let baked = false
  let disposed = false
  Object.defineProperty(tex.source, 'data', {
    configurable: true,
    enumerable: true,
    get() {
      if (disposed) return null
      if (!baked) {
        baked = true
        cv = paint()
      }
      return cv
    },
    set(v) {
      cv = v
    },
  })
  tex.onUpdate = function () {
    if (cv && !tex.userData?.keepCanvas) {
      shrinkCanvas(cv)
      cv = null
    }
  }
  tex.addEventListener('dispose', () => {
    disposed = true
    if (cv) {
      shrinkCanvas(cv)
      cv = null
    }
  })
  if (setup) setup(tex)
  return tex
}

// Shrink a static CanvasTexture's 2D <canvas> backing store to 0x0 immediately
// after Three.js uploads it (and generates mipmaps) to WebGL, or when disposed
// before upload. On Apple WebKit, keeping 2D canvases retains duplicate
// IOSurface + CG Raster memory across WebKit.GPU and WebContent.
export function releaseCanvasOnUpload(tex) {
  if (
    !tex ||
    tex.isRenderTargetTexture ||
    tex.isDepthTexture ||
    tex.isVideoTexture ||
    tex.userData?._lazyManaged
  )
    return tex
  if (hookedTextures.has(tex)) return tex
  hookedTextures.add(tex)
  const prev = tex.onUpdate
  tex.onUpdate = function (t) {
    if (prev) prev.call(this, t)
    shrinkUploadedCanvas(t)
  }
  tex.addEventListener('dispose', () => shrinkUploadedCanvas(tex))
  return tex
}

function dropCpuArray() {
  this.array = null
}

function packColorIfInRange(attr) {
  const src = attr.array
  if (!(src instanceof Float32Array) || attr.itemSize !== 3 || attr.normalized) return attr
  let min = 0
  let max = 0
  for (let i = 0; i < src.length; i++) {
    const v = src[i]
    if (v < min) min = v
    if (v > max) max = v
  }
  if (min < 0 || max > 1.02) return attr
  const count = attr.count
  // 4-byte stride (Uint8x4) satisfies Apple Metal's 4-byte vertex alignment,
  // avoiding ANGLE shadow conversion buffers while cutting color VRAM 3x.
  const out = new Uint8Array(count * 4)
  for (let i = 0, j = 0; i < src.length; i += 3, j += 4) {
    const r = src[i], g = src[i + 1], b = src[i + 2]
    out[j] = r <= 0 ? 0 : r >= 1 ? 255 : Math.round(r * 255)
    out[j + 1] = g <= 0 ? 0 : g >= 1 ? 255 : Math.round(g * 255)
    out[j + 2] = b <= 0 ? 0 : b >= 1 ? 255 : Math.round(b * 255)
    out[j + 3] = 255
  }
  const ib = new T.InterleavedBuffer(out, 4)
  ib.onUpload(dropCpuArray)
  return new T.InterleavedBufferAttribute(ib, 3, 0, true)
}

function packNormal(attr, highPrecision) {
  const src = attr.array
  if (!(src instanceof Float32Array) || attr.itemSize !== 3 || attr.normalized) return attr
  const count = attr.count
  if (highPrecision) {
    // 8-byte stride (Int16x4) is 4-byte aligned on Metal and 1.5x smaller than Float32x3.
    const out = new Int16Array(count * 4)
    for (let i = 0, j = 0; i < src.length; i += 3, j += 4) {
      const x = src[i], y = src[i + 1], z = src[i + 2]
      out[j] = x <= -1 ? -32767 : x >= 1 ? 32767 : Math.round(x * 32767)
      out[j + 1] = y <= -1 ? -32767 : y >= 1 ? 32767 : Math.round(y * 32767)
      out[j + 2] = z <= -1 ? -32767 : z >= 1 ? 32767 : Math.round(z * 32767)
    }
    const ib = new T.InterleavedBuffer(out, 4)
    ib.onUpload(dropCpuArray)
    return new T.InterleavedBufferAttribute(ib, 3, 0, true)
  }
  // 4-byte stride (Int8x4) is 4-byte aligned on Metal and 3x smaller than Float32x3.
  const out = new Int8Array(count * 4)
  for (let i = 0, j = 0; i < src.length; i += 3, j += 4) {
    const x = src[i], y = src[i + 1], z = src[i + 2]
    out[j] = x <= -1 ? -127 : x >= 1 ? 127 : Math.round(x * 127)
    out[j + 1] = y <= -1 ? -127 : y >= 1 ? 127 : Math.round(y * 127)
    out[j + 2] = z <= -1 ? -127 : z >= 1 ? 127 : Math.round(z * 127)
  }
  const ib = new T.InterleavedBuffer(out, 4)
  ib.onUpload(dropCpuArray)
  return new T.InterleavedBufferAttribute(ib, 3, 0, true)
}

function prepareMaterial(mat) {
  if (!mat) return
  if (mat.map && !hookedTextures.has(mat.map)) releaseCanvasOnUpload(mat.map)
  if (preparedMaterials.has(mat)) return
  preparedMaterials.add(mat)
  for (const slot of TEX_SLOTS) {
    const tex = mat[slot]
    if (tex) releaseCanvasOnUpload(tex)
  }
}

function prepareGeometry(g, mat) {
  if (!g || preparedGeometries.has(g) || g.userData?.keepCpuArrays) return
  preparedGeometries.add(g)
  if (!g.boundingSphere) g.computeBoundingSphere()

  const smooth =
    mat?.isMeshPhongMaterial ||
    mat?.isMeshStandardMaterial ||
    mat?.isMeshPhysicalMaterial
  const attrs = g.attributes
  if (attrs.color?.usage === T.StaticDrawUsage && attrs.color.array instanceof Float32Array) {
    attrs.color = packColorIfInRange(attrs.color)
  }
  if (attrs.normal?.usage === T.StaticDrawUsage && attrs.normal.array instanceof Float32Array) {
    attrs.normal = packNormal(attrs.normal, !!smooth)
  }

  for (const attr of Object.values(attrs)) {
    if (
      attr &&
      attr.usage === T.StaticDrawUsage &&
      !attr.isInstancedBufferAttribute &&
      !attr.isInterleavedBufferAttribute &&
      attr.array
    ) {
      attr.onUpload(dropCpuArray)
    }
  }
  if (g.index && g.index.usage === T.StaticDrawUsage && g.index.array) {
    g.index.onUpload(dropCpuArray)
  }
}

// Run right after applyGrade(scene, camera) and right before renderer.render().
// Every visible static mesh has already finished CPU-side slope subdivision
// (ajustarMalla) and boundingSphere calculation, so it is safe to compact its
// vertex attributes and drop CPU typed arrays / 2D canvas backing stores once
// WebGL uploads them. Also hook materials across hidden branches so textures
// disposed before ever entering the frustum still shrink their 2D canvases.
export function prepareSceneForUpload(scene) {
  scene.traverse((obj) => {
    const mat = obj.material
    if (mat) {
      if (Array.isArray(mat)) {
        for (const m of mat) prepareMaterial(m)
      } else {
        prepareMaterial(mat)
      }
    }
  })
  scene.traverseVisible((obj) => {
    if (
      obj.isMesh &&
      !obj.isInstancedMesh &&
      !obj.isSkinnedMesh &&
      !obj.isBatchedMesh &&
      obj.geometry
    ) {
      const mat = obj.material
      prepareGeometry(obj.geometry, Array.isArray(mat) ? mat[0] : mat)
    }
  })
}
