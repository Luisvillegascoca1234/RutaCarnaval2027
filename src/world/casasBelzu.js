import {ventana} from './carpinteria'
import {rejas} from './edificiosPagador'
import {miradorCurvo} from './edificiosOctubre'
import {vano,zocalo} from './potosiNorteCasas'
import {toldo} from './localesCentro'


const cal=0xf1ecdf, arena=0xdabe90, hierro=0x453b35
const verde=0x27695b, oro=0xb27d3a, lados=[-1,1]
const madera=0x784832
function portadaBelzu(g,detalle) {
  const {W,H,box,band,panel,line,ring,quad}=g
  const x=W*.226
  if(!detalle){
    band(.726,1.236,.089,verde)
    band(1.298,.131,.129,0x366f62)
    band(H-.69,.219,.157,cal)
    band(H-.243,.169,.332,cal)
    band(H-.061,.231,.447,verde)
    for(const a of [W*.595,W*.755]){
      panel(a,3.157,.066,1.835,4.111,verde)
      panel(a,3.095,.091,1.108,2.847,0xdfb770,'madera')
      box(a,1.672,.162,1.316,.13,.236,verde)
    }
  }else{
    for(let i=0;i<27;i++)box(W*(i+.5)/27,H-.449,.168,.219,.159,.178,0xe0ceaf)
    for(const a of [W*.595,W*.755])rejas(g,a,3.108,.152,1.135,2.879,hierro)
  }
  for(const a of [x,W-.873]){
    const b=a===x?1.432:1.206
    vano(g,detalle,a,b,3.416,oro,'madera',0xfbe5ab,.173)
    if(!detalle){
      panel(a,3.825,.154,b,.576,0xcfb286,'cristal')
      for(const s of lados)box(a+s*(b/2+.139),2.376,.107,.269,4.396,.131,verde)
      box(a,4.115,.159,b,.094,.177,oro)
    }else{
      for(const s of lados)panel(a+s*b*.176,3.847,.186,.048,.519,oro)
    }
  }
  if(!detalle){
    box(x,4.832,.225,3.229,.231,.519,0x79766a)
    quad([x-1.506,4.941,.453],[x+1.506,4.941,.453],[x,5.887,.43],[x,5.887,.43],0x85959e)
    for(const s of lados){
      line(x+s*1.61,4.927,x,5.955,.47,.147,cal)
      box(x+s*.963,4.415,.189,.252,.746,.227,0xc3b798)
    }
  }else{
    for(const s of lados){
      ring(x+s*.963,4.496,.313,.089,.128,.042,cal)
      for(let k=0;k<3;k++)box(x+s*.963,4.223-.064*k,.257,.305,.044,.132,cal)
    }
    ring(x,5.307,.51,.274,.229,.058,cal,16)
    ring(x,4.451,.159,.249,.172,.043,arena)
    for(const s of lados)line(x,4.263,x+s*.279,4.402,.168,.042,arena)
  }
}

function heladosBelzu(g,detalle){
  const {W,H,panel,box,label,p}=g
  const giro=p.ochava, lateral=p.calle==='LA PAZ'
  const n=giro?1:lateral?2:3,paso=W/n
  if(!detalle){
    const m=Math.ceil(W/2.769)
    for(let i=0;i<m;i++){
      const x=(i+.5)*W/m
      for(let j=0;j<5;j++)panel(x,(j+.5)*H/5,.016,W/m,H/5,j<2?0xd0c8c3:0xf9eae3,'ladrillo')
      panel(x,1.171,.029,W/m,2.189,0x75909c,'azulejos')
      if(lateral||giro)panel(x,3.207,.029,W/m,1.984,0x7c949d,'azulejos')
    }
    for(const y of [4.486,7.671])g.band(y,.274,.212,0x978774)
    for(let i=0;i<n;i++){
      const x=(i+.5)*paso
      panel(x,3.878,.04,paso-.362,.758,0xb0b0a9,'cristal')
      box(x,4.311,.186,paso-.107,.201,.468,0x857462)
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*paso
    if(detalle)rejas(g,x,3.873,.072,paso-.374,.746,hierro)
    for(const y of [6.227,9.342])ventana(g,detalle,x,y,Math.min(paso*.754,3.014),1.231,madera,'cortina',.061,4)
  }
  if(giro||lateral){
    for(let i=0;i<n;i++)vano(g,detalle,(i+.5)*paso,1.284,2.637,madera,'ropa',0x997b72,.057)
    return
  }
  vano(g,detalle,W*.17,3.338,2.928,hierro,'cochera',0x69899c,.063)
  vano(g,detalle,W*.414,1.177,2.582,0x72614a,'madera',0xb6a08c,.063)
  for(const f of [.621,.859])vano(g,detalle,W*f,1.579,2.587,0x79583f,'abarrotes',0xbcb3a5,.068)
  if(detalle){
    panel(W*.859,3.171,.234,2.331,.806,0x3f6492)
    label('HELADOS',W*.859,3.251,.245,1.91,.347,0xffe69a)
    label('690',W*.414,3.017,.074,.73,.228,hierro)
  }
}

function ocreBelzu(g,detalle){
  const {W,H,box,panel,arch}=g,x=W*.584
  if(!detalle){
    zocalo(g,.826,0xc6945f,'cemento')
    for(const y of [.767,3.798,6.647])g.band(y,.105,.119,0xe1bc85)
    box(W*.758,9.762,-2.873,W*.488,6.391,5.889,0xe6c382)
    box(W*.737,9.429,.389,W*.502,.134,1.573,arena)
    arch(x,2.665,.233,.616,.462,.105,cal,0x594434)
    for(const f of [.071,.437,.551,.912])for(let k=0;k<6;k++)box(f*W,4.048+k*.463,.109,.68,.431,.201,0xdfb36e)
    for(const a of [W*.641,W*.853]){
      arch(a,11.93,.229,.618,.597,.121,cal,0x485363)
      panel(a,11.524,.194,1.238,.811,0xc6cbbe,'cristal')
    }
  }else g.railing(W*.256,H+.015,.187,W*.49,.872,hierro,true)
  miradorCurvo(g,detalle,W*.504,W-.104,H,2.619,1.012,arena,'visillo',.738)
  vano(g,detalle,x,1.174,2.459,cal,'madera',cal,.112)
  vano(g,detalle,W*.836,2.716,2.857,cal,'cochera',0x8b4235,.082)
  for(const [a,y] of [[W*.26,1.978],[W*.265,5.071],[W*.74,5.071]]){
    ventana(g,detalle,a,y,2.436,1.561,cal,'cortina',.105,5)
    if(detalle)rejas(g,a,y,.221,2.452,1.569,cal)
  }
}

function rojaBelzu(g,detalle){
  const {W,H,box,panel}=g
  const dorado=0xe6ab5a
  if(!detalle){
    for(const y of [1.071,2.376,3.763,H-.068])g.band(y,.133,.046,dorado)
    for(const x of [W*.041,W*.26,W*.511,W*.743,W*.941]){
      for(const y of [1.722,2.997,5.396])panel(x,y,.061,.128,y>4?1.566:.644,dorado)
    }
    zocalo(g,.946,0x924739,'estuco')
  }
  for(let j=0;j<4;j++){
    ventana(g,detalle,W*(.147+j*.227),5.277,1.559,1.412,cal,'cortina',.089,3)
  }
  ventana(g,detalle,.386*W,2.122,1.51,1.965,dorado,'visillo',.093,3)
  if(detalle)rejas(g,.386*W,2.122,.23,1.51,1.965,cal)
  vano(g,detalle,.137*W,1.396,2.882,arena,'madera',0xeee6da,.121)
  vano(g,detalle,.823*W,2.367,3.139,cal,'cochera',cal,.109)
  if(!detalle)for(const x of [.137*W,.823*W])box(x,3.201,.214,2.212,.086,.369,0x79705f)
}

function turquesaBelzu(g,detalle){
  const {W,H,box}=g
  if(!detalle){
    box(W/2,(H+3.114)/2,.326,W,H-3.114,.711,0x559a90)
    box(W/2,H-.101,.497,W,.154,1.127,0xe2ba72)
    box(W/2,1.552,.048,W,3.082,.131,arena)
  }
  for(const f of [.314,.757])ventana(g,detalle,W*f,5.313,f<.5?2.391:1.858,1.612,madera,'cristal',.737,4)
  ventana(g,detalle,W*.666,2.089,1.062,1.371,madera,'visillo',.151,2)
  vano(g,detalle,W*.271,2.947,2.869,oro,'madera',0xfadead,.153)
  vano(g,detalle,W*.875,.986,2.822,oro,'madera',0xffddb1,.154)
  if(detalle)for(const s of lados)for(let k=0;k<7;k++){
    const a=W*.267,b=.217+k*.164
    g.line(a,.39+k*.187,a+s*b,1.221+k*.126,.211,.027,0x724433)
  }
}

export const casasBelzu={portadaBelzu,heladosBelzu,ocreBelzu,rojaBelzu,turquesaBelzu,bordadosVeloz,aleroBelzu,cuartosBelzu,balconBelzu}

function bordadosVeloz(g,detalle){
  const {W,panel,label,box}=g
  if(!detalle){
    zocalo(g,.832,0xb4997b)
    g.band(4.162,.188,.117,0xbca98c)
    panel(W/2,2.418,.039,W-.167,3.061,cal,'estuco')
    panel(W/2,1.367,.063,1.384,2.476,0x8e6e66,'ropa')
    box(W/2,.182,.164,1.461,.167,.373,0xa29985)
    toldo(g,W/2,2.996,2.443,0xc88459,false,1.174)
  }else{
    for(const [titulo,y,h] of [['BORDADOS',3.773,.32],['VELOZ',3.309,.471]]){
      label(titulo,W*.5,y,.064,W*.887,h,0x564535)
      label(titulo,W*.5,y+.011,.067,W*.844,h*.848,0xe6d572)
    }
    for(const s of lados){
      panel(W/2+s*.858,2.122,.068,.309,.869,0xeecf79,'ropa')
      box(W/2+s*1.092,2.523,.567,.043,.047,1.244,hierro,-.375)
    }
  }
}

function aleroBelzu(g,detalle){
  const {W,H,box}=g
  if(!detalle)zocalo(g,1.147,0xc3b5a0)
  if(!detalle){
    box(W/2,H+.029,-3.682,W,.089,7.41,0x897b6a)
    for(let j=0;j<4;j++)box(W*(.662+j*.086),H-.228,.333,W*.087,.097,1.911,j?0x8a6044:0x8e8d82,.364)
  }else for(let i=0;i<42;i++)box(W*.624+.069*i,H-.179,.332,.026,.027,1.902,0xb39a7b,.361)
  vano(g,detalle,W*.774,1.278,2.508,0x8f7053,'cortinaMetal',0xa96d5d)
}


function cuartosBelzu(g,detalle){
  const {W,H,box}=g
  const alto=H>6
  if(!detalle)zocalo(g,1.147,0xc3b5a0)
  if(!detalle){
    g.band(H-.065,.114,.189,0xd6c9b7)
    g.band(3.548,.086,.123,0xd1c1a5)
  }
  const n=alto?4:7
  for(let i=0;i<n;i++){
    const x=(i+.5)*W/n
    if(i===0||i===2||!alto&&i===4){
      vano(g,detalle,x,i===2?.987:1.126,2.511,madera,'madera',alto?0xc7947f:0xcbab91)
      if(alto&&!detalle)box(x,.224,.427,1.377,.253,.879,0xb5a291)
    }else{
      ventana(g,detalle,x,2.173,alto?1.56:1.218,1.164,madera,'visillo',.057,3)
      if(detalle)rejas(g,x,2.173,.185,alto?1.56:1.218,1.164,hierro)
    }
    if(alto){
      ventana(g,detalle,x,5.247,1.865,1.228,madera,'cortina',.057,3)
      if(!detalle)box(x-W/n*.452,H/2,.049,.288,H-.223,.109,0xe8d2b4)
    }
  }
}

function balconBelzu(g,detalle) {
  const {W,H,box}=g
  if(!detalle){
    zocalo(g,.761,0x897d70,'cemento')
    box(W/2,5.168,.383,W,3.671,.793,0xdad9ce)
    box(W/2,3.58,.469,W,.314,1.012,0xd6d4c8)
    box(W/2,H,.595,W,.136,1.468,cal,.081)
  }
  for(const x of [W*.221,W*.619]){
    ventana(g,detalle,x,5.448,3.378,1.586,cal,'visillo',.806,5)
    if(detalle){
      for(let j=0;j<29;j++)box(x+(j-14)*.123,4.239,.829,.079,.633,.138,cal)
      for(let j=0;j<7;j++)box(x+(j-3)*.57,H-.137,1.002,.083,.113,.748,0x8e6944)
    }
    vano(g,detalle,x,2.711,2.927,piedraBelzu,'cortinaMetal',cal)
  }
  for(const f of [.036,.437,.806]){
    const x=W*f
    if(!detalle){
      box(x,5.238,.884,.078,3.517,.082,0x89887e)
      box(x,3.411,.491,.078,.082,.829,0x89887e)
      box(x,1.724,.128,.078,3.269,.087,0x89887e)
    }
  }
  vano(g,detalle,.911*W,1.214,2.876,madera,'madera',0xffdbad)
}
const piedraBelzu=0xb5ae9f
