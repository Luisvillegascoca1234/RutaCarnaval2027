import { cal, hierro, nogal, lados, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const guinda=0x963e3b
// La planta baja blanca enlaza los talleres. Las dos bandas de ventanas
// no están a la misma cota que el cilindro de la escalera.
function bordadosAroma(g,detalle){
  const {W,H,panel,box,label,p}=g
  if(!detalle){
    zocalo(g,3.426,0xe8e6db,'azulejos')
    g.band(.412,.516,.048,guinda)
    g.band(2.181,.132,.059,guinda)
    if(!p.ochava){
      box(W*.244,7.392,.369,.488*W,7.401,.754,0x9d9482)
      box(W*.795,7.392,.371,.409*W,7.401,.748,0x98917c)
      g.round(W*.539,3.47,H,.329,1.418,0xa59785)
      for(const [f,b] of [[.243,.483],[.796,.41]]){
        box(W*f,3.803,.369,W*b,.304,.771,0x999180)
        box(W*f,H-.045,.33,W*b,.149,1.012,0x976951)
      }
      box(W*.526,H+.047,.367,W*.129,.148,2.98,0x8c674f,.149)
    }
  }
  if(p.ochava){
    vano(g,detalle,W*.5,W*.66,2.742,0x4b483c,'cortinaMetal')
    for(const y of [5.321,8.428,11.675])ventana(g,detalle,W*.5,y,1.389,1.515,0x916b46,'espejo')
    return
  }
  for(let j=0;j<3;j++){
    const y=5.292+j*3.147
    for(const f of [.049,.174,.337,.434,.647,.785,.916]){
      const x=f*W,b=f<.2?1.474:1.756
      if(!detalle){
        panel(x,y,.803,b+.612,1.922,0xbad6eb,'espejo')
        box(x,y-.974,.839,b+.812,.093,.169,0xb6a387)
      }
      ventana(g,detalle,x,y-.092,b,1.42,0x573c33,'visillo',.84,2)
    }
    for(let i=0;i<3;i++){
      const a=(i-1)*.414
      const w=g.plano(W*.539+a-.215,1.784-.449*(a-.215)**2,W*.539+a+.214,1.784-.449*(a+.214)**2)
      if(!detalle)w.panel(w.W/2,y,.018,w.W,2,0xeedbc1,'cristal')
      else w.frame(w.W/2,y,.091,w.W,1.996,cal,.037,.079)
    }
  }
  for(const f of [.189,.288]) {
    ventana(g,detalle,W*f,1.754,.813,1.172,nogal,'visillo',.074,1)
    if(detalle)rejas(g,W*f,1.754,.187,.809,1.175,nogal)
  }
  for(const f of [.373,.47,.643,.78,.919]){
    const x=f*W
    vano(g,detalle,x,1.946,2.602,hierro,f===.643?'ropa':'cortinaMetal',f===.643?0xf2e6d8:0xd5bf8e,.101)
    if(!detalle)panel(x,3.296,.084,1.833,.461,0x8b7b64,'cristal')
  }
  vano(g,detalle,W*.542,1.637,2.707,nogal,'madera')
  if(!detalle){
    for(const f of [.436,.662])box(W*f,3.997,1.064,2.619,1.271,.157,f<.5?0x614265:0x7d3a32)
    return
  }
  for(const f of [.436,.662]) {
    const x=W*f
    panel(x,3.976,1.152,2.507,1.152,0xb59387,'telas')
    panel(x,3.964,1.168,1.972,.996,f<.5?0x703a39:0x724d69)
    label(f<.5?'ARTE':'Bordados',x,4.191,1.191,1.677,.237,cal)
    label(f<.5?'Orureño':'Ancestral',x,3.792,1.192,1.908,.249,0xffdeb9)
    g.frame(x,3.997,1.191,2.611,1.277,0xdbc8b1,.047,.104)
  }
  box(W*.542,8.719,1.847,.042,3.728,.042,hierro)
  g.flag(W*.542,10.289,1.865,.787,1.521,[0xc22a37,0xe3ba41,0x22835c])
  for(let j=0;j<13;j++)box(W*(.589+j*.033),10.594,.769,.025,1.169,.058,0xe5d2bf)
}

function torreBordados(g,detalle){
  const {W,H,panel,box,p}=g,roja=p.roja
  const z=roja?.869:.542
  if(!detalle){
    box(W*.5,(H+3.151)/2,z*.5,W,H-3.151,z,p.color)
    if(roja){
      box(W*.381,1.961,.065,W*.734,2.948,.139,0xae8158)
      for(let j=0;j<6;j++)for(let k=0;k<9;k++)panel(W*(.035+.072*j),.707+.31*k,.144,W*.073,.312,[0xc99161,0xb37552,0xe6ba87,0x916345][(j*21+k*17+j*k)%4])
      for(const y of [4.158,7.391,10.586,13.793])box(W*.288,y,.872,W*.549,.07,.136,cal)
      panel(.566*W,(3.168+H)/2,.893,.56,H-3.138,0xd8a56e,'piedra')
    }else{
      zocalo(g,.971,0xd2bd9d)
      panel(W*.841,1.822,.037,W*.279,3.274,0xeaab41)
      for(let i=0;i<5;i++)box(W*.181,3.214+i*2.983,.408,W*.371,.055,.929,0xbb674d)
    }
  }
  if(roja) {
    vano(g,detalle,W*.236,1.89,3.062,0xaa8e55,'malla',0xb4a663,.15)
    vano(g,detalle,W*.769,W*.372,3.029,0xc7aa6e,'malla',0xddc694,.138)
    if(detalle)for(const f of [.236,.768]) {
      rejas(g,W*f,1.647,.293,f<.5?1.879:W*.371,3.065,0xbf9b5d)
      for(let i=0;i<4;i++)g.arch(W*f+(i-1.5)*.318,2.292,.304,.155,.181,.028,0xe1c48d)
    }
  }else{
    vano(g,detalle,W*.272,2.314,2.714,0xcf8a3a,'abarrotes')
    vano(g,detalle,W*.711,1.218,2.598,0xa26a3a,'cristal')
    if(detalle) {
      for(const s of lados) panel(W*.271+s*1.566,1.691,.11,.818,1.933,0xf8e2c8,'afiches')
      panel(W*.271,2.961,.157,3.938,.346,0x254478)
      g.label('TIENDA',W*.271,2.965,.178,2.261,.188,cal)
      box(W*.632,1.593,.184,.27,.44,.286,0x93684e)
    }
  }
  for(let j=0;j<(roja?4:5);j++){
    const y=4.977+3.113*j
    if(roja){
      const x=W*.273
      if(!detalle)box(x,y,.998,W*.538,2.431,.478,0xaf3754)
      else g.panel(x,y-1.047,1.252,W*.538,.041,cal)
      ventana(g,detalle,x,y+.163,W*.489,2.072,hierro,'espejo',1.271,5)
      ventana(g,detalle,W*.796,y,W*.314,1.866,hierro,'espejo',.908,4)
      g.plano(.112,.873,.112,1.31).panel(.196,y+.157,.021,.392,1.893,0x535c60,'espejo')
    }else{
      for(const f of [.443,.769])ventana(g,detalle,W*f,y,1.086,1.451,0xa7583f,'visillo',.588,2)
      if(!j&&detalle){
        g.frame(W*.443,y,.879,1.121,1.5,0xaf5235)
        for(const s of lados)g.line(W*.443-.51,y+s*.673,W*.443+.51,y-s*.673,.912,.042,0xaf5235)
      }
    }
  }
}

function azulBarro(g,detalle) {
  const {W,H,panel,box}=g
  if(!detalle){
    zocalo(g,H-.196,0x237484,'azulejos')
    zocalo(g,.593,0x897d60,'piedra',.029)
    g.band(2.839,.153,.049,cal)
    box(W/2,H,.074,W+.055,.128,.377,0xb9a28c)
  }
  ventana(g,detalle,W*.145,1.918,.927,1.005,nogal,'cortina')
  vano(g,detalle,W*.346,1.04,2.639,nogal,'madera')
  vano(g,detalle,W*.825,2.48,2.647,0x484a46,'cochera',0x737167)
  if(detalle){
    rejas(g,W*.145,1.918,.142,.923,1.064,nogal)
    rejas(g,W*.825,2.134,.185,2.471,1.066,hierro)
    for(const f of [.571,.716])panel(W*f,1.665,.151,.272,.211,cal,'afiches')
    g.box(W*.496,.571,.388,.55,.926,.126,0x8d6b58)
    g.panel(W*.496,.58,.458,.511,.824,cal,'afiches')
  }
}

function calaminaClaymor(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    for(let j=0;j<9;j++){
      const h=H+(j%3-1)*.121,c=[0x9e4839,0x955248,0x9e9284,0xdca587,0x91938f][(j*3)%5]
      box(W*(j+.5)/9,h/2,.155,W/9,h,.272,c)
      panel(W*(j+.5)/9,h/2,.305,W/9,h,c,'metal')
    }
    box(W*.689,1.444,.295,2.914,2.881,.106,0xbfc1b5)
    box(W/2,.224,-4.515,W,.102,9,0xa49172)
    box(W/2,1.954,-9.72,W,3.91,.156,0xa77a5a)
    for(const f of [.019,.982])box(W*f,1.66,-4.909,.132,3.325,9.799,0xa3765d)
  }else{
    g.ring(W*.689,2.063,.381,.418,.419,.044,hierro,20)
    g.label('E',W*.689,2.063,.389,.422,.561,hierro)
    g.line(W*.689-.321,1.741,W*.689+.321,2.384,.39,.05,hierro)
  }
}
export const bordadosOeste={bordadosAroma,torreBordados,azulBarro,calaminaClaymor}
