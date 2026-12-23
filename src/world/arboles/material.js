import * as T from 'three'
import { atlasArboles, LADO } from './atlas'

// Madera y hoja comparten material y llamada de dibujo. Cada vértice sabe
// cuánto se separa del eje de su rama (aHoja.xyz) y desde qué distancia
// sobra (aHoja.w): al alejarse, las ramillas menores se encogen hasta
// desaparecer y las que quedan crecen, sin saltos entre niveles.
// El color de instancia no es un color: lleva matiz y claridad en un mismo
// número, la altura de la cal y la fracción de detalle. El tinte se aplica en
// el vértice, el alfa del color lleva la cal y vAltura es el único dato de más.
const declaraciones = `
attribute vec4 aHoja;
varying float vAltura;
#include <color_pars_vertex>`

const encoger = `
#include <begin_vertex>
float esHoja = step(${(0.25 * 4096).toFixed(1)}, uv.x);
float detalle = instanceColor.z;
float queda = smoothstep(detalle * 1.16, detalle * .88, aHoja.w);
float crece = mix(1., min(2.5, inversesqrt(detalle)), esHoja);
transformed -= aHoja.xyz * (1. - queda * crece);
vAltura = transformed.y * length(instanceMatrix[1].xyz);
float claro = fract(instanceColor.x) * 2.;
// La primera fila del atlas son varas secas: sólo varían en claridad.
vec3 matiz = mix(vec3(.86, 1., .95), vec3(1.1, 1.06, .66), floor(instanceColor.x) * .01);
matiz = mix(matiz, vec3(1.), step(${(0.75 * 4096).toFixed(1)}, uv.y)) * claro;
vColor = vec4(color * mix(vec3(mix(1., claro, .5)), matiz, esHoja), instanceColor.y);`

const color = `
diffuseColor.rgb *= vColor.rgb;
bool esHoja = vMapUv.x > .25;
if (!esHoja) {
  // Pie encalado: el borde sube y baja con los surcos y abajo se ensucia.
  float surco = dot(texture2D(map, vMapUv).rgb, vec3(.33));
  float borde = vColor.a + .022 * sin(vMapUv.x * 171.) + .014 * sin(vMapUv.x * 402. + 2.) + .2 * (surco - .4);
  float cal = step(.02, vColor.a) * smoothstep(borde + .035, borde - .035, vAltura);
  cal *= .5 + .5 * smoothstep(.04, .42, vAltura + surco * .3);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.83, .81, .75) * (.58 + .62 * surco), cal * .93);
  // Tierra y humedad en el arranque.
  diffuseColor.rgb *= mix(vec3(.62, .55, .48), vec3(1.), smoothstep(-.05, .3, vAltura));
}`

// Lejos, el recorte duro borra las ramas finas. Se pasa poco a poco del
// borde nítido a la cobertura real, que reparte el multimuestreo.
const recorte = `
if (esHoja) {
  vec2 px = vMapUv * ${LADO.toFixed(1)};
  float nivel = .5 * log2(max(1., max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
  float a = diffuseColor.a * (1. + .24 * nivel);
  // Un ramillete visto de canto es una astilla: se borra.
  if (vMapUv.y < .75) a *= smoothstep(.14, .5, abs(dot(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), normalize(vViewPosition))));
  float nitido = smoothstep(.36, .36 + max(.06, fwidth(a)), a);
  diffuseColor.a = mix(nitido, clamp(a * 1.12 - .06, 0., 1.), clamp(nivel - .5, 0., 1.) * .8);
  if (diffuseColor.a < .06) discard;
} else diffuseColor.a = 1.;`

// Fuera del mapa de sombras no hay sombra que leer. Hacia su borde, la copa
// pasa poco a poco de la sombra real a la media, y así no se aclara de golpe.
const luces = `
#if NUM_DIR_LIGHT_SHADOWS > 0 && defined(USE_SHADOWMAP)
vec2 borde = abs(vDirectionalShadowCoord[0].xy / vDirectionalShadowCoord[0].w - .5);
float lejana = max(smoothstep(.33, .485, max(borde.x, borde.y)), smoothstep(36., 50., length(vViewPosition)));
#endif
` + T.ShaderChunk.lights_fragment_begin.replace('vDirectionalShadowCoord[ i ] )', '$& * (1. - lejana) + .6 * lejana')
// La hoja deja pasar luz: brilla en amarillo al mirar hacia el sol.
const trasluz = `
${luces}
#if NUM_DIR_LIGHTS > 0
if (esHoja) {
  float contra = pow(saturate(dot(directLight.direction, -geometryViewDir)), 5.);
  float envuelve = saturate(.32 - .6 * dot(normal, directLight.direction));
  reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(diffuseColor.rgb * vec3(1.05, 1.06, .62)) * (.42 * envuelve + .6 * contra);
}
#endif`

export function materialArboles() {
  const mapa = atlasArboles()
  const material = new T.MeshLambertMaterial({
    map: mapa, vertexColors: true, side: T.DoubleSide, alphaTest: 0.36, alphaToCoverage: true,
  })
  material.name = 'Árboles'
  material.userData.sharedTree = true
  material.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <color_pars_vertex>', declaraciones)
      .replace('#include <begin_vertex>', encoger)
      .replace('#include <color_vertex>', '')
    s.fragmentShader = s.fragmentShader
      .replace('#include <color_pars_fragment>', 'varying float vAltura;\n#include <color_pars_fragment>')
      .replace('#include <color_fragment>', color)
      .replace('#include <alphatest_fragment>', recorte)
      // La normal de una hoja es la de la copa, no la de su plano.
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;')
      .replace('#include <lights_fragment_begin>', trasluz)
  }
  material.customProgramCacheKey = () => 'arboles'
  return material
}
