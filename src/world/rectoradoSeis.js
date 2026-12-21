import { cajero } from './octubreNortePiezas'
import { cal, lados } from './potosiNorteCasas'

const teja=0xb15d49,claro=0xe5c7ae,letra=0xf8edd4,marco=0x55413c
const oro=0xb88f5f, vidriera=0x807064, azul=0x29416a

function medallon(g,x,y,d){
  const {ring,label,panel}=g
  ring(x,y,d,0,0,.606,marco,32)
  ring(x,y,d+.012,.561,.561,.031,oro,32)
  ring(x,y,d+.013,.382,.382,.039,oro,24)
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,u=x+.494*Math.cos(a),v=y+.494*Math.sin(a)
    panel(u,v,d+.023,.053,.069,claro)
  }
  label('UTO',x,y+.13,d+.024,.515,.168,letra)
  for(const s of lados)g.line(x,y-.239,x+s*.246,y-.067,d+.029,.061,oro)
  panel(x,y-.063,d+.031,.327,.101,oro)
}

// La persiana se ve a través del cristal. Los discos de sujeción
// dividen la doble altura en seis paños sin tapar la junta vertical.
function muroCortina(g,detalle,a,b,n,d,reflejo){
  const {H,panel,box}=g
  const h=(H-3.641)/2,w=b/n
  for(let i=0;i<n;i++)for(let j=0;j<2;j++){
    const y=3.409+(j+.5)*h,x=a+(i+.5)*w
    if(!detalle){
      panel(x,y,d,w,h,reflejo?0x687783:0xc9997e,reflejo?'espejo':'cortina')
      panel(x,y-h*.459,d+.014,w,.224,marco)
      continue
    }
    if(!reflejo)for(let k=0;k<6;k++)
      panel(a+(i+(k+.383)/6)*w,y+.071,d+.027,.021,h-.276,vidriera)
    panel(x,y,d+.036,w,.018,0x927a68)
    panel(x+w*.5,y,d+.033,.022,h,marco)
    for(const v of [-.47,0,.47])
      g.ring(x+w*.452,y+h*v,d+.048,0,0,.038,claro,8)
  }
  if(!detalle)for(const x of [a,a+b])box(x,(H+3.322)*.5,d*.5,.072,H-3.361,d,teja)
}

// Ala sur a partir de la biblioteca. El cajero queda en el eje del
// segundo medallón, separado de la entrada por una franja de espejo.
function rectoradoSur(g,detalle){
  const {W,H,box,panel,band,label}=g
  const acceso=W*.157,ancho=W*.303,x=W*.577,b=W*.153
  muroCortina(g,detalle,.04,ancho,4,.794,false)
  muroCortina(g,detalle,ancho+.054,x-b/2-ancho-.054,3,.374,true)
  muroCortina(g,detalle,x+b/2,W-x-b/2-.064,4,.544,false)
  if(!detalle){
    band(.429,.69,.163,0xc38169)
    band(3.334,.149,.802,0x8f4e41)
    band(H-.157,.312,1.016,teja)
    band(H-.039,.088,1.077,cal)
    box(x,(H+3.331)*.5,.451,b,H-3.274,.935,0xce856a)
    box(x,(H+3.322)*.5,.929,b-.211,H-3.536,.083,claro)
    panel(W*.651,1.985,.184,W*.681,2.627,0x857261,'oficina')
    box(acceso,1.694,.141,ancho,3.26,.282,claro)
    panel(acceso,1.694,.301,ancho-.369,3.026,0x2f2827)
    panel(acceso,1.717,.314,ancho*.468,2.94,0x5f4943,'cristal')
    box(acceso,4.046,.799,ancho+.086,1.379,.179,cal)
    panel(acceso,4.063,.899,ancho+.073,.517,0xb63a36)
    panel(acceso,3.59,.901,ancho+.073,.429,azul)
    box(x,1.693,.184,1.391,3.267,.371,0x45434a)
    box(x,2.558,.449,1.367,.535,.314,0xeaba43)
    return
  }
  for(let i=0;i<5;i++)box(acceso+(i-2)*ancho*.161,5.166,.811,.028,3.579,.046,teja)
  for(const y of [6.671,6.998])box(acceso,y,.819,ancho,.197,.062,claro)
  for(const s of lados){
    g.grille(acceso+ancho*.33*s,1.708,.38,ancho*.223,2.981,.25,0x99918a)
    for(let i=0;i<4;i++)box(acceso+ancho*(.234+i*.067)*s,1.706,.397,.032,2.979,.04,marco)
    box(acceso+ancho*.454*s,1.703,.321,.137,3.132,.369,claro)
    const lateral=g.plano(x+s*b/2,.438,x+s*b/2,.925)
    for(const y of [5.354,8.644])lateral.panel(.259,y,-s*.014,.217,1.638,0x534442)
  }
  for(const [i,t] of ['UNIVERSIDAD','TÉCNICA DE ORURO'].entries()){
    const y=4.066-i*.479,w=ancho*(i?.944:.738)
    label(t,acceso+.031,y-.035,.926,w,.292,marco)
    label(t,acceso,y,.954,w,.294,letra)
  }
  for(let i=0;i<11;i++)panel(W*(.322+i*.064),1.965,.195,.043,2.648,marco)
  for(let i=1;i<4;i++)panel(x,3.349+i*1.724,.986,b-.219,.016,0xc19b87)
  medallon(g,x,7.432,.993)
  cajero(g,x,1.135,1.019,.347,azul)
  label('Banco BISA',x,2.589,.618,1.181,.174,azul)
}
export const ingresoRectorado={rectoradoSur}
