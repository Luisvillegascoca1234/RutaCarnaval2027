import { cajaLuz, chapas } from './potosiCasas'
import { cal, garabato, lados } from './potosiNorteCasas'
import { puertaVieja } from './octubreNortePiezas'

const barro=0xa26c51, madera=0x6e4838, tierra=0x97775e, cemento=0xb3a58f

// El tapial medianero de la casa de los cinco arcos quedó expuesto.
// Sólo las dos puntas del cierre son de ladrillo, con chapa en medio.
function solarDeLosArcos(g,detalle){
  const {W,H,box,panel}=g
  const a=.159*W,b=.752*W
  chapas(g,detalle,a,b,2.567,.026)
  if(!detalle){
    box(W/2,.106,-4.376,W,.154,8.738,tierra)
    box(W/2,1.975,-8.619,W,3.95,.468,barro)
    g.mosaico(W/2,1.984,-8.376,W,3.961,0xebbb9e,'ladrillo',2.787,1.651)
    box(.316*W,1.288,-6.12,.621*W,2.576,.381,0xac8767)
    box(.728*W,1.801,-7.211,.519*W,3.602,1.796,0x9f8265)
    for(const [x,y] of [[0,a],[b,W]]){
      box((x+y)/2,H/2,-.081,y-x,H,.198,barro)
      g.mosaico((x+y)/2,H/2,.034,y-x,H,0xefaa84,'ladrillo',2.111,1.284)
    }
    for(const f of [a,b])box(f,1.322,.033,.125,2.641,.103,cemento)
    const t=g.plano(W,-.012,W,-8.773)
    t.mosaico(t.W/2,4.226,-.045,t.W,8.341,0xb2926f,'estuco',2.112,1.749)
    box(W-.206,4.028,-.146,.321,8.057,.331,0x9f7b5f)
    box(W*.42,1.964,-.174,W*.603,.159,.134,madera)
  }else{
    garabato(g,.773*W,.974*W,1.416,0x714b37,.049)
    for(const f of [.236,.494,.683]){
      const x=W*f
      panel(x,1.867,.063,.756,.385,0x806e58)
      panel(x,1.878,.072,.711,.346,0xceba9b,'afiches')
    }
    const t=g.plano(W,-.012,W,-8.773)
    for(let j=0;j<5;j++)t.box(1.027+1.479*j,5.444,-.759,.128,.127,1.498,madera)
    for(let j=0;j<12;j++){
      const x=g.r()*t.W,y=2.89+g.r()*4.671
      t.line(x,y,x-.053,y-.377,-.061,.024,tierra)
      t.line(x-.053,y-.377,x+.123,y-.863,-.061,.019,tierra)
    }
    for(let j=0;j<27;j++){
      const x=.306+(W-.612)*g.r(),z=-3.662-g.r()*2.109
      box(x,.246+g.r()*.598,z,.437,.276,.542,j%2?barro:tierra,g.r()*.717)
    }
  }
}

// Al frente, el antiguo mostrador conserva el hueco de madera, relleno
// de carteles, y una puerta estrecha. Sobre él se ve el patio sin techo.
function portadaSinTecho(g,detalle){
  const {W,H,box,panel,band}=g
  const x=.296*W,b=.446*W,u=.783*W
  if(!detalle){
    box(W/2,.117,-2.83,W,.15,5.739,0x8d7863)
    box(W/2,2.221,-5.118,W,4.442,.765,0x927259)
    box(.085,3.763,-2.551,.173,7.526,4.614,barro)
    const pared=g.plano(.182,-4.843,.182,-.184)
    pared.mosaico(pared.W/2,3.774,.012,pared.W,7.523,0xdb9b7c,'ladrillo',2.124,1.527)
    g.mosaico(W/2,2.198,-4.716,W,4.396,0x9c8363,'estuco',1.896,1.132)
    box(W/2,H/2,-.177,W,H,.379,0xb8a68c)
    g.mosaico(W*.5,H*.5,.025,W,H,0xe4cfb4,'estuco',2.12,1.757)
    panel(x,1.777,.045,b,1.843,0xb38d80,'afiches')
    panel(.94*W,1.644,.046,W*.117,2.784,0xcab998)
    band(.486,.791,.051,0xa78e7a)
    band(.931,.13,.177,cemento)
    band(H-.413,.115,.172,cal)
    band(H-.136,.127,.263,cemento)
    for(const s of lados)box(x+s*(b/2+.076),1.849,.091,.137,1.765,.179,0xae9c84)
  }else{
    for(let j=0;j<3;j++)box(x,1.434+j*.531,.114,b,.071,.173,madera)
    garabato(g,.062*W,.396*W,.362,0x765241,.092)
    cajaLuz(g,W*.57,1.966,.146)
    g.line(.011,2.921,W*.733,2.768,.189,.029,madera)
    g.line(W*.733,2.768,W-.041,2.886,.189,.028,madera)
    for(let i=0;i<44;i++){
      const f=g.r(),r=.052+g.r()*.147
      box(.147+f*(W-.321),H-.024+.203*g.r(),-.034-g.r()*.296,r,r*1.396,r*1.147,i%2?cemento:0xb59a78,g.r()-.62)
    }
  }
  puertaVieja(g,detalle,u,.918,2.383,0x88665c,.128)
}

export const solaresDeLaSeis={solarDeLosArcos,portadaSinTecho}
