import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'

// Esquina de Oblitas. La cubierta hexagonal sigue el contorno de la vía
// 444569240 de OSM. Se dibuja desde el frente de la oficina, pero con la
// inclinación propia del patio. La boca de entrada queda abierta al norte.
const vertices=[[-134.32,70.25],[-124.30,69.29],[-125.69,54.81],[-128.77,46.76],[-133.77,47.29],[-135.67,56.16]]
const largo=Math.hypot(10.02,.96), c=10.02/largo,s=.96/largo
const mundo=(a,d)=>[-134.32+c*a+s*d,70.25-s*a+c*d]
const perimetro=vertices.map(([x,z])=>[c*(x+134.32)-s*(z-70.25),s*(x+134.32)+c*(z-70.25)])
const blanco=0xf4f2e9,frio=0xd7d6ce, rojo=0xa82c2b,azul=0x21548b, negro=0x302f2d, amarillo=0xe5b13d
const islas=[1.72,8.21]
const columnas=[-17.64,-9.72,-1.793]
const lados=[-1,1]
export function obstaculosSurtidor(disco){
  for(const a of islas) for(let d=-18.036;d<-.881;d+=.428)disco(...mundo(a,d),.784)
  for(let d=-13.98;d<-6.23;d+=.321)disco(...mundo(-2.12,d),.438)
}

function franjas(g,y,prof){
  g.box(g.W/2,y,prof/2,g.W,.887,prof,blanco)
  for(const i of [-3,-2,2,3])
    g.box(g.W/2,y+i*.098,prof+.016,g.W,.049,.042,i<0?azul:rojo)
}

function bomba(g,a,d,detalle){
  const {box,panel,frame,label,line}=g
  if(!detalle){
    box(a,.769,d,1.036,1.074,.524,rojo)
    box(a,1.689,d,1.113,.981,.632,frio)
    box(a,2.216,d,1.164,.098,.702,rojo)
    panel(a,1.776,d+.327,.897,.506,negro)
    box(a,1.059,d+.114,1.077,.482,.369,negro)
    return
  }
  frame(a,1.768,d+.362,.89,.498,0x8f8576,.035,.039)
  for(const k of lados){
    const x=a+k*.273
    panel(x,1.834,d+.35,.282,.176,0xabc3a2)
    label('0.00',x,1.839,d+.359,.219,.074,negro)
    for(let j=0;j<4;j++) panel(x+(j-1.5)*.077,1.625,d+.359,.054,.049,j===3?rojo:frio)
    const p=i=>[a+k*(.633+.269*Math.sin(i*Math.PI/12)),1.123+.534*i/12-.944*Math.sin(i*Math.PI/12)]
    for(let i=0;i<12;i++)line(...p(i),...p(i+1),d+.103,.038,negro)
    box(a+k*.62,1.194,d+.086,.093,.356,.126,k>0?0x2e7251:rojo)
  }
  label('GASOLINA',a,.533,d+.278,.906,.131,blanco)
}

function isleta(g,x,d,L,w,detalle) {
  if(!detalle) {
    g.box(x,.13,d,w,.258,L,0x999991)
    return
  }
  const n=Math.round(L/.394)
  for(const k of lados){
    const costado=g.plano(x+k*w/2,d+k*L/2,x+k*w/2,d-k*L/2)
    for(let i=0;i<n;i++) {
      const a=i*L/n,b=(i+1)*L/n
      costado.quad([a,.001,.009],[b,.001,.009],[Math.min(b+.107,L),.26,.009],[a+.107,.26,.009],i%2?amarillo:negro)
    }
    for(let j=0;j<5;j++)g.box(x+w*(j-2)/5,.13,d+k*L/2,w/5,.256,.033,j%2?negro:amarillo)
  }
}

function cubierta(g,detalle){
  const {x,z,u,v}=g.w
  const local=([X,Z])=>[g.W/2-(X-x)*u-(Z-z)*v,(X-x)*v-(Z-z)*u]
  const f=g.plano(...local(vertices[0]),...local(vertices[1]))
  const {box,quad}=f
  if(!detalle){
    const techo=(i,y)=>[perimetro[i][0],y,perimetro[i][1]]
    for(const y of [5.079,5.939]){
      quad(techo(0,y),techo(1,y),techo(2,y),techo(5,y),y>5.5?blanco:frio)
      quad(techo(5,y),techo(2,y),techo(3,y),techo(4,y),y>5.5?blanco:frio)
    }
    for(const [i,p] of perimetro.entries()){
      const lateral=f.plano(...p,...perimetro[(i+1)%6])
      franjas(lateral,5.51,.079)
      lateral.band(6.066,.049,.062,frio)
      for(let j=0;j<lateral.W;j+=1.584)lateral.box(j,5.984,0,.038,.193,.049,frio)
    }
  }else{
    for(let i=1;i<42;i++)box(i*.237,5.071,-7.136,.019,.018,14.092,0xb8b4a9)
    for(const a of [3.063,6.868])for(const d of [-17.31,-12.715,-7.734,-2.37]){
      box(a,4.989,d,.512,.128,1.158,0x969184)
      for(const k of lados)box(a+k*.104,4.903,d,.102,.061,1.041,0xfff8d8)
    }
  }
  if(detalle){
    // Cordón bicolor de la oficina a la entrada de la pista.
    const filo=g.plano(0,1.514,g.W,1.514)
    for(let i=0;i<54;i++)filo.box((i+.5)*g.W/54,.063,0,g.W/54,.121,.065,i%2?negro:amarillo)
  }
  isleta(f,-2.12,-10.174,8.124,.78,detalle)
  for(const [i,a] of islas.entries()){
    isleta(f,a,-9.681,17.72,1.408,detalle)
    for(const d of columnas) {
      if(!detalle){
        box(a,2.664,d,.358,4.92,.421,blanco)
        box(a,.884,d,.417,1.256,.489,negro)
        for(let j=0;j<4;j++)box(a,.402+j*.302,d,.433,.146,.501,amarillo)
        box(a,5.025,d,.903,.154,.861,0xa8a59d)
      }
    }
    for(const d of [-6.478,-12.314]){
      const lateral=f.plano(a,d-.71,a,d+.71)
      bomba(lateral,.71,0,detalle)
      const vuelta=f.plano(a,d+.71,a,d-.71)
      if(!detalle){
        vuelta.panel(.71,1.776,.327,.897,.506,negro)
        vuelta.panel(.71,1.852,.34,.611,.177,0xa9bf9a)
      }else{
        vuelta.label('0.00',.71,1.852,.351,.267,.107,negro)
        vuelta.label('GASOLINA',.71,.531,.281,.879,.131,blanco)
        vuelta.label('GASOLINA',.71,3.611,.028,1.193,.213,rojo)
      }
      if(detalle){
        for(const k of lados)box(a+k*.178,4.388,d,.037,1.428,.039,0x797a77)
        lateral.box(.71,3.621,.05,1.389,.658,.079,0xebe2b1)
        lateral.frame(.71,3.621,.109,1.384,.651,rojo,.048,.075)
        lateral.label(i?'GASOLINA':'SALIDA',.71,3.615,.114,1.231,.218,rojo)
      }
    }
    if(detalle) {
      for(const k of lados) {
        for(const d of [-17.77,-15.905,-14.012])box(a+k*.548,.552,d,.052,.614,.052,negro)
        for(let j=0;j<14;j++)box(a+k*.548,.833,-17.709+j*.279,.054,.061,.28,j%2?negro:amarillo)
      }
    }
  }
}
export function administracion(g,detalle) {
  const {p,W,H,box,band,panel,frame}=g
  if(p.cubierta)cubierta(g,detalle)
  const n=Math.max(1,Math.round(W/3.771)),b=W/n
  if(!detalle){
    franjas(g,H-.156,.397)
    band(.356,.474,.077,rojo)
    band(.721,.096,.086,azul)
    for(const k of lados)band(3.557+k*.18,.295,.093,k===1?rojo:azul)
    if(W>7)for(let i=0;i<3;i++){
      const x=W*.666+.628*i
      g.line(x,3.191,x+.554,3.918,.112,.191,blanco)
    }
  }
  for(let i=0;i<n;i++) for(let j=0;j<2;j++){
    const x=b*(i+.5),y=j?5.158:1.973
    if(j===0 && i===1) {
      if(!detalle){
        panel(x,1.538,.071,1.411,2.871,0x576460,'cristal')
        frame(x,1.538,.201,1.422,2.873,frio,.103,.225)
        box(x,1.603,.231,.095,2.923,.089,frio)
      }
    }else{
      const w=b*(j?.82:.607), h=j?1.814:1.413
      ventana(g,detalle,x,y,w,h,frio,'oficina',.066,3)
      if(detalle)rejas(g,x,y,.206,w,h,frio)
    }
  }
}
