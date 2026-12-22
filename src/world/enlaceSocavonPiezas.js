import { volumen, dosAguas, cuatroAguas, suelo } from './colegiosPiezas'
import { garabato } from './potosiNorteCasas'

// Alzado a medida para las calles que suben al Socavón. Cada predio se
// anota con las abscisas y alturas leídas en la ortofoto de su acera
// (panorámicas de 2015 proyectadas sobre el plano de fachada), sin
// convertirlas a mano: p.tramo=[s izquierda, s derecha] vista desde la
// calle y p.alzado=[[tipo, s0, s1, y0, y1, opciones]...]. El frente del
// juego puede ser algo más corto que el real; las posiciones se escalan y
// los anchos de los vanos se reducen menos que los paños ciegos.
export const hierro=0x353436, hormigon=0xb3ada1, blanco=0xf3f0e8
const sombra=0x2f2a27, lados=[-1,1]

// Ladrillo visto con la trama a escala de la pieza.
export function ladrillos(g,a0,a1,y0,y1,d=.012,c=0xe6d2c6){
  if(a1-a0<.05||y1-y0<.05)return
  g.mosaico((a0+a1)/2,(y0+y1)/2,d,a1-a0,y1-y0,c,'ladrillo',1.94,.92)
}

// Ventana: recercado, carpintería y vidrio en la pasada base; perfiles y
// reja al acercarse. o={m:marco,r:recercado,t:vidrio,n:hojas,tr:travesaño,
// alf:alféizar,reja,rh:reja de barras horizontales,d}
export function hueco(g,detalle,x,y,b,h,o={},d0=0){
  const {panel,box}=g, d=d0+(o.d??.02), m=o.m??0x5b4636
  if(!detalle){
    if(o.r!=null)panel(x,y,d,b+.24,h+.24,o.r)
    panel(x,y,d+.012,b+.06,h+.06,m)
    panel(x,y,d+.02,b-.06,h-.06,o.tono??0xffffff,o.t??'cristal')
    if(o.alf!==0)box(x,y-h/2-.07,d+.06,b+.22,.09,.16,o.alf??o.r??m)
    return
  }
  const n=o.n??2
  for(const s of lados){
    box(x+s*(b/2-.03),y,d+.03,.07,h,.05,m)
    box(x,y+s*(h/2-.03),d+.03,b,.07,.05,m)
  }
  for(let i=1;i<n;i++)box(x-b/2+b*i/n,y,d+.032,.05,h,.04,m)
  if(o.tr)box(x,y-h/2+h*o.tr,d+.034,b,.05,.04,m)
  if(o.reja!=null){
    const D=d+.1
    if(o.rh){
      const k=Math.max(4,Math.round(h/.15))
      for(let i=0;i<=k;i++)panel(x,y-h/2+h*i/k,D,b+.06,.03,o.reja)
      for(const f of [-.48,-.16,.16,.48])panel(x+f*b,y,D+.004,.03,h,o.reja)
    }else{
      const k=Math.max(4,Math.round(b/.15))
      for(let i=0;i<=k;i++)panel(x-b/2+b*i/k,y,D,.028,h+.08,o.reja)
      for(const f of [-.4,0,.4])panel(x,y+f*h,D+.004,b+.06,.03,o.reja)
    }
  }
}

// Puerta o portón de tableros. o={m:marco,c:hoja,r:recercado,n:columnas,
// f:filas,tr:altura del montante de vidrio,liso}
export function hoja(g,detalle,x,b,h,o={},d0=0,y0=0){
  const {panel,box}=g, d=d0+(o.d??.02), c=o.c??0x6a4634, m=o.m??c
  const hp=h-(o.tr??0), y=y0+hp/2
  if(!detalle){
    if(o.r!=null)panel(x,y0+h/2+.06,d,b+.3,h+.12,o.r)
    panel(x,y0+h/2,d+.01,b+.08,h+.04,sombra)
    if(o.t)panel(x,y,d+.02,b,hp,c,o.t)
    else panel(x,y,d+.02,b,hp,c)
    if(o.tr)panel(x,y0+h-o.tr/2,d+.022,b-.08,o.tr-.08,0xffffff,'cristal')
    if(!y0)box(x,.09,d+.12,b+.2,.1,.26,0x9a9288)
    return
  }
  for(const s of lados)box(x+s*(b/2-.03),y0+h/2,d+.05,.07,h,.07,m)
  box(x,y0+h-.03,d+.05,b,.07,.07,m)
  if(o.tr)box(x,y0+hp,d+.05,b,.06,.07,m)
  if(o.t)return
  // Tableros: listón oscuro en las juntas y cuarterones en resalte.
  const n=o.n??Math.max(1,Math.round(b/.75)), f=o.f??3
  const claro=sombrear(c,1.14), oscuro=sombrear(c,.62)
  for(let i=1;i<n;i++)panel(x-b/2+b*i/n,y,d+.03,.03,hp-.06,oscuro)
  if(o.liso)return
  for(let i=0;i<n;i++)for(let j=0;j<f;j++){
    const px=x-b/2+b*(i+.5)/n, py=y0+hp*(j+.5)/f
    panel(px,py,d+.028,b/n*.72,hp/f*.76,oscuro)
    panel(px,py,d+.034,b/n*.62,hp/f*.66,claro)
  }
}

export function sombrear(c,k){
  const f=v=>Math.max(0,Math.min(255,Math.round(v*k)))
  return f(c>>16&255)<<16|f(c>>8&255)<<8|f(c&255)
}

// Cortina metálica enrollable con guías y barra inferior.
export function persiana(g,detalle,x,b,h,c=0x9b9a95,d0=0){
  if(!detalle){
    g.panel(x,h/2,d0+.02,b+.1,h+.06,sombra)
    g.panel(x,h/2,d0+.032,b,h,c,'cortinaMetal')
  }else{
    for(const s of lados)g.box(x+s*b/2,h/2,d0+.06,.07,h,.08,0x6c6963)
    g.box(x,.16,d0+.06,b,.09,.06,0x55534f)
  }
}

// Logotipo de Tigo de los muros pintados: globo azul con filo blanco,
// tres burbujas y la palabra en minúsculas con el acento sobre la «o» y
// la sonrisa. El atlas de rótulos sólo tiene mayúsculas.
export function palabraTigo(g,x,y,d,h,c=0xf4f2ee){
  const {line,ring}=g, w=h*.19, u=h*.72
  const L=(a,b,p,q)=>line(x+a*h,y+b*h,x+p*h,y+q*h,d,w,c)
  // t
  L(-1.18,.62,-1.18,-.28); L(-1.18,-.28,-1.04,-.42); L(-1.04,-.42,-.84,-.42); L(-1.36,.3,-.84,.3)
  // i
  L(-.56,.36,-.56,-.48); L(-.56,.54,-.56,.7)
  // g
  ring(x+.02*h,y-.06*h,d,h*.25,h*.25,w,c,16)
  L(.4,.32,.4,-.62); L(.4,-.62,.26,-.84); L(.26,-.84,-.14,-.84)
  // ô
  ring(x+.98*h,y-.06*h,d,h*.25,h*.25,w,c,16)
  L(.78,.52,.98,.68); L(.98,.68,1.18,.52)
  return u
}
export function logoTigo(g,x,y,d,r,sentido=-1){
  const {ring,line}=g
  for(const [u,v,s,c] of [[1.62,.1,.36,0x7db13c],[1.22,.42,.5,0xe9c23a],[1.95,.52,.15,0xc8303c]])
    ring(x+sentido*r*u,y+r*v,d+.004,0,0,r*s,c,18)
  ring(x,y,d+.01,0,0,r,0x2a479f,24)
  ring(x,y,d+.014,r*.96,r*.96,r*.055,0xf1efe9,28)
  palabraTigo(g,x-.02*r,y+.1*r,d+.02,r*.46)
  for(let j=0;j<6;j++){
    const p=i=>[x+r*(-.3+.6*i/6),y+r*(-.5-.16*Math.sin(Math.PI*i/6))]
    line(...p(j),...p(j+1),d+.02,r*.09,0xf4f2ee)
  }
}

// Motor del alzado. Tipos:
//  v ventana · p puerta o portón · c cortina metálica · q paño liso o con
//  muestra · l ladrillo visto · x volumen (d1 fondo, d0 frente) · f faja ·
//  t rótulo · b baranda · g pintada · o óvalo · T logotipo de Tigo ·
//  W palabra Tigo · B bandera · R rótulo en bandera · s faldón de calamina · m macizo de bloques (zócalo de sillares) ·
//  h cuña de hastial · O disco (y0 centro, y1 radio) · a arco · k esquina redondeada (s1 radio) · j jamba de sillares
export function medida(g,detalle){
  const {W,p,box,panel,quad,label,railing,ring}=g
  const [L,R]=p.tramo, k=W/Math.abs(R-L), signo=R>L?1:-1
  const A=s=>(s-L)*signo*k
  const vano=k<1?Math.min(1,k*1.1):1
  for(const e of p.alzado){
    const [tipo,s0,s1,y0,y1,o={}]=e
    const a0=Math.min(A(s0),A(s1)), a1=Math.max(A(s0),A(s1)), x=(a0+a1)/2, b=a1-a0
    const d=o.z??0, real=Math.abs(s1-s0)*vano
    if(tipo==='v')hueco(g,detalle,x,(y0+y1)/2,Math.min(real,b*1.12),y1-y0,o,d)
    else if(tipo==='p')hoja(g,detalle,x,Math.min(real,b*1.12),y1-y0,o,d,y0)
    else if(tipo==='c')persiana(g,detalle,x,real,y1,o.c,d)
    // T y W: [tipo, s del centro, radio o alto de la letra, y, lado de las burbujas]
    else if(tipo==='T'){ if(!detalle)logoTigo(g,A(s0),y0,d+.03,s1*Math.min(1,Math.sqrt(k)),y1) }
    else if(tipo==='W'){ if(!detalle){
      palabraTigo(g,A(s0),y0,d+.03,s1)
      for(let j=0;j<6;j++){
        const q=i=>[A(s0)+s1*(-.15+1.3*i/6),y0-s1*(1.12+.36*Math.sin(Math.PI*i/6))]
        g.line(...q(j),...q(j+1),d+.03,s1*.2,0xf4f2ee)
      }
    } }
    else if(tipo==='R'){
      // Rótulo en bandera: [tipo, s, _, y0, y1, {d0,d1,c,lineas:[[texto,y,alto,color]]}]
      const q=A(s0), F=o.d1-o.d0
      if(!detalle){
        box(q,(y0+y1)/2,(o.d0+o.d1)/2,.1,y1-y0,F,o.c)
        for(const y of [y0,y1])box(q,y,(o.d0+o.d1)/2,.12,.05,F+.04,0xe9ecec)
        box(q,y0+.12,o.d0/2,.07,.07,o.d0,0x6a6d6c)
      }
      for(const cara of [g.plano(q+.055,o.d1,q+.055,o.d0),g.plano(q-.055,o.d0,q-.055,o.d1)])
        for(const [txt,y,h,c] of o.lineas)cara.label(txt,F/2,y0+y,.012,F*.9,h,c)
    }
    else if(tipo==='B'){
      // Bandera boliviana en la azotea.
      if(detalle){
        box(A(s0),y0+y1/2,-.4,.05,y1,.05,0x8b8f91)
        g.flag(A(s0),y0+y1-.45,-.38,1.05,.7,[0xbd292f,0xeab323,0x198051])
      }
    }
    else if(tipo==='t')label(o.txt,x,(y0+y1)/2,d+(o.d??.05),b,y1-y0,o.c??0x23232a)
    else if(tipo==='o'){
      if(!detalle){
        ring(x,(y0+y1)/2,d+.03,0,0,b/2+.05,o.m??0x5b5a55,22)
        ring(x,(y0+y1)/2,d+.04,0,0,b/2-.06,o.c??0x8fa3ad,22)
      }else{
        box(x,(y0+y1)/2,d+.05,.06,y1-y0,.04,o.m??0xd8d4c8)
        for(const f of [-.24,.24])box(x+f*b,(y0+y1)/2,d+.05,.04,(y1-y0)*.86,.03,o.m??0xd8d4c8)
      }
    }
    else if(tipo==='a')g.arch(x,y0,d+.06,b/2,y1-y0,o.aro??.12,o.c??0xd9c6a8,detalle?null:o.hueco??0x3a3533,12,.1)
    else if(tipo==='k'){ if(!detalle)g.round(A(s0),y0,y1,d,s1,o.c,s1,14) }
    else if(tipo==='j'){
      // Jamba de sillares alternados, blancos y del color del muro.
      if(!detalle)panel(x,(y0+y1)/2,d+.03,Math.max(.2,b),y1-y0,o.c1??blanco)
      else{
        const n=Math.max(2,Math.round((y1-y0)/.24))
        for(let i=0;i<n;i++)panel(x,y0+(y1-y0)*(i+.5)/n,d+.036,Math.max(.2,b),(y1-y0)/n*.5,o.c2??0xa8482f)
      }
    }
    else if(tipo==='g'){ if(detalle)garabato(g,a0,a1,y0,o.c??0x2b2b36,d+.03) }
    else if(tipo==='b'){ if(detalle)railing(x,y0,d+.02,b,y1-y0,o.c??hierro,!!o.orna) }
    else if(detalle){
      if(tipo==='m'){
        // Llagas claras de los sillares del zócalo.
        const n=Math.max(1,Math.round(b/(o.paso??.62))), f=Math.max(1,Math.round((y1-y0)/(o.fila??.34)))
        for(let j=0;j<=f;j++)panel(x,y0+(y1-y0)*j/f,d+.02,b,o.junta??.035,o.j??0xe9e6de)
        for(let j=0;j<f;j++)for(let i=0;i<=n;i++){
          const q=a0+b*Math.min(1,(i+(j%2)*.5)/n)
          panel(q,y0+(y1-y0)*(j+.5)/f,d+.02,o.junta??.035,(y1-y0)/f,o.j??0xe9e6de)
        }
      }
    }
    else if(tipo==='q'){
      if(o.t&&b>2.6&&o.paso!==0){
        const n=Math.ceil(b/(o.paso??2.4))
        for(let i=0;i<n;i++)panel(a0+b*(i+.5)/n,(y0+y1)/2,d+.008,b/n,y1-y0,o.c,o.t)
      }else panel(x,(y0+y1)/2,d+.008,b,y1-y0,o.c,o.t)
    }
    else if(tipo==='m')panel(x,(y0+y1)/2,d+.012,b,y1-y0,o.c,o.t)
    else if(tipo==='l')ladrillos(g,a0,a1,y0,y1,d+.012,o.c)
    else if(tipo==='f')box(x,(y0+y1)/2,d+(o.vuelo??.12)/2,b,y1-y0,o.vuelo??.12,o.c)
    else if(tipo==='x'){
      volumen(g,a0,a1,o.d0??0,o.d1??-6,y0,y1,o.c)
      if(o.lad){
        const D0=o.d0??0, D1=o.d1??-6
        ladrillos(g,a0,a1,y0,y1,D0+.012,o.lad)
        // Las medianeras que asoman sobre los vecinos llevan la misma trama,
        // con las fajas y la diagonal del entramado de hormigón.
        if(D0-D1>2)for(const c of [[a1,D0,a1,D1],[a0,D1,a0,D0]]){
          const m=g.plano(...c), F=D0-D1
          ladrillos(m,0,F,y0,y1,.012,o.lad)
          for(let y=y0+2.85;y<y1-.5;y+=2.95)m.panel(F/2,y,.02,F,.22,hormigon)
          for(const f of [.03,.5,.97])m.panel(F*f,(y0+y1)/2,.022,.24,y1-y0,hormigon)
          if(o.diagonal!==false)for(let y=y0+.1,i=0;y<y1-2.6;y+=2.95,i++){const [p,q]=i%2?[.05,.48]:[.95,.52]; m.line(F*p,y,F*q,y+2.7,.024,.2,hormigon)}
        }
      }
      if(o.techo)dosAguas(g,a0,a1,o.d0??0,o.d1??-6,y1,o.sube??.7,o.techo,{vuelo:.3,paralela:o.paralela??true,hastial:o.c})
      if(o.cuatro)cuatroAguas(g,a0,a1,o.d0??0,o.d1??-6,y1,o.sube??1.4,o.cuatro)
    }
    else if(tipo==='s'){
      // Faldón inclinado: alto en y1 a ras de muro, bajo en y0 a d=vuelo.
      const v=o.vuelo??.6
      quad([a0,y1,d],[a1,y1,d],[a1,y0,d+v],[a0,y0,d+v],o.c)
      quad([a0,y0,d+v],[a1,y0,d+v],[a1,y0-.07,d+v],[a0,y0-.07,d+v],sombrear(o.c,.7))
    }
    else if(tipo==='h'){
      // Cuña del hastial: el muro sube de y0 a y1 hacia s1.
      const l=A(s0), r=A(s1), D=o.d1??-6
      const bajo=l<r?[l,r]:[r,l]
      for(const e of [d,D])quad([bajo[0],y0,e],[bajo[1],y0,e],[r,y1,e],[r,y1,e],o.c)
      quad([l,y0,d+.12],[r,y1,d+.12],[r,y1,D],[l,y0,D],o.techo??0x8f8c86)
      quad([r,y0,d],[r,y0,D],[r,y1,D],[r,y1,d],sombrear(o.c,.92))
    }
    else if(tipo==='O')ring(x,y0,d+.028,0,0,y1,o.c,24)
    else if(tipo==='u')suelo(g,a0,a1,o.d0??0,o.d1??-4,.04,o.c)
  }
}
