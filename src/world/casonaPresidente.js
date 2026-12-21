import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { garabato, lados } from './potosiNorteCasas'
import { cubiertaOchava } from './cubiertaOchava'

const arenisca=0xb7a48c, marfil=0xe1d7c2, hierro=0x504542, madera=0x743a31
const menta=0x9eae97

function portada(g,detalle,x,base,b,h){
  const {panel,box}=g
  const y=base+h/2
  if(!detalle){
    panel(x,y,.045,b+.176,h+.203,0x472e28)
    panel(x,y,.058,b,h,madera)
    panel(x,base+h-.27,.079,b-.117,.381,0x8b8969,'cristal')
    box(x,base+h+.107,.071,b+.39,.206,.178,arenisca)
    for(const s of lados)box(x+s*(b+.17)/2,y,.069,.192,h+.05,.176,arenisca)
    box(x,base-.036,.118,b+.421,.162,.327,0xac957c)
    return
  }
  for(const s of lados){
    const a=x+b*.25*s
    for(let k=0;k<3;k++)
      g.frame(a,base+.061+(k+.5)*(h-.62)/3,.084,b*.5-.149,(h-.62)/3-.126,0x936051,.046,.029)
    box(x+s*.068,y,.107,.079,.094,.041,0xc69857)
  }
  box(x,y,.085,.068,h,.052,madera)
  panel(x,base+h-.243,.11,.216,.116,0x374443)
  if(g.p.numero)g.label(g.p.numero,x,base+h-.243,.122,.164,.074,marfil)
}

function ventanaAlta(g,detalle,x,y){
  const b=1.361,h=2.436
  ventana(g,detalle,x,y,b,h,madera,'cortina',.054,3)
  if(!detalle){
    for(const s of lados){
      g.box(x+s*(b+.183)/2,y,.059,.183,h+.206,.163,arenisca)
      g.box(x,y+s*(h+.177)/2,.053,b+.363,.217,.178,arenisca)
    }
    return
  }
  rejas(g,x,y,.198,b,h,hierro)
  for(let k=0;k<3;k++)for(let j=0;j<5;j++)
    g.line(x-.411+.18*j,y-.591+k*.591,x-.397+.18*j,y-.514+k*.591,.215,.04,0x976d45)
}

// Zócalo continuo a la vuelta de Caro. Las ventanas mantienen el
// dintel sobre la cuesta. Las dos puertas del lateral se abren a
// descansos diferentes.
function casonaPresidente(g,detalle){
  const {W,H,p,band,box,panel,r}=g
  const lateral=p.escalera
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',4.26,3.37)
    const base=1.163
    g.mosaico(W/2,base/2,.021,W,base,arenisca,'piedra',3.321,1.775)
    band(base,.123,.143,0xa69c8b)
    for(const h of [5.713,5.806,H-.531,H-.431,H-.238,H-.083])
      band(h,h===H-.083?.153:.082,h>6?.226:.117,h<6?menta:marfil)
    for(const f of lateral?[.043,.953]:[.031,.332,.584,.917]){
      box(f*W,3.461,.04,.19,4.546,.093,0xcabfa9)
      box(f*W,6.898,.058,.21,2.209,.144,0xc0b496)
    }
  }else{
    for(let j=0;j<W*2.3;j++){
      const x=.16+r()*(W-.324),h=1.244+4.334*r(),a=(r()-.5)*.37
      g.quad([x-.143,h,.024],[x,h+.075,.024],[x+.172,h+a,.024],[x-.034,h+a-.233,.024],
        j%3===1?0xb9af93:0xd3c9aa)
    }
    for(const f of [.298,.874]){
      let t=f*W
      for(let k=0;k<11;k++){
        const u=t+(r()-.5)*.364
        g.line(t,5.617-.342*k,u,5.275-.342*k,.047,.018,0x958373)
        t=u
      }
    }
    if(lateral)garabato(g,W*.543,W*.781,.976,0x524c44,.062)
  }
  if(lateral){
    ventanaAlta(g,detalle,W*.831,3.603)
    portada(g,detalle,W*.592,.431,1.396,2.764)
    portada(g,detalle,W*.209,.988,1.694,3.072)
  }else{
    for(const f of [.163,.531,.944])ventanaAlta(g,detalle,W*f,3.603)
    portada(g,detalle,W*.747,.197,1.483,2.978)
    if(!detalle){
      panel(W*.346,6.892,.023,.566,.512,0xa28f73)
      panel(W*.346,6.893,.028,.421,.388,0x918b75)
    }
  }
}

function esquinaEscalinata(g,detalle){
  const {W,H,band,panel,box,p}=g
  const centro=p.ochava,grada=p.escalera
  cubiertaOchava(g,detalle,centro||grada,!grada||centro,0x8c795f,0xb5ae99,
    {chapa:true,pendiente:.376,d:.323,alto:.726,avance:3.475,fascia:marfil})
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',4.41,3.328)
    band(.864,.062,.048,0xb86239)
    panel(W/2,.417,.019,W,.836,0xc1ae91)
    for(let x=.281;x<W;x+=.605)panel(x,.489,.032,.027,.728,0x965035)
  }
  if(centro){
    const x=W/2,b=W*.519
    portada(g,detalle,x,.169,b,2.749)
    if(!detalle)return
    g.grille(x,1.569,.235,b+.114,2.818,.334,hierro)
    for(let j=0;j<=7;j++)box(x+(b+.101)*(j/7-.5),1.569,.246,.024,2.948,.041,hierro)
    for(const h of [.167,2.998])box(x,h,.217,b+.198,.051,.079,hierro)
    g.lamp(x,3.38,.16)
    return
  }
  ventana(g,detalle,W*(grada?.647:.25),2.453,1.398,1.282,madera,'cortina',.049,3)
  if(detalle){
    if(!grada){
      panel(W-.733,2.876,.049,.692,.202,0xe4c445)
      g.line(W-1.055,2.874,W-.462,2.874,.067,.042,0x473a2c)
      for(const k of lados)for(const i of lados)
        g.line(W-.758+k*.284,2.874,W-.758+k*.173,2.874+i*.054,.068,.041,0x473a2c)
      garabato(g,W*.437,W*.814,1.342,0x514a38,.047)
    }
    rejas(g,W*(grada?.647:.25),2.453,.181,1.398,1.282,hierro)
  }
}

export const casonasPresidente={casonaPresidente,esquinaEscalinata}
