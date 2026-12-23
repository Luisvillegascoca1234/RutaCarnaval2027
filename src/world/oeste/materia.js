import * as T from 'three'
import { isCoarse, isPhone } from '../gpuMemory'
import { altitude } from '../grade'
import { arranque, centroFaro, giroFaro } from '../pisoConchupata'

// Acabado por materia para las mallas de color liso del oeste: la clase viaja en
// el alfa del color de vértice, que el empaquetado ya reservaba y no se usaba,
// y el sombreador dibuja junta, veta, grano y desgaste en metros. Sólo cuesta
// una textura de ruido compartida.
export const CAL = 1,
  CANTERA = 2,
  MOLDURA = 3,
  ROSA = 4,
  SILLAR = 5,
  GRANITO = 6,
  MADERA = 7,
  CHAPA = 8,
  BRONCE = 9,
  ROCA = 10,
  HORMIGON = 11,
  PINTURA = 12,
  ASFALTO = 13,
  DAMERO = 14,
  OCTAVO = 15,
  LADRILLO = 16,
  TIERRA = 17,
  ESTUCO = 18,
  PIEDRA = 19,
  ADOBE = 20,
  MORTERO = 21,
  CALAMINA = 22,
  TEJA = 23,
  LABRADA = 24,
  ROMBO = 25,
  AGUA = 26,
  // Madera tendida: la veta corre a lo largo de x o de z.
  TABLA_X = 27,
  TABLA_Z = 28

const { floor, abs, min, max, sqrt, round } = Math
const suave = (t) => t * t * (3 - 2 * t)

function dado(semilla) {
  let s = semilla >>> 0
  return () => (s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296
}

// Ruido de valor que cierra en `periodo` celdas.
function celdas(periodo, azar) {
  const v = new Float32Array(periodo * periodo)
  for (let i = 0; i < v.length; i++) v[i] = azar()
  return (x, y) => {
    const ix = floor(x),
      iy = floor(y),
      fx = suave(x - ix),
      fy = suave(y - iy)
    const a = ((ix % periodo) + periodo) % periodo,
      b = (a + 1) % periodo,
      c = (((iy % periodo) + periodo) % periodo) * periodo,
      d = ((((iy + 1) % periodo) + periodo) % periodo) * periodo
    return (v[c + a] * (1 - fx) + v[c + b] * fx) * (1 - fy) + (v[d + a] * (1 - fx) + v[d + b] * fx) * fy
  }
}
function fractal(periodo, octavas, azar) {
  const capas = Array.from({ length: octavas }, (_, i) => celdas(periodo << i, azar))
  return (u, v) => {
    let s = 0,
      peso = 0.5,
      total = 0
    for (let i = 0; i < octavas; i++) {
      const p = periodo << i
      s += capas[i](u * p, v * p) * peso
      total += peso
      peso *= 0.52
    }
    return s / total
  }
}

function comoTextura(datos, ancho, alto, srgb) {
  const t = new T.DataTexture(datos, ancho, alto, T.RGBAFormat)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.magFilter = T.LinearFilter
  t.minFilter = T.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.anisotropy = isPhone() ? 2 : 8
  if (srgb) t.colorSpace = T.SRGBColorSpace
  t.needsUpdate = true
  // Una vez en la tarjeta, la copia de memoria sobra.
  t.onUpdate = () => {
    t.image.data = null
  }
  return t
}

let ruido = null,
  usos = 0
// r: grano; g: nubes medias; b: grieta fina; a: mancha amplia.
function granoCompartido() {
  usos++
  if (ruido) return ruido
  const n = isPhone() ? 128 : 256
  const azar = dado(70719)
  const nubes = fractal(8, isPhone() ? 4 : 5, azar),
    red = fractal(5, 4, azar),
    mancha = fractal(3, 4, azar)
  const d = new Uint8Array(n * n * 4)
  const estirar = (v, c) => max(0, min(255, round(255 * (0.5 + (v - 0.5) * c))))
  for (let y = 0, k = 0; y < n; y++)
    for (let x = 0; x < n; x++, k += 4) {
      const u = x / n,
        v = y / n
      d[k] = floor(azar() * 256)
      d[k + 1] = estirar(nubes(u, v), 1.9)
      d[k + 2] = round(255 * max(0, 1 - abs(red(u, v) - 0.5) * 26))
      d[k + 3] = estirar(mancha(u, v), 2)
    }
  return (ruido = comoTextura(d, n, n, false))
}
function soltarGrano() {
  if (--usos > 0 || !ruido) return
  ruido.dispose()
  ruido = null
}

const vertice = /* glsl */ `
varying vec3 vSitio;
varying vec3 vCara;
#ifdef MATERIA_TRAMA
varying vec2 vTrama;
#endif
#ifdef MATERIA_INSTANCIA
attribute float clase;
varying float vClase;
#endif
#ifdef MATERIA_COTA
varying float vAlto;
uniform float uCuesta;
#endif
`
const situar = /* glsl */ `
#include <begin_vertex>
#ifdef USE_INSTANCING
  vSitio = (instanceMatrix * vec4(transformed, 1.)).xyz;
  vCara = mat3(instanceMatrix) * normal;
#else
  vSitio = transformed;
  vCara = normal;
#endif
#ifdef MATERIA_TRAMA
  vTrama = uv;
#endif
#ifdef MATERIA_INSTANCIA
  vClase = clase;
#endif
#ifdef MATERIA_COTA
  // En cuesta la malla guarda alturas sobre el terreno (grade.js); las hiladas van a nivel.
  vAlto = transformed.y;
  if (uCuesta > .5) vSitio.y += westGradeAlt((modelMatrix * vec4(transformed, 1.)).xz);
#endif
`

const comun = /* glsl */ `
varying vec3 vSitio;
varying vec3 vCara;
#ifdef MATERIA_TRAMA
varying vec2 vTrama;
#endif
#ifdef MATERIA_INSTANCIA
varying float vClase;
#endif
#ifdef MATERIA_COTA
varying float vAlto;
uniform sampler2D uPiedra;
#endif
uniform sampler2D uGrano;
uniform vec4 uAltos; // pie, cornisa alta, cornisa baja, fuerza del desgaste
float alturaM = 0.;
float azarM(vec2 p) {
  p = fract(p * vec2(.1031, .1173));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x * 7.13);
}
// Raya de medio ancho w a distancia d, sin parpadeo cuando no llega al píxel.
float rayaM(float d, float w, float px) {
  float f = max(px, .0004);
  return (1. - smoothstep(w - f * .5, w + f * .5, d)) * clamp(w * 2.4 / f, 0., 1.);
}
vec4 ruidoM(vec2 p, vec2 dx, vec2 dy, vec2 k) {
  return textureGrad(uGrano, p * k, dx * k, dy * k);
}
`

// Cada rama son 30 ms de compilación en Windows, se use o no: fuera las que un
// programa no puede encontrarse. Las piezas repetidas sólo reciben las clases de
// `clasePieza`; pintura, asfalto y losetas de dibujo se piden siempre con clase fija.
const materia = /* glsl */ `
{
#if defined(MATERIA_FIJA)
  int clase = MATERIA_FIJA;
#elif defined(MATERIA_INSTANCIA)
  int clase = int(vClase + .5);
#elif defined(USE_COLOR_ALPHA)
  int clase = int(vColor.a * 255. + .5);
#else
  int clase = 0;
#endif
#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
  diffuseColor.rgb *= vColor.rgb;
#endif
  if (clase > 0 && clase < 40) {
    vec3 c = diffuseColor.rgb;
    vec3 cara = normalize(vCara);
    // Se despliega cada cara sobre su propio plano, girando a saltos de 22,5°.
    bool llano = abs(cara.y) > .72;
    vec2 tg = vec2(1., 0.);
    if (!llano) {
      float giro = floor(atan(cara.x, cara.z) * 2.5464791 + .5) * .39269908;
      tg = vec2(cos(giro), -sin(giro));
    }
    vec3 px3 = dFdx(vSitio), py3 = dFdy(vSitio);
    vec2 p, dx, dy;
#ifdef MATERIA_TRAMA
    p = vTrama; dx = dFdx(p); dy = dFdy(p);
#else
    if (llano) { p = vSitio.xz; dx = px3.xz; dy = py3.xz; }
    else {
      p = vec2(dot(vSitio.xz, tg), vSitio.y);
      dx = vec2(dot(px3.xz, tg), px3.y);
      dy = vec2(dot(py3.xz, tg), py3.y);
    }
#endif
    vec2 paso = abs(dx) + abs(dy);
    float px = max(paso.x, paso.y);
    float cerca = 1. - smoothstep(.006, .03, px);
    vec4 fino = ruidoM(p, dx, dy, vec2(1.37));
    vec4 medio = ruidoM(p + 3.1, dx, dy, vec2(.31));
    vec4 lejos = ruidoM(p.yx + 7.7, dx.yx, dy.yx, vec2(.071));
    float nube = medio.g - .5, mancha = lejos.a - .5, grano = fino.r - .5, poro = fino.g - .5;
#ifdef MATERIA_COTA
    float alto = vAlto;
#else
    float alto = vSitio.y - uAltos.x;
#endif
    float uso = uAltos.w;

    if (clase == ${CAL}) {
      c *= 1. + nube * .085 + mancha * .1 + poro * .07 + grano * .05 * cerca;
      c = mix(c, c * vec3(.84, .77, .64), clamp(smoothstep(.02, .34, mancha + nube * .5) * .24 * uso, 0., 1.));
      // Fisuras sólo donde el revoque trabaja.
      float fis = smoothstep(.45, 1., medio.b) * smoothstep(.0, .22, lejos.g - .5) * smoothstep(.02, .004, px);
      c *= 1. - fis * .3 * uso;
      if (!llano) {
        // El agua escurre bajo cornisas; el polvo salta desde el suelo.
        float chorro = ruidoM(vec2(p.x, 3.), dx, vec2(0.), vec2(.63, .37)).g * .6
                     + ruidoM(vec2(p.x, 9.), dx, vec2(0.), vec2(.17, .37)).a * .7 - .5;
        float a1 = uAltos.y - vSitio.y, a2 = uAltos.z - vSitio.y;
        float bajo = max(a1 > 0. ? 1. - smoothstep(.1, 1.1 + chorro * 3.2, a1) : 0.,
                         a2 > 0. ? 1. - smoothstep(.05, .5 + chorro * 1.9, a2) : 0.);
        c = mix(c, c * vec3(.62, .58, .52), bajo * smoothstep(.05, .42, chorro + nube * .3) * .62 * uso);
        float roce = 1. - smoothstep(.0, .95 + nube * 1.1, alto);
        c = mix(c, c * vec3(.68, .58, .46), clamp(roce, 0., 1.) * .62 * uso);
      }
      alturaM = nube * .0062 + poro * .0016 + grano * .0005 * cerca - fis * .0012;
    }
#ifndef MATERIA_INSTANCIA
    else if (clase <= ${ROSA}) {
      // Cantera labrada: hiladas en pilastras, tizones en cornisas.
      bool rosa = clase == ${ROSA};
      float junta = 0., bloque = 0.;
      if (clase == ${CANTERA} || rosa) {
        float f = (vSitio.y - .84) / .528;
        bloque = floor(f);
        junta = llano ? 0. : rayaM((.5 - abs(fract(f) - .5)) * .528, .0035, px);
      } else {
        float f = p.x / .93;
        bloque = floor(f) + 40.;
        junta = llano ? 0. : rayaM((.5 - abs(fract(f) - .5)) * .93, .003, px);
      }
      float tono = azarM(vec2(bloque * 3.7 + 11., floor(p.x / 2.6) + 5.)) - .5;
      c *= 1. + tono * (rosa ? .2 : .17);
      c *= mix(vec3(1.), rosa ? vec3(1.06, .97, .92) : vec3(1.05, .98, .88), tono + .5);
      c *= 1. + nube * .18 + mancha * .15 + poro * .2 + grano * .16 * cerca;
      // Coqueras y descamación de la arenisca.
      float hoyo = smoothstep(.1, .5, poro + grano * .2 * cerca) * smoothstep(-.2, .3, nube);
      c *= 1. - hoyo * (rosa ? .3 : .2);
      if (rosa) {
        c = mix(c, vec3(dot(c, vec3(.3, .5, .2))) * vec3(1.1, .98, .9), .42);
        c *= 1. + smoothstep(-.1, .45, nube + mancha * .7) * .14;
        c = mix(c, c * vec3(.62, .58, .56), smoothstep(-.05, .4, lejos.g - .5) * .2);
      }
      // Polvo sobre las repisas, hollín bajo ellas.
      c = mix(c, c * vec3(.5, .47, .45), smoothstep(-.35, -.8, cara.y) * .6 * uso);
      if (cara.y > .72) c = mix(c, vec3(.36, .31, .245), (.34 + nube * .5) * uso);
      float suciedad = 1. - smoothstep(0., 1.3 + nube * 1.4, alto);
      c = mix(c, c * vec3(.6, .55, .5), clamp(suciedad, 0., 1.) * .5 * uso);
      c = mix(c, vec3(.40, .35, .28), junta * (rosa ? .55 : .5));
      alturaM = nube * .008 + poro * .0036 + grano * .0012 * cerca - hoyo * .0018 - junta * .004;
    } else if (clase == ${SILLAR}) {
      // Sillar almohadillado con margen liso y llaga clara.
      const vec2 lado = vec2(.58, .335);
      vec2 q = p / lado;
      float fila = floor(q.y);
      q.x += .5 * mod(fila, 2.) + (azarM(vec2(fila, 2.)) - .5) * .22;
      vec2 cel = vec2(floor(q.x), fila), f = fract(q) - .5;
      vec2 b = (.5 - abs(f)) * lado;
      float borde = min(b.x, b.y);
      float t1 = azarM(cel + 3.), t2 = azarM(cel.yx + 19.);
      vec3 pieza = mix(vec3(.31, .285, .24), vec3(.245, .25, .225), smoothstep(.2, .8, t1));
      pieza = mix(pieza, vec3(.33, .265, .22), step(.82, t2) * .7);
      c = mix(c, pieza, .72) * (.86 + t2 * .3);
      float junta = rayaM(borde, .008, px);
      float lomo = smoothstep(.03, .05, borde);
      float bruto = nube * .7 + poro * 1.1 + grano * .5 * cerca;
      c *= 1. + mancha * .24 + bruto * mix(.12, .34, lomo);
      c *= mix(1., 1.1, rayaM(abs(borde - .024), .014, px) * .7);
      c = mix(c, vec3(.44, .39, .315) * (1. + poro * .3), junta * .85);
      float sucio = 1. - smoothstep(0., .75 + nube, alto);
      c = mix(c, c * vec3(.62, .57, .5), clamp(sucio, 0., 1.) * .55 * uso);
      alturaM = lomo * (.012 + bruto * .008) - junta * .006;
    } else if (clase == ${GRANITO}) {
      // Granito flameado: sal y pimienta, piezas de 1,2 m y polvo en el rincón.
      float hilada = llano ? floor(p.y / .4) : floor(vSitio.y / .135);
      float f = p.x / 1.2 + azarM(vec2(hilada, 4.));
      float junta = rayaM((.5 - abs(fract(f) - .5)) * 1.2, .0022, px);
      float tono = azarM(vec2(floor(f), hilada)) - .5;
      vec4 sal = ruidoM(p, dx, dy, vec2(2.9));
      c *= 1.3 + tono * .42 + nube * .2 + mancha * .2;
      float claro = smoothstep(.7, .95, sal.r), oscuro = smoothstep(.32, .06, sal.r);
      c = mix(c, vec3(.3, .3, .31), claro * .5 * cerca);
      c = mix(c, vec3(.02, .021, .024), oscuro * .5 * cerca);
      c = mix(c, vec3(.27, .235, .19), clamp((llano ? .1 : .05) + nube * .16 + mancha * .12, 0., .3) * uso);
      c = mix(c, vec3(.05, .05, .052), junta * .7);
      alturaM = sal.g * .0012 + sal.r * .0004 * cerca - junta * .003;
    } else if (clase == ${MADERA} || clase == ${TABLA_X} || clase == ${TABLA_Z}) {
      bool gira = clase == ${TABLA_X} || (clase == ${TABLA_Z} && !llano);
      vec2 h = gira ? p.yx : p, hx = gira ? dx.yx : dx, hy = gira ? dy.yx : dy;
      vec4 veta = ruidoM(h, hx, hy, vec2(4.6, .26));
      vec4 nudo = ruidoM(h + 5., hx, hy, vec2(1.7, .19));
      float v = (veta.g - .5) + (nudo.g - .5) * .8;
      c *= 1. + v * .62 + mancha * .3;
      c = mix(c, c * vec3(1.35, 1.24, 1.08), smoothstep(.16, .4, nube + mancha) * .5);
      c *= 1. - smoothstep(.3, .1, veta.r) * .16 * cerca;
      float pie = 1. - smoothstep(0., .7 + nube, alto);
      c = mix(c, c * vec3(.75, .68, .6), clamp(pie, 0., 1.) * .5 * uso);
      alturaM = v * .0022;
    } else if (clase == ${CHAPA}) {
      vec4 baja = ruidoM(p, dx, dy, vec2(.9, .9));
      c *= 1. + mancha * .34 + nube * .2 + (baja.g - .5) * .14;
      c = mix(c, vec3(.2, .085, .035), smoothstep(.2, .42, nube + mancha * .6) * .5 * uso);
      c = mix(c, c * 1.3 + .02, smoothstep(.1, .35, -mancha) * .3);
      alturaM = nube * .003;
    } else if (clase == ${BRONCE}) {
      c *= 1. + nube * .5 + poro * .3;
      c = mix(c, vec3(.1, .2, .15), smoothstep(.08, .34, nube + mancha * .4 - cara.y * .1) * .45);
      c *= 1. + max(0., cara.y) * .25;
      alturaM = nube * .004 + poro * .002;
    } else if (clase == ${ROCA}) {
      // Peña partida: diaclasas, lajas y polvo en los planos altos.
      vec4 laja4 = ruidoM(vec2(p.x + p.y * .35, p.y - p.x * .18), dx, dy, vec2(.21, .74));
      float laja = laja4.g - .5;
      vec4 mol = ruidoM(p + 1.7, dx, dy, vec2(.52));
      float cuarteo = max(laja4.b, mol.b * .8) * smoothstep(-.3, .1, nube + mancha);
      float salto = smoothstep(-.03, .03, laja);
      c *= 1. + laja * .5 + (salto - .5) * .16 + nube * .34 + mancha * .44 + (poro * .3 + grano * .22) * cerca;
      c = mix(c, c * vec3(1.28, 1.08, .84), smoothstep(-.1, .3, mancha + laja * .4) * .55);
      c = mix(c, c * vec3(.74, .76, .8), smoothstep(.1, .4, -mancha + laja * .3) * .5);
      c *= 1. - clamp(cuarteo, 0., 1.) * .5 * smoothstep(.06, .012, px);
      c = mix(c, vec3(.33, .265, .19), smoothstep(.3, .85, cara.y + nube * .4) * .5);
      alturaM = laja * .05 + salto * .02 + nube * .06 + (mol.g - .5) * .02 + poro * .006 * cerca - cuarteo * .012 * cerca;
      alturaM *= 1. - smoothstep(.012, .05, px) * .7;
    }
#endif
    else if (clase == ${HORMIGON} || clase == ${MORTERO}) {
      bool bruto = clase == ${MORTERO};
      float tabla = llano || bruto ? 0. : rayaM((.5 - abs(fract(vSitio.y / .62) - .5)) * .62, .003, px);
      // El hormigón claro al sol se quemaba: el piso baja a su tono real.
      // El cemento pintado conserva el suyo y se gasta hasta el gris en las pisadas.
      float alza = max(c.r, max(c.g, c.b)), pinta = smoothstep(.36, .52, 1. - min(c.r, min(c.g, c.b)) / max(alza, .001));
      c *= llano ? mix(.66, .86, pinta) : bruto ? .9 : mix(.86, .96, pinta);
      if (llano) c = mix(c, vec3(.33, .3, .265), pinta * smoothstep(.02, .4, poro * .5 + nube * .55 + mancha * .5) * .34);
      c *= 1. + nube * .28 + mancha * .3 + poro * .16 + grano * .16 * cerca;
      if (bruto) {
        // Mortero lanzado: grumo, paletada y remate más liso por paños.
        vec4 grumo = ruidoM(p + 8.3, dx, dy, vec2(.77));
        c *= 1. + (grumo.g - .5) * .34 + poro * .26 * cerca;
        c = mix(c, c * vec3(1.12, 1., .84), smoothstep(-.1, .35, mancha) * .5);
        alturaM += (grumo.g - .5) * .012 + poro * .004 * cerca;
      }
      if (llano) {
        // Paños de 2,4 m con junta serrada.
        vec2 b = (.5 - abs(fract(p / 2.4) - .5)) * 2.4;
        c *= 1. + (azarM(floor(p / 2.4)) - .5) * .14;
        c *= 1. - rayaM(min(b.x, b.y), .005, px) * .5;
      }
      c *= 1. - tabla * .22 - smoothstep(.2, .48, poro) * (llano ? .16 : .2) * cerca;
      float fis = medio.b * smoothstep(-.02, .2, mancha);
      c *= 1. - fis * .34 * smoothstep(.03, .006, px);
      if (!llano) {
        float roce = 1. - smoothstep(0., .7 + nube, alto);
        c = mix(c, c * vec3(.66, .58, .48), clamp(roce, 0., 1.) * .5 * uso);
      }
      alturaM += nube * .004 + poro * .003 + grano * .001 * cerca - tabla * .002;
    }
#ifdef MATERIA_FIJA
    else if (clase == ${PINTURA}) {
      // Pintura de tránsito sobre hormigón: salta en cantos y pisadas.
      vec4 lasca = ruidoM(p + 6.1, dx, dy, vec2(.9));
      float salta = smoothstep(.3, .42, (lasca.g - .5) * .5 + poro * .4 + mancha * .9 + (llano ? .03 : -.02));
      c *= 1. + nube * .22 + mancha * .2 + grano * .1 * cerca;
      c = mix(c, vec3(.2, .185, .165) * (1. + poro * .5 + grano * .3 * cerca), salta * .7);
      float junta = rayaM((.5 - abs(fract(p.x / 1.05) - .5)) * 1.05, .005, px);
      c *= 1. - junta * .6;
      alturaM = -salta * .0022 + poro * .002 - junta * .005;
    } else if (clase == ${ASFALTO}) {
      // Árido visto, grietas, remiendos de bacheo y goteo de aceite.
      vec4 arido = ruidoM(p, dx, dy, vec2(2.3));
      vec4 red = ruidoM(p + 1.3, dx, dy, vec2(.19));
      c *= 1. + mancha * .14 + nube * .09 + poro * .26;
      c = mix(c, vec3(.36, .345, .32), smoothstep(.62, .95, arido.r) * .36 * cerca);
      c *= 1. - smoothstep(.34, .05, arido.r) * .42 * cerca;
      // Un bache tapado de cada nueve cuadros, con su borde de brea.
      vec2 g = p / vec2(3.7, 2.9), gi = floor(g), gf = abs(fract(g) - .5);
      float suerte = azarM(gi + 21.);
      vec2 lado = .14 + .22 * vec2(azarM(gi + 4.), azarM(gi.yx + 9.));
      float bd = max((gf.x - lado.x) * 3.7, (gf.y - lado.y) * 2.9) + (poro + nube) * .1;
      float bache = step(.89, suerte) * (1. - smoothstep(-.01, .02 + px, bd));
      float brea = step(.89, suerte) * rayaM(abs(bd), .022, px);
      c *= 1. - bache * .26;
      c = mix(c, vec3(.035, .035, .038), brea * .7);
      float fis = max(red.b * smoothstep(-.02, .14, mancha), medio.b * smoothstep(.12, .3, mancha)) * (1. - bache);
      c *= 1. - clamp(fis, 0., 1.) * .62 * smoothstep(.05, .008, px);
      vec2 o = p / 2.3, oi = floor(o);
      float gota = length(fract(o) - .3 - .4 * vec2(azarM(oi + 2.), azarM(oi.yx + 6.))) * 2.3 + poro * .12;
      c = mix(c, c * .45, step(.8, azarM(oi + 31.)) * (1. - smoothstep(.05, .2, gota)) * .7);
      alturaM = (arido.g * .004 + arido.r * .0016) * cerca - fis * .004 + bache * .004;
    } else if (clase == ${DAMERO}) {
      // Losetas de .45 en damero de .90, con cuatro tacos por pieza.
      vec2 q = p / .45, cel = floor(q), f = abs(fract(q) - .5) * .45;
      float d = .225 - max(f.x, f.y);
      vec2 cuadro = floor(p / .9);
      float t1 = azarM(cel + 7.), t2 = azarM(cel.yx + 31.);
      c = mod(cuadro.x + cuadro.y, 2.) < .5 ? vec3(.285, .148, .122) : vec3(.36, .335, .29);
      c *= .84 + t1 * .32;
      c = mix(c, c * vec3(1.1, .98, .84), t2 * .6);
      c *= 1. + mancha * .36 + nube * .26 + (poro * .3 + grano * .26) * cerca;
      float ranura = rayaM(min(f.x, f.y), .003, px);
      float junta = rayaM(d, .0045, px);
      float roto = step(.955, t2) * medio.b;
      c *= 1. - ranura * .3;
      c = mix(c, vec3(.13, .115, .095), junta * .8);
      c *= 1. - rayaM(abs(d - .012), .008, px) * .12;
      c = mix(c, c * vec3(.55, .5, .44), smoothstep(.0, .36, mancha + nube * .6) * .5 * uso);
      alturaM = smoothstep(.0, .012, d) * .004 - ranura * .0025 + (t1 - .5) * .0016 + (poro * .002 + grano * .0008) * cerca - roto * .004;
    } else if (clase == ${OCTAVO}) {
      // Losa de .80 con octógono en relieve y taco en las esquinas.
      vec2 q = p / .8, cel = floor(q), f = abs(fract(q) - .5) * .8;
      float d = .4 - max(f.x, f.y);
      float t1 = azarM(cel + 3.), t2 = azarM(cel.yx + 17.);
      float oct = max(max(f.x, f.y), (f.x + f.y) * .7071 + .03);
      float raya = max(rayaM(abs(oct - .352), .0055, px), rayaM(abs(oct - .285), .0035, px));
      float taco = smoothstep(.0, .004, f.x + f.y - .672);
      c = vec3(.43, .365, .268) * (.86 + t1 * .26);
      c = mix(c, c * vec3(1.06, .97, .86), t2 * .7);
      c = mix(c, vec3(.31, .245, .175), taco * .75);
      c *= 1. + mancha * .34 + nube * .24 + (poro * .24 + grano * .22) * cerca;
      c *= 1. - raya * .34;
      float junta = rayaM(d, .0045, px);
      c = mix(c, vec3(.15, .125, .095), junta * .85);
      // Pisadas y polvo del altiplano: más en el centro de la ruta que en el canto.
      c = mix(c, c * vec3(.6, .54, .46), clamp(smoothstep(-.02, .36, mancha + nube * .6) * .5 + .07, 0., 1.) * uso);
      float fis = medio.b * step(.88, t2);
      c *= 1. - fis * .45 * smoothstep(.02, .005, px);
      alturaM = smoothstep(.0, .01, d) * .004 - raya * .003 + (t2 - .5) * .0014 + (poro * .0018 + grano * .0007) * cerca;
    }
#endif
#ifndef MATERIA_INSTANCIA
    else if (clase == ${LADRILLO}) {
      const vec2 pieza = vec2(.255, .078);
      vec2 q = p / pieza;
      float fila = floor(q.y);
      q.x += .5 * mod(fila, 2.) + (azarM(vec2(fila, 5.)) - .5) * .08;
      vec2 cel = vec2(floor(q.x), fila), b = (.5 - abs(fract(q) - .5)) * pieza;
      float t1 = azarM(cel + 9.), t2 = azarM(cel.yx + 23.);
      c *= .74 + t1 * .5;
      c = mix(c, c * vec3(.62, .55, .55), step(.86, t2) * .7);
      c *= 1. + mancha * .34 + nube * .24 + (poro * .36 + grano * .22) * cerca;
      float junta = rayaM(min(b.x, b.y) - poro * .003, .0055, px);
      c = mix(c, vec3(.35, .315, .265) * (1. + poro * .4), junta * .82);
      if (!llano) c = mix(c, vec3(.4, .36, .31), (1. - smoothstep(0., .6 + nube, alto)) * .3 * uso);
      alturaM = -junta * .006 + (t1 - .5) * .003 + (poro * .003 + grano * .001) * cerca;
    } else if (clase == ${TIERRA}) {
      vec4 canto = ruidoM(p + 2.7, dx, dy, vec2(3.1));
      c *= 1. + mancha * .5 + nube * .4 + poro * .34 + grano * .28 * cerca;
      float guijo = smoothstep(.2, .42, canto.g - .5);
      c = mix(c, c * .6 + vec3(.13, .115, .095) * (.7 + fino.a * .6), guijo * .75);
      alturaM = nube * .03 + guijo * .007 + poro * .006;
    }
#endif
    else if (clase == ${ESTUCO}) {
      // Pintura de fachada: brochazo, soles y salpicadura, sin perder el color.
      c *= 1. + nube * .16 + mancha * .24 + poro * .1 + grano * .06 * cerca;
      c = mix(c, vec3(dot(c, vec3(.34))) * vec3(1.12, 1.04, .9), smoothstep(-.1, .4, mancha) * .22 * uso);
      if (!llano) {
        float roce = 1. - smoothstep(0., .8 + nube, alto);
        c = mix(c, c * vec3(.62, .55, .48), clamp(roce, 0., 1.) * .55 * uso);
      }
      float fis = smoothstep(.45, 1., medio.b) * smoothstep(.02, .2, lejos.g - .5) * smoothstep(.02, .004, px);
      c *= 1. - fis * .28;
      // Salta la pintura en manchas sueltas, más cerca del suelo.
      float falta = llano ? 0. : poro * .34 + nube * .4 + mancha * .5 - .42 + .14 * (1. - smoothstep(.1, 1.5, alto));
      float salta = smoothstep(-.012, .012 + px, falta);
      c = mix(c, vec3(.40, .36, .30) * (1. + poro * .4 + grano * .2 * cerca), salta * .85);
      c *= 1. - smoothstep(-.03, -.01, falta) * (1. - salta) * .12;
      alturaM = nube * .005 + poro * .0014 + grano * .0005 * cerca - salta * .003;
    }
#ifndef MATERIA_INSTANCIA
    else if (clase == ${ADOBE}) {
      // Embarrado que se cae y deja ver los adobes, más abajo que arriba.
      const vec2 pieza = vec2(.39, .128);
      vec2 q = (p + vec2(medio.g - .5, fino.a - .5) * .035) / pieza;
      float fila = floor(q.y);
      q.x += .5 * mod(fila, 2.) + (azarM(vec2(fila, 8.)) - .5) * .3;
      vec2 cel = vec2(floor(q.x), fila), b = (.5 - abs(fract(q) - .5)) * pieza;
      float t1 = azarM(cel + 5.), t2 = azarM(cel.yx + 13.);
      vec4 paja = ruidoM(p, dx, dy, vec2(1.1, 4.3));
      float junta = 1. - smoothstep(.004, .017, min(b.x, b.y) + poro * .016);
      vec3 tierra = vec3(.30, .205, .13) * (.74 + t1 * .5) * (1. + poro * .5 + grano * .2 * cerca);
      tierra = mix(tierra, tierra * vec3(1.1, .94, .8), t2 * .6);
      tierra = mix(tierra, vec3(.215, .152, .1), junta * .75);
      tierra = mix(tierra, vec3(.5, .4, .24), smoothstep(.36, .46, paja.g - .5) * .5 * cerca);
      // Cada casa se descascara a su manera: unas casi enteras, otras en la tierra.
      float edad = azarM(floor(c.rg * 511.) + 3.) - .5;
      float falta = nube * .62 + mancha * 1.05 + poro * .12 + .3 + edad * .42 - (.3 + edad * .2) * (1. - smoothstep(.1, 1.3, alto));
      float capa = smoothstep(-.012, .012 + px * .6, falta);
      float canto = capa * (1. - smoothstep(.0, .05, falta));
      vec4 mano = ruidoM(p + 4.4, dx, dy, vec2(.7));
      vec3 lisa = c * (1. + nube * .2 + mancha * .26 + (mano.g - .5) * .2 + poro * .16 + grano * .1 * cerca);
      float fis = medio.b * smoothstep(.3, .05, falta) * smoothstep(.03, .006, px);
      lisa *= 1. - fis * .45;
      c = mix(tierra, lisa, capa);
      c *= 1. - (1. - capa) * smoothstep(-.06, 0., falta) * .4;
      c = mix(c, c * 1.16, canto * .5);
      c = mix(c, vec3(.3, .22, .15) * (.8 + nube), (1. - smoothstep(0., .4 + nube * .7, alto)) * .5);
      alturaM = capa * .016 + (1. - capa) * (-junta * .012 + t1 * .006 + poro * .005) + nube * .008 + poro * .002 * cerca;
    } else if (clase == ${CALAMINA}) {
      float s = p.x, l = p.y;
      if (abs(cara.y) > .3 && length(cara.xz) > .03) {
        vec2 b = normalize(cara.xz);
        s = dot(vSitio.xz, vec2(b.y, -b.x));
        l = dot(vSitio.xz, b) / max(.25, abs(cara.y));
      }
      vec2 h = vec2(s, l), hx = dFdx(h), hy = dFdy(h);
      float ph = max(abs(hx.x) + abs(hy.x), .0001);
      float vista = 1. - smoothstep(.014, .036, ph);
      float onda = cos(s * 82.6735);
      float plancha = floor(s / .78);
      float t1 = azarM(vec2(plancha, 3.)), corte = (l + t1 * 1.9) / 2.3;
      float t2 = azarM(vec2(plancha, floor(corte)));
      float solape = fract(corte) * 2.3;
      vec4 chorro = ruidoM(h, hx, hy, vec2(1.9, .16));
      vec4 picado = ruidoM(h, hx, hy, vec2(1.3, .9));
      c *= .84 + t2 * .32 + mancha * .3 + (chorro.g - .5) * .3;
      c *= 1. + onda * .13 * vista;
      float oxido = smoothstep(.12, .42, (chorro.g - .5) * .8 + (picado.g - .5) * .6 + mancha * .8 + (t2 - .62) * .5);
      oxido = max(oxido, (1. - smoothstep(.0, .16 + .3 * chorro.g, solape)) * .55 * step(.35, t2));
      c = mix(c, vec3(.235, .1, .045) * (.7 + picado.g * .7), oxido * .72);
      c *= 1. - rayaM(min(fract(s / .78), 1. - fract(s / .78)) * .78, .006, ph) * .45;
      c *= 1. - rayaM(solape, .008, max(abs(hx.y) + abs(hy.y), .0001)) * .5;
      alturaM = onda * .0085 * vista + smoothstep(.0, .02, solape) * .004;
    } else if (clase == ${TEJA}) {
      vec2 b = length(cara.xz) > .03 ? normalize(cara.xz) : vec2(0., 1.);
      vec2 h = vec2(dot(vSitio.xz, vec2(b.y, -b.x)), dot(vSitio.xz, b) / max(.25, abs(cara.y)));
      float ph = max(abs(dFdx(h.x)) + abs(dFdy(h.x)), .0001);
      vec2 q = h / vec2(.2, .34);
      vec2 cel = floor(q), f = fract(q);
      float t1 = azarM(cel + 2.), t2 = azarM(cel.yx + 6.), vista = 1. - smoothstep(.03, .09, ph);
      float lomo = sqrt(max(0., 1. - pow(abs(f.x - .5) * 2., 2.)));
      c *= (.72 + t1 * .5) * (1. + mancha * .4 + nube * .3 + poro * .26 * cerca);
      c = mix(c, vec3(.2, .19, .13), smoothstep(.1, .4, nube + t2 * .3 - .15) * .5);
      c *= mix(1., .42 + .68 * lomo, vista);
      c *= 1. - rayaM(min(f.y, 1. - f.y) * .34, .012, ph) * .4 * vista;
      alturaM = (lomo * .045 + f.y * .012) * vista + poro * .003 * cerca;
    }
    else if (clase == ${LABRADA} || (clase == ${ROMBO} && !llano)) {
      // Pieza suelta de piedra picada: sin junta propia, la pone la forma.
      vec4 pico = ruidoM(p + 2.2, dx, dy, vec2(2.7, 1.3));
      c *= 1. + nube * .26 + mancha * .24 + ((pico.g - .5) * .3 + poro * .2 + grano * .2) * cerca;
      c = mix(c, c * vec3(1.12, 1., .84), smoothstep(-.1, .35, mancha) * .45);
      c = mix(c, c * vec3(.66, .62, .56), smoothstep(.04, .4, lejos.g - .5 + nube * .3) * .5 * uso);
      if (llano) c *= .84;
      alturaM = nube * .007 + ((pico.g - .5) * .006 + grano * .001) * cerca;
    } else if (clase == ${ROMBO}) {
      // Loseta del Faro: aspas rehundidas y un trazo de molinete por cuarto.
      vec2 q = vSitio.xz - vec2(${centroFaro[0].toFixed(3)}, ${centroFaro[1].toFixed(3)});
      q = vec2(${Math.cos(giroFaro).toFixed(6)} * q.x + ${Math.sin(giroFaro).toFixed(6)} * q.y,
               ${Math.cos(giroFaro).toFixed(6)} * q.y - ${Math.sin(giroFaro).toFixed(6)} * q.x - ${arranque.toFixed(3)}) / .376;
      vec2 cel = floor(q), f = fract(q) - .5, a = abs(f);
      vec2 t = a.x > a.y ? f * sign(f.x) : vec2(f.y, -f.x) * sign(f.y);
      float t1 = azarM(cel + 5.), t2 = azarM(cel.yx + 29.);
      float d = (.5 - max(a.x, a.y)) * .376;
      float aspa = rayaM(abs(a.x - a.y) * .266, .0052, px);
      float trazo = rayaM(abs(t.x - t.y - .4) * .266, .0046, px);
      float surco = max(aspa, trazo) * (.65 + .35 * t2);
      float junta = rayaM(d, .0045, px);
      c *= .8 * (.88 + t1 * .2);
      c = mix(c, c * vec3(1.05, .98, .86), t2 * .6);
      c *= 1. + mancha * .26 + nube * .2 + (poro * .24 + grano * .24) * cerca;
      c = mix(c, vec3(.24, .2, .155), surco * .5);
      c = mix(c, vec3(.17, .145, .11), junta * .7);
      c = mix(c, c * vec3(.6, .55, .48), clamp(smoothstep(.02, .4, mancha + nube * .6) * .5, 0., 1.) * uso);
      float fis = medio.b * step(.86, t2);
      c *= 1. - fis * .4 * smoothstep(.02, .005, px);
      alturaM = smoothstep(.0, .01, d) * .003 - surco * .003 + (t1 - .5) * .0015 + (poro * .0018 + grano * .0007) * cerca;
    } else if (clase == ${AGUA}) {
      // Lámina quieta sobre vaso pintado; al ras devuelve el cielo.
      vec3 cv = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
      float ras = pow(1. - abs(dot(cv, normalize(vViewPosition))), 3.);
      vec4 onda = ruidoM(p + 1.1, dx, dy, vec2(.47, .81));
      float red = smoothstep(.12, .0, abs(onda.g - .5)) * (1. - ras) * smoothstep(.05, .01, px);
      c *= vec3(.5, .68, .72) * (1. + mancha * .3 + nube * .2 + red * .28);
      c = mix(c, vec3(.4, .52, .62) * (1. + (onda.g - .5) * .3), clamp(ras, 0., .75));
      alturaM = (onda.g - .5) * .012 + nube * .01;
    }
#endif
#ifdef MATERIA_PIEDRA
    else if (clase == ${PIEDRA}) {
      // Dos lecturas de la misma muestra, casadas por la llaga, para no repetir.
      vec2 k = vec2(1. / 4.1);
      vec4 m1 = textureGrad(uPiedra, p * k, dx * k, dy * k);
      vec4 m2 = textureGrad(uPiedra, p * k + vec2(.413, .271), dx * k, dy * k);
      float cual = smoothstep(-.05, .05, (ruidoM(p + 9.2, dx, dy, vec2(.13)).a - .5) * 1.7 + (m1.a - m2.a) * .55);
      vec4 m = mix(m2, m1, cual);
      float hondo = smoothstep(.2, .5, m.a);
      vec3 pieza = mix(vec3(dot(m.rgb, vec3(.33))), m.rgb, .8);
      // Un color casi blanco es encalado: la piedra se adivina y la llaga queda sucia.
      float encala = smoothstep(.62, .8, min(c.r, min(c.g, c.b)));
      float pelada = smoothstep(.12, .3, nube * .5 + mancha * .6 + poro * .3);
      c = pieza * mix(vec3(dot(c, vec3(.4))), c, .55) * 2.9 * mix(.36, 1.05, hondo);
      c = mix(c, vec3(.60, .575, .53) * mix(.62, 1.02, hondo) * (.94 + pieza.r * .2), encala * (1. - pelada * .75));
      c *= 1. + mancha * .5 + nube * .26 + (poro * .4 + grano * .26) * cerca;
      c = mix(c, c * vec3(.62, .55, .47), clamp(1. - smoothstep(0., .5 + nube, alto), 0., 1.) * .55);
      c = mix(c, vec3(.17, .165, .11), smoothstep(.2, .44, mancha + nube * .5 - hondo * .1) * .35);
      alturaM = m.a * .075 + poro * .007 * cerca + grano * .0012 * cerca;
    }
#endif
    diffuseColor.rgb = clamp(c, 0., 1.);
  }
}
`

// Mampuesto con textura: la altura viaja en el alfa del mapa.
const mampuesto = /* glsl */ `
{
#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
  diffuseColor.rgb *= vColor.rgb;
#endif
  vec3 c = diffuseColor.rgb;
  vec2 p = abs(vCara.y) > .8 ? vSitio.xz : vec2(vSitio.x + vSitio.z, vSitio.y);
  vec2 dx = dFdx(p), dy = dFdy(p);
  float px = max(abs(dx.x) + abs(dy.x), abs(dx.y) + abs(dy.y));
  float cerca = 1. - smoothstep(.005, .025, px);
  vec4 fino = ruidoM(p, dx, dy, vec2(1.9));
  vec4 lejos = ruidoM(p + 4.3, dx, dy, vec2(.083));
  vec4 medio = ruidoM(p + 2.1, dx, dy, vec2(.27));
  float mancha = lejos.a - .5, nube = medio.g - .5, poro = fino.g - .5;
  float alto = vSitio.y - uAltos.x;
  c *= 1. + mancha * .34 + nube * .2 + (poro * .34 + (fino.r - .5) * .2) * cerca;
  c = mix(c, c * vec3(1.14, 1.02, .84), smoothstep(-.1, .3, mancha) * .4);
  float chorro = ruidoM(vec2(p.x, 3.), dx, vec2(0.), vec2(.41, .37)).g - .5;
  float bajo = uAltos.z - vSitio.y;
  if (bajo > 0.) c *= 1. - (1. - smoothstep(.0, .7 + chorro * 2.6, bajo)) * smoothstep(-.1, .3, chorro + nube * .4) * .4;
  float roce = 1. - smoothstep(0., .8 + nube * 1.2, alto);
  c = mix(c, c * vec3(.66, .59, .5), clamp(roce, 0., 1.) * .55 * uAltos.w);
  diffuseColor.rgb = clamp(c, 0., 1.);
  alturaM = (sampledDiffuseColor.a * .034 + poro * .004 * cerca + (fino.r - .5) * .001 * cerca) ;
}
`

// Pavimento con textura propia: rompe la repetición con uso y polvo.
const suelo = /* glsl */ `
{
#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
  diffuseColor.rgb *= vColor.rgb;
#endif
  vec3 c = diffuseColor.rgb;
  vec2 p = vSitio.xz, dx = dFdx(p), dy = dFdy(p);
  float px = max(abs(dx.x) + abs(dy.x), abs(dx.y) + abs(dy.y));
  float cerca = 1. - smoothstep(.006, .03, px);
  vec4 fino = ruidoM(p, dx, dy, vec2(1.9));
  vec4 medio = ruidoM(p + 2.1, dx, dy, vec2(.23));
  vec4 lejos = ruidoM(p + 4.3, dx, dy, vec2(.047));
  float mancha = lejos.a - .5, nube = medio.g - .5, poro = fino.g - .5;
  c *= 1. + mancha * .38 + nube * .26 + (poro * .22 + (fino.r - .5) * .22) * cerca;
  c = mix(c, c * vec3(.62, .56, .48), clamp(smoothstep(.0, .36, nube + mancha * .7), 0., 1.) * .5 * uAltos.w);
  c = mix(c, vec3(.42, .34, .25), clamp(smoothstep(.02, .4, lejos.g - .5 + nube * .4), 0., 1.) * .3 * uAltos.w);
  diffuseColor.rgb = clamp(c, 0., 1.);
  alturaM = (sampledDiffuseColor.a * .006 + poro * .002 + (fino.r - .5) * .0009) * cerca;
}
`

const relieve = /* glsl */ `
#include <normal_fragment_maps>
{
  vec3 ejeX = dFdx(-vViewPosition), ejeY = dFdy(-vViewPosition);
  vec3 r1 = cross(ejeY, normal), r2 = cross(normal, ejeX);
  float det = dot(ejeX, r1);
  vec3 desvio = sign(det) * (dFdx(alturaM) * r1 + dFdy(alturaM) * r2);
  // Al ras, el desvío se dispara: se topa a unos 50°.
  float tope = abs(det) * 1.2;
  float largo = length(desvio);
  normal = normalize(abs(det) * normal - desvio * min(1., tope / max(largo, 1e-9)));
}
`

const cuerpos = { materia, mampuesto, suelo }

// Añade el acabado a un MeshLambertMaterial recién creado. `pie` es la cota del
// arranque del muro; `cornisa` y `faja`, de dónde escurre el agua.
export function acabar(
  mat,
  { modo = 'materia', clase = 0, trama = false, instancia = false, cota = false, piedra = cota && null, pie = -99, cornisa = -99, faja = -99, uso = 1 } = {},
) {
  const grano = granoCompartido()
  const altos = { value: new T.Vector4(pie, cornisa, faja, uso) }
  // `piedra`: el uniforme que trae la mampostería, o false si la malla no la lleva.
  // Sin él, el material la pide al compilarse y la suelta con él.
  let propia = null
  const pedirPiedra = () => (propia ??= { value: mampuestoMap() })
  if (modo === 'materia' && !clase) mat.userData.clases = true
  // Cada variante son 0,8 s de compilación: con cota llevan todas la mampostería,
  // aunque la malla no la use, y lo de ir a nivel es un uniforme.
  const conPiedra = !!cota || piedra !== false
  const define =
    (clase ? '#define MATERIA_FIJA ' + clase + '\n' : '') +
    (trama ? '#define MATERIA_TRAMA\n' : '') +
    (instancia ? '#define MATERIA_INSTANCIA\n' : '') +
    (cota ? '#define MATERIA_COTA\n' : '') +
    (conPiedra ? '#define MATERIA_PIEDRA\n' : '')
  const antes = mat.onBeforeCompile
  // Un material que ya traía su propio sombreado necesita su propio programa: sin esto
  // la nave compartía el de las portadas y perdía su luz.
  const propio = Object.hasOwn(mat, 'onBeforeCompile') ? mat.customProgramCacheKey() : ''
  mat.onBeforeCompile = function (shader, renderer) {
    antes.call(this, shader, renderer)
    shader.uniforms.uGrano = { value: grano }
    shader.uniforms.uAltos = altos
    if (conPiedra) shader.uniforms.uPiedra = piedra === false ? { value: null } : piedra || pedirPiedra()
    if (cota) shader.uniforms.uCuesta = { value: cota === 'nivel' ? 0 : 1 }
    shader.vertexShader = define + vertice + shader.vertexShader.replace('#include <begin_vertex>', situar)
    shader.fragmentShader =
      define +
      shader.fragmentShader
        .replace('#include <common>', '#include <common>\n' + comun)
        .replace('#include <color_fragment>', cuerpos[modo])
        .replace('#include <normal_fragment_maps>', relieve)
  }
  mat.customProgramCacheKey = () => 'materia-' + modo + clase + trama + instancia + !!cota + conPiedra + propio
  mat.addEventListener('dispose', () => {
    soltarGrano()
    if (propia) soltarMampuesto()
    propia = null
  })
  return mat
}

const tono = new T.Color()
const llave = (r, g, b) => (round(r * 255) << 16) | (round(g * 255) << 8) | round(b * 255)
// Tabla de color de paleta a clase, por el valor que acaba en el vértice.
export function tabla(...grupos) {
  const m = new Map()
  for (const [clase, colores] of grupos)
    for (const c of colores) {
      tono.set(c)
      m.set(llave(tono.r, tono.g, tono.b), clase)
    }
  return m
}
export function claseDe(mapa, r, g, b, resto = 0) {
  return mapa.get(llave(r, g, b)) ?? resto
}
// Clase de una pieza suelta por color y tamaño: lo menudo se queda liso.
export function clasePieza(color, w, h, d) {
  const lados = [w, h, d].sort((a, b) => b - a)
  if (lados[0] * lados[1] < 0.3 || lados[1] < 0.2) return 0
  tono.set(color)
  const alto = max(tono.r, tono.g, tono.b),
    bajo = min(tono.r, tono.g, tono.b)
  if (alto < 0.05) return 0
  if ((alto - bajo) / alto > 0.62) return ESTUCO
  return bajo > 0.74 && h > 0.6 ? CAL : HORMIGON
}
// Pasa una malla ya cosida de color liso a color con clase, sin tocar su forma.
export function materializar(mesh, mapa, opciones = {}) {
  const c = mesh.geometry.attributes.color,
    n = c.count,
    rgba = new Uint8Array(n * 4)
  for (let i = 0; i < n; i++) {
    const r = c.getX(i),
      g = c.getY(i),
      b = c.getZ(i)
    rgba[i * 4] = max(0, min(255, round(r * 255)))
    rgba[i * 4 + 1] = max(0, min(255, round(g * 255)))
    rgba[i * 4 + 2] = max(0, min(255, round(b * 255)))
    rgba[i * 4 + 3] = claseDe(mapa, r, g, b, opciones.resto)
  }
  mesh.geometry.setAttribute('color', new T.BufferAttribute(rgba, 4, true))
  acabar(mesh.material, opciones)
  return mesh
}

// Mampostería andina de piezas ajustadas, con llaga clara enrasada. Diagrama de
// Voronoi sobre hiladas irregulares; `metros` es el lado de la baldosa.
const PIEDRAS = [
  [168, 150, 124],
  [174, 153, 118],
  [148, 141, 130],
  [128, 126, 123],
  [165, 140, 120],
  [152, 121, 94],
  [188, 174, 148],
  [158, 146, 125],
  [141, 125, 107],
  [170, 158, 137],
]
let piedra = null,
  piedraUsos = 0
export const PIEDRA_M = 5.2
export function mampuestoMap() {
  piedraUsos++
  if (piedra) return piedra
  const n = isPhone() ? 512 : isCoarse() ? 768 : 1024
  const azar = dado(15061719)
  const filas = 17,
    paso = PIEDRA_M / filas
  const hileras = []
  for (let f = 0; f < filas; f++) {
    const fila = []
    let x = azar() * 0.3
    const inicio = x
    while (x < PIEDRA_M + inicio - 0.14) {
      let w = 0.2 + azar() * azar() * 0.46 + (azar() < 0.2 ? 0.17 : 0)
      if (PIEDRA_M + inicio - x - w < 0.16) w = PIEDRA_M + inicio - x
      const base = PIEDRAS[floor(azar() * PIEDRAS.length)],
        v = 0.84 + azar() * 0.28
      fila.push({
        x: (x + w / 2) % PIEDRA_M,
        y: (f + 0.5 + (azar() - 0.5) * 0.62) * paso,
        c: base.map((k) => k * v),
        g: azar(),
        a: azar() * 6.283,
        s: azar(),
      })
      x += w
    }
    hileras.push(fila)
  }
  const nubes = fractal(9, 5, azar),
    onda = fractal(14, 3, azar),
    onda2 = fractal(14, 3, azar),
    llaga = fractal(26, 3, azar)
  const d = new Uint8Array(n * n * 4)
  const aM = PIEDRA_M / n
  const hueco = 0.0075
  for (let j = 0, k = 0; j < n; j++) {
    for (let i = 0; i < n; i++, k += 4) {
      const u = i / n,
        v = j / n
      const X = i * aM + (onda(u, v) - 0.5) * 0.075,
        Y = j * aM + (onda2(u, v) - 0.5) * 0.06
      let d1 = 1e9,
        d2 = 1e9,
        s1 = null,
        s2 = null,
        x1 = 0,
        y1 = 0,
        x2 = 0,
        y2 = 0
      const fc = floor(Y / paso)
      for (let r = -2; r <= 2; r++) {
        const fr = fc + r,
          fi = ((fr % filas) + filas) % filas,
          dy0 = (fr - fi) * paso
        const fila = hileras[fi]
        for (let q = 0; q < fila.length; q++) {
          const s = fila[q]
          let ex = s.x - X
          if (ex > PIEDRA_M / 2) ex -= PIEDRA_M
          else if (ex < -PIEDRA_M / 2) ex += PIEDRA_M
          if (ex > 0.7 || ex < -0.7) continue
          const ey = (s.y + dy0 - Y) * 1.35
          const dd = ex * ex * 0.8 + ey * ey
          if (dd < d1) {
            d2 = d1
            s2 = s1
            x2 = x1
            y2 = y1
            d1 = dd
            s1 = s
            x1 = ex
            y1 = ey
          } else if (dd < d2) {
            d2 = dd
            s2 = s
            x2 = ex
            y2 = ey
          }
        }
      }
      const sep = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) || 1
      const borde = (d2 - d1) / (2 * sep) - hueco * (0.6 + llaga(u, v) * 1.5)
      const nb = nubes(u, v) - 0.5,
        ruidoFino = azar() - 0.5
      let r, g, b, h
      if (borde > 0) {
        // Cada pieza lleva su veta orientada y su propia rugosidad.
        const eje = (x1 * Math.cos(s1.a) + y1 * Math.sin(s1.a)) * (18 + s1.g * 26)
        const veta = Math.sin(eje + nb * 9) * 0.045 * s1.s
        const canto = min(1, borde / 0.022)
        const luz = 0.8 + 0.2 * suave(canto) + nb * 0.34 + veta + ruidoFino * 0.12
        const oxido = max(0, nb + s1.g * 0.3 - 0.22) * 1.5
        r = s1.c[0] * luz * (1 + oxido * 0.2)
        g = s1.c[1] * luz * (1 - oxido * 0.06)
        b = s1.c[2] * luz * (1 - oxido * 0.3)
        h = 0.42 + 0.34 * suave(min(1, borde / 0.035)) + nb * 0.42 + (s1.g - 0.5) * 0.18 + veta
      } else {
        const luz = 0.94 + nb * 0.3 + ruidoFino * 0.2 + max(-0.12, borde * 9)
        r = 178 * luz
        g = 163 * luz
        b = 138 * luz
        h = 0.3 + nb * 0.14 + ruidoFino * 0.05
      }
      d[k] = max(0, min(255, r))
      d[k + 1] = max(0, min(255, g))
      d[k + 2] = max(0, min(255, b))
      d[k + 3] = max(0, min(255, h * 255))
    }
  }
  return (piedra = comoTextura(d, n, n, true))
}
export function soltarMampuesto() {
  if (--piedraUsos > 0 || !piedra) return
  piedra.dispose()
  piedra = null
}

// Piel cercana de las casas de ladera: las celdas próximas cubren el volumen
// liso con caras que llevan materia. Una malla por celda, un solo material.
let abierta = null,
  matPiel = null
export function abrirPiel() {
  return (abierta = { p: [], c: [], u: [], i: [] })
}
export function cara(a, b, c, d, color, clase) {
  if (!abierta) return
  const n = abierta.p.length / 3
  tono.set(color)
  for (const q of [a, b, c, d]) {
    abierta.p.push(q[0], q[1], q[2])
    abierta.u.push(clase, 0)
    abierta.c.push(tono.r, tono.g, tono.b)
  }
  abierta.i.push(n, n + 1, n + 2, n, n + 2, n + 3)
}
// La misma cara con la altura en cota absoluta, para lo que se levanta en el cerro.
export function caraEnCota(a, b, c, d, color, clase) {
  if (!abierta) return
  const n = abierta.u.length
  cara(a, b, c, d, color, clase)
  for (let i = n + 1; i < abierta.u.length; i += 2) {
    const k = ((i - 1) / 2) * 3
    abierta.p[k + 1] -= altitude(abierta.p[k], abierta.p[k + 2])
  }
}
// La mampostería es lo único que pesa aquí: vive mientras quede una celda que la
// lleve y se suelta al descargar la última.
const piedraPiel = { value: null }
let pieles = 0
function vestir(geometria) {
  if (pieles++ === 0) piedraPiel.value = mampuestoMap()
  const soltar = () => {
    geometria.removeEventListener('dispose', soltar)
    if (--pieles > 0) return
    piedraPiel.value = null
    soltarMampuesto()
  }
  geometria.addEventListener('dispose', soltar)
}
const comunPiel = () =>
  (matPiel ??= acabar(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), { cota: true, piedra: piedraPiel }))
export function cerrarPiel(capa) {
  abierta = null
  const n = capa.p.length / 3
  if (!n) return null
  const g = new T.BufferGeometry(),
    rgba = new Uint8Array(n * 4)
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) rgba[i * 4 + k] = max(0, min(255, round(capa.c[i * 3 + k] * 255)))
    rgba[i * 4 + 3] = round(capa.u[i * 2])
  }
  g.setIndex(capa.i)
  g.setAttribute('position', new T.Float32BufferAttribute(capa.p, 3))
  g.setAttribute('color', new T.BufferAttribute(rgba, 4, true))
  g.computeVertexNormals()
  vestir(g)
  const m = new T.Mesh(g, comunPiel())
  m.name = 'Piel de ladera'
  // Antes que el muro que tapa: lo de detrás ya no se pinta.
  m.renderOrder = -1
  m.receiveShadow = true
  return m
}

// Obras enteras del paseo (el Faro y su plaza): la celda las cose en una malla
// con la misma materia, sin duplicar caras. `forzadas` trae [vértice, clase] de
// los paños que la dicen; el resto sale de la tabla de colores.
export function marcarObra(obra, desde, { mapa, resto = 0 }, forzadas = []) {
  const { p, c } = obra,
    clases = (obra.clases ??= []),
    n = p.length / 3
  for (let i = desde / 3; i < n; i++) clases[i] = claseDe(mapa, c[i * 3], c[i * 3 + 1], c[i * 3 + 2], resto)
  for (let k = 0; k < forzadas.length; k += 2) clases.fill(forzadas[k + 1], forzadas[k], forzadas[k] + 4)
}
export function mallaObra(obra) {
  const m = obra.mesh(comunPiel()),
    g = m.geometry,
    { p, c, clases } = obra,
    n = p.length / 3,
    rgba = new Uint8Array(n * 4),
    peñas = new Map(),
    N = g.attributes.normal
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) rgba[i * 4 + k] = max(0, min(255, round(c[i * 3 + k] * 255)))
    rgba[i * 4 + 3] = clases[i] || 0
    if (clases[i] !== ROCA) continue
    const donde = [0, 1, 2].map((k) => round(p[i * 3 + k] * 100)).join(),
      s = peñas.get(donde) || [0, 0, 0, []]
    s[0] += N.getX(i)
    s[1] += N.getY(i)
    s[2] += N.getZ(i)
    s[3].push(i)
    peñas.set(donde, s)
  }
  // La peña se redondea a medias: conserva la arista y pierde la faceta de cartón.
  for (const [x, y, z, juntos] of peñas.values()) {
    const l = Math.hypot(x, y, z) || 1
    for (const i of juntos) {
      const q = [N.getX(i) + x / l, N.getY(i) + y / l, N.getZ(i) + z / l],
        r = Math.hypot(...q) || 1
      N.setXYZ(i, q[0] / r, q[1] / r, q[2] / r)
    }
  }
  g.setAttribute('color', new T.BufferAttribute(rgba, 4, true))
  vestir(g)
  m.name = 'Obra con materia'
  return m
}
