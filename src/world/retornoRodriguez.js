import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { blanco, cal, lados, puertaVieja, vidrios } from './octubreNortePiezas'
import { vano, zocalo, garabato } from './potosiNorteCasas'
import { prohibido } from './rodriguezPiezas'

const tinta=0x324459, antracita=0x393637, beige=0xe0c397, nogal=0x644636

// Lonas del primer piso. Franjas de los equipos, balón y siluetas a
// distinta escala, sobrepuestas a los cortes de la ventana de escalera.
function deportes(g,x,y,b,derecha) {
  const {panel,label,line,ring}=g
  const n=derecha?6:3
  panel(x,y,.572,b+.073,1.012,tinta)
  panel(x,y,.581,b,.937,cal)
  for(let i=0;i<3;i++)panel(x+b*(i-1)/3,y+.124,.594,b/3,.664,[0xc1393d,0xc1d8ce,0x2e7966][i])
  for(let i=0;i<n;i++) {
    const u=x+b*((i+.5)/n-.5), v=y+.113, s=i%2?1:-1
    const tono=[0xeede74,0x374b62,0x3160a0,0xf8efe6,0x243851,0xd9d7c9][i]
    ring(u+.033*s,v+.223,.608,0,0,.051,0x75533d,8)
    line(u+.032*s,v+.164,u-.031*s,v-.049,.609,.134,tono)
    for(const k of lados){
      line(u,v+.129,u+.144*k,v+.065+k*s*.064,.609,.052,tono)
      line(u-s*.026,v-.044,u+k*.118,v-.168,.61,.062,tinta)
      line(u+k*.118,v-.168,u+k*.15+s*.042,v-.287,.61,.047,0x76503c)
    }
  }
  const v=y+(derecha?-.204:.287)
  label(derecha?'OCHOA':'FÚTBOL',x-b*.062,v,.625,b*.707,.232,tinta)
  if(derecha)label('FÚTBOL CLUB',x+b*.269,y-.304,.629,.953,.109,0x9e3438)
}

function deportesRodriguez(g,detalle) {
  const { W,H,box,panel,band }=g
  const x=W*.501
  if (!detalle) {
    zocalo(g,.341,0x46423c,'baldosa')
    panel(W*.744,1.832,.015,W*.49,1.274,0xc6a77e,'estuco')
    panel(x,1.597,.043,1.842,2.904,0x3a3531,'cristal')
    box(W/2,(H+3.397)/2,.24,W,H-3.397,.48,0xeee5d0)
    for(let j=0;j<4;j++)band(3.764+j*3.257,.058,.509,0xbfac92)
    band(H,.169,.728,blanco)
    // Dos columnas sostienen la marquesina quebrada sobre el ingreso.
    for(const s of lados) {
      const a=x+1.017*s
      g.round(a,.183,2.722,.306,.153,cal)
      g.round(a,.14,.235,.306,.232,0x988675)
      for(const [h,c] of [[2.512,cal],[2.683,beige],[2.84,cal]]) {
        box(x+1.183*s,h,.339,.924,.089,.691,c)
        const r=g.plano(x,.694,x+.768*s,.694)
        r.line(0,h+.773,.757,h,.013,.101,c)
        g.quad([x,h+.777,.686],[x+s*.768,h,.686],[x+s*.768,h,.013],[x,h+.777,.013],c)
      }
    }
    g.quad([x-.813,2.557,.681],[x+.813,2.557,.681],[x,3.423,.681],[x,3.423,.681],0xb8a587)
    g.quad([x-.951,H-.036,.673],[x+.951,H-.036,.673],[x,H+.615,.673],[x,H+.615,.673],cal)
    for(const s of lados)g.line(x,H+.646,x+.953*s,H,.689,.107,beige)
  } else {
    deportes(g,W*.188,4.021,2.416,false)
    deportes(g,W*.787,4.019,2.941,true)
    garabato(g,.663*W,.891*W,1.263,0x806957,.052)
    prohibido(g,x+.526,2.336,.127)
    g.box(x-.042,1.516,.121,.078,2.663,.086,0x3b3532)
  }
  vano(g,detalle,.184*W,2.357,2.85,0xdbb58b,'metal',0xe7cfaf)
  for(let j=0;j<3;j++) {
    const y=5.506+j*3.317
    for(const f of [.185,.779])ventana(g,detalle,W*f,y,2.306,1.547,antracita,'oficina',.507,4)
  }
  const puntos=[[x-1.241,.497],[x-.707,.753],[x+.614,.753],[x+1.185,.497]]
  for(let i=0;i<3;i++) {
    const t=g.plano(...puntos[i],...puntos[i+1])
    for(let j=0;j<6;j++)vidrios(t,detalle,t.W/2,4.264+j*1.748,t.W,1.749,.012,0x7d9cb1,false,i===1?2:1,tinta)
  }
}

function puertasMalva(g,detalle) {
  const {W,H,band}=g
  const marco=0x594448
  if(!detalle) {
    zocalo(g,.922,0x988489)
    band(H-.022,.106,.249,0xa98d76)
    for(const h of [4.181,6.296])band(h,.076,.063,0xcdbca4)
  }
  puertaVieja(g,detalle,W*.109,1.171,2.612,marco)
  puertaVieja(g,detalle,W*.446,1.364,2.612,marco)
  ventana(g,detalle,W*.752,1.998,1.574,1.247,marco,'cortina',.043,4)
  if(detalle)rejas(g,W*.752,1.998,.181,1.578,1.247,marco)
  for(const f of [.382,.728])ventana(g,detalle,W*f,5.221,1.564,.918,antracita,'visillo',.041,3)
}

// Mismo nivel de alféizares y cornisa que en la ochava ya levantada
// sobre 6 de Octubre. La puerta del punto está sólo en aquella diagonal.
function retornoEntel(g,detalle) {
  const { W,H,band,box,panel,quad,label }=g
  const azul=0x307fa6
  if (!detalle) {
    zocalo(g,.724,0x354e85,'baldosa')
    panel(W/2,2.233,.038,W,3.059,blanco,'cemento')
    panel(W/2,4.269,.018,W,1.688,0xefe0c9,'estuco')
    panel(W/2,7.844,.022,W,1.603,0xf1dfc7,'estuco')
    band(H-.091,.169,.212,0xc7ab8c)
    const p=t=>[W*.62*t,3.226+.516*t*t,.061]
    for(let i=0;i<11;i++)quad(p(i/11),p((i+1)/11),[W*.62*(i+1)/11,3.755,.061],[W*.62*i/11,3.755,.061],0x81bfce)
    panel(W*.812,2.582,.079,1.073,.671,0x384147,'cristal')
    box(W*.815,2.323,.114,1.173,.226,.113,cal)
  } else {
    label('punto',W*.158,2.697,.074,W*.296,.49,azul)
    g.ring(W*.456,2.564,.062,0,0,.521,azul,24)
    g.ring(W*.456,2.564,.077,.461,.461,.016,blanco,24)
    label('entel',W*.456,2.553,.087,.883,.218,blanco)
    for(let j=-3;j<=3;j++)panel(W*.812+j*.143,2.648,.152,.036,.492,cal)
    box(.216,4.31,.083,.088,8.433,.157,0xa89074)
  }
  for(const f of [.229,.674]) {
    ventana(g,detalle,W*f,6.093,1.074,1.468,nogal,'visillo',.041,3)
    if(detalle)for(const s of lados)panel(W*f,6.093+s*.194,.14,1.074,.048,nogal)
  }
}

export const retornoRodriguez = { deportesRodriguez, puertasMalva, retornoEntel }
