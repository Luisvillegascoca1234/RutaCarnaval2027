import { ventana } from './carpinteria'
import { rejas } from './edificiosPagador'
import { cal,lados,puertaVieja } from './octubreNortePiezas'
import { zocalo,vano,garabato } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const vino=0x874537,madera=0x6a3e35,acero=0x62605a
const piedra=0xb1a899,piedraClara=0xd8cbb8, rosa=0xceac9a

// La pared clara ocupa los dos pequeños cambios de alineación. Cada
// cortina se queda a su lado del quiebro, sin cruzar la acera.
function cortinasVino(g,detalle){
  const {W,H,band,p,panel}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.013,W,H,0xe8dccd,'estuco',4.016,3.109)
    zocalo(g,.571,0xa09b92)
    band(H,.113,.181,0xb5b7ad)
    band(H-.278,.168,.107,0xcabfa7)
  }
  if(p.ventana){
    const x=W*.759
    ventana(g,detalle,x,1.883,1.337,1.409,madera,'visillo',.05,3)
    if(detalle){
      g.grille(x,1.883,.179,1.351,1.415,.217,acero)
      garabato(g,.066*W,.411*W,.945,0x8a3834,.043)
    }
  }else if(p.puerta){
    vano(g,detalle,W*.419,1.094,2.606,madera,'madera',0x995746)
    if(detalle)g.grille(.883*W,.666,.077,.412,.483,.15,acero)
  }else{
    const a=p.primera?W*.521:W*.37
    vano(g,detalle,a,1.418,2.647,0x836251,'cortinaMetal',p.primera?0xbc5b48:0xa66257)
    if(detalle){
      for(let j=0;j<17;j++)panel(a,.273+j*.144,.091,1.368,.034,j%3?0x94584a:0x966058)
      if(!p.primera){
        garabato(g,.583*W,.932*W,1.222,0x6b6965,.056)
        garabato(g,.596*W,.89*W,1.742,0x84594e,.053)
        garabato(g,a-.603,a+.674,1.622,0xd2d2c5,.105)
      }
    }
  }
}

function portonAzulMontesinos(g,detalle){
  const {W,H,box,panel,r}=g
  if(!detalle){
    g.mosaico(W/2,H/2,.019,W,H,0xefe0d8,'estuco',4.315,3.671)
    zocalo(g,2.874,0xb6a79c,'piedra',.025)
    panel(W/2,4.94,.026,W,1.687,0xb48574,'estuco')
    g.band(H-.081,.146,.126,0xb4775e)
  }else{
    for(let j=1;j<6;j++){
      panel(W/2,.118+.494*j,.031,W,.023,0xb38b82)
      for(let a=.51*(j%2+1);a<W;a+=1.089)panel(a,.377+.494*j,.037,.019,.483,0xbf9488)
    }
    for(const [a,b] of [[.016,.328],[.674,.997]]){
      const n=16
      // Escalones de adobe en el revoque desprendido del parapeto.
      for(let j=0;j<n;j++){
        const z=(b-a)*W/n, x=W*a+z*(j+.5)
        const h=.173+.093*Math.round((a<.1?n-1-j:j)*1.159+r()*2)
        g.mosaico(x,H-.139-h/2,.038,z+.002,h,0xbba994,'ladrillo',2.589,1.49)
      }
    }
    cajaLuz(g,W*.936,1.18,.082)
    garabato(g,W*.482,W*.677,1.086,0x6f6763,.049)
  }
  vano(g,detalle,W*.097,1.036,2.574,madera,'madera',0x765454,.059)
  vano(g,detalle,W*.478,1.242,2.682,madera,'madera',0x804944,.059)
  vano(g,detalle,W*.824,W*.266,2.617,0x384f61,'porton',0x306187,.074)
  ventana(g,detalle,W*.28,2.014,1.542,1.105,vino,'cortina',.071,3)
  if(detalle){
    rejas(g,W*.28,2.014,.19,1.542,1.096,0xba8172)
    for(let j=-5;j<=5;j++)box(W*(.823+j*.023),1.47,.111,.033,2.584,.043,0x295776)
    for(const s of lados)panel(W*(.825+.062*s),2.423,.146,.197,.243,cal,'afiches')
  }
  for(const [f,u,n] of [[.223,.305,6],[.477,.097,2],[.808,.231,4]]){
    const x=W*f
    ventana(g,detalle,x,4.969,u*W,1.34,madera,'visillo',.051,n)
    if(detalle)panel(x,4.994,.156,u*W,.064,madera)
  }
}

// Falso ático escalonado con dos machones por encima de la cornisa.
// La puerta central y los cuatro paños de visillo son un único frente.
function escalonesDeCantera(g,detalle){
  const {W,H,panel,box}=g
  const a=W*.502,b=W*.215
  if(!detalle){
    g.mosaico(W/2,H/2,.012,W,H,0xbfb29d,'estuco',3.961,3.623)
    zocalo(g,.991,0x94816d,'piedra',.017)
    box(a,H/2+.133,.059,b,H+.266,.135,0xa69983)
    for(const [h,d] of [[3.321,.106],[3.496,.135],[3.947,.094],[H-.136,.227]]){
      box(W/2,h,d*.5,W,.114,d,0xae9c83)
      box(a,h+.052,.122,b,.172,d+.207,piedra)
    }
    for(const s of lados){
      box(a+s*b*.574,2.513,.059,.492,5.053,.178,0xb9a78d)
      box(a+s*b*.574,5.063,.148,.596,.155,.322,piedraClara)
    }
    box(a,H+.244,.109,b+.723,.111,.249,0xa69376)
  }else{
    cajaLuz(g,a+.978,1.187,.17)
    cajaLuz(g,a-1.117,.761,.169)
    for(let j=1;j<5;j++)panel(W/2,.18+j*.189,.047,W,.017,0x867260)
    for(const f of [.164,.712,.93]){
      panel(W*f,.612,.069,.476,.277,0x453e3a)
      g.grille(W*f,.612,.079,.466,.278,.107,acero)
    }
    garabato(g,.113*W,.372*W,1.297,0x806653,.061)
    garabato(g,.66*W,.854*W,1.323,0x746e62,.066)
  }
  puertaVieja(g,detalle,a,1.473,2.997,0x4d332d,.206,4)
  for(const f of [.088,.287,.706,.913]){
    const x=f*W
    ventana(g,detalle,x,2.573,1.568,1.089,0x856859,'visillo',.067,3)
    if(!detalle)for(const s of lados)box(x,2.573+s*.641,.118,1.841,.119,.247,0xab9676)
    else{
      panel(x,2.808,.178,1.555,.058,madera)
      for(const s of lados)panel(x+s*.306,2.566,.179,.057,1.091,rosa)
    }
  }
}
export const dintelesMontecinos={cortinasVino,portonAzulMontesinos,escalonesDeCantera}
