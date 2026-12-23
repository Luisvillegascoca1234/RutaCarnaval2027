import { volumen } from './colegiosPiezas'
import { escalonar } from './escalonar'

// Piezas de alzado de Camacho, Petot y Linares entre Bolívar y Sucre.
// Los predios se anotan con las abscisas medidas en las panorámicas:
// s en metros desde Bolívar, y sobre la acera. `escala` las pasa al
// alzado (a de izquierda a derecha) en cualquiera de las dos veredas.
export const lados=[-1,1]
export const hierro=0x33302f, sombra=0x262221, cal=0xf2efe6, tejaRoja=0xc06a4e

export function tono(c,f){
  const m=v=>Math.max(0,Math.min(255,Math.round(v*f)))
  return m(c>>16&255)<<16|m(c>>8&255)<<8|m(c&255)
}

export function escala(g){
  const {W,p}=g, [s0,s1]=p.s, k=W/Math.abs(s1-s0)
  return s=>Math.abs(s-s0)*k*Math.sign((s-s0)*(s1-s0)||1)
}

// Alzado desplazado en profundidad: sirve los mismos vanos a un cuerpo
// volado o a un muro retirado.
export const aFondo=(g,d0)=>d0?{...g,
  panel:(a,y,d,...r)=>g.panel(a,y,d+d0,...r),
  box:(a,y,d,...r)=>g.box(a,y,d+d0,...r),
  mosaico:(a,y,d,...r)=>g.mosaico(a,y,d+d0,...r),
  label:(t,a,y,d,...r)=>g.label(t,a,y,d+d0,...r),
  line:(a,y,b,top,d,...r)=>g.line(a,y,b,top,d+d0,...r),
  quad:(...q)=>g.quad(...q.slice(0,4).map(([a,y,d])=>[a,y,d+d0]),q[4]),
  grille:(a,y,d,...r)=>g.grille(a,y,d+d0,...r),
}:g

// Hojas de puerta o de portón: cuarterones, tablas, rombos, espiga o
// chapa nervada, siempre como relieve sobre el color de la hoja.
function hojas(g,a,y,d,b,h,o){
  const {panel,line}=g, col=o.col, osc=tono(col,.68), luz=tono(col,1.13)
  const n=o.hojas??(b>2?4:b>1.25?2:1), w=b/n, y0=y-h/2
  for(let i=1;i<n;i++)panel(a-b/2+i*w,y,d+.012,.03,h,osc)
  const est=o.est||'cuarteron'
  if(est==='cuarteron'){
    const filas=o.filas??4
    for(let i=0;i<n;i++)for(let j=0;j<filas;j++){
      const x=a-b/2+(i+.5)*w, H=h/filas
      panel(x,y0+(j+.5)*H,d+.01,w*.74,H*.72,osc)
      panel(x+.012,y0+(j+.5)*H-.012,d+.018,w*.68,H*.64,luz)
    }
  }else if(est==='tabla')for(let q=y0+.17;q<y0+h;q+=.17)panel(a,q,d+.01,b,.022,osc)
  else if(est==='nervio')for(let x=a-b/2+.12;x<a+b/2;x+=.12)panel(x,y,d+.01,.026,h,osc)
  else if(est==='rombo'){
    for(let i=0;i<n;i++){
      const x=a-b/2+(i+.5)*w, m=Math.max(1,Math.round(h/(w*1.2))), H=h/m
      for(let j=0;j<m;j++)for(const f of [1,.55]){
        const yy=y0+(j+.5)*H, X=w*.42*f, Y=H*.42*f
        for(const s of lados){
          line(x-X,yy,x,yy+s*Y,d+.016,.03,f<1?luz:tono(col,1.7))
          line(x+X,yy,x,yy+s*Y,d+.016,.03,f<1?luz:tono(col,1.7))
        }
      }
    }
  }else if(est==='espiga'){
    // Diagonales a 45° que bajan hacia el eje, recortadas a la hoja.
    const m=b/2
    for(let c=-m+.2;c<h;c+=.2)for(const s of lados){
      const t0=Math.max(0,-c), t1=Math.min(m,h-c)
      if(t1-t0>.05)line(a+s*t0,y0+c+t0,a+s*t1,y0+c+t1,d+.012,.022,osc)
    }
  }
  if(est!=='tabla')panel(a+(n%2?w*.36:.07),Math.min(y0+1.05,y),d+.03,.05,.13,0xb79a5c)
}

const tipoReja={
  // Barrotes verticales con dos travesaños.
  v(g,a,y,d,b,h,c){
    const n=Math.max(3,Math.round(b/.14))
    for(let i=1;i<n;i++)g.panel(a-b/2+b*i/n,y,d,.022,h,c)
    for(const f of [-.3,.02,.33])g.panel(a,y+h*f,d+.004,b,.024,c)
  },
  // Pletinas horizontales con dos montantes.
  h(g,a,y,d,b,h,c){
    const n=Math.max(4,Math.round(h/.17))
    for(let i=0;i<=n;i++)g.panel(a,y-h/2+h*i/n,d,b,.034,c)
    for(const f of [-.28,.28])g.panel(a+b*f,y,d-.006,.026,h,c)
  },
  // Cuadrícula.
  c(g,a,y,d,b,h,c){
    const n=Math.max(3,Math.round(b/.26)), m=Math.max(3,Math.round(h/.26))
    for(let i=1;i<n;i++)g.panel(a-b/2+b*i/n,y,d,.02,h,c)
    for(let i=0;i<=m;i++)g.panel(a,y-h/2+h*i/m,d+.004,b,.02,c)
  },
}

// Un vano medido: [tipo, s0, s1, y0, y1, opciones].
//   v ventana, p puerta o portón, c vano cegado con tablero,
//   k cortina metálica, l tienda abierta, r reja sobre fondo oscuro.
// Opciones: marco, reja y barras (v|h|c), rec (recerco) y banda (ancho),
// cornisa (cornisilla sobre el recerco), alf (alféizar), col, est, hojas,
// montante (alto del tragaluz), tela (cortina|visillo|cristal), d.
export function hueco(g0,detalle,v,X,base={}){
  const [tipo,s0,s1,y0,y1,propias]=v, o={...base,...propias}
  const g=aFondo(g0,o.d||0), {panel,box}=g
  const a=(X(s0)+X(s1))/2, b=Math.abs(X(s1)-X(s0)), h=y1-y0, y=(y0+y1)/2
  const marco=o.marco??0x4a352c, w=o.banda??.16, puerta=tipo==='p'||tipo==='k'||tipo==='l'||tipo==='r'
  if(!detalle && o.rec!=null){
    // Recerco: jambas y dintel en relieve, sin tapar el hueco.
    const alto=h+(puerta?w:2*w), yy=y+(puerta?w/2:0)
    box(a,yy,.028,b+2*w,alto,.056,o.rec)
    if(o.cornisa){
      box(a,y1+w+.05,.1,b+2*w+.22,.1,.2,o.rec)
      box(a,y1+w-.03,.07,b+2*w+.1,.08,.14,o.rec)
    }
  }
  const d=o.rec!=null?.06:.02
  if(tipo==='v'){
    if(!detalle){
      panel(a,y,d,b,h,marco)
      panel(a,y,d+.008,b-.12,h-.12,o.vidrio??0xffffff,o.tela||'visillo')
      if(o.jamba)panel(a-b/2+.09,y,d+.006,.18,h,o.jamba)
      if(o.alf!==false)box(a,y0-.05,d+.08,b+(o.rec!=null?2*w:.2),.1,.2,o.alf??marco)
    }else{
      const n=o.hojas??Math.max(1,Math.round(b/.72))
      for(let i=1;i<n;i++)panel(a-b/2+b*i/n,y,d+.02,.055,h,marco)
      for(const f of o.travesano??[.27])panel(a,y0+h*(1-f),d+.022,b,.05,marco)
      if(o.reja!=null)tipoReja[o.barras||'v'](g,a,y,d+.075,b,h,o.reja)
    }
    return
  }
  if(tipo==='c'){
    if(!detalle)panel(a,y,d,b,h,o.col??0x6e3338)
    else for(const s of lados)panel(a+s*b*.5,y,d+.01,.04,h,tono(o.col??0x6e3338,.7))
    return
  }
  const mont=o.montante||0, hy=y-mont/2, hh=h-mont
  if(!detalle){
    panel(a,y,d,b,h,o.col!=null&&tipo==='p'?tono(o.col,.55):sombra)
    if(tipo==='k')panel(a,y,d+.01,b-.06,h-.04,o.col??0xa7a39a,'cortinaMetal')
    else if(tipo==='l'){
      panel(a,y+h*.08,d+.01,b-.12,h*.8,o.vidrio??0x9a9084,o.tela||'abarrotes')
      if(o.mostrador!=null)box(a,y0+.48,d+.16,b*.72,.96,.4,o.mostrador)
    }else if(tipo==='p')panel(a,hy,d+.01,b-.08,hh-.04,o.col??0x6a4030,o.muestra)
    if(mont)panel(a,y1-mont/2,d+.012,b-.1,mont-.08,0x8b949a,'cristal')
    return
  }
  if(tipo==='p')hojas(g,a,hy,d+.012,b-.08,hh-.04,{...o,col:o.col??0x6a4030})
  if(tipo==='r')tipoReja[o.barras||'v'](g,a,y,d+.05,b,h,o.reja??hierro)
  if(mont)for(let i=1;i<5;i++)panel(a-b/2+b*i/5,y1-mont/2,d+.03,.035,mont-.06,marco)
}

// Faldón de teja, calamina o losa plana sobre un rectángulo del lote.
//   t teja|zinc|losa, y arranque, alto, fondo, vuelo, c color, canal
export function techo(g,detalle,o){
  const {quad,box,panel}=g, a0=o.a0??0, a1=o.a1??g.W
  const d0=o.d0??0, vuelo=o.vuelo??.42, fondo=-(o.fondo??7.5), dm=d0+(fondo-d0)*(o.cumbrera??.55)
  const y=o.y, top=y+(o.alto||0), c=o.c
  // En la esquina el fondo del lote se recorta en inglete, igual que las
  // medianeras de cityCore, para no asomar sobre la calle vecina.
  const inglete=Math.min(g.W*.415,-fondo*.44)
  const izq=a0<=0&&g.w.end?inglete:0, der=a1>=g.W&&g.w.start?inglete:0
  if(o.t==='losa'){
    if(!detalle)quad([a0,y,d0],[a1,y,d0],[a1-der,y,fondo],[a0+izq,y,fondo],c)
    return
  }
  const m=dm/fondo, L=a0-(o.ladoA??.06)+izq*m, R=a1+(o.ladoB??.06)-der*m
  if(!detalle){
    const A=a0-(o.ladoA??.06), B=a1+(o.ladoB??.06)
    quad([A,y,d0+vuelo],[B,y,d0+vuelo],[R,top,dm],[L,top,dm],c)
    quad([B-der,y,fondo],[A+izq,y,fondo],[L,top,dm],[R,top,dm],tono(c,.86))
    if(izq)quad([A+izq,y,fondo],[A,y,d0+vuelo],[L,top,dm],[L,top,dm],tono(c,.92))
    if(der)quad([B,y,d0+vuelo],[B-der,y,fondo],[R,top,dm],[R,top,dm],tono(c,.92))
    // Grueso del alero y sofito, vistos desde la vereda.
    quad([A,y-.09,d0+vuelo],[B,y-.09,d0+vuelo],[B,y,d0+vuelo],[A,y,d0+vuelo],tono(c,.8))
    if(vuelo>.05)quad([A,y-.09,d0],[B,y-.09,d0],[B,y-.09,d0+vuelo],[A,y-.09,d0+vuelo],o.sofito??0x8d8478)
    if(o.hastial!=null)for(const a of [izq?null:a0,der?null:a1])if(a!=null)quad([a,y,d0],[a,y,fondo],[a,top,dm],[a,top,dm],o.hastial)
    if(o.canal!=null)box((a0+a1)/2,y-.05,d0+vuelo+.04,B-A,.13,.12,o.canal)
    return
  }
  // Canales de teja u ondas de calamina: tiras claras y oscuras.
  const paso=o.t==='teja'?.3:.2, ancho=o.t==='teja'?.075:.045
  const y0=y+.022, y1=top+.022, e=d0+vuelo+.01
  for(let a=a0+paso/2;a<a1;a+=paso){
    // Junto al inglete, el canal muere en la limatesa.
    const f=Math.min(1,izq?(a-a0)/(izq*m)||0:1,der?(a1-a)/(der*m)||0:1), yf=y0+(y1-y0)*f, df=e+(dm-e)*f
    quad([a-ancho,y0,e],[a+ancho,y0,e],[a+ancho,yf,df],[a-ancho,yf,df],tono(c,o.t==='teja'?.76:.87))
    if(o.t==='teja')panel(a,y-.03,e+.012,.15,.1,tono(c,.52))
  }
}

// Formas de las pintadas: zarpas, lazos, flechas y picos que dan el ritmo de
// un mural sin escribir nada. En las fotos no se lee ninguna firma y no se
// inventa: a, b, c, d y e son figuras, no letras.
const trazos={
  a:[[0,.1,.5,1],[.5,1,.62,.38],[.62,.38,1,.86],[1,.86,.84,0]],
  b:[[.1,1,0,.35],[0,.35,.42,0],[.42,0,.9,.3],[.9,.3,.55,.62],[.55,.62,1,1]],
  c:[[.9,.9,.3,1],[.3,1,0,.5],[0,.5,.35,.06],[.35,.06,1,.2],[1,.2,.5,.46]],
  d:[[0,.85,.5,.3],[.5,.3,1,.85],[.5,.3,.5,0],[.16,.12,.84,.12]],
  e:[[0,0,.3,.9],[.3,.9,.52,.2],[.52,.2,.78,1],[.78,1,1,.12]],
}

// Mural de trazo grueso con contorno, sobre una mancha de color. Las formas
// se apilan y se inclinan como en las pintadas de la calle.
export function pintada(g,detalle,a0,a1,y0,y1,[fondo,letra,borde],texto='caebd'){
  const {quad,line}=g, n=texto.length, b=(a1-a0)/n, h=y1-y0, w=Math.min(b,h)*.2
  if(!detalle && fondo!=null){
    // Borde superior quebrado de la mancha.
    const alto=i=>y1-h*[.1,0,.14,.04,.12,.02][i%6]
    for(let i=0;i<n;i++)quad([a0+i*b,y0,.014],[a0+(i+1)*b,y0,.014],[a0+(i+1)*b,alto(i+1),.014],[a0+i*b,alto(i),.014],fondo)
  }
  for(let i=0;i<n;i++){
    const x0=a0+(i+.1)*b, giro=[.1,-.08,.05,-.12][i%4], yb=y0+h*(.14+.05*(i%3)), H=h*(.64-.06*(i%2)), B=b*.86
    for(const [x,y,x1,y11] of trazos[texto[i]]||[]){
      const q=[x0+x*B+y*giro*b,yb+y*H,x0+x1*B+y11*giro*b,yb+y11*H]
      if(!detalle)line(...q,.056,w,letra)
      else line(...q,.046,w*1.75,borde)
    }
  }
}

// Mampostería irregular de piedra laja, a hueso sobre el mortero claro.
export function lajas(g,a0,a1,y0,y1,d,c,[lb,lh]=[.52,.36]){
  const h=y1-y0, m=Math.max(2,Math.round(h/lh)), n=Math.max(1,Math.round((a1-a0)/lb)), b=(a1-a0)/n, H=h/m
  const az=k=>((Math.sin(k*12.9898)*43758.5453)%1+1)%1
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const k=i*31+j*17+a0, x=a0+(i+(j%2?.5:0))*b, y=y0+j*H
    const e=q=>(az(k+q)-.5)*.3, X0=Math.max(a0+.01,x+.02), X1=Math.min(a1-.01,x+b-.02)
    if(X1-X0<.08)continue
    const Y=v=>Math.max(y0,Math.min(y1,v))
    g.quad([X0,Y(y+.02+H*e(1)),d],[X1,Y(y+.02+H*e(2)),d],[X1-.05*az(k),Y(y+H-.02+H*e(3)),d],[X0+.05*az(k+5),Y(y+H-.02+H*e(4)),d],tono(c,.82+.34*az(k+7)))
  }
}

const tramas={ladrillo:[2.3,2.34],piedra:[2.3,1.2],baldosa:[1.6,1.6],azulejos:[2,2]}

// Toldo de lona de caída corta, a dos colores si hacen falta.
export function toldo(g,detalle,s0,s1,c,c2,X){
  const a0=Math.min(X(s0),X(s1)), a1=Math.max(X(s0),X(s1)), n=Math.max(2,Math.round((a1-a0)/.6))
  if(!detalle)for(let i=0;i<n;i++){
    const a=a0+(a1-a0)*i/n, b=a0+(a1-a0)*(i+1)/n, q=i%2?c2:c
    g.quad([a,3.35,.05],[a,2.85,1.05],[b,2.85,1.05],[b,3.35,.05],q)
    g.quad([a,2.6,1.05],[b,2.6,1.05],[b,2.85,1.05],[a,2.85,1.05],tono(q,.88))
  }else for(const a of [a0,a1])g.line(a,3.3,a,2.85,.55,.03,hierro)
}

// Tramos del zócalo que dejan libres las puertas.
function libres(p,X,W,h){
  const cortes=(p.vanos||[]).filter(([,,,y0])=>y0<h).map(([,s0,s1,,,o={}])=>{
    const m=(o.rec??p.comun?.rec)!=null?(o.banda??p.comun?.banda??.16):0
    return [Math.min(X(s0),X(s1))-m,Math.max(X(s0),X(s1))+m]
  }).sort((q,r)=>q[0]-r[0])
  const tramos=[]
  let a=0
  for(const [c0,c1] of cortes){
    if(c0-a>.05)tramos.push([a,c0])
    a=Math.max(a,c1)
  }
  if(W-a>.05)tramos.push([a,W])
  return tramos
}

// Fachada medida: todo sale de los datos del predio.
//   zocalo [alto, color, muestra|'laja']    textura [muestra, tinte, sw, sh, y0, y1]
//   panos [[s0,s1,y0,y1,color,muestra]] manchas o paños pintados
//   fajas [[y0,y1,vuelo,color,s0,s1]]  cornisas, listeles, líneas de imposta
//   cuerpos [[s0,s1,y0,y1,vuelo,color]] cuerpos volados y pilastras
//   vanos [[tipo,s0,s1,y0,y1,opciones]] ver `hueco`; `comun` da las compartidas
//   techos [opciones de `techo`]       bajantes [[s,color,y0,y1]]
//   toldo [s0,s1,color,color2]
//   textos [[s,y,texto,color,alto,giro]] pintadas [[s0,s1,y0,y1,colores,n]]
export function medidaTsu(g,detalle){
  const {W,p,panel,box,mosaico,label}=g, X=escala(g)
  const tramo=(s0,s1)=>{
    const a=s0==null?0:X(s0), b=s1==null?W:X(s1)
    return [(a+b)/2,Math.abs(b-a)]
  }
  if(!detalle){
    if(p.textura){
      const [t,c,sw,sh,y0=0,y1=g.H]=p.textura
      mosaico(W/2,(y0+y1)/2,.006,W,y1-y0,c,t,sw,sh)
    }
    const fondos=escalonar((p.panos||[]).map(([s0,s1,y0,y1])=>{ const [a,b]=tramo(s0,s1); return [a-b/2,a+b/2,y0,y1] }),.014,p.textura?.006:0)
    for(const [i,[s0,s1,y0,y1,c,t]] of (p.panos||[]).entries()){
      const [a,b]=tramo(s0,s1)
      if(t)mosaico(a,(y0+y1)/2,fondos[i],b,y1-y0,c,t,...(tramas[t]||[2,2]))
      else panel(a,(y0+y1)/2,fondos[i],b,y1-y0,c)
    }
    if(p.zocalo){
      const [h,c,t]=p.zocalo
      for(const [a0,a1] of libres(p,X,W,h)){
        const a=(a0+a1)/2, b=a1-a0
        if(t&&t!=='laja')mosaico(a,h/2,.03,b,h,c,t,...(tramas[t]||[2,2]))
        else panel(a,h/2,.03,b,h,t?tono(c,1.12):c)
        box(a,h-.02,.03,b,.05,.07,p.zocaloFilo??tono(c,.9))
      }
    }
    for(const [s0,s1,y0,y1,v,c] of p.cuerpos||[]){
      const [a,b]=tramo(s0,s1)
      box(a,(y0+y1)/2,v/2,b,y1-y0,v,c)
    }
    for(const [y0,y1,v,c,s0,s1] of p.fajas||[]){
      const [a,b]=tramo(s0,s1)
      box(a,(y0+y1)/2,v/2,b,y1-y0,v,c)
    }
    // Medianera vista de ladrillo: 'izq' o 'der', desde la cota y0.
    for(const [lado,y0,c] of p.medianeras||[]){
      const q=lado==='izq'?g.plano(0,-(p.fondo??7.5),0,0):g.plano(W,0,W,-(p.fondo??7.5))
      q.mosaico(q.W/2,(y0+g.H)/2,.02,q.W,g.H-y0,c,'cemento',3,3)
      // Losas y pilares de hormigón que enmarcan el ladrillo hueco.
      for(let y=g.H-.12;y>y0;y-=2.75)q.panel(q.W/2,y,.03,q.W,.2,0xa9a29a)
      for(const x of [.12,q.W/2,q.W-.12])q.panel(x,(y0+g.H)/2,.03,.22,g.H-y0,0xa9a29a)
    }
    for(const [s,c,y0,y1] of p.bajantes||[])box(X(s),(y0+y1)/2,.09,.11,y1-y0,.11,c)
  }else{
    if(p.zocalo?.[2]==='laja')for(const [a0,a1] of libres(p,X,W,p.zocalo[0]))lajas(g,a0,a1,.04,p.zocalo[0]-.05,.036,p.zocalo[1])
    for(const [s,y,t,c,h=.2,giro=0] of p.textos||[])label(t,X(s),y,.09,t.length*h*.72,h,c,0,giro)
  }
  for(const [s0,s1,y0,y1,c,n] of p.pintadas||[]){
    const [a,b]=tramo(s0,s1)
    pintada(g,detalle,a-b/2,a+b/2,y0,y1,c,n)
  }
  if(p.toldo)toldo(g,detalle,...p.toldo,X)
  for(const o of p.techos||[])techo(g,detalle,o)
  for(const v of p.vanos||[])hueco(g,detalle,v,X,p.comun)
}

// Mata de jardín: un núcleo oscuro y hojas sueltas alrededor.
export function mata(g,detalle,a,y0,d,rx,h,c=0x55703a){
  const az=k=>((Math.sin(k*78.233)*43758.5453)%1+1)%1
  if(!detalle){
    g.box(a,y0+h*.42,d,rx*1.15,h*.8,rx*1.15,tono(c,.72))
    g.box(a,y0+h*.6,d,rx*.8,h*.7,rx*.8,tono(c,.84))
    return
  }
  for(let i=0;i<46;i++){
    const y=az(i+1), w=Math.sin(Math.PI*(.15+.8*y))*rx, x=a+(az(i+5)*2-1)*w, e=d+w*(.45+.5*az(i+9)), q=.05+.06*az(i+3), Y=y0+h*y
    g.quad([x-q,Y-q*.6,e],[x+q*.4,Y-q,e+.03],[x+q,Y+q*.5,e],[x-q*.2,Y+q,e+.04],tono(c,.75+.6*az(i+13)))
  }
}

// Seto recortado: masa verde con hojarasca menuda y el lomo ondulado.
export function setoTsu(g,detalle,a0,a1,d,alto){
  const {box,quad}=g, base=0x586d3a, e=d+.42
  const az=k=>((Math.sin(k*78.233)*43758.5453)%1+1)%1
  const lomo=a=>alto-.12+.07*Math.sin(a*1.9)+.05*Math.sin(a*4.7+1)
  if(!detalle){
    for(let a=a0,i=0;a<a1-.05;a+=.9,i++){
      const b=Math.min(.9,a1-a), h=lomo(a+b/2)
      box(a+b/2,h/2,d,b+.02,h,.82,tono(base,.94+.1*az(i)))
    }
    return
  }
  let k=0
  for(let a=a0+.08;a<a1-.08;a+=.14)for(let y=.6+.2*az(a);y<alto+.02;y+=.17+.12*az(k)){
    const x=a+.16*(az(++k)-.5), q=.05+.045*az(k+3), Y=Math.min(y,lomo(x)), v=e+.05*az(k+9), c=k%11?tono(base,.74+.46*az(k+1)):0x75683a
    quad([x-q,Y-q*.5,v],[x+q*.3,Y-q,v+.02],[x+q,Y+q*.4,v],[x-q*.2,Y+q,v+.03],c)
  }
}

// Canales de teja de un hastial: los faldones bajan de la cumbrera, en
// am, a los aleros a0 y a1, a lo largo de la profundidad d1..d0.
export function canales(q,a0,a1,am,y0,y1,top,d0,d1,c){
  for(let d=d0-.14;d>d1;d-=.3){
    q.quad([a0,y0+.025,d-.065],[a0,y0+.025,d+.065],[am,top+.025,d+.065],[am,top+.025,d-.065],tono(c,.76))
    q.quad([a1,y1+.025,d+.065],[a1,y1+.025,d-.065],[am,top+.025,d-.065],[am,top+.025,d+.065],tono(c,.76))
  }
}

export { volumen }
