import { rotonda } from './esquinaCircular'
import { vano,garabato,zocalo } from './potosiNorteCasas'
import { cal, hierro, puertaVieja } from './octubreNortePiezas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cajaLuz } from './potosiCasas'

// Dos esquinas sin puerta en la curva. Se prolongan el zócalo y la
// cornisa por cada tramo del arco hasta tocar los dos muros rectos.
const musgo=0x89ada4, marfil=0xe5d4b7, ladrillo=0x783c30, arena=0xb6a184
function esquinaBaja(g,detalle){
  const {W,H,p}=g
  const verde=p.estilo==='curvaDeLaPaz', color=verde?musgo:0xb8a38c
  const piedra=verde?0xa18a74:0x8f7d67
  const y=verde?.789:.724,base=verde?3.546:3.443
  const fajas=[[base,.131,.103,verde?marfil:0x9d896e],[H-.218,.143,.161,verde?marfil:arena],[H-.075,.086,.232,0x766453]]
  if(p.curva){
    const {pasos,paño,losa}=rotonda(g)
    if(!detalle){
      for(let j=0;j<pasos;j++){
        const f=paño(j,.014)
        f.panel(f.W/2,H/2,0,f.W+.004,H,color,'estuco')
        f.panel(f.W/2,y/2,.009,f.W+.014,y,piedra,'piedra')
      }
      for(const a of fajas)losa(...a)
    }else{
      for(let j=1;j<pasos;j+=2){
        const f=paño(j,.053)
        garabato(f,0,f.W,1.19+.163*g.r(),j%3?0x6c605a:0x686f69,.009)
        const h=.064+.283*g.r()
        f.panel(f.W*.247,H-.212-h*.5,0,.061,h,0x978970)
      }
    }
    return
  }
  if(!detalle){
    g.mosaico(W/2,H/2,.014,W,H,color,'estuco',3.815,3.561)
    zocalo(g,y-.096,piedra,'piedra',.024)
    for(const [a,h,d,c] of fajas)g.band(a+h/2,h,d,c)
  }else{
    for(let j=0;j<W*1.554;j++){
      const x=.069+g.r()*(W-.138),h=.027+.311*g.r()
      g.panel(x,H-h/2-.171,.027,.038+.103*g.r(),h,j%3?0x9a8e7e:0xab9d89)
    }
  }
}

function curvaDeLaPaz(g,detalle){
  const {W,p,box,panel}=g
  esquinaBaja(g,detalle)
  if(p.curva)return
  const lp=p.calle==='LA PAZ'
  for(const [f,b] of lp?[[.28,1.582],[.794,1.504]]:[[.217,1.379],[.595,1.734],[.884,1.296]]){
    const a=W*f
    ventana(g,detalle,a,1.899,b,1.233,0x8c7261,'visillo',.058,3)
    if(!detalle)continue
    const c=lp&&f>.5?ladrillo:0xe4ddcf
    for(let j=-2;j<=2;j++)box(a,1.899+j*.203,.201,b,.035,.032,c)
    for(const s of [-1,1])box(a+s*b*.411,1.899,.186,.043,1.278,.042,c)
  }
  if(!detalle)return
  const a=W*(lp?.331:.776)
  panel(a,2.971,.069,1.174,.233,0x3c4c5a)
  g.label(lp?'LA PAZ':'HERRERA',a,2.975,.077,.882,.138,cal)
  panel(a,2.69,.071,.924,.183,0xd0a041)
  g.line(a-.216,2.695,a+.311,2.695,.084,.044,hierro)
  for(const s of [-1,1])g.line(a-.173,2.695,a-.062,2.695+s*.061,.085,.038,hierro)
  garabato(g,W*.038,W*.147,1.232,0x777066,.046)
  let x=a-.749
  for(let j=0;j<8;j++){
    const u=x+.183*(g.r()-.5)
    g.line(x,3.41-j*.259,u,3.41-(j+1)*.259,.059,.022,0x7e695c)
    x=u
  }
}

function muroMontesinos(g,detalle){
  const {W,H,p,panel,box}=g
  esquinaBaja(g,detalle)
  if(p.curva)return
  if(p.calle==='LA PAZ'){
    for(const f of [.17,.569,.869])puertaVieja(g,detalle,W*f,1.24,2.541,ladrillo,.053)
    ventana(g,detalle,W*.381,2.193,1.562,1.141,0x62493c,'cortina',.048,3)
    if(detalle){
      rejas(g,W*.381,2.193,.179,1.553,1.136,0x434638)
      for(const [u,v] of [[.012,.116],[.231,.305],[.661,.804]])garabato(g,W*u,W*v,1.319,0x565750,.034)
    }else{
      // El alero de chapa se interrumpe a la altura del redondeo.
      box(W/2,H-.218,.142,W,.128,.661,0xb7af9e)
    }
    return
  }
  if(!detalle)panel(W*.403,1.77,.032,2.768,3.364,0xe3d9cb)
  ventana(g,detalle,W*.146,1.915,1.473,1.189,ladrillo,'cortina',.055,3)
  vano(g,detalle,W*.673,1.368,2.449,ladrillo,'madera',0xad5746)
  if(detalle){
    panel(W*.403,1.772,.047,2.291,2.814,0xc5b69e,'estuco')
    panel(W*.673,2.041,.076,1.297,1.049,0xefe2d7,'afiches')
    for(const [u,v] of [[.027,.215],[.302,.526],[.794,.97]])garabato(g,W*u,W*v,1.063,0x51493d,.052)
    garabato(g,W*.273,W*.539,2.423,0x534b45,.058)
    rejas(g,W*.146,1.915,.168,1.469,1.193,ladrillo)
    cajaLuz(g,W*.83,1.631,.111)
    box(W*.833,3.065,.133,.039,2.567,.066,0x735b43)
  }
}

export const curvasEnLaPaz={curvaDeLaPaz,muroMontesinos}
