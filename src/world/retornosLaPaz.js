import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { vano,zocalo,garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'
import { prohibido } from './rodriguezPiezas'

const nogal=0x694335, piedra=0x988979, rojo=0x883329

// Pórticos de hormigón entre paños de ladrillo visto. Las juntas no
// coinciden necesariamente con las divisiones de los vidrios.
export function ladrilloEnObra(g,detalle) {
  const {W,H,box,panel,p}=g
  const color=p.estructura||0xb6a797,base=p.base||3.495,alto=(H-base)/(p.pisos||2)
  const d=p.vuelo||.35, marco=p.marco||0x918476
  if(!detalle) {
    g.mosaico(W/2,base/2,.012,W,base,p.revestir||0xe9b89b,p.muro||'ladrillo',2.248,1.433)
    box(W/2,(H+base)/2,d/2,W,H-base,d,color)
    g.mosaico(W/2,(H+base)/2,d+.009,W,H-base,p.ladrillo||0xe2ad93,'ladrillo',2.477,1.491)
    for(let i=0;i<=(p.pisos||2);i++)g.band(base+i*alto-.095,.202,d+.086,color)
    for(const f of p.pilares||[.017,.983])box(f*W,H/2,(d+.077)/2,.181,H,d+.077,color)
    zocalo(g,.437,0x9d917e,'cemento',.019)
  }
  for(let j=0;j<(p.pisos||2);j++) {
    const y=base+alto*(.543+j)
    for(const [f,b,n] of p.altos||[]) {
      if(p.escalera===f && j!==0)continue
      ventana(g,detalle,W*f,y,b,p.altoVano||1.679,marco,p.vidrio||'visillo',d+.077,n||Math.round(b/.579))
      if(detalle&&p.rejaAlta)rejas(g,W*f,y,d+.242,b,p.altoVano||1.679,marco)
    }
    if(p.mirador) {
      const [f,b]=p.mirador
      if(!detalle)box(W*f,y-.055,d+.312,b+.553,alto+.014,.717,p.color)
      ventana(g,detalle,W*f,y,b,1.467,marco,'visillo',d+.741,4)
      if(detalle)box(W*f,y-.979,d+.71,b+.423,.101,.185,marco)
    }
  }
  for(const [f,b,t,h,c] of p.vanos) {
    const x=W*f
    if(t==='reja') {
      ventana(g,detalle,x,1.881,b,h,marco,'visillo',.058,4)
      if(detalle)rejas(g,x,1.881,.168,b,h,hierro)
    }else if(t==='madera')puertaVieja(g,detalle,x,b,h,c||nogal,.07)
    else vano(g,detalle,x,b,h,marco,t,c||0xc5946b,.059)
  }
  if(detalle) {
    if(p.pinta)garabato(g,W*p.pinta[0],W*p.pinta[1],1.176,0x74605d,.049)
    if(p.contador)cajaLuz(g,W*p.contador,1.691)
    if(p.afiche)panel(W*p.afiche,1.919,.157,.653,.912,cal,'afiches')
    for(const [f,b] of p.fierros||[])for(const s of lados){
      box(f*W+s*.074,H+b/2-.118,-.23,.022,b,.024,0x704637)
      for(let j=0;j<b-.114;j+=.244)box(f*W,H+j-.088,-.23,.172,.017,.025,0x5c4335)
    }
  }
}

function paredHuari(g,detalle) {
  const {W,box,panel,label}=g
  if(!detalle) {
    zocalo(g,.571,piedra)
    box(.296*W,3.269,.086,.557*W,.234,.26,piedra)
    box(W*.532,1.729,.084,.231,3.348,.316,piedra)
    panel(W*.765,1.945,.036,W*.437,1.441,0xe4c587)
  }
  vano(g,detalle,W*.286,W*.431,2.762,nogal,'porton',0x703630)
  if(!detalle)return
  label('HUARI',W*.787,2.198,.043,.349*W,.354,rojo)
  label('Pureza de origen',W*.792,1.759,.045,.368*W,.149,0x694636)
  panel(W*.653,2.791,.083,2.069,.994,0x594658)
  label('Adagio',W*.673,2.824,.096,1.761,.301,cal)
}

function zocaloTurquesa(g,detalle) {
  const {W,box,panel}=g
  if(!detalle) {
    g.band(.232,.221,.031,0x558d8c)
    g.band(g.H-.112,.167,.713,0xe2c89d)
    for(let j=0;j<W;j+=.769)box(j,g.H-.134,.372,.117,.135,.747,nogal,-.142)
    for(const f of [.184,.546,.838])g.frame(f*W,1.642,.136,f===.546?2.236:1.63,2.942,cal,.148,.132)
  }
  for(const f of [.184,.546,.838])puertaVieja(g,detalle,f*W,f===.546?2.129:1.413,2.978,nogal,.158)
  if(detalle)panel(.745*W,3.413,.158,.341,.173,0x3c3e31)
}

function ladrilloPalomar(g,detalle) {
  const {W,H,panel,box}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.008,W,H,0xd9baa6,'ladrillo',2.221,1.311)
    box(W/2,3.38,.014,W,.167,.136,piedra)
    box(W/2,H-.067,.036,W,.134,.191,piedra)
    for(const f of [.037,.672,.964])box(W*f,H/2,.043,.172,H,.105,0xaeab9a)
  }
  vano(g,detalle,W*.317,.457*W,2.769,nogal,'cochera',0xaa6047)
  vano(g,detalle,W*.817,.202*W,2.631,0x5d6761,'porton',0x7d8e80)
  if(detalle){
    prohibido(g,.431*W,1.628,.204)
    garabato(g,.542*W,.647*W,1.263,0x643739)
    panel(.073*W,2.131,.124,.489,.786,cal,'afiches')
  }
}

export const retornosLaPaz={ladrilloEnObra,paredHuari,zocaloTurquesa,ladrilloPalomar}
