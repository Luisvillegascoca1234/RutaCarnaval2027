import { pabellonesPlaya } from './aldanaPlaya'
import { cocaCola } from './murales'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { rotonda } from './esquinaCircular'
import { toldo } from './localesCentro'
import { cal, nogal, hierro, lados, vano, zocalo, garabato } from './potosiNorteCasas'
import { tangente } from './aldanaPotosi'

const piedra=0xaaa394, turquesa=0x287d73, salmon=0xd78368, pizarra=0x304e6c
const azul=0x204e82, rojo=0xc04231, oro=0xdba336

function arcadaAldana(g,detalle){
  const {W,H,panel,box,band,arch}=g
  const ancho=W/6
  if(!detalle){
    zocalo(g,.747,0x837f65)
    band(4.205,.14,.221,salmon)
    band(H-.148,.307,.286,salmon)
    for(let j=0;j<8;j++)panel(W/2,1.177+j*.952,.02,W,.033,salmon)
  }
  for(let i=0;i<6;i++){
    const x=(i+.5)*ancho, b=i===0?1.798:1.286
    if(!detalle){
      box(i*ancho+.136,4.714,.032,.23,7.776,.136,salmon)
      for(const y of [3.213,7.138]) {
        arch(x,y,.151,b*.531,.575,.168,salmon,0x824530,16,.086)
        for(const s of lados)box(x+s*b*.544,y,.099,.364,.174,.211,salmon)
      }
      if(!i){
        panel(x,1.667,.091,1.62,2.932,cal,'abarrotes')
        panel(x-.799,1.613,.143,.276,1.94,0x417a4c)
        panel(x+.823,1.151,.113,.573,1.373,cal,'afiches')
      }
    }
    if(i)vano(g,detalle,x,b,3.018,0x905942)
    ventana(g,detalle,x,5.857,b-.083,2.533,nogal,'cortina')
    if(detalle) {
      g.railing(x,4.617,.217,b+.068,.78,0x773d33,true)
      for(let j=0;j<4;j++)panel(x-b*.393+j*b*.248,3.707,.161,.025,.174,0x9c594b)
      if(!i)for(const [k,c] of [...'LICORES'].entries())g.label(c,x-.797,2.387-.24*k,.155,.187,.176,cal)
    }
  }
}

function frenteRojoAldana(g,detalle){
  const {W,H,panel,band}=g
  if(!detalle){
    zocalo(g,.831,piedra)
    band(2.565,3.016,.024,turquesa)
    band(4.178,.129,.161,0x85b785)
    band(H-.103,.251,.371,0x734d38)
    panel(W*.491,3.677,.088,W*.699,.467,0xacc4ba)
  }
  for(let k=0;k<4;k++){
    const x=W*(k+.5)/4
    ventana(g,detalle,x,6.353,1.146,2.057,nogal,'cortina')
    if(k!==2)vano(g,detalle,x,k===0?1.764:1.309,2.835,0x71a68e,k===0?'cortinaMetal':'porton',0x9ab9ab,.067)
    else if(detalle)garabato(g,x-1.426,x+1.552,1.194,0x95c4bd,.065)
  }
}

export function puesto(g,detalle,x,b,lona,frutas=false){
  const {box,panel}=g
  if(!detalle){
    box(x,.766,.442,b,.997,.726,frutas?0x367857:pizarra)
    panel(x,1.711,.211,b-.077,1.171,0xffffff,frutas?'frutas':'abarrotes')
    toldo(g,x,2.616,b+.115,lona,false,1.041)
    for(const s of lados)box(x+s*(b/2-.053),1.228,.696,.057,2.19,.059,hierro)
    return
  }
  const n=Math.floor(b/.252)
  for(let k=0;k<3;k++){
    const y=.312+.343*k
    box(x,y,.669,b-.084,.038,.468,0xb89166)
    for(let i=0;i<n;i++){
      const a=x+(i-(n-1)/2)*(b-.14)/n
      const color=[0xdc8b2c,0xd8423b,0x38845d,0xc99d52,0x2c6387,0xe1dfcb][(i*5+k*3)%6]
      box(a,y+.159,.781,.197,.281,.211,color)
      panel(a,y+.181,.899,.128,.098,cal)
    }
  }
  for(let i=0;i<n;i++)panel(x+b*((i+.5)/n-.5),1.98,.835,.175,.264,[rojo,oro,turquesa][i%3])
}

function cafeAldana(g,detalle){
  const {W,H,p,panel,band,box,label}=g
  const vel=p.calle==='VELASCO GALVARRO', n=p.ochava?1:Math.round(W/3.162)
  if(!detalle){
    zocalo(g,.67,0x854d41)
    band(4.162,.127,.137,0x7d4534)
    band(H-1.072,.098,.139,0xd9ab81)
    band(H-.184,.19,.383,0x93614b)
    if(vel)band(3.721,.926,.206,0xdacbb3)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*W/n
    ventana(g,detalle,x,6.517,p.ochava?1.401:1.025,2.567,0x84503a,'cortina',.046)
    if(!detalle){
      g.frame(x,6.522,.122,p.ochava?1.533:1.162,2.67,0xe0b288,.111,.097)
      panel(x,5.881,.151,1.035,.029,0x95664c)
    }
    if(p.ochava) {
      vano(g,detalle,x,1.664,2.776,nogal,'madera')
      if(!detalle){
        panel(x,1.641,.124,1.273,1.484,cal,'visillo')
        panel(x,3.468,.197,2.744,.938,0xf2dfb2)
        panel(x-1.152,1.649,.085,.52,2.663,0x438b5e)
        box(x,4.767,.241,1.811,.861,.519,0xe8dcc4)
      }else{
        rejas(g,x,1.653,.148,1.308,1.523,nogal)
        label('CAFÉ',x,3.771,.21,1.054,.163,0x5c422d)
        label('La Llama',x-.16,3.48,.211,1.728,.252,0x67442a)
        label('ENOJADA',x-.16,3.183,.212,1.437,.195,0x985939)
        // Silueta del pequeño letrero de la llama.
        const oscuro=0x4b3428
        g.quad([x+.768,3.072,.229],[x+1.077,3.072,.229],[x+1.197,3.647,.229],[x+.985,3.597,.229],oscuro)
        g.ring(x+1.064,3.604,.233,.001,.019,.156,oscuro)
        g.ring(x+.894,3.546,.235,.088,.021,.079,oscuro)
        g.ring(x+1.055,3.639,.239,.001,.001,.039,cal,8)
        g.line(x+.812,3.507,x+.936,3.523,.239,.022,0xe4c391)
        for(const s of lados)g.line(x+1.102,3.656,x+1.128+s*.116,3.897,.236,.068,oscuro)
        g.line(x+.831,3.201,x+1.146,3.301,.234,.066,rojo)
        for(let j=0;j<4;j++)label('CAFÉ'[j],x+1.18,2.306-.376*j,.089,.277,.296,0x593826)
      }
    }else if(vel){
      const puerta=i===1&&p.izquierda
      vano(g,detalle,x,Math.min(W/n-.397,2.61),2.74,hierro,puerta?'malla':'cortinaMetal',0xafb1a6)
      if(!detalle){
        const fondo=puerta?cal:i===2?0x5d98b4:i===0?0x418499:0xbfc1ab
        panel(x,3.01,.269,W/n-.137,.605,fondo,'cemento')
        if(i>2)panel(x+.831,1.934,.126,.48,.571,cal,'afiches')
      }else{
        if(puerta){
          label('GUARDA',x,3.127,.283,1.597,.173,0x254563)
          label('EQUIPAJE',x,2.912,.285,1.892,.186,0x254563)
        }else if(i===2&&p.izquierda)label('punto',x,3.006,.287,1.376,.238,cal)
        else if(!i)p.izquierda?label('PASAJES',x,3.006,.287,1.675,.244,cal):cocaCola(g,x-.62,x+.62,2.8,3.2,.287,cal)
      }
    }else if(i===1||i===n-1)vano(g,detalle,x,1.855,2.726,0x894231,'cortinaMetal',0xa18f86)
    else if(i===0)vano(g,detalle,x,1.224,2.816,0x763734)
    else if(detalle)garabato(g,x-.961,x+.837,1.045,0xb78870)
  }
  if(vel)puesto(g,detalle,W*.124,W*.171,p.izquierda?azul:rojo,!p.izquierda)
}

function escuelaAldana(g,detalle){
  const {W,H,p,panel,box,band}=g
  const sobreCalle=p.calle==='ALDANA'
  const n=p.ochava?2:Math.round(W/3.161),b=W/n
  if(!detalle) {
    zocalo(g,.609,0x9f9686)
    band(3.918,.112,.125,0xbab3a6)
    band(H-.128,.195,.218,0xebe9df)
    if(sobreCalle&&!p.ochava){
      box(W*.283,3.529,.494,W*.527,.156,1.146,0xd2cfc2)
      for(const f of [.119,.299,.46])box(W*f,1.841,.182,.391,3.342,.462,0xcdc5af)
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    ventana(g,detalle,x,5.482,1.262,1.47,cal,'visillo')
    if(sobreCalle&&!p.ochava&&(i===0||i===3))vano(g,detalle,x,1.172,2.774,cal,'madera',0xe3ddd1)
    else{
      ventana(g,detalle,x,1.948,1.35,1.728,cal,'cristal')
      if(detalle){
        rejas(g,x,1.947,.17,1.342,1.709,0xeae9e1)
        for(const s of lados)for(let j=0;j<3;j++)g.ring(x+s*.269,1.428+.512*j,.183,.212,.242,.019,cal)
      }
    }
  }
  if(!sobreCalle&&!p.ochava){
    puesto(g,detalle,W*.28,W*.211,azul)
    puesto(g,detalle,W*.614,W*.214,azul)
  }
  if(p.ochava&&detalle)garabato(g,.397,W-.431,.671,0x595856,.084)
}

// Mural de la explanada. Composición original de máscaras, manos y cintas
// con los colores visibles desde el desembarco de Velasco Galvarro.
function mural(g) {
  const {W,quad,line,ring,label}=g
  const x=W*.49, escala=Math.min(1,W/12.7)
  const punto=(a,b,d)=>[x+a*escala,b,d]
  const cinta=(color,b,d,pts)=>{
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],p=pts[i]
      line(x+a[0]*escala,a[1],x+p[0]*escala,p[1],d,b,color)
    }
  }
  const leyenda='ORURO LLAJTA UQHARIKUY'
  const ancho=Math.min(W*.753,10.227)
  label(leyenda,x+.023,4.209,.118,ancho,.503,0x6c2737)
  label(leyenda,x,4.252,.129,ancho,.441,0xde8684)
  for(const s of lados){
    const a=x+s*(ancho/2+.123)
    line(a,4.218-s*.106,a,4.218+s*.249,.128,.087,0x8c3541)
    ring(a,4.218-s*.208,.128,0,0,.053,0x8c3541)
  }
  for(const s of lados){
    const ala=y=>[[.3*s,1.69+y],[1.418*s,2.712+y],[2.72*s,2.999+y],[3.82*s,2.392+y],[4.728*s,2.856+y]]
    for(let i=0;i<4;i++)cinta([pizarra,oro,turquesa,rojo][i],.19,.132+i*.002,ala(.18*i))
    quad(punto(1.628*s,.57,.144),punto(4.633*s,.57,.144),punto(4.742*s,2.409,.144),punto(3.661*s,1.791,.144),oro)
    for(let i=0;i<7;i++){
      const a=(2.02+i*.385)*s,b=(2.367+i*.385)*s
      const t=1.31+.166*i
      quad(punto(a,.592,.146),punto(b,.592,.146),punto(b,t-.197,.146),punto(a,t,.146),[0xbd4b36,0x568676,0xc78932][i%3])
      cinta(0xeac388,.051,.148,[[a,t-.266],[b,t-.509]])
    }
    cinta(azul,.281,.151,[[4.352*s,.519],[3.362*s,1.275],[3.065*s,2.108]])
    cinta(0xc1c38a,.075,.154,[[4.352*s,.519],[3.362*s,1.275],[3.065*s,2.108]])
    cinta(0x7a4a37,.473,.158,[[2.191*s,.639],[1.737*s,1.659],[2.088*s,2.273]])
    cinta(0xb37341,.309,.16,[[2.173*s,.73],[1.737*s,1.659],[2.088*s,2.273]])
    for(let j=0;j<5;j++)cinta(0xcb8d52,.111,.161,[[(1.944+j*.072)*s,2.211],[(1.689+j*.213)*s,2.731-.118*Math.abs(j-2)]])
    for(const [i,c] of [0x614331,0xe6b35e,rojo,0x466359].entries()){
      ring(x+.734*s,1.196,.169+i*.003,.72-i*.148,.683-i*.151,.161,c,16)
    }
    ring(x+.556*s,1.326,.193,.218,.221,.127,cal,14)
    ring(x+.556*s,1.326,.194,.01,.01,.228,0x382f30,14)
    ring(x+.601*s,1.408,.196,0,0,.066,cal,9)
    cinta(0x825135,.116,.195,[[.868*s,1.489],[1.123*s,2.298],[1.387*s,2.531],[1.505*s,2.114]])
    cinta(0x634233,.152,.198,[[.162*s,.92],[.871*s,.816],[1.308*s,1.139],[1.499*s,1.597]])
    for(let i=0;i<6;i++){
      const t=.249+i*.463
      cinta(0xf1be52,.049,.193,[[s*(.263+.667*t),.646],[s*(.297+.667*t),.486]])
    }
  }
  ring(x,2.071,.201,.01,.01,.421,0x83572a,13)
  ring(x,2.071,.204,.059,.059,.254,oro,13)
  for(let i=-3;i<=3;i++)g.panel(x+.166*i,.774,.2,.119,.222,cal)
}

function puntaAldana(g,detalle){
  const {W,H,p,box,band,panel}=g
  const arco=p.curva?rotonda(g):null
  const plaza=p.calle==='VELASCO GALVARRO'
  if(!detalle){
    if(arco){
      arco.losa(.031,H-.051,.025,p.color)
      for(const y of [.727,5.124,8.734,12.098,H-.119])arco.losa(y,.169,.167,0xe1dccb)
      for(let i=0;i<=12;i+=3){
        const [x,d]=arco.punto(i,.109)
        box(x,13.673,d,.116,3.021,.186,0xe6dfc6)
      }
    }else{
      zocalo(g,.659,piedra)
      for(const y of [5.124,8.734,12.098,H-.119])band(y,.165,.141,0xd8d2bf)
      for(let i=0;i<6;i++)box(W*i/6+.073,13.716,.077,.137,3.127,.143,0xddd6bf)
      if(plaza)for(const f of [.048,.925])box(W*f,4.376,.096,1.184,8.664,.227,0xafa58f)
    }
  }
  const n=arco?3:5
  for(let i=0;i<n;i++){
    const t=arco?tangente(g,arco,i*4,(i+1)*4,.074):g
    const x=(arco?t.W/2:W*(i+.5)/n)
    for(let j=0;j<3;j++){
      const b=arco?1.367:j===2?1.782:1.34
      if(plaza&&j===0&&(i===0||i===n-1))continue
      ventana(t,detalle,x,6.339+j*3.496,b,1.591,cal,'visillo')
    }
    if(!plaza) {
      ventana(t,detalle,x,1.949,1.25,1.933,cal,'visillo')
      if(detalle)rejas(t,x,1.944,.157,1.25,1.89,cal)
    }
  }
  if(plaza){
    if(detalle)mural(g)
    pabellonesPlaya(g,detalle)
  }
}

function patioEstacionAldana(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    band(4.389,.136,.227,0xb9af9a)
    band(H-.151,.214,.316,0xe6d9bd)
    band(.431,.568,.07,0x918572)
    panel(W/2,5.968,.118,W,2.539,0xe3d8bd)
    box(W*.236,H+.97,-.995,.669,2.024,.72,0xb29276)
    box(W*.236,H+2.002,-.981,.887,.165,.942,0x78634e)
  }else g.railing(W/2,H+.11,-.242,W-.122,.802,0x838176)
  for(let i=0;i<8;i++)ventana(g,detalle,W*(i+.5)/8,5.919,1.868,2.018,0xb6aa93,'visillo',.139,3)
  for(let i=0;i<5;i++){
    const x=W*(i+.5)/5
    ventana(g,detalle,x,2.315,1.459,1.717,cal,'visillo')
    if(detalle)rejas(g,x,2.315,.145,1.465,1.724,0x615848)
  }
  for(const f of [.696,.903])puesto(g,detalle,W*f,W*.119,azul)
}

export const estacionAldana={
  arcadaAldana,frenteRojoAldana,cafeAldana,escuelaAldana,puntaAldana,patioEstacionAldana,
}
