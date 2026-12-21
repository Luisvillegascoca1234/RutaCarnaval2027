// Prolongar los vuelos y recortar el interior hasta la bisectriz de
// cada quiebro. La pendiente es la tangente de la mitad del giro
// entre el frente recto y la ochava, que no siempre es de 45 grados.
export function losasOchava(g,inicio,fin,pendiente){
  const {W,quad}=g
  const a=d=>inicio?-pendiente*d:0
  const b=d=>fin?W+pendiente*d:W
  const paño=d=>g.plano(a(d),d,b(d),d)
  function losa(y,d,h,color,fondo=-3.713){
    const borde=(z,v)=>[[a(z),v,z],[b(z),v,z]]
    for(const v of [y,y-h]){
      const [l,r]=borde(d,v),[i,j]=borde(fondo,v)
      quad(l,r,j,i,color)
    }
    const l=borde(d,y),r=borde(d,y-h)
    quad(l[0],l[1],r[1],r[0],color)
  }
  return {a,b,paño,losa}
}
