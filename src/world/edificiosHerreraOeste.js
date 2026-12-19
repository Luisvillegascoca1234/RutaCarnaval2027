import {rotonda} from './esquinaCircular'
import {ventana} from './carpinteria'
import {plantaBaja} from './localesCentro'
import {rejas,seto} from './edificiosPagador'
const cal=0xf5f1e6,cobre=0x995738,oro=0xd3a369,laton=0xb29358,azul=0x29569c,
      negro=0x343233,ect=0xf2dfbc
const lados=[-1,1]

// El acristalamiento superior envuelve el cruce. Los montantes de cada
// paño giran con la curva y el forjado inferior tiene un radio más corto.
function vidrioHerrera(g,detalle,piso,ancho,pasillo=false) {
  const {W,box,panel}=g
  const y=5.231+3.119*piso, alto=piso?3.117:1.988, d=piso?.659:.077
  if(!detalle){
    panel(W/2,y,d,W,alto,piso%2?0x8d9196:0xb5b2a9,'espejo')
    box(W/2,y-alto*.447,d+.042,W,.126,.094,negro)
    if(piso)panel(W/2,y+.909,d+.023,W,.526,0x373643)
    else box(W/2,4.169,d+.047,W,.137,.128,oro)
  }else{
    const n=pasillo?1:Math.max(1,Math.round(ancho/1.125))
    for(let j=0;j<n;j++)box(W*j/n,y,d+.037,.048,alto,.074,negro)
    for(const y0 of [-.315,.259])panel(W/2,y+alto*y0,d+.036,W,.053,negro)
  }
}
function galeriaHerrera(g,detalle,cerrado,puerta){
  const {W,box,panel,band}=g
  if(!detalle){
    const h=cerrado?.974:0
    if(h)panel(W/2,h/2+.104,.033,W,h,0xe1c5a6,'azulejos')
    panel(W/2,1.649+h/2,.044,W,3.057-h,puerta?0x9d9693:0xf1edd6,'visillo')
    band(3.338,.573,.263,cobre)
    band(3.926,.644,.245,ect)
    band(3.632,.049,.273,oro)
  }else {
    for(let j=0;j<W/.168;j++)panel(j*.168,1.661+(cerrado?.484:0),.116,.032,cerrado?2.044:2.988,laton)
    for(const y of [1.122,2.511])box(W/2,y,.136,W,.047,.049,laton)
  }
}

function curvaHerrera(g,detalle){
  const {W,p,H,box}=g
  if(p.ochava){
    const {pasos,paño,losa}=rotonda(g)
    if(!detalle){
      losa(6.631,.193,.728,0xa58a69)
      losa(H-.562,.413,.897,cobre)
      losa(H-.169,.171,.938,oro)
    }
    for(let i=0;i<pasos;i++){
      const t=paño(i)
      galeriaHerrera(t,detalle,i<3||i>8,true)
      for(let k=0;k<5;k++)vidrioHerrera(t,detalle,k,t.W,true)
      if(!detalle&&[2,8].includes(i))t.round(t.W*.908,.097,3.243,.117,.157,0x598586)
    }
    return
  }
  const seis=p.calle==='6 DE OCTUBRE',f=seis?.244:.316
  const a=seis?0:W*(1-f),b=seis?W*f:W
  const vidrio=g.plano(a,0,b,0)
  galeriaHerrera(vidrio,detalle,true,false)
  for(let j=0;j<5;j++)vidrioHerrera(vidrio,detalle,j,b-a)
  const recta=g.plano(seis?b:0,0,seis?W:a,0), w=recta.W
  if(!detalle) {
    for(const [y,h,c] of [[3.247,.503,cobre],[3.842,.653,ect],[H-.333,.448,cobre],[H-.079,.145,oro]])recta.band(y,h,.611,c)
    box((a+b)*.5,H-.413,.421,b-a,.701,.822,cobre)
    box((a+b)*.5,H-.091,.473,b-a,.172,.963,oro)
    box(seis?b:a,13.421,.378,.091,13.153,.709,negro)
  }
  for(let j=0;j<3;j++){
    const u=w/3,x=(j+.5)*u
    const patio=seis?j===0:j===2
    const t=recta.plano(j*u,0,(j+1)*u,0)
    galeriaHerrera(t,detalle,j!==1,true)
    if(!detalle) {
      recta.round(x-u*.481,.119,3.057,.18,.164,0x6d8d8c)
      if(!patio)recta.box(x,13.363,.342,u,13.746,.64,0xecdab5)
    }
    for(let k=0;k<5;k++){
      const y=5.231+3.119*k,d=patio||!k?.153:.734
      ventana(recta,detalle,x,y,u-(patio?.094:.419),1.782,0x793f2a,'oficina',d,4)
      if(!detalle){
        recta.box(x,y+1.461,d-.124,u,.333,d+.242,cobre)
        recta.box(x,y-.96,d+.091,u-.202,.088,.237,oro)
        if(patio)recta.box(x,y+1.505,d-.044,u,.627,.339,cobre)
      }
    }
  }
}

function blancaHerreraOeste(g,detalle) {
  const {W,H,p,panel,band,label}=g
  if(p.ochava){
    const {pasos,paño,losa}=rotonda(g)
    if(!detalle){
      losa(H-.119,.146,.093,cal)
      for(let i=0;i<pasos;i++){
        const t=paño(i)
        t.panel(t.W*.5,H/2,0,t.W,H,0xedeae3,'estuco')
        t.band(.669,1.193,.021,azul)
        for(const y of [4.331,6.538])t.band(y,.102,.116,cal)
      }
    }
    return
  }
  const seis=p.calle==='6 DE OCTUBRE'
  if(!detalle){
    band(.669,1.193,.021,azul)
    band(H-.071,.136,.281,cal)
    for(const y of [4.331,6.538])band(y,.102,.119,cal)
    if(!seis)plantaBaja(g,false)
  }else if(seis){
    // Resto de la pintura mural en la foto de julio de 2015.
    label('MAS',W*.476,3.386,.053,W*.831,1.36,azul)
    for(let i=0;i<3;i++)g.line(W*(.224+.067*i),1.523,W*(.443+.067*i),2.442,.052,.183,azul)
    panel(W*.753,1.989,.049,W*.234,1.432,0xe1ded6)
    label('I.P.',W*.782,.757,.066,.766,.426,cal)
  }else plantaBaja(g,true)
  const n=seis?1:3
  for(let i=0;i<n;i++)ventana(g,detalle,(i+.5)*W/n,5.412,1.488,1.49,0x684839,'visillo',.061,2)
}
function superHamburguesas(g,detalle){
  const {W,H,box,panel,band,label}=g, rojo=0xd7313f
  const x=W*.501
  if(!detalle) {
    panel(x,3.369,.036,W,6.61,rojo)
    panel(x,1.635,.089,W*.842,2.928,0xc78c79,'gastronomia')
    box(x,3.182,.619,W,.144,1.26,cal)
    for(const s of lados)box(x+s*W*.451,4.973,.337,W*.1,3.801,.692,rojo)
    box(x,6.107,.338,W,.961,.681,rojo)
    panel(x,4.389,.181,W*.832,2.273,0x9b8e84,'cristal')
    panel(x,7.648,.067,W*.783,2.074,0x9ccab5,'cortina')
    panel(x,9.976,.032,W,2.497,cal,'azulejos')
    band(H-.152,.282,.173,rojo)
  }else{
    const b=W*.708
    g.grille(W*.591,1.616,.321,b,2.911,.235,cal)
    rejas(g,W*.591,1.616,.309,b,2.936,cal)
    for(let i=0;i<5;i++){
      box(x+W*(i-2)*.162,4.377,.246,.037,2.272,.053,cal)
      box(x+W*(i-2)*.158,7.654,.142,.038,2.078,.05,cal)
    }
    for(const s of lados) {
      const a=x+s*W*.171
      box(a,3.774,.238,1.055,.074,.087,cal)
      for(const k of lados)box(a+k*.397,3.842,.268,.237,.312,.126,rojo)
    }
    const y=10.015
    box(x,y-1.019,.13,W*.782,.539,.155,0x86362b)
    g.ring(x,y+.173,.243,.001,.001,.793,rojo,36)
    g.ring(x,y+.173,.251,.783,.76,.099,0xefc75a,36)
    label('S',x,y+.181,.257,1.153,1.033,0xffd36f)
    label('SÚPER',x,y-.685,.312,W*.616,.443,0xffca54)
    label('HAMBURGUESAS',x,y-1.12,.309,W*.717,.274,cal)
  }
}

// Las tres casas que siguen al local de andamios tienen antejardín.
// En la última, la verja se interrumpe delante del acceso al karaoke.
function patioHerrera(g,detalle) {
  const {W,H,p,box,panel,quad,label,round}=g
  const d=p.retiro, az=p.karaoke, mu=p.piedra, marron=0x6d493c
  const base=az?4.959:3.497,vuelo=az?.91:.824
  const altura=(H-base)/(az?3:2)
  const tono=az?0x267ca7:cal
  const f=az?.614:mu?.558:.539
  if(!detalle){
    quad([0,.133,0],[W,.133,0],[W,.133,d],[0,.133,d],0xc49e8b)
    box(W/2,(H+base)/2,vuelo/2,W,H-base,vuelo,tono)
    box(W/2,H-.073,vuelo*.619,W,.157,vuelo*1.242,az?cal:0xb7a475)
    for (const x of [.055,W-.055]) box(x,1.455,d*.5,.107,2.788,d,az?tono:0xa7a59b)
    if(az){
      for (const x of [.345,.723,.943])panel(W*x,4.321,.051,x<.93?1.044:.541,.66,0xb0a393,'azulejos')
      panel(W*.5,3.963,.058,W,.075,cal)
      box(W*.51,3.348,1.063,3.742,1.182,.209,0x2c2626)
      g.frame(W*.51,3.354,1.184,3.745,1.178,0xbdb8ac,.031,.069)
      panel(W*.159,1.233,d+.036,W*.167,2.196,0xa75534,'madera')
    }else plantaBaja(g,false)
  }else if(az){
    label('Aladino',W*.51,3.516,1.209,3.407,.667,0xa52135)
    label('DISCO KARAOKE',W*.51,2.985,1.209,2.443,.232,cal)
    for(const s of lados) {
      const t=W*.51+s*2.123
      round(t,2.945,3.084,1.074,.089,cal,.144)
      round(t,3.084,3.193,1.074,.144,cal,.086)
      for(let j=0;j<6;j++)g.line(W*.159,2.31-j*.246,W*(.159+s*.083),1.746-j*.246,d+.076,.028,0xc78157)
    }
    // Lámpara decorativa sobre la puerta.
    const l=W*.168
    round(l,2.371,2.452,d,.193,oro,.122)
    round(l,2.452,2.61,d,.129,oro,.323)
    round(l,2.61,2.746,d,.323,laton,.123)
    g.line(l+.24,2.601,l+.602,2.809,d,.083,oro)
    g.ring(l-.316,2.622,d,.138,.105,.044,oro)
  }else plantaBaja(g,true)

  for(let i=0;i<(az?3:2);i++){
    const y=base+(i+.492)*altura
    if(!detalle){
      box(W*.5,y+altura*.476,vuelo+.031,W,.083,.071,az?0xd2e1d9:0xd6c7ae)
      if(az)for(const s of lados) panel(W/2,y+s*.377,vuelo+.019,W,.052,cal)
      else if(mu)panel(W*f*.5,y-1.185,vuelo+.021,W*f*.758,.86,0xd3baa2,'piedra')
    }
    for(const [a,b] of [[0,f],[f,1]]){
      const x=W*(a+b)*.5,w=(b-a)*W*.774
      if(mu&&a&&i) {
        if(!detalle)panel(x,y,vuelo+.033,w,2.619,0x544236,'madera')
        else g.railing(x,y-1.253,vuelo+.13,w,.944,marron,true)
      }else ventana(g,detalle,x,y,w,az?1.928:1.811,az?cal:marron,az?'cortina':'visillo',vuelo+.039,b===1?3:5)
    }
  }
  const posiciones=az?[.301,.605,.857,.99]:mu?[.017,.206,.681,.981]:[.018,.342,.501,.768,.982]
  const reja=az?0xc8d9de:mu?0x564c48:0x303136
  if(!detalle){
    if(az) {
      box(W*.149,2.374,d,W*.298,.199,.294,cal)
      for(const x of [.034,.271])box(W*x,1.258,d,W*.071,2.254,.23,cal)
    }
    for (const f of posiciones) {
      const x=f*W
      box(x,1.261,d-.075,.234,2.367,.302,az?cal:mu?0xbca88d:0xab6546)
      box(x,2.458,d-.071,.33,.082,.353,cal)
      if(!az&&!mu)panel(x,1.259,d+.081,.239,2.29,0xe5b595,'ladrillo')
    }
  }
  for(let j=1;j<posiciones.length;j++){
    const a=posiciones[j-1]*W,b=posiciones[j]*W,x=(a+b)/2,w=b-a
    const bajo=j===(az?3:1)||mu?0:.411
    if(!detalle){
      if(bajo)box(x,.127+bajo*.5,d-.069,w,bajo,.199,az?cal:0xa76954)
      box(x,2.301,d,w,.062,.062,reja)
      box(x,1.384,d,.059,2.168,.076,reja)
    }else if(az){
      for(let y=.247+bajo;y<2.344;y+=.175)box(x,y,d,w,.036,.038,reja)
      for(const s of lados)g.line(x+s*w*.493,2.304,x,2.493,d,.035,reja)
    }else{
      rejas(g,x,1.344+bajo/2,d,w,2.401-bajo,reja)
      if(bajo||mu&&j===3)seto(g,a+.145,b-.14,d-.567,mu?1.841:1.122)
    }
  }
}

export const edificiosHerreraOeste={curvaHerrera,blancaHerreraOeste,superHamburguesas,patioHerrera}
