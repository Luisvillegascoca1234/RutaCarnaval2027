import { ventana } from './carpinteria'
import { cal, garabato, lados, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { calamina, saliente } from './rodriguezPiezas'

const nogal=0x6d472f,rojo=0xa1493b,hierro=0x403d38,verde=0x639345

function franjaDeMenta(g,detalle){
  const {W,H,box,panel,band,quad}=g
  if(!detalle){
    band(1.711,3.223,.021,0xd4d4c5)
    band(.741,1.222,.043,0xa9302f)
    for(const y of [2.612,2.838,3.056])band(y,.052,.063,0x949490)
    band(3.214,.119,.192,0xa69a84)
    const at=(x,t)=>[x,3.601-t*.574,.027+t*.958]
    quad(at(0,0),at(W,0),at(W,1),at(0,1),0x958872)
    box(W/2,3.027,.955,W,.1,.124,nogal)
    band(6.449,.096,.142,0x97b298)
    band(9.024,.178,.197,cal)
    band(H-.376,.759,.091,0xb2785b)
    g.mosaico(W/2,H-.367,.112,W,.736,0xe7aa86,'ladrillo',2.174,1.568)
    for(const f of [.027,.973])box(W*f,H+.258,-.022,.029,.617,.029,hierro)
  }else{
    for(let i=0;i<28;i++){
      const x=W*(i+.5)/28
      quad([x-.019,3.62,.027],[x+.019,3.62,.027],[x+.019,3.045,.985],[x-.019,3.045,.985],0xbdb79f)
    }
    const puntos=[[.169,6.173],[.384,5.938],[.496,6.158],[.586,5.955],[.677,6.168],[.796,6.084]]
    for(let i=1;i<puntos.length;i++){
      const [a,b]=puntos[i-1],[u,v]=puntos[i]
      g.line(a*W,b,u*W,v,.062,.114,cal)
    }
    g.ring(.487*W,6.257,.092,.001,.001,.091,cal)
    cajaLuz(g,W*.941,1.482,.124)
  }
  const x=.428*W
  vano(g,detalle,x,W*.699,2.416,hierro,'cortinaMetal',0xa4acb2,.088)
  if(detalle){
    g.grille(x,1.368,.205,W*.774,2.411,.178,hierro)
    for(let j=0;j<14;j++)panel(x+(j/13-.5)*W*.767,1.366,.214,.028,2.412,hierro)
    panel(x,1.256,.106,.726,.316,0xb86d53,'afiches')
  }
  for(const [y,b,t] of [[4.801,.615,'cristal'],[7.844,.556,'visillo']]){
    ventana(g,detalle,.482*W,y,b*W,1.329,0x315745,t,.047,3)
    if(!detalle)box(.482*W,y+.733,.135,b*W+.098,.097,.273,0x9eac7d)
    else for(const f of [-.158,.158])panel(.482*W+f*W,y,.157,.029,1.332,cal)
  }
}

function ayniStudios(g,detalle){
  const {W,H,box,panel,band,label}=g
  const a=W*.164,b=W*.465,u=W*.814
  calamina(g,detalle,0x938c7b,0xb3ae95,3.53,1.463,.539)
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xe6dcc7,'estuco',2.317,1.974)
    zocalo(g,.912,0x998771)
    band(1.053,.104,.128,0xbaa687)
    band(3.771,.083,.214,0xdacab0)
    band(3.902,.199,.168,0xc5b596)
    band(H-.147,.165,.369,0xc7bca7)
    box(.167*W,3.079,.226,1.998,1.492,.223,cal)
    // Antiguo ángulo del taller, con la ventana de madera cerrada.
    panel(u,2.243,.071,1.432,2.101,0x9b483b)
    box(u,1.141,.119,1.589,.121,.232,0xaa9473)
    box(W*.412,H+1.263,-4.819,W*.59,1.071,2.217,0xb37054)
    g.mosaico(W*.412,H+1.272,-3.684,W*.581,1.048,0xdb9c7c,'ladrillo',2.141,1.362)
    panel(W*.408,H+1.48,-3.662,W*.249,.282,0x66574a,'cristal')
    g.round(W*.41,H+1.807,H+2.763,-4.73,.576,0x455051,.543,13)
    g.round(W*.41,H+2.763,H+2.946,-4.73,.574,0x5d5e54,.247,13)
  }else{
    for(const f of [.257,.319])cajaLuz(g,W*f,1.658,.105)
    cajaLuz(g,.042*W,1.452,.094)
    box(.062,H*.5,.169,.079,H,.083,nogal)
    for(let j=0;j<13;j++)box(W*(j+.5)/13,4.155,.126,.117,.265,.261,0xc7b08b)
    for(const f of [.09,.19,.285])box(W*f,3.941,.171,.031,.338,.027,hierro)
    label('AYNI',a,3.273,.344,1.519,.674,verde)
    label('STUDIOS',a,2.695,.346,1.671,.225,verde)
    for(let j=0;j<8;j++){
      const p=i=>[a-.858+i*.214,2.822+.237*Math.sin(Math.PI*i/8)]
      g.line(...p(j),...p(j+1),.354,.077,verde)
    }
    for(let j=0;j<6;j++)g.line(a+.479,3.566,a+.504+(j-2.5)*.085,3.798-Math.abs(j-2.5)*.047,.361,.047,verde)
    g.line(a-.48,3.671,a+.564,2.542,.363,.033,0x49583b)
    g.ring(.614*W,2.362,.054,0,0,.228,0x365581)
    label('tigo',.614*W,2.363,.067,.365,.138,cal)
    panel(.617*W,1.771,.071,.436,.431,0xe1c8ae,'afiches')
    for(let i=0;i<9;i++)panel(u+(i-4)*.153,2.205,.099,.038,2.009,0x873f36)
    for(const y of [1.268,1.917,3.141])box(u,y,.13,1.416,.071,.073,rojo)
    garabato(g,.233*W,.348*W,1.088,0x925a77,.176)
    saliente(g,.142,2.874,.351,.38,rojo,t=>t.ring(t.W/2,2.874,.01,.126,.125,.024,cal))
    for(const j of lados)box(u+j*.741,2.415,.075,.077,2.363,.168,0xc6b594)
  }
  for(const [x,ancho] of [[a,.964],[b,1.218]]){
    if(!detalle){
      panel(x,1.783,.079,ancho+.14,3.228,0x513d31)
      box(x,1.641,.093,ancho,2.974,.083,rojo)
      panel(x,3.206,.114,ancho,.291,0x453d33,'cristal')
    }else{
      for(const s of lados)for(const y of [.899,2.282]){
        g.frame(x+.247*ancho*s,y,.164,ancho*.397,1.222,0x874235,.038,.068)
      }
      box(x,1.752,.137,.059,3.207,.079,rojo)
      box(x+.11,1.124,.169,.039,.174,.053,0xb19158)
    }
  }
}
export const casasDeAyni={franjaDeMenta,ayniStudios}
