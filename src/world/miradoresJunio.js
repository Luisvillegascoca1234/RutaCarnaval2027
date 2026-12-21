import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, hierro, nogal, lados, zocalo, vano, garabato } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { prohibido } from './rodriguezPiezas'
import { revoqueGastado } from './portadasLaPaz'

const piedra=0xaa9984, hueso=0xe1d5bb, guindo=0x8d392e, carmin=0xad4540

function puertaRodriguezPagador(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,1.087,0xb7ab99)
    g.band(H-.144,.193,.169,0xb7a895)
    g.band(H-.946,.099,.086,0xbaa894)
    box(W/2,.239,.134,W*.528,.183,.351,piedra)
  }
  vano(g,detalle,W*.497,W*.442,2.049,0x633b34,'porton',0x995948)
  if(detalle){
    panel(W*.719,2.843,.092,.352,.161,0x6b7880)
    garabato(g,.438*W,.706*W,1.792,0xd1c2ae,.154)
    g.ring(W*.51,2.791,.091,0,0,.082,0x776832)
  }
}

function portonesJunio(g,detalle) {
  const {W,H,p,panel,box}=g
  revoqueGastado(g,detalle)
  if(p.agua){
    if(detalle){
      g.label('TE',W*.133,1.69,.058,.577,.307,0x413d38)
      g.label('KIERO',W*.159,1.376,.059,1.213,.309,0x413d38)
      panel(W*.59,1.193,.081,.424,.57,cal,'afiches')
      prohibido(g,.894*W,1.801,.157)
    }
    return
  }
  if(!detalle) {
    box(W/2,H-.358,.155,W,.177,.386,0xbda16f)
    panel(W*.608,1.514,.021,1.829,2.717,0xd4c6af,'estuco')
  }else{
    panel(W*.802,1.485,.036,.377,.463,cal,'afiches')
    for(const k of [.179,.295]){
      box(k*W,1.568,.101,.146,2.941,.193,0xd5bb86)
      box(k*W,3.126,.118,.236,.184,.219,hueso)
    }
  }
}

// Dos miradores de planta quebrada, con almohadillado de lajas y teja
// a dos aguas. Los huecos se orientan con cada plano del antepecho.
function estrella(g,x,y,d,t) {
  for(let i=0;i<6;i++){
    const punto=(k,r)=>[x+Math.cos(k*Math.PI/6)*r*t,y+Math.sin(k*Math.PI/6)*r*t,d]
    g.quad(punto(0,0),punto(2*i-1,.506),punto(2*i,1),punto(2*i+1,.506),i%2?0xc45d42:0xddb16f)
  }
  g.ring(x,y,d+.012,0,0,.407*t,cal,6)
}

function miradorTeja(g,detalle,a,b) {
  const {H,box,quad,line}=g
  const B=b-a,x=a+B/2
  const perfil=[[a,.274],[a,B*.034+.473],[a+.197*B,.691],[a+.318*B,.994],[b-.318*B,.994],[b-.197*B,.691],[b,.691],[b,.274]]
  const tonos=[0xb8855b,0xb59b74,0xc09b72,0xc3a68c,0xa98e69,0x7d725f]
  for(let i=1;i<perfil.length;i++){
    const f=g.plano(...perfil[i-1],...perfil[i]),m=f.W/2
    if(!detalle){
      f.panel(m,3.987,.002,f.W+.018,1.217,0x99846f)
      f.band(3.459,.171,.169,carmin)
      f.band(4.601,.116,.137,carmin)
      f.band(6.496,.164,.129,carmin)
      f.panel(m,5.544,.003,f.W+.026,1.77,0xb3a78e,'visillo')
      quad([perfil[i-1][0],3.37,perfil[i-1][1]],[perfil[i][0],3.37,perfil[i][1]],[perfil[i][0],3.37,0],[perfil[i-1][0],3.37,0],piedra)
      continue
    }
    for(let fila=0;fila<7;fila++){
      const y=3.608+fila*.147,m=f.W/(Math.ceil(f.W/.411))
      for(let u=0;u<f.W-.0001;){
        const ancho=Math.min(f.W-u,(fila%2&&u===0)?.5*m:m)
        f.panel(u+ancho/2,y,.017,ancho-.008,.14,tonos[Math.floor(g.r()*tonos.length)])
        u+=ancho
      }
    }
    const n=Math.max(1,Math.round(f.W/.421))
    for(let k=0;k<=n;k++)f.box(k*f.W/n,5.516,.054,.053,1.749,.062,hueso)
    for(const y of [4.748,5.58,6.066,6.352])f.panel(m,y,.088,f.W,.052,hueso)
  }
  if(!detalle){
    quad([a,H,.621],[b,H,.621],[x,H+1.229,.621],[x,H+1.229,.621],hueso)
    box(x,H-.076,.423,B,.154,.983,0xe8decb)
    for(const s of lados){
      const u=x+s*(B/2+.073)
      quad([u,H,1.201],[x,H+1.273,1.201],[x,H+1.273,-4.186],[u,H,-4.186],0x975638)
      line(u,H,x,H+1.273,1.208,.155,cal)
    }
    return
  }
  estrella(g,x,H+.493,.657,.327)
  for(const s of lados)for(let i=0;i<15;i++) {
    const u=x+s*(B/2+.112)*(i+.5)/15,y=H+1.273*(1-(i+.5)/15)
    box(u,y+.018,-1.464,.074,.056,5.364,0xb96943)
    box(u,y-.063,1.159,.071,.124,.124,cal)
  }
}

function verdeJunio(g,detalle){
  const {W,H,panel,box}=g
  const x=W*.257
  if(!detalle){
    zocalo(g,.684,piedra)
    g.band(H-.106,.212,.594,0xc2ad95)
    for(const y of [1.756,2.421,3.743,5.174,6.087])g.band(y,.042,.037,hueso)
    for(const k of [.014,.486,.693,.982])g.mosaico(W*k,1.743,.061,.341,3.372,0xb7a488,'piedra',1.014,1.443)
    panel(x,1.797,.076,W*.393,3.117,0x784230)
    for(const k of [.401,.573,.79])panel(k*W,3.583,.179,1.554,.314,carmin)
    box(W*.49,5.155,.235,.408*W,3.474,.469,0x237660)
  }else{
    for(const s of lados){
      for(let i=0;i<38;i++){
        const a=.169+i*.138
        const d=Math.min(a,.188*W),e=Math.max(0,a-3.05)
        if(e<=d)g.line(x+s*e,3.278-a+e,x+s*d,3.278-a+d,.098,.109,i%3?0x9b5b3c:0x9c6341)
      }
      box(x+s*.062,1.225,.153,.034,.294,.061,0x534238)
    }
    cajaLuz(g,W*.477,1.412,.144)
    g.panel(.853*W,2.056,.132,.538,1.223,cal,'afiches')
    g.label('DULCES',W*.798,2.503,.146,.802,.218,0xc5412e)
    g.label('BEBIDAS',W*.794,2.287,.146,.788,.168,0xeabe43)
    estrella(g,W*.502,4.098,.515,.35)
  }
  ventana(g,detalle,.591*W,1.937,W*.142,1.56,hueso,'visillo',.052,3)
  if(detalle){
    rejas(g,W*.59,1.938,.212,.146*W,1.66,hueso)
    g.ring(W*.589,1.943,.227,.24,.25,.035,hueso)
  }
  vano(g,detalle,W*.799,1.475,2.854,nogal,'abarrotes',0xc0a189,.073)
  ventana(g,detalle,W*.487,4.988,1.121,2.244,hueso,'cristal',.498)
  if(!detalle)box(W*.476,3.694,.61,1.723,.094,1.131,0x937866)
  else g.railing(W*.476,3.781,1.098,1.594,.868,hueso)
  miradorTeja(g,detalle,.022*W,.431*W)
  miradorTeja(g,detalle,.563*W,.98*W)
}

function portonesGrises(g,detalle) {
  const {W,H,box,panel}=g
  if(!detalle){
    zocalo(g,.773,0xab9275)
    g.band(3.429,.099,.09,0xc0b6a8)
    g.band(H-.078,.156,.398,0xc5bdb0)
  }
  for(const [k,b] of [[.391,.205],[.79,.327]]){
    const x=k*W,w=b*W,n=b>.29?3:2
    if(!detalle){
      panel(x,1.617,.048,w+.154,2.997,hueso)
      box(x,1.611,.065,w,2.817,.105,guindo)
      panel(x,2.76,.13,w-.09,.355,0x524539,'cristal')
    }else{
      for(let i=0;i<n;i++){
        const u=x+w*((i+.5)/n-.5)
        for(const [y,h] of [[.599,.408],[1.003,.243],[1.862,1.149]])
          g.frame(u,y,.157,w/n-.178,h,0xa34c40,.038,.039)
        panel(u,2.769,.155,.047,.37,guindo)
      }
    }
  }
  if(detalle)garabato(g,W*.102,W*.238,1.216,0x7b7062)
}

function balconFrenos(g,detalle) {
  const {W,box,panel,label}=g
  if(!detalle){
    zocalo(g,.922,0xa39176)
    box(W/2,5.724,.322,W,3.462,.643,0xe3d7c1)
    g.band(4.057,.175,.817,0xcabda9)
    for(let i=0;i<3;i++){
      const x=W*(.018+.482*i)
      box(x,4.081,.117,.221,6.923,.291,0xd6c8b6)
      box(x,5.659,.817,.216,3.517,.456,0xd6c8b6)
    }
    for(let i=0;i<28;i++)box((i+.5)*W/28,7.507,.622,W/30,.131,1.267,0x9e674c)
    box(W/2,7.341,.459,W,.206,1.231,0xc3b39e)
  }
  for(let j=0;j<2;j++) for(let i=0;i<3;i++){
    const x=W*(.114+.146*i+.478*j),b=W*.131
    if(!detalle){
      panel(x,5.528,.672,b,1.272,0xb1a291,'visillo')
      g.arch(x,6.164,.786,b*.487,.279,.072,nogal,0x504139,9,.113)
      box(x,4.793,.734,b+.078,.131,.243,nogal)
    }else{
      for(const s of lados)panel(x+s*b*.5,5.526,.783,.068,1.273,nogal)
      panel(x,5.728,.779,b,.053,nogal)
    }
  }
  puertaVieja(g,detalle,.244*W,3.061,2.865,0x84513b,.086,2)
  puertaVieja(g,detalle,.642*W,1.117,2.712,nogal,.073,3)
  vano(g,detalle,W*.846,1.497,2.789,nogal,'cortinaMetal',0x844732)
  if(detalle){
    panel(W*.681,2.747,.156,.283,.139,cal)
    label('711',W*.681,2.744,.167,.246,.104,guindo)
    cajaLuz(g,W*.737,1.629,.132)
    for(let i=0;i<13;i++)box((i+.5)*W/13,7.132,.775,.067,.272,.669,nogal,.24)
  }
}

// Junto a la rotonda de CIMAR queda la puerta angosta del taller.
function frenosCimar(g,detalle){
  const {W,box,panel,label}=g
  if(!detalle){
    zocalo(g,.931,0xaa9e8b,'baldosa')
    g.band(1.081,.112,.124,0xb69f87)
    g.band(7.737,.159,.242,0xb6a48b)
    panel(W*.486,3.683,.041,W*.923,.775,0xd4c2a9,'estuco')
  }
  for(const x of [.219,.713])ventana(g,detalle,W*x,5.726,W*.349,1.789,nogal,'visillo',.059,4)
  ventana(g,detalle,.701*W,2.092,W*.457,1.683,nogal,'repuestos',.097,4)
  vano(g,detalle,.231*W,W*.245,2.796,nogal,'repuestos',0xce9462)
  if(detalle){
    const azul=0x2c5c74
    label('FRENOS  CIMAR',W*.36,3.752,.068,W*.606,.389,0xb0614e)
    label('DISCOS     BALATAS',W*.364,3.401,.069,W*.586,.218,azul)
    for(const [i,txt] of ['RECTIFICADO','DE DISCOS','PASTILLAS'].entries())
      label(txt,.812*W,3.867-.233*i,.067,W*.246,.199,azul)
    for(const x of [.22,.71])panel(W*x,2.987,.243,(x>.3?.448:.264)*W,.193,nogal,'metal')
    box(.384*W,4.746,.246,.148,5.908,.143,0xb6ab95)
  }
}

export const miradoresJunio={puertaRodriguezPagador,portonesJunio,verdeJunio,portonesGrises,balconFrenos,frenosCimar}
