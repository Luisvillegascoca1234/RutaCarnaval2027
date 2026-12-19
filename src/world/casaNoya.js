import { balcon, ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
const {PI,cos,sin}=Math
const lados=[-1,1], blanco=0xf6f1df, piedra=0xcbaf93, hierro=0x42403d, ocre=0xe0a475, nogal=0x765441

// Perfil de la cubierta de chapa de la esquina. Las filas alternadas
// de piezas en rombo se abren desde el cuello hasta el anillo inferior.
function cupula(g,detalle){
  const {W,H,box,panel,quad,round,plano}=g, a=W/2, fondo=-1.81
  const tramos=[[0,2.947],[.197,3.167],[.35,3.167],[.436,3.09],[.578,3.026],
    [1.032,3.23],[1.621,3.283],[2.228,3.158],[2.853,2.931],[3.472,2.609],
    [4.167,2.241],[4.845,1.905],[5.517,1.637],[6.158,1.511]]
  const n=32
  const pos=(k,r,h)=>[a+r*sin(2*PI*k/n),H+h,fondo+r*cos(2*PI*k/n)]
  if(!detalle){
    for(let i=1;i<tramos.length;i++){
      const [y,r]=tramos[i-1],[h,t]=tramos[i]
      for(let k=0;k<n;k++) {
        const color=i<5?[blanco,ocre,piedra,blanco][i-1]:[0x4a4647,0x545153,0x514b48,0x48494a][k%4]
        quad(pos(k,r,y),pos(k+1,r,y),pos(k+1,t,h),pos(k,t,h),color)
      }
    }
    round(a,H+6.161,H+6.411,fondo,1.621,0x393630,1.65,8)
    round(a,H+6.37,H+7.814,fondo,1.526,0x322f30,1.548,8)
    round(a,H+7.738,H+7.915,fondo,1.686,0x594d41,1.782,8)
    round(a,H+7.913,H+8.211,fondo,1.789,0x49423f,.847,8)
    round(a,H+8.209,H+8.377,fondo,.864,0x6b5840,.037,8)
    for(let j=0;j<8;j++){
      const [x,,d]=pos(j*4,1.55,6.422)
      box(x,H+7.071,d,.105,1.361,.111,0x7c6957)
    }
    // Ventana de buhardilla en la cubierta que da al cruce.
    box(a,H+2.773,1.258,1.169,1.525,.652,0x574b43)
    panel(a,H+2.841,1.593,.837,1.068,0x859493,'oficina')
  }else {
    const color=[0x675d55,0x605a54,0x423f40,0x575350]
    const superficie=(k,t)=>{
      const i=Math.min(tramos.length-2,Math.floor(t))
      const [h,r]=tramos[i],[y,s]=tramos[i+1]
      return pos(k,r+(s-r)*(t-i)+.022,h+(y-h)*(t-i))
    }
    for(let j=0;j<25;j++){
      const t=4.163+j*.342
      for(let k=-20;k<=20;k++){
        const m=k*.529+j%2*.264
        quad(superficie(m,t-.182),superficie(m+.256,t),superficie(m,t+.182),superficie(m-.256,t),color[Math.abs(3*k+7*j)%4])
      }
    }
    for(let j=-12;j<=12;j+=4){
      const k1=pos(j,1.586,0), k2=pos(j+4,1.586,0)
      const frente=plano(k1[0],k1[2],k2[0],k2[2])
      for(let i=1;i<4;i++)frente.panel(frente.W*i/4,H+7.091,.026,.035,1.277,0xa79176)
    }
    for(let j=0;j<7;j++)panel(a,H+2.426+j*.147,1.606,.775,.045,0xc7c5b8)
  }
}

function esquina(g,detalle) {
  const {W,H,box,band,panel,plano,label}=g, a=W/2
  const R=W*.648, centro=-Math.sqrt(R*R-a*a)
  const f=t=>[a+R*sin(t),centro+R*cos(t)]
  const a0=Math.asin(a/R)
  if(!detalle){
    band(.811,1.511,.211,piedra)
    panel(a,1.98,.241,2.318,3.682,0xac8572,'porton')
    box(a,3.824,.163,2.777,.611,.278,0x4f5354)
    panel(a,3.833,.314,2.724,.544,0xf0c59a,'ferreteria')
    box(a,4.638,.461,W,.928,.763,0xeeeae0)
    box(a,4.641,.863,W*.527,.856,.061,0x314047)
  }else {
    label('Comercial',a,4.847,.919,1.876,.227,blanco)
    label('Oerlikon',a,4.493,.921,2.329,.303,blanco)
    label('BOSCH',W*.879,4.522,.861,1.043,.196,0xb43d2c)
    label('SKIL',W*.128,4.596,.863,.902,.172,0xb73725)
    for(const s of lados)box(a+s*1.237,1.966,.267,.145,3.694,.211,0xa77950)
  }
  for(let k=0;k<5;k++) {
    const t=-a0+k*(2*a0/5), j=t+2*a0/5
    const [x,d]=f(t), [u,v]=f(j)
    const parte=plano(x,d,u,v),b=parte.W
    if(!detalle) {
      parte.panel(b/2,9.622,.022,b+.025,8.905,k%2?piedra:0xe4b890)
      for(const [h,c,altura,ancho] of [[5.21,blanco,.276,.39],[9.853,blanco,.249,.912],[13.651,piedra,.214,.321],[H-.062,blanco,.136,.472]])parte.band(h,altura,ancho,c)
      if(k===1||k===3)parte.box(b/2,9.521,.132,.762,8.451,.329,ocre)
    }else {
      parte.railing(b*.5,9.961,.851,b*1.419,.952,hierro,true)
      for(let h=5.778;h<9.652;h+=.528)parte.panel(b*.5,h,.039,b,.029,blanco)
    }
    if(k%2===0) {
      ventana(parte,detalle,b/2,7.492,b*.783,3.264,0x897e71,'visillo',.067)
      ventana(parte,detalle,b/2,11.698,b*.768,3.14,nogal,'visillo',.063)
      if(detalle)rejas(parte,b/2,7.498,.198,b*.77,3.221,0x676860)
      else parte.box(b/2,9.411,.391,.452,.539,.686,0xe5d4b5)
    }
  }
  cupula(g,detalle)
}

export function noya(g,detalle) {
  const {W,H,p,box,band,frame,panel,line}=g
  if(p.ochava)return esquina(g,detalle)
  const n=p.ejes, s=W/n, largo=n>4
  if(!detalle){
    for(const [h,c,b,d] of [[.421,0xb78d6c,.613,.121],[1.124,piedra,.224,.19],[2.466,piedra,.212,.193],[4.937,blanco,.187,.326],[5.126,blanco,.135,.34],
      [9.352,piedra,.127,.221],[9.637,blanco,.217,.469],[9.883,blanco,.149,.712],[10.033,piedra,.178,.84],[13.267,piedra,.191,.255],[H-.108,blanco,.161,.41]])band(h,b,d,c)
    for(let y=.752;y<H-.371;y+=.478)band(y,.025,.031,0xf5d1aa)
    for(const f of lados)box(W/2+f*(W/2-.18),7.399,.084,.372,4.35,.179,piedra)
  }else {
    for(let x=.213;x<W-.15;x+=.625){
      box(x,9.616,.394,.149,.37,.386,0xe4c79d)
      box(x,9.467,.265,.136,.178,.268,blanco)
    }
  }
  for(let i=0;i<n;i++){
    const x=(i+.5)*s
    const puerta=largo&&(i===n-2||i===n-1||i===1)
    if(!detalle) {
      panel(x,2.303,.242,puerta?2.026:1.213,4.18,0xa28a74,puerta?'porton':'madera')
      panel(x,3.934,.267,puerta?2.026:1.222,.752,0xaca699,'visillo')
      for(const j of lados) {
        line(x+j*1.121,12.964,x,13.551,.309,.151,blanco)
        box(x+j*.818,7.319,.144,.158,4.154,.271,0xb97c4e)
      }
      box(x,12.863,.118,2.028,.197,.394,piedra)
      box(x,9.148,.119,1.934,.128,.342,0xe6c696)
      box(x,13.566,.202,.311,.339,.292,blanco)
    }
    if(detalle&&!puerta)rejas(g,x,2.261,.293,1.219,4.089,0x835f4c)
    ventana(g,detalle,x,7.184,1.378,3.518,0x796555,'visillo',.074,3)
    ventana(g,detalle,x,11.631,1.414,2.009,nogal,'oficina',.076,2)
    if(!detalle)frame(x,11.651,.196,1.455,2.086,0xf1c496,.103)
    if(i===1||i===n-2)balcon(g,detalle,x,5.096,2.254,blanco,true,.792)
    if(detalle) {
      g.railing(x,10.603,.239,1.529,.64,hierro,true)
      if(i!==1&&i!==n-2)g.railing(x,5.236,.248,1.428,1.12,hierro,true)
      for(let k=-2;k<=2;k++)line(x+.281*k,8.937,x+.413*k,9.347,.285,.057,blanco)
    }
  }
}
