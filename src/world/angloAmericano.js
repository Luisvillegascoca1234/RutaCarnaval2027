import { tigo } from './octubreNortePiezas'
import { garabato, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { volumen, cuatroAguas, dosAguas, verja, plantas, ventanaReja, arbolLote, suelo,
  teja, chapa, crema, cal } from './colegiosPiezas'

// Colegio Anglo Americano, calle Baptista entre Sucre y Bolívar. El
// bloque de tres plantas de la esquina con Sucre conserva las franjas
// verde agua bajo los alféizares, la carpintería marrón y el pabellón de
// vidrio de la entrada con el rótulo y el escudo. Panorámicas de 2015.
const verdeAgua=0x6fb3a2, nogal=0x7a3e2c, azulTigo=0x3e6eac, durazno=0xe3a98a

// Frente a Baptista. a=0 junto al hueco de la cancha y a=W en la esquina
// de Sucre. La fachada se retira 4.1 m tras la verja de la vereda.
function angloAmericano(g,detalle){
  const {W,box,panel,label,ring,plano}=g
  // El bloque de tres plantas tiene 11 m de fondo, como se lee desde
  // Sucre; detrás sigue un ala de dos plantas hasta el patio.
  const f=-4.1, fondo=-15.1, ala=-22, a0=.9, a1=W-3.5, H=10.5, H2=6.9
  verja(g,detalle,0,W,-.18,{puerta:9.1})
  if(!detalle){
    suelo(g,0,W,-.36,f,.05,0xc8c2b6)
    volumen(g,a0,a1,f,fondo,0,H,crema)
    box((a0+a1)/2,H+.1,(f+fondo)/2,a1-a0+.3,.2,fondo-f-.3,0xf4efe2)
    cuatroAguas(g,a0,a1,f,fondo,H+.2,1.75,teja)
    volumen(g,a0+.4,a1-.3,fondo,ala,0,H2,crema)
    box((a0+a1)/2,H2+.08,(fondo+ala)/2,a1-a0-.4,.16,ala-fondo,0xf4efe2)
    cuatroAguas(g,a0+.4,a1-.3,fondo-.2,ala,H2+.16,1.3,teja,.4)
    box((a0+a1)/2,.3,f+.03,a1-a0,.6,.08,0xd9ceb2)
    // Pabellón de vidrio de dos alturas: marco y pilar central blancos,
    // losa volada y vidrio gris azulado que refleja el cielo.
    volumen(g,5.6,12.6,f+2.7,f,0,6.9,0x8a9aa0)
    box(9.1,7.06,f+1.3,7.6,.32,3.2,cal)
    panel(9.1,3.45,f+2.72,7,6.9,0x9fb7bd,'espejo')
    box(9.1,3.45,f+2.77,.62,6.9,.14,cal)
    for(const x of [5.75,12.45])box(x,3.45,f+2.77,.3,6.9,.14,cal)
    box(9.1,3.62,f+2.78,7,.26,.12,cal)
    arbolLote(g,W-1.7,-2,7.4,1.5)
    arbolLote(g,1.6,-2.2,6.5,1.3)
  }else{
    for(const x of [7.1,10.9])box(x,3.45,f+2.76,.07,6.9,.07,0xdcd9d0)
    for(const y of [2.35,5.4])box(9.1,y,f+2.76,7,.07,.07,0xdcd9d0)
    panel(10.9,1.2,f+2.8,2.1,2.3,0x1d2326,'cristal')
    g.railing(10.9,.02,f+2.88,2.2,2.3,0xf2f0ea)
    label('ANGLO AMERICAN SCHOOL',15.25,6.92,f+.06,4.9,.4,0x2f5f53)
    ring(13.4,5.05,f+.05,0,0,.66,0x2f5d4f,18)
    ring(13.4,5.05,f+.06,.48,.48,.09,0xe8dcb9,18)
    panel(13.4,5.02,f+.07,.36,.46,0xb9332c)
  }
  plantas(g,detalle,{a0,a1,d:f,pisos:3,alto:3.3,base:.25,ancho:2.45,altoV:1.5,paso:3.2,marco:nogal,
    franja:verdeAgua,saltar:(k,i,x)=>k<2 && x>5.1 && x<17.9})
  // Costado hacia Sucre: ancho en los extremos y la caja de escalera
  // con ventanas angostas al centro. El ala baja sigue detrás.
  const lado=plano(a1,f,a1,fondo)
  plantas(lado,detalle,{a0:.6,a1:10.4,d:0,pisos:3,alto:3.3,base:.25,ancho:2.45,altoV:1.5,paso:4.1,marco:nogal,
    franja:verdeAgua,saltar:(k,i,x)=>Math.abs(x-5.5)<1})
  plantas(lado,detalle,{a0:4.7,a1:6.3,d:0,pisos:3,alto:3.3,base:.5,ancho:.9,altoV:2.1,paso:3,marco:nogal})
  const trasera=plano(a1-.3,fondo,a1-.3,ala)
  plantas(trasera,detalle,{a0:.8,a1:6.1,d:0,pisos:2,alto:3.3,base:.25,ancho:2,altoV:1.4,paso:2.6,marco:nogal,
    franja:verdeAgua})
}

// Esquina de Sucre: la verja dobla desde Baptista y sigue el muro azul
// con publicidad pintada. a=0 en la esquina de Baptista.
function angloSucre(g,detalle){
  const {W,box,label}=g, h=2.78, v=9
  verja(g,detalle,0,v,-.18,{paso:2.25})
  if(!detalle){
    volumen(g,v,W,0,-.26,0,h,azulTigo)
    box((v+W)/2,h+.05,-.13,W-v,.1,.36,0xe7e2d6)
    box((v+W)/2,.18,.012,W-v,.36,.04,0x6c7c8f)
    arbolLote(g,19.6,-2.6,14,2.3)
    return
  }
  label('No subas mañana,',12.4,2.18,.02,3.4,.25,cal)
  label('lo que puedes subir ¡ya!',12.8,1.82,.02,4.3,.23,cal)
  tigo(g,17.6,1.62,.02,.42)
  label('BEN10',11,1.12,.02,1.6,.36,0xb8d65a)
  garabato(g,18.6,22.8,1.05,0xe9e5da,.02)
  garabato(g,9.6,11.8,.72,0x2a2a33,.02)
}

// Muro pintado de azul y durazno, el salón a dos aguas con su tanque de
// agua sobre la cumbrera y los cipreses del patio. a=0 al oeste.
function muroTigoAnglo(g,detalle){
  const {W,box,round,label,quad,panel}=g, h=2.78
  if(!detalle){
    volumen(g,0,8.6,0,-.26,0,h,azulTigo)
    volumen(g,8.6,18.8,0,-.26,0,h,durazno)
    volumen(g,18.8,W,0,-.26,0,h,azulTigo)
    box(W/2,h+.05,-.13,W,.1,.36,0xe7e2d6)
    box(W/2,.18,.012,W,.36,.04,0x7d7f86)
    volumen(g,.6,12.6,-3,-16.5,0,4.7,0xefe6d2)
    dosAguas(g,.6,12.6,-3,-16.5,4.7,2.35,chapa,{paralela:false,vuelo:.4,hastial:0xefe6d2})
    for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]])box(6.6+x*.75,7.95,-11+z*.75,.14,2.5,.14,0x9a958c)
    box(6.6,9.25,-11,2,.12,2,0xb5aea2)
    round(6.6,9.3,10.75,-11,1.02,0xdcd8cf,1.02,12)
    for(let i=0;i<12;i++){
      const p=k=>[6.6+1.02*Math.cos(k*Math.PI/6),10.75,-11+1.02*Math.sin(k*Math.PI/6)]
      quad([6.6,10.95,-11],p(i),p(i+1),[6.6,10.95,-11],0xcfcac0)
    }
    arbolLote(g,16.2,-3.5,15,2.5)
    arbolLote(g,27.2,-3.8,13,2.2)
    arbolLote(g,22,-6,7,1.6,0x637a44)
    return
  }
  // Tigo, YouTube y avisos de la telefonía sobre el revoque.
  panel(10.2,1.62,.02,2.1,1.5,0xf3f0e9)
  label('You',10.2,1.95,.03,1.2,.36,0x2a2a2a)
  panel(10.2,1.36,.03,1.3,.5,0xc8282b)
  label('Tube',10.2,1.36,.04,1.05,.3,cal)
  tigo(g,6.2,1.7,.02,.4)
  label('Internet Móvil Tigo',4.3,2.45,.02,3.6,.2,cal)
  tigo(g,21.8,1.48,.02,.38)
  label('¿Qué estás haciendo?',14.6,2.3,.02,3.6,.2,0x3a4f8c)
  label('Con velocidad',24.6,.7,.02,2.4,.2,cal)
  for(const [a,b,y,c] of [[1,5,.9,0xe8e3d8],[12,17.6,.8,0x2d3a6b],[19.6,25,1.2,0x2b2b30],[25.6,30,.86,0xf0ede6]])
    garabato(g,a,b,y,c,.022)
}

// Primaria sobre Baptista hacia Bolívar: dos plantas en la línea municipal
// y una tercera retirada sobre el extremo del patio. a=0 hacia Bolívar.
function angloPrimaria(g,detalle){
  const {W,box}=g, H=7.3, alto=W-12.5
  if(!detalle){
    volumen(g,0,W,0,-9.5,0,H,0xeee2c4)
    box(W/2,H+.06,-.12,W+.1,.12,.5,0xf3ecd9)
    cuatroAguas(g,0,alto,0,-9.5,H+.12,1.25,chapa,.5)
    volumen(g,alto,W,-1.1,-9.5,H,H+3.1,0xeee2c4)
    cuatroAguas(g,alto,W,-1.1,-9.5,H+3.1,1.15,chapa,.5)
    box(W/2,.36,.025,W,.72,.06,0xd8ccb0)
  }
  plantas(g,detalle,{a0:.6,a1:W-.6,d:0,pisos:1,base:0,ancho:2.1,altoV:1.35,paso:4.2,marco:0xf2f1ea,
    reja:0xf6f5f0,alfeizar:1.05,saltar:(k,i,x)=>Math.abs(x-(W-5.7))<1.7})
  plantas(g,detalle,{a0:.6,a1:W-.6,d:0,pisos:1,base:3.65,ancho:1.25,altoV:2.05,paso:4.2,marco:0xf2f1ea,
    reja:0xf6f5f0,alfeizar:.6,hojas:2})
  plantas(g,detalle,{a0:alto+.4,a1:W-.6,d:-1.1,pisos:1,base:H,ancho:1.95,altoV:1.2,paso:4,marco:0xf2f1ea,alfeizar:.85})
  vano(g,detalle,W-5.7,1.72,2.48,0xf2f1ea,'madera',0xf4f2ec)
}

// Ala de una planta sobre Bolívar con ventanas de tres en tres y rejas
// blancas. a=0 hacia Linares, a=W en la esquina de Baptista.
function angloBolivar(g,detalle){
  const {W,box}=g, H=4.64
  if(!detalle){
    volumen(g,0,W,0,-8.2,0,H,0xf3f0e6)
    cuatroAguas(g,0,W,0,-8.2,H,1.35,chapa,.55)
    box(W/2,.42,.025,W,.84,.06,0xd6d1c5)
  }
  for(const c of [8.6,15.2,21.8])for(const k of [-1,0,1])
    ventanaReja(g,detalle,c+k*1.86,2.3,1.12,1.9,0xf0eee6,0xf6f5f0,.03,2)
  ventanaReja(g,detalle,W-1.5,2.3,1.12,1.9,0xf0eee6,0xf6f5f0,.03,2)
  vano(g,detalle,4.1,1.22,2.62,0xf0eee6,'madera',0x4a3a30)
}

// Chaflán de Baptista y Bolívar: la misma ala baja y encalada, con una
// ventana enrejada y el alero de calamina doblando la esquina.
function angloEsquina(g,detalle){
  const {W,box}=g, H=4.64
  if(!detalle){
    volumen(g,0,W,0,-.7,0,H,0xf3f0e6)
    box(W/2,H+.04,-.1,W+.5,.1,1.1,chapa)
    box(W/2,.42,.025,W,.84,.06,0xd6d1c5)
  }
  ventanaReja(g,detalle,W/2,2.3,1.12,1.9,0xf0eee6,0xf6f5f0,.03,2)
}

// Casa de líneas aerodinámicas tras un jardín. a=0 al este: el ala de
// dos plantas remata en una esquina redonda, la torre cilíndrica se
// adelanta junto al cuerpo principal y el adobe desconchado del vecino
// cierra el lote al oeste.
function torreDecoBolivar(g,detalle){
  const {W,box,round,quad,panel}=g
  const cx=8.2, cd=-3.55, r=2.25, R=1.6, ruina=12.5
  const tapa=(x,y,d,rad,c,n)=>{
    for(let i=0;i<n;i++){
      const p=k=>[x+rad*Math.cos(k*2*Math.PI/n),y,d+rad*Math.sin(k*2*Math.PI/n)]
      quad([x,y,d],p(i),p(i+1),[x,y,d],c)
    }
  }
  const reja={murete:.95,alto:1.02,barra:0x6b6d6a,muro:0xe9e6de,pilar:0xe9e6de,paso:2.5}
  verja(g,detalle,0,3.1,-.15,reja)
  verja(g,detalle,5.6,ruina,-.15,reja)
  if(!detalle){
    // Tapia blanca con la puerta roja del jardín.
    volumen(g,3.1,5.6,-.02,-.3,0,2.42,0xeeebe3)
    box(4.35,2.47,-.16,2.6,.1,.4,0xdcd8ce)
    suelo(g,.2,ruina-.2,-.3,-3.2,.045,0x7d8f5c)
    // Ala este con la esquina redonda hacia la calle.
    volumen(g,.3+R,6,-3,-11,0,6.62,0xf2efe6)
    volumen(g,.3,.3+R,-3-R,-11,0,6.62,0xf2efe6)
    round(.3+R,0,6.62,-3-R,R,0xf2efe6,R,14)
    tapa(.3+R,6.62,-3-R,R,0xe6e2d8,14)
    box(3.15,6.62,-7,5.7,.02,8,0xe6e2d8)
    for(const y of [3.12,6.5])box(3.95,y,-2.93,4.1,.16,.14,0xe7e2d7)
    for(const y of [3.04,6.42])round(.3+R,y,y+.16,-3-R,R+.07,0xe7e2d7,R+.07,14)
    // Tanque rojo sobre el ala, como en la panorámica.
    round(2.6,6.62,8.1,-8.6,.72,0x9b3b2e,.72,10)
    tapa(2.6,8.1,-8.6,.72,0x8a3328,10)
    // Cuerpo principal detrás de la torre y techo plano.
    volumen(g,6,11,-4.4,-12.5,0,7.42,0xf2efe6)
    box(8.5,7.5,-8.45,5.2,.16,8.3,0xe4e0d6)
    // Torre de tres pisos con anillos en los forjados.
    round(cx,0,10.5,cd,r,0xf3f0e8,r,18)
    tapa(cx,10.5,cd,r,0xe6e2d8,18)
    for(const y of [3.25,6.9,10.42])round(cx,y,y+.16,cd,r+.1,0xe7e2d7,r+.1,18)
    // Marquesina de la entrada entre el ala y la torre.
    box(6.05,2.85,-2.55,1.5,.12,1.1,0xe9e6de)
    // Adobe del vecino, alto y desconchado.
    volumen(g,ruina,W,0,-6.5,0,5.2,0xa88b6c)
    g.mosaico((ruina+W)/2,2.6,.01,W-ruina,5.2,0xb09272,'estuco',2.2,1.4)
  }
  for(const da of [-1.35,0,1.35]){
    const dd=cd+Math.sqrt(r*r-da*da)
    ventana(g,detalle,cx+da,5.15,.86,1.1,0x7a3b2c,'cristal',dd+.03,2)
    ventanaReja(g,detalle,cx+da,1.75,.92,1.3,0xf2efe6,0xf4f3ee,dd+.03,2)
  }
  for(const x of [2.6,4.3]){
    ventana(g,detalle,x,4.9,1.15,1.05,0x6d6f6c,'cristal',-2.97,2)
    ventanaReja(g,detalle,x,1.7,1.2,1.25,0xf2efe6,0xf4f3ee,-2.97,2)
  }
  vano(g,detalle,4.35,1.02,2.2,0x8d2f2a,'madera',0x8d2f2a,.01)
  if(detalle){
    panel(6.05,1.3,-4.38,1.05,2.3,0x5f3427,'madera')
    garabato(g,13,16.2,1.5,0x34302e,.02)
    garabato(g,3.3,5.4,1.6,0x2a2a33,.02)
  }
}

export const colegioAnglo={angloAmericano,angloSucre,muroTigoAnglo,angloPrimaria,angloBolivar,angloEsquina,torreDecoBolivar}
