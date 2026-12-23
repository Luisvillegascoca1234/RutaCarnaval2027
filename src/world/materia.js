import * as T from 'three'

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
// marca lo que supera 26 (REVOQUE), y si algún tinte se sale del octeto el
// color sube en media precisión en vez de recortarse.
export function coloresConMateria(geometria, c, conMuestra = false) {
  const marca = conMuestra ? 26 : 1.5
  let marcado = false, claro = false
  for (let i = 0; i < c.length; i++) {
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

const comun = `
flat varying float vMateria;
flat varying vec3 vCaraM;
varying vec3 vSitioM;
varying vec2 vTrama;
float azarM(vec3 p){
  p=fract(mod(p,289.)*.3183099+vec3(.71,.113,.419)); p*=17.;
  return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
}
float ruidoM(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(azarM(i),azarM(i+vec3(1,0,0)),f.x),mix(azarM(i+vec3(0,1,0)),azarM(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(azarM(i+vec3(0,0,1)),azarM(i+vec3(1,0,1)),f.x),mix(azarM(i+vec3(0,1,1)),azarM(i+vec3(1,1,1)),f.x),f.y),f.z);
}
// k: puntos de pantalla por grano. El grano se apaga antes de parpadear.
float granoM(vec3 p,float k){ return k<=0. ? 0. : (ruidoM(p)-.5)*k; }
float juntaM(float d,float ancho,float w){
  return (1.-smoothstep(ancho-w*.5,ancho+w,d))*(1.-smoothstep(ancho*1.5,ancho*6.,w));
}
`

const cuerpo = `
float brilloM=0., durezaM=30., cieloM=0.;
if(vMateria>.5&&vMateria<13.5){
  int k=int(vMateria+.5);
  vec3 p=vSitioM, c=limpioM;
  vec2 t=vTrama;
  float paso=max(length(dFdx(p)),length(dFdy(p)));
  float fino=1.-smoothstep(.0035,.009,paso), medio=1.-smoothstep(.012,.03,paso), ancho=1.-smoothstep(.05,.12,paso);
  float tumbada=smoothstep(.55,.85,abs(vCaraM.y));
  float suelo=p.y-.1, pie=1.-smoothstep(.02,.55,suelo);
  float mancha=ruidoM(p*2.1)*.6+ruidoM(p*6.7)*.4;
  if(k==1){
    // Cantera picada: cristal menudo, huella del puntero y agua que baja.
    float g=granoM(p*170.,fino), m=granoM(p*74.,fino), q=granoM(p*74.+vec3(.5,.8,.5),fino), h=granoM(p*23.,medio);
    c*=1.+.55*g+.42*m+.5*(m-q)+.2*h+.3*(mancha-.5);
    c=mix(c,c*.38,smoothstep(.17,.33,g*.8+.5*m)*.8);
    c=mix(c,c*1.3+.012,smoothstep(.2,.36,-g*.7-.5*m)*.5);
    c=mix(c,vec3(.2,.165,.13)*(.7+.6*mancha),pie*(.25+.35*smoothstep(.35,.7,ruidoM(p*7.))));
    c*=1.-.24*smoothstep(.48,.85,ruidoM(vec3(p.x*8.,p.y*.55,p.z*8.)))*(1.-tumbada);
  } else if(k==2||k==10){
    // Tabla barnizada: la veta sigue la pieza, de pie (2) o tumbada (10).
    vec2 q=k==2?t:t.yx;
    float onda=ruidoM(vec3(q.x*8.,q.y*1.1,3.));
    float veta=ruidoM(vec3(q.x*66.+onda*8.,q.y*1.9,7.)), hebra=granoM(vec3(q.x*290.,q.y*9.,1.),fino);
    c*=1.+medio*(.5*(veta-.5)+.45*hebra)+.3*(ruidoM(vec3(q*vec2(2.3,.7),5.))-.5);
    float seca=smoothstep(.52,.8,.6*ruidoM(vec3(q.x*21.,q.y*2.7,9.))+.4*(1.-smoothstep(.0,1.1,suelo)));
    c=mix(c,dot(c,vec3(.33))*vec3(1.35,1.12,.9)+.012,seca*.55);
    c*=1.-.3*pie;
    brilloM=.24*(1.-seca)*(.6+veta); durezaM=26.; cieloM=.35;
  } else if(k==3){
    float n=granoM(p*31.,medio), g=granoM(p*180.,fino);
    c*=1.+.3*n+.2*g;
    float oxido=smoothstep(.22,.44,granoM(p*vec3(33.,15.,33.),medio)+.12*pie);
    c=mix(c,vec3(.125,.075,.05),oxido*.7);
    brilloM=.42*(1.-.7*oxido); durezaM=40.; cieloM=.3;
  } else if(k==4){
    // Chapa lacada o aluminio: limpia, con agua seca y algún golpe.
    float agua=ruidoM(vec3(t.x*17.,p.y*.8,4.));
    c*=1.+.1*(mancha-.5)+.06*granoM(p*150.,fino);
    c*=1.-.16*smoothstep(.55,.92,agua)*(1.-tumbada)*ancho-.2*pie*(.5+.7*mancha);
    brilloM=.34; durezaM=34.; cieloM=.8;
  } else if(k==5){
    // Lona: trama cruzada, polvo arriba, arrugas y el sol que la come.
    vec2 h=t*190.;
    float trama=(sin(h.x*3.1416)*sin(h.y*3.1416))*(1.-smoothstep(.0016,.0036,paso));
    float arruga=ruidoM(vec3(t.x*7.+1.7*ruidoM(vec3(t*2.3,2.)),t.y*1.6,6.));
    c*=1.+.15*trama+.16*granoM(vec3(t*vec2(260.,70.),2.),fino)+.4*(arruga-.5);
    float sol=smoothstep(.35,.8,mancha)*.5+tumbada*.35;
    c=mix(c,c*.72+dot(c,vec3(.33))*.24+.018,sol*.6);
    c=mix(c,vec3(.33,.28,.22),(.1*tumbada+.2*pie)*(.5+mancha));
    cieloM=.18;
  } else if(k==6){
    // Ladrillo visto: hiladas a soga de 7,2 cm, cada pieza con su cochura.
    vec2 q=vec2(t.x/.252,p.y/.072); float fila=floor(q.y);
    q.x+=.5*mod(fila,2.)+.02*azarM(vec3(fila,3.,1.));
    vec2 i=vec2(floor(q.x),fila), f=fract(q);
    float w=paso, d=min(min(f.x,1.-f.x)*.252,min(f.y,1.-f.y)*.072)+.0016*granoM(p*80.,medio);
    float a=azarM(vec3(i,2.)), b=azarM(vec3(i,9.));
    float llaga=juntaM(d,.0052,w), sombra=juntaM(abs(f.y-.94)*.072,.004,w);
    c*=1.+(1.-smoothstep(.05,.14,w))*(.44*(a-.5)+vec3(.1,-.04,-.1)*(b-.5));
    c*=1.+.4*granoM(p*120.,fino)+.22*granoM(p*33.,medio);
    c=mix(c,vec3(.36,.33,.29)*(.8+.4*mancha),llaga*.78);
    c*=1.-.3*sombra*(1.-llaga);
    c=mix(c,vec3(.44,.4,.36),.22*smoothstep(.55,.8,mancha)*(1.-smoothstep(.2,1.5,suelo)));
  } else if(k==7){
    // Sillería: hiladas de 36 cm, junta hundida y labra distinta por piedra.
    vec2 q=vec2(t.x/.74,p.y/.36); float fila=floor(q.y);
    q.x+=.5*mod(fila,2.)+.23*azarM(vec3(fila,1.,8.));
    vec2 i=vec2(floor(q.x),fila), f=fract(q), l=min(f,1.-f)*vec2(.74,.36);
    float w=paso, a=azarM(vec3(i,4.)), g=granoM(p*88.,fino), m=granoM(p*29.,medio);
    float junta=juntaM(min(l.x,l.y),.0055,w);
    float luz=juntaM(f.y<.5?.0:max(0.,(1.-f.y)*.36-.009),.005,w);
    c*=1.+.2*(a-.5)+.3*g+.26*m+.2*(mancha-.5);
    c*=(1.-.58*junta)*(1.+.13*luz*(1.-junta));
    c=mix(c,vec3(.22,.185,.145)*(.8+.4*mancha),pie*.4*(.4+mancha));
  } else if(k==8){
    // Moldura de yeso o cal: hollín donde no llega la lluvia, canto lavado.
    float g=granoM(p*110.,fino), m=granoM(p*26.,medio);
    c*=1.+.11*g+.13*m+.1*(mancha-.5);
    float boca=smoothstep(-.95,-.3,-vCaraM.y);
    c*=1.-(1.-boca)*.2-.15*smoothstep(.55,.85,ruidoM(vec3(p.x*7.,p.y*1.3,p.z*7.)))*(1.-tumbada);
    c*=1.-.12*tumbada*step(0.,vCaraM.y)*mancha;
  } else if(k==9){
    // Granito pulido: cristales menudos y reflejo del cielo.
    float g=granoM(p*230.,fino), m=granoM(p*92.,fino);
    c*=1.+.5*m+.3*g+.12*(mancha-.5);
    c+=vec3(.12,.125,.13)*smoothstep(.3,.44,g+.4*m);
    c*=1.-.25*pie*mancha;
    brilloM=.95; durezaM=90.; cieloM=2.2;
  } else if(k==11){
    // Plancha impresa: tinta pareja, sol y chorretes finos en los bordes.
    c*=1.+.05*(mancha-.5)+.05*granoM(p*120.,fino);
    c*=1.-.1*smoothstep(.6,.95,ruidoM(vec3(t.x*23.,p.y*.9,2.)))*(1.-tumbada);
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
    c+=vec3(.028,.026,.023)*smoothstep(.45,.9,ruidoM(vec3(t.x*5.,p.y*1.7,8.)))*(.4+pie);
    brilloM=.5; durezaM=120.;
  } else if(k==13){
    // Cortina de enrollar: lamas de 8 cm, golpes, óxido abajo y polvo arriba.
    float l=fract(p.y/.08), w=clamp(paso/.08,0.,1.);
    float lama=(sin(l*6.2832)*.5+.5)*(1.-smoothstep(.25,.6,w))+.5*smoothstep(.25,.6,w);
    float raja=juntaM(min(l,1.-l)*.08,.004,paso);
    float golpe=ruidoM(vec3(t.x*1.9,p.y*2.3,5.));
    c*=.72+.42*lama+.16*(golpe-.5); c*=1.-.6*raja;
    c*=1.-.13*smoothstep(.55,.9,ruidoM(vec3(t.x*21.,p.y*.6,3.)));
    float oxido=smoothstep(.5,.8,ruidoM(vec3(t.x*13.,p.y*5.,2.))*.7+.42*(1.-smoothstep(.0,.7,suelo)));
    c=mix(c,vec3(.17,.1,.065)*(.7+.6*lama),oxido*.6);
    c+=.018*lama*smoothstep(.4,.8,mancha);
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

export function conMateria(mat) {
  const previo = mat.onBeforeCompile, clave = mat.customProgramCacheKey
  mat.onBeforeCompile = (shader, renderer) => {
    previo.call(mat, shader, renderer)
    shader.vertexShader =
      `attribute float materia;
      flat varying float vMateria;
      flat varying vec3 vCaraM;
      varying vec3 vSitioM;
      varying vec2 vTrama;
      ` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vMateria=materia; vCaraM=normal; vSitioM=position;
        vec2 rumboM=normal.xz/max(length(normal.xz),1e-4);
        vTrama=abs(normal.y)>.85?vec2(dot(position.xz,vec2(.963,.27)),dot(position.xz,vec2(-.27,.963)))
          :vec2(dot(position.xz,vec2(rumboM.y,-rumboM.x)),position.y);`,
      )
    shader.fragmentShader =
      comun +
      shader.fragmentShader
        .replace('#include <color_fragment>', '#include <color_fragment>\nvec3 limpioM=diffuseColor.rgb;')
        .replace('#include <alphamap_fragment>', cuerpo)
        .replace('#include <lights_fragment_end>', reflejo)
  }
  mat.customProgramCacheKey = () => clave.call(mat) + '-materia'
  return mat
}
