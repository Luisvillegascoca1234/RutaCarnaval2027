import { ventana } from './carpinteria'
import { cubiertaOchava } from './cubiertaOchava'
import { rejas } from './edificiosPagador'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { garabato,lados,vano,zocalo } from './potosiNorteCasas'

const cal=0xf1e8d8, barro=0xaa654a, reja=0xa6a8a0

// La reja horizontal de la esquina tiene un rombo en el centro.
function blancaALaPlaza(g,detalle){
  const {W,H,p,box}=g
  const leon=p.calle==='LEÓN'
  const izq=p.ochava||leon,der=p.ochava||!leon
  cubiertaOchava(g,detalle,izq,der,0x996b53,0x9b826a,{alto:1.077,d:.476,pendiente:.409})
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,p.color,'estuco',3.58,4.012)
    g.mosaico(W/2,.644,.037,W,1.018,0xaaa498,'baldosa',2.068,2.045)
  }
  if(!leon&&!p.ochava)puertaVieja(g,detalle,W*.443,1.194,2.912,0x684737)
  const xs=p.ochava?[.5]:leon?[.142,.425,.686,.895]:[]
  for(const f of xs){
    const x=W*f,b=p.ochava?1.986:1.51
    ventana(g,detalle,x,2.221,b,1.324,0x783833,'madera',.068,4)
    if(detalle){
      for(let i=0;i<5;i++)box(x,1.671+i*.282,.157,b,.036,.052,reja)
      if(p.ochava)for(const s of lados)for(const t of lados)g.line(x+s*.253,2.22,x,2.22+t*.242,.199,.028,reja)
    }
  }
  for(const f of xs.length?xs:[.463]){
    const x=W*f
    ventana(g,detalle,x,5.444,p.ochava?1.837:1.299,1.353,0x6c4033,'visillo',.062,3)
  }
  if(detalle&&!leon)box(W-.051,H/2,.223,.126,H,.147,0x98907e)
}

function puertaEnLaPlata(g,detalle){
  const {W,H,p,box,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,p.color,'estuco',3.613,3.185)
    zocalo(g,.577,0xb68d7a,'cemento',.028)
    g.band(H-.117,.107,.254,cal)
  }
  if(p.ochava){
    vano(g,detalle,W/2,1.653,2.499,0x894c39,'porton',0xbf7259)
    if(detalle){
      cajaLuz(g,.52,1.965,.072)
      box(W/2,2.896,.085,.33,.114,.126,0x395366)
      box(W-.46,2.872,.094,.353,.261,.143,0xb49871)
    }
  }else if(p.tapial){
    if(!detalle)box(W*.816,H+.348,-.219,W*.368,.712,.485,p.color)
    else{
      box(W*.816,H+.731,-.177,W*.371,.085,.983,0xa18b74,-.053)
      garabato(g,W*.31,W*.59,1.267,0x746d69,.048)
      garabato(g,W*.36,W*.68,1.756,0x786763,.048)
    }
  }else{
    ventana(g,detalle,W*.547,1.81,1.624,1.149,0x8a4439,'cortina',.065,4)
    if(detalle){
      rejas(g,W*.547,1.81,.187,1.667,1.168,0x827365)
      panel(W*.738,3.419,.057,1.047,.371,0xbe985a)
      g.line(W*.671,3.419,W*.823,3.419,.068,.09,cal)
      for(const s of lados)g.line(W*.823,3.419,W*.79,3.419+s*.093,.072,.08,cal)
    }
  }
}

function patioDeLosTejados(g,detalle){
  const {W,box,panel}=g
  const pared=3.329, dentro=-4.676
  if(!detalle){
    box(W/2,pared/2,-.167,W,pared,.36,0xede4d7)
    box(W/2,3.756,dentro-4.651,W,7.511,9.302,0xe8ceb6)
    box(.368*W,6.179,dentro+.452,W*.636,2.479,1.35,0xf0d3b2)
    for(const [s,y,d,b,z] of [[.5,7.628,dentro-1.128,1,4.516],[.382,7.911,dentro-.614,.728,5.154],[.342,6.405,dentro+1.016,.661,1.963]]){
      box(s*W,y,d,b*W,.192,z,barro,.067)
      box(s*W,y-.077,d+z/2,b*W,.136,.131,cal)
    }
    box(W*.141,8.316,dentro-1.528,.782,1.694,.793,0xb57858)
    for(const y of [8.918,9.201])box(.141*W,y,dentro-1.528,1.023,.104,1.016,0x92513b)
  }
  ventana(g,detalle,.312*W,5.622,W*.475,1.245,0x553c32,'cortina',dentro+1.143,6)
  for(const s of lados){
    const x=W/2+s*(W/2-1.354),b=2.412
    if(!detalle){
      panel(x,1.579,.025,b,2.954,0x746d60,'metal')
      box(x,3.313,.141,b+.235,.098,1.192,barro,-.199)
    }else for(let j=0;j<16;j++)box(x+b*((j+.5)/16-.5),1.592,.074,.054,2.911,.068,0x9a9180)
  }
  if(detalle){
    cajaLuz(g,2.762,1.497,.067)
    garabato(g,W*.366,W*.712,1.167,0x9f7877,.07)
    for(let j=0;j<54;j++)box(W*(j+.5)/54,pared+.037,-.08,.131,.117,.849,0x99533b,-.052)
  }
}

export const frentesLeonPlata={ blancaALaPlaza,puertaEnLaPlata,patioDeLosTejados }
