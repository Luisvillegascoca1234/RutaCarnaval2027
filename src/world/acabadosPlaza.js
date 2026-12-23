import * as T from 'three'
import { isCoarse } from './gpuMemory'

// Materia de las piezas de la plaza: hierro pintado, bronce, piedra, madera y
// chapa. Se calcula en metros sobre cada pieza, sin texturas: no ocupa memoria,
// no se repite entre dos bancos y conserva el detalle a un palmo.
const LISO = 0, HIERRO = 1, BRONCE = 2, PIEDRA = 3, MADERA = 4, CHAPA = 5, FLOR = 6
const grupos = [
  [HIERRO, [0x293730]],
  [BRONCE, [0x70563b, 0x977048, 0xcca15d, 0x996a3d, 0x88603b, 0xba8b55, 0xc1985e, 0x79522d, 0x865533, 0x66432c, 0xad7440]],
  [PIEDRA, [0xe6d7c1, 0x967971, 0xdbcbba, 0xe9e1d2, 0xc6b9aa, 0x9b806e, 0xc2ac92, 0xcfbca8, 0xaf8b77, 0x9c7564, 0xd7b799, 0xad9d8d]],
  [MADERA, [0xba763d, 0x99552c, 0xae6534, 0xca8642]],
  [CHAPA, [0x35463c, 0x7aa18e, 0x3f6958, 0x587b68, 0x4a745e, 0x904936, 0xb06547, 0xf9e5c7, 0x3d5975, 0x894b36, 0xbcb8aa, 0x8c8982, 0x807e70]],
  [FLOR, [0x8ea840, 0xa83a2c, 0xd8a832, 0x567736, 0xb83a2e, 0xdfb135, 0x4b7034]],
]
const materia = new Map(grupos.flatMap(([k, colores]) => colores.map((c) => [c, k])))

// Cuatro octetos por pieza: materia, sorteo, y si es una caja con aristas.
export function fichaAcabado(color, i, caja) {
  return [materia.get(color) ?? LISO, (i * 97 + 31) % 256, caja ? 255 : 0, 0]
}

const corto = () => (isCoarse() ? '#define CORTO\n' : '')
// Lo que es igual en toda la pieza viaja junto: medidas y, en el cuarto número,
// materia + 16 si es caja + sorteo. Sin `flat`: donde falta el ajuste de vértice
// de `walk.js`, Metal rehace los índices y la plaza tarda el doble. El sorteo va
// entre .05 y .95 para que interpolar no cambie la parte entera. El teléfono sólo
// recibe cuatro números más: el punto de la pieza y su altura en la plaza.
const paso = `
varying vec4 vFicha;
#ifdef CORTO
varying vec4 vPunto;
#define vPieza vPunto.xyz
#else
varying vec3 vSitio, vPieza;
#endif
`
const azar = `
float azar(vec3 p){
  p = fract(p*.3183099+vec3(.71,.113,.419)); p *= 17.;
  return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
}
#ifdef CORTO
// Teléfono: ruido en el plano que mejor mira la cara, con la mitad de sorteos.
int eje=2;
float ruido(vec3 v){
  vec2 p=eje==0 ? v.zy : eje==1 ? v.xz : v.xy, i=floor(p), f=p-i; f=f*f*(3.-2.*f);
  vec4 h=vec4(i,i+1.); h=fract(h*.3183099+vec4(.71,.113,.71,.113))*17.;
  vec4 a=h.xzxz, b=h.yyww;
  a=fract(a*b*(a+b)*.731);
  return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);
}
#else
float ruido(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(azar(i),azar(i+vec3(1,0,0)),f.x),mix(azar(i+vec3(0,1,0)),azar(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(azar(i+vec3(0,0,1)),azar(i+vec3(1,0,1)),f.x),mix(azar(i+vec3(0,1,1)),azar(i+vec3(1,1,1)),f.x),f.y),f.z);
}
#endif
// Se apaga antes de que el grano sea más fino que un punto de pantalla.
float grano(vec3 p){
  vec3 d=fwidth(p);
  float k=1.-smoothstep(.45,1.15,max(d.x,max(d.y,d.z)));
  return k<=0. ? 0. : (ruido(p)-.5)*k;
}
float raya(float d, float ancho){
  float w=fwidth(d);
  return (1.-smoothstep(ancho-w*.5,ancho+w,d))*(1.-smoothstep(ancho*1.5,ancho*5.,w));
}
`

const comun = paso + azar

const color = `
#include <color_fragment>
float brillo=0., dureza=30.;
{
  int ficha=int(vFicha.w), clase=ficha&15;
  bool caja=ficha>15;
  float s=(vFicha.w-float(ficha)-.05)/.9;
  vec3 vTalla=vFicha.xyz, l=vPieza, c=diffuseColor.rgb;
  #ifdef CORTO
  vec3 p=vec3(l.x+s*31.,vPunto.w,l.z+s*17.);
  #else
  vec3 p=vSitio;
  #endif
  vec3 cara=cross(dFdx(p),dFdy(p)); cara/=max(length(cara),1e-12);
  #ifdef CORTO
  vec3 frente=abs(cara);
  eje=frente.x>max(frente.y,frente.z) ? 0 : frente.y>frente.z ? 1 : 2;
  #endif
  float canto=1.;
  if(caja){
    vec3 e=.5*vTalla-abs(l);
    canto=max(min(e.x,e.y),min(max(e.x,e.y),e.z));
  }
  float pie=1.-smoothstep(.12,.62,p.y);
  if(clase==1){
    float n=grano(p*26.), f=grano(p*210.);
    c*=1.+.34*n+.2*f;
    float gasto=smoothstep(.2,.46,grano(p*vec3(38.,17.,38.))+.13*(1.-smoothstep(.0,.012,canto)));
    c=mix(c,vec3(.115,.082,.058),gasto*.75);
    c*=1.-.3*pie;
    c+=.016*(1.-smoothstep(.002,.009,canto));
    brillo=.46*(1.-.7*gasto)*(1.+.8*n); dureza=46.;
  } else if(clase==2){
    float n=ruido(p*7.+s*9.), f=grano(p*64.);
    c*=.66+.5*n+.38*f;
    float verdin=smoothstep(.47,.78,n*.55+.34*ruido(p*vec3(19.,5.,19.))+.13*cara.y);
    c=mix(c,vec3(.115,.205,.158)*(1.+f),verdin*.5);
    brillo=.62*(1.-.72*verdin); dureza=21.;
  } else if(clase==3){
    float claro=dot(c,vec3(.333));
    #ifdef CORTO
    float mota=grano(p*118.), cristal=mota, veta=ruido(p*2.3);
    #else
    float cristal=grano(p*168.), mota=grano(p*62.), veta=ruido(p*2.3+1.7*ruido(p*5.1));
    #endif
    float roja=1.-smoothstep(.29,.42,claro); // granito rojizo; el resto es piedra clara
    c*=1.+(.13+.47*roja)*cristal+(.09+.35*roja)*mota+.15*(veta-.5);
    c=mix(c,c*vec3(.52,.5,.5),smoothstep(.27,.4,cristal+.35*mota)*(.08+.77*roja));
    #ifndef CORTO
    // Vetas grises del mármol claro.
    vec3 m=p*mat3(.8,.36,-.48,-.6,.48,-.64,0.,.8,.6)*vec3(3.4,.9,.9);
    float hilo=abs(ruido(m+.9*ruido(p*4.3)+.3*ruido(p*17.))-.5);
    float parte=smoothstep(.4,.75,ruido(p*1.9+11.));
    c*=1.-parte*(.2*(1.-smoothstep(.0,.02,hilo))+.09*(1.-smoothstep(.0,.13,hilo)))*smoothstep(.3,.6,claro);
    #endif
    if(caja){
      // Llagas entre losas y arista rozada.
      vec2 paso=vTalla.xz/max(vec2(1.),floor(vTalla.xz/vec2(.96)+.5));
      vec3 frente=abs(cross(dFdx(l),dFdy(l))); frente/=max(length(frente),1e-12);
      vec2 q=abs(fract((l.xz+.5*vTalla.xz)/paso)*paso-.5*paso)-.5*paso;
      float junta=max(raya(-q.x,.0042)*step(frente.x,.7)*step(paso.x+.01,vTalla.x),
                      raya(-q.y,.0042)*step(frente.z,.7)*step(paso.y+.01,vTalla.z));
      c*=1.-.52*junta;
      float roce=1.-smoothstep(.004,.02+.02*mota,canto);
      c=mix(c,c*1.16+.022,roce*.6);
      c*=1.+.05*(azar(floor((l.xzz+.5*vTalla.xzz)/paso.xyy)+s*50.)-.5);
    }
    // Chorreo por los paramentos y polvo en lo pisado.
    float muro=1.-smoothstep(.3,.8,abs(cara.y));
    // El agua baja en hilos desiguales y sólo por algunos tramos.
    #ifdef CORTO
    float tramo=smoothstep(.42,.7,veta), agua=ruido(vec3(p.x*13.,p.y*.8,p.z*13.)), polvo=veta, barro=agua;
    #else
    float tramo=smoothstep(.42,.7,ruido(p*vec3(1.3,.35,1.3)+7.));
    float agua=ruido(vec3(p.x*13.+2.*ruido(p*3.),p.y*.8,p.z*13.));
    float polvo=ruido(p*vec3(3.1,1.,3.1)), barro=ruido(p*vec3(6.,9.,6.));
    #endif
    c*=1.-muro*tramo*(.12+.14*roja)*smoothstep(.45,.9,agua);
    c*=1.-(1.-muro)*.15*smoothstep(.42,.75,polvo);
    c=mix(c,vec3(.24,.19,.145)*(.7+.6*veta),muro*pie*(.1+.14*roja+.26*smoothstep(.35,.7,barro)));
    brillo=.13*roja; dureza=50.;
  } else if(clase==4){
    // La veta sigue el largo de la tabla y cada una trae la suya.
    vec3 q=vec3(l.x+s*41.,l.y+s*7.,l.z+s*13.);
    float onda=ruido(q*vec3(1.4,9.,9.));
    float veta=ruido(vec3(q.x*2.1,(q.y+q.z)*58.+onda*7.,s*9.));
    float fibra=grano(vec3(q.x*11.,q.y*260.,q.z*260.));
    c*=.76+.42*veta+.42*fibra+.15*(s-.5);
    vec2 nudo=vec2(fract(q.x*.8+s)-.5,(l.z+l.y)*9.+.4*(s-.5));
    float n=length(nudo*vec2(6.5,1.35));
    c*=1.-.6*(1.-smoothstep(.16,.42,n))-.16*(1.-smoothstep(.02,.1,abs(n-.6)));
    // Barniz perdido donde se sienta la gente y en los cantos.
    float gasto=smoothstep(.47,.74,.66*ruido(q*vec3(3.,19.,19.))+.34*(1.-smoothstep(.0,.014,canto)));
    c=mix(c,vec3(.36,.27,.19)*(.82+.4*veta+.3*fibra),gasto*.5);
    float perno=length(vec2(abs(l.x)-.848,min(abs(l.z),abs(l.y))==abs(l.y)?l.z:l.y));
    c=mix(c,vec3(.05),(1.-smoothstep(.007,.0105,perno))*step(vTalla.x,2.4));
    brillo=.2*(1.-gasto)*(.6+veta); dureza=34.;
  } else if(clase==5){
    float n=ruido(p*5.+s*7.), f=grano(p*140.);
    c*=.87+.24*n+.2*f;
    float agua=ruido(vec3(p.x*11.,p.y*.7,p.z*11.));
    c*=1.-.24*smoothstep(.55,.9,agua)*(1.-abs(cara.y)*.6);
    float saltado=smoothstep(.27,.4,grano(p*vec3(21.,15.,21.))+.12*(1.-smoothstep(.0,.014,canto)));
    c=mix(c,vec3(.2,.115,.07),saltado*.55);
    c*=1.-.24*pie;
    brillo=.2; dureza=30.;
  } else if(clase==6){
    // Tapiz de plantas menudas: cabezas de flor sobre hoja oscura.
    vec2 q=p.xz*21.; vec2 i=floor(q);
    float cerca=9., tono=0.;
    for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){
      vec2 o=vec2(float(a),float(b));
      float h=azar(vec3(i+o,3.)), k=azar(vec3(i+o,8.));
      float d=length(i+o+vec2(h,k)-q);
      if(d<cerca){cerca=d; tono=h;}
    }
    float hoja=1.-smoothstep(.34,.6,cerca);
    float lejos=smoothstep(.4,1.2,max(fwidth(q.x),fwidth(q.y)));
    c=mix(mix(vec3(.05,.09,.028),c*(.66+.75*tono)*(1.25-.8*cerca),hoja),c*.72,lejos);
  }
  diffuseColor.rgb=max(c,vec3(.004));
}`

export function acabadoPlaza(mat, instancias) {
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      corto() + 'attribute vec4 acabado;\n' + paso +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec3 tallaP=vec3(1.), sitioP=position;
        #ifdef USE_INSTANCING
          tallaP=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
          sitioP=(instanceMatrix*vec4(position,1.)).xyz;
        #endif
        vFicha=vec4(tallaP,floor(acabado.x*255.+.5)+16.*step(.5,acabado.z)+.05+.9*acabado.y);
        vPieza=position*tallaP;
        #ifdef CORTO
          vPunto.w=sitioP.y;
        #else
          vSitio=sitioP;
        #endif`,
      )
    shader.fragmentShader =
      corto() + comun +
      shader.fragmentShader
        .replace('#include <color_fragment>', color)
        .replace(
          '#include <lights_fragment_end>',
          `#include <lights_fragment_end>
          #if NUM_DIR_LIGHTS > 0
            if(brillo>.01){
              vec3 medio=directLight.direction+geometryViewDir; medio/=max(length(medio),1e-5);
              reflectedLight.directDiffuse+=directLight.color*brillo*.16*pow(max(dot(normal,medio),0.),dureza)*step(0.,dot(normal,directLight.direction));
              reflectedLight.indirectDiffuse+=vec3(.55,.68,.8)*brillo*.09*pow(clamp(1.-dot(normal,geometryViewDir),0.,1.),3.);
            }
          #endif`,
        )
  }
  mat.customProgramCacheKey = () => 'plaza-acabados-3' + corto() + (instancias ? '-piezas' : '')
  return mat
}

// Baldosa de la plaza: cada pieza con su tono, alguna repuesta, y las manchas de
// uso en metros, para que el dibujo de 3,6 m no se vea repetido.
export function acabadoBaldosa(mat) {
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader =
      corto() + azar +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        {
          vec2 sitio=vMapUv*3.6; // un dibujo, 3,6 m
          vec3 p=vec3(sitio,0.), c=diffuseColor.rgb;
          vec2 pieza=floor(vMapUv*8.);
          float t=azar(vec3(pieza,1.)), u=fract(t*37.);
          c*=1.+.13*(t-.5);
          c=mix(c,c*vec3(.8,.83,.87),step(.955,u));
          c=mix(c,c*vec3(1.06,.95,.9),step(u,.05));
          #ifdef CORTO
          c*=1.-.2*smoothstep(.42,.85,ruido(p*.8));
          #else
          float mugre=ruido(p*.55)*.6+ruido(p*1.9)*.28+ruido(p*7.)*.12;
          c*=1.-.2*smoothstep(.46,.8,mugre);
          c*=1.+.16*grano(p*95.)+.1*grano(p*31.);
          // Goterones y chicles pisados.
          vec2 q=sitio*2.3, i=floor(q);
          vec2 h=vec2(azar(vec3(i,2.)),azar(vec3(i,7.)));
          float d=length(q-i-.15-.7*h), r=.018+.05*h.x*h.x;
          c*=1.-.34*step(.52,azar(vec3(i,11.)))*(1.-smoothstep(r*.7,r,d));
          #endif
          diffuseColor.rgb=c;
        }`,
      )
  }
  mat.customProgramCacheKey = () => 'plaza-baldosa-2' + corto()
  return mat
}
