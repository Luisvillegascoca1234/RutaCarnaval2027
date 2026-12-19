// Cubierta inclinada de calamina o de teja. La primera línea queda en
// el borde del alero, la segunda en la cumbrera detrás de la fachada.
export function faldon(g,a,b,y,d,fondo,subida,col,teja=false){
  const {box,quad}=g
  const n=Math.ceil((b-a)/(teja?.205:.153)),paso=(b-a)/n
  const alto=teja?.041:.017
  const borde=(x,r)=>[x,y+r,d]
  const fondoTecho=(x,r)=>[x,y+subida+r,d-fondo]
  box((a+b)/2,y-.051,d-.058,b-a,.102,.143,teja?0x78503c:0x72685d)
  for(let i=0;i<n;i++){
    const l=a+paso*i,m=l+paso*.523,r=l+paso
    quad(borde(l,0),borde(m,alto),fondoTecho(m,alto),fondoTecho(l,0),col)
    quad(borde(m,alto),borde(r,0),fondoTecho(r,0),fondoTecho(m,alto),col)
    if(teja)quad(borde(l,-.037),borde(l,0),borde(m,alto),borde(r,0),0x925639)
  }
  for(const x of [a,b])quad(borde(x,.001),fondoTecho(x,.001),fondoTecho(x,-.121),borde(x,-.106),0x76614b)
}
