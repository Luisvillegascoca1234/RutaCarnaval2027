import { applyGrade } from './grade'
import { antesDelCuadro } from './antesDelCuadro'
import { prepareSceneForUpload } from './gpuMemory'
import * as T from 'three'
import { streetReflection } from './glass'
import { createProgramas } from './programas'

// Depth from the very same frame drives the contact shadows. This includes
// animated pedestrians and the relief on the walls, without a second city pass.
const vertexShader = `
varying vec2 st;
void main(){
  st = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}`
const depth = `
uniform sampler2D zbuf;
uniform vec2 px, clipRange, frustum;
varying vec2 st;
float metres(vec2 uv){
  float z = textureLod(zbuf, uv, 0.).r;
  return clipRange.x / max(1. - z * clipRange.y, .000001);
}
vec3 viewPoint(vec2 uv){
  return vec3((uv * 2. - 1.) * frustum, -1.) * metres(uv);
}`
const ambient =
  depth +
  `
vec3 gradient(vec3 pos, vec2 uv, vec2 dir){
  vec3 a = viewPoint(uv + dir) - pos;
  vec3 b = pos - viewPoint(uv - dir);
  return abs(a.z) < abs(b.z) ? a : b;
}
void main(){
  vec2 uv = (floor(st / px) + .5) * px;
  vec3 pos = viewPoint(uv);
  float dist = -pos.z;
  if(dist > 90.){gl_FragColor = vec4(0.); return;}
  vec3 n = normalize(cross(gradient(pos,uv,vec2(px.x,0.)),gradient(pos,uv,vec2(0.,px.y))));
  float seed = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float a = seed * 6.283185;
  vec2 dir = vec2(cos(a),sin(a));
  float rad = min(1.15, .37 + dist * .058);
  float footprint = 2. * dist * frustum.y * px.y;
  float span = clamp(rad / footprint, 3., 76.);
  float shade = 0.;
  for(int i=0;i<16;i++){
    float t = (float(i)+seed) * .0625;
    vec2 d = floor(dir * (2. + span*t*t) + .5) * px;
    vec3 v = viewPoint(uv + d) - pos;
    float len = length(v);
    float rise = dot(n, v) - .17 * footprint;
    shade += max(0.,rise / max(.001,len) - .075) * (1.-smoothstep(.06,rad,len));
    dir = mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  gl_FragColor=vec4(min(.74,shade*.154)*(1.-smoothstep(46.,90.,dist)),0.,0.,1.);
}`
const composite =
  depth +
  `
uniform sampler2D photo, occlusion;
uniform vec2 stepAO;
uniform vec3 viewSun;
void main(){
  vec3 c = textureLod(photo,st,0.).rgb;
  #ifdef LENS
    // Field of incident light at two scales. Four staggered taps soften
    // only bright subpixel edges. Diffusion is wider for sunlit plaster.
    vec2 d=px*.434;
    vec3 closeUp=.25*(textureLod(photo,st+d,0.).rgb + textureLod(photo,st-d,0.).rgb+
                      textureLod(photo,st+vec2(d.x,-d.y),0.).rgb + textureLod(photo,st+vec2(-d.x,d.y),0.).rgb);
    vec3 broad=textureLod(photo,st,clamp(log2(1./px.y)-5.44,1.5,5.5)).rgb;
    vec3 soft=textureLod(photo,st,clamp(log2(1./px.y)-7.57,1.,3.5)).rgb;
    float local=max(abs(c.g-closeUp.g),abs(c.r-closeUp.r));
    c=mix(c,closeUp,.244+.49*smoothstep(.027,.25,local));
  #endif
  float z = metres(st);
  if(z < 90.){
    float ao = 0.;
    float weight = .15;
    // Keep the silhouette of wires, railings and figures after upsampling.
    for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
      vec2 d = vec2(float(i),float(j));
      vec2 here = (floor(st/stepAO)+.5+d)*stepAO;
      float gap = abs(metres(here)-z);
      float w = (1.-smoothstep(.008,.033,gap/z)) / (1.+dot(d,d)*.5);
      ao += textureLod(occlusion,here,0.).r*w;
      weight += w;
    }
    c *= 1. - (ao/weight) * vec3(1.,.977,.935);
  }
  // Dust in the high-altitude light, gentle rolloff at the edge of the lens.
  vec2 q = st - .5;
  float lightness = dot(c, vec3(.23,.66,.11));
  c = mix(vec3(lightness),c,.937);
  c *= 1.055 - .29*dot(q,q);
  c += vec3(.0043,.0048,.0052) * (1.-smoothstep(.03,.3,lightness));
  // Clear air at street level: a little light scatters in front of the
  // lens when facing the sun. Attenuate it behind close foreground walls.
  vec3 eyeRay=normalize(vec3(q*2.*frustum,-1.));
  float cosTheta=max(0.,dot(eyeRay,viewSun));
  float veil=(.025*pow(cosTheta,7.)+.066*pow(cosTheta,37.))
             *smoothstep(.05,.8,-viewSun.z)*smoothstep(2.,26.,z);
  c+=veil*vec3(.965,.869,.759);
  // Broad off-axis glare from the sun just over the rooftops. Use a
  // camera-space angle so it falls away as the viewer turns or looks down.
  float grazing=smoothstep(.16,.48,-viewSun.z)*smoothstep(.17,.55,viewSun.y);
  vec3 ghost=normalize(vec3(viewSun.x,viewSun.y*.392,viewSun.z-.1));
  float rim=pow(max(0.,dot(ghost,eyeRay)),11.);
  float scatter=pow(cosTheta,12.)*(1.-smoothstep(28.,100.,z));
  c+=grazing*(.041*rim*vec3(1.,.719,1.139)+scatter*vec3(.107,.089,.059));
  // Keep texture in the midtones, with a soft shoulder for sunlit stucco.
  c*=mix(.951,1.125,smoothstep(.037,.44,lightness));
  #ifdef LENS
    vec3 bleed=max(vec3(0.),.54*broad+.46*soft-.286);
    c+=bleed*vec3(.101,.094,.079);
    c+=.027*max(vec3(0.),soft-c);
  #endif
  c= min(c,vec3(.87))+max(c-.87,vec3(0.))*.6;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`

// `sinParar`: compila los programas en segundo plano y dibuja cada malla cuando tiene el suyo.
export function createOptics(renderer, { sinParar = false } = {}) {
  const reflection = streetReflection(renderer)
  const size = new T.Vector2()
  const coarse = matchMedia('(pointer:coarse)').matches
  const depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const target = new T.WebGLRenderTarget(1, 1, {
    colorSpace: T.SRGBColorSpace,
    depthTexture,
    generateMipmaps: !coarse,
    minFilter: coarse ? T.LinearFilter : T.LinearMipmapLinearFilter,
    samples: Math.min(coarse ? 2 : 4, renderer.capabilities.maxSamples),
  })
  const half = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    format: T.RedFormat,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  })
  const uniforms = {
    photo: { value: target.texture },
    occlusion: { value: half.texture },
    zbuf: { value: depthTexture },
    clipRange: { value: new T.Vector2() },
    px: { value: new T.Vector2() },
    stepAO: { value: new T.Vector2() },
    frustum: { value: new T.Vector2() },
    viewSun: { value: new T.Vector3() },
  }
  const occludeUniforms = {
    zbuf: uniforms.zbuf,
    clipRange: uniforms.clipRange,
    px: uniforms.px,
    frustum: uniforms.frustum,
  }
  const occlude = new T.ShaderMaterial({
    uniforms: occludeUniforms,
    vertexShader,
    fragmentShader: ambient,
    depthTest: false,
    depthWrite: false,
  })
  const compose = new T.ShaderMaterial({
    uniforms,
    defines: coarse ? {} : { LENS: 1 },
    vertexShader,
    fragmentShader: composite,
    depthTest: false,
    depthWrite: false,
  })
  const eye = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const tri = new T.BufferGeometry()
  tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  tri.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2))
  const screen = new T.Mesh(tri, occlude)
  screen.frustumCulled = false
  const divisor = coarse ? 3 : 2
  const programas = sinParar && createProgramas(renderer)
  if (programas) {
    renderer.setRenderTarget(half)
    renderer.compile(screen, eye)
    renderer.setRenderTarget(null)
    screen.material = compose
    renderer.compile(screen, eye)
  }
  return {
    // Con `salto` se conserva la imagen anterior hasta tener los programas del sitio nuevo.
    // Devuelve los triángulos dibujados, o 0 si no se ha dibujado.
    render(scene, camera, salto) {
      renderer.getDrawingBufferSize(size)
      const w = size.x,
        h = size.y
      if (w !== target.width || h !== target.height) {
        target.setSize(w, h)
        half.setSize(Math.ceil(w / divisor), Math.ceil(h / divisor))
        uniforms.px.value.set(1 / w, 1 / h)
        uniforms.stepAO.value.set(1 / half.width, 1 / half.height)
      }
      uniforms.clipRange.value.set(camera.near, 1 - camera.near / camera.far)
      const e = camera.projectionMatrix.elements
      uniforms.frustum.value.set(1 / e[0], 1 / e[5])
      if (scene.userData.sunDirection)
        uniforms.viewSun.value
          .copy(scene.userData.sunDirection)
          .transformDirection(camera.matrixWorldInverse)
      for (const tarea of antesDelCuadro) tarea(scene, camera)
      applyGrade(scene, camera)
      prepareSceneForUpload(scene)
      if (programas) {
        renderer.setRenderTarget(target)
        if (programas.preparar(scene, camera, salto)) return 0
      }
      reflection.update(scene, camera)
      renderer.setRenderTarget(target)
      renderer.render(scene, camera)
      const triangles = renderer.info.render.triangles
      renderer.setRenderTarget(half)
      screen.material = occlude
      renderer.render(screen, eye)
      renderer.setRenderTarget(null)
      screen.material = compose
      renderer.render(screen, eye)
      return triangles
    },
    dispose() {
      reflection.dispose()
      target.dispose()
      half.dispose()
      screen.geometry.dispose()
      occlude.dispose()
      compose.dispose()
    },
  }
}
