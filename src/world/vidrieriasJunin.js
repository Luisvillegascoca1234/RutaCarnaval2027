import { cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'

const granate=0x884730, rosa=0x9d5343, oro=0xe0b447, plata=0xd5c7ab, verde=0x648049

function herbamarPagador(g,detalle){
  const {W,H,box,panel,label}=g
  const x=W*.473
  if(!detalle){
    zocalo(g,.839,0x999383,'estuco')
    g.band(H-.075,.122,.161,cal)
    box(x,2.924,.087,W*.768,.481,.163,granate)
    panel(x,3.199,.059,W*.795,.429,0x523e32,'cristal')
  }
  vano(g,detalle,x,W*.742,2.536,0xc48d74,'botica',0xaeaea0,.056)
  if(!detalle)return
  for(let j=0;j<12;j++)panel(x+W*.062*(j-5.5),3.223,.197,.028,.426,0x804733)
  const u=W*.741
  box(u,1.42,.168,.588,2.453,.104,0x74412e)
  panel(u,2.096,.228,.519,.719,0x49463c,'cristal')
  label('R',u,2.092,.251,.433,.492,0xd1b786)
  g.ring(u,2.081,.261,.233,.254,.018,0xc7a877)
  box(x, .636,.229,1.092,.862,.317,0x9b664f)
  panel(x,.652,.405,.997,.726,0xe8e9dc,'afiches')
  for(const s of lados){
    const a=x+s*W*.327
    const pie=.257+s*.029
    box(a,.83,pie,.768,1.399,.079,0xadb445)
    panel(a,1.186,pie+.051,.699,.553,cal)
    label('HerbaMar',a,1.221,pie+.068,.627,.122,verde)
    g.ring(a-.201,1.38,pie+.077,.05,.07,.017,verde,8)
    panel(a,.536,pie+.053,.632,.626,0xcfce62,'botica')
    for(const k of lados)box(a+k*.331,.147,pie,.044,.22,.453,0x604332)
  }
}

function vidrieriaSocavon(g,detalle){
  const {W,H,box,panel,label}=g
  const oliva=0x747f4f, piedra=0x6a6459, metal=0x85927c
  const izq=.505*W
  if(!detalle){
    g.mosaico(W/2,1.84,.028,W,3.461,0x77736b,'azulejos',2.317,2.144)
    box(W*.739,7.382,.513,W*.511,H-3.523,1.043,oliva)
    box(W*.739,3.623,.643,W*.539,.265,1.127,0x737e50)
    g.band(H-.123,.155,1.229,0xbd8567)
    box(W*.238,7.032,.191,izq,.105,.402,0xae9b77)
  }
  for(let i=0;i<2;i++){
    for(const s of lados){
      const x=W*(.49+s*.244),b=s>0?W*.495:W*.446,d=s>0?1.078:.069
      const y=5.663+i*3.538
      ventana(g,detalle,x,y,b,1.842,plata,s>0?'visillo':'verde',d,5)
      if(detalle){
        panel(x,y+.547,d+.08,b,.029,plata)
        if(s<0)for(let j=-2;j<=2;j++)panel(x+b*j/5,y,d+.087,.024,1.792,plata)
      }
    }
  }
  for(const [f,b] of [[.237,.344],[.658,.249],[.898,.155]]){
    const x=W*f,n=Math.round(b*W/.156),h=f===.658?2.073:2.928
    vano(g,detalle,x,b*W,h,piedra,'porton',0x94b6a2,.081)
    if(!detalle)continue
    panel(x,h*.5+.112,.095,b*W-.066,h-.084,metal)
    for(let i=0;i<n;i++)panel(x+W*b*((i+.5)/n-.5),h*.5+.148,.107,.016,h-.065,0x60745d)
    if(f===.658){
      panel(x,2.594,.104,b*W,.802,0xd9c6a5)
      const a=x-W*b*.372
      g.line(a-.215,2.351,a,2.883,.133,.058,oro)
      g.line(a+.215,2.351,a,2.883,.133,.058,oro)
      g.line(a-.229,2.357,a+.229,2.357,.13,.058,oro)
      g.ring(a,2.576,.16,0,0,.101,rosa,9)
      label('VIDRIERÍA',x+.194,2.806,.128,1.17,.167,hierro)
      label('VIRGEN DEL SOCAVÓN',x+.204,2.574,.128,1.438,.166,hierro)
      label('ESPEJOS AL CORTE',x+.161,2.355,.137,1.287,.104,granate)
    }else{
      panel(x,2.547,.126,b*W,.726,0x696353,'cristal')
      for(let j=0;j<5;j++)panel(x+(j-2)*b*W/5,2.573,.134,.034,.821,metal)
    }
  }
}

export const vidrieriasJunin={herbamarPagador,vidrieriaSocavon}
