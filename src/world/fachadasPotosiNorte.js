import { desdeSucreEste } from './potosiSucreEste'
import { desdeMurguia } from './potosiMurguia'
import { casonaMavi } from './potosiMavi'
import { snackNenita } from './potosiNenita'
import { casasClinica } from './potosiClinica'
import { casasFernandez } from './potosiFernandez'
import { esquinaJeanCarlo } from './potosiJeanCarlo'
import { casasExaltacion } from './potosiExaltacion'
import { casasAndes } from './potosiAndes'
import { oficinasPiedra } from './potosiPiedra'
import { casasMensulas } from './potosiMensulas'
import { esquinaParis } from './potosiParis'
import { casasAlojamiento } from './potosiAlojamiento'
import { casasKaraoke } from './potosiKaraoke'
import { casasMiradores } from './potosiMiradores'
import { desdeSucreOeste } from './potosiSucreOeste'
import { esquinasSucrePotosi } from './potosiSucre'
import { desdePotosiRodriguez } from './potosiNorteRodriguez'
import { aromaSur } from './potosiNorteAromaSur'
import { aromaEste } from './potosiNorteAromaEste'
import { paseoVillarroel } from './potosiNorteVillarroelEste'
import { liraSur } from './potosiNorteLiraSur'
import { liraEste } from './potosiNorteLiraEste'
import { liraOeste, muroViejoLira } from './potosiNorteLiraOeste'
import { talleresFlores } from './potosiNorteTalleres'
import { casasAlcatraz } from './potosiNorteAlcatraz'
import { casasOrtu } from './potosiNorteOrtu'
import { hospitalSargento } from './potosiNorteHospital'
import { obraSargento } from './potosiNorteObra'
import { casasMyers } from './potosiNorteMyers'
import { desdeRodriguez } from './potosiNorteLeon'
import { casasAroma } from './potosiNorteAroma'
import { casasAbaroa } from './potosiNorteAbaroa'
import { casasAcfo } from './potosiNorteAcfo'
import { escuelaEspana } from './potosiNorteCancha'
import { casasVillarroel } from './potosiNorteVillarroel'
import { casasLira } from './potosiNorteLira'
import { rotonda } from './esquinaCircular'
import { ventana } from './carpinteria'
import { cal, hierro, lados, garabato, vano, viviendaPotosi, zocalo } from './potosiNorteCasas'

function muroFlores(g,detalle){
  const {W,H,panel,band,box}=g
  if(!detalle){
    panel(W/2,.51,.014,W,.91,0x69848b,'cemento')
    band(H-.093,.143,.216,0x997b5c)
    return
  }
  for(let x=.343;x<W;x+=1.55)box(x,H-.188,.146,.151,.197,.357,0x9d866b)
  for(const [a,b,color] of [[1.2,4,0x82734d],[6,9.47,0x928579],[11,15,0x706058],[16.5,22.4,0x418373]]){
    garabato(g,a,b,1.252,color)
    for(let x=a+.25;x<b-.119;x+=.782)g.ring(x,1.553,.023,.327,.356,.019,color,9)
  }
}

function calamina(g,n){
  const {W,panel}=g
  const colores=[0x9e9a8b,0xd1cfc6,0x998782,0xaaaba3,0x974f38,0xa7b2b1]
  for(let i=0;i<n;i++){
    const h=3.41+g.r()*.152
    panel(W*(i+.5)/n,h/2,.066,W/n,h,colores[Math.floor(g.r()*colores.length)],'metal')
  }
}

// La obra de agosto de 2015 deja ver el apuntalamiento desde la avenida.
// Mantener abierto el espacio entre losas evita un paño macizo en el giro.
function obraFlores(g,detalle){
  const {W,H,p,panel,box,band}=g
  const hormigon=0xa69c8d,madera=0xab8156
  if(p.ochava){
    const {pasos,paño,losa}=rotonda(g)
    if(!detalle){
      losa(3.775,.358,.217,hormigon)
      losa(H-.261,.265,.329,madera)
    }
    for(let i=0;i<pasos;i++){
      const g1=paño(i)
      if(!detalle)calamina(g1,1)
      if(i%3===1)g1.box(g1.W/2,5.93,.018,.118,3.887,.194,madera)
      if(detalle)g1.box(g1.W/2,H-.147,.04,.022,1.08,.028,hierro)
    }
    return
  }
  const n=Math.max(2,Math.round(W/3.64))
  if(!detalle){
    calamina(g,Math.round(W/.907))
    panel(W/2,4.26,-4.272,W,7.4,0xb58868,'ladrillo')
    for(const y of [3.748,H-.27])box(W/2,y,-2.04,W,.358,4.493,hormigon)
    band(H-.171,.241,.315,madera)
    for(let j=0;j<=n;j++)box(.195+(W-.39)*j/n,4.414,-.59,.377,7.276,.389,hormigon)
    for(let z=0;z>=-4.52;z-=2.24)box(W/2,5.834,z-.206,W,.118,.146,0x74503e)
    const derecha=p.calle==='POTOSÍ'
    const extremo=derecha?W-.086:.086
    box(extremo,H/2,-2.164,.167,H,4.361,0xa65443)
    for(let j=0;j<2;j++)g.plano(extremo,-4.349,extremo,-.03).panel(2.159,2.04+j*3.888,derecha?.103:-.103,4.265,3.492,0xe7d1b9,'ladrillo')
  }else{
    for(let j=0;j<W-.081;j+=.592){
      const x=j+.055
      box(x,5.859,.048,.064,3.639,.091,g.r()<.5?madera:0x866448)
      box(x,3.169,-.032,.074,1.477,.072,0xb38d63)
      for(const s of lados)g.line(x,6.67,x+.269*s,7.627,.114,.062,0xb78a58)
      for(const s of lados)box(x+s*.135,H+.264,-.08,.018,.821,.019,hierro)
    }
    for(let j=0;j<=n;j++)for(const s of lados)box(.197+(W-.387)*j/n+.103*s,H+.482,-.368,.032,1.118,.033,0x63402d)
  }
}

// La casa blanca abraza la esquina de Lira con cuatro ventanas angostas.
// Las manijas y el zócalo se proyectan directamente sobre la curva.
function casaLira(g,detalle){
  const {W,H,panel,band,p}=g
  const agua=0x749387
  if(p.ochava){
    const {losa,pasos,paño,punto}=rotonda(g)
    if(!detalle){
      losa(.118,1.246,.039,agua)
      losa(1.362,2.124,.006,p.color)
      losa(H-.38,.393,.203,0xa19a88)
      const [x,d]=punto(3,.177)
      g.box(x,H+.26,d,.032,1.713,.039,hierro)
      g.flag(x,H+.735,d,.972,.692,[0xba3430,0xe2b63d,0x247445])
    }
    for(let i=0;i<pasos;i+=3){
      const f=g.plano(...punto(i,.038),...punto(i+3,.038))
      ventana(f,detalle,f.W/2,1.926,f.W*.477,1.103,0x463b35,'visillo',.04,1)
      if(detalle){
        f.grille(f.W/2,1.926,.144,f.W*.481,1.093,.32,hierro)
        const q=paño(i)
        q.box(q.W/2,H-.086,.214,q.W,.063,.079,0xb7aa8b)
      }
    }
    return
  }
  const lira=p.calle==='LIRA'
  if(!detalle){
    if(lira)g.box(W*.101,H-.195,.091,W*.202,.379,.238,0xa19a88)
    else band(H-.192,.377,.224,0xa9a090)
    panel(W/2,.701,.027,W,1.289,agua,'estuco')
  }
  if(lira){
    vano(g,detalle,W*.124,1.035,2.566,0x634738,'madera',0xaea197)
    if(detalle){
      g.box(W*.222,1.987,.13,.069,3.704,.097,0x726653)
      garabato(g,W*.392,W*.719,.742,0x414539,.049)
    }
  }
  for(const f of lira?[.417,.827]:[.249,.751]){
    const b=lira?1.655:W*.243
    ventana(g,detalle,W*f,1.924,b,1.121,0x463b35,'visillo',.049,lira?3:4)
    if(detalle)g.grille(W*f,1.926,.142,b,1.094,.332,hierro)
  }
}

function esquinaLira(g,detalle){
  if(g.p.ochava||g.p.calle==='LIRA')return muroViejoLira(g,detalle)
  const {W,H,band,box}=g
  if(!detalle){
    zocalo(g,1.031,0xb29477)
    band(H-.055,.147,.417,0x8f745c)
  }
  for(const x of [W*.246,W*.741]){
    const b=Math.min(1.89,W*.341)
    ventana(g,detalle,x,2.085,b,1.427,cal,'visillo',.04,3)
    if(detalle)for(let k=-3;k<=3;k++)box(x,2.087+.195*k,.188,b,.046,.064,cal)
  }
}

export const fachadasPotosiNorte={
  ...desdeSucreEste,...desdeMurguia,...casonaMavi,...snackNenita,...casasClinica,...casasFernandez,...esquinaJeanCarlo,...casasExaltacion,...casasAndes,...oficinasPiedra,...casasMensulas,...esquinaParis,...casasAlojamiento,...casasKaraoke,...casasMiradores,...desdeSucreOeste,...esquinasSucrePotosi,...desdePotosiRodriguez,...aromaSur,...aromaEste,...paseoVillarroel,...liraSur,...liraEste,...liraOeste,...talleresFlores,...casasAlcatraz,...casasOrtu,...obraSargento,...hospitalSargento,obraFlores,muroFlores,casaLira,esquinaLira,viviendaPotosi,...casasLira,...casasVillarroel,...escuelaEspana,...casasAcfo,...casasAroma,...casasAbaroa,...desdeRodriguez,...casasMyers}
