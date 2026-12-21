import { cal, hierro, caseta, garabato, lados, zocalo } from './potosiNorteCasas'
import { ventana } from './carpinteria'
import { puertaVieja } from './octubreNortePiezas'
import { cajaLuz } from './potosiCasas'
import { calamina, prohibido } from './rodriguezPiezas'

const masilla=0xd8d1ba, bronce=0x6f513e, caoba=0x764534, musgo=0x5f7152
const caliza=0xd7c8af, sombra=0x615243, arena=0xb2997c, grafito=0x656259

function dintelesHerrera(g,detalle){
  const {W,H,box,panel,r}=g
  calamina(g,detalle,0xab8078,0xc49b89,4.779,1.321,.564)
  if(!detalle){
    g.mosaico(W/2,H/2,.008,W,H,0xdcc7a7,'estuco',2.519,2.127)
    zocalo(g,.69,0x927b62,'cemento',.017)
    for(const f of [.223,.564]){
      const x=W*f
      box(x,H-.969,.066,.43,.349,.173,arena)
      panel(x,H-.969,.163,.364,.284,caliza,'cemento')
      g.ring(x,H-.969,.182,0,0,.067,sombra)
    }
  }else{
    for(let j=0;j<31;j++){
      const x=.064+r()*(W-.13),y=r()*.883+.21
      g.line(x,y,x+.17*r(),y+.214*r(),.027,.074+r()*.126,j%2?0x9b7957:0xc1a076)
    }
    garabato(g,.313*W,.461*W,1.574,0x736454,.049)
    garabato(g,.638*W,.796*W,1.348,0x55473b,.054)
    panel(W*.087,3.133,.076,1.182,.739,musgo)
    panel(W*.087,3.371,.083,1.118,.184,caliza)
    for(let i=0;i<4;i++)panel(W*.086,2.899+i*.101,.087,.723+.341*r(),.031,0xeddcb3)
    for(const s of lados){
      g.line(W*.704,1.154+s*.35,W*.764,1.367+s*.39,.069,.14,0x393739)
    }
  }
  for(const f of [.212,.559]){
    const x=W*f
    ventana(g,detalle,x,1.967,1.131,1.892,bronce,'cortina',.048,2)
    if(!detalle){
      g.frame(x,1.967,.256,1.173,1.989,caliza,.224,.288)
      box(x,3.202,.147,1.79,.113,.332,masilla)
      box(x,3.306,.164,1.892,.077,.379,caliza)
    }else{
      for(let j=0;j<6;j++)panel(x,1.157+j*.327,.165,1.143,.029,grafito)
      for(const s of lados)panel(x+s*.261,1.936,.182,.033,1.829,bronce)
      for(const s of lados)box(x+s*.761,1.981,.168,.022,2.286,.196,masilla)
    }
  }
  puertaVieja(g,detalle,W*.889,1.052,2.632,caoba,.072,2)
  if(detalle)panel(W*.886,3.013,.082,.221,.119,bronce)
  caseta(g,detalle,W*.082,.789,W*.159,0x716e64)
}

// Fachada con juntas blancas que se desplazan media pieza en cada
// hilada. Las aberturas se reparten a ambos lados de la escalera.
function juntasHerrera(g,detalle){
  const {W,H,panel,box,band,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.015,W,H,0xc5a68f,'estuco',2.453,2.177)
    zocalo(g,1.006,0x897967,'cemento',.022)
    for(const y of [3.193,6.624,H-.561])band(y,.424,.123,masilla)
    band(H-.054,.12,.229,0x9a8c79)
  }else{
    const n=Math.ceil(H/.427),m=Math.ceil(W/.477)
    const c=[0xb69c88,0xbda28c,0xb39a87,0xb29982,0xbda38d]
    panel(W/2,H/2,.031,W,H,0xe5d7c1)
    for(let j=0;j<n;j++){
      const h=H/n,y=h*(j+.5)
      for(let i=0;i<m+(j%2);i++){
        const a=Math.max(0,W*(i-(j%2)*.5)/m),b=Math.min(W,a+(i===0&&j%2?.5:1)*W/m)
        const color=y<1.13?0x96806b:c[Math.floor(r()*c.length)]
        panel((a+b)/2,y,.038,b-a-.024,h-.024,color,'estuco')
      }
    }
    for(const f of [.393,.716]){
      g.line(f*W,H-.37,f*W+.047,6.38,.158,.021,grafito)
      g.line(f*W+.047,6.38,(f-.03)*W,6.042,.158,.022,grafito)
    }
    box(.606*W,5.807,.141,.056,H-.623,.068,0x938070)
    for(let i=0;i<49;i++){
      const a=.176*W+r()*1.757
      panel(a,3.143+r()*.252,.138,.023,.043,0x72584a)
    }
  }
  for(const [i,f] of [.118,.317,.511,.704,.886].entries()){
    const x=W*f,b=i===2?1.206:1.796
    for(const y of [5.579,8.861]){
      ventana(g,detalle,x,y,b,1.519,masilla,'visillo',.078,i===2?2:3)
      if(detalle){
        panel(x,y-.233,.17,b,.047,masilla)
        box(x,y-.847,.148,b+.289,.118,.337,arena)
        for(const s of lados)panel(x+s*b*.166,y,.165,.039,1.506,cal)
      }
    }
    if(i===0||i===4){
      ventana(g,detalle,x,2.077,b,1.682,masilla,'visillo',.079,3)
      if(detalle){
        g.frame(x,2.077,.214,b,1.681,masilla,.06,.094)
        for(let k=0;k<=5;k++)panel(x+b*(k/5-.5),2.081,.239,.031,1.657,masilla)
        for(let j=0;j<3;j++){
          const t=1.553+j*.518
          panel(x,t,.241,b,.035,masilla)
          for(let k=1;k<5;k++){
            const a=x+b*(k/5-.5)
            for(const s of lados)g.line(a-.143,t-s*.141,a+.143,t+s*.142,.254,.023,masilla)
          }
        }
      }
    }else{
      const w=i===2?2.097:1.576
      if(!detalle){
        panel(x,1.581,.094,w+.092,2.834,0x887865)
        box(x,1.579,.113,w,2.773,.073,0xd8cdb1)
      }else{
        panel(x,1.593,.179,.033,2.763,0x887765)
        for(const s of lados){
          const a=x+s*w*.249
          for(const y of [.767,2.092]){
            g.frame(a,y,.193,w*.364,1.072,masilla,.051,.043)
          }
          g.ring(x+s*.138,1.442,.208,0,0,.034,bronce)
        }
        if(i===2)prohibido(g,x-w*.227,2.559,.209)
      }
    }
  }
}

function turquesaHerrera(g,detalle){
  const {W,H,panel,box,band}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,g.p.color,'estuco',1.851,2.552)
    band(H-.052,.11,.183,caliza)
    zocalo(g,1.112,0x97866b,'piedra',.023)
    box(.15,H/2,.083,.119,H,.149,caliza)
  }else{
    cajaLuz(g,W*.604,.874,.089)
    g.ring(W*.384,3.331,.077,0,0,.109,0x7a6b46)
    panel(W*.457,5.759,.068,.034,.574,caliza)
    panel(W*.457,5.868,.072,.133,.041,caliza)
  }
  puertaVieja(g,detalle,W*.282,W*.357,2.578,0xbab499,.074)
  for(const [f,y] of [[.289,5.449],[.736,5.449],[.741,2.053]]){
    const x=W*f
    ventana(g,detalle,x,y,1.342,1.369,masilla,'visillo',.082,2)
    if(!detalle)g.frame(x,y,.165,1.448,1.476,cal,.104,.145)
    else panel(x,y-.235,.171,1.324,.039,masilla)
  }
}

export const granitoHerrera={dintelesHerrera,juntasHerrera,turquesaHerrera}
