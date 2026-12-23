import { ventana } from './carpinteria'
import { garabato, vano } from './potosiNorteCasas'
import { volumen, dosAguas, ventanaReja, suelo, hierro } from './colegiosPiezas'
import { contorno, lienzo, tapa, corrida, barrotes, mata, mancha, hojaPintada } from './piezasBolivarOeste'
import { cespedVivo, mataViva } from './jardinFachada'

// Fachadas singulares de la Bolívar entre Petot y Baptista. El tramo
// Petot–Linares no tiene panorámicas propias: se lee en escorzo desde las
// dos bocacalles (agosto de 2015), con ±2 m en los anchos. El de
// Linares–Baptista está medido de frente. En la acera norte a=0 queda al
// oeste; en la sur, al este.
const nogal=0x5b3b2e, tejaRosa=0xc4694a

// ---------------------------------------------------------------- Petot

// Casa blanca de la esquina NO de Petot: galería acristalada volada sobre
// las dos calles y el chaflán, alero herrumbroso, planta baja encalada con
// rejas de voluta y zócalo de bloques grises. En la Bolívar la esquina
// queda en a=W y este estilo dibuja también el chaflán; en Petot, en a=0.
function galeriaPetotBolO(g,detalle){
  const {W,H,p,box,panel,label,line,mosaico}=g
  const petot=p.calle==='PETOT', lado=petot?-1:1
  const blanco=0xeeebe3, oxido=0x8a4334, metal=0x8d8a80, c=2.1, v=.6
  const y0=2.75, y1=4.15, y2=5.6, f=petot?-c:-8
  const muro=contorno(W,c,f,0,lado), vuelo=contorno(W,c,f,v,lado)
  // Tramos propios: en Petot sólo el recto; en Bolívar, recto y chaflán.
  const recto=petot?[2,3]:[0,1]
  const tramos=petot?[recto]:[recto,[1,2]]
  const pinta=(pts,a,b,col)=>{for(const [i,j] of tramos)lienzo(g,[pts[i],pts[j]],a,b,col)}
  if(!detalle){
    pinta(muro,0,y0,blanco)
    pinta(vuelo,y0,y1,blanco)
    pinta(vuelo,y2,y2+.3,oxido)
    pinta(vuelo,y1,y2,0x5d6360)
    const alero=contorno(W,c,f,v+.35,lado)
    for(const [i,j] of tramos){
      const q=(pts,y)=>[pts[i],pts[j]].map(([a,d])=>[a,y,d])
      const [m0,m1]=q(muro,y0),[n0,n1]=q(vuelo,y0),[k0,k1]=q(muro,H),[o0,o1]=q(alero,y2+.12)
      g.quad(m0,m1,n1,n0,0xd9d5ca)
      g.quad(o0,o1,k1,k0,0x9b5443)
      lienzo(g,[muro[i],muro[j]],H-.35,H+.25,0xe3dfd4)
    }
    if(!petot){
      // Volumen: fondo completo salvo junto a Petot, donde sigue el vecino.
      volumen(g,0,W-4,-.02,f,0,H,blanco)
      volumen(g,W-4,W-.04,-c,-4.2,0,H,blanco)
      tapa(g,[[W-4,0],[W-c,0],[W,-c],[W-4,-c]],H,0xcfcabd)
      box(W/2-2,H+.02,f/2,W-4,.1,-f,0xcfcabd)
      g.quad([0,y0,0],[0,y0,v],[0,y2+.3,v],[0,y2+.3,0],blanco)
      mosaico((W-c)/2,.5,.02,W-c,1,0xa9a79c,'piedra',.8,.4)
      const s=g.plano(...muro[1],...muro[2])
      s.mosaico(s.W/2,.5,.02,s.W,1,0xa9a79c,'piedra',.8,.4)
      s.box(s.W/2,H+.35,-.3,1.3,.7,.2,blanco)
      for(const [a,b] of [[4.6,1.4],[6.2,.9],[8.6,.6]])mancha(g,a,3.5,b*1.3,.8,0x8f8d86,v+.012)
    }else{
      volumen(g,c,W,-.02,-4,0,H,blanco)
      box(W/2+1,H+.02,-2,W-2,.1,4,0xcfcabd)
      g.quad([W,y0,0],[W,y0,v],[W,y2+.3,v],[W,y2+.3,0],blanco)
      mosaico((c+W)/2,.5,.02,W-c,1,0xb9ad92,'piedra',.8,.4)
    }
  }
  for(const [i,j] of tramos){
    const s=g.plano(...vuelo[i],...vuelo[j]), n=Math.max(1,Math.round(s.W/4.2)), b=s.W/n
    for(let k=0;k<n;k++){
      const m=Math.max(3,Math.round(b/.62))
      if(!detalle){
        s.panel((k+.5)*b,(y1+y2)/2,.02,b-.16,y2-y1-.06,0xc9ccc0,k%3===1?'cristal':'visillo')
        s.box((k+1)*b,(y1+y2)/2,.03,.14,y2-y1,.1,blanco)
      }else{
        for(let t=0;t<=m;t++)s.panel(.08+k*b+(b-.16)*t/m,(y1+y2)/2,.04,.045,y2-y1,metal)
        for(const y of [y1+.03,y1+.5,y1+.98,y2-.04])s.panel((k+.5)*b,y,.042,b-.16,.045,metal)
      }
    }
  }
  if(petot){
    if(detalle){
      panel(2.9,2.45,.03,.75,.42,0x24516f)
      label('CALLE PETOT',2.9,2.48,.04,.62,.1,0xe8e4d8)
      garabato(g,2.4,3.8,1.3,0x55585a,.03)
    }
    ventanaReja(g,detalle,3.2,.95,.7,.75,metal,0x6a6a66,.03,1)
    return
  }
  for(const [a,b] of [[1.7,1.55],[7,1.7],[11.2,1.8]]){
    ventana(g,detalle,a,1.75,b,1.35,metal,'cristal',.03,3)
    if(detalle){
      barrotes(g,a,1.75,b,1.35,0x55534e,.12,.2)
      for(const s of [-.32,0,.32])for(const y of [1.45,2])g.ring(a+s*b,y,.13,.12,.18,.03,0x55534e,8)
    }
  }
  const s=g.plano(...muro[1],...muro[2])
  ventanaReja(s,detalle,s.W/2,1.75,1.5,1.35,metal,0x55534e,.03,3)
  vano(g,detalle,4.1,.75,1.95,0x6f6c66,'metal',0x9a968c,.03)
  if(detalle){
    label('BSF',2.95,2.05,.03,.6,.24,0x3a3a40)
    label('Hnos. GANZUA',9.05,1.3,.03,1.6,.22,0x34343a)
    line(8.35,1.62,9.75,1.55,.03,.16,0x55555a)
    for(const e of [-1,1])g.ring(.5+e*.13,1.75,.03,.02,.02,.12,0xc04a7a,8)
    garabato(g,.25,.8,1.45,0xc04a7a,.03)
  }
}

// Edificio beige de cinco plantas entre Petot y Linares: medianera ciega
// alta y escalonada, vivos rojizos en cada forjado, un cuerpo volado de
// vidrio azul a la izquierda con balcones y la bandera en la primera.
function torreBeigeBolO(g,detalle){
  const {W,H,p,box,panel,flag}=g
  const vivo=0xc4583c, claro=0xe9cb95, v=.75, base=3.2, alto=(H-base-.6)/4, m=5.6
  if(!detalle){
    box(m/2,(base+H)/2,v/2,m,H-base,v,claro)
    for(let k=0;k<=4;k++){
      const y=base+alto*k
      box(m/2,y+.06,v/2+.04,m+.1,.12,v+.1,vivo)
      if(k)box(m/2,y-.62,v/2+.02,m+.06,.1,v+.06,vivo)
      if(k<4)panel(m/2,y+alto*.62,v+.012,m-.3,alto*.5,0x7fa3c4,'espejo')
      box((m+W)/2,y+.06,.05,W-m,.1,.1,vivo)
    }
    box(W-.12,H/2,.05,.24,H,.1,vivo)
    box(W/2,H-.1,v/2,W,.2,v+.1,vivo)
    // Retorno acristalado del volado hacia el oeste.
    const s=g.plano(0,0,0,v)
    for(let k=0;k<4;k++)s.panel(v/2,base+alto*(k+.62),.012,v-.1,alto*.5,0x7fa3c4,'espejo')
    // Remate posterior a dos aguas sobre la medianera.
    volumen(g,.3,W,-4,-(p.fondo||14),H,H+1.3,p.color)
    dosAguas(g,.3,W,-4,-(p.fondo||14),H+1.3,1.2,0xb7a68c,{paralela:true,vuelo:.2,hastial:p.color})
    panel(1.8,1.45,.03,2.8,2.6,0x31343a,'cristal')
    box(2.3,2.95,.18,4.2,.55,.3,0x2a4a9a)
    // Rótulo verde perpendicular a la fachada.
    box(.35,4.1,.95,.12,1.3,1.1,0x2f7a55)
  }else{
    for(let k=0;k<4;k++){
      const y=base+alto*(k+.62)
      for(let i=0;i<=5;i++)box(.15+i*(m-.3)/5,y,v+.03,.06,alto*.5,.05,0x44536a)
      if(k===1||k===3)g.railing(m/2,base+alto*k+.12,v+.12,m-.4,.7,0xc99b62)
    }
    box(m-.4,base+1.3,v+.35,.05,2.2,.05,0x5b4a3a)
    flag(m-.4,base+2,v+.4,1.1,.8,[0xbd292f,0xeab323,0x198051])
    // El texto del rótulo no se lee en las panorámicas: sólo su franja clara.
    box(.35,4.3,.95,.14,.3,.9,0xe8ece0)
  }
  for(let k=0;k<4;k++)ventana(g,detalle,(m+W)/2,base+alto*(k+.6),1.7,1.25,0x8a5a3e,'visillo',.03,2)
  vano(g,detalle,4.3,1.1,2.3,0x3b2a22,'metal',0x5a4a44,.03)
  vano(g,detalle,(m+W)/2,2.3,2.4,0x4a3026,'cochera',0x7c4b34,.03)
}

// Edificio rosado de cinco plantas: medianeras lisas con la franja alta
// sin pintar, volado de vidrio azul espejado y una columna granate.
function torreRosadaBolO(g,detalle){
  const {W,H,p,box,panel}=g
  const v=.6, base=3.1, alto=(H-base-1)/4, granate=0x8b3437, m=W-1.1
  if(!detalle){
    box(m/2+.1,(base+H-1)/2,v/2,m,H-1-base,v,p.color)
    for(let k=0;k<4;k++){
      panel(m/2+.1,base+alto*(k+.58),v+.012,m-.3,alto*.62,0x7da4c8,'espejo')
      box(m/2+.1,base+alto*k+.1,v/2+.03,m+.06,.2,v+.06,0xe2b4b0)
    }
    box(W/2,H-.5,.02,W,1,.1,0x9d9a90)
    box(W/2,H-1.02,.12,W+.04,.12,.3,0xbdb7a8)
    box(W-.55,H/2-.5,.12,.7,H-1,.24,granate)
    panel(W/2,.35,.02,W,.7,0x8f8478)
    volumen(g,1,W-1,-3,-7,H,H+2,0xa9a69b)
  }else for(let k=0;k<4;k++)for(let i=0;i<=5;i++)
    box(.25+i*(m-.3)/5,base+alto*(k+.58),v+.03,.05,alto*.62,.04,0x4e5d74)
  vano(g,detalle,1.8,2.5,2.4,0x3a302c,'cochera',0x6f4a40,.03)
  vano(g,detalle,4.6,1.1,2.3,0x3b2a22,'madera',0x7a4a38,.03)
}

// --------------------------------------------------------------- Linares

// Casa rosada de la esquina NE de Linares (a=0 en Linares). Cuerpo de dos
// plantas con chaflán, impostas blancas y ventanas corridas de madera;
// hacia el este, un segundo cuerpo saliente a media altura con hastial de
// teja. Zócalo de piedra, macetones y arbustos en la vereda.
function rosaPasajeBolO(g,detalle){
  const {W,H,p,box,panel,quad}=g
  const rosa=p.color, imposta=0xf0e9de, sombraRosa=0xb98672, piedra=0x9b8f7f
  const c=2.4, f=-9, m=7.4, v=.55, H2=8.3
  const muro=contorno(W,c,f,0,-1)
  if(!detalle){
    volumen(g,.05,m,-c,f,0,H,rosa)
    lienzo(g,[[0,-c-.1],[0,-c],[c,0],[m,0]],0,H,rosa)
    tapa(g,[[0,-c],[c,0],[m,0],[m,-c]],H,0xb9a793)
    for(const [y,h,d] of [[.3,.6,.05],[3.35,.16,.1],[4.25,.14,.12],[H-.05,.16,.16]]){
      const col=y<1?piedra:imposta
      const q=contorno(W,c,f,d,-1)
      lienzo(g,[[q[1][0],q[1][1]-.1],q[1],q[2],[m,d]],y-h/2,y+h/2,col)
      tapa(g,[q[1],q[2],[m,d],[m,0],[c,0],[0,-c]],y+h/2,col)
    }
    // Cuerpo este con cubierta de teja a dos aguas y hastial a la calle.
    volumen(g,m,W,v,f,0,H2-1.2,rosa)
    dosAguas(g,m,W,v,f,H2-1.2,1.75,0xd08c62,{paralela:false,vuelo:.5,hastial:rosa})
    for(const s of [[m-.5,(m+W)/2],[W+.5,(m+W)/2]])
      quad([s[0],H2-1.34,v+.52],[s[1],H2+.4,v+.52],[s[1],H2+.58,v+.52],[s[0],H2-1.16,v+.52],imposta)
    box((m+W)/2,.3,v+.03,W-m,.6,.06,piedra)
    for(const y of [2.95,5.35])box((m+W)/2,y,v+.05,W-m+.04,.13,.1,imposta)
    // Astas de bandera sobre el chaflán.
    for(const s of [-.7,.7])quad([c/2+s,H-.7,-c/2+.1],[c/2+s+.05,H-.7,-c/2+.1],[c/2+s-.45,H+1.4,-c/2+1],[c/2+s-.5,H+1.4,-c/2+1],0xd8d2c4)
    // Macetones con arbustos.
    for(const [a,r,h] of [[3.4,.55,2.1],[5.2,.7,2.4],[7.2,.6,1.9]]){
      box(a,.28,.42,.62,.56,.5,0xb7ad9c)
      mataViva(g,a,.52,.4,r*.8,h-.5)
    }
  }
  // Chaflán: ventanal de cinco paños arriba y ventana en la planta baja.
  const s=corrida(g,detalle,muro[1],muro[2],5.25,1.55,nogal,'cortina',5,.7)
  ventana(s,detalle,s.W/2,1.75,2,1.5,nogal,'cristal',.03,3)
  ventana(s,detalle,s.W/2,2.85,2,.4,sombraRosa,'cristal',.03,2)
  ventana(g,detalle,3.6,5.2,.95,1.6,nogal,'cortina',.03,2)
  ventana(g,detalle,5.4,5.55,.55,.75,nogal,'cristal',.03,1)
  ventana(g,detalle,4.2,1.75,1.8,1.5,nogal,'cristal',.03,3)
  ventana(g,detalle,6.3,2.55,1.4,.5,nogal,'cristal',.03,2)
  // Cuerpo saliente: ventanas corridas altas, medias y ventanucos de semisótano.
  const e=(m+W)/2
  ventana(g,detalle,e,6.2,3.6,1.15,nogal,'cristal',v+.02,6)
  for(const a of [m+1.3,W-1.5])ventana(g,detalle,a,4.15,1.35,1.3,nogal,'cortina',v+.02,2)
  for(let i=0;i<4;i++)ventana(g,detalle,m+.9+i*1.22,2.35,.62,.55,nogal,'cristal',v+.02,1)
  if(detalle){
    panel(W-2.6,1.6,v+.03,.3,.4,0x3a3a38)
    panel(5.2,2.75,.02,.9,.4,sombraRosa)
  }
}

// Chalé neocolonial de la esquina SE de Linares, fachada a la Bolívar
// (a=0 al este). El pabellón diagonal de la esquina, los últimos 3.2 m, lo
// dibuja tudorLinaresTsu. Muros marfil con listeles pardos, planta alta
// volada bajo teja rosada, mirador corrido y un paño retranqueado con
// balcón; jardinera baja con retamas y arbustos altos.
function chaleBolivarBolO(g,detalle){
  const {W,box,panel,quad,mosaico,railing}=g
  const muro=0xecdcbb, listel=0x7d4a35, piedra=0xc49a72, blanco=0xf3efe4, madera=0x54382a
  const fin=W-3.2, m=10, f=-1.4, v=-.5, fondo=-10, H=6.9
  if(!detalle){
    volumen(g,0,m,f,fondo,0,3.2,muro)
    volumen(g,0,m,v,fondo,3.05,H,muro)
    volumen(g,m,fin,f-.8,fondo,0,H,muro)
    // Tejado del cuerpo bajo: cumbrera paralela, hastial blanco al este.
    dosAguas(g,0,m,v,fondo,H-.25,3.7,tejaRosa,{vuelo:.6,hastial:muro})
    dosAguas(g,m,fin+.6,f-.8,fondo,H,2.6,tejaRosa,{vuelo:.5,hastial:muro})
    for(const s of [-1,1])quad([-.6-s*.03,H-.27,v+.62],[-.6-s*.03,H+3.45,(v+fondo)/2],[-.6-s*.03,H+3.18,(v+fondo)/2],[-.6-s*.03,H-.54,v+.62],blanco)
    box(m/2,H-.36,v+.58,m+1.2,.2,.1,blanco)
    // Faldón de teja intermedio sobre el paño retranqueado.
    quad([m-.2,5.6,v+.35],[fin+.2,5.6,v+.35],[fin+.2,6.25,f-.8],[m-.2,6.25,f-.8],tejaRosa)
    box(m/2,3.12,v+.06,m+.05,.34,.16,blanco)
    box(m/2,3.75,v+.1,m-.5,.14,.24,piedra)
    // Mirador corrido con antepecho.
    box(5.6,4.75,v+.22,5.6,1.9,.44,muro)
    for(const y of [3.8,5.72])box(5.6,y,v+.26,5.8,.14,.6,y>5?listel:piedra)
    mosaico(m+.25,H/2,f-.5,.5,H,piedra,'piedra',.5,.4)
    box((m+fin)/2,3.15,f-.35,fin-m,.18,.95,blanco)
    // Jardinera de piedra al borde de la vereda y césped.
    box(fin/2,.28,-.16,fin,.56,.32,0xb39b7c)
    suelo(g,0,fin,-.32,f-.8,.1,0x6f7d48)
    cespedVivo(g,0,fin,-.34,f-.8,.1,0x6f7d48)
    mata(g,1.2,-.75,.7,3.4,0x4c6238)
    mata(g,2.5,-.8,.75,3,0x55693c)
    mata(g,8.6,-.75,.5,1.2,0x5a6d3c,0xd9b23a)
    mata(g,m+1.5,-.9,.6,1.8,0x5a6d3c)
  }else{
    for(const y of [4.15,4.75,5.35,5.95,6.5])panel(m/2,y,v+.012,m,.05,listel)
    for(const y of [.9,1.6,2.3,4.1,4.9,5.7,6.4])panel((m+fin)/2,y,f-.79,fin-m,.05,listel)
    for(let a=-.5;a<m+.5;a+=.3)quad([a-.05,H-.23,v+.6],[a+.05,H-.23,v+.6],[a+.05,H+3.47,(v+fondo)/2],[a-.05,H+3.47,(v+fondo)/2],0x9f4f36)
    railing((m+fin)/2,3.24,f+.1,fin-m-.1,.9,0x4a3a32)
    railing(fin/2,.56,-.16,fin-.1,.42,0x3a3634)
  }
  ventana(g,detalle,5.6,4.75,5.2,1.6,madera,'cortina',v+.46,8)
  ventana(g,detalle,1.4,4.75,1.3,1.6,madera,'cortina',v+.03,2)
  ventanaReja(g,detalle,5.2,1.75,5.4,1.85,madera,hierro,f+.03,7)
  ventanaReja(g,detalle,1.3,1.75,1.1,1.5,madera,hierro,f+.03,2)
  for(const a of [m+1.3,fin-1])ventana(g,detalle,a,4.55,.85,1.9,madera,'visillo',f-.77,2)
  vano(g,detalle,m+1.7,1.2,2.3,madera,'madera',0x6b4030,f-.77)
  ventanaReja(g,detalle,fin-.9,1.7,1,1.4,madera,hierro,f-.77,2)
}

// ------------------------------------------------- Petot–Linares, acera sur

// Casa de la esquina SO de Petot (a=0 en Petot), cara a la Bolívar. Dos
// plantas crema; en la alta, cuerpos volados blancos con cantos azul
// pizarra y ménsulas del mismo color. Puertas y rejas blancas, zócalo de
// listones azules y el rótulo vertical «odonto». Pareja de azulPetotTsu.
function casaAzulBolO(g,detalle){
  const {W,H,p,box,panel,label}=g
  const azul=0x3c5869, azul2=0x4f6c7e, crema=0xe6e2d7, blanco=0xf2f0ea, base=3.3, v=.55
  const cuerpos=[[.05,3.5],[5,8.3],[9.9,13.2]].map(q=>q.map(a=>a*W/14))
  if(!detalle){
    for(let i=0;i<Math.ceil(W/.42);i++)panel(Math.min(W-.21,(i+.5)*.42),.5,.02,.38,1,i%2?azul:azul2)
    box(W/2,H-.12,.06,W,.24,.12,crema)
    for(const [a0,a1] of cuerpos){
      box((a0+a1)/2,(base+H)/2,v/2,a1-a0,H-base-.1,v,blanco)
      for(const a of [a0+.16,a1-.16])box(a,(base+H)/2+.1,v/2+.02,.34,H-base+.15,v+.06,azul)
      box((a0+a1)/2,base-.14,v/2-.06,a1-a0,.3,v-.1,azul)
      panel((a0+a1)/2,base+.75,v+.05,a1-a0-.7,.05,0xc9c6bc)
    }
    // Rótulo vertical del consultorio dental.
    box(.75,2.05,.08,.62,2,.08,0x1f1d22)
    panel(.75,1.32,.125,.56,.3,0x8a2f7c)
    panel(.75,1.62,.125,.56,.18,0x2f7a4a)
    box(1.45,2.9,.2,.62,.34,.08,0xe0a52e)
  }else label('odonto',.75,2.42,.13,1.05,.42,0x7fd0dc,0,Math.PI/2)
  for(const [i,[a0,a1]] of cuerpos.entries())ventana(g,detalle,(a0+a1)/2,base+2.05,a1-a0-1.05,1.5,blanco,i%2?'cortina':'visillo',v+.02,4)
  for(const a of [4.25,9.1])ventana(g,detalle,a*W/14,base+2.05,.95,1.5,blanco,'visillo',.03,2)
  for(const [a,b] of [[4.5,1.6],[6.6,1.5],[10.5,1.5],[12.6,1.5]])ventanaReja(g,detalle,a*W/14,1.8,b,1.4,azul,blanco,.03,3)
  for(const [a,b] of [[2.4,1.05],[8.5,1.05]]){
    hojaPintada(g,detalle,a*W/14,b,2.2,0xf4f2ec,azul,.04)
  }
}

// Edificio angosto de cuatro plantas en cemento y crema: balcones cerrados
// de vidrio que doblan la esquina oeste y una estructura abierta arriba.
function balconesGrisBolO(g,detalle){
  const {W,H,box,panel}=g
  const cemento=0xb9b2a2, oscuro=0x8f8a7e, vidrio=0x9fb3b8, v=.7, alto=2.75, base=3.1
  if(!detalle){
    for(let k=0;k<3;k++){
      const y=base+alto*k
      box(W/2,y+.45,v/2,W-.4,1.1,v,k%2?0xd9cfb8:cemento)
      panel(W/2,y+1.75,v-.02,W-.5,1.5,vidrio,k===1?'cristal':'cortina')
      box(W/2,y+2.58,v/2,W-.3,.16,v+.04,oscuro)
    }
    for(const a of [.25,W-.25])box(a,(base+H)/2,v/2,.2,H-base,v,oscuro)
    // Pórtico de hormigón de la azotea.
    for(const a of [.2,W/2,W-.2])box(a,H+.9,-.3,.26,1.8,.26,oscuro)
    box(W/2,H+1.85,-1.5,W+.2,.2,3.2,oscuro)
    box(W/2,.4,.02,W,.8,.04,0x7f9a8c)
    // Placas verdes del portal.
    panel(1.6,1.6,.025,1.9,3,0xcfd8c9)
  }else for(let k=0;k<3;k++)for(let i=0;i<=5;i++)
    box(.3+i*(W-.6)/5,base+alto*k+1.75,v+.02,.06,1.5,.05,0xeceae2)
  vano(g,detalle,1.6,1.2,2.35,0x4a5a50,'metal',0x6f8a7c,.04)
  ventanaReja(g,detalle,4.2,1.7,2.2,1.6,0xe6e3da,0x6b8f7a,.03,3)
}

// Edificio blanco de tres plantas con machones verde agua volados que
// enmarcan paños acristalados y un balcón verde sobre la entrada.
function pilastrasVerdesBolO(g,detalle){
  const {W,H,box,panel}=g
  const verde=0x93a894, verde2=0x74897a, blanco=0xf3f3ee, v=.6, base=3.1, alto=(H-base-.4)/2
  const col=[.3,W/3,2*W/3,W-.3]
  if(!detalle){
    box(W/2,(base+H)/2,v/2-.1,W,H-base,v-.2,blanco)
    for(const a of col)box(a,(base+H)/2+.15,v/2+.05,.55,H-base+.5,v+.1,verde)
    for(let k=0;k<2;k++)for(let i=0;i<3;i++){
      const a=(col[i]+col[i+1])/2, b=W/3-.7
      panel(a,base+alto*k+1.75,v-.18,b,1.6,0xd5e2e0,'cristal')
      box(a,base+alto*k+.12,v/2+.02,W/3-.5,.24,v+.04,verde2)
    }
    // Balcón verde del extremo este.
    box(col[1]/2+.2,base+.75,.6,col[1]-.3,1,1.2,verde)
    box(W/2,H-.05,v/2,W,.16,v+.1,verde2)
    for(let i=0;i<Math.round(W/.5);i++)panel((i+.5)*.5*W/(Math.round(W/.5)*.5),.45,.02,.46,.9,i%2?0xe7ece6:0xcfdcd2)
  }else for(let k=0;k<2;k++)for(let i=0;i<3;i++){
    const a=(col[i]+col[i+1])/2, b=W/3-.7
    for(const s of [-.5,-.17,.17,.5])box(a+s*b,base+alto*k+1.75,v-.14,.06,1.6,.06,blanco)
    box(a,base+alto*k+2.15,v-.14,b,.06,.06,blanco)
  }
  vano(g,detalle,1.7,1.4,2.3,verde2,'metal',0x8fb09b,.03)
  ventanaReja(g,detalle,4.6,1.75,1.9,1.4,blanco,verde2,.03,3)
  vano(g,detalle,8,2.6,2.4,verde2,'cochera',0xa9c2b0,.03)
}

// Casa crema con galería volada sobre toda la planta alta: antepecho
// amarillo, pilares finos y ventanas corridas; debajo, tienda y portón.
function galeriaAmarillaBolO(g,detalle){
  const {W,H,box,panel}=g
  const ocre=0xdcc99a, claro=0xeee2c2, v=.85, y0=2.95
  if(!detalle){
    box(W/2,y0-.08,v/2,W-.3,.18,v,0xb59a68)
    box(W/2,y0+.5,v-.06,W-.3,1,.12,ocre)
    for(const s of [.15,W-.15])box(s,y0+.5,v/2,.12,1,v,ocre)
    const n=5
    for(let i=0;i<=n;i++)box(.25+i*(W-.5)/n,(y0+H)/2+.3,v-.08,.14,H-y0-.8,.14,claro)
    box(W/2,H-.15,v/2+.1,W+.05,.3,v+.3,ocre)
    panel(W/2,.4,.02,W,.8,0x9a8c74)
  }
  for(const a of [2,4.8,7.4,10])ventana(g,detalle,a*W/12,y0+1.75,1.8,1.6,nogal,'visillo',.03,3)
  vano(g,detalle,1.6,1.1,2.3,nogal,'madera',0x8a5a3e,.03)
  ventanaReja(g,detalle,4,1.7,1.5,1.4,nogal,hierro,.03,2)
  vano(g,detalle,7,2.5,2.4,nogal,'cochera',0x6a5a4a,.03)
  ventanaReja(g,detalle,10.2,1.7,1.7,1.4,nogal,hierro,.03,3)
}

// Torre en obra de nueve plantas (2015): paños frontales enlucidos en
// blanco, losas y balcones de hormigón en voladizo, mallas verdes y
// medianeras de ladrillo con la estructura vista.
function torreObraBolO(g,detalle){
  const {W,H,p,box,panel,line}=g
  const hormigon=0xa9a69a, claro=0xeeede8, base=3.2, n=8, alto=(H-base)/n
  const balcones=[[1.2,6.4],[9.4,14.8]].map(q=>q.map(a=>a*W/16))
  if(!detalle){
    panel(W/2,(base+H)/2,.012,W,H-base,0xd8d5cc)
    for(let k=0;k<=n;k++)box(W/2,base+alto*k,.14,W,.26,.3,hormigon)
    for(const a of [.2,W/2-.9,W/2+.9,W-.2])box(a,(base+H)/2,.12,.4,H-base,.24,hormigon)
    for(let k=0;k<n;k++)for(const [a0,a1] of balcones){
      const y=base+alto*k, a=(a0+a1)/2
      // Bandeja en voladizo con costados enlucidos.
      box(a,y+.02,.65,a1-a0+.3,.2,1.3,hormigon)
      if(k<n-2){
        box(a,y+.5,1.24,a1-a0+.3,.75,.12,k<5?claro:0xbab7ac)
        for(const s of [a0,a1])box(s,y+1.35,.5,.16,alto-.3,.95,k<5?claro:0xbab7ac)
      }
      panel(a,y+1.5,.03,a1-a0-.5,2.1,k<3?0xaebcc0:0x3a3733,k<3?'cristal':undefined)
    }
    for(let k=0;k<n;k++)panel(W/2,base+alto*k+1.5,.03,.9,1.4,0x45413c)
    // Pilares en espera y malla verde de protección en la coronación.
    for(const a of [.4,W*.33,W*.66,W-.4])box(a,H+.9,-1.5,.35,1.8,.35,hormigon)
    panel(W*.72,H-1.3,1.33,W*.42,2.4,0x3f7f5e)
    panel(W/2,1.6,.02,W,3.2,0xc9c5ba)
  }else{
    for(let k=2;k<n;k++)for(const [a0,a1] of balcones)line(a0,base+alto*k+.95,a1,base+alto*k+.95,1.34,.05,0x5b5f60)
    for(const a of [.4,W*.33,W*.66,W-.4])for(const s of [-.1,.1])box(a+s,H+2.1,-1.5,.03,.7,.03,0x7a4a38)
  }
  vano(g,detalle,3,3,2.6,0x3a3a38,'cortinaMetal',0x9a9c98,.03)
  vano(g,detalle,8,1.4,2.5,0x3a3a38,'metal',0x6a6e70,.03)
  vano(g,detalle,12.4,3,2.6,0x3a3a38,'cortinaMetal',0x8f9290,.03)
}

// -------------------------------------------------- Linares–Baptista, norte

// Casa crema de la esquina de Baptista (a=0): losa y balcón blanco
// corridos entre las dos plantas, alero terracota y tanque en la azotea.
function balconCremaBolO(g,detalle){
  const {W,H,box,panel,round}=g
  const crema=0xe6d3a8, barro=0xa8694a, blanco=0xf3f1ea
  if(!detalle){
    box(W/2,2.72,.4,W,.16,.8,0xd9c596)
    box(W/2,2.62,.8,W,.12,.05,barro)
    box(W/2,H-.7,.4,W-.6,.14,.8,barro)
    box(W/2,H-.35,.05,W,.6,.1,crema)
    panel(W/2,.3,.02,W,.6,0x9a7a5c)
    volumen(g,3.6,W,-2,-6,H,H+1.6,crema)
    round(3.1,H+.2,H+1.3,-1.6,.48,0x25272a,.48,10)
    g.quad([-.02,2.65,.8],[-.02,2.65,-3.6],[-.02,2.8,-3.6],[-.02,2.8,.8],0xd9c596)
  }else{
    for(const y of [3.05,3.35,3.65])box(W/2,y,.76,W,.035,.035,blanco)
    for(let a=.05;a<=W;a+=1.13)box(a,3.22,.76,.05,.95,.05,blanco)
    for(const s of [0,W])for(const y of [3.05,3.35,3.65])box(s,y,.4,.035,.035,.76,blanco)
  }
  ventana(g,detalle,3,4.1,2.15,1.4,blanco,'cortina',.03,4)
  ventanaReja(g,detalle,3.1,1.7,2.1,1.2,blanco,blanco,.03,4)
}

// Edificio crema de tres plantas con tarjas terracota sobre las ventanas
// blancas, porche con cancela blanca y garaje blanco.
function tarjasCremaBolO(g,detalle){
  const {W,H,box,panel}=g
  const barro=0x9b5236, blanco=0xf4f2ec
  if(!detalle){
    panel(W/2,.55,.012,W,1.1,0x8c6a4e)
    box(W/2,H-.08,.14,W+.05,.18,.32,barro)
    box(W/2,3.2,.03,W,.07,.06,0xc9b588)
    for(const [a,b] of [[1.7,1.8],[5.2,2.3]])for(const y of [5.95,8.5]){
      panel(a,y,.02,b,.36,barro)
      for(const s of [-1,1])g.ring(a+s*b/2,y,.02,0,0,.18,barro,10)
    }
    // Alféizares terracota bajo las ventanas blancas.
    for(const [a,b] of [[1.7,1.55],[5.2,2.1]])for(const y of [3.81,6.36])box(a,y-.01,.13,b+.36,.15,.26,barro)
    // Porche rehundido.
    panel(1.5,1.35,.03,2.8,2.3,0x5a4a3a)
    panel(2.3,1.3,.04,.9,2,0xe6e3da,'madera')
  }else{
    g.railing(.7,.9,.14,1.2,.95,blanco)
    g.railing(1.6,.1,.14,.65,1.8,blanco)
    g.railing(2.45,.9,.14,.9,.95,blanco)
  }
  for(const [a,b,n] of [[1.7,1.55,3],[5.2,2.1,4]])for(const y of [4.6,7.1])ventana(g,detalle,a,y,b,y>6?1.35:1.45,blanco,'visillo',.03,n)
  hojaPintada(g,detalle,5.6,2.4,2.4,0xf4f2ec,0xdedbd2,.03,4)
}

// Chalé ocre retranqueado tras un jardín con murete de piedra: hastial de
// chapa blanca con respiraderos triangulares, ala de teja, verja de rombos,
// portoncillo negro y un árbol alto.
function chaleOcreBolO(g,detalle){
  const {W,box,panel,quad,line,railing}=g
  const ocre=0xd49a45, piedra=0xc2ab86, f=-3.4, fondo=-10.5, m=5.4, H=3.2
  const s=g.plano(0,f,W,f)
  if(!detalle){
    volumen(g,.2,m,f,fondo,0,H,ocre)
    dosAguas(g,.2,m,f,fondo,H,1.25,0xe9eae6,{paralela:false,vuelo:.6,hastial:ocre})
    volumen(g,m,W-.1,f-.9,fondo,0,H,ocre)
    dosAguas(g,m,W-.1,f-.9,fondo,H,1.35,0xb08a5c,{vuelo:.5})
    volumen(g,m+.4,W-.4,fondo+.5,fondo-3,0,4.7,0xd3c6ac)
    suelo(g,0,W,-.3,f-.9,.09,0x7f8a52)
    for(const [a0,a1] of [[.2,8.6],[10.1,W-.1]])cespedVivo(g,a0,a1,-.34,f-.9,.09,0x7f8a52)
    suelo(g,8.7,10,-.05,f-.9,.12,0xb7ab98)
    // Murete, pilares y copas de piedra.
    for(const [a0,a1] of [[.1,8.5],[10.1,W]])box((a0+a1)/2,.4,-.17,a1-a0,.8,.3,piedra)
    for(const a of [.3,4.4,8.5,10.2,W-.25]){
      box(a,.85,-.17,.5,1.7,.42,piedra)
      box(a,1.74,-.17,.62,.1,.52,0xddd0b6)
    }
    for(const [a,y] of [[2.8,3.95],[2.35,3.5],[3.25,3.5]])
      quad([a-.16,y-.12,f+.03],[a+.16,y-.12,f+.03],[a,y+.16,f+.03],[a,y+.16,f+.03],0xf4efe0)
    box(8.6,2.55,f-.6,2,.1,.7,0xb5aa98)
    // Árbol alto junto al hastial y setos.
    g.round(6.6,0,1.4,-1.4,.12,0x5e4a38,.1,7)
    g.round(6.6,1,3,-1.4,.6,0x46573a,.95,9)
    g.round(6.6,3,5.2,-1.4,.95,0x4d5f3e,.1,9)
    mata(g,11.6,-1.3,.6,1.5,0x4f6a38)
    mata(g,4.9,-2.4,.6,2.6,0x4a5f34)
  }else{
    for(const [a0,a1] of [[.6,4.1],[4.7,8.2],[10.5,W-.55]]){
      for(const y of [.95,1.55])box((a0+a1)/2,y,-.17,a1-a0,.05,.05,0x2f2d2c)
      const n=Math.round((a1-a0)/.75)
      for(let i=0;i<n;i++){
        const a=a0+(i+.5)*(a1-a0)/n, b=(a1-a0)/n/2
        line(a-b,1.25,a,1.55,-.15,.03,0x2f2d2c); line(a,1.55,a+b,1.25,-.15,.03,0x2f2d2c)
        line(a-b,1.25,a,.95,-.15,.03,0x2f2d2c); line(a,.95,a+b,1.25,-.15,.03,0x2f2d2c)
      }
    }
    railing(9.35,.08,-.17,1.15,1.65,0x1f1f1f)
    // Hiladas de teja del ala este y ondas de la chapa blanca.
    const dm=(f-.9+fondo)/2
    for(let a=m-.4;a<W+.35;a+=.24)quad([a-.04,H+.02,f-.4],[a+.04,H+.02,f-.4],[a+.04,H+1.37,dm],[a-.04,H+1.37,dm],0x8f6d48)
    for(let k=1;k<8;k++)quad([m-.5,H+1.35*k/8+.03,f-.4+(dm-f+.4)*k/8],[W+.4,H+1.35*k/8+.03,f-.4+(dm-f+.4)*k/8],[W+.4,H+1.35*k/8+.06,f-.42+(dm-f+.4)*k/8],[m-.5,H+1.35*k/8+.06,f-.42+(dm-f+.4)*k/8],0x9a7850)
  }
  ventanaReja(s,detalle,2.9,1.65,2,1.25,0xf1efe8,0xe6e3da,.03,4)
  const ala=g.plano(0,f-.9,W,f-.9)
  for(const a of [6.7,11.6])ventanaReja(ala,detalle,a,1.7,1.7,1.15,0xf1efe8,0xd9d6cc,.03,3)
  vano(ala,detalle,8.9,1.05,2.1,0x8a8478,'madera',0xc9c2b4,.03)
}

// Portón de tablas con tejadillo y, a la izquierda, el costado de ladrillo
// de la casa vecina.
function portonTejadilloBolO(g,detalle){
  const {W,box,panel,quad}=g
  if(!detalle){
    box(W/2,1.3,-.12,W,2.6,.2,0xa9654a)
    box(W/2,2.62,-.05,W+.05,.1,.6,0x8e4a38)
    quad([0,2.66,.28],[W,2.66,.28],[W,2.95,-.2],[0,2.95,-.2],0xb5634a)
    volumen(g,0,W,-7,-7.2,0,4,0xb27a60)
    suelo(g,0,W,-.2,-7,.1,0x9d948a)
    panel(W/2,1.2,.02,W-.3,2.3,0x5b352c,'cochera')
  }else for(let i=0;i<=8;i++)box(.2+i*(W-.4)/8,1.2,.03,.04,2.25,.03,0x4a2a22)
}

// Casa vieja junto a la esquina de Linares: revoque crema desconchado,
// antepecho liso, ventanita de madera, portón de tablas claras con montante
// y puerta parda. Los últimos 3 m bajan a la altura de la esquina.
function cremaViejaBolO(g,detalle){
  const {W,H,box,panel}=g
  const crema=0xdccaa2, gris=0xb9ae98, m=W-.15
  if(!detalle){
    volumen(g,0,m,0,-8,0,H,crema)
    box(m/2,H+.03,-4,m+.1,.12,8.1,0xc0b190)
    box(W/2,H-1.35,.07,W,.16,.14,0xcdbb94)
    box(W/2,4.05,.05,W,.14,.1,0xe6d9b8)
    panel(W/2,.3,.012,W,.6,0xa39781)
    for(const [a,y,b,h] of [[2.8,6.1,.7,.8],[3.6,4.9,.9,.6],[.5,3.4,.5,.4],[2.1,7.5,.8,.35]])mancha(g,a,y,b*1.3,h*1.3,gris)
    panel(1.25,2.95,.045,2.2,.55,0x3a2c22,'cristal')
  }else{
    for(let i=1;i<5;i++)box(.15+i*.44,2.95,.08,.05,.55,.04,0xa96a35)
    for(let i=0;i<=7;i++)box(.2+i*.3,1.35,.09,.03,2.5,.03,0x9a5c2c)
    panel(3.55,3,.05,.75,.45,0x3a3a34)
  }
  vano(g,detalle,1.25,2.2,2.5,0xa96a35,'porton',0xe0a060,.03)
  vano(g,detalle,3.5,.95,2.5,0x3b2a22,'madera',0x6a4a3a,.03)
  ventana(g,detalle,.75,6.15,1.5,1.3,0x8a5a3c,'visillo',.03,3)
}

// Tapia de un lote con su puerta y el patio detrás.
//   tapia [color, material] · hoja [a, ancho, alto, color, 'listones'|
//   'cochera'|'metal'] · fondo de patio en metros
function tapiaBolO(g,detalle){
  const {W,H,p,box,panel,mosaico}=g
  const [c,material]=p.tapia||[0xb9ae9c], hoja=p.hoja, k=W/(p.width||W)
  if(!detalle){
    const patio=p.patio||8, cortes=hoja?[[0,(hoja[0]-hoja[1]/2)*k],[(hoja[0]+hoja[1]/2)*k,W]]:[[0,W]]
    for(const [a0,a1] of cortes)if(a1-a0>.05){
      volumen(g,a0,a1,0,-.22,0,H,c)
      if(material)mosaico((a0+a1)/2,H/2,.012,a1-a0,H,p.tono??0xffffff,material,.92,.46)
      box((a0+a1)/2,H+.04,-.11,a1-a0+.04,.08,.32,p.coronacion??0xa9a093)
    }
    suelo(g,0,W,-.2,-patio,.09,0xa0967f)
    volumen(g,0,W,-patio,-patio-.2,0,p.trasera||3.2,0xb7a892)
    if(p.galpon){
      const [alto,col]=p.galpon
      volumen(g,.1,W-.1,-3.2,-patio,0,alto,col)
      g.quad([0,alto+.05,-2.8],[W,alto+.05,-2.8],[W,alto+.7,-patio],[0,alto+.7,-patio],0xb7bbb7)
    }
    if(hoja){
      const [a,b,h,col,tipo]=hoja
      for(const s of [-1,1])box((a+s*b/2)*k,(H+.05)/2,-.08,.24,H+.05,.34,p.pilar??c)
      if(tipo!=='listones')panel(a*k,h/2+.08,-.04,b*k,h,col,tipo)
      else{
        panel(a*k,h/2+.08,-.1,b*k,h,0x6a4a2c)
        const n=Math.round(b/.2)
        for(let i=0;i<n;i++)box((a-b/2+(i+.5)*b/n)*k,h/2+.1,-.05,.13*k,h,.05,i%3?col:0xb98c3e)
      }
    }
  }else if(hoja){
    const [a,b,h,,tipo]=hoja
    if(tipo==='listones')for(const f of [.2,.78])box(a*k,h*f+.08,-.01,b*k,.09,.04,0x7a5630)
    box(a*k,h/2+.08,-.01,.05,h,.05,0x4a3624)
  }
}

export const fachadasBolivarLinares={
  tapiaBolO,
  galeriaPetotBolO, torreBeigeBolO, torreRosadaBolO, rosaPasajeBolO, chaleBolivarBolO,
  casaAzulBolO, balconesGrisBolO, pilastrasVerdesBolO, galeriaAmarillaBolO, torreObraBolO,
  balconCremaBolO, tarjasCremaBolO, chaleOcreBolO, portonTejadilloBolO, cremaViejaBolO,
}
