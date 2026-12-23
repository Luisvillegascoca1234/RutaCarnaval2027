import { desconches } from './desconche'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cal, garabato, hierro, lados, zocalo } from './potosiNorteCasas'
import { letrasVerticales } from './potosiCasas'

const lapiz=0x52586c, azul=0x27538d, mar=0x258496, rojo=0xc63734
const dorado=0xf8db55, granito=0x978b7c, papel=0xece5df

function ventanaClavada(g,detalle){
  const {W,H,band,panel,box,r}=g
  const x=.191*W
  if(!detalle){
    g.mosaico(.5*W,H/2,.009,W,H,0xc8b9a4,'estuco',2.793,2.081)
    zocalo(g,.632,granito,'piedra',.017)
    band(3.764,.103,.139,0xc5b9a3)
    band(H-.033,.081,.232,0xbfb298)
    panel(x,1.917,.049,1.582,1.722,0x463a31)
    for(let j=0;j<6;j++)panel(x+(j-2.5)*.239,1.926,.062,.235,1.594,j%2?0x9a8277:0x897560,'madera')
    box(W*.303,4.616,.069,.224,1.745,.159,0xe8d8c2)
    panel(W*.616,1.524,.078,1.374,2.732,0x984133,'madera')
    panel(W*.616,2.954,.077,1.379,.321,hierro)
    return
  }
  for(const y of [1.082,1.752,2.739])box(x,y,.099,1.54,.061,.055,0x795b48)
  for(let j=0;j<7;j++){
    box(W*.616+(j-3)*.196,2.942,.106,.029,.328,.047,0x92816a)
    panel(x-.616+j*.206,1.758,.128,.036,.026,0x433a32)
  }
  // Islas de cal que subsisten bajo el remate y en el paño ciego.
  for(const [a,b,h] of [[0,W,3.706],[.739*W,W,3.203],[0,.352*W,1.002]]){
    const n=Math.ceil((b-a)/.126)
    let y=h-r()*.199
    for(let j=0;j<n;j++){
      const v=Math.min(h-.024,Math.max(h-.616,y+.366*(r()-.532)))
      const u=a+(b-a)*j/n,w=a+(b-a)*(j+1)/n
      g.quad([u,h,.03],[w,h,.03],[w,v,.03],[u,y,.03],0xe7dbce)
      g.line(u,y,w,v,.035,.017,granito)
      y=v
    }
  }
  panel(.58*W+.2,1.63,.087,.33,.46,0xe5dccb,'afiches')
  garabato(g,.793*W,.933*W,1.18,0x887762,.035)
  g.line(.786*W,H-.012,.991*W,3.114,.065,.026,lapiz)
}

// Dos cajas de luz en cuña, cada una con texto hacia ambos sentidos
// de marcha. El anuncio de las resmas va en la pared entre las dos.
function cuna(g,x,b,y,color,pintar){
  const pico=.518
  for(const s of lados){
    const a=x+s*b/2
    const t=s<0?g.plano(a,.051,x,pico):g.plano(x,pico,a,.051)
    t.box(t.W/2,y,0,t.W,1.087,.052,color)
    const d=.042
    pintar(t,t.W/2,y,d)
    for(const h of [y-.549,y+.549]){
      g.quad([x,h,pico],[a,h,.051],[x,h,.051],[x,h,pico],lapiz)
      t.box(t.W/2,h,.024,t.W,.035,.047,lapiz)
    }
  }
}

function tecnycopy(g,detalle){
  const {W,H,box,panel,label}=g
  const x=.498*W
  puertaVieja(g,detalle,.137*W,1.319,2.627,0xab8155,.053,3)
  puertaVieja(g,detalle,.846*W,1.676,2.784,0xbd8c59,.061,3)
  for(const [f,b] of [[.089,.868],[.358,.464],[.475,.946],[.628,.466],[.855,.623]]){
    ventana(g,detalle,W*f,4.959,b,1.246,0x706153,'visillo',.038,b>.783?2:1)
  }
  if(!detalle){
    g.mosaico(W*.5,1.998,.017,W,3.982,papel,'estuco',3.471,2.164)
    zocalo(g,.613,0x9c9381,'piedra',.028)
    for(const [f,b] of [[.094,.173],[.513,.412],[.86,.11]])box(W*f,5.726,.122,W*b,.086,.239,granito)
    for(const f of [.178,.825])box(W*f,6.41,.042,.046,1.384,.102,granito)
    box(.417*W,1.569,.048,1.346,2.841,.093,hierro)
    panel(.417*W,1.594,.103,1.248,2.74,0xbcc2bb,'libros')
    panel(.635*W,2.858,.056,.181*W,1.938,0x4777ac)
    panel(W-.289,2.101,.062,.578,3.426,0xd97836)
    box(W*.694,5.384,.127,W*.293,.581,.169,0xd9534c)
    return
  }
  g.frame(.417*W,1.58,.184,1.209,2.679,0xc5c5bf,.061,.069)
  box(.419*W,1.597,.179,.047,2.622,.054,0xd6d3c6)
  panel(x-.328,1.269,.164,.559,1.676,0xe8dccd,'afiches')
  label('TECNYCOPY',W*.694,5.426,.227,W*.239,.284,cal)
  label('MADISON',W*.616,5.209,.228,.514,.061,dorado)
  label('STAR',.104*W,3.341,.068,.723,.129,lapiz)
  label('TOP',.264*W,3.369,.061,1.103,.431,0xb38b7b)
  g.ring(.274*W,2.65,.064,.002,.002,.299,0x5a7b98,19)
  for(let i=-2;i<3;i++)panel(.274*W,2.65+.078*i,.068,.543,.015,papel)
  label('MINOLTA',.275*W,2.173,.074,1.032,.165,lapiz)
  for(const [i,s] of ['VENTA DE EQUIPOS','SERVICIO TÉCNICO','REPUESTOS','FOTOCOPIADORAS'].entries())
    label(s,.273*W,1.867-i*.148,.068,1.097,.095,lapiz)
  cuna(g,x-.601,W*.241,3.519,mar,(t,a,y,d)=>{
    t.label('TECNYCOPY',a,y+.322,d,.911,.166,cal)
    t.label('FOTOCOPIADORAS',a,y+.144,d,.885,.071,dorado)
    t.panel(a,y-.16,d,.764,.433,0xc2e2df,'oficina')
    t.label('VENTA Y SERVICIO',a,y-.451,d,.81,.077,cal)
  })
  cuna(g,W*.841,W*.235,3.512,dorado,(t,a,y,d)=>{
    t.label('TOP',a,y+.31,d,.796,.273,azul)
    t.panel(a,y+.057,d,.927,.176,rojo)
    t.label('LÍDER',a,y+.065,d+.006,.68,.14,cal)
    t.label('TECNYCOPY',a,y-.129,d,.913,.134,azul,0,.083)
    t.label('VENTA DE PAPEL',a,y-.384,d,.842,.069,lapiz)
  })
  const a=.634*W
  label('TOP',a-.143,3.17,.077,1.101,.436,cal,0,.741)
  g.quad([a-.65,2.434,.065],[a+.608,3.612,.065],[a+.641,3.052,.065],[a-.39,2.018,.065],rojo)
  label('LÍDER',a+.044,2.741,.092,1.331,.284,cal,0,.731)
  label('TOP',a,1.511,.07,1.199,.422,0x758eaa)
  label('REGATA',a,1.078,.072,.786,.143,0x45715d)
  letrasVerticales(g,'MADISON',W-.289,2.458,.081,2.715,.457)
  panel(W-.278,.77,.114,.523,.621,cal,'afiches')
}

export const imprentaDeLaSeis={ventanaClavada,tecnycopy}
