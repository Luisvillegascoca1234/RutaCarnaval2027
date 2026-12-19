import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { caseta, garabato, nogal, vano, zocalo } from './potosiNorteCasas'

const cal=0xeee5d2,madera=0x654535,piedra=0x98826b, hierro=0x44423b
const lados=[-1,1]

function rojaBallivian(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    zocalo(g,.997,0x8e765f)
    band(1.135,.112,.082,cal)
    band(H-.966,.126,.088,0xe5ba7f)
    band(H-.06,.118,.33,0x493737)
    for(const x of [.137,W-.144])box(x,H*.5,.099,.105,H-.222,.12,0x493a32)
    for(const x of [W*.216,W*.526,W*.827])box(x,1.572,.079,x<.4*W?3.341:1.623,2.797,.09,cal)
  }else garabato(g,W*.622,W*.743,1.71,0x987466,.061)
  vano(g,detalle,W*.216,3.103,2.557,hierro,'porton',0x6a5347,.151)
  vano(g,detalle,W*.827,1.389,2.597,cal,'madera',0x8a7064,.147)
  ventana(g,detalle,W*.527,2.042,1.321,1.331,hierro,'visillo',.162,2)
  for(const x of [W*.287,W*.741])ventana(g,detalle,x,4.927,1.949,1.38,cal,'cortina',.091,3)
  if(detalle){
    rejas(g,W*.527,2.042,.257,1.298,1.316,hierro)
    for(const x of [W*.287,W*.741])panel(x,4.569,.178,1.89,.041,cal)
  }
}

function portalBallivian(g,detalle){
  const {W,H,quad,panel,box,line}=g,x=W*.486
  if(!detalle){
    zocalo(g,1.033,0x887158)
    box(x,1.476,.046,2.365,2.945,.129,0xdecba7)
    for(const s of lados){
      const f=x+s*1.454
      quad([x,3.317,.019],[f,2.785,.019],[f,2.745,1.163],[x,3.284,1.163],0x9c393b)
      quad([x,2.751,1.159],[f,2.751,1.159],[x,3.286,1.159],[x,3.286,1.159],0xd6c197)
      line(x,3.329,f,2.785,1.174,.123,cal)
      box(x+s*1.083,1.548,.933,.114,2.551,.129,0x794533)
    }
    panel(W*.51,4.504,.064,W*.681,.766,0xbfc8be,'cristal')
    g.band(H-.081,.143,.289,0x684739)
    for(let j=-1;j<=1;j++)box(x,.249+.111*(1+j),.423-j*.26,2.235,.133,.298,piedra)
  }
  vano(g,detalle,x,1.574,2.574,nogal,'porton',0x6a635a,.176)
}

function cuartosBallivian(g,detalle){
  const {W,H,panel,box}=g
  const n=Math.round(W/1.048)
  if(!detalle){
    zocalo(g,.696,0xb09c84)
    for(let i=0;i<n;i++){
      const x=W*(i+.5)/n
      panel(x,1.714,.026,W/n,2.064,0xd5c293,'estuco')
      box(x,H-.831,.037,W/n,1.542,.121,0xac9980)
      box(x,H-.812,.108,.064,1.532,.084,0x816e56)
    }
    g.band(H-.167,.136,.371,0x77604b)
  }
  for(const a of [.288,.833])vano(g,detalle,W*a,1.289,2.432,0x92775f,'madera',0xa38663,.087)
  ventana(g,detalle,.557*W,1.973,1.263,.994,nogal,'visillo',.081,2)
  if(detalle)rejas(g,.557*W,1.978,.177,1.269,1.018,hierro)
}

function tierraBallivian(g,detalle){
  const {W,H,box,panel,band}=g
  if(!detalle){
    zocalo(g,.763,0x9d8b74)
    band(3.91,.129,.169,0x8f5037)
    band(H-.096,.187,.372,0xe2b389)
    band(H-.307,.123,.232,0xc78451)
    for(const x of [.268,W-.268])box(x,H*.5,.056,.357,H,.121,0xc68452)
    for(let i=0;i<23;i++)box(W*(i+.5)/23,H-.182,.279,.077,.159,.423,madera)
  }else garabato(g,W*.053,W*.236,1.422,0x775548,.043)
  for(let i=0;i<5;i++){
    const x=W*(i+.5)/5
    for(const y of [2.226,5.921]){
      if(y<3&&i===3){
        vano(g,detalle,x,1.577,3.028,madera,'madera',0xdbbba1)
        continue
      }
      if(!detalle){
        panel(x,y,.029,1.741,2.367,0xca906f)
        box(x,y+1.224,.081,2.08,.13,.235,0xd6a27b)
        box(x,y+1.387,.116,1.897,.151,.249,0xe3aa7b)
      }
      ventana(g,detalle,x,y,1.26,2.093,nogal,i%2?'visillo':'cortina',.07)
      if(detalle)rejas(g,x,y,.197,1.244,2.075,hierro)
    }
  }
}

function vidrioBallivian(g,detalle){
  const {W,H,box,panel,frame}=g
  if(!detalle){
    zocalo(g,.779,0x928678)
    box(W/2,5.968,.366,W,H-3.293,.751,0xebe7de)
    box(W*.396,5.985,.821,W*.541,4.012,.177,0x415159)
    box(W*.764,5.821,.703,.244,5.428,.689,0x524e4b)
    for(const y of [3.374,H-.073])box(W/2,y,.538,W,.204,1.066,cal)
  }
  vano(g,detalle,W*.283,3.289,2.872,hierro,'cochera',0x655a51)
  vano(g,detalle,W*.809,1.614,2.929,hierro,'cristal',0x99a09d)
  for(let i=0;i<4;i++){
    const x=W*(.187+i*.139)
    if(!detalle)panel(x,5.944,.938,.132*W,3.87,0xb2c7cc,'espejo')
    else frame(x,5.944,.991,.132*W,3.87,0x363f41,.054,.065)
  }
}

function portonBallivian(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,.71,piedra)
    box(W*.421,2.168,.079,4.167,4.149,.202,cal)
    g.band(H-.459,.947,.143,0xe0c99a)
    g.band(H-.044,.141,.225,0x936449)
  }
  vano(g,detalle,W*.421,3.659,3.748,hierro,'cochera',0x6e6357,.182)
  if(detalle)for(const s of lados)g.line(.421*W-1.786,2.003-s*1.818,.421*W+1.786,2.003+s*1.818,.239,.071,0x423f3c)
}

function tapiaBallivian(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    zocalo(g,.724,0x857565)
    band(H-.762,1.461,.078,0xe3d2ac)
    band(H-.063,.159,.238,0xae7d52)
    for(const x of [.115,.388*W,.839*W,W-.166])box(x,H/2,.099,.196,H,.215,0xcfa570)
    for(let i=0;i<6;i++)panel((i+.5)*W/6,2.323,.009,W/6,2.994,0xca9859,'estuco')
    box(W*.597,4.004,-5.389,13.72,7.986,4.819,0xc68c70)
    box(W*.597,8.092,-5.379,13.841,.214,5.089,0x907c6c)
  }else{
    garabato(g,.38,W*.201,1.512,0x7c5f46,.044)
    garabato(g,W*.559,W*.699,1.373,0x715745,.043)
    for(const x of [W*.207,W*.848]){
      for(const s of lados)panel(x+.287*s,2.215,.046,.43,.619,0xd5c19b,'afiches')
    }
  }
  vano(g,detalle,W*.328,1.546,2.893,0x8d714c,'porton',0x756448)
}

// Caseta abierta, dos muebles cerrados y las tarimas azules del costado
// del 3 de Julio. Se mantienen dentro de la línea de los alcorques.
export function kioscosJulio(g,detalle){
  const {W,box,panel}=g
  const x=.188*W
  caseta(g,detalle,x+2.045,1.01,1.772,0x345f83)
  caseta(g,detalle,x+3.96,.989,1.931,0x396b93)
  if(!detalle){
    box(x,1.205,.29,1.948,2.069,.535,0x244f6f)
    box(x,.717,.541,1.853,1.082,.98,0x285665)
    box(x,2.317,.558,2.221,.143,1.202,0x417ba2,.179)
    for(const a of [x-.867,x+.867])box(a,1.586,.97,.052,1.33,.056,hierro)
    for(const a of [W*.099,W*.294,W*.563,W*.865]){
      box(a,3.177,.276,.061,2.671,.078,0x655441)
      box(a,4.556,.594,.067,.065,.884,0x544a41)
    }
    for(const f of [.097,.416,.572])box(W*f,1.059,.361,1.518,1.749,.758,0x164b88)
  }else{
    for(const f of [.097,.416,.572])for(let i=0;i<12;i++)box(f*W,.299+i*.146,.373,1.567,.056,.831,i%4?0x255699:0x396099)
    panel(x,1.667,.573,1.79,.921,0xffffff,'abarrotes')
    for(const s of lados)for(let j=0;j<5;j++){
      panel(x+.741*s,1.073+j*.238,1.079,.257,.207,[0xea8e2a,0x57934d,0xceb649,0xb43a2e,0x317589][j])
      box(x+s*.492,1.349+j*.188,.836,.168,.173,.147,0xe39e24)
    }
    panel(x,.807,1.043,1.691,.739,0xedca89,'frutas')
  }
}

export const casasBallivian={rojaBallivian,portalBallivian,cuartosBallivian,tierraBallivian,vidrioBallivian,portonBallivian,tapiaBallivian}
