import { ventana } from './carpinteria'
import { cespedVivo, setoVivo } from './jardinFachada'

const cal=0xf6f5ef, gris=0xc6cdd0, sombra=0x90999f, zocalo=0x80868a
const reja=0x373c3b, cobre=0xa57f4f, teja=0xc77b60, oscuro=0x9b4d3f
const lados=[-1,1]

// El pabellón central, las dos galerías y los pabellones de las esquinas
// tienen distinta profundidad. Sus cubiertas se resuelven por separado.
function cubierta(g,a,b,y,d,f,alto){
 const {box,quad}=g
 const x0=a-.691,x1=b+.691, z0=d+.872,z1=d-f-.682
 const centro=(z0+z1)/2,recorte=Math.min((b-a)*.315,(z0-z1)*.393)
 const p=[x0+recorte,y+alto,centro],q=[x1-recorte,y+alto,centro]
 for(const z of [z0,z1]){
   quad([x0,y,z],[x1,y,z],q,p,teja)
   if(y>12 && z===z0) {
     for(const k of lados)box((a+b)/2+k*((b-a)/2-.989),y,z,3.413,.144,.137,oscuro)
   }else box((a+b)/2,y,z,b-a+1.394,.144,.137,oscuro)
 }
 for(const [x,pico] of [[x0,p],[x1,q]]){
   quad([x,y,z0],[x,y,z1],pico,pico,0xbb6e57)
   box(x,y,centro,.115,.142,z0-z1,oscuro)
 }
 box((a+b)/2,y+alto,centro,x1-x0-recorte*2+.086,.108,.19,oscuro)
 if(alto>2 && y>12) {
   for(const k of lados){
     const x=(a+b)/2+k*((b-a)/2-1.416)
     box(x,y-.393,d+.175,2.836,.374,.356,cal)
     box(x,y-.163,d+.398,2.838,.243,.793,cal)
   }
   return
 }
 const ala=g.plano(a,d,b,d)
 ala.band(y-.394,.369,.334,cal)
 ala.band(y-.152,.238,.861,0xf0e7d8)
}

function vano(g,detalle,x,y,b,h,arco=false) {
 const {panel,box,arch}=g
 ventana(g,detalle,x,y,b,h,0xabb2b3,'oficina',.054,3)
 if(!detalle){
   if(arco)arch(x,y+h/2,.191,b/2,.454,.139,cal,0x616c71,12,.102)
   for(const s of lados)box(x+s*(b/2+.096),y,.064,.164,h+.187,.134,cal)
   box(x,y-h/2-.058,.155,b+.487,.174,.252,cal)
   if(!arco)box(x,y+h/2+.109,.089,b+.438,.181,.188,cal)
 }else{
   for(let j=1;j<6;j++)panel(x,y-h/2+h*j/6,.145,b,.03,0xc3cdca)
   if(arco)for(const s of lados)panel(x+s*b*.169,y+h/2+.14,.141,.046,.481,cal)
 }
}
function basamento(g,detalle){
 if(detalle)return
 const {band}=g
 band(.768,1.347,.093,zocalo)
 band(1.606,.371,.103,0xbcc4c7)
 band(2.303,.343,.158,0xdde0dd)
 band(2.558,.137,.229,cal)
}
function pilar(g,detalle,x,h,b){
 const {box,panel}=g
 if(!detalle){
   box(x,h*.5,.143,b,h,.291,0xd7dddb)
   box(x,1.336,.183,b+.162,2.499,.358,0xb8c2c6)
   box(x,h-.796,.149,b+.248,.18,.489,cal)
 }else{
   for(let y=.472;y<h-.9;y+=.498)panel(x,y,.384,b,.016,0x909899)
   for(const k of lados){
     g.ring(x+k*b*.211,h-1.125,.227,.138,.116,.045,cal)
     box(x+k*b*.162,h-1.194,.257,.137,.662,.151,cal)
   }
 }
}
function costadoColegio(g,detalle) {
 const {W,band,p}=g
 basamento(g,detalle)
 const n=Math.round(W/4.163),alto=9.278
 if(!detalle){
   band(alto-.136,.277,.625,cal)
   band(alto-.357,.189,.307,0xe5e4dd)
   band(alto+.075,.162,.736,oscuro)
 }
 for(let i=0;i<n;i++){
   const x=(i+.5)*W/n
   if(!p.montes||i<n-4) {
     vano(g,detalle,x,4.739,2.218,2.696)
     vano(g,detalle,x,7.341,2.218,1.882)
   }
   if(i%3===0)pilar(g,detalle,i*W/n+.332,alto,.681)
 }
}
function portico(g,detalle) {
 const {W,box,arch,quad,label,round,panel,line,frame,ring}=g
 const m=W/2, y=12.744
 basamento(g,detalle)
 for(const k of lados){
   pilar(g,detalle,m+k*(m-.664),y,1.297)
   pilar(g,detalle,m+k*3.337,y,.911)
   vano(g,detalle,m+k*4.704,9.521,1.323,2.391)
   vano(g,detalle,m+k*4.704,5.127,1.533,3.324)
   for(let j=0;j<2;j++){
     const x=m+k*(1.866+j*.933)
     if(!detalle){
       round(x,2.218,7.594,1.633,.239,cal,.195,14)
       for(const h of [2.303,7.241,7.445])box(x,h,1.633,.658,.204,.719,cal)
       round(x,2.426,2.562,1.633,.303,cal,.259)
       round(x,7.138,7.313,1.633,.25,cal,.344)
     }else{
       for(let i=-1;i<=1;i++)box(x+.177*i,7.28,1.997,.042,.211,.042,gris)
     }
   }
 }
 if(!detalle){
   for(let j=0;j<14;j++){
     const z=8.411-j*.424
     box(m,.219+j*.142,z,8.263-j*.154,.164,.476,0xbab7b0)
     box(m,.322+j*.142,z+.203,8.297-j*.154,.051,.071,0xe2ddd0)
   }
   box(m,1.136,1.342,6.365,2.059,2.794,gris)
   box(m,4.344,.037,2.477,4.411,.122,0x292a25)
   panel(m-.59,3.795,.134,1.023,3.141,0x886643,'madera')
   panel(m+.566,4.808,.138,.841,.626,0xa4c1c4,'cristal')
   for(let i=0;i<3;i++)frame(m,4.411,.196-i*.043,2.539+i*.231,4.439+i*.189,cal,.101,.158)
   box(m,7.747,1.026,7.169,.482,2.213,0xd8d9cf)
   box(m,7.959,1.057,7.407,.136,2.31,cal)
   box(m,7.747,2.147,1.284,.462,.066,0x3f3d31)
   for(let i=0;i<=6;i++)box(m+(i-3)*1.133,8.313,2.027,.287,.799,.339,cal)
   box(m,8.678,2.034,7.621,.162,.459,cal)
   for(const k of lados){
     pilar(g,false,m+k*3.199,8.076,.643)
     box(m+k*3.312,8.679,1.006,.329,.16,2.046,cal)
     line(m+k*3.713,12.513,m,13.697,.967,.503,cal)
     line(m+k*3.763,12.795,m,13.993,1.009,.153,oscuro)
     line(m+k*3.486,11.531,m,12.698,.136,.148,cal)
     quad([m,11.865,.096],[m+k*3.81,11.865,.096],[m+k*3.81,12.521,.096],[m,13.744,.096],gris)
     quad([m+k*3.81,12.717,1.016],[m,13.977,1.016],[m,14.129,-2.99],[m+k*3.81,13.841,-2.99],teja)
   }
   quad([m-1.709,10.701,.109],[m+1.709,10.701,.109],[m+1.709,11.257,.109],[m,11.814,.109],0x576264)
   quad([m-1.709,10.701,.11],[m-1.709,11.257,.11],[m,11.814,.11],[m,10.703,.11],0x576264)
 }else{
   label('COLEGIO NACIONAL',m,7.831,2.189,1.11,.123,0xe4c388)
   label('SIMÓN BOLÍVAR',m,7.662,2.19,1.057,.132,0xe4c388)
   for(let j=0;j<19;j++){
     const x=m-1.095+j*.121
     panel(x,5.92,.232,.027,.982,0xbba36b)
     if(j<=9)panel(x,3.782,.232,.026,3.033,0xb19957)
   }
   ring(m-.538,4.495,.246,.378,.456,.045,cobre)
   for(let i=-14;i<=14;i++)round(m+i*.237,8.007,8.666,2.022,.061,cal,.079,6)
   for(const k of lados){
     round(m+k*3.502,8.097,13.367,1.219,.027,reja)
     for(let j=0;j<5;j++)
       line(m+k*.26,12.383,m+k*(.681-.087*j),12.826-j*.198,.988,.094,[0x983631,0xe7af48,0x47735c,0x923c35,0xe7b747][j])
     panel(m+k*2.324,9.389,.106,.479,.431,reja)
   }
   ring(m,12.351,.985,.404,.472,.093,cobre)
   panel(m,12.348,.973,.794,.937,0x305b59)
   arch(m,12.853,1.011,.425,.208,.082,0x574432,0x63503e,9,.044)
   line(m-.217,12.102,m+.215,12.504,1.019,.111,0xc19d61)
 }
 for(let i=-1;i<=1;i++)vano(g,detalle,m+i*1.079,9.661,.845,2.311)
}

function verja(g,detalle,puerta=false){
 const {W,box,panel,round}=g
 const n=puerta?2:Math.round(W/5.68)
 if(!detalle){
   if(!puerta)box(W/2,.367,-.109,W,.491,.301,0xe2e4e4)
   for(let j=0;j<=n;j++){
     if(puerta&&j===1)continue
     const x=j*W/n
     box(x,1.272,-.118,.385,2.394,.395,cal)
     box(x,2.312,-.113,.457,.141,.51,cal)
     round(x,2.479,2.769,-.127,.208,cal,.087,4)
     round(x,2.716,2.802,-.127,.112,cal,.076,6)
   }
   for(const y of puerta?[.237,.462,1.878]:[.591,2.044])box(W/2,y,-.082,W,.042,.043,reja)
   if(puerta){
     for(const k of lados)box(W/2+k*.074,1.133,-.09,.071,2.019,.081,reja)
     box(W/2,2.128,-.097,W,.062,.059,reja)
   }
 }
 const barras=Math.ceil(W/.156)
 for(let i=0;i<barras;i++){
   const x=(i+.5)*W/barras
   if(!detalle)panel(x,puerta?1.182:1.363,-.081,.032,puerta?1.917:1.462,reja)
   else{
      g.quad([x-.046,2.11,-.075],[x,2.02,-.075],[x+.046,2.11,-.075],[x,2.234,-.075],i%2?reja:0xb5a47f)
   }
 }
}

function colegioBolivar(g,detalle){
 const {W,plano,box}=g, m=W/2
 if(!detalle) {
   box(m,.157,-6.942,W-.367,.051,14.033,0xa6a792)
   for(const k of lados){
     // La esquina de la primera ala no es a escuadra: el jardín se recoge.
     const r=k<0?1:0
     box(m+k*22.923+.85*r,.202,-7.366,35.704-1.7*r,.077,14.117,0x849063)
     box(m+k*22.816+.45*r,.271,-.824,35.964-.9*r,.096,.843,0x5a703d)
     cespedVivo(g,m+k*22.9-17.8+r,m+k*22.9+17.8,-1.26,-14.3,.24,0x849063,.24,-.7*r)
     setoVivo(g,m+k*22.816-17.9+.9*r,m+k*22.816+17.9,.24,-.824,.7,.42,{especie:'boj'})
   }
   box(m,.186,-1.191,8.833,.046,2.891,0xb8afa4)
 }
 for(const [a,b] of [[.117,m-4.295],[m-4.295,m+4.295],[m+4.295,W-.88]])verja(plano(a,0,b,0),detalle,a===m-4.295)
 for(const k of lados){
   const ala=(x,z)=>[m+k*x,-z]
   const modulo=(ini,fin,adelante,alto,prof,vanos,extremo=false)=>{
     const [a,d]=ala(k<0?fin:ini,adelante), [b]=ala(k<0?ini:fin,adelante)
     const frente=plano(a,d,b,d), l=b-a
     if(!detalle){
       box((a+b)/2,alto/2,d-prof/2,l+.004,alto,prof,gris)
       cubierta(g,a,b,alto,d,prof,extremo?2.304:1.928)
     }
     basamento(frente,detalle)
     for(let j=0;j<vanos;j++){
       const x=l*(j+.5)/vanos
       if(extremo){
         for(const t of [-1,0,1]){
           vano(frente,detalle,x+1.527*t,4.833,t?1.083:1.41,2.741)
           vano(frente,detalle,x+1.527*t,6.998,t?1.083:1.41,1.016,true)
         }
       }else vano(frente,detalle,x,4.739,1.93,2.675)
     }
     for(const s of lados)pilar(frente,detalle,l/2+s*(l/2-.719),alto,extremo?1.421:.935)
   }
   modulo(6.377,m-12.323,14.133,8.096,11.163,6)
   modulo(m-12.323,m-(k>0?.64:.864),9.746,9.284,15.589,1,true)
   const lateral=plano(m+k*6.611,k<0?-14.229:-9.516,m+k*6.611,k<0?-9.516:-14.229)
   for(const y of [4.911,9.726])vano(lateral,detalle,2.211,y,1.628,2.481)
 }
 if(!detalle){
   box(m,6.371,-17.443,13.208,12.742,15.926,gris)
   cubierta(g,m-6.604,m+6.604,12.742,-9.48,15.927,2.082)
 }
 portico(plano(m-6.604,-9.463,m+6.604,-9.463),detalle)
}
function verjaMontes(g,detalle){
 const {W,plano,p,box}=g
 verja(plano(0,p.retiro,W,p.retiro),detalle)
 if(!detalle)box(W/2,8.144,.081,W,.293,.541,cal)
 for(let i=0;i<5;i++)for(const y of [2.407,5.963])vano(g,detalle,W*(i+.5)/5,y,1.876,1.771)
}
export const colegio={verjaMontes,colegioBolivar,costadoColegio,verjaEscolar:(g,detalle)=>verja(g,detalle)}
