import { ventana } from './carpinteria'
import { vano } from './potosiNorteCasas'
import { laguna } from './desconche'
import { random } from './path'
import { volumen, dosAguas } from './colegiosPiezas'

// Piezas compartidas por las fachadas de la Bolívar entre Camacho y
// Baptista. Coordenadas de alzado: a de izquierda a derecha mirando desde
// la calle, y sobre la acera, d positivo hacia la calzada.
export const hierro=0x353436, sombra=0x2c2826

// Contorno en planta de una esquina con chaflán de c metros por lado,
// desplazado v hacia afuera. lado=1: esquina en a=W; lado=-1: en a=0.
// Se recorre de izquierda a derecha, con el exterior hacia la calle.
export function contorno(W,c,f,v=0,lado=1){
  const k=v*.414
  const pts=[[0,v],[W-c+k,v],[W+v,-c+k],[W+v,f]]
  return lado===1?pts:pts.map(([a,d])=>[W-a,d]).reverse()
}

// Muro continuo sobre un contorno y tapa horizontal a la cota y.
export function lienzo({quad},pts,y0,y1,c){
  for(let i=1;i<pts.length;i++){
    const [a,d]=pts[i-1],[A,D]=pts[i]
    quad([a,y0,d],[A,y0,D],[A,y1,D],[a,y1,d],c)
  }
}
export function tapa({quad},pts,y,c){
  for(let i=2;i<pts.length;i++)quad([pts[0][0],y,pts[0][1]],[pts[i-1][0],y,pts[i-1][1]],[pts[i][0],y,pts[i][1]],[pts[i][0],y,pts[i][1]],c)
}

// Ventana apoyada en el tramo p0-p1 de un contorno.
export function corrida(g,detalle,p0,p1,y,h,marco,tile='cristal',hojas=3,margen=.08){
  const s=g.plano(...p0,...p1)
  ventana(s,detalle,s.W/2,y,s.W-margen,h,marco,tile,.02,hojas)
  return s
}

export function barrotes(g,x,y,b,h,c,d=.1,paso=.14){
  const n=Math.max(3,Math.round(b/paso))
  for(let i=0;i<=n;i++)g.panel(x-b/2+b*i/n,y,d,.024,h,c)
  for(const f of [-.42,0,.42])g.panel(x,y+h*f,d+.004,b,.026,c)
}

// Vano a medida: [tipo, a, y0, ancho, alto, color, hojas].
//   r ventana con reja · w ventana · p puerta de madera · g portón de
//   madera · m hoja metálica · k cortina metálica · x hueco oscuro con reja
export function abrir(g,detalle,[t,a,y0,b,h,c,hojas],p,d=0){
  const marco=p.marco??0x5b3b2e
  if(t==='r'||t==='w'){
    ventana(g,detalle,a,y0+h/2,b,h,marco,c||p.cristal||'visillo',d+.03,hojas||Math.max(1,Math.round(b/.62)))
    if(detalle&&t==='r')barrotes(g,a,y0+h/2,b+.04,h+.06,p.reja??hierro,d+.13)
    return
  }
  if(t==='x'){
    if(!detalle)g.panel(a,y0+h/2,d+.03,b,h,0x211f1e)
    else barrotes(g,a,y0+h/2,b,h,c??p.reja??hierro,d+.09,.16)
    return
  }
  vano(g,detalle,a,b,h,t==='m'||t==='k'?0x3b3a38:marco,
    {p:'madera',g:'cochera',m:'metal',k:'cortinaMetal'}[t],c??0xffffff,d+.03)
}

// Casa corriente con todos sus vanos medidos sobre el alzado:
//   vanos   lista de abrir()
//   cuerpos [[a0,a1,y0,y1,vuelo,color]] volados o resaltes; los vanos cuyo
//           centro cae dentro toman su profundidad
//   fajas   [[y,alto,vuelo,color,a0,a1]]
//   zoc     [alto,color,material]
//   placas  [[a,y,ancho,alto,color,material,d]] revoques, chapados, letreros
//   textos  [[texto,a,y,ancho,alto,color,d]]
//   alero   [vuelo,color]; falda [alto,fondo,color] cubierta a dos aguas
//   verja   [a0,a1,alto,color,d]; pilares [[a,alto]]; bajantes [[a,color]]
//   asta    [a,y] bandera boliviana
export function vanosBolO(g,detalle){
  const {W,H,p,box,panel,mosaico,label,railing}=g
  const k=W/(p.width||W), rec=p.recerco
  const prof=(a,y)=>(p.cuerpos||[]).reduce((m,[a0,a1,y0,y1,v])=>a>=a0&&a<=a1&&y>=y0&&y<=y1?Math.max(m,v):m,0)
  if(!detalle){
    if(p.zoc){
      const [h,c,material]=p.zoc
      if(material)mosaico(W/2,h/2,.012,W,h,c,material,.92,.46)
      else panel(W/2,h/2,.012,W,h,c)
    }
    for(const [a0,a1,y0,y1,v,c] of p.cuerpos||[])box((a0+a1)/2*k,(y0+y1)/2,v/2,(a1-a0)*k,y1-y0,v,c??p.color)
    for(const [y,h,v,c,a0=0,a1=p.width] of p.fajas||[])box((a0+a1)/2*k,y,v/2,(a1-a0)*k+(a0?0:.02),h,v,c)
    for(const [a,y,b,h,c,material,d=.016] of p.placas||[]){
      if(material==='piedra'||material==='ladrillo')mosaico(a*k,y,d,b*k,h,c,material,.92,.46)
      else panel(a*k,y,d,b*k,h,c,material)
    }
    if(p.falda){
      const [alto,fondo,c]=p.falda
      dosAguas(g,0,W,0,-fondo,H,alto,c,{vuelo:.3,hastial:p.color})
    }
    if(p.alero)box(W/2,H-.03,p.alero[0]/2,W+.06,.14,p.alero[0],p.alero[1])
    for(const [a,c] of p.bajantes||[])box(a*k,H/2,.12,.09,H-.1,.09,c)
    // Pilares de la verja y asta con la bandera.
    for(const [a,h] of p.pilares||[]){
      box(a*k,h/2,.4,.32,h,.32,0xf3f1ea)
      box(a*k,h+.04,.4,.4,.08,.4,0xd9d4c8)
    }
    if(rec!=null)for(const [t,a,y0,b,h] of p.vanos||[])if(t==='r'||t==='w')
      panel(a*k,y0+h/2,prof(a,y0+h/2)+.018,b+.4,h+.42,rec)
  }else{
    if(p.falda){
      const [alto,fondo,c]=p.falda, barro=(c>>16)>(c&255)+48
      const tono=barro?0x86402f:0xdfe2e2
      for(let a=.1;a<W;a+=barro?.3:.2)
        g.quad([a-.03,H+.02,.28],[a+.03,H+.02,.28],[a+.03,H+alto+.02,-fondo/2],[a-.03,H+alto+.02,-fondo/2],tono)
    }
    for(const [t,a,y,b,h,c,d] of p.textos||[])label(t,a*k,y,d??.05,b,h,c)
    if(p.verja){
      const [a0,a1,alto,c,d=.3,y0=.06]=p.verja
      railing((a0+a1)/2*k,y0,d,(a1-a0)*k,alto,c)
    }
    if(p.asta){
      const [a,y]=p.asta
      box(a*k,y+.5,.35,.04,1.6,.04,0x6a5844)
      g.flag(a*k,y+.75,.38,.8,.6,[0xbd292f,0xeab323,0x198051])
    }
  }
  for(const v of p.vanos||[])abrir(g,detalle,[v[0],v[1]*k,...v.slice(2)],p,prof(v[1],v[2]+v[4]/2))
}

// Árbol podado de jardín, sin hojas como en agosto: pie encalado, ramas
// cortadas en muñón y varas finas.
export function arbolPodado(g,detalle,x,d,h=4.6){
  const {round,quad}=g, tronco=0x6b5846, vara=0x8d7a5e
  if(!detalle){
    round(x,0,.95,d,.13,0xf1efe6,.12,7)
    round(x,.95,h*.46,d,.12,tronco,.12,7)
  }
  const rama=(a,b,r,c)=>{
    quad([a[0]-r,a[1],a[2]],[a[0]+r,a[1],a[2]],[b[0]+r*.7,b[1],b[2]],[b[0]-r*.7,b[1],b[2]],c)
    quad([a[0],a[1],a[2]-r],[a[0],a[1],a[2]+r],[b[0],b[1],b[2]+r*.7],[b[0],b[1],b[2]-r*.7],c)
  }
  for(let i=0;i<5;i++){
    const t=i*1.2566+x, cx=Math.cos(t), cd=Math.sin(t), q=[x+cx*.72,h*.68,d+cd*.6]
    if(!detalle)rama([x,h*.42,d],q,.075,tronco)
    else for(let j=0;j<6;j++){
      const e=t+(j-2.5)*.55, l=.45+.2*((i*3+j*5)%4)/3
      rama(q,[q[0]+Math.cos(e)*l,h*(.86+.14*((i+j*2)%3)/2),q[2]+Math.sin(e)*l],.013,vara)
    }
  }
}

const mezcla=(a,b,t)=>[16,8,0].reduce((q,k)=>q|Math.round(((a>>k)&255)*(1-t)+((b>>k)&255)*t)<<k,0)
// Desconchado de contorno mordido (desconche.js): lo ancho se reparte en varias
// lagunas y junto a cada una saltan un par de migas.
export function mancha(g,a,y,b,h,c,d=.014){
  const {r}=g, L=b*1.2, A=h*1.2, n=Math.max(1,Math.round(L/(A*1.5)))
  for(let i=0;i<n;i++){
    const x=a+((i+.5)/n-.5)*L, k=.75+.4*r(), B=Math.min(L,L/n*1.35)*k, C=A*k
    const z=y+(r()-.5)*(A-C*.8)*.6
    // El enlucido se adelgaza antes de faltar: mismo contorno, más claro y mayor.
    const semilla=Math.round(r()*9999)
    laguna(g,random(semilla),x,z,B,C,mezcla(c,0xdcd7ca,.55),d+i*.0045,false)
    laguna(g,random(semilla),x+B*.02,z-C*.03,B*.74,C*.7,c,d+i*.0045+.0045)
    for(let j=0;j<2;j++){
      const t=j*3.1+r()*1.8, m=.07+.1*r()
      laguna(g,r,x+Math.cos(t)*B*.52,z+Math.sin(t)*C*.5,m*1.6,m,c,d)
    }
  }
}

// Hoja lisa pintada con casetones en relieve, para puertas claras.
export function hojaPintada(g,detalle,a,b,h,c,marco,d=.03,hojas=2){
  const {panel,box,frame}=g
  if(!detalle){
    panel(a,h/2+.1,d,b+.14,h+.1,marco)
    panel(a,h/2+.1,d+.012,b,h,c)
    box(a,.13,d+.07,b+.2,.08,.24,0x9d948a)
    return
  }
  frame(a,h/2+.1,d+.1,b,h,marco,.06,.12)
  for(let i=0;i<hojas;i++)for(const [y,H] of [[.17,.2],[.47,.28],[.81,.26]])
    box(a-b/2+(i+.5)*b/hojas,.1+h*y,d+.03,b/hojas-.2,h*H,.03,0xe0ddd4)
  for(let i=1;i<hojas;i++)box(a-b/2+i*b/hojas,h/2+.1,d+.03,.035,h,.04,0xbdb8ad)
}

// Mata de jardín: varios lóbulos de alturas distintas, sin contorno regular.
export function mata(g,x,d,r,h,c=0x3f5a33){
  const claro=c+0x0c0c06, n=Math.min(5,Math.max(3,Math.round(r*4)))
  for(let i=0;i<n;i++){
    const t=i*2.4, q=i?r*.55:0, R=r*(i?.5:.72), H=h*(i?.62+.33*((i*5)%7)/7:1), y0=i%2?h*.05:0
    const a=x+Math.cos(t)*q, b=d+Math.sin(t)*q*.8, col=i%2?claro:c
    g.round(a,y0,H*.4,b,R*.7,col,R,7)
    if(i){ g.round(a,H*.4,H,b,R,col,R*.25,7); continue }
    g.round(a,H*.4,H*.78,b,R,col,R*.72,7)
    g.round(a,H*.78,H,b,R*.72,claro,R*.12,7)
  }
}

// Verja verde baja de arquillos sobre el bordillo del jardín.
export function verjaArcos({line},a0,a1,d,c=0x4c8a55){
  const paso=.42, n=Math.round((a1-a0)/paso)
  for(let i=0;i<n;i++){
    const a=a0+(i+.5)*(a1-a0)/n
    line(a-.17,.26,a-.17,.72,d,.03,c)
    line(a+.17,.26,a+.17,.72,d,.03,c)
    line(a-.17,.72,a,.9,d,.03,c)
    line(a,.9,a+.17,.72,d,.03,c)
  }
  line(a0,.5,a1,.5,d,.03,c)
}

export { volumen }
