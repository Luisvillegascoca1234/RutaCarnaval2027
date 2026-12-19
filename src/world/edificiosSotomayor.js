import { ventana, balcon } from './carpinteria'
import { rotonda } from './esquinaCircular'
import { cal, hierro, nogal, lados, vano, garabato, zocalo } from './potosiNorteCasas'
import { rejas } from './edificiosPagador'

const verde=0x3a724e, teja=0xab563f, crema=0xece0b9, azul=0x305082

function hastial(g,detalle,x,y,b,h,c,d=0,fondo=6.691){
  const {line,quad,box}=g
  if(!detalle){
    for(const k of lados){
      const extremo=x+k*b/2,l=extremo+k*.223
      quad([x,y,d],[extremo,y,d],[x,y+h,d],[x,y+h,d],c)
      quad([x,y+h+.036,d+.379],[l,y-.078,d+.379],[l,y-.078,d-fondo],[x,y+h+.036,d-fondo],teja)
      quad([x,y+h+.036,d+.379],[l,y-.078,d+.379],[l,y-.198,d+.379],[x,y+h-.084,d+.379],0xbb7051)
    }
  }else{
    const tirante=0x824533
    line(x-b/2,y,x+b/2,y,d+.046,.09,tirante)
    for(const k of lados){
      line(x,y+h,x+k*b/2,y,d+.041,.137,tirante)
      line(x,y,x+k*b*.253,y+h*.497,d+.039,.092,tirante)
      for(let j=1;j<10;j++){
        const t=j/10
        box(x+k*b*.5*t,y+h*(1-t)-.093,d+.143,.112,.124,.377,tirante)
      }
    }
    box(x,y+h/2,d+.041,.102,h,.103,tirante)
  }
}

function portadaTejas(g,detalle) {
  const {H,W,box}=g
  hastial(g,detalle,W/2,H,W,1.627,crema)
  if(!detalle){
    box(W/2,3.392,.367,W+.094,.419,.744,crema)
    for(const k of lados)box(W/2+k*W*.418,1.669,.139,.389,3.346,.37,crema)
  }
  vano(g,detalle,W/2,W*.715,2.997,0x896755,'metal',0x957557)
}

// La esquina del centro médico es un retiro vallado, con un volumen
// acristalado de tres paños a nivel de la planta alta.
function polimedica(g,detalle) {
  const {W,H,p,box,quad,band,panel,label}=g
  if(p.ochava){
    const {pasos,paño,losa}=rotonda(g)
    if(!detalle){
      losa(.136,.222,.043,0x655245)
      losa(.355,.694,.016,0xa8bf91)
      losa(3.262,.364,-.876,crema)
      losa(6.431,.571,-.752,crema)
      losa(6.979,.144,-.24,teja)
    }
    for(let j=0;j<pasos;j++){
      const arco=paño(j)
      const w=arco.W
      if(detalle){
        arco.railing(w*.5,.953,.022,w,.923,0x836144,true)
      }else{
        arco.panel(w*.5,2.077,-1.112,w+.052,3.018,crema)
        arco.panel(w*.5,5.019,-.903,w+.078,3.046,0xa5bbcf,'espejo')
        if(j%3===0)arco.box(w*.5,5.047,-.852,.076,2.91,.067,hierro)
      }
    }
    return
  }
  const lateral=p.calle==='POTOSÍ'
  if(!detalle){
    band(.341,.422,.12,0x55453b)
    band(.841,.603,.125,verde)
    for(const y of [3.548,6.816])band(y,.147,.137,verde)
    box(W*.5,H-.281,-3.652,W,.512,7.31,crema)
  }
  const cuerpo=(a,b,y=6.846)=>{
    const x=a+b*.5
    if(!detalle){
      box(x,(H+y)/2,.351,b,H-y,.775,crema)
      box(x,y+.616,.774,b*.685,1.247,.122,verde)
      box(x,H-.418,.765,b*.706,.517,.157,verde)
    }
    ventana(g,detalle,x,H-1.781,b*.638,1.998,0x385440,'cortina',.757,3)
  }
  const letrero=(plano,w)=>{
    plano.box(w/2,4.462,.066,w,1.341,.127,cal)
    if(detalle){
      plano.label('POLIMÉDICA',w*.605,4.577,.136,w*.736,.397,azul)
      plano.label('CENTRO MÉDICO',w*.588,4.162,.137,w*.45,.14,azul)
      plano.panel(w*.113,4.555,.137,.177,.593,azul)
      plano.panel(w*.113,4.555,.139,Math.min(.593,w*.188),.177,azul)
    }
  }
  if(lateral){
    hastial(g,detalle,W*.5,H,W,2.279,crema,.753,7.99)
    for(const f of [.245,.745]){
      cuerpo((f-.217)*W,W*.448)
      ventana(g,detalle,W*f,5.279,W*.288,2.18,verde,'oficina',.049,3)
      vano(g,detalle,W*f,W*.39,2.944,0x80623e,f<.5?'cristal':'malla')
      if(detalle)g.grille(W*f,1.628,.143,W*.398,2.732,.34,0x75553e)
    }
    letrero(g.plano(W*.169,.342,W*.894,.342),W*.725)
    return
  }
  const b=W/3.245
  for(const f of [0,.344,.688])cuerpo(W*f,b,f===.688?6.94:3.348)
  for(const f of [.183,.513]){
    ventana(g,detalle,W*f,5.462,b*.611,2.104,verde,'visillo',.784,4)
    balcon(g,detalle,W*f,6.713,b*.686,verde,true,.986)
  }
  hastial(g,detalle,W*.504,H,W*.979,2.015,crema,.778,8.212)
  if(!detalle)for(let i=0;i<2;i++)panel(W*(.322+.343*i),6.95,.736,.614,6.763,0xd9b581,'ladrillo')
  for(const f of [.744,.84])ventana(g,detalle,W*f,5.871,1.047,1.024,verde,'cristal')
  for(const f of [.057,.136,.211])ventana(g,detalle,W*f,2.176,.831,.98,verde,'oficina')
  ventana(g,detalle,W*.475,2.048,b*.572,2.388,verde,'visillo')
  if(detalle)rejas(g,W*.475,2.05,.207,b*.575,2.394)
  for(const f of [.72,.879])vano(g,detalle,W*f,1.738,2.947,0x8d6642,'cristal')
  const q=W*.931
  for(const k of lados) {
    const a=k===1?.154:2.836
    letrero(g.plano(q,a,q,2.99-a),2.682)
    if(!detalle)quad([q-.037,3.658,a],[q+.042,3.658,a],[q+.042,5.221,a],[q-.037,5.221,a],0x978877)
  }
}

function smileSoto(g,detalle){
  const {W,H,p,box,label,band,panel}=g
  if(!detalle){
    band(.561,.875,.077,0xead8c0)
    band(3.36,.363,.451,0xe4c5a3)
    band(H-.293,.454,.302,0xc69063)
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,5.486,.019,W/4,4.341,0xcfa475,'azulejos')
  }
  if(p.ochava){
    vano(g,detalle,W*.5,1.89,2.621,0xb97438,'porton',0xffd6a1)
    if(!detalle)box(W/2,3.028,.254,W,1.095,.494,cal)
    else{
      label('SMILE',W*.551,3.161,.529,W*.654,.343,0x288f88)
      label('CLÍNICA DENTAL',W*.551,2.854,.526,W*.651,.147,0x3e6083)
    }
    ventana(g,detalle,W/2,5.12,W-.183,2.255,0x956645,'visillo',.273,5)
  }else{
    for(let i=0;i<3;i++){
      const x=W*(i+.5)/3
      ventana(g,detalle,x,5.053,W*.25,1.984,0x79553a,'oficina',.125,4)
      if(i!==2){
        ventana(g,detalle,x,1.941,W*.26,1.844,0x843e32,'cortina')
        if(detalle)rejas(g,x,1.991,.158,W*.27,1.972,0x763630)
      }else vano(g,detalle,x,1.778,2.873,0x683f31)
    }
  }
}

function dintelAntiguo(g,detalle){
  const {W,H,band,box,arch}=g
  const x=W*.5
  if(!detalle){
    zocalo(g,1.064,0xa89580)
    for(const y of [H-.246,H-.039])band(y,.143,y===H-.039?.316:.222,0xb6a28c)
    arch(x,2.968,.207,.861,.592,.147,0x968374,0x574f43)
    for(const k of lados)box(x+k*.942,1.513,.102,.168,2.966,.222,0x968374)
  }else{
    for(const k of lados)box(x+k*.934,2.966,.158,.254,.142,.265,0xb8a18a)
    for(let i=-2;i<=2;i++)box(x+.296*i,3.207-.045*Math.abs(i),.135,.038,.488-.091*Math.abs(i),.048,nogal)
  }
  vano(g,detalle,x,1.709,2.816,0x62504a,'madera',0xc1b6a9)
}

function calaminaSoto(g,detalle){
  const {W,H,panel,box,r}=g
  const n=Math.ceil(W/1.146)
  if(!detalle){
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n,h=H-r()*.127
      panel(x,h/2,.028,W/n+.006,h,i%4===1?0xac836d:i%3?0xb3b1a8:0x8e8c81,'metal')
      box(x,h/2,-.067,W/n,h,.131,0xa69c8e)
    }
  }else{
    for(let i=0;i<=n;i++)box(i*W/n,H*.493,-.054,.074,H+.103*r(),.196,nogal)
    for(const t of [.272,.324,.746,.803,.857]){
      const x=W*t,y=1.573+r()*.144
      panel(x,y,.053,.791,.561,0xf6ead7)
      panel(x,y,.058,.762,.524,t<.6?0x37639b:0x2d639a)
      g.label('ORURO',x,y+.013,.063,.621,.133,cal)
    }
    garabato(g,W*.437,W*.582,1.21,0x474041,.062)
  }
}

function azulejoSoto(g,detalle){
  const {W,H,panel,band,label}=g
  const tinta=0x234068
  if(!detalle){
    zocalo(g,3.22,0x4d77a1,'azulejos')
    for(const y of [4.954,5.524])band(y,.163,.036,0x92b8c9)
    band(H-.171,.158,.231,cal)
    band(H-.393,.142,.137,cal)
  }
  for(const [u,b] of [[.176,.273],[.538,.106],[.762,.203]]){
    ventana(g,detalle,W*u,5.19,b*W,1.371,tinta,'cortina',.067,b>.154?4:2)
    if(detalle)g.grille(W*u,5.192,.197,W*b,1.387,.472,tinta)
  }
  for(const [u,t] of [[.166,'metal'],[.489,'metal'],[.768,'abarrotes']]){
    vano(g,detalle,W*u,1.603,2.469,0x30333a,t,t==='metal'?0x32589b:cal)
    if(detalle)for(const k of lados)g.grille(W*u+k*.651,1.367,.189,.337,2.502,.317,hierro)
  }
  if(detalle){
    for(const x of [.596,.663,.895,.96])panel(x*W,1.963,.074,.664,.918,cal,'afiches')
    g.box(.769*W,3.877,.194,.589,1.232,.113,cal)
    panel(.769*W,3.672,.257,.556,.779,0xbf392c)
    label('TIENDA',.769*W,4.298,.262,.509,.146,hierro)
  }
}

function pisosSoto(g,detalle){
  const {W,H,p,box,panel,band}=g
  const rosa=p.color===0xcd8472
  const faja=rosa?0xa49082:p.revocado?0xbb805b:0x34584e
  const vuelo=p.revocado?.158:.357
  if(!detalle){
    zocalo(g,.926,faja,rosa?'piedra':'azulejos')
    box(W/2,(H+3.271)/2,vuelo*.5,W,H-3.271,vuelo,p.color)
    for(const y of [3.3,H-.117])band(y,.228,vuelo+.104,faja)
    if(!p.revocado){
      for(let i=0;i<6;i++)panel(W*(i+.5)/6,(H+3.398)/2,vuelo+.022,W/6,H-3.398,0xe2c0b1,'ladrillo')
      for(let i=0;i<=3;i++)box(Math.max(.127,Math.min(W-.127,W*i/3)),H/2+1.586,vuelo+.046,.253,H-3.17,.096,faja)
      band(H-.927,.194,.122,faja,vuelo)
    }
  }
  for(let i=0;i<3;i++){
    const x=W*(i+.5)/3
    ventana(g,detalle,x,H-1.878,W*.148,1.427,rosa?cal:nogal,'visillo',vuelo+.083,3)
    if(!detalle&&!rosa)for(const k of lados)box(x+k*W*.083,H-2.978,vuelo+.076,.171,.958,.124,0x8f4c37)
  }
  for(const k of lados){
    vano(g,detalle,W*(.5+k*.406),1.162,2.599,nogal,k===-1?'madera':'metal',k===-1?cal:0x6a716a)
    ventana(g,detalle,W*(.5+k*.264),1.958,1.02,1.176,nogal,'visillo',.056)
    if(detalle)rejas(g,W*(.5+k*.264),1.947,.196,1.066,1.216,hierro)
  }
  vano(g,detalle,W*.5,W*.252,3.089,0x663e31,'cochera',rosa?0xac5145:0x54483f)
}

function vanosSoto(g,detalle) {
  const {W,H,box,band,panel,line}=g
  const ladrillo=0x873c38,mostaza=0xb07b34
  if(!detalle){
    box(W*.5,(H+3.43)/2,.246,W,H-3.43,.492,0xdac4a4)
    band(H-.076,.158,.769,0xefe3cb)
    band(H-.265,.203,.682,0xdfcdac)
    for(let i=0;i<6;i++){
      const x=W*(i+.5)/6
      panel(x,1.743,.023,W/6,3.348,0xd4b599,'azulejos')
      panel(x,5.349,.515,W/6,3.759,0xdac6ae,'azulejos')
    }
    for(let i=0;i<5;i++)panel(W*(i+.5)/5,.289,.038,W/5,.519,ladrillo,'azulejos')
    for(const [y,d] of [[1.816,.039],[5.627,.527]])panel(W*.358,y,d,.919,2.981,ladrillo,'azulejos')
  }
  function vanoAlto(x,y,b,h,d,c){
    const a=y+h/2
    if(!detalle){
      panel(x,y,d,b,h,0xacaeae,'cristal')
      g.frame(x,y,d+.075,b,h,c,.072,.099)
      box(x,y-h/2-.099,d+.071,b+.231,.154,.161,ladrillo)
    }else{
      for(const k of lados)line(x+k*b/2,a-.167,x,a+.011,d+.034,.065,c)
      if(y<3)rejas(g,x,y,d+.107,b,h,hierro)
    }
  }
  for(let i=0;i<4;i++){
    vanoAlto(W*(.052+.078*i),5.863,.428,1.903,.556,mostaza)
    vanoAlto(W*(.052+.078*i),1.951,.412,2.114,.068,nogal)
  }
  for(let i=0;i<3;i++)vanoAlto(W*(.441+i*.067),5.86,W*.061,1.739,.556,mostaza)
  for(const t of [.441,.524])vanoAlto(W*t,1.954,.389,2.204,.068,nogal)
  for(const t of [.792,.897])vanoAlto(W*t,5.783,.529,2.034,.556,mostaza)
  vano(g,detalle,W*.687,W*.122,2.657,0x835132,'madera',cal,.087)
  vano(g,detalle,W*.866,W*.182,2.66,0x835132,'madera',cal,.087)
}

function guindaSoto(g,detalle){
  const {W,H,box,band,panel,p,railing}=g
  const miel=0xeab661,caliza=0xe6c295
  if(!detalle){
    band(1.745,3.491,.133,caliza)
    band(.253,.398,.174,0x60514a)
    for(let i=1;i<=5;i++)band(i*.498,.022,.147,0xab6649)
    for(let j=0;j<3;j++){
      const y=3.555+3.058*j
      if(j!==1)box(W*.74,y+.083,.322,W*.501,.272,.734,p.color)
      box(W*.308,y+.439,.336,W*.491,.938,.687,caliza)
      box(W*.308,y+.911,.369,W*.491,.163,.877,miel)
    }
    for(let i=0;i<4;i++){
      const x=[.014,.082,.581,.988][i]*W,h=H+(i===1?.279:.129)
      box(x,(3.343+h)/2,.568,.191,h-3.343,1.141,p.color)
    }
    for(const y of [3.986,10.388])box(W*.785,y,.32,.388*W,1.184,.709,caliza)
  }
  for(let j=0;j<2;j++)ventana(g,detalle,W*.321,5.556+3.061*j,W*.442,2.008,0x713937,'cortina',.692,5)
  const xs=[W*.597,W*.673,W*.902,W*.978],ds=[.577,1.044,1.044,.577]
  for(let i=0;i<3;i++){
    const q=g.plano(xs[i],ds[i],xs[i+1],ds[i+1])
    const a=Math.hypot(xs[i]-xs[i+1],ds[i]-ds[i+1])
    if(!detalle){
      q.panel(a/2,7.214,.021,a,5.344,0x7e9caa,'espejo')
      for(const y of [4.39,10.024])q.box(a/2,y,0,a+.043,.243,.146,miel)
      q.box(a/2,H-.717,0,a+.024,.602,.135,caliza)
    }else{
      for(const y of [4.59,6.781,7.473,9.418])q.box(a/2,y,.072,a,.043,.036,hierro)
      q.box(0,7.213,.065,.043,5.349,.032,hierro)
    }
  }
  if(detalle)railing(W*.321,H-.48,.677,W*.428,.501,0x816849)
  for(const t of [.108,.525]){
    ventana(g,detalle,W*t,2.231,W*.055,1.232,nogal,'oficina',.197)
    if(detalle)rejas(g,W*t,2.237,.313,W*.064,1.326,0x896344)
  }
  for(const [t,b] of [[.324,.217],[.774,.319]]){
    vano(g,detalle,W*t,b*W,2.987,0x93502c,'porton',0xf7c087,.207)
    if(detalle)for(let i=1;i<13;i++)box(W*(t+b*(i/13-.5)),1.644,.281,.022,2.982,.039,0x884722)
  }
}

function salmonSoto(g,detalle){
  const {W,H,band,box}=g
  if(!detalle){
    zocalo(g,1.043,0x9a7262)
    band(H-.134,.197,.247,cal)
    band(3.337,.161,.149,0xae5e52)
    for(const t of [.032,.311,.685,.968])box(W*t,3.512,.079,.216,6.834,.186,0xe2a58f)
  }
  for(let j=0;j<5;j++){
    const x=W*(.098+j*.196)
    ventana(g,detalle,x,j===4?4.956:5.253,W*.122,j===4?2.456:1.787,cal,'cortina',.091,4)
    if(j===4)balcon(g,detalle,x,3.644,W*.185,cal,true,.844)
    if(j===1||j===4)vano(g,detalle,x,j===1?3.382:1.412,2.891,0x913e33,j===1?'porton':'madera')
    else {
      ventana(g,detalle,x,1.941,W*.113,1.542,cal,'visillo',.044,3)
      if(detalle)rejas(g,x,1.947,.191,W*.117,1.567,0x5c4840)
    }
  }
}

function chaletSoto(g,detalle){
  const {W,p,box,quad,band}=g
  const a=W*.553,y=3.687,d=-2.799
  if(!detalle){
    box(a,y/2,d-3.587,W*.864,y,7.167,p.color)
    box(W*.5,1.757,d-9.377,W,3.518,4.717,0xd19b86)
    for(const k of lados){
      const b=k===1?-9.963:d
      const e=k===1?-10.61:d+.773
      const l=k===1?-.284:W+.116
      const r=k===1?W+.116:-.284
      quad([l,y,e],[r,y,e],[r,5.261,-6.271],[l,5.261,-6.271],0xabaeae)
      const x=k===1?a-.432*W:a+.432*W
      quad([x,y,d],[x,y,-9.963],[x,5.261,-6.271],[x,5.261,-6.271],0xeec298)
      box(W*.491,y-.057,b,W,.144,.811,0xaca9a2)
    }
    band(.407,.636,.196,0x8c7968,-.167)
    band(1.305,1.161,.267,0xb36d5d,-.233)
    zocalo(g,.601,0xa9937b)

    for(const t of [.076,.378,.932])box(W*t,1.101,.033,.347,2.124,.342,0xd38d83)
    band(1.951,.109,.319,0xceb1a2,-.246)
  }else{
    for(let i=0;i<8;i++)g.panel(W*(i+.5)/8,1.305,.05,W/8,1.148,0xedb2a8,'ladrillo')
    for(const t of [.149,.306])box(t*W,1.183,.072,.05,2.216,.061,nogal)
  }
  for(const t of [.281,.77]){
    ventana(g,detalle,W*t,2.096,W*.194,1.494,cal,'visillo',d+.062,3)
    if(detalle)rejas(g,W*t,2.096,d+.136,W*.194,1.494,cal)
  }
  vano(g,detalle,W*.493,1.142,2.834,nogal,'madera',cal,d+.077)
  vano(g,detalle,W*.227,1.397,2.139,0x7e3831,'metal',0x884037,.094)
}

export const edificiosSotomayor={polimedica,portadaTejas,smileSoto,dintelAntiguo,calaminaSoto,azulejoSoto,
  pisosSoto,vanosSoto,guindaSoto,salmonSoto,chaletSoto}
