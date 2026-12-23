import { random } from './path'
import { ejePanamericano, giroPadilla as giro, puntoPadilla } from './pisoPadilla'
export { puntoPadilla }

// El paseo junto a Entel y los dos extremos de la diagonal
// se apoyan en las vías peatonales 790186494 y 790186498–500 de OSM.
// Los macizos dejan paso entre las cuatro entradas y la glorieta.
const {cos,sin,PI}=Math
const cal=0xeee9d8, verde=0x28554e, hierro=0x2e3a35, dorado=0xb99755, piso=0xbcb0a1
const lados=[-1,1]
const centro=[29.62,26.64]
const macizos=[
  [[6.24,3.26],[22.88,3.26],[24.2,8.09],[26.49,10.43],[26.49,18.59],[24.44,19.67]],
  [[3.28,5.58],[22.062,21.94],[21.33,24.01],[3.28,24.01]],
  [[3.28,29.12],[21.15,29.12],[22.53,31.62],[3.28,51.32]],
  [[6.16,53.5],[24.78,33.882],[27.19,34.89],[27.19,53.5]],
  [[32.09,53.5],[32.09,34.91],[34.56,33.78],[52.84,53.5]],
  [[36.66,31.43],[37.82,29.12],[55.94,29.12],[55.24,50.84]],
  [[37.94,24.06],[37.01,22.12],[56.92,6.071],[56.18,24.06]],
  [[32.58,18.81],[32.58,10.32],[35.784,7.63],[36.294,3.26],[53.39,3.26],[34.708,19.67]]
]
const luces=[[4.39,3.479],[29.61,12.13],[55.37,3.21],[2.8,26.601],[56.599,26.601],[4.118,53.23],[29.589,53.14],[55.138,53.28],
  [20.19,16.239],[39.13,16.351],[19.12,37.136],[39.603,37.184],[43.454,58.8],[26,58.8],[12.8,58.8],[44.15,78.641],
  [-22,57.75],[-13,57.75],[-4,57.75],[ejePanamericano,67],[ejePanamericano,75.5],[ejePanamericano,84]]
// Las jardineras y las farolas comparten eje en cada pasaje.
const jardineras=[[-17.5,57.75],[-8.5,57.75],[ejePanamericano,71.25],[ejePanamericano,79.75],[9.4,60.1]]
const bancos=[
  [8.677,24.889,-1],[15.012,24.889,-1],[43.67,24.889,-1],[50.273,24.889,-1],
  [8.199,28.383,1],[14.473,28.383,1],[44.027,28.383,1],[50.024,28.383,1],
  [11.772,54.48,-1],[23.684,54.48,-1],[36.073,54.48,-1],[47.107,54.48,-1],
  [17.62,2.458,1],[42.621,2.458,1],[47.484,79.906,-1],[51.059,79.906,-1],
]
const arboles=[
  [12.4,5.4,11.37,'thin'],[20,6.5,13.27,'bare'],[23.6,14,11.87,'pine'],
  [6.8,12.8,15.4,'thin'],[7.2,20.7,10.26,'pruned'],[16.3,21.6,12.87,'thin'],
  [6.29,31.96,13.6,'pine'],[6.18,43.2,16.56,'thin'],[14.56,33.8,9.78,'bare'],
  [12.47,50.31,12.87,'thin'],[21.4,50.56,14.1,'pine'],[24.1,38.63,10.94,'pruned'],
  [35.344,39.334,10.652,'thin'],[36.303,50.119,16.356,'pine'],[45.09,50.582,17.118,'frondoso'],
  [52,44.552,16.821,'thin'],[52.401,32.732,17.328,'bare'],[42.848,32.49,9.1,'pruned'],
  [53.472,21.186,16.62,'thin'],[53.78,12.492,14.691,'frondoso'],[44.394,20.95,8.53,'thin'],
  [47.77,5.69,16.6,'thin'],[38.376,5.374,14.921,'bare'],[35.585,15.429,11.197,'pine'],
]
function fila(a,b,paso,visitar){
  const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/paso)
  for(let j=0;j<n;j++)visitar(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,j)
}
function balaustrada({viga,caja},a,b,y=.315){
  for(const h of [y,y+.387])viga([a[0],h,a[1]],[b[0],h,b[1]],.037,verde)
  fila(a,b,.266,(x,z,i)=>{
    const d=i%6===0?.058:.022
    caja(x,y+.191,z,d,i%6===0?.615:.421,d,verde)
  })
}
function parterre(g,ring,r){
  const {viga,verde}=g
  verde.parche(ring.map(([x,z])=>[x,.24,z]),{desgaste:.16+.26*r(),seco:.28+.42*r(),maleza:.03,troncos:arboles.map(([x,z])=>[x,z,1.15])})
  const [cx,cz]=[0,1].map(k=>ring.reduce((s,t)=>s+t[k],0)/ring.length)
  for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length]
    const u=[a[0],.227,a[1]],v=[b[0],.227,b[1]]
    viga(u,v,.216,0xcebea4)
    balaustrada(g,a,b)
    // Dos lados llevan seto bajo de tijera, partido y con alguna mata
    // suelta; los otros dos, macizos de flor.
    const plantar=i%2===0,L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L
    fila(a,b,plantar?1.62:1.36,(x,z,j)=>{
      const px=x+(cx-x)*.145+ux*.5,pz=z+(cz-z)*.145+uz*.5
      if(!plantar)verde.flores(px,.23,pz,.3+.12*r(),.36+.12*r(),[0xd9b23f,0xc4494a,0xdba0a4,0xe2dccb][(i*3+Math.floor(j/3))%4])
      else if(j%5===3)verde.vaso(px,.21,pz,.8+.35*r())
      else {
        const l=.62+.2*r()
        verde.seto([px-ux*l,.21,pz-uz*l],[px+ux*l,.21,pz+uz*l],.5+.12*r(),.48+.18*r(),{especie:'ligustro'})
      }
    })
  }
}
function farola({tubo,globo,viga},x,z){
  tubo(x,.394,z,.179,.542,verde)
  tubo(x,1.881,z,.075,2.816,verde)
  for(const y of [.316,.63,.879,2.337,3.138])tubo(x,y,z,.118,.092,verde)
  for(const s of [-1,0,1]){
    const h=s?2.951:3.632, a=x+s*.427
    if(s)viga([x,2.344,z],[a,h-.327,z],.047,verde)
    tubo(a,h-.311,z,.104,.155,verde)
    globo(a,h,z,s?.239:.281,0xfff5dc)
  }
}
// El templete de piedra labrada tiene una plataforma octogonal,
// techo de cinc y ocho columnas con cartelas bajo el alero.
function templete({tubo,caja,viga,paño,globo}) {
  const [x,z]=centro
  const n=8,q=(i,r,y)=>[x+r*cos((i+.5)*PI/4),y,z+r*sin((i+.5)*PI/4)]
  for(let i=0;i<n;i++){
    for(const [r,y,h,c] of [[4.301,.138,.267,0xab9d84],[4.009,.289,.958,0xcab996],[4.133,.916,1.093,cal]]){
      paño(q(i,r,y),q(i+1,r,y),q(i+1,r,h),q(i,r,h),c)
      paño(q(i,r,h),q(i+1,r,h),[x,h,z],[x,h,z],c)
    }
    const [a,,b]=q(i,3.763,0)
    tubo(a,3.154,b,.112,4.167,verde)
    for(const y of [1.19,1.424,4.796,5.001])tubo(a,y,b,.179,.094,dorado)
    for(const k of lados){
      const e=q(i+k,3.763,5.136)
      viga([a,4.34,b],[a+(e[0]-a)*.251,5.132,b+(e[2]-b)*.251],.091,verde)
    }
    if(i===1 || i===5){
      for(let j=0;j<6;j++)caja(x,.211+.159*j,z+(i===1?1:-1)*(5.61-.335*j),2.718,.176,.374,0xd2c7ae)
    } else {
      for(const y of [1.253,1.979,2.104])viga(q(i,3.772,y),q(i+1,3.772,y),.056,verde)
      for(let j=1;j<15;j++){
        const l=q(i+1,3.763,0)
        tubo(a+(l[0]-a)*j/15,1.612,b+(l[2]-b)*j/15,.024,.737,verde)
      }
    }
    paño(q(i,4.652,5.108),q(i+1,4.652,5.108),[x,5.347,z],[x,5.347,z],0xb27c53)
    viga(q(i,4.676,5.108),q(i+1,4.676,5.108),.241,verde)
    for(const [r,y,R,h,c] of [[4.766,5.228,3.085,5.656,0x7a827c],[3.085,5.656,.577,6.819,0x898f82],[.577,6.819,0,7.312,0x465853]]){
      paño(q(i,r,y),q(i+1,r,y),q(i+1,R,h),q(i,R,h),c)
      for(let j=0;j<7;j++){
        const p=(b,h)=>q(i,b,h).map((v,k)=>v+(q(i+1,b,h)[k]-v)*j/7)
        viga(p(r,y),p(R,h),.035,j?0x9fa299:cal)
      }
    }
  }
  tubo(x,7.619,z,.052,.87,verde)
  globo(x,8.061,z,.173,dorado)
}

// Perfil de los vasos de hormigón con un vertedero y cuatro chorros.
function vaso(g,x,z,r,h,alto){
  const {viga,paño,globo}=g
  const p=(i,r,y)=>[x+r*cos(i*PI/18),y,z+r*sin(i*PI/18)]
  for(let i=0;i<36;i++){
    const q=p(i,r,h),b=p(i+1,r,h)
    paño(p(i,r,.141),q,b,p(i+1,r,.141),cal)
    viga(q,b,.148,0x857260)
    paño(p(i,r,h-.074),p(i+1,r,h-.074),[x,h-.074,z],[x,h-.074,z],0x77a6a7)
  }
  for(let i=0;i<36;i+=9){
    const trayectoria=t=>p(i,r-.436-t*.83,h+alto*t*(2-t*1.09))
    const [a,,d]=trayectoria(0)
    globo(a,h,d,.139,0xcbcbc7,.167)
    for(let j=0;j<17;j++){
      const t=j/10
      if(j<9)viga(trayectoria(t),trayectoria(t+.1),.027,0xc0dddd)
      globo(...trayectoria(t+.034),.039,0xdce9df,.068)
    }
  }
}
function cisne(g,x,z){
  const {tubo,globo,viga}=g
  vaso(g,x,z,4.082,.693,1.886)
  for(let j=0;j<11;j++){
    const t=j*2.4,rad=1.431-j*.093
    globo(x+rad*cos(t),.712+j*.119,z+rad*sin(t),.648,j%2?0x928475:0x7f6e5d,.437)
  }
  const c=0x736954
  tubo(x,2.111,z,.424,.469,c)
  globo(x,2.442,z,.486,c,.372)
  for(const k of lados)globo(x+.355*k,2.742,z+.158,.223,c,.473)
  const cuello=[[2.537,-.237],[2.913,-.656],[3.292,-.512],[3.663,-.419],[3.825,-.584],[3.773,-.813]]
  const tramo=j=>[x,cuello[j][0],z+cuello[j][1]]
  for(let j=1;j<cuello.length;j++)viga(tramo(j-1),tramo(j),.213-j*.022,c)
  globo(x,3.839,z-.704,.158,c,.138)
  viga([x,3.796,z-.788],[x,3.682,z-1.075],.066,c)
}
function monumento(g,x,z){
  const {caja,globo,viga,tubo,paño,verde}=g
  const piedra=0x918779,gris=0xb4a99b,bronce=0x715c3a,luz=0x9d8353,sombra=0x51442e
  // Delante de la jardinera rectangular la bordura deja pasar a pie
  // entre las cabinas de Entel y los asientos de la calle Bolívar.
  caja(x,.231,z,9.081,.243,8.537,0xb6a48d)
  verde.lecho([[x-4.3,.36,z-4.05],[x+4.3,.36,z-4.05]],[[x-4.3,.36,z+4.05],[x+4.3,.36,z+4.05]],{desgaste:.2,seco:.3})
  for(const k of lados){
    balaustrada(g,[x+4.39*k,z-4.156],[x+4.39*k,z+4.156],.412)
    balaustrada(g,[x-4.39,z+4.156*k],[x+4.39,z+4.156*k],.412)
    for(const s of lados) {
      const a=x+2.581*k,b=z+2.543*s
      tubo(a,.873,b,.655,1.122,cal)
      tubo(a,1.384,b,.727,.111,0x786b5b)
    }
  }
  vaso(g,x,z,3.625,1.187,2.283)
  for(const [y,w,h,c] of [[1.338,2.621,.543,piedra],[1.679,2.197,.193,gris],[1.92,1.832,.323,piedra],[3.599,1.578,3.21,gris],[5,1.722,.154,piedra],[5.268,1.873,.322,gris],[5.498,2.098,.172,piedra],[5.628,1.534,.109,gris]])caja(x,y,z,w,h,w,c)
  for(let j=0;j<5;j++)caja(x,2.376+j*.572,z,1.586,.023,1.586,piedra)
  // Escudo y placa del pedestal orientados hacia Soria Galvarro.
  caja(x+.817,3.877,z,.069,.578,.65,sombra)
  for(const k of lados){
    viga([x+.858,3.684,z+k*.311],[x+.858,3.411,z],.069,bronce)
    for(let j=0;j<9;j++)globo(x+.879,3.384+.094*j,z+k*(.447-.015*(j-5)**2),.066,dorado,.084)
  }
  caja(x+.874,3.793,z,.134,.387,.403,luz)
  for(let j=-3;j<=3;j++)caja(x+.843,4.471-.018*j*j,z+.113*j,.094,.126,.078,bronce)
  caja(x,3.756,z+.806,.726,.929,.061,bronce)
  for(let j=0;j<9;j++)caja(x,4.098-j*.079,z+.844,j%5?.569:.366,.018,.022,luz)
  // Estatua de metal, botas altas, jubón, gorguera y pendón.
  const p=(a,y,b=0)=>[x+b,5.686+y,z-a]
  for(const k of lados){
    const pie=p(k*.229,.093,.223*k),rodilla=p(.187*k,.759,k*.186+.103),cadera=p(k*.15,1.339)
    caja(pie[0]+.072,pie[1],pie[2],.39,.151,.177,sombra)
    viga(pie,rodilla,.182,bronce)
    viga(rodilla,cadera,.239,bronce)
    globo(...rodilla,.139,luz,.167)
    globo(...p(.184*k,1.211,.058+k*.097),.209,bronce,.311)
  }
  globo(...p(0,1.666),.349,bronce,.516)
  tubo(x,7.104,z,.341,.12,sombra)
  for(let j=0;j<6;j++)globo(...p(0,1.504+.079*j,.345),.032,luz)
  for(const k of lados){
    const hombro=p(k*.331,1.909),codo=p(k*.537,k>0?1.608:1.757,.119),mano=p(k*(k>0?.561:.69),k>0?1.236:2.139,.266)
    globo(...hombro,.192,bronce,.169)
    viga(hombro,codo,.203,bronce)
    viga(codo,mano,.131,bronce)
    globo(...mano,.098,luz,.134)
    globo(...codo,.129,bronce,.136)
    viga(p(k*.283,1.912,.179),p(0,1.55,.294),.048,luz)
  }
  tubo(x,7.753,z,.221,.118,luz)
  globo(...p(0,2.298,.039),.205,bronce,.267)
  globo(...p(0,2.289,.245),.049,luz,.059)
  globo(...p(0,2.123,.163),.115,sombra,.137)
  globo(...p(0,2.439),.212,sombra,.182)
  viga(p(-.339,.008,.311),p(-.917,3.123,.241),.043,dorado)
  globo(...p(-.919,3.112,.237),.062,dorado,.091)
  paño(p(-.901,3.014,.241),p(-1.512,2.941,.113),p(-1.415,2.181,.163),p(-.779,2.344,.244),sombra)
  viga(p(.395,1.664,.125),p(.598,.131,.058),.043,luz)
}

export function reloj({tubo,paño,viga,caja},x,z){
  const cara=0xebe7d5,marco=0x83ac45, tinta=0x34343b, y=5.843
  tubo(x,1.431,z,.078,2.673,0x76a33e)
  tubo(x,.572,z,.131,.916,verde)
  caja(x,4.409,z,.331,2.89,1.292,marco)
  for(const h of [y,2.969]){
    const p=(i,d,r=.647)=>[x+d,h+r*cos(i*PI/16),z+r*sin(i*PI/16)]
    for(let j=0;j<32;j++){
      paño(p(j,-.167),p(j,.167),p(j+1,.167),p(j+1,-.167),marco)
      for(const k of lados){
        for(const [r,b,c] of [[.65,.169,marco],[.558,.182,h===y?cara:marco]]){
          paño(p(j,b*k,r),p(j+1,b*k,r),p(0,b*k,0),p(0,b*k,0),c)
        }
      }
    }
  }
  for(const k of lados){
    const d=x+.19*k
    caja(d,4.338,z,.036,1.851,1.192,0x3b3e77)
    caja(d+.029*k,4.433,z,.033,.644,1.178,0xb4424d)
    for(let j=0;j<4;j++)caja(d+.053*k,3.633+.134*j,z,.024,.038,j===3?.9:.64,cara)
    for(let j=0;j<12;j++){
      const a=j*PI/6
      viga([d,y+.429*cos(a),z+.429*sin(a)],[d,y+.517*cos(a),z+.517*sin(a)],j%3?.032:.058,tinta)
    }
    for(const [dy,dz] of [[.223,.21],[-.421,.116]])viga([d+.021*k,y,z],[d+.021*k,y+dy,z+k*dz],.052,tinta)
    for(const [a,b] of [[-.417,-.282],[-.282,-.164],[.004,.137],[.137,.241],[.257,.346],[.346,.456]]){
      const sube=[-.282,.137,.257].includes(a)
      viga([d,sube?2.889:3.096,z-k*a],[d,sube?3.096:2.889,z-k*b],.039,cara)
    }
    caja(d,2.987,z+.091*k,.034,.177,.039,cara)
  }
}
export function puesto({caja,viga,paño},x,z){
  const tapa=0x326a5a
  caja(x,.653,z,1.545,1.067,2.446,tapa)
  caja(x,1.689,z,1.378,1.096,2.212,0x463b30)
  const r=random(10727)
  const papeles=[0xa44139,0xe6bd63,0x7c9cb5,0xcfc5a3,0xebe6dc,0x718263]
  for(const k of lados){
    const d=x+.794*k
    for(let j=0;j<6;j++){
      const w=z-1.02+.401*j
      for(let i=0;i<3;i++){
        caja(d,1.254+.317*i,w,.187,.291,.359,papeles[Math.floor(6*r())])
        caja(d+.114*k,1.331+.317*i,w,.042,.034,.309,i===1?0xb02e24:cal)
      }
    }
    for(const s of lados)caja(d,1.429,z+1.186*s,.094,1.813,.106,tapa)
    caja(d,1.094,z,.49,.127,2.643,verde)
    caja(d,2.221,z,.147,.259,2.619,0xe6b73d)
    const a=[x+1.06*k,2.363,z-1.508],b=[x+1.06*k,2.363,z+1.508],h=[x,3.018,z]
    paño(a,b,h,h,tapa)
    paño([x-1.06,2.363,z+1.508*k],[x+1.06,2.363,z+1.508*k],h,h,0x46806a)
    viga(a,h,.063,verde)
    viga(b,h,.063,verde)
  }
}
export function castroPadilla(conjunto,banco) {
  // La esfera del reloj se lee desde el cruce, oblicua al jardín.
  conjunto(...puntoPadilla(57.25,53.6),1.236,bloqueo=>{
    bloqueo(0,0,.296)
    return g=>reloj(g,0,0)
  },{entero:true})
  conjunto(-919.03,1184.84,giro,(bloqueo,plantar)=>{
    const tazas=[[6.346,1.144],[14.194,1.181],[22.079,1.066],[37.017,1.189],[44.69,1.179],[52.341,1.081]]
    for(const [x,z] of tazas)plantar(x,z,5.638,'pruned')
    for(const p of arboles)plantar(...p)
    for(const [x,z] of [[14.38,26.5],[45.205,26.59],[29.657,42.752],[42.695,39.628],[16.533,40.223],[14.551,12.129],[45.43,11.778]])bloqueo(x,z,.296)
    for(const p of luces)bloqueo(...p,.326)
    // Las huellas rectangulares necesitan discos solapados también en el centro.
    for(const [x,z] of jardineras)
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)bloqueo(x+i*.71,z+j*.71,.53)
    for(const x of [11,48])bloqueo(x,55.4,.35)
    // Gradas del frente norte y jardinera enrejada del lateral de Entel.
    fila([26.5,63.29],[34.45,63.34],.56,(x,z)=>bloqueo(x,z,.75))
    fila([35.61,64.55],[35.7,86.25],.56,(x,z)=>bloqueo(x,z,.67))
    bloqueo(...centro,4.432)
    bloqueo(29.76,5.609,4.322)

    for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)bloqueo(49.91+i*1.26,67.477+j*1.18,.9)
    for(const k of lados){
      bloqueo(56.747,50.729+k*.564,1.157)
      for(let j=0;j<5;j++)bloqueo(centro[0]+.574*(j-2),centro[1]+5*k,.892)
    }
    for(const [x,z] of bancos)for(let t=-.86;t<1;t+=.426)bloqueo(x+t,z,.478)
    for(const puntos of macizos){
      for(let i=0;i<puntos.length;i++)fila(puntos[i],puntos[(i+1)%puntos.length],.463,(x,z)=>bloqueo(x,z,.31))
    }
    return g=>{
      const {caja,tubo}=g
      const r=random(62911)
      for(const [x,z] of jardineras){
        caja(x,.31,z,2.1,.39,2.1,0xc7beb0)
        caja(x,.5,z,1.85,.066,1.85,0x645344)
        for(const k of lados){
          caja(x+k,.51,z,.2,.12,2.2,cal)
          caja(x,.51,z+k,1.8,.12,.2,cal)
        }
        g.arbol(x,.51,z,3.05,'bola')
      }
      for(const ring of macizos)parterre(g,ring,r)
      for(const [x,z] of tazas){
        caja(x,.17,z,1.085,.113,1.068,0x85705a)
        for(const k of lados){
          caja(x+.557*k,.234,z,.123,.196,1.214,piso)
          caja(x,.234,z+.557*k,1.003,.196,.123,piso)
        }
      }
      for(const [x,z,k] of bancos)banco(g,x,z,k)
      for(const [x,z] of luces)farola(g,x,z)
      for(const [x,z] of [[14.38,26.5],[45.205,26.59],[29.657,42.752],[42.695,39.628],[16.533,40.223],[14.551,12.129],[45.43,11.778]]){
        tubo(x,.416,z,.212,.646,verde)
        tubo(x,1.746,z,.081,2.866,verde)
        for(const h of [.631,.798,2.947])tubo(x,h,z,.113,.117,verde)
        g.globo(x,3.361,z,.273,cal)
      }
      cisne(g,29.76,5.609)
      templete(g)
      puesto(g,56.747,50.729)

      monumento(g,49.91,67.477)
      for(const s of [11,48]){
        tubo(s,1.046,55.4,.057,1.846,verde)
        tubo(s,.784,55.4,.313,.682,0x366d4a)
        tubo(s,1.085,55.4,.347,.114,0x79a05a)
      }
    }
  },{entero:true})
}
