import { cal, hierro, lados } from './octubreNortePiezas'
import { rejas } from './edificiosPagador'

const verde=0x155548, pino=0x143e39, sepia=0x735d40, vidrio=0xda913c
const oro=0xb48338, crema=0xf0dab2, gris=0x988771
const {sin,cos,PI}=Math

function mensula({box,panel},x) {
  for(const s of lados){
    const u=x+s*.124
    box(u,5.378,.142,.138,.661,.204,cal)
    box(u,5.731,.223,.175,.251,.346,cal,-.236)
    box(u,5.856,.302,.211,.098,.457,cal)
    box(u,5.187,.222,.189,.075,.277,cal)
    for(let i=-1;i<=1;i++)panel(u+.032*i,5.43,.253,.012,.366,0xcabdaa)
  }
}

function zocaloPenny(g,detalle) {
  const {W,H,box}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.007,W,H,crema,'estuco',4.694,5.088)
    g.mosaico(W/2,.726,.018,W,1.291,verde,'cemento',4.594,1.322)
    g.band(1.417,.106,.079,cal)
    if(!g.p.entrada) {
      for(const [y,h,d] of [[5.936,.083,.216],[6.071,.184,.289],[6.19,.071,.414],[6.281,.131,.541]])
        g.band(y,h,d,cal)
      box(W/2,6.902,-1.733,W,.116,4.657,g.p.izquierdaPenny?0xc78669:0xb4ae9e,.262)
    }
  }
}

function alaPenny(g,detalle) {
  const {W,H,p,box,panel}=g
  const n=p.ventanas
  zocaloPenny(g,detalle)
  for(let i=0;i<n;i++) {
    const x=(i+.5)*W/n
    if(!detalle) {
      panel(x,3.764,.051,1.031,2.699,0x302d2c)
      panel(x,3.74,.069,.931,2.606,0x9caeaa,'cortina')
      g.arch(x,5.064,.143,.515,.231,.049,pino,0x334949,10,.061)
      box(x,2.386,.126,1.381,.147,.251,cal)
      g.arch(x,5.054,.103,.818,.429,.063,cal,null,10,.079)
      for(const s of lados)box(x+s*.845,4.944,.064,.071,.23,.103,cal)
      box(x,5.464,.134,.135,.473,.089,cal)
    }else{
      rejas(g,x,3.724,.154,.972,2.684,pino)
      for(const y of [2.589,4.791,5.022])panel(x,y,.169,1.039,.068,hierro)
      for(const s of lados) {
        mensula(g,x+s*1.186)
        box(x+s*.337,3.824,.102,.051,2.742,.058,pino)
      }
      if(i%3===1)box(x+W/n*.403,H/2,.161,.081,H,.092,0xd0bd96)
    }
  }
}

function cancela(g,detalle,x){
  const {panel,box,ring,line}=g
  if(!detalle){
    box(x,1.509,.122,2.154,2.846,.214,pino)
    g.arch(x,2.911,.215,1.061,1.069,.272,sepia,vidrio,22,.082)
    g.arch(x,2.903,.227,.96,.976,.099,pino,null)
    for(const s of lados){
      const u=x+s*1.196
      box(u,1.542,.134,.274,2.799,.265,sepia)
      for(const [y,b,h] of [[.257,.367,.254],[2.786,.342,.128],[2.914,.437,.113]])
        box(u,y,.167,b,h,.292,gris)
      panel(x+s*.524,2.261,.246,.732,.905,vidrio)
    }
    box(x,.135,.193,2.812,.084,.475,gris)
    return
  }
  for(let i=1;i<12;i++){
    const a=PI*i/12
    line(x,2.923,x+.942*cos(a),2.923+.966*sin(a),.248,.021,pino)
    if(i%2)ring(x+.781*cos(a),2.918+.791*sin(a),.251,.081,.077,.019,pino,7)
  }
  for(const s of lados){
    const a=x+s*.52
    for(const y of [.501,1.234])g.frame(a,y,.322,.714,.589,pino,.057,.095)
    g.frame(a,2.26,.31,.736,.909,pino,.081,.061)
    for(const u of lados){
      box(a+u*.161,2.266,.313,.026,.909,.048,pino)
      for(const v of lados)ring(a+u*.099,2.28+v*.128,.346,.111,.131,.017,pino,8)
    }
    box(x+s*.084,1.282,.311,.046,.286,.075,oro)
  }
  panel(x,4.103,.236,.39,.169,0x84704f)
}

function portadaPenny(g,detalle){
  const {W,H,box,panel,label,line}=g
  const x=W*.5, pico=H+1.751
  zocaloPenny(g,detalle)
  cancela(g,detalle,x)
  if(!detalle) {
    g.quad([0,H,.016],[W,H,.016],[x,pico,.016],[x,pico,.016],crema)
    for(const s of lados){
      for(const y of [0,-.126,-.294])line(x,pico+y,x+s*W/2,H+y,.209,.164,cal)
      g.quad([s>0?W:0,H+.051,.341],[x,pico+.052,.341],[x,pico+.052,-5.432],[s>0?W:0,H+.051,-5.432],0xba8065)
      const a=x+s*2.156
      box(a,3.349,.096,.868,4.151,.147,cal)
      box(a,4.183,.194,.988,.108,.373,cal)
      box(a,5.211,.212,1.024,.147,.426,cal)
      box(a,3.387,.183,.734,1.376,.093,0xf1ede0)
    }
    for(const [y,b,h] of [[5.148,5.147,.066],[5.28,5.354,.114],[5.401,5.639,.107],[4.172,5.081,.11]])
      box(x,y,.185,b,h,.329,cal)
    return
  }
  // El rótulo está pintado sobre el tímpano siguiendo un arco bajo.
  const letras='CENTRO AMOR DE DIOS'
  for(const [i,l] of [...letras].entries())if(l!==' '){
    const u=(i-9)/9,y=6.892-.921*u*u
    label(l,x+2.502*u,y,.039,.261,.343,pino)
  }
  label('PENNY',x,5.872,.047,2.561,.588,pino)
  for(const s of lados) {
    panel(x+s*1.726,2.189,.286,.574,s>0?.337:.713,0x454242)
    for(let j=-2;j<=2;j++)panel(x+s*1.726,2.192+j*.057,.299,.449,.017,0xb0a790)
    mensula(g,x+s*(W/2-.411))
    if(s<0)rejas(g,x-2.081,.952,.092,.781,.675,hierro)
  }
  g.ring(x-1.631,3.148,.192,0,0,.116,pino)
}

export const centroPenny={alaPenny,portadaPenny}
