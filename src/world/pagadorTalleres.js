import { ventana } from './carpinteria'
import { cal, hierro, lados, vano, garabato, zocalo } from './potosiNorteCasas'

const añil=0x25466c,rojo=0xb22529,bronce=0x98603f

// Torre de seis plantas contigua al chaflán de ladrillo de Herrera.
// Las ventanas del primer piso se quedan detrás del voladizo carmín.
function rojaTalleres(g,detalle){
  const {H,W,panel,box,band,quad}=g
  const carmin=0xb82837,metal=0x56423b,vuelo=.986
  if(!detalle){
    for(let i=0;i<4;i++)panel(W*(i+.5)/4,1.965,.012,W/4,3.774,0xb74f42,'azulejos')
    for(const y of [.831,2.464,3.289,3.584])band(y,.047,.036,0xe5d0af)
    panel(W/2,5.155,.018,W,2.796,carmin)
    box(W/2,(H+6.535)/2,vuelo/2,W,H-6.535,vuelo,carmin)
    band(3.828,.151,.173,0x947159)
    band(H-.124,.216,1.08,0x8f2330)
  }
  vano(g,detalle,W*.731,W*.408,3.095,0x7c4938,'cochera',0xd4d0c6,.053)
  vano(g,detalle,W*.243,W*.335,3.095,0x864c37,'cortinaMetal',0xc7c8be,.053)
  for(const s of lados){
    const x=W*(.5+s*.255), b=W*.416
    ventana(g,detalle,x,5.178,b,2.483,metal,'espejo',.062,3)
    for(let j=0;j<4;j++){
      const y=6.769+(j+.488)*(H-6.869)/4
      ventana(g,detalle,x,y,b-.153,1.708,metal,'cortina',vuelo+.041,4)
      if(!detalle)box(x,y-.937,vuelo+.168,b+.076,.11,.371,0xb9a9a0)
    }
    if(detalle){
      // Casetones pintados en la cara inferior del segundo piso.
      for(const [i,c] of [0xf8d898,carmin,0xeac07c,0x974239].entries()){
        const y=6.515-i*.007,w=b*(.567-.039*i),a=.041*i
        quad([x-w,y,.018+a],[x+w,y,.018+a],[x+w,y,.958-a],[x-w,y,.958-a],c)
      }
    }
  }
  const medianera=g.plano(-.014,-g.p.fondo,-.014,0)
  for(const y of [8.154,11.384,14.614,17.844]){
    ventana(medianera,detalle,8.717,y,.79,2.066,metal,'visillo',.034,1)
    if(!detalle)for(let i=0;i<3;i++)medianera.panel(5.352+i*.561,y+.229,.028,.395,1.095,0xa68a73,'cristal')
  }
  if(detalle)for(let j=0;j<4;j++){
    const x=W*.547+.608*j
    g.line(x,.264,x+.504,.817,.201,.052,0x9b9f96)
  }
}

function tapiaTalleres(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    for(let i=0;i<3;i++)panel(W*(i+.5)/3,H*.5,.01,W/3,H,0xe0a18a,'ladrillo')
    for(const f of [.087,.257,.944])box(f*W,H*.5,.05,.234,H+.168,.16,0x978b78)
    panel(.606*W,1.584,.086,W*.616,2.94,0x8a4c3b,'cochera')
    g.band(H-.053,.091,.142,0x918777)
  }else{
    g.panel(.608*W,2.238,.111,.433,.683,cal)
    g.label('E',.608*W,2.248,.119,.291,.377,hierro)
    g.line(.608*W-.176,2.039,.608*W+.176,2.443,.131,.045,rojo)
  }
}

function adobeTalleres(g,detalle){
  const {W,H,panel,band}=g
  if(!detalle){
    zocalo(g,.812,0x9e8b71)
    band(H-.173,.214,.298,0xb79874)
    band(H-.622,.082,.148,0xb69b7a)
    band(.962,.113,.089,0xa69071)
    panel(W*.272,2.323,.029,W*.419,.836,0xd3c7af,'cemento')
  }else{
    garabato(g,W*.126,W*.676,1.302,0x748181,.049)
    garabato(g,W*.878,W-.072,1.449,0x554539,.052)
    g.label('VOLANTES',W*.271,2.474,.053,W*.319,.209,0x64514c)
    g.label('PARA CAMIÓN',W*.271,2.155,.056,W*.366,.202,0x73423d)
  }
  vano(g,detalle,W*.791,1.356,3.169,0x704538,'madera',0xae7163)
}

function tablero(g,x,ancho,d){
  const {box,panel,ring}=g
  box(x,1.112,d,ancho,1.861,.083,0xebe8d9)
  for(const s of lados)box(x+s*ancho*.406,.679,d-.076,.045,1.247,.054,hierro)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const a=x+(i-1)*ancho*.28,y=1.82-j*.309
    ring(a,y,d+.053,.054,.052,.046,hierro,7)
    if((i+j)%2)panel(a,y-.076,d+.058,.038,.189,hierro)
  }
  for(let i=0;i<5;i++)panel(x+(i-2)*ancho*.173,.647,d+.051,.033,.548,i%2?rojo:hierro)
}

function leonImport(g,detalle){
  const {W,H,box,panel,label}=g
  const hueso=0xe4d7be,franja=0x998f7f
  const anuncios=['P&G','LEÓN IMPORT','MEGAPARTES NINA','REPUESTOS']
  if(!detalle){
    for(let i=0;i<8;i++)panel(W*(i+.5)/8,2.114,.011,W/8,4.117,hueso,'azulejos')
    box(W/2,5.98,.17,W,4.039,.367,hueso)
    for(const y of [4.28,H-.206])g.band(y,.085,.458,franja)
    for(const x of [W*.211,W*.443])box(x,2.09,.174,.224,3.993,.291,hueso)
  }
  for(let i=0;i<4;i++){
    const x=W*(.104+i*.216),b=W*.206
    const f=i===0?.213:i===1?.667:.8
    if(!detalle){
      box(x,6.09,f/2,b+.024,3.84,f,hueso)
      box(x,4.412,f,b+.074,.128,.106,franja)
      panel(x,1.563,.054,b-.571,2.829,i?cal:0xcac1ad,i?'repuestos':'cortinaMetal')
      panel(x,3.657,.044,b-.398,.389,0x645957,'espejo')
      panel(x,i?3.172:3.526,.115,b-.176,i?.333:.867,[0xdf8e45,cal,0x35608a,añil][i])
    }else{
      g.frame(x,1.563,.169,b-.571,2.829,0x856c54,.067,.132)
      label(anuncios[i],x,i?3.175:3.436,.179,b-.336,i?.229:.451,i===0?rojo:i===1?hierro:cal)
      if(!i){
        label('AUTOREPUESTOS',x,3.784,.181,b-.723,.157,cal)
        panel(x,2.535,.066,b-.597,.675,añil)
        label('P&G',x,2.548,.082,b-.723,.424,0xf6cf76)
        for(let j=0;j<3;j++)for(let k=0;k<3;k++)
          g.ring(x+(j-1)*.633,1.898-.486*k,.076,.134,.133,.068,(k+j)%2?rojo:añil)
      }
    }
    ventana(g,detalle,x,6.362,b-.094,2.065,0x49413c,'espejo',f+.035,3)
  }
  ventana(g,detalle,W*.928,6.371,W*.118,2.052,0x4b4438,'espejo',.411,2)
  vano(g,detalle,W*.924,W*.126,2.893,0xac977a,'cochera',0xd7c9a6)
  if(detalle){
    tablero(g,W*.248,.897,.527)
    tablero(g,W*.427,1.05,.621)
    tablero(g,W*.657,.975,.427)
    for(let i=0;i<3;i++)box(W*.181,.362+.419*i,.439,.456,.41,.384,0xb38251)
  }
}

function toyoJapan(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    g.band(3.581,.12,.587,0x659486)
    g.band(H-.142,.184,.399,cal)
    panel(W/2,1.817,.058,W,3.377,0xd39f32)
    panel(W/2,3.033,.083,W,.876,0x47534d)
    panel(W*.512,1.364,.109,W*.394,2.396,cal,'repuestos')
    panel(W*.242,1.996,.093,W*.134,.965,0xd04b37)
    box(W*.512,2.529,.104,W*.414,.354,.161,0x8b3f34)
  }else{
    label('TOYO JAPAN',W/2,3.048,.129,W-.26,.591,0xe8d3a7)
    label('AUTOMOTIVA BOLÍVAR',W/2,2.54,.194,W-.926,.174,cal)
    for(const [j,t] of ['NISSAN','ACCESORIOS','AMORTIGUADORES','BOSCH'].entries()){
      const y=2.149-j*.357
      panel(W*.846,y,.089,W*.259,.269,j%2?0xe2b149:0x3a5482)
      label(t,W*.846,y,.101,W*.221,.111,j%2?rojo:cal)
    }
    garabato(g,.217,W*.308,.483,0x6d5e47,.132)
  }
  ventana(g,detalle,W*.502,5.519,W*.899,1.498,0x6a665d,'visillo',.143,6)
}

function rocomin(g,detalle){
  const {W,H,panel,box,label,band}=g
  if(!detalle){
    zocalo(g,3.137,0xae9b89,'piedra')
    for(const y of [3.282,6.415,H-.137])band(y,.154,.562,0xc1b8a0)
    for(const f of [.029,.501,.969])box(f*W,(H+3.32)/2,.143,W*.058,H-3.31,.321,0xda816a)
    panel(.291*W,1.554,.053,W*.357,2.851,0x755447,'porton')
    panel(.626*W,1.555,.057,W*.17,2.837,cal,'repuestos')
    panel(.834*W,1.797,.059,W*.178,1.761,cal,'repuestos')
    for(const x of [.614,.831])panel(x*W,2.883,.095,W*.191,.298,cal)
    panel(.604*W,3.559,.589,1.697,.82,0xe4e5d3)
  }else{
    for(const x of [.614,.831])label('ROCOMIN',x*W,2.885,.107,W*.185,.171,añil)
    for(const [j,a] of ['RETENES','RODAMIENTOS'].entries()){
      const x=W*(j?.724:.522),h=j?.17:.252
      panel(x,1.49,.117,.235,2.28,cal)
      for(const [i,t] of [...a].entries())label(t,x,2.401-i*h,.133,.161,h*.781,añil)
    }
    label('ROCOMIN',.604*W,3.784,.601,1.432,.188,añil)
    label('FINO',.604*W,3.454,.604,.938,.246,añil)
  }
  for(let i=0;i<2;i++)for(const s of lados){
    const x=W*(.5+s*.235),y=3.931+3.107*i
    if(!detalle)panel(x,y,.228,W*.416,1.021,0xa89882,'piedra')
    ventana(g,detalle,x,y+1.456,W*.406,1.647,bronce,'visillo',.273,6)
  }
}

// San Silvestre. Los dos pequeños frontones forman parte de los
// miradores salientes. Las ventanas laterales bajan en dos escalones.
function sanSilvestre(g,detalle){
  const {W,H,box,panel,quad,line,label}=g
  const crema=0xf2e4ce,rosa=0xd3a591,cafe=0x724535
  if(!detalle){
    box(W/2,H-.777,.139,W,1.553,.348,rosa)
    g.band(H-.082,.137,.492,0xb38672)
    zocalo(g,.633,0xad8c75)
    panel(W*.719,1.517,.035,W*.18,2.677,cal,'repuestos')
    panel(W*.719,2.915,.082,W*.186,1.073,cal)
    panel(W*.575,2.05,.042,W*.097,2.551,0x5ba5ba)
    panel(W*.575,1.511,.063,W*.095,1.278,cal,'repuestos')
    panel(W*.917,1.538,.02,W*.108,2.782,0xa1714d,'porton')
  }else{
    const eje=W*.388
    g.arch(eje,2.968,.15,1.297,.505,.081,crema,0x59413b,14,.072)
    for(let i=1;i<8;i++)line(eje,2.97,eje+1.281*Math.cos(i*Math.PI/8),2.97+.485*Math.sin(i*Math.PI/8),.133,.043,crema)
    label('AUTOMOTRIZ',W*.719,3.193,.098,W*.172,.25,añil)
    label('SAN SILVESTRE',W*.719,2.92,.099,W*.181,.244,añil)
    label('REPUESTOS EN GENERAL',W*.719,2.608,.1,W*.167,.134,añil)
    label('SAN',W*.575,2.98,.084,W*.067,.191,cal)
    label('SILVESTRE',W*.575,2.706,.084,W*.086,.164,cal)
  }
  vano(g,detalle,W*.388,W*.16,2.805,cafe,'cochera',0xa56d47)
  vano(g,detalle,W*.131,W*.173,2.851,cafe,'cochera',0xa87955)
  for(const s of lados){
    const x=W*(.5+s*.112), b=W*.193
    if(!detalle){
      box(x,5.913,.439,b,4.364,.862,crema)
      box(x,H-.794,.51,b,1.432,.822,rosa)
      for(const k of lados){
        const a=x+k*b*.5
        line(a,H-.1,x,H+.333,.98,.131,0xaa7c67)
        quad([a,H-.123,.924],[x,H+.323,.924],[x,H-.102,.924],[a,H-.161,.924],rosa)
        line(a,6.811,x,7.264,.983,.135,0xa07d61)
        quad([a,6.806,.93],[x,7.253,.93],[x,6.593,.93],[a,6.526,.93],crema)
      }
      g.round(x-b*.517,.242,3.773,.417,.162,0xd7b49d)
      for(const y of [.286,3.711])g.round(x-b*.517,y-.082,y+.082,.417,.236,cal)
    }
    ventana(g,detalle,x,5.456,b*.654,2.155,cafe,'visillo',.938,3)
    for(let i=0;i<2;i++){
      const u=W*(.5+s*(.273+i*.124))
      ventana(g,detalle,u,5.594+.17*i,W*.116,2.071-.315*i,cafe,'visillo',.132,3)
    }
  }
}

function almacenTalleres(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    zocalo(g,.719,0x9b968c,'cemento')
    band(H-.11,.131,.23,0xb79672)
    band(3.622,.091,.128,0xc4b09a)
    panel(W*.523,1.843,.033,1.044,3.325,0x2a539a)
    panel(W*.783,1.384,.035,W*.171,2.55,cal,'repuestos')
    panel(W*.388,1.367,.039,W*.162,2.383,0x775050,'malla')
    box(W*.698,2.157,.138,.184,1.278,.254,0xad6349)
  }else{
    g.label('tigo',W*.522,2.652,.064,.881,.326,cal)
    for(const j of [0,1,2])box(W*.874,.352+.418*j,.387,.688,.408,.551,0xc7a375)
    g.grille(W*.188,1.709,.121,W*.289,2.942,.391,hierro)
  }
  vano(g,detalle,W*.188,W*.303,3.075,0x5c615b,'cochera',0xb2b6ad)
}

function sanCristobal(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    box(W/2,H-1.883,.496,W,3.731,.998,0xe4e0cd)
    for(let i=0;i<3;i++)panel(W*(.586+i*.165),2.027,.036,W*.164,3.898,0xc6a48b,'azulejos')
    panel(W*.835,2.973,.114,W*.223,.291,cal)
    panel(W*.59,2.583,.069,W*.17,.417,0x674036,'malla')
    panel(W*.835,1.481,.081,W*.226,2.609,0xf2f2e5,'repuestos')
    box(.45*W,6.354,.576,W*.9,.17,.947,0x908672)
  }else{
    g.label('SAN CRISTÓBAL',W*.835,2.975,.133,W*.2,.17,rojo)
    g.panel(W*.718,1.971,.136,.449,.711,cal,'afiches')
  }
  for(const [x,b,material,c] of [[.591,.174,'cochera',0x744235],[.352,.19,'porton',0xa16e45],
    [.184,.104,'cortinaMetal',0x70594e],[.077,.072,'madera',0x746550]])
    vano(g,detalle,W*x,W*b,2.777,0x705443,material,c,.049)
  for(let i=0;i<4;i++){
    ventana(g,detalle,W*(i+.5)/4,5.058,W*.218,1.959,0x876b52,'visillo',.111,4)
    ventana(g,detalle,W*(i+.5)/4,H-1.862,W*.174,1.926,0x897462,'visillo',1.015,4)
  }
}

function asuncion(g,detalle){
  const {W,H,panel,band,box,label}=g
  const verde=0x286143,oro=0xe0ae34
  if(!detalle){
    band(H-.131,.182,.622,verde)
    band(3.728,.412,.362,verde)
    band(3.494,.102,.389,oro)
    panel(W*.434,1.549,.019,1.476,2.772,cal,'oficina')
    panel(W*.531,3.624,.38,W*.823,1.115,oro)
    panel(W*.531,4.098,.393,W*.823,.214,verde)
    for(const s of lados){
      const a=W*.434+s*.941
      box(a,1.585,.208,.209,2.918,.257,oro)
      g.line(a,2.965,W*.434+s*.492,3.357,.285,.116,oro)
      panel(W*(.875+s*.079),1.983,.042,1.365,1.821,cal,'oficina')
      panel(W*(.875+s*.079),2.452,.058,1.365,.932,0xe9e7d9,'cortinaMetal')
    }
    box(W*.875,1.036,.098,W*.232,.086,.267,oro)
  }else{
    label('COOPERATIVA DE AHORRO Y CRÉDITO',W*.527,4.1,.41,W*.676,.142,cal)
    label('ASUNCIÓN',W*.541,3.627,.414,W*.549,.53,verde)
    label('NUESTRO COMPROMISO ES TU CRECIMIENTO',W*.544,3.201,.411,W*.62,.092,verde)
    g.ring(W*.193,3.608,.401,.287,.326,.062,verde)
    label('50',W*.193,3.604,.419,.392,.227,verde)
  }
  vano(g,detalle,W*.18,W*.263,2.886,cal,'cochera',0xe7e7df)
  for(let j=0;j<3;j++)ventana(g,detalle,W*(j+.5)/3,5.609,W*.276,2.071,0x6e5744,'visillo',.167,5)
}

export const talleresPagador={
  rojaTalleres,tapiaTalleres,adobeTalleres,leonImport,toyoJapan,rocomin,sanSilvestre,
  almacenTalleres,sanCristobal,asuncion,
}
