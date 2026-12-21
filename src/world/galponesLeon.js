import { vano, zocalo, garabato } from './potosiNorteCasas'
import { cal, hierro, lados, puertaVieja, vidrios } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { chapas } from './potosiCasas'

const crema=0xd49b60,lacre=0x864433,gris=0xc5b7a3,oliva=0x47604f

// Hastiales de chapa vistos en fuga desde La Paz. El primero es un
// pórtico abierto sobre el pasaje, los tres siguientes tienen un alero.
function hastialesLeon(g,detalle) {
  const {W,H,box,panel,quad}=g
  for(let i=0;i<4;i++){
    const b=W/4,x=(i+.5)*b,d=i===0?.779:.543
    const y=H+(i===0?.345:0)
    if(!detalle) {
      const cubierta=(k,h=0,z=d+.42)=>[x+k*(.535*b),y+(1-Math.abs(k))*1.134+h,z]
      quad(cubierta(-1,0,d),cubierta(1,0,d),cubierta(0,0,d),cubierta(0,0,d),i?lacre:crema)
      for(const s of lados) {
        quad(cubierta(s),cubierta(0),cubierta(0,0,-6.05),cubierta(s,0,-6.05),0xada794)
        g.line(x+s*.535*b,y,x,y+1.114,d+.462,.138,i?0x856149:crema)
        box(x+s*b*.438,(y+3.386)/2,d/2,b*.139,y-3.386,d,i?lacre:crema)
        box(x+s*b*.448,1.754,.071,b*.107,3.383,.202,crema)
      }
      box(x,3.473,d/2,b,.214,d,crema)
      box(x,y-.036,d/2,b,.118,d,gris)
      panel(x,4.998,.026,b*.783,2.737,0x463835)
      if(i===0)panel(x,1.724,.047,b*.772,3.199,0x35302b)
    } else {
      for(let j=1;j<17;j++){
        const t=j/8-1,u=x+b*t*.533
        const v=y+(1-Math.abs(t))*1.127+.025
        box(u,v,-2.451,.033,.041,6.732,0xc9c7b9)
      }
      if(i)g.railing(x,3.526,d-.096,b*.767,.634,lacre)
    }
    if(!i){
      if(detalle)g.grille(x,1.757,.136,b*.716,3.087,.258,hierro)
    }else{
      vano(g,detalle,x,b*.697,2.83,lacre,i===1?'abarrotes':'cortinaMetal',0x916445)
      vidrios(g,detalle,x,5.231,b*.684,2.072,.129,0x8c7861,true,3,lacre)
    }
  }
}

function leonRejas(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle) {
    zocalo(g,.817,0xbbada2)
    g.band(H-.077,.183,.391,0xb89b80)
    for(let i=1;i<6;i++) {
      const x=W*(i/6)
      panel(x,6.993,.036,.293,.618,cal)
      g.arch(x,7.291,.153,.34,.273,.081,cal,0xe1d5c4)
    }
  }
  for(const f of [.134,.374,.602,.868]){
    ventana(g,detalle,W*f,5.182,1.632,1.543,gris,'visillo',.061,3)
    ventana(g,detalle,W*f,1.99,1.384,1.489,gris,'visillo')
    if(detalle)rejas(g,W*f,1.99,.165,1.463,1.553,hierro)
  }
  if(detalle){
    garabato(g,.087*W,.442*W,.971,0x705443,.033)
    garabato(g,.443*W,.777*W,1.117,0x877755,.035)
    for(const f of [.039,.968])box(W*f,H/2,.097,.081,H,.091,0x886854)
  }
}

function segundaLeon(g,detalle) {
  const {W,H,box}=g
  if(!detalle) {
    zocalo(g,.841,0xa38a78)
    g.band(H-.094,.134,.351,0x92735a)
    g.band(3.249,.073,.116,0xcab9a1)
    box(.616*W,5.111,.278,W*.742,3.462,.556,cal)
  }
  for(const [j,f] of [.105,.314,.532,.781,.934].entries()){
    ventana(g,detalle,W*f,5.19,j===0?1.136:1.576,1.571,lacre,'cortina',j?.584:.046,3)
    if(j===2||j===3)puertaVieja(g,detalle,W*f,1.418,2.646,0x7a3831)
    else {
      ventana(g,detalle,W*f,1.931,1.32,1.526,lacre,'visillo')
      if(detalle)rejas(g,W*f,1.931,.184,1.308,1.556,lacre)
    }
  }
}

function fondoMercado(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.009,W,H,0xd7a587,'ladrillo',2.637,1.421)
    for(const y of [3.109,6.217,H-.147])g.band(y,.191,.124,gris)
    for(const f of [.021,.479,.978])box(W*f,H/2,.072,.161,H,.138,gris)
    box(W*.32,4.911,.274,W*.461,2.62,.552,0xccc0aa)
    panel(W*.782,1.506,.054,.31*W,2.627,0x67362e,'madera')
  }
  chapas(g,detalle,.143,W*.631,2.817)
  ventana(g,detalle,.321*W,5.079,.327*W,1.237,oliva,'cortina',.582,4)
  if(detalle)g.grille(W*.78,1.426,.161,.276*W,2.461,.331,0x6b4840)
}

export const galponesLeon={hastialesLeon,leonRejas,segundaLeon,fondoMercado}
