import { cal, hierro, lados, vano } from './potosiNorteCasas'

const azul=0x315887, tinta=0x26416b, vidrio=0x768b97, aluminio=0x85898c
const crema=0xe9dfca, pavimento=0x90857c, sombra=0x292c32, verde=0x437050

// El mostrador de rodamientos queda detrás de dos persianas abiertas.
// Separar el fondo de la tienda deja ver los dos pilares de granito
// desde la cuadra del Saracho, incluso al mirar casi paralelo al bordillo.
function repuestos(g,detalle){
  const {W,H,box,band,panel,label}=g
  const b=W*.55,x=b/2
  if(!detalle){
    box(W/2,(H+3.48)/2,-3.76,W,H-3.48,7.912,crema)
    box(W*.774,1.839,-2.183,W*.451,3.688,4.428,0x264776)
    for(const a of [.128,b-.147])box(a,1.745,-2.035,.282,3.48,4.266,tinta)
    box(x,1.833,-4.119,b,3.728,.193,sombra)
    box(x,.083,-1.887,b,.146,4.472,pavimento)
    box(x,.615,-2.167,b-.409,1.096,.961,0x274579)
    box(x,1.177,-2.149,b-.346,.102,1.037,0x645956)
    for(const a of [.173,x,b-.172]){
      box(a,1.658,.07,.361,3.112,.445,tinta)
      panel(a,1.677,.298,.357,2.996,0x839397,'piedra')
    }
    for(const s of lados){
      const t=x+s*b*.249
      panel(t,3.032,.151,b*.44,.353,0x234879,'cortinaMetal')
      panel(t,1.87,-3.978,b*.457,1.846,0x666050,'repuestos')
    }
    box(x,3.744,.209,b,1.409,.617,azul)
    panel(x,3.219,.529,b-.047,.31,cal)
    band(H-.074,.145,.793,crema)
    return
  }
  for(const s of lados)for(let i=-1;i<=1;i++){
    const a=x+b*(s*.247+.129*i)
    panel(a,2.162,-3.942,.036,2.886,aluminio)
    box(a,1.327,-2.001,.363,.198,.421,0x948674)
    g.ring(a,1.431,-1.823,.064,.064,.059,aluminio,10)
  }
  const t=b*.191
  for(let i=0;i<5;i++){
    const a=(i-2)*.585
    g.ring(t+.678*Math.sin(a),3.563+.583*Math.cos(a),.559,0,0,.119,aluminio)
  }
  g.arch(t,3.524,.612,.424,.223,.124,aluminio,null,14,.081)
  const w=b*.621
  label('FINILAGER',b*.647+.047,3.786,.572,w,.606,0x273849)
  label('FINILAGER',b*.647,3.841,.609,w,.614,0xadb3ac)
  const marcas=['SKF','FAG','TIMKEN','NSK','KOYO','NACHI','IKO','INA','SNR']
  for(const [i,pieza] of marcas.entries())label(pieza,b*(i+.5)/marcas.length,3.212,.557,b*.092,.123,[azul,verde,0xac402c][i%3])
}

function ascensor(g,detalle){
  const {H,W,box,panel}=g
  const x=.66*W,b=.204*W
  if(!detalle){
    box(x,(H+3.417)/2,.33,b,H-3.22,.688,tinta)
    g.mosaico(x,(H+3.674)/2,.687,b-.124,H-3.778,vidrio,'espejo',1.17,3.178)
    panel(x,5.725,.721,b-.27,1.947,0xc5b8a6,'cortina')
    box(x,4.307,.66,b,.571,.948,azul)
    box(x,6.975,.64,b,.403,.848,azul)
    for(let i=0;i<5;i++){
      const a=x+(i-2)*b*.207
      box(a,(H+7.16)/2,.967,.183,H-6.066,.495,azul)
      box(a,4.331,.918,.161,1.451,.561,azul)
      panel(a,6.576,.986,.226,.932,tinta)
    }
    return
  }
  for(let i=0;i<5;i++){
    const a=x+(i-2)*b*.207
    for(const [y,h] of [[(H+7.16)/2,H-6.095],[4.387,1.439]]){
      panel(a+.037,y,1.224,.041,h,0x6386a9)
      panel(a-.042,y,1.226,.019,h,0x8d9bb2)
    }
    for(let j=-1;j<=1;j++)box(a+j*.151,4.095,.964,.043,.688,.359,tinta)
  }
  panel(x,2.969,.274,1.427,.758,0x447442,'afiches')
  g.label('349',x,3.001,.289,.603,.231,cal)
}

function finilager(g,detalle){
  const {W,H,panel,box}=g
  repuestos(g,detalle)
  ascensor(g,detalle)
  const base=4.417,paso=(H-base)/6
  for(const [a,b] of [[0,.252],[.252,.554],[.762,1]]){
    const x=W*(a+b)/2,w=W*(b-a)
    for(let k=0;k<6;k++){
      const y=base+k*paso
      if(!detalle){
        box(x,y+paso*.526,.383,w,paso,.547,0x958879)
        panel(x,y+paso*.547,.686,w-.07,paso*.761,0xb7ada1,k%3===0?'cortina':'cristal')
        box(x,y+.211,.479,w,.581,1.063,k<5?cal:crema)
        for(const u of lados)box(x+u*w*.489,y+.227,.759,.096,.921,.721,azul)
      }else{
        for(let j=-1;j<=1;j++)panel(x+j*w*.248,y+paso*.542,.711,.046,paso*.754,0x6a6760)
        if(k===0&&a===0){
          for(let i=-1;i<=1;i++){
            const t=x+i*.328
            box(t,y+.626,.797,.219,.227,.202,0x89472e)
            g.ring(t,y+.867,.796,0,0,.163,verde)
            g.ring(t+.073,y+.973,.807,0,0,.079,0xad4331)
          }
        }
      }
    }
  }
  vano(g,detalle,W*.655,W*.176,2.617,tinta,'porton',0x396b9a,.098)
  vano(g,detalle,W*.889,W*.206,3.12,azul,'cochera',0x394d69,.091)
  if(detalle){
    for(let i=0;i<16;i++)panel(W*(.564+.012*i),1.442,.252,.033,2.544,i%2?azul:0x7086a7)
    for(const y of [.56,1.891,2.381])panel(W*.656,y,.255,W*.176,.08,azul)
    for(let i=-3;i<=3;i++)panel(W*.88+.299*i,1.68,.252,.041,2.81,hierro)
    for(let j=0;j<22;j++)box(W*(.776+.01*j),3.603,.269,.059,.487,.401,0x486891)
  }
}

export const frentesFinilager={finilager}
