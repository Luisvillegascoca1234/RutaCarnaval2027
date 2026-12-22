import * as T from 'three'
import { isPhone } from './gpuMemory'
import { nearest, random } from './path'
import { noise } from './altiplano'

// Continue the city beyond the detailed street sectors. These are distant
// silhouettes and small courtyard roofs, not additional navigable street data.
function roofs() {
  const scale = isPhone() ? 0.5 : 1
  const c = document.createElement('canvas')
  c.width = c.height = 1024 * scale
  const g = c.getContext('2d'),
    r = random(54981)
  if (scale !== 1) g.scale(scale, scale)
  const pick = (arr) => arr[Math.floor(r() * arr.length)]
  const zinc = [
    '#97908b',
    '#948376',
    '#847670',
    '#a4a19a',
    '#776c66',
    '#826657',
    '#918278',
    '#989188',
    '#b3aa9c',
  ]
  const brick = ['#ad7961', '#bea28f', '#ce9a85', '#a89b92', '#b69486', '#c2947c', '#947466', '#d0c4b3']
  function rect(x, y, w, h, col) {
    g.fillStyle = col
    g.fillRect(x, y, w, h)
  }
  function house(x, y, w, h) {
    const shade = r() * 0.3 + 0.3
    rect(x - 6, y + 6, w + 6, h + 2, '#372924a2')
    rect(x, y, w, h, pick(brick))
    rect(x, y, w, h - 2 - r() * 7, pick(zinc))
    rect(x, y, w, h * shade, '#fffbe437')
    rect(x, y + h * shade, w, 1, '#33241db0')
    if (r() > 0.6) rect(x + 4, y + 1, 4, 4, '#49413e')
  }
  rect(0, 0, 1024, 1024, '#a79989')
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 8; i++) {
      const x = 128 * i + 6,
        y = 128 * j + 6
      rect(x, y, 116, 116, '#847368')
      for (let n = 0; n < 38; n++) {
        const w = 10 + r() * 17,
          h = 8 + r() * 17
        house(x + 4 + r() * (108 - w), y + 4 + r() * (108 - h), w, h)
      }
      for (const k of [0, 1])
        for (let j = 0; j < 7; j++) {
          house(x + j * 16, y + k * 95, 16, 19)
          house(x + k * 97, y + j * 16, 15, 16)
        }
    }
  const texture = new T.CanvasTexture(c)
  texture.wrapT = texture.wrapS = T.RepeatWrapping
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

// Replace the very short street fog with a longer falloff on mountain scenery.
// Preserve the scene's dynamic fog colour in both morning and evening light.
export function atmospheric(material, rock = false) {
  material.fog = true
  material.customProgramCacheKey = () => (rock ? 'mineral-seams' : 'high-mist')
  material.onBeforeCompile = (shader) => {
    if (rock)
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      // Two scales of mineral seams; sample the coarse one separately so
      // pale seams and talus survive mipmapping in the view down Mier.
      vec3 dust = texture2D(map, vMapUv).rgb;
      float seam = texture2D(map, vMapUv * vec2(.394,.523) + .09 * dust.r).g;
      float fleck = texture2D(map, vMapUv * vec2(.69,1.79) + .031 * dust.b).b;
      float soil = clamp(.724 + 1.67*(dust.g-.69) + 1.68*(seam-.69) + 1.33*(fleck-.68), .16, 1.47);
      diffuseColor.rgb *= soil * vec3(1.034, 1., .96);
      `,
      )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <fog_fragment>',
      `
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,
       .12*smoothstep(160.,670.,vFogDepth)+.44*smoothstep(800.,2700.,vFogDepth));
   `,
    )
  }
  return material
}

// The short street fog used to saturate to grey before the last roofs,
// leaving a solid strip between them and the more distant city. Preserve
// a fraction of contrast, especially from the overhead camera.
export function softenDistance(material) {
  const previous = material.onBeforeCompile
  const key = material.customProgramCacheKey()
  material.customProgramCacheKey = () => 'city-mist-' + key
  material.onBeforeCompile = (shader, renderer) => {
    previous.call(material, shader, renderer)
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <fog_fragment>',
      `
        float altitude = smoothstep(6., 36., cameraPosition.y);
        float density = mix(.58, .32, altitude);
        float haze = smoothstep(fogNear, fogFar, vFogDepth);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, haze * density);
      `,
    )
  }
}

export function cityHorizon() {
  const pos = [],
    colors = [],
    uv = [],
    idx = []
  const r = random(72813),
    tint = new T.Color()
  const step = 51,
    n = 108
  function point(x, y, z, c) {
    pos.push(x, y, z)
    colors.push(c.r, c.g, c.b)
    uv.push((0.962 * x + 0.272 * z) / 671, (0.962 * z - 0.272 * x) / 671)
  }
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      const x = -780 + (i - n / 2) * step,
        z = 722 + (j - n / 2) * step
      const k = pos.length / 3
      const clear = x < -1220 && x > -1880 && z > 840 && z < 1250
      const h = (clear ? -9 : 4) + noise(x / 116, z / 94) * 3 + r() * 3
      point(x, h, z, tint.set(0xffffff).multiplyScalar(1.16 + noise(x / 111, z / 116) * 0.27))
      if (j && i) idx.push(k - 1, k, k - n - 2, k, k - n - 1, k - n - 2)
    }
  // Irregular groups of higher blocks above the sheet of zinc roofs.
  const paints = [0xb66e5b, 0xad6851, 0xc38b76, 0xdabf9d, 0xe7d3be, 0xc19570, 0x99aba7]
  const zinc = [0xb7aaa0, 0x9c9997, 0xcebd9f, 0xba7d6a, 0xbdc1be, 0xa89888]
  const lots = new Set()
  const interval = 671 / 64
  const phone = isPhone()
  for (let j = 0; j < 3910; j++) {
    // Match the footprint and orientation to a random lot in the same
    // 8 x 8 courtyard grid as the painted roofs.
    const i = Math.floor(r() * 254) - 183,
      l = Math.floor(r() * 230) - 21
    if (lots.has(i * 512 + l)) continue
    lots.add(i * 512 + l)
    const x = ((i + 0.5) * 0.962 - (l + 0.5) * 0.272) * interval,
      z = ((i + 0.5) * 0.272 + (l + 0.5) * 0.962) * interval,
      w = 3.9 + r() * 1.27,
      d = 3.76 + r() * 1.37
    const h = 7 + r() * 5 + r() ** 6 * 10
    if (phone && (j & 1)) continue
    if (nearest(x, z).dist < 20) continue
    if (x < -975 && [1154, 1253, 1353].some((v) => Math.abs(z - v - (x + 1013) * 0.306) < 34)) continue
    const paint = paints[Math.floor(r() * paints.length)]
    const k = pos.length / 3
    let edge = 0
    const roof = zinc[Math.floor(r() * zinc.length)]
    for (const [u, v] of [
      [-w, -d],
      [w, -d],
      [w, d],
      [-w, d],
    ]) {
      const a = x + 0.962 * u - 0.272 * v,
        b = z + 0.962 * v + 0.272 * u
      // Reserve a disjoint UV interval for small windows on upright faces.
      for (let level = 0; level < 3; level++) {
        const y = level ? h : 0
        const top = level === 2
        pos.push(a, y, b)
        tint.set(top ? roof : paint).multiplyScalar(top ? 1.02 : y ? 0.86 - 0.13 * edge : 0.23)
        colors.push(tint.r, tint.g, tint.b)
        uv.push(top ? 22 : 12 + (edge % 2), y)
      }
      edge++
    }
    for (let l = 0; l < 4; l++) {
      const a = k + l * 3,
        b = k + ((l + 1) % 4) * 3
      idx.push(a, b, b + 1, a, b + 1, a + 1)
    }
    idx.push(k + 2, k + 5, k + 8, k + 2, k + 8, k + 11)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.userData.sinCortes = true
  const mat = new T.MeshBasicMaterial({ map: roofs(), side: T.DoubleSide, vertexColors: true })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
     vec3 transformed=position;
     float d=distance(position.xz,cameraPosition.xz);
     float above=smoothstep(8.,46.,cameraPosition.y);
     if(position.y<0.)transformed.y+=above*13.;
     transformed.y-=24.*(1.-smoothstep(204.-74.*above,366.-119.*above,d));
   `,
    )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `
       if(vMapUv.x < 10.) {
         #include <map_fragment>
       } else if(vMapUv.x < 20.) {
         vec2 opening=abs(fract(vMapUv*vec2(4.,.31))-.5);
         float edge=smoothstep(.15,.31,max(opening.x,opening.y));
         diffuseColor.rgb *= mix(.45,1.,edge);
       }
      `,
      )
      .replace(
        '#include <fog_fragment>',
        `
     float mist=.29+.49*smoothstep(615.,2200.,vFogDepth);
     float above=smoothstep(8.,46.,cameraPosition.y);
     mist=mix(.61-.23*above,mist,smoothstep(265.-72.*above,515.-98.*above,vFogDepth));
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,mist);
   `,
      )
  }
  return new T.Mesh(g, mat)
}
