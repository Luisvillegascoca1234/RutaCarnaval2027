// Faldón con limatesa junto al chaflán. El centro de cada canal de teja
// parte del alero y se corta al cruzar el plano de la vertiente contigua.
export function cubiertaOchava(g,detalle,izquierda,derecha,color,metal,perfil={}){
  const {W,box,quad}=g
  const {d=.527,alto=1.372,pendiente=.413,avance=3.971,base=0}=perfil
  const H=g.H+base
  const chapa=perfil.chapa?1:.211
  // Las ochavas que ya están en la planta pueden tener cortes desiguales.
  // Las dos pendientes en planta son las tangentes de los semiángulos.
  const izq=perfil.pendienteIzq??pendiente,der=perfil.pendienteDer??pendiente
  const fondo=Math.min(avance,izquierda&&derecha?d+W/(izq+der):W+d)
  const vertice=(a,t,r=0)=>[a,H+t*alto+r,d-fondo*t]
  const extremo=(derecho,t)=>{
    const retiro=d-t*fondo
    return derecho?W+(derecha?retiro*der:0):izquierda?-retiro*izq:0
  }
  const p=(der,t)=>vertice(extremo(der,t),t)
  const vuelo=(a,b,t,r=0)=>vertice(a+(b-a)*t,t,r)
  if(!detalle){
    for(const [a,b,c] of perfil.chapa?[[0,1,metal]]:[[0,chapa,metal],[chapa,1,color]]){
      quad(p(0,a),p(1,a),p(1,b),p(0,b),c)
    }
    const caida=(der)=>[extremo(der,1),H-.041,d-fondo*1.921]
    quad(p(0,1),p(1,1),caida(1),caida(0),color)
    if(!izquierda)quad(p(0,0),p(0,1),caida(0),p(0,0),g.p.color)
    if(!derecha)quad(p(1,0),p(1,1),caida(1),p(1,0),g.p.color)
    g.band(H-.061,.134,d,perfil.fascia??0x997e61)
    g.band(H-.177,.12,.31,0xc1a68a)
    g.band(H-.273,.085,.178,0xb49b7d)
    return
  }
  for(let x=.17;x<W;x+=.621)box(x,H-.08,d/2,.063,.117,d+.143,0x814f38,.146)
  const a=extremo(0,chapa),b=extremo(1,chapa),n=perfil.chapa?0:Math.round((b-a)/.189)
  for(let i=0;i<n;i++){
    const x=a+(b-a)*(i+.5)/n
    const hasta=Math.min(1,
      izquierda?(d+x/izq)/fondo:1,
      derecha?(d+(W-x)/der)/fondo:1)
    const t=(i%7===0?.195:.211)+.015*g.r()
    const tono=i%5===3?0x946249:i%6===0?0xbd8667:color
    for(let j=0;j<3;j++){
      const v=(k,u)=>vertice(x+.082*Math.cos(k*Math.PI/3),u,.015+.087*Math.sin(k*Math.PI/3))
      quad(v(j,t),v(j+1,t),v(j+1,hasta),v(j,hasta),tono)
      quad(v(j,t),v(j+1,t),vertice(x,t),vertice(x,t),0x573f34)
    }
  }
  for(let x=extremo(0,0)+.052;x<extremo(1,0);x+=.103){
    const u=Math.min(chapa,izquierda?(d+x/izq)/fondo:1,derecha?(d+(W-x-.034)/der)/fondo:1)
    if(u<.01)continue
    quad(vertice(x,0,.007),vertice(x+.034,0,.033),vertice(x+.034,u,.033),vertice(x,u,.007),perfil.chapa?0x807361:0x795e51)
  }
  for(const der of [false,true]){
    if(!(der?derecha:izquierda))continue
    const a=extremo(der,0),b=extremo(der,1)
    for(const s of [-1,1]){
      quad(vuelo(a+s*.057,b+s*.057,0,.051),vuelo(a,b,0,.127),
        vuelo(a,b,1,.127),vuelo(a+s*.057,b+s*.057,1,.051),color)
    }
  }
}
