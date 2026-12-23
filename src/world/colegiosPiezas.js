import { ventana } from './carpinteria'
import { cipres } from './potosiNorteCasas'

// Piezas compartidas por los colegios del oeste: cubiertas, verjas sobre
// murete, muros de contención con pretil de ladrillo y bloques de aulas.
// Coordenadas de alzado: a de izquierda a derecha mirando desde la calle,
// d negativo hacia el interior del lote.
export const lados=[-1,1]
export const teja=0xa5523d, chapa=0xb7bbb7, crema=0xf0e8d2, cal=0xf4f1e8, hierro=0x353436

export function volumen(g,a0,a1,d0,d1,y0,y1,c){
  g.box((a0+a1)/2,(y0+y1)/2,(d0+d1)/2,Math.abs(a1-a0),y1-y0,Math.abs(d0-d1),c)
}

// Faldones de una cubierta a cuatro aguas sobre el rectángulo a0..a1 y
// d1..d0. La cumbrera sigue el lado más largo.
export function cuatroAguas({quad},a0,a1,d0,d1,y,alto,c,vuelo=.42){
  a0-=vuelo; a1+=vuelo; d0+=vuelo; d1-=vuelo
  const ancho=a1-a0, fondo=d0-d1, top=y+alto, am=(a0+a1)/2, dm=(d0+d1)/2
  if(ancho>=fondo){
    const A=a0+fondo/2, B=a1-fondo/2
    quad([a0,y,d0],[a1,y,d0],[B,top,dm],[A,top,dm],c)
    quad([a1,y,d1],[a0,y,d1],[A,top,dm],[B,top,dm],c)
    quad([a0,y,d1],[a0,y,d0],[A,top,dm],[A,top,dm],c)
    quad([a1,y,d0],[a1,y,d1],[B,top,dm],[B,top,dm],c)
  }else{
    const D0=d0-ancho/2, D1=d1+ancho/2
    quad([a0,y,d1],[a0,y,d0],[am,top,D0],[am,top,D1],c)
    quad([a1,y,d0],[a1,y,d1],[am,top,D1],[am,top,D0],c)
    quad([a0,y,d0],[a1,y,d0],[am,top,D0],[am,top,D0],c)
    quad([a1,y,d1],[a0,y,d1],[am,top,D1],[am,top,D1],c)
  }
}

// Cubierta a dos aguas. paralela: cumbrera a lo largo de la fachada.
// hastial pinta los dos tímpanos del muro bajo los faldones.
export function dosAguas({quad},a0,a1,d0,d1,y,alto,c,{paralela=true,vuelo=.35,hastial}={}){
  const top=y+alto
  if(paralela){
    const dm=(d0+d1)/2
    quad([a0-vuelo,y,d0+vuelo],[a1+vuelo,y,d0+vuelo],[a1+vuelo,top,dm],[a0-vuelo,top,dm],c)
    quad([a1+vuelo,y,d1-vuelo],[a0-vuelo,y,d1-vuelo],[a0-vuelo,top,dm],[a1+vuelo,top,dm],c)
    if(hastial!=null)for(const a of [a0,a1])quad([a,y,d0],[a,y,d1],[a,top,dm],[a,top,dm],hastial)
  }else{
    const am=(a0+a1)/2
    quad([a0-vuelo,y,d1-vuelo],[a0-vuelo,y,d0+vuelo],[am,top,d0+vuelo],[am,top,d1-vuelo],c)
    quad([a1+vuelo,y,d0+vuelo],[a1+vuelo,y,d1-vuelo],[am,top,d1-vuelo],[am,top,d0+vuelo],c)
    if(hastial!=null)for(const d of [d0,d1])quad([a0,y,d],[a1,y,d],[am,top,d],[am,top,d],hastial)
  }
}

// Verja de barrotes sobre murete, con pilares a distancias regulares.
export function verja(g,detalle,a0,a1,d,{murete=.6,alto=1.62,barra=0xf6f5f0,muro=0xe8dcc0,pilar=0xe3d4b2,paso=3.2,puerta}={}){
  const {box,railing}=g, L=a1-a0, n=Math.max(1,Math.round(L/paso))
  if(!detalle){
    box((a0+a1)/2,murete/2,d,L,murete,.24,muro)
    for(let i=0;i<=n;i++)box(a0+L*i/n,(murete+alto+.16)/2,d,.36,murete+alto+.16,.36,pilar)
    return
  }
  for(let i=0;i<n;i++){
    const x0=a0+L*i/n+.18, x1=a0+L*(i+1)/n-.18
    if(puerta && puerta>x0-.3 && puerta<x1+.3){
      // Hoja de reja a ras del suelo, entre dos pilares.
      railing((x0+x1)/2,.04,d+.02,x1-x0,murete+alto-.12,barra)
      continue
    }
    railing((x0+x1)/2,murete,d,x1-x0,alto-.1,barra)
  }
  for(let i=0;i<=n;i++)box(a0+L*i/n,murete+alto+.2,d,.44,.08,.44,muro)
}

// Muro de piedra con pretil de ladrillo, postes de hormigón y malla.
export function contencion(g,detalle,a0,a1,{alto=2.36,pretil=1.02,malla=1.56,paso=3.25,d=0,postes=true}={}){
  const {box,mosaico,panel}=g, L=a1-a0, m=(a0+a1)/2, n=Math.max(1,Math.round(L/paso))
  const cima=alto+pretil
  if(!detalle){
    box(m,alto/2,d-.32,L,alto,.64,0x958675)
    mosaico(m,alto/2,d+.004,L,alto,0xa39483,'piedra',2.37,1.21)
    // Ladrillo gambote pardo, menos encendido que el de las fachadas.
    box(m,alto+pretil/2,d-.26,L,pretil,.3,0xa8775f)
    mosaico(m,alto+pretil/2,d-.106,L,pretil,0xd6b6a2,'ladrillo', 2.3, 2.1)
    box(m,cima+.04,d-.26,L+.04,.08,.38,0xc9c2b5)
    box(m,alto+.03,d-.05,L,.06,.14,0xb9b1a3)
    return
  }
  if(!postes)return
  for(let i=0;i<=n;i++)box(a0+L*i/n,cima+malla/2,d-.26,.15,malla+.12,.15,0xd2cdc3)
  // La malla deja ver el edificio: un enrejado de alambre verde.
  for(let x=a0+.16;x<a1;x+=.21)panel(x,cima+malla/2,d-.26,.014,malla,0x4f7d4e)
  for(const y of [.06,.5,1,1.5])box(m,cima+y*malla,d-.26,L,.025,.025,0x4f7d4e)
}

export function ventanaReja(g,detalle,x,y,b,h,marco,reja,d=.03,hojas=2){
  ventana(g,detalle,x,y,b,h,marco,'cristal',d,hojas)
  if(!detalle)return
  const n=Math.max(3,Math.round(b/.13))
  for(let i=1;i<n;i++)g.panel(x-b/2+b*i/n,y,d+.1,.022,h,reja)
  for(const f of [-.3,0,.3])g.panel(x,y+h*f,d+.1,b,.022,reja)
}

// Ventanas por plantas sobre una cara a profundidad d, con franja
// corrida bajo el alféizar si se indica.
export function plantas(g,detalle,{a0,a1,d,pisos,alto=3.3,base=0,ancho=2.3,altoV=1.45,paso=3.4,
  marco,franja,reja,alfeizar=.95,hojas=3,saltar=()=>false}){
  const n=Math.max(1,Math.round((a1-a0)/paso)), p=(a1-a0)/n
  for(let k=0;k<pisos;k++){
    const y0=base+k*alto
    if(franja!=null && !detalle)g.box((a0+a1)/2,y0+alfeizar-.16,d+.05,a1-a0,.3,.1,franja)
    for(let i=0;i<n;i++){
      if(saltar(k,i,a0+(i+.5)*p))continue
      const x=a0+(i+.5)*p, y=y0+alfeizar+altoV/2
      if(reja!=null)ventanaReja(g,detalle,x,y,ancho,altoV,marco,reja,d+.028,hojas)
      else ventana(g,detalle,x,y,ancho,altoV,marco,'cristal',d+.028,hojas)
    }
  }
}

// Ciprés dentro del lote: el mismo de los patios de Potosí, con ramas
// en abanico en lugar de pisos de cajas.
export function arbolLote(g,x,d,h,r){
  cipres(g,x,d,h,r)
}

// Paño de césped o de baldosa sobre el suelo del lote.
// Ciprés viejo de copa abierta: tronco grueso que se reparte en varios
// brazos a la altura de la verja y masas de follaje ralo en las puntas.
export function cipresViejo(g,x,d,h,copa,tronco=.8,brazos=8){
  const {round,line,quad}=g, corteza=0x75604c, base=h*.14
  round(x,0,base*.35,d,tronco*1.2,corteza,tronco*.92,10); round(x,base*.35,base+.25,d,tronco*.92,corteza,tronco*.8,10)
  for(let k=0;k<brazos;k++){
    const t=k*2.4+.5*g.r(), abre=copa*(.42+.5*g.r()), sube=h*(.5+.42*g.r()), pie=tronco*.5
    const p=u=>[x+Math.cos(t)*(pie+abre*u**1.7), base*.8+(sube-base)*u, d+Math.sin(t)*(pie+abre*u**1.7)]
    let a=p(0)
    for(let i=1;i<=5;i++){const b=p(i/5);line(a[0],a[1],b[0],b[1],(a[2]+b[2])/2,tronco*(.86-.15*i),i<4?corteza:0x685746);a=b}
    // Ramaje en almohadas: masa interior oscura y ramillas cortas que caen
    // hacia fuera, más claras y amarillentas donde les da el sol.
    for(let j=0;j<5;j++){
      const [X,Y,D]=p(.5+.13*j), r=copa*(.2+.09*g.r()), H=r*.72, cx=X+(g.r()-.5)*copa*.55, cd=D+(g.r()-.5)*copa*.55, cy=Y+H*.15
      round(cx,cy-H*.62,cy-H*.3,cd,.03,0x46522f,r*.48,7); round(cx,cy-H*.3,cy+H*.15,cd,r*.48,0x4c5933,r*.62,7); round(cx,cy+H*.15,cy+H*.66,cd,r*.62,0x56643a,r*.1,7)
      const n=Math.round(40+r*52)
      for(let q=0;q<n;q++){
        // Ramilla tangente a la almohada: tendida en lo alto y por debajo.
        const w=g.r()*6.283, v=g.r()*2-1, c=Math.sqrt(1-v*v), R=r*(.7+.42*g.r()), l=.2+.24*g.r(), a=.08+.09*g.r(), gx=Math.cos(w), gd=Math.sin(w), giro=g.r()-.5
        const O=[cx+gx*R*c,cy+H*v*(R/r),cd+gd*R*c], P=(e,m,o=0)=>{const A=e+m*giro;return [O[0]-gd*A-gx*v*m+gx*c*o,O[1]+c*m+v*o,O[2]+gx*A-gd*v*m+gd*c*o]}
        quad(P(0,l*.6),P(-a,0,.03),P(0,-l,.1),P(a,-l*.1,.03),(v>.35?[0x8a9150,0x788446,0x989657]:v>-.3?[0x65753f,0x738046,0x5a6a3a]:[0x55633a,0x5e6d3f,0x4b5834])[q%3])
      }
    }
  }
}
export function suelo(g,a0,a1,d0,d1,y,c){
  g.quad([a0,y,d0],[a1,y,d0],[a1,y,d1],[a0,y,d1],c)
}
