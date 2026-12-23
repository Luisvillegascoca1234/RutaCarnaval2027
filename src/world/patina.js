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
  // La pintura sólo salta donde consta que hay revoque: las celdas de estuco y
  // cemento del atlas 'centro'. En las demás mallas un letrero, una puerta o un
  // toldo comparten material con el muro y no se distinguen. En el teléfono se
  // omite lo que apenas se ve: churretes, canto, fisuras, remiendos y gotas.
  const ligero = isPhone()
  function finish(mat, atlas) {
    const centro = atlas === 'centro'
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.grainMap = { value: texture }
      shader.vertexShader =
        'varying vec3 masonryXYZ;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nmasonryXYZ=position;',
        )
      shader.fragmentShader =
        (centro ? '#define REVOQUE_CENTRO\n' : '') +
        (ligero ? '#define LIGERO\n' : '') +
        `
      uniform sampler2D grainMap;
      varying vec3 masonryXYZ;
      // Ruido suave con un nudo por unidad: no se repite en medio kilómetro.
      float velo(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return textureLod(grainMap,(i+f+.5)/512.,0.).r;
      }
      float azar(vec2 p){
        vec3 q=fract(vec3(p.xyx)*.1031);
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      ` +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
      #include <color_fragment>
      {
      vec3 w=masonryXYZ,cara=normalize(cross(dFdx(w),dFdy(w)));
      vec3 paint=diffuseColor.rgb;
      float vertical=1.-smoothstep(.35,.8,abs(cara.y));
      // Metros a lo largo de la pared, sobre el eje más próximo de la cuadrícula
      // de calles. Con x+z la trama se estiraba en rayas según el rumbo.
      vec2 e=vec2(.963,.27),q=vec2(dot(cara.xz,e),cara.z*e.x-cara.x*e.y);
      vec2 P=vec2(dot(w.xz,e),w.z*e.x-w.x*e.y);
      float s=abs(q.x)>2.414*abs(q.y)?P.y:abs(q.y)>2.414*abs(q.x)?P.x:(P.y-sign(q.x*q.y)*P.x)*.7071;
      // Cada color de pintura es una casa: su edad, sus manchas y su sitio en la muestra.
      float casa=.31;
      #ifdef USE_COLOR
        float mano=dot(vColor.rgb,vec3(9.17,13.31,7.73));
        // Un paño en degradado mezclaría casas a cada píxel.
        if(fwidth(mano)<.0004)casa=fract(mano);
      #endif
      vec3 h=fract(casa*vec3(1.,7.31,3.77)+vec3(0.,.17,.53));
      vec2 m=vertical>.5?vec2(s+h.x*61.,w.y+h.y*23.):P;
      float lejos=length(vViewPosition);
      float tramo=velo(vec2(s*.11+40.,w.y*.05));
      float edad=clamp(h.z*h.z*.75+1.25*(tramo-.36),0.,1.);
      float claro=smoothstep(.1,.34,max(paint.r,paint.b));
      float revoque=0.,obra=1.;
      #ifdef REVOQUE_CENTRO
        vec2 celda=floor(vec2(vMapUv.x,1.-vMapUv.y)*vec2(8.,4.));
        obra=celda.y==2.&&celda.x>3.5?1.:.12;
        revoque=celda.y==2.&&celda.x>5.5?claro*vertical:0.;
      #endif
      vec4 fino=texture2D(grainMap,m*.43);
      vec4 medio=texture2D(grainMap,m*.171);
      float arido=fino.r-.5,relieve=0.;
      #ifdef LIGERO
        float nube=.5+.7*(.65*medio.b+.35*fino.b-.5);
      #else
        float nube=.6*velo(m*.31)+.4*velo(m*1.13+9.);
        vec4 sobre=texture2D(grainMap,m*.171+vec2(.0009,.0027));
        relieve=(medio.r-sobre.r)*(1.-smoothstep(7.,18.,lejos))*mix(.4,1.,vertical);
      #endif

      // Árido y paletada: se ven a tres metros y se funden al alejarse.
      vec3 plaster=paint*(1.+obra*(.17*arido+.15*relieve+.11*(fino.b-.5)+.17*(nube-.5)+.08*(medio.b-.5)));

      #if defined(REVOQUE_CENTRO) && !defined(LIGERO)
      // Remiendos de otra mano de pintura.
      vec2 g=vec2(m.x/4.7,m.y/2.9),gi=floor(g),gf=abs(fract(g)-.5);
      float k=azar(gi);
      vec2 lado=.1+.24*fract(k*vec2(17.3,31.7));
      float borde=max((gf.x-lado.x)*4.7,(gf.y-lado.y)*2.9)+.16*(medio.b-.5);
      float remiendo=step(.8-.12*edad,k)*(1.-smoothstep(-.02,.035,borde))*revoque;
      plaster*=1.+remiendo*(fract(k*53.)-.56)*.24;
      #endif

      // Churretes bajo aleros y repisas, en unas columnas sí y en otras no.
      #ifndef LIGERO
        float columna=floor(m.x/1.37),suerte=azar(vec2(columna,h.y*97.));
        vec2 uvAgua=vec2((floor(suerte*4.)+fract(m.x/1.37))*.25,w.y*.171+fract(suerte*29.));
        float agua=texture2D(grainMap,uvAgua).g;
        agua*=smoothstep(.62-.3*edad,1.,fract(suerte*7.7))*smoothstep(.7,2.3,w.y)*(.25+.75*edad);
        plaster*=1.-agua*vertical*obra*claro*vec3(.36,.39,.42);
      #endif

      // Salpicadura y salitre en el zócalo, con el borde a distinta altura.
      #ifdef LIGERO
        float cota=.16+.25*(.5+edad)+.3*(medio.b-.5);
      #else
        float cota=.16+.5*velo(vec2(s*.9,3.))*(.5+edad)+.2*(medio.b-.5);
      #endif
      float bajo=1.-smoothstep(cota*.35,cota+.12,w.y);
      float gotas=0.;
      #ifndef LIGERO
        gotas=step(.86,fino.r)*(1.-smoothstep(cota,cota*2.1+.2,w.y))*(1.-smoothstep(4.,13.,lejos));
      #endif
      float polvo=clamp(bajo*(.45+.45*nube)+.35*gotas,0.,1.)*vertical*obra;
      plaster=mix(plaster,plaster*vec3(.7,.635,.55)+vec3(.02,.015,.01),polvo);

      #ifdef REVOQUE_CENTRO
      // La pintura salta en placas y enseña el revoque y su canto. Manda el
      // zócalo; más arriba quedan pocos focos, cada uno de un tamaño.
      #ifdef LIGERO
        float falta=edad*(.42*clamp(1.2-w.y,0.,1.)*tramo+.25*clamp(1.1-4.*nube,0.,1.));
        plaster=mix(plaster,vec3(.38,.34,.29)*(.8+.4*fino.r),clamp((medio.a-1.+falta)*30.,0.,.82)*revoque);
      #else
        float detalle=fwidth(medio.a);
        if(revoque>.01){
        float foco=smoothstep(.62,.93,velo(m*vec2(.23,.31)+53.));
        float pie=smoothstep(.3,.75,velo(vec2(s*.43,7.)))*(1.-smoothstep(.2,1.25,w.y));
        float falta=clamp(edad*(.42*pie+.3*foco*foco*(1.-.65*smoothstep(1.6,4.5,w.y)))+.05*(nube-.62),0.,.45);
        float corte=1.-falta,filo=.012+detalle,hay=step(.008,falta);
        float placa=smoothstep(corte,corte+filo,medio.a)*hay;
        vec3 debajo=mix(vec3(.41,.39,.355),vec3(.44,.335,.235),step(.6,h.y))*(.8+.34*fino.r+.2*(fino.b-.5));
        plaster=mix(plaster,debajo,placa*revoque*.82);
        float canto=placa-smoothstep(corte,corte+filo,sobre.a)*hay;
        plaster*=1.-revoque*clamp(canto,-.5,1.)*.32;
        // Fisuras cortas que salen de las placas, sólo de cerca.
        float fisura=1.-smoothstep(.0,.006+detalle*.7,abs(medio.a-.71));
        fisura*=smoothstep(.55,.7,velo(m*1.7+71.))*smoothstep(.25,.7,edad)*(1.-smoothstep(7.,18.,lejos));
        plaster*=1.-.26*fisura*revoque*(1.-placa);
        }
      #endif
      #endif

      // Veta de la madera barnizada.
      #ifndef LIGERO
        float wood=smoothstep(.009,.039,paint.r-paint.g)*(1.-smoothstep(.14,.22,paint.r))*vertical;
        plaster*=1.+wood*(texture2D(grainMap,vec2(s*.37,w.y*.012)).b-.5)*.42;
      #endif
      diffuseColor.rgb=plaster*(1.-.34*exp(-max(.0,w.y-.11)*5.));
      }
      `,
        )
    }
    mat.customProgramCacheKey = () => (ligero ? 'ligero-' : '') + (centro ? 'revoque-casas-centro-v3' : 'revoque-casas-v3')
    return mat
  }
  return { finish, texture, dispose: () => texture.dispose() }
}
