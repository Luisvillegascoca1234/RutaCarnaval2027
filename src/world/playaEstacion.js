// Playa de la estación y plaza Abel Arrunz. La isleta se dibuja con la
// huella del parque, sin el segundo cordón que introduce la parcela.
export const solarEstacion = (ring) => ring[0][0] === -594.7 && ring[0][1] === 1750.2
export const islaEstacion = (ring) => ring[0][0] === -580.26 && ring[0][1] === 1697.41

const x0=-603.66,z0=1692.06
const a=-.254943,b=.966956
// s sobre la fachada del mural, d en perpendicular hasta Velasco.
export const puntoPlaya=(d,s)=>[x0+b*d+a*s,z0-a*d+b*s]
export function enPlaya(x,z) {
  if (z<1691||z>1757||x< -621||x> -571)return false
  const u=x-x0,v=z-z0
  const s=u*a+v*b,d=u*b-v*a
  return s>=-1&&s<=59+.1*d&&d>=0&&d<=32
}

// Huellas compartidas por los alzados y el paso a pie. La de los
// servicios corresponde al edificio bajo 284346895 de OpenStreetMap.
export const pabellones={
  cambio:[16.42,3.27,21.36,7.86],
  oficina:[16.61,8.09,21.84,14.75],
  servicios:[16.07,33.29,21.09,41.95],
  caseta:[18.1,46.55,21.35,49.75],
}
const jardines=[[16.08,20.38,21.53,31.7],[15.54,44.32,17.34,49.82]]
const contorno=[[22.988,51.181],[22.976,2.185],[21.992,.686],[16.418,.687],
  [15.271,1.869],[14.326,51.706],[16.132,52.988],[21.632,52.707]]
const postes=[[21.99,2.57],[15.47,17.1],[22.43,44.69]]
const barandas=[[16.34,16.06],[19.81,16.06]]
const hierro=0x48483e,pintura=0x485643

// Se cubre también el interior. Una indicación en el mapa no puede
// terminar dentro de un baño o de un macizo cerrado.
function cerrar(disco,[x,z,u,v]){
  const n=Math.ceil((u-x)/.83),m=Math.ceil((v-z)/.83)
  const ancho=(u-x)/n,largo=(v-z)/m
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
    disco(x+(i+.5)*ancho,z+(j+.5)*largo,Math.hypot(ancho,largo)/2+.097)
}

function jardin(g,[x,z,u,v],grande) {
  const {caja,viga,verde}=g
  verde.parche([[x+.05,.3,z+.05],[u-.05,.3,z+.05],[u-.05,.3,v-.05],[x+.05,.3,v-.05]],{desgaste:grande?.42:.24,seco:grande?.62:.38,maleza:.03})
  // Barrotes y tramos de baranda tubular, sobre un pretil de hormigón.
  for(const [x1,z1,x2,z2] of [[x,z,u,z],[x,v,u,v],[x,z,x,v],[u,z,u,v]]){
    const dx=x2-x1,dz=z2-z1,n=Math.ceil((dx+dz)/.215)
    caja(x1+dx/2,.234,z1+dz/2,dx+.116,.214,dz+.116,0xb1aa94)
    for(const h of [.397,.934])viga([x1,h,z1],[x2,h,z2],.039,pintura)
    for(let i=0;i<=n;i++){
      const poste=i%7===0||i===n
      const w=poste?.062:.024
      caja(x1+dx*i/n,.654,z1+dz*i/n,w,poste?.779:.678,w,pintura)
    }
  }
  const n=grande?16:7
  for(let j=0;j<n;j++){
    const s=z+.412+(v-z-.832)*j/(n-1)
    if(j%4===2)verde.vaso(x+.46,.28,s,.8+.1*(j%3))
    else if(j%4===3)verde.flores(x+.46,.29,s,.34,.4,j%8<4?0xd9b23f:0xc4494a)
    else verde.recortado(x+.45,.28,s,[.38,.55+.06*(j%3),.42+.03*(j%4)],{especie:'ligustro',forma:3})
  }
  if(grande)for(let j=0;j<5;j++)verde.vaso(17.4+j*.722,.28,21,1.05+.12*(j%3))
}

function alumbrado({caja,tubo,viga},d,s){
  const ocre=0xb57a43
  tubo(d,.489,s,.146,.791,0x838077)
  tubo(d,3.24,s,.081,5.79,ocre)
  for(const lado of [-1,1]){
    viga([d,5.547,s],[d,6.662,s+lado*.936],.083,ocre)
    viga([d,6.662,s+lado*.936],[d,6.713,s+lado*1.48],.073,ocre)
    caja(d,6.713,s+lado*1.524,.358,.116,.749,0x787a6b)
    caja(d,6.637,s+lado*1.524,.307,.079,.663,0xf3e4bf)
  }
}

export function islaPlayaEstacion(conjunto) {
  conjunto(x0,z0,Math.atan2(-a,b),(bloqueo,plantar)=>{
    for(const huella of [...Object.values(pabellones),...jardines])cerrar(bloqueo,huella)
    for(const [d,s] of postes)bloqueo(d,s,.299)
    for(const [d,s] of barandas)cerrar(bloqueo,[d,s-.117,d+1.558,s+.117])
    cerrar(bloqueo,[18.049,19.48,20.175,20.075])
    cerrar(bloqueo,[15.297,50.44,16.43,51.23])
    plantar(19.22,26.68,8.34,'bare')
    plantar(16.98,19.15,4.15,'pruned')
    return g=>{
      const {caja,viga,tubo}=g
      for(const [i,[x,z]] of contorno.entries()){
        const [u,v]=contorno[(i+1)%contorno.length]
        const w=Math.hypot(u-x,v-z)
        caja((x+u)/2,.073,(z+v)/2,.158,.155,w+.04,0xa59e90,Math.atan2(u-x,v-z))
      }
      jardines.forEach((a,i)=>jardin(g,a,i===0))
      for(const p of postes)alumbrado(g,...p)
      for(const [x,z] of barandas){
        for(const t of [0,1.558])tubo(x+t,.653,z,.047,1.107,0x356783)
        for(const y of [.532,1.169])caja(x+.779,y,z,1.575,.068,.079,0x356783)
      }
      // Asiento de listones junto al jardín y el poste inclinado que
      // sostiene la acometida del techo de los baños.
      for(let i=0;i<4;i++){
        caja(19.11,.582,19.546+i*.141,2.11,.064,.125,0x97673d)
        caja(19.11,.738+i*.139,20+i*.025,2.11,.122,.066,0xb27d48)
      }
      for(const x of [18.26,19.96]){
        caja(x,.345,19.77,.155,.421,.458,0x858279)
        caja(x,.899,20.032,.063,.729,.085,hierro)
      }
      viga([21,.24,31.267],[20.17,5.92,28.4],.126,0x625349)
      for(const [p,q] of [[[21.99,5.71,2.57],[15.47,5.85,17.1]],
        [[15.47,5.85,17.1],[20.17,5.92,28.4]],[[20.17,5.92,28.4],[19.74,4.176,33.28]],
        [[21.09,4.06,41.9],[22.43,5.36,44.69]],[[22.43,5.36,44.69],[21.33,2.694,46.55]]]){
        const punto=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t-1.597*t*(1-t),p[2]+(q[2]-p[2])*t]
        for(let j=0;j<5;j++)viga(punto(j/5),punto((j+1)/5),.019,0x34322f)
      }
      // Contenedor metálico con ruedas al final del jardín.
      caja(15.861,.687,50.827,1.094,.724,.754,0x858986)
      caja(15.861,1.106,50.827,1.148,.124,.821,0x686e69)
      for(const d of [15.497,16.223])for(const s of [50.58,51.079])g.globo(d,.237,s,.114,hierro)
      for(let i=0;i<5;i++)caja(15.447+i*.206,.699,51.214,.038,.62,.036,0x999e99)
    }
  })
}

export function taxisEstacion(aparcado) {
  const blanco=0xe8e6dc
  // Dos hileras enfrentadas a los bordes. El callejón del centro y los
  // primeros metros al pie de la pintura dan paso a los peatones.
  const coches=[
    [11.729,4.237,'pickup',0xc9a580],[14.693,4.068,'sedan',blanco],
    [17.651,4.319,'wagon',0xa1a7ab],[20.813,4.17,'micro',blanco,0x237c6e],
    [28.67,4.233,'sedan',0xedebe7],[32.542,4.263,'taxi',blanco],
    [35.83,4.253,'wagon',0x285441],[39.222,4.078,'jeep',0xc9cace],
    [45.32,4.15,'micro',blanco,0x25598b],[48.779,4.036,'sedan',0xb1b6ba],
    [12.31,11.978,'taxi',blanco],[15.586,12.087,'micro',blanco,0x2e6c9c],
    [18.897,11.991,'wagon',0xece9e2],[28.173,11.742,'hatch',0x33415c],
    [31.282,11.922,'wagon',0x77858b],[38.648,11.832,'sedan',blanco],
    [42.093,11.668,'micro',0xd6dad7,0x845044],[45.339,11.674,'jeep',0xa7aaac],
  ]
  for(const [i,[s,d,tipo,color,franja]] of coches.entries()){
    const angulo=Math.atan2(-b,a)+(d>8?Math.PI:0)+(i%3-1)*.042
    aparcado(...puntoPlaya(d,s),angulo,tipo,color,franja||0xc8c4b7,393+Math.floor(s/17))
  }
  aparcado(...puntoPlaya(24.395,11.229),Math.atan2(a,b),'hatch',blanco,0xc8c4b7,393)
}

// El eje de Velasco discurre por delante de la estación. Los pasajeros
// del lado opuesto avanzan por la isleta o esperan junto a los taxis.
export function paseoEstacion(people,open,add) {
  const sur=Math.atan2(a,b),norte=sur+Math.PI,este=sur+Math.PI/2
  for(const [d,s,yaw,reach=0] of [
    [20.059,2.365,sur+.18],[18.958,2.045,este-.24],
    [22.402,9.52,norte,1.809],[22.276,14.451,este+.16],
    [19.46,18.736,norte-.36],[22.234,22.073,sur,2.54],
    [22.047,36.485,norte,2.835],[18.214,43.207,norte-.385],
    [22.269,49.72,este],[19.367,51.066,sur-.431],
    [13.029,10.365,sur-.25],[11.371,9.987,este+.128],
    [8.119,24.355,sur,3.058],[9.954,35.185,norte+.394],
    [2.588,25.675,este+Math.PI+.491],[3.859,43.049,sur-.187],
  ]){
    const [x,z]=puntoPlaya(d,s)
    if(people.some(p=>Math.abs(p.x-x)<7&&Math.hypot(p.x-x,p.z-z)<reach+p.reach+.815))continue
    const pasos=Math.max(1,Math.ceil(reach/.131))
    let libre=true
    for(let i=-pasos;i<=pasos;i++){
      const t=reach*i/pasos
      if(!open(x+Math.sin(yaw)*t,z+Math.cos(yaw)*t,false)){libre=false;break}
    }
    if(libre)add(x,d>14?.124:.006,z,yaw,{reach,local:true,shopping:true})
  }
}
