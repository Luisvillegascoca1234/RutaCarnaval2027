import { cal, lados, vano, zocalo } from './potosiNorteCasas'
import { guarda, letrasVerticales } from './potosiCasas'

const azul=0x193970, noche=0x1b2e40, oro=0x967544, rojo=0xb0282c, granito=0x955643
const arranque=4.126, pisos=7
const tricolor=[0xd92d34,0xffc82a,0x1a8748]

// El vidrio azul dobla por la ochava entre las dos hileras de
// miradores. Cada tercer travesaño coincide con una losa del edificio.
function cristal(g,detalle,x,b,d,n,batientes=false){
  const {H,panel}=g
  const y=arranque+.348,alto=H-.411-y
  if(!detalle){
    panel(x,y+alto/2,d,b,alto,noche)
    for(let i=0;i<pisos;i++){
      const c=i===1&&batientes?0x83adb9:i%2?0x5eafff:0x83baff
      panel(x,y+alto*(i+.5)/pisos,d+.022,b,alto/pisos-.041,c,'espejo')
    }
    return
  }
  for(let j=1;j<n;j++)panel(x-b/2+j*b/n,y+alto/2,d+.036,.034,alto,noche)
  const h=alto/(pisos*3)
  for(let i=1;i<3*pisos;i++){
    if(i%3===0)continue
    panel(x,y+i*h,d+.041,b,.023,0x34495b)
    if(!batientes||i%3!==2)continue
    const a=x-b/n*.5,u=b/n*.467,t=y+i*h-.016
    // Una hoja basculante por planta, las bisagras están arriba.
    g.quad([a-u,t,d+.052],[a+u,t,d+.052],[a+u,t-h+.062,d+.176],[a-u,t-h+.062,d+.176],i%2?0x285078:0x203d57)
    g.line(a-u,t-h+.044,a+u,t-h+.044,d+.179,.046,noche)
  }
}

// Las dos caras del mirador son oblicuas. Los alféizares blancos,
// paños de ladrillo jaspeado y dinteles se pliegan con las ventanas.
function saledizo(g,detalle,x,b){
  const {H,plano,box}=g
  const a=x-b/2,t=x+b/2,m=x-b*.084
  const alto=(H-arranque-.316)/pisos
  for(const v of [plano(a,.351,m,1.109),plano(m,1.109,t,.351)]){
    const w=v.W
    if(!detalle){
      v.band(arranque+.083,.163,.144,cal,-.086)
      v.band(H-.238,.292,.182,cal,-.059)
    }
    for(let i=0;i<pisos;i++){
      const y=arranque+i*alto
      if(!detalle){
        v.panel(w/2,y+alto/2,.014,w,alto,0xe4ded6,'piedra')
        v.panel(w/2,y+alto*.559,.053,w,alto*.583,0x6bacff,'espejo')
        v.band(y+alto*.259,.157,.143,cal,-.022)
      }else{
        v.panel(.028,y+alto*.559,.078,.055,alto*.59,noche)
        v.panel(w*.487,y+alto*.559,.077,.023,alto*.582,0x68757d)
        v.panel(w/2,y+alto*.829,.074,w,.042,noche)
        v.panel(w/2,y+alto*.863,.089,w,.105,cal)
        for(let k=0;k<5;k++)v.panel(.156+(k*1.527%1)*(w-.293),y+.084+(k%3)*.141,.03,.197,.097,k%2?0xc68c71:0xb1aaa1)
      }
    }
  }
  if(!detalle){
    for(const y of [arranque,H-.092])g.quad([a,y,.328],[t,y,.328],[m,y,1.149],[m,y,1.149],cal)
  }else{
    box(m,arranque-.018,.724,.306,.055,.313,oro)
    box(m,arranque-.049,.724,.247,.018,.259,cal)
  }
}

function cortinaDorada(g,detalle,x,b){
  const {panel,box}=g
  if(!detalle){
    panel(x,1.817,.073,b,3.283,0xf9f7ef,'cortinaMetal')
    panel(x,3.549,.078,b,.232,granito)
    panel(x,3.846,.078,b,.338,0xcadadc,'espejo')
    box(x,.217,.218,b+.141,.136,.429,granito)
    return
  }
  const n=Math.max(4,Math.round(b/.349))
  for(let i=0;i<=n;i++){
    const a=x-b/2+i*b/n
    panel(a,1.577,.145,.037,2.594,oro)
    if(i===n)continue
    const c=a+.5*b/n
    for(const y of [.738,1.55,2.401]){
      g.ring(c,y,.146,b/n*.448,.114,.016,oro,8)
      for(const s of lados)g.line(c,y+.112,a+(s+1)*b/n/2,y+.392,.149,.019,oro)
    }
  }
  for(const y of [.318,.572,1.398,2.255,2.853])panel(x,y,.152,b,.035,oro)
}

function imprenta(g,detalle){
  const {W,box,panel,label}=g
  const x=W*.559
  const puerta=W*.34
  vano(g,detalle,W*.139,3.107,3.459,granito,'cortinaMetal',0xf4f4ed,.078)
  vano(g,detalle,puerta,1.533,2.724,oro,'oficina',0xc3cbcc,.057)
  vano(g,detalle,x,1.937,2.794,oro,'afiches',0x98b5d2,.079)
  cortinaDorada(g,detalle,W*.756,W*.154)
  if(!detalle){
    panel(W*.139,3.76,.105,3.11,.328,0xe7c486,'cristal')
    box(x,3.351,.315,2.878,.974,.588,rojo)
    box(puerta,3.115,.329,2.078,.098,.771,0x514947,.335)
    return
  }
  box(puerta,1.502,.153,.061,2.653,.061,oro)
  box(x,1.54,.166,.069,2.749,.069,noche)
  panel(x,2.594,.23,1.906,.498,cal,'cortinaMetal')
  for(const s of lados){
    for(let j=0;j<3;j++)box(x+s*(.948+j*.059),1.451,.228,.034,2.669,.114,oro)
    const a=x+s*1.519
    panel(a,1.89,.071,.634,1.962,azul)
    letrasVerticales(g,s<0?'TARJETAS':'SELLOS',a-.142,1.867,.084,1.695,.216)
    letrasVerticales(g,s<0?'RECIBOS':'DE GOMA',a+.142,1.867,.084,1.695,.216)
    const b=W*.139+s*.77
    g.ring(b,2.697,.149,.161,.161,.034,rojo)
    label('E',b,2.701,.16,.166,.213,noche)
    g.line(b-.134,2.83,b+.134,2.564,.17,.041,rojo)
  }
  g.frame(x,3.351,.645,2.811,.931,cal,.037,.062)
  guarda(g,'IMPRENTA AIKER',x,3.561,.626,2.622,.362,azul)
  label('Diseño Gráfico e Impresión',x,3.3,.633,2.465,.114,cal)
  for(let i=0;i<3;i++)panel(x,3.16-i*.069,.637,2.453-i*.36,.026,0xf7c7ae)
}

function torreAiker(g,detalle){
  const {W,H,box,panel,band,p}=g
  const ochava=p.ochava,lado=p.lateral
  const alto=H-arranque
  if(!detalle){
    zocalo(g,.621,granito,'cemento')
    band(2.878,.146,.023,granito)
    band(arranque+alto/2,alto,.307,0xe1d9c9)
    g.mosaico(W/2,arranque+alto/2,.316,W,alto,0xf3eae3,'piedra',1.239,.996)
    for(const [y,h,d,c] of [[arranque+.091,.184,.506,cal],[H-.176,.241,.57,cal],[H+.033,.127,.493,0xb2a18e]]){
      const a=ochava||lado?-d*.412:0,b=ochava||!lado?W+d*.412:W
      g.plano(a,0,b,0).band(y,h,d,c)
    }
  }else{
    for(let a=.113;a<W;a+=.227)g.ring(a,2.877,.031,.072,.05,.017,0xd5a05c,6)
  }

  // La cara corta tiene su propia persiana de tijera y tres gradas.
  if(ochava){
    cortinaDorada(g,detalle,W/2,W*.766)
    cristal(g,detalle,W/2,W+.337,.422,4,true)
    if(!detalle){
      box(W/2,H+.319,-.571,W*.868,.786,1.737,0xae7850)
      box(W/2,H+.768,-.574,W*.937,.147,1.963,cal)
      box(W/2,.137,.329,W*.842,.13,.624,granito)
      box(W/2,.28,.143,W*.79,.127,.247,0xad7e65)
    }
    return
  }
  const ancho=lado?W*.343:W*.178
  const borde=lado?ancho:W-ancho
  cristal(g,detalle,lado?ancho/2-.081:W-ancho/2+.081,ancho+.162,.421,3)
  if(!detalle){
    for(const f of lado?[.35,.409,.897,.978]:[.02,.601,.646,.782,.813]){
      box(f*W,arranque+alto/2,.432,.243,alto+.541,.472,cal)
    }
    panel(borde+(lado?.226:-.233),arranque+alto/2,.337,.385,alto-.343,0x6ca4df,'espejo')
  }
  saledizo(g,detalle,W*(lado?.653:.715),W*(lado?.381:.118))
  if(lado){
    cortinaDorada(g,detalle,W*.581,W*.348)
    vano(g,detalle,W*.891,1.093,2.581,granito,'libros',0xb8b19f,.098)
    if(!detalle)panel(W*.247,1.896,.079,W*.211,2.514,0xf5f3e6,'cortinaMetal')
    return
  }
  imprenta(g,detalle)
  cristal(g,detalle,W*.384,W*.106,.353,2)
  const paso=(alto-.316)/pisos
  for(let j=0;j<pisos;j++){
    const y=arranque+(j+.576)*paso
    for(const [f,b,h] of [[.158,.229,1.669],[.526,.073,j===0?1.673:.695]]){
      const x=W*f
      if(!detalle){
        panel(x,y,.346,W*b,h,0x79afff,'espejo')
        box(x,y-h/2-.056,.412,W*b+.222,.118,.184,cal)
      }else{
        g.line(x,y-h/2,x,y+h/2,.374,.037,noche)
        if(f<.2)panel(x,y+.657,.371,W*b,.046,noche)
      }
    }
  }
  if(!detalle){
    const punta=W*.468
    for(const v of [g.plano(.419*W,.371,punta,.931),g.plano(punta,.931,.513*W,.371)]){
      cristal(v,false,v.W/2,v.W,.009,1)
      v.band(H-.093,.216,.094,cal)
    }
    box(punta,4.614,.534,.75,.077,.396,cal)
    box(punta,H+.163,.546,.763,.39,.421,cal)
    box(W-.42,13.078,.482,.039,1.059,.059,noche)
    g.flag(W-.433,13.269,.649,1.039,.691,tricolor)
  }
}

export const imprentaAiker={torreAiker}
