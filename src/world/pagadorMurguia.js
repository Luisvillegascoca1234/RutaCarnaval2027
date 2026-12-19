import { ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'

const verde=0x60a59e,chapa=0x625f65,gris=0x888376,bronce=0x785549
const rojo=0xb5322c,oro=0xeebb4e,azul=0x254887

function verdeSucrePagador(g,detalle){
  const {W,H,box,panel,band,p}=g
  const esquina=p.ochava,lateral=p.calle==='SUCRE'
  const ancho=esquina?1.38:1.844
  if(!detalle){
    zocalo(g,1.144,0xbda994,'baldosa')
    band(H-.085,.124,.174,0x477d6b)
    band(2.105,1.878,.047,verde)
    band(5.598,1.496,.052,0x86b9af)
    band(4.823,.076,.138,0x56796c)
    band(3.061,.084,.19,cal)
    for(const f of [.006,.992])box(W*f,4.14,.109,.078,7.24,.072,verde)
  }
  for(const [i,f] of (esquina?[.5]:[.164,.482,.801]).entries()){
    const x=W*f,puerta=esquina||i===(lateral?0:2)
    const y=puerta?1.539:2.068,h=puerta?2.739:1.715
    ventana(g,detalle,x,5.632,ancho,1.409,0x467d74,i===2?'espejo':'visillo',.073,3)
    if(!detalle){
      panel(x,y,.071,ancho+.127,h+.135,hierro)
      panel(x,y,.083,ancho,h,chapa,'cemento')
      box(x,y+.183,.135,ancho+.211,.059,.074,0x34373c)
    }else{
      for(let j=-1;j<=1;j++)panel(x+j*ancho*.243,y,.119,.029,h,0x484954)
      if(puerta){
        panel(x-ancho*.291,2.529,.123,.276,.291,cal)
        g.ring(x-ancho*.29,2.535,.13,.108,.106,.012,rojo)
        box(x,1.151,.152,.194,.043,.097,0x242227)
      }
    }
  }
  if(detalle&&!esquina){
    if(lateral){
      panel(W*.338,3.449,.098,W*.163,.483,cal)
      g.ring(W*.28,3.436,.129,.142,.142,.026,rojo)
      g.line(W*.28-.103,3.342,W*.28+.103,3.539,.133,.039,rojo)
      g.label('NO ESTACIONAR',W*.354,3.453,.127,W*.114,.139,gris)
    }else garabato(g,W*.588,W*.693,1.381,0x537f77,.074)
  }
}

function homeCenter(g,detalle){
  const {W,H,box,panel,label,band}=g
  const turquesa=0x699d89,rosa=0xeecac5
  if(!detalle){
    zocalo(g,3.416,0xaba596,'piedra')
    band(.582,.851,.04,0xaaa299)
    box(W*.5,(H+3.371)/2,.215,W,H-3.371,.445,turquesa)
    band(3.501,.114,.613,0x518371)
    band(H-.092,.137,.531,0x508777)
    for(const f of [.132,.374,.624,.866])box(W*f,(H+3.442)/2,.456,.113,H-3.421,.134,0x467c6d)
    for(let i=0;i<14;i++)for(const j of [0,1,3,4]){
      const x=W*(i+.5)/14,y=4.197+j*.958
      panel(x,y,.456,W/14-.127,.761,rosa)
    }
  }else{
    // Paños de estuco en rosa y verde. La recortadura de cada tablilla
    // alterna barras estrechas y un campo central de esquinas biseladas.
    for(let i=0;i<14;i++)for(const j of [0,1,3,4]){
      const x=W*(i+.5)/14,y=4.197+j*.958
      for(const s of lados){
        panel(x+s*.222,y,.466,.058,.771,turquesa)
        for(const t of lados)panel(x+s*.176,y+t*.328,.469,.084,.108,turquesa)
      }
    }
    banderola(g,W*.539,4.43,'HOME CENTER','blanco',false,1.646,.517)
    label('MUEBLERÍA',W*.529,3.192,.131,1.611,.163,0x796757)
  }
  for(const [f,b] of [[.076,1.477],[.298,1.853],[.496,.651],[.567,.631],[.778,1.891]]){
    ventana(g,detalle,W*f,6.096,b,1.044,nogal,'visillo',.481,b<1?1:4)
  }
  for(const [i,f] of [.072,.271,.535,.788].entries()){
    const puerta=i===0||i===2,b=i===0?1.331:W*.158,h=puerta?2.988:2.103,y=puerta?1.641:2.071
    if(!detalle){
      panel(W*f,y,.076,b+.113,h+.124,hierro)
      panel(W*f,y,.089,b,h,i?0xf3eee3:0x936e55,i?'cortinaMetal':'malla')
      box(W*f,y-h/2-.045,.104,b+.148,.086,.241,gris)
    }else{
      g.frame(W*f,y,.149,b,h,gris,.064)
      if(i===1)panel(W*f+.604,2.481,.159,.282,.222,azul)
    }
  }
}

function dintelRosa(g,detalle){
  const {W,H,band,box,panel}=g
  if(!detalle){
    zocalo(g,.597,0x948575)
    band(H-.631,.865,.034,0xce8a89)
    band(H-.237,.166,.167,0xd8c9b5)
    band(H-.111,.14,.306,0x8f6249)
    for(const f of [.327,.818])box(W*f,H/2,.128,.091,H,.092,0x815449)
  }
  for(const [j,f] of [.208,.444,.67].entries()){
    const x=W*f
    if(!detalle)g.arch(x,3.117,.115,.72,.16,.104,cal,0xe5d8c9,12,.039)
    if(j===2){
      vano(g,detalle,x,W*.173,2.812,0xaaa299,'cristal')
      if(detalle){
        panel(x,2.824,.186,W*.17,.286,cal,'cortinaMetal')
        panel(x-.297,1.519,.195,.057,2.507,cal)
      }
    }else{
      ventana(g,detalle,x,1.969,1.249,1.998,0x84614e,'visillo',.074)
      if(detalle){
        for(let i=-3;i<=3;i++)panel(x+i*.168,1.976,.201,.032,2.051,hierro)
        for(let i=-3;i<=3;i++)panel(x,1.976+i*.269,.203,1.279,.029,hierro)
      }
    }
  }
  if(detalle)for(let j=0;j<45;j++)box(W*(j+.5)/45,H-.198,.165,.075,.124,.211,0xe3d8ba)
}

function tapialMural(g,detalle){
  const {W,H,panel,box,quad}=g
  if(!detalle){
    zocalo(g,.769,0xb4a489)
    for(let j=0;j<14;j++){
      const x=W*j/14,b=W/14
      const h=.114+.162*Math.sin(2.75*j)**2
      box(x+b/2,H+h/2,-.052,b,h,.16,0xcaad96)
      quad([x,H,.051],[x+b,H,.051],[x+b,H+h,.051],[x,H+h*(j%3?.61:.96),.051],cal)
    }
    panel(W*.23,H*.613,.072,.259,.291,gris)
  }
}

// El sol a mano alzada y las dos dianas se pintan sobre la medianería
// azul. El arco de piedra no sigue la altura de la tapia contigua.
function portonMural(g,detalle){
  const {W,H,box,panel,ring,quad}=g
  const x=W*.164,w=W*.246
  if(!detalle){
    zocalo(g,.748,0xad9b82)
    panel(x,1.648,.064,w,3.092,0x8c7664,'madera')
    g.arch(x,3.192,.157,w*.5,.429,.232,cal,0x674d3e,17,.089)
    for(const s of lados)box(x+s*(w/2+.136),1.639,.066,.263,3.111,.159,cal)
    panel(W*.659,2.034,.034,W*.682,2.396,0x91aac9,'cemento')
    panel(W*.647,3.022,.042,W*.701,.512,0x4c76ab)
    panel(W*.418,2.964,.048,1.089,.441,0xb37b72)
    panel(W*.393,1.718,.056,1.206,1.712,0xc6b4a2,'cemento')
    box(W*.678,H-.103,.171,W*.653,.147,.346,0xa07651)
    box(W*.673,H-.312,.086,W*.647,.163,.193,0xeadac3)
  }else{
    for(let j=-5;j<=5;j++)panel(x+j*w/12,1.658,.091,.016,3.004,0x694e41)
    g.frame(x+.212,1.639,.112,.229,.231,0xab8d70,.033)
    panel(x+.212,1.639,.116,.21,.21,0x3a2a22)
    garabato(g,W*.067,W*.221,.971,0xb9a592,.159)
    for(let j=0;j<29;j++)box(W*(.354+j*.022),H-.297,.199,.088,.127,.141,0xf3e2cb)
    const sol=(x,y,r,n)=>{
      for(let j=0;j<n;j++){
        const pt=(i,d)=>[x+r*d*Math.cos(i*Math.PI/n),y+r*d*Math.sin(i*Math.PI/n),.074]
        quad(pt(2*j,.81),pt(2*j+1,1.282),pt(2*j+2,.824),[x,y,.074],0xf2cf77)
      }
      ring(x,y,.078,0,0,r*.856,0xf4dea1,16)
    }
    for(let j=0;j<5;j++)ring(W*.573,1.793,.067+j*.004,0,0,.381-j*.063,[verde,cal,hierro,rojo,0xf5daa6][j],16)
    const a=W*.764
    sol(a,1.861,.34,16)
    for(const s of lados)ring(a+s*.103,1.929,.092,0,0,.034,hierro,8)
    g.line(a-.086,1.784,a+.076,1.768,.098,.042,rojo)
    g.line(a,1.53,a-.024,1.152,.083,.044,hierro)
    for(const s of lados){
      g.line(a,1.391,a+s*.15,1.57,.089,.032,hierro)
      g.line(a,1.167,a+s*.142,.93,.089,.033,hierro)
    }
    sol(W*.946,2.181,.284,13)
    ring(W*.946,2.181,.094,.176,.169,.078,rojo)
    ring(W*.946,2.181,.096,0,0,.109,cal)
    for(let j=0;j<12;j++)g.line(W*(.451+j*.045),.866+.082*Math.sin(j*.55),W*(.496+j*.045),.866+.082*Math.sin((j+1)*.55),.079,.039,0xdb8355)
  }
}

function frisoBandera(g,detalle){
  const {W,H,band,box,panel}=g
  const carmin=0x713831,c=0xdbc9bb
  if(!detalle){
    zocalo(g,.566,0xae9888,'piedra')
    box(W*.526,4.711,.209,W*.426,7.266,.439,c)
    box(W*.526,2.274,.212,W*.426,2.151,.45,c)
    box(W*.526,3.758,.224,W*.426,1.737,.46,c)
    box(W*.526,1.068,.223,W*.426,.069,.453,gris)
    panel(W*.526,4.01,.472,W*.426,1.731,c,'cemento')
    band(H-.069,.138,.27,0xaa9079)
    band(4.931,.079,.163,0x938578)
  }else{
    box(W*.559,5.287,.58,.057,3.139,.06,nogal)
    g.flag(W*.559,6.287,.628,1.813,1.033,[rojo,oro,0x2a894b])
    garabato(g,W*.718,W*.824,1.13,0x514339,.136)
    garabato(g,W*.823,W*.918,1.23,rojo,.141)
  }
  for(const [f,b,d] of [[.157,.063,.054],[.368,.051,.464],[.529,.146,.466],[.694,.05,.467],[.874,.148,.059]])
    ventana(g,detalle,W*f,5.953,W*b,1.928,bronce,'visillo',d,b>.1?5:2)
  for(const [f,b,d] of [[.079,.05,.044],[.224,.05,.044],[.521,.177,.459],[.771,.054,.044],[.875,.041,.044]]){
    ventana(g,detalle,W*f,1.803,W*b,1.946,carmin,'cristal',d)
    if(detalle){
      for(let x=-W*b/2;x<W*b/2;x+=.136)panel(W*f+x,1.829,d+.174,.032,1.946,carmin)
      for(const s of lados)panel(W*f,1.824+s*.694,d+.185,W*b,.036,carmin)
    }
  }
  for(const [f,d] of [[.371,.461],[.683,.461],[.959,.046]])vano(g,detalle,W*f,.989,2.748,carmin,'madera',0x955147,d)
}

export const casasMurguiaPagador={
  verdeSucrePagador,homeCenter,dintelRosa,tapialMural,portonMural,frisoBandera,
}
