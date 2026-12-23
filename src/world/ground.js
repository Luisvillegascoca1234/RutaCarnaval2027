import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { sample, meters, random } from './path'
import { ORIGEN, TALLA, planoDePisos } from './pisos/plano'
import { muestraCalzada } from './pisos/muestras'

// A map in world metres ties the asphalt wear and the long-range shadows to
// this route. Red stores diffuse light, green and blue the two sun directions.
export function streetSurface(lots, ground, sidewalk, grain, options = {}) {
  const { progressive = false, x: focusX = 0, z: focusZ = 0, rodaduras = null } = options
  const coarse = isCoarse()
  const scale = isPhone() ? 0.5 : coarse ? 1 : 2
  const canvas = document.createElement('canvas')
  // Del borde norte del mapa a la calle Santa Bárbara, detrás del hospital.
  canvas.width = 2048 * scale
  canvas.height = 2304 * scale
  // En memoria: con miles de trazos en 'darken', Chrome paraba la gráfica casi 3 s.
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.scale(scale, scale)
  ctx.translate(1750, 256)
  ctx.fillStyle = '#edffff'
  ctx.fillRect(-1750, -256, 2048, 2304)
  ctx.globalCompositeOperation = 'darken'
  const r = random(31867)
  // Reuse 2 pre-built tyre-wear gradients instead of allocating ~1,800 linear gradients.
  const bandA = ctx.createLinearGradient(-0.79, 0, 0.79, 0)
  bandA.addColorStop(0, '#ffffff')
  bandA.addColorStop(0.46, '#cbffff')
  bandA.addColorStop(1, '#ffffff')
  const bandB = ctx.createLinearGradient(-0.79, 0, 0.79, 0)
  bandB.addColorStop(0, '#ffffff')
  bandB.addColorStop(0.46, '#d4ffff')
  bandB.addColorStop(1, '#ffffff')
  const ox = 1750 * scale,
    oz = 256 * scale
  const nearRadius = 300
  const nearR2 = nearRadius * nearRadius
  const deferredStrips = progressive ? [] : null
  for (let m = 0; m < meters; m += 5) {
    const { x, z, yaw } = sample(m)
    const c = Math.cos(-yaw) * scale,
      s = Math.sin(-yaw) * scale
    const ex = x * scale + ox,
      ez = z * scale + oz
    const near = !progressive || (x - focusX) ** 2 + (z - focusZ) ** 2 <= nearR2
    const lane =
      m < 170 ? [0.17] : m < 1487 ? [4.5, -4.45] : m < 1600 ? [-2.3] : m < 2842 ? [0] : []
    for (const d of lane) {
      for (const k of [-1, 1]) {
        const strip = d + k * 0.79 + (r() - 0.5) * 0.16
        const useA = r() > 0.5
        if (near) {
          ctx.setTransform(c, s, -s, c, ex + c * strip, ez + s * strip)
          ctx.fillStyle = useA ? bandA : bandB
          ctx.fillRect(-0.79, -1, 1.58, 7)
        } else {
          deferredStrips.push([c, s, ex + c * strip, ez + s * strip, useA])
        }
      }
    }
  }
  ctx.setTransform(scale, 0, 0, scale, ox, oz)
  if (!progressive && rodaduras) rodaduras(ctx)
  // Reuse one unit-height wall occlusion gradient scaled per lot via setTransform,
  // and batch both sun-direction shadow passes into 2 world-space Path2D fills.
  const wallAO = ctx.createLinearGradient(0, 0, 0, -1)
  wallAO.addColorStop(0, '#79ffff')
  wallAO.addColorStop(0.17, '#acffff')
  wallAO.addColorStop(0.55, '#d8ffff')
  wallAO.addColorStop(1, '#ffffff')
  const a2 = 0.72 / 0.37,
    b2 = -0.63 / 0.37
  const drawnLots = progressive ? new WeakSet() : null
  function drawLotBatch(list, onlyNear) {
    // Sin closePath: `fill` ya cierra cada sombra, y con miles tardaba más de un segundo.
    const shadow1 = new Path2D()
    const shadow2 = new Path2D()
    ctx.fillStyle = wallAO
    let any = false
    for (const w of list) {
      if (w.dist > 48 && !w.front?.calle && !w.front?.plaza) continue
      if (onlyNear && (w.x - focusX) ** 2 + (w.z - focusZ) ** 2 > nearR2) continue
      if (drawnLots) {
        if (drawnLots.has(w)) continue
        drawnLots.add(w)
      }
      any = true
      const len = Math.hypot(w.u, w.v)
      const cu = w.u / len,
        sv = w.v / len
      const width = w.width
      const radius = Math.min(5, w.h * 0.39)
      if (radius > 0) {
        ctx.setTransform(
          scale * cu,
          scale * sv,
          -scale * sv * radius,
          scale * cu * radius,
          scale * w.x + ox,
          scale * w.z + oz,
        )
        ctx.fillRect(-width * 0.5, -1, width, 1 + 0.15 / radius)
      }
      const hw = width * 0.5
      const x0 = w.x - hw * cu,
        z0 = w.z - hw * sv
      const x1 = w.x + hw * cu,
        z1 = w.z + hw * sv
      const a1 = w.m < 175 ? -0.46 : -0.24,
        b1 = w.m < 175 ? 0.85 : 0.796
      if ((-a1 * w.v + b1 * w.u) * w.h <= 0) {
        const wx = a1 * w.h,
          wz = b1 * w.h
        shadow1.moveTo(x0, z0)
        shadow1.lineTo(x1, z1)
        shadow1.lineTo(x1 + wx, z1 + wz)
        shadow1.lineTo(x0 + wx, z0 + wz)
      }
      if ((-a2 * w.v + b2 * w.u) * w.h <= 0) {
        const wx = a2 * w.h,
          wz = b2 * w.h
        shadow2.moveTo(x0, z0)
        shadow2.lineTo(x1, z1)
        shadow2.lineTo(x1 + wx, z1 + wz)
        shadow2.lineTo(x0 + wx, z0 + wz)
      }
    }
    if (!any) return
    ctx.setTransform(scale, 0, 0, scale, ox, oz)
    ctx.fillStyle = '#ff62ff'
    ctx.fill(shadow1)
    ctx.fillStyle = '#ffff72'
    ctx.fill(shadow2)
  }
  drawLotBatch(lots, progressive)
  const mask = new T.CanvasTexture(canvas)
  mask.flipY = false
  mask.anisotropy = 4
  mask.userData.keepCanvas = progressive
  releaseCanvasOnUpload(mask)
  let fullDone = !progressive
  let rodadurasDone = !progressive && !!rodaduras
  mask.finishFull = (allLots, rodadurasFn) => {
    let changed = false
    if (!fullDone) {
      fullDone = true
      ctx.globalCompositeOperation = 'darken'
      for (const [c, s, tx, tz, useA] of deferredStrips) {
        ctx.setTransform(c, s, -s, c, tx, tz)
        ctx.fillStyle = useA ? bandA : bandB
        ctx.fillRect(-0.79, -1, 1.58, 7)
      }
      deferredStrips.length = 0
      changed = true
    }
    if (!rodadurasDone && rodadurasFn) {
      rodadurasDone = true
      ctx.globalCompositeOperation = 'darken'
      ctx.setTransform(scale, 0, 0, scale, ox, oz)
      rodadurasFn(ctx)
      changed = true
    }
    if (allLots?.length) {
      ctx.globalCompositeOperation = 'darken'
      drawLotBatch(allLots, false)
      changed = true
    }
    if (fullDone && rodadurasDone) mask.userData.keepCanvas = false
    if (changed) mask.needsUpdate = true
  }
  const { plano, rumbos } = planoDePisos()
  const comunes = { streetMap: { value: mask }, granules: { value: grain }, plano: { value: plano }, rumbos: { value: rumbos } }
  preparar(ground, CALZADA, { ...comunes, muestra: { value: muestraCalzada() } }, 'calzada-1')
  // La acera trae su muestra en `map`: necesita las coordenadas de sus piezas.
  preparar(sidewalk, ACERA, comunes, 'acera-1')
  return mask
}

// El suelo se pinta por su sitio en el plano, sin coordenadas de textura.
function preparar(mat, pintura, uniformes, clave) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniformes)
    shader.vertexShader =
      'varying vec3 floorPoint;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nfloorPoint=(modelMatrix*vec4(position,1.)).xyz;',
      )
    shader.fragmentShader =
      (isPhone() ? '#define LIGERO\n' : '') +
      (uniformes.muestra ? 'uniform sampler2D muestra;\n' : '') +
      COMUN +
      shader.fragmentShader.replace('#include <map_fragment>', '').replace('#include <color_fragment>', pintura).replace('#include <opaque_fragment>', LUZ)
  }
  mat.customProgramCacheKey = () => (isPhone() ? 'ligero-' : '') + clave
}

const COMUN = `
        varying vec3 floorPoint;
        uniform sampler2D granules,streetMap,plano,rumbos;
        vec3 azar(vec2 p){
          vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
          q+=dot(q,q.yxz+33.33);
          return fract((q.xxy+q.yzz)*q.zyx);
        }
`

// Colores en luz lineal. Cada material se aclara u oscurece con su canal de la muestra.
const CALZADA = `
        #include <color_fragment>
        vec2 roadXY=floorPoint.xz,enPlano=(roadXY-vec2(${ORIGEN[0]}.,${ORIGEN[1]}.))/vec2(${TALLA[0]}.,${TALLA[1]}.);
        vec3 wear=texture2D(streetMap,enPlano).rgb;
        // Metros hacia dentro de cada material: hormigón, hexagonal, piedra y tierra.
        vec4 clase=(texture2D(plano,enPlano)-.5)*24.;
        vec4 fino=texture2D(muestra,roadXY*.25)*2.;
        // Nubes y vetas de una sola lectura, girada respecto a las calles.
        vec4 costra=texture2D(granules,mat2(.82,-.57,.57,.82)*roadXY*.083);
        float mineral=costra.a,vista=distance(cameraPosition,floorPoint);
        #ifdef LIGERO
          float sand=costra.b,grit=costra.r;
        #else
          float sand=texture2D(granules,roadXY*.013).b,grit=texture2D(granules,roadXY*.166+.31).r;
        #endif
        vec2 huella=fwidth(roadXY);
        float punto=max(huella.x,huella.y);
        // Asfalto lavado por el sol: gris con el árido a la vista, más pardo donde se asienta el polvo.
        float polvo=1.-smoothstep(.36,.66,wear.r);
        vec3 suelo=mix(vec3(.163,.161,.158),vec3(.189,.180,.167),mineral)*fino.r;
        suelo*=1.+.2*(sand-.5)+.12*(costra.b-.5)+.1*(grit-.5);
        suelo*=mix(vec3(1.),vec3(1.04,.93,.8),polvo*(.35+.65*grit));
        if(max(clase.r,max(clase.g,clase.b))>-.4){
          vec4 rumbo=texelFetch(rumbos,ivec2(enPlano*vec2(textureSize(rumbos,0))),0);
          float giro=rumbo.r*3.12934,s=sin(giro),c=cos(giro);
          // x atraviesa la calle e y va a lo largo.
          vec2 calleXY=vec2(dot(roadXY,vec2(c,s)),dot(roadXY,vec2(s,-c)));
          vec3 cemento=vec3(.335,.32,.292)*fino.g*(1.+.2*(sand-.5)+.12*(costra.b-.5));
          float borde=max(clase.g,clase.b);
          if(clase.r>borde&&clase.r>0.)suelo=cemento;
          else if(clase.g>0.){
            // Bloque hexagonal: dos retículas rectangulares desplazadas dan sus seis lados.
            vec2 size=vec2(1.,1.73205),grid=calleXY*3.208;
            vec2 ha=mod(grid,size)-.5*size,hb=mod(grid+.5*size,size)-.5*size,h=dot(ha,ha)<dot(hb,hb)?ha:hb,ah=abs(h);
            float face=max(ah.x,dot(ah,vec2(.5,.8660254))),aa=max(.004,3.208*punto);
            float gap=smoothstep(.474-aa,.487+aa,face)*min(1.,.03/aa+.12);
            vec3 pieza=azar(floor(2.*(grid-h)+.5));
            float cerca=1.-smoothstep(12.,45.,vista);
            suelo=vec3(.335,.315,.283)*(rumbo.g*1.5)*fino.g*(1.+.16*(sand-.5)+.12*(costra.b-.5));
            suelo*=1.+cerca*(.26*(pieza.x-.5)-.1*step(.93,pieza.y))-.62*gap;
            suelo=mix(suelo,vec3(.2,.165,.125),.55*gap*grit);
          }else if(clase.b>0.){
            // La piedra toma su propio canal girado con la calle: la misma muestra, otra lectura.
            vec2 px=dFdx(roadXY)*.25,py=dFdy(roadXY)*.25;
            mat2 g=mat2(c,s,s,-c);
            vec4 talla=textureGrad(muestra,calleXY*.25,px*g,py*g)*2.;
            float canto=mix(talla.a,talla.b,rumbo.b);
            suelo=mix(vec3(.225,.213,.2),vec3(.265,.232,.192),rumbo.b)*canto*(1.+.3*(sand-.5)+.25*(costra.b-.5));
            suelo=mix(suelo,vec3(.23,.185,.135)*fino.g,(1.-smoothstep(.35,.8,canto))*.6);
          }
          // Cordón de hormigón que confina el adoquín donde acaba.
          if(max(borde,clase.r)==borde)suelo=mix(suelo,cemento*.86,(1.-smoothstep(.11,.13+punto,abs(borde)))*min(1.,.2/punto));
        }
        // La tierra no acaba en línea: se mete en el piso vecino a manchas.
        if(clase.a>-3.){
          float tierra=smoothstep(-1.1,1.1,clase.a+3.4*(mineral-.5)+1.6*(grit-.5)+(fino.r-1.));
          suelo=mix(suelo,mix(vec3(.27,.215,.158),vec3(.37,.305,.232),clamp(costra.b+.4*(grit-.5),0.,1.))*mix(1.,fino.r,.7),tierra);
        }
        diffuseColor.rgb=suelo*(1.06*wear.r);
        float spec=pow(1.-max(.0,normalize(cameraPosition-floorPoint).y),5.);
        #define REFLEJO outgoingLight+=vec3(.009,.017,.027)*spec*(.5+sand)*wear.r;
`

// vMapUv viene en celdas y vColor.a dice el tipo de acera (pisos/tipos.js).
const ACERA = `
        vec2 roadXY=floorPoint.xz,enPlano=(roadXY-vec2(${ORIGEN[0]}.,${ORIGEN[1]}.))/vec2(${TALLA[0]}.,${TALLA[1]}.);
        vec3 wear=texture2D(streetMap,enPlano).rgb;
        vec4 costra=texture2D(granules,mat2(.82,-.57,.57,.82)*roadXY*.083);
        float tipo=floor(vColor.a*255.+.5);
        bool vaciado=tipo==1.||tipo==5.;
        float celdas=vaciado?4.:16.;
        vec2 losa=floor(vMapUv);
        vec3 suerte=azar(losa);
        #ifdef LIGERO
          float grit=costra.r,sand=costra.b;
          vec4 pinta=texture2D(map,vMapUv/celdas);
        #else
          float grit=texture2D(granules,roadXY*.166+.31).r,sand=texture2D(granules,roadXY*.013).b;
          // Cada pieza toma otra de las pintadas: el dibujo no vuelve a empezar.
          vec4 pinta=textureGrad(map,(floor(suerte.xy*celdas)+fract(vMapUv))/celdas,dFdx(vMapUv)/celdas,dFdy(vMapUv)/celdas);
        #endif
        float relieve=2.*(vaciado?pinta.g:tipo==2.?pinta.b:tipo==3.?pinta.a:pinta.r);
        vec3 suelo=vColor.rgb*relieve;
        if(vaciado){
          // Cada vecino vació su tramo: el tono cambia cada varios paños.
          suelo*=.9+.2*azar(vec2(floor(losa.x/7.),7.)).x+.05*(suerte.z-.5);
          if(tipo==5.)suelo=mix(suelo,vec3(.32,.075,.05)*relieve,step(fract(vMapUv.y),.19)*step(losa.y,.5)*(.55+.45*grit));
        }else{
          suelo*=.93+.13*suerte.z-.1*step(.965,suerte.y);
          if(tipo==4.&&mod(losa.x+losa.y,2.)>.5)suelo*=vec3(.42,.2,.17);
        }
        float mancha=costra.a+.35*(sand-.5);
        suelo*=1.+.14*(sand-.5)+.12*(costra.b-.5)+.1*(grit-.5)-.13*smoothstep(.62,.95,mancha);
        diffuseColor.rgb=suelo*wear.r;
        #define REFLEJO
`

const LUZ = `
        float lightReach=1.;
        #if NUM_DIR_LIGHTS > 0
          vec3 lightDir=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
          lightReach=lightDir.z>0.?wear.b:wear.g;
        #endif
        float outside=1.;
        #if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP)
          vec2 mapXY=abs(vDirectionalShadowCoord[0].xy/vDirectionalShadowCoord[0].w-.5);
          outside=smoothstep(.452,.503,max(mapXY.x,mapXY.y));
        #endif
        outgoingLight*=mix(1.,lightReach,outside);
        // Blue skylight dominates at the bottom of shaded streets. Keep
        // the uncovered sunlit patches warm and avoid tinting the sunset.
        #if NUM_DIR_LIGHTS > 0
          float shadow=1.-smoothstep(.08,.49,dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722))/
            max(.015,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))));
          float day=smoothstep(.1,.6,-lightDir.z);
          outgoingLight*=mix(vec3(1.),mix(vec3(1.393,1.343,1.295),vec3(.391,.484,.563),shadow),day);
        #endif
        REFLEJO
        #include <opaque_fragment>`
