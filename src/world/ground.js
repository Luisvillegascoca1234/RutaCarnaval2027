import * as T from 'three'
import { isCoarse, isPhone, releaseCanvasOnUpload } from './gpuMemory'
import { ORIGEN, TALLA, planoDePisos } from './pisos/plano'
import { muestraCalzada } from './pisos/muestras'
import { NEUTRO, pintarDesgaste } from './pisos/red'

// A map in world metres ties the asphalt wear and the long-range shadows to
// this route. Red stores wear (pisos/red.js), green and blue the two sun directions.
export function streetSurface(lots, ground, sidewalk, grain, options = {}) {
  const { progressive = false, x: focusX = 0, z: focusZ = 0 } = options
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
  ctx.fillStyle = `rgb(${255 * NEUTRO},255,255)`
  ctx.fillRect(-1750, -256, 2048, 2304)
  const ox = 1750 * scale,
    oz = 256 * scale
  const nearRadius = 300
  const nearR2 = nearRadius * nearRadius
  pintarDesgaste(ctx, 1 / scale)
  ctx.globalCompositeOperation = 'darken'
  // Reuse one unit-height wall occlusion gradient scaled per lot via setTransform,
  // and batch both sun-direction shadow passes into 2 world-space Path2D fills.
  const wallAO = ctx.createLinearGradient(0, 0, 0, -1)
  wallAO.addColorStop(0, '#61ffff')
  wallAO.addColorStop(0.17, '#8affff')
  wallAO.addColorStop(0.55, '#adffff')
  wallAO.addColorStop(0.85, '#ccffff')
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
  // Con `ultima` ya no vendrán más predios y el lienzo se puede soltar.
  mask.finishFull = (allLots, ultima) => {
    if (allLots?.length) {
      ctx.globalCompositeOperation = 'darken'
      drawLotBatch(allLots, false)
    }
    if (ultima) mask.userData.keepCanvas = false
    mask.needsUpdate = true
  }
  const { plano, rumbos } = planoDePisos()
  const comunes = { streetMap: { value: mask }, granules: { value: grain }, plano: { value: plano }, rumbos: { value: rumbos } }
  preparar(ground, CALZADA, { ...comunes, muestra: { value: muestraCalzada() } }, 'calzada-3')
  // La acera trae su muestra en `map`: necesita las coordenadas de sus piezas.
  preparar(sidewalk, ACERA, comunes, 'acera-4')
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

// El mapa de desgaste cubre el recorrido y el centro; más allá el piso queda neutro, en vez
// de estirar la última fila.
const DESGASTE = `
        vec2 enUso=(roadXY+vec2(1750.,256.))/vec2(2048.,2304.),orilla=abs(enUso-.5);
        vec3 wear=texture2D(streetMap,enUso).rgb;
        if(max(orilla.x,orilla.y)>.499)wear=vec3(.8,1.,1.);`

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
        vec2 roadXY=floorPoint.xz,enPlano=(roadXY-vec2(${ORIGEN[0]}.,${ORIGEN[1]}.))/vec2(${TALLA[0]}.,${TALLA[1]}.);${DESGASTE}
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
        // Las ruedas limpian y pulen; el polvo claro se queda donde no pisan, y agarra a rodales.
        float uso=wear.r*1.25,rodal=.15*(mineral-.5)+.12*(grit-.5)+.09*(fino.r-1.);
        float pisado=1.-smoothstep(.79,.95,uso+rodal),polvo=smoothstep(.95,1.17,uso+rodal);
        vec3 suelo=mix(vec3(.163,.161,.158),vec3(.189,.180,.167),mineral)*mix(fino.r,1.,.35*pisado);
        suelo*=1.+.2*(sand-.5)+.12*(costra.b-.5)+.1*(grit-.5);
        // Donde se cruzan las trayectorias la mezcla se ha ido y asoma el árido.
        suelo*=1.+(1.-smoothstep(.62,.8,uso+rodal))*(.14+.5*(fino.r-1.)+.3*(costra.b-.5));
        suelo=mix(suelo,vec3(.268,.247,.212)*(.7+.3*fino.r),.55*polvo)*mix(vec3(1.),vec3(.83,.84,.86),pisado);
        if(max(clase.r,max(clase.g,clase.b))>-.4){
          vec4 rumbo=texelFetch(rumbos,ivec2(enPlano*vec2(textureSize(rumbos,0))),0);
          float giro=rumbo.r*3.12934,s=sin(giro),c=cos(giro);
          // El canal verde lleva 85 por tono normal, más 128 si la piedra es de río.
          float deRio=step(127.5,rumbo.g*255.),tono=mod(rumbo.g*255.+.5,128.)/85.;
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
            suelo=vec3(.335,.315,.283)*tono*fino.g*(1.+.16*(sand-.5)+.12*(costra.b-.5));
            suelo*=1.+cerca*(.26*(pieza.x-.5)-.1*step(.93,pieza.y))-.62*gap;
            suelo=mix(suelo,vec3(.2,.165,.125),.55*gap*grit);
          }else if(clase.b>0.){
            // La piedra toma su propio canal girado con la calle: la misma muestra, otra lectura.
            vec2 px=dFdx(roadXY)*.25,py=dFdy(roadXY)*.25;
            mat2 g=mat2(c,s,s,-c);
            vec4 talla=textureGrad(muestra,calleXY*.25,px*g,py*g)*2.;
            float canto=mix(talla.a,talla.b,deRio);
            suelo=mix(vec3(.225,.213,.2),vec3(.265,.232,.192),deRio)*canto*(1.+.3*(sand-.5)+.25*(costra.b-.5));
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
        diffuseColor.rgb=suelo*min(1.,.6+.4*uso)*smoothstep(.1,.58,uso);
        float spec=pow(1.-max(.0,normalize(cameraPosition-floorPoint).y),5.);
        #define REFLEJO outgoingLight+=vec3(.009,.017,.027)*spec*(.5+sand);
`

// vMapUv viene en celdas y vColor.a dice el tipo de acera (pisos/tipos.js).
const ACERA = `
        vec2 roadXY=floorPoint.xz;${DESGASTE}
        vec4 costra=texture2D(granules,mat2(.82,-.57,.57,.82)*roadXY*.083);
        // Tipos: 0 loseta · 1 cemento · 2 mosaico · 3 laja · 4 ajedrez · 5 franja · 6 recuadro
        // · 7 paño rojo · 8 amarilla · 9 adoquín.
        float tipo=floor(vColor.a*255.+.5);
        bool vaciado=tipo==1.||(tipo>4.5&&tipo<7.5);
        float celdas=vaciado?4.:16.;
        vec2 pieza=vMapUv;
        if(tipo==9.)pieza.x+=.5*mod(floor(pieza.y),2.);
        vec2 losa=floor(pieza),en=fract(pieza);
        vec3 suerte=azar(losa);
        #ifdef LIGERO
          float grit=costra.r,sand=costra.b;
          vec4 pinta=texture2D(map,pieza/celdas);
        #else
          float grit=texture2D(granules,roadXY*.166+.31).r,sand=texture2D(granules,roadXY*.013).b;
          // Cada pieza toma otra de las pintadas: el dibujo no vuelve a empezar.
          vec4 pinta=textureGrad(map,(floor(suerte.xy*celdas)+en)/celdas,dFdx(vMapUv)/celdas,dFdy(vMapUv)/celdas);
        #endif
        float relieve=2.*(vaciado?pinta.g:tipo==2.||tipo==8.?pinta.b:tipo==3.||tipo==9.?pinta.a:pinta.r);
        vec3 suelo=vColor.rgb*relieve;
        if(vaciado){
          // Cada vecino vació su tramo: el tono cambia cada varios paños.
          vec3 vecino=azar(vec2(floor(losa.x/7.),7.)),obra=azar(losa+37.);
          suelo*=.9+.2*vecino.x+.05*(suerte.z-.5);
          float rojo=0.,cana=max(fwidth(vMapUv.y),.004);
          // Alguna losa partida de lado a lado.
          if(obra.z>.87)suelo*=1.-.5*max(0.,1.-abs(en.y-.5+(en.x-.5)*(obra.x-.5)*1.6+.09*(pinta.r+costra.b-1.))/cana)*min(1.,.005/cana);
          if(tipo==5.)rojo=step(en.y,.19)*step(losa.y,.5);
          else if(tipo>5.5&&mod(losa.x+losa.y,2.)>.5&&(tipo<6.5||losa.y<.5)){
            // Paño teñido con su marco de cemento y la ranura de la llana alrededor.
            vec2 marco=tipo==6.?vec2(.09,.07):vec2(.06,.24),d=min(en-marco,1.-marco-en),aa=fwidth(vMapUv);
            float dentro=min(d.x/max(aa.x,.012),d.y/max(aa.y,.012));
            rojo=clamp(dentro+.5,0.,1.);
            suelo*=1.-.3*max(0.,1.-abs(dentro))*min(1.,.012/aa.x);
            // Vecinos que rehicieron su tramo sin teñirlo, paños nuevos, desteñidos o a medio tapar.
            // Los del mercado se conservan mejor.
            float falta=tipo<6.5?.35:1.;
            if(vecino.y<.13*falta||obra.x<.1*falta){rojo=0.;suelo*=.86+.3*obra.y;}
            else{
              rojo*=mix(1.,.3+.4*obra.y,step(obra.x,.42*falta));
              if(obra.y>.86+.08*step(tipo,6.5)){
                float tapa=smoothstep(-cana,cana,en.y-.35-.3*obra.x+(en.x-.5)*(obra.z-.5)*1.1+.05*(grit-.5));
                rojo*=tapa;
                suelo*=mix(.84+.3*obra.z,1.,tapa);
              }
            }
          }
          suelo=mix(suelo,vec3(.225,.088,.073)*relieve,rojo*(.5+.4*grit));
        }else{
          suelo*=.93+.13*suerte.z-.1*step(.965,suerte.y);
          if(tipo==4.&&mod(losa.x+losa.y,2.)>.5)suelo*=vec3(.42,.2,.17);
          if(tipo==8.&&suerte.y>.6)suelo*=vec3(.435,.24,.48);
        }
        float mancha=costra.a+.35*(sand-.5);
        suelo*=1.+.14*(sand-.5)+.12*(costra.b-.5)+.1*(grit-.5)-.13*smoothstep(.62,.95,mancha);
        diffuseColor.rgb=suelo*min(.93,wear.r*1.16);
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
