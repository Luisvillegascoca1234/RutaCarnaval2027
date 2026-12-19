import { faldon } from './pagadorSotomayorCubiertas'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal, nogal, hierro, lados, vano, zocalo, garabato } from './potosiNorteCasas'

const ladrillo=0xb3886b, junta=0x867163, carmin=0x8f3e32

// Paños perdidos en el revoque. La línea irregular continúa sobre las
// juntas del adobe y deja ver los extremos escalonados de cada hilada.
function desconchado(g,x,y,b,h,d=.025,c=ladrillo){
  const {r,quad,panel}=g
  let a=x-b*.337,z=x+b*.21
  const n=Math.ceil(h/.21)
  for(let j=0;j<n;j++){
    const w=b*(.89-.49*Math.abs((j+1)/n*2-1))
    const i=x-w*(.42+r()*.237),k=x+w*(.41+r()*.237)
    const lo=y+j*h/n,hi=y+(j+1)*h/n
    quad([a,lo,d],[z,lo,d],[k,hi,d],[i,hi,d],c)
    panel((i+k)/2,hi,d+.006,k-i,.014,junta)
    panel((i+k)/2+(j%2?.122:-.119),lo+h/(2*n),d+.012,.013,h/n,junta)
    a=i;z=k
  }
}

function medidores(g,x,alto){
  const {box,panel,line}=g
  box(x,.829,.079,.362,.521,.123,0x655954)
  panel(x,.837,.146,.311,.466,0xc3baae)
  for(const s of lados)line(x+s*.125,.665,x-s*.125,1.021,.157,.013,hierro)
  box(x,1.974,.057,.301,.29,.127,0x615d55)
  panel(x,1.979,.126,.239,.237,0xd4d1c4)
  panel(x,1.994,.135,.149,.107,0x585456)
  panel(x,(alto+2.079)/2,.07,.026,alto-2.079,0x6d625b)
  line(x,alto,x-.551,alto+.172,.073,.035,hierro)
}

function puertaTallada(g,detalle,x,b,h,c,conMarco,tinta,d=.061){
  vano(g,detalle,x,b,h,c,'madera',tinta,d)
  if(!detalle)return
  if(conMarco){
    for(const s of lados)g.box(x+s*(b/2+.133),h/2+.148,d+.052,.211,h+.078,.175,c)
    g.box(x,h+.262,d+.051,b+.482,.233,.187,c)
  }
  if(b<.687)return
  for(const s of lados)for(let k=0;k<3;k++){
    const lo=(k+.5)*(h-.155)/3+.18
    g.frame(x+s*b*.232,lo,d+.057,b*.356,(h-.163)*.246,0x6a4537,.019,.027)
  }
}

function azulejos(g){
  const n=Math.ceil(g.W/.492)
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    const a=i*g.W/n,b=a+g.W/n-.012,d=.038+j*.461
    g.quad([a,.127,d],[b,.127,d],[b,.127,d+.455],[a,.127,d+.455],(i+j)%2?0xbeaaa1:0xcec7bc)
  }
}

function casona(g,detalle,tipo){
  const {W,H,box,panel,band,quad,p}=g
  if(!detalle){
    const n=Math.ceil(W/3.182)
    for(let j=0;j<n;j++)panel((j+.5)*W/n,H/2,.009,W/n,H,p.color,'estuco')
    band(H-.069,.136,.129,0xb4a089)
    const bajo=['tres','pareja','esquina','damero','rosada'].includes(tipo)
    zocalo(g,bajo?.518:tipo==='vieja'?1.224:.852,tipo==='roja'?0xd7b994:0xbeb09d,'piedra',.016)
    if(['damero','tres','pareja','vieja'].includes(tipo))band(H-(tipo==='vieja'?.345:.971),.083,.111,0xae9a82)
    if(['estrecha','tejas','verde'].includes(tipo)){
      const c=tipo==='tejas'?0xba754f:0x9b5e41
      faldon(g,0,W,H-.067,.411,3.629,1.013,c,true)
    }
    if(tipo==='damero')azulejos(g)
    if(tipo==='desgaste'){
      panel(W/2,H-1.079,.021,W,.632,0x96ad99,'estuco')
      for(let i=0;i<5;i++)desconchado(g,W*(i+.57)/5,H-1.079+g.r()*.281,W*.224,.829,.034,0xb59672)
    }
    if(tipo==='tres'||tipo==='roja'){
      const n=Math.ceil(W/.61)
      for(let i=0;i<n;i++)panel(i*W/n,.391,.031,.036,.538,cal)
      for(const y of [.401,.637])panel(W/2,y,.033,W,.032,cal)
    }
  }else{
    if(tipo==='desgaste'){
      for(let j=0;j<33;j++){
        const x=W*(.484+.0115*j),h=.347+.516*g.r()
        panel(x,1.936+g.r()*.259,.031,.131,h,j%3?0x98aba6:0x93a5aa,'estuco')
      }
      g.label('4537',W*.9,2.173,.153,.354,.129,0xcbb9a4)
    }
    if(tipo==='tres'||tipo==='rosada'||tipo==='verde')garabato(g,W*.512,W*.691,1.273,tipo==='tres'?0x68534e:0x487455,.047)
    if(tipo==='gris'){
      for(let k=0;k<3;k++){
        let y=1.405+k*1.106
        for(let j=0;j<16;j++){
          const h=y+.163*(g.r()-.5)
          g.line(j*W/16,y,(j+1)*W/16,h,.036,.036,0x9b9487)
          y=h
        }
      }
    }
    if(tipo==='tierra'||tipo==='tienda'||tipo==='verde'){
      desconchado(g,W*.902,H-1.584,W*.182,1.446)
      desconchado(g,W*.341,1.02,W*.129,.83,.036,0xb99b81)
      g.line(W*.829,H-.233,W*.762,H-1.11,.045,.017,0x715e4d)
      g.line(W*.762,H-1.11,W*.794,H-2.018,.045,.019,0x715e4d)
    }
    if(tipo==='esquina'&&p.ochava){
      desconchado(g,W*.469,.939,W*.962,H-1.49,.041,0xa5896c)
      desconchado(g,W*.763,1.091,W*.452,1.368,.054,0x9a7f62)
    }
  }
}

function tapiaPagadorNorte(g,detalle){
  const {W,H,p,panel,box}=g,t=p.tipo
  casona(g,detalle,t)
  if(p.ochava)return
  const puerta=(f,b=.857,h=2.258,c=nogal,marco=false,tinta=cal)=>puertaTallada(g,detalle,W*f,b,h,c,marco,tinta)
  const ventanaBaja=(f,b=1.123,y=1.821,h=1.023,c=nogal)=>{
    ventana(g,detalle,W*f,y,b,h,c,'cortina',.061,Math.max(2,Math.ceil(b/.592)))
    if(detalle)rejas(g,W*f,y,.169,b,h,hierro)
  }
  switch(t){
    case 'pareja':
      puerta(.127,.742,2.16)
      puerta(.808,.827,2.157)
      ventanaBaja(.461,1.268,1.622,.958)
      if(detalle){
        medidores(g,W*.941,3.103)
        g.frame(W*.463,1.64,.132,1.487,1.139,0xbca588,.081,.123)
      }
      break
    case 'roja':
      puerta(.631,1.027,2.332,0xe1d7c2,true,0xe5aaa1)
      if(detalle)medidores(g,W*.467,3.591)
      break
    case 'estrecha':
      puerta(.496,.976,2.411,0xc5ad8c,true)
      break
    case 'tierra':
      puerta(.101,.777,1.962)
      ventanaBaja(.296,.973,1.783,.982)
      puerta(.566,.933,2.19,0xc9a78b,true)
      ventanaBaja(.818,1.007,1.783,.993)
      if(detalle){
        panel(W*.566,2.621,.142,1.556,.356,0xa5c3be,'estuco')
        for(let j=0;j<6;j++)panel(W*.566,2.49+j*.045,.151,1.112+g.r()*.227,.014,0x9c9781)
      }
      break
    case 'gris':
      vano(g,detalle,W*.419,1.267,2.237,0x766f65,'metal',0x91a292)
      if(!detalle){
        panel(W*.873,1.267,.062,.994,2.241,0x3d322a)
        panel(W*.895,1.258,.079,.517,2.224,0xdec39c,'madera')
      }else medidores(g,W*.781,3.831)
      break
    case 'tienda':
      puerta(.179,.82,2.266)
      if(!detalle){
        panel(W*.494,1.344,.06,.918,2.326,0x393430)
        panel(W*.494,.954,.086,.873,1.139,0xc5372e)
        box(W*.494,.226,.094,1.086,.227,.304,0xa09182)
      }else{
        g.label('Coca-Cola',W*.494,1.302,.11,.79,.144,cal)
        for(const s of lados)box(W*.494+s*.205,.814,.119,.128,.489,.061,0x8a281a)
        medidores(g,W*.659,3.819)
      }
      break
    case 'porton':
      vano(g,detalle,W*.778,2.803,3.311,0x885243,'metal',0xa44437)
      puerta(.321,.982,2.377,0x73563d)
      if(detalle){
        medidores(g,W*.451,3.741)
        for(let j=0;j<5;j++)for(const s of lados)g.line(W*.321,.416+j*.374,W*.321+s*.393,.684+j*.374,.169,.028,0x8f7655)
      }
      break
    case 'damero':
      puerta(.087,.618,2.046)
      puerta(.677,.966,2.357)
      if(detalle)medidores(g,W*.187,3.331)
      break
    case 'desgaste':
      ventanaBaja(.173,1.081,1.981,1.095)
      puerta(.353,.984,2.278,0x897562)
      puerta(.899,.713,2.102,0x886e56)
      break
    case 'tejas':
      puerta(.158,.868,2.141)
      ventanaBaja(.481,1.019,1.896,.924)
      puerta(.756,.693,1.682)
      break
    case 'verde':
      puerta(.103,.981,2.247,0xb09d79,true,0x98aba1)
      for(const f of [.349,.593,.845]){
        puerta(f,1.046,2.45,0xd5be9b,true)
        if(!detalle){
          box(W*f,2.791,.092,1.628,.109,.219,0xdac5a8)
          for(const s of lados)box(W*f+s*.683,3.749,.059,.237,.778,.181,0xcbbb9d)
        }
      }
      if(detalle){
        panel(W*.837,1.955,.163,.695,.395,cal)
        g.label('SE ALQUILA',W*.837,1.976,.179,.604,.102,0x604c45)
      }
      break
    case 'vieja':
      puerta(.114,1.297,2.728,0x786252,true)
      for(const f of [.356,.572,.782])ventanaBaja(f,1.349,1.947,1.277,0x794d3b)
      for(const f of [.117,.36,.574,.789])ventana(g,detalle,W*f,4.572,1.317,.971,0x91644b,'visillo',.061,3)
      if(detalle){
        medidores(g,W*.208,5.281)
        desconchado(g,W*.248,3.241,1.32,.763,.027,0xcfb995)
        for(const f of [.31,.678,.912])g.line(W*f,H-.211,W*f-.132,H-1.287,.039,.019,0x9e8f7e)
      }
      break
    case 'rosada':
    case 'tres':
      for(const f of [.126,.438,.812])puerta(f,t==='tres'?.791:1.008,t==='tres'?2.068:2.324,t==='tres'?0xe8deda:nogal,false,0xedb4a8)
      if(detalle)medidores(g,W*.237,3.918)
      break
    case 'esquina':
      puerta(.321,.813,2.243)
      for(const f of [.592,.836]){
        ventanaBaja(f,1.304,1.793,.984,0xe0d8c4)
        if(detalle)for(const s of lados)g.ring(W*f+s*.173,1.87,.185,.107,.108,.021,cal)
      }
      if(!detalle)box(W*.71,2.885,.129,W*.562,.146,.253,0xd2bfa9)
      break
  }
}

function astaSotomayor(g,detalle) {
  const {W,H,panel,box}=g
  for(const s of lados){
    const x=W/2+s*.216*W
    puertaTallada(g,detalle,x,s===1?.882:1.051,2.16,0xe2d4b7,false,0xe09e85)
    ventana(g,detalle,x,3.889,1.505,.978,0x669473,'cortina',.033,2)
  }
  if(!detalle){
    box(W/2,H-.023,.066,W,.12,.23,0xc4b59c)
    panel(W/2,4.027,.238,1.732,.054,0x8b7d65)
    g.flag(W*.323,3.968,.247,1.791,.779,[carmin,0xdba725,0x298456])
  }else medidores(g,W*.577,4.889)
}

export const tapiasSotomayor={tapiaPagadorNorte,astaSotomayor}
