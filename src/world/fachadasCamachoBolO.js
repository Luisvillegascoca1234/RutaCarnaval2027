import { ventana } from './carpinteria'
import { vano } from './potosiNorteCasas'
import { volumen, dosAguas, ventanaReja, suelo, hierro } from './colegiosPiezas'
import { barrotes, arbolPodado, mata, verjaArcos } from './piezasBolivarOeste'
import { cespedVivo } from './jardinFachada'

// Acera oeste de Camacho entre Adolfo Mier y Bolívar. Sin panorámicas
// propias: se ve desde las dos bocacalles (agosto de 2015) y en satélite.
// Mirando desde la calle, a=0 queda al sur (Bolívar) y a=W hacia Mier.
const nogal=0x6a3b2a, barro=0xa9543a, crema=0xe9dcc0, faja=0xf1ece0

// Costado del Bolivian English Institute tras cinco metros de jardín.
// Cuerpos volados alternan antepechos terracota y crema bajo ventanas
// corridas de madera oscura; zócalo crema y cubierta de calamina rosada.
function beiCamachoBolO(g,detalle){
  const {W,H,box,panel,plano}=g
  const f=-5.3, fondo=-14.6, s=plano(0,f,W,f)
  const volados=[[4.6,9.4,barro],[11.2,14.4,faja],[14.4,17.6,barro]]
  if(!detalle){
    volumen(g,0,W,f,fondo,0,H,crema)
    dosAguas(g,0,W,f,fondo,H,1.5,0xc08a7c,{vuelo:.55,hastial:crema})
    box(W/2,H-.05,f+.3,W+.8,.16,.7,0x5e4636)
    suelo(g,0,W,-.2,f,.15,0x6b8048)
    cespedVivo(g,0,W,-.22,f,.15,0x6b8048)
    box(W/2,.14,-.1,W,.28,.2,0x9a3b2e)
    s.panel(W/2,.5,.012,W,1,0xe7dcc6)
    s.box(W/2,3.05,.05,W,.8,.1,faja)
    for(const [a0,a1,c] of volados){
      s.box((a0+a1)/2,4.15,.3,a1-a0,2.95,.6,crema)
      s.box((a0+a1)/2,3.1,.32,a1-a0+.02,.95,.62,c)
    }
    for(const [a,b,y0,y1] of [[3.9,1.1,3.45,5.3],[10.35,1.1,2.2,5.3],[4.9,.7,.9,2.6],[9,.7,.9,2.6],[.3,.5,0,5.5],[18.4,1.1,3.45,5.3],[22.4,.8,3.45,5.3]])
      s.panel(a,(y0+y1)/2,.03,b,y1-y0,barro)
    // Extremo norte chapado en piedra.
    for(let i=0;i<3;i++)s.panel(W-2.4+i*1.0,1.5,.02,1,3,0xcbbf9f,'piedra')
    mata(g,13.2,-3.2,1.25,2.5)
    mata(g,20.6,-2.8,1.5,2.9,0x4d5f35)
    mata(g,23.6,-1.6,.7,.9,0x5a7038)
    // Parada de bus al borde del jardín.
    box(15.1,2.35,-.75,2.8,.1,1.2,0x2c2d30)
    for(const a of [13.8,16.4])box(a,1.15,-1.2,.08,2.3,.08,0x2c2d30)
    box(13.75,1.25,-.75,.12,1.6,1,0x2b2220)
    panel(15.1,1.35,-1.22,2.5,1.5,0xb9c4c6,'cristal')
  }else{
    verjaArcos(g,0,13.4,-.1)
    verjaArcos(g,16.8,W,-.1)
    box(15.1,.55,-1.02,2.2,.07,.36,0x7c5a44)
    for(let a=.8;a<W;a+=1.2)s.box(a,H-.17,.28,.06,.08,.5,0x7b5a43)
    const lado=g.plano(13.68,-.25,13.68,-1.25)
    lado.ring(.5,1.35,.02,0,0,.32,0xc22a2a,14)
    lado.label('BEI',.5,1.35,.03,.5,.2,0xf4efe6)
  }
  for(const [a,d,h] of [[3.2,-1.7,4.6],[8.2,-2.2,4.9],[17.4,-1.6,4.8]])arbolPodado(g,detalle,a,d,h)
  for(const [a,b,n] of [[1.75,2.4,4],[20.3,2.6,4]])ventana(s,detalle,a,4.4,b,1.4,nogal,'cortina',.03,n)
  for(const [a0,a1] of volados)ventana(s,detalle,(a0+a1)/2,4.4,a1-a0-.5,1.4,nogal,'cortina',.63,a1-a0>4?6:4)
  ventana(s,detalle,10.35,4.4,.7,1.3,nogal,'cortina',.05,1)
  for(const [a,b,n] of [[1.75,2.4,4],[7,3.1,5],[12.4,2.4,4],[16.2,2.4,4]])ventana(s,detalle,a,1.75,b,1.4,nogal,'cortina',.04,n)
  ventanaReja(s,detalle,19.7,1.7,1,1.5,0xf1ece0,hierro,.03,2)
  ventanaReja(s,detalle,23.6,1.8,1.3,1.4,nogal,hierro,.04,2)
  vano(s,detalle,10.35,1,2.1,0x4a201c,'madera',0x7a2a24,.05)
  if(detalle)s.panel(3.9,2.2,.05,.34,.24,0x3a3a3a)
}

// Jardín arbolado entre el instituto y el chalé: verja verde de arquillos,
// cipreses, matas grandes y una casa ocre muy retranqueada.
function jardinCipresBolO(g,detalle){
  const {W,box,round,plano}=g
  const f=-9.5, a0=3, a1=15.5, H=5.6
  const s=plano(0,f,W,f)
  if(!detalle){
    suelo(g,0,W,-.2,f-9,.15,0x6b8048)
    for(const [a,b] of [[0,8.55],[10.05,W-.2]])cespedVivo(g,a,b,-.22,f,.15,0x6b8048)
    box(W/2,.14,-.1,W,.28,.2,0x9a3b2e)
    volumen(g,a0,a1,f,f-9,0,H,0xdcc59a)
    dosAguas(g,a0,a1,f,f-9,H,2.3,0xb08860,{vuelo:.5,hastial:0xd9bf90})
    for(let i=0;i<5;i++)s.panel(a0+1.25+i*2.5,1.4,.02,2.5,2.8,0xcbbf9f,'piedra')
    suelo(g,8.6,10,-.1,f,.17,0xb0a796)
    // Tapia de medianera hacia el chalé.
    volumen(g,W-.2,W,-.1,f-9,0,2.4,0xd6cbb4)
    for(const [a,d,r,h,c] of [[4.8,-4.2,1.5,3.2,0x3f5a33],[14.8,-4.4,1.7,3.4,0x47603a],[21.4,-4,1.9,3.8,0x3c5531],[17.6,-6,1.4,2.8,0x5a6a3a],[28.2,-3.4,1.6,3.6,0x44602f]])mata(g,a,d,r,h,c)
    for(const [a,d,h] of [[20,-8.4,8.5],[25.6,-8.8,9.4]]){
      round(a,0,1.4,d,.22,0x5f4c39,.2,7)
      round(a,1,h*.55,d,1.5,0x35512d,1.15,9)
      round(a,h*.55,h,d,1.15,0x3b5a31,.08,9)
    }
  }else{
    verjaArcos(g,0,8.5,-.1)
    verjaArcos(g,10.1,W-.2,-.1)
    for(const a of [8.55,10.05])box(a,.65,-.1,.14,1.3,.14,0x4c8a55)
  }
  for(const [a,d,h] of [[2.2,-2,5.2],[7.2,-1.7,5],[12.4,-2.1,5.4],[18.6,-1.8,5],[24.6,-2.2,5.3]])arbolPodado(g,detalle,a,d,h)
  for(const a of [5.2,13])ventana(s,detalle,a,4.3,2,1.3,nogal,'visillo',.03,3)
  for(const a of [5.2,13])ventanaReja(s,detalle,a,1.6,2,1.4,nogal,hierro,.04,3)
  vano(s,detalle,9.3,1.1,2.2,0x4a2e24,'madera',0x7c4a34,.03)
  ventana(s,detalle,9.3,4.3,1.1,1.3,nogal,'visillo',.03,2)
}

// Chalé de dos cuerpos con aleros de teja hacia la calle, muros grises
// de revoque gastado, contraventanas y balcón de madera torneada. Delante,
// una tapia encalada y la verja de madera entre pilares de piedra.
function chaleCamachoBolO(g,detalle){
  const {W,box,plano}=g
  const madera=0x5f3b2d, muro=0xc3bbab, tejado=0x9a5a44, piedra=0xa99c86
  const n0=W*.52, f1=-1.1, f2=-1.9, fondo=-9
  const sur=plano(0,f1,W,f1), nor=plano(0,f2,W,f2)
  if(!detalle){
    volumen(g,0,n0,f1,fondo,0,5.5,muro)
    volumen(g,n0,W,f2,fondo,0,5,muro)
    dosAguas(g,0,n0,f1,fondo,5.5,2.6,tejado,{vuelo:.85,hastial:0xeeebe2})
    dosAguas(g,n0,W,f2,fondo,5,2.2,tejado,{vuelo:.7,hastial:0xeeebe2})
    box(n0/2,5.42,f1+.62,n0+1.6,.2,.12,madera)
    box((n0+W)/2,4.92,f2+.55,W-n0+1.2,.2,.12,madera)
    // Balcón de madera del cuerpo sur.
    box(n0*.42,2.95,f1+.5,3.4,.16,1,madera)
    // Tapia blanca y verja entre pilares.
    volumen(g,n0+1.4,W,0,-.2,0,2.55,0xf0ece2)
    box((n0+1.4+W)/2,2.6,-.1,W-n0-1.4,.1,.3,0xd8cfbf)
    for(const a of [.3,n0+1.15])box(a,1.35,-.15,.5,2.7,.5,piedra)
    box(n0/2+.7,.35,-.15,n0+.4,.7,.3,piedra)
    box(n0/2+.7,1.95,-.15,n0+.4,.12,.16,0xb7aa92)
    suelo(g,0,W,-.3,f2,.08,0xa39a8a)
    box(2.2,1.02,-.12,1.5,1.9,.08,0x6b3a30)
  }else{
    for(let a=.7;a<n0+.9;a+=.24){
      box(a,2.3,-.15,.09,.6,.09,0xb7aa92)
      if(a<1.4||a>3)box(a,1.25,-.15,.12,1.1,.05,0x7a4438)
    }
    box(n0/2+.7,2.62,-.15,n0+.4,.08,.18,0xb7aa92)
    for(let a=n0*.42-1.6;a<n0*.42+1.7;a+=.27)box(a,3.45,f1+.95,.1,.8,.1,madera)
    box(n0*.42,3.9,f1+.95,3.4,.09,.13,madera)
    for(const s of [-1,1])box(n0*.42+s*1.66,3.9,f1+.5,.09,.09,1,madera)
    for(const [q,a] of [[sur,n0-.95],[nor,n0+1.7],[nor,W-1.6]])
      for(const s of [-1,1])q.box(a+s*.82,4,.08,.42,1.35,.06,madera)
  }
  vano({...sur,frame:(a,y,...r)=>sur.frame(a,y+2.95,...r),box:(a,y,...r)=>sur.box(a,y+2.95,...r),panel:(a,y,...r)=>sur.panel(a,y+2.95,...r)},
    detalle,n0*.42,1.6,2.05,madera,'madera',0x8a5a44,.03)
  ventana(sur,detalle,n0-.95,4,1.15,1.35,madera,'visillo',.03,2)
  for(const a of [n0+1.7,W-1.6])ventana(nor,detalle,a,4,1.15,1.35,madera,'visillo',.03,2)
  ventanaReja(sur,detalle,n0-1.6,1.6,1.4,1.3,madera,hierro,.03,2)
  vano(sur,detalle,2.2,1,2.1,madera,'madera',0x7c4a34,.03)
}

// Costado de la Caja de Salud de la Banca Privada en Camacho. A la
// derecha, la esquina acristalada de dos plantas: el paño acaba en una
// arista a 2.6 m de Mier, desde donde cajaBancaMierO vuelve en diagonal
// con el porche, la verja y la losa en punta;
// columnas cilíndricas azules, ventanas con reja de rombos en la planta
// baja y corridas en la alta, y el paso trasero de puerta azul.
function cajaCamachoBolO(g,detalle){
  const {W,H,box,panel,round,line}=g
  const azul=0x2b4f94, blanco=0xf3f1ea, vidrio=0x2d3a44, madera=0x5a3a26
  const e=W-5.3, x1=W-2.6, col=[e,e-4.6,e-8.1], fin=4.2, alto=H
  if(!detalle){
    volumen(g,fin,x1,0,-1,0,alto,blanco)
    volumen(g,0,fin,-.35,-7,0,4.9,0xe9e3d3)
    box(fin/2,4.95,-3.6,fin,.12,6.9,0xd6cfbf)
    box((fin+e)/2,.62,.05,e-fin,.08,.1,azul)
    box((fin+e)/2,3.5,.08,e-fin,.12,.16,0xe6e2d6)
    box((fin+x1)/2,alto-.2,.15,x1-fin,.4,.3,blanco)
    box((fin+x1)/2,alto-.5,.1,x1-fin,.09,.2,azul)
    // Esquina acristalada con antepecho en rampa.
    panel((e+x1)/2,4.35,.12,x1-e-.1,5.7,vidrio,'espejo')
    for(let a=e+.55;a<x1;a+=1.02)box(a,4.35,.16,.07,5.7,.08,0x4a3a30)
    for(const y of [1.6,2.7,3.8,4.9,6,7])box((e+x1)/2,y,.16,x1-e-.1,.06,.08,0x4a3a30)
    box((e+x1)/2,.75,.28,x1-e,1.5,.5,blanco)
    box((e+x1)/2,1.53,.28,x1-e,.07,.54,azul)
    box((e+x1)/2,alto+.05,.5,x1-e+.2,.36,1.2,blanco)
    for(const a of col){
      round(a,0,alto-.3,.3,.29,azul,.29,12)
      box(a,.16,.3,.75,.32,.75,azul)
      box(a,alto+.05,.3,.85,.32,.75,blanco)
      box(a,alto+.3,.3,.58,.2,.55,blanco)
    }
    box(1.9,2.5,-.33,3.2,.08,.04,0xd6cfbf)
  }
  const bajas=[[e-1.35,1.6,1.5],[e-3.35,1.2,1.5],[e-6.35,2,1.5]]
  for(const [a,b,h] of bajas){
    ventana(g,detalle,a,1.6,b,h,azul,'cortina',.03,2)
    if(detalle){
      barrotes(g,a,1.6,b+.16,h+.3,azul,.16,.17)
      const r=Math.min(b,h)*.48
      for(const s of [-1,1])for(const t of [-1,1])line(a+s*r,1.6,a,1.6+t*r,.18,.035,azul)
    }
  }
  for(const [a,b] of [[e-.95,.55],[e-2.7,2],[e-5.35,.5],[e-6.7,1.7],[fin+.6,.6]])ventana(g,detalle,a,5.1,b,1.8,madera,'cortina',.03,b>1?3:1)
  vano(g,detalle,3.3,.95,2.2,azul,'metal',0x2f56a0,-.32)
}

export const fachadasCamachoBolO={ beiCamachoBolO, jardinCipresBolO, chaleCamachoBolO, cajaCamachoBolO }
