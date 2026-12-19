import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { banderola } from './localesCentro'
import { rotonda } from './esquinaCircular'
import { cal, hierro, nogal, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { tangente } from './aldanaPotosi'

const losa=0xb7ab9a,marino=0x283661,franja=0xe5ceac,agua=0x397c85
const azul=0x287aa8

function vidrio(g,detalle,x,y,d,b,h,n,tono=0x799ca2){
  const {panel}=g
  if(!detalle){
    panel(x,y,d,b,h,tono,'espejo')
    for(const s of lados)panel(x+b*.412*s,y,d+.013,b*.171,h,0x508389,'verde')
    return
  }
  for(let j=0;j<=n;j++)panel(x+b*(j/n-.5),y,d+.024,.031,h,0x2a4248)
  panel(x,y+h*.311,d+.025,b,.031,0x30454c)
}

// En el edificio a medio terminar las dos plantas superiores aún muestran
// el esqueleto del hormigón; los paños cerrados ya reflejan el cielo.
function obraVidrioAldana(g,detalle){
  const {W,H,box,panel,band}=g
  const n=3,b=W/n
  for(let i=0;i<n;i++){
    const a=(i+.5)*b
    if(!detalle)box(i*b+.131,H/2,.028,.262,H,.244,losa)
    for(let j=0;j<6;j++){
      const y=(j+.5)*H/6
      if(!detalle){
        panel(a,y,.035,b-.231,H/6-.108,0xd7916e,'ladrillo')
        if(!i)band(y+H/12-.139,.262,.213,losa)
        if(j>=4) {
          panel(a,y+.156,.087,b-.887,1.78,0x463d35)
          if(i+j===6)panel(a,y+.156,.102,b-1.11,1.654,0x859496,'espejo')
        }
      }
      if(j===0){
        if(!detalle && i)panel(a,y,.078,b-.21,H/6,0xbaab9a,'piedra')
        vano(g,detalle,a,b*.694,2.814,0x965942,i?'cortinaMetal':'porton',i?0xdcc58e:0x754b43,.096)
      }else if(j<4){
        const vuelo=i===1?.768:.192
        if(!detalle){
          box(a,y,vuelo*.5,b-.834,2.723,vuelo,0x635344)
          box(a,y-1.327,vuelo*.5,b-.719,.189,vuelo+.157,losa)
        }
        vidrio(g,detalle,a,y,vuelo+.02,b-1.068,2.406,3,0x75939f)
      }
    }
  }
}

function dobleAldana(g,detalle){
  const {W,H,panel,box,band}=g
  const metal=0x48515e
  if(!detalle){
    zocalo(g,.543,0xaba28e)
    band(H-.078,.168,.198,metal)
    box(W/2,3.351,.458,3.703,.211,.958,metal,-.157)
    for(const s of lados)box(W/2+s*1.885,4.841,.353,.201,4.473,.826,metal)
  }
  vano(g,detalle,W/2,3.633,2.994,metal,'cochera',0x878985)
  ventana(g,detalle,W/2,5.301,2.873,1.641,metal,'visillo',.133,4)
  for(const s of lados) {
    const x=W*(.5+s*.334)
    if(!detalle)box(x,5.328,.327,W*.308,3.263,.674,0xd6d6cc)
    ventana(g,detalle,x,5.393,W*.217,1.768,metal,'visillo',.693,4)
    ventana(g,detalle,x,1.861,W*.173,1.584,metal,'visillo')
    vano(g,detalle,W*(.5+s*.191),.939,2.773,metal,'cortinaMetal',0x8c9297)
    if(detalle)g.grille(x,1.855,.132,W*.177,1.613,.457,metal)
    if(!detalle)panel(x,4.23,.71,.877,.226,metal,'malla')
  }
}

function bloquesAldana(g,detalle){
  const {W,H,panel,band}=g
  const n=14,paso=H/n
  if(!detalle){
    for(let i=0;i<n;i++){
      panel(W/2,(i+.5)*paso,.012,W,paso-.033,i%3===1?0x97947e:0x8e8774,'cemento')
      panel(W/2,i*paso,.023,W,.023,0xcdc7b4)
      for(let x=i%2?.564:1.12;x<W;x+=1.124)panel(x,(.5+i)*paso,.024,.024,paso,0xddd3bd)
    }
    for(const y of [3.443,6.47,H-.087])band(y,.198,.166,cal)
  }
  for(let i=0;i<5;i++){
    const x=W*(i+.5)/5
    if(i%2)vano(g,detalle,x,1.293,2.764,nogal,'madera',0xc68e80)
    else{
      ventana(g,detalle,x,2.102,1.128,1.211,nogal,'cortina',.041)
      if(detalle)rejas(g,x,2.102,.155,1.146,1.222,0x6e5141)
    }
    ventana(g,detalle,x,5.116,i%2?1.472:1.964,1.367,nogal,'visillo',.041,3)
    if(detalle&&i===2)rejas(g,x,5.112,.145,1.916,1.365,cal)
  }
}

function porvenirAldana(g,detalle){
  const {W,H,panel,band,box}=g
  if(!detalle){
    zocalo(g,.778,0x978675)
    const n=Math.ceil(W/1.913)
    for(let i=0;i<n;i++)panel((i+.5)*W/n,1.991,.031,W/n,2.163,0xc87456,'azulejos')
    band(H-.096,.192,.267,0xdfcdb3)
    box(W*.491,3.103,.36,1.841,.133,.765,0x846451)
  }else banderola(g,W*.552,3.648,'ALOJAMIENTO PORVENIR','oro',false,1.191)
  vano(g,detalle,W*.492,1.177,2.693,nogal)
  for(const s of lados){
    const x=W*(.489+s*.284)
    ventana(g,detalle,x,1.954,1.711,1.75,nogal,'visillo',.081)
    if(detalle)g.grille(x,1.948,.205,1.722,1.744,.413,hierro)
  }
}

function nombreNayjama(g,x,y,d){
  g.panel(x,y,d,1.339,.487,cal)
  g.label('RESTAURANT',x,y+.102,d+.022,1.238,.147,marino)
  g.label('NAYJAMA',x,y-.089,d+.023,1.226,.221,marino)
}

// Pórtico de Nayjama. El vuelo sobre el acceso descansa en dos fustes
// azules. El tramo hacia Aldana prolonga las cenefas hasta la escalera.
function nayjama(g,detalle){
  const {W,H,p,band,panel,box,round}=g
  const esquina=p.ochava, calle=p.calle==='ALDANA', estructura=esquina?.936:.539
  if(!detalle) {
    zocalo(g,3.215,0xd4c9b7,'azulejos')
    for(const y of [3.398,7.338,H-.312]){
      const d=y>5?estructura+.183:.269
      band(y,.548,d,franja)
      band(y-.351,.104,d+.074,0xeadac0)
      band(y+.328,.121,d+.037,0xf0dcbb)
      band(y+.033,.088,.038,agua,d)
    }
    band(H-.029,.164,estructura+.411,0xf7e7cb)
    band(H+.086,.117,estructura+.225,0xb9986e)
  }
  const tramo=(a,b)=>{
    const x=(a+b)/2,l=b-a
    if(!detalle){
      panel(x,1.771,.056,l-.194,2.848,0xb5c2bb,'verde')
      box(x,9.557,estructura/2,l,3.501,estructura,franja)
      for(const s of lados)box(x+s*(l/2-.138),5.35,.108,.278,3.47,.46,0xe0ceb0)
    }else{
      rejas(g,x,1.306,.273,l-.139,2.339,0xd1cec0)
      for(let j=0;j<4;j++)panel(x,.591+.433*j,.289,l-.118,.035,cal)
      for(const s of lados)box(x+s*(l/2-.066),1.718,.293,.069,3.187,.085,marino)
    }
    vidrio(g,detalle,x,5.383,.193,l-.522,3.118,Math.max(3,Math.round(l/1.175)))
    vidrio(g,detalle,x,9.571,estructura+.016,l-.171,3.33,Math.max(3,Math.round(l/1.071)),0x71a4a6)
  }
  if(esquina){
    tramo(0,W)
    if(!detalle){
      for(const s of lados)round(W*(.5+s*.338),.137,7.113,.537,.167,marino)
      g.arch(W/2,H+.481,.205,1.589,.778,.135,franja,0xe8aa54,24)
      box(W/2,H+.252,.112,3.36,.529,.172,franja)
    }else{
      nombreNayjama(g,W/2,3.108,.493)
      g.label('Nayjama',W/2,H+.668,.237,2.824,.531,0x8f453a)
    }
  }else if(calle){
    const a=W*.308,b=W*.514
    tramo(b,W*.766)
    tramo(W*.766,W)
    if(!detalle){
      for(const x of [a,b]){
        box(x,6.483,.389,.187,6.193,.788,franja)
        box(x,1.814,.201,.171,3.48,.377,marino)
      }
      panel(W*.198,2.135,.062,W*.155,1.118,0x8c9f8a,'verde')
      for(let k=0;k<4;k++){
        const x=a+(k+.5)*(b-a)/4
        box(x,7.56,.467,.147,7.953,.716,franja)
        g.line(x-.441,3.667,x,4.09,.835,.154,franja)
        g.line(x,4.09,x+.44,3.667,.835,.154,franja)
      }
    }else{
      rejas(g,W*.195,2.129,.16,W*.153,1.087,marino)
      nombreNayjama(g,W*.195,2.081,.192)
      g.label('NAYJAMA',W*.355,1.763,.198,1.225,.179,0xcfb68a)
    }
    vano(g,detalle,W*.357,1.411,2.861,marino,'madera',0x8e8269)
    for(const y of [5.39,9.506])vidrio(g,detalle,W*.154,y,.19,a-.359,3.049,4)
    vidrio(g,detalle,(a+b)/2,7.391,.359,b-a-.219,7.737,4)
  }else{
    for(let i=0;i<4;i++)tramo(W*i/4,W*(i+1)/4)
  }
}

// El punto Entel tiene cuatro bandas de cristal en la esquina. En los
// laterales de color salmón la caja de escalera sube una planta más.
function puntoEntelAldana(g,detalle){
  const {W,H,p,band,box,panel}=g
  const calle=p.calle==='ALDANA'
  const l=calle?W*.308:W*.427, centro=calle?l/2:W-l/2
  const ancho=W-l, eje=calle?l+ancho/2:ancho/2
  if(!detalle){
    band(.421,.644,.04,0xa89b89)
    box(eje,(H+3.318)/2,.205,ancho,H-3.318,.471,0xd57871)
    box(centro,H-1.621,.034,l,3.144,.148,0xe5d7c8)
    panel(centro,1.864,.121,l-.203,3.284,0xf5eee5,'celulares')
    box(centro,3.694,.523,l,.767,1.061,0xf5f4e7)
    box(centro,3.359,.554,l,.086,1.155,azul)
    for(let j=0;j<4;j++){
      const y=4.117+j*3.507
      box(centro,y+.363,.278,l,.734,.637,0xf4dfca)
      panel(centro,y+.364,.605,l,.039,0xcd8179)
    }
    box(centro,18.356,.316,l,.571,.623,0xe4d5c3)
  }else {
    g.label('punto',centro-.478,3.794,1.069,1.284,.419,0x3990a9)
    g.ring(centro+.629,3.773,1.081,.002,.002,.279,azul,23)
    g.label('entel',centro+.629,3.765,1.097,.473,.128,cal)
    g.label('www.entel.bo',centro-.478,3.492,1.071,1.026,.111,azul)
    rejas(g,eje,1.28,.349,ancho-.106,2.229,0xccc5ad)
    for(let j=0;j<4;j++)panel(eje,.295+j*.388,.355,ancho,.029,cal)
  }
  for(let j=0;j<4;j++)vidrio(g,detalle,centro,6.208+j*3.507,.492,l,2.818,3,0x6b99ac)
  const n=calle?2:1
  for(let j=0;j<n;j++){
    const x=eje+(j+.5-n/2)*ancho/n
    if(!detalle){
      for(const s of lados)box(x+s*(ancho/n*.5-.206),12.316,.452,.093,17.702,.096,cal)
      panel(x,1.655,.071,ancho/n-.11,2.998,0xb7c8bc,'cristal')
    }
    for(let i=0;i<5;i++) {
      const y=5.609+3.401*i
      if(!detalle){
        panel(x,y,.48,ancho/n*.578,1.631,0x648d97,'espejo')
        g.frame(x,y,.57,ancho/n*.579,1.649,0xe9d9bb,.093,.172)
      }
      if(detalle)panel(x,y,.54,.031,1.639,hierro)
    }
  }
}

function balconPagadorAldana(g,detalle){
  const {W,H,p,band,box,panel}=g
  const arco=p.curva?rotonda(g):null
  if(!detalle){
    if(arco){
      arco.losa(0,H,.004,p.color)
      arco.losa(.042,.632,.035,0x93816a)
      for(const y of [4.118,H-.162])arco.losa(y,.153,.208,cal)
    }else{
      zocalo(g,.624,0x968575)
      band(4.246,.165,.204,cal)
      band(H-.153,.181,.171,cal)
      for(let k=0;k<4;k++)panel(W*(.062+k*.284),H-.547,.016,.097,.753,cal)
    }
  }
  const n=arco?3:p.calle==='PAGADOR'?5:3
  for(let i=0;i<n;i++){
    const t=arco?tangente(g,arco,i*4,i*4+4,.048):g
    const x=arco?t.W/2:W*(i+.5)/n
    const b=arco&&i!==1?.416:1.036
    const h=arco&&i!==1?2.026:2.603, y=arco&&i!==1?6.525:6.239
    ventana(t,detalle,x,y,b,h,nogal,'cortina',.074)
    if(!detalle)t.frame(x,y,.172,b,h,cal,.105,.107)
    if(arco&&i!==1)continue
    if(detalle)t.railing(x,4.921,.354,b+.13,.838,0x693c33,true)
    if(!arco){
      if(i%2===0)vano(g,detalle,x,1.23,3.084,cal)
      else ventana(g,detalle,x,2.09,1.013,2.092,cal,'visillo')
    }
  }
  if(arco){
    const t=tangente(g,arco,3,9,.058)
    vano(t,detalle,t.W/2,Math.min(1.696,t.W),3.416,cal)
  }else if(detalle){
    garabato(g,W*.313,W*.493,.843,0x844c40,.067)
    if(p.calle==='PAGADOR'){
      banderola(g,W*.126,4.89,'MUEBLES','blanco')
      box(W*.127,5.401,.02,.193,.278,.146,hierro)
    }
  }
}

export const pagadorAldana={
  obraVidrioAldana,dobleAldana,bloquesAldana,porvenirAldana,
  nayjama,puntoEntelAldana,balconPagadorAldana,
}
