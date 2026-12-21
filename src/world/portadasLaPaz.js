import { cal, hierro, lados, puertaVieja, vidrios } from './octubreNortePiezas'
import { vano,zocalo,garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { chapas,tejado,cajaLuz } from './potosiCasas'
import { mural } from './trajesLaPaz'

const roble=0x673e30, nogal=0x5c3931, sillar=0xb1a492, pino=0x976947, acero=0x485055

// El desprendimiento del revoque recorre las jambas y el zócalo.
// Las hojas de tablas simples alternan con portones de cuarterones.
export function revoqueGastado(g,detalle) {
  const {p}=g
  paredGastada(g,detalle)
  if(p.customRoof)tejado(g,detalle,{d:.521,fondo:p.cumbrera||3.871,alto:p.flecha||1.073,tono:p.teja||0xb28b6f,metal:p.metal||0})
}

export function paredGastada(g,detalle) {
  const {W,H,p,panel,box,r}=g
  const h=p.altoBase||.83
  const y=H-.033
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',4.642,3.626)
    zocalo(g,h,p.zocalo||sillar,'piedra',.02)
    if(p.cinta)g.band(p.cinta,.104,.12,0xc6b79c)
    if(!p.customRoof)g.band(H-.118,.143,.464,p.alero||0xb8a58c)
  }else{
    for(let i=0;i<W*2.24;i++) {
      const x=.124+r()*(W-.248),u=x+(r()-.5)*.184
      const f=r()>.417?h+.104:y-.102
      const d=f>1.68?-.08:.08
      g.quad([x-.091,f,.027],[x+.083,f,.027],[u+.036,f+d*.82,.027],
        [u-.028,f+d*(.412+r()*2.92),.027],i%3?0xb3a18b:0xd3c6b3)
    }
    if(p.grieta){
      let u=p.grieta*W
      for(let i=0;i<8;i++){
        const v=u+.36*(r()-.5)
        g.line(u,H-i*.315,v,H-(i+1)*.315,.034,.014,0x806b58)
        u=v
      }
    }
    if(p.pinta)garabato(g,W*p.pinta[0],W*p.pinta[1],h+.196,0x797268,.04)
    if(p.contador)cajaLuz(g,W*p.contador,1.144,.079)
  }
  for(const [f,b,t,hueco,c] of p.vanos) {
    const x=f*W,color=c||p.marco||roble
    if(t==='reja'||t==='ventana'){
      ventana(g,detalle,x,p.antepecho||1.993,b,hueco||1.264,color,'visillo',.058,Math.round(b/.657))
      if(detalle&&t==='reja')rejas(g,x,p.antepecho||1.993,.183,b,hueco||1.264,p.reja||acero)
      continue
    }
    const altura=hueco||2.671
    if(t==='madera')puertaVieja(g,detalle,x,b,altura,color,.078)
    else if(t==='tabla') {
      if(!detalle)panel(x,altura/2+.117,.048,b+.135,altura+.184,0x4f4237)
      const n=Math.ceil(b/.176)
      for(let j=0;j<n;j++){
        const a=x+b*((j+.5)/n-.5)
        if(!detalle)panel(a,altura/2+.159,.078,b/n-.012,altura-.142,j%3?color:0x866855,'madera')
        else panel(a,altura*.94,.092,.017,.018,0x322e28)
      }
      if(detalle){
        box(x+.116,1.159,.116,.27,.056,.046,hierro)
        box(x+.083,1.068,.137,.084,.116,.071,0xb4884a)
      }
    }else vano(g,detalle,x,b,altura,color,t,c||0xb68b78,.082)
    if(!detalle) {
      const filo=p.jamba||0xaa9378
      for(const s of lados)box(x+s*(b/2+.106),altura/2+.158,.048,.118,altura+.133,.145,filo)
      box(x,altura+.262,.079,b+.376,.118,.189,filo)
    }
  }
  for(const [f,b,h,y] of p.altos||[])ventana(g,detalle,f*W,y||H-1.443,b,h||1.169,p.marco||roble,'cortina',.071,3)
}

function blancaBodega(g,detalle) {
  const {W,H,box,panel,label}=g
  const crema=0xd28d61
  if(!detalle){
    zocalo(g,.552,0xa49380)
    box(W/2,(H+3.211)/2,.363,W,H-3.211,.726,0xb97954)
    g.mosaico(W/2,5.147,.741,W,3.57,0xebc5a2,'ladrillo',2.58,1.266)
    for(const h of [3.418,4.296,5.929,H-.151])box(W/2,h,.771,W,.188,.316,crema)
    for(const f of [.034,.246,.717,.968])box(f*W,5.241,.778,.318,4.001,.329,crema)
    box(W*.519,1.883,.104,2.286,1.528,.189,0xd5ad8f)
    box(.516*W,1.858,.219,2.162,1.422,.115,0xb98a77)
  }
  for(const [x,b,n] of [[.144,.17,3],[.481,.398,5],[.84,.163,2]])ventana(g,detalle,x*W,5.108,b*W,1.276,roble,'cristal',.751,n)
  puertaVieja(g,detalle,W*.128,1.161,2.746,0x955246)
  ventana(g,detalle,.467*W,2.194,W*.423,1.518,roble,'visillo',.049,6)
  vano(g,detalle,.862*W,W*.207,2.997,nogal,'abarrotes',0xb5866b)
  if(detalle){
    garabato(g,W*.396,W*.574,1.474,0xefcbae,.29)
    g.grille(W*.864,.817,.134,W*.187,1.159,.529,acero)
    panel(W*.856,2.965,.186,.255*W,.582,0xe4d2aa)
    label('Bodega',W*.781,3.065,.197,.092*W,.146,0x436943)
    label('BLANCA',W*.896,2.926,.197,.142*W,.246,0xad382d)
    for(const s of lados)panel(W*(.86+s*.116),1.518,.083,.266,2.172,cal,'afiches')
  }
}

// Los dos vanos de la obra quedan abiertos. La escalera delantera
// corta el balcón de ladrillo y se ve el intradós de cada losa.
function obraLaPaz(g,detalle) {
  const {W,H,box,panel}=g
  const cemento=0xa99b86,barro=0xbd714d
  if(!detalle){
    box(W/2,H/2,-5.697,W,H,2.789,barro)
    for(const s of lados){
      box(W*(.5+s*.481),H/2,-2.196,.269,H,4.433,barro)
      box(W*(.5+s*.459),6.871,.061,.327,6.764,.334,cemento)
      box(W*(.5+s*.46),10.761,.055,.373,4.874,.289,barro)
    }
    for(let j=0;j<=4;j++){
      const y=.184+j*3.245,d=j>1?.892:.179
      box(W/2,y,(d-4.458)/2,W,.216,4.458+d,cemento)
    }
    box(W/2,3.41,-.352,W,6.563,.731,barro)
    g.mosaico(W/2,3.469,.027,W,6.379,0xe3c2ab,'ladrillo',2.222,1.192)
    g.mosaico(W/2,11.534,.244,W,3.19,0xe1b892,'ladrillo',2.468,1.481)
    box(W*.369,8.362,.142,.392,3.317,.503,barro)
    for(const [x,b] of [[.184,.285],[.663,.476]])box(x*W,7.267,.723,b*W,.937,.143,cemento)
    for(let j=0;j<6;j++)box(.643*W,7.139+j*.417,-.063-j*.639,1.64,.448,.677,cemento)
    box(.243*W,1.285,.227,.081,2.489,.194,0x8c552b)
    panel(W*.337,1.439,.056,1.047,2.697,0x302b21)
  }else{
    for(let j=0;j<6;j++)box(W*(.11+.147*j),6.546,.452,.107,.245,1.071,cemento)
    for(const s of lados)box(W*(.5+.458*s),13.544,.084,.019,.914,.019,hierro)
  }
  ventana(g,detalle,W*.521,5.392,W*.652,1.524,roble,'cristal',.093,6)
  vidrios(g,detalle,W*.511,11.593,W*.887,1.854,.273,0x867564,false,7,acero)
  vano(g,detalle,W*.099,1.136,2.617,acero,'malla',0xb7b1ac)
  chapas(g,detalle,W*.371,W*.943,2.959,.157,true)
}

function arcoCochera(g,detalle){
  const {W,H,box,panel}=g
  const x=W/2
  vano(g,detalle,x,W*.838,2.683,0xc4c0b2,'cochera',0xc5c4ba)
  if(!detalle){
    box(x,4.859,.391,W,3.473,.782,cal)
    g.band(H-.074,.158,1.127,0xb76947)
    g.band(3.213,.196,.99,cal)
    panel(x,4.94,.816,.681*W,1.386,0x414645,'cristal')
    g.arch(x,5.461,.891,W*.301,.659,.089,cal,0x485253)
  }else{
    for(const i of [-1,0,1]){
      const a=x+W*.261*i
      g.ring(a,2.614,.164,.238,.061,.031,0x7a746b)
      g.arch(x+W*.096*i,5.393,.991,W*.048,.121,.036,cal)
    }
    for(let i=-3;i<=3;i++)box(x+W*.097*i,5.07,.909,.062,1.529,.091,cal)
    for(let j=0;j<4;j++)box(x,4.351+j*.384,.927,W*.603,.062,.067,cal)
    box(x,4.251,.879,W*.78,.108,.297,cal)
    for(const s of lados)g.arch(x+.286*W*s,5.302,.959,W*.101,.347,.055,cal)
  }
}

function bordadosRios(g,detalle){
  const {W,H,box,panel,label}=g
  if(!detalle) {
    zocalo(g,.712,0x9d9080)
    box(W/2,(H+3.337)/2,.476,W,H-3.337,.951,0xe5ddcc)
    g.band(3.466,.172,1.052,0xdbd5c6)
    g.band(H-.063,.184,1.101,0xb2a693)
    box(.29*W,6.842,.923,.271,H-3.389,.426,cal)
    for(const y of [4.426,6.351,7.593,9.516])g.band(y,.075,1.026,0xb5aa97)
  }
  for(const f of [.123,.369,.628,.882]) {
    puertaVieja(g,detalle,W*f,W*.185,2.968,0x724138,.065,4)
    for(const y of [5.37,8.541])ventana(g,detalle,W*f,y,W*(f<.15?.213:.199),1.741,nogal,'visillo',.984,4)
  }
  if(detalle){
    panel(W*.752,3.214,.122,W*.443,.343,0xf5eab8)
    label('ARTE TRADICIÓN CULTURA',.627*W,3.214,.135,W*.188,.24,0xa34e1a)
    label('BORDADOS RÍOS',.862*W,3.214,.134,W*.207,.285,0xa73724)
    for(const f of [.755,.975])mural(g,W*f,1.944,.102,1.386,0xb03830)
    for(const f of [.222,.464])panel(W*f,1.268,.105,.413,.626,cal,'afiches')
    for(const y of [3.952,6.947]){
      let v=y
      for(let i=0;i<32;i++) {
        const x=(.324+i*.02)*W,n=y+(g.r()-.5)*.129
        g.line(x,v,x+.02*W,n,.958,.024+g.r()*.058,0xb5b1a9)
        v=n
      }
    }
  }
}

function galeriaDeTaller(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle) {
    zocalo(g,1.039,0xa8a092)
    box(W/2,4.79,.486,W,3.087,.972,0xded5ca)
    g.band(H-.088,.122,1.281,roble)
    g.band(3.353,.136,1.122,0x855544)
    g.band(4.437,.104,1.091,cal)
    for(const s of lados)box(W*(.5+.493*s),4.935,.975,.147,3.137,.158,roble)
    panel(W*.792,1.863,.042,W*.347,2.802,0x42332a,'telas')
  }
  puertaVieja(g,detalle,.098*W,1.201,2.786,0x824533)
  ventana(g,detalle,.374*W,1.994,W*.292,1.315,roble,'visillo',.044,5)
  vidrios(g,detalle,W/2,5.287,W*.966,1.624,.997,0xb8b7aa,true,12,roble)
  if(detalle) {
    for(const s of lados)box((.792+.136*s)*W,1.599,.101,.698,2.827,.112,0x7f3c32)
    rejas(g,.374*W,1.991,.19,W*.292,1.304,nogal)
    for(let i=1;i<6;i++)box(W*i/6,5.242,1.074,.056,1.732,.074,roble)
    g.grille(.364*W,1.992,.201,W*.271,1.293,.264,roble)
  }
}

export const portadasLaPaz={revoqueGastado,blancaBodega,obraLaPaz,arcoCochera,bordadosRios,galeriaDeTaller}
