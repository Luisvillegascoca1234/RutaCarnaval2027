import { cal, lados, vano } from './potosiNorteCasas'
import { colgante, letrasVerticales, cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { calamina } from './rodriguezPiezas'

const oro=0xd69a27, vino=0x7b3832, rojo=0xb5352c, grafito=0x422d2a
const gris=0x9c8e7b, tinta=0x28243a, siena=0xa6583a

// Las rayas de la corona, el escudo y las dos hojas cruzadas se pintan
// en la madera, por debajo de la fecha que queda en la clave del arco.
function escudoPuerta(g,x){
  const {line,quad,panel,label,ring}=g
  const a=(u,v,d=.199)=>[x+u,1.594+v,d]
  quad(a(-.531,.642),a(.531,.642),a(.374,-.151),a(-.367,-.151),0x9a392c)
  quad(a(-.396,-.133),a(.397,-.133),a(0,-.458),a(0,-.458),vino)
  quad(a(-.332,.611,.203),a(.33,.611,.203),a(.17,-.142,.203),a(-.131,-.142,.203),0xd9cda6)
  for(const s of lados){
    line(x+s*.668,2.273,x-s*.571,1.053,.208,.138,tinta)
    line(x+s*.658,2.263,x-s*.561,1.067,.211,.103,0x8e9696)
    ring(x+s*.623,2.226,.215,0,0,.081,0x8e9696)
    line(x+s*.346,2.536,x+s*.191,2.229,.21,.044,tinta)
    line(x+s*.249,2.271,x+s*.101,2.482,.21,.032,tinta)
    ring(x+s*.342,2.534,.216,.021,.022,.022,tinta,8)
  }
  panel(x,2.251,.219,.46,.031,tinta)
  panel(x,2.317,.221,.511,.036,tinta)
  for(let j=0;j<3;j++)g.ring(x+(j-1)*.159,2.109,.209,0,0,.041,grafito,5)
  label('RESTAURANT',x,2.665,.226,1.405,.219,tinta)
}

function arcoGuadalquivir(g,detalle,x){
  const {box,panel}=g
  const y=2.944
  if(!detalle){
    box(x,1.523,.088,1.964,2.848,.161,oro)
    g.arch(x,y,.261,.928,.474,.314,oro,grafito)
    g.arch(x,y,.204,.801,.362,.091,vino,oro,18,.021)
    box(x,y,.165,2.471,.151,.222,vino)
    box(x,3.568,.248,.367,.382,.116,0xdbaa42)
    for(const s of lados)box(x+s*1.098,1.524,.116,.353,2.836,.229,oro)
    return
  }
  for(const s of lados){
    const a=x+s*1.108
    box(a+s*.153,1.46,.24,.037,2.67,.041,vino)
    for(let j=0;j<4;j++)box(a,y-.201+j*.077,.191,.427+j*.034,.064,.253+j*.054,vino)
    for(const [v,h] of [[.476,.526],[1.822,1.796]])g.frame(x+s*.462,v,.194,.741,h,0xb27c29,.046,.063)
    g.line(x+s*.338,y,x+s*.338,y+.372,.233,.027,grafito)
  }
  escudoPuerta(g,x)
  panel(x,3.139,.24,.037,.442,grafito)
  letrasVerticales(g,'GUADALQUIVIR',x-1.105,1.516,.254,2.441,.269,tinta)
  letrasVerticales(g,'RESTAURANT',x+1.105,1.519,.254,2.373,.255,tinta)
  g.label('1892',x,3.542,.322,.263,.094,0x946323)
}

export function guadalquivir(g,detalle){
  const {W,H,box,panel}=g
  calamina(g,detalle,0x89615c,0x714d48,3.411,1.103,.563)
  if(!detalle){
    g.mosaico(W/2,H/2,.015,W,H,0xf6dbbe,'baldosa',2.158,2.158)
    g.band(.286,.442,.058,gris)
    g.band(H-.264,.165,.141,0xa69274)
  }
  arcoGuadalquivir(g,detalle,.816*W)
  puertaVieja(g,detalle,.592*W,.884,2.49,siena,.075)
  vano(g,detalle,.338*W,1.296,2.609,vino,'gastronomia',0xb2a798,.071)
  puertaVieja(g,detalle,.081*W,1.169,2.582,vino,.068)
  if(!detalle)return
  cajaLuz(g,W*.659,1.32,.121)
  for(const f of [.216,.455]){
    const x=W*f
    box(x,1.843,.143,.483,1.436,.273,0xd8b649)
    panel(x,1.843,.289,.463,1.395,cal,'afiches')
    panel(x,2.453,.299,.456,.16,0x54714e)
    g.label('MENU',x,2.453,.306,.336,.094,cal)
  }
  colgante(g,W*.341,4.302,2.221,.61,oro,(f,x,y,d)=>{
    f.panel(x*.491,y,d,x,.608,rojo)
    f.label('Coca-Cola',x*.491,y,d+.016,.911,.172,cal)
    f.label('GUADALQUIVIR',x*1.492,y,d+.016,.974,.137,tinta)
  },.061)
}

export const localGuadalquivir={guadalquivir}
