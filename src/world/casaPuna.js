import { pañoPuna,plantaAltaPuna } from './casaPunaCanteria'
import { cal,lados,hierro,garabato } from './potosiNorteCasas'
import { colgante } from './potosiCasas'
import { cartelCurvo } from './rotulosMier'

const roble=0x583f33, sombra=0x3f312a, madera=0x74503d, adobe=0xad8c68
const ladrillo=0xb66f55, caliza=0xc1a47e, oxido=0x724a41, marfil=0xe4d5ba
const vino=0x823c3d, rojo=0xc92332, bronce=0x927751, gris=0x544f47

// Ventanas altas, contraventanas de madera y el acceso por el que se
// alcanza a ver la escalera. En los vanos enrejados cambian tanto los
// dinteles como los antepechos de piedra.
function vanoPuna(g,detalle,x,tipo,medio,roja){
  const {box,panel,frame,arch}=g
  const puerta=tipo!=='ventana', acceso=tipo==='ingreso'
  const c=roja?cal:caliza, y=3.712,h=medio?.794:.458
  const b=tipo==='tablas'?1.896:acceso?1.61:1.445, r=b/2
  const base=tipo==='tablas'?.222:puerta?.297:1.177
  const a=tipo==='tablas'?2.926:y
  const centro=(a+base)*.5, alto=a-base
  if(!detalle){
    arch(x,y,.208,r,h,.201,c,acceso?0x201e21:0x584d3c,16,.11)
    arch(x,y,.225,r+.053,h+.042,.081,ladrillo,null,16,0)
    panel(x,centro,.224,b,alto,acceso?0x272126:tipo==='ventana'?0x634b3c:madera,'madera')
    for(const s of lados){
      const t=x+s*(r+.084)
      box(t,(base+y)/2,.158,.168,y-base,.171,c)
      box(t,y-.043,.211,.327,.099,.218,c)
    }
    box(x,y+h+.133,.238,.19,.281,.128,c)
    box(x,base-.044,.156,b+.349,.138,.398,c)
    if(!puerta)box(x,base-.219,.126,b+.136,.176,.264,adobe)
    if(tipo==='tablas'){
      panel(x,(y+a)/2,.251,b,y-a,0x584638,'cristal')
      box(x,a,.24,b+.376,.181,.36,adobe)
    }else if(!medio)panel(x,y-.223,.248,b,.512,0x6e6760,'cristal')
    return
  }
  const d=.258
  arch(x,y,d,r-.036,h-.046,.041,roble,null,17,0)
  if(medio){
    arch(x,y,d+.023,r*.574,h*.556,.041,roble,null,13,0)
    for(let i=1;i<4;i++){
      const t=i*Math.PI/4
      g.line(x+.52*r*Math.cos(t),y+.521*h*Math.sin(t),x+r*Math.cos(t),y+h*Math.sin(t),d,.046,roble)
    }
  }else for(let j=-2;j<=2;j++){
    const a=x+j*b*.174
    g.line(a,tipo==='tablas'?2.967:y-.409,a,y+h*Math.sqrt(1-(j*.348)**2),d+.019,.049,roble)
  }
  box(x,y,d,b,.082,.058,roble)
  box(x,(base+a)/2,d,.063,alto,.058,sombra)
  const cerrada=tipo!=='tablas'&&!acceso
  if(cerrada){
    for(const s of lados){
      const u=x+s*r*.5
      frame(u,centro-.124,.293,r-.189,alto-.773,madera,.054,.058)
      box(u,base+.733,.267,r,.058,.062,roble)
      panel(u,base+.404,.276,r-.214,.503,roble)
    }
  }else if(acceso){
    panel(x-r*.5,centro,.264,r,alto-.064,0x211e1d)
    for(let i=0;i<5;i++)panel(x-r*.47,base+.171*i,.278,r*.804,.057,0x695944)
    for(const s of lados)for(let j=0;j<3;j++){
      const u=x+r*.5+.141*s,v=base+.539+j*1.058
      g.ring(u,v,.296,.116,.292,.018,bronce,12)
      g.line(u,v-.279,x+r*.5,v-.518,.288,.019,bronce)
      g.line(u,v+.279,x+r*.5,v+.518,.288,.019,bronce)
    }
  }else{
    for(let k=-4;k<=4;k++)panel(x+k*.204,centro,.278,.042,alto,roble)
    g.label('EDWIN',x,2.575,.299,b-.189,.266,marfil)
  }
  if(tipo==='tijera'){
    for(let i=0;i<8;i++){
      const a=x-r+b*i/8,u=a+b/8
      box(a,1.742,.337,.026,2.838,.036,roja?cal:gris)
      for(const h of [1.138,2.466]){
        g.line(a,h-.245,u,h+.245,.358,.025,marfil)
        g.line(u,h-.245,a,h+.245,.36,.025,marfil)
      }
    }
  }
  if(puerta&&tipo!=='tablas')for(let j=1;j<=2;j++)box(x,base-j*.068,.283+j*.143,b+.283,.08,.296,adobe)
}

// El cajón curvo sobresale de la ochava entre dos machones rotulados.
// La pintura por debajo del cartel está rota y en parte cubierta de afiches.
function entradaBatukas(g,detalle){
  const {W,box,panel,label}=g
  const x=W/2,b=1.476
  if(!detalle){
    panel(x,1.823,.146,b+.081,3.486,sombra)
    panel(x,1.797,.167,b,3.269,0x8a5b44,'madera')
    for(const s of lados){
      const a=x+s*(W+b)*.25
      panel(a,1.929,.137,(W-b)/2,3.429,vino)
      box(a,3.379,.141,(W-b)/2,.197,.292,caliza)
      box(a,3.534,.148,(W-b)/2+.037,.134,.394,adobe)
    }
  }else{
    for(const s of lados){
      const a=x+s*(W+b)*.25,w=(W-b)/2
      label('BAR',a,2.86,.153,w*.627,.426,cal)
      label('BATUKAS',a,2.319,.153,w*.914,.407,cal)
      panel(a,1.871,.151,w*.899,.033,marfil)
      panel(a,1.14,.157,w*.876,1.049,0xb59a92,'afiches')
      g.frame(x+s*.353,1.671,.216,.571,2.455,roble,.064,.059)
    }
    for(let k=-3;k<=3;k++)box(x+k*.209,1.693,.282,.027,2.982,.026,gris)
    g.grille(x,1.724,.304,1.36,2.737,.427,gris)
    colgante(g,W-.174,4.532,1.197,.644,0x2d4c65,(f,a,y,d)=>{
      f.label('BATUKAS',a,y+.119,d,1.013,.167,marfil)
      f.label('BAR',a,y-.096,d,.787,.202,0xe49752)
    },.288)
  }
  marquesinaBatukas(g,detalle,x,b+.406)
}

// El rótulo central es blanco, con la palabra en arco. Los dos
// anuncios de los extremos siguen el mismo radio hasta la pared.
function marquesinaBatukas(g,detalle,x,b){
  const giro=1.331,y=4.126
  const r=b*.5/Math.sin(giro),z=.123-r*Math.cos(giro)
  const punto=(t,v,d)=>[x+(r+d)*Math.sin(t),y+v,z+(r+d)*Math.cos(t)]
  cartelCurvo(g,detalle,x,y,b,.924,giro,0x302e35,[])
  if(!detalle){
    for(let i=-4;i<4;i++){
      const a=i*giro/9,c=(i+1)*giro/9
      g.quad(punto(a,-.436,.013),punto(c,-.436,.013),punto(c,.436,.013),punto(a,.436,.013),cal)
    }
    return
  }
  for(const s of lados){
    for(const [j,l] of [...'HUARI'].entries()){
      const t=.961*s+.139*(j-2)
      g.label(l,...punto(t,.084,.025),.129,.214,0xe43a36,-t)
    }
    const t=.964*s
    g.label('PUREZA',...punto(t,-.147,.025),.386,.061,marfil,-t)
  }
  for(const [j,l] of [...'BATUKAS'].entries()){
    const t=.151*(j-3)
    g.label(l,...punto(t,.231-.584*t*t,.04),.128,.195,vino,-t,-1.067*t)
  }
  for(const s of lados){
    const a=x+.103*s,v=z+r+.04
    g.panel(a,y-.187,v,.146,.311,0xd9a73f)
    g.frame(a,y-.187,v+.013,.146,.311,madera,.017,.017)
    g.line(a-.073,y-.031,a-.028,y+.08,v+.007,.023,roble)
    g.line(a+.073,y-.031,a+.028,y+.08,v+.007,.023,roble)
  }
  g.label('BAR',x,y-.175,z+r+.069,.303,.101,roble)
}

function cartelBillar(f,x,y,d){
  const azul=0x334f75
  for(const [i,l] of [...'BILLAR PINTO'].entries()){
    const t=(i-5.5)/5.5
    f.label(l,x+t*.689,y+.322-.242*t*t,d,.12,.133,vino,0,-.664*t)
  }
  f.ring(x,y+.112,d,.018,.018,.084,0x242232,17)
  f.ring(x+.063,y+.143,d+.005,.009,.009,.021,cal)
  for(const [i,t] of ['OFRECE MESAS DE BILLAR','BILLAR EN DIFERENTES MODELOS',
      'FUTBOLINES   TEJOS','Y TODO ACCESORIO EN GRAL'].entries())
    f.label(t,x,y-.064-i*.091,d,i===2?.892:1.381,.073,azul)
}

function letreroBar(f,x,y,d){
  const amarillo=0xe2b044, azul=0x30588b
  for(let k=0;k<12;k++){
    const a=k*Math.PI/6
    f.line(x+.228*Math.cos(a),y+.139+.346*Math.sin(a),x+.35*Math.cos(a),y+.139+.583*Math.sin(a),d,.028,amarillo)
  }
  f.ring(x,y+.129,d,.113,.197,.083,amarillo,15)
  for(const s of lados){
    f.ring(x+s*.061,y+.181,d+.009,.016,.042,.027,azul,9)
    f.line(x+s*.052,y-.09,x+.133*s,y-.319,d,.071,azul)
  }
  f.label('BAR',x,y-.626,d+.029,.739,.228,azul)
}

function avisosDeSoria(g,detalle,xs){
  const {panel}=g
  if(!detalle){
    for(const [a,b,c] of [[.136,.226,0xd29c86],[.356,.495,0xe7e1d4]]){
      panel(g.W*(a+b)/2,2.46,.066,(b-a)*g.W,2.654,c)
    }
  }else{
    colgante(g,(xs[1]+xs[2])*.5,3.799,.871,1.591,0x974960,letreroBar,.379)
    colgante(g,xs[3]+1.135,4.084,1.657,1.015,0xe3d9c0,cartelBillar,.302)
    panel(xs[1]-1.028,2.359,.107,.274,.184,0xe9b042)
    panel(xs[3]-.987,1.143,.118,.342,.413,0xc9b698,'afiches')
    for(const j of [1,4,6])garabato(g,xs[j]-.809,xs[j]+.27,.653,0x62615d,.113)
  }
}

// La ficha de la vivienda de Exequiel Puña de la UMSA distingue siete
// ejes sobre Soria, seis en Caro y un vano independiente en la ochava.
// Sólo el de la esquina y dos del frente principal llevan balcón.
function casaPuna(g,detalle){
  const {W,p,panel}=g,caro=p.calle==='CARO',chaflan=p.ochava
  const ejes=chaflan?[.5]:caro?[.083,.253,.421,.587,.754,.916]:
    [.098,.242,.374,.504,.643,.778,.921]
  const xs=ejes.map(f=>f*W)
  pañoPuna(g,detalle,caro,chaflan,xs.length)
  if(chaflan){
    plantaAltaPuna(g,detalle,W/2,true,false,false,false)
    entradaBatukas(g,detalle)
    return
  }
  if(!caro)avisosDeSoria(g,detalle,xs)
  else if(!detalle){
    panel(W*.251,2.502,.074,W*.502,4.789,rojo)
    for(const y of [3.328,3.609])g.box(W*.251,y,.163,W*.502,.072,.113,cal)
  }else{
    panel(.841*W,2.96,.103,1.044,.664,0x306647)
    for(const [j,t] of ['E.M.A.O.','VECINO','CUIDA TU CALLE'].entries())
      g.label(t,.841*W,3.148-.199*j,.121,.953,j===0?.143:.093,cal)
    g.box(.012*W,3.967,.183,.086,8.419,.109,hierro)
  }
  const tipos=caro?['tijera','ventana','tijera','tablas','ventana','puerta']:
    ['ventana','tijera','ventana','ingreso','ventana','puerta','ventana']
  for(const [j,x] of xs.entries()){
    const volado=!caro&&(j===0||j===3)
    const roja=caro&&j<3
    plantaAltaPuna(g,detalle,x,volado,caro?j===4:j===2,roja,!caro&&j===6)
    vanoPuna(g,detalle,x,tipos[j],volado||j===xs.length-1,roja)
  }
}
export const casaPunaSoria={casaPuna}
