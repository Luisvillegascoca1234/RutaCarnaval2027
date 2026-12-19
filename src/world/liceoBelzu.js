import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { garabato, vano, zocalo } from './potosiNorteCasas'

const grana=0x73342c, hierro=0x294439, piedra=0xada08d, marfil=0xe6c799
const lados=[-1,1]

function tapiaVerdeBelzu(g,detalle){
  const {W,H,box,panel,r}=g
  const n=11
  if(!detalle){
    zocalo(g,.93,0x998872)
    for(let i=0;i<n;i++){
      const x=W*(i+.5)/n
      panel(x,(H+1)/2,.014,W/n,H-1,0xcdb791,'estuco')
      panel(x,1.687,.021,W/n,1.319+r()*.076,0x71915d,'estuco')
    }
    box(W*.52,H-.05,.026,W*.96,.089,.256,0x966041)
    box(5.73,4.47,-3.374,8.697,2.127,5.821,0xba8158)
    box(5.73,5.567,-3.374,8.921,.163,6.079,piedra)
    g.round(3.433,5.644,7.083,-2.484,.793,0x313332,.722,14)
    g.round(3.433,7.079,7.214,-2.484,.729,0x353736,.138,14)
  }else{
    for(let x=.226;x<W;x+=.246){
      box(x,H+.037,.038,.124,.108,.39,0xb37952,-.064)
    }
    for(let i=0;i<37;i++){
      const x=r()*(W-1)+.378
      panel(x,1.315+r()*.941,.024,.084+r()*.523,.037+r()*.149,0xa69776,'estuco')
    }
    garabato(g,1.739,5.814,1.726,0x474539,.035)
    garabato(g,10.141,14.732,1.763,0x525948,.035)
    garabato(g,W-4.096,W-2.164,1.721,0x403a32,.035)
    panel(.65*W,1.806,.031,1.742,.411,0x554e3d,'estuco')
  }
  vano(g,detalle,W-.857,1.237,2.38,0x805c46,'madera',0xc29f7f)
}

// Borde desigual entre el revoque y las hiladas de adobe a la vista.
function tapiaDalence(g,detalle){
  const {W,H,box,quad,panel,label,r}=g
  if(!detalle){
    zocalo(g,.524,0xa58e74)
    for(let i=0;i<7;i++)panel((i+.5)*W/7,(H+.599)/2,.014,W/7,H-.599,0xcbaf89,'estuco')
    box(W/2,H+.031,-.215,W,.171,.517,0x938073)
    return
  }
  const n=65
  for(let j=0,prev=H-.423;j<n;j++){
    const a=j*W/n,b=a+W/n
    const y=H-.42-.233*Math.sin(j*.433)-.151*r()-(j>49?.847*r():.541*r())
    quad([a,prev,.022],[b,y,.022],[b,H,.022],[a,H,.022],0xaa8663)
    for(let i=0;i<8;i++){
      const v=H-.187*(i+1)
      if(v<Math.max(prev,y))break
      panel((a+b)/2,v,.025,W/n,.014,0x7e6148)
      if((j+i)%2===0)panel(a,v+.087,.024,.018,.176,0x795638)
    }
    prev=y
  }
  label('VOTA',W*.447,1.569,.032,W*.693,1.33,0x58717f)
  label('VOTA',W*.447,1.536,.033,W*.663,1.213,0xe0d6bd)
  for(const x of [2.18,6.571,11.572,14.339]){
    garabato(g,x,x+2.2,1.611,0x3a3e3c,.041)
    garabato(g,x,x+2.2,1.316,0x43605a,.043)
  }
}

const hormigon=0xa39887
function alto(g,detalle,vano,desde,hasta) {
  const {W,panel,box}=g
  for(let j=0;j<2;j++){
    const base=3.438+j*3.391
    if(!detalle){
      const n=Math.ceil(W/2.46)
      for(let k=0;k<n;k++)panel((k+.5)*W/n,base+1.738,.008,W/n,3.364,0xffede1,'ladrillo')
      box(W/2,base-.026,.023,W+.03,.439,.155,hormigon)
      box(W/2,base+3.166,.024,W+.017,.431,.164,hormigon)
      if(!j)box(W/2,base-.089,-.323,W+.032,.415,.792,hormigon)
      if(j)box(W/2,10.415,-.124,W+.083,.187,.536,0x893e34)
    }
    if(vano){
      const b=hasta-desde
      const x=desde+b/2
      if(!detalle){
        panel(x,base+1.995,.037,b,1.563,0xaebfce,'cristal')
        box(x,base+1.193,.094,b+.048,.087,.193,hormigon)
      }else{
        if(b>1.234)panel(x,base+1.985,.059,.033,1.543,0x343738)
        box(x,base+2.758,.06,b,.039,.059,0x423e37)
      }
    }
  }
}

// Dos plantas de aulas en voladizo. El cristal de cada mirador pasa por
// tres planos distintos. El bajante cae por el tabique entre los dos vanos.
function aulasBelzu(g,detalle){
  const {W,H,box,panel,line,plano}=g
  const paso=W/12
  if(!detalle){
    for(let i=0;i<12;i++)panel((i+.5)*paso,1.984,.011,paso,2.764,0xffe5da,'ladrillo')
    g.band(.397,.681,.051,0x978878)
  }
  for(let i=0;i<12;i++){
    const a=i*paso,b=a+paso,x=a+paso/2
    const ancho=paso*.749
    const frente=plano(a,0,b,0)
    if(!detalle){
      if(i%2===0)box(a+.092,1.874,.04,.241,2.854,.113,hormigon)
      panel(x,2.237,.032,ancho,1.648,0xadbbaa,'visillo')
      box(x,1.339,.091,ancho+.184,.126,.201,hormigon)
    }else{
      rejas(g,x,2.271,.136,ancho,1.788,hierro)
      for(const signo of lados){
        line(x+signo*ancho/2,2.222,x,3.157,.16,.028,hierro)
        line(x+signo*ancho/2,2.222,x,1.426,.16,.028,hierro)
      }
    }
    if(i%4===0){
      const final=a+paso*1.368
      alto(plano(a,0,a+paso*.435,0),detalle,true,.252,paso*.435)
      const diagonal=plano(a+paso*.435,0,a+paso*.721,.672)
      alto(diagonal,detalle,true,0,diagonal.W)
      alto(plano(a+paso*.721,.672,final,.672),detalle,true,0,paso*.309)
      alto(plano(final,.672,final,0),detalle,false)
      if(!detalle){
        const q=final-.167
        box(q,6.94,.783,.145,7.04,.166,0x893e34)
        box(q,1.714,.183,.145,3.218,.161,0x893e34)
        box(q,3.315,.452,.147,.158,.718,0x893e34,-.403)
        for(const signo of lados)box(q+signo*.116,1.775,.151,.058,3.105,.06,hormigon)
      }
    }else if(i%4===1){
      alto(plano(a+.368*paso,0,b,0),detalle,true,.196,paso*.502)
    }else alto(frente,detalle,true,.379,paso-.397)
    if(!detalle&&i%2===0)box(a+.091,6.943,.037,.239,H-3.486,.152,hormigon)
  }
}

function ventanasDalence(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    band(H-.092,.21,.116,marfil)
    band(.397,.57,.032,0xc38d62)
    for(const j of [.258,.767]){
      box(W*j,H*.493,.086,.107,H-.146,.153,0xb1b6b4)
    }
    garabato(g,.297,2.772,1.619,0x473d32)
  }
  for(const x of [W*.386,W*.625])for(const y of [2.287,5.594]){
    const b=2.832
    ventana(g,detalle,x,y,b,1.536,grana,'visillo',.053,5)
    if(!detalle){
      panel(x,y-1.126,.048,b,.574,0xf0d6c4,'ladrillo')
      if(y>4)panel(x,y-1.667,.047,b,.561,0xf4d3bc,'ladrillo')
    }else{
      if(y<3)g.grille(x,y,.172,b,1.534,.61,0x482b28)
      rejas(g,x,y,.152,b,1.538,grana)
      const n=y>4?7:4
      for(let i=0;i<n;i++){
        const altura=y-.878-i*.152
        panel(x,altura,.068,b,.019,0xe9ddc6)
        for(let k=0;k<6;k++)panel(x-b*.5+(k+.182+.5*(i%2))*b/6,altura-.074,.067,.017,.152,0xe0d7b8)
      }
    }
  }
}

function verjaDalence(g,detalle){
  const {W,box}=g
  if(!detalle){
    box(W/2,.533,-.114,W,.815,.391,0x9e8873)
    box(W/2,.89,-.106,W,.113,.443,marfil)
    for(let i=0;i<3;i++){
      const x=.135+i*(W-.27)/2
      box(x,1.372,-.089,.293,2.532,.364,marfil)
      box(x,2.637,-.089,.367,.081,.41,grana)
      box(x,2.711,-.089,.216,.132,.256,0x813e35)
    }
    zocalo(g,.721,0xc5a589,'piedra',.091)
  }else{
    rejas(g,W/2,1.682,-.027,W-.219,1.479,grana)
    for(let i=0;i<17;i++)g.ring(.238+i*(W-.476)/16,2.191,.024,.091,.086,.017,grana,8)
  }
}

export const liceoBelzu={tapiaVerdeBelzu,tapiaDalence,aulasBelzu,ventanasDalence,verjaDalence}
