import { balcon, ventana } from './carpinteria'
import { banderola } from './localesCentro'
import { rejas } from './edificiosPagador'

const lados=[-1,1]
const hierro=0x353230, cal=0xf6f3eb, nogal=0x875332, crema=0xebdfc5, metal=0x8c7e70, verde=0x126143

function nacional(g,detalle){
  const {W,H,box,band,panel,arch,line,round,label}=g
  const n=5,paso=W/n
  if(!detalle) {
    band(.481,.834,.113,0x93816e)
    band(.945,.187,.172,0xb8a791)
    band(H-.146,.238,.377,crema)
    for(const s of lados) {
      box(W/2+s*(W/2-.412),H/2,.094,.854,H,.182,cal)
      box(W/2+s*(W/2-.417),H-.486,.123,.945,1.729,.231,crema)
    }
  }else {
    label('BANCO  NACIONAL  DE  BOLIVIA',W/2,H-1.71,.081,W*.721,.527,metal)
    box(W*.962,7.27,.824,.183,4.767,1.528,verde)
    for(const s of lados) {
      label('BNB',W*.962+s*.103,9.314,.838,1.127,.37,cal,-s*Math.PI/2)
      for(const [i,c] of [...'BANCO NACIONAL'].entries())label(c,W*.962+s*.103,8.713-i*.255,.652,.198,.165,cal,-s*Math.PI/2)
    }
    banderola(g,.673,4.086,'BNB 24','verde')
    for(let i=0;i<=n;i++)for(let j=-1;j<=1;j++){
      const x=Math.max(.365,Math.min(W-.365,i*paso))+j*.132
      const h=i===0||i===n?9.784:7.811
      box(x,1.091+h/2,.186,.063,h,.079,0xe7decc)
    }
  }
  for(let i=0;i<n;i++){
    const x=paso*(i+.5), puerta=i===2, lo=puerta?.26:1.028
    ventana(g,detalle,x,7.676,1.716,2.657,nogal,'cristal',.061,3)
    balcon(g,detalle,x,6.206,2.307,0xc3ae91,false,.828)
    if(!detalle) {
      for(const s of lados) {
        round(x+s*.976,lo,4.026,.138,.119,0xa79378,.126)
        for(let k=0;k<5;k++)box(x+s*.744,5.547+k*.112,.21+k*.026,.258+.044*k,.147,.416+k*.079,0xb59b7c)
      }
      panel(x,lo/2+2.019,.071,1.746,4.054-lo,puerta?0xf0d7c8:0xf2debf,puerta?'madera':'visillo')
      arch(x,4.017,.198,.891,.857,.139,cal,0x514032,16,.132)
      box(x,4.016,.123,1.799,.104,.163,nogal)
      if(puerta)for(let j=0;j<3;j++)box(x,.227+j*.094,.518-j*.147,1.922,.118,.531,metal)
    }else{
      for(let j=0;j<=9;j++) {
        const t=Math.PI*j/9
        line(x,4.048,x+.866*Math.cos(t),4.04+.841*Math.sin(t),.137,.039,0xc59b6a)
      }
      if(!puerta)rejas(g,x,2.51,.231,1.644,2.94,hierro)
      if(i===1){
        for(const h of [1.991,2.413]){
          box(x+1.358,h,.083,.613,.391,.108,0x443c34)
          label('ORURO',x+1.358,h,.154,.453,.078,0xc2af8d)
        }
      }
    }
  }
}

function agenciaFie(g,detalle){
  const {W,H,box,panel,band,quad,label}=g
  const rojo=0xb73055, azul=0x234883
  if(!detalle){
    band(.843,1.463,.026,rojo)
    quad([0,1.51,.031],[W*.394,1.51,.031],[W*.001,3.554,.031],[0,3.554,.031],rojo)
    quad([W,.992,.031],[W*.664,1.51,.031],[W,2.559,.031],[W,2.559,.031],rojo)
    box(W*.487,5.837,.028,.769,4.199,.073,rojo)
    for(let i=0;i<5;i++){
      const x=W*(i+.5)/5
      panel(x,1.923,.113,1.614,3.116,i===4?0x743333:0x8b99a8,i===0?'porton':i===3?'cristal':i===4?'madera':'cortinaMetal')
      if(i>0)box(x,1.965,.169,1.56,.071,.161,cal)
    }
    box(W*.479,4.056,.219,W*.728,1.072,.31,azul)
    box(W*.776,4.056,.231,W*.138,1.076,.308,rojo)
  }else{
    label('BancoFie',W*.447,4.069,.386,4.631,.538,cal)
    banderola(g,W*.713,6.166,'BancoFie','fie',false,2.313)
    banderola(g,W*.164,3.315,'Western Union','amarillo')
  }
  for(let j=0;j<6;j++)ventana(g,detalle,W*(j+.5)/6,5.993,W*.121,1.348,crema,'visillo')
}

function dignidad(g,detalle){
  const {W,H,panel,arch,band,label,box}=g
  if(!detalle){
    band(.456,.764,.134,0x978b7a)
    band(1.063,.244,.179,0xc3b5a6)
    band(4.68,.139,.189,cal)
    band(H-.463,.218,.338,crema)
    band(H-.228,.147,.437,crema)
    for(const f of [.146,.883])box(W*f,3.878,.237,2.41,1.012,.248,0xd5ba8c)
  }else {
    label('RENTA',W*.886,4.082,.371,1.24,.202,0x37373e)
    label('Dignidad',W*.884,3.741,.372,2.16,.393,0x394d64)
    label('LA VITALICIA',W*.146,3.961,.372,2.143,.275,0xa4382b)
    label('SEGUROS DE VIDA',W*.146,3.628,.372,2.071,.118,hierro)
    for(let x=.068;x<W;x+=.231)box(x,H-.622,.179,.077,.206,.257,crema)
  }
  for(let i=0;i<5;i++){
    const x=(i+.5)*W/5
    ventana(g,detalle,x,6.573,1.653,2.673,cal,'oficina',.067,3)
    if(i===0||i===4)balcon(g,detalle,x,5.119,2.476,0x9d8c77,true)
    if(!detalle){
      panel(x,1.943,.072,1.836,3.526,0xebeae3)
      panel(x,3.181,.092,1.631,.856,0x879091,'visillo')
      arch(x,3.553,.14,.883,.449,.115,cal,0x65675e,12,.065)
    }else {
      panel(x,1.64,.099,.047,2.819,0xaaa396)
      for(const s of lados)g.frame(x+s*.438,1.548,.132,.587,2.041,0xd4cfc8,.058,.04)
    }
  }
}

function prodem(g,detalle) {
  const {W,H,box,panel,band,label}=g
  if(!detalle) {
    band(.387,.545,.092,0x485978)
    band(3.371,.121,1.392,cal)
    band(H-.11,.208,.394,crema)
    for(let i=0;i<5;i++) {
      const x=W*(i+.5)/5
      panel(x,1.809,.113,W/5-.537,3.106,i===0||i===4?0xd9d9ce:0xf4f2dc,i===0||i===4?'cochera':'oficina')
      if(i>0&&i<4)panel(x,2.872,.134,W/5-.517,.371,0x188366)
    }
    box(W/2,3.932,1.181,W*.673,1.014,.224,verde)
    for(let j=0;j<4;j++)box(W*.988,5.81+j*1.074,.047,.344,1.031,.089,0xbdc6bd)
    for(let j=0;j<2;j++)box(W*.364,4.831+j*3.291,.33,3.62,.429,.713,cal)
  }else{
    label('prodem',W*.331,3.957,1.305,W*.217,.499,cal)
    label('prodem',W*.661,3.957,1.305,W*.217,.499,cal)
    for(const f of [.225,.556]) {
      box(W*f,3.953,1.313,.842,.842,.051,0x24487a)
      g.ring(W*f,3.961,1.341,.238,.228,.067,cal,16)
    }
    banderola(g,W*.786,2.944,'WESTERN UNION','amarillo')
    for(const f of [.462,.669])rejas(g,W*f,.773,.277,3.783,.922,cal)
  }
  for(let j=0;j<2;j++)for(const f of [.149,.377,.624,.847])ventana(g,detalle,W*f,5.688+j*3.361,3.261,1.239,cal,'cortina',.093,5)
}

function sol(g,x,y,d,b,h){
  const {line,ring}=g, oro=0xe3c983
  for(let k=0;k<=26;k++){
    const t=k*Math.PI/26
    const r=Math.min(Math.abs(b*.5/Math.cos(t)),Math.abs(h/Math.sin(t)))
    let a=x,v=y
    for(let j=1;j<=7;j++){
      const z=(j%2?.036:-.036)*Math.min(b/3,1)
      const u=x+r*Math.cos(t)*j/7-z*Math.sin(t), w=y+r*Math.sin(t)*j/7+z*Math.cos(t)
      line(a,v,u,w,d,.014,oro)
      a=u;v=w
    }
  }
  for(const r of [.29,.37])ring(x,y+.257,d+.009,r,r*.742,.033,oro,18)
}

function progresoPlata(g,detalle){
  const {W,H,p,box,panel,line,band,label}=g
  const n=p.ochava?2:Math.ceil(W/4.118), hueco=W/n, oro=0xc5885a
  const esquina=p.ochava
  if(!detalle) {
    band(.46,.791,.101,p.color)
    band(H-.247,.574,.446,p.color)
    for(const y of [3.148,6.176,9.031])band(y,.487,.258,p.color)
    if(p.principal){
      box(W*.726,3.963,.388,W*.382,.623,.742,oro)
      box(W*.473,4.354,.409,.052,8.688,.067,0xd6af58)
      g.flag(W*.476,7.511,.415,1.297,.913,[0xba2837,0xeeb931,0x207551])
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*hueco
    const izq=p.principal&&i===n-2
    if(!detalle) {
      const entrada=izq?1.877:2.084
      panel(x,entrada,.149,hueco-.231,izq?3.306:2.247,0xc1b79e,izq?'cristal':'espejo')
      box(x,3.264,.182,hueco-.157,.137,.407,oro)
      for(let j=0;j<2;j++) {
        const d=esquina?.29:p.principal?.156:i>n*.53&&j===1?.918:.118
        if(d>.139)box(x,4.889+j*2.976,d/2,hueco,3.066,d,p.color)
        panel(x,4.835+j*2.963,d+.046,hueco-.093,2.356,0x83a0b6,'espejo')
        panel(x,4.835+j*2.963,d+.063,.041,2.401,0x5d514d)
        box(x,3.699+j*2.963,d,hueco-.013,.132,.131,oro)
      }
    }else if(!izq){
      sol(g,x,1.024,.189,hueco-.288,2.096)
    }
    for(let j=0;j<3;j++) {
      const d=esquina?.441:i===0||i===n-1?.702:.227
      if(!detalle){
        box(x,10.806+j*2.843,d/2,hueco,2.76,d,p.color)
        box(x,10.341+j*2.843,d,hueco*.738,.186,.268,oro)
        panel(x,11.061+j*2.843,d+.031,hueco*.708,1.199,0x987762,'cristal')
      }else for(const s of lados)panel(x+s*.142*hueco,11.073+j*2.843,d+.051,.04,1.196,oro)
    }
  }
  if(!detalle)return
  if(p.principal) {
    label('MUTUAL EL PROGRESO',W*.726,3.968,.779,W*.348,.308,0x296291)
    banderola(g,W*.398,6.814,'EL PROGRESO','azul',true)
    banderola(g,W*.092,5.755,'SOLVENCIA','amarillo',false,1.69)
  }
  if(esquina) {
    for(let i=0;i<3;i++){
      const y=2.613+i*2.891
      line(-.021,y+.864,W+.021,y-.62,.378,.57,p.color)
    }
  }
}

// La última parcela está abierta por La Plata y por Sucre. Las dos rejas
// ocupan el lindero. Detrás se ven el cajero y las cocheras con tinglado.
function patioBNB(g,detalle) {
  const {W,plano,box,panel,label}=g, fondo=15.328
  const lateral=plano(W-.057,-fondo,W-.057,0)
  const vuelta=plano(.006,-fondo,W,-fondo)
  if(!detalle){
    box(W/2,.153,-fondo/2,W+.078,.037,fondo+.271,0xc1b8aa)
    lateral.band(4.901,9.59,.112,cal)
    lateral.band(4.981,.586,.364,0xded6c5)
    box(W+2.01,5.05,-11.72,4.056,10.1,8.239,cal)
    for(let i=0;i<3;i++)lateral.panel(3.192+i*5,7.23,.185,1.473,2.488,0xb09474,'oficina')
    for(let i=0;i<2;i++)lateral.panel(2.36+i*4.45,2.303,.145,1.93,3.12,0x798688,'cristal')
    lateral.box(9.721,1.915,.207,4.44,3.425,.317,0xd5cdbf)
    for(const f of lados)lateral.panel(9.722+f,2.197,.38,1.153,1.723,0xafcbc1,'afiches')
    vuelta.band(9.085,18.103,.292,0xd5a460)
    for(const y of [4.273,7.837,11.36,14.637]){
      for(let i=0;i<3;i++)vuelta.panel(3.17+i*5.529,y,.324,5.191,.283,0x515448)
      vuelta.band(y+.522,.082,.315,0xa9764d)
    }
    for(let j=0;j<3;j++)vuelta.box(W-2.03-j*5.841,1.548,4.129,.145,2.779,.139,metal)
    vuelta.box(W-7.862,3.029,2.364,13.863,.145,4.221,0xb5bab5,.111)
    vuelta.box(3.211,1.981,.695,3.531,3.66,1.124,cal)
    vuelta.panel(3.225,1.414,1.284,1.547,2.064,0x478369,'oficina')
    vuelta.box(3.21,3.396,1.455,2.71,.754,1.024,verde)
    box(W*.435,.419,-.102,W*.685,.516,.219,0x9b7968)
  }else {
    for(let j=0;j<6;j++)box(W*.177+j*2.871,.184,-7.246,.049,.017,13.322,0xeee1c1)
    rejas(g,W*.434,1.299,-.103,W*.687,1.588,hierro)
    for(let i=0;i<6;i++)box(W*(.091+i*.138),1.213,-.104,.079,2.042,.082,hierro)
    vuelta.label('BNB',3.21,3.397,1.991,1.376,.531,cal)
    vuelta.label('CAJERO AUTOMÁTICO',3.21,2.848,1.552,2.188,.179,cal)
    box(W*.776,1.758,-.115,1.091,.311,.079,verde)
    label('SALIDA',W*.776,1.759,-.064,.768,.174,cal)
    for(let i=0;i<8;i++)panel(W*.251,.18,-1.567-i*.131,3.271,.019,0x979486)
  }
}
function rejaBNB(g,detalle){
  const {W,box,label}=g
  if(!detalle){
    for(const f of [.587,.721,.856,.985])box(W*f,1.078,.031,.074,1.856,.079,hierro)
    box(W*.786,.243,.053,W*.398,.231,.195,0x9a8977)
    box(W*.796,2.525,.073,.163,4.857,.163,0xbeb7a6)
    box(W*.796,4.147,.121,2.032,1.329,.268,verde)
  }else {
    rejas(g,W*.786,1.123,.079,W*.396,1.772,hierro)
    label('BNB',W*.796,4.147,.273,1.61,.581,cal)
  }
}

function costadoBNB(g,detalle) {
  const {W,H,band,panel}=g
  if(!detalle){
    band(H-.109,.223,.268,0xc0905e)
    for(let j=0;j<5;j++) {
      panel(W*.689,2.29+j*3.44,.082,1.18,1.034,0x997f62,'oficina')
      panel(W*.232,2.33+j*3.44,.082,1.61,.466,0x94826f,'visillo')
    }
  }
}

export const bancosPlata={agenciaFie,nacional,prodem,dignidad,progresoPlata,patioBNB,rejaBNB,costadoBNB}
