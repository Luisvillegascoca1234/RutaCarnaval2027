import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { puerta, medidor, nogal, sillar } from './octubreSurOficios'
import { cal, hierro, lados, revestir } from './octubreNortePiezas'
import { colgante, tejado } from './potosiCasas'
import { vano } from './potosiNorteCasas'

const vidrio=0x587c86, metal=0x747977, azul=0x336978, blanco=0xece8df
const hoja=0x706055, vino=0x82453a, crema=0xd6c7ae, oscuro=0x393737

// Centro dental al sur de La Rotonda. La dirección se conoce a nivel
// de cuadra. El acceso, el vidrio esmerilado y las divisiones se estiman.
function dentIngavi(g,detalle){
  const {W,H,box,panel,band,label}=g
  const b=.638*W,x=.351*W
  if(!detalle){
    revestir(g,3.281,0xafa190,'piedra')
    band(.277,.308,.131,0x898580)
    band(3.564,.343,.558,0x827b73)
    band(H-.235,.216,.649,crema)
    band(H-.085,.114,.787,blanco)
    panel(x,1.517,.039,b,2.647,0x48646a,'cristal')
    panel(x,1.079,.062,b,1.083,0x9cb5b0)
    box(x,3.043,.251,b+.061,.834,.41,blanco)
    box(x,2.604,.294,b+.163,.101,.573,azul)
    panel(.832*W,1.514,.091,1.547,2.706,0x4c5554,'metal')
    for(const a of [.113,.226,.392,.535,.661])box(a*W,1.409,.099,.043,2.451,.081,metal)
    for(const f of [.046,.708,.956])box(f*W,1.831,.107,.267,3.336,.241,crema)
    box(W*.831,.129,.169,2.122,.173,.367,0x9c958c)
  }else{
    for(const k of lados)box(x+k*.051,1.164,.155,.031,.469,.151,metal)
    for(const y of [.408,1.779,2.102])box(x,y,.168,b,.036,.024,blanco)
    for(let i=0;i<9;i++)panel(W*.832+.157*(i-4),1.523,.119,.025,2.601,0x91908a)
    for(const h of [.377,2.264])box(W*.832,h,.155,1.511,.104,.043,metal)
    const r=x-b*.339
    for(const s of lados){
      g.ring(r+s*.121,3.131,.466,.144,.155,.041,azul)
      g.line(r+s*.246,3.043,r+s*.131,2.752,.474,.047,azul)
      g.line(r+s*.131,2.752,r,2.958,.474,.043,azul)
    }
    label('H. A. DENT',x+.423,3.138,.469,b*.627,.323,azul)
    label('CENTRO ODONTOLÓGICO',x+.443,2.808,.469,b*.656,.155,oscuro)
    colgante(g,W*.697,3.677,1.051,.742,azul,(f,a,y,d)=>{
      f.label('H. A.',a,y+.169,d,.62,.208,cal)
      f.label('DENT',a,y-.139,d,.879,.253,cal)
    })
  }
  for(let i=0;i<2;i++){
    const y=5.216+i*3.036
    if(!detalle){
      box(W/2,y,.226,W,3.052,.469,blanco)
      box(W/2,y-.963,.383,W,.164,.464,crema)
      panel(.851*W,y,.472,.244*W,3.038,0xaf9d84,'azulejos')
    }
    ventana(g,detalle,x,y+.142,b,1.785,metal,'oficina',.49,7)
    ventana(g,detalle,W*.845,y+.136,1.262,1.769,metal,'visillo',.495,2)
    if(detalle){
      for(let k=0;k<7;k++)panel(x+(k-3)*b/7,y-.462,.518,b/7-.046,.502,vidrio)
      for(const y1 of [-.445,-.297])box(x,y+y1,.627,b,.031,.063,metal)
    }
  }
}

// Postigos en los dos extremos de la casa baja. En el lienzo de
// enfrente el vano de carro es más estrecho y se protege con un alero.
function zaguanIngavi(g,detalle){
  const {W,H,p,box,panel,band}=g
  const alto=p.este, x=W*(alto?.514:.462), b=alto?2.722:3.645
  const h=alto?2.871:3.197
  tejado(g,detalle,{d:.493,metal:alto?1:.103,fondo:alto?2.943:3.54,alto:alto?.624:.852,tono:0xb07557})
  sillar(g,detalle,alto?.928:1.126,0xa79b8b)
  if(!detalle){
    g.mosaico(W/2,H/2,.006,W,H,p.color,'estuco',5.931,4.118)
    band(H-.261,.132,.214,alto?crema:0xc29c79)
    if(alto)band(3.776,.174,.197,0xcbaf8c)
    panel(x,1.757,.06,b+.179,3.224,oscuro)
    panel(x,h*.5+.133,.092,b,h,alto?0x655c52:0x985f44,alto?'cochera':'madera')
    box(x,h+.233,.118,b+.772,.217,.267,alto?0xae987d:hoja)
    for(const s of lados)box(x+(b/2+.147)*s,h/2+.164,.069,.273,h+.001,.211,0xcaaf8f)
  }else{
    const n=alto?12:18
    for(let j=0;j<n;j++)panel(x+b*((j+.5)/n-.5),h*.5+.133,.099,.014,h,alto?metal:hoja)
    for(const s of lados){
      box(x+s*.057,1.146,.172,.033,.194,.078,0xb49353)
      for(const y of [.443,h-.272])box(x+s*b*.412,y,.147,b*.17,.048,.037,hierro)
    }
    box(x,h*.5+.133,.126,.062,h,.074,oscuro)
    medidor(g,alto?W*.351:W*.678)
    if(alto)box(x,3.329,.26,b+.804,.091,.602,vino,.112)
  }
  for(const [j,f] of (alto?[.158,.836]:[.123,.842]).entries()){
    const a=W*f
    if(!alto||j===0)puerta(g,detalle,a,alto?1.262:1.341,alto?2.577:2.832,alto?nogal:0x80503b,alto?0xb39c82:0xd2b895)
    else{
      ventana(g,detalle,a,1.893,1.727,1.319,hoja,'cortina')
      if(detalle)rejas(g,a,1.893,.166,1.827,1.326,oscuro)
    }
  }
  if(alto)for(const f of [.169,.513,.833]){
    ventana(g,detalle,W*f,5.468,f===.513?2.376:1.542,1.486,nogal,'visillo',.074,f===.513?4:2)
    if(detalle)g.railing(W*f,4.732,.231,f===.513?2.469:1.613,.549,hierro)
  }
}

// El último volumen asoma tras la portada blanca al mirar al norte
// desde San Felipe. El paño de ladrillo continúa por la medianera.
function obraSanFelipe(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xe7b29a,'ladrillo',2.419,1.633)
    for(const y of [3.618,7.091,H-.146])band(y,.233,.184,0xb9ad9e)
    for(const f of [.018,.309,.751,.979])box(W*f,H/2,.101,.204,H,.224,0xafa091)
    box(W*.529,H+.173,-2.937,W*.282,.336,2.197,0xb2a494)
    g.round(W*.586,H+.331,H+1.543,-2.871,.746,0x776253,.708,12)
    g.round(W*.586,H+1.543,H+1.643,-2.871,.791,hoja,.617,12)
  }
  for(const y of [5.31,8.734]){
    ventana(g,detalle,W*.163,y,1.893,1.724,hierro,'cristal',.077,3)
    ventana(g,detalle,W*.539,y,3.255,1.736,hierro,'cortina',.068,5)
    if(!detalle){
      panel(W*.862,y,.037,1.738,2.642,0x4b3633)
      box(W*.862,y-.931,.194,1.832,.745,.467,0xd37e62)
      box(W*.862,y-.512,.206,1.899,.103,.519,0xad998c)
    }else g.railing(W*.862,y-.468,.399,1.776,.584,hierro)
  }
  vano(g,detalle,W*.154,1.192,2.681,nogal,'madera',0xd18d76)
  vano(g,detalle,W*.525,3.724,3.099,hierro,'cochera',0x85685b)
  vano(g,detalle,W*.862,2.186,2.673,metal,'cortinaMetal',0x8d8580)
  if(detalle)medidor(g,W*.259)
}

export const casasFrenteRotonda={dentIngavi,zaguanIngavi,obraSanFelipe}
