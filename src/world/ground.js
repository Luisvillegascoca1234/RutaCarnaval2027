import * as T from 'three'
import { sample, profileAt, meters, random } from './path'

// A map in world metres ties the asphalt wear and the long-range shadows to
// this route. Red stores diffuse light, green and blue the two sun directions.
export function streetSurface(lots, ground, sidewalk, grain) {
  const coarse = matchMedia('(pointer:coarse)').matches
  const scale = coarse ? 1 : 2
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 2048 * scale
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.scale(scale, scale)
  ctx.translate(1750, 256)
  ctx.fillStyle = '#edffff'
  ctx.fillRect(-1750, -256, 2048, 2048)
  ctx.globalCompositeOperation = 'darken'
  const r = random(31867)
  for (let m = 0; m < meters; m += 5) {
    const { x, z, yaw } = sample(m)
    const { left, right } = profileAt(m)
    ctx.save()
    ctx.translate(x, z)
    ctx.rotate(-yaw)
    const lane =
      m < 170 ? [0.17] : m < 1487 ? [4.5, -4.45] : m < 1600 ? [-2.3] : m < 2842 ? [0] : []
    for (const d of lane) {
      for (const k of [-1, 1]) {
        const strip = d + k * 0.79 + (r() - 0.5) * 0.16
        const band = ctx.createLinearGradient(strip - 0.79, 0, strip + 0.79, 0)
        band.addColorStop(0, '#ffffff')
        band.addColorStop(0.46, r() > 0.5 ? '#cbffff' : '#d4ffff')
        band.addColorStop(1, '#ffffff')
        ctx.fillStyle = band
        ctx.fillRect(strip - 0.79, -1, 1.58, 7)
      }
    }
    if (m < 2842 && r() < 0.085) {
      const width = 1.2 + 2.6 * r()
      ctx.fillStyle = r() > 0.3 ? '#c8ffff' : '#b4ffff'
      ctx.fillRect(-right + 1.4 + (right + left - width - 2.8) * r(), -1, width, 1 + 6 * r())
    }
    ctx.restore()
  }
  for (const w of lots) {
    if (w.dist > 48) continue
    ctx.save()
    ctx.translate(w.x, w.z)
    ctx.rotate(Math.atan2(w.v, w.u))
    const width = w.width
    const radius = Math.min(5, w.h * 0.39)
    // Softer, wider occlusion at the base of deep blocks.
    const light = ctx.createLinearGradient(0, 0, 0, -radius)
    for (const [t, col] of [
      [0, '#79ffff'],
      [0.17, '#acffff'],
      [0.55, '#d8ffff'],
      [1, '#ffffff'],
    ])
      light.addColorStop(t, col)
    ctx.fillStyle = light
    ctx.fillRect(-width * 0.5, -radius, width, radius + 0.15)
    for (const [a, b, col] of [
      w.m < 175 ? [-0.46, 0.85, '#ff62ff'] : [-0.24, 0.796, '#ff62ff'],
      [0.72 / 0.37, -0.63 / 0.37, '#ffff72'],
    ]) {
      const dx = (a * w.u + b * w.v) * w.h
      const dz = (-a * w.v + b * w.u) * w.h
      if (dz > 0) continue
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.moveTo(-width / 2, 0)
      ctx.lineTo(width / 2, 0)
      ctx.lineTo(width / 2 + dx, dz)
      ctx.lineTo(-width / 2 + dx, dz)
      ctx.closePath()
      ctx.fill()
    }
    ctx.restore()
  }
  const mask = new T.CanvasTexture(canvas)
  mask.flipY = false
  mask.anisotropy = 4
  for (const mat of [ground, sidewalk]) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.streetMap = { value: mask }
      shader.uniforms.granules = { value: grain }
      shader.vertexShader =
        'varying vec3 floorPoint;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nfloorPoint=(modelMatrix*vec4(position,1.)).xyz;',
        )
      shader.fragmentShader =
        (mat === ground ? '#define ROAD\n' : '') +
        `
        varying vec3 floorPoint;
        uniform sampler2D granules;
        uniform sampler2D streetMap;\n` +
        shader.fragmentShader
          .replace(
            '#include <color_fragment>',
            `
        #include <color_fragment>
        vec2 roadXY=floorPoint.xz;
        vec3 wear=texture2D(streetMap,(roadXY+vec2(1750.,256.))/2048.).rgb;
        float mineral=texture2D(granules,roadXY*.002).g;
        float sand=texture2D(granules,roadXY*.013).r;
        float grit=texture2D(granules,roadXY*.166).b;
        float powder=.086*(mineral-.5)+.07*(sand-.5)+.116*(grit-.5);
        #ifdef ROAD
          vec3 tint=mix(vec3(.93,.952,.991),vec3(1.06,1.03,1.),mineral);
          vec3 chips=texture2D(map,vMapUv.yx*2.75).rgb;
          diffuseColor.rgb=mix(diffuseColor.rgb,chips,.23)*tint;
          // Deposits gather in cracked repairs and at the foot of kerbs.
          vec2 mottled=texture2D(granules,roadXY*.00092+vec2(.64)).rg;
          float crust=texture2D(granules,roadXY*.006+.0005*mottled).g;
          float soiling=smoothstep(.56,.8,.44*mottled.x+.37*crust+.19*sand+.08*(grit-.5));
          float gutter=1.-smoothstep(.48,.85,wear.r);
          float tarLine=abs(.41*mottled.y+.53*mineral+.06*sand-.441);
          float tar=1.-smoothstep(.002,.013+fwidth(tarLine),tarLine);
          tar*=smoothstep(.42,.65,crust)*(1.-smoothstep(8.,28.,distance(cameraPosition.xz,roadXY)));
          diffuseColor.rgb*=1.06*wear.r+powder-.117*soiling-.098*tar;
          diffuseColor.rgb*=mix(vec3(1.),vec3(.73,.675,.577),gutter*(.56+.44*grit));
          // Tar gives way to pale dust on the western railway shoulder.
          float start=1.-smoothstep(148.,185.,roadXY.y);
          float seam=dot(roadXY,vec2(.966,.258)) + 3.55 + .65*(mineral-.5)+.27*(grit-.5);
          float asphalt=smoothstep(-.8,.9,seam);
          diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.09,1.046,1.),vec3(.674,.758,.802),asphalt),start);
          diffuseColor.rgb*=1.-start*.155*exp(-abs(seam)*13.);
          // Wheel paths on the two carriageways and dust collected along the rail bed.
          float av=(1.-start)*smoothstep(-526.,-457.,roadXY.x)*(1.-smoothstep(1395.,1430.,roadXY.y));
          float binder=clamp(.79+.52*(crust-.5)+.18*(sand-.5),.36,1.);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.555,.638,.702),av*binder);
          float spec=pow(1.-max(.0,normalize(cameraPosition-floorPoint).y),5.);
        #else
          diffuseColor.rgb*=wear.r+powder;
        #endif
        `,
          )
          .replace(
            '#include <opaque_fragment>',
            `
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
        #ifdef ROAD
          outgoingLight+=vec3(.009,.017,.027)*spec*(.5+sand)*wear.r;
        #endif
        #include <opaque_fragment>`,
          )
    }
    mat.customProgramCacheKey = () => (mat === ground ? 'street-surface' : 'street-side')
  }
  return mask
}
