import * as T from 'three'
import { isCoarse } from './gpuMemory'

// De qué está hecha cada pieza de una fachada. La materia viaja en el octeto
// alto del color (`TELA | 0x173773`) y acaba en el cuarto octeto del vértice,
// que ya se subía vacío: no hay textura, atributo ni malla de más. Una pieza
// marcada no recibe el desgaste de revoque de `patina.js`.
export const PIEDRA = 1 << 24, MADERA = 2 << 24, HIERRO = 3 << 24, CHAPA = 4 << 24,
  TELA = 5 << 24, LADRILLO = 6 << 24, SILLAR = 7 << 24, MOLDURA = 8 << 24,
  PULIDO = 9 << 24, TABLA = 10 << 24, CARTEL = 11 << 24, VIDRIO = 12 << 24, PERSIANA = 13 << 24,
  REVOQUE = 14 << 24, REVOQUE_VIEJO = 15 << 24 // los pinta `patina.js`

export const de = (materia, colores) => colores.map((c) => materia | c)

export class Tinta extends T.Color {
  setHex(hex, espacio) {
    super.setHex(hex, espacio)
    this.materia = Math.floor(hex) >>> 24
    return this
  }
  copy(otro) {
    super.copy(otro)
    this.materia = otro.materia || 0
    return this
  }
}

Tinta.prototype.materia = 0

// El lote acumula rojo + 2·materia. Aquí se separan al subir la malla.
export const rojoMarcado = (c) => c.r + 2 * (c.materia || 0)

function soltar() {
  this.array = null
}
// Con textura el tinte puede pasar de 1 para aclarar la muestra: ahí sólo es
// marca lo que supera 27,5 (REVOQUE), y si algún tinte se sale del octeto el
// color sube en media precisión en vez de recortarse.
export function coloresConMateria(geometria, c, conMuestra = false) {
  const marca = conMuestra ? 27.5 : 1.5
  let marcado = false, claro = false
  for (let i = 0; i < c.length; i++) {
    // Con muestra sólo valen las marcas de revoque: otra materia se descarta
    // aquí, porque leída como tinte saldría en rojo vivo.
    if (conMuestra && i % 3 === 0 && c[i] > 2.001 && c[i] <= marca) c[i] %= 2
    if (i % 3 === 0 && c[i] > marca) {
      marcado = true
      if (c[i] % 2 > 1.001) claro = true
    } else if (c[i] > 1.001) claro = true
  }
  if (!marcado && !conMuestra) {
    geometria.setAttribute('color', new T.Float32BufferAttribute(c, 3))
    return
  }
  const n = (c.length / 3) * 4
  const medio = conMuestra && claro
  const datos = medio ? new Uint16Array(n) : new Uint8Array(n)
  const canal = medio
    ? T.DataUtils.toHalfFloat
    : (v) => Math.round(Math.min(1, Math.max(0, v)) * 255)
  for (let i = 0, j = 0; i < c.length; j += 4) {
    const k = c[i] > marca ? Math.floor(c[i] / 2) : 0
    datos[j] = canal(c[i++] - 2 * k)
    datos[j + 1] = canal(c[i++])
    datos[j + 2] = canal(c[i++])
    datos[j + 3] = medio ? canal(k) : k
  }
  const lote = new T.InterleavedBuffer(datos, 4)
  if (medio) lote.isFloat16BufferAttribute = true
  lote.onUpload(soltar)
  geometria.setAttribute('color', new T.InterleavedBufferAttribute(lote, 3, 0, !medio))
  geometria.setAttribute('materia', new T.InterleavedBufferAttribute(lote, 1, 3, false))
}

// `grainMap` es la muestra de `patina.js`: rojo, árido suelto; verde,
// churretes; azul, nubes; alfa, placas. Un nudo de ruido cuesta una lectura.
const cara = 'flat varying vec4 fCara;\nvarying vec3 vSitio;\n'
const comun = `
#define vMateria fCara.w
#define vCaraM fCara.xyz
#define vSitioM vSitio
// Metros sobre la cara (xy) y sin saltar entre las caras de un fuste (zw).
vec4 tramaM(){
  vec3 n=vCaraM, p=vSitioM;
  if(abs(n.y)>.85) return vec4(dot(p.xz,vec2(.963,.27)),dot(p.xz,vec2(-.27,.963)),dot(p.xz,vec2(.963,.27)),dot(p.xz,vec2(-.27,.963)));
  vec2 rumbo=n.xz/max(length(n.xz),1e-4);
  return vec4(dot(p.xz,vec2(rumbo.y,-rumbo.x)),p.y,dot(p.xz,vec2(.774,.944)),p.y);
}
float azarM(vec3 p){
  p=fract(mod(p,289.)*.3183099+vec3(.71,.113,.419)); p*=17.;
  return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
}
float ruidoM(vec2 p){
  vec2 i=floor(p), f=p-i; f=f*f*(3.-2.*f);
  return textureLod(grainMap,(i+f+.5)/512.,0.).r;
}
// k: puntos de pantalla por grano. El grano se apaga antes de parpadear.
float granoM(vec2 p,float k){ return k<=0. ? 0. : (ruidoM(p)-.5)*k; }
float juntaM(float d,float ancho,float w){
  return (1.-smoothstep(ancho-w*.5,ancho+w,d))*(1.-smoothstep(ancho*1.5,ancho*6.,w));
}
`

const cuerpo = `
float brilloM=0., durezaM=30., cieloM=0.;
if(DE_MATERIA){
  int k=int(vMateria+.5);
  vec3 p=vSitioM, c=limpioM;
  // t: metros sobre la cara. s: lo mismo sin saltar entre las caras de un fuste.
  vec4 trama=tramaM(); vec2 t=trama.xy, s=trama.zw;
  float paso=max(length(dFdx(p)),length(dFdy(p)));
  float fino=1.-smoothstep(.0035,.009,paso), medio=1.-smoothstep(.012,.03,paso), ancho=1.-smoothstep(.05,.12,paso);
  float tumbada=smoothstep(.55,.85,abs(vCaraM.y));
  float suelo=p.y-.1, pie=1.-smoothstep(.02,.55,suelo);
  vec4 nube=texture2D(grainMap,s*.171);
  float mancha=.5+.5*(nube.b-.5);
  if(k==1){
    // Cantera picada: cristal menudo, huella del puntero y agua que baja.
    float g=granoM(t*170.,fino), m=granoM(t*74.,fino), q=granoM(t*74.+.5,fino), h=granoM(s*23.,medio);
    c*=1.+.47*g+.36*m+.42*(m-q)+.17*h+.3*(mancha-.5);
    c=mix(c,c*.38,smoothstep(.2,.38,g*.8+.5*m)*.8);
    c=mix(c,c*1.3+.012,smoothstep(.24,.42,-g*.7-.5*m)*.5);
    c=mix(c,vec3(.2,.165,.13)*(.7+.6*mancha),pie*(.25+.35*smoothstep(.35,.75,ruidoM(s*7.))));
    c*=1.-.24*smoothstep(.5,.95,ruidoM(s*vec2(8.,.55)))*(1.-tumbada);
  } else if(k==2||k==10){
    // Tabla barnizada: la veta sigue la pieza, de pie (2) o tumbada (10).
    vec2 q=k==2?t:t.yx;
    float onda=ruidoM(vec2(q.x*8.,q.y*1.1+3.));
    float veta=ruidoM(vec2(q.x*66.+onda*8.,q.y*1.9+7.)), hebra=granoM(vec2(q.x*290.,q.y*9.),fino);
    c*=1.+medio*(.42*(veta-.5)+.38*hebra)+.26*(ruidoM(q*vec2(2.3,.7)+5.)-.5);
    float seca=smoothstep(.54,.86,.6*ruidoM(vec2(q.x*21.,q.y*2.7+9.))+.4*(1.-smoothstep(.0,1.1,suelo)));
    c=mix(c,dot(c,vec3(.33))*vec3(1.35,1.12,.9)+.012,seca*.55);
    c*=1.-.3*pie;
    brilloM=.24*(1.-seca)*(.6+veta); durezaM=26.; cieloM=.35;
  } else if(k==3){
    float n=granoM(s*31.,medio), g=granoM(t*180.,fino);
    c*=1.+.26*n+.17*g;
    float oxido=smoothstep(.25,.5,granoM(s*vec2(33.,15.)+5.,medio)+.12*pie);
    // Sobre pintura clara el óxido mancha; en negro agujerearía los barrotes.
    float clara=smoothstep(.16,.45,dot(c,vec3(.33)));
    c=mix(c,mix(vec3(.125,.075,.05),c*vec3(.68,.5,.38),clara),oxido*.7*(1.-.35*clara));
    brilloM=.42*(1.-.7*oxido); durezaM=40.; cieloM=.3;
  } else if(k==4){
    // Chapa lacada o aluminio: limpia, con agua seca y algún golpe.
    float agua=ruidoM(vec2(t.x*17.,p.y*.8+4.));
    c*=1.+.1*(mancha-.5)+.05*granoM(t*150.,fino);
    c*=1.-.16*smoothstep(.55,1.,agua)*(1.-tumbada)*ancho-.2*pie*(.5+.7*mancha);
    brilloM=.34; durezaM=34.; cieloM=.8;
  } else if(k==5){
    // Lona: trama cruzada, polvo arriba, arrugas y el sol que la come.
    vec2 h=t*190.;
    float tejido=(sin(h.x*3.1416)*sin(h.y*3.1416))*(1.-smoothstep(.0016,.0036,paso));
    float arruga=ruidoM(vec2(t.x*7.+1.7*ruidoM(t*2.3+2.),t.y*1.6));
    c*=1.+.15*tejido+.14*granoM(t*vec2(260.,70.),fino)+.34*(arruga-.5);
    float sol=smoothstep(.35,.8,mancha)*.5+tumbada*.35;
    c=mix(c,c*.72+dot(c,vec3(.33))*.24+.018,sol*.6);
    c=mix(c,vec3(.33,.28,.22),(.1*tumbada+.2*pie)*(.5+mancha));
    cieloM=.18;
  } else if(k==6){
    // Ladrillo visto: hiladas a soga de 7,2 cm, cada pieza con su cochura.
    vec2 q=vec2(t.x/.252,p.y/.072); float fila=floor(q.y);
    q.x+=.5*mod(fila,2.)+.02*azarM(vec3(fila,3.,1.));
    vec2 i=vec2(floor(q.x),fila), f=fract(q);
    float w=paso, m=granoM(t*80.,medio), d=min(min(f.x,1.-f.x)*.252,min(f.y,1.-f.y)*.072)+.0014*m;
    float a=azarM(vec3(i,2.)), b=fract(a*37.);
    float llaga=juntaM(d,.0052,w), sombra=juntaM(abs(f.y-.94)*.072,.004,w);
    c*=1.+(1.-smoothstep(.05,.14,w))*(.44*(a-.5)+vec3(.1,-.04,-.1)*(b-.5));
    c*=1.+.34*granoM(t*120.+9.,fino)+.2*m;
    c=mix(c,vec3(.36,.33,.29)*(.8+.4*mancha),llaga*.78);
    c*=1.-.3*sombra*(1.-llaga);
    c=mix(c,vec3(.44,.4,.36),.22*smoothstep(.55,.75,mancha)*(1.-smoothstep(.2,1.5,suelo)));
  } else if(k==7){
    // Sillería: hiladas de 36 cm, junta hundida y labra distinta por piedra.
    vec2 q=vec2(t.x/.74,p.y/.36); float fila=floor(q.y);
    q.x+=.5*mod(fila,2.)+.23*azarM(vec3(fila,1.,8.));
    vec2 i=vec2(floor(q.x),fila), f=fract(q), l=min(f,1.-f)*vec2(.74,.36);
    float w=paso, a=azarM(vec3(i,4.)), g=granoM(t*88.,fino), m=granoM(t*29.,medio);
    float junta=juntaM(min(l.x,l.y),.0055,w);
    float luz=juntaM(f.y<.5?.0:max(0.,(1.-f.y)*.36-.009),.005,w);
    c*=1.+.2*(a-.5)+.26*g+.22*m+.2*(mancha-.5);
    c*=(1.-.58*junta)*(1.+.13*luz*(1.-junta));
    c=mix(c,vec3(.22,.185,.145)*(.8+.4*mancha),pie*.4*(.4+mancha));
  } else if(k==8){
    // Moldura de yeso o cal: hollín donde no llega la lluvia, canto lavado.
    float g=granoM(t*110.,fino), m=granoM(t*26.,medio);
    c*=1.+.1*g+.11*m+.1*(mancha-.5);
    float boca=smoothstep(-.95,-.3,-vCaraM.y);
    c*=1.-(1.-boca)*.2-.15*smoothstep(.55,.95,ruidoM(s*vec2(7.,1.3)))*(1.-tumbada);
    c*=1.-.12*tumbada*step(0.,vCaraM.y)*mancha;
  } else if(k==9){
    // Granito pulido: cristales menudos y reflejo del cielo.
    float g=granoM(t*230.,fino), m=granoM(t*92.,fino);
    c*=1.+.42*m+.26*g+.12*(mancha-.5);
    c+=vec3(.12,.125,.13)*smoothstep(.34,.5,g+.4*m);
    c*=1.-.25*pie*mancha;
    brilloM=.95; durezaM=90.; cieloM=2.2;
  } else if(k==11){
    // Plancha impresa: tinta pareja, sol y chorretes finos en los bordes.
    c*=1.+.05*(mancha-.5)+.04*granoM(t*120.,fino);
    c*=1.-.1*smoothstep(.6,1.,ruidoM(vec2(t.x*23.,p.y*.9+2.)))*(1.-tumbada);
    brilloM=.12; durezaM=22.; cieloM=.35;
  } else if(k==12){
    // Luna de ventana: enfrente, el cielo sobre una línea de casas.
    vec3 mira=normalize(p-cameraPosition), r=reflect(mira,normalize(vCaraM));
    float hoja=floor(t.x*1.31)+floor(p.y*.7)*7., giro=azarM(vec3(hoja,4.,1.))-.5;
    r.x+=.035*giro+.006*sin(p.y*5.+hoja); r.y+=.03*giro;
    float rumbo=atan(r.x,r.z)*5.1, casa=floor(rumbo);
    float techo=.2+.2*azarM(vec3(casa,2.,6.)), alto=r.y/max(length(r.xz),.05);
    vec2 v=fract(vec2(rumbo*5.,alto*13.)); float hueco=step(.3,v.x)*step(v.x,.72)*step(.3,v.y)*step(v.y,.8);
    vec3 enfrente=mix(vec3(.2,.17,.14),vec3(.36,.32,.27),azarM(vec3(casa,8.,3.)))*(1.-.35*hueco);
    enfrente=mix(vec3(.09,.09,.095),enfrente,smoothstep(-.1,.04,alto));
    vec3 cielo=mix(vec3(.5,.57,.63),vec3(.16,.29,.47),smoothstep(techo,1.3,alto));
    vec3 fuera=mix(enfrente,cielo,smoothstep(techo-.02,techo+.02,alto));
    float vuelta=.13+.6*pow(clamp(1.-abs(dot(mira,normalize(vCaraM))),0.,1.),3.);
    c*=1.+.3*(mancha-.5);
    c=mix(c,fuera,vuelta*(1.-tumbada));
    c+=vec3(.028,.026,.023)*smoothstep(.45,1.,ruidoM(vec2(t.x*5.,p.y*1.7+8.)))*(.4+pie);
    brilloM=.5; durezaM=120.;
  } else if(k==13){
    // Cortina de enrollar: lamas de 8 cm, golpes, óxido abajo y polvo arriba.
    float l=fract(p.y/.08), w=clamp(paso/.08,0.,1.);
    float lama=(sin(l*6.2832)*.5+.5)*(1.-smoothstep(.25,.6,w))+.5*smoothstep(.25,.6,w);
    float raja=juntaM(min(l,1.-l)*.08,.004,paso);
    c*=.72+.42*lama+.14*(ruidoM(vec2(t.x*1.9,p.y*2.3+5.))-.5); c*=1.-.6*raja;
    c*=1.-.13*smoothstep(.55,1.,ruidoM(vec2(t.x*21.,p.y*.6+3.)));
    float oxido=smoothstep(.54,.86,ruidoM(vec2(t.x*13.,p.y*5.+2.))*.7+.42*(1.-smoothstep(.0,.7,suelo)));
    c=mix(c,vec3(.17,.1,.065)*(.7+.6*lama),oxido*.6);
    c+=.018*lama*smoothstep(.4,.75,mancha);
    brilloM=.22; durezaM=18.; cieloM=.5;
  }
  diffuseColor.rgb=max(c,vec3(.003));
}
#include <alphamap_fragment>`

const reflejo = `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
if(brilloM+cieloM>.01){
  vec3 mediaM=directLight.direction+geometryViewDir; mediaM/=max(length(mediaM),1e-5);
  float rasante=pow(clamp(1.-abs(dot(normal,geometryViewDir)),0.,1.),3.);
  reflectedLight.directDiffuse+=directLight.color*brilloM*.13*pow(max(dot(normal,mediaM),0.),durezaM)*step(0.,dot(normal,directLight.direction));
  reflectedLight.indirectDiffuse+=vec3(.5,.62,.74)*cieloM*(.012+.11*rasante);
}
#endif`

// Teléfono: dos lecturas de la muestra por punto y las mismas juntas. Sin
// grano de cristal, sin casas en el vidrio y con el brillo ya en el color.
const cuerpoCorto = `
if(DE_MATERIA){
  int k=int(vMateria+.5);
  vec3 p=vSitioM, c=limpioM;
  vec4 trama=tramaM(); vec2 t=trama.xy, s=trama.zw;
  float pie=1.-smoothstep(.12,.65,p.y), tumbada=step(.7,abs(vCaraM.y)), w=max(length(dFdx(p)),length(dFdy(p)));
  vec4 b=texture2D(grainMap,s*.171);
  vec4 a4=texture2D(grainMap,k==2?t*vec2(.31,.02):k==10?t.yx*vec2(.31,.02):t*.31);
  float g=a4.r-.5, mancha=b.b-.5, agua=b.g*(1.-tumbada);
  float cielo=0.;
  if(k==1||k==9){
    c*=1.+.75*g+.18*mancha-.3*agua-.3*pie;
    cielo=k==9?.09:0.;
  } else if(k==2||k==10){
    c*=1.+.6*g+.3*mancha-.3*pie; c=mix(c,dot(c,vec3(.33))*vec3(1.35,1.12,.9),.4*smoothstep(.1,.45,mancha));
    cielo=.012;
  } else if(k==3){
    c=mix(c*(1.+.3*g),mix(vec3(.125,.075,.05),c*.6,smoothstep(.16,.45,dot(c,vec3(.33)))),.6*smoothstep(.88,.96,a4.a)); cielo=.012;
  } else if(k==4||k==11){
    c*=1.+.06*mancha-.2*agua-.18*pie; cielo=.025;
  } else if(k==5){
    c*=1.+.22*g+.26*mancha; c=mix(c,vec3(dot(c,vec3(.33))),.12+.15*tumbada);
  } else if(k==6||k==7){
    vec2 pz=k==6?vec2(.252,.072):vec2(.74,.36), q=vec2(t.x,p.y)/pz; float fila=floor(q.y);
    q.x+=.5*mod(fila,2.)+(k==6?.02:.23)*fract(fila*.618);
    vec2 f=fract(q), l=min(f,1.-f)*pz; float a=fract(dot(floor(q),vec2(.7548,.5698)));
    float llaga=juntaM(min(l.x,l.y),.0055,w);
    c*=1.+(k==6?.4:.2)*(a-.5)*(1.-smoothstep(.05,.14,w))+.4*g+.14*mancha;
    c=mix(c,k==6?vec3(.34,.31,.27):c*.42,llaga*.78);
    c*=1.-.25*pie;
  } else if(k==8){
    c*=1.+.16*g+.1*mancha-.2*agua-.2*step(.7,-vCaraM.y);
  } else if(k==12){
    vec3 mira=normalize(p-cameraPosition);
    float v=1.-abs(dot(mira,normalize(vCaraM)));
    c=mix(c*(1.+.3*mancha),mix(vec3(.13,.12,.11),vec3(.42,.5,.58),smoothstep(.0,.4,mira.y)),(.15+.55*v*v*v)*(1.-tumbada));
  } else {
    float l=fract(p.y/.08), n=smoothstep(.02,.048,w);
    c*=.72+.42*mix(sin(l*6.2832)*.5+.5,.5,n)+.12*mancha-.15*agua;
    c*=1.-.55*juntaM(min(l,1.-l)*.08,.004,w);
    c=mix(c,vec3(.17,.1,.065),.55*smoothstep(.45,.8,b.a*.6+.5*(1.-smoothstep(.1,.8,p.y)))); cielo=.02;
  }
  if(cielo>0.){float v=1.-abs(dot(normalize(p-cameraPosition),normalize(vCaraM)));c+=vec3(.7,.86,1.)*cielo*(.25+2.*v*v*v);}
  diffuseColor.rgb=max(c,vec3(.003));
}
#include <alphamap_fragment>`

// Las materias 14 y 15 son revoques de `patina.js`: aquí no se tocan.
const DE_MATERIA = '(vMateria>.5&&vMateria<13.5)'

// muestra: la textura de `patina.js`, que se salta las piezas marcadas aquí.
export function conMateria(mat, muestra) {
  const previo = mat.onBeforeCompile, clave = mat.customProgramCacheKey, corto = isCoarse()
  mat.onBeforeCompile = (shader, renderer) => {
    previo.call(mat, shader, renderer)
    shader.uniforms.grainMap = { value: muestra }
    // `patina.js`, si va delante, ya manda la cara y el sitio.
    const mandado = shader.vertexShader.includes('fCara')
    shader.vertexShader =
      'attribute float materia;\n' + (mandado ? '' : cara) +
      (mandado ? shader.vertexShader : shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfCara=vec4(normal,materia); vSitio=position;'))
    const fragmento = shader.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec3 limpioM=diffuseColor.rgb;')
      .replace('#include <alphamap_fragment>', corto ? cuerpoCorto : cuerpo)
      .replace('#include <lights_fragment_end>', corto ? '#include <lights_fragment_end>' : reflejo)
    const muestreo = 'uniform sampler2D grainMap;'
    shader.fragmentShader =
      `#define DE_MATERIA ${DE_MATERIA}\n` +
      (mandado
        ? fragmento.replace('varying vec3 vSitio;', (d) => d + comun)
        : muestreo + '\n' + cara + comun + fragmento)
  }
  mat.customProgramCacheKey = () => clave.call(mat) + (corto ? '-materia-corta-4' : '-materia-4')
  return mat
}
