import { ventana } from './carpinteria'
import { cal, garabato, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz, letrasVerticales } from './potosiCasas'
import { rejas } from './edificiosPagador'

const azul=0x296196, cobalto=0x1c4978, marfil=0xece0c9, nogal=0x684839, tinta=0x3b3738
const rosa=0xc7847e, vino=0x803d3e, yeso=0xe9dbca, piedra=0xbfab8e

function dieselSanchez(g,detalle){
  const {W,H,band,panel,label,box}=g
  if(!detalle){
    zocalo(g,.481,piedra)
    for(const y of [H-.09,9.672])band(y,.195,.367,azul)
    band(9.481,.237,.518,cal)
    panel(W*.226,.778,.068,.832,.83,piedra,'azulejos')
    for(const y of [5.777,8.421]){
      panel(W/2,y,.023,W*.91,1.823,azul)
      panel(W/2,y,.034,W*.891,1.632,cal)
      box(W/2,y-.871,.11,W*.924,.125,.237,azul)
    }
  }else{
    const t=.311*W
    label('DIESEL SANCHEZ',t,3.628,.131,W*.564,.474,cobalto)
    label('REPUESTOS MERCEDES BENZ  SCANIA  VOLVO',t,3.239,.134,W*.532,.134,cobalto)
    box(W*.991,6.115,.181,.086,12.207,.118,0x7d8890)
    garabato(g,W*.722,W*.817,1.717,0x56544f,.066)
    for(const a of [.164,.524]){
      for(const s of lados){
        const x=W*a+s*.847
        panel(x,1.44,.229,.341,2.561,azul,'metal')
        for(let j=0;j<6;j++)panel(x+(j-2.5)*.052,1.44,.241,.024,2.498,j===4?0x385178:0x3e6493)
      }
      for(const k of [-1,0,1])panel(W*a+.517*k,2.709,.22,.47,.367,0x424c54,'cristal')
      if(a<.3)panel(W*a,1.332,.215,1.203,2.34,0x26252a)
    }
  }
  for(const f of [.164,.524])vano(g,detalle,f*W,1.924,2.761,azul,'repuestos',0xbab7b2,.086)
  puertaVieja(g,detalle,W*.879,1.157,2.829,nogal,.07)
  for(const [i,f] of [.193,.502,.829].entries()){
    for(const y of [5.763,8.422,11.355]){
      const angosta=i===2&&y>8
      ventana(g,detalle,W*f,y,angosta?1.104:1.823,y>10?1.231:1.456,0xd4d3c6,i===0?'cortina':'visillo',.063,angosta?2:3)
    }
    if(!detalle)panel(W*f,H-.542,.079,.422,.086,0xa35537)
  }
}

function mayoGrafika(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle){
    box(W/2,(H+3.528)/2,.364,W,H-3.528,.787,rosa)
    box(W/2,(H+3.547)/2,.763,.417,H-3.563,.193,0xae6864)
    box(W/2,3.747,.806,W-.471,1.694,.16,marfil)
    panel(W/2,3.747,.892,W-.594,1.559,0xe87653)
    panel(W*.724,1.971,.052,W*.42,3.467,0x4b3734)
    panel(W*.717,1.526,.065,W*.405,2.703,vino,'cochera')
    for(const f of [.224,.754]){
      const x=W*f
      box(x,7.929,.802,W*.391,1.565,.163,cal)
      box(x,11.487,.784,W*.396,1.79,.182,cal)
    }
  }else{
    const t=W*.466
    label('Mayo',W*.237,3.72,.945,W*.273,.514,tinta)
    label('Grafika',W*.735,3.72,.945,W*.373,.503,tinta)
    for(const s of lados){
      const a=t+s*.235
      g.ring(a,3.734,.964,.139,.184,.111,tinta,16)
      g.ring(a-.052,3.824,.973,0,0,.067,cal)
    }
    panel(t,3.673,.99,.178,.064,tinta)
    for(let i=0;i<20;i++)panel(W*(.536+i*.019),1.524,.182,.046,2.683,i%3?0x673839:0x764242)
    cajaLuz(g,.064*W,2.146)
    cajaLuz(g,.126*W,2.146)
    panel(W*.761,2.491,.232,.365,.441,nogal,'afiches')
    box(W*.509,10.241,.879,.031,4.327,.042,tinta)
    g.line(W*.493,6.231,W*.518,4.781,.924,.431,rosa)
  }
  vano(g,detalle,W*.284,1.788,2.945,tinta,'libros',0x8e938f,.123)
  for(const f of [.232,.742])for(const y of [6.194,9.713]){
    ventana(g,detalle,W*f,y,W*.341,1.614,0x623c34,f>.5||y>8?'visillo':'cristal',.787,4)
  }
}

function sastreriaGarcia(g,detalle){
  const {W,H,box,band,panel,label}=g
  const x=.517*W
  if(!detalle){
    zocalo(g,.766,piedra,'cemento')
    band(.912,.075,.071,0x8f7768)
    box(W/2,(H+3.377)/2,.413,W,H-3.377,.891,marfil)
    band(H-.132,.143,1.066,0xa0978b)
    band(3.413,.109,.999,0x917659)
    for(let i=0;i<5;i++)box(.129+(W-.258)*i/4,5.354,.911,.179,3.781,.13,i===2?nogal:yeso)
    panel(x,2.983,.097,2.102,.401,0xeee8db)
    panel(W*.802,1.497,.109,1.334,2.593,0x37302b)
  }else{
    for(const f of [.391,.426,.916,.95])cajaLuz(g,W*f,2.049)
    label('GARCIA',x,2.989,.129,1.236,.273,tinta)
    for(const s of lados)letrasVerticales(g,'SASTRERÍA',x+s*1.023,1.697,.139,2.633,.247,tinta)
    const a=W*.715
    for(let j=0;j<9;j++){
      const y=.663+j*.259,t=a+j*.059
      panel(t,y,.271,.306,.25,0x215a3c)
      label('FOTOCOPIA'[8-j],t,y,.29,.247,.211,0x71b454)
    }
    panel(W*.785,.692,.133,1.139,.172,0x735133)
    for(let j=0;j<5;j++)panel(W*.221+j*.161,1.555,.12,.13,1.774,j%2?0xbca9ae:0xb0323d,'telas')
  }
  puertaVieja(g,detalle,W*.328,1.294,2.594,nogal,.087,4)
  vano(g,detalle,x,1.321,2.676,0x553d26,'ropa',0xc4955b,.072)
  vano(g,detalle,W*.823,1.548,2.605,nogal,'libros',0xb08763,.061)
  for(const f of [.119,.632]){
    ventana(g,detalle,W*f,1.918,1.493,1.176,nogal,'visillo',.076)
    if(detalle)rejas(g,W*f,1.911,.221,1.481,1.159,nogal)
  }
  for(let i=0;i<4;i++){
    const t=W*(i+.5)/4,b=W/4-.196
    ventana(g,detalle,t,6.198,b,1.831,nogal,i===1?'oficina':'visillo',.903,5)
    if(detalle)for(const s of lados)panel(t,6.214+s*.288,1.022,b,.052,nogal)
  }
}

export const negociosMontesinos={dieselSanchez,mayoGrafika,sastreriaGarcia}
