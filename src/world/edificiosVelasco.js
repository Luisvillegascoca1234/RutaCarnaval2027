import { plantaBaja, banderola } from './localesCentro'
import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

const lados=[-1,1],cal=0xf5f1e8,piedra=0xb0a599,hierro=0x3c3b3a,azul=0x22518a,oxido=0xb75b46

// Edificio salmón. El muro cortina, entre las dos líneas de pilastras
// amarillas, sólo aparece en la diagonal de Montesinos.
function salmonMontesinos(g,detalle){
  const {W,H,p,panel,band,box}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/4.261)),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++)panel((i+.5)*b,1.971,.016,b,3.745,0xdacfb9,'baldosa')
    band(.784,1.32,.023,piedra)
    band(3.813,.317,.86,0xe2be86)
    band(H-.128,.219,.886,0xe4b580)
    band((H+3.86)*.5,H-3.86,.627,p.color)
  }
  if(p.ochava){
    if(!detalle){
      for(let i=0;i<3;i++){
        const x=W*(i+.5)/3
        for(let j=0;j<5;j++)panel(x,5.373+3.054*j,.65,W/3,3.071,j%2?0xd498a5:0xb1aca5,j%2?'cortina':'oficina')
        for(const s of lados)box(x+s*(W/6-.058),11.561,.724,.122,15.873,.359,i===1?0xefc771:0xe6b968)
      }
      for(const k of lados)box(W*.5+k*(W*.5-.081),11.56,.721,.182,15.91,.397,oxido)
      panel(W/2,1.778,.091,W*.466,2.675,cal,'cristal')
      panel(W/2,3.142,.124,W*.51,.523,0x794d3c,'metal')
      for(let j=0;j<3;j++)box(W/2,.161+.112*j,.287,W*.533,.114,.691-.144*j,0xc6916d)
    }else{
      for(let i=1;i<5;i++)panel(W/2,3.881+i*3.054,.682,W,.067,hierro)
      for(const k of lados){
        g.line(W/2,3.245,W/2+k*.387,3.045,.152,.066,0xe5b857)
        g.line(W/2,3.13,W/2+k*.616,3.245,.154,.046,0xe5b857)
        panel(W/2+k*.463,1.856,.121,.059,2.423,hierro)
      }
    }
  }else{
    plantaBaja(g,detalle)
    for(let i=0;i<n;i++){
      const x=(i+.5)*b
      if(!detalle)box(x-b*.488,11.432,.746,.183,15.643,.417,oxido)
      for(let j=0;j<5;j++){
        const y=5.632+3.046*j
        ventana(g,detalle,x,y,b*.69,1.725,oxido,j%3?'cortina':'visillo',.649,4)
      }
    }
  }
}

function capitol(g,detalle){
  const {W,H,p,panel,band,box,label}=g
  const n=Math.ceil(W/3.527),b=W/n
  if(!detalle){
    for(let i=0;i<n;i++)panel((i+.5)*b,.703,.021,b,1.135,0xb49976,'piedra')
    band(H-.128,.144,.354,0x694432)
  }
  if(p.ochava){
    if(!detalle){
      band(H-.544,.489,.032,0x528bb0)
      band(1.542,.544,.042,azul)
      panel(W/2,1.889,.072,W*.427,2.961,0x876654,'madera')
      for(let j=0;j<3;j++)box(W*.5,.165+.112*j,.239,W*.491,.111,.693-j*.171,piedra)
    }else{
      g.ring(W*.733,3.912,.118,.368,.373,.027,azul,16)
      label('entel',W*.735,3.89,.143,W*.212,.272,azul)
      label('punto',W*.38,3.86,.149,W*.351,.38,azul)
      banderola(g,W-.416,3.646,'punto entel','azul',false,1.586)
    }
    return
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(i===n-2){
      if(!detalle){
        panel(x,1.557,.079,1.554,2.861,cal,'madera')
        box(x,3.041,.189,1.887,.108,.441,piedra)
      }
    }else if(i===n-1){
      if(detalle)g.ring(x,2.316,.061,.327,.333,.072,piedra,16)
      else for(let j=0;j<16;j++){
        const q=k=>[x+.349*Math.cos(k*Math.PI/8),2.316+.341*Math.sin(k*Math.PI/8),.054]
        g.quad([x,2.316,.054],q(j),q(j+1),[x,2.316,.054],0x6d6b6b)
      }
    }else ventana(g,detalle,x,2.264,1.195,1.073,0x715e4f,'visillo',.039,2)
  }
  if(detalle&&p.calle==='VELASCO GALVARRO')banderola(g,W*.373,3.726,'RESIDENCIAL CAPITOL','blanco',false,1.661)
}

function sindicato(g,detalle){
  const {W,H,band,panel,box,label,line}=g
  if(!detalle){
    band(H-.081,.156,.223,0xcca66a)
    band(.295,.377,.032,0x73877c)
    panel(W*.897,1.91,.072,W*.147,2.883,0xe7d6ad,'madera')
    g.frame(W*.897,1.934,.143,W*.153,2.964,0xd8c5ad,.186)
    for(let j=0;j<3;j++)box(W*.897,.179+.137*j,.298,W*.161,.144,.694-.164*j,piedra)
  }
  for(const v of [.213,.362,.608,.738]){
    ventana(g,detalle,W*v,2.512,1.219,1.982,0xc9a97c,'cortina',.041)
    if(detalle)rejas(g,W*v,2.512,.17,1.215,1.992,0xb4905b)
  }
  if(!detalle)return
  const oro=0xb88d55,cafe=0x965b3b
  label('Sindicato de Trabajadores de Obras Públicas Municipales en Construcción',W*.48,4.592,.056,W*.886,.231,cafe)
  label('Fundado el 23 Enero de 1953',W*.484,4.234,.059,W*.348,.208,cafe)
  label('Oruro    Bolivia',W*.48,3.902,.054,W*.179,.182,cafe)
  for(let j=0;j<3;j++)panel(W*.571,.666+j*.117,.073,W*.499,.072,0xca9d68)
  for(let i=0;i<5;i++){
    const x=W*(.045+i*.064), h=[1.534,1.139,.719,.557,.36][i]
    const y=.463+h, k=i===3?-1:1
    g.quad([x-.186,.444,.057],[x+.216,.444,.057],[x+.342,y,.057],[x-.285,y,.057],oro)
    g.ring(x,y+.217,.089,.025,.034,.122,oro)
    if(i<4){
      line(x+.21*k,y-.204,x+.496*k,y+.341,.073,.152,oro)
      if(i===1||i===3)line(x+.496*k,y+.341,x+.273*k,y+.564,.074,.146,oro)
      g.ring(x+(i===1||i===3?.257:.511)*k,y+(i===1||i===3?.653:.469),.091,.018,.018,.064,oro)
    }
  }
}

// Dos paños de cristal sobre la entrada enrejada. Los tres filetes
// dorados llegan hasta el arco que sobresale del remate superior.
function vidrioVelasco(g,detalle){
  const {W,H,box,panel,band,arch}=g
  const oro=0xc39c69
  if(!detalle){
    for(let i=0;i<6;i++)panel(W*(i+.5)/6,.987,.029,W/6,1.776,0xb3afa6,'baldosa')
    panel(W*.473,1.943,.087,W*.174,3.11,0x6e5240,'malla')
    for(let i=0;i<4;i++)box(W*.473,.168+.125*i,.441,W*.193,.131,.867-i*.185,piedra)
    band(H-.092,.161,.154,cal)
  }
  for(let i=0;i<3;i++){
    const x=W*[.171,.474,.813][i], b=W*[.239,.193,.227][i], d=i===1?1.097:.938
    const n=i===0?4:5,alto=(H-3.716)/n
    if(!detalle){
      box(x,(H+3.671)/2,d/2,b,H-3.671,d,i===0?0xdac6a4:0x375268)
      for(let j=0;j<n;j++){
        panel(x,3.716+(j+.529)*alto,d+.027,b-.028,alto*(i===0?.639:1),0xdedfd6,i===0?'visillo':'espejo')
        box(x,3.682+j*alto,d*.5,b+.083,.078,d+.139,i===0?cal:0x425665)
      }
      if(i===1){
        arch(x,H-.087,d+.14,b*.358,1.21,.144,oro,0x495557)
        for(const k of lados)for(let j=0;j<3;j++){
          const a=x+k*(b*.209+j*.183)
          box(a,H/2+1.889,d+.172,.129,H-3.633,.211,j%2?cal:oro)
          for(const y of [7.072,11.339,15.906])box(a,y,d+.215,.169,.116,.314,cal)
        }
      }
    }else{
      for(const k of lados)panel(x+b*.256*k,(H+3.675)/2,d+.048,.041,H-3.677,hierro)
      if(i<2)rejas(g,x,2.153,.166,b*.716,1.715,cal)
    }
  }
}

function torreVino(g,detalle){
  const {W,H,p,box,panel,band}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/4.4)),b=W/n
  const vino=0x9b3f3d,crema=0xe0b690
  const alto=(H-3.997)/5
  if(!detalle){
    for(let i=0;i<2*n;i++)panel(W*(i+.5)/(2*n),2.063,.037,W/(2*n),3.902,0xcbb099,'baldosa')
    band(3.883,.204,.727,crema)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,d=i%2?.856:1.094
    if(!detalle){
      panel(x,1.673,.097,b*.628,2.907,0xd9b988,'cristal')
      g.frame(x,1.646,.151,b*.64,2.937,0x96553e)
      panel(x,2.855,.213,b*.66,.682,0x858884,'cortinaMetal')
      panel(x,3.49,.117,b*.647,.373,0x604940,'cristal')
      box(x,(H+3.873)*.5,d/2,b-.296,H-3.873,d,crema)
      for(const k of lados)box(x+k*(b*.5-.164),H*.5+1.972,d-.103,.172,H-3.772,.404,vino)
      for(let j=0;j<5;j++){
        const y=3.931+j*alto
        const cristal=p.ochava&&j>0&&j<4
        if(!cristal) {
          box(x,y+.481,d,b-.327,.261,.095,vino)
          box(x,y+.951,d,b-.294,.123,.176,vino)
        }
        panel(x,y+alto*(cristal?.5:.586),d+.046,b*.881,cristal?alto:alto*.54,0xe5dce0,cristal?'espejo':'cortina')
        box(x,y+alto-.081,d,b-.297,.175,.263,vino)
      }
      if(p.ochava)box(x,H+.172,d*.5,b-.921,.764,d+.152,crema)
    }else{
      for(const k of lados)for(let j=0;j<5;j++)
        panel(x+k*b*.203,3.952+alto*(j+.603),d+.101,.041,alto*.536,hierro)
      for(const k of lados)box(x+k*b*.27,1.451,.192,.049,2.15,.074,0xae8454)
    }
  }
}

function tecnoquimica(g,detalle){
  const {W,H,panel,band,box,label,line}=g
  if(!detalle){
    band(.618,1.061,.053,0x937b64)
    band(H-.135,.175,.189,0xbc8354)
    panel(W*.5,1.513,.137,W*.651,2.822,0xbcb292,'visillo')
    g.frame(W*.5,1.521,.211,W*.659,2.851,0x804738,.102)
    box(W/2,3.617,.161,W*.951,1.105,.218,cal)
  }else{
    label('LABORATORIO QUÍMICO',W*.57,3.902,.291,W*.72,.223,0x183268)
    label('TECNOQUÍMICA',W*.57,3.622,.293,W*.661,.271,0x183268)
    label('ANÁLISIS DE MINERALES Y METALES',W*.57,3.304,.293,W*.716,.122,0xa94c31)
    g.ring(W*.119,3.51,.314,.208,.204,.028,azul,16)
    for(const k of lados)line(W*.119+k*.06,3.719,W*.119+k*.06,3.959,.311,.034,azul)
    panel(W*.119,3.492,.309,.426,.031,azul)
    for(const k of [-1,0,1])box(W*(.5+k*.171),1.466,.214,.057,2.676,.073,0x663b2a)
  }
}

function curvaCochabamba(g,detalle){
  const {W,H,p,box,band,quad,panel,plano}=g
  const oro=0xcfaf72, vidrio=0x7289a9
  const pisos=7, h=(H-3.729)/pisos
  plantaBaja(g,detalle,p.locales,3.61)
  if(!detalle){
    band(3.691,.297,.761,oro)
    band(H-.127,.23,.97,oro)
  }
  if(p.ochava){
    const k=i=>[W*i/8,.557+.724*Math.sin(i*Math.PI/8)]
    for(let i=0;i<8;i++){
      const [a,d]=k(i),[b,e]=k(i+1)
      const f=plano(a,d,b,e)
      if(!detalle){
        for(let j=0;j<pisos;j++){
          f.panel(f.W/2,3.729+h*(j+.5),.011,f.W+.018,h+.014,vidrio,'espejo')
          if(j===0||j===3||j===5)f.band(3.794+j*h,.351,.093,oro)
        }
        for(const y of [3.689,H])quad([a,y,0],[b,y,0],[b,y,e],[a,y,d],oro)
      }else{
        for(let j=0;j<pisos;j++)f.panel(f.W/2,3.728+h*(j+.533),.043,f.W,.041,0x3c474c)
        if(i===2||i===6)f.box(0,(H+3.691)/2,.081,.173,H-3.7,.118,oro)
      }
    }
    return
  }
  const n=Math.max(1,Math.round(W/4.81)),b=W/n
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(!detalle)box(x,(H+3.628)/2,.266,b,H-3.629,.571,cal)
    for(let j=0;j<pisos;j++){
      const y=3.654+j*h
      if(!detalle){
        box(x,y+.726,.553,b-.621,1.165,.69,cal)
        for(let k=0;k<3;k++)panel(x,y+.411+k*.232,.925,b-.558,.037,0xb89766)
      }
      ventana(g,detalle,x,y+h*.638,b*.721,h*.485,0xb59c71,'cortina',.597,4)
    }
    if(!detalle)for(const s of lados)box(x+s*b*.443,(H+3.611)/2,.445,.223,H-3.612,.963,i%2?oro:cal)
  }
}

function cristalCochabamba(g,detalle){
  const {W,H,p,panel,box,band}=g
  plantaBaja(g,detalle,p.locales,3.65)
  const n=p.ochava?1:Math.max(2,Math.round(W/4.609)),b=W/n
  if(!detalle){
    for(const h of [1.694,3.898])band(h,.053,.021,0x515556)
    band(4.404,.182,.342,cal)
    band(10.465,.349,.766,piedra)
    band(H-.081,.171,.765,0x917460)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b,d=i%2?.513:.988
    if(!detalle){
      panel(x,5.838,.118,b+.013,2.947,0xb6c0bc,'espejo')
      box(x,8.949,d/2,b,3.172,d,0x49596d)
      panel(x,8.892,d+.026,b+.013,3.104,0xbbbdb8,'espejo')
      if(!p.ochava&&i%4===0)panel(x,9.386,d+.058,b,2.342,0x3d85b8,'lona')
      box(x-b/2+.165,11.97,.193,.213,3.12,.379,0xafa592)
      panel(x,11.786,.029,b,2.807,0x705348,'ladrillo')
    }else{
      for(const k of lados){
        panel(x+k*b*.236,5.804,.153,.048,2.91,hierro)
        panel(x+k*b*.236,8.915,d+.066,.037,2.934,hierro)
      }
      for(let j=0;j<7;j++){
        const X=x-b/2+b*(j+.5)/7
        box(X,11.919,.792,.079,3.163,.136,0x9c886b)
        box(X,7.338,d*.486,.089,.17,d+.142,0x795741)
      }
    }
  }
}

function andes(g,detalle){
  const {W,H,panel,band,label,box}=g
  if(!detalle){
    band(.573,.927,.051,0x387ca6)
    band(H-1.072,.129,.131,piedra)
    panel(W/2,1.557,.096,W*.448,2.855,0xaf8366,'madera')
    g.frame(W/2,1.564,.158,W*.448,2.875,0x72614f)
  }else{
    const tinta=0xa54831
    label('LIMPIEZA',W/2,3.947,.176,W*.811,.354,tinta)
    label('ANDES DRY CLEANERS',W/2,3.462,.097,W*.845,.197,tinta)
    for(const [i,l] of [['LIMPIEZA','EN','SECO'],['LAVADO','A','VAPOR']].entries()){
      const x=W*(.129+i*.741)
      for(const [j,txt] of l.entries())label(txt,x,2.542-j*.384,.117,W*.224,.197,tinta)
    }
  }
}


// El paño central de vidrio es más claro que las dos aletas laterales.
// La tienda de electricidad ocupa el corte de la esquina, bajo el volado.
function luminex(g,detalle){
  const {W,H,p,box,band,panel,label}=g
  const verde=0x326558, metal=0x30514e
  const n=p.ochava?3:Math.max(2,Math.round(W/3.64)),b=W/n, alto=(H-4.361)/5
  if(!detalle){
    band(4.313,.176,.834,cal)
    band(H-.077,.138,1.022,verde)
    for(const y of [1.291,2.624])band(y,.028,.039,metal)
    for(let i=0;i<n;i++){
      const x=b*(i+.5)
      panel(x,3.765,.047,b-.121,.848,0xe0d6c3,'oficina')
      for(let k=0;k<3;k++)panel(x+b*(k-1)*.308,3.765,.084,.039,.859,0xb8a583)
      panel(x-b*.486,2.118,.044,.035,4.179,metal)
    }
  }
  if(p.ochava) {
    if(!detalle){
      panel(W*.494,1.448,.094,W*.489,2.659,0xc6bdb6,'ferreteria')
      panel(W*.495,1.406,.141,W*.228,2.575,0x252328)
      panel(W*.501,1.62,.148,W*.149,1.883,0x8d8b82,'ferreteria')
      box(W*.478,2.844,.211,W*.532,.842,.239,cal)
      panel(W*.478,2.655,.333,W*.532,.381,0x275088)
    }else{
      label('LUMINEX',W*.475,3.041,.345,W*.474,.323,0x983534)
      label('CABLES     •     MATERIAL ELÉCTRICO',W*.478,2.662,.346,W*.497,.137,cal)
      for(const [i,marca] of ['MASA','TRUPER','MOELLER','PRETUL','ABB'].entries()){
        const x=W*.844,y=2.77-i*.473,c=[azul,0x9a6729,azul,0x1f3c58,0x9e2226][i]
        panel(x,y,.102,W*.162,.349,i%2?c:cal)
        label(marca,x,y,.116,W*.152,.169,i%2?0xf7c54f:c)
      }
      for(const k of lados){
        const x=W*(.49+k*.197)
        panel(x,1.531,.181,.544,1.892,0xfbfbfc,'repuestos')
        for(let j=0;j<4;j++)box(x,.605+j*.457,.256,.58,.051,.54,hierro)
        for(const s of lados)box(x+s*.278,1.35,.439,.036,2.378,.054,hierro)
        g.round(x,.123,.841,.688,.201,0xe7ebed)
        for(let j=0;j<3;j++)g.round(x,.217+j*.243,.303+j*.243,.688,.21,azul)
      }
    }
  }else{
    plantaBaja(g,detalle,p.locales,3.233)
    if(detalle&&p.calle==='VELASCO GALVARRO')banderola(g,W-.425,4.19,'LUMINEX','blanco',true,1.5,.791)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5),d=p.ochava?i===1?.919:1.053:i%2?.593:.844
    if(!detalle){
      box(x,H*.5+2.157,d/2,b,H-4.324,d,p.ochava?metal:0xeee7d5)
      for(const k of lados){
        const c=p.ochava?metal:k===1?verde:cal
        box(x+k*(b/2-.077),H*.5+2.152,d,.132,H-4.258,.132,c)
      }
    }
    for(let j=0;j<5;j++){
      const y=4.361+alto*(j+.5)
      if(p.ochava){
        if(!detalle)panel(x,y,d+.014,b-.096,alto-.022,i===1?0xbad1dc:0x528ca9,'espejo')
        else{
          panel(x,y,d+.038,.027,alto,metal)
          panel(x,y+.109,d+.042,b-.122,.026,metal)
          if(j===0||j===3)g.frame(x-.19*b,y-.346,d+.083,b*.327,.79,metal,.033,.055)
        }
      }else{
        if(!detalle)panel(x,y,d+.017,b*.49,alto,0xf2e8cc,'estuco')
        ventana(g,detalle,x,y+.053,b*.466,1.683,verde,'cortina',d+.073)
      }
    }
  }
}

function escudo(g,x,y,b){
  const {quad,ring,label,panel,line}=g
  const rojo=0xae3734,verde=0x39734b
  for(const [q,c,d] of [[1,rojo,.109],[.939,cal,.125]]){
    const p=(u,v)=>[x+u*b*q,y+v*b*q,d]
    quad(p(-.5,.584),p(.5,.584),p(.5,-.142),p(-.5,-.142),c)
    quad(p(-.5,-.139),p(.5,-.139),p(.379,-.427),p(-.379,-.427),c)
    quad(p(-.379,-.425),p(.379,-.425),p(0,-.718),p(0,-.718),c)
    g.arch(x,y+b*q*.578,d+.005,b*q*.49,b*q*.083,.009,c,c,12,.009)
  }
  for(const [j,c] of [rojo,0xf0bc49,verde].entries())panel(x,y+b*(.524-.066*j),.151,b*.832,b*.067,c)
  label('POLICÍA   MILITAR',x,y+.229*b,.158,b*.821,b*.096,hierro)
  ring(x,y-.158*b,.17,.024,.024,b*.289,rojo,24)
  for(const k of lados){
    line(x-.199*b*k,y+.015*b,x+.153*b*k,y-.219*b,.192,.081*b,cal)
    line(x+.133*b*k,y-.214*b,x+.199*b*k,y-.339*b,.195,.064*b,hierro)
    line(x-.199*b*k,y+.015*b,x+.153*b*k,y-.219*b,.204,.045*b,hierro)
  }
}

// Crujía blanca de la Policía Militar, con verja, dos mástiles y
// persianas ciegas. La cornisa sube sólo sobre el segundo cuerpo.
function policiaMilitar(g,detalle){
  const {W,H,box,band,panel,quad}=g
  const piedra=0x90918e, hierro=0x6a4335
  const n=13,b=W/n,puerta=4
  if(!detalle){
    for(let i=0;i<n;i++)panel(b*(i+.5),.538,.056,b,.847,0xb5b1ad,'piedra')
    band(H-.698,.248,.201,piedra)
    band(H-.46,.113,.277,cal)
    band(H-.064,.124,.225,piedra)
  }
  for(let i=0;i<n;i++){
    const x=b*(i+.5)
    if(i===puerta){
      if(!detalle){
        panel(x,2.313,.089,b,4.449,0x645642)
        panel(x,2.681,.093,b*.82,3.411,0x9c9378,'cemento')
        box(x,H-.616,.278,b+.224,.949,.849,0xbfb7aa)
        for(let j=0;j<2;j++){
          const X=x+b*(j?.411:-.411)
          box(X,H+.682,.258,.049,2.42,.051,hierro)
          g.flag(X,H+1.35,.316,1.194,.803,j?[0xb73527,0xe7bd34,0x498465]:[cal,0xb22b21])
        }
      }else{
        const n=Math.ceil(b/.136)
        for(let j=0;j<=n;j++)box(x-b/2+j*b/n,1.911,.134,.042,3.556,.048,hierro)
        for(const h of [.231,1.571,3.098,3.637])box(x,h,.176,b,.051,.076,hierro)
        for(let j=0;j<8;j++)g.ring(x+b*(j-3.5)/8,3.339,.182,b*.054,.184,.028,hierro)
        g.ring(x,1.738,.187,.569,.58,.039,hierro,22)
        g.ring(x,1.738,.19,.489,.497,.035,hierro,22)
      }
    }else if(i===2||i===3){
      if(detalle){
        if(i===3)escudo(g,x,2.977,b*.709)
        else{
          g.ring(x,2.746,.129,.061,.072,.618,0x436650,16)
          g.arch(x,3.183,.162,.587,.525,.041,hierro,cal)
          g.label('PM',x,3.423,.179,.496,.254,hierro)
          for(const k of lados)g.line(x+.226*k,2.28,x+.457*k,1.699,.129,.33,0x436650)
        }
      }
    }else{
      const reja=i<2
      const esPuerta=i===n-1
      const c=esPuerta?'madera':reja?'visillo':'cortinaMetal'
      if(!detalle){
        panel(x,esPuerta?1.764:1.993,.086,b*.553,esPuerta?3.204:2.359,reja?cal:0x975d47,c)
        g.frame(x,esPuerta?1.764:1.993,.172,b*.553,esPuerta?3.204:2.359,esPuerta?hierro:piedra)
      }else if(reja)rejas(g,x,1.986,.203,b*.557,2.352,0x493631)
    }
    if(!detalle){
      const alto=i>=7&&i<=10?H+2.682:H+.149
      const a=b*i+.117
      box(a,alto/2,.131,.35,alto,.276,piedra)
      for(const y of [1.18,H-.56,alto-.11])box(a,y,.179,.544,.204,.386,piedra)
    }
  }
  const x=b*8.5, ancho=b*3
  if(!detalle){
    box(x,H+1.244,-1.53,ancho,2.496,3.031,cal)
    quad([x-ancho*.5,H+2.392,.043],[x+ancho*.5,H+2.392,.043],[x,H+3.588,.043],[x,H+3.588,.043],cal)
    for(const k of lados){
      g.line(x+k*ancho*.518,H+2.401,x,H+3.616,.21,.234,piedra)
      panel(x+k*b*.782,H+1.11,.138,1.35,2.214,0xac9f94,'cristal')
      box(x+k*b*.782,H+1.082,.211,.071,2.269,.115,hierro)
    }
  }
}

function tapiaMilitar(g,detalle){
  const {W,H,band,box,panel}=g
  const gris=0x94918a
  if(!detalle){
    band(H-.682,.259,.213,gris)
    band(H-.464,.113,.269,cal)
    band(H-.052,.122,.217,gris)
    band(.566,.908,.049,0x99928d)
    const n=Math.ceil(W/4.05)
    for(let i=0;i<n;i++){
      const x=W*(i+.14)/n
      if(i===0||i===3||i===n-1)box(x,H/2,.115,.334,H,.288,gris)
      box(x,H-.274,.097,.279,.887,.306,gris)
      box(x,H+.137,.136,.435,.182,.437,gris)
    }
    for(let i=0;i<3;i++)panel(W*(.83+i*.065),2.186,.073,1.769,1.56,cal,'visillo')
    panel(W*.214,2.34,.084,4.613,4.441,0x484749,'metal')
  }else{
    for(let i=0;i<3;i++)rejas(g,W*(.83+i*.065),2.186,.185,1.73,1.63,hierro)
    panel(W*.214,2.274,.129,.069,4.37,hierro)
  }
}

function rejasMontesinos(g,detalle){
  const {W,H,p,panel,band,box}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/3.01)),b=W/n
  if(!detalle) {
    band(.616,1.026,.051,0xada79e)
    band(3.854,.087,.176,p.color)
    band(H-.877,.123,.224,cal)
    band(H-.095,.175,.29,cal)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    for(const y of [2.464,5.464]){
      if(!detalle){
        panel(x,y,.053,b*.653,1.721,0xb5aca6,'visillo')
        g.frame(x,y,.225,b*.692,1.811,p.color,.181,.208)
        box(x,y-1.066,.132,b*.759,.151,.312,cal)
      }else{
        rejas(g,x,y,.246,b*.671,1.718,cal)
        for(let j=0;j<7;j++)panel(x,y-.744+.242*j,.268,b*.677,.042,cal)
      }
    }
  }
}

// En 2015 la calamina cubría el zócalo completo. Las placas rojas
// giran hacia el oeste con una hilera de ventanas altas en cada piso.
function fachadaRoja(g,detalle){
  const {W,H,box,panel,band,plano}=g
  const rojo=0xc95452,azul=0x81b7b2
  const alto=(H-3.251)/5
  if(!detalle){
    band(H-.126,.217,1.242,cal)
    const n=Math.ceil(W/1.056)
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n,h=2.837+.106*Math.sin(2*i)
      panel(x,h*.5+.117,.332,W/n,h,i%2?0xbeb6a7:0xdbd8cc,'metal')
      box(x-W/(2*n),h*.5+.117,.348,.061,h,.056,0xa69f92)
    }
    const lateral=plano(W,-8.681,W,.82)
    lateral.panel(lateral.W/2,(H+3.183)/2,.136,lateral.W,H-3.183,rojo)
  }
  for(let j=0;j<5;j++){
    const y=3.251+j*alto
    if(!detalle){
      band(y,.74,.862,cal)
      for(let i=0;i<6;i++)panel(W*(i+.5)/6,y+alto*.561,.074,W/6-.041,alto-.56,azul,'espejo')
      box(W*.857,y+alto*.301,.437,W*.286,alto*.598,.914,rojo)
      box(W*.871,y+alto*.876,.437,W*.256,alto*.261,.914,rojo)
      for(let k=0;k<=5;k++)box(W*(.01+k*.138),y+alto/2,.317,.333,alto,.634,cal)
      box(W*.856,y+alto*.674,.41,W*.279,.508,.903,0x356c64)
      for(let k=0;k<3;k++)box(W*.343,y+.805+.768*k,.761,W*.684,.087,.081,cal)
    }else{
      for(let k=0;k<4;k++)box(W*(.144+k*.165),y+alto*.546,.745,.034,alto*.87,.042,cal)
      for(const k of lados)g.line(W*.324,y+.303,W*(.324+k*.062),y+2.841,.707,.081,cal)
    }
  }
  if(detalle){
    box(W*.529,2.366,.411,3.91,.376,.063,cal)
    g.label('EDIFICIO EN CONSTRUCCIÓN',W*.529,2.361,.452,3.767,.211,rojo)
  }
}

function alojamientoAroma(g,detalle){
  const {W,H,p,band,box,panel,frame,label}=g
  const n=p.ochava?1:Math.max(2,Math.round(W/4.202)),b=W/n
  const metal=0x68534a
  if(!detalle){
    band(.592,.948,.044,0xb7a59e)
    band(3.389,.243,.706,0xd39b90)
    band(8.069,9.214,.623,p.color)
    band(H-.308,.323,.874,0xe0b79d)
    band(H-.044,.126,.954,cal)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*b
    if(p.ochava||i===n-1){
      if(!detalle){
        panel(x,1.522,.066,1.521,2.809,0x705045,'porton')
        frame(x,1.522,.129,1.552,2.814,metal)
        box(x,3.519,.709,1.846,.791,.196,0x40545a)
      }else{
        label('ALOJAMIENTO',x,3.602,.831,1.633,.163,0xe6ce85)
        label('TV  •  BAÑOS',x,3.351,.832,1.366,.112,cal)
      }
    }else{
      ventana(g,detalle,x,2.077,b*.403,1.453,metal,'cortina')
      if(detalle)rejas(g,x,2.077,.226,b*.415,1.514,hierro)
    }
    for(let j=0;j<3;j++){
      const y=5.591+j*3.006
      const largo=p.ochava?b*.978:j===2?b*.862:b*.769
      ventana(g,detalle,x,y,largo,1.497,metal,j===2?'oficina':'visillo',.644,6)
    }
    if(detalle&&i>0)box(i*b,8.063,.709,.074,9.129,.121,cal)
  }
  if(detalle&&!p.ochava)banderola(g,p.sobreAroma?W*.203:W*.544,5.952,'ALOJAMIENTO','marino',true,1.45,.511)
}

function esquinaRodriguez(g,detalle){
  const {W,H,p,box,panel,band,frame}=g
  if(!detalle){
    for(let i=0,n=Math.ceil(W/2.38);i<n;i++){
      for(let j=0;j<5;j++)panel(W*(i+.5)/n,5.022+j*2.71,.325,W/n,2.71,0xe5caba,'ladrillo')
      panel(W*(i+.5)/n,1.833,.02,W/n,3.421,0xb5a894,'azulejos')
    }
    band(10.596,14.108,.304,0xb3553a)
    band(H-.176,.226,.513,0xc5b5a5)
    for(let j=0;j<5;j++)band(3.644+j*3.024,.482,.47,0xafa596)
  }
  if(p.ochava){
    if(!detalle){
      panel(W/2,1.668,.086,W*.853,3.043,0xd5d2c9,'cochera')
      frame(W/2,1.688,.218,W*.864,3.111,0xccc2b9)
    }else g.grille(W/2,1.667,.119,W*.853,3.062,.428,0x5c5850)
  }else if(!detalle && W>5) {
    panel(W*.58,1.584,.068,1.342,2.916,0x825344,'madera')
    frame(W*.58,1.584,.12,1.363,2.917,0x8e7e73)
  }
  const n=p.ochava?1:Math.max(1,Math.round(W/3.416)),b=W/n
  for(let j=0;j<4;j++){
    const y=5.427+j*3.024
    for(let i=0;i<n;i++){
      const x=(i+.5)*b, d=p.ochava||i===1?.54:.356
      if(!detalle)box(x,y-.019,d/2,b,2.748,d-.026,0xad654b)
      ventana(g,detalle,x,y,b*.886,1.954,cal,'cortina',d,4)
      if(detalle)box(x,y+1.046,d+.064,b*.941,.135,.196,cal)
    }
  }
}

function arquitectos(g,detalle){
  const {W,H,box,panel,frame,label,band,ring}=g
  const teja=0x994e4b, laton=0x797347
  if(!detalle){
    band(.597,1.081,.035,0xc1bcb3)
    band(H-.075,.124,.136,cal)
    band(H-1.43,.079,.074,0xa79e90)
    box(W*.472,H+.092,.057,.936,.294,.123,cal)
    panel(W*.205,1.739,.067,W*.338,3.264,0xb3776f,'cochera')
    frame(W*.205,1.739,.158,W*.338,3.262,0xe4dcd2,.128)
    panel(W*.285,1.123,.089,.765,1.984,0x543e32,'madera')
    panel(W*.816,1.353,.059,1.471,2.492,teja,'porton')
    frame(W*.816,1.353,.166,1.527,2.513,0xe4dcd2,.138)
  }else {
    label('COLEGIO DE ARQUITECTOS DE ORURO',W*.312,H-.384,.148,W*.579,.235,laton)
    const x=W*.302
    ring(x,H-.883,.109,.217,.202,.047,laton)
    for(const s of lados){
      box(x+.331*s,H-.934,.059,.117,.423,.083,laton)
      box(x+.279*s,H-1.144,.059,.226,.062,.077,laton)
    }
    for(let i=0;i<5;i++)box(W*.527,2.119+(i-2)*.163,.169,W*.118,.04,.045,hierro)
    for(const a of [.391,.423,.681])box(W*a,1.857,.106,.201,.262,.144,0x9c968e)
  }
  ventana(g,detalle,W*.527,2.121,W*.108,.836,teja,'cortina')
}

function remanso(g,detalle){
  const {W,H,box,panel,band,label,frame,quad}=g
  if(!detalle){
    for(let i=0;i<3;i++)panel((i+.5)*W/3,1.748,.025,W/3,3.343,0x814239,'azulejos')
    panel(W*.376,1.575,.055,1.188,2.992,0x61524a,'malla')
    frame(W*.376,1.575,.123,1.195,3.013,0x695448)
    band((H+3.273)/2,H-3.273,.531,0xf2e4c3)
    for(let i=0;i<4;i++)band(3.37+i*3.257,.114,.618,cal)
    quad([0,H,.521],[W,H,.521],[W/2,H+.719,.521],[W/2,H+.719,.521],0xe7d9bb)
    for(const k of lados)g.line(W/2,H+.717,W*(.5+.481*k),H,.611,.105,cal)
    box(W/2,3.708,.617,2.438,.75,.192,0x417181)
  }else{
    label('EL REMANSO',W/2,3.862,.727,1.647,.167,cal)
    label('ALOJAMIENTO',W/2,3.551,.728,2.192,.221,cal)
    banderola(g,W*.916,3.786,'ALOJAMIENTO','marino',false,1.462,.456)
  }
  for(let i=0;i<3;i++){
    const y=5.578+i*3.259
    ventana(g,detalle,W/2,y,W*.897,1.726,0xb2a178,i===0?'cortina':'visillo',.547,4)
    if(!detalle)for(const k of lados)box(W*(.5+.475*k),y,.372,W*.051,2.767,.463,0xe5cc96)
  }
}

function hotelBolivia(g,detalle) {
  const {W,H,box,panel,band,label}=g
  const granate=0xc54943,turquesa=0x29665b
  const n=3,b=W/n
  plantaBaja(g,detalle)
  if(!detalle){
    band(H-.12,.201,.559,granate)
    for(let i=0;i<n;i++){
      box(b*(i+.5),(H+3.47)/2,.213,b,H-3.47,.426,turquesa)
      for(let j=0;j<4;j++){
        panel(b*(i+.5),5.127+j*3.252,.446,b-.2,3.13,0x7bba98,'verde')
        box(b*(i+.5),3.68+j*3.25,.53,b,.322,.254,granate)
      }
    }
  }else {
    for(let i=0;i<=n;i++){
      const x=b*i
      box(x,10.09,.584,.219,13.36,.426,granate)
      if(i<n)for(let k=1;k<=3;k++)panel(x+k*b/4,10.264,.497,.047,12.853,hierro)
    }
    banderola(g,b*.251,12.991,'HOTEL','rojo',true,1.45,.541)
    box(W*.5,3.478,.712,b*1.243,.75,.416,granate)
    label('HOTEL BOLIVIA',W*.5,3.475,.943,b*1.186,.38,cal)
  }
}

function casaTurquesa(g,detalle){
  const {W,H,box,panel,band,plano}=g
  const azul=0x2297ad, bordes=0x704d53, madera=0x897354
  plantaBaja(g,detalle)
  if(!detalle){
    band(5.488,3.562,.604,azul)
    box(W*.703,8.836,.303,W*.594,3.246,.606,azul)
  }
  for(const s of lados){
    const x=W*(.5+.298*s),h=s<0?7.253:H,b=W*.338
    const puntos=[[x-b*.5,.586],[x-b*.353,1.03],[x+b*.353,1.03],[x+b*.5,.586]]
    for(let j=0;j<3;j++){
      const mirador=plano(...puntos[j],...puntos[j+1])
      if(!detalle)mirador.box(mirador.W*.5,(3.625+h)/2,-.077,mirador.W+.046,h-3.625,.157,azul)
      for(let k=0;k<=(s<0?0:1);k++){
        const y=5.827+k*3.168
        ventana(mirador,detalle,mirador.W/2,y,mirador.W*.937,1.558,madera,k?'cristal':'visillo',.018,j===1?3:1)
        if(!detalle)mirador.band(y-.889,.137,.19,bordes)
      }
    }
    if(!detalle)for(let j=0;j<4;j++)box(x+b*(j-1.5)/3.74,h+.167,.726,.421,.359,.637,azul)
  }
  ventana(g,detalle,W/2,5.853,W*.119,1.381,bordes,'cristal',.645)
  if(detalle)for(const y of [4.569,8.74]){
    panel(W/2,y,.666,.563,.52,cal)
    panel(W/2,y,.685,.331,.319,bordes)
  }
}

export const edificiosVelasco={
  alojamientoAroma,esquinaRodriguez,arquitectos,remanso,casaTurquesa,hotelBolivia,
  salmonMontesinos,capitol,sindicato,vidrioVelasco,torreVino,tecnoquimica,
  curvaCochabamba,cristalCochabamba,andes,luminex,policiaMilitar,tapiaMilitar,rejasMontesinos,fachadaRoja,
}
