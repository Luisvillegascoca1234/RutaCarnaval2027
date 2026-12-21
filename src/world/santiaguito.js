import { ventana } from './carpinteria'
import { rotonda } from './esquinaCircular'
import { cajaLuz, colgante, localHundido } from './potosiCasas'
import { cal, lados, garabato, vano } from './potosiNorteCasas'

const canto=0x99917e, ladrillo=0xc1e8eb, gris=0x8c9188, umbra=0x544b42
const azul=0x295277, celeste=0x7ab5c4, piedra=0xb4b7aa, vino=0x943c32
const corte=3.184, alto=6.435, vuelo=.731

// Las tres caras comparten antepechos y vigas. Sólo el mirador del
// primer piso redondea el encuentro. La tienda queda en el chaflán.
function plantaBaja(g,detalle){
  const {W,box,panel,p}=g
  if(!detalle){
    g.mosaico(W/2,1.789,.014,W,3.466,0xdedbc9,'cemento',3.237,3.27)
    g.band(.629,1.055,.056,0x9c9d89)
    g.band(3.407,.463,.291,piedra)
  }else{
    for(let a=.167;a<W;a+=.344)box(a,.635,.061,.014,1.038,.018,0x6d726d)
    for(let a=.173;a<W;a+=.598)box(a,3.409,.295,.017,.443,.021,gris)
  }
  if(p.ochava){
    const a=W*.667
    if(!detalle){
      box(a,1.652,.082,.509*W,2.995,.156,gris)
      panel(a,1.379,.165,.472*W,2.166,cal,'repuestos')
      panel(a,2.781,.171,.494*W,.769,cal,'cortinaMetal')
      panel(W*.208,2.168,.077,W*.372,1.902,0xbadad7)
      return
    }
    box(a,1.383,.185,.051,2.201,.059,piedra)
    for(const y of [.959,1.696,2.374])box(a,y,.176,.483*W,.067,.068,piedra)
    g.frame(a,1.679,.21,.491*W,2.947,gris,.057,.088)
    for(const [j,s] of ['NISSAN','MITSUBISHI','TOYOTA','FORD','ISUZU','HINO'].entries()){
      const x=(.117+j%2*.179)*W,y=2.853-Math.floor(j/2)*.341
      g.ring(x,y,.093,.283,.096,.019,j%2?vino:azul,16)
      g.label(s,x,y,.104,.529,.082,j%2?vino:azul)
    }
    g.label('REPUESTOS',W*.208,1.781,.099,.264*W,.131,vino)
    for(let j=0;j<3;j++)panel(W*.216,1.561-.089*j,.099,W*(.26-.047*j),.021,azul)
  }else if(p.herrera){
    vano(g,detalle,W*.203,W*.243,2.814,gris,'cortinaMetal',cal,.095)
    vano(g,detalle,W*.822,W*.282,2.772,gris,'cochera',0x655e54,.087)
    ventana(g,detalle,W*.541,2.455,W*.127,1.1,piedra,'cortina',.091,2)
    if(detalle){
      for(let i=0;i<10;i++)box(W*(.477+.014*i),2.458,.191,.026,1.125,.049,gris)
      garabato(g,.04,W*.083,1.572,0x534d44,.093)
      cajaLuz(g,.661*W,1.262)
      box(.704*W,3.042,.361,.092,5.874,.11,gris)
    }
  }else{
    localHundido(g,detalle,.778*W,W*.321,2.755,'repuestos',gris,.23)
    vano(g,detalle,.251*W,W*.394,2.778,gris,'cortinaMetal',0xb7ac9f,.094)
    if(detalle){
      colgante(g,W-.193,2.918,1.589,.768,cal,(f,x,y,d)=>{
        f.label('REPUESTOS',x,y+.237,d,1.021,.122,vino)
        f.label('SANTIAGUITO',x,y+.021,d,1.461,.199,azul)
        for(let i=0;i<5;i++)f.ring(x+(i-2)*.237,y-.238,d,.075,.059,.022,gris)
      })
      panel(W*.527,1.853,.104,.447,1.803,cal)
      for(let i=0;i<9;i++)panel(W*.527,2.514-.167*i,.116,.373,.072,i%2?azul:celeste)
    }
  }
}

function mirador(g,detalle){
  const {W,box,panel,p}=g
  if(p.ochava){
    const {paño,pasos,losa}=rotonda({...g,p:{curva:corte}})
    if(!detalle){
      losa(3.19,.424,.168,piedra)
      losa(4.554,.133,.152,canto)
      losa(6.284,.185,.202,canto)
    }
    for(let i=0;i<pasos;i++){
      const f=paño(i,.056)
      if(!detalle){
        f.panel(f.W/2,4.08,.01,f.W+.004,.973,ladrillo,'ladrillo')
        f.panel(f.W/2,5.484,.022,f.W+.004,1.697,0xcad1cc,'oficina')
      }else{
        f.panel(f.W/2,5.848,.044,f.W,.035,umbra)
        if(i%2===0)f.box(.019,5.486,.077,.047,1.65,.061,umbra)
        if(i%3===0)f.box(.019,4.089,.081,.088,.951,.091,canto)
      }
    }
    return
  }
  const n=p.herrera?3:2
  if(!detalle)g.mosaico(W/2,5.002,.014,W,2.872,ladrillo,'ladrillo',2.346,2.1)
  for(let i=0;i<n;i++){
    const x=(i+.5)*W/n,b=W/n*(i===1?.529:.764)
    ventana(g,detalle,x,5.464,b,1.545,canto,'oficina',.129,Math.ceil(b/.83))
    if(detalle)for(const s of lados)box(x+s*(b*.5-.233),4.431,.133,.088,.298,.251,canto,.668)
  }
}

function pisosEnObra(g,detalle){
  const {W,H,p,box,panel}=g
  const n=p.ochava?2:p.herrera?3:2
  const paso=(H-alto-.953)/4
  const izq=p.ochava||p.herrera?.33:0,der=p.ochava||!p.herrera?.33:0
  const x0=(W+der-izq)/2,b=W+izq+der
  if(!detalle){
    box(x0,(alto+H)/2,vuelo/2,b,H-alto,vuelo,canto)
    g.mosaico(x0,(alto+H)/2,vuelo+.008,b,H-alto,ladrillo,'ladrillo',2.709,2.305)
    for(let i=0;i<=n;i++){
      const x=b*i/n-izq
      box(x,alto-.092,vuelo*.447,.163,.186,vuelo+.271,canto)
      box(x,(H+alto)/2,vuelo+.031,.177,H-alto,.136,canto)
    }
  }
  for(let j=0;j<4;j++){
    const y=alto+j*paso
    if(!detalle)box(x0,y+.126,vuelo,b,.252,.161,canto)
    if(p.ochava){
      for(const s of lados){
        ventana(g,detalle,W/2+s*b*.144,y+.559*paso,b*.251,paso-.451,canto,j===1?'cortina':'oficina',vuelo+.069,2)
        if(detalle)for(let k=0;k<4;k++)panel(W/2+s*b*.144,y+.611+k*.565,vuelo+.161,b*.251,.046,umbra)
        ventana(g,detalle,W/2+s*b*.401,y+.688*paso,b*.141,1.365,umbra,'oficina',vuelo+.035,1)
      }
    }else{
      for(let i=0;i<n;i++){
        const x=(i+.5)*b/n-izq
        ventana(g,detalle,x,y+.686*paso,b/n*(i===1?.592:.726),1.547,canto,
          (j+i)%3?'visillo':'oficina',vuelo+.034,3)
        if(!detalle)for(const s of lados)box(x+s*b/n*.405,y+.115+paso*.5,vuelo+.071,.147,paso-.284,.247,0x9c6553)
      }
    }
  }
  if(detalle){
    box(x0,H-1.013,vuelo+.025,b,.14,.136,canto)
    for(let i=0;i<=n;i++)box(i*b/n-izq,H+.379,vuelo-.111,.054,1.456,.052,umbra)
    if(p.ochava){
      box(W/2,H+1.074,vuelo-.041,b,.12,.09,umbra)
      for(let i=0;i<n;i++){
        const a=b*i/n-izq
        for(const s of lados)g.line(a,H+.545-.523*s,a+b/n,H+.545+.523*s,vuelo-.034,.046,umbra)
      }
    }
  }
}

function santiaguito(g,detalle){
  plantaBaja(g,detalle)
  mirador(g,detalle)
  pisosEnObra(g,detalle)
}

export const esquinaSantiaguito={santiaguito}
