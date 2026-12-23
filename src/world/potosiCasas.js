import { perfil } from './carpinteria'
import { CHAPA } from './materia'
import { cal, hierro, lados, nogal } from './potosiNorteCasas'

// Calamina de reposición sobre los primeros centímetros de teja, canes
// desiguales y tejas de barro en dos planos, en los aleros de Potosí.
export function tejado(g,detalle,{metal=0,d=.558,fondo=4.196,y=g.H,alto=1.273,tono=0xb77d5f,cano=0x695345}={}){
  const {W,box,quad}=g
  const p=(x,t,r=0)=>[x,y+t*alto+r,d-t*fondo]
  cano=perfil(cano)
  if(!detalle){
    quad(p(0,0),p(W,0),p(W,1),p(0,1),0x956d54)
    quad(p(0,1),p(W,1),p(W,1.81,-alto*1.81),p(0,1.81,-alto*1.81),0x8b6452)
    for(const a of [0,W])quad(p(a,0),p(a,1),p(a,1.81,-alto*1.81),p(a,0),g.p.color)
    if(metal)quad(p(0,0,.015),p(W,0,.015),p(W,metal,.015),p(0,metal,.015),CHAPA|0xb2b6b6)
    box(W/2,y-.066,d-.026,W,.142,.094,metal?CHAPA|0xb5b4ab:cano)
    return
  }
  for(let x=.079;x<W;x+=.624)box(x,y-.093,d*.5,.076,.133,d+.223,cano,-.165)
  if(metal){
    const n=Math.round(W/.092)
    for(let i=0;i<n;i++){
      const x=(i+.5)*W/n
      quad(p(x-.014,0,.024),p(x+.014,0,.052),p(x+.014,metal,.052),p(x-.014,metal,.024),CHAPA|(i%2?0x929fa7:0xd0ccc1))
    }
  }
  if(metal===1)return
  const n=Math.round(W/.212)
  for(let j=0;j<n;j++){
    const x=W*(j+.5)/n,a=g.r()*.031
    const cresta=(k,t)=>p(x+W*.411*Math.cos(k*Math.PI/4)/n,t,.098*Math.sin(k*Math.PI/4)+a)
    const inicio=metal-.037*g.r(),c=j%3?tono:0xa67b69
    for(let i=0;i<4;i++){
      const f=i+1
      quad(cresta(i,inicio),cresta(f,inicio),cresta(f,1),cresta(i,1),c)
      quad(cresta(i,inicio),cresta(f,inicio),p(x,inicio),p(x,inicio),0x644536)
    }
  }
}

export function cajaLuz(g,x,y,d=.083){
  const {box,panel}=g
  box(x,y,d,.363,.477,.103,0x776c60)
  panel(x,y,d+.058,.317,.401,0xd6cebd)
  g.ring(x,y+.077,d+.069,0,0,.083,0x494841)
  for(const a of [-1,0,1])box(x+a*.116,y,d+.077,.015,.441,.029,hierro)
}

export function chapas(g,detalle,a,b,h,d=.125,pegatinas=false){
  const colores=[0x997f6f,0xaaa396,0x989794,0xa1aaac,0x9e9d96,0x9a9290,0x8e7f73]
  const n=Math.round((b-a)/.856),w=(b-a)/n
  for(let j=0;j<n;j++){
    const x=a+(j+.5)*w,y=h+.093*Math.cos(j*2.53)-.112*(j%5===0)
    if(!detalle){
      g.panel(x,y/2,d,w+.003,y,colores[j%colores.length],'metal')
    }else{
      for(let i=0;i<9;i++)g.panel(x+w*(i/9-.5),y/2,d+.011,.022,y,0x8f918a)
      if(pegatinas&&j>0&&j<n-1&&j!==Math.round(n*.45)){
        g.panel(x,y*.593,d+.033,w*.896,.84,0xf0e3da,'afiches')
      }
    }
  }
}

// Aberturas con jambas, retornos y sombra propia. El plano d es el
// marco exterior. Las dos hojas del local quedan retraídas respecto a él.
export function localHundido(g,detalle,x,b,h,material,marco,d=.259){
  const {panel,box}=g
  const base=.154,centro=base+h/2
  marco=perfil(marco)
  if(!detalle){
    panel(x,centro,.037,b,h,0x302526)
    panel(x,centro-.038,.052,b*.913,h-.101,0xdebbaa,material)
    for(const s of lados)box(x+s*(b/2+.042),centro,d/2,.083,h,d,marco)
    box(x,h+.215,d/2,b+.172,.122,d,marco)
    box(x,.144,d*.694,b+.221,.104,d*1.66,0x8a8985)
  }else{
    box(x,centro,.085,.051,h,.077,marco)
    box(x,h-.292,.119,b,.065,.094,marco)
    for(let i=-2;i<=2;i++)box(x+i*b*.167,h-.068,.091,.037,.372,.052,marco)
  }
}

export function contraventana(g,detalle,x,y,b,h,marco=nogal,d=.077,color=0xb29785){
  marco=perfil(marco)
  if(!detalle){
    g.panel(x,y,d,b+.053,h+.061,0x45382e)
    g.panel(x,y,d+.014,b,h,color,'madera')
    g.frame(x,y,d+.111,b,h,marco,.095,.162)
  }else{
    g.box(x,y,d+.058,.059,h,.067,marco)
    for(const s of lados)g.frame(x+s*b*.246,y,d+.082,b*.398,h*.822,marco,.033,.041)
    g.line(x-b*.457,y-.337,x+b*.457,y-.283,d+.123,.054,0xb69566)
  }
}

// Soporte de chapa perpendicular al muro. Los textos de ambas caras
// comparten el mismo sistema de coordenadas al mirarlos de frente.
export function colgante(g,x,y,b,h,fondo,escribir,d=.226){
  const {box}=g
  box(x,y,d+b*.5,.127,h+.066,b+.04,hierro)
  box(x,y+h*.544,(b+d)/2,.052,.046,b+d+.121,hierro)
  for(const s of lados){
    const f=s>0?g.plano(x,b+d,x,d):g.plano(x,d,x,b+d)
    f.panel(b/2,y,.074,b,h,fondo)
    escribir(f,b/2,y,.089)
  }
}

export function letrasVerticales(g,palabra,x,y,d,h,b,c=cal){
  const u=h/palabra.length
  for(let i=0;i<palabra.length;i++)g.label(palabra[i],x,y+(palabra.length/2-i-.5)*u,d,b,u*.871,c)
}

export function guarda(g,texto,x,y,d,b,h,letra,contorno=cal){
  g.label(texto,x+.018,y-.021,d,b,h,0x604737)
  g.label(texto,x,y,d+.007,b,h,contorno)
  g.label(texto,x,y,d+.011,b*.99,h*.877,letra)
}
