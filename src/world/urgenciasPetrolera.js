import { ventana } from './carpinteria'
import { losasOchava } from './losasOchava'
import { saliente } from './rodriguezPiezas'
import { lados } from './octubreNortePiezas'

const verde=0x225b3d, filo=0x26716b, agua=0xd7e8da, blanco=0xe7f0e8
const sombra=0x364e46, zocalo=0x676462, caño=0xe1a95c

// Las iniciales están encajadas. La cruz ocupa el hueco bajo la C.
function emblema(f,x,y,d,h){
  for(const [c,u,v] of [['C',-.184,.201],['P',.043,.046],['S',.238,-.103]])
    f.label(c,x+u*h,y+v*h,d,.404*h,.568*h,verde)
  for(const [b,a] of [[.258,.067],[.067,.258]])f.panel(x-h*.234,y-.181*h,d,b*h,a*h,verde)
  f.frame(x,y,d,h*.999,h*1.021,verde,.024,.018)
}

// Cada reja repite tres rectángulos. El vidrio opaco llega hasta el
// travesaño superior. Encima queda una banderola de vidrio transparente.
function consultorio(g,detalle,x,b,logo){
  const {panel,box}=g
  const y=2.193,h=2.211,n=Math.max(3,Math.round(b/.724))
  if(!detalle){
    panel(x,y,.06,b+.194,h+.217,0x49413e)
    panel(x,y,.078,b,h,0xced9d6,'oficina')
    panel(x,y-.21,.098,b,h-.42,0xd7e3de)
    box(x,y-h/2-.041,.136,b+.156,.102,.279,filo)
    for(let i=0;i<=n;i++)panel(x+b*(i/n-.5),y,.121,.044,h,verde)
    for(const a of [-.5,.309,.5])panel(x,y+h*a,.131,b,.047,verde)
    return
  }
  const r=Math.min(.166,b*.075)
  for(let i=-1;i<=1;i++){
    const u=y-.154+.492*i
    for(const s of lados){
      panel(x,u+s*.142,.197,b,.023,verde)
      panel(x+s*(b/2-r),u,.199,.021,.297,verde)
    }
  }
  for(let i=0;i<=n;i++){
    const a=x+b*(i/n-.5)
    box(a,y-.151,.164,.025,h-.286,.041,verde)
    for(const s of lados)panel(a+r*s*.651,y-.151,.187,.017,h-.275,verde)
  }
  if(logo)emblema(g,x,y-.057,.231,.519)
}

// Una hoja abierta, metida en el umbral, y otra de chapa embutida
// cerrada. Se conserva la línea de colisión en la boca del portal.
function emergencias(g,detalle,x,b){
  const {box,panel,label}=g
  if(!detalle){
    panel(x,1.784,.084,b+.093,3.326,0x312e29)
    panel(x,3.116,.108,b,.577,0x698079,'cristal')
    panel(x,2.797,.136,b,.094,verde)
    for(const s of lados)box(x+b*.5*s,1.79,.121,.081,3.342,.154,verde)
    box(x-b*.25,1.437,.093,b*.504,2.573,.157,0x427947)
    panel(x+b*.235,1.634,.102,b*.432,1.785,0x604233,'madera')
    panel(x+b*.235,2.563,.109,b*.438,.327,0xb2a288)
    box(x+b*.442,1.427,.208,.168,2.593,.28,verde)
    box(x+b*.217,.195,.247,b*.413,.115,.628,0xb4aba0)
    // El aviso ancho va sobre la ventana de la izquierda.
    box(x-2.542,3.62,.182,1.571,.477,.263,0xe2e6d8)
    box(x-b*.5-.313,.997,.186,.477,1.282,.285,0xb8b6aa)
    panel(x-b*.5-.313,1.011,.335,.381,1.003,0x505453,'metal')
    return
  }
  for(let j=0;j<3;j++)g.frame(x-b*.25,.718+j*.653,.188,b*.362,.391,0x285f3e,.029,.028)
  box(x-.115,1.319,.23,.027,.184,.058,0xb6954b)
  panel(x,3.109,.134,.04,.571,verde)
  emblema(g,x-3.089,3.622,.344,.298)
  label('EMERGENCIAS',x-2.354,3.62,.345,1.024,.156,verde)
  saliente(g,x+.077,3.447,.476,.401,blanco,f=>{
    emblema(f,f.W/2,3.442,.03,.329)
  })
}

// Portalón verde bajo dos paños de pavés. El plegado del metal se
// conserva a distancia mediante paños, las nervaduras se añaden de cerca.
function garaje(g,detalle,x,b){
  const {box,panel}=g
  if(!detalle){
    panel(x,1.967,.057,b+.088,3.68,0x1d392f)
    for(let j=0;j<5;j++)panel(x+b*((j+.5)/5-.5),1.644,.074,b*.198,3.044,0x32734a)
    for(const h of [.231,1.489,3.124,3.744])box(x,h,.132,b,.074,.134,verde)
    return
  }
  const n=Math.ceil(b/.123)
  for(let j=0;j<n;j++){
    const a=x+b*((j+.5)/n-.5)
    box(a,1.666,.094,.038,3.022,.052,j%2?0x357c50:0x428457)
    panel(a,3.446,.121,.037,.526,0x427f57)
  }
  for(let i=1;i<=5;i++){
    const a=x-b/2+i*b/5
    box(a,1.639,.114,.036,2.966,.082,verde)
    for(const h of [1.493,3.122])g.line(a-b*.156,h,a-b*.078,h+.189,.211,.023,0x74a378)
  }
}

function balcon(f,detalle,y){
  const {W,panel,box}=f
  const n=Math.max(1,Math.round(W/1.414))
  if(!detalle){
    for(const a of [.292,.929])box(W/2,y+a,.016,W,.044,.062,verde)
    for(let j=0;j<=n;j++)box(j*W/n,y+.484,.006,.042,.952,.049,verde)
    return
  }
  for(let j=0;j<n;j++){
    const b=W/n,x=b*(.5+j)
    // El pasamanos alterna dos escalones de distinto tamaño.
    for(const s of lados){
      const u=x+s*b*.139
      panel(u,y+.591+s*.102,.027,b*.526,.024,verde)
      panel(u+s*b*.264,y+.712+s*.102,.026,.022,.242,verde)
    }
    panel(x,y+.596,.028,.022,.223,verde)
    panel(x,y+.159,.02,.017,.263,verde)
    for(let k=0;k<6;k++){
      const a=x+b*((k+.5)/6-.5)
      for(const s of lados)f.line(a-s*b/12,y+.054,a+s*b/12,y+.271,.018,.014,verde)
    }
  }
}

function cartelSalud(g,x){
  const {panel,box,label}=g
  box(x,4.698,1.021,6.598,1.085,.13,blanco)
  g.frame(x,4.698,1.101,6.462,.991,filo,.028,.021)
  label('Caja Petrolera de Salud',x-.012,4.801,1.116,4.51,.29,verde)
  label('ORURO',x,4.469,1.118,.85,.135,filo)
  emblema(g,x-2.818,4.706,1.132,.573)
  const u=x+2.756
  for(const s of lados){
    g.line(u+.097*s,4.396,u+.342*s,4.958,1.121,.096,0xb34633)
    g.line(u+.096*s,4.672,u+.261*s,5.003,1.13,.052,0xd9b851)
  }
  g.ring(u,4.695,1.138,.201,.247,.077,0x326473)
  g.ring(u,4.69,1.142,0,0,.146,0xba9c62)
  panel(u,4.994,1.147,.249,.042,sombra)
}

// El anuncio vertical cuelga junto al último balcón, perpendicular a
// Montesinos. Las cuatro cajas se ven tanto al subir como al bajar.
function siglas(g){
  for(const [i,c] of ['C','P','S'].entries()){
    const y=7.154-i*1.069
    saliente(g,.153,y,1.034,.989,0xaca999,f=>{
      f.panel(f.W/2,y,.009,.968,.931,blanco)
      f.frame(f.W/2,y,.016,.907,.869,verde,.031,.024)
      f.label(c,f.W/2,y,.037,.572,.594,verde)
    })
  }
  saliente(g,.153,4.167,1.722,.613,sombra,f=>{
    f.panel(.861,4.167,.013,1.649,.545,0xcacbbe)
    f.label('Caja Petrolera',.862,4.269,.024,1.494,.161,verde)
    f.label('de Salud',.862,4.053,.026,1.041,.154,verde)
  })
}

// Entre la última ventana de la Diagonal y la primera de Montesinos
// quedan dos balcones abiertos sobre la ochava. Las otras crujías
// sobresalen casi la misma distancia, cerradas con carpintería verde.
function urgenciasPetrolera(g,detalle){
  const {p,W,H,box,panel}=g
  const ch=p.ochava,diagonal=!ch&&p.calle==='DIAGONAL'
  const {paño,losa}=losasOchava(g,ch||!diagonal,ch||diagonal,.553)
  const base=4.116,ancho=diagonal?W*.266:0,fin=W-ancho
  if(!detalle){
    g.mosaico(W/2,2.019,.019,W,3.996,0x938d93,'piedra',1.345,1.324)
    panel(W/2,.61,.033,W,1.082,zocalo)
    losa(1.103,.068,.056,sombra,0)
    losa(base,.936,.197,filo,0)
    losa(base-.197,.915,.078,0xc3c2b5,0)
    losa(7.49,.95,.158,filo,0)
    losa(H,1.208,.123,verde)
    losa(H-.126,1.172,.093,blanco,0)
    losa(3.986,.957,.047,caño,0)
    if(ch||diagonal)for(const y of [6.922,10.462]){
      box(ch?W*.5:W*.91,y,.355,.113,.271,.123,0x423c33)
      box(ch?W*.5:W*.91,y-.025,.358,.123,.126,.144,0xe9d499)
    }
  }else{
    const n=Math.round(W/.544)
    for(let j=0;j<3;j++)for(let k=0;k<n+(j%2);k++){
      const a=W*Math.max(0,(k-.5*(j%2))/n),b=W*Math.min(1,(k+1-.5*(j%2))/n)
      panel((a+b)/2,.296+.311*j,.042,b-a-.039,.273,k%3?0xb29883:0x98836f,'piedra')
    }
    if(!diagonal&&!ch)siglas(g.plano(0,.774,W,.774))
    if(diagonal)cartelSalud(g,fin+ancho*.319)
  }
  if(ch)consultorio(g,detalle,W*.501,W*.618)
  else if(diagonal){
    consultorio(g,detalle,W*.034,W*.049)
    garaje(g,detalle,W*.151,W*.157)
    for(let i=0;i<5;i++)consultorio(g,detalle,W*(.282+i*.083),W*.063,i%4===0)
    emergencias(g,detalle,W*.689,W*.073)
    for(let i=0;i<3;i++)consultorio(g,detalle,W*(.78+i*.086),.066*W,i===0)
  }else{
    for(let i=0;i<4;i++)consultorio(g,detalle,(i+.5)*W/4,W*.195,i===1)
  }
  for(let j=0;j<2;j++){
    const y=5.888+j*3.318
    if(ch||diagonal){
      const l=paño(.912)
      balcon(ch?l:l.plano(fin,0,l.W,0),detalle,base+3.374*j)
      const a=ch?0:fin,b=ch?W:ancho
      const ejes=ch?[[.5,.536]]:[[.19,.261],[.485,.124],[.791,.267]]
      for(const [f,u] of ejes){
        const alto=ch&&j===0
        ventana(g,detalle,a+b*f,y-(alto?.335:0),u*b,alto?2.242:1.614,verde,'visillo',.067,u<.2?2:4)
        if(alto&&!detalle)panel(W*.5,4.582,.138,b*.293,.816,verde)
      }
    }
  }
  if(ch)return
  const inicio=diagonal?W*.233:0, b=fin-inicio
  if(!detalle){
    box(inicio+b/2,7.411,.389,b,6.658,.778,agua)
    for(const y of [5.076,7.447,8.363])box(inicio+b/2,y,.815,b,.092,.137,filo)
    for(const a of [inicio,fin])box(a,7.424,.826,.092,6.732,.108,verde)
    if(diagonal)box(W*.233/2,7.357,.158,W*.233,6.514,.316,agua)
  }
  for(let j=0;j<2;j++){
    const y=5.932+j*3.293
    const n=diagonal?5:4
    for(let k=0;k<n;k++){
      const x=inicio+b*(k+.5)/n
      ventana(g,detalle,x,y,b/n-.303,1.541,verde,k%3?'cortina':'visillo',.798,5)
    }
    if(!diagonal)continue
    for(let k=0;k<3;k++){
      const x=inicio*(k+.5)/3,u=inicio/3-.35
      if(k===2||j===1)ventana(g,detalle,x,y,u,1.504,verde,'visillo',.352,3)
      else if(!detalle){
        panel(x,y,.343,u,1.535,0x9cadac)
        g.frame(x,y,.36,u,1.56,filo,.054,.058)
      }else{
        for(let i=0;i<8;i++)for(let r=0;r<6;r++){
          panel(x+((i+.5)/8-.5)*u,y+(r-2.5)*.243,.371,u/8-.019,.222,0xc9d5d1,'oficina')
        }
      }
    }
  }
  if(detalle){
    const x=diagonal?.421*W:W*.055
    box(x,7.403,.901,.083,6.638,.094,diagonal?verde:blanco)
    if(!diagonal)box(W*.414,7.173,.913,W*.713,.108,.13,blanco)
  }
}
export const clinicaDiagonal={urgenciasPetrolera}
