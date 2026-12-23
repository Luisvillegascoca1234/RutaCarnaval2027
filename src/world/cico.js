import { desconches } from './desconche'
import { zocalo,garabato } from './potosiNorteCasas'
import { puertaVieja, cal, hierro, lados } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { calamina } from './rodriguezPiezas'

const caoba=0x603629, verde=0x486350

function cornisa(g,detalle,zocaloP,pintura=cal){
  if(!detalle) {
    zocalo(g,.823,zocaloP)
    for(const [y,h,d] of [[.957,.084,.079],[g.H-.27,.113,.192],[g.H-.15,.149,.291],[g.H-.038,.093,.412]])
      g.band(y,h,d,pintura)
  }
}

function casaIngeniero(g,detalle){
  const {W,H,box,panel,label}=g
  cornisa(g,detalle,0xa58468)
  calamina(g,detalle,0x8f8272,caoba,3.714,1.194)
  if(!detalle)g.mosaico(W/2,(H+.998)/2,.01,W,H-.998,0x3e596d,'estuco',3.489,3.317)
  puertaVieja(g,detalle,W*.196,1.351,2.978,0x9e7753,.065)
  for(const f of [.646,.93]){
    const x=f*W
    ventana(g,detalle,x,2.059,1.149,2.163,caoba,'visillo',.063)
    if(detalle)rejas(g,x,2.059,.206,1.186,2.195,caoba)
  }
  if(!detalle)return
  for(const [i,l] of [...'C.I.C.O.'].entries()){
    const x=W*(.311+i*.046)
    label(l,x+.035,3.477,.058,l==='.'?.154:.525,l==='.'?.194:.696,0x343438)
    label(l,x,3.516,.095,l==='.'?.142:.524,l==='.'?.186:.688,0xe0cdbd)
  }
  for(const [j,c] of [0xcb3e32,0xedbd3d,verde].entries()){
    const y=3.831-.172*j
    for(const s of lados)g.line(.757*W,y-.088,.757*W+s*.097,y,.095,.046,c)
  }
  box(.087*W,H/2,.179,.108,H+.131,.107,caoba)
  panel(.196*W,3.391,.094,.499,.217,0x423834)
  label('638',.196*W,3.39,.101,.352,.136,cal)
}

function casaCico(g,detalle) {
  const {W,H,panel,box,p}=g
  cornisa(g,detalle,0x837363)
  if(!detalle) {
    g.mosaico(W/2,(H+.996)/2,.009,W,H-.996,p.color,'estuco',4.813,4.149)
    g.band(H,.091,.469,caoba)
  }
  const ejes=p.noviembre?[.218,.41,.622,.859]:[.173,.519,.821]
  for(const f of ejes){
    const x=f*W, b=(p.noviembre&&f<.5)?1.731:1.261
    if(f===.859||f===.173)puertaVieja(g,detalle,x,b,2.871,caoba)
    else{
      if(!detalle)g.frame(x,1.981,.093,b+.153,1.997,cal,.178,.106)
      ventana(g,detalle,x,1.981,b,1.934,caoba,'visillo',.094,3)
      if(detalle)rejas(g,x,1.981,.226,b,1.948,caoba)
    }
  }
  if(detalle) {
    const x=W*(p.noviembre?.163:.783)
    box(x,H-.735,.237,.091,1.387,.093,caoba)
    box(x-.218,H-1.389,.293,.447,.087,.181,caoba)
    garabato(g,.698*W,.795*W,1.411,0x766f5d)
    desconches(g,.1,W-.1,3.19,4.02,16,0xd2ba91,.02)
  }
}

function esquinaSalmon(g,detalle){
  const {W,H,p,box,panel}=g
  cornisa(g,detalle,0xbdaba4)
  if(!detalle) {
    g.band(H-.043,.117,.504,caoba)
    for(const y of [4.139,4.277,4.901]){
      if(p.noviembre)box(W*.873,y,.079,W*.254,.071,.157,cal)
      else g.band(y,.071,.157,cal)
    }
  }
  if(p.ochava){
    puertaVieja(g,detalle,W*.5,1.382,3.224,caoba,.094)
    if(!detalle) {
      g.frame(W*.5,1.871,.114,1.667,3.572,cal,.193,.133)
      box(W*.5,3.667,.17,2.187,.105,.354,cal)
    }
  }else if(p.noviembre){
    ventana(g,detalle,.391*W,2.234,1.556,.928,0x908478,'cristal',.063,3)
    ventana(g,detalle,.391*W,4.471,2.138,1.014,caoba,'visillo',.083,5)
    if(!detalle){
      panel(W*.34,4.867,.049,.728*W,1.124,p.color)
      g.arch(.391*W,4.978,.158,1.073,.483,.053,caoba,0x3e413f)
      box(W*.709,3.325,.176,.09,4.735,.097,caoba)
      box(W*.837,3.929,.184,.254*W,.089,.094,caoba)
    }else {
      g.grille(W*.391,2.245,.186,1.515,.885,.411,hierro)
      garabato(g,.817*W,.987*W,1.181,0x87504a)
    }
  }else{
    for(const f of [.231,.605]) {
      ventana(g,detalle,f*W,2.118,1.187,2.102,caoba,'visillo',.069)
      if(detalle)rejas(g,f*W,2.118,.207,1.211,2.143,caoba)
    }
  }
}

function dentadoNoviembre(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    box(W/2,(H+3.191)/2,.279,W,H-3.191,.574,0xc1745a)
    g.mosaico(W/2,(H+3.191)/2,.581,W,H-3.191,0xf6c1ab,'ladrillo',2.441,1.618)
    for(const y of [3.359,H-1.383])g.band(y,.263,.649,0xb5a598)
    for(let j=0;j<4;j++) {
      const x=(j+.5)*W/4
      box(x,H+.063,.435,.117*W,.212,.294,0xb56b55)
      g.mosaico(x,H+.063,.583,.116*W,.213,0xf6c1ab,'ladrillo',2.441,1.618)
    }
    zocalo(g,.617,0xd29b8e,'cemento')
  }
  for(const f of [.23,.764]){
    ventana(g,detalle,W*f,1.991,W*.304,1.51,cal,'visillo',.093,4)
    ventana(g,detalle,W*f,4.876,W*.334,1.576,cal,'visillo',.62,5)
    if(detalle) {
      rejas(g,W*f,1.991,.246,W*.307,1.569,cal)
      for(const y of [4.493,4.914,5.304])box(W*f,y,.723,W*.338,.051,.053,cal)
    }
  }
  puertaVieja(g,detalle,W*.505,1.012,2.649,cal,.078)
}

export const cico={casaIngeniero,casaCico,esquinaSalmon,dentadoNoviembre}
