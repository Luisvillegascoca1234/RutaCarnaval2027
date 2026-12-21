import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { colgante, cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { lados,vano,zocalo } from './potosiNorteCasas'

const turquesa=0x419087, azul=0x153566, cal=0xf2ecd8, nogal=0x714431, sombra=0x292829

function fajasCarmesies(g,detalle){
  const {W,H,panel,box}=g
  if(!detalle){
    g.mosaico(W/2,.567,.013,W,.862,0xad7761,'piedra',2.18,1.731)
    g.band(3.749,.147,.124,cal)
    g.band(H-.078,.176,.226,cal)
    for(const f of [.241,.694])panel(W*f,6.895,.023,W*.276,6.262,cal)
  }
  for(const y of [5.244,8.478])for(const f of [.241,.694])
    ventana(g,detalle,W*f,y,1.322,1.188,cal,'visillo',.056,3)
  for(const [f,b] of [[.282,1.928],[.846,1.083]]){
    vano(g,detalle,W*f,b,2.973,cal,'metal',0xf3eee4,.048)
    if(detalle){
      const n=Math.round(b/.128)
      panel(W*f,1.378,.081,b-.04,2.364,0xdedcd2)
      for(let i=1;i<n;i++)box(W*f+b*(i/n-.5),1.378,.092,.025,2.361,.036,cal)
      for(const y of [.396,2.401,2.614])box(W*f,y,.123,b,.074,.046,cal)
    }
    if(detalle)for(let i=0;i<Math.floor(b/.29);i++)panel(W*f-b/2+i*.29+.231,2.849,.124,.217,.301,0x574f4b)
  }
  ventana(g,detalle,W*.593,2.406,1.071,1.251,cal,'cristal',.054,4)
  if(detalle){
    rejas(g,W*.593,2.406,.157,1.087,1.217,cal)
    cajaLuz(g,W*.481,1.701)
    box(W*.073,H/2,.106,.106,H,.121,0xd3c2ae)
  }
}

function cristal(g,detalle,x,b,y,h,d,n,tipo='cortina'){
  const {panel}=g
  if(!detalle){
    panel(x,y,d,b+.064,h+.08,sombra)
    panel(x,y,d+.018,b,h,0xd6c1b1,tipo)
  }else{
    for(let i=0;i<=n;i++)panel(x+b*(i/n-.5),y,d+.059,.043,h+.062,sombra)
    panel(x,y+h*.281,d+.074,b,.055,sombra)
  }
}

function puestoDeBebidas(g,detalle){
  const {W,box,panel,label}=g
  const a=W*.876
  if(!detalle){
    panel(a,1.768,.064,2.067,2.827,0xcab293,'abarrotes')
    panel(a,2.964,.108,2.099,.407,0x008852)
    panel(W*.963,1.752,.096,W*.073,2.816,0xb02d23)
    return
  }
  for(let j=0;j<4;j++)label('MALTÍN',a-.789+.526*j,2.93,.121,.473,.126,0xffca38,0,.077)
  for(let j=0;j<6;j++){
    const x=W-.223-(j%2)*.417,y=2.869-Math.floor(j/2)*.64
    panel(x,y,.114,.403,.61,0xb42726)
    label('Fridosa',x,y+.197,.127,.371,.093,cal)
    panel(x,y-.077,.124,.35,.337,0xf9bd6d,'gastronomia')
  }
  box(a,.59,.29,1.527,.898,.539,0xc7bfac)
  panel(a,.598,.581,1.471,.749,0xbccad9,'abarrotes')
  // Sombrilla y carrito en el vano del quiosco.
  box(a-.324,1.139,.571,.047,1.952,.052,0x575752)
  const punto=i=>[a-.324+.747*Math.cos(i*Math.PI/6),1.983,.623+.561*Math.sin(i*Math.PI/6)]
  for(let i=0;i<12;i++){
    const p=punto(i),q=punto(i+1),c=i%3?0xeceae1:0x6a9abb
    const punta=[a-.324,2.309,.623]
    g.quad(p,q,punta,punta,c)
    g.quad(p,q,[q[0],1.866,q[2]],[p[0],1.866,p[2]],c)
  }
}

function laboratorioSoria(g,detalle){
  const {W,H,box,panel}=g
  const base=3.55, paso=3.047
  for(const [i,[a,b,d,n]] of [[.049,.255,.773,3],[.255,.392,.304,2],[.392,.575,.563,2],[.575,.766,.303,2],[.766,.951,.784,3]].entries()){
    const x=W*(a+b)/2, w=W*(b-a), h=base+n*paso
    if(!detalle){
      box(x,(h+base)/2,d/2,w,h-base,d,i%2?cal:turquesa)
      box(x,h+.181,d/2,w,.431,d+.056,i%2?cal:turquesa)
      if(n===3)box(x,h+.454,d/2,w+.126,.127,d+.268,cal)
    }
    for(let j=0;j<n;j++){
      const y=base+.689+paso*j
      cristal(g,detalle,x,w-.066,y+1.114,2.176,d+.035,3,j===0?'cristal':'visillo')
      if(!detalle){
        box(x,y-.015,d+.03,w,.086,.098,0xcccfbd)
        box(x,y-.249,d+.039,w,.139,.078,cal)
      }
      // Pequeños retornos de vidrio de cada mirador.
      if(i%2===0)for(const s of lados){
        const u=x+s*w/2
        const f=g.plano(u,d-.134+s*.135,u,d-.134-s*.135)
        cristal(f,detalle,f.W/2,f.W,y+1.114,2.176,.018,1)
      }
    }
  }
  if(!detalle){
    for(const s of lados)box(W*(.5+s*.475),H/2,.301,W*.051,H,.63,cal)
    box(W*.507,7.218,.624,.312,6.988,.263,cal)
    box(W*.5,H-.379,.243,W*.49,.782,.728,cal)
    box(W*.196,.256,.293,W*.293,.224,.616,0xc1bdb2)
  }
  cristal(g,detalle,W*.141,W*.166,1.754,2.876,.055,2,'cristal')
  cristal(g,detalle,W*.326,W*.183,1.737,2.913,.056,2,'cristal')
  cristal(g,detalle,W*.482,W*.102,2.089,2.079,.053,1,'visillo')
  vano(g,detalle,W*.658,W*.22,3.057,0x364c55,'metal',0x5797a8)
  puestoDeBebidas(g,detalle)
  if(!detalle)return
  for(let j=0;j<31;j++)panel(W*(.55+j*.0072),1.68,.121,.032,3,0x426775)
  panel(W*.721,1.275,.135,.816,2.22,0x353f43)
  panel(W*.721,1.206,.149,.749,2.026,0x73a1aa,'metal')
  colgante(g,W*.542,3.959,2.098,.762,azul,(f,x,y,d)=>{
    f.panel(x-.839,y,d,.389,.721,cal)
    f.line(x-.943,y+.215,x-.775,y-.114,d+.021,.047,azul)
    f.panel(x-.842,y-.164,d+.023,.226,.043,azul)
    f.label('LABORATORIO DE',x+.196,y+.138,d,1.492,.123,cal)
    f.label('ANATOMÍA PATOLÓGICA',x+.196,y-.094,d,1.534,.114,cal)
    f.panel(x+.227,y-.236,d,1.338,.018,0xaea05f)
  },.773)
}

function azulejosVerdesSoria(g,detalle){
  const {W,H,box,panel}=g
  const verde=0x1a5a42
  if(!detalle){
    g.mosaico(W/2,1.721,.038,W,3.26,verde,'azulejos',2.119,2.146)
    g.band(3.298,.211,.394,0xe3d7be)
    box(W*.497,5.035,.382,W*.273,3.654,.791,g.p.color)
    for(let i=0;i<=32;i++)panel(W*i/32,1.743,.041,.009,3.201,0xb6ad74)
  }
  const x=.244*W
  cristal(g,detalle,x,2.346,1.671,2.843,.087,4)
  ventana(g,detalle,W*.816,1.878,1.473,1.327,nogal,'visillo',.091,3)
  puertaVieja(g,detalle,W*.542,1.487,2.753,0x9a663b,.088,4)
  for(const f of [.199,.481,.806])ventana(g,detalle,W*f,5.412,f===.481?1.577:1.982,2.118,0xac8158,'visillo',f===.481?.819:.069,3)
  if(detalle){
    for(const [a,b,y,h] of [[x,2.373,1.67,2.843],[W*.816,1.484,1.878,1.348]]){
      rejas(g,a,y,.214,b,h,sombra)
      g.grille(a,y,.229,b,h,.587,sombra)
    }
    for(const s of lados)box(W*.542+s*.262,.182,.341,.653,.163,.581,0xc7c3b8)
    cajaLuz(g,W*.438,2.213,.152)
  }
}

function ventanasDelCedro(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,1.132,0x98533e,'cemento')
    box(W/2,H-.132,.11,W,.218,.453,0xaf6c48)
  }
  for(const [x,b,y] of [[W*.354,W*.535,2.246],[W*.497,W*.823,5.419]]){
    ventana(g,detalle,x,y,b,1.38,0x893931,'visillo',.053,6)
    if(detalle)for(const s of lados)g.panel(x,y+.247*s,.134,b,.04,0x85332c)
  }
  puertaVieja(g,detalle,W*.847,1.065,2.87,0x985332)
  if(detalle)for(let j=0;j<2;j++)cajaLuz(g,W*.655,1.627+j*.521)
}

export const vecinosDelLaboratorio={ fajasCarmesies,laboratorioSoria,azulejosVerdesSoria,ventanasDelCedro }
