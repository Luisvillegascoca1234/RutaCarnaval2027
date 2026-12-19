import {miradorCurvo} from './edificiosOctubre'
import {ventana} from './carpinteria'
import {banderola} from './localesCentro'
import {rejas} from './edificiosPagador'

const cal=0xf3eee1, marfil=0xe8cb98, verde=0x197046, negro=0x2e3231,
      menta=0x6eb59e, nogal=0x774233, gris=0xaba294, caña=0xe1ca77
const lados=[-1,1]

function sanGerardo(g,detalle){
  const {p,W,H,panel,box,band,label}=g
  const seis=p.calle==='6 DE OCTUBRE', x=W/2
  if(!detalle){
    band(.998,1.832,.021,menta)
    band(1.071,.077,.092,0x4f947b)
    band(H-.579,.131,.154,0x508264)
    band(H-.041,.126,.211,0x567d60)
    if(p.ochava) {
      panel(x,1.791,.052,W*.57,3.381,0x454b42,'cortinaMetal')
      box(x,4.052,.193,W*.967,1.082,.289,caña)
    }
  }
  if(p.ochava) {
    if(detalle){
      label('COOPERATIVA DE AHORRO Y CRÉDITO',x,4.309,.343,W*.946,.221,verde)
      label('SAN GERARDO Ltda.',x,3.842,.343,W*.718,.316,verde)
      for (const s of lados){
        box(x+s*W*.388,2.438,.074,.41,.432,.084,negro)
        g.ring(x+s*W*.403,3.861,.349,.15,.15,.032,verde)
      }
    }
    return
  }
  const n=seis?2:6
  for(let i=0;i<n;i++){
    const x=W*(i+.5)/n
    const puerta=!seis&&i===1
    const h=puerta?3.331:2.471,b=puerta?1.433:1.025,y=3.827-h/2
    if(!detalle){
      panel(x,y,.034,b,h,puerta?0x275e44:0x453e2c,puerta?'porton':'cristal')
      g.frame(x,y,.111,b,h,0x978350,.051,.118)
    }else rejas(g,x,y,.139,b,h,verde)
  }
  if(detalle&&seis) {
    const a=W-.816
    box(a,4.832,.933,.123,2.759,.577,caña)
    box(a,6.474,.912,.128,.59,1.934,caña)
    for(const s of lados){
      box(a,4.843+s*1.529,.548,.077,.092,1.118,negro)
      label('COOPERATIVA',a+s*.078,6.574,.913,1.803,.238,verde,-s*Math.PI/2)
      label('SAN',a+s*.076,6.321,.913,1.228,.221,verde,-s*Math.PI/2)
      for(let j=0;j<7;j++)label('GERARDO'[j],a+s*.079,5.954-j*.366,.936,.419,.314,verde,-s*Math.PI/2)
    }
    g.lamp(a-.816,2.666,.441)
  }
}

// El nivel en construcción queda libre entre columnas. El plano del
// escaparate se adelanta sobre la mampostería y envuelve los tres lados.
function adelaida(g,detalle) {
  const {W,p,box,panel,label,band}=g
  const seis=p.calle==='6 DE OCTUBRE', n=p.ochava?1:seis?1:2
  const x=W/2,fondo=p.ochava?1.561:2.927
  if(!detalle){
    box(x,3.412,-fondo/2,W,6.811,fondo,gris)
    band(3.574,.373,.671,gris)
    band(4.046,.837,.685,0xb5b2ab)
    panel(x,5.751,.673,W,2.749,0x918878,'espejo')
    band(7.149,.215,.694,0xbeb9ab)
    box(x,10.216,-fondo/2+.319,W,.217,fondo+.691,gris)
    box(x,7.689,.544,W,.92,.154,0x975e48)
    for(const y of [7.72,10.695]){
      panel(x,y,.632,W,.834,0xd6b79b,'ladrillo')
      if(y>9)box(x,y,.525,W,.809,.196,0xb2674a)
    }
    for(let i=0;i<n;i++){
      const y=1.636+(p.ochava?0:.488),b=W/n*.816,h=p.ochava?3.018:2.023,a=W*(i+.5)/n
      panel(a,y,.039,b,h,0xb9bab0,'botica')
      box(W*i/n+.124,5.382,.127,.242,10.825,.294,gris)
      box(W*i/n+.163,11.253,.127,.24,1.625,.241,gris)
      box(a,11.883,.127,W/n,.231,.273,gris)
    }
  }else {
    const m=Math.ceil(W/1.064)
    for(let j=0;j<m;j++)panel(j*W/m,5.741,.708,.038,2.763,negro)
    for(let j=0;j<n;j++){
      rejas(g,W*(j+.5)/n,p.ochava?1.636:2.124,.085,W/n*.815,p.ochava?3.035:2.046,negro)
      for(let k=0;k<3;k++)box((j+k/3)*W/n,9.344,.46,.039,2.489,.045,nogal)
    }
    if(seis&&!p.ochava) {
      banderola(g,.739,5.761,'FARMACIA','amarillo',true,1.291,.601)
      box(.738,4.126,1.326,.197,.643,1.697,0xf3d655)
      for(const s of lados)label('ADELAIDA',.738+s*.106,4.192,1.326,1.614,.278,0x185886,-s*Math.PI/2)
    }
  }
}

function consultorioSeis(g,detalle) {
  const {W,H,panel,box,band,label}=g
  const m=W/3
  if(!detalle){
    box(W*.5,6.916,.345,W,H-3.261,.694,0xd1a268)
    for(const y of [4.465,7.882,H-.148])band(y,.142,.82,marfil)
    for(let j=0;j<4;j++){
      const x=.138+(W-.276)*j/3
      box(x,2.999,.249,.233,.686,.528,cal)
      if(j<3)panel((j+.5)*m,1.74,.014,m,3.257,0x796d60,'piedra')
    }
    panel(m*.483,1.534,.062,m*.763,2.867,0xb54c39,'cortinaMetal')
    panel(W*.5,1.604,.08,m*.776,2.026,0xd1cec4,'cristal')
    panel(W*.5,1.676,.09,m*.768,1.408,0xc3bab0)
    panel(m*2.487,1.532,.038,m*.448,2.862,0xca7d5c,'madera')
  }else {
    label('CONSULTORIO',W*.5,2.146,.129,m*.565,.203,negro)
    label('DENTAL',W*.5,1.906,.129,m*.394,.211,negro)
    label('RAYOS X',W*.5,1.314,.129,.831,.153,negro)
    g.railing(W*.5,H-.05,.717,W,.874,nogal)
  }
  for(let j=0;j<2;j++)for(let i=0;i<3;i++)ventana(g,detalle,(i+.5)*m,5.529+j*3.407,m-.227,1.951,0x803c30,i===2?'oficina':'cortina',.723,5)
}

function hamilton(g,detalle){
  const {W,panel,label,band,box}=g
  if(!detalle){
    band(.682,1.154,.035,0xa29683)
    for(let j=0;j<5;j++)panel(W*(j+.5)/5,.683,.038,W/5,1.126,0xc0b099,'piedra')
    band(4.521,.153,.248,marfil)
    for(const x of [.087,.206])panel(x*W,2.051,.05,.753,1.926,0x73726d,'cristal')
    for(const x of [.394,.761])panel(x*W,1.511,.056,x<.5?1.483:2.193,2.795,0xd0d6c8,'porton')
    box(W*.762,3.748,.26,3.122,1.021,.318,0x2466a5)
  }else{
    label('BAR',W*.181,3.968,.074,.774,.201,negro)
    label('HAMILTON',W*.193,3.473,.1,2.761,.536,negro)
    label('Pollos',W*.678,3.99,.421,.861,.296,0xf3cf73)
    label('SAN JOSÉ',W*.791,3.623,.421,1.864,.345,cal)
    for (const x of [.087,.206])rejas(g,x*W,2.051,.092,.753,1.926,negro)
  }
}
export const edificiosNoviembreOeste={sanGerardo,adelaida,consultorioSeis,hamilton,vamesEsquina,naranjaNoviembre,flamingo}

// Esta casa de esquina no es el otro local de Vames junto a Velasco.
// En 2015 dos carteles ocultan parte de la carpintería de la ochava.
function vamesEsquina(g,detalle){
  const {W,p,H,band,panel,box,label,arch}=g, x=W/2, azul=0x215389
  if(!detalle){
    band(2.662,4.518,.018,0xe3ded2)
    band(.629,1.19,.041,0x5d4940)
    band(4.861,.157,.101,0x9c8165)
    for(const [h,d,c] of [[H-1.216,.193,0x965840],[H-.981,.27,0x9e714c],[H-.814,.329,0xb08362],[H-.074,.148,0x946743]])band(h,.152,d,c)
  }
  if(p.ochava) {
    if(!detalle){
      panel(x,2.511,.063,1.729,4.715,0x773e3e,'madera')
      panel(x,6.527,.039,1.759,2.743,0x9a7d61,'oficina')
      arch(x,7.793,.122,.892,.681,.146,0x754332,0x493931)
      arch(x,8.373,.279,1.193,.613,.179,0xa45739,0xc49871)
      box(x,5.49,.368,W*.916,5.062,.258,azul)
      panel(x,7.338,.507,W*.911,1.25,cal)
      panel(x,5.012,.517,W*.895,2.717,0xb6c6cd,'ferreteria')
      panel(x,3.438,.518,W*.903,.903,0xb88c6f,'repuestos')
    }else {
      label('MAQUINARIAS',x,7.736,.523,W*.84,.215,azul)
      label('VAMES',x,7.199,.525,W*.834,.726,azul)
      label('IMPORTACIONES',x,6.583,.526,W*.881,.248,cal)
      rejas(g,x,1.256,.131,1.719,2.256,negro)
    }
    return
  }
  const seis=p.calle==='6 DE OCTUBRE', n=seis?5:4
  for(let i=0;i<n;i++){
    const u=(i+.5)*W/n
    ventana(g,detalle,u,6.503,1.259,2.184,0x765139,'visillo',.042,2)
    if(seis){
      if(!detalle)panel(u,2.386,.084,1.371,3.858,0x775d50,i===3?'madera':'visillo')
      else rejas(g,u,2.462,.172,1.422,3.832,negro)
    }else if(i===3) {
      if(!detalle){
        panel(u,1.468,.064,1.943,2.632,0xc27562,'cortinaMetal')
        ventana(g,false,u,3.862,1.916,1.477,marfil,'visillo')
        box(u,2.861,.167,1.961,.379,.217,caña)
      }else{
        label('GUNYS',u,2.921,.281,1.569,.192,negro)
        label('DISCO',u,2.761,.284,.738,.119,negro)
        const a=u+1.057
        box(a,4.037,.675,.102,1.53,1.054,0xc6292e)
        box(a,4.448,.678,.112,.686,1.069,0xf0c148)
        for(const s of lados){
          for(const [t,y,h,c] of [['DISCOTECA',4.613,.15,negro],['GUNYS',4.33,.274,negro],['Coca-Cola',3.709,.235,cal]])
            label(t,a+s*.069,y,.684,.973,h,c,-s*Math.PI/2)
        }
      }
    }
  }
  if(!seis){
    const a=W*.192
    if(!detalle) {
      panel(a,2.937,.064,W*.369,3.771,azul)
      panel(a-1.345,4.236,.078,2.961,.917,cal)
      panel(a,2.403,.081,W*.362,1.991,0xcebb8c,'ferreteria')
      panel(W*.518,2.684,.072,W*.239,3.822,0xf1e6d2,'porton')
    }else{
      label('VAMES',a-1.345,4.231,.086,2.668,.672,azul)
      label('EQUIPOS DE CONSTRUCCIÓN',a,1.391,.098,W*.33,.234,cal)
    }
  }
}
function naranjaNoviembre(g,detalle) {
  const {W,H,band,box,panel}=g
  if(!detalle){
    band(.691,1.157,.027,0x898076)
    for (const y of [3.474,H-1.171,H-.783,H-.096])band(y,.123,.127,cal)
    for(const x of [.26,.741])panel(W*x,1.511,.071,x===.26?1.39:3.871,2.772,0xa64b31,x<.5?'madera':'cochera')
    box(W*.14,1.246,.146,.249,.263,.129,0x766054)
  }
  ventana(g,detalle,W*.091,2.159,1.463,1.029,0x863d2e,'visillo',.069,3)
  if(detalle)rejas(g,W*.091,2.159,.161,1.43,1.092,0x844b38)
}
function flamingo(g,detalle) {
  const {W,H,box,panel,band,label}=g,rosa=0xdaad9e
  if(!detalle) {
    const n=Math.ceil(W/2.163)
    for(let j=0;j<n;j++)for(let k=0;k<3;k++)panel((j+.5)*W/n,1.447+2.863*k,.021,W/n,2.866,cal,'azulejos')
    box(W*.866,(3.651+H)/2,.434,W*.268,H-3.651,.811,rosa)
    for(const y of [2.631,6.718,6.903,H-.176])band(y,.088,.132,0x746352)
    panel(W*.431,1.593,.083,W*.568,2.821,0x777368,'cristal')
    panel(W*.891,1.481,.073,1.317,2.731,0xe5ac68,'madera')
  }
  for(let i=0;i<5;i++){
    if(i)miradorCurvo(g,detalle,0,W*.721,3.572+i*3.337,3.331,1.007,cal,'espejo',.701)
    else ventana(g,detalle,W*.518,5.032,W*.378,1.959,negro,'visillo',.095,5)
    ventana(g,detalle,W*.861,5.043+i*3.337,W*.196,i?.692:1.793,negro,'cristal',.878,3)
  }
  if(detalle) {
    g.grille(W*.431,1.593,.158,W*.568,2.816,.294,0x745645)
    rejas(g,W*.431,1.593,.172,W*.569,2.811,negro)
    for(const x of [.082*W,.755*W]){
      box(x,3.62,.876,.116,.915,1.541,0x3b3035)
      for(const s of lados){
        label('KARAOKE',x+s*.076,3.818,.887,1.361,.246,0xeb9aac,-s*Math.PI/2)
        label('Flamingo',x+s*.077,3.425,.895,1.306,.23,cal,-s*Math.PI/2)
      }
    }
  }
  if(!detalle)band(H-.091,.141,1.127,cal)
}
