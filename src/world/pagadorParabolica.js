import { ventana } from './carpinteria'
import { cal, hierro, lados, nogal, garabato, vano, zocalo } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'
import { calamina } from './rodriguezPiezas'

const arena=0xa79279, teja=0x9f5134, vino=0x873a34, alambre=0x757470

// La cubierta de chapa gris sigue entera por encima de las cinco
// ventanas bajas. Se incrusta en la medianera del edificio de la esquina.
function casaLargaFlores(g,detalle) {
  const {W,H,box,panel}=g
  calamina(g,detalle,0xaaa69f,0x777875,4.575,1.212,.624)
  if(!detalle){
    g.band(H-.169,.156,.326,arena)
    g.band(H-.349,.131,.133,0xc6b492)
    zocalo(g,.454,0xaa967b,'cemento')
    box(.673*W,H+.386,-2.35,.523,1.969,.57,0x85614e)
    box(.673*W,H+1.392,-2.35,.642,.105,.658,0x754d3e)
  }
  for(const k of [.094,.273,.462,.742,.912]){
    ventana(g,detalle,k*W,1.759,2.387,1.438,0x735844,'visillo',.06,5)
    if(detalle){
      for(let j=0;j<6;j++)panel(k*W,1.113+j*.256,.189,2.379,.03,0xd6cbb5)
      for(let j=-2;j<=2;j++)panel(k*W+j*.423,1.772,.193,.031,1.416,0x876154)
    }
  }
  vano(g,detalle,.624*W,1.133,2.739,nogal,'madera',0xb6553c)
  if(detalle){
    for(const k of [.011,.294,.552,.831])garabato(g,k*W,(k+.071)*W,.828,0x8f8375,.065)
    cajaLuz(g,.589*W,1.232)
    for(const s of lados)box(.625*W+s*.603,1.514,.129,.139,2.888,.169,0xcaba9d)
    for(let i=0;i<24;i++){
      const x=g.r()*W
      panel(x,.517+g.r()*.287,.051,.085+g.r()*.167,.058,0xa48d72)
    }
  }
}

function tapiaFortaleza(g,detalle){
  const {W,H,box,panel,p}=g
  const x=W*.272
  if(!detalle){
    box(W/2,H/2,-.15,W,H,.275,p.color)
    g.mosaico(W/2,H/2,.018,W,H,0xc7a88f,'ladrillo',2.88,1.25)
    zocalo(g,.637,0x918069,'piedra',.041)
    g.band(H-.052,.117,.173,0x966144)
    box(W*.61,1.604,-6.422,W*.761,3.208,8.558,0xb06959)
    box(W*.61,3.006,-4.871,W*.778,.109,5.995,0x9b6353,.236)
    box(W*.208,1.838,-3.493,W*.421,3.677,5.513,0xa35f54)
    for(const s of lados)box(x+s*W*.102,H*.525,.022,.241,H*1.05,.267,arena)
  }
  vano(g,detalle,x,W*.192,2.958,0x765446,'metal',0x8c3c34,.089)
  if(detalle){
    cajaLuz(g,.919*W,1.499)
    box(x,1.556,.24,.056,2.908,.062,0x772f2a)
    // Cal ya casi borrada a lo largo de las juntas. En el panorama
    // queda la forma del anuncio, sin una lectura completa del texto.
    for(let j=0;j<11;j++){
      const a=W*(.597+.027*j)
      for(let k=0;k<7;k++) {
        const x=a+.05*g.r(),y=1.839+g.r()*.384
        panel(x,y,.058,.031+g.r()*.115,.056,0xd3c9b3)
      }
      g.line(a,1.894,a+.255,1.894,.054,.042,0xbeb4a2)
      if(j%3)g.line(a+.051,1.913,a+.151,2.231,.053,.075,0xcdc4b4)
    }
    garabato(g,.617*W,.847*W,1.233,0x6c4937,.047)
    for(let j=0;j<5;j++)box(x+W*.177*(j/4-.5),3.266,.173,.036,.427,.054,hierro)
  }
}

// Plato cóncavo inclinado sobre una montura. El borde y los radios
// pertenecen a la misma malla del edificio y sólo se ven de cerca.
function parabolica(g,detalle,x,y,d){
  const {box,quad}=g, n=22
  const p=(i,r,delta=0)=>{
    const t=i*2*Math.PI/n
    const a=Math.cos(t)*r,b=Math.sin(t)*r,c=r*r*.249+delta
    return [x+a,y+.802*b+.597*c,d+.802*c-.597*b]
  }
  if(!detalle){
    box(x,y-1.628,d,.178,3.253,.18,alambre)
    box(x,y-1.178,d,.674,.357,.605,0x494744)
    for(let i=0;i<n;i++)for(let j=0;j<3;j++){
      const r=j*.459
      quad(p(i,r),p(i+1,r),p(i+1,r+.459),p(i,r+.459),i%2?0xd0ccbf:0xbab7ab)
    }
  }else{
    for(let i=0;i<n;i++){
      quad(p(i,1.375),p(i+1,1.375),p(i+1,1.375,.065),p(i,1.375,.065),alambre)
      if(i%2)continue
      for(let j=0;j<3;j++){
        const r=j*.459
        quad(p(i,r,.012),p(i+.092,r,.012),p(i+.092,r+.459,.012),p(i,r+.459,.012),alambre)
      }
    }
    for(const i of [3,12,18])quad(p(i,1.311),p(i+.089,1.311),p(0,.025,1.208),p(0,0,1.212),0x414443)
    box(x,y+.709,d+.968,.133,.135,.204,0x46474b)
  }
}

function tejadillo(g,detalle,x,y,d,b,h){
  const {box,quad,line}=g
  if(!detalle){
    quad([x-b,y,d],[x+b,y,d],[x,y+h,d],[x,y+h,d],0x85512f)
    for(const s of lados){
      const a=x+s*b
      quad([a,y,d+.066],[a,y,d-1.269],[x,y+h,d-1.269],[x,y+h,d+.066],teja)
      line(a,y,x,y+h,d+.083,.104,0xb55838)
    }
  }else{
    for(let a=-b+.129;a<b;a+=.187){
      const alto=h*(1-Math.abs(a)/b)
      box(a+x,y+alto*.471,d+.016,.033,alto,.044,0x59311e)
    }
  }
}

function patioParabolica(g,detalle){
  const {W,box,panel}=g
  const x=.422*W
  if(!detalle){
    box(.49*W,2.216,-1.731,.528*W,4.425,3.442,0x93836e)
    box(.111*W,1.712,-.208,.222*W,3.381,.394,0xd4a240)
    box(.109*W,3.441,-.086,.219*W,.143,.451,0xa97b42)
    box(.441*W,3.598,-9.617,W*.561,7.153,8.154,0xc5ad8a)
    box(.573*W,6.302,-6.526,.412*W,.565,2.58,teja)
    box(.46*W,7.052,-5.917,.627*W,.188,2.845,teja,.109)
    box(.624*W,4.517,-1.246,W*.842,.143,3.711,teja,.12)
    box(W-.157,2.207,-.076,.287,4.434,.474,arena)
    panel(W*.657,2.231,.046,W*.181,1.965,0xe9dbbf)
  }
  vano(g,detalle,W*.132,1.24,2.694,cal,'madera',0x995337,.071)
  vano(g,detalle,x,.283*W,2.854,0x73482f,'cortinaMetal',0xb3613c,.091)
  vano(g,detalle,W*.866,W*.252,3.247,0x634434,'cochera',0xb88857,.129)
  tejadillo(g,detalle,x,3.066,1.023,.165*W,1.039)
  parabolica(g,detalle,W*.607,8.553,-4.251)
  for(const k of [.282,.472,.613])ventana(g,detalle,k*W,5.79,1.73,1.686,nogal,'visillo',-5.486,3)
  if(detalle){
    for(let i=0;i<40;i++)panel(W*(.746+i*.0062),1.721,.272,.023,3.133,i%2?0x734324:0xa86b39)
    for(const s of lados)g.line(.659*W+s*W*.084,1.912,.659*W,3.018,.079,.043,0x96694c)
    panel(W*.659,1.909,.066,W*.178,.038,0x996543)
    g.label('FM',.655*W,2.298,.075,W*.098,.504,0xb08e67)
    g.label('TELÉFONOS',.656*W,1.585,.075,W*.129,.156,0x655551)
    garabato(g,W*.567,W*.728,.716,0x435967,.088)
    g.panel(W*.07,2.268,.091,.477,.376,0x406985)
    for(let i=0;i<67;i++)box(W*(.215+.784*i/67),4.331,.578,.064,.064,.14,i%2?0xbd6b45:0x70382d)
  }
}

function zaguan4776(g,detalle){
  const {W,H,box,panel}=g,x=W*.857
  if(!detalle){
    box(W/2,H/2,-.121,W,H,.224,0xc1947a)
    g.mosaico(W/2,H/2,.019,W,H,0xcdb9a1,'ladrillo',2.717,1.462)
    g.band(H-.049,.122,.143,0x985b41)
    zocalo(g,.595,0x9a8a75,'cemento',.03)
    box(.361*W,3.139,-9.482,.71*W,6.226,6.202,0xced0ba)
    box(.363*W,6.271,-8.844,.726*W,.17,6.714,0xad9981)
    box(.372*W,4.18,-6.209,.688*W,.158,.553,0xe0d6c0)
    for(const s of lados)box(x+W*.119*s,1.838,-.049,.461,3.671,.42,arena)
  }
  ventana(g,detalle,.287*W,4.887,W*.364,1.479,0x8d7959,'visillo',-6.315,6)
  vano(g,detalle,x,W*.204,3.113,0x703a33,'metal',0xb84c3f,.15)
  vano(g,detalle,.559*W,1.055,2.644,arena,'malla',0x5b4d3e,.065)
  if(detalle){
    g.label('4776',x,2.639,.239,.491,.196,0xd7ae43)
    cajaLuz(g,.666*W,1.091)
    box(x,1.798,.226,.052,3.212,.068,vino)
    garabato(g,W*.103,W*.431,1.479,0x4d3b31,.089)
    garabato(g,W*.778,W*.931,1.717,0xb9a090,.237)
    for(const t of [.602,.626,.649])g.line(W*.559,2.482,W*t,3.045,.094,.026,hierro)
    for(const s of lados)for(let j=0;j<9;j++)panel(x+W*.119*s,j*.379+.336,.168,.438,.024,cal)
  }
}

export const pagadorParabolica={casaLargaFlores,tapiaFortaleza,patioParabolica,zaguan4776}
