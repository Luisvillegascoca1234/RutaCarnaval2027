import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const cal=0xf5eee3,cafe=0x5d3c31,rojo=0xae3831,lados=[-1,1]

// Esquina de la distribuidora. Los rótulos de Sofía están pintados sobre
// el revoque, encima del zócalo de piedra con listones rojos y amarillos.
function sofia(g,detalle) {
  const {W,H,p,box,panel,label,band,line}=g
  const esquina=p.ochava,n=esquina?1:Math.max(3,Math.round(W/3.96)),b=W/n
  const logo=(x,y,w)=>{
    g.ring(x,y,.074,w*.501,w*.224,.047,rojo,28)
    label('Sofía',x,y,.094,w*.891,w*.316,rojo)
    label('En Sofía se confía',x,y-w*.333,.086,w*.976,w*.104,rojo)
  }
  if(!detalle) {
    for(let i=0;i<n;i++)panel((i+.5)*b,.742,.027,b,1.301,0xcd9a88,'piedra')
    band(1.366,.137,.061,rojo)
    band(1.474,.083,.063,0xe2af46)
    band(H-.097,.129,.205,cal)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5),signo=p.calle==='PAGADOR'?0:n-1
    const entrada=esquina || i===signo+(signo===0?1:-1)
    if(i===signo&&!esquina) {
      if(detalle)logo(x,5.681,b*.696)
    }else ventana(g,detalle,x,5.687,b*.652,1.731,cal,'visillo',.035,4)
    if(entrada){
      const w=esquina?b*.51:1.421
      if(!detalle){
        panel(x,1.539,.094,w,2.884,0xad7754,'madera')
        g.frame(x,1.537,.199,w,2.918,cafe,.079)
      }else{
        rejas(g,x,1.55,.182,w,2.906,0x633733)
        if(esquina){
          label('DISTRIBUIDORA',x,3.542,.143,b*.915,.346,0xb77929)
          for(const s of lados)logo(x+s*b*.368,2.743,b*.199)
        }
      }
    }else{
      const ancho=b*.49
      ventana(g,detalle,x,2.182,ancho,1.387,cal,'visillo',.091,3)
      if(detalle)g.grille(x,2.148,.173,ancho,1.49,.487,cal)
    }
  }
}

function casaAroma(g,detalle){
  const {W,H,box,panel,band}=g
  const n=Math.max(2,Math.round(W/4.143)),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++){
      panel(b*(i+.5),.737,.043,b,1.263,0xa15442,'piedra')
      box(b*i+.148,H*.657,.156,.261,H*.664,.353,0xe1d6c4)
    }
    band(H-.143,.211,.366,0xe4dcd2)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    ventana(g,detalle,x,5.488,b*.733,1.545,0x674231,'visillo',.072,4)
    if(i===n-2){
      if(!detalle)panel(x,1.559,.066,b*.661,2.858,0x965141,'cochera')
    }else{
      ventana(g,detalle,x,2.187,b*.663,1.53,0x713e32,'visillo',.053,4)
      if(detalle)rejas(g,x,2.187,.169,b*.671,1.558,cafe)
    }
  }
}

function chapasAroma(g,detalle){
  const {W,H,box,panel}=g,n=Math.ceil(W/1.304)
  if(detalle){
    for(let i=0;i<n;i++)box(.052+i*W/n,H*.524,.134,.061,H+.216,.126,cafe)
    return
  }
  const paleta=[0xa36c59,0x737471,0xc4b08a,0x678476,0xb58660]
  for(let i=0;i<n;i++){
    const y=H*.97+.06*Math.sin(i*6.11)
    panel((i+.5)*W/n,y/2,.094,W/n,y,paleta[(i*7)%5],'metal')
  }
}

function portonesAroma(g,detalle) {
  const {W,H,band,panel,box,line}=g,n=3,b=W/n
  if(!detalle){
    for(let i=0;i<8;i++)for(let k=0;k<5;k++)panel(W*(i+.5)/8,H*(k+.5)/5,.008,W/8,H/5,0xe7cbbc,'ladrillo')
    band(3.637,.326,.418,cal)
    panel(W/2,7.119,.134,W*.178,6.52,0x9eb3c3,'espejo')
  }
  for(const s of lados)for(const y of [5.479,8.729])ventana(g,detalle,W*(.5+.272*s),y,W*.279,1.94,cafe,'espejo',.071,4)
  for(let i=0;i<n;i++){
    const x=b*(i+.5), ancho=b-.771
    if(!detalle){
      panel(x,1.768,.061,b,3.447,0xa68e7b,'baldosa')
      panel(x,1.595,.107,ancho,2.816,0xe3a969,'madera')
      box(x-b*.456,1.743,.21,.203,3.379,.343,0xc0aba1)
      g.frame(x,1.595,.22,ancho,2.818,0x382e2c)
    }else {
      for(const k of lados)for(let j=0;j<5;j++){
        const lo=.494+j*.535
        line(x,lo+.237,x+k*ancho*.479,lo-.236,.14,.081,0x302e2e)
      }
    }
  }
}

export const edificiosAroma={sofia,casaAroma,chapasAroma,portonesAroma}
