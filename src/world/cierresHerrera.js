import { garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { sillares } from './aldanaPiedra'

const cal=0xeee5ce, vino=0x73403a, tierra=0x967654, sillar=0x978b79
const cierre=0x867769, polvo=0xbaa493, pardo=0x776552

function casaDeCalHerrera(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.01,W,H,0xe7dec9,'estuco',3.358,3.023)
    zocalo(g,.709,sillar,'cemento',.021)
    band(.896,.143,.169,0xb4aa98)
    for(const y of [H-.128,H-1.063])band(y,.134,.327,cal)
  }else{
    sillares(g,.038,W-.04,.129,.669,[0x9f9b8a,0xa99786,0xb8a895],.039,.326)
    garabato(g,W*.326,W*.493,1.374,0x686763,.048)
    garabato(g,W*.71,W*.759,1.47,0x537270,.04)
    const x=W*.652
    for(let i=0;i<4;i++){
      g.line(x+.118*i,H-1+.114*Math.sin(i),x+.135*(i+1),H-.866,.054,.073,0x82796b)
    }
    for(const s of lados){
      g.line(.017,H-1.484+s*.063,W*.667,H-1.369+s*.094,.119,.013,hierro)
      g.line(W*.667,H-1.369+s*.094,W,H-1.677+s*.071,.119,.012,hierro)
    }
    box(W*.679,3.673,.087,.081,.278,.083,hierro)
  }
  for(const [f,b] of [[.209,1.097],[.597,1.365]]){
    puertaVieja(g,detalle,W*f,b,2.648,vino,.081,3)
    if(!detalle)g.frame(W*f,1.474,.131,b+.13,2.741,0xf2e6c9,.053,.103)
  }
  const t=W*.852
  ventana(g,detalle,t,1.996,1.329,1.345,sillar,'cortina',.071,3)
  if(detalle){
    for(let j=-3;j<=3;j++)panel(t,1.987+j*.206,.178,1.376,.041,cal)
    for(const s of lados)panel(t+s*.278,1.994,.181,.027,1.321,cal)
  }
}

// Planchas clavadas por mitades, solapadas sobre la hilera inferior.
// Entre los retazos de los carteles se intercala una puerta de madera.
function chapasHerrera(g,detalle){
  const {W,H,r,box,panel}=g
  const n=Math.ceil(W/.847),b=W/n
  const colores=[0x9d9990,0xb3b5ad,0x9c6452,0x9b9a95,0x8b9997,0x8d7264]
  const puerta=.266*W
  if(!detalle){
    box(W/2,.081,-3.752,W,.121,7.524,0x907c64)
    for(const y of [.331,1.813,3.447])box(W*.5,y,.004,W,.107,.123,pardo)
    for(let j=0;j<n;j++){
      const x=(j+.5)*b,c=colores[(j*7+Math.floor(j/6))%6]
      for(let k=0;k<2;k++){
        const h=H/2+.051+(k?r()*.278:0),y=H/2*k+h/2
        const d=.082+k*.044+.013*(j%3)
        panel(x,y,d,b+.027,h,k?c:colores[(j+3)%6],'metal')
      }
    }
    for(let i=0;i<6;i++)box(.275+i*W/6,H-.722,.052,.119,2.163,.091,pardo)
    for(const s of lados)box(puerta+s*.571,1.318,.116,.079,2.398,.202,tierra)
  }else{
    for(let j=0;j<n;j++){
      const a=j*b
      for(let k=0;k<8;k++){
        const x=a+(k+.5)*b/8
        panel(x,H/2,.161,.016,H-.01,k%3?cierre:0xaeb6b6)
        if((k+j)%3===1){
          const t=H-.04-r()*.686,h=.216+r()*.962
          panel(x+.022,t-h/2,.17,.037,h,j%3?0x905e43:0xb57851)
        }
        if(x<puerta-.59||x>puerta+.59){
          const y=1.478+.189*(r()-.5),b=.041+r()*.09
          panel(x,y,.174,b,.194+r()*.439,k%3?0xc8ced1:0x527aa3)
          panel(x+.038,y-.133,.179,b*.644,.256,0xb9c6c9,'afiches')
        }
      }
      for(const t of [.281,1.92,3.521])panel(a+.234,t,.181,.039,.032,hierro)
    }
    panel(W*.774,2.169,.186,.437,.461,0xefeadf,'afiches')
    for(let i=0;i<8;i++){
      const x=puerta+.171*Math.sin(i*2.66), y=2.468+.064*i
      g.line(puerta,2.392,x,y,.292,.019,0x458340)
      g.ring(x,y,.314,0,0,.061,[0xbd2a39,0xeabc33,0x419465,0x3673a3][i%4],7)
    }
  }
  puertaVieja(g,detalle,puerta,1.106,2.317,vino,.209)
}

function ventanucoHerrera(g,detalle){
  const {W,H,box,panel,band,r}=g
  const x=W*.622
  if(!detalle){
    panel(W*.086,1.418,.05,W*.174,2.683,0x739998,'metal')
    panel(W*.086,3.277,.053,W*.17,1.047,0xad7453,'ladrillo')
    g.mosaico(W*.586,H/2,.092,W*.827,H,0xc9b69e,'estuco',1.316,1.096)
    box(W*.586,H-.198,.121,W*.827,.108,.341,pardo)
    box(W*.586,.461,.071,W*.827,.811,.236,pardo)
    box(W*.586,.867,.112,W*.847,.122,.427,sillar)
    band(.142,.071,.254,sillar)
  }else{
    for(let i=0;i<7;i++)panel(W*(i+.47)*.024,1.429,.096,.036,2.683,0x8db1ad)
    for(let i=0;i<W*6;i++){
      const a=.184*W+i*.13
      const h=.06+r()*.117
      panel(a,H-.084+h*.5,.164,.152,h,pardo)
    }
    for(let k=0;k<3;k++)g.line(.187*W,H-.626-.139*k,W,H-.684-.163*k,.129,.028,0x94816e)
    garabato(g,W*.236,W*.386,1.296,0x61584d,.151)
  }
  ventana(g,detalle,x,1.896,1.217,1.63,pardo,'visillo',.148,2)
  if(detalle){
    g.frame(x,1.946,.233,1.377,1.809,polvo,.135,.143)
    for(let i=-4;i<=4;i++)panel(x,1.899+i*.19,.267,1.236,.052,0x8f755c)
    for(const s of lados)panel(x+s*.249,1.907,.269,.039,1.573,0xa68e71)
  }
}

export const cierresHerrera={casaDeCalHerrera,chapasHerrera,ventanucoHerrera}
