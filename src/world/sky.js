import * as T from 'three'
import { altiplano } from './altiplano'
const vertexShader = `
varying vec3 ray;
void main(){
  ray=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`
const fragmentShader = `
varying vec3 ray;
uniform vec3 sun;
uniform vec3 horizon;
uniform vec3 top;
uniform vec3 whiteLight;
uniform float time;
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 q=floor(p);
  vec2 f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(q),hash(q+vec2(1.,0.)),f.x),mix(hash(q+vec2(0.,1.)),hash(q+vec2(1.)),f.x),f.y);
}
void main(){
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec3 col=mix(horizon,top,1.-exp(-3.05*y));
  float s=clamp(dot(d,sun),0.,1.);
  col+=whiteLight*(.24*pow(s,9.)+.56*pow(s,65.)+.48*pow(s,490.)+1.6*smoothstep(.9997,.99982,s));
  vec2 p=d.xz/(y+.065)*1.25+vec2(time*.004,4.);
  float f=0.; float t=.52;
  for(int i=0;i<6;i++){
    f+=t*noise(p);
    p=mat2(1.6,1.2,-1.2,1.6)*p;
    t*=.5;
  }
  float clouds=smoothstep(.659,.862,f+.024*noise(p*1.9))*smoothstep(.05,.34,y)*.58;
  col=mix(col,mix(horizon*.9,whiteLight*1.08,smoothstep(.46,.73,f)),clouds);
  // A lower bank of cumulus over the eastern plain. Use angular coordinates
  // near the horizon to keep the vertical contours from stretching out.
  if(d.x>.12 && y<.72 && y>.002){
    vec2 a = vec2(d.z, y)*vec2(4.6,5.9)+vec2(2.47+time*.0024,1.82);
    float band=noise(a)*.57+noise(a*2.45)*.26+noise(a*5.12)*.12+noise(a*12.8)*.05;
    float edge=band-y*.47+.115*f;
    float east=smoothstep(.12,.75,d.x)*smoothstep(.002,.06,y)*(1.-smoothstep(.53,.72,y));
    vec3 base=mix(horizon*.81,whiteLight*1.09,smoothstep(.068,.28,y+.37*(f-band)));
    col=mix(col,col*vec3(.69,.756,.892),east*smoothstep(.04,.27,y));
    col=mix(col,base,east*smoothstep(.48,.586,edge+noise(a*34.)*.031));
  }
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}
`
export function createSky(scene, renderer) {
  const sun = new T.DirectionalLight(0xfff4dc, 2.4)
  const low = matchMedia('(pointer:coarse)').matches
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(low ? 1024 : 2048)
  Object.assign(sun.shadow.camera, {
    left: -36,
    right: 36,
    bottom: -36,
    top: 36,
    near: 2,
    far: 166,
  })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.00019
  sun.shadow.normalBias = 0.035
  const hemi = new T.HemisphereLight(0xddecff, 0xffddc3, 1.74)
  const uniform = {
    sun: { value: new T.Vector3() },
    horizon: { value: new T.Color() },
    top: { value: new T.Color() },
    whiteLight: { value: new T.Color() },
    time: { value: 0 },
  }
  const dome = new T.Mesh(
    new T.SphereGeometry(4750, 32, 16),
    new T.ShaderMaterial({
      uniforms: uniform,
      vertexShader,
      fragmentShader,
      side: T.BackSide,
      depthWrite: false,
    }),
  )
  dome.renderOrder = -20
  scene.add(dome, hemi, sun, sun.target)
  scene.fog = new T.Fog(0xe7dace, 55, 225)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const range = altiplano()
  scene.add(range)
  let evening = false
  const blue = new T.Color(0x234e86)
  const clear = new T.Color(0x99bbd4)
  function setLight(late) {
    evening = late
    uniform.sun.value.set(...(late ? [-0.72, 0.37, 0.63] : [0.24, 1, -0.796])).normalize()
    scene.userData.sunDirection = uniform.sun.value
    uniform.horizon.value.set(late ? 0xffb58a : 0xbad1de)
    uniform.top.value.set(late ? 0x665296 : 0x6790a2)
    uniform.whiteLight.value.set(late ? 0xffd49a : 0xfffdf7)
    scene.fog.color.set(late ? 0xefac90 : 0xb9b7b7)
    sun.color.set(late ? 0xffb071 : 0xfff4e4)
    sun.intensity = late ? 2.65 : 4.45
    hemi.color.set(late ? 0xe2d5ff : 0xd3e4ff)
    hemi.groundColor.set(late ? 0xe8b59b : 0xf1dcc9)
    hemi.intensity = late ? 1.22 : 1.59
    range.children.forEach((m) => m.material.color.set(late ? 0xcf7980 : 0xffffff))
  }
  setLight(false)
  return {
    setLight,
    update(t, x, z) {
      if (!evening) {
        const f = 1 - T.MathUtils.smoothstep(z, 175, 395)
        const west = 1 - T.MathUtils.smoothstep(Math.hypot(x + 1341, z - 1141), 59, 188)
        uniform.sun.value
          .set(0.203 + 0.257 * f + 0.226 * west, 1, -0.874 + 0.024 * f + 0.417 * west)
          .normalize()
        hemi.intensity = 1.59 + 0.31 * west
        uniform.top.value.set(0x6790a2).lerp(blue, f + 0.7 * west)
        uniform.horizon.value.set(0xbad1de).lerp(clear, f + 0.64 * west)
        scene.fog.color.set(0xb9b7b7).lerp(clear, f * 0.63)
      }
      uniform.time.value = t
      range.position.set(0.92 * x, 0, 0.92 * z)
      dome.position.set(x, 0, z)
      const target = sun.target.position
      if (Math.abs(target.x - x) > 6 || Math.abs(target.z - z) > 6 || sun.position.lengthSq() < 2)
        target.set(x, 0, z)
      sun.position.copy(target).addScaledVector(uniform.sun.value, 85)
    },
    dispose() {
      sun.shadow.dispose()
    },
  }
}
