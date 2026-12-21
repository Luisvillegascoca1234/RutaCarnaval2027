import { cubiertaOchava } from './cubiertaOchava'
import { losasOchava } from './losasOchava'
import { cal, hierro, lados, vano } from './potosiNorteCasas'
import { colgante, letrasVerticales } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'

const teja=0x9f4537, marfil=0xe8dbbf, gris=0xaca49a, marco=0x7c4c36
const oscuro=0x463635, tinta=0x38305c, azul=0x427a9d

function portada(g,detalle,x,w,material,color){
  const {box,panel}=g
  if(!detalle){
    box(x,1.739,.039,w+.538,3.267,.083,cal)
    box(x,3.422,.107,w+.697,.128,.221,0xeae6db)
    box(x,3.508,.14,w+.781,.058,.283,cal)
    if(material!=='madera')panel(x,2.591,.116,w,.299,0x66615e,'metal')
  }
  if(material==='madera')puertaVieja(g,detalle,x,w,2.614,color,.106,3)
  else vano(g,detalle,x,w,2.314,gris,material,color,.118)
  if(!detalle)return
  for(const s of lados)box(x+s*(w/2+.064),1.441,.201,.089,2.616,.139,0xe9e6de)
  if(material==='cortinaMetal')return
  for(let j=0;j<5;j++)box(x+(j-2)*w*.18,2.61,.19,.023,.231,.042,hierro)
}

function comercios(g,detalle){
  const {W,box,panel,label}=g
  const a=W*.294,b=W*.773
  portada(g,detalle,a,1.342,'cristal',0x92a38b)
  portada(g,detalle,b,1.33,'ferreteria',0xc5b390)
  if(!detalle){
    box(a,3.004,.196,1.97,1.062,.157,0x8a2136)
    panel(a-.49,1.062,.217,.343,1.803,0x86594a,'ropa')
    box(b,3.042,.242,1.776,.831,.154,0xd4e7e7)
    return
  }
  panel(a-.593,3.009,.283,.688,1.027,0x482530)
  g.ring(a-.596,3.031,.294,.076,.077,.182,0x261e21,17)
  g.ring(a-.538,2.991,.312,.004,.004,.133,0xd3ab84,17)
  for(let j=-1;j<=1;j++)g.ring(a-.576+j*.081,3.244,.315,.044,.064,.017,marfil,8)
  label('CENTRO ESTÉTICO',a+.287,3.291,.301,1.087,.114,cal)
  label('Vanity’s',a+.331,2.874,.307,1.121,.234,cal,0,.097)
  panel(a+.774,1.49,.282,.255,1.955,tinta)
  label('CENTRO ESTÉTICO',a+.781,1.49,.289,1.867,.144,0xefa498,0,-Math.PI/2)
  panel(b,3.228,.334,1.711,.457,azul)
  label('EL FER GAS',b,3.26,.352,1.411,.196,0xffdd8c)
  label('INSTALACIONES DE GAS',b,2.926,.353,1.418,.107,azul)
  label('NATURAL',b,2.749,.358,.836,.108,oscuro)
  for(const s of lados)box(b+s*.579,1.342,.226,.116,2.351,.19,marco)
  panel(W*.918,1.837,.192,.374,.963,0xc87076,'afiches')
  letrasVerticales(g,'GAS',W*.918,1.822,.213,.719,.221,cal)
  g.lamp(W-.471,3.647,.794)
  box(.638,1.999,.071,.414,.398,.131,0x8b8980)
  for(const s of lados)panel(.632+s*.094,2.059,.146,.121,.13,hierro)
}

// La bajante coincide con la entrada a Santa Teresa y separa el
// enlucido de grano fino del revoque gris en dirección a Potosí.
function santaTeresa(g,detalle){
  const {W,H,box,panel,label}=g
  portada(g,detalle,W*.206,1.815,'madera',0x83867e)
  portada(g,detalle,W*.531,.923,'madera',marco)
  portada(g,detalle,W*.747,1.235,'cortinaMetal',0xb9b6b0)
  if(!detalle){
    g.mosaico(W*.292,H*.578,.017,W*.581,H*.724,0xdcdad1,'estuco',2.713,2.141)
    return
  }
  colgante(g,W*.597,3.228,1.243,.765,0xd5b98b,(t,x,y,d)=>{
    t.label('CENTRO DE ESPECIALIDADES',x,y+.241,d,1.117,.089,teja)
    t.panel(x,y+.013,d,1.208,.263,0x543e23)
    t.label('SANTA TERESA',x,y+.015,d+.015,1.106,.146,marfil)
    t.label('ATENCIÓN MÉDICA',x,y-.219,d,1.041,.11,teja)
  })
  for(const f of [.015,.607,.993]){
    box(W*f,H/2,.128,.084,H,.096,0x854138)
    box(W*f,H-.272,.319,.092,.095,.468,teja,.32)
  }
  for(const f of [.287,.476])g.ring(W*f,2.993,.132,.038,.051,.033,0x97744f)
  panel(W*.956,2.813,.054,.472,.264,0x567a95)
  label('CARO',W*.956,2.813,.062,.388,.097,marfil)
  panel(W*.174,2.196,.257,.218,.176,cal)
  g.ring(W*.174,2.196,.271,.05,.05,.023,teja)
}

function vanitys(g,detalle){
  const {p,W,H}=g
  const seis=p.calle==='6 DE OCTUBRE',izq=seis||p.ochava,der=!seis||p.ochava
  const esquina=losasOchava(g,izq,der,.438)
  cubiertaOchava(g,detalle,izq,der,0x9b6150,0xb15945,
    {chapa:true,d:.645,alto:1.09,avance:3.491,pendiente:.438,fascia:oscuro})
  if(!detalle){
    esquina.losa(.842,.043,.728,teja,0)
    esquina.losa(H-.243,.355,.114,marfil,0)
    esquina.losa(H-.149,.571,.132,oscuro,0)
    esquina.losa(H+.036,.699,.154,teja,.471)
  }
  if(p.ochava){
    portada(g,detalle,W*.489,1.362,'cortinaMetal',0xbcbfbf)
    if(detalle){
      g.box(W-.122,H*.5,.122,.074,H,.084,teja)
      g.line(.48,H-.039,.28,3.319,.463,.054,oscuro)
      g.line(W-.461,H-.032,W-.246,3.305,.463,.051,oscuro)
    }
  }else if(seis)comercios(g,detalle)
  else santaTeresa(g,detalle)
}
export const esquinaCaroBlanca={vanitys}
