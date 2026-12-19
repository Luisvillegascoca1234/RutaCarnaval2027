import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

export const cal=0xf6f1e6, hierro=0x373235, nogal=0x664138, vino=0x8e4136
export const lados=[-1,1]

// Las rejas de los predios residenciales se apoyan en jambas y sillares
// por encima del bordillo, con el dintel entre 2.4 y 3 m de alto.
export function zocalo(g,h,tono,material='piedra',d=.014){
  const {W,panel}=g
  const n=Math.ceil(W/(material==='piedra'?2.89:1.94))
  for(let i=0;i<n;i++)panel((i+.5)*W/n,.102+h/2,d,W/n,h,tono,material)
}

export function vano(g,detalle,x,b,h,marco,material='madera',tinta=0xffffff,d=.044) {
  const {panel,frame,box}=g
  const y=h/2+.148
  if(!detalle){
    panel(x,y,d,b+.154,h+.113,0x372e2a)
    panel(x,y,d+.012,b,h,tinta,material)
    box(x,.142,d+.074,b+.216,.098,.256,0x91867b)
    return
  }
  frame(x,y,d+.129,b,h,marco,.072,.142)
  if(material==='madera'||material==='cochera'||material==='porton'){
    const n=Math.max(1,Math.round(b/1.09))
    for(let i=1;i<n;i++)box(x-b/2+i*b/n,y,d+.038,.051,h,.057,marco)
    for(const j of lados)box(x+.093*j,1.192,d+.056,.041,.173,.087,0xc39f69)
  }
}

// Piedra a junta blanca y recercado en vanos de ejes irregulares.
// Una abertura de PB puede corresponder a dos paños en la planta alta.
export function viviendaPotosi(g,detalle){
  const {W,H,box,band,p}=g
  const marco=p.marco||nogal
  const vuelo=p.vuelo||0
  if(!detalle){
    zocalo(g,p.altoBase||.987,p.zocalo||0xa79583,p.pieza)
    if(p.remateCrudo)for(let i=0;i<3;i++)g.panel(W*(i+.5)/3,H-.671,.027,W/3,1.159,0xdbc2b6,'ladrillo')
    if(vuelo)box(W/2,(H+p.base)/2,vuelo/2,W,H-p.base,vuelo,p.color)
    if(p.faja)band(p.faja,.124,vuelo+.132,p.moldura||cal)
    band(H-.062,.148,vuelo+(p.alero||.236),p.moldura||p.color)
  }
  if(p.puesto)caseta(g,detalle,W*.211,.849,1.736,0xe1e2dc)
  if(detalle){
    if(p.oculo){
      g.ring(W/2,4.947,.043,0,0,.34,0x3d4441)
      g.ring(W/2,4.947,.061,.341,.341,.061,marco)
      box(W/2,4.947,.087,.682,.046,.051,marco)
    }
    if(p.boton){
      const x=.822*W
      box(x,3.058,.441,.071,.054,.883,hierro)
      for(const s of lados){
        const lado=g.plano(x,.257,x,1.319)
        lado.ring(.531,2.723,.028*s,0,0,.379,cal)
        lado.ring(.531,2.723,.032*s,0,0,.321,0xb62c24)
        g.label('Coca',x+.043*s,2.713,.788,.516,.141,cal,-s*Math.PI/2)
      }
    }
    if(p.padron){
      const x=W*.911
      g.panel(x,2.453,.079,.476,.231,0x224574)
      g.label(p.padron,x,2.453,.085,.406,.139,cal)
      for(const s of lados)box(.554*W+2.094*s,1.746,.073,.24,3.322,.19,marco)
    }
    if(p.restos){
      g.panel(W*.728,3.722,.017,1.329,.931,0xc0b7a5,'estuco')
      for(let y=3.54;y<4;y+=.13)g.panel(W*.723,y,.022,.763+.436*g.r(),.032,0x8c8576)
      garabato(g,.178,W*.2,1.223,0x7e6d61)
    }
  }
  for(const [x,b,clase,h,tinta] of p.vanos){
    if(clase==='reja'||clase==='cristal'){
      const y=p.antepecho||1.945,alto=h||1.407
      ventana(g,detalle,x*W,y,b,alto,marco,p.cristal||'visillo',.038,b>1.66?3:2)
      if(detalle&&clase==='reja')rejas(g,x*W,y,.166,b,alto,p.reja||hierro)
    }else{
      vano(g,detalle,x*W,b,h||2.571,marco,clase,tinta)
    }
  }
  for(const [x,b,h,y] of p.altos||[]){
    ventana(g,detalle,W*x,y||H-1.925,b,h||1.425,marco,p.cristal||'cortina',.036+vuelo,Math.ceil(b/.65))
  }
}

export function garabato(g,a,b,y,tono,d=.028) {
  const {r,line}=g
  // Trazos de pintura que comparten pendiente, ancho y altura media.
  const sesgo=r()*.56-.19, tamaño=.186+.216*r(), peso=.017+.014*r()
  let x=a
  while(x<b-.193){
    const w=Math.min(b-x,tamaño*(.47+.768*r())),h=tamaño*(.846+.477*r()),base=y+.14*(r()-.5)
    const punto=(i,j)=>[x+w*(i+j*sesgo),base+h*j]
    let anterior=punto(0,r()*.581)
    const n=4+Math.floor(r()*5),curvo=r()<.491
    for(let j=1;j<=n;j++){
      const t=j/n,theta=t*6.71-2.462
      const a=curvo?.421+.398*Math.cos(theta):r()*.596+t*.516
      const alto=curvo?.516+.511*Math.sin(theta):j%2?r()*.366:.73+r()*.496
      const siguiente=punto(a,alto)
      line(...anterior,...siguiente,d,peso,tono)
      anterior=siguiente
    }
    if(r()<.448)line(...anterior,...punto(1.17,.314),d,peso,tono)
    x+=w*(.829+r()*.395)
  }
}

// El techo de la caseta de lata se inclina hacia la vereda. Dos tacos
// levantan la caja de chapa para que el agua pase por debajo.
export function caseta(g,detalle,x,fondo,b,c){
  const {box,quad,panel}=g
  const a=x-b/2,t=x+b/2
  if(!detalle){
    box(x,1.012,fondo/2,b,1.486,fondo,c)
    quad([a,2.172,0],[t,2.172,0],[t,1.753,fondo],[a,1.753,fondo],c)
    for(const s of [a,t])quad([s,1.72,0],[s,2.17,0],[s,1.753,fondo],[s,1.72,0],c)
    return
  }
  for(const s of lados){
    box(x+s*(b/2-.149),.167,.517*fondo,.119,.279,.753*fondo,nogal)
    box(x+s*b*.458,.859,fondo+.035,.037,.259,.041,hierro)
    for(let f=.125;f<1;f+=.142)box(x+s*(b/2+.006),1.206,fondo*f,.034,1.872-f*.429,.046,0x9c8166)
  }
  for(const y of [.294,.84,1.75])box(x,y,fondo+.018,b+.014,.053,.059,0x85674d)
  panel(x,1.249,fondo+.021,b*.951,.766,c,'metal')
}

// Jardines dentro de la línea de edificación. Las ramas se abren en
// pisos y ocultan sólo una parte de las ventanas del fondo.
export function cipres(g,x,d,h,r){
  const {round,quad}=g
  round(x,.127,h*.861,d,.132,0x614134,.063,7)
  for(let j=0;j<6;j++){
    const y=h*(.231+.117*j)
    const radio=r*(1-j*.116)
    round(x,y,y+h*.203,d,radio*.81,j%2?0x46583a:0x4e6141,radio*.098,8)
    for(let k=0;k<7;k++){
      const a=(k+j*.747)*Math.PI*2/7
      const punto=(q,t,w)=>[x+Math.cos(a+t)*q*radio,y+h*w,d+Math.sin(a+t)*q*radio]
      quad(punto(.284,0,.115),punto(.737,-.388,.044),
        punto(.837+g.r()*.294,0,g.r()*.051),punto(.851,.37,.034),
        [0x435637,0x596940,0x637044][(k+j)%3])
    }
  }
}
