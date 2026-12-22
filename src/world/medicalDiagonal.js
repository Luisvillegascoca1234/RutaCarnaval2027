import { rotonda } from './esquinaCircular'
import { ventana } from './carpinteria'
import { cal, lados, hierro } from './octubreNortePiezas'

const rosa=0xb0665f, marfil=0xf0ebdf, granate=0xac3544, oro=0xd2b87c, acero=0xb2b3a9
const azul=0x254661, junta=0xceb3a0, gris=0x747675, base=6.435, vuelo=.814

// Los dos pisos bajos comparten un revestimiento rosado con líneas de
// junta claras. Los machones verticales del segundo cuerpo llegan hasta
// el voladizo sobre la puerta de la esquina.
function ceramica(g,detalle){
  const {W,band,panel}=g
  if(!detalle){
    g.mosaico(W/2,base/2,.007,W,base,rosa,'cemento',1.481,1.458)
    for(let j=0;j<7;j++)panel(W/2,.878+j*.872,.023,W+.007,.038,junta)
    band(.159,.219,.037,0x924e48)
  }else{
    const n=Math.round(W/.305)
    for(let j=1;j<n;j++)panel(j*W/n,base/2,.016,.011,base-.111,0x995952)
    for(let j=1;j<22;j++)if(j%3)panel(W/2,j*.291,.017,W,.011,0x9e5d55)
  }
}

function vidrio(g,detalle,x,y,b,d,tipo='oficina'){
  const alto=y>base?1.507:1.425
  ventana(g,detalle,x,y,b,alto,y>base?oro:cal,tipo,d,b<1.29?2:3)
  if(detalle){
    for(const s of lados)g.panel(x+s*b*.487,y,d+.105,.063,alto+.079,y>base?oro:marfil)
    g.panel(x,y+.331,d+.098,b,.059,y>base?oro:marfil)
  }
}

function puertaClara(g,detalle,x,b,d){
  const {box,panel}=g
  if(!detalle){
    box(x,1.457,d,b+.126,2.699,.096,0xaaa28c)
    panel(x,1.464,d+.064,b,2.631,marfil)
    box(x,.136,d+.037,b+.331,.174,.337,gris)
    return
  }
  const n=b>1.6?4:3
  for(let j=0;j<n;j++){
    const a=x+((j+.5)/n-.5)*b
    box(a,1.468,d+.081,b/n-.025,2.579,.029,cal)
    for(let k=0;k<4;k++){
      const y=.529+k*.626
      panel(a,y,d+.098,b/n-.099,.52,0xbab49e)
      panel(a+.012,y-.009,d+.105,b/n-.127,.488,marfil)
    }
  }
  for(const s of lados)box(x+s*.095,1.278,d+.151,.024,.263,.055,hierro)
  if(b>1.6){
    panel(x-.474,1.696,d+.148,.278,.417,cal)
    for(let j=0;j<6;j++)panel(x-.474,1.545+j*.052,d+.151,j%2?.18:.227,.023,azul)
  }
}

function cartel(g,detalle){
  const {W,box,panel}=g, x=W/2,y=3.506
  if(!detalle){
    box(x,y,.129,W+.035,1.074,.174,acero)
    panel(x,y,.225,W-.051,1.003,azul)
    return
  }
  const a=W*.195
  for(const d of [.237,.263]){
    const c=d<.25?0x152937:cal,z=d<.25?y-.052:y
    panel(a-.236,z,d,.111,.853,c)
    panel(a+.056,z-.183,d,.116,.506,c)
    panel(a-.101,z-.039,d,.596,.122,c)
    g.arch(a+.211,z+.143,d,.177,.127,.105,c,undefined,10,.026)
    for(const s of lados)panel(a+.211+s*.227,z+.081,d,.104,.159,c)
    panel(a+.214,z,d,.462,.101,c)
  }
  g.label('MEDICAL',W*.658,y-.129,.248,W*.598,.402,0x141f26)
  g.label('MEDICAL',W*.652,y-.102,.263,W*.598,.402,marfil)
}

function rotondaMedical(g,detalle){
  const {pasos,paño,punto,losa}=rotonda(g), {H}=g
  // La junta sigue el arco real. Las carpinterías y la caja del rótulo
  // se apoyan en cuerdas, algo adelantadas respecto a las teselas.
  const frente=(a,b,d)=>g.plano(...punto(a,d),...punto(b,d))
  if(!detalle){
    losa(base-.071,.241,vuelo,marfil)
    losa(H-.328,.227,vuelo+.128,marfil)
    losa(H-.101,.101,vuelo+.074,gris)
  }
  for(let j=0;j<pasos;j++){
    ceramica(paño(j),detalle)
    if(!detalle){
      const c=paño(j,vuelo)
      const rojo=j%4===0||j%4===3
      c.panel(c.W/2,(H+base)/2,0,c.W+.008,H-base,rojo?granate:marfil)
      if(rojo)c.panel(c.W/2,(H+base)/2,.006,c.W,H-base-.609,granate,'cemento')
    }
  }
  for(const i of [0,4,8]){
    const inf=frente(i+.64,i+3.36,.143)
    if(i===4)puertaClara(inf,detalle,inf.W/2,1.901,.119)
    else vidrio(inf,detalle,inf.W/2,1.939,1.481,.038)
    vidrio(inf,detalle,inf.W/2,5.327,i===4?.98:1.539,.042)
    const sup=frente(i+1,i+3,vuelo+.113)
    for(const y of [8.742,12.334])vidrio(sup,detalle,sup.W/2,y,sup.W-.092,.022,'verde')
  }
  // Caja ancha en el paño de la Diagonal, desplazada respecto a la
  // puerta. Los soportes cierran la separación con el muro redondo.
  const c=frente(1.963,8.729,.759)
  cartel(c,detalle)
  if(!detalle)for(const f of [.031,.967]){
    const [a,d]=punto(1.963+f*6.766,.759)
    const [b,u]=punto(1.963+f*6.766,.033)
    g.plano(a,d,b,u).band(3.504,.863,.051,gris)
  }
}

// Hasta el bordillo de Herrera hay unos ochenta centímetros.
function rejaLateral(g,detalle,a,b,fondo=.343){
  if(!detalle){
    g.box((a+b)/2,.233,fondo/2+.022,b-a,.208,fondo+.118,0x938778)
    return
  }
  for(const [x,d,u,v] of [[a,.043,a,fondo],[b,fondo,b,.043],[a,fondo+.003,b,fondo+.003]]){
    const c=g.plano(x,d,u,v)
    const n=Math.floor(c.W/.112)
    for(const y of [.451,1.33,1.712])c.band(y,.038,.038,hierro)
    for(let j=0;j<=n;j++){
      const z=c.W*j/n
      c.box(z,1.113,.013,.027,1.712,.024,hierro)
      c.line(z-.034,1.949,z,2.071,.025,.025,hierro)
      c.line(z+.034,1.949,z,2.071,.025,.025,hierro)
    }
  }
}

function medicalDiagonal(g,detalle){
  const {p,W,H,box,panel}=g
  if(p.ochava)return rotondaMedical(g,detalle)
  const diag=p.calle==='DIAGONAL'
  ceramica(g,detalle)
  if(!detalle){
    box(W/2,(base+H)/2,vuelo/2,W,H-base,vuelo,marfil)
    g.band(base+.049,.241,vuelo,marfil)
    g.band(H-.216,.227,vuelo+.128,marfil)
    g.band(H-.051,.101,vuelo+.074,gris)
    const n=diag?2:3
    for(let j=0;j<n;j++){
      const x=W*(j+.5)/n,c=diag?.508:.443
      for(const s of lados){
        const b=W/n*(1-c)/2
        panel(x+s*W/n*(1+c)/4,(base+H-.419)/2,vuelo+.012,b+.005,H-base-.419,granate,'cemento')
      }
    }
    // El muro de ladrillo queda a la vista sobre el tejado del taller.
    if(!diag){
      const pared=g.plano(W,-.034,W,-6.048)
      pared.mosaico(pared.W/2,(H+4.16)/2,.01,pared.W,H-4.16,0xcf8568,'ladrillo',2.224,1.32)
      for(const y of [6.474,10.02,H-.076])pared.band(y,.167,.063,acero)
    }
  }
  const xs=diag?[.221,.713]:[.139,.419,.686,.907]
  for(const [i,f] of xs.entries()){
    const b=diag?1.589:1.759
    vidrio(g,detalle,W*f,5.327,b,.048)
    if(diag?i===0:i===3)puertaClara(g,detalle,W*f,1.34,.058)
    else vidrio(g,detalle,W*f,1.939,b,.048)
  }
  const n=diag?2:3
  for(let j=0;j<n;j++){
    const x=W*(j+.5)/n
    for(const y of [8.742,12.334])vidrio(g,detalle,x,y,W/n*(diag?.508:.448),vuelo+.04,'verde')
  }
  if(!diag)rejaLateral(g,detalle,W-2.057,W-.034)
}

export const esquinaConsultorios={medicalDiagonal}
