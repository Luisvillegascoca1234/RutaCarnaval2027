import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,garabato,hierro,lados,nogal,vano,zocalo } from './potosiNorteCasas'

// Frente lateral de la farmacia. El zócalo de piedra es común a la
// ochava y a las dos calles. La cornisa desciende al llegar al garaje.
function lateralFarmaciaAroma(g,detalle) {
  const {W,H,box,panel,line,label}=g
  const arena=0xe5c997,x=W*.51
  if(!detalle) {
    zocalo(g,.637,0xbfa67b)
    for(const f of [.006,.081,.14,.202,.426,.594,.801,.994]) {
      box(f*W,(H+.718)/2,.054,.166,H-.718,.132,arena)
      if(f<.21)panel(f*W,(H+.686)/2,.131,.39,H-.686,0xceae85,'piedra')
    }
    g.band(H-.109,.094,.122,arena)
    box(W*.287,3.576,.093,.574*W,.084,.18,arena)
    line(W*.574,3.576,W*.618,3.114,.133,.078,arena)
    box(W*.809,3.114,.092,W*.382,.084,.169,arena)
    for(const s of lados) {
      g.quad([x+s*.787,2.93,-.068],[x,3.519,-.068],[x,3.519,.492],[x+s*.787,2.93,.492],0x6d5043)
      line(x+s*.787,2.93,x,3.519,.501,.131,arena)
    }
  }
  for(const [f,b] of [[.265,1.156],[.369,1.126],[.51,1.116],[.693,2.184],[.893,2.08]]){
    ventana(g,detalle,W*f,5.125,b,1.604,nogal,'visillo',.057,b<1.3?2:3)
    if(detalle)g.frame(W*f,5.128,.162,b+.134,1.733,arena,.099,.137)
  }
  for(const f of [.323,.688]){
    const a=W*f
    ventana(g,detalle,a,1.828,2.195,1.33,nogal,'visillo',.051,3)
    if(detalle){
      rejas(g,a,1.828,.162,2.262,1.39,cal)
      if(f<.5)label('FARMACIA',a,1.889,.12,2.057,.206,0xb3282b)
      g.frame(a,1.828,.157,2.31,1.434,arena)
    }
  }
  vano(g,detalle,x,1.188,2.634,nogal)
  vano(g,detalle,.897*W,2.348,2.493,arena,'cortinaMetal',0xe8e1d6)
  if(detalle){
    const a=.897*W
    g.ring(a,1.923,.089,.265,.265,.047,0xb51f29,18)
    label('E',a,1.923,.095,.24,.32,0xa7171d)
    line(a-.212,1.712,a+.212,2.134,.099,.041,0xad2130)
    garabato(g,.295*W,.374*W,.915,0x41464b)
  }
}

function ceramicaAroma(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,3.077,0x974237,'azulejos')
    box(W*.24,(H+3.206)/2,.281,W*.459,H-3.206,.58,0xf3d6b4)
    for(const y of [3.29,6.191,9.13]){
      box(W*.24,y,.36,W*.465,.15,.738,0xd5b398)
      box(W*.689,y,.085,W*.41,.113,.202,0xd9bca1)
    }
    for(const f of [.515,.615,.753,.983])box(W*f,6.216,.103,.147,6.031,.207,0xf8e1b9)
    g.band(H-.166,.184,.612,0xf7dcb8)
  }
  const marco=0x9f6551
  for(const y of [4.915,7.821]){
    for(const [f,b] of [[.244,W*.366],[.557,.78],[.679,1.13],[.864,W*.186]]){
      const d=f<.4?.602:.045
      ventana(g,detalle,W*f,y,b,1.653,marco,'visillo',d,Math.round(b/.808)+1)
      if(detalle)g.box(W*f,y+.902,d+.059,b+.313,.18,.28,0xf0cdab)
    }
  }
  for(const [f,b] of [[.206,W*.356],[.713,1.12],[.881,1.829]]) {
    const x=W*f
    vano(g,detalle,x,b,2.822,0x71473d,'cochera',0xab7061)
    if(detalle) {
      panel(x,2.657,.137,b-.127,.417,0x493936,'cristal')
      for(let i=0;i<b-.19;i+=.193)panel(x-b/2+.083+i,2.657,.17,.026,.461,hierro)
      if(f<.5)for(const s of lados) {
        const a=x+.36*b*s
        panel(a,1.87,.118,.715,1.225,0x403130)
        g.grille(a,1.87,.152,.692,1.224,.251,0x915745)
      }
    }
  }
  ventana(g,detalle,.548*W,2.094,.912,1.456,nogal,'cortina')
  if(detalle)g.grille(.548*W,2.094,.156,.91,1.45,.27,hierro)
}

// Paños inclinados vistos desde Potosí. Los hastiales de los dos
// miradores se leen por delante de la cubierta principal.
function hastial(g,x,b,y,altura,d,fondo,color,frente){
  const {quad,line}=g
  for(const s of lados){
    const a=x+b*s/2
    quad([a,y,d],[x,y,d],[x,y+altura,d],[x,y+altura,d],frente)
    quad([a,y,d+.217],[x,y+altura,d+.217],[x,y+altura,d-fondo],[a,y,d-fondo],color)
    line(a,y,x,y+altura,d+.218,.118,cal)
    for(let j=0;j<9;j++){
      const t=j/9
      g.box(a+(x-a)*t,y+t*altura+.037,d+.12,.068,.075,.279,0xe6ceb6)
    }
  }
}

function hastialesAroma(g,detalle) {
  const {W,H,panel,box,label}=g
  const b=W*.228
  if(!detalle){
    box(W*.667,H*.5,-4.8,W*.666,H,9.6,0xdcd4c1)
    box(W*.2,1.979,-6.367,W*.4,3.958,6.6,0xc9baa8)
    box(W*.136,1.44,-.119,W*.272,2.88,.238,0xebe8dc)
    box(W*.35,.551,-.095,W*.155,1.102,.19,0xd8cbbd)
    for(const f of [.007,.223,.272,.429])box(W*f,1.442,-.033,.219,2.884,.232,cal)
    box(W*.767,.442,.018,W*.466,.679,.089,0xd2cbba)
    hastial(g,W*.662,W*.677,H,1.69,.014,9.921,0x9c6e51,0xf1e7d4)
    hastial(g,W*.119,b,2.795,.716,.191,3.28,0x895d4e,0x58443b)
    box(W*.148,1.541,-3.027,3.57,2.846,.205,0x655349)
    box(W*.401,1.563,-1.688,W*.077,3.122,3.016,0xdad5c8)
    const a=W*.249,u=W*.441
    g.quad([a,3.186,.245],[u,3.186,.245],[u,3.186,-3.314],[a,3.186,-3.314],0xb8afa1)
    for(const [x,ancho,t] of [[.342,W*.197,.331],[.734,W*.253,.631]]){
      box(W*x,4.668,(t-3.15)*.5,ancho,3.14,3.15+t,0xede5d4)
      hastial(g,W*x,ancho+.435,6.197,.978,t+.02,4.785,0x956444,0x5f4a38)
      box(W*x,6.179,t,ancho+.091,.107,.256,cal)
    }
  }
  const cedar=0x5d3f34
  vaso(g,detalle,W*.559,2.149,1.615)
  vaso(g,detalle,W*.559,4.366,2.062)
  vano(g,detalle,W*.118,W*.206,2.653,cal,'cochera',0xfffffc,.114)
  vano(g,detalle,W*.247,.774,2.549,cedar,'porton',0xa6897d,.126)
  vano(g,detalle,W*.478,1.267,2.607,cedar)
  for(const [f,d,b] of [[.341,.355,W*.162],[.48,.038,1.33],[.732,.652,W*.182],[.929,.043,1.38]]){
    ventana(g,detalle,W*f,4.681,b,1.459,cedar,'visillo',d,b>1.5?5:3)
    if(f<.41||f>.61&&f<.86) {
      const h=f<.41?.68:.99
      if(detalle)for(let i=-1;i<2;i++)box(W*f+i*b*.311,6.25+h*.221,d+.058,.061,h*(i?.385:.815),.115,cedar)
    }
  }
  vano(g,detalle,.868*W,.98,2.741,cedar)
  for(const f of [.733,.935]){
    const b=f<.9?W*.178:1.421
    ventana(g,detalle,W*f,2.013,b,1.535,cedar,'visillo',.075,4)
    if(detalle)rejas(g,W*f,2.013,.199,b,1.535,cedar)
  }
  ventana(g,detalle,W*.534,6.571,1.737,.696,cedar,'cortina',.048,3)
  if(detalle){
    for(const f of [.085,.155])label('480',W*f,2.16,.219,.363,.158,hierro)
    g.railing(W*.351,.993,.091,.146*W,1.465,hierro)
    box(W*.715,5.906,.707,W*.176,.069,.056,cedar)
    for(const s of lados) {
      box(W*.48+s*.658,4.702,.097,.097,1.622,.147,cal)
      box(W*.946+s*.037,1.024,.178,.086,.402,.183,0xc69b38)
    }
    panel(W*.48,2.988,.135,.428,.203,0x747778)
    label('480',W*.48,2.988,.143,.357,.155,cal)
  }
}

function vaso(g,detalle,x,y,h) {
  for(const s of lados){
    const a=x+.363*s
    if(!detalle)g.panel(a,y,.013,.344,h,0x72949c,'verde')
    else{
      g.panel(a,y,.038,.029,h,0xb5baad)
      for(let j=0;j<Math.ceil(h/.183);j++)g.panel(a,y-h/2+.079+j*.183,.041,.344,.022,0xbcb9ac)
    }
  }
}

function patioAroma(g,detalle) {
  const {W,H,box,panel}=g
  const ladrillo=W*.735
  if(!detalle) {
    box(ladrillo/2,H/2,-.112,ladrillo,H,.224,0xc45e49)
    box(W/2,1.691,-7.981,W,3.371,2.31,0xead9c0)
    box(W/2,3.334,-7.728,W,.128,3.294,0xa97d64,.207)
    box(W*.855,1.374,-.141,W*.275,2.756,.212,0x893e34)
    box(W*.872,2.869,-.394,W*.304,.112,1.335,0xdeab97,.307)
    box(W*.839,3.293,-.785,W*.279,.214,.249,cal)
    box(W*.864,1.409,-.007,W*.278,2.718,.161,0xa13f33)
    for(const f of [.015,.195,.385,.574,.726,.991])
      box(W*f,H/2,.027,.192,H+.063,.174,cal)
    for(const f of [.136,.517])
      box(W*f,1.628,.027,.525,H-.731,.116,0xe1d9ca)
    box(ladrillo/2,H-.048,.043,ladrillo,.149,.267,0xab5f4b)
    return
  }
  for(let j=0;j<22;j++){
    const y=.598+j*.113
    if(y>H-.132)break
    panel(ladrillo*.5,y,.012,ladrillo,.019,0xe8dbce)
    for(let x=.171*(j%2)+.038;x<ladrillo;x+=.351)panel(x,y+.055,.013,.021,.106,0xe8dbce)
  }
  for(let i=0;i<16;i++)panel(W*(.74+i*.0153),1.432,.088,.035,2.618,0x7d4537)
  for(const [f,c] of [[.036,[0xb63536,0xe2bb42,0x22865b]],[.202,[cal]],[.391,[0x5b98b4,cal]],[.591,[0xb53127,0xe5b83d,0x0b824b]]]){
    box(W*f,H+.099,-.291,.048,1.803,.048,hierro)
    g.flag(W*f,H+.701,-.302,.439,.738,c)
  }
  box(W*.744,2.247,.13,.211,.33,.178,0x786f5f)
}

function manaAroma(g,detalle) {
  const {W,H,box,band,panel,label}=g
  if(!detalle) {
    zocalo(g,.438,0x8a7962)
    band(.941,.761,.036,0xa49483)
    band(1.319,.064,.093,cal)
    band(H-.362,.613,.04,0xc48976)
    for(const y of [H-.683,H-.097])band(y,.095,.173,0xe2c3a5)
    box(W*.278,3.328,.071,1.288,.637,.18,0xe4d5b7)
    for(const f of [.278,.881])for(let j=0;j<2;j++)
      box(W*f,.186+.127*j,.216-j*.093,1.384,.139,.435-j*.194,0x8d8a7c)
  }
  vano(g,detalle,W*.278,1.13,2.882,0x725c4d,'cristal',0x897f75)
  vano(g,detalle,W*.882,1.229,2.87,0x8b7961)
  ventana(g,detalle,W*.637,2.171,.991,1.772,nogal,'visillo')
  if(detalle){
    rejas(g,W*.637,2.171,.14,1,1.772,nogal)
    for(const j of [0,1])label(j?'Maná':'Pensión',W*.278,3.454-j*.271,.194,1.184,.224,0xa43131)
    panel(W*.25,2.072,.138,.025,1.835,0x6b6155)
    panel(W*.278,2.592,.154,1.14,.071,0x765a3d)
    box(W*.953,4.013,.081,.033,1.168,.057,0x86645b)
    box(W*.148,1.454,.101,.364,.511,.211,0xada392)
    const aviso=g.plano(W*.445,.551,W*.445,1.046)
    for(const s of lados){
      aviso.panel(.25,.672,.026*s,.481,1.014,0xb88137,'gastronomia')
      aviso.box(.248,.085,0,.588,.051,.21,hierro)
      aviso.box(.238,1.209,0,.556,.063,.13,hierro)
      aviso.label('Maná',.248,.943,.033*s,.422,.107,cal,s<0?Math.PI:0)
    }
  }
}

export const casasAromaOeste={lateralFarmaciaAroma,ceramicaAroma,hastialesAroma,patioAroma,manaAroma}
