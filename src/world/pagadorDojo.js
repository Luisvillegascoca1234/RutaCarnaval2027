import { ventana } from './carpinteria'
import { cal, lados, vano } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'

const blanco=0xf1ede2, tinto=0x873e3e, chapa=0x984e47
const azul=0x30628e, tinta=0x214156

// Siluetas en las dos orillas del letrero. Una pareja de frente y una
// pierna alta en el extremo que da a Oblitas.
function cartel(g,x){
  const {box,panel,label,ring,line}=g
  const d=.252, y=3.478
  box(x,y,.111,2.409,1.416,.216,0x575d57)
  panel(x,y,.227,2.382,1.384,0xe1e3d6)
  panel(x,y-.582,.233,2.375,.207,azul)
  label('DOJO VEIZAN',x-.016,y+.104,d,1.02,.157,tinta)
  label('KARATE JAPONES',x,y-.111,d,.823,.078,azul)
  label('AL CONTACTO TOTAL',x,y-.207,d,.797,.075,azul)
  label('DEFENSA PERSONAL',x,y-.313,d,.761,.078,tinta)
  for(const [offset,s,pie] of [[-.986,1,0],[-.691,-1,0],[.79,-1,1]]){
    const a=x+offset
    ring(a,y+.111,d,0,0,.058,tinta,9)
    line(a,y+.047,a+s*.059,y-.167,d,.117,azul)
    line(a,y-.154,a-s*.101,y-.45,d,.076,azul)
    line(a,y-.156,a+s*(pie?.332:.147),y+(pie?.28:-.431),d,.064,tinta)
    line(a,y+.038,a+s*.187,y-.019,d,.045,tinta)
    line(a-s*.041,y-.148,a+s*.123,y-.121,d+.009,.031,tinta)
  }
}

function altosDojo(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.band(H-.063,.155,.231,chapa)
    box(.148*W,4.979,.293,W*.293,3.695,.603,blanco)
    box(.146*W,H-.063,.622,W*.294,.172,.184,chapa)
    for(const [a,b,d] of [[0,.292,.603],[.305,1,.019]]){
      panel((a+b)*W/2,5.246,d,(b-a)*W,1.651,chapa)
      for(const y of [4.843,5.281,5.724])panel((a+b)*W/2,y,d+.004,(b-a)*W,.019,tinto)
    }
    box(W*.298,3.433,.11,.087,H,.188,0xd5c5b6)
    box(W*.147,1.584,.036,W*.279,2.817,.146,chapa)
  }else{
    for(const f of [.078,.148,.219])box(W*f,1.546,.119,.049,2.731,.036,tinto)
    for(const y of [.966,2.063])panel(W*.146,y,.149,W*.272,.043,tinto)
    cajaLuz(g,.827*W,1.687)
    cartel(g,W*.491)
  }
  for(const [f,w,d] of [[.072,.121,.631],[.215,.12,.631],[.485,.216,.051],[.813,.219,.051]]){
    ventana(g,detalle,W*f,5.254,W*w,1.652,tinto,'visillo',d,w<.2?2:4)
  }
  ventana(g,detalle,W*.649,5.768,W*.091,.683,tinto,'verde',.058,3)
  for(const [f,b] of [[.365,.106],[.479,.107],[.592,.055],[.765,.111],[.913,.123]]){
    if(!detalle)panel(W*f,2.436,.027,b*W,.592,tinto)
    if(f===.479||f===.765){
      if(!detalle)box(W*f,1.149,.037,b*W,2.019,.098,chapa)
      else for(let j=0;j<3;j++){
        const a=W*(f+b*(j-1)/3)
        for(const [y,h] of [[.528,.621],[1.486,1.054]])g.frame(a,y,.129,b*W/3-.085,h,0xad6354,.027,.061)
      }
    }else{
      const n=Math.round(W*b/.274)
      const w=b*W-.127
      ventana(g,detalle,W*f,1.701,w,.699,tinto,'cortina',.058,3)
      if(detalle)for(let i=0;i<n;i++){
        const x=W*f+w*((i+.5)/n-.5)
        for(const s of lados)g.ring(x,1.696+s*.163,.151,w*.48/n,.161,.014,tinto,9)
      }
    }
  }
  puertaVieja(g,detalle,W*.657,.787,1.94,0x8c3d34)
}

function casaPiedraDojo(g,detalle){
  const {W,H,box,panel}=g
  if(!detalle){
    g.band(.353,.488,.058,0xc98e79)
    g.band(H-.58,1.161,.134,blanco)
    g.band(H-.047,.103,.218,cal)
    g.band(2.563,.334,.093,blanco)
    g.band(1.973,2.868,.023,0xede5d7)
    box(W*.391,2.724,.239,1.547,.131,.559,blanco)
    for(const f of [.025,.966])box(W*f,H/2,.049,.399,H,.157,blanco)
    for(const f of [.641,.98])g.round(f*W,.176,3.094,.12,.052,0x905346)
  }else{
    const paleta=[0xb8b4a8,0xaba99e,0xc3baa3,0xbdb5a2,0xa9a493,0xaa9d86,0xc7bfae]
    // Las juntas verticales trabadas se interrumpen donde arranca la faja.
    for(let j=0;j<11;j++){
      const modulo=.353+g.r()*.081, y=.648+j*.252
      if(j===7)continue
      for(let a=.39;a<W-.384;){
        const b=Math.min(W-.384,a+modulo+g.r()*.087)
        if(b-a>.025)panel((a+b)/2,y,.041,b-a-.016,.237,paleta[Math.floor(g.r()*paleta.length)])
        a=b
      }
    }
    cajaLuz(g,.032*W,1.51)
  }
  vano(g,detalle,.391*W,1.189,2.432,tinto,'madera',0xbc5f49,.116)
  for(const f of [.183,.534,.779]){
    const b=.151*W
    if(!detalle)panel(W*f,1.494,.064,b+.494,1.909,blanco)
    ventana(g,detalle,W*f,1.584,b,1.261,tinto,'visillo',.09,4)
    if(detalle){
      for(let i=0;i<10;i++)panel(W*f,.987+.134*i,.191,b+.033,.027,blanco)
      for(const s of lados)panel(W*f+b*.239*s,1.571,.193,.038,1.27,blanco)
    }
  }
}

export const pagadorDojo={altosDojo,casaPiedraDojo}
