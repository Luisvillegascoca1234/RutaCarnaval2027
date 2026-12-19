import { random } from './path'

// La abscisa cero está en Pagador. Al avanzar hacia Potosí los valores
// se vuelven negativos. La plataforma y la fuente dejan paso por los lados.
const { sin, cos, PI, hypot } = Math
const lados = [-1, 1]
const cal = 0xece7dd, oscuro = 0x51463c, rojo = 0xb1443b, oro = 0xa7905d
const marfil = 0xe2e0d8, gris = 0xbab9b3, ocre = 0xae543f
const fuente = -55.82, plataforma = -95.16

// Secciones elípticas orientadas con la tangente. Las curvas de las
// figuras son perfiles de talla en el plano vertical de cada escultura.
export function talla(g, punto, perfil, tono, pasos = 7) {
  let previo
  for (let i = 0; i < perfil.length; i++) {
    const [x,y,z,r,b=r] = perfil[i]
    const a = perfil[Math.max(0,i-1)], h = perfil[Math.min(i+1,perfil.length-1)]
    const dx = h[0]-a[0], dy = h[1]-a[1], l = hypot(dx,dy) || 1
    const aro = []
    for (let j = 0; j < pasos; j++) {
      const t = j*2*PI/pasos, s = r*cos(t)/l
      aro.push(punto(x-dy*s,y+dx*s,z+b*sin(t)))
    }
    if (previo) for (let j = 0; j < pasos; j++) {
      const k = (j+1)%pasos
      g.paño(previo[j],previo[k],aro[k],aro[j],tono)
    }
    previo = aro
  }
}

function hipocampo(g, s, angulo, altura, escala) {
  const u = cos(angulo), v = sin(angulo)
  const p = (x,y,d) => [s+u*x*escala-v*d*escala,altura+y*escala,(x*v+d*u)*escala]
  const labrar = (perfil,tono=marfil,n) => talla(g,p,perfil,tono,n)
  // Grupa y pecho, cuello curvo y testuz decididamente equina.
  labrar([
    [.925,.401,0,.021],[1.067,.656,0,.248,.241],[1.213,.842,0,.341,.314],
    [1.352,1.141,0,.353,.249],[1.416,1.362,0,.246,.213],
    [1.372,1.536,0,.214,.171],[1.381,1.723,0,.162,.132],
    [1.478,1.823,0,.175,.142],[1.629,1.793,0,.149,.129],
    [1.758,1.712,0,.109,.093],[1.864,1.671,0,.08,.089],[1.889,1.658,0,.003],
  ],marfil,10)
  labrar([[.947,.852,0,.103],[.772,.74,.016,.167],[.713,.506,.036,.146],
    [.847,.386,.058,.099],[.986,.441,.075,.057],[.954,.545,.077,.006]],gris)
  for (let j=0;j<7;j++) {
    const x = 1.24+.047*j, y = 1.524+.058*j
    labrar([[x+.082,y+.016,0,.018],[x-.025,y+.047,0,.082],
      [x-.153,y-.014,0,.057],[x-.192,y-.124,0,.003]],j%2 ? marfil : 0xcbcbc4,5)
  }
  for (const lado of lados) {
    const a=lado*.16, r=lado*.054
    labrar([[1.308,1.146,a,.071],[1.516,1.132,a*1.13,.104],[1.721,1.337+r,a*1.285,.079],
      [1.836,1.373+r,a*1.253,.083],[1.951,1.186+r,a*1.299,.052],
      [2.016,1.08+r,a*1.329,.043],[1.995,1.019+r,a*1.334,.061],[1.959,.991+r,a*1.35,.009]])
    labrar([[1.443,1.851,a*.52,.069],[1.437,1.988,a*.667,.045],
      [1.422,2.062,a*.711,.003]],marfil,5)
    g.globo(...p(1.621,1.829,a*.773),.022,0x8f8e85)
    g.globo(...p(1.846,1.696,a*.534),.014,0x8d8d82)
    labrar([[1.454,1.695,r,.066],[1.546,1.644,r,.097],[1.768,1.602,r,.014]],0xd1d0c6,6)
  }
}

export function concha(g,s,transformar=(x,y,d)=>[x,y,d]) {
  // Dos medias valvas acanaladas. La zona cóncava mira a Jesús María.
  const valva = (t,f,lado) => {
    const a = (t-.5)*PI*1.022
    const ondula = sin(t*PI*15)**2
    const l = .16+f*(1.089+.071*ondula)
    return transformar(s+l*sin(a),2.811+f*.593+l*cos(a)*.851,
      .131+.329*sin(f*PI)+.134*cos(a)-.103*f-.061*ondula+lado*.057)
  }
  const n=60
  for (let j=0;j<n;j++) {
    const a=j/n, b=(j+1)/n
    for (const lado of lados) {
      for (let k=0;k<5;k++) {
        const u=k/5, v=(k+1)/5
        g.paño(valva(a,u,lado),valva(a,v,lado),valva(b,v,lado),valva(b,u,lado),
          lado<0 ? (j%4===3 ? 0xd2caba : 0xeee8d8) : marfil)
      }
    }
    g.paño(valva(a,1,-1),valva(b,1,-1),valva(b,1,1),valva(a,1,1),cal)
  }
  for(const t of [0,1])for(let i=0;i<5;i++){
    const a=i/5,b=(i+1)/5
    g.paño(valva(t,a,-1),valva(t,b,-1),valva(t,b,1),valva(t,a,1),marfil)
  }
}

export function caracola(g,s) {
  concha(g,s)
  const p=(x,y,d)=>[s+x,y,d]
  // Pez de bronce y figura con túnica, en escorzo delante de la concha.
  talla(g,p,[[.837,2.866,-.476,.004],[.561,3.101,-.446,.076],[.374,3.176,-.446,.134],
    [.081,3.121,-.439,.186],[-.193,3.203,-.421,.243],[-.378,3.277,-.47,.251],
    [-.516,3.303,-.551,.128],[-.68,3.293,-.606,.015]],0x974c3b,10)
  for(const k of lados){
    g.paño(p(.521,3.077,-.452),p(.749,2.841,-.552),p(.986,2.819,-.452+k*.114),p(.845,2.971,-.45+k*.117),ocre)
    g.globo(...p(-.452,3.377,-.479+.188*k),.038,oscuro)
    g.globo(...p(-.46,3.388,-.482+.212*k),.015,0xe0c6aa)
  }
  talla(g,p,[[-.088,3.266,-.403,.155],[-.058,3.374,-.408,.202],[-.037,3.564,-.377,.121],
    [.037,3.701,-.369,.153],[.071,3.812,-.314,.132],[.086,3.871,-.309,.061]],ocre,9)
  for(const k of lados){
    talla(g,p,[[-.029,3.418,-.362+k*.086,.118],[-.212,3.367,-.384+k*.183,.101],
      [-.257,3.209,-.396+k*.184,.069],[-.357,3.043,-.413+k*.179,.038],
      [-.446,3.031,-.426+k*.179,.044],[-.471,3.021,-.448+k*.179,.007]],0xa35542)
  }
  talla(g,p,[[.122,3.721,-.318,.09],[.251,3.861,-.347,.068],
    [.284,4.049,-.41,.046],[.322,4.116,-.421,.049],[.347,4.142,-.438,.017]],ocre)
  talla(g,p,[[.002,3.721,-.396,.096],[-.147,3.604,-.531,.063],
    [-.383,3.539,-.579,.046],[-.452,3.536,-.563,.058],[-.492,3.511,-.569,.006]],ocre)
  g.globo(s+.041,3.929,-.376,.116,0xad5f4b,.141)
  g.globo(s+.052,3.996,-.334,.119,0x8f4538,.087)
  g.globo(s-.032,3.922,-.466,.029,0xb96950)
}

// Canto de la fuente y perfil de los peldaños del tablado.
function anillo(g,s,r,h,r2,h2,col,n=48) {
  const p=(j,b,y)=>[s+b*cos(j*2*PI/n),y,b*sin(j*2*PI/n)]
  for(let j=0;j<n;j++)g.paño(p(j,r,h),p(j+1,r,h),p(j+1,r2,h2),p(j,r2,h2),col)
}

function motivosMarinos(g) {
  const {viga,globo,caja}=g
  const s=fuente
  const rnd=random(56841)
  anillo(g,s,3.611,.126,3.611,.622,rojo)
  anillo(g,s,3.633,.622,3.382,.647,0xbb5543)
  anillo(g,s,3.382,.647,3.382,.213,0x805140)
  anillo(g,s,3.383,.255,0,.255,0x617d78)
  const p=(a,y,b)=>[s+b*cos(a), y, b*sin(a)]
  // Aros de forja que se abren ligeramente hacia la acera.
  const n=56
  for(let j=0;j<n;j++) {
    const a=j*2*PI/n, b=(j+1)*2*PI/n
    for(const [r,h] of [[3.464,.683],[3.502,.931],[3.617,1.134]])viga(p(a,h,r),p(b,h,r),.026,oro)
    viga(p(a,.683,3.464),p(a,.941,3.502),.019,oro)
    viga(p(a,.941,3.502),p(a,1.135,3.617),.019,oro)
    for(const k of lados) {
      const u=(a+b)/2
      viga(p(u,.701,3.47),p(u+.018*k,.836,3.481),.016,oro)
      viga(p(u+.018*k,.836,3.481),p(u+.041*k,.87,3.496),.016,oro)
    }
    if(j%7===0)for(const k of lados) {
      const q=a+.016*k
      viga(p(q,.181,3.645),p(q,.654,3.645),.071,cal)
      viga(p(q,.654,3.658),p(q,.651,3.41),.071,cal)
    }
  }
  // Rocalla hueca sólo en el centro. Los peñascos individuales forman
  // cornisas y contrafuertes con distintas alturas bajo las figuras.
  const piedra=[0x807d76,0xb4b2a8,0x8f9390,0x989590,0xc9c3b6,0xa29c92]
  for(let j=0;j<6;j++){
    const r=1.344-j*.165,n=18-j*2
    for(let k=0;k<n;k++){
      const a=(k+j*.36)*2*PI/n, b=r*(.912+rnd()*.226)
      const y=.478+j*.423+rnd()*.154
      const u=.282+rnd()*.282
      globo(...p(a,y,b),u,piedra[Math.floor(rnd()*piedra.length)],.239+rnd()*.158)
    }
  }
  for(let j=0;j<4;j++){
    const a=j*PI*.5-.147
    for(let i=0;i<11;i++) {
      const b=1.142+rnd()*.961
      globo(...p(a-.156+rnd()*.312,.331+rnd()*.566,b),.298+rnd()*.245,piedra[i%6],.273+rnd()*.263)
    }
    hipocampo(g,s,a,.783+j*.039,1.042)
  }
  caja(s,1.517,0,.944,2.554,1.217,0x9e9d93)
  caracola(g,s)
}

// Balaustres blancos sobre un zócalo continuo. Se abren cuatro accesos
// a la plataforma por escalinatas bajas en el eje de los paseos.
function tablado(g) {
  const {viga,globo,tubo}=g
  const s=plataforma,radio=4.484
  for(const [r,y,c] of [[5.117,.219,0xc7bdac],[4.862,.341,0xb55c48],[4.611,.499,0xc5bcae]]) {
    anillo(g,s,r,.121,r,y,c)
    anillo(g,s,r,y,0,y,0xb4a89a)
  }
  const p=(a,y,r=radio)=>[s+cos(a)*r,y,sin(a)*r]
  for(let lado=0;lado<4;lado++){
    const t=lado*PI/2+.224
    const fin=t+PI/2-.448
    for(let j=0;j<16;j++){
      const u=t+(fin-t)*j/16, v=t+(fin-t)*(j+1)/16, a=(u+v)/2
      for(const [y,b,c] of [[.581,.164,rojo],[.753,.203,cal],[.918,.118,rojo],[1.583,.099,rojo]])viga(p(u,y),p(v,y),b,c)
      const [x,,z]=p(a,0)
      tubo(x,1.244,z,.042,.568,cal)
      tubo(x,1.037,z,.071,.129,cal)
      globo(x,1.152,z,.083,cal,.117)
      globo(x,1.452,z,.058,cal,.079)
      tubo(x,1.516,z,.074,.044,cal)
    }
    for(const a of [t,fin,(t+fin)/2]){
      const [x,,z]=p(a,0)
      tubo(x,1.087,z,.131,1.156,rojo)
      for(const y of [.985,1.518])tubo(x,y,z,.136,.037,cal)
      globo(x,1.651,z,.151,cal,.092)
    }
  }
}

function caseta(g,s,d) {
  const verde=0x234b3e
  g.caja(s,.932,d,1.023,1.641,.974,verde)
  for(const signo of lados){
    g.caja(s,1.849,d+signo*.281,1.187,.061,.655,0x975848,0,signo*.417)
    for(let j=0;j<8;j++)g.caja(s+.139*(j-3.5),1.873,d+signo*.281,.065,.047,.652,0xb55e47,0,signo*.417)
    const x=s+signo*.516
    g.paño([x,1.71,d-.472],[x,1.979,d],[x,1.71,d+.472],[x,1.71,d-.472],verde)
  }
  g.caja(s,.915,d-.51,.702,1.536,.039,0x2f5848)
  g.caja(s+.248,.851,d-.558,.069,.043,.051,0xb99a67)
}

export function alamedaVillarroel(banco,farol,jardin,monumento) {
  const jardines=[[-81.4,-66.4,3.044],[-43.6,-33.2,3.101],[-25.3,-8.9,3.127]]
  const luz=[-102.561,-87.495,-60.624,-50.94,-29.385,-4.363]
  const troncos=[]
  for(const lado of lados){
    for(const s of [-103.6,-87.56,-81.3,-74.9,-68.61,-61.54,-49.16,-42.52,-35.14,-27.39,-21.33,-15.244,-8.15]){
      troncos.push([s+.684*lado,lado*5.837])
    }
  }
  const bancos=[-79.16,-68.104,-41.111,-34.415,-22.44,-15.62]
  return (bloqueo,plantar)=>{
    const rnd=random(6917)
    for(const [a,b,r] of jardines){
      for(let x=a;x<=b;x+=1.013)bloqueo(x,0,r+.08)
      bloqueo(b,0,r+.084)
    }
    for(const u of luz)bloqueo(u,0,.299)
    for(const [x,d] of troncos)plantar(x,d,5.623+rnd()*2.547,rnd()<.123?'pruned':'bare')
    for(const s of bancos)for(const lado of lados)for(const f of [-.812,-.418,0,.418,.812])bloqueo(s+f,lado*3.68,.439)
    bloqueo(fuente,0,3.664)
    bloqueo(plataforma,0,4.59)
    bloqueo(-74.211,-3.796,.686)
    plantar(-77.522,.104,5.735,'thin')
    plantar(-44.621,-.557,6.381,'pine')
    plantar(-23.429,.397,4.694,'pruned')
    return g=>{
      for(const [a,b,r] of jardines)jardin(g,a,b,0,r,.416)
      for(const s of luz)farol(g,s,0)
      for(const s of bancos)for(const lado of lados)banco(g,s,lado*3.68,-lado)
      for(const [s,d] of troncos){
        g.caja(s,.145,d,1.078,.039,1.03,0x978469)
        for(const k of lados){
          g.caja(s+.521*k,.189,d,.079,.126,1.036,0xddd7c4)
          g.caja(s,.189,d+.506*k,1.116,.126,.079,0xddd7c4)
        }
      }
      caseta(g,-74.211,-3.796)
      monumento(g,-9.15)
      motivosMarinos(g)
      tablado(g)
    }
  }
}
