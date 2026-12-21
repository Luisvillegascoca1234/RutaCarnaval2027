import { random } from './path'
import { pretil, sillares } from './piezasConchupata'
import { seccionesCuesta, sueloCuesta } from './pisoCuesta'

const {sin,cos,PI}=Math
const tierra=0x816a4c, seco=0x896645, gris=0x938f7d
const verdes=[0x505937,0x818552,0x9a9b62,0x697246,0x535f3c,0x748458]

function agave(g,x,h,d,t,r){
  for(let k=0;k<15;k++){
    const a=k*2.401+r()*.336,b=(k+.72)/15
    const u=t*(1.326-.768*b)*(.926+.212*r()),v=t*(.59+1.239*b)*(.883+.17*r())
    const tono=verdes[Math.floor(r()*verdes.length)]
    const p=(s,y,w)=>[x+u*s*cos(a)-w*sin(a),h+v*y,d+u*s*sin(a)+w*cos(a)]
    const pie=p(0,-.084,0),c=p(.471,.744,.021)
    const l=p(.459,.715,-.129),q=p(.459,.715,.124)
    const punta=p(1,b<.281?-.441:b<.523?.434:1.089,0)
    g.paño(pie,l,c,pie,tono)
    g.paño(pie,c,q,pie,verdes[(k+1)%6])
    g.paño(l,punta,c,l,tono)
    g.paño(c,punta,q,c,0x899360)
  }
}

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

const borde=[[-15.517,-26.738,9.087],[-13.69,-22.724,9.241],[-12.408,-20.62,9.477],
  [-11.176,-17.93,9.714],[-9.495,-14.265,10.092],[-6.891,-8.89,10.756],
  [-3.507,-2.494,12.019],[-.237,3.482,13.314]]
const matas=[[-11.847,-10.91,10.292],[-6.835,-5.217,11.025]]
export function jardinPlata(g){
  const r=random(20331)
  for(let i=1;i<borde.length;i++){
    const a=borde[i-1],b=borde[i],h=b[2]
    sillares(g,a,b,6.772,h,3557+i,false,.342)
    pretil(g,[a[0]-.137,h+.041,a[1]],[b[0]-.137,h+.041,b[1]],.298,.108,gris)
    g.paño([a[0],h,a[1]],[a[0]-3.209,h,a[1]],[b[0]-3.209,h,b[1]],[b[0],h,b[1]],tierra)
    const n=Math.ceil((b[1]-a[1])/.956)
    if(i<=5)for(let j=0;j<n;j++){
      const t=(j+.533)/n
      agave(g,a[0]+(b[0]-a[0])*t-.627,h,a[1]+(b[1]-a[1])*t,.761+.266*r(),r)
    }
  }
  for(const [x,d,y] of matas){
    for(let i=0;i<8;i++){
      const a=i*PI/4,u=x+.954*cos(a),v=d+.981*sin(a)
      g.viga([x,y-1,d],[u,y+1.321,v],.071,seco)
      g.globo(u,y+.762+r(),v,.935,verdes[i%6],1.127)
    }
  }
  flor(g,-12.713,9.429,-18.506,6.921,r)
  flor(g,-9.843,10.176,-13.747,7.536,r)
  for(let i=7;i<seccionesCuesta.length;i++){
    const suelo=([z,x,,y])=>[x-.146,sueloCuesta(x,z)+y+.367,z]
    const p=suelo(seccionesCuesta[i-1]),q=suelo(seccionesCuesta[i])
    pretil(g,p,q,.359,4.666,0xae9982)
    pretil(g,p,q,.389,.117,0xdfcba9)
  }
}
