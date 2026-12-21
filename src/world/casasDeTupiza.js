import { rejas } from './edificiosPagador'
import { puertaVieja } from './octubreNortePiezas'
import { cubiertaOchava } from './cubiertaOchava'
import { losasOchava } from './losasOchava'
import { garabato,lados,vano,zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { cajaLuz } from './potosiCasas'

const rojo=0x693e36, cal=0xe6dfbe, oscuro=0x352e2b

function puertaDeTupiza(g,detalle){
  const {W,H,p,box,panel}=g
  const frente=p.calle==='TUPIZA'
  const izq=p.ochava||frente,der=p.ochava||!frente
  cubiertaOchava(g,detalle,izq,der,0x926b4e,0xab8969,{alto:.86,d:.358,base:.297,pendiente:.39})
  if(!detalle){
    g.mosaico(W/2,H/2,.016,W,H,p.color,'estuco',3.333,4.015)
    g.band(.533,.749,.038,0xa69787)
    g.band(1.012,.035,.057,0x746657)
  }
  if(p.ochava){
    if(!detalle)g.frame(W/2,1.614,.092,1.802,3.011,0xe7e2d9,.095,.088)
    puertaVieja(g,detalle,W/2,1.672,2.941,0x9b492c,.131,3)
    if(detalle)for(const s of lados)panel(W/2+s*1.093,1.54,.091,.353,.578,0xe2d9cb,'afiches')
    return
  }
  for(const f of frente?[.21,.557,.85]:[.622]){
    const x=f*W
    ventana(g,detalle,x,2.043,1.167,1.553,0x806858,'visillo',.064,3)
    if(detalle)rejas(g,x,2.043,.183,1.243,1.592,oscuro)
  }
  if(!detalle){
    const n=Math.ceil(W/3.3)
    for(let j=0;j<n;j++)box((j+.5)*W/n,H+.181,.04,W/n,.43,.139,0xab9981)
  }
  if(detalle&&!frente)cajaLuz(g,.902*W,1.815,.079)
}

function caoba(g,detalle,x,y,d,b,h,n,reja=false){
  const {panel,box}=g
  if(!detalle){
    panel(x,y,d,b+.162,h+.159,0x6f4434)
    panel(x,y,d+.017,b,h,0xe7c5ad,'visillo')
    box(x,y-h/2-.091,d+.116,b+.156,.102,.218,0xd6cdaa)
  }else{
    for(let j=0;j<=n;j++)panel(x+b*(j/n-.5),y,d+.044,.064,h,rojo)
    panel(x,y+h*.279,d+.041,b,.078,rojo)
    if(reja)rejas(g,x,y,d+.086,b+.044,h+.083,oscuro)
  }
}

function marfilTupiza(g,detalle){
  const {W,p,H,box}=g
  const tup=p.calle==='TUPIZA',izq=p.ochava||!tup,der=p.ochava||tup
  const {losa,paño}=losasOchava(g,izq,der,.402)
  const base=3.571,d=.496
  cubiertaOchava(g,detalle,izq,der,0xa49582,0x988872,{chapa:true,alto:.729,d:.891,pendiente:.402})
  if(!detalle){
    zocalo(g,.777,0xb6977a)
    losa(H,d,H-base,cal,0)
    losa(H-.042,d+.239,.148,0xe8dcaf,0)
    for(const j of [0,W])box(j,base-.105,d/2,.12,.227,d,cal)
  }
  const f=paño(d)
  if(p.ochava){
    caoba(g,detalle,W/2,2.238,.062,2.068,1.395,5,true)
    for(const r of [.281,.719])caoba(f,detalle,f.W*r,5.269,.037,1.457,1.677,3)
    if(detalle)g.box(.85*W,1.158,.109,.029,.773,.034,0x447988)
  }else if(tup){
    vano(g,detalle,W*.615,2.944,2.831,oscuro,'porton',0x4f4339)
    for(const j of [.223,.882])caoba(g,detalle,W*j,2.258,.064,1.514,1.322,4,true)
    for(const j of [.142,.367,.628,.873])caoba(f,detalle,f.W*j,5.271,.038,1.572,1.674,3)
    if(detalle){
      garabato(g,.296*W,.462*W,1.314,0x574c4a,.064)
      for(const j of [.484,.542])box(j*W,5.847,.603,.122,1.984,.296,cal)
    }
  }else{
    puertaVieja(g,detalle,W*.427,1.081,2.635,0x4f3026)
    caoba(f,detalle,f.W*.514,5.269,.037,f.W*.667,1.637,4)
    if(detalle)cajaLuz(g,W*.796,1.775,.079)
  }
}

function tapiaDeTupiza(g,detalle){
  const {W,H,p,panel,box}=g
  const n=Math.ceil(W/2.66)
  if(!detalle){
    box(W/2,H/2,-.241,W,H,.493,p.color)
    g.mosaico(W/2,H/2,.015,W,H,p.color,'estuco',4.188,3.583)
    g.band(.482,.788,.054,0xafa18b)
    for(let j=0;j<n;j++)box((j+.5)*W/n,H+.03*(j%3),-.137,W/n+.033,.078,.958,j%2?0x8c7463:0x8f8069,-.087)
    box(p.tupiza?.1:W-.1,H/2,-.031,.268,H+.219,.346,p.color)
  }else{
    for(let j=0;j<2*n;j++)box((j+.22)*W/(2*n),H-.103,.107,.097,.145,.597,0x78624d)
    for(let i=0;i<7;i++)garabato(g,W*(.028+.087*i),W*(.134+.103*i),.884+(i%4)*.157,i%2?0x81645c:0x65625d,.07)
  }
  if(p.tupiza){
    if(detalle)for(let j=0;j<5;j++){
      const x=1.327+j*.724
      panel(x,1.87,.071,.665,.662,j%2?0xb9955c:0xac9e83,'afiches')
    }
    return
  }
  if(!detalle)g.band(3.141,.118,.174,0xb5a389)
  if(detalle){
    const a=W-2.356,y=3.58
    panel(a,y,.079,1.485,.411,0xc99e52)
    panel(a+.455,y,.082,.608,.411,0x284669)
    g.label('BCP',a+.451,y,.094,.413,.158,0xf5eee1)
    g.line(a-.628,y,a+.109,y,.093,.071,oscuro)
    for(const s of lados)g.line(a-.71,y,a-.548,y+s*.118,.095,.071,oscuro)
  }
}

export const esquinasTupiza={ puertaDeTupiza,marfilTupiza,tapiaDeTupiza }
