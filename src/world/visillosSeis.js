import { ventana } from './carpinteria'
import { cal, lados, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'

const arcilla=0x824833, madera=0x6c3d2d, marfil=0xe1cfb6, oliva=0x89ad47

// El rótulo se extiende por el peto en vuelo a la derecha del garaje.
// La zona pintada de verde baja hasta el zócalo alrededor de la puerta.
function cristalOliva(g,detalle){
  const {W,H,box,band,panel,quad,label}=g
  const a=W*.359,b=W-a,x=a+b/2,d=.752
  if(!detalle){
    panel(x,1.558,.008,b,3.078,0x98b95a)
    zocalo(g,.681,0x8c7d67)
    box(W/2,(H+3.014)/2,d*.5,W,H-3.014,d,0xe7cfbc)
    band(H-.056,.126,d+.186,0x998271)
    band(H-.291,.106,d+.087,marfil)
    band(3.125,.213,d+.032,marfil)
    panel(x,3.562,d+.015,b,1.064,0x94bb56)
    panel(.181*W,1.541,.073,a*.92,2.838,0x7c4737,'madera')
    box(.181*W,1.554,.092,a*.919,2.801,.088,0x6d3929)
    box(W*.514,1.987,.074,1.48,.68,.121,0x95b756)
    box(W*.514,1.623,.078,1.543,.078,.15,0x739546)
  }else{
    const p=(f,y)=>[a+b*f,3.044+y,d+.026]
    quad(p(0,0),p(.532,.991),p(.517,1.034),p(0,1.034),cal)
    quad([a,.818,.019],[a+b*.613,.823,.019],[W,1.342,.019],[W,.828,.019],0x3685ae)
    for(let i=0;i<=4;i++)box(.181*W+a*.226*(i/4-.5)*4,1.536,.171,.053,2.839,.068,marfil)
    for(let k=0;k<4;k++){
      const u=.181*W+(k-1.5)*a*.225
      for(const y of [.744,1.832,2.697]){
        const h=y>2?.419:.933
        g.frame(u,y,.202,a*.173,h,marfil,.045,.066)
        for(const s of lados)g.line(u+.157*s,y+.5*h,u+.215*s,y+.387*h,.203,.041,marfil)
      }
    }
    for(const s of lados)panel(W*.514+s*.458,1.973,.147,.029,.567,0x849e47)
    g.frame(.514*W,1.994,.154,1.473,.674,0x7f9642,.047,.103)
    label('VIVA',W*.784,3.66,d+.042,1.784,.455,cal)
    g.line(.713*W,3.33,.858*W,3.371,d+.047,.042,0x598147)
    for(const [u,v,c] of [[.401,.373,0x87aa37],[.417,.379,0x508c57]]){
      for(let j=0;j<8;j++){
        const t=(i)=>[x+(i-4)*.297,3.727-.314*Math.cos(i*.91+u*2)+v*.132]
        g.line(...t(j),...t(j+1),d+.066,.043,c)
      }
    }
    cajaLuz(g,.426*W,2.198,.135)
    box(W*.721,2.992,.498,.213,.086,.177,madera)
  }
  puertaVieja(g,detalle,.709*W,1.329,2.552,0xb68f5e,.096,2)
  if(detalle){
    for(const s of lados)for(const y of [.809,1.949]){
      const u=W*.709+s*.311
      panel(u,y,.211,.456,.923,madera,'madera')
      g.frame(u,y,.233,.432,.873,arcilla,.043,.055)
    }
  }
  for(const f of [.257,.739]){
    ventana(g,detalle,f*W,5.174,.472*W,2.139,marfil,'visillo',d+.031,5)
  }
}

// La casa contigua es más alta y estrecha. El último piso de los
// visillos remata en una serie de canecillos bajo la cornisa blanca.
function visillosDeLaTorre(g,detalle){
  const {W,H,box,panel,band}=g
  const d=.571,ancho=W*.301
  if(!detalle){
    g.mosaico(W*.5,1.986,.008,W,3.928,0xd7c5a6,'baldosa',2.14,1.878)
    zocalo(g,1.038,0x928674,'cemento')
    box(W/2,(H+3.744)/2,d/2,W,H-3.744,d,0xeee4ce)
    band(3.716,.152,d+.061,0xb89c7c)
    band(3.856,.181,d+.138,cal)
    band(6.98,.128,d+.033,marfil)
    band(H-.245,.197,d+.279,marfil)
    band(H-.069,.149,d+.504,cal)
    panel(W*.464,1.836,.054,W*.322,1.58,0x433629)
    panel(W*.464,1.349,.086,W*.307,.562,0x946541,'madera')
    box(W*.464,1.059,.124,W*.361,.175,.318,0x969189)
  }else{
    for(let i=0;i<17;i++){
      const x=W*(i+.5)/17
      box(x,H-.49,d+.156,.182,.337,.391,0xbca480)
      box(x,H-.383,d+.247,.213,.142,.353,cal)
    }
    for(const j of [-1,0,1])panel(W*(.464+.158*j),1.853,.169,.055,1.653,0x704f3c)
    g.frame(W*.464,1.838,.186,W*.326,1.641,0xa38865,.075,.135)
    cajaLuz(g,W*.267,.643)
    box(W*.562,3.693,.318,.316,.068,.156,0x665143)
  }
  for(const f of [.132,.818])puertaVieja(g,detalle,f*W,f===.132?1.106:1.72,2.724,madera,.068,4)
  for(const a of [.274,.725]){
    const x=W*a
    for(const [y,h] of [[5.344,1.957],[8.736,1.669]]){
      ventana(g,detalle,x,y,ancho,h,arcilla,'cristal',d+.039,4)
      if(!detalle){
        if(y<6)panel(x,y,d+.072,ancho,h,0xcf8484,'cortina')
        box(x,y-h/2-.085,d+.143,ancho+.338,.156,.302,marfil)
      }else{
        panel(x,y+h*.263,d+.13,ancho,.046,arcilla)
        if(y>6)for(const j of lados){
          const u=x+ancho*.374*j,t=y+.416
          const p=(v,h)=>[u+v*j,t+h,d+.127]
          g.quad(p(-.262,0),p(.254,0),p(.179,-.804),p(.073,-.776),marfil)
          g.quad(p(.07,-.773),p(.191,-.794),p(.26,-1.158),p(-.191,-1.161),cal)
          g.line(u-.137,t-.681,u+.142,t-.718,d+.149,.05,0xba9466)
        }
      }
    }
  }
}

export const visillosSeis={cristalOliva,visillosDeLaTorre}
