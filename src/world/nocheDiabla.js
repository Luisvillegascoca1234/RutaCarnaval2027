import { cal, hierro, lados, vano, garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const ceniza=0xb0a28e, teja=0xa25234, tiza=0xe7dfcf, pino=0x955f3b

// La cornisa de cada entrada se quiebra dos veces debajo del hastial.
// El voladizo sobre la reja es de chapa oscura, el de los batientes de teja.
function tejadillo(g,detalle,x,b,c){
  const {quad,box}=g
  const p=(s,d,y=0)=>[x+s*(b/2+.187),4.437-1.246*Math.abs(s)+y,d]
  if(!detalle){
    for(const s of lados){
      quad(p(0,.594),p(s,.594),p(s,.011),p(0,.011),c)
      quad(p(0,.507,-.058),p(s*.89,.507,-.058),[x+s*b/2,3.219,.507],[x,3.219,.507],tiza)
      for(const z of [.074,.507])quad(p(0,z),p(s,z),p(s,z,-.084),p(0,z,-.084),c)
      box(x+s*(b*.369),3.225,.236,b*.263,.296,.487,tiza)
      box(x+s*b*.431,2.975,.223,b*.138,.298,.461,tiza)
      box(x+s*(b/2-.088),1.588,.142,.179,2.933,.302,cal)
    }
    return
  }
  for(const s of lados){
    for(let j=0;j<5;j++){
      const d=.051+j*.102
      quad(p(0,d),p(s,d),p(s,d+.042,.039),p(0,d+.042,.039),s===1?c:c===teja?0x91432d:0x484446)
    }
  }
  box(x,3.178,.217,.277,.105,.165,ceniza)
  box(x,3.104,.226,.193,.062,.139,cal)
}

function nocheDiabla(g,detalle){
  const {W,H,box,panel,band,label}=g
  const puerta=.642*W, reja=.234*W
  if(!detalle){
    g.mosaico(W/2,H*.5,.018,W,H,tiza,'estuco',3.183,2.935)
    panel(.92*W,H/2,.021,.16*W,H,0xcdbc9f,'estuco')
    for(let y=.482;y<H;y+=.629)panel(.417*W,y,.031,.834*W,.021,0x79695d)
    box(.417*W,H-.196,.43,.834*W,.357,.859,tiza)
    band(H+.022,.066,1.08,ceniza)
  }else{
    for(let i=0;i<12;i++)box(W*(.838+.013*i),H+.047,.591,.057,.044,1.188,0xcbb99e)
    for(const f of [.427,.831])box(W*f,4.743,.121,.063,6.063,.075,0x625a4c)
    cajaLuz(g,W*.411,1.323,.143)
    cajaLuz(g,W*.469,1.323,.143)
    garabato(g,.245,W*.133,.677,0x7c6e70,.054)
    const x=W*.636
    for(const y of [5.439,6.027])box(x,y,.14,.394*W,.029,.054,hierro)
    label('NOCHE',x,6.112,.212,W*.19,.271,hierro)
    label('DIABLA',x,5.713,.171,W*.373,.52,0x5b2827)
    label('DIABLA',x-.021,5.749,.216,W*.373,.52,0xae282c)
    for(const s of lados){
      const a=x+s*.162*W
      g.line(a,5.919,a+s*.072,6.1,.224,.094,0xa32f2c)
      g.line(a+s*.072,6.1,a+s*.048,6.181,.225,.044,0xa32f2c)
    }
  }
  ventana(g,detalle,W*.298,6.123,1.783,2.089,0x574033,'cristal',.066,2)
  ventana(g,detalle,W*.921,6.123,1.117,2.069,ceniza,'visillo',.076,1)
  vano(g,detalle,reja,1.226,2.785,tiza,'espejo',0xc0b59f,.064)
  if(detalle)rejas(g,reja,1.522,.191,1.193,2.735,hierro)
  puertaVieja(g,detalle,puerta,1.774,2.778,pino,.104,3)
  puertaVieja(g,detalle,W*.899,1.088,2.777,pino,.067,3)
  tejadillo(g,detalle,reja,1.943,hierro)
  tejadillo(g,detalle,puerta,2.483,teja)
}

export const nocheCochabamba={nocheDiabla}
