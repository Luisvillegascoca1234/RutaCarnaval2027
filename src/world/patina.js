import * as T from 'three'
import { random } from './path'

// The entire street shares one tileable field, sampled in world metres. Separate
// bands let the render, streaks and grit continue across architectural joints.
export function surfaceFinish() {
  const r = random(762),
    size = 512
  const bytes = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const n = (y * size + x) * 4
      bytes[n] = r() * 256
      bytes[n + 1] = r() * 256
      bytes[n + 2] = r() * 256
      bytes[n + 3] = 255
    }
  const texture = new T.DataTexture(bytes, size, size)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  function finish(mat) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.grainMap = { value: texture }
      shader.vertexShader =
        'varying vec3 masonryXYZ;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nmasonryXYZ=position;',
        )
      shader.fragmentShader =
        'uniform sampler2D grainMap;\nvarying vec3 masonryXYZ;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
      #include <color_fragment>
      vec3 w=masonryXYZ;
      vec2 wall=vec2(w.x+w.z,w.y+.01);
      float grime=texture2D(grainMap,wall*vec2(.042,.00175)).g;
      vec3 pits=texture2D(grainMap,wall*.167).rgb;
      float pocks=texture2D(grainMap,wall*.028+vec2(17.5)).r;
      float large=texture2D(grainMap,wall*.0038).b;
      float dust=texture2D(grainMap,wall*.41).r;
      float base=1.-smoothstep(.1,1.8,w.y);
      vec3 paint=diffuseColor.rgb;
      float rain=texture2D(grainMap,wall*vec2(.019,.00087)+pocks*.00016).b;
      float crust=texture2D(grainMap,wall*.0077+vec2(.113,.415)).r;
      float weather=.33*large+.23*pocks+.16*grime+.185*pits.g+.095*rain;
      float weathering=smoothstep(.639-.093*base,.778,weather);
      float vertical=1.-smoothstep(.1,.8,abs(normalize(cross(dFdx(w),dFdy(w))).y));
      float grit=(dust-.5)*.19+(pits.r-.5)*.14+(pocks-.5)*.121+(large-.5)*.104;
      vec3 plaster=paint*(1.+grit+.167*(grime-.5)-.23*base);
      float drip=smoothstep(.55,.845,.27*large+.39*rain+.28*grime+.06*crust);
      plaster*=1.-drip*.265+(.117+.094*base)*(crust-.5);
      float salt=smoothstep(.56,.76,.36*crust+.22*pocks+.26*large+.16*dust);
      plaster=mix(plaster,vec3(.39,.359,.305)*(pits.g+.51),salt*.41*base);
      float wood=smoothstep(.009,.039,paint.r-paint.g)*(1.-smoothstep(.14,.22,paint.r));
      float grain=texture2D(grainMap,wall*vec2(.23,.002)+.001*pocks).g;
      plaster*=1.+wood*(grain-.5)*.61;
      plaster=mix(plaster,vec3(.38,.314,.272)*(.46+pits.g),weathering*.5*smoothstep(.08,.36,max(paint.r,paint.b)));
      diffuseColor.rgb=mix(paint,plaster,vertical*.91);
      diffuseColor.rgb*=1.-.34*exp(-max(.0,w.y-.11)*5.);
      `,
        )
    }
    mat.customProgramCacheKey = () => 'revoque-metros-v1'
    return mat
  }
  return { finish, texture, dispose: () => texture.dispose() }
}
