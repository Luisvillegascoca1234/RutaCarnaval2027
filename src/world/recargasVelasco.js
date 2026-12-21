import { ventana } from './carpinteria'
import { cal, hierro, nogal, vano, zocalo } from './potosiNorteCasas'
import { tejado, colgante, cajaLuz } from './potosiCasas'
import { puertaVieja } from './octubreNortePiezas'
import { pantalon } from './ropaMier'

const verde=0x8da540,mostaza=0xba8647,azul=0x323765,celeste=0x5497ac,vino=0x95362c

function vivaVelasco(g,detalle){
  const {W,H,panel,label}=g
  const a=W*.556
  tejado(g,detalle,{fondo:3.143,alto:.863,d:.547})
  vano(g,detalle,a,1.606,2.366,0x793728,'celulares',0xd4b86c,.089)
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,0xe5ddd1,'estuco',2.333,2.714)
    g.quad([0,.132,.029],[W,.132,.029],[W,1.346,.029],[0,3.574,.029],verde)
    g.ring(W*.234,2.049,.04,.831,.813,.117,cal,20)
    panel(a,2.729,.128,2.145,.472,0xf8d97a)
    return
  }
  label('viva',W*.553,3.666,.04,2.149,.487,verde)
  label('ESTÁS VIVO',W*.695,3.326,.042,1.013,.147,hierro)
  label('FOTOCOPIAS Y RECARGAS',a,2.736,.151,1.984,.185,vino)
  colgante(g,W*.245,3.477,1.553,.776,verde,(f,x,y,d)=>{
    f.label('viva',x+.358,y+.142,d,.618,.261,cal)
    f.label('FOTOCOPIAS',x-.251,y-.052,d,.882,.149,azul)
  })
  cajaLuz(g,W*.893,1.46)
}

function portalesVelasco(g,detalle){
  const {W,H,box,panel,label}=g
  tejado(g,detalle,{fondo:3.143,alto:.863,d:.547})
  if(!detalle){
    g.mosaico(W*.281,H/2,.013,W*.562,H,0xd3a36f,'estuco',2.41,2.889)
    g.mosaico(W*.781,H/2,.014,W*.438,H,0xe3ded1,'estuco',2.41,2.889)
    zocalo(g,.577,0x967059)
    box(.326*W,2.897,.337,.421*W,.121,.746,0x78685a,.206)
  }else{
    cajaLuz(g,W*.061,1.341,.051)
    panel(W*.946,1.614,.046,.627,.924,cal,'afiches')
    const a=W*.613
    box(a,1.036,.338,1.25,1.764,.536,0xc8bc97)
    panel(a,1.43,.624,1.18,.726,cal,'celulares')
    panel(a,1.913,.629,1.264,.227,cal)
    label('RECARGAS',a,1.914,.646,1.128,.138,vino)
    for(let i=0;i<3;i++)box(a+(i-1)*.361,1.29,.645,.321,.603,.019,0x80a1a5)
  }
  puertaVieja(g,detalle,.169*W,1.452,2.41,nogal,.082,2)
  vano(g,detalle,W*.42,1.785,2.421,nogal,'ropa',0xbaa483,.072)
  vano(g,detalle,W*.789,2.037,2.336,hierro,'abarrotes',0xc2b1a3,.057)
}

function puntoVelasco(g,detalle){
  const {W,H,band,panel,box,label}=g
  const x=W*.327
  for(const [f,b] of [[.122,.209],[.328,.194],[.524,.193],[.845,.24]]){
    const a=W*f
    if(!detalle){
      box(a,1.843,.084,W*b,3.628,.134,mostaza)
      if(f===.122)panel(a,1.802,.17,1.456,2.529,cal,'porton')
    }
    if(f===.122)continue
    vano(g,detalle,a,W*b-.572,2.986,0xab9c7c,f<.44?'oficina':f<.7?'celulares':'ropa',0xdbcdb8,.182)
    if(detalle)panel(a,2.931,.281,W*b-.513,.451,cal,'cortinaMetal')
  }
  ventana(g,detalle,W*.121,4.113,.453,1.124,hierro,'oficina',.041,1)
  if(!detalle){
    band(H-.463,.841,.097,mostaza)
    panel(W*.674,3.517,.035,.168,1.493,0x665446)
    box(x,4.377,.141,.209*W,1.433,.24,azul)
    box(W*.69,1.866,.46,1.734,.084,.993,azul,.151)
    return
  }
  label('Punto',x-.299,4.734,.283,1.889,.403,cal)
  label('Entel',x+.103,4.082,.286,2.227,.461,cal)
  g.ring(x+.979,4.706,.292,.342,.248,.024,celeste)
  label('entel',x+.979,4.719,.306,.608,.163,cal)
  panel(x,2.332,.25,2.141,.611,cal)
  label('RECARGAS',x,2.506,.277,2.059,.214,azul)
  label('INTERNET',x,2.214,.276,1.942,.197,vino)
  for(let j=0;j<4;j++)pantalon(g,W*.856+.548*(j-1.5),.14,.393,2+j,j===1)
  for(let i=0;i<2;i++)for(let j=0;j<4;j++){
    const a=W*.69+.392*(j-1.5)
    box(a,.471+i*.615,.439,.348,.601,.336,0x745537)
    panel(a,.485+i*.615,.621,.334,.607,cal,'telas')
  }
}

export const recargasVelasco={vivaVelasco,portalesVelasco,puntoVelasco}
