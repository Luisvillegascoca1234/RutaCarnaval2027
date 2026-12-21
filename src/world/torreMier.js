import { ventana } from './carpinteria'
import { cal, hierro, lados, vano } from './potosiNorteCasas'
import { pantalon } from './ropaMier'

const ladrillo=0xc15231,crema=0xe5d3b7,guinda=0x7f3926,vidrio=0x6c7470
const azul=0x2a5790,marino=0x193761,rojo=0xb12b28

function mirador(g,detalle){
  const {W,H,quad,box}=g
  const centro=W*.491
  const puntos=[[W*.263,.341],[centro,.896],[W*.725,.343]]
  const frente=(i,y)=>[puntos[i][0],y,puntos[i][1]]
  for(const j of [0,1]){
    const f=g.plano(...puntos[j],...puntos[j+1]), b=f.W
    for(let i=0;i<4;i++){
      const z=3.52+3.167*i, a=z+.943
      if(!detalle){
        quad(frente(j,z),frente(j+1,z),frente(j+1,a),frente(j,a),vidrio)
        f.panel(b*.5,a+1.043,.017,b,2.086,0xbcb4aa,i===0?'cristal':'visillo')
        for(const y of [z,a])f.box(b/2,y,.043,b+.023,.119,.132,ladrillo)
        quad(frente(j,z),frente(j+1,z),[puntos[j+1][0],z,0],[puntos[j][0],z,0],crema)
      }else{
        for(let k=1;k<6;k++)f.panel(b*k/6,z+.473,.021,.022,.876,0x434743)
        for(let k=1;k<4;k++)f.panel(b/2,z+.241*k,.022,b,.023,0x434743)
        for(const x of [.034,b/2,b-.034])f.box(x,a+1.038,.071,.053,2.111,.071,0x393636)
        f.panel(b/2,a+1.513,.092,b,.041,0x433933)
        f.panel(b/2,z-.081,.073,b,.047,crema)
        for(const s of lados)f.panel(b/2,a+1.039+s*1.026,.129,b,.078,guinda)
      }
    }
    if(!detalle){
      const z=H-.382
      f.box(b/2,z,.028,b+.148,.29,.462,crema)
      f.box(b/2,z-.192,.047,b+.174,.129,.496,ladrillo)
      quad(frente(j,z),frente(j+1,z),[puntos[j+1][0],z,-.19],[puntos[j][0],z,-.19],crema)
    }
  }
  if(detalle)return
  for(const i of [0,2]){
    const [x,d]=puntos[i]
    box(x,(H+3.247)/2,d/2,.136,H-3.587,d+.118,crema)
  }
}

function torreMier(g,detalle){
  const {W,H,box,panel,label}=g
  mirador(g,detalle)
  if(!detalle){
    g.band(H-.098,.212,.372,crema)
    for(const f of [.058,.949])box(f*W,(H+3.337)/2,.098,.111,H-3.332,.183,crema)
    box(W*.627,3.148,.143,W*.728,1.133,.276,0xc7d1be)
    box(W*.141,2.643,.164,W*.246,.49,.302,marino)
  }
  vano(g,detalle,W*.147,W*.198,2.216,cal,'malla',0x655749,.066)
  vano(g,detalle,W*.614,W*.66,2.383,guinda,'ropa',0xe3d3bf,.066)
  if(!detalle)return
  label('BAÑO',W*.141,2.714,.336,W*.192,.197,0xffdb46)
  label('PÚBLICO',W*.141,2.528,.338,W*.209,.105,cal)
  const a=W*.619
  for(let j=0;j<8;j++){
    const x=a+(j-3.5)*.47,c=[marino,azul,hierro,0x716353][j%4]
    g.line(x-.053,3.103,x-.101,2.794,.302,.061,c)
    g.line(x+.032,3.118,x+.103,2.818,.302,.062,c)
    panel(x,3.307,.302,.163,.325,c)
    g.ring(x,3.543,.302,0,0,.078,guinda,8)
    pantalon(g,x,.187,.472+.071*(j%2),j,j%3===1)
    panel(x,1.996,.214,.402,.686,cal,'ropa')
  }
  box(a,.151,.426,3.946,.09,.592,hierro)
}

function frialCampero(g,detalle){
  const {W,H,panel,label,box}=g
  const x=W*.718
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,0xede4d9,'baldosa',2.055,2.109)
    panel(W/2,.617,.03,W,.078,azul)
    box(W/2,3.338,.269,W,1.643,.509,0x1e628a)
    box(W*.446,H+.547,-.432,.469,1.49,.446,0x484747)
    box(W*.446,H+1.293,-.432,.615,.087,.591,hierro)
  }
  vano(g,detalle,x,W*.32,2.253,rojo,'gastronomia',0xd8c196,.065)
  vano(g,detalle,W*.108,.69,2.417,cal,'porton',azul,.043)
  ventana(g,detalle,W*.338,1.615,.938,1.386,cal,'oficina',.061,3)
  if(!detalle)return
  g.frame(x,1.282,.244,W*.341,2.251,rojo,.173,.232)
  for(let j=-2;j<=2;j++)panel(W*.337+j*.152,1.616,.163,.032,1.417,cal)
  panel(W*.163,3.344,.531,W*.313,1.594,0xefe8ce,'gastronomia')
  label('Rosticería / Frial',W*.533,3.604,.541,W*.409,.373,cal)
  label('CAMPERO',W*.532,3.092,.546,W*.329,.359,cal)
  g.ring(W*.846,3.448,.546,.532,.364,.064,0xf1d073)
  label('imba',W*.844,3.462,.568,.923,.406,cal)
}

export const prendasMier={torreMier,frialCampero}
