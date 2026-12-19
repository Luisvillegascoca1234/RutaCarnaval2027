import { ventana } from './carpinteria'
import { cal, lados, caseta, garabato, zocalo, vano } from './potosiNorteCasas'

const almagre=0x94463a,acero=0x7b7770
const grafito=0x272e3c

// La cubierta se apoya en dos filas de cabriadas, con una luz libre de
// casi 24 m. La pendiente se mide en el plano transversal, hacia el patio.
function cubierta(g,detalle){
  const {W,plano,box,quad}=g
  const fondo=24.59
  const x0=.79,x1=W-.19
  const d0=-.926,d1=-fondo+.693
  const h=d=>10.941-3.305*Math.abs(1+d*2/fondo)
  if(!detalle){
    box(W/2,.157,-fondo/2-.416,W-.143,.139,fondo-1.03,0xb1a895)
    for(const d of [0,-fondo]){
      const c=-fondo/2
      quad([.11,h(d),d],[W,h(d),d],[W,h(c),c],[.11,h(c),c],0xb6bdba)
      box(W/2,h(d)-.091,d,W,.212,.157,0xcccdc9)
      }
    for(const t of [d0,d1])box((x0+x1)/2,h(t)-1.102,t,x1-x0,.177,.091,0xa69581)
    box(W/2,10.969,-fondo*.5,W,.085,.205,0xb7c0c1)
  }else{
    for(let i=0;i<=28;i++){
      const d=-fondo*i/28
      box(W/2,h(d)-.086,d,W,.085,.074,0x7e6759)
    }
  }
  for(let j=0;j<=5;j++){
    const x=x0+(x1-x0)*j/5
    const cara=plano(x,0,x,-fondo)
    for(const d of [d0,d1]){
      const t=h(d)-1.284
      if(!detalle){
        for(const s of lados)box(x+s*.213,t/2+.713,d,.101,t+1.429,.093,almagre)
        box(x,h(d)-1.173,d,.534,.193,.174,acero)
      }else{
        for(let k=0;k<7;k++)g.line(x+(-1)**k*.216,.217+k,x-(-1)**k*.216,1.217+k,d,.064,almagre)
        if(j===0||j===5)for(let k=0;k<2;k++){
          const a=j===0?1:-1
          g.line(x,5.676-k*.854,x+a*(2.067-k*.3),7.703,d,.088,almagre)
        }
      }
    }
    for(const s of lados){
      const a=s<0?0:fondo,c=fondo/2
      if(!detalle){
        for(const b of [.161,1.167])cara.line(a,h(-a)-b,c,h(-c)-b,0,.131,b<1?almagre:0xb48670)
      }else{
        for(let i=0;i<14;i++){
          const l=a+(c-a)*i/14,r=a+(c-a)*(i+1)/14
          cara.line(l,h(-l)-(i%2?1.168:.177),r,h(-r)-(i%2?.177:1.168),.045,.064,almagre)
        }
      }
    }
    if(!detalle)for(const t of [0,fondo]){
      const fin=t>0?fondo-2.069:2.069
      cara.line(t,h(-t)-1.172,t,h(-t)-.239,.015,.103,almagre)
      cara.line(t,.79,fin,5.117,-.012,.096,0x9a725d)
    }
  }
}

// Máscaras propias pintadas en sucesivas capas. Los ojos desmesurados,
// la dentadura y los cuernos se leen desde la acera de enfrente.
function careta(g,x,y,r,azul){
  const {ring,line,quad}=g
  const base=azul?0x3b8893:0xb62c32,claro=azul?0x7fbdc0:0xe25c42
  const sombra=azul?0x294451:0x712131
  const dorado=azul?0xdeb06d:0x85c999
  const trazo=(p,q,d,t,c)=>line(x+p[0]*r,y+p[1]*r,x+q[0]*r,y+q[1]*r,d,t*r,c)
  const ojo=(u,v,d,a,b,c)=>ring(x+r*u,y+r*v,d,.001*r,Math.max(.002,b-a+.002)*r,r*a,c,16)
  const pieza=(pts,d,c)=>quad(...pts.map(([u,v])=>[x+u*r,y+v*r,d]),c)
  ojo(0,.017,.046,1.036,1.057,grafito)
  ojo(0,.043,.049,.965,.97,base)
  ojo(0,-.246,.052,.777,.692,grafito)
  for(const s of lados){
    const p=[[.497*s,.579],[1.101*s,.851],[1.02*s,1.219],[.717*s,1.124]]
    for(let i=1;i<p.length;i++){
      trazo(p[i-1],p[i],.054,.387-i*.081,grafito)
      trazo(p[i-1],p[i],.056,.322-i*.081,cal)
    }
    ojo(s*.535,.292,.062,.471,.475,sombra)
    ojo(s*.535,.292,.065,.409,.419,claro)
    ojo(s*.535,.292,.068,.361,.361,cal)
    ojo(s*.492,.331,.07,.191,.191,dorado)
    ojo(s*.482,.356,.073,.113,.113,grafito)
    ojo(s*.452,.432,.077,.043,.043,cal)
    for(let k=0;k<5;k++){
      const a=.25+k*.284
      trazo([s*(.37+.61*Math.cos(a)),.086-.693*Math.sin(a)],[s*(.458+.819*Math.cos(a)),.072-.919*Math.sin(a)],.055,.08,claro)
    }
    for(let k=0;k<4;k++){
      const l=(k+.046)*.147*s,t=l+.131*s
      const h=u=>.533*u*u-.344
      pieza([[l,h(l)],[t,h(t)],[t*.911,h(t)-.139],[l*.91,h(l)-.149]],.067,cal)
    }
    pieza([[s*.537,-.313],[s*.727,-.134],[s*.699,-.58],[s*.62,-.459]],.068,0xe4c07a)
    trazo([s*.014,.777],[s*.395,1.057],.062,.141,dorado)
    trazo([s*.641,-.626],[s*.273,-.895],.072,.081,0xf36847)
  }
  ojo(0,-.053,.078,.301,.281,claro)
  for(const s of lados)ojo(s*.123,-.099,.079,.062,.062,grafito)
  trazo([-.239,-.768],[.239,-.768],.078,.091,claro)
}

// Perfil pintado junto al portón. Se utiliza un motivo andino geométrico
// en el lugar del retrato, manteniendo el contraste de los dos murales.
function perfil(g,x){
  const {ring,line,quad}=g
  const piel=0xdba759,gris=0x5a8791
  const pieza=(p,d,c)=>quad(...p.map(([a,b])=>[x+a,2.13+b,d]),c)
  ring(x,2.127,.038,0,0,1.178,0x345766,14)
  pieza([[-.727,-.44],[-.757,.86],[.567,.697],[.823,-.174]],.047,piel)
  pieza([[-.727,-.44],[-.031,-.895],[.732,-.541],[.823,-.174]],.049,piel)
  pieza([[-.734,.616],[.137,.835],[.719,.573],[-.212,.156]],.052,0x845340)
  pieza([[-.197,.513],[-.635,-.217],[-.28,-.177],[.041,.316]],.058,0x915e40)
  pieza([[-.916,.166],[-.692,1.135],[.587,1.032],[1.052,.068]],.061,grafito)
  pieza([[-.928,.466],[-.76,.712],[.884,.511],[1.031,.251]],.062,gris)
  for(let i=-2;i<=2;i++)for(const s of lados)line(x+i*.317,2.605-.036*i,x+i*.317+s*.155,2.737-.036*i,.068,.049,0xe0b754)
  line(x+.156,2.161,x+.664,2.255,.064,.211,grafito)
  line(x+.161,2.164,x+.662,2.248,.066,.147,cal)
  ring(x+.411,2.205,.069,0,0,.101,0x323d42)
  ring(x+.431,2.218,.071,0,0,.031,cal)
  line(x-.479,1.663,x+.191,1.701,.069,.093,0x642930)
  line(x-.414,1.749,x+.141,1.817,.071,.039,cal)
  for(const s of lados){
    ring(x+s*.884,1.819,.066,.145,.242,.064,piel)
    for(let j=0;j<4;j++)line(x+s*.884,1.496,x+s*(.667+.158*j),1.178,.072,.088,j%2?0xe58a6d:gris)
  }
}
export function grafiti(g,l,r,colores){
  const {line,ring}=g
  const n=Math.max(3,Math.round((r-l)/.91))
  for(let j=0;j<n;j++){
    const a=l+(r-l)*(j+.501)/n,y=1.687+g.r()*.54
    const tono=colores[j%colores.length]
    const q=j%2?-1:1
    const vertices=[
      [-.36+.261*g.r(),.874-.269*g.r()],[-.079,.143+.264*g.r()],
      [-.536,-.571+.441*g.r()],[.38+.19*g.r(),.465-.364*g.r()],
      [.131-.335*g.r(),-.417-.271*g.r()],[.51,-.396-.415*g.r()],
    ]
    for(const [i,[x,t]] of vertices.entries()){
      if(!i)continue
      const [u,v]=vertices[i-1]
      for(const [d,b,c] of [[.04,.392,0x352d43],[.046,.261,tono],[.051,.034,0xc4d8bb]]){
        line(a+u*q,y+v,a+x*q,y+t,d,b,c)
      }
    }
    ring(a,y+.724,.057,.146,.138,.037,tono)
    if(j%3===0)garabato(g,a-.515,a+.623,2.856,tono,.054)
  }
}

function canchaEspana(g,detalle){
  const {W,H,box,panel,band,p}=g
  const esquina=p.ochava,calle=p.calle==='POTOSÍ'
  const n=esquina?1:Math.max(2,Math.round(W/4.133))
  const ocre=0xcc9875
  if(!detalle){
    zocalo(g,.617,0x918575)
    for(let i=0;i<n;i++){
      const b=W/n,x=b*(i+.5)
      const tono=esquina?0x475360:!calle?0xf2eee4:i<=1?0xb8b7ad:i===2?0xb67d5a:0x3d4148
      panel(x,2.142,.021,b,2.861,tono,'cemento')
      if(!esquina)box(x-b/2+.106,2.093,.036,.192,3.079,.115,calle?0x8c7a6b:ocre)
      box(x-b/2,H+1.049,-.071,.075,2.235,.071,acero)
    }
    band(H-.054,.099,.125,ocre)
    box(W/2,H+2.075,-.09,W,.053,.053,acero)
  }else for(let i=0;i<n;i++)g.grille(W*(i+.5)/n,H+1.006,-.081,W/n,2.052,.286,0x6b6c67)
  if(esquina){
    if(detalle)careta(g,W*.493,2.054,1.121,true)
    return
  }
  if(!calle){
    for(const f of [.1,.414,.694])caseta(g,detalle,f*W,.914,1.827,0xc3916d)
    return
  }
  cubierta(g,detalle)
  const centro=W*.437,puerta=4.105
  const x=centro-puerta/2,z=centro+puerta/2
  vano(g,detalle,centro,puerta,H-.298,0x733431,'metal',0xb55249,.146)
  if(detalle){
    for(let a=x+.117;a<z;a+=.152)box(a,1.855,.206,.041,3.44,.081,0x773432)
    for(const y of [.296,1.911,3.538])box(centro,y,.226,puerta,.103,.091,0x71312a)
    box(centro,1.863,.237,.113,3.376,.106,0x632820)
    grafiti(g,.784,x-4.587,[0x59a979,0xc56278,0x569db4,0xd18a44])
    careta(g,x-2.292,2.091,1.213,false)
    perfil(g,z+2.07)
    grafiti(g,z+4.57,W-1.166,[0x4f96a6,0x95c6ab,0xe1857d,0x6a81a0,0x499782])
    garabato(g,z+1.05,W-1.035,.238,0xa5a192,.039)
    garabato(g,x+.313,z-.762,1.311,0xe1dbcc,.294)
  }
}

// El paño de la esquina es un cerramiento. La casa queda detrás y las
// ventanas de la planta alta se ven desde ambos brazos del cruce.
function casaParqueUnion(g,detalle){
  const {W,H,p,band,panel,box,plano}=g
  const h=p.muroHasta,calle=p.calle==='POTOSÍ'
  if(!detalle){
    zocalo(g,.567,0xb8ae91)
    band(h-.044,.132,.164,0xa09281)
  }
  if(p.ochava){
    if(!detalle)panel(W/2,1.874,.02,W,2.419,0x3e4551,'cemento')
    else{
      const x=.456*W
      g.ring(x,1.911,.027,.081,.079,.689,0xdda85c,21)
      g.ring(x,1.911,.03,.002,.002,.507,0x86493d,17)
      for(let k=0;k<14;k++){
        const a=2*k*Math.PI/14
        g.line(x+Math.cos(a)*.819,1.917+Math.sin(a)*.819,x+Math.cos(a+.09)*1.075,1.917+Math.sin(a+.09)*1.075,.053,.118,k%2?0xeba468:0xefe6cd)
      }
      for(const s of lados)g.ring(x+.247*s,1.994,.045,.087,.065,.038,cal)
      g.line(x-.193,1.687,x+.193,1.656,.049,.052,cal)
    }
    return
  }
  if(calle){
    if(detalle)garabato(g,.439,W-.616,1.132,0x4b4347,.028)
    return
  }
  const nogal=0x644339
  const ancho=W*.539,x=W-.091,izq=x-ancho
  if(!detalle){
    box((x+izq)/2,H/2,-4.181,ancho,H,5.09,cal)
    box((x+izq)/2,H,-4.172,ancho+.57,.163,5.68,0x915449)
    box((x+izq)/2,H-.149,-4.172,ancho+.598,.208,5.658,cal)
    box(x-.333,5.427,-1.512,.083,4.213,.098,nogal)
    box(izq+.69,5.929,-1.541,.854,2.177,.106,nogal)
    box(izq+.547,4.771,-1.112,1.339,.163,1.137,0xaa947e)
    for(let j=0;j<8;j++)box(izq+1.246+j*.26,4.68-j*.177,-1.118,.276,.193,1.013,0xd9cbb9)
    for(let i=0;i<3;i++){
      const a=W*(.119+i*.206)
      panel(a,2.101,.043,W*.127,1.273,0xba9d7d,'cortina')
      box(a,1.423,.072,W*.143,.089,.16,0xd7d0bd)
    }
    for(const a of [.02,.221,.422,.621,.823])box(a*W,1.883,.061,.282,2.558,.122,0xdbd4cb)
    panel(.915*W,1.92,.033,W*.157,2.389,0x37434a)
  }else{
    for(let i=0;i<3;i++)g.grille(W*(.119+i*.206),2.122,.109,W*.127,1.294,.279,nogal)
    for(let k=0;k<5;k++)g.line(.872*W+k*.209,.873,.935*W-k*.053,2.741,.055,.178,k%2?0xe1dedb:0x8d9497)
  }
  for(const f of [.365,.742])ventana(g,detalle,izq+ancho*f,5.737,ancho*(f===.365?.134:.304),1.313,nogal,'cortina',-1.587,3)
  const lateral=plano(x,-1.646,x,-6.726)
  for(const f of [.347,.76])ventana(lateral,detalle,5.08*f,5.718,1.457,1.336,nogal,'visillo',.04,3)
}

export const escuelaEspana={canchaEspana,casaParqueUnion}
