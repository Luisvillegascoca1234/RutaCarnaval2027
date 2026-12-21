import { ventana } from './carpinteria'
import { cal, garabato, hierro, lados } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const tostado=0x987861, tierra=0x8c6e50, sillar=0xae9579, tabique=0xbfa98f
const ocre=0x9d6538, mostaza=0xc48f59, crema=0xefc997, gris=0x736754
const naranja=0xc08449, aluminio=0xbebfb5

// Tras la tapia baja y la calamina del portón queda un solar con
// dos fragmentos en alto. Los boquetes son huecos entre machones.
function solarCaro(g,detalle){
  const {W,box,panel}=g
  const x=.761*W,b=.254*W
  if(!detalle){
    box(W/2,.05,-5.037,W,.097,10.181,0x988166)
    box(.308*W,1.455,-.09,.619*W,2.785,.203,0xc2bba7)
    box(.948*W,1.461,-.094,.101*W,2.788,.208,0xc5b698)
    g.mosaico(W*.31,1.482,.028,.618*W,2.742,0xc8c0b0,'estuco',2.637,1.722)
    for(const s of lados)box(x+s*(b*.506+.073),1.454,-.062,.247,2.716,.308,0xb9a587)
    panel(x,1.337,.033,b,2.479,0x6a938a,'madera')
    box(x,2.668,.102,b+.537,.129,.649,tostado,.148)
    box(.936*W,2.183,-3.89,1.157,4.323,7.917,sillar)
    box(.033*W,2.122,-4.241,.429,4.156,8.555,0xa9553b)
    box(W*.312,2.929,-7.49,W*.561,5.826,.462,0x594a40)
    for(const [a,w,h] of [[.121,.217,6.131],[.389,.052,5.986],[.547,.064,5.87]]){
      box(a*W,h*.5,-4.798,w*W,h,.61,tabique)
      g.mosaico(a*W,h*.5,-4.486,w*W,h,tabique,'piedra',2.873,2.081)
    }
    box(W*.371,5.78,-4.807,W*.373,.481,.608,tabique)
    box(W*.347,1.965,-4.829,.412*W,3.896,.663,tierra)
    box(W*.396,6.144,-4.894,.346*W,.104,1.654,0x554e47,.179)
    for(let i=0;i<11;i++)box(W*.946-i*.161,3.92-i*.11,-1.224,.214,.291,2.258,sillar)
    return
  }
  for(let i=0;i<19;i++)box(x+b*(i/18-.5),1.373,.046,.053,2.433,.053,0x806f57)
  for(let j=0;j<20;j++)box(x+(j-9.5)*(b+.641)/20,2.71,.103,.089,.116,.682,0x77594a,.171)
  for(let j=0;j<43;j++){
    const a=x+b*(g.r()-.49),y=.207+g.r()*2.256
    g.line(a,y,a+.029,y+.104+g.r()*.132,.068,.049,j%2?0xb99674:0x739585)
  }
  for(let j=0;j<8;j++)box(W*(.238+.043*j),6.217,-4.941,.07,.117,1.68,0x635445,.179)
  for(const a of [.161,.348,.484])box(W*a,3.956,-4.283,.021,3.9,.027,hierro)
  panel(W*.462,4.109,-4.854,.994,.928,0x886341,'madera')
  box(W*.458,4.806,-4.894,.082,1.531,.078,0x5f4637)
  box(W*.165,6.293,-5.046,.298,1.013,.312,tabique)
  garabato(g,.179,W*.266,1.218,0x473932,.055)
  garabato(g,W*.163,W*.489,1.642,0x9d3d36,.062)
  garabato(g,W*.439,W*.611,1.039,0x857567,.057)
  for(let j=0;j<6;j++)box(1.817+j*.712,.58,-2.485-g.r()*1.612,1.033,.77+g.r(),.864,tabique)
}

function contraloriaCaro(g,detalle){
  const {W,H,box,band,panel,label}=g
  const z=.997,t=W*.527
  if(!detalle){
    panel(W*.5,1.832,.011,W,3.411,naranja,'cemento')
    for(let i=0;i<=16;i++)panel(i*W/16,1.876,.03,.023,3.448,0xe1ddc5)
    for(let j=0;j<5;j++)panel(W/2,.266+j*.694,.031,W,.023,0xebe3c8)
    box(W/2,(H+3.465)/2,.454,W,H-3.465,.926,crema)
    g.mosaico(W/2,(H+3.487)/2,.952,W,H-3.487,crema,'estuco',2.366,1.978)
    band(3.479,.126,1.068,aluminio)
    band(H-.061,.126,1.427,aluminio)
    for(const f of [.224,.581,.862]){
      box(W*f,6.563,.994,.134,6.178,.156,0xb48251)
    }
    panel(.242*W,2.302,.052,W*.348,.892,0x343134,'cristal')
    panel(.557*W,1.654,.062,W*.131,2.774,0x423229,'madera')
    panel(.812*W,2.078,.087,W*.279,1.743,0x434842,'oficina')
    panel(.812*W,2.758,.128,W*.286,.819,0x989a99,'cortinaMetal')
    box(t,4.567,.994,1.978,.959,.129,0x754232)
  }else{
    for(let i=0;i<=12;i++)panel(W*(.064+.0296*i),2.29,.151,.053,.907,mostaza)
    for(const s of lados)panel(W*.239,2.291+s*.154,.149,W*.361,.044,mostaza)
    for(const s of lados){
      const x=.557*W+s*.057*W
      box(x,1.649,.152,.144,2.893,.141,ocre)
      box(x-.354*s,1.643,.154,.084,2.869,.126,ocre)
      panel(x,1.124,.234,.104,.924,aluminio)
    }
    for(let j=0;j<3;j++)panel(W*(.722+.092*j),1.819,.134,.069,1.076,ocre)
    cajaLuz(g,W*.397,.57)
    box(W*.994,6.887,.984,.102,H-3.294,.123,aluminio)
    box(W*.712,H+.117,1.273,.047,5.784,.059,hierro)
    const f=g.plano(W*.712,1.128,W*.712,2.272)
    f.flag(.126,H-.48,.059,.897,1.981,[0x267261,0xc2b663,0x265c54])
    for(const [i,s] of ['CONTRALORÍA','GENERAL DEL','ESTADO'].entries())
      label(s,t,4.832-i*.262,1.076,i===2?1.041:1.748,.219,0xb5be91)
    for(const f of [.082,.918]){
      const a=f*W
      box(a,4.917,1.183,.117,.129,.479,gris)
      g.ring(a,4.917,1.427,0,0,.102,0x5c665f)
    }
  }
  for(const [f,b,n] of [[.126,.173,3],[.403,.311,6],[.717,.238,5],[.923,.11,2]]){
    for(const y of [6.439,9.217]){
      const a=f*W
      ventana(g,detalle,a,y,W*b,1.626,aluminio,'visillo',z,n)
      if(!detalle)box(a,y+.876,z+.113,W*b+.141,.107,.279,mostaza)
      else{
        panel(a,y+.411,1.107,W*b,.049,aluminio)
        for(let i=1;i<n;i++)panel(a+W*b*(i/n-.5),y,1.125,.056,1.679,cal)
      }
    }
  }
}

export const edificiosCaroSur={solarCaro,contraloriaCaro}
