import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { cal, garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { expositor } from './imprentasAyacucho'

const grana=0x773c33, coral=0xb96f58, ladrillo=0x9e5a3e, crema=0xe9dfca
const oro=0xdb9e30, verde=0x416345, azul=0x354f76, rojo=0xa3392a

function andesPagador(g,detalle){
  const {W,H,p,box,panel,label,band,r}=g
  const pag=p.calle==='PAGADOR'
  if(!detalle){
    g.mosaico(W/2,H/2,.016,W,H,0xeddbb4,'estuco',3.249,3.035)
    zocalo(g,.922,0x87614c,'cemento',.031)
    band(6.873,.441,.081,coral)
    band(H-.093,.143,.193,ladrillo)
    band(H-1.216,.101,.112,0xc08060)
  }else{
    const n=Math.round(W/.75)
    for(let i=0;i<n;i++)for(let j=0;j<3;j++){
      panel((i+(j%2)*.5)*W/n,.252+.309*j,.037,.016,.302,0xbd9a79)
    }
    for(const y of [.398,.711,1.021])panel(W/2,y,.038,W,.017,0xb59173)
    for(let i=0;i<W*19;i++){
      const y=7.116-.461*r()**1.75
      const u=.103+r()*(W-.206)
      panel(u,y,.094,.021+.153*r(),.017+r()*.071,i%4?0xe8d5b3:0xe5bd9e)
      if(!(i%3))panel(u,1.121+r()**2*2.823,.041,.076,.057,0xb59e7a)
    }
  }
  const altos=p.ochava?[[.5,2.101,3]]:pag?[[.227,2.171,3],[.746,2.013,3]]:
    [[.207,1.861,3],[.682,2.132,3],[.892,1.24,2]]
  for(const [f,b,n] of altos){
    for(let j=0;j<2;j++){
      const y=5.149+3.313*j
      ventana(g,detalle,W*f,y,b,1.457,grana,'visillo',.048,n)
      if(detalle){
        panel(W*f,y-.223,.129,b,.049,grana)
        box(W*f,y-.831,.127,b+.313,.061,.241,0x9d7559)
      }
    }
  }
  if(p.ochava||!pag){
    const x=W*(p.ochava?.506:.187)
    const b=p.ochava?2.119:2.537
    const abre=p.ochava
    vano(g,detalle,x,b,2.748,0x8d6b49,abre?'libros':'cortinaMetal',abre?0x90867c:0x925443,.074)
    if(!detalle){
      box(x,3.061,.117,b+.23,.349,.167,abre?0x6d6152:0x553e2a)
      box(x,3.305,.222,b+.423,.104,.502,0x89796a)
    }else if(abre){
      panel(x,2.691,.142,b,.508,0x866550,'cortinaMetal')
      expositor(g,x-.606,.739,.135,.753,1.178)
      panel(x-b*.561,1.57,.215,.675,1.327,cal,'afiches')
      panel(x-b*.829,1.54,.193,.421,1.106,cal,'afiches')
    }else label('IMPRENTA',x,3.067,.212,b-.071,.258,oro)
    if(!p.ochava){
      puertaVieja(g,detalle,W*.912,1.328,2.717,grana,.092,3)
      vano(g,detalle,W*.681,2.275,2.712,grana,'porton',0xaf6d5c,.073)
      if(detalle){
        panel(W*.681,2.615,.114,2.169,.399,0xaeb3b4,'cristal')
        for(let j=-1;j<=1;j++)panel(W*.681+j*.521,2.594,.138,.042,.417,grana)
        box(W*.911,3.028,.294,1.919,.167,.651,0x8c6250)
        garabato(g,.329*W,.561*W,1.739,0x8e7656,.048)
      }
    }else if(detalle){
      garabato(g,.837*W,.985*W,1.533,0x534b42,.049)
    }
    return
  }
  const x=W*.227
  for(const [a,b] of [[x,2.311],[.752*W,1.91]]){
    vano(g,detalle,a,b,2.718,0xb3a184,'libros',0xa09b95,.072)
    if(detalle){
      box(a,2.647,.141,b,.412,.116,0x975d44)
      for(let i=0;i<5;i++)panel(a,2.494+i*.06,.207,b,.014,0xb97a5c)
    }
  }
  if(!detalle)return
  panel(x,3.285,.075,4.279,.592,crema)
  panel(x,2.849,.227,2.382,.346,0x983d29)
  label('IMPRENTA',x,2.841,.246,2.212,.247,oro)
  const nombre='LOS ANDES'
  for(let i=0;i<nombre.length;i++)label(nombre[i],x+.429*(i-4),3.263,.094,.416,.398,[rojo,oro,verde,azul][i%4])
  expositor(g,x+.319,.803,.231,1.316,1.119,4)
  for(const s of lados){
    const u=x+s*1.711
    const avisos=['IMPRESIONES EN','OFFSET FULL COLOR','INVITACIONES DE','MATRIMONIOS','15 AÑOS','FIESTAS EN']
    panel(u,1.861,.068,1.027,1.588,crema)
    for(const [j,t] of avisos.entries())label(t,u,2.499-.238*j,.084,.992,.154,[rojo,azul,verde][j%3])
  }
  panel(.659*W,1.27,.18,.396,1.594,cal,'afiches')
  garabato(g,.463*W,.602*W,1.269,0x867562,.044)
}

function ochavaSerigrafia(g,detalle){
  const {W,H,box,panel,band,p}=g
  const diagonal=p.ochava
  if(!detalle){
    zocalo(g,.766,0x958576)
    band(3.341,.219,.116,0xb09773)
    band(H-.12,.226,.779,0xa78b65)
    band(H-.352,.154,.366,0xcabe9e)
  }
  const ejes=diagonal?[.5]:[.121,.394,.752]
  for(const f of ejes){
    const x=W*f,b=diagonal?W*.605:2.237
    if(!detalle){
      panel(x,7.295,.021,b+.527,6.611,0xb3a493,'cemento')
      box(x,10.607,.074,b+.636,.095,.091,0x997b58)
    }
    for(const y of [5.799,9.169])ventana(g,detalle,x,y,b,1.691,0x764832,'visillo',.061,3)
  }
  if(diagonal){
    vano(g,detalle,W*.52,W*.601,3.046,0x836c50,'cortinaMetal',0x9e9992,.049)
    if(detalle){
      panel(.103*W,3.029,.102,.349,.213,0x254d75)
      g.label('PAGADOR',.103*W,3.032,.116,.332,.081,cal)
    }
    return
  }
  for(const [x,b] of [[.122,2.397],[.425,2.082],[.72,2.317]])vano(g,detalle,x*W,b,2.833,0x816859,'cortinaMetal',0xb8a896)
  if(detalle){
    cajaLuz(g,.562*W,1.611)
    panel(.542*W,2.738,.089,.872,.547,cal,'afiches')
    garabato(g,W*.853,W*.977,1.41,hierro,.054)
  }
}

export const losAndesPagador={andesPagador,ochavaSerigrafia}
