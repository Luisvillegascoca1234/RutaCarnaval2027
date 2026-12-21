import { cal,garabato,hierro,lados } from './potosiNorteCasas'
import { cajaLuz } from './potosiCasas'

const verde=0x667365, gris=0x8f9184, ocre=0x977457, barro=0xa88b74

// La chapa baja se sigue por los dos lados de la esquina. Sobre ella
// quedan tablones sin desmontar y un muro de ladrillo a medio levantar.
function cercoConAfiches(g,detalle){
  const {W,box,panel,p,r}=g
  const b=p.esquina?W:W-2.246, d=p.esquina?0:2.246
  if(!detalle){
    box(W/2,.164,-3.178,W,.214,6.534,0x987e68)
    box(d+b/2,1.036,-.105,b,1.854,.19,verde)
    box(d+b/2,1.89,-.052,b,.119,.146,gris)
    if(!p.esquina){
      box(.932,1.631,-.13,2.556,3.054,.342,barro)
      g.mosaico(1.104,1.653,.062,2.227,3.079,0xc7aba1,'ladrillo',1.864,1.437)
      panel(1.164,1.352,.087,1.108,2.377,0x984d48,'madera')
      for(const s of lados)box(1.164+s*.624,1.378,.086,.131,2.488,.208,ocre)
      box(1.164,2.563,.073,1.483,.168,.229,0x805a42,.066)
      box(W*.529,2.421,-5.722,W*.973,4.84,.187,barro)
      g.mosaico(W*.529,2.432,-5.607,W*.977,4.627,0xea9773,'ladrillo',2.135,1.384)
      for(let i=0;i<4;i++)box(2.44+1.871*i,2.319,-5.491,.193,4.432,.216,0xb6a392)
    }
    const n=Math.round(b/1.918)
    for(let j=0;j<n;j++){
      const x=d+(j+.5)*b/n
      if(j%2)panel(x,1.937,.039,b/n,1.098,gris,'metal')
      panel(x,1.234,.056,b/n-.072,1.187,j%2?0xdbded7:0xc4c3b7,'afiches')
    }
    return
  }
  const n=Math.round(b/.145)
  for(let j=0;j<n;j++){
    const x=d+b*(j+.5)/n
    panel(x,1.067,.066,.018,1.782,j%3?0x8b9388:0xa3a194)
    if(j%9===0){
      box(x,1.454,-.152,.117,2.62,.129,ocre)
      box(x,1.331,-.871,.063,3.029,.156,0x825e43,.556)
    }
    if(j%2===0)panel(x,.72+r()*.946,.079,.133+r()*.2,.096+r()*.319,j%4?0xd5d1c8:0xbdbeb9)
    if(j%7===0){
      const a=.101+.166*r()
      box(x,a/2+.098,.183,a*1.68,a,.238,barro,.41*r())
    }
  }
  if(p.esquina){
    garabato(g,.71,.963*W,.417,0xd1cab8,.088)
    box(.193,1.957,-.127,.162,3.984,.14,cal,.148)
  }else{
    cajaLuz(g,.337,1.976,.161)
    box(.952,2.212,.129,.051,.202,.091,hierro)
  }
}
export const cerramientoDeMontesinos={cercoConAfiches}
