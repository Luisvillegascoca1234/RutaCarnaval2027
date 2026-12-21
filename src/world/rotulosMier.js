// Lona tensada sobre aros. La tela baja hasta la barra horizontal de
// la marquesina y los remates de las dos puntas quedan a la vista.
export function lonaCurva(g,detalle,x,y,b,h,salida,color,aro=0x8d8876){
  const punto=(u,i,r=0)=>{
    const a=Math.PI*i/16
    return [x+u*b,y+(h+r)*Math.cos(a),.094+(salida+r)*Math.sin(a)]
  }
  if(!detalle){
    for(let j=0;j<8;j++)
      g.quad(punto(-.5,j),punto(-.5,j+1),punto(.5,j+1),punto(.5,j),color)
    g.box(x,y,salida+.063,b,.045,.056,aro)
    return
  }
  const n=Math.max(2,Math.round(b/1.412))
  for(let i=0;i<=n;i++){
    const u=(i/n-.5)*.99
    for(let j=0;j<8;j++)g.quad(punto(u-.006,j,.012),punto(u-.006,j+1,.012),
      punto(u+.006,j+1,.012),punto(u+.006,j,.012),aro)
    g.box(x+u*b,y,salida/2,.035,.043,salida+.195,aro)
  }
}

// Cajón de anuncio con la cara de chapa arqueada. Cada letra apoya
// en su tangente para poder leerla también desde las calles laterales.
export function cartelCurvo(g,detalle,x,y,b,h,a,color,filas){
  const r=b*.5/Math.sin(a),z=.123-r*Math.cos(a)
  const punto=(t,v,d=0)=>[x+(r+d)*Math.sin(t),v,z+(r+d)*Math.cos(t)]
  if(!detalle){
    const n=18
    for(let i=0;i<n;i++){
      const p=(2*i/n-1)*a,q=(2*(i+1)/n-1)*a
      g.quad(punto(p,y-h/2),punto(q,y-h/2),punto(q,y+h/2),punto(p,y+h/2),color)
      for(const k of [-1,1]){
        const v=y+k*h/2
        const canto=t=>[punto(t,v)[0],v,.02]
        g.quad(punto(p,v),punto(q,v),canto(q),canto(p),0x77726a)
        g.quad(punto(p,v,.01),punto(q,v,.01),punto(q,v-k*.034,.01),punto(p,v-k*.034,.01),0xcfbf98)
      }
    }
    return
  }
  for(const [texto,alto,fraccion,altura,tinta] of filas){
    const paso=2*a*fraccion/texto.length
    for(const [j,letra] of [...texto].entries()){
      if(letra===' ')continue
      const t=paso*(j-(texto.length-1)/2)
      g.label(letra,...punto(t,y+alto,.029),paso*r*.889,altura,tinta,-t)
    }
  }
}
