import { cal, lados, hierro, garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { cajaLuz } from './potosiCasas'

const nogal=0x53352b, sombra=0x342521, ocre=0x8c6448, piedra=0xae9172
const verde=0x3a9283, repinte=0x61aca0, zocalo=0x907758

function maderaAlta(g,detalle,x,b,h,y,arco=false){
  const {box,panel}=g
  if(!detalle){
    panel(x,y,.036,b+.228,h+.201,0xc9b89d)
    panel(x,y,.048,b+.053,h+.039,sombra)
    panel(x,y,.063,b-.124,h-.12,0xbdb9a5,'visillo')
    if(arco)g.arch(x,y+h*.499,.148,b*.508,.295,.095,piedra,sombra)
    box(x,y-h/2-.049,.129,b+.172,.131,.271,ocre)
    return
  }
  const n=Math.max(3,Math.round(b/.229))
  for(let i=0;i<=n;i++)panel(x+b*(i/n-.5),y,.101,i%3?.034:.069,h,0x865d3e)
  for(let i=0;i<=7;i++)panel(x,y+h*(i/7-.5),.102,b+.044,i%3?.035:.06,nogal)
  if(b>1)g.railing(x,y-h/2+.062,.211,b+.026,.843,0x4e3932,true)
}

// Arco rebajado de las entradas peatonales y arco ancho de carruajes.
// La clave sobresale en los dos primeros, en el último se ve la veta.
function puertaEnArco(g,detalle,x,b,grande=false){
  const {panel,box,line}=g
  const y=grande?3.327:2.924, r=b/2, alza=grande?1.164:.779, c=grande?.362:.19
  const tono=grande?piedra:0xc1a37d, base=.139
  if(!detalle){
    panel(x,(y+base)/2,.028,b+.031,y-base,0x282222)
    panel(x,(y+base)/2,.056,b-.081,y-base-.05,grande?0x625650:0x785949,'madera')
    box(x,base,.117,b+.349,.129,.277,0x8a7f6d)
    g.arch(x,y,.218,r,alza,c,tono,0x362829,21,.151)
    for(const s of lados)box(x+s*(r+c/2),(y+base)/2,.104,c,y-base,.226,tono)
    if(!grande){
      box(x,y+alza+.128,.198,.268,.362,.203,0xc9ad87)
      for(const s of lados)box(x+s*(r+c/2),y,.118,c+.19,.153,.34,piedra)
    }
    return
  }
  for(let j=1;j<10;j++){
    const t=j*Math.PI/10, u=Math.cos(t),v=Math.sin(t)
    line(x+u*r,y+alza*v,x+(r+c)*u,y+v*(alza+c),.224,.017,0x876e53)
    if(!grande&&j%2===0)line(x,y,x+r*u,y+alza*v,.123,.044,ocre)
    if(grande)panel(x+r*(j/5-1),y*.514,.077,.017,y-.152,sombra)
  }
  for(const s of lados){
    if(grande)for(let j=1;j<8;j++)panel(x+s*(r+c/2),base+(y-base)*j/8,.224,c,.021,0x84694d)
    else for(let j=0;j<4;j++)g.frame(x+s*b*.234,.556+j*.673,.121,b*.398,.512,0x6e482f,.038,.084)
  }
  if(grande){
    const rojo=0xa32c2d
    g.ring(x,2.416,.117,0,0,.496,cal,23)
    g.ring(x,2.416,.135,.405,.412,.058,rojo,23)
    g.label('E',x,2.416,.143,.364,.554,hierro)
    line(x-.242,2.089,x+.243,2.741,.151,.061,rojo)
    g.label('NO ESTACIONAR',x,1.763,.128,1.854,.191,cal)
    g.label('Las 24 Hrs',x,1.529,.129,1.08,.142,cal)
  }else box(x,y,.121,b+.293,.108,.136,ocre)
}

function tiendaAngosta(g,detalle,x,b,i){
  const {panel,box}=g
  if(!detalle){
    panel(x,1.558,.036,b+.159,2.926,0x292524)
    panel(x,1.447,.059,b-.04,2.551,0xb6b7ac,i===0?'telas':'ropa')
    panel(x,2.719,.098,b,.298,0xb5afa1,'cortinaMetal')
    box(x,2.937,.131,b+.061,.104,.173,0x594235)
  }else{
    for(let j=0;j<13;j++)panel(x+b*(j/12-.5),3.104,.136,.043,.256,nogal)
    for(const s of lados)box(x+s*b/2,1.5,.085,.051,2.771,.115,sombra)
    if(i===1){
      box(x+.623,1.067,.298,.619,1.831,.164,0xc9bb9b,.102)
      for(let j=0;j<6;j++)for(let k=0;k<2;k++)g.ring(x+.487+k*.261,.354+.284*j,.421,.086,.115,.033,0x576e67,4)
    }
  }
}

function cuerpoOchava(g,detalle){
  const {W,box,panel}=g
  if(!detalle){
    panel(W/2,1.609,.041,W*.536,2.928,0x261d1e)
    panel(W/2,1.472,.059,W*.506,2.467,0xbaa098,'telas')
    box(W/2,4.771,.352,W*.468,1.174,.761,verde)
    box(W/2,4.156,.335,W*.507,.172,.856,0x438277)
    panel(W/2,4.941,.746,W*.461,.785,0x98ba96,'estuco')
  }else{
    for(let j=0;j<19;j++)panel(W*(.247+.028*j),3.021,.077,.058,.312,nogal)
    for(let j=0;j<45;j++)panel(W*(.286+g.r()*.436),4.797+.521*g.r(),.759,.057+.094*g.r(),.083,repinte)
  }
  maderaAlta(g,detalle,W/2,1.403,2.027,5.722)
}

function casonaMurguia(g,detalle){
  const {W,H,p,box,panel,r}=g
  const lateral=p.calle==='MURGUÍA'
  if(!detalle){
    g.band(.511,.81,.023,zocalo)
    g.band(H-.513,.09,.173,0x936f4f)
    g.band(H-.319,.263,.228,0x967754)
    g.band(H-.197,.116,.29,0x815f40)
    g.band(H-.042,.11,.639,sombra)
    g.mosaico(W/2,H/2,.008,W,H,p.color,'estuco',4.697,4.163)
  }else{
    for(let a=.263;a<W;a+=.512)box(a,H-.154,.309,.114,.162,.782,0x664534,-.146)
    for(let i=0;i<W*7;i++){
      const a=r()*W,y=5.386+.5*r()+Math.sin(a*.36)*.136
      panel(a,y,.024,.044+.131*r(),.028+.086*r(),i%4?0x98a68e:0xceb898)
    }
  }
  if(p.ochava)return cuerpoOchava(g,detalle)
  if(lateral){
    // Hacia Velasco, la misma cornisa continúa sobre el enfoscado claro.
    for(let j=0;j<6;j++){
      const x=W*(.086+j*.165)
      puertaEnArco(g,detalle,x,j===4?1.697:1.41)
      maderaAlta(g,detalle,x,1.051,1.953,5.762,j===5)
    }
    if(!detalle){
      box(W*.071,4.849,.293,W*.118,.964,.601,0x9d956f)
      panel(.953*W,2.017,.04,.073*W,2.368,0xd09a3b,'afiches')
    }else garabato(g,.497*W,.626*W,1.371,0x6b5240,.033)
    return
  }
  puertaEnArco(g,detalle,W*.126,1.481)
  puertaEnArco(g,detalle,W*.336,1.959)
  tiendaAngosta(g,detalle,W*.511,1.549,0)
  tiendaAngosta(g,detalle,W*.682,1.558,1)
  puertaEnArco(g,detalle,W*.878,3.281,true)
  for(const [f,b,h] of [[.126,1.162,2.153],[.336,1.724,2.345],[.511,1.427,2.194],[.682,1.331,2.198],[.878,.892,1.932]]){
    maderaAlta(g,detalle,W*f,b,h,5.657,f===.336)
  }
  if(!detalle){
    g.ring(W*.034,3.779,.048,0,0,.284,0x795243)
    g.ring(W*.034,3.779,.068,.266,.278,.069,0xd4bb91)
    box(W*.976,H+.167,-1.628,.604,1.522,.614,0x916249)
  }else{
    cajaLuz(g,.974*W,5.237)
    for(let j=0;j<12;j++)panel(W*r(),1.421+r()*.32,.033,.055+r()*.079,.047,0xad976e)
  }
}

export const esquinaCasonaMurguia={casonaMurguia}
