import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { desconchon } from './potosiNorteLiraOeste'


function alzadoLira(g,detalle){
  const {W,H,box,panel,quad}=g
  const d=.851,gris=0x99897a
  if(!detalle){
    box(W/2,3.357,-2.113,W,6.714,4.219,gris)
    box(W/2,5.068,.363,W,3.412,.963,gris)
    box(W*.247,7.51,-1.497,W*.493,1.956,4.683,gris)
    quad([0,H,d],[W*.493,H,d],[0,H+.934,d],[0,H+.934,d],gris)
    quad([0,H+.93,d+.126],[W*.493,H,d+.126],[W*.493,H,-3.935],[0,H+.93,-3.935],0x837c6e)
    g.line(0,H+.939,W*.495,H,d+.171,.121,0x775c4c)
    g.line(W*.495,H-.88,W,H-1.186,d+.016,.176,0x8e7966)
    for(const s of lados)box(W*.5+s*(W*.5-.102),3.327,d*.411,.147,.172,.746,0xb4a58d)
    const x=W*.457
    panel(x,3.107,.069,.551,.295,0xc39457)
    g.arch(x,3.237,.083,.205,.095,.063,0xcd9c65,0xd9a555,8,.042)
    panel(W*.786,2.028,.061,W*.218,1.786,0x678e7f,'cortinaMetal')
    const costado=g.plano(W,-.036,W,-4.238)
    for(let j=0;j<3;j++)costado.panel(costado.W/2,1.091+j*2.254,.012,costado.W,2.088,0xdbc5b2,'ladrillo')
  }else{
    for(const f of [.427,.763])garabato(g,(f-.084)*W,(f+.093)*W,1.757,0x374640,.09)
    box(W-.084,4.426,.917,.056,4.302,.073,0x756659)
  }
  vano(g,detalle,W*.155,1.004,2.804,0x386159,'metal',0x619484)
  vano(g,detalle,W*.424,W*.207,2.837,0x565549,'cortinaMetal',0x639587)
  ventana(g,detalle,W*.257,5.326,W*.287,1.411,0x988773,'cortina',d+.062,4)
  ventana(g,detalle,W*.773,5.326,W*.326,1.462,0xb8af9b,'visillo',d+.062,4)
  ventana(g,detalle,W*.259,7.946,W*.266,1.287,0x836b5b,'visillo',d+.062,4)
}

function bicicleta(g){
  const {ring,line,box}=g
  const acero=0x42607b
  for(const x of [.316,1.352]){
    ring(x,.459,0,.297,.297,.043,0x302d2c,16)
    for(let j=0;j<7;j++){
      const a=j*Math.PI/7,dx=.307*Math.cos(a),dy=.307*Math.sin(a)
      line(x-dx,.459-dy,x+dx,.459+dy,.006,.008,0xb1a694)
    }
  }
  for(const [x,y,u,v] of [[.316,.461,.762,.458],[.762,.458,.622,.871],[.622,.871,.316,.461],[.762,.458,1.176,.868],[1.176,.868,.622,.871],[1.352,.459,1.136,1.021]])
    line(x,y,u,v,.025,.033,acero)
  ring(.757,.456,.026,.082,.083,.016,0xaaa395,9)
  box(.628,.898,.032,.179,.057,.072,0x343331)
  box(1.132,1.017,.043,.061,.029,.421,0x938a7b)
}

// En el patio del taller se ven la trompa hundida de un coche sin
// paragolpes, tubos de escape, ruedas sueltas y marcos sobre el techo.
function chatarra(g,detalle,x,d){
  const {box,quad,panel}=g
  const vino=0x713d3b, ceniza=0x676056
  if(!detalle){
    box(x,.813,d-1.663,1.886,.758,3.576,vino)
    box(x,.593,d+.184,1.441,.291,.217,hierro)
    for(const s of lados)box(x+s*.823,.411,d-.198,.245,.636,.407,0x302f2e)
    for(const s of lados)for(const z of [.489,2.941])box(x+s*.914,.497,d-z,.187,.64,.663,0x302f2e)
    box(x,1.43,d-2.238,1.629,.804,2.259,0x7b5145)
    box(x,1.874,d-2.103,1.693,.096,2.436,0x8e5747)
    box(x,1.501,d-.883,1.624,.793,.072,0x61717c,-.566)
    box(x,.67,d+.301,1.851,.194,.082,0xbbb8a7)
    quad([x-.816,.883,d+.147],[x+.821,.724,d+.197],[x+.824,1.16,d-.643],[x-.809,1.221,d-.639],0x965347)
    box(x,.911,d+.135,.929,.283,.046,0x342e2a)
    for(const s of lados){
      panel(x+s*.676,.911,d+.136,.389,.246,0xb0ab93)
      box(x+s*.825,1.435,d-1.711,.041,.489,1.017,0x485c62)
      g.line(x+.847*s,1.243,x+.771*s,1.824,d-.722,.054,0xa79686)
    }
  }else{
    for(let j=0;j<4;j++)box(x,.823+.068*j,d+.159,.743,.019,.031,0x9e9d95)
    for(let j=0;j<6;j++)box(x+.081*j,1.991+.058*j,d-1.337,.977,.051,.449,j%2?ceniza:hierro,-.078*j)
    g.ring(x-.286,2.104,d-1.373,.131,.186,.103,0x373532,13)
    g.ring(x+.256,2.063,d-1.375,.176,.205,.091,ceniza,15)
    for(const s of lados)box(x+s*.936,1.295,d-.792,.181,.143,.092,ceniza)
    for(let j=0;j<4;j++)g.round(x+1.187,.132+j*.223,.333+j*.223,d-.916,.366,hierro,.366,11)
    for(let j=0;j<6;j++){
      const y=.241+j*.103
      box(x-1.165,y,d+.528,.119,.116,1.553,0x685045,.018*j)
      g.ring(x-1.164,y,d+1.323,.037,.037,.023,0x52433e,8)
    }
  }
}

function desarmeLira(g,detalle){
  const {W,H,box,panel,plano}=g
  const x=W*.294,a=x-1.852,b=x+1.852
  const tierra=0x9f7e62
  if(!detalle){
    box(W/2,.104,-3.547,W,.097,7.251,0x928674)
    box(W/2,H/2,-7.218,W,H,.498,tierra)
    box(.114,2.541,-3.533,.212,5.077,7.094,0xad6d54)
    box(W-.169,2.246,-3.541,.339,4.519,7.158,tierra)
    for(const [u,v] of [[0,a],[b,W]]){
      const h=u?3.686:4.115
      box((u+v)/2,h/2,-.241,v-u,h,.472,tierra)
      panel((u+v)/2,h/2,.006,v-u,h,0x9f856a,'estuco')
      box((u+v)/2,h-.034,-.233,v-u,.095,.705,0x745840)
      box((u+v)/2,.309,-.203,v-u,.417,.515,0x9c816d)
    }
    for(const e of [a,b])box(e,1.934,-.063,.197,3.744,.263,0x928271)
    box(x,3.792,-.077,b-a,.082,.091,0x675440)
    box(x+2.354,4.138,-4.622,3.047,.076,5.116,0x73726e,-.112)
    for(let j=0;j<4;j++){
      const u=x-1.907-j*.123
      box(u,1.978,-1.469,.099,3.812,.127,0x785642,-.074*j)
    }
  }else{
    garabato(g,b+.146,b+1.478,1.952,0x665958)
    for(let j=0;j<6;j++)desconchon(g,b+.845+j*.881,.621+g.r()*.828,.947,.643+g.r()*.481,.022,0x8f775e,j%2===0)
    bicicleta(plano(x-.619,-1.516,x+1.319,-.973))
    for(let i=0;i<6;i++)g.ring(x-.861+i*.309,2.633+g.r()*.676,-5.973,.246,.224,.078,0x3a3631,10)
  }
  for(const s of lados){
    const u=x+1.815*s
    const hoja=plano(u,-.124,u-.656*s,-1.561)
    const fondo=s<0?-.033:.033
    if(!detalle){
      for(let j=0;j<3;j++)hoja.panel(hoja.W*(j+.5)/3,1.896,fondo,hoja.W/3,3.377,[0x9a6148,0x948579,0x706b67][j],'metal')
    }else{
      hoja.frame(hoja.W/2,1.896,fondo+.071,hoja.W,3.377,0x715644)
      for(const y of [1.286,2.117])hoja.line(.073,y,hoja.W-.11,y+.152,fondo+.025,.049,0x6d664c)
    }
  }
  chatarra(g,detalle,x-.119,-2.616)
}

function verdinLira(g,detalle){
  const {W,H,box,panel,band}=g
  const porton=W*.511,base=3.981
  if(!detalle){
    box(W/2,base/2,-1.522,W,base,3.031,g.p.color)
    zocalo(g,.784,0x988572)
    band(base-.073,.094,.208,0x81634c)
    for(const [a,b,caida] of [[0,W*.247,.439],[W*.621,W,-.439]]){
      box((a+b)/2,(H+base)/2,-1.514,b-a,H-base,3.021,g.p.color)
      const y=H+Math.max(0,caida),cima=H+Math.max(0,-caida)
      g.quad([a,H,0],[b,H,0],[b,cima,0],[a,y,0],g.p.color)
      g.quad([a,y,.176],[b,cima,.176],[b,cima,-3.132],[a,y,-3.132],0x6d6558)
      g.line(a,y,b,cima,.163,.088,0x625345)
    }
    panel(W*.203,H-.911,.026,.428,1.478,0x675e4b,'cristal')
    panel(W*.93,2.532,.033,.378,.302,0x363632)
    for(const s of lados)panel(porton+s*1.972,1.727,.052,.572,3.127,0xaa947b,'piedra')
    box(porton,3.291,.039,3.815,.137,.181,0xc9aa8f)
    panel(porton-2.492,1.153,.144,.354,.678,0xc8beb0)
  }else{
    for(const dy of [.511,-.133])box(W*.203,H-.946+dy,.077,.423,.031,.036,0xb29967)
    for(const s of lados)box(W*.93+s*.07,2.536,.063,.019,.307,.026,cal)
    for(const [a,b,h,c] of [[.018,.117,1.268,0x454638],[.169,.238,1.39,0x746454],[.253,.408,1.268,0x415a55],[.638,.799,1.445,0x333f38],[.822,.948,1.404,0x23463a]])garabato(g,a*W,b*W,h,c,.043)
    for(let j=0;j<10;j++)desconchon(g,W*(.651+j*.03),3.718+g.r()*.939,.123+g.r()*.179,.127+g.r()*.234,.036,0x907360)
    for(let j=0;j<4;j++)g.ring(W*(.663+.023*j),1.912,.048,.258,.364,.02,j%2?0x3f4136:0x8c9444,11)
  }
  vano(g,detalle,porton,3.297,3.061,0x764943,'metal',0x9d4941,.071)
}

function teja(g,detalle,a,b,y,d,fondo,alto){
  const h=Math.hypot(alto,fondo),r=-Math.atan2(alto,fondo)
  if(!detalle){
    g.box((a+b)/2,y+alto/2,d-fondo/2,b-a,.101,h,0x875239,r)
  }else{
    const n=Math.ceil((b-a)/.219)
    for(let j=0;j<n;j++){
      g.box(a+(j+.5)*(b-a)/n,y+alto/2+.071,d-fondo/2,.112,.106,h,j%3?0xa3684e:0x9b6347,r)
    }
  }
}

function tapialLira(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.284,0x8a725d)
    box(W/2,.318,-.142,W,.483,.391,0x9e8164)
    for(const [a,b,y] of [[0,W*.674,4.557],[W*.674,W,5.028]]){
      box((a+b)/2,y/2,-5.468,b-a,y,2.598,0x988065)
      box((a+b)/2,y-.061,-4.121,b-a,.107,.216,0x725038)
    }
    for(const f of [.073,.314,.594,.822]){
      const x=f*W
      g.line(x,.178,x+.089,H-.047,.027,.038,0x8c7662)
    }
    panel(W*.259,1.309,.079,.988,2.351,0x215a5b,'metal')
    box(W*.259,2.537,.076,1.282,.129,.272,0xa0896a)
    for(const s of lados)box(W*.259+s*.581,1.344,.047,.131,2.462,.151,0xb7a280)
  }else{
    for(let j=0;j<20;j++){
      const f=g.r()
      if(f<.197||f>.341)desconchon(g,W*(.044+.919*f),.382+g.r()*1.989,.212+g.r()*.642,.186+g.r()*.701,.027,0xa08870,j%3===0)
    }
    garabato(g,.366*W,.703*W,1.543,0x72695d,.045)
    for(let i=0;i<17;i++){
      const u=W*.818+g.r()*1.728
      g.line(u,.157,u+g.r()*.346-.137,.237+g.r()*.237,.104,.036,0x6c6a41)
    }
  }
  teja(g,detalle,0,W*.674,4.482,-3.798,2.451,1.019)
  teja(g,detalle,W*.674,W,4.978,-3.798,2.451,1.029)
  teja(g,detalle,0,W,H,.083,.542,.119)
}

// A partir del tercer eje la caja de la escalera se reconoce por una
// cortina continua de vidrio celeste sobre azulejo verde.
function espejoLira(g,detalle){
  const {W,H,box,panel,band,quad}=g
  const d=.747,centro=W*.611,alto=H-4.023,b=W*.133
  const crema=0xe9d8b4
  if(!detalle){
    zocalo(g,3.963,0x97ae8b,'azulejos')
    band(2.689,.087,.029,cal)
    band(4.032+alto*.497,alto,d,0xbf6045)
    for(const y of [4.082,7.061,9.993,12.866])band(y,.367,d+.061,crema)
    for(const t of [.022,.315,.528,.695,.981])box(W*t,3.81,.39,.265,.481,.813,crema)
    box(centro,3.158,.297,b,.867,.596,0x81a074)
    box(centro,2.687,.356,b,.096,.707,cal)
    box(centro,H-.105,.347,b,.116,1.179,hierro)
    for(let i=0;i<5;i++){
      panel(centro,4.582+i*1.821,d+.11,b,1.839,i%2?0xc0d5cf:0x92b9bf,'espejo')
    }
    quad([centro-b/2,H-.794,.862],[centro+b/2,H-.794,.862],[centro,H-.254,.862],[centro,H-.254,.862],0x486c78)
    box(W*.324,H+.357,-2.881,W*.537,.726,3.273,0xb9674b)
  }else{
    for(let j=0;j<=3;j++)box(centro+(j/3-.5)*b,8.423,d+.116,.019,9.624,.031,0x465a5b)
    for(let j=0;j<6;j++)box(centro,3.697+j*1.821,d+.117,b,.022,.028,0x4a5658)
    panel(centro,8.912,d+.139,b/3,.936,0x314651)
  }
  for(const [f,w] of [[.166,.119],[.427,.117],[.837,.124]]){
    const x=f*W
    ventana(g,detalle,x,2.611,W*w,1.597,0x967442,'oficina',.06,3)
    if(detalle)rejas(g,x,2.618,.178,W*w,1.612,0xbb8833)
    for(const y of [6.067,9.016,11.868]){
      const b=f===.427?.116*W:.246*W
      ventana(g,detalle,x,y,b,1.537,cal,f===.427?'verde':'cortina',d+.051,Math.round(b/.534))
    }
  }
  vano(g,detalle,centro,1.084,2.457,0xa39252,'madera',0xe1ad6e)
}

export const liraEste={alzadoLira,desarmeLira,verdinLira,tapialLira,espejoLira}
