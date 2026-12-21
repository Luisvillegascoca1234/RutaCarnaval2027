import { cal, hierro, lados, zocalo, garabato } from './potosiNorteCasas'
import { colgante, guarda } from './potosiCasas'
import { cubiertaOchava } from './cubiertaOchava'

const marco=0x97a8ab, sombra=0x6e7979, sangre=0x963734, hueso=0xe6e1d2
const perfil={d:.512,alto:1.238,avance:4.061,pendiente:.411,fascia:0xc6bfaa,chapa:true}

function vidriera(g,detalle,x,b,uso){
  const {box,panel}=g
  const puerta=uso==='puerta', local=uso==='local'||uso==='entrada'
  const base=puerta||local?.21:.929
  const h=3.199-base
  if(!detalle){
    panel(x,base+h/2,.025,b+.357,h+.243,cal)
    panel(x,base+h/2,.044,b+.113,h+.078,sombra)
    panel(x,base+h/2,.053,b,h,local?0xe1dcd1:0xaac3c2,uso==='entrada'?'abarrotes':local?'celulares':puerta?'cristal':'oficina')
    box(x,base-.061,.082,b+.188,.099,.163,cal)
    return
  }
  g.frame(x,base+h*.5,.147,b,h,marco,.057,.138)
  const n=local?2:puerta?2:3
  for(let i=1;i<n;i++)panel(x-b*.5+i*b/n,base+h/2,.086,.084,h,marco)
  if(local){
    panel(x,2.662,.093,b,.085,0xbfc6bd)
    panel(x,.521,.104,b,.624,0x345867)
    g.label(uso==='entrada'?'LIMPIEZA EN SECO':'SERVICIO TÉCNICO',x,.687,.117,b*.804,.184,cal)
    return
  }
  const j=puerta?5:3
  for(let i=1;i<j;i++)panel(x,base+i*h/j,.087,b,.043,marco)
  panel(x,base+.303,.092,b,.588,marco)
  for(const s of lados)panel(x+s*b*.255,base+.306,.098,b*.358,.403,0x879798)
}

function tintoreriaAyacucho(g,detalle){
  const {W,H,box,band,panel,label,p}=g
  const esquina=p.ochava,ayacucho=p.lateral
  cubiertaOchava(g,detalle,esquina||!ayacucho,esquina||ayacucho,0xbebbb0,0xe0decf,perfil)
  if(!detalle){
    zocalo(g,.841,0xafa690,'cemento')
    band(H-.208,.171,.397,hueso)
    band(H-.389,.193,.279,cal)
    band(H-.571,.064,.147,0xb2ae9f)
  }else{
    const n=Math.round(W/1.351)
    for(let i=0;i<n;i++){
      const x=W*(i+.5)/n
      box(x,H-.334,.162,.166,.453,.337,cal)
      box(x,H-.263,.242,.239,.083,.249,0xd0cbbc)
    }
    for(let i=0;i<3;i++)g.line(.017,H-.525+.057*i,W,H-.589+.051*i,.328,.015,0x625b55)
  }
  if(esquina){
    const x=W/2,b=W*.567
    vidriera(g,detalle,x,b,'entrada')
    if(!detalle){
      box(x,3.073,.177,b+.193,.707,.227,0x517978)
      box(x,.171,.267,b+.336,.129,.51,0xc3af9f)
      box(x,.297,.147,b+.153,.121,.255,0xe5d0b7)
      return
    }
    panel(x,3.018,.319,b+.129,.318,cal)
    label('TINTORERÍA',x,3.278,.343,b*.734,.11,cal)
    label('VIRGEN DEL SOCAVÓN',x,3.019,.343,b,.157,sangre)
    box(W*.097,H-.41,.441,.048,.187,.843,hierro)
    g.flag(W*.089,H-.457,.895,1.17,.704,[0xc83330,0xf3c42c,0x21804f])
    return
  }
  if(ayacucho){
    for(const [f,b,t] of [[.107,1.87,'puerta'],[.285,1.502,'puerta'],[.485,1.712,'local'],[.722,1.868,'local'],[.923,1.344,'puerta']])
      vidriera(g,detalle,W*f,b,t)
    if(!detalle){
      box(W*.511,3.518,.163,W*.194,.845,.121,0x335475)
      box(W*.792,3.574,.171,W*.339,.974,.123,cal)
      return
    }
    label('SAMSUNG',W*.506,3.607,.246,W*.161,.371,0xe7dabc)
    label('Service',W*.506,3.307,.249,1.192,.144,hueso)
    panel(W*.692,3.568,.243,1.741,.881,0x893150)
    label('LG',W*.719,3.562,.263,.698,.441,cal)
    g.ring(W*.671,3.562,.264,.26,.241,.031,cal)
    panel(W*.663,3.701,.267,.069,.068,cal)
    label('SERVICE CENTER',W*.866,3.503,.26,W*.162,.142,sombra)
    panel(W*.105,2.914,.205,1.821,.821,0x25565d)
    label('DECOCAR',W*.105,2.925,.229,1.522,.217,cal)
    label('ARTE Y CALIDAD',W*.105,2.681,.229,1.481,.117,hueso)
    // Dos renglones colgados perpendicularmente sobre Ayacucho.
    colgante(g,W-.253,4.453,2.681,.516,0xc1b7a3,(f,a,y,d)=>{
      guarda(f,'TINTORERÍA',a,y,d,2.53,.393,sangre)
    })
    colgante(g,W-.253,3.931,2.207,.421,sangre,(f,a,y,d)=>{
      f.label('VIRGEN DEL SOCAVÓN',a,y,d,2.074,.195,cal)
    },.714)
    return
  }
  for(const [i,x] of [.092,.262,.434,.559,.735,.886].entries())
    vidriera(g,detalle,W*x,i%3===0?1.296:1.484,i>=3?'puerta':'ventana')
  if(!detalle)return
  garabato(g,W*.327,W*.397,1.234,hierro,.024)
  garabato(g,W*.939,W*.992,1.838,sangre,.03)
  panel(W*.212,2.778,.027,.327,.166,0x615c4d)
  colgante(g,1.239,3.519,1.839,.893,0xece2ce,(f,a,y,d)=>{
    f.label('LIMPIEZA',a,y+.273,d,1.735,.274,sangre)
    f.panel(a,y+.015,d,1.771,.241,sangre)
    f.label('VIRGEN DEL SOCAVÓN',a,y+.023,d+.009,1.693,.144,cal)
    f.label('SERVICIO EN SECO',a,y-.244,d,1.653,.137,hierro)
  })
}

export const tintoreriaSocavon={tintoreriaAyacucho}
