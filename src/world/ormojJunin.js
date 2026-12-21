import { cal, hierro, lados, garabato, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { colgante, guarda, tejado } from './potosiCasas'
import { cubiertaOchava } from './cubiertaOchava'

const azul=0x254e72, ocre=0xd49842, rojo=0xa04733, tierra=0xbaa58e, maiz=0xf2c938
const perfil={chapa:true,alto:.617,d:.389,avance:3.218,pendiente:.424,fascia:0x674938}

function rueda(g,x,y,r){
  g.ring(x,y,.053,0,0,r,ocre,14)
  for(let i=0;i<14;i++){
    const a=i*Math.PI/7
    g.line(x,y,x+r*Math.cos(a),y+r*Math.sin(a),.059,.018,0xe3c59c)
  }
  for(const s of lados)g.panel(x,y+s*.046,.072,r*2.593,.037,0xd8b988)
  g.label('ORMOJ',x,y,.074,r*2.879,r*.623,azul)
  for(const [t,s] of [['CENTRO',1],['TÉCNICO',-1]]){
    for(const [i,l] of [...t].entries()){
      const a=(i/(t.length-1)-.5)*1.844
      g.label(l,x+r*Math.sin(a)*1.193,y+s*r*Math.cos(a)*1.216,.067,r*.398,r*.348,hierro)
    }
  }
}

function copiadora(g,x,y,b){
  const {panel,quad}=g
  const p=(s,t,d=.058)=>[x+s*b,y+t*b,d]
  quad(p(-.315,-.461),p(.221,-.451),p(.221,.392),p(-.315,.422),0xb7af9f)
  quad(p(.221,-.451),p(.424,-.339),p(.424,.416),p(.221,.392),0x7e837c)
  quad(p(-.315,.422),p(.221,.392),p(.424,.416),p(-.086,.514),0x848e89)
  for(const j of [1,2,3])panel(x-.043*b,y-.446*b+j*b*.149,.063,b*.493,.019,0x626e6a)
  for(const j of [0,1])g.line(x-.267*b,y+.156*b-j*.189,x-.557*b,y+.291*b-j*.189,.066,.065,0x45616c)
  panel(x-.037*b,y+.14*b,.064,b*.521,b*.176,0x616c70)
}

function ormojJunin(g,detalle){
  const {W,H,p,box,panel,band,label}=g
  const junin=p.lateral,esquina=p.ochava
  cubiertaOchava(g,detalle,!junin,esquina||junin,0x887254,0x927966,perfil)
  if(!detalle){
    zocalo(g,.504,0x887361,'cemento')
    band(3.554,.102,.091,0xd4bc9f)
    band(H-.44,.142,.167,0x9d7e5a)
  }
  if(esquina){
    const x=W/2,b=1.486
    if(!detalle)panel(x,1.633,.051,b+.406,3.018,maiz)
    vano(g,detalle,x,b,2.693,0xd4b252,'madera',0x674537,.078)
    if(!detalle)return
    rueda(g,x,3.649,.393)
    panel(W*.125,2.176,.126,.424,.55,0xd4cdc2,'afiches')
    panel(W*.873,1.061,.122,.387,.574,0xbec5b9,'afiches')
    g.line(x-.489,2.341,x+.239,2.515,.209,.01,0xc4c0a3)
    return
  }
  if(!detalle){
    panel(W/2,1.966,.026,W-.085,3.148,tierra,'estuco')
    band(3.491,.068,.055,junin?rojo:azul)
    panel(W/2,.507,.039,W,.054,0x4d8391)
  }else{
    rueda(g,W*.451,2.041,.835)
    if(junin){
      for(const s of lados)g.line(W*.456+s*.412,2.968,W*.456+s*1.193,3.156,.063,.128,0x926544)
    }else{
      label('Venta de Máquinas de Oficina',W*.45,3.297,.071,W*.762,.181,rojo)
      label('Líderes en Asistencia Técnica',W*.499,.9,.073,W*.741,.211,rojo)
      label('REPARACIONES Y REPUESTOS',W*.518,.698,.075,W*.528,.116,0x784e3d)
      copiadora(g,.805*W,2.017,1.723)
      panel(W*.109,2.137,.057,.63,1.014,0x8c9696)
      panel(W*.11,2.217,.062,.566,.147,0x526871)
    }
    const x=junin?W-.182:.193
    box(x,H*.51,.243,.087,H-.433,.11,0x88664c)
    panel(x+(junin?-.372:.389),2.762,.082,.48,.354,azul)
    label('CALLE',x+(junin?-.372:.389),2.85,.094,.271,.062,cal)
    label(junin?'JUNÍN':'POTOSÍ',x+(junin?-.372:.389),2.739,.094,.404,.081,cal)
  }
}

function sastreJunin(g,detalle){
  const {W,H,box,panel,label,p}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,p.color,'estuco',2.811,2.73)
    panel(W*.679,.515,.024,W*.642,.786,0xad5a44,'estuco')
    box(W*.679,H*.544,.031,W*.636,H*.821,.079,0xc5b59e)
    panel(W*.812,1.978,.084,W*.214,2.841,0xe4d7bd,'estuco')
    panel(W*.184,1.873,.054,W*.227,3.39,0xe4d8be,'estuco')
    g.band(H-.062,.162,.117,0x938266)
  }else{
    garabato(g,W*.219,W*.397,1.521,0x586d46,.089)
    garabato(g,W*.428,W*.625,1.534,0x54473e,.097)
    garabato(g,W*.763,W*.94,1.087,0x524e49,.106)
    label('SASTRERÍA',W*.152,3.265,.083,W*.16,.283,azul)
    label('Mayta',W*.28,3.235,.085,W*.079,.251,azul)
    panel(W*.714,1.353,.172,.238,1.993,0xc09772,'afiches')
  }
  puertaVieja(g,detalle,W*.185,1.745,2.733,0x644339,.089)
  vano(g,detalle,W*.663,1.058,2.344,0x9f887b,'abarrotes',0xc58168,.106)
  vano(g,detalle,W*.815,1.149,2.271,0xb6a594,'madera',0x74564b,.106)
}

function saltenasPotosinas(g,detalle){
  const {W,H,box,panel,label}=g
  const x=W*.478
  tejado(g,detalle,{metal:1,d:.327,alto:.603})
  if(!detalle){
    zocalo(g,.611,0x947468,'cemento')
    g.band(H-.364,.162,.264,0xc5b195)
    g.band(H-.471,.084,.132,0xd3bc9a)
    panel(x,1.907,.031,W*.411,2.466,0xf6e6d0,'estuco')
    box(x,3.496,.146,W*.721,.946,.158,maiz)
    for(const f of [.142,.8])panel(W*f,1.589,.048,1.959,2.93,maiz,'azulejos')
  }
  for(const f of [.142,.8])vano(g,detalle,W*f,1.513,2.509,0xd5aa3a,'madera',0x674033,.076)
  if(!detalle)return
  const texto='SALTEÑAS POTOSINAS'
  for(const [i,l] of [...texto].entries()){
    const a=(i/(texto.length-1)-.5)*2.756
    label(l,x+W*.184*Math.sin(a),1.292+1.524*Math.cos(a),.053,.278,.361,hierro)
  }
  g.arch(x,1.916,.058,.589,.283,.048,0x945429,0xe3a234,12,.019)
  panel(x,1.923,.071,1.217,.052,0x8d5032)
  for(let i=-2;i<3;i++)g.line(x+i*.16,1.976,x+.057+i*.16,2.079,.071,.034,0xc08031)
  guarda(g,'LA SALTEÑA',x,1.431,.062,W*.331,.513,rojo)
  label('DE POLLO Y CARNE',x,.932,.057,W*.274,.188,0x84342b)
  guarda(g,'SALTEÑAS POTOSINAS  LA SALTEÑA',x,3.571,.241,W*.664,.402,0x725029)
  label('SÁNDWICHES Y TUCUMANAS',x,3.223,.243,W*.477,.138,rojo)
  colgante(g,W*.257,3.111,.871,1.023,maiz,(f,a,y,d)=>{
    f.label('LA SALTEÑA',a,y+.28,d,.827,.127,hierro)
    f.panel(a,y-.199,d,.865,.617,0xb42822)
    f.label('Coca-Cola',a,y-.231,d+.01,.813,.146,cal)
  },.303)
  box(.929*W,3.323,.168,.118,1.025,.132,0x8f9592)
  g.round(.929*W,3.776,4.086,.182,.24,0x81908d,.184,10)
  garabato(g,W*.896,W*.988,1.347,0x6d6056)
}

export const esquinaOrmoj={ormojJunin,sastreJunin,saltenasPotosinas}
