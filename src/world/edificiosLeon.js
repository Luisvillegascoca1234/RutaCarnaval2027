import { plantaBaja } from './localesCentro'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const lados=[-1,1], lacre=0xab3a32, tinta=0x275679, nogal=0x684635, cal=0xf1ebda

// La pared y los tres ventanales de la esquina siguen un arco. La puerta
// central queda en el plano de la ochava con las jambas hacia la tienda.
function cimar(g,detalle) {
  const {W,H,p,box,panel,band,plano,label}=g
  if(!p.ochava){
    const n=Math.max(2,Math.round(W/3.559)),b=W/n
    if(!detalle){
      for(let i=0;i<n;i++)panel((i+.5)*b,.691,.028,b,1.141,0xbbab9b,'baldosa')
      band(1.247,.122,.125,0xafa28e)
      band(H-.09,.155,.163,0xb5a58f)
    }
    for(let i=0;i<n;i++){
      const x=(i+.5)*b
      ventana(g,detalle,x,5.686,b*.526,1.893,nogal,'visillo',.039)
      if(i===0&&p.calle==='LEÓN'||i===n-1&&p.calle==='PAGADOR'){
        if(!detalle)panel(x,1.627,.058,b*.566,2.96,0xc48b69,'cochera')
      }else{
        ventana(g,detalle,x,2.13,b*.726,1.561,nogal,'repuestos',.102,3)
        if(detalle)panel(x,2.873,.219,b*.75,.205,0x603b29,'metal')
      }
    }
    return
  }
  const borde=i=>[W*i/9,.019+.741*Math.sin(i*Math.PI/9)]
  for(let i=0;i<9;i++){
    const [a,d]=borde(i), [b,e]=borde(i+1)
    const f=plano(a,d,b,e)
    const B=f.W
    if(!detalle){
      // El remate cubre también la cara superior de la rotonda.
      f.panel(B/2,5.549,.001,B+.012,4.55,p.color)
      g.quad([a,H,d],[b,H,e],[b,H,0],[a,H,0],0xb8a585)
      f.band(H-.093,.151,.148,0xb9a38b)
      if(i<3||i>5){
        f.panel(B*.5,1.69,.001,B+.012,3.21,0xe4d5c6)
        f.panel(B*.5,.664,.016,B,1.108,0xb5a68f,'baldosa')
        f.band(1.223,.104,.106,0xad9982)
      }
    }
  }
  for(const i of [0,3,6]){
    const f=plano(...borde(i),...borde(i+3))
    ventana(f,detalle,f.W/2,5.679,f.W*.663,1.893,nogal,'visillo',.121)
    if(i!==3 && detalle){
      const words=i?['DODGE','FORD','NISSAN','CUBETAS','CORREAS']:['CHEVROLET','VOLKSWAGEN','TOYOTA','MAZDA','CABLES']
      for(const [j,texto] of words.entries()){
        const x=f.W*.485
        f.label(texto,x,2.93-j*.294,.173,f.W*.814,.249,j%2?tinta:0x343130)
        f.line(x-.131,2.801-j*.294,x+.18,3.04-j*.294,.16,.044,lacre)
      }
    }
  }
  const b=W/3
  if(!detalle){
    panel(W/2,1.702,.062,b+.022,3.181,cal,'repuestos')
    for(const s of lados)box(W*(.5+s/6),1.705,.37,.091,3.196,.714,nogal)
    box(W/2,3.151,.371,b,.319,.732,nogal)
    panel(W/2,4.127,.837,b*1.182,.333,tinta)
  }else{
    label('REPUESTOS',W/2,4.124,.849,b*1.065,.243,cal)
    label('CIMAR',W/2,3.772,.826,b*1.007,.353,lacre)
    label('RODAMIENTOS',W/2,3.454,.814,b*1.175,.228,0x397692)
    g.ring(W*.354,1.747,.721,.197,.212,.08,0x363337)
  }
}

function mollo(g,detalle){
  const {W,H,p,panel,band,box,label}=g
  if(!detalle){
    const n=Math.ceil(W/2.366)
    for(let i=0;i<n;i++)panel(W*(i+.5)/n,.673,.044,W/n,1.088,0xb8b3a1,'baldosa')
    for(const h of [1.193,2.954,4.726,5.983])band(h,.062,.066,cal)
    for(const h of [6.912,H-.086])band(h,.129,.173,cal)
    for(const k of lados)box(W*.5+k*(W*.5-.045),H*.5,.039,.091,H,.09,cal)
  }
  if(p.ochava){
    ventana(g,detalle,W/2,5.357,W*.405,1.19,nogal,'visillo',.097,3)
    if(!detalle){
      panel(W/2,1.481,.087,W*.39,2.754,cal,'repuestos')
      g.frame(W/2,1.48,.211,W*.4,2.795,cal)
      box(W/2,3.45,.172,W*.807,1.115,.224,0x5aa9a2)
    }else{
      label('COMERCIAL',W/2,3.761,.302,W*.586,.153,cal)
      label('MOLLO',W/2,3.511,.306,W*.654,.306,0x244363)
      for(const s of lados){
        panel(W*(.5+.269*s),3.18,.305,W*.211,.311,cal,'repuestos')
        panel(W*(.5+.322*s),1.849,.174,.433,.687,cal,'afiches')
      }
      g.ring(W/2,3.155,.341,.159,.159,.027,0x234c6c)
      label('W',W/2,3.147,.358,.279,.169,cal)
    }
  }else{
    const n=p.calle==='PAGADOR'?2:3
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n
      ventana(g,detalle,x,5.354,1.338,1.183,nogal,'visillo',.078,3)
      if(i>0 && p.calle==='LEÓN')continue
      ventana(g,detalle,x,2.216,1.22,1.186,cal,'cristal',.079)
      if(detalle)rejas(g,x,2.216,.186,1.224,1.186,nogal)
    }
  }
}

function verdeLeon(g,detalle){
  const {W,H,p,band,panel}=g
  const n=Math.max(2,Math.round(W/4.723)),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++)for(const k of lados)
      panel((i+.5+k*.25)*b,1.734,.014,b*.5,3.299,0xb9b491,'piedra')
    band(3.314,.164,.186,cal)
    band(H-.108,.191,.196,cal)
  }
  plantaBaja(g,detalle,p.locales,3.33)
  for(let i=0;i<n;i++)ventana(g,detalle,(i+.5)*b,5.541,b*.531,1.517,cal,'cortina',.028,3)
}
export const edificiosLeon={cimar,mollo,verdeLeon}
