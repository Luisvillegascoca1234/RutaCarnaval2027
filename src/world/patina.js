import * as T from 'three'
import { isPhone } from './gpuMemory'
import { random } from './path'

const LADO = 512

// Nubes repetibles de varias octavas. El histograma se iguala: el valor 0,9
// deja fuera exactamente nueve décimas partes de la superficie.
function nubes(r, base, octavas, caida) {
  const campo = new Float32Array(LADO * LADO)
  for (let o = 0, n = base, fuerza = 1; o < octavas; o++, n *= 2, fuerza *= caida) {
    const nudos = Float32Array.from({ length: n * n }, r)
    const paso = n / LADO
    for (let y = 0; y < LADO; y++) {
      const v = y * paso, j = Math.floor(v), f = v - j, fy = f * f * (3 - 2 * f)
      const a = (j % n) * n, b = ((j + 1) % n) * n
      for (let x = 0; x < LADO; x++) {
        const u = x * paso, i = Math.floor(u), g = u - i, fx = g * g * (3 - 2 * g), k = (i + 1) % n
        const alto = nudos[a + i] + (nudos[a + k] - nudos[a + i]) * fx
        const bajo = nudos[b + i] + (nudos[b + k] - nudos[b + i]) * fx
        campo[y * LADO + x] += (alto + (bajo - alto) * fy) * fuerza
      }
    }
  }
  let min = Infinity, max = -Infinity
  for (const q of campo) {
    if (q < min) min = q
    if (q > max) max = q
  }
  const cuenta = new Uint32Array(4096), escala = 4095 / (max - min)
  for (const q of campo) cuenta[((q - min) * escala) | 0]++
  for (let i = 1; i < 4096; i++) cuenta[i] += cuenta[i - 1]
  return Uint8Array.from(campo, (q) => (cuenta[((q - min) * escala) | 0] * 255) / campo.length)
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

// Lo que el vértice empaqueta en vPared.w: es igual en el paño entero.
const FICHA = `
      vec4 casa; // vertical, edad, suerte y materia
      casa.w=floor((vPared.w+.5)/2048.);
      casa.y=floor(vPared.w+.5)-2048.*casa.w;
      casa.x=step(1023.5,casa.y);
      casa.yz=fract((casa.y-1024.*casa.x)/1023.*vec2(3.77,7.31)+vec2(.53,.17));
      casa.y*=.7*casa.y;
`
// El acabado del teléfono: el mismo que el de abajo, con tres lecturas en vez de
// seis y sin nada que haya que mirar de cerca.
const CORTO = `
      #include <color_fragment>
${FICHA}      if(casa.w<.5||casa.w>13.5){
        #if defined(CENTRO)
          float muro=step(13.5,casa.w),obra=.25+.75*muro,grano=.09;
        #elif defined(LISO)
          float muro=step(13.5,casa.w),obra=.6+.4*muro,grano=.17;
        #else
          float muro=.6,obra=.7,grano=.07;
        #endif
        vec3 paint=diffuseColor.rgb;
        vec2 mx=dFdx(vPared.xy),my=dFdy(vPared.xy);
        float nivel=9.+.5*log2(max(dot(mx,mx),dot(my,my))+1e-9);
        float alto=vPared.z,pared=muro*casa.x;
        // La tercera lectura son nubes grandes en la pared y aguas tendidas en lo demás.
        vec4 fino=textureLod(grainMap,vPared.xy*.53,nivel-.92)-.5,medio=textureLod(grainMap,mat2(.8,-.6,.6,.8)*vPared.xy*.171,nivel-2.55);
        vec4 paso=textureLod(grainMap,muro>.1?vPared.yx*.067:vec2(vPared.x*.37,alto*.012),nivel-(muro>.1?3.9:1.4));
        float edad=clamp(casa.y+.95*paso.b-.36,0.,1.);
        float tono=grano*(fino.r+.8*fino.b+.7*fino.a)+(.11+.05*paso.a)*(medio.b-.5)+.07*(medio.a-.5)+.24*(paso.b-.5)*mix(casa.x,1.,muro);
        vec3 plaster=paint*(1.+mix(obra,muro,step(.1,muro))*tono);
        float claro=clamp(4.*max(paint.r,paint.b)-.4,0.,1.)*pared;
        #if defined(CENTRO) || defined(LISO)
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
export function surfaceFinish() {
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
    const marcado = centro || !mat.map
    const clave = (ligero ? 'ligero-' : '') + 'revoque-v9' + (centro ? '-centro' : marcado ? '-liso' : '-atlas')
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.grainMap = { value: texture }
      // Todo lo que es igual en el paño entero se calcula por vértice: los metros
      // a lo largo de la pared, sobre el eje más próximo de la cuadrícula de
      // calles (con x+z la trama se estiraba según el rumbo), y la casa. Cada
      // color de pintura es una casa, con su edad y su sitio en la muestra.
      shader.vertexShader =
        // En el material liso el atributo ya lo declara conMateria.
        (marcado ? '#define MARCADO\n' : '') + (centro ? 'attribute float materia;\n' : '') +
        'varying vec4 vPared;\n' +
        shader.vertexShader
          .replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
      {
        vec2 e=vec2(.963,.27),q=vec2(dot(normal.xz,e),normal.z*e.x-normal.x*e.y);
        vec2 P=vec2(dot(position.xz,e),position.z*e.x-position.x*e.y);
        float s=abs(q.x)>2.414*abs(q.y)?P.y:abs(q.y)>2.414*abs(q.x)?P.x:(P.y-sign(q.x*q.y)*P.x)*.7071;
        float casa=.31,obra=0.;
        #if defined(USE_COLOR) && defined(MARCADO)
          obra=materia;
          casa=fract(dot(vColor.rgb,vec3(9.17,13.31,7.73)));
        #elif defined(USE_COLOR)
          casa=fract(dot(vColor.rgb,vec3(9.17,13.31,7.73)));
        #endif
        casa=floor(casa*1023.);
        float muro=step(abs(normal.y),.57);
        vec2 h=fract(casa/1023.*vec2(1.,7.31)+vec2(0.,.17));
        // Todo en un solo bloque: con casi dos millones de triángulos en escena,
        // cada bloque de más que pasa del vértice al píxel se nota.
        vPared=vec4(muro>.5?vec2(s,position.y)+h*vec2(61.,23.):P,position.y,casa+1024.*muro+2048.*obra);
      }`,
          )
      shader.fragmentShader =
        (centro ? '#define CENTRO\n' : marcado ? '#define LISO\n' : '') +
        `
      uniform sampler2D grainMap;
      varying vec4 vPared;
      ` +
        shader.fragmentShader.replace('#include <color_fragment>', ligero ? CORTO : `
      #include <color_fragment>
${FICHA}      if(casa.w<.5||casa.w>13.5){
      vec3 paint=diffuseColor.rgb;
      vec2 m=vPared.xy,mx=dFdx(m),my=dFdy(m);
      float alto=vPared.z,vertical=casa.x,lejos=vViewPosition.z;
      // Nivel de la muestra a una vuelta por metro. Permite leer dentro de un if.
      float nivel=9.+.5*log2(max(dot(mx,mx),dot(my,my))+1e-9);
      #if defined(CENTRO)
        float muro=step(13.5,casa.w),obra=.25+.75*muro,grano=.09;
      #elif defined(LISO)
        float muro=step(13.5,casa.w),obra=.6+.4*muro,grano=.17;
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
        // Churretes bajo aleros y repisas, a trechos.
        float agua=clamp(3.*paso.a-1.9+edad,0.,1.)*clamp(.6*alto-.4,0.,1.)*claro;
        if(agua>.01)plaster*=1.-agua*textureLod(grainMap,vec2(m.x*.171,alto*.143+casa.z*7.),nivel-2.7).g*vec3(.32,.35,.38);

        // Humedad que sube del pie, con el borde a distinta altura y su cerco de salitre.
        float humedo=clamp(.7-2.4*(alto-.95*edad*paso.a-.55*(medio.b-.5)),0.,1.)*pared;
        plaster*=1.-humedo*vec3(.17,.2,.24);
        plaster+=(.5-.5*plaster)*humedo*(1.-humedo)*clamp(2.*fino.a,0.,1.)*edad;

        #ifdef USE_COLOR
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
  return { finish, texture, dispose: () => texture.dispose() }
}
