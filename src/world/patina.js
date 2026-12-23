import * as T from 'three'
import { isPhone } from './gpuMemory'
import { random } from './path'

const LADO = 512

// Nubes repetibles de varias octavas. El histograma se iguala: el valor 0,9
// deja fuera exactamente nueve décimas partes de la superficie.
function nubes(r, base, octavas, caida) {
  const campo = new Float32Array(LADO * LADO)
  const izq = new Uint16Array(LADO), der = new Uint16Array(LADO), peso = new Float32Array(LADO)
  for (let o = 0, n = base, fuerza = 1; o < octavas; o++, n *= 2, fuerza *= caida) {
    const nudos = Float32Array.from({ length: n * n }, r), fila = new Float32Array(n)
    const paso = n / LADO
    for (let x = 0; x < LADO; x++) {
      const u = x * paso, i = Math.floor(u), g = u - i
      izq[x] = i
      der[x] = (i + 1) % n
      peso[x] = g * g * (3 - 2 * g)
    }
    for (let y = 0, q = 0; y < LADO; y++) {
      const v = y * paso, j = Math.floor(v), f = v - j, fy = f * f * (3 - 2 * f)
      const a = j * n, b = ((j + 1) % n) * n
      for (let i = 0; i < n; i++) fila[i] = (nudos[a + i] + (nudos[b + i] - nudos[a + i]) * fy) * fuerza
      for (let x = 0; x < LADO; x++, q++) {
        const alto = fila[izq[x]]
        campo[q] += alto + (fila[der[x]] - alto) * peso[x]
      }
    }
  }
  let min = Infinity, max = -Infinity
  for (let q = 0; q < campo.length; q++) {
    if (campo[q] < min) min = campo[q]
    if (campo[q] > max) max = campo[q]
  }
  const cuenta = new Uint32Array(4096), escala = 4095 / (max - min)
  for (let q = 0; q < campo.length; q++) cuenta[((campo[q] - min) * escala) | 0]++
  for (let i = 1; i < 4096; i++) cuenta[i] += cuenta[i - 1]
  const bytes = new Uint8Array(campo.length)
  for (let q = 0; q < campo.length; q++) bytes[q] = (cuenta[((campo[q] - min) * escala) | 0] * 255) / campo.length
  return bytes
}

// Cuatro columnas de churretes. Cada uno nace de golpe bajo un reborde, se
// estrecha y se apaga al bajar. Ninguno toca el borde de su columna, así que
// el muro puede barajarlas y subirlas o bajarlas sin que se vea el corte.
function churretes(r) {
  const campo = new Float32Array(LADO * LADO), ancho = LADO / 4
  for (let c = 0; c < 4; c++)
    for (let k = 0; k < 5 + c * 3; k++) {
      const grueso = 1.3 + r() ** 2 * 6, largo = 60 + r() ** 1.6 * 330
      const x0 = ancho * c + 13 + r() * (ancho - 26), y0 = r() * LADO, fuerza = 0.35 + 0.65 * r()
      const onda = 7 + r() * 9, fase = r() * 6
      for (let t = 0; t < largo; t++) {
        const q = t / largo, y = Math.floor(y0 - t + LADO) % LADO
        const media = grueso * (1 - 0.65 * q), x = x0 + Math.sin(fase + t / (onda * 6)) * 1.6
        const tono = fuerza * Math.min(1, t / 5) * (1 - q) ** 1.3 * (0.72 + 0.28 * Math.sin(t / onda + fase))
        for (let i = Math.floor(x - media - 1); i <= x + media + 1; i++) {
          const borde = Math.max(0, Math.min(1, media + 0.5 - Math.abs(i - x)))
          const n = y * LADO + i
          campo[n] = Math.max(campo[n], tono * borde)
        }
      }
    }
  return campo
}

// Los metros a lo largo de la pared, sobre el eje más próximo de la cuadrícula
// de calles (con x+z la trama se estiraba según el rumbo), y la casa: vertical,
// edad, suerte y materia.
const SITIO = `
        vec3 suerte=fract(fCasa*vec3(1.,7.31,3.77)+vec3(0.,.17,.53));
        vec4 casa=vec4(step(abs(fCara.y),.57),suerte.z*suerte.z*.7,suerte.y,fCara.w);
        vec2 e=vec2(.963,.27),q=vec2(dot(fCara.xz,e),fCara.z*e.x-fCara.x*e.y);
        vec2 P=vec2(dot(vSitio.xz,e),vSitio.z*e.x-vSitio.x*e.y);
        float largo=abs(q.x)>2.414*abs(q.y)?P.y:abs(q.y)>2.414*abs(q.x)?P.x:(P.y-sign(q.x*q.y)*P.x)*.7071;
        vec2 m=casa.x>.5?vec2(largo,vSitio.y)+suerte.xy*vec2(61.,23.):P,mx=dFdx(m),my=dFdy(m);
        float alto=vSitio.y;
        // Nivel de la muestra a una vuelta por metro. Permite leer dentro de un if.
        float nivel=9.+.5*log2(max(dot(mx,mx),dot(my,my))+1e-9);
`
// En esos atlas cada punto cubre ocho centímetros de pared y casi todo son
// rectángulos: de cerca se estrecha el paso de un punto a otro y el canto de una
// puerta o de un marco sale derecho en vez de borroso. De lejos no cambia nada.
const NITIDO = `
      vec2 lado=vec2(textureSize(map,0)),p=vMapUv*lado-.5,e=fract(p);
      vec2 filo=clamp(fwidth(vMapUv*lado)*1.3,.28,1.);
      vec4 sampledDiffuseColor=texture2D(map,(floor(p)+clamp((e-.5)/filo+.5,0.,1.)+.5)/lado);
      if(filo.x<1.&&min(min(abs(sampledDiffuseColor.a-.97),abs(sampledDiffuseColor.a-.912)),abs(sampledDiffuseColor.a-.7275))<.008)
        sampledDiffuseColor=textureLod(map,vMapUv,0.);
      diffuseColor*=sampledDiffuseColor;
      // glass.js busca vidrio por el color: que no lo encuentre en una lona azul.
      if(sampledDiffuseColor.a<.985)sampledDiffuseColor.rgb=vec3(1.);
`
// Ladrillo a soga donde el alfa del atlas baja de 0,6: cada pieza con su cochura
// y la llaga clara. De lejos se apaga en el color que ya trae el atlas.
const HILADAS = `
        #ifdef MASCARA
        float ladrillo=clamp(12.*(.62-diffuseColor.a),0.,1.);
        if(ladrillo>.01){
          float punto=exp2(nivel)/512.,nitido=1.-smoothstep(.02,.075,punto);
          vec2 soga=vec2(m.x/.262,alto/.081);
          soga.x+=.5*mod(floor(soga.y),2.);
          vec2 pieza=floor(soga),junta=min(fract(soga),1.-fract(soga))*vec2(.262,.081);
          float cocido=textureLod(grainMap,(pieza+.5)/512.,0.).r-.5;
          vec3 barro=plaster*(1.+nitido*(.62*cocido+.35*fino.r));
          float llaga=1.-smoothstep(.005,.007+punto,min(junta.x,junta.y)+.004*fino.a);
          barro=mix(barro,mix(paint,vec3(.42,.385,.335),.8)*(1.+.3*fino.r),llaga*.8*nitido);
          plaster=mix(plaster,barro,ladrillo);
          claro*=1.-ladrillo;
        }
        #endif
`
// El acabado del teléfono: el mismo que el de abajo, con tres lecturas en vez de
// seis y sin nada que haya que mirar de cerca.
const CORTO = `
      #include <color_fragment>
      if(fCara.w<.5||fCara.w>13.5){${SITIO}        #if defined(CENTRO)
          float muro=step(13.5,casa.w),obra=.25+.75*muro,grano=.09;
        #elif defined(LISO)
          float muro=step(13.5,casa.w),obra=.6+.4*muro,grano=.17;
        #elif defined(MASCARA)
          float muro=clamp(8.*(.88-diffuseColor.a),0.,1.),obra=.5+.5*muro,grano=.13;
        #else
          float muro=.6,obra=.7,grano=.07;
        #endif
        vec3 paint=diffuseColor.rgb;
        float pared=muro*casa.x;
        // La tercera lectura son nubes grandes en la pared y aguas tendidas en lo demás.
        vec4 fino=textureLod(grainMap,m*.53,nivel-.92)-.5,medio=textureLod(grainMap,mat2(.8,-.6,.6,.8)*m*.171,nivel-2.55);
        vec4 paso=textureLod(grainMap,muro>.1?m.yx*.067:vec2(m.x*.37,alto*.012),nivel-(muro>.1?3.9:1.4));
        float edad=clamp(casa.y+.95*paso.b-.36,0.,1.);
        float tono=grano*(fino.r+.8*fino.b+.7*fino.a)+(.11+.05*paso.a)*(medio.b-.5)+.07*(medio.a-.5)+.24*(paso.b-.5)*mix(casa.x,1.,muro);
        vec3 plaster=paint*(1.+mix(obra,muro,step(.1,muro))*tono);
        float claro=clamp(4.*max(paint.r,paint.b)-.4,0.,1.)*pared;
${HILADAS}        #if defined(CENTRO) || defined(LISO) || defined(MASCARA)
          float pie=clamp(2.*paso.b-.7,0.,1.)*clamp(1.2-alto,0.,1.),foco=clamp(3.5*paso.a-2.3,0.,1.)*clamp(1.5-.4*alto,.12,1.);
          float corte=1.02-min(edad*(.5*pie+.2*foco),.42)+step(casa.w,14.5);
          float placa=clamp((medio.a-corte)/(.012+.003*vViewPosition.z),0.,1.)*claro;
          plaster=mix(plaster,mix(vec3(.4,.38,.345),vec3(.44,.335,.235),step(.6,casa.z))*(1.+.28*fino.r+.36*fino.b),placa*.82);
        #endif
        float humedo=clamp(.7-2.4*(alto-.95*edad*paso.a-.55*(medio.b-.5)),0.,1.)*pared;
        plaster*=1.-humedo*vec3(.17,.2,.24);
        float polvo=clamp(1.2-alto*(4.-2.*medio.b),0.,1.)*(.65+.45*fino.b)*casa.x*obra;
        plaster=mix(plaster,plaster*vec3(.7,.635,.55)+vec3(.02,.015,.01),polvo);
        float zocalo=clamp(1.05-1.7*alto,0.,1.);
        diffuseColor.rgb=plaster*(1.-.34*zocalo*zocalo);
      }
      `

// Una sola muestra para toda la ciudad, leída en metros de pared. Rojo: árido
// suelto. Verde: churretes. Azul: nubes. Alfa: por dónde salta la pintura.
let comun = null, usos = 0
export function surfaceFinish() {
  comun ??= prepararMuestra()
  usos++
  return comun
}
function prepararMuestra() {
  const r = random(762)
  const nube = nubes(r, 4, 5, 0.55), salto = nubes(r, 5, 6, 0.62), agua = churretes(r)
  const bytes = new Uint8Array(LADO * LADO * 4)
  for (let k = 0, n = 0; k < nube.length; k++) {
    bytes[n++] = r() * 256
    bytes[n++] = agua[k] * 255
    bytes[n++] = nube[k]
    bytes[n++] = salto[k]
  }
  const texture = new T.DataTexture(bytes, LADO, LADO)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  // Sólo es pared lo que `materia.js` marca como REVOQUE, y sólo salta la pintura
  // del REVOQUE_VIEJO. Las demás materias se pintan allí; lo que no lleva ninguna,
  // que puede ser un letrero, una puerta o un toldo, sólo se ensucia un poco. Las
  // fachadas pintadas enteras en un atlas no se pueden marcar y quedan a medio
  // camino.
  const ligero = isPhone()
  function finish(mat, atlas) {
    const centro = atlas === 'centro'
    const mascara = atlas === 'mascara'
    const marcado = centro || !mat.map
    const clave = (ligero ? 'ligero-' : '') + 'revoque-v12' + (centro ? '-centro' : mascara ? '-mascara' : marcado ? '-liso' : '-atlas')
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.grainMap = { value: texture }
      // El vértice sólo manda la cara, la casa y el sitio: ocho números que
      // comparte con `materia.js`. Con dieciocho, la gráfica de un teléfono caía
      // un tercio de golpe. Cada color de pintura es una casa.
      shader.vertexShader =
        // En el material liso el atributo ya lo declara conMateria.
        (centro || mascara ? 'attribute float materia;\n' : '') +
        'flat varying vec4 fCara;\nflat varying float fCasa;\nvarying vec3 vSitio;\n' +
        shader.vertexShader
          .replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
      fCara=vec4(normal,0.); fCasa=.31; vSitio=position;
      #ifdef USE_COLOR
        ${marcado ? 'fCara.w=materia;' : ''}
        fCasa=fract(dot(vColor.rgb,vec3(9.17,13.31,7.73)));
      #endif
      ${mascara ? 'fCara.w=floor(materia); fCasa=fract(materia);' : ''}`,
          )
      shader.fragmentShader =
        (centro ? '#define CENTRO\n' : mascara ? '#define MASCARA\n' : marcado ? '#define LISO\n' : '') +
        `
      uniform sampler2D grainMap;
      flat varying vec4 fCara;
      flat varying float fCasa;
      varying vec3 vSitio;
      ` +
        shader.fragmentShader.replace('#include <map_fragment>', mascara ? NITIDO : '#include <map_fragment>').replace('#include <color_fragment>', ligero ? CORTO : `
      #include <color_fragment>
      if(fCara.w<.5||fCara.w>13.5){${SITIO}      vec3 paint=diffuseColor.rgb;
      float vertical=casa.x,lejos=vViewPosition.z;
      #if defined(CENTRO)
        float muro=step(13.5,casa.w),obra=.25+.75*muro,grano=.09;
      #elif defined(LISO)
        float muro=step(13.5,casa.w),obra=.6+.4*muro,grano=.17;
      #elif defined(MASCARA)
        float muro=clamp(8.*(.88-diffuseColor.a),0.,1.),obra=.5+.5*muro,grano=.13;
      #else
        float muro=.6,obra=.7,grano=.07;
      #endif
      vec4 fino=textureLod(grainMap,m*.53,nivel-.92)-.5;
      // Girada respecto a la pared: la muestra no vuelve a empezar en fila.
      vec4 medio=textureLod(grainMap,mat2(.8,-.6,.6,.8)*m*.171,nivel-2.55);
      vec3 plaster;
      // Polvo de la calle al pie. En el metal hace de óxido.
      float polvo=clamp(1.2-alto*(4.-2.*medio.b),0.,1.)*(.65+.45*fino.b)*vertical*obra;
      if(muro>.1){
        vec4 gran=textureLod(grainMap,m*.0217,nivel-5.53),paso=textureLod(grainMap,m.yx*.067,nivel-3.9);
        float edad=clamp(casa.y+.95*gran.b-.36,0.,1.),pared=muro*vertical;
        // Arena de la mezcla, aguas de la llana y nubes de medio metro a doce.
        float tono=grano*(1.*fino.r+.8*fino.b+.7*fino.a)+(.11+.05*paso.a)*(medio.b-.5)+.07*(medio.a-.5)+.17*(paso.b-.5)+.1*(gran.a-.5);
        if(lejos<12.){
          // Relieve de la llana, a contraluz, y salpicadura de barro.
          float cerca=clamp((12.-lejos)*.2,0.,1.);
          tono+=cerca*grano*2.*(fino.a+.5-textureLod(grainMap,m*.53+vec2(.003,.005),nivel-.92).a);
          tono-=.25*cerca*step(.36,fino.r)*clamp(1.4-2.*alto,0.,1.);
        }
        plaster=paint*(1.+muro*(tono+(gran.b-.5)*edad*vec3(.1,0.,-.16)));

        float claro=clamp(4.*max(paint.r,paint.b)-.4,0.,1.)*pared;
${HILADAS}        // Churretes bajo aleros y repisas, a trechos.
        float agua=clamp(3.*paso.a-1.9+edad,0.,1.)*clamp(.6*alto-.4,0.,1.)*claro;
        if(agua>.01)plaster*=1.-agua*textureLod(grainMap,vec2(m.x*.171,alto*.143+casa.z*7.),nivel-2.7).g*vec3(.32,.35,.38);

        // Humedad que sube del pie, con el borde a distinta altura y su cerco de salitre.
        float humedo=clamp(.7-2.4*(alto-.95*edad*paso.a-.55*(medio.b-.5)),0.,1.)*pared;
        plaster*=1.-humedo*vec3(.17,.2,.24);
        plaster+=(.5-.5*plaster)*humedo*(1.-humedo)*clamp(2.*fino.a,0.,1.)*edad;

        #if defined(USE_COLOR) || defined(MASCARA)
        if(casa.w>14.5){
          // La pintura salta en placas y enseña el revoque. Manda el zócalo; más
          // arriba quedan pocos focos, cada uno de un tamaño.
          float pie=clamp(2.*gran.b-.7,0.,1.)*clamp(1.2-alto,0.,1.),foco=clamp(3.5*paso.a-2.3,0.,1.)*clamp(1.5-.4*alto,.12,1.);
          float corte=1.02-min(edad*(.5*pie+.2*foco),.42),filo=.012+.003*lejos;
          float placa=clamp((medio.a-corte)/filo,0.,1.)*claro;
          vec3 debajo=mix(vec3(.4,.38,.345),vec3(.44,.335,.235),step(.6,casa.z))*(1.+.28*fino.r+.36*fino.b);
          if(lejos<20.){
            // La sombra del canto y alguna fisura que sale de la placa.
            float cerca=1.-.05*lejos;
            float canto=clamp((medio.a-corte)*50.+1.,0.,1.)*step(corte,1.01),grieta=clamp(1.-abs(medio.a-.71)*(180.-8.*lejos),0.,1.);
            plaster*=1.-cerca*claro*(.3*canto+.26*grieta*foco*clamp(9.*fino.b-.6,0.,1.));
          }
          plaster=mix(plaster,debajo,placa*.82);
        }
        #endif
      }else{
        // Chapa, madera, tela o letrero: polvo a trechos y aguas tendidas de arriba abajo.
        float veta=textureLod(grainMap,vec2(m.x*.37,alto*.012),nivel-1.4).b-.5;
        plaster=paint*(1.+obra*(.16*fino.r+.12*fino.b+.09*fino.a+.3*(medio.b-.5)+.24*veta*vertical));
        #ifndef CENTRO
          // Veta de la madera barnizada.
          float wood=clamp(33.*(paint.r-paint.g)-.3,0.,1.)*clamp(2.7-12.*paint.r,0.,1.)*vertical;
          plaster*=1.+wood*veta*.42;
        #endif
      }
      plaster=mix(plaster,plaster*vec3(.7,.635,.55)+vec3(.02,.015,.01),polvo);
      diffuseColor.rgb=plaster*(1.-.34*exp(-max(.0,alto-.11)*5.));
      }
      `,
        )
    }
    mat.customProgramCacheKey = () => clave
    return mat
  }
  return {
    finish,
    texture,
    dispose() {
      if (--usos) return
      texture.dispose()
      comun = null
    },
  }
}
