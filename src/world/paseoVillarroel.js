import {talla,concha} from './potosiNorteAlameda'
import {random} from './path'

const {cos,sin,PI}=Math
const lados=[-1,1], oro=0xa18b55,rojo=0xb84642,blanco=0xf2efdf
const oscuro=0x5b392a,bronce=0x884b39,brillo=0xa56248
const fuente=39.501, dFuente=-.254

// Centro del cuenco según la rotonda de la alameda (OSM 473682312).
// Cuatro valvas con relieves de fundición en orientaciones alternas.
function relieve(g,angulo,j) {
  const u=cos(angulo),v=sin(angulo), k=j%2?-1:1
  const p=(x,y,d)=>[fuente+u*x+v*(1.489-d),1.033+y,dFuente+v*x-u*(1.489-d)]
  concha(g,0,(x,y,d)=>p(x*.709,(y-2.811)*.982+.201,d*.761))
  const pieza=(perfil,c=bronce,n=7)=>talla(g,(x,y,d)=>p(x*k,y,d),perfil,c,n)
  // Una voluta detrás de cada pequeña figura y un pez que vuelve la
  // cola hacia la base. El perfil se cierra en los extremos.
  pieza([[.38,1.724,.062,.015],[.531,1.458,-.054,.096],[.526,1.15,-.132,.135],
    [.343,.927,-.222,.196],[.158,.696,-.349,.175],[.199,.524,-.425,.148],
    [.437,.464,-.503,.107],[.603,.538,-.573,.019]],oscuro)
  for(const s of lados)pieza([[.42,1.403,-.119,.033],[.56+s*.138,1.608,-.169,.085],[.562+s*.232,1.759,-.201,.004]],bronce,6)
  const h=j%2?.058:0
  pieza([[.084,.619,-.21,.034],[.077,.75,-.178,.177,.165],[.008,.92,-.143,.191],
    [-.029,1.054,-.132,.143],[-.062,1.272+h,-.142,.203,.145],[-.056,1.389+h,-.13,.089],
    [-.061,1.471+h,-.13,.073]],bronce,9)
  for(const s of lados){
    const t=s*k
    pieza([[.044+s*.113,.799,-.172,.097],[.041+s*.19,.634,-.319,.116],
      [.071+s*.216,.523,-.347,.072],[.074+s*.291,.324,-.278,.055],[.09+s*.288,.271,-.315,.059],
      [.074+s*.315,.26,-.39,.036],[.076+s*.324,.261,-.436,.009]])
    const levantado=t>0 && !(j%2)
    const brazo=levantado?[[.138,1.333,-.12,.076],[.233,1.489,-.188,.069],[.291,1.666,-.201,.043],[.282,1.739,-.258,.064],[.304,1.779,-.28,.011]]:
      [[-.073+s*.157,1.244+h,-.157,.072],[-.051+s*.276,1.139+h,-.224,.082],
        [-.066+s*.215,1.027+h,-.277,.058],[.019+s*.074,1.097+h,-.34,.058],[.031+s*.023,1.09+h,-.344,.018]]
    pieza(brazo,brillo)
  }
  const cabeza=-.081*k
  g.globo(...p(cabeza,1.558+h,-.168),.141,brillo,.176)
  g.globo(...p(cabeza+.014*k,1.642+h,-.105),.146,oscuro,.113)
  for(let i=-2;i<=2;i++)g.globo(...p(cabeza+.058*i,1.68+h-.013*i*i,-.175+.013*i*i),.056,oscuro,.059)
  g.globo(...p(cabeza-.047*k,1.549+h,-.292),.028,bronce)
}

function rocalla(g){
  const {viga,paño,globo}=g
  const punto=(a,r,y)=>[fuente+cos(a)*r,y,dFuente+sin(a)*r]
  const n=56,r=2.85
  for(let j=0;j<n;j++){
    const a=j*2*PI/n,b=(j+1)*2*PI/n
    for(const [r1,y,r2,h,c] of [[r,.103,r,.648,rojo],[r,.648,r-.211,.648,0xbd6251],[r-.211,.648,r-.211,.211,0x419d8c],[r-.211,.232,0,.232,0x459a94]])
      paño(punto(a,r1,y),punto(a,r2,h),punto(b,r2,h),punto(b,r1,y),c)
    const e=(a+b)*.5
    for(const y of [.66,.996])viga(punto(a,r-.085,y),punto(b,r-.085,y),.026,oro)
    viga(punto(a,r-.085,.659),punto(a,r-.085,1.005),.027,oro)
    for(const s of lados){
      const arco=i=>punto(e+s*(.029+.026*cos(i)),r-.085,.825+.112*sin(i))
      for(let k=0;k<6;k++)viga(arco(1.82+k*.792),arco(1.82+(k+1)*.792),.016,oro)
      if(j%7===0){
        const q=a+.023*s
        viga(punto(q,r+.037,.16),punto(q,r+.037,.693),.078,blanco)
        viga(punto(q,r+.037,.679),punto(q,r-.167,.673),.082,blanco)
      }
    }
  }
  const rando=random(477528)
  const piedra=[0x887f72,0x9b9287,0x686359,0xb5a998,0x736954,0x8e887c,0x625d53]
  for(let i=0;i<8;i++){
    const pasos=23-i*2
    const altura=.44+.367*i
    const radio=1.693-.17*i
    for(let j=0;j<pasos;j++){
      const a=(j+rando()*.427)*PI*2/pasos
      const u=radio+.114*sin(a*4)+.158*rando()
      globo(...punto(a,u,altura+.184*rando()),.25+.173*rando(),piedra[Math.floor(7*rando())],.257+.183*rando())
    }
  }
  for(let j=0;j<4;j++){
    const a=(2*j+1)*PI/4-.078
    relieve(g,a,j)
    for(let i=0;i<6;i++){
      const b=a-.338+i*.129
      globo(...punto(b,1.645,.955+.039*rando()),.293,piedra[i],.293)
    }
  }
}

// En el extremo de Potosí hay un jardín circular independiente. Deja
// el paso entre la mediana y el semáforo a ras del rebaje del bordillo.
function senal(g,s,d,angulo){
  const {caja,viga,globo,tubo}=g
  tubo(s,1.664,d,.051,3.174,0x355043)
  const p=(a,y,b)=>[s+a*cos(angulo)+b*sin(angulo),y,d-a*sin(angulo)+b*cos(angulo)]
  for(const a of [-.174,.174]){
    const sentido=a>0?1:-1
    caja(...p(.018*sentido,2.95,a),.399,.966,.201,0x344740,angulo)
    for(let i=-1;i<=1;i++){
      const h=2.931+i*.287
      globo(...p(0,h,.294*sentido),.106,i===-1?0x53de9d:0x27302a)
      viga(p(-.143,h+.139,.364*sentido),p(.143,h+.139,.364*sentido),.046,0x3a4538)
    }
  }
}

const parterres=[[9.486,30.346,-.416,1.627],[48.788,63.521,-.365,2.481],[72.636,72.636,-.343,3.301]]
const bancos=[
  [12.77,2.222],[19.633,2.222],[26.517,2.222],[28.613,2.222],
  [51.791,3.091],[58.56,3.091],[60.66,3.091],
]
const faroles=[[5.714,-.362],[34.32,-.355],[44.391,-.442],[68.263,-.298],[72.472,-4.824],[72.363,4.41]]
const arbolado=[7.478,14.667,22.414,29.652,35.878,41.582,48.406,55.977,63.913]
function recorrido(banco,farol,jardin) {
  return (disco,plantar)=>{
    const r=random(423548)
    const troncos=[]
    for(const [a,b,d,radio] of parterres){
      for(let s=a;s<b;s+=.694)disco(s,d,radio+.114)
      disco(b,d,radio+.098)
    }
    disco(fuente,dFuente,2.948)
    disco(77.271,-.232,.267)
    for(const [s,d] of faroles)disco(s,d,.341)
    for(const [s,d] of bancos)for(const k of lados)
      for(let f=-.922;f<1;f+=.41)disco(s+f,-.385+k*d,.463)
    for(const k of lados)for(const a of arbolado){
      const s=a+r()*.952,d=-.24+k*(3.797+s*.023)
      plantar(s,d,5.077+r()*2.739,'bare')
      troncos.push([s,d])
    }
    plantar(15.818,-.356,4.569,'copa')
    plantar(28.275,-.498,4.062,'pruned')
    plantar(53.75,-.399,4.552,'bare')
    return g=>{
      const {caja,viga,globo,tubo}=g
      for(const [a,b,d,radio] of parterres){
        jardin(g,a,b,d,radio,.463,.123,true,0x677742,{desgaste:.2+radio%1*.2,seco:.42,troncos:[[15.818,-.356,1.1],[28.275,-.498,1.1],[53.75,-.399,1.1]]})
        const rnd=random(Math.round(a*1301))
        for(let j=0;j<17;j++){
          const x=a+(b-a)*rnd(),z=d+(rnd()-.5)*radio
          if(j%3)g.verde.mata(x,.59,z,.22+rnd()*.25,{paja:j%2&&'verde'})
          else if(j%2)g.verde.vaso(x,.58,z,.5+rnd()*.35)
          else g.verde.flores(x,.59,z,.25+rnd()*.12,.34,[0xd9b23f,0xc4494a,0xe2dccb][j/6%3|0])
        }
        if(a===b) {
          for(const s of lados){
            caja(a+radio+.046,.361,d+.079*s,.097,.493,.101,blanco)
            caja(a+radio-.012,.598,d+.079*s,.224,.096,.101,blanco)
          }
          tubo(a,1.151,d,.09,1.238,0x948773)
          caja(a,1.961,d,.137,.597,.886,0x797668)
        }
      }
      for(const [s,d] of bancos)for(const k of lados){
        const z=-.385+d*k,base=-.385+(d-.58)*k
        banco(g,s,z,-k)
        for(const m of lados)for(const t of lados){
          const a=s+1.265*m+t*.081
          caja(a,.365,base,.109,.511,.215,blanco)
          caja(a,.597,base,.108,.093,.319,blanco)
        }
      }
      for(const [s,d] of troncos) {
        caja(s,.125,d,.84,.039,.86,0x907651)
        for(const k of lados){
          caja(s+.449*k,.149,d,.087,.111,.981,0xeee4c9)
          caja(s,.149,d+.454*k,.878,.114,.082,0xe1d4bc)
        }
      }
      for(const [s,d] of faroles)farol(g,s,d)
      // Pavimento de baldosas, juntas transversales y bordillo.
      for(let i=1;i<75;i+=1.379){
        const a=i<4?3.7:4.5+i*.022
        caja(i,.126,.12,.016,.008,2*a,0x9c8d79)
      }
      for(const k of lados){
        const d=k<0?-4.82:5.22,e=k<0?-5.92:7.08
        viga([3,.104,d],[73.716,.104,e],.162,0xd5cabb)
      }
      rocalla(g)
      senal(g,77.271,-.232,.075)
    }
  }
}

const origen=[-484.7,130.27,.067]
export function paseoVillarroel(conjunto,banco,farol,jardin){
  conjunto(...origen,recorrido(banco,farol,jardin))
}

export function paseantesVillarroel(people,open,add) {
  const [a,b,angulo]=origen
  for(const [s,d,alcance] of [[3.774,1.91,.683],[9.813,-3.083,1.576],[22.921,2.966,.909],
    [35.613,2.885,0],[43.866,-2.613,.861],[48.156,3.727,0],[52.634,-4.139,1.161],[67.482,2.791,.928]]){
    const x=a+s*cos(angulo)-d*sin(angulo),z=b+s*sin(angulo)+d*cos(angulo)
    if(![-1,-.5,0,.5,1].every(t=>open(x+alcance*t*cos(angulo),z+alcance*t*sin(angulo),false)))continue
    if(people.some(p=>(p.x-x)**2+(p.z-z)**2<(p.reach+.82+alcance)**2)) continue
    add(x,.138,z,PI/2-angulo+(s>41?PI:0),{local:true,reach:alcance,shopping:s<41})
  }
}
