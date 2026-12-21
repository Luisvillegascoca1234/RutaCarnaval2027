import { ventana } from './carpinteria'
import { cal, hierro, lados, garabato } from './potosiNorteCasas'
import { cajaLuz, localHundido } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { rejas } from './edificiosPagador'
import { lajas } from './rodriguezPiezas'

const rojo=0xb12e32, azul=0x244355, aluminio=0xaaa795, ladrillo=0x9b5338
const fino=0xe7dfce, nogal=0x523832, oscuro=0x352b26, crudo=0x9f8b77

// Rótulo de dos caras con dos filetes curvos y un canto de chapa.
function rotuloBrujis(g,x){
  const y=3.927, a=.477, b=2.827, r=.479
  g.box(x,y,1.453,.2,2*r,b-a-2*r,aluminio)
  for(const s of lados){
    const f=s>0?g.plano(x,b,x,a):g.plano(x,a,x,b)
    const m=f.W/2
    const p=(k,v,d,t)=>[m+t*(m-r+v*Math.cos(k)),y+v*Math.sin(k),d]
    for(const [v,d,c] of [[r,.113,cal],[.414,.125,rojo],[.381,.13,cal],[.348,.136,rojo],[.314,.143,cal]]){
      f.panel(m,y,d,f.W-2*r,2*v,c)
      for(const t of lados){
        for(let j=-5;j<5;j++){
          const u=p(j*Math.PI/10,v,d,t),w=p((j+1)*Math.PI/10,v,d,t)
          const centro=p(0,0,d,t)
          f.quad(centro,u,w,centro,c)
          if(v===r)f.quad(u,w,[w[0],w[1],0],[u[0],u[1],0],aluminio)
        }
      }
    }
    for(const [txt,c,t] of [['FARM',rojo,-1],['ACIA',azul,1]]){
      f.label(txt,m+t*.381,y+.089,.157,.743,.197,c)
    }
    f.label('B R U J I S',m,y-.146,.16,1.245,.128,azul)
    f.ring(m+.754,y-.124,.162,.081,.085,.017,rojo)
    f.panel(m+.754,y-.124,.167,.099,.027,azul)
    f.panel(m+.754,y-.124,.168,.027,.099,azul)
  }
}

// El volumen de ladrillo cambia de plano en la segunda planta alta.
// Se ve una ventana angosta de costado al asomarse desde Montesinos.
function farmaciaBrujis(g,detalle){
  const {W,H,box,panel}=g
  const base=3.476, paso=(H-base)/3, x=W*.454
  if(!detalle){
    g.mosaico(W*.5,H*.5,.019,W,H,0xf2d6be,'ladrillo',2.038,1.287)
    box(W*.637,base/2,.034,W*.725,base,.108,cal)
    box(W*.137,1.481,.079,W*.274,2.937,.185,0xe6dbc3)
    box(W*.628,3.285,.242,W*.744,.167,.498,cal)
    box(W*.582,base+.046,.39,W*.828,.216,.869,crudo)
    box(W*.982,(H+base)*.5,.384,.173,H-base,.739,ladrillo)
    g.band(H-.072,.17,.275,crudo)
  }
  localHundido(g.plano(W*.276,.083,W*.92,.083),detalle,x-W*.276,1.87,2.857,'botica',hierro,.197)
  puertaVieja(g,detalle,W*.131,1.056,2.532,0xa66c36,.184)
  if(detalle){
    for(const s of lados){
      const a=x+s*.824
      for(let j=0;j<5;j++)g.line(a-.085,1.098+j*.369,a+.168,1.467+j*.369,.295,.027,hierro)
      box(a,1.594,.264,.242,2.793,.112,hierro)
      for(let i=0;i<4;i++)panel(a+(i-1.5)*.049,1.622,.33,.015,2.771,aluminio)
    }
    g.grille(x,2.916,.275,1.951,.461,.117,hierro)
    g.flag(x-.283,3.138,.403,.598,.387,[0xc5372f,0xeebf42,0x308450])
    for(const y of [1.513,2.121])cajaLuz(g,.263*W,y,.231)
    cajaLuz(g,W*.905,1.98,.174)
    garabato(g,.725*W,.942*W,.766,hierro,.114)
    for(let j=0;j<9;j++)box((j+.5)*W*.031,2.99,.13,.139,.076,.479,crudo,.114)
    rotuloBrujis(g,W*.804)
  }
  for(let j=0;j<3;j++){
    const y=base+paso*(j+.5),d=j===0?.691:.854,l=j===0?.224:.088
    const a=W*(l+.974)/2, b=W*(.974-l)
    if(!detalle){
      box(a,y,d*.492,b,paso,d,ladrillo)
      g.mosaico(a,y,d+.019,b,paso-.017,0xffddd3,'ladrillo',2.239,1.352)
      box(a,y-paso*.5+.084,d*.503,b,.178,d+.139,crudo)
      if(j===2)box(a,H-.144,.419,b,.196,1.074,ladrillo)
    }
    const ancho=b*.793
    ventana(g,detalle,a,y+.091,ancho,1.797,nogal,j===2?'oficina':'cortina',d+.047,4)
    if(detalle){
      const n=Math.ceil(ancho/.127)
      for(let i=0;i<n;i++)box(a+ancho*((i+.5)/n-.5),y-.869,d+.184,ancho/n-.009,.122,.211,0xc58362,-.217)
      if(j===0)panel(a-ancho*.193,y+.02,d+.094,ancho*.417,1.649,0xb89069,'madera')
    }
    const lado=g.plano(W*l,.003,W*l,d)
    ventana(lado,detalle,d*.5,y+.052,d*.648,1.732,oscuro,'cristal',.031,1)
  }
}

const ocre=0xc5a060,miel=0xb47447,grano=[0x935042,0x9a8554,0x524b3e,0xb49b76,0x6a7162,0xbc7551]
function mosaicoBrujis(g,detalle){
  const {W,H,panel,box,band}=g
  const alto=3.267, paso=(H-alto)/3, x=W*.523
  if(!detalle){
    band(alto-.139,.317,.957,cal)
    band(H-.071,.191,1.173,fino)
    for(const s of lados){
      const a=x+s*W*.229
      box(a,(H+alto)/2,.404,W*.413,H-alto,.831,ocre)
      box(a,1.986,.069,W*.066,3.806,.167,miel)
    }
    box(x,(alto+H)/2,.289,W*.147,H-alto,.599,0x9b8874)
    box(x,1.528,.049,W*.281,3.062,.193,miel)
    panel(x,1.547,.174,1.847,2.823,cal)
    band(2.978,.139,.256,cal)
  }else{
    lajas(g,x-.717,x+.717,.177,2.733,.152,grano,.452)
    for(const s of lados){
      const a=x+s*.457
      g.frame(a,1.552,.209,.833,2.835,cal,.051,.047)
      panel(a,1.978,.215,.439,1.22,0xa86b3e,'madera')
      for(const t of lados)g.ring(a,1.981+t*.368,.227,.223,.207,.027,cal)
      for(let j=-2;j<=2;j++)g.line(a-.271,1.253+j*.147,a+.271,1.272+j*.147,.246,.024,fino)
      g.ring(a,1.951,.236,0,0,.087,0x88372a)
      g.line(a-s*.362,1.155,a-s*.345,1.376,.255,.027,aluminio)
    }
    cajaLuz(g,W*.939,2.201,.179)
    g.line(x,2.942,x,3.388,.963,.042,hierro)
  }
  for(const [f,b] of [[.191,1.948],[.823,1.413]]){
    ventana(g,detalle,W*f,1.723,b,1.897,cal,'visillo',.181,3)
    if(detalle){
      rejas(g,W*f,1.719,.318,b,1.847,aluminio)
      lajas(g,W*f-b*.53,W*f+b*.53,.168,.511,.171,grano,.444)
    }
  }
  for(let j=0;j<3;j++){
    const y=alto+(j+.5)*paso
    if(!detalle){
      band(y-1.246,.083,.953,cal)
      band(y-1.419,.052,.859,0xa66d40)
    }else lajas(g,x-.68,x+.68,y-paso/2,paso,.879,grano,.664)
    for(const s of lados){
      const a=x+s*.228*W,b=W*.389,t=y+.106
      ventana(g,detalle,a,t,b,2.374,cal,'visillo',.888,7)
      if(detalle){
        for(let i=-2;i<=2;i++)panel(a,t+i*.425,.989,b,.045,0xe2dbc3)
        const f=x+s*.25
        panel(f,t,.994,.562,2.303,j===2?0xafad9e:oscuro)
        for(let k=0;k<4;k++)g.line(f+s*(.062+k*.068),t-1.117,f+s*(.02+k*.054),t+1.12,1.018,.064,fino)
      }
    }
  }
}

export const farmaciaYMiradores={farmaciaBrujis,mosaicoBrujis}
