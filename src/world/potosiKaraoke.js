import { cal, hierro, lados, garabato } from './potosiNorteCasas'
import { colgante, guarda } from './potosiCasas'
import { desconchon } from './potosiNorteLiraOeste'

const hormigon=0xb0a99c, oscuro=0x746858, granito=0x956f5f, borde=0xd0c5a6
const franja=0x8d3f31, rojo=0xb83933, madera=0x735038, azul=0x252c44

export function sinAparcar(g,x,y,d,r){
  g.ring(x,y,d,0,0,r,0xe8e2c9,22)
  g.label('E',x,y,d+.01,r*1.106,r*1.317,hierro)
  g.ring(x,y,d+.014,r-.046,r*.997-.046,.046,0x953127,22)
  g.line(x-r*.688,y-r*.686,x+r*.688,y+r*.686,d+.02,.074,0x953127)
}

function aves(g,x,y,d){
  const verde=0x378957, pico=0xeb9c4b
  g.ring(x,y,d,0,0,.13,verde)
  g.ring(x+.05,y+.126,d,0,0,.092,verde)
  g.ring(x+.085,y+.143,d+.009,0,0,.022,hierro)
  g.quad([x+.101,y+.115,d+.014],[x+.169,y+.106,d+.014],[x+.226,y+.125,d+.014],[x+.142,y+.161,d+.014],pico)
  g.line(x-.064,y-.038,x-.221,y+.065,d+.011,.067,verde)
  g.line(x-.078,y-.044,x-.201,y-.019,d+.012,.054,verde)
  for(const s of lados){
    g.line(x+s*.076,y-.063,x+s*.134,y-.172,d,.04,pico)
    g.line(x+s*.103,y-.17,x+s*.18,y-.156,d,.035,pico)
    g.ring(x+s*.209,y+.105,d,0,0,.019,hierro)
    g.line(x+s*.209,y+.105,x+s*.209,y+.185,d,.013,hierro)
    g.line(x+s*.209,y+.185,x+s*.209+.045,y+.164,d,.016,hierro)
  }
}

// Losas a dos vuelos. Las tablas de madera bajo la calamina y los huecos
// superiores interrumpen el ritmo de los antepechos de hormigón crudo.
function pisoKaraoke(g,detalle,x,b,d,i){
  const {H,box,panel}=g
  const tonos=[0x995c3d,0xb9996d,0xcebc95,0x826854,0xa59b8a,0x8d3331,0x633e46]
  const fondo=i%2?.115:0
  if(!detalle){
    box(x,6.007,d/2,b,5.565,d,hormigon)
    panel(x,6.008,d+.007,b,5.554,hormigon,'cemento')
    panel(x,9.125,d+.013,b,.781,0xe7b29b,'ladrillo')
    panel(x,9.744,d+.009,b,.397,0x483429)
    box(x,H-.119+fondo,(d+.581)/2,b,.234,d+.663,hormigon)
    box(x-b/2+.08,9.687,d/2,.15,1.041,d+.088,hormigon)
    box(x,8.517,d+.069,b,.438,.144,0x9d9586)
  }else{
    const n=Math.round(b/.311)
    for(let k=0;k<n;k++)box(x+b*((k+.5)/n-.5),H-.247+fondo,(d+.563)/2,b/n-.014,.053,d+.529,[0x785341,0x92604c,0x985438][k%3])
    for(let k=0;k<5;k++)desconchon(g,x+(g.r()-.5)*(b-.426),5.31+g.r()*.323,.147+.172*g.r(),.113+.222*g.r(),d+.032,0x958d7e)
    box(x,8.581,d+.129,.058,.05,.459,borde,-.183)
  }
  for(let k=0;k<2;k++){
    const y=k?7.681:5.237,h=k?1.132:1.178
    if(!detalle){
      panel(x,y,d+.033,b-.119,h,0x5b5150)
      const n=Math.max(4,Math.round(b/.818))
      for(let j=0;j<n;j++){
        const t=x+(b-.143)*((j+.5)/n-.5)
        const tinta=!k&&i===1?0x94312a:tonos[(2*i+Math.floor(j/3)+4*k)%tonos.length]
        panel(t,y,d+.047,(b-.143)/n-.013,h-.08,tinta)
        panel(t,y+h*.348,d+.048,(b-.143)/n-.013,h*.231,k?0x644445:0x927b69)
      }
      box(x,y-h/2-.019,d+.066,b+.036,.058,.151,borde)
    }else{
      for(let j=1;j<8;j++){
        const t=x+(b-.096)*(j/8-.5)
        box(t,y,d+.067,.021,h,.021,0x55483e)
      }
    }
  }
}

function karaokeUno(g,detalle){
  const {W,box,panel,label}=g
  const puntos=[0,.124,.259,.384,.503,.628,.744,.843,1]
  if(!detalle){
    panel(W/2,1.689,.024,W,3.172,granito,'baldosa')
    box(W/2,3.214,.145,W,.367,.374,0xd1c8ae)
  }
  const ventanas=[0,.245,.497,.753,1]
  for(let i=0;i<4;i++){
    const a=ventanas[i]*W,z=ventanas[i+1]*W
    pisoKaraoke(g,detalle,(a+z)/2,z-a,i%2?.918:.371,i)
  }
  const tipos=['porton','cristal','cortinaMetal','afiches','libros','oficina','madera','metal']
  for(let i=0;i<8;i++){
    const a=puntos[i]*W,z=puntos[i+1]*W,b=z-a-(i===7?.261:.411),x=(a+z)/2
    if(!detalle){
      box(a+.049,1.612,.087,.347,2.961,.207,granito)
      panel(a+.049,1.611,.199,.328,2.95,0xa5887a,'baldosa')
      panel(x,1.577,.051,b,2.815,i===7?0xe18f37:i===6?0xd64939:0xceb7a6,tipos[i])
    }
    if(!detalle)continue
    const c=i>0&&i<3||i===7?hierro:0x733932
    const n=Math.ceil(b/.166)
    for(let j=0;j<=n;j++){
      const t=x+b*(j/n-.5)
      box(t,1.581,.128,.026,2.837,.037,c)
      if(j<n&&i!==7)for(const s of lados){
        for(const y of [.806,2.176])g.line(t,y+.147*s,t+b/n,y-.147*s,.151,.019,c)
      }
    }
    box(x,2.325,.142,b,.044,.057,c)
    if(i===1||i===4)panel(a+.037,1.734,.216,.526,.621,0xe3cbbe,'afiches')
    if(i===3){
      panel(x,2.824,.167,b,.282,0xc78260)
      label('JUNIOR',x,2.824,.184,b-.154,.178,hierro)
      panel(z,2.754,.216,.283,.242,cal)
      label('318',z,2.754,.229,.241,.151,hierro)
    }
    if(i===6)box(x,2.821,.117,b+.197,.527,.181,0xd1ccc3)
    if(i===7){
      sinAparcar(g,x,1.769,.096,.588)
      label('PALACE HOTEL',x,2.707,.076,b-.291,.243,hierro)
      label('NO ESTACIONAR',x,.829,.092,b-.551,.117,hierro)
      panel(x+.357,1.568,.182,.314,.224,cal)
      label('5957',x+.357,1.562,.197,.264,.146,madera)
    }
  }
  if(!detalle)return
  garabato(g,.069,.84,1.609,franja,.233)
  colgante(g,W*.236,5.189,.887,2.813,cal,(f,x,y,d)=>{
    for(const [i,l] of [...'KARAOKE'].entries())f.label(l,x+(i%2?.139:-.14),y+1.209-i*.246,d,.18,.217,rojo)
    aves(f,x,y-.649,d+.011)
    f.label('1, 2, 3',x,y-1.138,d,.66,.221,rojo)
  },.986)
  colgante(g,W*.741,4.211,2.127,1.013,azul,(f,x,y,d)=>{
    f.label('VIDEO KARAOKE',x-.101,y+.323,d,1.684,.133,cal)
    guarda(f,'S’tragos',x,y+.007,d+.008,1.954,.265,rojo,0x7687ae)
    f.label('DISCOTECA',x+.224,y-.33,d,1.413,.149,cal)
  },1.037)
  for(const a of [.167,.498,.949])box(W*a,3.719,1.063,.349,.184,.147,cal,-.419)
}

export const casasKaraoke={karaokeUno}
