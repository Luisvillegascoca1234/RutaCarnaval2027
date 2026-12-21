import { cal, hierro, vano, garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'

const tinto=0x8f454c, granate=0x612629, crema=0xece1c9, pardo=0x624033

// Hilada de piezas rojas con juntas claras. El zócalo continúa por
// las tres caras del almacén y por debajo de la vivienda contigua.
function guardapolvo(g,detalle){
  const {W,panel}=g
  if(!detalle){
    panel(W/2,.541,.028,W,.873,tinto)
    g.band(1.003,.063,.048,cal)
  }else{
    const n=Math.ceil(W/.719)
    for(let i=1;i<n;i++)panel(W*i/n,.531,.033,.039,.871,cal)
  }
}

function hojas(g,detalle,x,b,h){
  vano(g,detalle,x,b,h,crema,'madera',0xbd6354,.063)
  if(!detalle)return
  const n=Math.max(2,Math.round(b/.719))
  for(let j=0;j<n;j++){
    const a=x-b/2+b*(j+.5)/n
    g.box(a,1.226,.115,b/n-.038,2.131,.067,granate)
    for(let k=0;k<5;k++){
      const y=.381+k*.418
      g.frame(a,y,.161,b/n-.168,.287,0x814033,.035,.06)
      g.panel(a,y,.153,b/n-.176,.281,0x793737)
    }
    g.panel(a,2.269+(h-2.121)/2,.121,b/n-.056,h-2.139,0x39262a,'cristal')
  }
}

function hualPagador(g,detalle){
  const {p,W,H,box,label,panel,ring,line}=g
  guardapolvo(g,detalle)
  if(!detalle){
    g.band(H-.883,.107,.099,0xbca78b)
    g.band(H-.8,.065,.123,0xe3d8c1)
    g.band(H-.014,.08,.061,0xd8c4a6)
  }
  if(p.ochava){
    const x=W/2
    vano(g,detalle,x,1.833,2.586,crema,'porton',0xb46655,.071)
    if(detalle){
      g.frame(x,1.478,.194,1.967,2.681,0xc4aa85,.184,.151)
      box(x,1.407,.119,1.736,2.459,.043,0x602b27)
      for(let i=-5;i<=5;i++)panel(x+i*.154,1.407,.151,.017,2.462,0x7c4435)
      panel(x,.894,.156,1.732,.028,0x432922)
      for(const s of [-1,1])panel(x+s*1.044,1.188,.201,.145,1.924,tinto)
      box(x+.732,1.277,.172,.065,.117,.054,0xcad1c8)
    }
    return
  }
  const pag=p.calle==='PAGADOR'
  const a=W*(pag?.207:.466)
  if(!detalle){
    panel(a,1.887,.039,1.127,1.282,0x402e30)
    panel(a,1.843,.054,1.053,1.167,0x7e4343,'madera')
  }else{
    g.frame(a,1.889,.103,1.072,1.234,pardo,.044,.091)
    panel(a,1.886,.077,.041,1.176,0x4f3b39)
    panel(a,1.886,.078,1.063,.037,0x4f3b39)
  }
  if(pag){
    const x=W*.741
    vano(g,detalle,x,1.411,2.464,cal,'porton',0xbd6753,.062)
    if(!detalle){
      box(x,2.992,.123,2.128,.913,.244,0xe2d3ae)
      return
    }
    for(const s of [-1,1])box(x+s*.761,1.462,.107,.156,2.491,.148,cal)
    label('HU-',x-.32,3.202,.268,.79,.274,0xab3034)
    label('AL',x+.385,3.202,.268,.571,.274,0x394681)
    panel(x,2.831,.257,1.476,.337,0xb52e32)
    label('Autoparts',x,2.829,.267,1.248,.233,cal)
    garabato(g,.284*W,.504*W,1.407,0xb36965,.058)
    return
  }
  if(!detalle)return
  garabato(g,.121,W*.318,1.253,0x403e40,.042)
  // Corazón alado pintado sobre el retorno de Caro.
  const x=W*.762, y=1.911
  for(const [d,c,w] of [[.045,0x3a484e,.078],[.054,0x93c3cc,.029]]){
    for(const s of [-1,1]){
      for(let j=0;j<3;j++){
        const a=x+s*(.344-j*.048),b=x+s*(1.009-j*.149)
        line(a,y+.212-j*.215,b,y+.227-j*.205,d,w,c)
        line(b,y+.227-j*.205,b+s*.152,y+.367-j*.211,d,w,c)
      }
      const centro=x+s*.205
      g.arch(centro,y+.165,d,.206,.207,w,c,null,8,.001)
      line(x+s*.435,y+.165,x,y-.42,d,w,c)
    }
  }
  ring(x,y,.061,.056,.074,.027,hierro,8)
}

function casaCaroHual(g,detalle){
  const {W,H,box,panel}=g
  guardapolvo(g,detalle)
  const b=.485*W
  if(!detalle){
    box(b/2,(H+3.427)/2,.406,b,H-3.427,.812,0xeedbcf)
    box(b/2,3.433,.495,b+.071,.171,.947,crema)
    box(b/2,H+.184,.366,b,.46,1.068,crema)
    box(b/2,H+.389,-1.134,b+.058,.104,5.187,0x95816b,.066)
    box((W+b)/2,H-.031,-1.807,W-b,.099,5.011,0xa08f7c,.058)
    g.band(H-.214,.203,.361,crema)
  }
  hojas(g,detalle,b*.514,3.546,2.763)
  for(const f of [.628,.853]){
    ventana(g,detalle,W*f,1.989,W*.193,1.772,pardo,'visillo',.059,3)
    if(detalle)g.grille(W*f,1.989,.184,W*.189,1.741,.391,hierro)
  }
  for(let j=0;j<2;j++){
    ventana(g,detalle,b*.558,5.804+3.207*j,b*.618,1.658,pardo,'visillo',.872,4)
    ventana(g,detalle,W*.719,5.278+3.164*j,W*.244,1.585,pardo,'visillo',.039,4)
  }
  if(detalle){
    for(let i=0;i<8;i++)for(const [x,y,d] of [[.211,H+.341,1.287],[b+.23,H-.112,.627]]){
      box(x+i*b/8,y,d,.072,.087,.448,pardo,.061)
    }
    panel(b+.303,2.496,.078,.419,.193,0xbdb5a1)
  }
}

export const retornoCaro={hualPagador,casaCaroHual}
