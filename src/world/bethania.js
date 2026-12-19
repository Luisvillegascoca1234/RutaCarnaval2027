import {ventana,balcon} from './carpinteria'

// Ayacucho, entre Soria Galvarro y 6 de Octubre. La capilla está detrás
// de una reja a plomo de las dos alas. El campanario corona la portada
// y las dos pilastras principales llegan hasta arriba.
const piedra=0xe5cc9f, marfil=0xfff1d7, miel=0xedc986, gris=0xb4a083
const blanco=0xfffaf2,verdin=0x25534e, reja=0x273f3e, cristal=0x3c4c60
const lados=[-1,1]
const {PI,cos,sin}=Math
function roseton(g,x,y,d,r){
  g.ring(x,y,d,.001,.001,r,gris,18)
  g.ring(x,y,d+.009,r*.82,r*.82,r*.204,marfil,16)
  for(let i=0;i<5;i++){
    const t=i*2*PI/5
    g.ring(x+sin(t)*r*.38,y+cos(t)*r*.38,d+.019,r*.16,r*.16,r*.184,blanco,8)
  }
}

// Dos ramas curvas con tangente vertical en el arranque del arco y
// encuentro en punta. Se cierran tanto las jambas como el intradós.
function lanceta(g,detalle,x,desde,alto,d,b,entrada=false,campana=false) {
  const {panel,quad,box,line,ring}=g
  const a=b/2, flecha=b*.711, y=desde+alto-flecha,h=y-desde
  const profundidad=entrada?.245:.172, f=d+profundidad
  const piedraArco=campana?piedra:marfil, fondo=campana?0x46392b:cristal
  if(!detalle){
    panel(x,desde+h*.5,d,b,h,entrada?blanco:fondo)
    for(const k of lados){
      box(x+k*(a+.079),desde+h/2,d+profundidad/2,.159,h,profundidad,piedraArco)
      const punto=(t,r,z)=>[x+k*(a+r)*(1-t*t),y+(flecha+r)*(1.312*t-.312*t*t),z]
      for(let i=0;i<8;i++){
        const s=i/8,t=(i+1)/8
        quad(punto(s,0,d),punto(t,0,d),[x,y,d],[x,y,d],fondo)
        quad(punto(s,0,d),punto(t,0,d),punto(t,0,f),punto(s,0,f),piedra)
        quad(punto(s,0,f),punto(t,0,f),punto(t,.158,f),punto(s,.158,f),piedraArco)
      }
    }
    box(x,desde-.089,f-.094,b+.446,.157,profundidad+.118,entrada?gris:verdin)
    if(campana){
      box(x,desde+.615,d+.049,b-.087,.114,.11,marfil)
      for(const k of [-1,0,1])g.round(x+k*b*.286,desde,desde+.576,d+.043,.076,piedra,.041,7)
    }
    return
  }
  if(campana)return
  panel(x,desde+h/2,d+.039,.071,h,entrada?gris:blanco)
  for(const k of lados){
    panel(x+k*(a-.059),desde+h/2,d+.039,.077,h,blanco)
    box(x+k*(a+.086),y+.019,f-.051,.232,.119,profundidad+.052,marfil)
    if(!entrada) {
      for(let j=1;j<=4;j++)panel(x,desde+h*j/4,d+.03,b,j===4?.08:.034,blanco)
      line(x+k*a,y,x,y+flecha*.72,d+.063,.045,blanco)
    }else{
      const cx=x+k*b*.26
      g.frame(cx,desde+h*.611,d+.063,b*.264,h*.518,reja,.031,.027)
      g.grille(cx,desde+h*.611,d+.064,b*.24,h*.51,.248,reja)
      ring(cx,desde+h*.347,d+.065,.091,.112,.029,reja)
      line(x+k*a,y,x,y+flecha*.791,d+.05,.062,blanco)
      ring(x+k*b*.087,y+flecha*.46,d+.066,.153,.199,.023,blanco)
    }
  }
  if(entrada)ring(x,y+flecha*.471,d+.05,.494,.49,.035,marfil,18)
}

export function colegioBethania(g,detalle){
  const {W,H,p,band,panel,box,arch,round,ring}=g
  const n=p.ejes||3,b=W/n
  const a=p.este?W-.282:.282
  if(!detalle){
    band(.309,.404,.22,0x334a48)
    band(4.959,.241,.245,verdin)
    band(H-1.097,.317,.206,miel)
    band(H-.861,.176,.297,marfil)
    band(H-.56,.289,.393,verdin)
    band(H-.299,.205,.489,0x3b6f62)
    band(H-.105,.142,.524,verdin)
    round(a,.518,H-.314,.081,.329,miel,.329,12)
    for(const y of [4.961,H-.559,H-.227])round(a,y-.093,y+.107,.062,.41,verdin,.41,12)
    for(let i=1;i<n;i++)box(i*b,7.113,.109,.308,4.264,.211,piedra)
  }else{
    for(let y=.98;y<4.261;y+=.506)panel(W/2,y,.023,W,.029,gris)
    for(let j=1;j<n;j++)roseton(g,j*b,9.193,.238,.259)
    if(!p.este)g.label('COLEGIO  BETHANIA',W*.51,4.554,.256,W*.83,.381,marfil)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    const acceso=p.este&&i===0
    const lo=acceso?.277:1.133,h=3.475-lo
    const ancho=acceso?2.13:1.533
    if(!detalle){
      panel(x,lo+h*.5,.077,ancho,h,acceso?0x649089:0xf5efda,acceso?'porton':'visillo')
      arch(x,3.469,.283,ancho/2,.324,.177,blanco,acceso?verdin:cristal,14,.193)
      for(const s of lados)box(x+s*(ancho/2+.091),lo+h*.5,.137,.182,h,.291,blanco)
      box(x,lo-.057,.153,ancho+.478,.154,.311,verdin)
      box(x,lo-.27,.072,ancho+.287,.348,.138,verdin)
      g.frame(x,6.997,.188,1.791,2.787,marfil,.208,.199)
    }else{
      for(let j=-5;j<=5;j++)panel(x+j*ancho/11,lo+h/2,.194,.027,h+(5-Math.abs(j))*.062,reja)
      for(const y of [lo+.287,3.194])panel(x,y,.205,ancho,.042,reja)
      for(const k of lados)ring(x+k*.176,2.248,.229,.18,.239,.031,reja)
      ring(x,2.243,.219,.384,.379,.039,reja,16)
      for(let j=-1;j<=1;j++)g.line(x+j*.43,3.941,x+j*.306,3.794,.256,.041,gris)
    }
    ventana(g,detalle,x,6.987,1.555,2.611,calVentana,'visillo',.031,3)
    balcon(g,detalle,x,5.502,2.174,verdin,true,.574)
  }
}

const calVentana=0xeee5d5
function cerca(g,detalle){
  const {W,p,box,round,ring,line,railing}=g
  const a=W*.5,d=p.retiro+.097
  const postes=[.296,W*.197,a-1.301,a+1.301,W*.803,W-.296]
  for(const [i,x] of postes.entries()){
    const h=i===2||i===3?3.44:3.149
    if(!detalle){
      box(x,h/2,d,.38,h,.405,piedra)
      box(x,h,d,.54,.161,.558,marfil)
      round(x,h+.078,h+.491,d,.392,marfil,.039,4)
    }else{
      for(let k=.52;k<h;k+=.594)box(x,k,d,.398,.029,.416,gris)
    }
    if(!i)continue
    const izq=postes[i-1],puerta=i===3, b=x-izq-.317
    if(!detalle){
      if(!puerta)box((x+izq)/2,.289,d,b,.41,.318,verdin)
      box((x+izq)/2,2.643,d,b,.065,.088,reja)
    }else{
      const y=puerta?.162:.493
      railing((x+izq)/2,y,d,b,2.63-y,reja)
      const n=Math.round(b/.296)
      for(let j=0;j<=n;j++){
        const u=izq+.159+b*j/n
        const alto=2.732+(puerta?.228:.13)*(1-cos(2*PI*j/n))
        box(u,(2.621+alto)/2,d,.034,alto-2.621,.043,reja)
        round(u,alto,alto+.15,d,.052,reja,.003,5)
        if(j<n)ring(u+.138,2.447,d+.027,.122,.143,.019,reja)
      }
    }
  }
  if(detalle)for(const k of lados){
    line(a+k*1.097,2.635,a,3.451,d+.053,.037,reja)
    ring(a+k*.493,2.894,d+.038,.253,.232,.031,reja)
    ring(a+k*.328,1.376,d+.038,.137,.194,.033,reja)
    box(a+k*.033,1.791,d,.047,3.216,.081,reja)
  }
}

export function capillaBethania(g,detalle){
  const {W,H,band,panel,box,ring,p}=g
  const x=W/2
  // La altura de la medianera da la cubierta de la nave. Sólo el cuerpo
  // central se prolonga hacia arriba entre los contrafuertes.
  if(!detalle){
    box(x,13.489,-1.195,4.396,6.665,3.282,piedra)
    for(const k of lados){
      const a=x+k*1.848
      box(a,8.694,.456,.721,17.126,.552,piedra)
      box(a,17.228,.387,.82,.136,.819,verdin)
      box(a,9.893,.469,.893,.176,.743,marfil)
      box(a,9.701,.443,.776,.153,.698,gris)
      box(x+k*(x-.241),H/2,.176,.419,H,.367,miel)
      // Retornos en el patio.
      box(x+k*(x-.089),5.219,p.retiro/2,.167,10.433,p.retiro,miel)
      for(const y of [.346,4.959,9.84])box(x+k*(x-.124),y,p.retiro/2,.226,.245,p.retiro,verdin)
    }
    band(5.673,.133,.294,verdin)
    band(H-.168,.212,.311,marfil)
    box(x,7.911,.203,2.932,4.592,.501,piedra)
    for(let i=-2;i<=2;i++){
      const h=i%2?.196:.558
      box(x+i*.559,16.756+h/2,.26,.561,h,.371,piedra)
      box(x+i*.559,16.753+h,.263,.575,.087,.427,verdin)
    }
    box(x,17.883,.088,.084,1.278,.111,reja)
    box(x,18.087,.073,.833,.082,.092,reja)
    for(const h of [10.982,15.17]) {
      ring(x,h,.46,.001,.001,.431,gris,18)
      ring(x,h,.477,.323,.32,.161,marfil,18)
      ring(x,h,.499,.001,.001,.22,piedra,16)
    }
  }else{
    for(let y=1.139;y<16.779;y+=.486){
      if(y<H)panel(x,y,.021,W,.021,gris)
      if(y>H||y>5.682)panel(x,y,.459,2.911,.029,gris)
      for(const s of lados)panel(x+1.848*s,y,.743,.732,.023,gris)
    }
  }
  lanceta(g,detalle,x,.324,4.274,.039,2.038,true)
  for(const s of lados){
    for(const y of [1.148,5.522])lanceta(g,detalle,x+s*W*.351,y,3.427,.039,1.091)
    lanceta(g,detalle,x+s*.711,6.093,3.871,.477,1.033)
    lanceta(g,detalle,x+s*.72,11.923,2.172,.46,.885,false,true)
    if(detalle){
      roseton(g,x+s*W*.351,4.985,.19,.252)
      roseton(g,x+s*W*.351,9.317,.19,.231)
    }
  }
  cerca(g,detalle)
}
