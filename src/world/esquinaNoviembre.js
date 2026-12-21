import { garabato, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { rejas } from './edificiosPagador'
import { losasOchava } from './losasOchava'

const reja=0x9f4c42, coral=0xc5624e, yeso=0xf0ddbb, base=0x887b6f
const pino=0x784634, cafe=0x654439, ladrillo=0x8d4f40, granate=0x6b3b37

function tijera(g,x,b,h,d){
  const n=Math.round(b/.206)
  for(let i=0;i<n;i++){
    const a=x+b*(i/n-.5),w=b/n
    g.box(a,.166+h/2,d,.031,h,.041,reja)
    for(let j=0;j<4;j++){
      const y=.171+j*h/4
      for(const s of lados){
        const t=s<0?a:a+w
        g.line(t,y,t-s*w,y+h/4,d+.033,.026,reja)
      }
      g.panel(a+w/2,y+h/8,d+.053,.047,.043,0xb68965)
    }
  }
}

// El local ocupa el chaflán. Las dos rejas laterales protegen puertas
// pequeñas y los paños de vidrio tienen rombos de hierro rojo.
function tiendaEsquinaNoviembre(g,detalle){
  const {W,H,p,panel,box}=g
  const caraP=p.calle==='POTOSÍ', apertura=p.ochava
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',3.057,3.147)
    zocalo(g,.763,base,'cemento',.019)
    const {losa}=losasOchava(g,caraP,apertura||!caraP,.35091)
    losa(H,.593,.208,coral,0)
    losa(H-.207,.579,.078,yeso,0)
    losa(H-1.413,.11,.125,0xd4a490,0)
    losa(H-1.537,.118,.045,yeso,0)
    if(apertura)for(const s of lados){
      box(W*.5+s*(W/2-.151),1.977,.133,.292,3.87,.262,yeso)
      for(let i=0;i<8;i++)panel(W*.5+s*(W/2-.143),.424+.446*i,.273,.293,.032,base)
    }
  }else{
    for(let j=0;j<25;j++){
      const x=.113+g.r()*(W-.227),y=.338+g.r()*.471
      g.line(x,y,x+.067,y+.174*g.r(),.033,.071,j%3?0xb4a290:0xd6c6aa)
    }
  }
  if(apertura){
    const b=W-.71,x=W/2
    if(!detalle){
      panel(x,1.687,.077,b,3.051,0xdecec2,'ropa')
      box(x,3.463,.429,b+.257,.143,.824,coral,-.419)
      box(x,3.317,.79,b+.237,.183,.059,coral)
      g.frame(x,1.718,.155,b,3.083,reja,.079,.189)
    }else{
      for(let j=0;j<7;j++){
        const a=x+b*((j+.5)/7-.5)
        box(a,1.414,.119,b*.125,2.27,.068,[0x286c9b,0xe0b3ac,0xc94b40,0xc9d9db][j%4])
        for(let i=0;i<3;i++)panel(a,.757+i*.764,.164,b*.131,.53,0xe8e6dc,'telas')
      }
      tijera(g,x,b,3.138,.221)
      for(const s of lados)box(x+s*b/2,1.706,.238,.076,3.087,.095,reja)
      for(let j=0;j<16;j++)box(x+(j-7.5)*(b+.223)/16,3.437,.434,.047,.06,.821,0xcf7862,-.419)
    }
    return
  }
  const u=W*(caraP?.721:.185),x=W*(caraP?.91:.638),b=caraP?1.199:1.654
  if(caraP){
    if(detalle){
      const a=W*.209,y=3.095
      for(const s of lados){
        const t=y+s*.137
        panel(a,t,.095,.841,.229,0x505346)
        panel(a,t,.105,.777,.181,s>0?0x26383c:0xe2be37)
        if(s<0){
          panel(a,t,.121,.482,.033,hierro)
          for(const h of lados)g.line(a+.246,t,a+.142,t+.066*h,.126,.029,hierro)
        }else g.label('POTOSÍ',a,t,.126,.612,.108,yeso)
      }
      garabato(g,.223*W,.446*W,1.352,0x554a40,.052)
      cajaLuz(g,W*.572,1.525,.083)
      box(W*.554,2.543,.112,.026,1.679,.044,base)
      g.line(W*.557,3.396,W-.431,3.416,.105,.023,base)
    }
  }else if(detalle)box(.102,H/2,.146,.12,H,.131,0x94453d)
  vano(g,detalle,u,1.149,2.933,yeso,'madera',0x673d35,.058)
  ventana(g,detalle,x,1.965,b,1.584,reja,'cortina',.068,3)
  if(detalle){
    tijera(g,u,1.173,2.911,.203)
    for(let j=0;j<3;j++)panel(x,1.423+j*.573,.188,b,.044,reja)
    for(let j=0;j<2;j++)for(const s of lados){
      const a=x+(j-1)*b*.5
      g.line(a,1.964+s*.671,a+b*.416,1.964,.204,.034,reja)
      g.line(a+b*.416,1.964,a+b*.5,1.964+s*.621,.204,.034,reja)
    }
    g.frame(x,1.965,.203,b+.179,1.679,yeso,.118,.071)
  }
}

function blancoPostigosNoviembre(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    band(H-.047,.118,.183,pino)
    for(const h of [4.089,6.404])band(h,.115,.09,cafe)
    zocalo(g,1.069,granate,'cemento',.057)
    g.mosaico(W*.5,4.351,.015,W,6.332,0xf4eee3,'estuco',3.129,3.19)
    for(const f of [.408,.929])box(W*f,1.166,.072,.582,.164,.154,cafe)
  }else{
    for(let j=0;j<59;j++){
      const a=.112+g.r()*.362*W,t=.247+g.r()*.78
      g.quad([a-.087,t,.066],[a+.063,t,.066],[a+.13,t+.097,.066],[a-.094,t+.164,.066],j%2?0xcfc6ba:0xded8cd)
    }
    garabato(g,.581,W*.149,1.418,hierro,.064)
    cajaLuz(g,W*.656,2.031,.081)
    g.line(.18,6.886,.747*W,6.512,.129,.021,cafe)
    panel(.861*W,3.349,.076,.623,.14,ladrillo)
    g.line(.896*W,3.247,.896*W,3.784,.081,.117,ladrillo)
  }
  ventana(g,detalle,W*.187,1.964,1.518,1.465,cafe,'visillo',.093,3)
  if(detalle)rejas(g,W*.187,1.964,.217,1.609,1.518,hierro)
  for(const f of [.497,.723])puertaVieja(g,detalle,W*f,1.528,2.834,granate,.079)
  if(!detalle)panel(W*.872,2.041,.094,.837,1.442,0x745345,'madera')
  for(const [f,b] of [[.131,1.347],[.494,1.187],[.713,1.121],[.89,.967]]){
    ventana(g,detalle,W*f,4.911,b,1.467,pino,'cortina',.081,2)
  }
}

export const chaflanNoviembre={tiendaEsquinaNoviembre,blancoPostigosNoviembre}
