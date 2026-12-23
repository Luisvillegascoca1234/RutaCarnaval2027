import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { sample, profileAt, meters, random } from './path'
import { hexagonalNoreste } from './noreste/suelos'
import { hexagonalEste } from './este/suelos'
import { hexagonalSureste } from './sureste/suelos'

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
  const deferredPatches = progressive ? [] : null
  for (let m = 0; m < meters; m += 5) {
    const { x, z, yaw } = sample(m)
    const { left, right } = profileAt(m)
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
    if (m < 2842 && r() < 0.085) {
      const width = 1.2 + 2.6 * r()
      const light = r() > 0.3
      const rx = -right + 1.4 + (right + left - width - 2.8) * r()
      const rh = 1 + 6 * r()
      if (near) {
        ctx.setTransform(c, s, -s, c, ex, ez)
        ctx.fillStyle = light ? '#c8ffff' : '#b4ffff'
        ctx.fillRect(rx, -1, width, rh)
      } else {
        deferredPatches.push([c, s, ex, ez, light, rx, width, rh])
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
      for (const [c, s, tx, tz, light, rx, width, rh] of deferredPatches) {
        ctx.setTransform(c, s, -s, c, tx, tz)
        ctx.fillStyle = light ? '#c8ffff' : '#b4ffff'
        ctx.fillRect(rx, -1, width, rh)
      }
      deferredPatches.length = 0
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
        (isPhone() ? '#define LIGERO\n' : '') +
        `
        varying vec3 floorPoint;
        uniform sampler2D granules;
        uniform sampler2D streetMap;
        // Tramo de calle: desde su inicio, dirección y largo, a menos de h metros del eje.
        bool bloque(vec2 p,vec3 s,float h){
          float t=dot(p,s.xy);
          return abs(p.x*s.y-p.y*s.x)<h && t> -.4 && t<s.z+.4;
        }
        // La muestra de patina.js: rojo, árido; azul, nubes; alfa, contornos quebrados.
        float velo(vec2 p){
          vec2 i=floor(p),f=fract(p);
          f=f*f*(3.-2.*f);
          return textureLod(granules,(i+f+.5)/512.,0.).r;
        }
        vec3 azar(vec2 p){
          vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
          q+=dot(q,q.yxz+33.33);
          return fract((q.xxy+q.yzz)*q.zyx);
        }\n` +
        shader.fragmentShader
          .replace(
            '#include <map_fragment>',
            mat === ground
              ? `
        // Dos lecturas giradas del mismo asfalto, a manchas de unos metros: las
        // grietas no vuelven a caer en el mismo sitio cada doce metros.
        float parda=velo(floorPoint.xz*.19);
        vec4 capaA=texture2D(map,vMapUv),capaB=texture2D(map,vec2(-vMapUv.y,vMapUv.x)*.83+.37);
        float relevo=smoothstep(.4,.6,parda+.35*(capaA.g-capaB.g));
        diffuseColor*=mix(capaA,capaB,relevo);`
              : `
        // Cada losa toma otra de las 256 pintadas, con su propio tono de cocción.
        vec2 enLosa=vMapUv*16.,losa=floor(enLosa);
        #ifdef LIGERO
          float tono=fract(43.7*fract(dot(losa,vec2(.7549,.5698))));
          diffuseColor*=texture2D(map,vMapUv)*(.92+.14*tono);
        #else
          vec3 suerte=azar(losa);
          diffuseColor*=textureGrad(map,(floor(suerte.xy*16.)+fract(enLosa))/16.,dFdx(vMapUv),dFdy(vMapUv));
          diffuseColor.rgb*=.93+.13*suerte.z-.12*step(.965,suerte.y)+.07*step(.96,suerte.x);
        #endif`,
          )
          .replace(
            '#include <color_fragment>',
            `
        #include <color_fragment>
        vec2 roadXY=floorPoint.xz;
        vec3 wear=texture2D(streetMap,(roadXY+vec2(1750.,256.))/vec2(2048.,2304.)).rgb;
        // Nubes y vetas de una sola lectura, girada respecto a las calles.
        vec4 costra=texture2D(granules,mat2(.82,-.57,.57,.82)*roadXY*.083);
        float mineral=costra.a;
        #if defined(LIGERO) || !defined(ROAD)
          float sand=costra.b;
        #else
          float sand=texture2D(granules,roadXY*.013).r;
        #endif
        #ifdef LIGERO
          float grit=costra.r;
        #else
          float grit=texture2D(granules,roadXY*.166+.31).r;
        #endif
        float powder=.086*(mineral-.5)+.07*(sand-.5)+.116*(grit-.5);
        #ifdef ROAD
          vec3 tint=mix(vec3(.93,.952,.991),vec3(1.06,1.03,1.),mineral);
          diffuseColor.rgb*=tint;
          // Deposits gather in cracked repairs and at the foot of kerbs.
          #ifdef LIGERO
            vec2 mottled=vec2(parda);
          #else
            vec2 mottled=vec2(velo(roadXY*.47+64.),parda);
          #endif
          float crust=.5+.62*(costra.b-.5);
          float soiling=smoothstep(.56,.8,.44*mottled.x+.37*crust+.19*sand+.08*(grit-.5));
          float gutter=1.-smoothstep(.48,.85,wear.r);
          float tar=0.,vista=distance(cameraPosition.xz,roadXY);
          #ifndef LIGERO
          if(vista<30.){
            // Grietas selladas con brea, a tramos.
            vec2 veta=mat2(.963,-.27,.27,.963)*roadXY*.059;
            float tarLine=abs(textureLod(granules,veta,log2(1.+vista*.12)).a-.5);
            tar=1.-smoothstep(.003,.012+.0012*vista,tarLine);
            tar*=smoothstep(.52,.68,mottled.x)*smoothstep(.3,.6,mineral)*(1.-smoothstep(10.,30.,vista));
          }
          // Bacheos cortados a sierra, paralelos a la calle.
          vec2 calleXY=vec2(dot(roadXY,vec2(.963,.27)),dot(roadXY,vec2(-.27,.963))),bache=floor(calleXY/vec2(5.3,8.1));
          vec3 corte=azar(bache+17.);
          if(corte.x>.8){
            vec2 lejosBorde=abs(calleXY-(bache+.35+.3*corte.xy)*vec2(5.3,8.1))-vec2(.4,.5)-vec2(1.,1.9)*corte.yz;
            float dentro=max(lejosBorde.x,lejosBorde.y)+.05*(sand-.5),filo=.02+.003*vista;
            diffuseColor.rgb*=1.+(1.-smoothstep(-.02,filo,dentro))*(corte.z>.5?.075:-.11)-.16*(1.-smoothstep(.012,.012+filo,abs(dentro)));
          }
          #endif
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
          // Calzada de la Av. 6 de Agosto (Villarroel a Bolívar): asfalto oscuro y gastado.
          // Incluye la calzada oeste junto a la Plazuela Jach'a Flores (z 185…308).
          float seisX=mix(-54.5-(roadXY.y-197.1)*.273,-81.3-(roadXY.y-280.6)*.2569,smoothstep(265.,310.,roadXY.y));
          float seisD=abs(roadXY.x-seisX)*.966;
          float oesteX=mix(-85.5-(roadXY.y-191.)*.04,-90.8-(roadXY.y-285.)*.22,smoothstep(272.,296.,roadXY.y));
          float oesteD=abs(roadXY.x-oesteX);
          float oeste=smoothstep(182.,194.,roadXY.y)*(1.-smoothstep(296.,312.,roadXY.y))*(1.-smoothstep(4.3,6.0,oesteD));
          float seisBase=smoothstep(182.,205.,roadXY.y)*(1.-smoothstep(1436.,1458.,roadXY.y))*(1.-smoothstep(10.5,14.5,seisD));
          float seis=max(seisBase,oeste);
          float dCarril=oeste>seisBase?oesteD:seisD;
          float carril=exp(-pow((dCarril-3.6)/1.6,2.))+exp(-pow((dCarril-6.7)/1.5,2.));
          float cuneta=smoothstep(7.8,10.2,dCarril);
          float parche=smoothstep(.45,.75,crust)*.14-.06*smoothstep(.58,.84,mottled.x);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.47,.43)*(1.04-.13*carril-.11*cuneta+parche-.10*tar),seis);
          // Las calles del centro tienen una mezcla más oscura que la
          // tierra apisonada de la vía férrea. Transición antes de la plaza.
          float centro=smoothstep(-658.,-592.,roadXY.x+.197*roadXY.y)
            *(1.-smoothstep(-179.,-120.,roadXY.x+.249*roadXY.y));
          diffuseColor.rgb*=mix(vec3(1.),vec3(.505,.528,.586)*(.892+.168*crust),centro*(1.-.474*av));

          // Los adoquines hexagonales se ven al norte de Villarroel.
          // Dos retículas rectangulares desplazadas definen sus seis lados.
          vec2 street=vec2(roadXY.x+.23965*roadXY.y+233.75,roadXY.y-.23965*roadXY.x)*.97247;
          float lira=roadXY.y+122.21-.02126*clamp(roadXY.x+363.55,-93.62,0.)-.00516*min(roadXY.x+457.17,0.);
          float ortuno=roadXY.x+227.6+(roadXY.y+218.4)*.2081;
          float oblitas=roadXY.y-27.59-(roadXY.x+190.21)*(roadXY.x< -190.21?.016:.0555);
          if(roadXY.x< -385.)oblitas=roadXY.y-19.93-(roadXY.x+478.17)*(roadXY.x< -478.17?.0261:.0133);
          float prolongacion=roadXY.x+165.81+.2766*(roadXY.y+60.64);
          float parque=roadXY.y-159.56-(roadXY.x+154.93)*.1464;
          float potosi=roadXY.x+(roadXY.y<24.47?383.9:384.55)+(roadXY.y-24.47)*(roadXY.y<24.47?.1216:.10602);
          if(roadXY.y< -119.)potosi=roadXY.x+365.7+(roadXY.y+122.2)*.1436;
          float alamedaPotosi=roadXY.x+331.09+(roadXY.y+273.)*(roadXY.y< -273.?.302:.2388);
          float sotomayor=roadXY.y+326.2-(roadXY.x+319.3)*(roadXY.x< -319.3?.151:.12646);
          float barrientos=roadXY.y+269.9-(roadXY.x+327.3)*.1116;
          float soria=roadXY.x+950.5+.346*(roadXY.y-1474.);
          float taxis=(roadXY.x+603.66)*.966956+(roadXY.y-1692.06)*.254943;
          float aldana=(roadXY.y-1692.06)*.966956-(roadXY.x+603.66)*.254943;
          float caroAlta=roadXY.y-640.-.3424*(roadXY.x+1295.);
          float cuestaWashington=roadXY.y-663.-(roadXY.x+1022.)*(roadXY.x< -1022.?.59:.256);
          float cuestaSoria=roadXY.x+982.3+.3526*(roadXY.y-1571.);
          bool surBloque=${hexagonalSureste()};
          // Triángulo raso de adoquín gris entre la punta sur de Jach'a Flores y la vía férrea.
          bool jachaAdoquin=roadXY.y>274.5 && roadXY.y<298.
            && roadXY.x> -85.1-(roadXY.y-275.5)*.105
            && roadXY.x< -80.7-(roadXY.y-275.5)*.305;
          // La 6 de Octubre cruza Lira y Oblitas con su asfalto.
          bool seisAsfalto=abs(roadXY.x+457.2+.1454*(roadXY.y+124.2))<5.9;
          if((taxis>0. && taxis<24.03 && aldana>-.24 && aldana<59.+.097*taxis)
            || (abs(caroAlta)<4.23 && roadXY.x> -1458. && roadXY.x< -1299.)
            || (abs(cuestaWashington)<4.5 && roadXY.x> -1068. && roadXY.x< -987.)
            || (abs(cuestaSoria)<3.6 && roadXY.y>1571. && roadXY.y<1596.)
            || (abs(soria)<3.334 && roadXY.y>1477. && roadXY.y<1561.)
            || (abs(parque)<15.1 && roadXY.x> -158. && roadXY.x< -94.)
            || (abs(street.x)<5.74 && street.y> -49. && street.y<196.)
            || (abs(sotomayor)<4.886 && ((roadXY.x> -580. && roadXY.x< -427.)||(roadXY.x> -327. && roadXY.x< -153.)))
            || (abs(barrientos)<4.8 && roadXY.x> -329. && roadXY.x< -212.)
            || (abs(alamedaPotosi)<8.26 && roadXY.y> -331. && roadXY.y< -179.6)
            || (abs(potosi)<(roadXY.y< -119.?5.7:5.22) && roadXY.y> -153. && roadXY.y<120.)
            || (abs(lira)<4.421 && !seisAsfalto && roadXY.x> -593. && roadXY.x< -251.29)
            || (abs(ortuno)<5.9 && roadXY.y> -312. && roadXY.y< -163.)
            || (abs(oblitas)<5.41 && !seisAsfalto && roadXY.x> -598. && roadXY.x< -134.)
            || (abs(prolongacion)<5.42 && roadXY.y> -196. && roadXY.y< -60.)
            || ${hexagonalNoreste()}
            || ${hexagonalEste()}
            || surBloque
            || jachaAdoquin) {
            vec2 size=vec2(1.,1.73205), grid=street*3.208;
            vec2 ha=mod(grid,size)-.5*size,hb=mod(grid+.5*size,size)-.5*size;
            vec2 h=dot(ha,ha)<dot(hb,hb)?ha:hb;
            vec2 ah=abs(h);
            float face=max(ah.x,dot(ah,vec2(.5,.8660254)));
            float aa=max(.004,fwidth(face));
            float gap=smoothstep(.478-aa,.489+aa,face);
            float stone=fract(52.982*fract(dot(floor(2.*(grid-h)+.5),vec2(.0671,.00584))));
            float detail=1.-smoothstep(10.,39.,distance(cameraPosition.xz,roadXY));
            vec3 tonoAdoq=surBloque?vec3(.7,.725,.765):jachaAdoquin?vec3(.78,.79,.80):vec3(1.);
            diffuseColor.rgb*=vec3(1.52,1.461,1.356)*tonoAdoq*(1.+detail*(.292*(stone-.5)-.51*gap));
          }
          // Natural Andean hillside earth/scree along the Tobogán and Calvario slope
          // so gradedPavement blends seamlessly into Cerro Pie de Gallo's rocky toe.
          float hillToe=smoothstep(-1421.,-1429.,roadXY.x)*smoothstep(945.5,939.,roadXY.y)*smoothstep(884.,898.,roadXY.y);
          vec3 scree=mix(vec3(.49,.41,.33),vec3(.74,.64,.52),clamp(.45+.55*(mineral-.5)+.38*(sand-.5)+.28*(grit-.5),0.,1.));
          diffuseColor.rgb=mix(diffuseColor.rgb,scree,hillToe*.72);
          float spec=pow(1.-max(.0,normalize(cameraPosition-floorPoint).y),5.);
        #else
          #ifdef LIGERO
            // La misma cuenta, con todo lo de la lectura en un producto.
            diffuseColor.rgb*=wear.r-.2035+dot(costra.rba,vec3(.116,.105,.186))-.15*clamp(3.4*costra.a+1.19*costra.b-2.845,0.,1.);
          #else
            float mancha=mineral+.35*(sand-.5);
            diffuseColor.rgb*=wear.r+powder+.1*(mancha-.5)-vec3(.13,.15,.18)*smoothstep(.66,.95,mancha);
          #endif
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
    mat.customProgramCacheKey = () => (isPhone() ? 'ligero-' : '') + (mat === ground ? 'street-surface-v3' : 'street-side-v3')
  }
  return mask
}
