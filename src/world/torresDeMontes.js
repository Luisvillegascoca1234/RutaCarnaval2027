import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { vano, zocalo } from './potosiNorteCasas'
import { lados, puertaVieja } from './octubreNortePiezas'

const marfil=0xf2eadf, azul=0x1a242c, rosa=0xbb627a, claro=0xe9b6bd, cedro=0x6a3e2f, cafe=0x673f39
const base=3.641,pisos=6

function oscuro(g,detalle,x,b,y,h,n,d=.061){
  if(!detalle){
    g.panel(x,y,d,b+.106,h+.153,azul)
    g.panel(x,y,d+.016,b,h,0x637683,'espejo')
  }else{
    for(let i=1;i<n;i++)g.panel(x+b*(i/n-.5),y,d+.039,.042,h,azul)
    g.panel(x,y+h*.216,d+.039,b,.053,azul)
  }
}

// La franja de cristal vuelve por la esquina. El pabellón de la
// escalera y el techo oscuro se distinguen por encima de las casas.
function torreEnMontes(g,detalle){
  const {W,H,p,box,band,panel}=g
  const {retorno,escalera}=p
  const a=(H-base)/pisos
  if(!detalle){
    zocalo(g,1.154,0x917969)
    band(base-.117,.26,.268,marfil)
    band(H-.119,.252,.187,marfil)
    if(retorno)box(W/2,base+(H-base)/2,.059,W,H-base,.14,azul)
  }
  if(retorno){
    vano(g,detalle,W*.5,1.97,2.894,azul,'porton',cafe)
    for(let i=0;i<pisos;i++){
      const y=base+i*a
      oscuro(g,detalle,W/2,W-.083,y+a/2,a-.164,3,.158)
      if(!detalle){
        box(W/2,y+.095,.269,W+.056,.218,.659,marfil)
        box(W*.22,y+1.348,.166,.376,2.624,.227,marfil)
      }
    }
    return
  }
  if(escalera){
    puertaVieja(g,detalle,W*.717,1.373,2.36,cedro)
    ventana(g,detalle,W*.308,1.965,2.192,1.283,cafe,'visillo',.063,3)
    if(detalle)rejas(g,W*.308,1.965,.19,2.192,1.287)
  }else{
    vano(g,detalle,W*.317,3.718,2.895,cafe,'cochera',0x64443d)
    puertaVieja(g,detalle,W*.787,1.462,2.825,cedro)
  }
  const centro=W*(escalera?.686:.289),r=W*(escalera?.258:.763)
  for(let i=0;i<pisos;i++){
    const y=base+i*a
    if(!detalle){
      box(centro,y+a/2,.119,W*.582,a,.258,rosa)
      box(centro,y+.052,.203,W*.594,.203,.346,marfil)
      box(r,y+.068,.217,W*.41,.21,.461,marfil)
    }
    oscuro(g,detalle,r,W*.392,y+a*.502,a-.204,4,.139)
    oscuro(g,detalle,centro,W*.444,y+a*.637,.704,5,.281)
    if(!detalle)box(centro,y+a*.637-.431,.333,W*.502,.089,.248,marfil)
  }
  if(!detalle&&!escalera){
    const q=3.311
    box(W*.513,H+.018,-6.571,W-.15,.247,12.714,0x394449)
    for(let i=0;i<7;i++)box(W*.518,H+.15,-2*i-.48,W-.112,.036,.043,0x809093)
    box(W*.636,H+1.276,-2.184,q,2.674,3.577,claro)
    for(let j=0;j<3;j++)panel(W*.636+j*.868-.868,H+1.55,-.386,.568,.61,azul)
    box(W*.636,H+2.68,-2.153,q+.223,.173,3.85,marfil)
    box(W*.633,H+2.772,-2.153,q-.084,.019,3.511,0x435660)
  }
}

// Dos cuerpos separados por el hueco de escaleras miran al patio
// de las casas bajas. El alzado corto a Washington se estima.
function torreDelPatio(g,detalle){
  const {W,H,box,plano}=g
  const b=10.428, paso=H/8
  if(!detalle){
    box(W/2,H/2-.633,-11.812,W-.031,H+1.266,23.441,claro)
    box(W/2,H+.011,-11.811,W-.179,.127,23.382,0xbcbba9)
    for(const d of [.113,23.54])box(W/2,H+.239,-d,W,.451,.145,claro)
    for(const x of [.077,W-.077])box(x,H+.239,-11.837,.145,.45,23.493,claro)
    for(const d of [7.319,19.8]){
      box(W*.64,H+.281,-d,3.638,.422,2.264,0x91867d)
      for(const i of lados){
        const x=W*.64+i*.782
        box(x,H+1.102,-d,1.294,1.328,1.291,0x394045)
        box(x,H+1.841,-d,.961,.152,.956,azul)
      }
    }
    box(W*.563,1.728,.006,W*.822,3.11,.17,0xb99587)
  }
  vano(g,detalle,W*.573,4.139,2.814,cedro,'cochera',0x725545)
  vano(g,detalle,W*.191,1.377,2.785,cafe,'madera',cedro)
  const patio=plano(.005,-23.54,.005,-.1)
  for(let i=0;i<2;i++){
    const x=i*(b+2.526)
    if(!detalle){
      patio.box(x+b/2,H/2-.019,.812,b,H,1.631,claro)
      patio.box(x+2.69,H*.5,1.652,2.743,H-.894,.126,azul)
      patio.box(x+b/2,H+.127,.856,b+.125,.274,1.818,claro)
    }
    for(let j=0;j<8;j++){
      const y=(j+.5)*paso
      oscuro(patio,detalle,x+2.69,2.612,y,paso-.147,3,1.729)
      if(!detalle){
        patio.panel(x+6.62,y,1.639,4.169,paso-.221,marfil)
        patio.panel(x+9.72,y,1.639,.711,1.746,azul)
      }
    }
  }
  for(let j=0;j<8;j++){
    const y=(j+.5)*paso
    oscuro(patio,detalle,11.711,2.375,y,paso-.185,3,.051)
    if(j)for(const f of [.197,.511,.764])oscuro(g,detalle,f*W,2.319,y+.21,1.371,3,-.071)
    if(!detalle){
      patio.box(11.702,y-paso/2,.68,2.531,.159,1.517,marfil)
      for(const f of [.353,.945])box(f*W,y,.039,.373,paso,.269,marfil)
    }
  }
}

function miradorChocolate(g,detalle){
  const {W,H,box}=g
  const x=W*.743,b=W*.438,d=.634
  if(!detalle){
    zocalo(g,.884,cafe,'baldosa')
    box(x,3.716,.089,b+.227,H,.207,0xe1c4a9)
    box(x,5.634,d*.5,b,3.316,d,0xe5d1b3)
    box(x,3.984,d*.5,b+.142,.159,d+.144,marfil)
    box(x,7.268,d*.5,b+.147,.193,d+.185,marfil)
    box(W/2,H-.109,.067,W+.05,.138,.159,marfil)
  }
  for(const [a,t,k,y] of [[x,1.746,d+.022,5.187],[W*.252,2.381,.084,5.294],[W*.227,2.15,.054,1.984]]){
    ventana(g,detalle,a,y,t,1.52,cafe,'cortina',k,3)
    if(detalle)rejas(g,a,y,k+.113,t,1.52,cafe)
  }
  vano(g,detalle,x,2.869,2.763,cafe,'cochera',0x6e493c,.231)
}

export const torresDeMontes={ torreEnMontes, torreDelPatio, miradorChocolate }
