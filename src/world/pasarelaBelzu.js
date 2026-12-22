import {
 alturaBelzu as H, centroBelzu, escalerasBelzu, bordesBelzu, bancoBelzu, lucesBelzu, salida, largo, giro, ancho, fondo
} from './pisoPasarela'

const {sin,cos,PI,hypot}=Math
const [X,Z]=centroBelzu
const rojo=0xc12d32,grana=0xae3132,arena=0xd6c4a2,marfil=0xe0d3b5,cal=0xf6eddf
const gris=0xaaa393,cemento=0xbdaa8b,tierra=0xb79c7d,grisOscuro=0x7c7669
const lados=[-1,1],w=ancho/2
const sitio=([x,z],h)=>[x-X,h,z-Z]
const tramo=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)

// Las barras abombadas de la pasarela se apoyan en un zócalo curvo.
// Cada módulo tiene una segunda curva que baja desde el pasamanos.
function barandilla(g,a,b){
  const {viga,paño}=g
  const u=b[0]-a[0],v=b[1]-a[1],L=hypot(u,v)
  const p=(t,h,d=0)=>[a[0]-X+u*t+d*v/L,H+h,a[1]-Z+v*t-d*u/L]
  const n=Math.ceil(L/.174)
  for(const y of [.126,.807,1.115])viga(p(0,y),p(1,y),y<1?.035:.061,rojo)
  viga(p(0,.008),p(0,1.112),.068,grana)
  for(let j=0;j<n;j++){
    const t=(j+.5)/n
    const altura=.806-.19*Math.sin(t*PI)
    viga(p(t,.09),p(t,.441,.132),.024,rojo)
    viga(p(t,.441,.132),p(t,altura),.024,rojo)
    const h=k=>.806-.19*sin(k*PI/n)
    viga(p(j/n,h(j)),p((j+1)/n,h(j+1)),.029,rojo)
  }
  for(const y of [-.564,-.262])viga(p(0,y,-.113),p(1,y,-.113),.244,y<-.3?arena:cemento)
  paño(p(0,-.52),p(1,-.52),p(1,-.052),p(0,-.052),marfil)
  // Pintura desgastada en los cantos de la viga.
  for(let j=0;j<5;j++){
    const t=.166+j*.142
    viga(p(t,-.357,.015),p(t+.061,-.253,.015),.023,j%3?0x996654:0x9e4039)
  }
}

function plataforma(g){
  const {viga,paño,caja,tubo,globo}=g
  const centro=[-494.694,129.376],alto=sitio(centro,H),bajo=sitio(centro,H-.245)
  // La forma cóncava exige triangular la tapa, no rellenar su caja.
  for(const [k,borde] of bordesBelzu.entries()){
    const sig=bordesBelzu[(k+1)%4][0]
    for(let i=0;i<borde.length;i++){
      const a=borde[i],b=borde[i+1]||sig
      paño(alto,sitio(b,H),sitio(a,H),alto,i%4?0xb9ac9b:0xb6a897)
      paño(bajo,sitio(a,H-.245),sitio(b,H-.245),bajo,arena)
      paño(sitio(a,H),sitio(a,H-.245),sitio(b,H-.245),sitio(b,H),gris)
      if(i===borde.length-1)continue
      barandilla(g,a,b)
      if(i%2===0)viga(sitio(a,H-.386),sitio(centro,H-.386),.282,cemento)
      if(i%2===1)viga(sitio(a,H+.002),sitio(centro,H+.002),.012,0x998f7c)
      for(const f of [.456,.812])viga(sitio(tramo(a,centro,f),H-.402),sitio(tramo(b,centro,f),H-.402),.275,cemento)
    }
  }
  for(const [i,[x,z]] of bancoBelzu.entries()){
    const a=x-X,d=z-Z,s=i?1:-1
    for(const k of lados)caja(a+k*.761,H+.183,d,.201,.386,.517,gris)
    caja(a,H+.441,d,1.984,.117,.581,0xb5a791)
    caja(a,H+.704,d+s*.238,1.986,.418,.104,arena)
  }
  for(const [x,z] of lucesBelzu){
    const s=x-X,d=z-Z
    tubo(s,H+1.647,d,.056,3.352,0x9d9a84)
    for(const k of lados){
      viga([s,H+2.787,d],[s+k*.705,H+3.317,d],.079,0xb8b09a)
      caja(s+k*.687,H+3.291,d,.432,.128,.236,cal)
    }
    globo(s,H+3.344,d,.089,arena)
  }
  // Cajas horizontales de semáforos bajo los dos frentes de la 6.
  for(const [i,n] of [[0,1],[1,-1],[2,1],[3,-1]]){
    const borde=bordesBelzu[i],k=Math.floor(borde.length/2)
    const a=borde[k-1],b=borde[k+1]
    const angulo=Math.atan2(b[1]-a[1],b[0]-a[0])
    const p=(s,h,d)=>[borde[k][0]-X+s*cos(angulo)+d*sin(angulo),h,borde[k][1]-Z+s*sin(angulo)-d*cos(angulo)]
    for(const lado of lados){
      const x=lado*.818
      caja(...p(x,H-.511,.144),1.117,.365,.313,0x37423b,-angulo)
      for(let j=-1;j<=1;j++){
        const t=x+j*.349
        globo(...p(t,H-.519,.301),.13,j===n?n>0?0x54dcac:0xf34a39:0x232b2a)
        caja(...p(t,H-.367,.358),.302,.046,.312,0x3e5144,-angulo)
      }
    }
    // Señal en rombo de cruce escolar junto a la luz.
    const t=-1.96
    const rombo=(r,d,col)=>paño(p(t,H-.433-r,d),p(t-r,H-.433,d),p(t,H-.433+r,d),p(t+r,H-.433,d),col)
    rombo(.418,.261,0x4a4239)
    rombo(.383,.273,0xf1b438)
    for(const k of lados){
      const x=t+.083*k,h=H-.397+.039*k
      globo(...p(x,h+.084,.294),.039,0x393633)
      viga(p(x-.033,h+.022,.297),p(x+.018,h-.094,.297),.041,0x393633)
      for(const s of lados)viga(p(x+.018,h-.075,.297),p(x+.057*s,h-.166,.297),.024,0x393633)
    }
  }
}

function escalera(g,e) {
  const {caja,viga,paño}=g
  const {angulo,pie,signo}=e
  const p=(u,y,v)=>sitio(e.punto(u,v),y)
  const bloque=(u,y,v,l,h,b,c)=>caja(...p(u,y,v),l,h,b,c,-angulo)
  const palo=(u,y,v,Y)=>viga(p(u,y,v),p(u,Y,v),.047,rojo)
  const barrote=(a,b,h,alto,v)=>viga(p(a,h,v),p(b,alto,v),.052,rojo)
  bloque(0,H*.488,.428,.555,H*.978,1.707,arena)
  for(const s of lados){
    const v=.453+.733*s
    // Cartelas de hormigón y dos refuerzos oblicuos bajo el tablero.
    const cara=(q,t)=>paño(p(-.19,2.917,q),p(-2.506,H-.457,q+t),p(-1.94,H-.348,q+t),p(-.19,3.878,q),cemento)
    cara(v,.167*signo)
    cara(v-.144,.167*signo)
    paño(p(-.19,2.917,v),p(-2.506,H-.457,v+.167*signo),p(-2.506,H-.457,v-.144+.167*signo),p(-.19,2.917,v-.144),arena)
  }
  for(const [u,y] of [[salida-fondo/2,pie[1]],[giro+fondo/2,pie[2]]]){
    bloque(u,y-.099,w,fondo+.011,.198,2*ancho,cemento)
    for(const k of [-w,3*w]){
      bloque(u,y-.078,k,fondo,.156,.071,grana)
      palo(u-fondo*.49,y,k,y+1.037)
      palo(u+fondo*.49,y,k,y+1.037)
      for(const h of [.592,1.037])barrote(u-fondo*.5,u+fondo*.5,y+h,y+h,k)
    }
    if(y===pie[2]){
      const a=giro+fondo-.027
      for(let i=0;i<=15;i++)palo(a,y,-w+2*ancho*i/15,y+.712)
      for(const h of [.122,.723,1.052])viga(p(a,y+h,-w),p(a,y+h,3*w),.048,rojo)
      palo(a,y,w,y+1.053)
    }
  }
  // Dos tramos superpuestos con el tercero de retorno a su costado.
  for(let j=0;j<3;j++){
    const h=pie[j],alto=pie[j+1],centro=j===1?ancho:0
    const altura=alto-h,n=10
    const u=t=>j===1?salida+largo*t:giro-largo*t
    for(let i=0;i<n;i++) {
      const a=u((i+.5)/n),y=h+altura*(i+1)/n
      bloque(a,y-.171,centro,largo/n+.01,.342,ancho,marfil)
      bloque(a,y-.027,centro,largo/n+.014,.058,ancho+.01,gris)
      for(const s of lados)bloque(a,y-.14,centro+w*s,largo/n+.008,.268,.046,grana)
    }
    paño(p(u(0),h-.138,centro-w),p(u(1),alto-.138,centro-w),p(u(1),alto-.138,centro+w),p(u(0),h-.138,centro+w),arena)
    for(const s of lados){
      const v=centro+(w-.024)*s
      for(const f of [.004,.333,.667,.996])palo(u(f),h+f*altura,v,h+f*altura+1.112)
      for(const hh of [.671,1.113])barrote(u(0),u(1),h+hh,alto+hh,v)
    }
  }
  // Restos de carteles pegados a los pilares, sin una imagen externa.
  for(let i=0;i<9;i++){
    const y=1.228+(i%3)*.442+.116*sin(i*7)
    const a=.037+Math.floor(i/3)*.452
    bloque(.28,y,a,.021,.41,.328,i%2?0xe6ded9:0xaab4bd)
    for(let j=1;j<=3;j++)bloque(.298,y-.154+j*.081,a,.016,.052,.253,j===1?0xa53635:0x576d88)
    bloque(.046,y,-.435,.32,.344,.029,i%2?0xc2a998:0x937169)
  }
}

export function pasarelaBelzu(conjunto){
  conjunto(X,Z,0,disco=>{
    for(const e of escalerasBelzu){
      const marca=(u,v,r)=>{
        const [x,z]=e.punto(u,v)
        disco(x-X,z-Z,r)
      }
      // Pilares y sólo aquellos tramos que no dejan gálibo peatonal.
      for(let v=-.317;v<1.501;v+=.293)marca(0,v,.43)
      for(let u=.464;u<giro-.327;u+=.283){
        for(let v=-.495;v<.621;v+=.25)marca(u,v,.339)
        if(u<2.143)for(let v=.756;v<1.827;v+=.233)marca(u,v,.35)
      }
    }
    return g=>{
      plataforma(g)
      for(const e of escalerasBelzu)escalera(g,e)
    }
  // Su piso transitable (pisoPasarela.js) está escrito en estas mismas coordenadas.
  },{entero:true})
}
