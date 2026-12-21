import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,hierro,lados,garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const plata=0x9c9ea1, azul=0x7e8a98, vino=0x633537, humo=0xc7c0b2
const rosa=0xac6962, marfil=0xe4cead, guinda=0x874f42

// Hojas enteras con cuarterones y una banderola alta, que en el
// garaje estrecho se abre sobre las dos hojas como una sola pieza.
function carpinteriaSoria(g,detalle,x,b,h,n,c,todo){
  const {panel,box}=g
  const vidrio=h*.176
  if(!detalle){
    panel(x,h/2+.129,.051,b+.173,h+.151,hierro)
    panel(x,(h-vidrio)*.5+.144,.067,b,h-vidrio,c)
    panel(x,h+.146-vidrio*.5,.063,b-.062,vidrio-.033,0xa8aaaf,'cristal')
    return
  }
  const nivel=(h-vidrio-.054)/3
  for(let j=0;j<n;j++){
    const a=x+b*((j+.5)/n-.5)
    for(let k=0;k<3;k++)g.frame(a,.161+(k+.5)*nivel,.121,b/n-.16,nivel-.176,c,.059,.048)
    if(todo||j)box(a-b/n*.5,h+.151-vidrio/2,.097,.039,vidrio,.066,c)
    if(todo)for(let k=0;k<4;k++)panel(a,h-.36+k*.133,.139,b/n-.081,.023,0x4e5559)
  }
  for(const s of lados)box(x+s*.101,1.194,.142,.047,.128,.069,0xad9662)
}

function rosaConDesconchones(g,detalle){
  const {W,H,box,band,panel,r}=g
  const d=.725
  if(!detalle){
    g.mosaico(W/2,H/2,.011,W,H,0xb66f62,'estuco',3.676,3.412)
    band(.255,.318,.027,0x9b9184)
    box(W/2,(H+3.18)*.5,.339,W,H-3.184,.718,rosa)
    band(3.284,.194,.769,0xc99e87)
    band(H-.772,.138,.759,humo)
    band(H-.052,.108,.796,0x7a5943)
    for(const f of [.216,.499,.779]){
      const b=f===.499?1.894:3.132
      box(f*W,5.104,.635,b,3.247,.178,0xe8dabe)
      box(f*W,3.669,.698,b+.181,.137,.156,marfil)
    }
  }else{
    for(let j=0;j<79;j++){
      const x=W*r(),y=H-.142-r()*.537,a=.024+r()*.038
      g.quad([x-a,y,d],[x+.761*a,y-.028,d],[x+.038,y+.072,d],[x-.044,y+.061,d],j%3?humo:guinda)
    }
    cajaLuz(g,W*.443,1.918,.092)
    g.grille(W*.092,1.329,.161,1.115,1.927,.243,hierro)
    for(const f of [.039,.424,.873])box(f*W,H-.872,.742,.054,1.684,.064,vino)
  }
  for(const [f,b,n] of [[.219,1.511,2],[.556,1.54,2],[.845,2.317,3]])
    carpinteriaSoria(g,detalle,W*f,b,2.864,n,vino,false)
  ventana(g,detalle,.363*W,1.723,1.241,1.962,vino,'visillo',.052,4)
  if(detalle)rejas(g,.363*W,1.722,.199,1.248,1.964,hierro)
  for(const f of [.216,.499,.779]){
    const central=f===.499
    const y=central?6.091:5.29,h=central?.948:1.944
    ventana(g,detalle,f*W,y,central?1.681:2.857,h,plata,central?'cristal':'visillo',.747,central?3:5)
    if(detalle&&!central){
      const a=f*W-1.362
      for(let i=0;i<8;i++){
        const x=a+i*.339
        g.line(x,4.299,x+.341,4.636,.911,.017,hierro)
        g.line(x,4.636,x+.341,4.299,.911,.017,hierro)
      }
      g.panel(f*W,4.619,.911,2.804,.027,hierro)
    }
  }
}


function grisEnSoria(g,detalle){
  const {W,H,box,band,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.021,W,H,0xc2bdb3,'estuco',3.033,3.456)
    for(const [h,b,d] of [[3.511,.214,.154],[3.719,.081,.239],[4.163,.171,.226],
      [H-.561,.235,.257],[H-.373,.128,.375],[H-.087,.122,.691]])
      band(h,b,d,h<4.535?0xaca497:humo)
    for(const f of [.037,.514,.968])box(f*W,5.671,.167,.237,3.289,.398,humo)
  }else{
    cajaLuz(g,.555*W,1.729,.136)
    box(W-.116,H/2,.293,.081,H,.089,0x777472)
    garabato(g,.527*W,.607*W,1.109,0x747475,.048)
    for(let j=0;j<2;j++)panel(W/2,3.039+j*.214,.122,W,.024,0x8d877e)
  }
  for(const [f,b,n] of [[.272,W*.411,4],[.774,W*.323,2]]){
    carpinteriaSoria(g,detalle,W*f,b,2.974,n,azul,n===4)
    ventana(g,detalle,.991*f*W,5.517,b*.916,1.614,0x807d71,'cortina',.062,4)
    if(!detalle)box(f*W,4.606,.174,b+.236,.142,.464,cal)
  }
}
export const casasSoriaMontesinos={rosaConDesconchones,grisEnSoria}
