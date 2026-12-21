import { cal, hierro, lados } from './potosiNorteCasas'
import { colgante } from './potosiCasas'

const marfil=0xece5dc,oro=0xdcb744,lima=0xb3d54a,gris=0x958979,espejo=0x65a6b1
const retiro=1.476

// La punta se adelanta respecto de la reja. Hacia El Estudiante las
// ventanas vuelven a quebrarse, esta vez al fondo del patio embaldosado.
function cristalEnPunta(g,detalle){
  const {W,H,plano,quad}=g
  const base=3.418,alto=(H-base)/5
  const perfil=[[0,.21,2],[W*.185,.463,1],[W*.299,.194,1],
    [W*.299,1.454,2],[W*.54,1.454,2],[W*.788,2.417,2],[W*.861,1.454,1],[W,1.454,1]]
  for(let i=0;i<perfil.length-1;i++){
    const [a,d,n]=perfil[i],[b,e]=perfil[i+1],f=plano(a,d,b,e)
    const x=f.W*.5
    if(!detalle){
      f.panel(x,(base+H)/2,0,f.W,H-base,marfil)
      for(const h of [base,H])quad([a,h,0],[b,h,0],[b,h,e],[a,h,d],marfil)
      f.band(base+.259,.106,.081,oro,-.023)
      f.band(H-.109,.18,.123,marfil,-.041)
    }
    for(let j=0;j<5;j++){
      const y=base+j*alto, h=alto*.669, v=y+.897+h/2
      const l=i===0||i===3?.201:0,r=i===6?.221:0
      const b=f.W-l-r,u=l+b/2
      if(!detalle){
        f.panel(u,v,.012,b,h,i<3||i===5?0x698e80:espejo,'espejo')
        f.band(y+.812,.149,.093,oro,-.012)
        if(j)f.band(y+.346,.104,.074,oro,-.011)
        continue
      }
      for(let k=0;k<=n;k++)f.panel(l+b*k/n,v,.041,.04,h,gris)
      for(const k of lados)f.panel(u,v+h*.489*k,.043,b,.041,gris)
      if(i!==4&&i!==5)f.panel(u,v-h*.149,.045,b,.035,gris)
      if(i===5)f.panel(u,v-h*.317,.045,b,.035,gris)
    }
  }
  if(!detalle){
    const x=W*.299
    g.box(x-.052,(base+H)/2,.896,.1,H-base,1.194,marfil)
    g.box(W-.041,(base+H)/2,.728,.082,H-base,1.454,marfil)
  }
}

function pasajeCopias(g,detalle){
  const {W,box,panel,label}=g
  const corte=W*.299,b=W-corte,x=corte+b/2
  const d=retiro+.029
  cristalEnPunta(g,detalle)
  if(!detalle){
    g.mosaico(W/2,.167,.035,W,.18,gris,'baldosa',1.141,.901)
    box(W/2,.083,retiro/2,W,.156,retiro,0x817f83)
    panel(W*.148,1.724,.037,corte-.243,3.166,0x828276,'oficina')
    panel(x,1.725,.038,b-.157,3.161,0x4c4a4b)
    for(const [a,t] of [[.239,'oficina'],[.597,'cristal'],[.828,'afiches']])
      panel(corte+a*b,1.726,.058,b*(a<.3?.436:a<.7?.234:.226),2.763,0xd6d2c6,t)
    box(corte,1.809,.131,.217,3.336,.287,marfil)
    for(const a of [.189,.52,.988])box(a*W,1.389,d,.061,2.527,.064,hierro)
    for(const h of [.198,2.307,2.571])box(W/2,h,d,W,.048,.044,hierro)
    box(W*.19,.894,d+.071,.943,1.449,.053,cal)
    panel(corte+b*.276,2.954,.097,b*.493,.789,hierro)
    return
  }
  for(let j=0;j<8;j++)box(corte+b*(j+.5)/8,1.754,.097,.034,3.11,.048,gris)
  for(const v of [.379,1.179,2.411,3.164])box(x,v,.101,b,.031,.056,gris)
  for(const k of lados)box(corte+b*.593+.087*k,1.326,.159,.043,.283,.114,marfil)
  for(const [k,c] of [lima,0xe06635].entries()){
    const texto=k?'AGENCIAS':'DYLEMI',s=b*.437/texto.length
    for(let j=0;j<texto.length;j++){
      const a=corte+b*.276+(j+.5-texto.length*.5)*s,y=k?2.776:3.112
      panel(a,y,.131,s-.021,.281,c)
      label(texto[j],a,y,.141,s-.043,.198,hierro)
    }
  }
  panel(corte+b*.832,1.994,.157,b*.208,.277,cal)
  label('EMPASTADOS',corte+b*.832,1.992,.166,b*.202,.129,0x9c3f36)
  label('INTERNET',W*.137,2.867,.11,corte*.731,.205,lima)
  label('1246',corte+.393,3.848,1.504,.565,.224,hierro)
  // Reja de hojas desiguales. En el portillo se interrumpe el friso.
  const n=Math.ceil(W/.198)
  for(let i=0;i<n;i++){
    const a=(i+.5)*W/n
    box(a,1.236,d,.027,2.119,.033,hierro)
    if(i%2===0)g.ring(a,2.443,d+.012,.104,.104,.025,hierro)
  }
  panel(W*.19,1.227,d+.111,.871,.229,0x448850)
  label('TIENS',W*.19,1.224,d+.124,.71,.151,cal)
  panel(W*.19,.719,d+.111,.81,.568,0x9acc79,'botica')
  colgante(g,.307*W,4.834,1.423,2.038,0xa3374a,(f,x,y,z)=>{
    f.label('Centro',x,y+.444,z,1.018,.259,cal)
    f.label('de estética',x,y-.041,z,1.301,.177,cal)
    f.line(x-.374,y-.443,x+.568,y+.548,z+.007,.033,cal)
  },retiro+.154)
}

export const copiasDeLaSeis={pasajeCopias}
