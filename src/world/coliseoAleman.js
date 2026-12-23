import {desconches,laguna} from './desconche'
import {REVOQUE_VIEJO} from './materia'
import { garabato } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { tinte } from './piezasBolivarEste'
import { cespedVivo } from './jardinFachada'
import { lados, volumen, cuatroAguas, dosAguas, verja, contencion, ventanaReja, arbolLote, cipresViejo, suelo,
  teja, cal } from './colegiosPiezas'

// Coliseo del Colegio Alemán, al oeste de Baptista y al sur de Sucre.
// La nave de cubierta clara y los cuerpos escalonados se asientan sobre
// una terraza con muro de piedra, pretil de ladrillo y malla verde. En
// el juego la calzada es llana: la terraza conserva una altura fija de
// 2.36 m sobre la vereda en lugar de la pendiente real del cerro.
const terraza=2.36, blanco=0xf1ece0, sombra=0x2d3336

// Frente a Sucre junto a Baptista. a=0 en la esquina, a=W al oeste.
function coliseoAleman(g,detalle){
  const {W}=g
  contencion(g,detalle,0,W)
  if(!detalle){
    volumen(g,0,W,-.62,-22.5,0,terraza,0xbcb3a3)
    arbolLote(g,15.6,-6.4,15.5,2.7)
    arbolLote(g,27.5,-5.2,8.5,1.5,0x5c7444)
  }
}

// Continúa la terraza hacia el cerro con gradas de hormigón. a=0 al este.
function terrazaColiseo(g,detalle){
  const {W}=g
  contencion(g,detalle,0,W)
  if(!detalle){
    volumen(g,0,W,-.62,-24,0,terraza,0xbcb3a3)
    for(const [k,[d0,d1]] of [[-9,-14],[-14,-19],[-19,-24],[-24,-29]].entries())
      volumen(g,15.5,W-1,d0,d1,0,terraza+.86*(k+1),0xb5ada1)
    arbolLote(g,6.2,-6.8,9.5,1.6,0x5c7444)
    arbolLote(g,31,-5.6,8,1.4,0x566d3f)
  }
}

// Costado de Baptista. a=0 al sur y a=W en la esquina de Sucre. La nave
// corre paralela a la calle con los hastiales hacia el norte y el sur.
function flancoColiseo(g,detalle){
  const {W,box,panel,plano}=g
  // La nave se retira 3 m tras la malla; el relleno de la terraza llena
  // la franja hasta el muro.
  const n0=1.7, n1=40.4, f=-3, fondo=-41, H=13.1
  contencion(g,detalle,0,W)
  if(!detalle){
    volumen(g,0,49.6,-.62,f,0,terraza,0xbcb3a3)
    volumen(g,n0,n1,f,fondo,0,H,blanco)
    dosAguas(g,n0,n1,f,fondo,H,2.45,0xdfe2df,{paralela:true,vuelo:.55,hastial:blanco})
    box((n0+n1)/2,H-.2,f+.08,n1-n0,.4,.16,0xe4dfd2)
    volumen(g,n1,49.6,f,-17,0,14.3,0xf3efe5)
    volumen(g,n1,48,-17,-30,0,11.5,0xeeeadf)
    volumen(g,n1,46,-30,fondo,0,8.7,0xeeeadf)
    box((n1+49.6)/2,14.42,-9.1,9.4,.24,16.1,0xe2ddd0)
    volumen(g,49.6,W,-.62,-17,0,terraza,0xbcb3a3)
    for(let x=n0+3.2;x<n1-1.5;x+=4.4)panel(x,7.95,f+.03,.55,6.1,sombra,'cristal')
    panel((n1+49.6)/2,12.2,f+.03,7.4,1.15,sombra,'cristal')
    for(const x of [42.6,45.2,47.8])panel(x,8.1,f+.03,.5,4.2,sombra,'cristal')
  }else{
    for(let x=n0+3.2;x<n1-1.5;x+=4.4)for(const y of [6.2,8,9.8])box(x,y,f+.06,.62,.06,.08,0xd9d4c8)
    panel(47.4,1.22,.03,1.6,2.3,0x2e2f2c,'metal')
  }
  // Caras hacia Sucre de los tres cuerpos y el hastial de la nave.
  const alto=plano(49.6,f,49.6,-17)
  if(!detalle){
    alto.panel(4.2,8.4,.03,.62,8.1,sombra,'cristal')
    alto.panel(9.6,12.4,.03,10.2,1.05,sombra,'cristal')
    alto.box(12.2,12.9,.55,2.2,1.6,1.1,0xf6f3ea)
    alto.panel(12.2,12.9,1.11,1.7,1.1,sombra,'cristal')
  }
  const medio=plano(48,-17,48,-30)
  medio.railing(6.5,11.5,.02,13,1.05,0xd8d4ca)
  if(!detalle)medio.panel(6.5,7.4,.03,9.5,1.2,sombra,'cristal')
  const bajo=plano(46,-30,46,fondo)
  bajo.railing(5.5,8.7,.02,11,1.05,0xd8d4ca)
  if(!detalle)for(const x of [2.6,5.5,8.4])bajo.panel(x,6,.03,.5,3.6,sombra,'cristal')
  const nave=plano(n1,-30,n1,fondo)
  if(!detalle)nave.panel(5.5,11.3,.03,6.2,.9,sombra,'cristal')
}

// Muro del club de tenis sobre Sucre con olas verdes pintadas. a=0 al este y
// a=W junto al pilar izquierdo de la puerta diagonal en la esquina de Baptista.
const bandaTenis=[[0,1.3],[3,.9],[5.6,2.9],[7.8,3.1],[9.6,2.4],[11,2.3],[12.5,2.8],[14.5,3.6],[16.2,4.2]]
const bandaTenisAlta=[[15.4,.3],[17.6,1.25],[20.4,1.1],[22.3,1.66],[23.7,2.3],[25.3,3.1],[27,3.25],[30,2.4],[32.6,4.2],[36.7,4.2]]
const bajoTenis=[[14.8,0],[16.2,1.5],[16.7,4.2]], bajoTenisAlto=[[32.6,0],[33.6,1.85],[35.1,2.8],[36.7,2.75]]
// Altura suavizada de un perfil de puntos en la abscisa x.
function perfilTenis(p,x){
  if(x<=p[0][0])return p[0][1]
  for(let k=1;k<p.length;k++)if(x<=p[k][0]){const t=(x-p[k-1][0])/(p[k][0]-p[k-1][0]);return p[k-1][1]+(p[k][1]-p[k-1][1])*t*t*(3-2*t)}
  return p[p.length-1][1]
}
function muroTenis(g,detalle){
  const {W,box,quad,panel,ring,label,line}=g, h=5, z=1.15, e=W/37.4, claro=0xb4cdb9, verde=0x69a277
  const franja=(a,b,alto,bajo,d,c,mas=0)=>{ for(let x=a;x<b-.01;x+=.4){ const q=Math.min(b,x+.4), y=t=>z+Math.min(h-z,perfilTenis(alto,t)+mas), y0=t=>z+(bajo&&t>bajo[0][0]?perfilTenis(bajo,t):0); quad([x*e,Math.min(y0(x),y(x)),d],[q*e,Math.min(y0(q),y(q)),d],[q*e,y(q),d],[x*e,y(x),d],c) } }
  if(!detalle){
    volumen(g,0,W,0,-.28,0,h,0xeeece8)
    box(W/2,h+.05,-.14,W,.1,.42,0x7d6a4c)
    franja(0,16.7,bandaTenis,bajoTenis,.012,REVOQUE_VIEJO|claro,.28); franja(15.4,37.4,bandaTenisAlta,bajoTenisAlto,.012,REVOQUE_VIEJO|claro,.28)
    franja(0,16.7,bandaTenis,bajoTenis,.018,REVOQUE_VIEJO|verde); franja(15.4,37.4,bandaTenisAlta,bajoTenisAlto,.018,REVOQUE_VIEJO|0x7bb089)
    panel(W/2,z/2,.02,W,z,REVOQUE_VIEJO|0x8d7c7e)
    return
  }
  // Cintas quebradas de borde negro con su sol naranja.
  for(const [a,b,y,q] of [[5.7,8.3,.85,.3],[14,18.2,2.9,.55],[27.6,30,1.4,.3],[31.8,34.4,2.6,.34]]){
    const n=5, pt=k=>[(a+(b-a)*k/n)*e,z+y+(k%2?-q:q)*(1-.09*k)], m=k=>{const [x0,y0]=pt(Math.floor(k)),[x1,y1]=pt(Math.min(n,Math.floor(k)+1)),t=k%1,s=t*t*(3-2*t);return [x0+(x1-x0)*t,y0+(y1-y0)*s]}
    for(const [d,w,c] of [[.024,.4,0x34343c],[.028,.27,0xe3e0e2]])for(let k=0;k<n*5;k++){const [x0,y0]=m(k/5),[x1,y1]=m((k+1)/5);quad([x0,y0-w/2,d],[x1,y1-w/2,d],[x1,y1+w/2,d],[x0,y0+w/2,d],c)}
    ring((a+b)/2*e,z+y+q+.3,.026,.13,.13,.05,0xd9a25c,14)
  }
  for(const [t,x,w,c] of [['HENRY',3.4,3.4,0x62aab2],['GOBERNADOR',10.6,8.6,0x62aab2],['DEMÓCRATAS',22,9.6,0x62aab2]])label(t,x*e,.52,.03,w,.9,c)
  for(const [a,b,y,c] of [[8.4,11.4,1.38,0x2a2a2a],[13.4,15,1.4,0x2a2a2a],[15.6,19,1.7,0x303033],[19.4,21.4,1.75,0xd9ddd9],[21.8,25.6,1.75,0x2b2b2b],[1.2,4.4,1.06,0xd9d6d2],[5,9,1.02,0xe3e0e4],[17.4,21,1.02,0x4a6d9c],[31.6,34,1.75,0x5b97c4],[34.3,36.2,1.8,0x35353a]])
    garabato(g,a*e,b*e,y,c,.034)
  for(const [x,y,b,k] of [[2.5,.5,2.2,.88],[13,.4,2.6,1.1],[19,.7,2.4,.9],[30.5,.5,3,1.08]])panel(x*e,y,.022,b,.5,tinte(0x8d7c7e,k))
  // La pintura escurrió desde la onda verde y salta en la junta con el zócalo,
  // donde asoma el cemento; abajo, la humedad de la acera y grietas finas.
  const r=g.r
  for(let k=0;k<34;k++){ const x=W*(k+r())/34, alto=x/e<16?perfilTenis(bandaTenis,x/e):perfilTenis(bandaTenisAlta,x/e), y=z+alto-.1-.3*r(), l=Math.min(y-z,.35+1.3*r()), w=.02+.035*r(); if(l>.2)quad([x-w,y,.0225],[x-w*.3,y-l,.0225],[x+w*.4,y-l*.86,.0225],[x+w,y,.0225],tinte(verde,.8+.12*r())) }
  for(let k=0;k<13;k++)laguna(g,r,W*(k+.15+.7*r())/13,z+(r()-.45)*.12,.35+.9*r(),.1+.16*r(),k%4?0x9b9187:0xd6cfc4,.039+(k%2)*.005)
  desconches(g,.3,W-.4,.06,.95,34,0xa1978c,.039); desconches(g,.6,W-.6,z+.25,h-.4,20,0xbdb5a6,.039)
  for(let k=0;k<9;k++){ let x=W*(k+r())/9, y=z+.3+r()*2.6; for(let j=0;j<5;j++){const u=x+(r()-.5)*.3, v=y-.12-.2*r(); line(x,y,u,v,.044,.009,0x6f6a60); x=u; y=v} }
  for(let k=0;k<24;k++){ const a=W*k/24, b=W*(k+1)/24, p=k=>.1+.13*Math.abs(Math.sin(k*2.1)); quad([a,0,.0265],[b,0,.0265],[b,p(k+1),.0265],[a,p(k),.0265],0x6d6062) }
  // Medidor junto al pilar y postes altos de la malla atrapapelotas.
  box(W-1.35,1.38,.08,.32,.46,.16,0xe2dfd5)
  for(let x=4;x<W-2;x+=7)box(x,h+.85,-.14,.05,1.7,.05,0x5c5a54)
}

// Puerta diagonal del Oruro Tenis Club en el chaflán de Sucre y Baptista:
// dos pilares altos de cemento gastado y reja verde de dos hojas, calada
// arriba y abajo para dejar ver la cancha de polvo de ladrillo. a=0 lado Sucre.
function puertaTenis(g,detalle){
  const {W,box,panel,mosaico,quad}=g
  const pIzq=.72, pDer=.68, hIzq=5.05, hDer=4.55
  const a0=pIzq, a1=W-pDer, mid=(a0+a1)/2, d=-.22
  const verdeReja=0x2e664c, chapaVerde=0x376a52
  if(!detalle){
    // Pilares de cemento gastado flanqueando el chaflán.
    volumen(g,0,pIzq,.06,-.7,0,hIzq,0xb8ae9a)
    mosaico(pIzq/2,hIzq/2,.065,pIzq,hIzq,0xc2b8a4,'cemento',1.8,1.8)
    box(pIzq/2,hIzq+.05,-.32,pIzq+.06,.1,.82,0x9e9482)
    panel(.08,2.2,.068,.16,4.2,0xeceae2)
    volumen(g,a1,W,.06,-.68,0,hDer,0xb5ab97)
    mosaico(a1+pDer/2,hDer/2,.065,pDer,hDer,0xbfb5a1,'cemento',1.8,1.8)
    box(a1+pDer/2,hDer+.05,-.31,pDer+.06,.1,.8,0x9c9280)
    // Umbral y entrada de tierra roja hasta las canchas, con malla verde al fondo.
    suelo(g,a0-.1,a1+.1,.06,-.55,.04,0xb4ac9e)
    suelo(g,-.2,W+.2,-.55,-13.8,.14,0xb8643f)
    quad([.2,.15,-4.4],[W-.2,.15,-4.4],[W-.2,.15,-4.52],[.2,.15,-4.52],0xf0eee6)
    quad([.2,.15,-9.8],[W-.2,.15,-9.8],[W-.2,.15,-9.92],[.2,.15,-9.92],0xf0eee6)
    // Red de tenis y paraviento verde visibles a través de la reja calada.
    box(mid,.6,-7.1,W-.6,.82,.04,0x2b302e)
    box(mid,1.03,-7.1,W-.6,.07,.05,0xf1f0ea)
    volumen(g,.1,W-.1,-10.8,-10.9,0,2.25,0x397a61)
    for(const x of [.5,mid,W-.5])box(x,1.7,-10.85,.07,3.4,.07,0x2f5e4b)
    // Reja verde calada de dos hojas: abierta abajo (0.08..0.70) y arriba (2.38..3.48).
    for(const x of [a0+.04,mid-.04,mid+.04,a1-.04])box(x,1.78,d,.06,3.4,.06,verdeReja)
    for(const y of [.1,.7,2.38,2.94,3.46]){
      box((a0+mid)/2,y,d,mid-a0-.06,.055,.055,verdeReja)
      box((mid+a1)/2,y,d,a1-mid-.06,.055,.055,verdeReja)
    }
    for(const [l,r] of [[a0+.07,mid-.07],[mid+.07,a1-.07]]){
      const n=Math.max(5,Math.round((r-l)/.19))
      for(let i=1;i<n;i++)box(l+(r-l)*i/n,1.78,d,.028,3.36,.028,verdeReja)
      box((l+r)/2,1.54,d,r-l,1.64,.026,chapaVerde)
      panel((l+r)/2,1.54,d+.016,r-l,1.64,0x457c61,'metal')
    }
    return
  }
  // Óxido y pintura gastada sobre la chapa media, con textura para evitar parches planos.
  const manchas=[
    [a0+.38,1.32,.52,.42,0x5a5741],[a0+1.08,1.72,.58,.46,0x64503b],[a0+.82,1.12,.44,.34,0x48624d],
    [mid+.44,1.56,.56,.48,0x624f3a],[mid+1.16,1.28,.54,.44,0x575640],[mid+.92,1.88,.48,.38,0x4a6650],
    [a0+.56,1.68,.18,.22,0x9fa095],[mid+.72,1.42,.2,.18,0x9b9d92],
  ]
  for(const [x,y,b,h,c] of manchas)panel(x,y,d+.02,b,h,c,'estuco')
  for(const [l,r] of [[a0+.07,mid-.07],[mid+.07,a1-.07]])box((l+r)/2,1.54,d+.012,r-l,.04,.04,verdeReja)
  // Desconchones claros en los pilares y postes altos de la red.
  for(const [x,y,b,h,c] of [[.14,1.6,.22,1.8,0xe6e3da],[.48,.42,.38,.75,0x998f7e],[a1+.28,.45,.42,.8,0x978d7c]])
    panel(x,y,.072,b,h,c)
  box(pIzq/2,hIzq+.85,-.32,.05,1.7,.05,0x5c5a54)
  box(a1+pDer/2,hDer+.85,-.31,.05,1.7,.05,0x5c5a54)
}

function ola(g,a0,a1,d,base,amplitud,c){
  const n=Math.ceil((a1-a0)/.55)
  const y=x=>base+amplitud*Math.sin(x*.41)+.22*amplitud*Math.sin(x*1.27)
  for(let i=0;i<n;i++){
    const x0=a0+(a1-a0)*i/n, x1=a0+(a1-a0)*(i+1)/n
    g.quad([x0,.56,d],[x1,.56,d],[x1,y(x1)+amplitud,d],[x0,y(x0)+amplitud,d],c)
  }
}

const bandaTapia=[[0,3.55],[3.5,3.35],[7.5,2.75],[12,2.15],[17.5,2.65],[23,1.85],[29.5,2.55],[36,1.75],[42,2.2]]

// Tapia del club sobre Baptista: arranca alta desde el pilar derecho de la
// puerta diagonal con olas verdes y murete de piedra en la base hasta la casa
// club al sur. a=0 al norte (pilar de la puerta).
function tapiaTenis(g,detalle){
  const {W,box,quad,mosaico}=g, fin=42, h0=4.45, h1=3.92
  const alto=a=>h0+(h1-h0)*a/fin
  if(!detalle){
    // Paño del muro pintado con remate inclinado hacia la casa club.
    quad([0,0,0],[fin,0,0],[fin,h1,0],[0,h0,0],0xeeece3)
    quad([fin,0,-.3],[0,0,-.3],[0,h0,-.3],[fin,h1,-.3],0xe5e2d8)
    quad([0,h0,0],[fin,h1,0],[fin,h1,-.3],[0,h0,-.3],0xc6bfb2)
    quad([0,h0+.07,.04],[fin,h1+.07,.04],[fin,h1+.07,-.34],[0,h0+.07,-.34],0x9e927f)
    quad([0,h0,.04],[fin,h1,.04],[fin,h1+.07,.04],[0,h0+.07,.04],0x9e927f)
    // Olas verdes suaves que arrancan altas junto al pilar derecho.
    for(const [d,mas,c] of [[.012,.26,0xbfd7c3],[.017,0,0x7fb48a]]){
      for(let a=0;a<fin-.01;a+=.6){
        const b=Math.min(fin,a+.6), ya=Math.min(alto(a)-.08,perfilTenis(bandaTapia,a)+mas), yb=Math.min(alto(b)-.08,perfilTenis(bandaTapia,b)+mas)
        quad([a,.56,d],[b,.56,d],[b,yb,d],[a,ya,d],c)
      }
    }
    // Murete bajo de piedra rústica al pie de la tapia (desde el poste).
    const m0=1.45, hm=.56, dm=.38
    box((m0+fin)/2,hm/2,dm/2,fin-m0,hm,dm,0x9d9079)
    mosaico((m0+fin)/2,hm/2,dm+.004,fin-m0,hm,0xaa9d84,'piedra',2.1,1.1)
    quad([m0,hm+.01,0],[fin,hm+.01,0],[fin,hm+.01,dm+.02],[m0,hm+.01,dm+.02],0xb3a68e)
    // Casa club: 17 m sobre Baptista y 16 m de fondo, techo de cuatro
    // aguas claro y un anexo blanco de losa hacia las canchas del norte.
    volumen(g,fin,W+7.2,0,-16,0,3.92,0xe6dccb)
    cuatroAguas(g,fin,W+7.2,0,-16,3.92,1.9,0xc9c1b2,.5)
    volumen(g,fin-2.4,fin,-3.5,-13,0,3.1,0xf1efe9)
    box(fin-1.2,3.16,-8.25,2.5,.12,9.6,0xdedbd2)
    return
  }
  for(const x of [fin+2.6,fin+6.1])ventanaReja(g,detalle,x,1.95,1.35,1.2,0x6b3b2c,0xece6d8,.03,2)
  for(const [a,b,y,c] of [[1.6,7.2,1.45,0x353538],[8.5,14.8,1.2,0x3a3a3a],[17.4,23.2,1.35,0x4c4a46],[27.5,34.5,1.25,0x5a7cb5]])
    garabato(g,a,b,y,c,.024)
  // Piedras irregulares coronando el murete y postes de la red superior.
  for(let a=1.7;a<fin-.4;a+=.95)box(a,.58,.19,.62,.09,.33,(Math.round(a*5)%3)?0x9b8e76:0xb6a990)
  for(let a=4.5;a<fin-2;a+=7.5)box(a,alto(a)+.75,-.15,.05,1.5,.05,0x5c5a54)
}

// Tapia del club al sur de la casa club, sobre Baptista y la calle sin
// nombre: muro blanco con la ola verde de la esquina y malla encima. Sin
// panorámicas en esos tramos: se repite el tratamiento del frente norte.
function cerco(g,detalle,a0,a1){
  const {box}=g, h=2.3, L=a1-a0
  if(!detalle){
    volumen(g,a0,a1,0,-.3,0,h,0xeeece3)
    ola(g,a0,a1,.012,.92,.42,0x86bf90)
    box((a0+a1)/2,h+.04,-.15,L,.08,.36,0xcfcbc1)
    return
  }
  const n=Math.max(1,Math.round(L/3))
  for(let i=0;i<=n;i++)box(a0+L*i/n,h+.75,-.15,.07,1.5,.07,0x3d6b4d)
  for(const y of [h+.06,h+1.48])box((a0+a1)/2,y,-.15,L,.04,.04,0x3d6b4d)
  for(let x=a0+.18;x<a1;x+=.24)g.panel(x,h+.77,-.15,.014,1.42,0x4f7d4e)
}
function cercoTenis(g,detalle){ cerco(g,detalle,0,g.W) }
// El primer tramo continúa la fachada de la casa club, que viene del lote
// anterior; Baptista quiebra 8° y un muro de 1.1 m cierra la cuña. Luego
// sigue la tapia.
function clubTenis(g,detalle){
  const {W}=g
  for(const x of [2.1,5.2])ventanaReja(g,detalle,x,1.95,1.35,1.2,0x6b3b2c,0xece6d8,.03,2)
  if(!detalle){
    volumen(g,0,7.2,0,-1.1,0,3.92,0xe6dccb)
    g.box(3.6,.18,.02,7.2,.36,.04,0xb7ad9c)
  }
  cerco(g,detalle,7.2,W)
}

// Tapia de teja sobre Sucre al oeste de Baptista. Detrás asoman las alas del
// pabellón del Anglo Americano, y su jardín dobla hacia Baptista tras una
// verja blanca. a=0 al oeste.
function muroTejaSucre(g,detalle){
  const {W}=g, h=2.62
  if(!detalle){
    volumen(g,0,33,0,-.28,0,h,0xefe4cc)
    dosAguas(g,0,33,.12,-.4,h,.24,teja,{paralela:true,vuelo:.05})
    for(let k=0;k<4;k++)suelo(g,33,W,-.3-3.4*k,-3.7-3.4*k,.2,0x8a9466)
    cespedVivo(g,33,W,-.32,-13.9,.2,0x8a9466)
    cipresViejo(g,39.6,-6.2,12,3.4,.45,6)
    arbolLote(g,6,-5,10,1.8,0x5c7444)
    g.box(16.5,.12,.015,33,.24,.04,0x9c8d78)
  }
  verja(g,detalle,33,W,-.18,{murete:.55,alto:1.5,muro:0xf3f1ea,pilar:0xf3f1ea,paso:2.6})
}

// Pabellón del Colegio Anglo Americano: una sala paralela a Baptista con
// cuatro alas en aspa, zócalo, terraza y escalinata de pretiles blancos. La
// planta sigue el satélite; el rótulo se reparte entre las dos alas y la
// puerta. La cara de atrás, que no se ve desde la calle, repite la de delante.
const rosada=0xb98c84
function pabellonAnglo(g,detalle){
  const {quad,round,line,label,panel}=g, eje=12.5, zoc=.95, H=4.7, cumbre=6.9
  const pared=(l,r,y0,y1,c)=>quad([l[0],y0,l[1]],[r[0],y0,r[1]],[r[0],y1,r[1]],[l[0],y1,l[1]],c)
  if(!detalle){
    volumen(g,7,18,-19,-29,0,H,cal); volumen(g,6.95,18.05,-18.95,-29.05,0,zoc,0x99947f)
    cuatroAguas(g,7,18,-19,-29,H,cumbre-H,rosada,.5)
    for(const m of lados)for(const [frente,fondo] of [[-13.6,1],[-34.4,-1]]){
      // Puntas del ala, de izquierda a derecha vistas desde su propio frente.
      const p=[[4.1,0],[11.1,0],[7.5,-9.4],[2.1,-6.4]].map(([a,d])=>[eje+m*a,frente+d*fondo])
      const v=m*fondo>0?p:[p[1],p[0],p[3],p[2]]
      for(let k=0;k<4;k++){pared(v[k],v[(k+1)%4],0,H,cal)}
      for(let k=0;k<4;k++){const a=v[k],b=v[(k+1)%4],cx=(p[0][0]+p[1][0]+p[2][0]+p[3][0])/4,cd=(p[0][1]+p[1][1]+p[2][1]+p[3][1])/4,q=([x,d])=>[x+(x-cx)*.012,d+(d-cd)*.012];pared(q(a),q(b),0,zoc,0x99947f)}
      const cx=eje+m*7.4, e=v.map(([a,d])=>[a+(a-cx)*.13,H,d+(d-(frente-4*fondo))*.13]), P=[cx-m*.4,cumbre-.35,frente-3.4*fondo], Q=[eje+m*2,cumbre-.05,-24]
      quad(e[0],e[1],P,P,rosada); quad(e[1],e[2],Q,P,rosada); quad(e[3],e[0],P,Q,rosada)
      for(const a of [4.1,11.1])round(eje+m*a,0,H,frente-.1*fondo,.3,cal,.3,10)
    }
    // Terraza y escalinata.
    volumen(g,8.6,16.4,-16.6,-19,0,zoc,0x99947f); volumen(g,8.6,11.1,-16.5,-16.75,zoc,1.75,cal); volumen(g,13.9,16.4,-16.5,-16.75,zoc,1.75,cal)
    for(let k=0;k<5;k++)volumen(g,11.2,13.8,-14.6-.4*k,-16.6,0,.19*(k+1),0xcfcabd)
    for(const x of [11,14]){quad([x-.14,0,-14.3],[x+.14,0,-14.3],[x+.14,1,-14.3],[x-.14,1,-14.3],cal);for(const t of lados)quad([x+t*.14,0,t>0?-14.3:-16.6],[x+t*.14,0,t>0?-16.6:-14.3],[x+t*.14,t>0?1.85:1,t>0?-16.6:-14.3],[x+t*.14,t>0?1:1.85,t>0?-14.3:-16.6],cal);quad([x-.14,1,-14.3],[x+.14,1,-14.3],[x+.14,1.85,-16.6],[x-.14,1.85,-16.6],cal);volumen(g,x-.24,x+.24,-14.1,-14.6,0,1.25,cal)}
    volumen(g,eje-1.15,eje+1.15,-18.9,-19.05,zoc,3.45,0x5b3a34)
  }else{
    // Ondas de la chapa y aplomos del vano central.
    for(let a=7.3;a<17.9;a+=.42){const b=Math.min(1,Math.min(a-6.5,18.5-a)/5.5);line(a,H+.05,a+(a<eje?.02:-.02),H+(cumbre-H)*b,-18.45-5.5*b/2,.05,0xd3b1a9)}
    for(const x of [-.55,0,.55])panel(eje+x,2.2,-18.86,.07,2.4,0x2f2422)
    label('AMERICAN',eje,4.05,-18.93,2.5,.38,0x3a3a3c); label('ANGLO',eje-7.6,4.05,-13.55,1.9,.42,0x3a3a3c); label('SCHOOL',eje+7.6,4.05,-13.55,2.1,.42,0x3a3a3c)
  }
  for(const x of [eje-3.4,eje+3.4])ventana(g,detalle,x,2.55,1.15,2,0x5b3a34,'cristal',-18.94,2)
  for(const x of [eje-7.6,eje+7.6])ventana(g,detalle,x,2.45,1.9,2.2,0x5b3a34,'cristal',-13.55,4)
}

// Jardín de cipreses tras la verja blanca de Baptista, con el pabellón al
// fondo. a=0 en la esquina de Sucre, a=W hacia Bolívar.
function jardinPabellon(g,detalle){
  const {W,box,round}=g, blanca=0xf3f2ec
  verja(g,detalle,0,W,-.18,{murete:.62,alto:1.55,muro:0xb9b2a4,pilar:0xb9b2a4,paso:2.7,puerta:W-1.4})
  // Cerquillas de tablas a los lados del sendero que lleva al pabellón.
  const cercas=[[W-3.1,14.4],[W-.5,16.6]]
  if(!detalle){
    // Césped en paños cortos para que siga la cuesta de Baptista.
    for(let a=0;a<W-.1;a+=W/6)for(let k=0;k<4;k++)suelo(g,a,a+W/6,-.35-3.6*k,-3.95-3.6*k,.2,(a/W*6+k)%2<1?0x8c9668:0x828e60)
    cespedVivo(g,.05,W-3.2,-.4,-14.6,.2,0x878f64)
    g.quad([W-2.9,.23,-.35],[W-.6,.23,-.35],[16.4,.23,-12.6],[13.6,.23,-12.6],0xb9ad97)
    for(const [x0,x1] of cercas)for(const y of [.5,.9])g.quad([x0,y,-.6],[x1,y,-12.4],[x1,y+.07,-12.4],[x0,y+.07,-.6],blanca)
    cipresViejo(g,19.4,-2.4,17,5.6,.95,9); cipresViejo(g,12.3,-3.2,12.5,3.8,.42,6); cipresViejo(g,3.4,-5.4,14,4.2,.5,7)
    round(13.3,0,9.4,-1.3,.07,0xb5413a,.05,8)
  }else{
    for(const [x0,x1] of cercas)for(let k=0;k<34;k++){const u=k/33;box(x0+(x1-x0)*u,.72,-.6-11.8*u,.09,1.05,.09,blanca)}
  }
  pabellonAnglo(g,detalle)
}

export const coliseoColegioAleman={cercoTenis,clubTenis,coliseoAleman,terrazaColiseo,flancoColiseo,muroTenis,puertaTenis,tapiaTenis,muroTejaSucre,jardinPabellon}
