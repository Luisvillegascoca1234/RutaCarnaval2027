import * as T from 'three'
import { isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { random } from './path'

// Reflections are ray-projected onto two parallel streetscapes. A separate
// garden face replaces the inward-facing facades beside 10 de Febrero. This
// provides parallax across the windows without any additional scene renders.
export function streetEnamel(material) {
  const scale = isPhone() ? 0.5 : 1
  const canvas = document.createElement('canvas')
  canvas.width = 2048 * scale
  canvas.height = 832 * scale
  const c = canvas.getContext('2d'),
    r = random(163)
  if (scale !== 1) c.scale(scale, scale)
  function rect(x, y, w, h, color) {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  function facade(x, y, w, h, shade, frames, store) {
    rect(x, y - h, w, h, shade)
    rect(x, y - h, w, 4, '#ebd5b8')
    rect(x, y - h + 4, w, 4, '#715849')
    const n = Math.max(2, Math.floor(w / 47))
    for (let j = 0; j < Math.floor(h / 65); j++) {
      const v = y - 66 * (j + 1)
      for (let i = 0; i < n; i++) {
        const u = x + (i * w) / n + 6,
          W = w / n - 12,
          H = j ? 47 : 64
        rect(u - 3, v - 3, W + 6, H + 5, '#e5c9a9')
        rect(u, v, W, H, frames)
        rect(u + 2, v + 3, W - 4, H - 6, r() < 0.32 ? '#40566a' : '#14171c')
        rect(u + W / 2 - 1, v, 2, H, frames)
        rect(u, v + 16, W, 2, frames)
        rect(u, v + 2, W, 4, '#120d0b70')
      }
      rect(x, v - 6, w, 4, '#694a34')
      rect(x, v - 7, w, 1, '#f4e3c8')
    }
    if (store) rect(x + 12, y - 69, w - 24, 12, store)
  }
  function cable(y) {
    c.strokeStyle = '#252323'
    c.lineWidth = 1.26
    for (let i = 0; i < 4; i++) {
      c.beginPath()
      c.moveTo(0, y - i * 2)
      for (let x = 0; x < 2048; x += 512)
        c.quadraticCurveTo(x + 216, y + 15 - i, x + 512, y - 2 * i)
      c.stroke()
    }
  }
  function backdrop(y) {
    const g = c.createLinearGradient(0, y - 384, 0, y)
    g.addColorStop(0, '#648bb2')
    g.addColorStop(0.72, '#d6e8f2')
    g.addColorStop(1, '#dfd8c9')
    c.fillStyle = g
    c.fillRect(0, y - 416, 2048, 416)
    for (let x = 0; x < 2048;) {
      const w = 155 + Math.floor(r() * 141)
      facade(
        x,
        y,
        w,
        144 + Math.floor(3 * r()) * 66,
        ['#d2b092', '#b36d50', '#c5bba9', '#f1dfc5', '#e7c7a8'][Math.floor(r() * 5)],
        r() < 0.43 ? '#704c42' : '#cec2b9',
        r() < 0.5 ? '#156080' : '#a33321',
      )
      x += w
    }
  }
  backdrop(416)
  // Pharmacy gallery, narrow open balcony and enclosed timber galleries of
  // Adolfo Mier, following the scene elevations. Horizontal scale 20 px/m.
  backdrop(832)
  const y = 832
  rect(20, y - 189, 972, 189, '#c19659')
  rect(24, y - 180, 967, 6, '#ffd9a6')
  for (const x of [26, 284, 692, 978]) rect(x, y - 188, 8, 188, '#f3d5b3')
  for (let i = 0; i < 10; i++) {
    const x = 49 + i * 94
    rect(x, y - 64, 37, 64, '#3d241c')
    rect(x + 3, y - 62, 31, 60, '#151e23')
    rect(x, y - 46, 37, 2, '#bfac90')
  }
  for (const [x, n, frame] of [
    [57, 9, '#d0b998'],
    [478, 8, '#562d1a'],
  ]) {
    rect(x - 6, y - 164, n * 23 + 12, 99, '#45281c')
    for (let k = 0; k < n; k++) {
      rect(x + 23 * k, y - 157, 23, 68, frame)
      rect(x + 23 * k + 2, y - 155, 19, 63, '#13202d')
      rect(x + 23 * k, y - 136, 21, 1, frame)
      rect(x + 23 * k + 10, y - 155, 1, 64, frame)
      rect(x + 23 * k + 4, y - 86, 15, 15, '#623b29')
    }
  }
  for (const x of [350, 775]) {
    rect(x, y - 150, 37, 63, '#573322')
    rect(x + 3, y - 146, 30, 49, '#172337')
    for (let k = 0; k < 11; k++) rect(x + k * 4 - 3, y - 116, 1, 25, '#241a16')
    rect(x - 4, y - 117, 45, 2, '#2a2019')
    rect(x - 5, y - 91, 49, 6, '#e0c29c')
  }
  rect(797, 721, 93, 28, '#291818')
  rect(836, 728, 45, 9, '#b22133')
  // Garden edge. Trees have a lit rim, dark clustered leaves and open trunks.
  for (let x = 1040; x < 2048; x += 84 + Math.round(100 * r())) {
    const h = 102 + r() * 127
    rect(x, 832 - h, 8, h, '#5a493d')
    for (let n = 0; n < 320; n++) {
      const a = 6.28 * r(),
        b = Math.sqrt(r()),
        dx = Math.sin(a) * b,
        dy = Math.cos(a) * b
      c.fillStyle =
        dy < -0.62 && r() > 0.37
          ? '#8b9549'
          : ['#404729', '#333322', '#23322c', '#1b2f1f', '#61663b'][Math.floor(r() * 5)]
      c.beginPath()
      c.arc(x + dx * 72, 832 - h + dy * 89, 4 + r() * 11, 0, 6.29)
      c.fill()
    }
  }
  for (const y of [416, 832]) {
    for (let x = 31; x < 2048; x += 512) {
      rect(x, y - 183, 5, 183, '#33363a')
      rect(x - 31, y - 179, 69, 3, '#262625')
    }
    cable(y - 164)
    const lower = c.createLinearGradient(0, y - 95, 0, y)
    lower.addColorStop(0, '#09060600')
    lower.addColorStop(1, '#0a0a0dbc')
    c.fillStyle = lower
    c.fillRect(0, y - 95, 2048, 95)
  }
  // Keep a separate scale of dust, drip marks and fine abrasion in the
  // unused alpha channel. Sample it in road coordinates, so it stays fixed
  // on each painted panel when the reflected view moves.
  c.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 5800; i++) {
    const x = r() * 2048,
      y = r() * 832
    const smear = i < 680
    c.fillStyle = smear ? 'rgba(0,0,0,.081)' : 'rgba(0,0,0,.258)'
    c.beginPath()
    c.ellipse(
      x,
      y,
      smear ? 5 + r() * 19 : 0.7 + r() * 1.8,
      smear ? 4 + r() * 8 : 0.5 + r() * 1.2,
      r() * 2,
      0,
      2 * Math.PI,
    )
    c.fill()
    if (i < 170) {
      c.fillStyle = 'rgba(0,0,0,.274)'
      c.fillRect(x, y, 0.93, 4 + r() * 21)
    }
    if (i < 67) {
      c.strokeStyle = 'rgba(0,0,0,.417)'
      c.lineWidth = 0.87
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo(x + 12, y + r() * 5, x + 34 + r() * 27, y + 8 * r() - 4)
      c.stroke()
    }
  }
  c.globalCompositeOperation = 'source-over'
  const map = new T.CanvasTexture(canvas)
  map.wrapS = T.RepeatWrapping
  map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 2
  releaseCanvasOnUpload(map)
  material.onBeforeCompile = (shader) => {
    shader.uniforms.streetStrip = { value: map }
    shader.vertexShader =
      'attribute float coat; attribute vec3 road; varying vec2 vEnamel; varying vec4 vRoad;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
       vEnamel=vec2(coat,position.y);
       vRoad=vec4(road.xy,cos(road.z),sin(road.z));`,
      )
    // The mirrored half of each shell can have the opposite winding.
    // Project shadow bias upwards on both halves without splitting the
    // smooth normals needed for highlights and environment reflections.
    shader.vertexShader = shader.vertexShader.replace(
      '#include <shadowmap_vertex>',
      T.ShaderChunk.shadowmap_vertex.replace(
        'vec4 shadowWorldPosition;',
        'if(shadowWorldNormal.y<-.42)shadowWorldNormal=-shadowWorldNormal; vec4 shadowWorldPosition;',
      ),
    )
    shader.fragmentShader =
      'uniform sampler2D streetStrip; varying vec2 vEnamel; varying vec4 vRoad;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
       float coatType=vEnamel.x;
       float height=vEnamel.y;
       if(coatType>.5){
          vec3 viewDir=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-viewDir,normal),viewMatrix);
          float fresnel=pow(1.-clamp(dot(normal,viewDir),0.,1.),4.);
          float crossStreet=dot(ray.xz,vec2(vRoad.z,-vRoad.w));
          float along=dot(ray.xz,vRoad.wz);
          float wall= vRoad.x<1495. ? 13. : vRoad.x>2106. && vRoad.x<2393. ? 7.65 : 5.33;
          float travel=clamp((wall-sign(crossStreet)*vRoad.y)/max(abs(crossStreet),.022),.001,59.);
          float atHeight=height+travel*ray.y;
          float metre=vRoad.x+travel*along;
          vec2 streetUV=vec2(metre/102.4, .5);
          if(vRoad.x>2106. && vRoad.x<2393.){
             if(crossStreet>0.){
                streetUV=vec2(.56+.39*fract(metre/47.),0.);
             }else if(metre>2246.8 && metre<2296.){
                streetUV=vec2((metre-2247.)/102.4,0.);
             }
          }
          streetUV.y+=clamp(atHeight*.02404,.004,.496);
          vec3 sky=mix(vec3(.76,.83,.88),vec3(.115,.296,.519),smoothstep(.22,1.,ray.y));
          vec3 env=texture2D(streetStrip,streetUV,coatType<1.5?1.52:.73).rgb;
          vec2 wearUV=vec2(dot(vRoad.xy,vec2(.156,.123)),height*.491+dot(vRoad.xy,vec2(-.024,.036)));
          float wear=1.-texture2D(streetStrip,wearUV*vec2(1.22,1.317)).a;
          float grime=1.-smoothstep(.34,.885,height);
          env=mix(env,vec3(dot(env,vec3(.31,.56,.13))),.12);
          vec3 asphalt=mix(vec3(.021,.019,.018),vec3(.137,.131,.125),smoothstep(-.96,-.06,ray.y));
          env=mix(env,sky,max(smoothstep(15.2,19.6,atHeight),smoothstep(31.,58.,travel)));
          env=mix(asphalt,env,smoothstep(-.65,.18,atHeight));
          // Film of glass is stronger on oblique rays. The interior shading
          // remains visible underneath the projected street, even in the shade.
          if(coatType<1.5){
             float metallic=1.-smoothstep(.09,.62,dot(diffuseColor.rgb,vec3(.333)));
             float gleam=.052+.60*fresnel+.037*metallic;
             outgoingLight=mix(outgoingLight,env,gleam);
             outgoingLight+=env*diffuseColor.rgb*(.114+.153*metallic);
             outgoingLight=mix(outgoingLight,vec3(.169,.16,.144),(.034+wear*.65)*grime+wear*.172);
          }else if(coatType<2.5){
             outgoingLight=mix(outgoingLight*.81,env*vec3(.83,.93,1.01),.108+.352*fresnel);
             outgoingLight+=vec3(.042,.041,.033)*wear;
          }else if(coatType<3.5){
             outgoingLight=mix(outgoingLight,env,.68);
          }else if(coatType<5.5){
             // Moulded prismatic reflectors. Keep the rubber surrounds dark
             // while the brighter lens catches a daylight brake filament.
             float reflector=smoothstep(.08,.65,diffuseColor.r);
             outgoingLight=mix(outgoingLight,env,.034+.19*fresnel);
             outgoingLight+=diffuseColor.rgb*(.072+.148*reflector);
             if(coatType>4.5){
               float clearLens=smoothstep(.239,.496,diffuseColor.g);
               outgoingLight+=vec3(.215,.011,.003)*reflector*(1.-clearLens);
               outgoingLight.gb*=.423+.577*clearLens;
             }
          }else if(coatType<6.5){
             float optic=smoothstep(.074,.637,diffuseColor.g);
             outgoingLight+=vec3(1.03,.974,.63)*(.321+optic);
          }else if(coatType<7.5){
             // A smoked convex cap on the wheel carrier. The rim picks up a
             // slice of blue sky, while the lower hemisphere mirrors asphalt.
             vec3 nickel=mix(vec3(.005,.006,.009),vec3(.235,.321,.381),smoothstep(.04,.46,ray.y));
             outgoingLight=.181*outgoingLight+nickel*.326+env*(.075+.27*fresnel);
          }else if(coatType<8.5){
             outgoingLight+=vec3(.592,.004,.001);
          }else{
             vec3 darkEnv=env*vec3(.54,.716,.795);
             outgoingLight=mix(outgoingLight*.598,darkEnv,.067+.296*fresnel);
             outgoingLight+=vec3(.013,.015,.012)*wear;
          }
       }
       outgoingLight*=mix(.45,1.,smoothstep(.04,.72,height));
       #include <opaque_fragment>`,
      )
  }
  return map
}
