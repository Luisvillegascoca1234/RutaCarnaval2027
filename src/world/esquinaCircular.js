
// La cuerda es la cara que une las dos alas del inmueble. La tangencia
// queda a un mismo retiro de la intersección de las rectas. De ahí sale
// el ángulo real del cruce, que en Potosí se aleja de los 90 grados.
export function arcoEsquina(ancho,retiro,pasos=12) {
  const giro=Math.acos(Math.min(.997,ancho/(2*retiro)))
  const radio=ancho/(2*Math.sin(giro))
  const punto=(i,vuelo=0)=>{
    const a=giro*(2*i/pasos-1)
    return [ancho*.5+(radio+vuelo)*Math.sin(a),(radio+vuelo)*Math.cos(a)-radio*Math.cos(giro)]
  }
  return {pasos,punto,radio}
}

// Misma curva al construir la solera y el perímetro de colisión.
export function puntosArco(a,b,retiro) {
  const u=b[0]-a[0], v=b[1]-a[1], w=Math.hypot(u,v)
  const {pasos,punto}=arcoEsquina(w,retiro)
  const intermedios=[]
  for(let j=1;j<pasos;j++){
    const [s,d]=punto(j)
    intermedios.push([a[0]+(u*s+v*d)/w,a[1]+(v*s-u*d)/w])
  }
  return intermedios
}

// Lienzos tangentes para las piezas de carpintería. Losa con intradós
// sobre el chaflán y canto exterior curvo.
export function rotonda(g) {
  const {W,quad,p}=g
  const {pasos,punto}=arcoEsquina(W,p.curva)
  const paño=(i,d=0)=>g.plano(...punto(i,d),...punto(i+1,d))
  const p3=(i,y,r)=>{const [x,d]=punto(i,r);return [x,y,d]}
  const losa=(y,h,vuelo,col)=>{
    for(let i=0;i<pasos;i++){
      const a=p3(i,y,vuelo), b=p3(i+1,y,vuelo), c=p3(i+1,y+h,vuelo), d=p3(i,y+h,vuelo)
      quad(a,b,c,d,col)
      quad([W/2,y,0],a,b,[W/2,y,0],col)
      quad([W/2,y+h,0],d,c,[W/2,y+h,0],col)
      if(i===0||i===pasos-1){
        const j=i?pasos:0
        quad(p3(j,y,0),p3(j,y,vuelo),p3(j,y+h,vuelo),p3(j,y+h,0),col)
      }
    }
  }
  return {paño,pasos,punto,losa}
}
