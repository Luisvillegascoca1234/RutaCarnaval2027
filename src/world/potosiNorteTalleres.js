import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { toldo } from './localesCentro'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'

const concreto=0x9f9688, teja=0xaf6149

function ladrillos(g,a,b,base,cima,d,tinte=0xe1c0ae){
  const m=Math.ceil((cima-base)/2.567),n=Math.ceil((b-a)/2.892)
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)
    g.panel(a+(j+.5)*(b-a)/n,base+(i+.5)*(cima-base)/m,d,(b-a)/n,(cima-base)/m,tinte,'ladrillo')
}

function llanta(g,x,y,d,r){
  g.ring(x,y,d,0,0,r,0x31302f,16)
  g.ring(x,y,d+.008,r*.469,r*.469,r*.164,0xccbfb1,16)
  g.ring(x,y,d+.009,0,0,r*.137,0xaca195,8)
  for(let j=0;j<6;j++){
    const t=j*Math.PI/3
    g.line(x,y,x+r*.521*Math.cos(t),y+r*.521*Math.sin(t),d+.015,.031,0x9a9b92)
  }
}

function gomaFlores(g,detalle){
  const {W,H,box,panel,band}=g
  const x=W*.143
  if(!detalle){
    zocalo(g,.647,0x978971)
    band(H-1.003,.147,.127,0xb3a689)
    band(H-.067,.133,.179,0xb2ad94)
    panel(x,1.523,.036,1.984,2.788,0x292421)
    box(x,2.919,.131,2.172,.136,.238,0xc6b59b)
  }else{
    llanta(g,x,3.389,.098,.324)
    llanta(g,x+.158,1.43,.077,.371)
    for(const s of lados){
      const u=x+s*.421
      box(u,3.109,.148,.014,.529,.014,hierro)
      g.flag(u,3.294,.161,.306,.208,[0xc13628,0xebc03e,0x47824f])
    }
    box(W*.511,3.211,.15,.081,3.564,.092,concreto)
    panel(W*.451,1.767,.069,.318,.417,0xd6c5ab)
    panel(W*.451,1.819,.084,.231,.141,hierro)
    g.line(x-.377,.24,x-.158,2.64,.104,.045,0x993e2c)
    g.line(x-.459,1.727,x+.367,1.727,.106,.052,0x993e2c)
    for(let i=0;i<2;i++)box(W*.705+i*.118,.575,.324,.124,.946,.117,0xba9a68,.187)
    g.round(x+.959,.127,.586,.369,.274,0xc3964e,.303,8)
  }
  vano(g,detalle,W*.665,1.231,2.682,0x55372b,'metal',0x964139)
}

function tallerAzulFlores(g,detalle){
  const {W,H,box,band,panel}=g
  const vuelo=.728,base=5.786
  if(!detalle){
    band((H+base)/2,H-base,vuelo,teja)
    ladrillos(g,0,W,base,H,vuelo+.003)
    ladrillos(g,0,W,3.059,base,.009,0xbaa08c)
    band(base,.214,vuelo+.085,concreto)
    for(const t of [.157,.415,.84]){
      const w=t===.415?W*.148:W*.167
      for(const y of [8.266,11.354])box(W*t,y,vuelo+.058,w+.199,.265,.134,concreto)
      box(W*t,5.825,vuelo/2,.196,.483,vuelo+.316,0xb09981)
    }
    for(const f of [.017,.07,.271,.333,.508,.557,.743,.796,.931,.98]){
      const x=W*f,w=f===.271?W*.081:.194
      box(x,9.398,vuelo+.154,w,7.142,.317,teja)
      if(f===.271)ladrillos(g,x-w/2,x+w/2,5.974,H-.126,vuelo+.316,0xa67f68)
    }
    for(let i=0;i<6;i++){
      const x=W*(.566+i*.026)
      box(x,9.382,.809,.185,7.143,.461,0xa5553b)
      box(x,4.63,.114,.129,2.134,.249,0x744d38)
    }
    for(const f of [.242,.667,.824]){
      box(W*f,H+.583,-2.322,W*.224,1.225,3.862,0xdfdfd6)
      box(W*f,H+1.217,-2.278,W*.248,.127,3.948,0xafb4ac)
    }
    for(const f of [.086,.375,.503,.696]){
      box(W*f,1.788,.035,.168,3.287,.086,0x9a9384)
    }
    panel(W*.411,3.855,.023,2.118,.763,0xdcd7c6)
    panel(W*.595,4.531,.021,2.016,2.155,0x47443a)
    toldo(g,W*.139,3.529,W*.249,0x4b73a5,false,1.72)
  }else{
    for(let i=0;i<18;i++){
      const x=W*(.552+(i%6)*.026)
      if(i%6===0)box(W*.62,6.693+Math.floor(i/6)*2.227,1.062,W*.152,.047,.07,0x925943)
      box(x,9.537+Math.floor(i/6),1.056,.183,.039,.031,0xd19375)
    }
    for(const s of lados)g.plano(W*.139+s*W*.115,.083,W*.139+s*W*.115,1.732).line(0,2.275,1.636,3.167,0,.041,hierro)
    g.round(W*.081,.113,.511,.603,.526,0x3f3c39,.516,12)
    g.round(W*.081,.488,.523,.603,.361,0x34322e,.251,12)
    g.ring(W*.077,.964,.464,.269,.272,.127,hierro,16)
    for(let j=0;j<4;j++)g.line(W*.21,1.147-j*.064,W*.295,.213,.314+j*.109,.069,0x555b5e)
    for(let j=0;j<16;j++)panel(W*.17,.408+.105*j,.177,1.554,.017,0x645047)
    for(let i=0;i<3;i++)panel(W*.441,.615+i*.811,.176,1.954,.045,0x665247)
  }
  for(const f of [.156,.414,.858]){
    for(const y of [4.912,7.386,10.568]){
      const d=y<5?.031:vuelo+.041
      ventana(g,detalle,W*f,y,W*.131,1.332,0xb2b4ac,y<5?'verde':'cortina',d,3)
    }
  }
  for(const [f,b,m,c] of [[.156,.151,'cortinaMetal',0xa69784],[.411,.148,'cortinaMetal',0xd1c7b9],[.592,.076,'metal',0xbfc1ba],[.777,.062,'madera',0xe6c5a9]])vano(g,detalle,W*f,W*b,f<.7?2.946:2.55,0x64554d,m,c)
  ventana(g,detalle,W*.904,2.424,W*.091,1.065,0x6a5849,'oficina',.034,3)
  if(detalle)rejas(g,W*.904,2.411,.152,W*.095,1.059,hierro)
}

function tejasFlores(g,detalle){
  const {W,H,p,box,band,panel}=g
  const viejo=p.telco
  const altura=viejo?1.363:1.517,fondo=3.558
  const angulo=-Math.atan2(altura,fondo), l=Math.hypot(altura,fondo)
  if(!detalle){
    band(H-.069,.132,.248,0x725038)
    box(W/2,H+altura/2,.326-fondo/2,W,.129,l,0x935b44,angulo)
    box(W/2,H+altura/2,.326-fondo*1.5,W,.156,l,0xa56a4c,-angulo)
    if(viejo){
      panel(W*.194,1.517,.027,W*.388,2.86,0x31588b,'estuco')
      panel(W*.461,1.093,.026,1.006,1.936,0xe0d5c4,'estuco')
      panel(W*.148,2.087,.043,1.064,1.611,0xebe5d8,'afiches')
    }else{
      band(2.877,.065,.124,0x997f65)
      panel(W*.857,1.765,.036,.44,.511,0x8b8171)
      panel(W*.857,1.788,.047,.212,.173,hierro)
    }
  }else{
    const n=Math.ceil(W/.203)
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n
      box(x,H+.085+altura/2,.326-fondo/2,.118,.144,l,i%4?0xb57352:0x945f41,angulo)
      box(x,H+.035,.342,.104,.059,.052,0x613929)
    }
    if(viejo){
      g.label('tigo',W*.274,2.588,.106,.991,.339,cal)
      garabato(g,.46*W,.662*W,1.922,0xa17755,.049)
    }else{
      for(let i=0;i<13;i++){
        const a=2*Math.PI*(i/13), x=W*.108, h=.697+g.r()*.548
        const d=.696,s=i%2?0x557259:0x688076
        g.quad([x-.064,.168,d],[x+.065,.168,d],[x+.618*Math.sin(a),h,d+.529*Math.cos(a)],[x+.437*Math.sin(a),h*.835,d+.438*Math.cos(a)],s)
      }
    }
  }
  for(const f of (viejo?[.248,.685]:[.278,.739]))vano(g,detalle,W*f,1.146,2.397,0x785342,'madera',viejo&&f===.248?0x57836d:f<.39?0xba5d4c:0xc1ab8e,.056)
}

function marmolHeiwa(g,detalle){
  const {W,box,panel,label}=g
  if(!detalle){
    zocalo(g,3.924,0x585450,'azulejos')
    for(const f of [.153,.787,.912]){
      const alto=f===.153?2.716:2.394
      panel(W*f,alto,.058,f===.153?1.923:.989,1.126,0xe4b263,'oficina')
      box(W*f,alto-.669,.131,f===.153?2.175:1.166,.119,.232,cal)
    }
    for(const f of [.123,.267,.359,.465,.541,.671,.905])box(W*f,3.88,.271,.513,.246,.514,cal)
    box(W*.814,3.854,.804,W*.287,1.102,1.081,0xeddebf)
    box(W*.819,6.676,1.909,.117,1.079,1.763,0xddccaf)
    box(W*.632,3.376,.181,1.869,.561,.334,0x397a93)
    panel(W*.154,.319,.109,W*.152,.423,0x7e796c,'baldosa')
    box(W*.152,.174,.31,W*.194,.117,.647,0xb2a79a)
    box(W*.626,.212,.217,W*.144,.189,.451,0xb3a397)
  }else{
    for(const f of [.776,.916]){
      rejas(g,W*f,2.263,.193,1.136,1.746,0xbb8c34)
      g.grille(W*f,2.562,.206,1.145,1.475,.242,0xd2ab63)
    }
    label('REPUESTOS',W*.632,3.373,.367,1.601,.235,cal)
    for(const [s,d,h,c] of [['IMPORTADORA',3.851,.176,0x7f4a3b],['HEIWA',3.571,.225,0x29776e]]){
      for(const lado of lados)label(s,W*.819+.071*lado,6.627+(d-3.701)*1.221,1.909,1.52,h,c,-lado*Math.PI/2)
    }
    const x=W*.814
    g.ring(x,3.867,1.358,.276,.002,.393,0x568a84,22)
    panel(x,3.863,1.362,.643,.586,0x568a84)
    label('IMPORTADORA',x,4.018,1.371,.931,.101,0xe0c09e)
    label('VENTA DE LLANTAS Y AUTOPARTES',x,3.445,1.358,W*.273,.087,0x365c66)
    label('HEIWA',x,3.804,1.372,1.087,.226,0xf8dfa4)
    for(const [a,t,u] of [[-.089,'YOKOHAMA','TOYO TIRES'],[.089,'MICHELIN','GOODYEAR']]){
      label(t,x+a*W,4.063,1.358,.967,.143,0x593e33)
      label(u,x+a*W,3.736,1.358,.975,.14,0x4e3d34)
    }
    box(W*.817,6.074,1.062,.051,.059,1.357,hierro)
    box(W*.817,7.282,1.065,.037,.024,1.681,hierro)
    for(let i=0;i<=11;i++){
      const x=W*.392+i*.204
      box(x,.106,.527,.198,.087,.921,i%3?0xbda68e:0xd5d2b6,.123)
    }
  }
  for(const [x,b,m,t] of [[.153,.155,'madera',0xe8b770],[.428,.183,'metal',0xca9244],[.629,.084,'madera',0xe0aa75],[.849,.078,'madera',0xe4b47b]]){
    vano(g,detalle,W*x,W*b,3.214,0x8b5b33,m,t)
    if(!detalle&&x===.153)panel(W*x,1.875,.137,1.695,1.214,0x96654a,'oficina')
  }
}

// Tres planos sucesivos de la casa de repuestos. La escalera junto a
// la medianera oriental sobresale una planta respecto del frente ancho.
function heiwaFlores(g,detalle){
  const {W,H,box,quad}=g
  marmolHeiwa(g,detalle)
  const rosa=0xd88770, y=4.164
  const tramos=[[0,.302,.267],[.302,.666,.794],[.666,1,1.134]]
  for(const [f,t,d] of tramos){
    const a=f*W,b=t*W,cima=H+(f===0?2.845:0)
    const frente=g.plano(a,d,b,d), w=frente.W
    if(!detalle){
      box((a+b)/2,(y+cima)/2,d/2-.01,b-a,cima-y,d,rosa)
      if(!f){
        box((a+b)/2,H+1.421,-2.108,b-a,2.85,4.23,rosa)
        quad([a,cima,d],[b,cima,d],[a,cima+1.245,d],[a,cima,d],rosa)
        g.line(a,cima+1.215,b,cima,d+.057,.105,0x9c6b47)
      }
      box((a+b)/2,cima-.064,d*.5,b-a,.105,d+.135,0xcaa98e)
      for(const h of [4.123,7.014,9.925])box((a+b)/2,h,d*.5,b-a,.303,d+.103,cal)
      if(f===.302){
        for(const h of [4.683,7.783,10.496]){
          frente.panel(w/2,h,.026,w*.531,.313,0x8e6553,'azulejos')
          frente.frame(w/2,h,.036,w*.551,.317,0xf2dbb4,.046,.061)
        }
        box(a+.458,H+.496,.109,1.162,1.096,1.32,0xa57561)
        ventana(frente,false,.491,H+.48,.836,.866,cal,'verde',.02,1)
      }
    }
    for(const h of (f===0?[5.917,8.958,11.998]:[5.917,8.958])){
      const piezas=f===.666?2:1
      for(let i=0;i<piezas;i++)ventana(frente,detalle,w*(i+.5)/piezas,h,(piezas===1?.826:.412)*w,1.313,cal,h===5.917?'verde':'visillo',.034,piezas===1?6:3)
    }
  }
}

function letreroViva(g,detalle,x,d,w,n){
  if(!detalle){
    g.box(x,4.751,d,w,.944,.113,0x3d9561)
    g.box(x,4.302,d+.008,w,.113,.132,0x294a66)
  }else{
    for(let j=0;j<n;j++){
      const u=x+w*((j+.5)/n-.5)
      g.ring(u-.035,4.774,d+.062,.209,.221,.126,0xbac67a,16)
      g.ring(u+.061,4.774,d+.066,0,0,.208,0x263e69,16)
      g.label('VIVA',u+.065,4.776,d+.078,.347,.094,0xe2e5c5)
    }
  }
}

function pinturaViva(g,detalle,x,b){
  if(!detalle){
    g.panel(x,1.807,.144,b,1.065,0x88a863,'baldosa')
    g.panel(x,2.401,.144,b*.446,.127,0x88a863,'baldosa')
    return
  }
  g.ring(x+b*.233,2.513,.149,0,0,.186,0xbf3e2f,14)
  g.label('V',x+b*.233,2.513,.161,.194,.157,cal)
  g.label('VIVA',x,1.835,.156,b*.757,.214,cal)
}

function frenteViva(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,.911,0x978e7c)
    for(let j=0;j<2;j++)panel(W*(j+.5)/2,2.368,.016,W/2,2.712,0xe5dfda,'baldosa')
    box(W/2,6.977,.177,W+.834,H-3.821,.727,teja)
    ladrillos(g,-.417,W+.417,3.958,H,.549)
    box(W/2,3.914,.228,W+.834,.229,.719,concreto)
    box(W/2,7.049,.236,W+.834,.354,.729,concreto)
    box(W/2,H-.088,.137,W+1.113,.161,1.259,0x857264)
    band(3.678,.201,.347,concreto)
    panel(W*.5,3.356,.094,W*.481,.479,0x4b4942)
  }else{
    for(let j=0;j<7;j++)box(W*(.282+j*.074),3.357,.111,.027,.476,.038,hierro)
  }
  pinturaViva(g,detalle,W*.861,W*.264)
  vano(g,detalle,W/2,W*.462,2.993,0x6b5d48,'cortinaMetal',0x7a8282,.081)
  for(const s of lados)for(const y of [6.019,8.94]){
    const x=W*.5+s*(W*.5-.021)
    ventana(g,detalle,x,y,.742,1.427,0x71362d,'cortina',.591,2)
    const perfil=g.plano(x+s*.44,.562,x+s*.44,-.113)
    ventana(perfil,detalle,.335,y,.578,1.398,0x773a31,'verde',s*.026,1)
  }
  letreroViva(g,detalle,W*.49,.667,1.819,2)
  letreroViva(g,detalle,-.689,.551,.829,1)
}

function escaleraViva(g,detalle,a,b){
  const {box}=g
  if(!detalle){
    const x=(a+b)/2
    box(x,11.607,-1.027,b-a,3.241,3.882,teja)
    ladrillos(g,a,b,10.009,13.234,.932)
    box(x,13.257,-1.143,b-a+.163,.087,4.677,concreto)
    box(x,10.097,.422,b-a,.242,1.062,concreto)
  }
  ventana(g,detalle,(a+b)/2,11.733,(b-a)*.648,1.491,0x7f3b31,'cortina',.996,3)
}

// Los dos lados largos del último predio tienen distinta modulación.
// El más corto, sobre Lira, da a tres rejas y a la caja de escalera.
function vivaFlores(g,detalle){
  if(g.p.ochava)return frenteViva(g,detalle)
  const {W,H,p,box,band,panel}=g
  const avenida=p.calle==='SARGENTO FLORES'
  const torre=avenida?.798*W:.184*W
  const base=3.918
  if(!detalle){
    zocalo(g,1.013,0x9d947f)
    ladrillos(g,0,W,1.118,base,.013)
    band(base,.23,.486,concreto)
    const u=avenida?.72:W-.72
    panel(u,2.391,.041,1.44,2.698,0xf5ede4,'baldosa')
    for(const f of avenida?[.284,.555,.771,.989]:[.012,.194,.461,.75]){
      box(f*W,2.018,.029,.147,3.791,.113,concreto)
    }
  }
  pinturaViva(g,detalle,avenida ? .72 : W-.72,1.351)
  escaleraViva(g,detalle,avenida?torre:0,avenida?W:torre)
  const divisiones=avenida?[[0,.289,.363],[.289,.553,.176],[.553,.799,.653],[.799,1,.338]]:[[0,.184,.087],[.184,.557,.692],[.557,.79,.421],[.79,1,.359]]
  for(const [u,v,d] of divisiones){
    const a=u*W,b=v*W,w=b-a,x=(a+b)*.5
    const altura=avenida&&u>.1&&v<.799?H-.209:H
    if(!detalle){
      box(x,(base+altura)/2,d*.5,w,altura-base,d,teja)
      ladrillos(g,a,b,base,altura,d+.008)
      for(const h of [3.986,7.003])box(x,h,d/2,w,.288,d+.058,concreto)
      box(x,altura-.011,d/2,w,.117,d+.479,0x88725c)
      if(u===0&&!avenida){
        panel(x,6.824,d+.067,w*.364,5.948,0x967c68,'verde')
        for(const s of [-1.5,-.5,.5,1.5])box(x+w*.148*s,7.103,d+.099,.085,6.179,.173,teja)
      }
    }else if(u!==0){
      box(a+.036,6.978,d+.137,.054,6.264,.076,0x938d7b)
      box(a+.172,3.877,d+.119,.299,.054,.076,0x938d7b)
    }
    if(u===0&&!avenida)continue
    const n=w>3.9?2:1
    for(let j=0;j<n;j++){
      const pos=a+w*(j+.5)/n
      ventana(g,detalle,pos,6.038,w/n*.646,1.409,0x783c2e,'cortina',d+.045,3)
      if(!avenida||v>.799||u===0)ventana(g,detalle,pos,8.919,w/n*.663,1.49,0x783c2e,'visillo',d+.038,3)
    }
    if(avenida&&v<=.799&&u>0)ventana(g,detalle,x,9.031,w-.19,1.394,0x76573c,'verde',d+.036,5)
  }
  for(const f of (avenida?[.191]:[.344,.646,.851])){
    const x=W*f,w=avenida?2.063:1.673
    ventana(g,detalle,x,2.518,w,1.964,hierro,'cortina',.061,3)
    if(detalle){
      rejas(g,x,2.511,.161,w,1.919,0x25282a)
      for(let j=0;j<12;j++)g.panel(x-w*.469+j*w*.085,2.49,.171,.031,1.941,0x282825)
    }
  }
  if(avenida){
    const t=W*.395
    if(!detalle){
      panel(t,2.307,.079,W*.268,2.338,0x8cadbd,'baldosa')
      panel(t,1.477,.187,1.932,2.591,0x8f7364,'abarrotes')
      panel(t,3.012,.211,2.077,.835,0x655c50,'cortinaMetal')
      box(t,.133,.263,2.137,.159,.667,0xb9674d)
      for(const [f,c] of [[.36,0x7ca445],[.414,0x2e548a]]){
        panel(W*f,1.396,.237,.543,.642,c)
        g.ring(W*f,2.239,.241,0,0,.222,c,12)
      }
    }else{
      for(const f of [.36,.414])g.label(f<.4?'VIVA':'tigo',W*f,2.243,.258,.345,.113,cal)
      box(t+.163,1.421,.228,.066,2.491,.103,0x694239)
    }
    for(const [f,t,c] of [[.65,'cortinaMetal',0x9b9482],[.891,'metal',0x8d3133]]){
      vano(g,detalle,W*f,W*.126,3.422,hierro,t,c)
      if(detalle&&t==='metal')rejas(g,W*f,1.911,.188,W*.128,3.091,hierro)
    }
  }else{
    vano(g,detalle,W*.074,1.097,2.646,0x66453b,'metal',0x8f342e)
    vano(g,detalle,W*.351,1.143,2.531,nogal,'madera',0xd6b689,.193)
    if(detalle){
      garabato(g,W*.861,W*.928,1.291,0x365d81,.104)
      g.frame(W*.078,3.283,.155,1.024,.643,concreto)
      panel(W*.078,3.282,.079,.999,.61,0x9eb3a9,'azulejos')
    }
  }
}

export const talleresFlores={gomaFlores,tallerAzulFlores,tejasFlores,heiwaFlores,vivaFlores}
