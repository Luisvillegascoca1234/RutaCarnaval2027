import { arranque, rasanteFaro, surFaro, esteFaro } from './pisoConchupata'
import { barrera, cal, dividir, hierro, pretil, rojo } from './piezasConchupata'

// Reja 554405101. Un acceso a las gradas y otro a la calzada
// peatonal. Sólo hay malla entre los postes de los paños fijos.
const s=d=>32.824+.043*(d-arranque)
const paños=[[arranque,15.522],[18.55,20.576],[24.434,surFaro(33.32)]]
const extremos=[[esteFaro(arranque-.0001),arranque],[esteFaro(arranque),arranque]]

export function limitesReja(disco){
  barrera(disco,...extremos,.298)
  for(const [a,b] of paños)barrera(disco,[s(a),a],[s(b),b],.24)
}

export function rejaPlata(g){
  const pt=(d,h)=>[s(d),rasanteFaro(s(d),d)+h,d]
  for(const [a,b] of paños){
    const n=Math.ceil((b-a)/.187)
    for(const h of [.201,1.035,1.971])g.viga(pt(a,h),pt(b,h),.048,hierro)
    for(const d of [a,b]){
      const [x,y]=pt(d,0)
      g.caja(x,y+1.036,d,.105,2.072,.106,hierro)
      g.caja(x,y+.107,d,.219,.297,.213,0x928977)
      g.globo(x,y+2.077,d,.072,0xae9365)
    }
    const m=9
    for(let i=0;i<n;i++){
      const l=a+(b-a)*i/n,r=a+(b-a)*(i+1)/n
      for(let j=0;j<m;j++){
        const y=.213+j*.194
        // Cintas planas para las dos diagonales del rombo.
        for(const [u,t] of [[l,r],[r,l]])
          g.paño(pt(u,y),pt(t,y+.194),pt(t,y+.21),pt(u,y+.016),0x535951)
      }
    }
  }
  for(const [a,b] of [[15.522,18.55],[20.576,24.434]]){
    for(const d of [a,b])g.viga(pt(d,2.822),pt(d,1.779),.087,hierro)
    g.viga(pt(a,2.822),pt(b,2.822),.09,hierro)
    g.viga(pt(a,2.426),pt(b,2.426),.053,hierro)
    dividir([0,a],[0,b],.223,(_,d)=>g.viga(pt(d,2.421),pt(d,2.827),.033,hierro))
  }
  const p=(x,h)=>[x,rasanteFaro(x,arranque)+h,arranque]
  for(const [y,c,h,w] of [[.48,rojo,1.228,.34],[.555,cal,.082,.39]])
    pretil(g,p(extremos[0][0],y),p(extremos[1][0],y),w,h,c)
}
