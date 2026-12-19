import {ventana} from './carpinteria'
import {miradorCurvo} from './edificiosOctubre'
import {banderola} from './localesCentro'
import {rejas} from './edificiosPagador'

const lados=[-1,1], cal=0xf4efe3, marfil=0xe8d4ac, concreto=0xad9d87,
  metal=0x3c3333, bronce=0xad874e, revoque=0xddd0bc, nogal=0x784535

function tabique(g,a,b,y,h,d,c=0xf9efe4) {
  const m=Math.ceil((b-a)/2.476),n=Math.ceil(h/2.293)
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)
    g.panel(a+(b-a)*(i+.5)/m,y+h*(j+.5)/n,d,(b-a)/m,h/n,c,'ladrillo')
}
function acceso(g,detalle,x,b,c,techo=3.137,piso=.183) {
  const {panel,box,frame}=g
  const h=techo-piso,y=(techo+piso)*.5
  if(!detalle){
    panel(x,y,.056,b,h,c,'madera')
    panel(x,techo-.182,.079,b,.354,0xc3a585,'cristal')
    frame(x,y,.099,b,h,c,.058,.092)
  }else{
    for(let j=1;j<3;j++)box(x-b/2+b*j/3,techo-.176,.101,.048,.365,.047,bronce)
    box(x,y-.173,.092,.038,h-.357,.057,nogal)
    box(x+.094,1.267,.128,.047,.119,.076,bronce)
  }
}

// La rotonda acristalada se apoya en una ochava recta. Sólo vuelan los
// cuatro pisos superiores. La apertura del local sigue el plano inferior.
function playZoneLeon(g,detalle) {
  const {W,H,panel,box,band,p,quad,label}=g,x=W/2,base=5.013
  const local=p.calle==='POTOSÍ'
  if(!detalle) {
    tabique(g,0,W,0,H,.014,0xe2d1cb)
    band(.537,.819,.032,0xb5a18b)
    band(4.508,.469,.045,0x463833)
    band(base-.113,.303,.471,concreto)
    band(H-.136,.231,.379,concreto)
  }
  if(p.ochava){
    if(!detalle){
      panel(x,1.662,.056,W*.61,2.947,0xddbf91,'abarrotes')
      panel(x,2.96,.086,W*.66,.632,0xb7b0a3,'cortinaMetal')
      for(const s of lados)box(x+s*W*.321,1.55,.108,.312,2.612,.267,bronce)
    }else for(let i=-2;i<=2;i++)box(x+i*.666,4.472,.104,.04,.495,.04,concreto)
    const partes=12
    function punto(i){
      const t=i/partes
      return [t*W,.362+3.534*(1-t)*t]
    }
    for(let k=0;k<partes;k++){
      const [a,d]=punto(k),[b,e]=punto(k+1)
      const t=g.plano(a,d,b,e)
      if(!detalle){
        for(const y of [4.739,H])quad([a,y,.006],[a,y,d],[b,y,e],[b,y,.006],concreto)
        t.band(4.88,.282,.073,concreto)
        t.panel(t.W/2,11.786,0,t.W,13.562,0xb69762,k===6?'espejo':'cortina')
        t.panel(t.W/2,18.812,0,t.W,.838,0xf3e7dc,'ladrillo')
        t.panel(.017,11.763,.033,.041,13.564,metal)
        for(let j=0;j<4;j++)t.panel(t.W/2,5.209+j*3.376,.023,t.W,.514,0x5d3a37)
      }else{
        for(let j=0;j<4;j++)for(const y of [6.041,7.463,8.157])
          t.panel(t.W/2,y+3.376*j,.041,t.W,.042,metal)
        if(k===6)t.panel(t.W/2,11.842,.023,t.W*.919,13.552,0xa5adae,'espejo')
      }
    }
    return
  }
  const n=local?4:5
  if(!detalle)for(let j=0;j<n;j++){
    box(W*(j+.5)/n,4.509,.063,.114,.541,.133,concreto)
    box(W*j/n+.079,2.479,.051,.126,4.668,.114,concreto)
  }
  if(local) {
    const porton=W*.102
    if(!detalle) {
      panel(porton,1.911,.079,W*.183,3.584,0xb99d66,'cochera')
      for(let j=0;j<3;j++) {
        const a=W*(.328+j*.239), b=W*.145
        panel(a,1.702,.064,b,3.129,0xe8d5b0,j===2?'madera':'cristal')
        panel(a,2.988,.083,b,.467,concreto,'cortinaMetal')
        box(a,3.552,.152,b,.702,.189,j===2?0x69325d:0x282839)
        for(const s of lados)box(a+s*b*.483,1.583,.114,.232,2.941,.209,bronce)
      }
    }else{
      for(let j=0;j<3;j++) {
        const a=W*(.328+j*.239)
        for(const s of lados)g.grille(a+s*W*.07,1.583,.229,.195,2.893,.066,0x81663c)
        if(j!==2)label('PLAY ZONE',a,3.557,.257,W*.137,.292,0xe8c070)
        else label('CENTRO ESPIRITUAL',a,3.571,.262,W*.14,.204,0xf5cf3c)
      }
    }
  } else {
    if(!detalle) {
      band(1.826,3.501,.044,concreto)
      panel(W*.797,1.877,.06,1.249,2.916,metal,'madera')
      box(W*.799,3.638,.306,1.445,.163,.779,cal,.276)
    }
    ventana(g,detalle,W*.93,1.975,W*.091,1.342,metal,'oficina',.116,3)
  }
  const marco=0x4d4243
  for(let k=0;k<4;k++){
    const y=base+k*3.463
    if(!detalle)band(y+.069,.212,.186,concreto)
    for(const a of (local?[.411,.707]:[.288,.564,.837]))
      ventana(g,detalle,W*a,y+1.791,W*(local?.193:.165),1.573,marco,k===0?'cortina':'visillo',.067,4)
    // Mirador acodado del garaje. Las esquinas de la banda acristalada
    // se pliegan en dos planos distintos del resto del ladrillo visto.
    const lo=local?.039:.014,hi=local?.248:.171
    for(const [a,b,d,e] of [[lo,(lo+hi)/2,.183,.861],[(lo+hi)/2,hi,.861,.183]]){
      const t=g.plano(a*W,d,b*W,e)
      if(!detalle){
        tabique(t,0,t.W,y,3.468,.004)
        t.panel(t.W/2,y+1.784,.033,t.W,1.524,0x998677,'oficina')
        t.band(y+.123,.251,.085,concreto)
        t.band(y+2.596,.09,.085,marco)
        quad([a*W,y,.03],[a*W,y,d],[b*W,y,e],[b*W,y,.03],concreto)
      }else t.panel(t.W*.64,y+1.775,.061,.049,1.489,marco)
    }
  }
  if(!detalle)for(const a of local?[.02,.275,.863]:[.027,.182,.701,.968]){
    box(W*a,12.107,.14,.331,14.084,.328,0xb67f68)
    for(let j=0;j<4;j++)box(W*a,5.105+3.466*j,.218,.341,.224,.246,concreto)
  }
}

function andySalon(g,detalle) {
  const {W,H,box,panel,label,band}=g
  acceso(g,detalle,W*.368,W*.584,0xeba86d)
  acceso(g,detalle,W*.827,W*.184,0xc6924b)
  if(!detalle){
    for(const f of [.042,.714,.978])box(W*f,1.943,.135,.188,3.778,.208,cal)
    band(3.625,.273,.227,cal)
    box(W*.329,3.512,.312,W*.619,.818,.171,0xdf562d)
    panel(W/2,8.681,.038,W-.178,9.911,0x878995,'oficina')
    band(H-.589,1.159,.139,cal)
    for(let k=0;k<2;k++)for(let j=0;j<2;j++) {
      const x=(k+.5)*W/2,y=8.764+j*2.8
      panel(x,y,.131,1.046,1.394,0x877b71,'oficina')
      g.frame(x,y,.238,1.033,1.385,0x514f4c,.046,.091)
    }
  }else{
    label('SALÓN DE EVENTOS INFANTILES',W*.328,3.743,.408,W*.593,.148,cal)
    label("ANDY'S",W*.33,3.427,.414,W*.409,.364,0xfce143)
    for(let i=0;i<4;i++)for(let j=0;j<5;j++){
      const x=W*(i+.5)/4,y=4.615+j*1.96
      panel(x,y-.923,.07,W/4,.027,concreto)
      panel(x+W/8-.068,y,.071,.027,1.955,concreto)
      g.ring(x+W*.093,y-.825,.091,.001,.001,.046,cal,7)
    }
  }
}

function rosaDosPuertas(g,detalle) {
  const {W,H,band,box,panel}=g
  if(!detalle) {
    band(.265,.244,.048,0x8e3836)
    band(3.334,.297,.107,0xbe3942)
    band(5.284,1.312,.076,0xd77977)
    band(H-.089,.09,.201,0xa53539)
    for(const a of [.219,.53])box(W*a,.232,.213,.982,.21,.464,0xc98171)
  }
  for(const a of [.219,.53])acceso(g,detalle,W*a,W*.121,0x79382e,2.738,.334)
  for(const y of [1.885,5.281])ventana(g,detalle,W*.8,y,W*.23,y<3?1.663:1.296,0x643430,'cortina',.115,3)
  ventana(g,detalle,W*.271,5.284,W*.291,1.304,0x653b35,'visillo',.118,4)
  if(detalle){
    rejas(g,W*.799,1.891,.199,W*.224,1.596,metal)
    panel(W*.61,1.352,.115,.292,.424,0xb6a393)
  }
}

function mentaPotosi(g,detalle) {
  const {W,panel,band}=g
  if(!detalle) {
    band(1.438,2.796,.052,0xc9ae76)
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,1.459,.064,W/4,2.784,0xcfb786,'piedra')
    panel(W*.214,1.526,.127,W*.198,2.562,0xb7af90,'cortinaMetal')
    panel(W*.445,1.976,.119,W*.19,1.417,0xc8baa6,'cortinaMetal')
    panel(W*.863,1.471,.111,W*.211,2.574,0xbcb8aa,'cochera')
    band(6.081,.133,.138,0xa89b75)
  }
  acceso(g,detalle,W*.641,W*.125,0xb0ac98)
  for(const a of [.197,.443,.69,.86])ventana(g,detalle,a*W,4.862,a<.5?W*.195:W*.153,1.052,0xb5a881,'cortina',.042,4)
}

function recuadroPotosi(g,detalle){
  const {W,H,p,box,panel,band,label}=g
  const c=p.asador?0xa88973:0xe6d5b6
  if(!detalle) {
    band(1.692,3.295,.042,marfil)
    band(5.411,4.174,.322,c)
    panel(W*.491,5.521,.35,W*.883,3.13,p.color,p.asador?'piedra':'azulejos')
    for(const a of [.068,.241,.756,.936])box(W*a,5.587,.401,.147,3.348,.207,c)
    box(W/2,H-.028,.255,W,.187,.717,cal)
    if(p.asador)box(W*.766,4.29,.539,W*.648,1.171,.162,0xeca825)
  }
  for(const a of p.asador?[.219,.697]:[.198,.738]){
    acceso(g,detalle,W*a,W*(p.asador?.261:.192),0xda9a61)
    ventana(g,detalle,W*a,5.787,W*.264,2.206,nogal,'cortina',.427,3)
  }
  if(p.asador){
    if(detalle) {
      label('ROSTICERÍA',W*.76,4.558,.641,W*.491,.214,metal)
      label('ME ANTOJA',W*.765,4.105,.642,W*.556,.441,0xac2826)
    }
  } else ventana(g,detalle,W*.467,1.947,W*.204,1.622,nogal,'visillo',.06,2)
}

function futuro(g,detalle) {
  const {W,panel,box,quad,band,label}=g
  const salmón=0xe7a478
  if(!detalle) {
    band(1.732,3.45,.022,salmón)
    band(1.746,1.071,.038,0xf5e1cd)
    panel(W*.5,1.84,.043,W*.185,3.293,0x444439,'cristal')
    for(let j=0;j<3;j++)for(const a of [.224,.5,.785])box(a*W,.191+j*.139,.371-j*.113,W*.203,.137,.793-j*.219,revoque)
    quad([W*.445,.526,.159],[W*.545,.526,.159],[W*.545,.143,1.254],[W*.445,.143,1.254],0x8a2d41)
    for(const s of lados) {
      const x=W*(.495+s*.069)
      box(x,.649,.729,.041,.038,1.189,0x652932,-.336)
      box(x,.383,1.29,.041,.487,.046,0x652932)
    }
  }
  for(const a of [.219,.776])acceso(g,detalle,W*a,W*.258,0xd5944c,3.593,.571)
  // Al centro las dos cajas regresan a la línea del ingreso por
  // pequeños cristales oblicuos. Sobre ellas se repiten cuatro cintas.
  for(const [a,b,d,e] of [[.007,.423,.663,.663],[.423,.494,.663,.123],[.494,.506,.123,.123],[.506,.578,.123,.663],[.578,.993,.663,.663]]){
    const t=g.plano(a*W,d,b*W,e)
    const w=t.W
    for(let j=0;j<4;j++) {
      const y=3.48+j*3.461
      if(!detalle) {
        t.panel(w/2,y+1.73,.014,w,3.478,0x476075,'oficina')
        t.band(y+.548,.981,.084,salmón)
        t.band(y+.651,.47,.091,0xf6dec0)
        t.band(y+3.296,.393,.069,salmón)
        t.panel(w/2,y+2.814,.068,w,.049,metal)
        quad([a*W,y,0],[a*W,y,d],[b*W,y,e],[b*W,y,0],revoque)
      }else {
        const n=Math.ceil(w/1.123)
        for(let k=0;k<n;k++)t.panel(w*(k+.5)/n,y+2.061,.071,.049,2.09,metal)
      }
    }
    if(!detalle)t.band(17.292,.224,.182,marfil)
  }
  const x=W*.782
  if(!detalle) {
    box(x,4.449,.805,W*.405,1.474,.149,0x20407d)
    panel(x,4.419,.89,W*.388,1.264,cal)
    panel(x,4.797,.899,.541,.481,0x823037)
  } else {
    g.ring(x,4.675,.908,.004,.004,.096,0xeeb827,16)
    for(let k=1;k<10;k++){
      const a=Math.PI*k/10
      g.line(x+.124*Math.cos(a),4.664+.124*Math.sin(a),x+.246*Math.cos(a),4.664+.247*Math.sin(a),.914,.033,0xf1be28)
    }
    label('FUTURO DE BOLIVIA',x,4.407,.908,W*.293,.193,0x193c78)
    label('A F P',x,4.211,.91,W*.093,.116,0x213656)
    label('5243',W*.531,3.139,.146,.442,.172,0x6d2f30)
  }
}
function cajaPotosi(g,detalle) {
  const {W,H,panel,box,frame}=g
  if(!detalle){
    for(const [a,w] of [[.201,.224],[.463,.217],[.713,.19],[.895,.119]])
      panel(a*W,1.639,.048,w*W,2.982,0x8e7665,'cortinaMetal')
    panel(W/2,7.131,.031,W*.778,6.349,0x725e48,'oficina')
    frame(W/2,7.127,.712,W*.728,5.927,concreto,.489,.732)
    for(const a of [.092,.91]) {
      box(W*a,(H+3.26)/2,.312,W*.156,H-3.26,.679,concreto)
      panel(W*a,7.414,.662,.251,6.57,0x443735,'cortina')
    }
  }
  for(const y of [4.795,8.047]){
    if(!detalle){
      box(W*.5,y,.271,W*.671,1.474,.564,0xb7a389)
      box(W*.5,y-.663,.294,W*.668,.129,.603,0x625348)
    }else{
      g.railing(W*.523,y+.732,.463,W*.628,.484,metal)
      for(const a of [.263,.536,.739])panel(W*a,y+1.389,.072,.089,1.175,0x513636)
    }
  }
}

function obraLeonPotosi(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    box(W/2,H/2,-.176,W,H,.347,0xb87348)
    tabique(g,0,W,.321,H-.321,.014,0xffe1b4)
    band(.351,.427,.023,cal)
    panel(W*.499,2.107,.039,W*.353,3.956,0x9c3027,'metal')
    for(const a of [.309,.689])box(W*a,2.239,-.111,.411,H,.424,cal)
    for(const a of [.018,.987])box(W*a,2.058,-3.426,.215,4.115,6.591,0xc17454)
  }else {
    panel(W*.496,2.181,.057,.053,3.972,0x743229)
    g.ring(W*.471,2.258,.073,.008,.008,.273,cal,16)
    g.label('E',W*.471,2.255,.081,.234,.243,metal)
    g.line(W*.471-.156,2.452,W*.471+.155,2.031,.092,.042,0xb32a29)
  }
}

function bunker(g,detalle) {
  const {W,H,box,panel,band,label}=g
  const marco=0x257065
  if(!detalle) {
    for(let j=0;j<5;j++)panel(W*(j+.5)/5,1.727,.039,W/5,3.244,0xe4b486,'azulejos')
    band(3.491,.357,.108,0xe1bc86)
    for(const j of [0,1]){
      const x=W*(.103+j*.387)
      box(x,8.308,.393,W*.183,4.701,.806,0xe0b682)
      panel(x,8.216,.812,W*.167,2.698,0xb9a588,'oficina')
      g.frame(x,8.214,.901,W*.165,2.698,marco,.075,.13)
    }
    box(W*.394,3.872,.22,1.946,.789,.213,0x1b315d)
    panel(W*.899,1.735,.052,W*.124,3.206,metal,'cristal')
    box(W*.902,.246,.254,W*.158,.205,.508,0xb0553d)
    box(W*.488,H-.044,.109,W*.954,.193,.304,0xdebc8d)
  }else {
    label('BUNKER',W*.394,3.877,.343,1.759,.507,cal)
    banderola(g,W*.362,4.892,'BUNKER','blanco',false,2.105)
    banderola(g,W*.876,4.163,'SAUNAS','verde',true)
    panel(W*.559,3.828,.163,.799,1.379,0xddac92,'afiches')
    for(const t of [.563,.618])box(W*t,1.646,.121,.396,.494,.106,metal)
  }
  for(const a of [.153,.404,.716]) {
    acceso(g,detalle,a*W,W*(a<.4?.241:a<.6?.19:.092),0xde9c5b)
    ventana(g,detalle,a*W,5.084,W*.162,1.217,marco,'visillo',.05,3)
  }
  for(const a of [.291,.665])ventana(g,detalle,a*W,8.259,W*.162,2.146,marco,'oficina',.09,3)
  miradorCurvo(g,detalle,W*.748,W-.043,5.617,5.312,1.069,0xe8c489,'oficina',.802)
}

function torreSaunas(g,detalle){
  const {W,H,box,panel,label,flag}=g
  if(!detalle){
    panel(W*.851,11.681,.023,W*.246,16.221,0x505462,'oficina')
    for(const a of [.183,.478]){
      panel(a*W,1.776,.06,W*.237,3.324,0x685245,'cristal')
      panel(a*W,1.777,.088,.074,3.319,bronce)
    }
    panel(W*.645,2.092,.049,W*.062,2.255,0xb4a189,'cristal')
    box(W*.88,2.915,.176,W*.179,.245,.424,cal)
    box(W*.318,H-.195,.544,W*.634,.318,1.167,marfil)
    for(const a of [.087,.219,.342,.47,.565])
      box(W*a,13.936,1.015,.129,12.883,.136,0x995737)
    box(W*.447,H-.451,1.097,.038,3.198,.038,bronce)
  }else{
    for(const a of [.183,.478])g.grille(a*W,1.749,.114,W*.24,3.265,.24,0xc5a466)
    rejas(g,W*.645,2.094,.116,W*.06,2.255,bronce)
    label('E',W*.192,1.974,.123,.228,.26,cal)
    flag(W*.447,H+.583,1.145,.884,.567,[0xd2302b,0xf9ce23,0x138040])
    for(let i=0;i<15;i++)panel(W*.851,4.367+i*1.079,.051,W*.245,.041,metal)
  }
  acceso(g,detalle,W*.881,W*.131,0xc9a65d,2.788)
  for(let j=0;j<5;j++){
    const y=3.708+3.283*j, d=j===0?.284:.971
    if(!detalle){
      box(W*.315,y+1.609,d/2,W*.593,3.276,d,0xb27e65)
      tabique(g,W*.019,W*.611,y,3.276,d+.007)
      box(W*.317,y+.118,d/2,W*.601,.214,d+.12,cal)
      for(const a of [.065,.251,.524]) {
        const w=W*(a===.251?.25:.196)
        panel(W*(a===.065?.121:a===.251?.309:.506),y+2.022,d+.021,w,1.614,0xa19496,'oficina')
      }
      if(j!==0)panel(W*.319,y+1.641,d+.044,W*.234,3.285,0x536177,'oficina')
      box(W*.309,y+1.218,d+.042,W*.59,.103,.137,0xbc8755)
      panel(W*.677,y+2.146,.041,W*.073,.608,0x403742)
      box(W*.681,y+1.783,.052,W*.076,.143,.141,0xad7254)
    }else for(let k=0;k<8;k++)panel(W*(.025+.083*k),y+1.993,d+.065,.037,1.571,metal)
  }
}
export const torresPotosiLeon={playZoneLeon,andySalon,rosaDosPuertas,mentaPotosi,recuadroPotosi,futuro,cajaPotosi,obraLeonPotosi,bunker,torreSaunas}
