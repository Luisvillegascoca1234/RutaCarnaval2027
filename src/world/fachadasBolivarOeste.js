import { random } from './path'
import { ventana } from './carpinteria'
import { tigo } from './octubreNortePiezas'
import { garabato, vano } from './potosiNorteCasas'
import { volumen, cuatroAguas, dosAguas, ventanaReja, teja, chapa, hierro } from './colegiosPiezas'
import { vanosBolO, contorno, lienzo, tapa, corrida, barrotes, arbolPodado, verjaArcos, mancha, hojaPintada } from './piezasBolivarOeste'
import { PIEDRA, MADERA, HIERRO, TABLA, CARTEL, REVOQUE, REVOQUE_VIEJO } from './materia'
import { fachadasBolivarLinares } from './fachadasBolivarLinares'
import { fachadasCamachoBolO } from './fachadasCamachoBolO'

// Fachadas singulares de la Bolívar entre Camacho y Petot, el tramo de
// la ruta del carnaval que sube hacia los colegios del oeste. Medidas
// sobre alzados rectificados de las panorámicas de agosto de 2015 (ver
// fuentes-centro.md). Coordenadas de alzado: a de izquierda a
// derecha mirando desde la vereda, d positivo hacia la calle. En la acera
// norte a=0 queda al oeste; en la acera sur, al este.
const cal=0xf4f1e8, nogal=0x6a3b2a, naranja=0xdd8a45

// Esquina con Petot, acera norte (a=0 en Petot). Edificio de cuatro
// plantas en crema con despiece de juntas y alféizares naranjas. Un
// chaflán de 2.6 m corta la esquina: en la primera planta las ventanas de
// aluminio lo envuelven a ras del muro; las dos últimas vuelan 0.5 m con
// el sofito naranja. Al este, la caja de escalera naranja con ventanales
// partidos, la marquesina y la puerta de madera.
function esquinaPetotBolO(g,detalle){
  const {W,H,p,box,quad}=g
  const crema=p.color, gris=0xb9bcb8, rojo=0x7a3428, junta=0xd9c79c
  const c=2.6, v=.5, f=-9, tope=15.8, base=6.15, fin=3.9, e0=8.25
  const muro=contorno(W,c,f,0,-1), vuelo=[[-v,-c],...contorno(W,c,f,v,-1).slice(1,3),[fin,v]]
  // Tres tramos de la ventana corrida: retorno a Petot, chaflán y Bolívar.
  const franja=(q,largo)=>{
    const [,[a1,d1],[a2,d2]]=q
    return [[[a1,d1-largo],[a1,d1]],[[a1,d1],[a2,d2]],[[a2,d2],[a2+largo,d2]]]
  }
  if(!detalle){
    // Medianera de 9 m hacia Petot, 6 cm por detrás del frente vecino.
    volumen(g,.06,e0,-c,f,0,H-.03,crema)
    lienzo(g,[[0,-c-.05],[0,-c],[c,0],[e0,0]],0,H,crema)
    tapa(g,[[0,-c],[c,0],[e0,0],[e0,-c],[0,-c]],H,0xcfc3a4)
    volumen(g,e0,W,.12,f+2,0,tope,naranja)
    for(const y of [.18])box((c+e0)/2,y,.03,e0-c,.36,.06,0xcf9a72)
    // Plantas voladas con su sofito inclinado.
    lienzo(g,vuelo,base,H,crema)
    lienzo(g,[[fin,v],[fin,0]],base,H,naranja)
    tapa(g,[...vuelo,[fin,0],[c,0],[0,-c]],H,0xe6d9b8)
    const pie=[[0,-c],[0,-c],[c,0],[fin,0]]
    for(let i=1;i<4;i++)quad([pie[i-1][0],base-.28,pie[i-1][1]],[pie[i][0],base-.28,pie[i][1]],[vuelo[i][0],base,vuelo[i][1]],[vuelo[i-1][0],base,vuelo[i-1][1]],naranja)
    for(const y of [base+.35,9.75])lienzo(g,vuelo.map(([a,d],i)=>[a-(i<2?.06:0),d+(i>1?.06:0)]),y-.05,y+.05,naranja)
    box((e0+W)/2,2.62,.36,W-e0+.2,.16,.72,0xeadfc2)
    g.panel((e0+W)/2,1.28,.135,W-e0,2.55,0xe6d8b2)
  }
  const n1=franja(contorno(W,c,f,0,-1),.62), n2=franja(vuelo,.6)
  for(const [tramos,y,h,b] of [[n1,3.95,1.55,.02],[n2,7.45,1.75,.02],[n2,10.75,1.75,.02]])
    for(const [i,[q,r]] of tramos.entries())corrida(g,detalle,q,r,y,h,gris,'cortina',i===1?4:1,b)
  // Planta baja enrejada, también doblando la esquina.
  for(const [i,[q,r]] of franja(muro,.5).entries()){
    const s=corrida(g,detalle,q,r,1.85,1.4,0x8a8f90,'cristal',i===1?3:1,.02)
    if(detalle)barrotes(s,s.W/2,1.85,s.W,1.62,rojo,.16,.13)
  }
  for(const y of [3.95,7.2,10.3])ventana(g,detalle,7.35,y,1.75,1.5,gris,'cortina',.03,3)
  ventana(g,detalle,7.6,1.85,1.75,1.5,0x8a8f90,'cristal',.03,3)
  if(detalle)barrotes(g,7.6,1.85,1.95,1.72,rojo,.2,.13)
  for(const [y,h] of [[4.1,2.4],[7,2.5],[10,2.7],[13.1,2.4]])ventana(g,detalle,9.6,y,1.2,h,gris,'espejo',.15,2)
  vano(g,detalle,9.95,1.15,2.25,0x3b2a22,'madera',0x7a5a44,.15)
  ventana(g,detalle,11.05,1.65,.5,1.5,0x8a8f90,'cristal',.15,1)
  if(!detalle){
    // Despiece del revoque y bajante gris.
    for(const a of [4.6,5.6,6.45])g.panel(a,H/2,.006,.02,H,junta)
    for(let y=1;y<H;y+=1.05)g.panel((fin+e0)/2+.1,y,.006,e0-fin-.2,.02,junta)
  }else{
    barrotes(g,11.05,1.65,.6,1.65,rojo,.3,.12)
    garabato(g,3,5.6,1.75,0x2b7f86,.02)
    garabato(g,3.3,5.2,1.25,0x2b7f86,.022)
    g.ring(4.4,1.45,.024,.42,.5,.05,0x2b7f86,12)
  }
}

// Casa de tres plantas junto a la esquina de Petot. El ala oeste (p.ala)
// es más baja, con un portón granate bajo la franja naranja que une sus
// dos ventanas. El cuerpo principal tiene la planta baja chapada en piedra
// blanca con portón, ventana y puerta de persiana, y las plantas altas
// voladas 0.4 m sobre ménsulas naranjas, con carpintería granate.
function naranjaBlancaBolO(g,detalle){
  const {W,H,p,box,panel,mosaico}=g
  const vino=0x7a2a22
  if(p.ala){
    if(!detalle){
      panel(2.5,(2.5+H)/2,.02,1,H-2.5,naranja)
      box(W/2,H-.06,.16,W,.18,.34,vino)
      box(.15,H/2,.1,.1,H,.1,vino)
      mosaico(W/2,1.2,.012,W,2.4,0xf3f1ea,'piedra',.6,.3)
    }
    vano(g,detalle,2.4,2.3,2.05,0x4a2520,'cochera',0x8e3a30)
    if(!detalle)panel(2.4,2.4,.05,2.3,.28,0x5a2a24)
    ventana(g,detalle,2.3,4.15,1.5,1.3,vino,'visillo',.04,3)
    ventana(g,detalle,2.3,6.85,1.5,.75,vino,'cristal',.04,3)
    return
  }
  const v=.4, y0=2.75
  if(!detalle){
    mosaico(W/2,1.4,.014,W,2.75,0xf3f1ea,'piedra',.6,.3)
    box(W/2,(y0+H)/2,v/2,W,H-y0,v,p.color)
    for(const a of [.3,2.1,W-.35])box(a,y0-.12,v/2,.3,.3,v,naranja)
    box(W/2,H-.06,v/2+.12,W+.1,.22,v+.24,vino)
    box(W-.12,H/2,v+.05,.1,H,.1,vino)
    // Franjas naranjas entre los ejes de ventanas.
    for(const x of [1.9,5.35])for(const [a,b] of [[y0,3.4],[5.15,6.35]])panel(x,(a+b)/2,v+.012,.95,b-a,naranja)
    for(const x of [1.9,5.35])for(const y of [3.385,6.335])box(x,y,v+.12,2.4,.15,.26,naranja)
  }
  vano(g,detalle,.85,1.55,2.1,0x4a2520,'cochera',0x8e3a30)
  for(const [x,y,b,h] of [[3.25,1.55,1.65,1.2],[5.65,1.1,1.6,2.05]]){
    if(!detalle){
      panel(x,y,.03,b+.1,h+.1,0x4a2520)
      panel(x,y,.045,b,h,0x9a4236,'cortinaMetal')
    }
  }
  for(const y of [4.25,7.2])for(const x of [1.9,5.35])ventana(g,detalle,x,y,2,1.6,vino,'visillo',v+.02,3)
}

// Concesionario de Toyosa. Portada roja con frontis blanco, zaguán
// acristalado cuyo lienzo sale en diagonal hasta la línea de fachada y tres
// paños de escaparate sobre zócalo blanco. La franja alta del vidrio lleva
// película gris con las marcas: Lexus, Hino, Yamaha, Volvo y Bridgestone.
// Detrás, una nave blanca a dos aguas (fondo según el satélite).
function toyosaBolO(g,detalle){
  const {W,box,panel,label,ring,line,quad}=g
  const rojo=0xcc2230, marino=0x1f2a4a, gris=0xc9cbc7, muro=0xe9e7e0, blanco=0xf6f5f1
  const pelicula=0xa9aaa1, tinta=0x55585c, f=-23, alto=7.75, r=-2.3
  const e0=1.2, q0=8.3, e1=10, v1=W-.9, y1=.75, y2=3.35, y3=5.1, paso=(v1-e1)/3
  const diag=g.plano(q0,r,e1,0)
  if(!detalle){
    for(const [a0,a1] of [[0,e0],[v1,W]]){
      volumen(g,a0,a1,.08,-.6,0,y3+.1,rojo)
      box((a0+a1)/2,.22,.06,a1-a0+.1,.44,.14,blanco)
    }
    // Escaparate a ras y lienzo del zaguán.
    box((e1+v1)/2,y1/2,-.02,v1-e1,y1,.14,0xecebe6)
    panel((e1+v1)/2,(y1+y2)/2,-.02,v1-e1,y2-y1,0xffffff,'cristal')
    panel((e1+v1)/2,(y2+y3)/2,-.02,v1-e1,y3-y2,pelicula)
    panel((e0+q0)/2,1.7,r,q0-e0,3.4,0xffffff,'cristal')
    panel((e0+q0)/2,4.25,r,q0-e0,1.7,pelicula)
    diag.panel(diag.W/2,1.7,.01,diag.W,3.3,0xffffff,'cristal')
    diag.panel(diag.W/2,4.25,.01,diag.W,1.7,pelicula)
    volumen(g,e0-.02,e0+.1,0,r,0,y3,rojo)
    quad([e0,y3,0],[e1,y3,0],[q0,y3,r],[e0,y3,r],0xb02330)
    quad([e0,.13,0],[e1,.13,0],[q0,.13,r],[e0,.13,r],0x8e8b85)
    box(W/2,5.35,.12,W+.04,.5,.46,rojo)
    box(W/2,6.68,-.1,W,2.16,.3,blanco)
    // Nave trasera.
    volumen(g,.1,W-.1,-.25,f,y3,7.35,muro)
    volumen(g,.1,.4,-.6,f,0,y3,muro)
    volumen(g,W-.4,W-.1,-.6,f,0,y3,0xb9b4a6)
    volumen(g,.1,W-.1,f+.3,f,0,y3,muro)
    dosAguas(g,4.2,20.2,-.9,f,7.35,2.7,0xcdd0cc,{paralela:false,vuelo:.12,hastial:0xeeeee9})
    // Franja tricolor pegada al vidrio.
    for(const [k,c] of [0xc8372f,0xe5c232,0x3c8b52].entries())panel((e1+v1)/2,1.93-.06*k,0,v1-e1,.06,c)
    // Emblema de Toyota: tres elipses entrelazadas.
    ring(3.7,6.75,.07,1,.72,.11,0x8f9194,20)
    ring(3.7,6.92,.072,.46,.5,.1,0x8f9194,16)
    ring(3.7,6.86,.074,.26,.55,.09,0x8f9194,16)
    return
  }
  const montante=(h,a,d=.02)=>h.box(a,(y1+y3)/2-.3,d,.09,y3-y1+.6,.1,gris)
  for(let k=0;k<=3;k++)montante(g,e1+k*paso)
  box((e1+v1)/2,y2,.02,v1-e1,.09,.1,gris)
  for(const a of [e0+.15,3.6,6,q0])box(a,2.5,r+.04,.09,5,.1,gris)
  box((e0+q0)/2,y2,r+.04,q0-e0,.09,.1,gris)
  diag.box(diag.W/2,y2,.03,diag.W,.09,.08,gris)
  panel((e0+q0)/2,1.25,r+.05,q0-e0-.4,.26,0xf1e9e8)
  ring(4.8,1.25,r+.06,.1,.07,.02,rojo,12)
  const y=4.35
  // Lexus, Hino, Yamaha, Volvo y Bridgestone.
  ring(7.2,y,r+.03,.52,.36,.06,tinta,20)
  line(7.35,y+.25,6.98,y-.12,r+.04,.09,tinta); line(6.98,y-.12,7.6,y-.16,r+.04,.09,tinta)
  label('LEXUS',7.2,y-.62,r+.03,1.5,.26,tinta)
  const h=diag.W/2
  diag.ring(h,y+.05,.03,.42,.42,.09,0xb8403c,18)
  for(const k of [-.14,.14])diag.line(h+k-.08,y-.3,h+k+.08,y+.4,.035,.1,0xb8403c)
  diag.label('HINO',h,y-.65,.03,1.1,.26,0x33363a)
  const [m1,m2,m3]=[.5,1.5,2.5].map(k=>e1+k*paso)
  ring(m1,y+.12,0,.38,.38,.08,0xb8403c,18)
  for(let k=0;k<3;k++){const t=Math.PI/2+k*2*Math.PI/3; line(m1,y+.12,m1+.36*Math.cos(t),y+.12+.36*Math.sin(t),.01,.11,0xb8403c)}
  label('YAMAHA',m1,y-.6,0,1.5,.32,0xb8403c)
  ring(m2,y,0,.46,.46,.15,tinta,20)
  line(m2+.42,y+.42,m2+.72,y+.72,.01,.14,tinta)
  panel(m2,y,.01,1.35,.34,0x2b4a94)
  label('VOLVO',m2,y,.02,1.2,.26,0xe8e8e8)
  label('B',m3,y+.15,0,.8,.95,0x2b2b2d)
  quad([m3-.42,y-.3,.012],[m3-.1,y-.3,.012],[m3+.02,y+.62,.012],[m3-.3,y+.62,.012],0xb8403c)
  label('BRIDGESTONE',m3,y-.6,0,1.9,.26,0x2b2b2d)
  label('TOYOTA',8.1,6.7,.07,5.3,1.05,0xd0202e)
  label('Toyosa S.A.',17.8,6.65,.07,4.1,.85,marino)
  // Reflectores negros sobre brazos encima de la faja roja.
  for(const a of [1.6,9.6,15.1,21.2]){
    box(a,5.75,.36,.06,.06,.5,0x222222)
    box(a,5.86,.62,.36,.24,.2,0x1b1b1b)
  }
}

// Tapia azul de un taller con el portón doble, el número 1042 y tres
// logos de Tigo pintados. Remate desmoronado y cubiertas de calamina
// bajas detrás del muro.
function muroTigoBolO(g,detalle){
  const {W,H,box,panel,label,quad,r}=g
  const azul=0x2f4f9e, cima=H-.18
  if(!detalle){
    volumen(g,0,W,0,-.3,0,cima,azul)
    for(let a=0;a<W-.05;){
      const b=Math.min(W-a,.5+r()*1.3), h=.04+r()*.26
      box(a+b/2,cima+h/2,-.15,b,h,.26,r()<.3?0x7e7a70:azul)
      a+=b
    }
    // Portada blanca de tablero con cornisa y portón de dos hojas.
    for(const [a,b] of [[4.85,5.35],[8.1,8.6]])volumen(g,a,b,.06,-.32,0,2.95,0xeeece6)
    volumen(g,4.85,8.6,.06,-.32,2.55,2.95,0xeeece6)
    box(6.725,3.02,.08,4,.14,.24,0xf4f2ec)
    panel(6.725,1.3,.02,2.75,2.5,0x2a4c9c)
    panel(9.6,1.25,.02,1.4,2.4,0x2a4c9c)
    panel(9.6,2.26,.03,1.2,.28,0x9fb0b8)
    // Manchas de óxido bajo la coronación.
    for(const [a,b,h] of [[5.3,.22,.2],[6.1,.08,.7],[6.3,.06,.5],[7.4,.3,.16],[8.4,.07,.6],[10.9,.16,.14]])panel(a,cima-h/2,.012,b,h,0x9b7a4e)
    quad([.3,H-.5,-.3],[W-.3,H-.5,-.3],[W-.3,H-1.2,-9.5],[.3,H-1.2,-9.5],chapa)
    quad([.3,H-.2,-9.5],[W-.3,H-.2,-9.5],[W-.3,H-.9,-17],[.3,H-.9,-17],0xa9ada9)
    volumen(g,0,W,-17,-17.25,0,H-.9,0xa59c90)
    return
  }
  panel(6.725,3.38,.02,.5,.26,0x2a3a5c)
  label('1042',6.725,3.38,.03,.42,.19,0xe8e2c8)
  // Tableros del portón y de la puerta.
  for(const [x0,n,b] of [[5.35,4,.6875],[8.9,2,.7]])for(let i=0;i<n;i++)for(const [y,h] of [[.5,.6],[1.5,1.05]]){
    const a=x0+(i+.5)*b
    box(a,y,.035,b-.16,h,.03,0x3560b4)
    if(i)box(x0+i*b,1.2,.04,.04,2.2,.03,0x1f3c7c)
  }
  for(const [x,y,r] of [[3.6,1.7,1.02],[11.7,1.6,.94]])g.ring(x,y,.04,r,r,.05,0xf2f0ea,24)
  // Desconchado ancho junto al primer logo.
  panel(2,1.75,.016,.55,3.1,0xd8d2c0)
  panel(1.85,.45,.017,.95,.9,0xa9a08c)
  tigo(g,3.6,1.7,.02,.98)
  tigo(g,11.7,1.6,.02,.9)
  tigo(g,13.35,2.75,.02,.3)
}

// Casa angosta de color terracota: portón de madera, antepecho blanco y
// un mirador volado de cinco paños con visillos bajo una faja terracota.
function galeriaVidrioBolO(g,detalle){
  const {W,H,box,panel}=g
  const v=.5, barro=0xb0603f, y0=2.95, y1=4.85, n=5, b=(W-.3)/n
  vano(g,detalle,2.15,2.6,1.95,0x4a2e24,'cochera',0x7c4030)
  if(!detalle){
    panel(W/2,1.05,.012,W,2.1,0xb98a76)
    box(W/2,(2.15+y0)/2,v/2,W,y0-2.15,v,0xd0b7a0)
    box(W/2,(y0+H)/2,v/2-.02,W,H-y0,v-.04,barro)
    box(W/2,H-.04,.42,W+.1,.14,.84,0x8c8377)
  }
  for(let i=0;i<n;i++){
    const x=.15+b*(i+.5)
    if(!detalle)panel(x,(y0+y1)/2,v+.01,b-.09,y1-y0,0xffffff,i===1||i===2?'visillo':'cortina')
    else{
      box(x-b/2,(y0+y1)/2,v+.02,.09,y1-y0,.08,nogal)
      box(x,(y0+y1)/2+.4,v+.02,b-.09,.05,.05,nogal)
    }
  }
  if(detalle)box(W/2,y0,v+.03,W,.08,.1,0xf6f3ea)
}

// Bolivian English Institute (1969-1996), casa crema de dos plantas que
// dobla a Camacho tras el jardín. Paños terracota entre las ventanas altas,
// faja blanca corrida, zócalo rosado y el letrero ilustrado del instituto
// sobre la ventana enrejada. El volumen lo pone beiCamachoBolO.
function beiBolO(g,detalle){
  const {W,H,box,panel,label,ring}=g
  const barro=0xa9543a, rosado=0xc39c86, azul=0x1f3d7a
  if(!detalle){
    volumen(g,0,W,0,-1,0,H,0xe9dcc0)
    panel(W/2,1.2,.012,W,2.4,rosado)
    panel(1.4,.35,.014,2.8,.7,0xd9cbb4)
    panel(7.6,.55,.014,2.6,1.1,0xe7dcc6)
    box(W/2,3.05,.05,W,1.15,.1,0xf1ece0)
    for(const [a,b] of [[1.6,.85],[5.65,.9],[9.1,.8]])panel(a,4.3,.02,b,1.55,barro)
    panel(9.3,1.3,.02,.55,2.6,0xb4694e)
    box(W/2,H-.05,.22,W+.1,.12,.44,0x8c8377)
    panel(7.45,2.92,.115,2.6,1.3,0xe4eef2)
  }else{
    for(let a=.45;a<W-.3;a+=1.15)box(a,H-.17,.2,.06,.08,.36,0x7b5a43)
    for(const a of [2.1,5.95])box(a,H/2,.14,.09,H-.3,.09,0x5a4a40)
    label('BOLIVIAN ENGLISH INSTITUTE',7.45,3.4,.125,2.35,.14,azul)
    label('1969 - 1996',6.58,3.22,.125,.6,.08,0x33363a)
    label('Res. Min. N° 902',8.3,3.22,.125,.7,.07,0x33363a)
    panel(7.45,2.43,.121,2.45,.23,0x2c3a40)
    label('27 AÑOS DE DESTACADA CONTRIBUCIÓN',7.45,2.485,.125,2.35,.09,0xf0ead6)
    label('A LA EDUCACIÓN BOLIVIANA',7.2,2.375,.125,1.8,.08,0xf0ead6)
    ring(7.45,2.88,.122,.16,.16,.09,azul,16)
    ring(7.45,2.88,.124,0,0,.14,0xc9b26a,12)
    panel(6.62,2.98,.122,.5,.3,0xe9a5a0)
    panel(8.25,2.95,.122,.5,.36,0xe3b43a)
    label('NOELIA',3.85,2.15,.03,1.1,.24,0x33272a)
    label('+',3.85,1.86,.03,.2,.2,0x33272a)
    label('STEFY',3.85,1.6,.03,.95,.24,0x33272a)
    label('LAS MEJORES',3.85,1.28,.03,1.5,.24,0x33272a)
  }
  for(const [a,b,n] of [[.62,1,2],[3.55,2.9,4],[7.4,2.4,5]])ventana(g,detalle,a,4.35,b,1.25,nogal,'visillo',.03,n)
  ventanaReja(g,detalle,.75,1.6,1.3,1.1,nogal,0xe6e0d2,.03,3)
  ventanaReja(g,detalle,7.6,1.65,2.4,1.1,nogal,hierro,.03,5)
  vano(g,detalle,2.05,.75,1.75,0x4a2e24,'madera',0x8a4a38,.03)
}

// Jardincillo de la esquina de Camacho: bordillo rojo y verja verde de
// arquillos. El césped y los árboles son de beiCamachoBolO.
function jardinCamachoBolO(g,detalle){
  const {W,box}=g
  if(!detalle){
    box(W/2,.14,-.1,W,.28,.2,0x9a3b2e)
  }else verjaArcos(g,0,W,-.1)
  arbolPodado(g,detalle,2.1,-1.6,4.3)
}

// Edificio rosa y blanco de la esquina SE de Petot (a=W en Petot). Al
// este, una planta baja rosada con terraza de antepecho blanco y, detrás,
// un cuerpo rosa con tres filas de ventanas entre cantos blancos. La
// esquina es un cuarto de cilindro de 5.5 m: dos plantas rosa viejo y tres
// blancas voladas 0.5 m con ventanas rebajadas y repisas. El resto del
// edificio, sobre Petot, es de torreRosaPetotTsu; cotas comunes.
function torreCurvaBolO(g,detalle){
  const {W,box,panel,quad,line}=g
  const rosa=0xc47e7c, claro=0xd9a29b, blanco=0xf1efe9, repisa=0xe2ddd4, marco=0x4a4340
  const R=5.5, v=.5, y1=5.2, top=13.5, c=W-R, a0=4.75, f=-11, n=12
  const giro=(t,e,y)=>[c+(R+e)*Math.sin(t),y,-R+(R+e)*Math.cos(t)]
  const cinta=(t0,t1,e,y0,y1,col,e1=e)=>{
    const m=Math.max(1,Math.round((t1-t0)/(Math.PI/2/n)))
    for(let i=0;i<m;i++){
      const a=t0+(t1-t0)*i/m, b=t0+(t1-t0)*(i+1)/m
      quad(giro(a,e,y0),giro(b,e,y0),giro(b,e1,y1),giro(a,e1,y1),col)
    }
  }
  const Q=Math.PI/2
  if(!detalle){
    // Cuerpo este: planta baja con terraza y torre retranqueada.
    volumen(g,0,a0,0,-1.3,0,2.95,rosa)
    box(2.35,3.4,.1,4.7,1,.2,0xf6f3ee)
    box(a0-.1,3.4,-.6,.2,1,1.3,0xf6f3ee)
    volumen(g,0,a0+.5,-1.3,f,0,12.2,claro)
    box(.2,(2.9+12.5)/2,-1.2,.4,9.6,.24,0xf6f3ee)
    panel(2.4,4.65,-1.28,3.9,1.5,0x8c3f3b)
    // Cuerpo recto y sus plantas blancas voladas.
    volumen(g,a0,c,0,f,0,y1,rosa)
    volumen(g,a0,c,v,f,y1,top,blanco)
    quad([a0-.02,y1,v],[a0-.02,y1,-1.3],[a0-.02,top+.9,-1.3],[a0-.02,top+.9,v],0xf6f3ee)
    volumen(g,a0-.02,a0+.4,v,-1.3,top,top+.9,0xf6f3ee)
    volumen(g,c,W,-R,-R-.2,0,top,blanco)
    // Cuarto de cilindro.
    cinta(0,Q,0,0,y1,rosa)
    cinta(0,Q,.02,0,.75,0xeeeae2)
    cinta(0,Q,0,y1-.02,y1,blanco,v)
    cinta(0,Q,v,y1,top,blanco)
    for(let i=0;i<n;i++)quad([c,top,-R],giro(Q*i/n,v,top),giro(Q*(i+1)/n,v,top),giro(Q*(i+1)/n,v,top),0xcfcabf)
    panel((a0+c)/2,.375,.02,c-a0,.75,0xeeeae2)
    panel(1.0,.3,.02,2,.6,0xeeeae2); panel(3.7,.3,.02,2,.6,0xeeeae2)
    // Antenas y tanque de la azotea.
    for(const [a,h] of [[6.3,2.2],[9,2.8]]){
      box(a,top+h/2,-4,.06,h,.06,0x55575a)
      box(a,top+h-.2,-4,1.3,.05,.05,0x55575a)
    }
  }
  // Ventanas de la curva: tres por planta, centradas en 15, 45 y 75 grados.
  for(const [y,h,e] of [[1.95,1.15,0],[4.45,1.05,0],[6.7,1.45,v],[9.3,1.45,v],[11.9,1.45,v]])
    for(const t of [.3,.82,1.32]){
      const b=.17
      if(!detalle){
        cinta(t-b-.012,t+b+.012,e+.025,y-h/2-.05,y+h/2+.05,marco)
        cinta(t-b,t+b,e+.04,y-h/2,y+h/2,0x8d8a7a)
        cinta(t-b,t+b,e+.045,y+h*.18,y+h/2,0x5c625f)
        cinta(t-b-.03,t+b+.03,e+.16,y-h/2-.2,y-h/2-.07,e?repisa:rosa)
        cinta(t-b-.03,t+b+.03,e+.02,y-h/2-.07,y-h/2-.07,e?repisa:rosa,e+.16)
      }else{
        for(const k of [-1,-.34,.34,1])cinta(t+k*b-.006,t+k*b+.006,e+.06,y-h/2,y+h/2,marco)
        cinta(t-b,t+b,e+.06,y+h*.16,y+h*.2,marco)
        if(y<2)for(let k=-5;k<=5;k++)cinta(t+k*b/5-.002,t+k*b/5+.002,e+.12,y-h/2,y+h/2,0x3a2f2c)
      }
    }
  // Bajantes amarillentas que dividen la curva.
  if(!detalle)for(const t of [.56,1.07])cinta(t-.007,t+.007,v+.05,y1,top,0xcdbf9a)
  vano(g,detalle,1.75,1.15,2.15,0x2f2b2a,'metal',0x4c5257,.03)
  ventanaReja(g,detalle,3.15,1.6,.75,1.1,0xf0ece4,hierro,.03,1)
  for(const y of [6.15,8.3,10.35]){
    ventana(g,detalle,1.2,y,1.05,.95,0x9a5a55,'visillo',-1.27,2)
    ventana(g,detalle,3.15,y,1.5,.95,0x9a5a55,'cortina',-1.27,2)
  }
  if(detalle)line(a0-.05,3.9,a0-.05,5.2,-.1,.05,0x9a9a96)
}

// Casa blanca de dos plantas con las ventanas altas enmarcadas por un gran
// recuadro rojo; dos puertas de madera y ventana con reja. a=0 al este.
function franjaRojaBolO(g,detalle){
  const {W,H,box,panel}=g
  const rojo=0xd8262c
  if(!detalle){
    panel(W/2,4.05,.02,W-.5,2.15,rojo)
    box(W/2,H-.08,.12,W,.16,.3,0xdedcd6)
  }
  for(const a of [1.85,4.5])ventana(g,detalle,a,4.1,2.2,1.2,0xf2f0ea,'visillo',.04,3)
  vano(g,detalle,1.05,.85,1.95,0x7a4a22,'madera',0xe0a05c,.03)
  vano(g,detalle,2.75,1.2,1.95,0x7a4a22,'cochera',0xe0a05c,.03)
  ventanaReja(g,detalle,4.6,1.15,1.1,1.5,0xe8eef0,0xdde6ea,.03,2)
}

// Contorno de lo que le falta de revoque a ABOPANE, de este a oeste: dos
// tramos que suben desde el zócalo y el pico de adobe junto a la puerta.
const mordido=(p)=>{
  const r=random(41), q=[p[0]]
  for(let i=1;i<p.length;i++){
    const [a,y]=p[i-1],[A,Y]=p[i],n=Math.max(1,Math.round(Math.hypot(A-a,Y-y)/.13))
    for(let k=1;k<n;k++)q.push([a+(A-a)*k/n+.018*(r()-.5),y+(Y-y)*k/n+.05*(r()-.5)])
    q.push(p[i])
  }
  return q
}
const faltaAbopane=[
  [[4.95,.6],[5.05,.8],[5.32,.96],[5.7,1],[6.12,1.08],[6.5,1.03],[6.76,.88],[6.86,.6]],
  [[7.5,.6],[7.62,.7],[7.98,.68],[8.2,.8],[8.5,.9],[8.8,1.02],[9.2,1.05],[9.56,1.02],[9.68,1.5],[9.8,1.92],[10.02,2.06],
    [10.16,2.2],[10.3,1.84],[10.52,1.46],[10.9,1.12],[11.06,.95],[11.3,1.02],[11.66,.97],[11.74,.6]],
].map(mordido)
// Lo mismo donde ya no hay revoque ninguno: encima de la puerta gris y en el
// remate roto. [cota, desde qué altura es adobe, vuelo, contorno]
const adobesAbopane=[[2.4,0,.034,[[11.84,2.4],[11.85,2.88],[12.75,2.88],[12.76,2.4]]],[3.7,0,.022,[[11.2,3.7],[11.21,4.7],[13.49,4.7],[13.5,3.7]]]]
const morrillo=[0xa29179,0x8f8474,0x9a8069,0x9a9488,0xb0a288,0x857b70].map((c)=>PIEDRA|c)
const barro=[0xb09c88,0xa59080,0xb7a491,0xa08b78]

// Centro de Educación Especial ABOPANE, Bolívar 1636. Casa vieja de una
// planta: revoque pardo sobre zócalo de sillares, caído por abajo hasta la
// mampostería y en un pico hasta el adobe; antepecho encalado, ventanas de
// cuarterones con tablas crema por dentro, puerta blanca de dos hojas y, al
// oeste, el muro roto sobre una puerta de tablas grises. a=0 al este.
function abopaneBolO(g,detalle){
  const {W,H,box,panel,label,ring,line,quad,frame,r}=g
  const verde=0x2e6b4c, viejo=MADERA|0x978a78, crema=0xe3dcc4, d=.014
  const alto=(p,a)=>{
    for(let i=1;i<p.length;i++)if(a<=p[i][0]){
      const [x,y]=p[i-1],[X,Y]=p[i]
      return a<x?0:y+(Y-y)*(a-x)/(X-x)
    }
    return 0
  }
  const ventanas=[[1.85,1.3,[[-.33,.6,1],[.33,.6,1]]],[7.62,2.1,[[-.74,.56,1],[-.21,.44,0],[.52,.98,1]]]]
  if(!detalle){
    // Antepecho encalado hasta donde el muro sigue entero.
    panel(5.6,4.2,.02,11.2,.86,0xe9e5da)
    box(5.55,3.72,.09,11.1,.16,.18,0xcdc3ad)
    box(4.8,H-.08,.1,9.6,.16,.2,0xc9bfa9)
    panel(12.35,4.2,.018,2.3,1.02,REVOQUE|0x86705c)
    for(const p of faltaAbopane)for(let i=1;i<p.length;i++){
      const [a,y]=p[i-1],[A,Y]=p[i]
      quad([a,.6,d],[A,.6,d],[A,Y,d],[a,y,d],REVOQUE|0x8d7f6d)
    }
    for(const [a,b] of ventanas){
      panel(a,2.12,.02,b+.14,1.56,0x6f665a)
      panel(a,2.12,.03,b,1.44,crema)
      box(a,1.28,.1,b+.34,.12,.2,0xd5cdb9)
    }
    panel(7.41,2.12,.036,.44,1.4,0x1d1e20)
    panel(4.05,2.72,.03,1.26,.5,0x55333a)
    panel(5.62,2.82,.075,1.76,1.12,CARTEL|0xf1f3ee)
    // El anuncio pintado antiguo, comido por el sol.
    panel(5.62,1.78,.012,1.74,.84,REVOQUE_VIEJO|0xc3bdb1)
    panel(5.62,1.86,.017,1.7,.26,REVOQUE_VIEJO|0xb59a93)
    box(12.3,2.98,.05,1.5,.2,.1,0x9b8c78)
    panel(12.3,2.63,.03,.92,.5,REVOQUE|0x7a6857)
    panel(12.3,1.24,.02,1.04,2.3,0x5f564c)
    panel(12.3,1.24,.032,.88,2.22,TABLA|0x9d968c)
    // Zócalo de sillares, cortado en las dos puertas.
    for(const [a,A] of [[.1,3.36],[4.74,11.74]])panel((a+A)/2,.34,.05,A-a,.52,PIEDRA|0xb3a48b)
  }else{
    for(const [a,A] of [[.1,3.36],[4.74,11.74]]){
      box((a+A)/2,.62,.05,A-a,.07,.1,PIEDRA|0xbcae95)
      const n=Math.round((A-a)/.78)
      for(let i=1;i<n;i++)panel(a+(A-a)*i/n+.05*(r()-.5),.34,.055,.014,.5,0x7d705e)
      panel((a+A)/2,.31,.055,A-a,.012,0x857865)
    }
    // Mampostería abajo; donde el revoque falta más arriba, adobe.
    for(const [base,cambio,v,p] of [...faltaAbopane.map((p)=>[.66,1,d,p]),...adobesAbopane]){
      const a0=p[0][0], a1=p.at(-1)[0], cima=Math.max(...p.map((q)=>q[1]))
      for(let y=base,j=0;y<cima;j++){
        const piedra=y<cambio, t=piedra?.17+.05*r():.115
        for(let a=a0-(j%2)*.13;a<a1;){
          const b=piedra?.2+.24*r():.29, c=piedra?morrillo[Math.floor(r()*6)]:REVOQUE|barro[Math.floor(r()*4)]
          let m=Math.max(a,a0), M=Math.min(a+b,a1)
          a+=b
          // Cada pieza se recorta donde empieza el enlucido.
          while(m<M&&alto(p,m)<y+.06)m+=.02
          while(M>m&&alto(p,M)<y+.06)M-=.02
          if(M-m<.07)continue
          const q=.012, s=piedra?.02+.02*r():0, z=v+.006, lo=y+q
          const f=Math.min(y+t,alto(p,m)-.01)-q, F=Math.min(y+t,alto(p,M)-.01)-q
          quad([m+q+s,lo,z],[M-q-s,lo,z],[M-q,(lo+F)/2,z],[m+q,(lo+f)/2,z],c)
          quad([m+q,(lo+f)/2,z],[M-q,(lo+F)/2,z],[M-q-s,F,z],[m+q+s,f,z],c)
        }
        y+=t
      }
    }
    for(const p of faltaAbopane){
      // Canto del enlucido: claro arriba y con su sombra debajo.
      for(let i=1;i<p.length;i++){
        const [a,y]=p[i-1],[A,Y]=p[i]
        line(a,y-.008,A,Y-.008,d+.012,.024,REVOQUE|0x5b5145)
        line(a,y+.01,A,Y+.01,d+.017,.012+.022*r(),REVOQUE|0xb5a993)
      }
    }
    // Grieta que sube del pico y las que bajan de la cornisa rota.
    for(const p of [[[10.16,2.2],[9.98,2.5],[9.7,2.72],[9.52,3.02],[9.4,3.3]],[[11.4,3.6],[11.52,3.2],[11.46,2.9]],[[3,1.5],[3.12,1.05],[3.08,.68]]].map(mordido))
      for(let i=1;i<p.length;i++)line(...p[i-1],...p[i],.012,.008,0x6a5f50)
    // Borde mordido entre el encalado y el muro roto.
    for(const [a,y,b,h] of [[11.15,4.3,.5,.7],[11.3,3.86,.7,.4],[12.1,3.62,1.1,.3],[13,3.7,.8,.36]])mancha(g,a,y,b,h,barro[2],.03)
    for(const [a,y,b,h] of [[1.6,4.25,.9,.3],[4.3,4.1,1.3,.26],[8.1,4.34,1.1,.28]])mancha(g,a,y,b,h,0xb9ad98,.026)
    // Cuarterones: marcos gastados, travesaños y tablas por dentro.
    for(const [a,b,hojas] of ventanas){
      frame(a,2.12,.09,b,1.44,viejo,.06,.1)
      for(const [x,w,tablas] of hojas){
        for(const s of [-1,1])box(a+x+s*w/2,2.12,.05,.045,1.42,.04,viejo)
        for(const y of [1.76,2.12,2.48])box(a+x,y,.046,w,.03,.03,tablas?viejo:0xd9d5cb)
        if(tablas)for(let k=1;k*.19<w;k++)panel(a+x-w/2+k*.19,2.12,.035,.008,1.42,0xb3aa90)
      }
    }
    // Dentro, por la hoja abierta: el canto de la otra hoja y algo de cuarto.
    panel(7.24,2.12,.041,.07,1.4,0x7b7468)
    panel(7.47,1.62,.041,.26,.34,0x35322e)
    panel(7.5,2.45,.041,.2,.3,0x3d4247)
    // Letrero de chapa, con lo que se lee en la foto.
    frame(5.62,2.82,.082,1.74,1.1,verde,.018,.03)
    label('CENTRO DE EDUCACIÓN ESPECIAL',5.62,3.25,.081,1.68,.12,verde)
    label('ABOPANE',5.62,3,.081,.96,.22,verde)
    for(const x of [4.93,6.31]){
      ring(x,3.06,.081,0,0,.06,verde,8)
      quad([x-.11,2.8,.081],[x+.11,2.8,.081],[x+.03,3.01,.081],[x-.03,3.01,.081],verde)
      line(x-.12,2.98,x+.12,2.98,.081,.03,verde)
    }
    for(const [txt,y,b] of [['FUNDADO EL 1RO DE ABRIL DE 1996',2.76,1.06],['ATENCIÓN A PERSONAS CON DISCAPACIDAD INTELECTUAL',2.665,1.6],
      ['EDUCACIÓN ESPECIAL-FORMACIÓN LABORAL',2.575,1.44],['PSICOLOGÍA',2.485,.42],['FISIOTERAPIA',2.395,.5]])label(txt,5.62,y,.081,b,.062,0x4b5c50)
    label('SERVICIO NACIONAL',5.62,2.1,.02,1.2,.1,0x77706a)
    label('DE PATRIMONIO DEL ESTADO',5.62,1.97,.024,1.46,.1,0x77706a)
    label('BOLÍVAR 1636',4.05,3.12,.03,.5,.07,0x3a3a3a)
    // Dintel de cristal pintado y hierros de la puerta blanca.
    frame(4.05,2.72,.08,1.2,.46,0x5a3b3c,.04,.08)
    for(const s of [-1,1])box(4.05+s*.09,1.18,.075,.03,.14,.03,HIERRO|0x5b5a57)
    // Puerta de tablas grises con sus remiendos y el candado.
    frame(12.3,1.24,.09,.88,2.22,TABLA|0x857d72,.06,.1)
    for(let k=1;k<5;k++)panel(11.86+k*.176,1.24,.038,.012,2.2,0x5b544b)
    for(const [y,h] of [[.95,.09],[2.12,.09]])box(12.3,y,.05,.86,h,.03,TABLA|0x8f887e)
    panel(12.3,1.5,.042,.7,.13,0x45403b)
    panel(12.28,1.3,.042,.5,.09,0x57504a)
    box(12.62,1.2,.06,.05,.08,.04,HIERRO|0x6b6358)
    // Bajante y aisladores del tendido.
    for(const y of [1.3,2.2,3.1])box(.34,y,.07,.16,.03,.1,0x6f7275)
    for(const x of [8,8.32,8.64]){
      box(x,3.42,.07,.03,.3,.05,HIERRO|0x57514a)
      g.round(x,3.44,3.54,.11,.035,0xe7e2d6,.03,6)
    }
    garabato(g,2.55,3.2,1.12,0x3c3a3c)
  }
  if(!detalle)box(.34,2.2,.08,.1,2.9,.1,0x9fa3a4)
  hojaPintada(g,detalle,4.05,1.16,2.3,0xf1f0ea,0xb7b2a6,.03,2)
}

// Hueco sin hoja: jambas, suelo y techo se cierran hacia un fondo en sombra
// con otra puerta al final (x, su sitio de -.5 a .5).
function hondura({panel,quad},a,b,h,x){
  const y=.1, d=.032, l=a-b/2, r=a+b/2, L=l+b*.17, R=r-b*.12, lo=y+h*.17, hi=y+h*.84, t=y+h
  panel(a,y+h/2,.026,b+.1,h+.1,0xc9c4ba)
  quad([l,y,d],[L,lo,d],[L,hi,d],[l,t,d],0x807a72)
  quad([R,lo,d],[r,y,d],[r,t,d],[R,hi,d],0x45403c)
  quad([l,y,d],[r,y,d],[R,lo,d],[L,lo,d],0x7b6d5f)
  quad([L,hi,d],[R,hi,d],[r,t,d],[l,t,d],0x24211f)
  panel((L+R)/2,(lo+hi)/2,d,R-L,hi-lo,0x3a3632)
  panel(a+x*b,lo+(hi-lo)*.42,d+.005,b*.26,(hi-lo)*.84,0x5f564b)
  panel(a+x*b,lo+(hi-lo)*.42,d+.01,b*.2,(hi-lo)*.8,0x1d1b1a)
}

// Edificio de ladrillo sin revocar de ocho plantas. Las dos primeras están
// enlucidas en blanco con fajas rosada y roja tras una verja verde; las
// seis altas llevan dos alas voladas con cantos de hormigón y, al centro,
// un cuerpo saliente acristalado entre dos rehundidos con ventanucos.
function torreLadrilloBolO(g,detalle){
  const {W,H,box,panel,mosaico,frame}=g
  const rosa=0xe39aa8, rojo=0xc22f3b, hormigon=0xaeb0a4, blanco=0xf0eee9
  const base=6.1, alto=(H-base)/6, v=.45, alas=[[0,4.3],[9.3,W]], centro=[5.4,8.2]
  const claro=0xe3b7a2
  if(!detalle){
    panel(W/2,3.05,.012,W,6.1,blanco)
    panel(W/2,3.35,.02,W,.75,rosa)
    panel(W/2,1.25,.02,W,.35,rosa)
    for(const [a0,a1] of alas)panel((a0+a1)/2,5.45,.02,a1-a0,.75,rojo)
    // El muro solo asoma en las dos calles entre los cuerpos volados.
    for(const a of [4.85,8.75])mosaico(a,(base+H)/2,.014,1.1,H-base,claro,'piedra',1.1,.8)
    for(const [a0,a1] of alas){
      box((a0+a1)/2,(base+H)/2,v/2,a1-a0,H-base,v,0xb98a74)
      mosaico((a0+a1)/2,(base+H)/2,v+.012,a1-a0,H-base,claro,'piedra',1.5,.8)
      for(let k=0;k<=6;k++)panel((a0+a1)/2,Math.min(H-.15,base+alto*k+.15),v+.02,a1-a0,.4,hormigon)
    }
    // Cuerpo central: arranca blanco en la segunda planta.
    const [c0,c1]=centro, vc=.7
    box((c0+c1)/2,4.95,vc/2,c1-c0,1.1,vc,blanco)
    box((c0+c1)/2,(5.5+H)/2,vc/2,c1-c0,H-5.5,vc,0xb98a74)
    mosaico((c0+c1)/2,(5.5+H)/2,vc+.012,c1-c0,H-5.5,claro,'piedra',1.5,.8)
    box(W/2,H+.12,-.3,W,.24,1.6,hormigon)
    // Caseta de la azotea, tanque y cubierta de teja.
    box(6.8,H+1.2,-4.4,4.4,2.4,3.4,0xc08a70)
    cuatroAguas(g,4.6,9,-2.7,-6.1,H+2.4,1,teja,.3)
    g.round(2.4,H+.2,H+1.7,-3.2,.62,0x2a2c2e,.62,10)
    // Huecos oscuros de la planta baja y ranuras altas.
    for(const [a,b,x] of [[2.1,1.9,.3],[5.25,1.7,-.2],[11.15,2.3,.1]])hondura(g,a,b,2.25,x)
    for(const a of [2.15,10.95])panel(a,2.74,.03,2.6,.16,0x2f2b2a)
    // Filetes grises que encierran la faja rosada.
    for(const y of [2.92,3.8,4.98])panel(W/2,y,.026,W,.05,0x8f8c8c)
    panel(7.05,1.26,.03,1.26,2.32,0x2b2422)
    panel(7.05,1.08,.036,1.12,1.92,MADERA|0x5c2c26)
  }
  for(const [a0,a1] of alas){
    const a=(a0+a1)/2
    ventana(g,detalle,a,4.95,2.1,1.35,0x4a4644,'cristal',.03,2)
    for(let k=0;k<6;k++)ventana(g,detalle,a,base+alto*k+1.75,3.05,1.55,0xd9dbd6,k%2?'visillo':'cristal',v+.02,4)
  }
  for(let k=0;k<6;k++)ventana(g,detalle,6.8,base+alto*k+1.35,2.4,1.65,0xc9ccc8,'espejo',.72,3)
  for(const a of [4.85,8.75])for(let k=0;k<6;k++)ventana(g,detalle,a,base+alto*k+1.6,.6,1.05,0xe9e6e0,'cristal',.03,1)
  if(detalle){
    const verde=0x2f8a6a
    for(let i=0;i<4;i++)for(let j=0;j<6;j++)box(6.64+i*.275,.3+j*.31,.045,.2,.24,.03,MADERA|(i%2?0x6d372e:0x642f28))
    frame(7.05,1.26,.09,1.2,2.28,0x4a2a26,.05,.08)
    for(const [a,b] of [[2.15,2.6],[10.95,2.6]])for(let k=1;k<6;k++)panel(a-b/2+k*b/6,2.74,.035,.03,.16,0xd8d4ca)
    for(const [a0,a1] of [[.5,4.2],[4.4,8],[8.3,12.7]])g.railing((a0+a1)/2,.05,.42,a1-a0,1.75,verde)
    for(const a of [.45,4.3,8.15,12.75])box(a,1,.42,.09,1.95,.09,verde)
  }
}

// Casona blanca de la esquina de Camacho (a=0 en Camacho): puerta con
// montante, ventanas altas enrejadas, cornisa de listel ocre y portón de
// madera. Sobre la mitad este, una buhardilla de 5.4 m con cornisa
// escalonada ocre y frontón curvo.
function casonaBuhardaBolO(g,detalle){
  const {W,H,box,panel,arch,label}=g
  const ocre=0xb9826a, claro=0xd3a78c
  if(!detalle){
    box(W/2,5,.08,W,.18,.18,claro)
    box((5.1+W)/2,H-.12,.1,W-5.06,.24,.24,claro)
    // Buhardilla: muro, cornisa escalonada y frontón de medio punto.
    volumen(g,.35,5.1,.02,-2.6,5,9,cal)
    for(const [y,h,s] of [[9.08,.16,.1],[9.28,.24,.2],[9.52,.24,.3],[9.7,.12,.38]]){
      box(.85,y,-1.25+s/2,1.7+s,h,2.6+s,ocre)
      box(4.6,y,-1.25+s/2,1.7+s,h,2.6+s,ocre)
    }
    volumen(g,1.5,4,-.02,-.5,9,9.7,cal)
    for(const [r,d] of [[1.05,.06],[1.25,.16]])arch(2.72,9.35,d,r,r,.2,ocre,r<1.1?cal:null,14,.3)
    panel(5.05,3.5,.02,.12,3,0xd9d4c8)
    volumen(g,8.6,9.2,-2.4,-3,H,H+1.9,0xe2dcd0)
    box(8.9,H+1.95,-2.7,.8,.14,.8,ocre)
    // Recercados sencillos y repisas.
    for(const [a,b] of [[6.3,2.1],[10.05,1.7]])box(a,.36,.12,b,.14,.24,claro)
    panel(2.45,2.72,.05,1.85,.6,0x8a6a4a,'cristal')
  }else{
    label('MI BEBE',8.3,.95,.02,1,.18,0x9a938a)
    label('EMZ',13.5,1.12,.02,.5,.2,0x2a4a4c)
    label('BRANDON',14,.8,.02,1.3,.26,0x1f3a3c)
    label('VOLVE',15.1,.5,.02,1.1,.3,0x2a6a70)
    for(let i=1;i<4;i++)box(1.53+i*.46,2.72,.08,.05,.6,.04,0x6a4a2e)
  }
  ventana(g,detalle,2.72,6.55,1.75,2.4,0x8a6a5a,'visillo',.05,2)
  vano(g,detalle,2.45,1.85,2.25,0x6a3f22,'porton',0xc98a4e,.03)
  ventanaReja(g,detalle,6.3,1.85,1.75,2.75,0x5a3a2c,hierro,.03,2)
  ventanaReja(g,detalle,10.05,1.85,1.35,2.75,0x5a3a2c,hierro,.03,2)
  vano(g,detalle,11.95,2.2,2.35,0x6a3f22,'cochera',0xb9743c,.03)
}

export const fachadasBolivarOeste={
  vanosBolO, esquinaPetotBolO, naranjaBlancaBolO, toyosaBolO, muroTigoBolO, galeriaVidrioBolO,
  beiBolO, jardinCamachoBolO, torreCurvaBolO, franjaRojaBolO, abopaneBolO, torreLadrilloBolO,
  casonaBuhardaBolO, ...fachadasBolivarLinares, ...fachadasCamachoBolO,
}
