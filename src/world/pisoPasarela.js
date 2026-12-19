// Medidas locales de la pasarela de Belzu. Las dos escaleras del oeste
// bajan sobre 6 de Octubre. Las del este, por cada acera de Villarroel.
// Una misma proyección en planta puede ser calzada, grada o plataforma.
export const centroBelzu=[-495,130], alturaBelzu=5.682, baseBelzu=.123
export const salida=1.621, largo=2.717, giro=salida+largo, ancho=1.248, fondo=1.341
const media=ancho/2, alzada=(alturaBelzu-baseBelzu)/3
const {cos,sin,hypot}=Math
const pie=[0,1,2,3].map(i=>baseBelzu+alzada*i)

function acceso(x,z,angulo,signo) {
  const c=cos(angulo),s=sin(angulo)
  const local=(a,b)=>[(a-x)*c+(b-z)*s,signo*(c*(b-z)-s*(a-x))]
  const punto=(u,v)=>[x+c*u-s*v*signo,z+s*u+c*v*signo]
  const paso=(u,v,altura)=>{
    const [x,z]=punto(u,v)
    return {x,z,altura}
  }
  const ruta=[
    paso(giro+.867,0,0),paso(giro,0,pie[0]),
    paso(salida,0,pie[1]),paso(salida-fondo/2,0,pie[1]),
    paso(salida-fondo/2,ancho,pie[1]),paso(salida,ancho,pie[1]),
    paso(giro,ancho,pie[2]),paso(giro+fondo/2,ancho,pie[2]),
    paso(giro+fondo/2,0,pie[2]),paso(giro,0,pie[2]),
    paso(salida,0,pie[3]),paso(salida-.83,0,pie[3]),
  ]
  return {x,z,angulo,signo,punto,local,paso,ruta,pie}
}
export const escalerasBelzu=[
  acceso(-499.312,121.715,-1.4152,-1),
  acceso(-485.291,116.852,.0427,-1),
  acceso(-489.57,143.503,.0663,1),
  acceso(-500.57,137.487,1.7156,1),
]

// Cuatro escotaduras curvadas. Se emplea el mismo perímetro para la
// losa, los apoyos de la barandilla y el límite del paseo superior.
export const bordesBelzu=escalerasBelzu.map((e,i)=>{
  const otra=escalerasBelzu[(i+1)%4]
  const desde=e.punto(salida,media*e.signo),hasta=otra.punto(salida,-media*otra.signo)
  const [a,b]=[
    [[-497.19,119.718],[-486.38,115.813]],
    [[-483.891,118.897],[-487.828,141.453]],
    [[-490.791,144.203],[-499.278,139.613]],
    [[-501.632,137.572],[-500.189,121.451]],
  ][i]
  const dx=b[0]-a[0],dz=b[1]-a[1],d=hypot(dx,dz)
  const segmentos=Math.ceil(d/1.85)
  const hundimiento=[1.316,3.644,1.147,.937][i]
  return [desde,...Array.from({length:segmentos+1},(_,j)=>{
    const f=j/segmentos,t=4*f*(1-f)*hundimiento/d
    return [a[0]+dx*f-dz*t,a[1]+dz*f+dx*t]
  }),hasta]
})
const contorno=bordesBelzu.flat()
export const bancoBelzu=[[-496.17,125.63],[-495.28,134.718]]
export const lucesBelzu=[[-496.451,121.938],[-496.843,137.27]]
export const enBelzu=(x,z)=>x> -505&&x< -478&&z>112&&z<148
function plataforma(x,z){
  let dentro=false
  for(let i=0,j=contorno.length-1;i<contorno.length;j=i++){
    const [a,b]=contorno[j],[c,d]=contorno[i]
    if(b>z!==d>z && x<(c-a)*(z-b)/(d-b)+a)dentro=!dentro
  }
  if(!dentro)return false
  for(const borde of bordesBelzu)for(let k=1;k<borde.length;k++){
    const [a,b]=borde[k-1],dx=borde[k][0]-a,dz=borde[k][1]-b
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    if((x-a-t*dx)**2+(z-b-t*dz)**2<.0361)return false
  }
  if(lucesBelzu.some(([a,b])=>(x-a)**2+(z-b)**2<.088))return false
  return !bancoBelzu.some(([a,b])=>Math.abs(x-a)<1.263&&Math.abs(z-b)<.626)
}
export const sobrePasarela=(x,z)=>enBelzu(x,z)&&plataforma(x,z)

// Al caminar, una grada sólo se alcanza desde la inmediata anterior.
// Así el peatón puede pasar por debajo sin ser izado por la cámara.
export function nivelPasarela(x,z,anterior) {
  if(!enBelzu(x,z))return anterior?null:0
  const cerca=y=>Math.abs(anterior-y)<.307
  if(cerca(alturaBelzu)&&plataforma(x,z))return alturaBelzu
  for(const e of escalerasBelzu){
    const [u,v]=e.local(x,z)
    if(v< -media+.179 || v>ancho+media-.179 || u<salida-fondo+.18 || u>giro+fondo-.18)continue
    if(u<=salida+.001 && cerca(pie[1]))return pie[1]
    if(u>=giro-.001 && cerca(pie[2]))return pie[2]
    if(Math.abs(v)<media-.179){
      if(u>=giro&&anterior<.255)return 0
      if(u<salida&&cerca(alturaBelzu)&&u>salida-.186)return alturaBelzu
    }
    if(u<salida || u>giro)continue
    const t=(giro-u)/largo
    if(Math.abs(v)<media-.179){
      const bajo=baseBelzu+alzada*t
      if(cerca(bajo))return bajo
      const alto=pie[2]+alzada*t
      if(cerca(alto))return alto
    }else if(Math.abs(v-ancho)<media-.179){
      const y=pie[2]-alzada*t
      if(cerca(y))return y
    }
  }
  return anterior?null:0
}

// Subir desde la acera o dejar la plataforma usa la misma poligonal
// por el centro de los tres tramos. Un clic a mitad de la escalera
// continúa desde la proyección más próxima en tres dimensiones.
function resto(x,z,altura,subir){
  let cerca=Infinity,camino
  for(const e of escalerasBelzu) {
    const ruta=subir?e.ruta:[...e.ruta].reverse()
    for(let j=1;j<ruta.length;j++){
      const a=ruta[j-1],b=ruta[j]
      const dx=b.x-a.x,dz=b.z-a.z,h=b.altura-a.altura
      const t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz+(altura-a.altura)*h)/(dx*dx+dz*dz+h*h)))
      const d=hypot(x-a.x-t*dx,z-a.z-t*dz,altura-a.altura-t*h)
      if(d<cerca){
        cerca=d
        camino=ruta.slice(j)
      }
    }
  }
  return camino
}

export function rutaPasarela(x,z,altura,a,b,destinoAlto,bloqueo,buscar){
  const inicial={x,z,altura}
  const destino={x:a,z:b}
  const distancia=(p,q)=>hypot(p.x-q.x,p.z-q.z)
  const enCalle=(p,q)=>buscar(p.x,p.z,q.x,q.z,bloqueo)
  const arriba=(p,q)=>buscar(p.x,p.z,q.x,q.z,(u,v)=>!sobrePasarela(u,v)).map(r=>({...r,altura:alturaBelzu}))
  const valido=(c,p,q)=>distancia(c.at(-1)||p,q)<.09
  const inicio=altura>0&&(!sobrePasarela(x,z)||altura<alturaBelzu-.001)?resto(x,z,altura,destinoAlto):[]
  const desde=inicio.at(-1)||inicial
  if(!!desde.altura===destinoAlto){
    const ruta=destinoAlto?arriba(desde,destino):enCalle(desde,destino)
    return inicio.concat(ruta)
  }
  const orden=escalerasBelzu.map(({ruta})=>{
    const c=destinoAlto?ruta:[...ruta].reverse()
    const valor=distancia(desde,c[0])+distancia(c.at(-1),destino)
    return {c,valor}
  }).sort((p,q)=>p.valor-q.valor)
  for(const {c} of orden){
    const entrada=c[0],salida=c.at(-1)
    const antes=destinoAlto?enCalle(desde,entrada):arriba(desde,entrada)
    if(!valido(antes,desde,entrada))continue
    const fin=destinoAlto?arriba(salida,destino):enCalle(salida,destino)
    if(!fin.length&&distancia(salida,destino)>.1)continue
    return [...inicio,...antes,...c.slice(1),...fin]
  }
  return []
}
