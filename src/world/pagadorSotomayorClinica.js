import { arcoEsquina } from './esquinaCircular'
import { lados, cal } from './potosiNorteCasas'

const jade=0x4a9d93, sombra=0x24584e, menta=0x86bbac, reja=0x51ab96
const blanco=0xf1eeea, marco=0x32484a, base=0x938478
const retiro=3.2, extremo=2.54
const plaza=[0xc03335,0xe6bb2d,0x20834b]

// Los cristales oscuros forman una cinta sin carpintería exterior.
// Sólo algunas hojas abren en proyección, por su borde inferior.
function cristales(g,detalle,a,b,y,h,d,abren=true) {
  const {box,panel}=g,x=(a+b)/2,w=b-a
  const n=Math.max(2,Math.round(w/.773)),paso=w/n
  if(!detalle){
    panel(x,y,d,w+.06,h+.044,marco)
    for(let i=0;i<n;i++)panel(a+(i+.5)*paso,y,d+.012,paso-.017,h,i%4?0xf2ffff:0xdceae8,'espejo')
    box(x,y-h/2-.058,d+.049,w+.072,.118,.185,menta)
    return
  }
  for(let j=0;j<n;j++){
    if(j%3!==1)continue
    const u=a+(j+.5)*paso
    panel(u,y,d+.027,paso,.031,marco)
    if(abren&&j%5!==4){
      panel(u,y-h/4,d+.031,paso-.03,h*.486,0x2e3034)
      box(u,y-h*.224,d+.177,paso-.028,h*.485,.06,0x89a7ae,-.42)
      box(u,y-h*.44,d+.302,paso-.034,.047,.052,marco)
    }
  }
}

function ala(g,detalle,a,b){
  if(detalle)return
  const {box,H,panel}=g,x=(a+b)/2,w=b-a
  box(x,H/2,-3.818,w,H,7.636,blanco)
  box(x,.378,.012,w,.744,.058,base)
  box(x,H-.342,-.127,w,.671,1.368,jade)
  box(x,H-.705,-.072,w,.086,1.273,0xe5e6d7)
  panel(x,H-.298,.562,w,.037,0x32746a)
  for(const y of [3.66,4.15,4.64])panel(x,y,.011,w,.029,0xbdbfba)
}

// La verja es permeable a la vista. Los barrotes finos y el motivo
// arqueado del remate sólo se añaden en el nivel de detalle cercano.
function cerca(g,detalle,a,b,d=0,curva=false){
  const w=b-a,x=(a+b)/2,{box,panel,line}=g
  const n=curva?1:Math.ceil(w/2.57)
  if(!detalle){
    box(x,.218,d-.149,w+.009,.424,.298,0x947460)
    box(x,.435,d-.138,w+.006,.072,.319,0xb59783)
    for(const y of [.608,2.096])box(x,y,d-.139,w,.046,.059,reja)
  }
  for(let j=0;j<n;j++){
    const l=a+w*j/n,k=w/n,m=Math.max(2,Math.ceil(k/.146))
    if(!detalle){
      if(!curva)for(const s of lados)box(l+.066*s,1.463,d-.131,.078,2.028,.079,reja)
      if(!curva)panel(l+k/2,.263,d+.006,k,.301,0xb9947f,'piedra')
    }
    for(let i=0;i<m;i++){
      const u=l+(i+.5)*k/m
      if(detalle===(i%2===1))box(u,1.375,d-.136,.038,1.817,.048,reja)
    }
    if(detalle&&!curva){
      const altura=i=>2.071+.214*Math.max(0,Math.sin(Math.PI*(i-2)/6))
      for(let i=0;i<10;i++)line(l+i*k/10,altura(i),l+(i+1)*k/10,altura(i+1),d-.105,.039,reja)
    }
  }
}

function acceso(g,detalle,x){
  const {box,panel,line,quad}=g
  const w=4.06
  if(!detalle){
    for(let j=0;j<4;j++){
      const h=.293+j*.147
      box(x,h/2,1.277-j*.18,w+1.26-j*.387,h,2.774-j*.36,0xd4c9b4)
      box(x,h-.024,2.664-j*.36,w+1.292-j*.387,.046,.11,0x487869)
    }
    // Rampa a la derecha, entre las gradas y la pared del consultorio.
    const a=x+2.184,b=x+3.126
    quad([a,.748,.085],[b,.748,.085],[b,.139,3.151],[a,.139,3.151],0xc8bbad)
    for(const v of [a,b]){
      quad([v,.102,.085],[v,.738,.085],[v,.143,3.15],[v,.102,3.15],base)
      for(const y of [1.072,1.443])box(v,y-.281,1.533,.047,.055,3.061,reja,-.197)
      for(let i=0;i<4;i++)box(v,1.091-.185*i,.113+.953*i,.052,.723,.058,reja)
    }
    box(x,2.074,.073,w,2.686,.106,marco)
    panel(x,2.067,.142,w-.138,2.554,0xe9ece7,'verde')
    panel(x+.462,1.974,.158,.886,1.628,0x314345)
    panel(x+.857,2.287,.165,.082,1.462,0xd1a235)
    for(const s of lados){
      box(x+s*2.251,2.041,.486,.714,3.94,.981,0xd1bfa7)
      box(x+s*2.251,.454,.512,.735,.891,1.004,base)
    }
    panel(x,3.077,.154,w-.112,.357,0x4c685c)
    // Cubierta de la marquesina. El escalón superior sigue su perfil.
    const perfil=[[-5.965,3.72],[-1.943,3.72],[-.449,4.69],[.45,4.69],[1.959,3.72],[3.247,3.72]]
    for(let j=1;j<perfil.length;j++){
      const [a,y]=perfil[j-1],[b,z]=perfil[j]
      for(const [c,t,h] of [[0xe3d4b3,0,.081],[jade,.081,.244],[sombra,.325,.034],[jade,.359,.163]]){
        quad([x+a,y+t,2.369],[x+b,z+t,2.369],[x+b,z+t+h,2.369],[x+a,y+t+h,2.369],c)
      }
      for(const k of [0,.519])quad([x+a,y+k,2.368],[x+b,z+k,2.368],[x+b,z+k,-.032],[x+a,y+k,-.032],k?jade:0xe3d4b3)
      if(j===1||j===5)box(x+(j===1?a:b),y+.263,1.172,.044,.528,2.399,jade)
    }
    for(const y of [1.141,2.816])box(x,y,.207,w-.075,.055,.073,marco)
    for(let i=-2;i<=2;i++)box(x+i*.932,1.993,.194,.046,2.521,.088,marco)
    for(let i=0;i<9;i++)box(x-1.899+i*.073,2.217,1.061,.048,2.87,.427,i%2?reja:jade)
    // Lucernario de caballete por encima de la cubierta principal.
    box(x,6.217,.229,3.217,3.865,.593,marco)
    panel(x,6.174,.534,3.159,3.841,0xe4e3ce,'espejo')
    for(const s of lados){
      quad([x,8.922,.536],[x+s*1.621,8.119,.536],[x+s*1.621,8.119,-4.748],[x,8.922,-4.748],0x8ca3a2)
      quad([x,8.922,.533],[x,8.922,.533],[x+s*1.627,8.11,.533],[x,8.11,.533],0x9baaa7)
    }
    return
  }
  g.label('10 DE FEBRERO',x+.114,3.068,.173,2.312,.187,cal)
  for(let j=-3;j<=3;j++)line(x+.513*j,4.872,x+.513*j,8.871-.246*Math.abs(j),.552,.025,menta)
  for(let j=0;j<7;j++)panel(x,5.064+.499*j,.556,3.17,.035,menta)
  for(const s of lados){
    line(x,8.938,x+s*1.621,8.122,.554,.072,menta)
    for(let j=1;j<6;j++)line(x+s*1.446,5+.484*j,x-s*1.449,4.534+.485*j,.563,.016,menta)
    for(let j=0;j<6;j++)panel(x+s*2.253,.976+j*.457,.983,.71,.019,0x9f9483)
    box(x+s*.087,1.726,.284,.049,.548,.067,0xbeb5a3)
  }
  for(let i=0;i<=14;i++){
    const a=i*Math.PI/14
    const dx=1.846*Math.cos(a)
    line(x,3.354,x+dx,3.667+.63*Math.min(1.489,1.852-Math.abs(dx)),1.173,.042,reja)
  }
  for(const [dx,y,c] of [[2.246,2.59,0x2a609c],[2.935,2.728,0x327458],[-2.22,1.93,0x695f50]]){
    const d=dx>2.6?1.731:.999
    box(x+dx,y,d,.491,.622,.052,c)
    if(dx>0){
      panel(x+dx,y,d+.032,.328,.098,cal)
      panel(x+dx,y,d+.035,.097,.338,cal)
    }else panel(x+dx,y,d+.031,.416,.526,cal,'afiches')
  }
}

function pagador(g,detalle){
  const {W,box}=g,x=13.04,fin=W-2.346
  ala(g,detalle,extremo,x-1.61)
  ala(g,detalle,x+1.606,fin)
  // Entre los dos cuerpos se ve el vidrio por detrás del caballete.
  if(!detalle){
    box(x,4,-3.894,3.24,8.03,7.442,blanco)
    box(W/2,.083,1.59,W,.131,3.251,0xad9e84)
    box((x+fin)/2-2.894,.134,1.577,fin-x+6.159,.091,3.196,0xbfb4a2)
    box(x+3.126,1.878,.848,.344,3.748,1.697,0xd0c2ac)
  }
  cerca(g,detalle,0,x-5.783,retiro)
  cerca(g,detalle,fin,W,retiro)
  const retorno=g.plano(fin,1.474,fin,retiro)
  cerca(retorno,detalle,0,retorno.W)
  if(!detalle)box(W-1.12,1.824,-3.634,2.46,3.629,.259,0x397568)
  for(const y of [2.57,6.187])cristales(g,detalle,extremo,x-(y<4?5.815:2.188),y,y<4?1.21:1.56,.018,true)
  cristales(g,detalle,x-5.798,x-2.583,2.577,1.276,.021,false)
  const alaNorte=g.plano(x+3.125,1.477,fin,1.477)
  const ancho=alaNorte.W
  if(!detalle){
    alaNorte.box(ancho/2,4.03,-.768,ancho,8.09,1.524,blanco)
    alaNorte.box(ancho/2,.375,.008,ancho,.75,.057,base)
    alaNorte.box(ancho/2,7.771,-.133,ancho,.677,1.356,jade)
    alaNorte.box(ancho/2,7.403,-.136,ancho,.091,1.371,0xe5e6d7)
    alaNorte.box(ancho/2,4.177,.115,4.142,1.516,.089,0x45845e)
    alaNorte.panel(ancho/2,4.713,.169,4.113,.339,0x3c5955)
    for(const s of lados)alaNorte.ring(ancho/2+s*1.721,3.987,.166,.228,.228,.049,0xbed2a1)
  }
  for(const y of [2.685,5.93])cristales(alaNorte,detalle,.466,ancho-.399,y,1.282,.026,y>4)
  if(detalle){
    for(const [t,y,b,h] of [['CAJA NACIONAL DE SALUD',4.71,3.879,.235],['CENTRO INTEGRAL DE MEDICINA FAMILIAR',4.393,3.924,.18],['(CIMFA)',4.106,1.871,.206],['10 DE FEBRERO',3.847,2.739,.265],['LA REESTRUCTURACIÓN AVANZA',3.578,3.313,.111]])
      alaNorte.label(t,ancho/2,y,.179,b,h,cal)
    for(const [lienzo,i,f] of [[alaNorte,.43,ancho-.344],[g,x-5.79,x-2.63]]){
      for(let j=i;j<f;j+=.143)lienzo.box(j,2.703,.161,.035,1.497,.044,reja)
      for(const y of [2.119,3.174,3.276])lienzo.box((i+f)/2,y,.167,f-i,.037,.054,reja)
    }
    // Banco de hormigón dentro del entrante, junto al pequeño jardín.
    box(x-5.366,.482,2.184,.491,.38,1.649,0x9e968a)
    box(x-5.573,.792,2.184,.133,.564,1.642,0xb3aca1)
    box(x-5.32,.647,2.184,.56,.104,1.726,0xb3aca1)

  }
  acceso(g,detalle,x)
}

function sargento(g,detalle) {
  const {W,H,box,panel}=g,b=W-extremo,x=b-8.412
  ala(g,detalle,3.973,b)
  cerca(g,detalle,1.32,W,retiro)
  if(!detalle){
    box(W/2,.096,1.582,W,.137,3.279,0xb1a489)
    box(x,4.356,.197,1.855,8.712,.827,blanco)
    panel(x,4.361,.617,1.757,8.544,0xe9edea,'espejo')
  }
  for(const y of [2.565,6.231]){
    cristales(g,detalle,b-4.817,b,y,1.551,.025,false)
    if(y>4){
      cristales(g,detalle,4.163,8.27,6.412,1.071,.024)
      cristales(g,detalle,8.834,x-6.651,6.242,1.506,.023)
      cristales(g,detalle,x-6.191,x-3.865,6.416,.997,.021,false)
    }else cristales(g,detalle,4.162,x-3.874,y,1.443,.023)
  }
  for(const s of lados){
    const u=x+s*2.29
    if(!detalle){
      box(u,3.771,.102,2.733,7.499,.551,blanco)
      panel(u,3.876,.391,2.181,6.472,0xe4eff0,'espejo')
      box(u,7.789,.157,2.794,.737,1.241,jade)
    }else{
      for(let j=0;j<=9;j++)panel(u,.623+j*.723,.406,2.203,.048,marco)
      for(let j=-1;j<=1;j++)panel(u+j*1.083,3.88,.411,.048,6.556,marco)
      g.lamp(x+s*4.695,3.670,.19)
    }
  }
  if(detalle){
    for(let i=1;i<11;i++)panel(x,.791*i,.632,1.761,.024,marco)
    for(let i=0;i<2;i++)panel(x+(i-.5)*.714,H/2,.637,.018,H,marco)
  }
}

function giro(g,detalle){
  const {W,plano,box,p}=g
  // Proyectar sobre la cuerda los extremos de las dos alas retiradas.
  // La carpintería hace chaflán recto, la verja describe un arco.
  const c=W/(2*p.curva),s=Math.sqrt(1-c*c)
  const l=retiro*s-extremo*c,d=retiro-retiro*c-extremo*s
  const frente=plano(l,d,W-l,d)
  ala(frente,detalle,0,frente.W)
  for(const y of [2.566,6.189])cristales(frente,detalle,0,frente.W,y,1.542,.029,false)
  if(!detalle){
    box(W/2,.085,1.052,W,.103,4.679,0xab9c84)
    for(const t of [-1,0,1]){
      const u=W/2+t*.944
      g.round(u,.127,7.756,2.263,.043,0xe0e3df,.032,8)
      box(u,.423,2.261,.228,.588,.228,base)
      if(!t)g.plano(u,2.263,u+.261,.986).flag(0,6.218,0,1.036,2.281,plaza)
    }
  }
  const {pasos,punto}=arcoEsquina(W,p.curva,12)
  for(let i=0;i<pasos;i++){
    const [a,h]=punto(i),[b,k]=punto(i+1)
    const trozo=plano(a,h+retiro,b,k+retiro)
    cerca(trozo,detalle,0,trozo.W,0,true)
    if(!detalle){
      g.quad([a,.137,retiro+h],[b,.137,retiro+k],[b,.137,retiro-.08],[a,.137,retiro-.08],0xab9c84)
      if(i%4===0)trozo.box(.032,1.468,-.126,.084,2.044,.094,reja)
    }
  }
  if(detalle)frente.lamp(frente.W*.542,3.818,.217)
}

export function policlinicaSotomayor(g,detalle) {
  if(g.p.ochava)giro(g,detalle)
  else if(g.p.calle==='PAGADOR')pagador(g,detalle)
  else sargento(g,detalle)
}
