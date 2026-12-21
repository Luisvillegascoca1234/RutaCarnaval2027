import { ventana } from './carpinteria'
import { cal, cipres, garabato, lados, vano, zocalo } from './potosiNorteCasas'
import { colgante } from './potosiCasas'

const azul=0x233f53, gris=0x897a66, hueso=0xe3dece, hierro=0x463c33, teja=0x984839
const rojo=0xb82c27, sombra=0xbab3a2

// Portada a dos aguas repetida en Caro. Desde la esquina se ve
// el canto de cada faldón, los canales y la cara inferior de la teja.
function fronton(g,detalle,x,c){
  const {quad,box,line,round,panel}=g
  const base=2.949,b=1.109,h=.507
  if(!detalle){
    quad([x-b,base,.113],[x+b,base,.113],[x,base+h,.113],[x,base+h,.113],c)
    box(x,base,.189,b*2,.083,.408,hueso)
    for(const s of lados){
      const a=x+s*.942
      round(a,.174,base-.143,.178,.113,hueso,.108,10)
      box(a,.441,.163,.362,.692,.31,c)
      box(a,base-.096,.204,.311,.142,.348,cal)
      line(x+s*b,base,x,base+h,.48,.116,c)
      quad([x,base+h,.001],[x+s*b,base,.001],[x+s*b,base,.48],[x,base+h,.48],c)
    }
    return
  }
  for(const s of lados){
    const a=x+s*.942
    for(let k=0;k<4;k++)panel(a+.045*(k-1.5),1.783,.296,.021,2.033,sombra)
    for(let j=0;j<7;j++){
      const v=(i,f)=>{
        const u=(i+j)/7
        return [x+s*b*u,base+h*(1-u)+.016,.112+f*.355]
      }
      for(let k=0;k<5;k++){
        const p=(i,t)=>{
          const [a,y,d]=v(t,i)
          return [a,y+.074*Math.sin(t*Math.PI),d]
        }
        quad(p(0,k/5),p(1,k/5),p(1,(k+1)/5),p(0,(k+1)/5),k<3?teja:c)
      }
    }
  }
}

function lazo(g,x,y,d,c){
  g.ring(x,y,d,0,0,.063,c)
  for(const s of lados){
    g.quad([x,y,d],[x+s*.161,y+.102,d],[x+s*.207,y-.014,d],[x,y,d],c)
    g.line(x,y,x+s*.103,y-.163,d,.063,c)
  }
}

function regalosCaro(g,detalle){
  const {W,H,panel,box,band,p,label}=g
  const giro=p.ochava, sobreCaro=p.calle==='CARO'
  const x=giro?W/2:W*.743
  if(!detalle){
    g.mosaico(W/2,H/2,.007,W,H,0xede9dd,'estuco',3.622,3.497)
    zocalo(g,.739,0x857864,'piedra',.028)
    band(4.14,.132,.184,giro?cal:azul)
    band(H-.066,.097,.233,gris)
    if(!giro){
      for(const [f,b] of sobreCaro?[[.329,.198],[.767,.456]]:[[.107,.209],[.453,.221]])
        panel(f*W,2.457,.023,b*W,3.316,azul,'cemento')
      for(let i=0;i<W*3;i++)panel(i*.325,4.601,.013,.014,.683,sombra)
    }
  }
  if(giro||sobreCaro){
    fronton(g,detalle,x,giro?rojo:azul)
    vano(g,detalle,x,1.643,2.689,hueso,'porton',cal,.081)
    if(!detalle)panel(x,1.36,.174,1.67,2.431,0xebe3d0,'cemento')
    if(detalle){
      for(const k of [-1,0,1])panel(x+.507*k,2.663,.223,.474,.307,0x52473d,'cristal')
      for(const s of lados){
        const a=x+.412*s
        g.frame(a,1.376,.229,.657,2.019,hueso,.054,.059)
        panel(a,1.332,.237,.044,1.874,sombra)
      }
      if(giro){
        const a=W*.233
        box(x,4.611,.097,W*.819,.826,.135,0xece3cf)
        for(const s of lados)panel(x,4.609+s*.313,.173,W*.798,.068,rojo)
        label('D mark',x,4.651,.196,W*.608,.327,0x668297)
        label('Gift Center',x+.184,4.402,.198,.905,.112,rojo)
        lazo(g,x+W*.326,4.909,.239,rojo)
        box(a,.379,.706,.502,.512,.531,teja)
        box(a,.624,.706,.537,.059,.546,0xba6743)
        panel(a,.375,.988,.361,.342,0xb27351,'ladrillo')
        cipres(g,a,.706,3.889,.37)
      }else{
        panel(x+.951,3.293,.076,.441,.194,0x565047)
        panel(x+.114,1.364,.257,.44,2.234,0x352e24)
        panel(x-.288,1.734,.252,.192,.183,cal)
      }
    }
  }
  if(giro)return
  for(const [f,b] of sobreCaro?[[.112,1.718],[.485,1.63]]:[[.262,1.731],[.776,1.519]]){
    const t=W*f
    ventana(g,detalle,t,1.936,b,2.084,hueso,'cristal',.056,3)
    if(detalle){
      if(f===.112||f===.776){
        for(let i=-2;i<=2;i++)panel(t+.301*i,1.938,.211,.044,2.074,cal)
        for(let i=-1;i<=1;i++)panel(t,1.938+.559*i,.214,b,.043,cal)
      }else g.grille(t,1.937,.217,b,2.07,.266,cal)
      g.frame(t,1.937,.203,b+.068,2.092,cal,.095)
    }
  }
  if(detalle&&sobreCaro){
    colgante(g,W*.722,4.643,1.342,.638,hueso,(f,x,y,d)=>{
      f.ring(x,y,d,.618,.283,.067,azul,20)
      f.label('D mark',x,y,d+.017,.816,.181,azul)
      lazo(f,x+.432,y+.128,d+.026,rojo)
    },.434)
  }else if(detalle){
    garabato(g,W*.856,W*.976,1.478,0x8e9092,.046)
    box(W*.341,2.221,.204,.141,4.362,.162,0x938779)
  }
}

export const frenteRegalosCaro={regalosCaro}
