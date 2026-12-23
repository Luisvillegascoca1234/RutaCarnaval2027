import * as T from 'three'
import { isCoarse, isPhone } from '../gpuMemory'
import { swatches } from '../materialesCentro'
import { REVOQUE } from '../materia'

// Materiales del norte de la Villarroel: medianas, regimiento, hospital y vía.
// Nueve muestras periódicas dibujadas aquí, en capas de una misma textura. El
// primer canal es la luz de la superficie (la mitad del rango es el tinte tal
// cual) y el segundo su relieve, que mueve la normal: las juntas, la piedra y la
// teja responden al sol de cada muro. Las coordenadas van en metros, así que un
// solo paño cubre un muro entero sin que la muestra se estire.
const { sin, cos, abs, floor, min, max, sqrt, hypot, PI } = Math
const capas = ['bloque', 'murete', 'sillar', 'losa', 'tierra', 'revoque', 'teja', 'calamina', 'ladrillo']
const medidas = [2.4, 2.4, 2.4, 3, 4, 4, 1.76, 2.4, 2]
const relieves = [.007, .009, .024, .004, .013, .0025, .036, .013, .01]
// Las tintas del camuflaje se calculan al dibujar: no hay muestra que se repita.
// El adobe es el aparejo del ladrillo sin cocer: su tinte y la junta en sombra.
export const M = { ...Object.fromEntries(capas.map((c, i) => [c, i])), camuBloque: capas.length, camuRevoque: capas.length + 1, adobe: capas.length + 2 }
const TRAMO = 512

const suave = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const tabla = new Float32Array(4096)
{ let s = 20817; for (let i = 0; i < 4096; i++) { s = (s * 16807) % 2147483647; tabla[i] = s / 2147483647 } }
const dado = (a, b = 0, c = 0) => tabla[(a * 127 + b * 311 + c * 743 + 9973) & 4095]

// Ruido periódico de n por m celdas, calculado por filas para todo el lienzo.
function campos(N) {
  const ruido = (n, k, m = n) => {
    const out = new Float32Array(N * N), fila = new Float32Array(n + 1)
    const xi = new Uint16Array(N), xa = new Float32Array(N)
    for (let i = 0; i < N; i++) { const x = (i + .5) / N * n, q = floor(x), a = x - q; xi[i] = q; xa[i] = a * a * (3 - 2 * a) }
    for (let j = 0, p = 0; j < N; j++) {
      const y = (j + .5) / N * m, r = floor(y), b0 = y - r, b = b0 * b0 * (3 - 2 * b0), r1 = (r + 1) % m
      for (let i = 0; i < n; i++) { const a = dado(i, r, k); fila[i] = a + (dado(i, r1, k) - a) * b }
      fila[n] = fila[0]
      for (let i = 0; i < N; i++, p++) { const a = fila[xi[i]]; out[p] = a + (fila[xi[i] + 1] - a) * xa[i] }
    }
    return out
  }
  const nube = (n, k) => {
    const a = ruido(n, k), b = ruido(n * 2, k + 7), c = ruido(n * 4, k + 13)
    for (let i = 0; i < a.length; i++) a[i] = .5 * a[i] + .3 * b[i] + .2 * c[i]
    return a
  }
  return { ruido, nube }
}
// Grietas: la línea donde el ruido cruza la mitad.
const grieta = (n, ancho) => 1 - suave(0, ancho, abs(n - .5))

// Hiladas de sillares desiguales, con sus juntas ya repartidas.
const hiladas = (() => {
  const altos = [.22, .19, .24, .2, .26, .21, .23, .19, .24, .21, .21], filas = []
  let y = 0
  altos.forEach((h, j) => {
    const cortes = [], n = 6 + (j % 2)
    let s = 0
    const w = Array.from({ length: n }, (_, i) => .7 + .75 * dado(i, j, 31)), t = w.reduce((a, b) => a + b)
    for (const q of w) { cortes.push(s); s += q * 2.4 / t }
    filas.push({ y, h, cortes, giro: dado(j, 5) * 2.4 })
    y += h
  })
  return filas
})()

// Cada muestra recibe el sitio en metros y el índice del punto; devuelve luz y relieve.
const muestra = {
  bloque({ ruido, nube }) {
    const filo = ruido(60, 3), poros = ruido(150, 5), grano = ruido(190, 8), ancha = nube(5, 4)
    return (x, y, p) => {
      const f = floor(y / .2), X = x + (f % 2) * .2, k = floor(X / .4), g = grano[p] - .5
      const d = min(X - k * .4, (k + 1) * .4 - X, y - f * .2, (f + 1) * .2 - y) + .0025 * (filo[p] - .5)
      const cara = suave(.002, .012, d), poro = suave(.74, .9, poros[p])
      return [(.94 + .13 * (dado(f, k % 6, 2) - .5) + .1 * g - .16 * poro + .1 * (ancha[p] - .5)) * (.72 + .28 * cara), cara * (.82 + .1 * g) - .3 * poro]
    }
  },
  murete({ ruido, nube }) {
    const a = nube(9, 21), b = nube(31, 22), r = nube(5, 23), solo = ruido(4, 27), granos = ruido(170, 24), llanas = ruido(6, 25, 58), ancha = nube(3, 26)
    return (x, y, p) => {
      const cae = suave(.668, .69, .55 * a[p] + .45 * b[p]), raja = grieta(r[p], .005) * suave(.45, .55, solo[p]), g = granos[p] - .5, l = llanas[p] - .5
      return [.98 + .22 * (ancha[p] - .5) + .1 * g + .07 * l + .12 * (b[p] - .5) - .3 * raja, (1 - cae) * .7 + .14 * g + .15 * l - .35 * raja + .1]
    }
  },
  sillar({ ruido, nube }) {
    const canto = nube(22, 41), fino = ruido(90, 42), picado = nube(34, 43), grano = ruido(150, 45)
    return (x, y, p) => {
      let j = hiladas.length - 1
      while (j && y < hiladas[j].y) j--
      const f = hiladas[j], X = (x + f.giro) % 2.4
      let i = f.cortes.length - 1
      while (i && X < f.cortes[i]) i--
      const d = min(X - f.cortes[i], (f.cortes[i + 1] ?? 2.4) - X, y - f.y, f.y + f.h - y) + .012 * (canto[p] - .5) + .006 * (fino[p] - .5)
      const cara = suave(.004, .016, d), pica = picado[p] - .5
      const piedra = .72 + .52 * dado(i, j, 44) + .34 * pica + .12 * (grano[p] - .5)
      return [piedra * cara + (.86 + .12 * pica) * (1 - cara), cara * (.45 + .35 * suave(0, .07, d) + .5 * pica) + .06]
    }
  },
  losa({ ruido, nube }) {
    const canto = ruido(40, 61), r = nube(4, 62), solo = ruido(5, 63), granos = ruido(230, 64), manchas = nube(5, 65), hoyos = ruido(74, 67), escoba = ruido(5, 68, 210)
    return (x, y, p) => {
      const jx = abs(x / 1.5 - Math.round(x / 1.5)) * 1.5, jy = abs(y / 1.5 - Math.round(y / 1.5)) * 1.5
      const junta = 1 - suave(.004, .013, min(jx, jy) + .004 * (canto[p] - .5)), raja = grieta(r[p], .0045) * suave(.55, .62, solo[p])
      const arido = granos[p] - .5, m = manchas[p] - .5, hoyo = suave(.79, .9, hoyos[p]), e = escoba[p] - .5
      return [.98 + .36 * m + .13 * arido + .06 * e + .1 * (dado(floor(x / 1.5), floor(y / 1.5), 66) - .5) - .5 * junta - .42 * raja - .16 * hoyo, .7 + .22 * arido + .2 * m + .12 * e - .7 * junta - .5 * raja - .4 * hoyo]
    }
  },
  tierra({ ruido, nube }) {
    const finos = ruido(210, 81), grumos = nube(40, 82), vados = nube(4, 83)
    return (x, y, p) => {
      const f = finos[p] - .5, g = grumos[p] - .5, v = vados[p] - .5
      return [.97 + .15 * f + .26 * g + .3 * v, .4 + .14 * f + .3 * g + .16 * v]
    }
  },
  revoque({ ruido, nube }) {
    const granos = ruido(240, 101), llanas = nube(11, 102), r = nube(3, 103), solo = ruido(4, 104), ancha = nube(3, 105)
    return (x, y, p) => {
      const g = granos[p] - .5, l = llanas[p] - .5, raja = grieta(r[p], .0022) * suave(.55, .62, solo[p])
      return [.99 + .05 * g + .07 * l + .05 * (ancha[p] - .5) - .16 * raja, .5 + .3 * g + .8 * l - .4 * raja]
    }
  },
  teja({ ruido, nube }) {
    const musgo = nube(18, 122), grano = ruido(140, 123)
    return (x, y, p) => {
      // Canal y cobija cada 22 cm; cada hilada monta sobre la de abajo.
      const c = floor(x / .22), t = (x / .22 - c) * 2 - 1, f = floor(y / .3), b = y / .3 - f, lomo = abs(t) < .62, q = lomo ? (t / .62) ** 2 : 0
      const perfil = lomo ? sqrt(1 - q) : -.35 * sqrt(max(0, 1 - ((abs(t) - 1) / .38) ** 2)), corte = suave(0, .06, b - (lomo ? .05 * (1 - q) : .05))
      const tono = dado(c + (lomo ? 0 : 9), f, 121) - .5
      return [(1.02 + .34 * tono + .16 * (musgo[p] - .5) + .1 * (grano[p] - .5) - (lomo ? .16 * suave(.42, .62, abs(t)) : .34)) * (.5 + .5 * corte), .4 + .45 * perfil + .16 * (1 - b) * corte]
    }
  },
  // Gambote de Oruro: hilada de 12,5 cm, mortero ancho y piezas mal cocidas.
  ladrillo({ ruido, nube }) {
    const canto = ruido(90, 161), grano = ruido(200, 162), picado = nube(26, 163), ancha = nube(4, 164)
    return (x, y, p) => {
      const f = floor(y / .125), X = x + (f % 2) * .125, k = floor(X / .25), d = min(X - k * .25, (k + 1) * .25 - X, y - f * .125, (f + 1) * .125 - y) - .006 + .008 * (canto[p] - .5)
      const cara = suave(0, .006, d), g = grano[p] - .5, q = picado[p] - .5, tono = dado(f, k % 8, 165)
      const barro = .72 + .5 * tono + .14 * g + .26 * q - (tono > .9 ? .5 : 0)
      return [(barro * cara + (1.02 + .16 * g + .1 * q) * (1 - cara)) * (1 + .12 * (ancha[p] - .5)), cara * (.62 + .24 * q + .1 * g) + .12 + .1 * g * (1 - cara)]
    }
  },
  calamina({ ruido, nube }) {
    const lluvia = ruido(70, 142, 3), ancha = nube(6, 143)
    return (x, y, p) => {
      const o = cos(x / .08 * 2 * PI), solape = 1 - suave(.004, .014, abs(x / .8 - Math.round(x / .8)) * .8 - .002), testa = 1 - suave(.004, .02, min(y, 2.4 - y))
      const cx = abs(x / .16 - floor(x / .16) - .5) * .16, cy = abs(y / .8 - floor(y / .8) - .5) * .8, clavo = 1 - suave(.006, .011, hypot(cx, cy))
      return [1 + .1 * o + .12 * (dado(floor(x / .8), 3, 141) - .5) + .16 * (lluvia[p] - .5) + .12 * (ancha[p] - .5) - .34 * solape - .3 * testa - .45 * clavo, .5 + .45 * o + .1 * solape + .2 * clavo]
    }
  },
}

// Piedrecillas de la playa de vías, cada una con su lomo iluminado.
function guijarros(luz, alto, n) {
  const m = medidas[M.tierra]
  for (let k = 0; k < 2600; k++) {
    const r = (.006 + .026 * dado(k, 1, 9) ** 5) * n / m, X = dado(k, 2, 9) * n, Y = dado(k, 3, 9) * n, t = dado(k, 4, 9), q = .7 + .6 * dado(k, 5, 9), R = Math.ceil(r + 1)
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const d = hypot(i * q, j) / max(.75, r)
      if (d > 1.35) continue
      const p = (((floor(Y) + j) % n + n) % n) * n + ((floor(X) + i) % n + n) % n
      if (d < 1) { luz[p] = luz[p] * .2 + .8 * (.78 + .5 * t); alto[p] = max(alto[p], .45 + .5 * sqrt(1 - d * d)) } else luz[p] *= .84
    }
  }
}

function hornear(n, canales) {
  // Sin relieve (teléfono) basta un canal: lo saltado va ya en la luz.
  const datos = new Uint8Array(n * n * canales * capas.length), luz = new Float32Array(n * n), alto = new Float32Array(n * n), tejido = campos(n)
  capas.forEach((nombre, capa) => {
    const f = muestra[nombre](tejido), m = medidas[capa]
    for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k++) {
      const u = (i + .5) / n, v = (j + .5) / n, [a, b] = f(u * m, v * m, k)
      luz[k] = a; alto[k] = b
    }
    if (nombre === 'tierra') guijarros(luz, alto, n)
    const mella = [0, .4, .22, 0, 0, 0, 0, 0, .1][capa]
    for (let k = 0, o = capa * n * n * canales; k < n * n; k++) {
      const h = min(255, max(0, alto[k] * 200 + 20))
      if (canales > 1) { datos[o++] = min(255, max(0, luz[k] * 128)); datos[o++] = h } else datos[o++] = min(255, max(0, luz[k] * 128 * (1 - mella * (1 - suave(43, 84, h)))))
    }
  })
  return datos
}

function cargar() {
  const lado = isPhone() ? 128 : isCoarse() ? 256 : 512
  const canales = isPhone() ? 1 : 2
  const mapa = new T.DataArrayTexture(hornear(lado, canales), lado, lado, capas.length)
  mapa.format = canales > 1 ? T.RGFormat : T.RedFormat
  mapa.wrapS = mapa.wrapT = T.RepeatWrapping
  mapa.magFilter = T.LinearFilter
  mapa.minFilter = T.LinearMipmapLinearFilter
  mapa.generateMipmaps = true
  mapa.anisotropy = isPhone() ? 2 : 8
  mapa.unpackAlignment = 1
  mapa.needsUpdate = true
  // Nubes grandes: manchas del camuflaje, polvo y descolorido de cada tramo.
  const g = new Uint8Array(64 * 64 * 4)
  for (let i = 0; i < g.length; i++) g[i] = tabla[(i * 7 + (i >> 8) * 13) & 4095] * 255
  const nubes = new T.DataTexture(g, 64, 64)
  nubes.wrapS = nubes.wrapT = T.RepeatWrapping
  nubes.magFilter = nubes.minFilter = T.LinearFilter
  nubes.needsUpdate = true
  return [mapa, nubes]
}

const porMedida = (lista) => lista.map((m, i) => (i < lista.length - 1 ? `capa<${i}.5?${m.toFixed(4)}:` : m.toFixed(4))).join('')

// Añade las muestras al material de las fachadas de cada celda: una coordenada
// mayor que las del atlas las distingue, y no hace falta otra malla. La textura
// se hornea la primera vez que una celda la pide.
export function conNorte(mat) {
  const vacio = new T.DataArrayTexture(new Uint8Array(2 * capas.length), 1, 1, capas.length)
  vacio.format = T.RGFormat
  vacio.unpackAlignment = 1
  vacio.needsUpdate = true
  const mapa = { value: vacio }, nubes = { value: null }
  mat.userData.cargarNorte = () => { if (mapa.value === vacio) { [mapa.value, nubes.value] = cargar(); vacio.dispose() } }
  const previo = mat.onBeforeCompile, clave = mat.customProgramCacheKey()
  mat.onBeforeCompile = (shader, renderer) => {
    previo.call(mat, shader, renderer)
    Object.assign(shader.uniforms, { norteMapa: mapa, norteNubes: nubes })
    shader.vertexShader = 'varying float sobreSuelo;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsobreSuelo=position.y;')
    shader.fragmentShader = `
      precision highp sampler2DArray;
      uniform sampler2DArray norteMapa;
      uniform sampler2D norteNubes;
      varying float sobreSuelo;
      vec4 nubeNorte(vec2 p){
        vec2 i=floor(p),f=p-i;
        f=f*f*(3.-2.*f);
        return texture2D(norteNubes,(i+f+.5)/64.);
      }
      float mancha(float n,float corte){
        float w=max(fwidth(n),.004);
        return smoothstep(corte-w,corte+w,n);
      }
    ` + shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nif(vMapUv.x>64.)diffuseColor.rgb=vec3(1.);').replace('#include <alphamap_fragment>', `
      bool enMetros=vMapUv.x>64.;
      vec3 sitio=vec3(0.);
      vec2 pieza=vec2(0.);
      float hondo=0.;
      if(enMetros){
      float clase=floor(vMapUv.x/${TRAMO}.);
      vec2 lugar=vec2(vMapUv.x-clase*${TRAMO}.,vMapUv.y-64.);
      float crudo=step(${M.adobe}.-.5,clase);
      float camu=step(${M.camuBloque}.-.5,clase)-crudo;
      float capa=crudo>.5?${M.ladrillo}.:camu>.5?(clase>${M.camuRevoque}.-.5?${M.revoque}.:0.):clase;
      float medida=${porMedida(medidas)};
      hondo=${porMedida(relieves)};
      sitio=vec3(lugar/medida,capa);
      pieza=texture(norteMapa,sitio).rg;
      // El revoque marcado llega ya desgastado por patina.js.
      bool gastado=fCara.w>13.5;
      vec3 tinte=gastado?diffuseColor.rgb:vColor.rgb;
      vec4 ancha=nubeNorte(lugar*.31+capa*7.3);
      vec4 media=nubeNorte(lugar*1.7+vec2(9.1,capa*3.1));
      if(camu>.5){
        vec2 q=lugar*vec2(1.75,2.35)+.42*(nubeNorte(lugar*3.7).ba-.5);
        vec4 a=nubeNorte(q),b=nubeNorte(q*1.07+vec2(31.4,17.7));
        vec4 c=nubeNorte(q*2.6+vec2(5.2,3.9));
        // Cuatro pinturas: ocre, crema, pardo y negro, con el brillo del tinte.
        float brillo=dot(tinte,vec3(.36,.54,.1))/.307;
        vec3 k=tinte*vec3(.82,.8,.86);
        k=mix(k,vec3(.68,.53,.29)*brillo,mancha(a.r*.8+c.r*.2,.56));
        k=mix(k,vec3(.125,.056,.027)*brillo,mancha(a.g*.8+c.g*.2,.55));
        k=mix(k,vec3(.018,.015,.013)*brillo,mancha(b.b*.8+c.b*.2,.605));
        // De canto o a lo lejos las manchas no caben: queda su tono medio.
        tinte=mix(k,vec3(.29,.185,.087)*brillo,smoothstep(.22,.8,length(fwidth(lugar*vec2(1.75,2.35)))));
      }
      // Lo que ha saltado deja ver el mortero; en la piedra, la junta.
      float roto=capa<.5?.0:capa<1.5?1.:capa<2.5?.55:0.;
      roto*=${isPhone() ? '0.' : '1.-smoothstep(.17,.33,pieza.g)'};
      tinte=mix(tinte,vec3(.36,.325,.285),roto*.72);
      if(capa>1.5&&capa<2.5)tinte*=mix(vec3(1.05,1.,.93),vec3(.95,1.,1.08),media.g);
      if(capa>6.5&&capa<7.5)tinte=mix(tinte,tinte*vec3(1.02,.68,.5),smoothstep(.56,.8,ancha.b*.7+media.r*.3)*.5);
      float paredes=!gastado&&(capa<2.5||(capa>4.5&&capa<5.5)||capa>7.5)?1.:0.;
      // Barro cocido terroso, como la celda del centro; el mortero es gris.
      if(crudo>.5)tinte*=(.86+.28*media.g)*mix(vec3(1.05,.98,.93),vec3(.95,1.01,1.06),ancha.b)*mix(.5,1.,smoothstep(.2,.42,pieza.g));
      else if(capa>7.5)tinte=mix(tinte,dot(tinte,vec3(.3,.55,.15))*vec3(1.62,.89,.61),.55)*(.8+.42*media.g)*mix(vec3(1.08,.97,.9),vec3(.92,1.03,1.12),ancha.b);
      if(capa>7.5&&crudo<.5)tinte=mix(vec3(dot(tinte,vec3(.36,.4,.24)))*vec3(1.12,1.04,.94),tinte,${isPhone() ? '.9' : 'smoothstep(.2,.42,pieza.g)'});
      tinte*=pieza.r*1.992;
      tinte*=.93+.14*ancha.r;
      // Salpicadura del pie: irregular y sólo en lo que toca el suelo.
      float pie=1.-smoothstep(.02,.2+.42*ancha.g,sobreSuelo+.16*(media.b-.5));
      tinte=mix(tinte,tinte*vec3(.62,.56,.49)+vec3(.022,.017,.011),pie*paredes*.72);
      diffuseColor.rgb=tinte;
      }
      #include <alphamap_fragment>
    `)
    if (!isPhone()) shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `
      #include <normal_fragment_maps>
      if(enMetros){
        vec2 dx=dFdx(sitio.xy),dy=dFdy(sitio.xy);
        vec2 dh=vec2(texture(norteMapa,vec3(sitio.xy+dx,sitio.z)).g,texture(norteMapa,vec3(sitio.xy+dy,sitio.z)).g)-pieza.g;
        dh*=hondo*1.275;
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
        vec3 r1=cross(py,normal),r2=cross(normal,px);
        float det=dot(px,r1);
        normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));
      }
    `)
  }
  mat.customProgramCacheKey = () => clave + '-norte'
  mat.addEventListener('dispose', () => { mapa.value.dispose(); nubes.value?.dispose() })
  return mat
}

const tinta = new T.Color(), marca = 2 * (REVOQUE >>> 24)
const resta = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

// Lote de la celda que se está levantando (cityCore.js). Fuera de ella no hay
// material de fachadas y quien dibuja pone un color liso.
let abierto = null
export const abrirNorte = (lote) => { abierto = lote }
export const loteNorte = () => abierto

// Cuadrilátero en coordenadas del mundo: a→b es la hilada y d queda arriba.
// col admite un color o uno por vértice; s0 y y0 desplazan la muestra. Con una
// lista en s0 las coordenadas de la muestra se dan hechas. Un nombre en lugar
// del material toma esa celda del atlas del centro (cristal, visillo, cortina…).
export function cara(lote, a, b, c, d, material, col, s0 = 0, y0 = 0) {
  const u = resta(b, a), L = sqrt(punto(u, u)) || 1, w = resta(d, a), e = u.map((q) => q / L), k = punto(w, e), v = w.map((q, i) => q - e[i] * k), H = sqrt(punto(v, v)) || 1
  const n = lote.p.length / 3, base = material * TRAMO + 128, celda = swatches[material]
  const suma = material === M.revoque && L > .9 && H > 1.5 && abs(v[1]) > .9 * H ? marca : 0
  ;[a, b, c, d].forEach((p, i) => {
    const r = resta(p, a)
    lote.p.push(...p)
    if (celda) lote.u.push(celda[i === 1 || i === 2 ? 1 : 0], celda[i > 1 ? 3 : 2])
    else if (Array.isArray(s0)) lote.u.push(base + 256 + s0[i][0], 320 + s0[i][1])
    else lote.u.push(base + s0 + punto(r, e), 64 + y0 + punto(r, v) / H)
    tinta.set(Array.isArray(col) ? col[i] : col)
    lote.c.push(tinta.r + suma, tinta.g, tinta.b)
  })
  lote.i.push(n, n + 1, n + 2, n, n + 2, n + 3)
  lote.metros = true
}

// Paño de una fachada (alzado.js) entre a0 y a1.
export function pared(g, a0, a1, y0, y1, d, material, col) {
  if (a1 - a0 < .02 || y1 - y0 < .02) return
  if (!abierto) return g.panel((a0 + a1) / 2, (y0 + y1) / 2, d, a1 - a0, y1 - y0, col)
  cara(abierto, g.pt(a0, y0, d), g.pt(a1, y0, d), g.pt(a1, y1, d), g.pt(a0, y1, d), material, col, a0 + g.p.s0 % 60, y0)
}
// Trozo de aparejo de adobe con cualquier contorno: la hilada del ladrillo
// estirada a la medida del bloque de barro.
export function adobes(g, puntos, col) {
  const p = puntos.map((q) => g.pt(...q))
  if (!abierto) return g.quad(...puntos, col)
  cara(abierto, ...p, M.adobe, col, puntos.map(([a, y]) => [(a + g.p.s0 % 60) / 1.55, y / 1.3]))
}
// Pilar de fachada: frente, dos lados y dorso.
export function pilar(g, a, l, y0, y1, d0, d1, material, col) {
  if (!abierto) return g.box(a, (y0 + y1) / 2, (d0 + d1) / 2, l, y1 - y0, d1 - d0, col)
  const p = (s, y, d) => g.pt(a + s * l / 2, y, d), lado = matiz(col, .92), v = a * 3.1
  for (const [s, d, S, D, c] of [[-1, d1, 1, d1, col], [1, d1, 1, d0, lado], [1, d0, -1, d0, lado], [-1, d0, -1, d1, lado]]) cara(abierto, p(s, y0, d), p(S, y0, D), p(S, y1, D), p(s, y1, d), material, c, v % 40, y0)
}

export const matiz = (c, k) => tinta.set(c).multiplyScalar(k).getHex()

// Piezas de un paseo (jardinesNorte.js) con estos materiales.
export function piezas({ muestra: poner, paño }) {
  const caraP = (a, b, c, d, material, col, s0, y0) => poner(material, [a, b, c, d], col, s0, y0)
  // Prisma sin base. abajo oscurece el pie; caras elige frente, dorso, lados y tapa.
  const prisma = (s, y0, d, l, h, f, material, col, { giro = 0, abajo = 1, tapa = material, colTapa = col, s0 = s * 1.7, caras = 'fdlrt' } = {}) => {
    const C = cos(giro), S = sin(giro), p = (u, y, v) => [s + u * C + v * S, y, d - u * S + v * C], x = l / 2, z = f / 2, y1 = y0 + h
    const bajo = abajo === 1 ? col : matiz(col, abajo), cs = [bajo, bajo, col, col]
    if (caras.includes('f')) caraP(p(-x, y0, z), p(x, y0, z), p(x, y1, z), p(-x, y1, z), material, cs, s0, y0)
    if (caras.includes('d')) caraP(p(x, y0, -z), p(-x, y0, -z), p(-x, y1, -z), p(x, y1, -z), material, cs, s0 + 40, y0)
    if (caras.includes('r')) caraP(p(x, y0, z), p(x, y0, -z), p(x, y1, -z), p(x, y1, z), material, cs, s0 + l, y0)
    if (caras.includes('l')) caraP(p(-x, y0, -z), p(-x, y0, z), p(-x, y1, z), p(-x, y1, -z), material, cs, s0 - f, y0)
    if (caras.includes('t')) caraP(p(-x, y1, z), p(x, y1, z), p(x, y1, -z), p(-x, y1, -z), tapa, colTapa, s0, 20 + d)
  }
  // Murete corrido sobre una línea [s,d]: el exterior queda a la izquierda del
  // avance. col da el tinte de cada tramo; dentro, hasta dónde baja la cara interior.
  const muro = (pts, { y0 = 0, h, f, col, material = M.murete, dentro = h - .12, pie = .9, tapa, s0 = 0 }) => {
    const n = pts.length - 1, cerrado = hypot(pts[0][0] - pts[n][0], pts[0][1] - pts[n][1]) < 1e-6
    const dir = pts.slice(1).map(([a, b], i) => { const u = a - pts[i][0], v = b - pts[i][1], l = hypot(u, v) || 1; return [u / l, v / l, l] })
    // Inglete de cada vértice: normal media, alargada para no estrechar la esquina.
    const N = pts.map((_, i) => {
      const a = dir[i ? i - 1 : cerrado ? n - 1 : 0], b = dir[i < n ? i : cerrado ? 0 : n - 1], u = -(a[1] + b[1]), v = a[0] + b[0], q = 2 / max(.5, u * u + v * v)
      return [u * q, v * q]
    })
    const e = f / 2, en = (i, o, y) => [pts[i][0] + N[i][0] * o, y, pts[i][1] + N[i][1] * o]
    let s = s0
    for (let i = 0; i < n; i++) {
      const c = typeof col === 'function' ? col(i) : col, bajo = matiz(c, pie), alto = y0 + h
      caraP(en(i, e, y0), en(i + 1, e, y0), en(i + 1, e, alto), en(i, e, alto), material, [bajo, bajo, c, c], s, y0)
      if (tapa) {
        const q = typeof tapa.col === 'function' ? tapa.col(i) : tapa.col, o = e + (tapa.vuelo ?? .03), y1 = alto + tapa.h
        caraP(en(i, o, alto), en(i + 1, o, alto), en(i + 1, o, y1), en(i, o, y1), material, q, s, 7)
        caraP(en(i, o, y1), en(i + 1, o, y1), en(i + 1, -o, y1), en(i, -o, y1), material, q, s, 7 + tapa.h)
        if (y1 - dentro > .09) caraP(en(i + 1, -o, dentro), en(i, -o, dentro), en(i, -o, y1), en(i + 1, -o, y1), material, matiz(q, .86), s, 7)
      } else {
        const q = matiz(c, 1.06)
        caraP(en(i, e, alto), en(i + 1, e, alto), en(i + 1, -e, alto), en(i, -e, alto), material, q, s, y0 + h)
        caraP(en(i + 1, -e, dentro), en(i, -e, dentro), en(i, -e, alto), en(i + 1, -e, alto), material, matiz(c, .86), s, 7)
      }
      s += dir[i][2]
    }
  }
  // Como caja(), con muestra y sin base.
  const caja = (s, y, d, l, h, f, col, material = M.revoque, giro = 0) => prisma(s, y - h / 2, d, l, h, f, material, col, { giro })
  // Suelo sobre un contorno cualquiera, con la muestra continua de lado a lado.
  // Sin material (céspedes) queda liso, en el lote común.
  const piso = (pts, y, material, col) => {
    const v = pts.map(([a, b]) => new T.Vector2(a, b))
    for (const t of T.ShapeUtils.triangulateShape(v, [])) {
      const [a, b, c] = t.map((i) => v[i]), giro = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x), q = giro < 0 ? [a, b, c, c] : [a, c, b, b]
      const r = q.map((p) => [p.x, y, p.y])
      if (material == null) paño(...r, col)
      else caraP(...r, material, col, q.map((p) => [p.x, p.y]))
    }
  }
  // Lámina vertical de w por h centrada en c. eje dice hacia dónde mira ('s' o
  // 'd') y k su sentido; plano es la cara del muro y vuela lo que sobresale.
  const lamina = (eje, k, plano, c, y, w, h, vuela, material, col, s0) => {
    const p = (q, v) => (eje === 'd' ? [c + k * q * w / 2, y + v * h / 2, plano + k * vuela] : [plano + k * vuela, y + v * h / 2, c - k * q * w / 2])
    caraP(p(-1, -1), p(1, -1), p(1, 1), p(-1, 1), material, col, s0, y)
  }
  // Las cuatro caras de una garita o de una torre.
  const garita = (s, d, l, f, y1, material, col, zocalo = .36) => {
    prisma(s, zocalo, d, l, y1 - zocalo, f, material, col, { s0: s * 2.3 + 11 })
    prisma(s, 0, d, l + .03, zocalo, f + .03, M.bloque, 0x2b2723)
  }
  return { cara: caraP, prisma, muro, caja, piso, lamina, garita }
}
