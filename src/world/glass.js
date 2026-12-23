import * as T from 'three'

// One planar reflection shared by coplanar panes in the most visible street
// frontage. The camera is mirrored across the wall selected from the actual
// plots. Geometry behind the glass is cut by an oblique near clipping plane.
const probes = new WeakMap()
function forScene(scene) {
  if (!probes.has(scene))
    probes.set(scene, {
      walls: [],
      uniforms: {
        streetLight: { value: null },
        glassPlane: { value: new T.Vector4() },
        projection: { value: new T.Matrix4() },
        glassActive: { value: 0 },
      },
    })
  return probes.get(scene)
}
export function streetWalls(scene, lots) {
  forScene(scene).walls = lots.filter((w) => w.front && (w.dist < 28 || w.front.plaza || w.front.calle))
}
export function windowGlass(scene, mat, atlas = false) {
  const centro=atlas==='centro', historic=atlas===true
  const uniforms = forScene(scene).uniforms
  const previous = mat.onBeforeCompile
  // Atlas repartido de otra forma (teléfono): cada vértice busca su pieza y
  // recupera el sitio que tiene en el dibujo de 4096 × 2048.
  const piezas = mat.map?.userData.piezas
  const vec = (v) => `vec4(${v.map((n) => n.toFixed(6)).join()})`
  mat.onBeforeCompile = (shader, renderer) => {
    previous.call(mat, shader, renderer)
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader =
      'varying vec3 glazing;\n' +
      (piezas
        ? `varying vec2 sitioAtlas;
        const vec4 piezaAqui[${piezas.length}]=vec4[${piezas.length}](${piezas.map((p) => vec(p[0])).join()});
        const vec4 piezaDibujo[${piezas.length}]=vec4[${piezas.length}](${piezas.map((p) => vec(p[1])).join()});\n`
        : '') +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\nglazing = position;${
          piezas
            ? `
        vec2 enAtlas=vec2(vMapUv.x,1.-vMapUv.y);
        for(int i=0;i<${piezas.length};i++){
          vec2 f=(enAtlas-piezaAqui[i].xy)/piezaAqui[i].zw;
          if(f.x>0.&&f.y>0.&&f.x<1.&&f.y<1.){ sitioAtlas=piezaDibujo[i].xy+f*piezaDibujo[i].zw; break; }
        }`
            : ''
        }`,
      )
    shader.fragmentShader =
      (centro ? '#define CENTRO_WINDOWS\n' : '') +
      (historic ? '#define CUSTOM_WINDOWS\n' : '') +
      (piezas ? 'varying vec2 sitioAtlas;\n#define SITIO sitioAtlas\n' : '#define SITIO vec2(vMapUv.x,1.-vMapUv.y)*vec2(4096.,2048.)\n') +
      `
      varying vec3 glazing;
      uniform sampler2D streetLight;
      uniform vec4 glassPlane;
      uniform mat4 projection;
      uniform float glassActive;
    ` +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      #ifdef CENTRO_WINDOWS
      {
        // Por el escaparate entra luz de día: el género se distingue aunque la
        // acera esté en sombra. Va con la luz ambiente, así que no luce de noche.
        vec2 celda=floor(vec2(vMapUv.x,1.-vMapUv.y)*vec2(8.,4.));
        if(celda.y==1.||(celda.y==3.&&celda.x<4.))
          outgoingLight=max(outgoingLight,reflectedLight.indirectDiffuse*1.75);
      }
      #endif
      if(glassActive > 0. && glazing.y>.44 && abs(dot(glassPlane,vec4(glazing,1.)))<1.24){
        vec3 pigment = sampledDiffuseColor.rgb;
        float cold = smoothstep(-.003,.012,pigment.b-pigment.r);
        float glass = (1.-smoothstep(.10,.27,max(pigment.r,pigment.b))) * cold
                     * smoothstep(.006,.023,pigment.g) * .76;
        float paneOffset=0.;
        float curtain=0., shopfront=0.;
        #ifdef CENTRO_WINDOWS
        // Tile coordinates in materialesCentro. Tint alone cannot distinguish
        // a bronze curtain wall from timber or a turquoise shutter.
        vec2 tile = floor(vec2(vMapUv.x,1.-vMapUv.y)*vec2(8.,4.));
        glass=0.;
        if(tile.y<.5 && tile.x<5.5) {
          float sheet=tile.x>4.5?1.:0.;
          glass=tile.x<.5?1.62:tile.x<1.5?.38:tile.x<2.5?.76:tile.x<3.5?.81:tile.x<4.5?1.43:2.34;
          paneOffset=max(0.,dot(glassPlane,vec4(glazing,1.)));
          shopfront=sheet*.191;
        } else if(tile.y==1.){
          glass=.54;
          shopfront=.13;
        }
        #endif
        #ifdef CUSTOM_WINDOWS
        vec2 mm=SITIO;
        if(mm.x>2798. && mm.x<3498. && mm.y>900. && mm.y<1600.) {
          paneOffset=1.06;
          curtain=step(3148.,mm.x);
          glass=mix(3.17,1.43,curtain);
        }
        if(mm.x<2048. && mm.y<900.){
          vec2 local=vec2(mm.x/2048.,1.-mm.y/900.)*vec2(20.,8.67);
          if(local.y>.91 && local.y<2.68 && min(abs(local.x-1.6),min(abs(local.x-7.69),abs(local.x-16.91)*.801))<.845){
            glass=local.y>1.92 ? 2.38 : .693;
            shopfront=smoothstep(1.74,2.,local.y);
          } else glass *= .55;
        }
        if(mm.x>1230. && mm.x<1370. && mm.y>1170. && mm.y<1300.)glass=0.;
        if(mm.x>3790. && mm.y<1088.)glass=0.;
        if(mm.x>1481. && mm.x<1652. && mm.y>1481. && mm.y<1618.)glass=.85;
        if(mm.x<768. && mm.y>900. && mm.y<1176.){
            float py=(1176.-mm.y)*7.56/276.;
            if(py>.15 && py<3.14) {
              glass=mm.x<155. ? 0. : mm.x<461. ? 1.51 : mm.x<610. ? .265 : .079;
            } else if(py>4.19 && py<6.56) glass=.61;
            else glass=0.;
          }
          if(mm.x>768. && mm.x<1578. && mm.y>1620.) {
            float py=(2048.-mm.y)*10.35/428.;
            if(py>.16 && py<3.12) glass=mm.x<1037. ? .35 : .89;
            else if(py>4.2 && py<6.5) glass=.83;
          }
          if(mm.x>3329. && mm.x<3498. && mm.y>1600.) glass=0.;
          if(mm.x>1948. && mm.y>1800. && mm.x<2798.) glass=0.;
          if((mm.x>3288. && mm.y<900.) || (mm.x>2800. && mm.y>1600. && mm.x<3340.)) glass=0.;
        #endif
        if(glass>.01){
          // Panes in a projecting gallery stand in front of the principal
          // facade. Correct the virtual eye by twice the pane's recess.
          vec4 q = projection * vec4(glazing - 2.*paneOffset*glassPlane.xyz,1.);
          vec2 at = .5 + .5*q.xy / max(q.w,.001);
          vec2 edge = smoothstep(vec2(0.),vec2(.065),min(at,1.-at));
          // Slight variations in the angle of individual sheets.
          float col=dot(glazing.xz,glassPlane.zx*vec2(-1.,1.));
          float pane=floor(col*1.17);
          float wave=sin(3.29*col+glazing.y*.73);
          at.x+=.0027*sin(29.4*pane)+.0008*wave;
          at.y+=.0019*cos(pane*4.)+.0012*wave;
          vec3 bounced = textureLod(streetLight,at,0.).rgb;
          float facing = abs(dot(normal,normalize(vViewPosition)));
          float shine = .135+.412*pow(1.-facing,3.);
          float mask=glass*edge.x*edge.y*(1.-smoothstep(20.,38.,q.w));
          vec3 reflection = bounced*vec3(.98,1.,1.018);
          #ifdef CENTRO_WINDOWS
          reflection*=mix(vec3(.9,.937,.961),vec3(.722,.745,.761),step(.15,shopfront));
          reflection*=mix(vec3(1.),vColor.rgb,.32);
          #else
          if(paneOffset>0.) {
            reflection*=vec3(.983,.876,.709);
            reflection*=.65+.35*smoothstep(5.3,6.65,glazing.y);
            outgoingLight+=vec3(.006,.005,.003)+vec3(.051,.037,.014)*curtain;
          }
          #endif
          vec3 highlight=max(bounced-vec3(.39),vec3(0.));
          reflection+=highlight*(1.38*shopfront+.23*min(paneOffset,1.));
          reflection*=1.+.96*shopfront;
          outgoingLight+=vec3(.029,.034,.032)*shopfront;
          outgoingLight = mix(outgoingLight,reflection,clamp(shine*mask,0.,.72));
        }
      }
      #include <opaque_fragment>`,
      )
  }
  mat.customProgramCacheKey = () =>
    'street-glass-' +
    (centro ? 'centro' : historic ? 'mier' : mat.vertexColors ? 'walls' : 'shops') +
    (previous === T.Material.prototype.onBeforeCompile ? '' : '-weather')
  return mat
}

export function streetReflection(renderer) {
  const mirror = new T.PerspectiveCamera(),
    plane = new T.Plane()
  const normal = new T.Vector3(),
    direction = new T.Vector3(),
    target = new T.Vector3()
  const oblique = new T.Vector4(),
    farCorner = new T.Vector4()
  const buffer = new T.WebGLRenderTarget(1, 1, { colorSpace: T.SRGBColorSpace })
  const small = matchMedia('(pointer:coarse)').matches
  let prev,
    lastTime = -1
  function update(scene, camera) {
    const { walls, uniforms: u } = forScene(scene)
    const pos = camera.position,
      now = performance.now()
    u.glassActive.value = 0
    if (pos.y > 6 || walls.length === 0) return
    camera.getWorldDirection(direction)
    let best,
      weight = 0.005
    for (const w of walls) {
      const dx = pos.x - w.x,
        dz = pos.z - w.z
      const range = dx * dx + dz * dz
      if (range > 34 * 34) continue
      const incidence = dx * w.v - dz * w.u
      if (incidence < 0.24) continue
      const depth = -(dx * direction.x + dz * direction.z)
      const offset = Math.abs(dx * direction.z - dz * direction.x)
      if (
        depth < -0.2 ||
        offset >
          Math.max(0, depth) * camera.aspect * Math.tan((camera.fov * Math.PI) / 360) +
            w.width * 0.4
      )
        continue
      const angle = depth / Math.sqrt(range)
      const score =
        (((0.42 + angle) * Math.min(15, w.width) * incidence) / (range + 6)) *
        (prev === w ? 1.27 : 1)
      if (score > weight) {
        best = w
        weight = score
      }
    }
    if (!best) return
    if (best === prev && now - lastTime < (small ? 89 : 32) && mirror.aspect === camera.aspect) {
      u.glassActive.value = 1
      return
    }
    prev = best
    lastTime = now
    normal.set(best.v, 0, -best.u)
    plane.setFromNormalAndCoplanarPoint(normal, target.set(best.x, 0, best.z))
    u.glassPlane.value.set(normal.x, 0, normal.z, plane.constant)
    mirror.position.copy(pos).addScaledVector(normal, -2 * plane.distanceToPoint(pos))
    mirror.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(normal)
    mirror.lookAt(target.copy(mirror.position).add(direction.reflect(normal)))
    mirror.updateMatrixWorld()
    mirror.aspect = camera.aspect
    mirror.fov = Math.min(112, camera.fov + 12)
    mirror.far = 3500
    mirror.updateProjectionMatrix()
    // Exclude the balcony itself from the image it reflects.
    plane.constant -= best.front.calle||best.front.plaza ? 1.168 : ['galeria', 'farmacia', 'bisa'].includes(best.front.feature) ? 1.65 : 0.16
    plane.applyMatrix4(mirror.matrixWorldInverse)
    oblique.set(...plane.normal, plane.constant)
    farCorner
      .set(Math.sign(oblique.x), Math.sign(oblique.y), 1, 1)
      .applyMatrix4(mirror.projectionMatrixInverse)
    const ratio = oblique.dot(farCorner)
    if (ratio <= 0.001) {
      prev = null
      return
    }
    oblique.multiplyScalar(2 / ratio)
    const e = mirror.projectionMatrix.elements
    e[2] = oblique.x
    e[6] = oblique.y
    e[10] = oblique.z + 1
    e[14] = oblique.w
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
    u.projection.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    const h = small ? 272 : 604
    buffer.setSize(Math.min(1320, Math.ceil(h * camera.aspect)), h)
    const shadows = renderer.shadowMap.autoUpdate
    renderer.shadowMap.autoUpdate = false
    u.streetLight.value = null
    renderer.setRenderTarget(buffer)
    renderer.render(scene, mirror)
    renderer.shadowMap.autoUpdate = shadows
    u.streetLight.value = buffer.texture
    u.glassActive.value = 1
  }
  return { update, dispose: () => buffer.dispose() }
}
