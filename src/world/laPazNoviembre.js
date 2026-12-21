import { rotonda } from './esquinaCircular'
import { cal, hierro, lados, puertaVieja } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { ventana, balcon } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'


const verdin=0x708578, marfil=0xe7ded1, roble=0x72402c, caoba=0x644138, arcilla=0x864337
const vino=0x722c35, pizarra=0x465968, gris=0xa19886, sillar=0xc1b49d

// En la curva del lado de la plaza las dos ventanas de cada nivel
// comparten el antepecho oscuro, pero sus vidrios son planos.
function curvaRancheria(g,detalle){
  const {W,H,p,box,panel}=g
  if(p.ochava) {
    const {losa,pasos,punto,paño}=rotonda(g)
    if(!detalle) {
      losa(.093,H-.093,.012,p.color)
      losa(.117,.61,.076,gris)
      losa(H-.137,.163,.215,0x845d47)
      for(let j=0;j<pasos;j++){
        const t=paño(j,.027)
        if(j>1&&j<10)t.panel(t.W/2,H/2,0,t.W,H-.995,0x837269)
        for(const y of [3.36,6.327])t.band(y,.031,.057,gris)
      }
    }
    for(const [a,b] of [[2,5],[7,10]]) {
      const t=g.plano(...punto(a,.085),...punto(b,.085))
      for(const y of [1.987,5.084,8.051]) {
        ventana(t,detalle,t.W/2,y,t.W*.927,y<3?1.998:1.232,gris,'oficina',.083)
        if(detalle&&y<3)rejas(t,t.W/2,y,.199,t.W,2.016,pizarra)
      }
    }
    return
  }
  if(!detalle) {
    zocalo(g,.612,gris)
    g.band(H-.067,.133,.264,0x906450)
    for(const y of [3.36,6.327])g.band(y,.031,.072,gris)
  }
  const vanos=p.tupiza?[[.173,.185],[.524,.204],[.857,.164]]:[[.493,.274]]
  for(const [f,b] of vanos) {
    const x=W*f
    if(!detalle)panel(x,H/2,.027,W*b+.121,H-1.077,0x9b8875)
    for(const y of [1.987,5.084,8.051]) {
      if(p.tupiza&&f===.857&&y<3)puertaVieja(g,detalle,x,1.342,2.972,verdin,.076)
      else{
        ventana(g,detalle,x,y,b*W,y<3?2.016:1.097,gris,'oficina',.063,3)
        if(detalle&&y<3)rejas(g,x,y,.193,W*b,2.03,hierro)
      }
    }
  }
  if(detalle&&!p.tupiza)garabato(g,.138,W*.28,.773,0x5d788d)
  if(detalle&&p.tupiza)box(.27*W,H/2,.129,.111,H,.142,arcilla)
}

function fotocopiasTupiza(g,detalle) {
  const {W,H,panel,box,label}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.018,W,H,marfil,'estuco',3.748,4.629)
    zocalo(g,.718,gris,'piedra',.028)
    for(const f of [.044,.425,.962]) {
      box(f*W,H/2,.042,.497,H,.072,0xddd3bf)
      box(f*W,H+.161,.011,.732,.331,.426,sillar)
      box(f*W,H+.291,.068,.781,.123,.487,gris)
    }
    g.band(H-.112,.108,.244,0xad9d85)
  }
  vano(g,detalle,W*.192,W*.201,2.652,verdin,'abarrotes',0xe7b582,.091)
  puertaVieja(g,detalle,W*.577,1.164,2.762,0x5c3925,.096)
  ventana(g,detalle,W*.873,1.918,1.327,1.441,roble,'visillo',.092,3)
  if(!detalle)return
  rejas(g,W*.873,1.918,.213,1.367,1.495,caoba)
  const a=W*.146
  box(a,2.876,.626,W*.197,.892,.098,0x468943)
  for(const s of lados)g.line(a+W*s*.085,3.27,a+W*s*.085,3.573,.113,.055,hierro)
  for(const s of lados)box(a+W*s*.085,3.241,.296,.048,.049,.627,hierro)
  label('TIENDA',a,3.082,.688,W*.161,.177,cal)
  label('Antártida',a,2.783,.688,W*.173,.21,cal)
  panel(.334*W,1.477,.116,.35,2.46,0xb7bf4e)
  const letras='FOTOCOPIAS'
  ;[...letras].forEach((l,i)=>label(l,.334*W,2.447-.218*i,.129,.217,.182,pizarra))
  g.ring(.422*W,2.682,.167,0,0,.228,0x353b80)
  label('tigo',.422*W,2.682,.177,.363,.134,cal)
  cajaLuz(g,.423*W,1.637)
  garabato(g,.698*W,.793*W,1.087,0x564b44,.053)
}

function orlasLaPaz(g,detalle){
  const {W,H,panel,box,label}=g
  if(!detalle){
    g.mosaico(W/2,1.692,.011,W,3.379,0xe8e0d4,'azulejos',2.057,1.743)
    box(.396*W,(3.238+H)/2,.402,.791*W,H-3.238,.81,0xf6f1ec)
    for(const f of [.012,.297,.606,.778,.988]) {
      box(W*f,(H+3.193)/2,.449,.214,H-3.034,1.052,cal)
      panel(W*f,(H+3.246)/2,.985,.148,H-3.258,0x7692a0)
    }
    g.band(3.288,.189,.986,cal)
    g.band(H-.147,.206,1.028,cal)
    panel(.5*W,2.917,.031,W-.391,.492,0xc1b5a9,'malla')
    g.band(1.107,.108,.048,pizarra)
  }
  const x=.884*W
  for(const y of [5.11,8.031]){
    for(const [f,b] of [[.151,.249],[.451,.253],[.694,.121]])
      ventana(g,detalle,f*W,y,b*W,1.513,pizarra,'visillo',.836,Math.round(b*W/.665))
    ventana(g,detalle,x,y-.235,W*.151,2.107,roble,'visillo',.057,3)
    balcon(g,detalle,x,y-1.641,.204*W,g.p.color,true,1.038)
    if(detalle)for(let j=-2;j<=2;j++)for(const s of lados)
      g.ring(x+.464*j+s*.1,y-1.218,1.014,.089,.239,.024,0x957340,9)
  }
  for(const f of [.096,.24,.661,.932]) {
    const a=f*W,b=.111*W
    if(!detalle)panel(a,1.892,.061,b,1.489,0xa75856,'cortinaMetal')
    else g.frame(a,1.892,.118,b,1.489,vino)
  }
  vano(g,detalle,W*.442,.246*W,2.513,vino,'cochera',0xa35759)
  vano(g,detalle,.804*W,1.358,2.546,vino,'gastronomia',0xa78360)
  if(!detalle)return
  for(let i=0;i<31;i++){
    const a=(i+.5)*W/31
    g.round(a,H-.05,H+.43,.915,.058,marfil,.085,6)
    g.round(a,H+.064,H+.223,.915,.099,marfil,.074,6)
  }
  box(W/2,H+.431,.914,W,.111,.258,marfil)
  label('ALMUERZO',W*.804,1.753,.097,1.123,.157,0x98df69)
  label('FAMILIAR',W*.804,1.547,.097,1.014,.153,0x98df69)
  cajaLuz(g,.307*W,1.736)
}

// Cinco huecos de paño pequeño con sus dinteles a la misma altura.
// Los dos de la planta baja llevan lama y barrotes claros.
function sillaresLaPaz(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.018,W,H,0xdbc9ac,'piedra',2.696,1.548)
    for(const y of [3.157,H-1.003,H-.363,H-.059])g.band(y,.114,.122,gris)
    box(W*.209,3.217,.097,W*.35,.353,.152,0xb7aba1)
  }else {
    for(let y=.488;y<H;y+=.387)panel(W/2,y,.022,W,.013,0xb4a58f)
    for(let j=0;j<23;j++)panel(.171+g.r()*(W-.342),3.731+.65*g.r(),.026,.269+g.r()*.31,.176,0xbaad99)
    cajaLuz(g,.751*W,.512)
    garabato(g,.076*W,.238*W,.996,0x7e8e9a,.113)
    panel(.956*W,2.024,.138,.594,1.281,0xe6b6a6,'afiches')
  }
  for(const f of [.116,.291,.471,.66,.845]){
    ventana(g,detalle,W*f,5.382,1.156,1.174,cal,'visillo',.063)
    if(!detalle)box(W*f,6.122,.077,1.516,.187,.154,gris)
  }
  vano(g,detalle,W*.209,W*.311,2.823,gris,'metal',0xcbd0d0,.067)
  puertaVieja(g,detalle,W*.506,W*.111,2.341,0xbcbcba,.078)
  for(const f of [.665,.824]) {
    ventana(g,detalle,W*f,1.919,1.293,1.231,marfil,'cortina',.057)
    if(detalle)for(let j=-3;j<=3;j++)box(W*f,1.923+j*.183,.173,1.263,.036,.091,cal,.31)
  }
  vano(g,detalle,W*.955,.835,2.453,roble,'porton',0xb67949,.082)
}

function esquinaSillar(g,detalle) {
  const {W,H,p,panel,box}=g
  if(!detalle) {
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',4.316,3.797)
    zocalo(g,1.354,0xb1a087,'piedra',.018)
    for(const y of [3.886,H-.043])g.band(y,.106,.146,0x977b5c)
  }
  if(p.ochava) {
    vano(g,detalle,.493*W,W*.619,2.794,verdin,'porton',0x94ad94)
    if(detalle)garabato(g,.22*W,.726*W,.833,0x63625a,.104)
    return
  }
  for(const f of p.noviembre?[.263]:[.264,.741]){
    ventana(g,detalle,W*f,2.247,1.348,1.073,caoba,'visillo',.069)
    if(detalle) {
      for(let j=-3;j<=3;j++)box(W*f,2.242+j*.151,.206,1.389,.044,.065,cal)
      for(const s of lados)box(W*f+s*.239,2.247,.188,.033,1.037,.066,cal)
    }
  }
  if(p.noviembre)puertaVieja(g,detalle,.814*W,1.255,2.476,roble,.078)
  if(detalle) {
    if(p.noviembre)g.label('Bolívar',.291*W,.735,.071,2.291,.43,0x497390)
    else garabato(g,.386*W,.613*W,1.528,0x736c60,.04)
    for(const f of [.217,.467,.848])for(let j=0;j<4;j++) {
      const a=H-j*.288
      g.line(W*f+(j%2)*.076,a,W*f+.076*((j+1)%2),a-.288,.033,.02,0x816649)
    }
    panel(.572*W,3.11,.041,.439,.273,0xc6b098,'afiches')
  }
}

export const laPazNoviembre={curvaRancheria,fotocopiasTupiza,orlasLaPaz,sillaresLaPaz,esquinaSillar}
