import { random } from './path'
import { pretil, sillares } from './piezasConchupata'
import { nivelCuesta, seccionesCuesta } from './pisoCuesta'

const {sin,cos,PI}=Math
const tierra=0x816a4c, seco=0x896645, gris=0x938f7d

function flor(g,x,y,d,h,r){
  const centro=t=>[x+.047*h*t,y+h*t,d+.094*h*t]
  g.viga(centro(-.1),centro(1),.116,seco)
  for(let i=0;i<14;i++){
    const a=i*2.41,b=.371+i*.046,l=(1.45-b)*.96
    const p=centro(b),q=[p[0]+l*cos(a),p[1]+.121,p[2]+l*sin(a)]
    g.viga(p,q,.044,seco)
    for(let j=-2;j<=2;j++){
      const t=.135+j*.013+r()*.151
      const m=[q[0]+.068*j,q[1]+t,q[2]+.084*j]
      g.viga(q,m,.021,tierra)
      g.globo(...m,.068,seco,.105)
    }
  }
}

const borde=[[-15.517,-26.738,12.18],[-13.69,-22.724,12.27],[-12.408,-20.62,12.39],
  [-11.176,-17.93,12.53],[-9.495,-14.265,12.76],[-6.891,-8.89,13.02],
  [-3.507,-2.494,13.43],[-.237,3.482,14.11]]
const matas=[[-11.847,-10.91,12.66],[-6.835,-5.217,12.94]]
export function jardinPlata(g){
  const r=random(20331)
  for(let i=1;i<borde.length;i++){
    const a=borde[i-1],b=borde[i],h=b[2]
    sillares(g,a,b,9.71,h,3557+i,false,.342)
    pretil(g,[a[0]-.137,h+.041,a[1]],[b[0]-.137,h+.041,b[1]],.298,.108,gris)
    g.verde.lecho([[a[0]-.28,h+.03,a[1]],[b[0]-.28,h+.03,b[1]]],[[a[0]-3.2,h+.03,a[1]],[b[0]-3.2,h+.03,b[1]]],{desgaste:.7,seco:.85,maleza:.1,hunde:.01,secano:true})
    const n=Math.ceil((b[1]-a[1])/.956)
    if(i<=5)for(let j=0;j<n;j++){
      const t=(j+.533)/n
      g.verde.agave(a[0]+(b[0]-a[0])*t-.627,h-.02,a[1]+(b[1]-a[1])*t,.76+.34*r())
    }
  }
  for(const [x,d,y] of matas){
    for(let i=0;i<8;i++){
      const a=i*PI/4,u=x+.954*cos(a),v=d+.981*sin(a)
      if(i%2)g.verde.vaso(u,y-.05,v,1.5+.8*r())
      else g.verde.mata(u,y,v,.8+.4*r(),{paja:i%4>0})
    }
  }
  flor(g,-12.713,12.36,-18.506,6.921,r)
  flor(g,-9.843,12.67,-13.747,7.536,r)
  for(let i=7;i<seccionesCuesta.length;i++){
    const suelo=([z,x])=>[x-.146,nivelCuesta(x,z)+.367,z]
    const p=suelo(seccionesCuesta[i-1]),q=suelo(seccionesCuesta[i])
    pretil(g,p,q,.359,4.666,0xae9982)
    pretil(g,p,q,.389,.117,0xdfcba9)
  }
}
