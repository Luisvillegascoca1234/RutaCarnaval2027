import { cajaLuz } from './potosiCasas'
import { garabato, cal, hierro, lados, vano, zocalo } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'
import { cubiertaOchava } from './cubiertaOchava'

const nogal=0x704531, azul=0x2c526f, tiza=0xefe3d0, pardo=0x624639

function puertaNoviembrePagador(g,detalle){
  const {W,H,band,panel}=g
  const x=W*.53
  cubiertaOchava(g,detalle,true,true,0x7e7165,0x5e5048,{chapa:true,alto:.584})
  if(!detalle){
    g.mosaico(W/2,H/2,.018,W,H,0xd8c8a9,'estuco',2.469,2.765)
    zocalo(g,.578,0xa28773,'cemento',.023)
    band(H-.118,.157,.148,0xcbbb9b)
  }
  puertaVieja(g,detalle,x,1.519,2.81,nogal,.092,4)
  if(!detalle)return
  panel(x,2.703,.181,1.44,.369,0x37312c,'cristal')
  for(let j=-1;j<=1;j++)panel(x+j*.354,2.713,.189,.041,.372,nogal)
  panel(W*.151,2.99,.073,.392,.201,0xb69563)
  garabato(g,.241,.622,1.161,0x806d5e,.08)
}

function cortina(g,x,b,y,h,c){
  g.box(x,y,.152,b,h,.097,c)
  for(let j=0;j<h/.09;j++)g.panel(x,y-h/2+j*.09,.214,b,.019,0x653f37)
}

function tubos(g,x,y,d){
  const {ring,box}=g
  for(let j=0;j<4;j++){
    const n=j%2?4:5
    for(let k=0;k<n;k++){
      const a=x+(k-(n-1)/2)*.119,v=y+j*.098
      box(a,v,d-.251,.095,.094,.486,tiza)
      ring(a,v,d,.001,.001,.047,hierro,7)
      ring(a,v,d+.009,.039,.039,.02,cal,9)
    }
  }
}

function esquineraCochabamba(g,detalle){
  const {W,H,p,box,panel,label,band}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xcabcaa,'cemento',3.113,2.647)
    zocalo(g,.72,0xae9985,'piedra',.023)
    for(const [y,k,d] of [[H-.081,.133,.187],[H-.248,.094,.13],[3.796,.126,.105]])band(y,k,d,0xe0cdb2)
  }
  if(p.ochava){
    const x=W*.491
    vano(g,detalle,x,1.651,2.691,pardo,'ferreteria',0x988673,.089)
    if(!detalle){
      panel(x,2.963,.227,1.757,.384,0x572e2c)
      box(x,3.417,.172,1.309,.451,.278,0x337f83)
      box(x,3.927,.149,1.248,.418,.244,cal)
      return
    }
    label('FERRETERÍA',x,2.96,.242,1.571,.212,cal)
    label('SICA',x+.271,3.944,.291,.522,.185,0x378d88)
    for(let i=0;i<5;i++)g.ring(x-.473+.237*i,3.383,.336,.044,.056,.031,cal,8)
    const a=x-.354
    box(a,.791,.255,.837,1.206,.337,0x473a31)
    for(const s of lados)box(a+s*.386,1.084,.491,.043,1.826,.042,0x66656b)
    for(let i=0;i<6;i++)box(a,.306+i*.151,.546,.876,.065,.082,0x817d78)
    for(let i=0;i<2;i++)tubos(g,a+.091*i,1.267+i*.417,.671-i*.129)
    tubos(g,x-.608,2.119,.349)
    cajaLuz(g,W*.896,1.423)
    return
  }
  const x=.565*W
  for(const [f,b,t,h] of [[.189,1.651,'ferreteria',2.442],[.371,.833,'porton',2.168],[.565,2.247,'libros',2.869],[.876,1.423,'cortinaMetal',2.867]])
    vano(g,detalle,W*f,b,h,pardo,t,t==='cortinaMetal'||t==='porton'?0xb96757:0xc9bba3,.072)
  if(!detalle)return
  panel(W*.189,2.878,.119,1.973,.719,cal)
  label('COLOR',W*.189,2.874,.146,1.717,.47,0x9e3831)
  label('COLOR',W*.189-.012,2.914,.156,1.667,.361,azul)
  cortina(g,x,2.219,2.488,.879,0xa6655b)
  box(x,3.294,.152,2.432,.851,.272,0x356d65)
  label('IMPRENTA',x,3.513,.302,2.019,.226,cal)
  label('TIPOGRAFÍA   OFFSET',x,3.221,.303,2.108,.153,tiza)
  label('EN GENERAL',x,3.013,.302,1.483,.126,cal)
  panel(.876*W,2.912,.216,1.512,.343,pardo)
  label('FERRETERÍA',.876*W,2.918,.234,1.416,.191,cal)
  cajaLuz(g,W*.431,1.878,.134)
  panel(W*.716,1.722,.093,.596,.782,tiza,'afiches')
}

export const retornosPagador={puertaNoviembrePagador,esquineraCochabamba}
