import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'
import { saliente } from './rodriguezPiezas'

const vino=0x823332, crema=0xe9d4a8, nogal=0x6e372b, gris=0xa79988, lino=0xecd7b9

function casaFiletes(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.811,0x917667)
    box(.5*W,(H+3.072)/2,.347,W,H-3.072,.691,g.p.color)
    g.band(H-.069,.139,.877,gris)
    for(const f of [.427,.947]) {
      const x=f*W
      box(x,(H+3.091)/2,.731,.536,H-3.091,.136,cal)
      panel(x,(H+3.209)/2,.806,.377,H-3.733,0x79413c)
      for(const s of lados)for(const o of lados){
        const y=s>0?H-.265:3.461
        g.line(x,y+.182*s,x+o*.186,y,.807,.048,vino)
      }
    }
  }
  for(const f of [.191,.689])ventana(g,detalle,W*f,5.184,W*.334,1.648,0x634843,'visillo',.723,4)
  puertaVieja(g,detalle,W*.176,1.142,2.773,nogal)
  puertaVieja(g,detalle,W*.536,1.567,2.671,nogal)
  ventana(g,detalle,W*.829,1.96,W*.204,1.479,nogal,'visillo',.052)
  if(detalle) {
    g.grille(W*.829,1.96,.157,W*.196,1.491,.48,0x795b47)
    cajaLuz(g,W*.331,1.452)
  }
}

function tiendaObraNoviembre(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,(H+6.304)/2,.681,W,H-6.304,0xd49c7f,'ladrillo',2.096,1.334)
    box(W/2,(H+6.304)/2,.331,W,H-6.304,.662,0xb97351)
    for(const h of [6.37,H-.126])g.band(h,.229,.762,0xb6a191)
    for(const f of [.018,.352,.711,.963])box(f*W,(H+6.322)/2,.721,.157,H-6.196,.167,gris)
    zocalo(g,.677,0x9f8e7b)
    box(.568*W,1.867,.198,.157,3.497,.349,0x8c8070)
  }
  for(const f of [.182,.514,.837]){
    for(const y of [5.219,7.851]){
      const d=y>6?.761:.057
      ventana(g,detalle,W*f,y,1.157,1.447,0xcba475,'visillo',d)
      if(!detalle)for(const s of lados)box(W*f+.719*s,y-.078,d+.043,.137,1.983,.234,gris)
    }
  }
  vano(g,detalle,.318*W,.455*W,2.766,0xb4865a,'abarrotes',0xe2bca2,.133)
  vano(g,detalle,.789*W,1.31,2.714,vino,'porton',0xb4786c)
  if(detalle) {
    for(const f of [.236,.398]) {
      g.box(W*f,.576,.432,.731,.907,.113,0xa1422e)
      panel(W*f,.581,.499,.662,.826,0xf2cba6,'afiches')
    }
    garabato(g,.564*W,.648*W,1.626,0x49423f)
  }
}

function cuadrosNoviembre(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.698,0xb5a699)
    box(W/2,(H+3.224)/2,.369,W,H-3.224,.743,0xd6c5a8)
    for(const y of [3.258,6.041,H-.063])g.band(y,.158,.899,lino)
    for(const f of [.044,.509,.966])box(f*W,6.32,.835,.215,H-3.374,.215,crema)
  }
  for(const f of [.272,.732])for(const y of [4.935,7.741]){
    ventana(g,detalle,W*f,y,W*.345,1.364,0xa6957f,'oficina',.782,4)
    if(detalle)g.grille(f*W,y,.922,.348*W,1.354,.242,0x83755c)
  }
  puertaVieja(g,detalle,W*.182,1.191,2.631,nogal,.079)
  for(const f of [.501,.831])vano(g,detalle,W*f,.246*W,2.437,vino,'porton',0xa15b42)
  if(detalle){
    const x=.815*W
    box(x,1.885,.742,.077,3.723,.077,0x7b4236)
    saliente(g,x,3.848,1.433,.631,cal,t=>{
      for(let i=0;i<8;i++)for(let j=0;j<4;j++)if((i+j)%2===0)t.panel((i+.5)*t.W/8,3.611+j*.158,.013,.185,.161,0x397191)
    })
    panel(.336*W,2.966,.123,.428,.174,0x284763)
  }
}

// El mirador tiene su propio radio. La curva sólo afecta al volumen
// alto sobre el garaje y termina contra el paño vertical rojo.
function torreGranate(g,detalle) {
  const {W,H,box,panel}=g
  const c=0x983d43,f=.726*W
  if(!detalle) {
    box(.5*W,3.271,-3.221,W,6.542,6.442,c)
    box(.784*W,7.893,-2.217,.432*W,H-6.541,4.453,c)
    g.mosaico(.5*W,3.271,.018,W,6.449,0xbd545a,'azulejos',1.279,1.266)
    zocalo(g,.519,lino,'cemento',.026)
    for(const [x,b,y,h] of [[.316,.337,3.314,6.181],[.756,.186,3.731,4.248]])box(W*x,y,.069,b*W,h,.098,crema)
    for(const y of [3.627,6.488])box(f,y,.397,.402*W,.131,.831,lino)
    box(.841*W,(H+6.119)/2,.641,.316*W,H-6.119,1.282,crema)
    g.mosaico(.923*W,3.271,.167,W*.148,6.54,0xad464a,'azulejos',1.1,1.253)
    box(.925*W,(H+6.116)/2,1.335,.15*W,H-6.116,.156,c)
    const radio=1.166
    for(let i=0;i<10;i++){
      const p=(k,y)=>[.568*W+radio*(1-Math.cos(k*Math.PI/20)),y,.118+radio*Math.sin(k*Math.PI/20)]
      g.quad(p(i,6.127),p(i+1,6.127),p(i+1,H),p(i,H),crema)
      for(const y of [6.127,H])g.quad(p(i,y),p(i+1,y),[.568*W+radio,y,.118],[.568*W+radio,y,.118],lino)
    }
  }else{
    for(let x=.151*W;x<.473*W;x+=.061)box(x,3.66,.132,.019,5.386,.016,0xd5b672)
    rejas(g,.317*W,1.965,.232,.284*W,1.773,0x554736)
    g.grille(.317*W,1.965,.241,.279*W,1.662,.364,hierro)
  }
  for(const y of [1.965,4.819])ventana(g,detalle,.317*W,y,.284*W,1.773,0x8f785b,'visillo',.142,4)
  ventana(g,detalle,f,4.879,.161*W,1.586,0x836c4a,'visillo',.171,2)
  ventana(g,detalle,.748*W,7.554,.185*W,1.511,0x907750,'visillo',1.313,3)
  vano(g,detalle,.751*W,.309*W,2.854,0x772225,'cochera',0xa65841,.093)
}

function rejasBajasNoviembre(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.578,0x904238,'piedra')
    g.mosaico(W/2,H-.494,.043,W,.982,0xca8067,'azulejos',2.234,1.076)
    for(const y of [H-1.023,H-.035])g.band(y,.102,.233,0x804833)
    for(const f of [.042,.333,.67,.956])box(f*W,H-.471,.138,.126,.963,.22,0xb26d52)
  }else {
    g.grille(W/2,H-.538,.081,W,.934,.36,0x9c604d)
    garabato(g,.474*W,.573*W,.802,0x777e87)
    garabato(g,.69*W,.787*W,1.186,0x527186)
    panel(W*.629,2.987,.068,.278,.162,hierro)
  }
  for(const f of [.098,.251,.411,.842,.951]) {
    const x=W*f,b=W*.086
    ventana(g,detalle,x,1.958,b,2.356,vino,'visillo',.078)
    if(detalle) {
      rejas(g,x,1.958,.219,b,2.356,vino)
      for(let j=0;j<8;j++)box(x,.923+.303*j,.226,b,.036,.049,0x754337)
    }
  }
  puertaVieja(g,detalle,W*.637,1.259,2.816,0x784537)
}

export const noviembreImperio={casaFiletes,tiendaObraNoviembre,cuadrosNoviembre,torreGranate,rejasBajasNoviembre}
