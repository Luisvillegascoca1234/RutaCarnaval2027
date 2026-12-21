import { cal, hierro, lados } from './potosiNorteCasas'
import { ventana } from './carpinteria'

const plomo=0x818071, hueso=0xece7d9, madera=0x783d29, reja=0x623a26, claro=0xe4dfd2
const azul=0x273f59, ocre=0xd3ba89, ladrillo=0xc86b3d, teja=0xa35546, rosa=0xd68069

// El escudo y la carpintería en espiga identifican la entrada de los
// niveles inicial y primario del Colegio Americano sobre la calle Caro.
function portada(g,detalle,x,b){
  const {panel,box,quad,line,label}=g
  const h=3.893,punta=5.237
  if(!detalle){
    panel(x,1.816,.089,b,3.328,madera,'madera')
    quad([x-b*.734,3.477,.139],[x+b*.734,3.477,.139],[x,punta,.139],[x,punta,.139],cal)
    for(const s of lados){
      box(x+s*(b/2+.108),1.855,.094,.22,3.461,.224,hueso)
      const a=x+s*b*.79
      quad([a,h,.869],[x,punta,.869],[x,punta,-1.97],[a,h,-1.97],teja)
      line(a,h-.124,x,punta-.128,.863,.26,cal)
      line(a,h+.037,x,punta+.037,.877,.076,madera)
      quad([a,h,.843],[x,punta,.843],[x,punta+.041,.843],[a,h+.041,.843],teja)
    }
    return
  }
  const n=6,w=b/n
  for(let j=0;j<n;j++){
    const a=x-b/2+j*w,s=j%2?-1:1
    const tabla=(f,t)=>[a+f*w,.176+t,.123]
    for(let i=-5;i<23;i++){
      const lo=i*.164
      const y=t=>Math.min(3.247,Math.max(0,lo+(s>0?t:1-t)*.689))
      for(let k=0;k<4;k++){
        const u=k/4,v=(k+1)/4
        if(y(u)===y(v))continue
        quad(tabla(u,y(u)),tabla(v,y(v)),tabla(v,Math.min(3.247,y(v)+.149)),
          tabla(u,Math.min(3.247,y(u)+.149)),[0x844429,0x9a5a40,0x854729,0x8e563b][(i+j+8)%4])
      }
    }
    panel(a,1.79,.136,.026,3.331,0x4c261a)
    for(const y of [1.237,2.346])panel(a+w*.5,y,.142,w,.042,0x522c20)
    for(let k=0;k<9;k++)panel(a+.053,.418+k*.342,.149,.027,.028,0xb5a188)
  }
  const b0=4.466
  panel(x,b0,.172,.511,.462,azul)
  quad([x-.251,b0-.224,.172],[x,b0-.396,.172],[x+.251,b0-.224,.172],[x,b0+.122,.172],azul)
  label('COLEGIO',x,b0+.148,.186,.406,.086,ocre)
  label('AMERICANO',x,b0+.054,.186,.465,.077,ocre)
  label('A',x,b0-.109,.193,.213,.198,ocre)
  label('ORURO',x,b0-.264,.192,.208,.052,ocre)
  label('Niveles',x,3.988,.199,.617,.134,azul)
  label('Inicial Primario',x,3.756,.202,1.397,.178,azul)
}

function cubierta(g,detalle,a,b){
  const {quad,box}=g
  const p=(x,f,y=0)=>[x,3.661+.585*f+y,.738-2.983*f]
  if(!detalle){
    quad(p(a,0),p(b,0),p(b,1),p(a,1),rosa)
    quad(p(a,1),p(b,1),p(b,2,-1.17),p(a,2,-1.17),teja)
    box((a+b)/2,3.557,.187,b-a,.153,1.129,claro)
    return
  }
  const n=Math.ceil((b-a)/.179)
  for(let j=0;j<n;j++){
    const x=a+(b-a)*j/n
    for(const s of lados){
      quad(p(x+.078,0,.041),p(x+.078+s*.054,0),p(x+.078+s*.054,1),p(x+.078,1,.041),
        s<0?teja:0xe2967d)
    }
  }
  for(let j=a+.517;j<b;j+=1.376)g.round(j,3.482,3.516,.423,.056,0x624f42,.066,8)
}

function muroPatio(g,detalle,a,b){
  const {panel,box}=g
  const w=(b-a)/2
  for(let j=0;j<2;j++){
    const x=a+w*(j+.5),n=Math.ceil(w/.143)
    if(!detalle){
      box(x,.893,-.119,w,1.514,.347,claro)
      g.mosaico(x,.959,.062,w-.131,1.219,0xf9c7ad,'ladrillo',1.675,1.023)
      box(x,1.637,.059,w,.109,.208,plomo)
      box(x-w*.5,1.792,.023,.138,3.49,.201,claro)
      for(const y of [1.729,2.318,3.146])panel(x,y,.027,w,.063,reja)
    }else{
      for(let i=0;i<n;i++)box(x+w*((i+.5)/n-.5),2.562,.016,.04,1.784,.052,reja)
      for(let i=0;i<4;i++){
        const y=2.615+(i%2?.119:0)
        panel(x+w*(i/4-.357),y,-.054,.429,.438,i%2?0x8fbbbe:0xe2c774,'afiches')
      }
    }
  }
}

function primariaCaro(g,detalle){
  const {W,H,box,panel}=g
  const x=W*.517,b=3.744, a=x-b*.62,fin=x+b*.62
  portada(g,detalle,x,b)
  cubierta(g,detalle,0,a)
  cubierta(g,detalle,fin,W)
  muroPatio(g,detalle,.103,x-b*.5)
  muroPatio(g,detalle,x+b*.5,W-.066)
  if(!detalle){
    // Detrás de los barrotes quedan el piso verde y un ala al fondo.
    box(W/2,.121,-4.797,W,.147,9.629,0x51826a)
    box(W/2,H/2,-10.327,W,H,3.383,hueso)
    for(const f of [.013,.987])box(W*f,2.721,-4.614,.208,5.418,9.38,ladrillo)
    for(const f of [.1,.9])box(W*f,1.737,-5.145,.14,3.581,.14,plomo)
    for(const f of [.17,.817])box(W*f,.217,-4.637,.043,.028,7.5,cal)
    box(W/2,.214,-4.729,W*.648,.026,.046,cal)
    box(x,5.021,-.727,.045,2.387,.046,hierro)
  }else{
    g.flag(x,5.971,-.723,.889,.566,[0xc43927,0xe9b72a,0x297343])
    for(let j=0;j<24;j++){
      const a=W*j/24,y=3.984-.557*Math.sin(Math.PI*j/24)
      const t=[a+.319,y-.354,-2.896]
      g.quad([a,y,-2.896],[a+.583,y,-2.896],t,t,[0xf0bb39,0x217558,0xb84333][j%3])
    }
    for(let j=0;j<5;j++)panel(W*(j+.5)/5,1.861,-8.606,1.076,2.856,0x84633a,'porton')
  }
  for(let j=0;j<6;j++)ventana(g,detalle,W*(j+.5)/6,5.126,W*.131,1.402,madera,'visillo',-8.604,3)
}

export const accesoAmericanoCaro={primariaCaro}
