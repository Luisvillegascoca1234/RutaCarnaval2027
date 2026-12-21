import { losasOchava } from './losasOchava'
import { lados } from './potosiNorteCasas'

const crudo=0xa99d8b, canto=0x8f8472, enlucido=0xe1d7c9, madera=0x8e6c4a
const ocre=0xba7857, fierro=0x514f46, ladrillo=0xb15b39, azul=0x396c8b
const base=3.839, vuelo=.882

// El cerco tiene las ondas horizontales excepto en la puerta y junto
// a los dos machones. Los afiches quedan cortados por el perfil.
function cerco(g,detalle,potosi,ochava){
  const {W,r,box,panel}=g
  const n=ochava?4:7,w=W/n
  for(let i=0;i<n;i++){
    const x=(i+.5)*w, puerta=ochava&&i===n-1
    const alto=puerta?2.487:2.417+r()*.377
    const vertical=puerta||(potosi&&i<2)
    if(!detalle){
      box(x,alto/2,.152,w,alto,.051,0x716a60)
      panel(x,alto/2,.18,w,alto,puerta?0xd1ad77:i%3===0?0x977767:0xafaba3,vertical?'metal':'cemento')
      box(x-w/2,alto/2,.186,.056,alto+.122,.087,madera)
    }else if(!puerta){
      for(let j=0;j<9;j++)panel(x+(r()-.5)*w*.742,.467+r()*(alto-.869),.197,
        .236+r()*.401,.221+.248*r(),0xe7d5be,'afiches')
      if(!vertical)for(let j=1;j<alto/.119;j++)box(x,j*.119,.202,w,.028,.046,0x8f8b85)
    }else{
      for(const s of lados)box(x+w*.406*s,alto/2,.241,.074,alto,.153,0xab8d61)
      box(x,alto-.114,.229,w,.094,.072,madera)
    }
  }
}

// El andamio queda suspendido por fuera del balcón. La lona cae en
// pliegues y se dobla por debajo hasta encontrar el tablón inferior.
function andamio(g,x,b,y,alto){
  const {box,quad}=g
  for(const s of lados){
    const a=x+b*.46*s
    box(a,(y+alto)/2,2.182,.032,alto-y,.035,0x6f7976)
    box(a-.043,alto-.089,2.344,.046,.518,.037,0x759397)
    box(a,alto+.077,1.563,.083,.107,1.676,madera)
    box(a,y+.477,2.239,.069,1.043,.081,0x596f65)
    box(a,y+.219,1.61,.076,.092,1.326,fierro)
  }
  box(x,y+.058,1.721,b+.265,.158,1.173,madera)
  box(x,y+1.092,2.161,b+.054,.054,.074,0x477469)
  const lona=(j,k)=>{
    const f=j/22,extra=.308*Math.cos(13.46*f)+.08*Math.sin(f*75)
    const [z,v]=[[2.247,1.237+extra],[2.421,.456+.125*extra],[2.373,-.147],
      [2.114,-.277+extra*.403],[1.441,-.034]][k]
    return [x+(f-.5)*b,y+v,z+.098*Math.sin(56*f+1.129*k)]
  }
  for(let j=0;j<22;j++){
    for(let k=0;k<4;k++){
      const c=j%6===1?0xb9d1d1:j%3===0?0x557d99:0x7898ad
      quad(lona(j,k),lona(j+1,k),lona(j+1,k+1),lona(j,k+1),k===3?azul:c)
    }
  }
  for(const s of lados)quad(lona(s<0?0:22,0),lona(s<0?0:22,3),
    [x+s*b*.437,y+.023,.86],[x+s*b*.425,y+.412,.981],azul)
}

function balconRedondo(g,detalle,x,b,y,j){
  const {box,quad}=g
  const p=(k,z=0,t=0)=>[x+(k/14-.5)*b,y+t,vuelo+Math.sin(k*Math.PI/14)*.983+z]
  if(!detalle){
    for(let i=0;i<14;i++){
      const a=p(i),f=p(i+1)
      quad(a,f,[f[0],y,0],[a[0],y,0],crudo)
      quad(p(i,0,-.212),p(i+1,0,-.212),[f[0],y-.212,0],[a[0],y-.212,0],enlucido)
      quad(a,f,p(i+1,0,-.212),p(i,0,-.212),canto)
      if(j>0)quad(a,f,p(i+1,0,1.006),p(i,0,1.006),crudo)
      if(j===1)quad(p(i,0,1.006),p(i+1,0,1.006),p(i+1,0,1.198),p(i,0,1.198),ladrillo)
    }
    return
  }
  if(j===0){
    for(let k=0;k<11;k++){
      const h=.184+Math.floor(k/4)*.265
      box(x-b*.297+k%4*.698,y+h,1.098,.669,.293,.552,[0x68837a,0xbeb7a8,azul][k%3],k*.103)
    }
  }else{
    for(let i=0;i<14;i++)quad(p(i,.023,.739),p(i+1,.023,.739),p(i+1,.023,.784),p(i,.023,.784),canto)
  }
}

function obraMontesinos(g,detalle){
  const {W,H,p,box,panel}=g
  const pot=p.calle==='POTOSÍ'&&!p.ochava, ochava=!!p.ochava
  const t=losasOchava(g,pot||ochava,!pot,.35427),paso=(H-base)/3
  cerco(g,detalle,pot,ochava)
  const f=t.paño(vuelo),fondo=t.paño(-3.419)
  if(!detalle){
    t.losa(base,vuelo,.285,crudo)
    fondo.panel(fondo.W/2,H/2,0,fondo.W,H,0xb9a795,'cemento')
    if(!ochava){
      const a=pot?W:0,lateral=g.plano(a,vuelo,a,-7.268)
      lateral.mosaico(lateral.W/2,H/2,0,lateral.W,H,0xe9b396,'ladrillo',2.289,1.454)
      box(W*.5+(pot?1.237:-1.237),H/2,-5.291,W-2.474,H,3.636,ocre)
    }
    const puntos=ochava?[.129,.548,.905]:[.057,.547,.965]
    for(const a of puntos){
      box(W*a,base/2,-.228,.347,base,.626,0x9a9185)
      box(W*a,(H+base)/2,-1.423,.258,H-base,.366,enlucido)
    }
    if(!pot&&!ochava)panel(W*.514,1.784,.101,1.485,3.638,0xefc8b7,'ladrillo')
  }
  for(let i=0;i<3;i++){
    const y=base+i*paso
    if(!detalle){
      t.losa(y+paso,vuelo,.289,crudo)
      t.losa(y+paso-.28,vuelo-.182,.122,enlucido)
      fondo.panel(fondo.W*.53,y+1.267,.026,fondo.W*.433,2.544,0x5a4d3f)
      for(const s of lados){
        const x=fondo.W*(.5+.413*s)
        fondo.box(x,y+paso/2,.298,.213,paso,.858,enlucido)
      }
    }
    if(pot){
      const x=W*.246, b=W*.404
      balconRedondo(g,detalle,x,b,y,i)
      if(!detalle){
        box(W*.745,y+.643,.761,W*.512,1.501,.324,crudo)
        for(const a of [.482,.975])box(W*a,y+paso/2,.124,.247,paso,1.357,crudo)
        box(W*.756,y+.536,.929,W*.491,.056,.051,canto)
        box(W*.728,y+1.453,.785,W*.547,.116,.346,canto)
      }else if(i===1)andamio(g,x,b,base+1.265*paso,H+.667)
    }else if(!detalle){
      f.band(y+.542,1.297,.276,crudo,-.238)
      f.band(y+.252,.049,.041,canto,.029)
      f.band(y+paso-.473,.471,.28,crudo,-.242)
      for(const a of ochava?[.072,.93]:[.043,.497,.946]){
        f.box(f.W*a,y+paso/2,-.108,ochava?.728:.542,paso,.311,crudo)
      }
      if(i===0){
        for(const a of [.234,.793])f.box(f.W*a,y+1.737,-.921,.31,3.462,.51,enlucido)
      }
    }
    if(detalle){
      for(let j=0;j<4;j++)box(W*(.11+.24*j),y+paso-.41,-1.581,.105,.034,.112,fierro)
      if(i===2)for(let u=.241;u<W-.104;u+=.653)
        box(u,H-.473,-.963,.098,.174,3.205,madera)
    }
  }
  if(!detalle){
    t.losa(H+.292,vuelo,.342,canto)
    f.band(H-.176,.688,.29,crudo,-.232)
    if(pot)balconRedondo(g,false,W*.246,W*.404,H-.107,3)
  }
}

export const obraDeLaLona={obraMontesinos}
