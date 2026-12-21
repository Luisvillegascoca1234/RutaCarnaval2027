import { cal, hierro, lados, vano } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { colgante, letrasVerticales } from './potosiCasas'

const bronce=0xd4ba7f, arcilla=0xc77940, marfil=0xefe4cd, acero=0x999790
const rosa=0xdcaeb4, tinta=0x384e79, cielo=0xb2bbae

function cerca(g,a,b,d){
  const {box,panel}=g
  const W=b-a, x=(a+b)/2
  for(const s of lados){
    box(x+s*W*.493,1.249,d,.046,2.167,.058,hierro)
    for(const h of [1.012,1.798,2.192])box(x+s*(W*.5-.123),h,d,.184,.024,.043,cal)
  }
  for(const h of [.256,.391,.559,.725,1.868,2.064,2.257])box(x,h,d,W*.812,.036,.043,cal)
  for(let i=0;i<13;i++){
    const h=i%6===0?2.183:i%3===1?1.604:1.471
    panel(x+(i-6)*W*.067,h/2+(i%6===0?.157:.684),d+.012,.03,h,cal)
  }
}

function galeria(g,detalle,x,b,i){
  const {panel,box,line}=g
  const a=b/2, y=6.167, h=2.776
  if(!detalle){
    panel(x,y,.087,b,h,i<5?0xb4b1a0:0xd4dbd8,i<5?'cortina':'espejo')
    for(const s of lados){
      const u=x+s*a
      g.quad([u,7.529,.105],[x,7.529,.105],[x,7.837,.105],[u,7.529,.105],0x434a48)
      line(u,7.511,x,7.827,.138,.068,cal)
    }
    return
  }
  for(let j=-2;j<=2;j++){
    const alto=h+.284-.148*Math.abs(j)
    panel(x+a*j*.491,y+(alto-h)/2,.173,.046,alto,cal)
  }
  for(const j of [4.82,5.848])panel(x,j,.171,b,.039,cal)
  if(i>5)box(x-a*.708,5.343,.183,.046,1.099,.043,cal)
}

function banderas(g,x,b){
  const {box,quad}=g
  for(const a of [x-b/2,x+b/2])box(a,6.463,.642,.041,3.219,.048,acero,.239)
  const p=(t,v)=>[x+b*(t-.5),7.412-1.473*v-.549*Math.sin(t*Math.PI),1.047-.239*v+.102*Math.sin(11*t+v)]
  for(let i=0;i<12;i++){
    const l=i/12,r=(i+1)/12
    for(const [j,c] of [0xc42a2c,0xe8ba25,0x309358].entries()){
      quad(p(l,j/3),p(r,j/3),p(r,(j+1)/3),p(l,(j+1)/3),c)
    }
    const a=(t,v)=>[x-b*.511-t*.397+.08*Math.cos(14*v),7.684-2.855*v-.159*t,.937-.161*v+.086*Math.sin(20*t)]
    quad(a(l,0),a(r,0),a(r,1),a(l,1),i%3?0xa02637:0x892032)
  }
}

function idepro(g,x,w){
  const {box,panel,label,ring}=g
  box(x,4.295,.279,w,1.245,.191,acero)
  panel(x,4.295,.389,w-.083,1.171,0xeee8dd)
  for(const s of lados){
    panel(x+s*w*.392,4.295,.396,.205*w,1.176,rosa)
    for(const [i,c] of [0x488575,0x7d6282,rosa].entries()){
      const f=[-.177,.177,0][i]
      ring(x+(s===-1?-.221:.259)*w+f,4.211+(i===2?.327:0),.41,0,0,.202,c,6)
    }
  }
  label('Idepro',x-w*.029,4.348,.418,w*.207,.551,tinta)
  label('IFD',x+w*.118,4.34,.419,.058*w,.281,tinta)
  label('Institucion Financiera de Desarrollo',x,3.936,.42,.262*w,.083,tinta)
  for(const [j,t] of ['Prestamos','productivos'].entries())label(t,x-w*.391,4.427-.211*j,.418,w*.119,.138,tinta)
  for(const [j,t] of ['Microcreditos - Creditos','Ahorros y Servicios'].entries())label(t,x+w*.396,4.42-.215*j,.418,w*.172,.141,tinta)
  colgante(g,x+w*.561,4.096,1.487,.631,cal,(f,a,y,d)=>{
    f.label('Idepro',a,y,d,1.107,.234,tinta)
  },.431)
}

// Un mismo cuerpo, de diez paños, da frente a la Cámara, al local de
// muebles y a la oficina. El dentado pertenece a la cabeza de cada vano.
function camaraMineria(g,detalle){
  const {W,H,panel,box,label}=g
  const m=10, paso=W/m
  if(!detalle){
    g.band(3.773,.241,.204,0xd4ccb7)
    g.mosaico(W/2,4.358,.037,W,.857,cielo,'metal',2.436,1.04)
    g.band(8.886,.258,1.924,0xe5d2a5)
    g.band((9.005+H)/2,H-9.005,2.029,0xa8adae)
    g.mosaico(W/2,(9.005+H)/2,2.044,W,H-9.005,0xaeaeab,'metal',4.123,5.002)
    g.band(H-.076,.235,2.147,arcilla)
    for(let i=0;i<m;i++){
      const x=(i+.5)*paso
      panel(x,11.767,2.059,.639,.139,0x565554)
      panel(x,11.698,2.062,.646,.046,0x91867f)
    }
    for(let i=0;i<=m;i++)box(.144+i*(W-.288)/m,4.463,.125,.261,8.826,.294,arcilla)
    box(.552*W,3.648,.872,paso*1.107,.244,1.91,arcilla)
    box(.552*W,3.802,1.842,paso*1.11,.11,.227,0xeca060)
  }
  for(let j=0;j<m;j++){
    const x=paso*(j+.5)
    galeria(g,detalle,x,paso-.247,j)
    if(j<5){
      if(!detalle){
        box(x,.628,.058,paso-.146,1.087,.134,0xc68357)
        panel(x,2.409,.077,paso-.273,2.477,0x9bada3,'verde')
      }else{
        for(let i=0;i<19;i++)panel(x+(i-9)*(paso-.38)/18,2.428,.191,.025,2.528,cal)
        for(const y of [1.241,2.716])panel(x,y,.197,paso-.26,.034,cal)
      }
    }
    if(detalle){
      if(j!==5&&j!==6)cerca(g,j*paso+.026,(j+1)*paso-.026,1.031)
      if(j%2===0)box(x,8.702,1.294,.269,.127,.287,cal)
    }
  }
  vano(g,detalle,W*.552,paso-.314,3.276,0x815243,'oficina',0x70685e,.068)
  vano(g,detalle,W*.697,paso*1.864,2.897,arcilla,'cristal',0x988e86,.084)
  vano(g,detalle,W*.847,paso-.251,3.618,acero,'cortinaMetal',0xcac0a3,.061)
  ventana(g,detalle,W*.947,2.038,paso*.59,1.536,acero,'malla',.079)
  if(!detalle){
    for(let i=0;i<4;i++)box(.552*W,.173+.158*i,.767-.184*i,paso-.425,.172,.291,0xbdae90)
    box(.699*W,3.393,.244,W*.177,.967,.204,marfil)
    box(.889*W,3.99,.417,W*.216,.083,.05,hierro)
    box(.889*W,3.549,.417,W*.216,.079,.05,hierro)
    return
  }
  banderas(g,.659*W,paso-.037)
  idepro(g,W*.251,.496*W)
  label('CAMARA DE MINERIA',.889*W,3.746,.46,W*.219,.369,bronce)
  label('House Line & Office',.694*W,3.613,.368,W*.136,.252,0x7d6348)
  panel(.699*W,3.193,.361,W*.17,.444,0xa19184,'afiches')
  panel(.789*W,1.79,.343,.43,2.014,cal)
  letrasVerticales(g,'MUEBLES',.789*W,1.848,.351,1.719,.202,0xb64129)
}

export const edificioMineria={camaraMineria}
