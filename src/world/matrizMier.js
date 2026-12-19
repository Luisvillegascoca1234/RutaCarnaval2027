// En el alzado de la Matriz que mira a la plaza Castro y Padilla la
// nave principal remata en bóveda. A cada lado hay un ingreso más bajo.
// El campanario y el volumen sobre La Plata están en matriz.js.
const {PI,sin,cos}=Math
const cal=0xeee9df,piedra=0xa79478, gris=0xbdb3aa, rojo=0x9f4234, madera=0x814d2e
const lados=[-1,1]

function vitral(g,detalle,x,y,b,h){
  const {panel,quad,line}=g
  const punta=Math.min(.638,b*.62), f=y+h-punta
  const azul=0x42445e, union=0xad9e8d
  if(!detalle){
    panel(x,(y+f)*.5,.098,b,f-y,azul)
    quad([x-b*.5,f,.097],[x+b*.5,f,.097],[x,f+punta,.097],[x,f+punta,.097],azul)
    for(const s of lados){
      line(x+s*b/2,y,x+s*b/2,f,.118,.044,gris)
      line(x+s*b/2,f,x,f+punta,.122,.036,gris)
    }
    return
  }
  const steps=Math.floor((h-punta)/.472)
  const tope=(i,k)=>[x+i*b/2,y+(f-y)*k/steps,.116]
  for(let i=0;i<steps;i++){
    const y0=y+i*(f-y)/steps,y1=y+(i+1)*(f-y)/steps
    for(const k of lados) {
      quad(tope(0,i),tope(.51*k,i+.499),tope(0,i+1),tope(-.503*k,i+.499),[0x584256,0x7b5c60,0x3d545e,0x363c5d][i%4])
      for(const s of lados)line(x+k*b*.51,y0,x+(k-s)*b*.25,y1,.134,.026,union)
      line(x,y0,x+k*b*.5,y1,.127,.023,union)
    }
    panel(x,y0,.14,b,.023,union)
  }
  line(x,f-.027,x,y+h,.135,.041,union)
}
function roseton({ring,line},x,y,r){
  ring(x,y,.114,.001,.001,r,0x40445e,24)
  ring(x,y,.131,r-.001,r-.001,.061,gris,24)
  for(let i=0;i<8;i++){
    const a=i*PI/4
    line(x,y,x+cos(a)*r,y+sin(a)*r,.154,.027,piedra)
    ring(x+r*.61*cos(a+.391),y+r*.61*sin(a+.391),.146,.073,.073,.021,0xbb894e,7)
  }
  ring(x,y,.163,.093,.093,.058,0xbdb094)
}
function puerta(g,detalle,x,b){
  const {box,panel,frame}=g
  if(!detalle){
    panel(x,2.91,.098,b,3.795,0xeadbc3,'madera')
    frame(x,2.91,.213,b,3.83,0x5e3329,.127,.235)
  }else{
    for(const s of lados){
      for(let j=0;j<3;j++){
        const a=x+s*b*.247,h=1.741+1.112*j
        panel(a,h,.131,b*.408,.898,0xc98652,'madera')
        frame(a,h,.186,b*.375,.874,madera,.044,.057)
      }
      box(x+s*.091,2.664,.223,.036,.432,.053,0xc69b55)
    }
  }
}

export function vitralesMier(g,detalle){
  const {W,H,box,quad,band}=g
  const x=W*.509,a=W*.267,altura=14.637,cima=6.86
  if(!detalle){
    // Escalinata de loseta y atrio, retranqueado respecto de la acera.
    box(W/2,.571,.871,W,1.08,1.834,piedra)
    for(let j=0;j<6;j++){
      box(W/2,.211+.153*j,3.732-.349*j,W+.112,.161,.368,0xb76652)
      box(W/2,.292+.153*j,3.914-.349*j,W+.13,.044,.03,0xe19f74)
    }
    box(W/2,1.06,.938,W,.166,2.019,0xab8677)
    box(W/2,H*.5,-5.409,W,H,10.82,cal)
    box(W/2,H-.021,-5.44,W+.241,.218,11.17,0xd6d4c4)
    box(x,altura*.5,-19.09,a*2,altura,38.18,cal)
    band(1.858,1.422,.086,0x8c7e6e)
    band(4.969,.127,.933,rojo)
    band(5.064,.056,.954,0x855744)
    const pt=(j,z,d=0)=>[x+(a+d)*cos(j*PI/32),altura+(cima+d)*sin(j*PI/32),z]
    const gris=0xacaa9f
    for(let i=0;i<32;i++){
      for(const t of [-38.233,.031])quad([x,altura,t],pt(i,t),pt(i+1,t),[x,altura,t],cal)
      quad(pt(i,0),pt(i+1,0),pt(i+1,-38.29),pt(i,-38.29),i%2?0xa7acac:0xb1b3ae)
      quad(pt(i,.17),pt(i+1,.17),pt(i+1,.17,.212),pt(i,.17,.212),piedra)
      quad(pt(i,.17,.212),pt(i+1,.17,.212),pt(i+1,-.171,.212),pt(i,-.171,.212),gris)
      for(let j=1;j<7;j++){
        const z=-j*5.849
        quad(pt(i,z,.059),pt(i+1,z,.059),pt(i+1,z-.089,.059),pt(i,z-.089,.059),0x818780)
      }
    }
  }
  for(const s of lados){
    const t=x+s*W*.379
    puerta(g,detalle,t,2.103)
    puerta(g,detalle,x+s*1.243,2.287)
    vitral(g,detalle,t,5.122,1.591,4.058)
    if(!detalle){
      box(t,4.929,.384,2.401,.143,.824,0xa55744)
      box(x+s*a,8.332,.068,.159,12.663,.188,gris)
      box(x+s*3.304,10.628,.123,.346,11.257,.282,0xb19676)
      box(x+s*3.304,16.304,.162,.435,.191,.373,rojo)
      for(let j=-1;j<=1;j++)box(t+j*.941,10.118,.134,.135,4.272,.207,cal)
    }
    if(detalle)for(let j=0;j<2;j++)roseton(g,x+s*(.94+j*1.431),6.149,.532)
  }
  for(let j=0;j<6;j++){
    const a=x+(j-2.5)*.899
    vitral(g,detalle,a,7.29,.68,4.07)
    vitral(g,detalle,a,11.737,.68,3.813)
    vitral(g,detalle,a,15.962,.698,3.642-Math.abs(j-2.5)*.521)
    if(!detalle)box(a-.441,17.073,.137,.059,2.318,.104,0xb3957b)
  }
}
export function lateralMatriz({W,box,arch,ring,panel},detalle){
  if(detalle)return
  const x=W*.447
  box(W*.47,5.931,-3.439,W*1.13,11.862,2.139,0xe8e0cb)
  box(W*.47,.774,-1.23,W*1.125,1.102,2.344,0xb4876a)
  panel(x,2.812,-2.322,1.219,2.881,0xd1a983,'porton')
  arch(x,4.223,-2.146,.637,.514,.134,piedra,0x4a3632)
  for(let j=0;j<2;j++) {
    const y=6.336+j*3.618
    panel(x,y,-2.319,.921,.956,0x784437,'oficina')
    arch(x,y+.464,-2.217,.483,.473,.103,rojo,0x4e4941)
    ring(x+1.051,y,-2.318,.01,.01,.32,rojo)
    ring(x+1.051,y,-2.295,.01,.01,.218,0x50474a)
  }
}
