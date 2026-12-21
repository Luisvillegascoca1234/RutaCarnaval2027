import { cal, blanco, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { calamina } from './rodriguezPiezas'
import { traje, mural } from './trajesLaPaz'

const azul=0x284778, rojo=0xbc3935, oro=0xe1b447, nogal=0x694138, verde=0x317e62, bronce=0x56342c
const letras=[rojo,oro,verde,azul]

function nevado(g,x,y,d,b) {
  g.ring(x,y,d,0,0,b*.51,azul,20)
  g.ring(x,y,d+.004,0,0,b*.461,0x5898bf,20)
  for(let j=-1;j<2;j++) {
    const u=x+b*j*.185,v=y+b*(j?-.066:.015)
    const p=(a,t)=>[u+b*a,v+b*t,d+.008+j*.002]
    g.quad(p(-.245,-.094),p(.219,-.094),p(.076,.066),p(-.047,.179),blanco)
    g.quad(p(-.245,-.094),p(.223,-.094),p(.05,-.052),p(-.047,.071),azul)
  }
  for(const j of lados)g.line(x-b*.183,y-.181*b,x+b*.148,y-(.177+.022*j)*b,d+.012,.014,cal)
}

function universoIllimani(g,detalle) {
  const {W,H,box,panel,label,ring}=g
  if(!detalle) {
    zocalo(g,.654,0xc16138,'baldosa')
    g.band(H-.057,.107,.342,cal)
    g.band(4.606,.081,.171,0xd3b288)
    for(const s of lados)panel(W*(.5+s*.291),2.675,.028,.414*W,3.927,cal)
  }
  for(const f of [.161,.475,.802])ventana(g,detalle,W*f,5.995,1.318,1.41,cal,'visillo')
  puertaVieja(g,detalle,W*.498,2.016,3.191,bronce,.074,4)
  for(const s of lados) {
    const a=(.5+s*.291)*W, oriente=s===1
    const x=a+.088*W,u=a-.103*W
    vano(g,detalle,x,W*.149,2.946,bronce,'telas',0x866254,.061)
    ventana(g,detalle,u,1.909,W*.114,1.515,bronce,'ropa',.058)
    if(!detalle){
      box(x,.202,.241,.153*W,.164,.443,0x985239)
      continue
    }
    g.grille(x,1.158,.192,W*.148,1.839,.309,bronce)
    const centro=a-.049*W*s
    label('Bordados',centro,4.331,.051,W*.222,.394,oriente?verde:rojo)
    const nombre=oriente?'ILLIMANI':'UNIVERSO', b=.318*W/nombre.length
    for(const [j,l] of [...nombre].entries()){
      const t=centro+(j-(nombre.length-1)*.5)*b
      label(l,t+.019,3.861,.053,b*1.114,.475,azul)
      label(l,t,3.891,.057,b*1.012,.431,letras[(j+2*oriente)%4])
    }
    const icono=a+.152*W*s
    if(oriente)nevado(g,icono,4.031,.054,1.033)
    else {
      ring(icono,4.059,.054,0,0,.526,azul,18)
      for(let j=0;j<13;j++)ring(icono+.414*(g.r()-.5),4.064+.657*(g.r()-.5),.061,0,0,.013+g.r()*.035,cal,6)
      ring(icono+.201,4.162,.066,0,0,.111,0x6bafa8)
    }
    mural(g,a-W*.185,1.674,.057,1.44,oriente?verde:azul)
    panel(u,.914,.142,1.549,.394,0xd1913d)
    label(oriente?'TEJIDOS':'BORDADOS',u,.914,.157,1.371,.183,cal)
    panel(a-.017*W,1.897,.056,.38,1.421,0xf0bb43)
    for(const [j,l] of [...'VIVA'].entries())label(l,a-.017*W,2.428-j*.344,.062,.288,.226,letras[j])
  }
  traje(g,detalle,.068*W,.441,azul,0)
  traje(g,detalle,.125*W,.446,0x29222b,2)
  traje(g,detalle,.181*W,.454,verde,1)
  traje(g,detalle,.591*W,.438,rojo,1)
}

function arteNativo(g,detalle){
  const {W,panel,box,label}=g
  const x=W*.484
  calamina(g,detalle,0xa39d8e,0x796e5f,3.86,1.048)
  puertaVieja(g,detalle,x,1.729,2.653,0x7f3635,.084,4)
  if(!detalle){
    zocalo(g,.467,0x875849,'baldosa')
    g.mosaico(W/2,2.049,.013,W,3.764,0xf3ecd9,'estuco',3.91,3.731)
    box(x,3.258,.116,2.441,.168,.296,cal)
    return
  }
  panel(x,3.024,.243,2.64,.364,cal)
  label('EL ARTE NATIVO',x,3.031,.251,2.477,.246,verde)
  panel(x,3.693,.052,.793,.567,azul)
  g.ring(x,3.702,.063,0,0,.211,0xc4bc7d)
  for(const s of lados){
    const u=x+s*1.087
    for(const [j,l] of [...'BORDADOS'].entries())label(l,u,2.678-j*.284,.056,.218,.212,letras[j%4])
    mural(g,x+s*1.732,2.107,.037,1.437,s<0?azul:verde)
  }
  garabato(g,.183,1.703,.768,0xa08c7b,.052)
}

function intiRaymi(g,detalle) {
  const {W,H,panel,label,box}=g
  if(!detalle){
    zocalo(g,.971,0xab9c85)
    g.band(H-.111,.174,.35,0x995443)
    for(const s of lados) {
      const x=s<0?.129*W:W*.811,b=W*(s<0?.256:.378)
      box(x,4.995,.332,b,3.256,.664,blanco)
      box(x,H-.057,.418,b+.121,.172,.894,0x9f5646)
    }
  }
  for(const f of [.124,.364,.522,.757,.913])ventana(g,detalle,f*W,5.291,f<.2?1.91:1.481,1.579,nogal,f<.6?'cortina':'visillo',f<.258||f>.623?.705:.044)
  puertaVieja(g,detalle,W*.177,1.26,2.821,bronce)
  vano(g,detalle,.425*W,1.361,2.741,bronce,'telas',0x918374)
  ventana(g,detalle,.727*W,1.948,1.965,1.349,nogal,'visillo')
  vano(g,detalle,.893*W,1.78,2.784,nogal,'ropa',0xa68d7b)
  if(!detalle)return
  rejas(g,.425*W,1.549,.171,1.396,2.839,cal)
  rejas(g,.727*W,1.948,.154,1.926,1.431,hierro)
  panel(W*.424,3.814,.031,W*.319,.778,cal)
  g.frame(W*.424,3.814,.064,W*.321,.786,hierro,.035,.046)
  label('BORDADOS',W*.336,3.806,.083,W*.133,.412,rojo)
  label('INTI RAYMI',W*.496,3.806,.083,W*.165,.412,verde)
  panel(W*.702,3.904,.691,W*.154,1.521,0xc6dbdb)
  g.frame(W*.702,3.904,.737,W*.154,1.521,hierro,.037,.061)
  mural(g,W*.701,3.889,.747,1.528,rojo)
  for(let j=0;j<11;j++){
    const a=Math.PI*j/10
    g.line(W*.701+.643*Math.cos(a),3.583+.637*Math.sin(a),W*.701+.821*Math.cos(a),3.583+.944*Math.sin(a),.738,.049,oro)
  }
}

export const talleresLaPaz={universoIllimani,arteNativo,intiRaymi}
