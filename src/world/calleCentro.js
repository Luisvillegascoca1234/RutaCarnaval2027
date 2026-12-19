import { cofradiaAroma } from './cofradiaAroma'
import { jardinAroma } from './jardinAroma'
import { casasParqueAroma } from './casasParqueAroma'
import { fachadasParqueUnion } from './fachadasParqueUnion'
import { edificiosClaymor } from './claymor'
import { bordadosOeste } from './bordadosAroma'
import { casasAromaOeste } from './casasAromaOeste'
import { miradoresAroma } from './miradoresAroma'
import { muralesAroma } from './muralesAroma'
import { colegioEspana } from './colegioEspana'
import { ingenieriaBallivian } from './ingenieriaBallivian'
import { casasBallivian } from './casasBallivian'
import { casasBelzu } from './casasBelzu'
import { colegiosBelzu } from './colegiosBelzu'
import { liceoBelzu } from './liceoBelzu'
import { maternoBelzu } from './maternoBelzu'
import { villarroelOeste } from './villarroelOeste'
import { casasLeonOeste } from './casasLeonOeste'
import { casasOblitas } from './casasOblitas'
import { fachadasPagadorSotomayor } from './pagadorSotomayorFachadas'
import { senalesFlores } from './senalesFlores'
import { fabricaHarasic } from './fabricaHarasic'
import { frontonFlores } from './frontonFlores'
import { colegioArceFlores } from './colegioArceFlores'
import { edificiosSotomayor } from './edificiosSotomayor'
import { casasBarrientos } from './barrientos'
import { edificiosPaseoPotosi } from './paseoPotosi'
import { fachadasAldana } from './fachadasAldana'
import { fachadasOctubreSur } from './octubreSurFachadas'
import { fachadasOctubreNorte } from './fachadasOctubreNorte'
import { fachadasPotosiNorte } from './fachadasPotosiNorte'
import { sarachoPotosi } from './sarachoPotosi'
import { edificiosMontesinos } from './edificiosMontesinos'
import { edificiosPotosiCentro } from './edificiosPotosiCentro'
import { edificiosCaro } from './edificiosCaro'
import { edificiosCochabamba } from './edificiosCochabamba'
import { colegio } from './colegioBolivar'
import { edificiosPlataSur } from './edificiosPlataSur'
import { bancosPlata } from './bancosPlata'
import { fachadasSoriaSur } from './fachadasSoriaSur'
import { vitralesMier, lateralMatriz } from './matrizMier'
import { edificiosSoria } from './edificiosSoria'
import { edificiosUniversidad } from './edificiosUniversidad'
import { edificiosAyacucho } from './edificiosAyacucho'
import { administracion } from './surtidor'
import { edificiosEstacion } from './edificiosEstacion'
import { edificiosVelasco } from './edificiosVelasco'
import { edificiosHerreraOeste } from './edificiosHerreraOeste'
import { edificiosHerrera } from './edificiosHerrera'
import { torresPotosiLeon } from './torresPotosiLeon'
import { casasPotosiLeon } from './casasPotosiLeon'
import { edificiosLeonSur } from './edificiosLeonSur'
import { casasLeon } from './casasLeon'
import { imperio } from './teatroImperio'
import { viviendasNoviembre } from './viviendasNoviembre'
import { edificiosNoviembreOeste } from './edificiosNoviembreOeste'
import { casonasNoviembre } from './casonasNoviembre'
import { edificiosNoviembre } from './edificiosNoviembre'
import { edificiosAroma } from './edificiosAroma'
import { edificiosRodriguez } from './edificiosRodriguez'
import { edificiosLeon } from './edificiosLeon'
import { edificiosVillarroel } from './edificiosVillarroel'
import { edificiosNorte } from './edificiosNorte'
import { edificiosMurguia } from './edificiosMurguia'
import { edificiosSucre } from './edificiosSucre'
import { edificiosMier } from './edificiosMier'
import { edificiosJunin } from './edificiosJunin'
import { edificiosCruces } from './edificiosCruces'
import { edificiosPagador } from './edificiosPagador'
import { edificiosPotosi } from './edificiosPotosi'
import { alero, casas, cintas, plantaCasa } from './carpinteria'
import { plantaBaja, banderola } from './localesCentro'
import { edificiosOctubre } from './edificiosOctubre'

const albañileria=new Set(['cinta','listones','galeria','oficinas','mirador','ladrillo'])
const antiguo=new Set(['adobe','casona','patio','balcones','portal','cornisa','solar'])
// Cada identificador debe resolver siempre al mismo edificio. Dos
// estilos de calles distintas no pueden ocultarse por el orden de carga.
const singulares=Object.create(null)
for(const grupo of [{cofradiaAroma},jardinAroma,casasParqueAroma,edificiosClaymor,bordadosOeste,fachadasParqueUnion,casasAromaOeste,miradoresAroma,muralesAroma,ingenieriaBallivian,casasBallivian,casasBelzu,colegiosBelzu,liceoBelzu,maternoBelzu,colegioEspana,villarroelOeste,casasLeonOeste,casasOblitas,fabricaHarasic,frontonFlores,colegioArceFlores,edificiosSotomayor,fachadasPagadorSotomayor,casasBarrientos,edificiosPaseoPotosi,fachadasAldana,fachadasPotosiNorte,fachadasOctubreSur,fachadasOctubreNorte,{vitralesMier,lateralMatriz,administracion},edificiosOctubre,edificiosPotosi,edificiosPagador,edificiosCruces,edificiosJunin,edificiosMier,edificiosSucre,edificiosMurguia,edificiosNorte,edificiosVillarroel,edificiosAroma,edificiosRodriguez,edificiosLeon,edificiosNoviembre,casonasNoviembre,edificiosNoviembreOeste,viviendasNoviembre,casasLeon,edificiosLeonSur,torresPotosiLeon,casasPotosiLeon,imperio,edificiosHerrera,edificiosHerreraOeste,edificiosVelasco,edificiosEstacion,edificiosAyacucho,edificiosUniversidad,edificiosSoria,fachadasSoriaSur,bancosPlata,edificiosPlataSur,colegio,edificiosCochabamba,edificiosCaro,edificiosPotosiCentro,edificiosMontesinos,sarachoPotosi]) {
  for(const [id,construir] of Object.entries(grupo)) {
    if(id in singulares)throw new Error('Estilo de fachada repetido '+id)
    singulares[id]=construir
  }
}
const blanco=0xe9e7da

function placa(g,x,nombre){
  const {box,panel,label}=g
  const h=g.p.alturaPlaca ?? (g.p.estilo==='gata'?3.693:Math.min(g.H-.378,3.952))
  box(x,h,.252,1.236,.352,.18,0x354454)
  panel(x,h,.348,1.206,.312,blanco)
  panel(x,h,.352,1.17,.276,0x22577b)
  label('CALLE',x,h+.071,.365,.398,.069,blanco)
  label(nombre,x,h-.054,.367,1.075,.102,0xffffef)
}

// Variantes de enfoscado, medianeras de ladrillo sin revocar y zócalos
// alicatados. Repetir la muestra mantiene el tamaño de la pieza en metros.
function muro(g){
  const {W,p,panel,w}=g, H=p.muroHasta??g.H
  const ladrillo=p.estilo==='ladrillo', viejo=antiguo.has(p.estilo)
  const n=Math.ceil(W/(ladrillo?2.3:6.1)), m=Math.ceil(H/(ladrillo?2.34:6.3))
  const tile=ladrillo?'ladrillo':viejo?'estuco':'cemento'
  for(let j=0;j<n;j++)for(let i=0;i<m;i++)
    panel((j+.5)*W/n,(i+.5)*H/m,0,W/n,H/m,ladrillo?0xf9f0e7:p.color,tile)
  if(singulares[p.estilo])return
  const z=p.zocalo || [0xb7a994,0x948776,0x756d66,0x8d7869,0xab9982,0x927c72][w.seed%6]
  const h=p.azulejos?3.348:viejo?.619+.163*(w.seed%4):.527
  const cantidad=Math.ceil(W/(p.azulejos?1.98:3.015))
  for(let j=0;j<cantidad;j++)
    panel((j+.5)*W/cantidad,.119+h*.5,.009,W/cantidad,h,z,p.azulejos?'azulejos':viejo?'piedra':undefined)
}

function accesorios(g){
  const {W,H,w,p,box,panel}=g
  const x=w.seed%2?.142:W-.142
  if(!p.sinBajante && !p.customBlock && w.seed%4 && H>4 && W>3.2){
    const c=[0x886b5d,0x89837a,0xd3caba,0x746556][w.seed%4]
    box(x,H/2,.178,.084,H-.167,.084,c)
    for(let y=.469;y<H-.1;y+=2.268)box(x,y,.161,.116,.046,.165,0x615b55)
    box(x,.195,.232,.092,.084,.179,c)
    if(w.seed%5===2){
      const a=x<.5?.32:W-.32
      box(a,1.58,.137,.341,.484,.191,0x8e867a)
      panel(a,1.682,.239,.224,.171,0x393b37)
    }
  }
  if(p.sillas) {
    for(let i=0;i<4;i++) {
      const a=W*.593+i*.482
      box(a,.579,.413,.417,.063,.45,0xd3ae7b)
      for(const s of [-1,1]){
        box(a+s*.173,.637,.227,.04,1.019,.045,0xb27a40)
        box(a+s*.173,.336,.599,.045,.419,.045,0xc9965f)
      }
      for(const h of [.887,1.098])box(a,h,.225,.396,.087,.044,0xd2a573)
    }
  }
  if(p.proyeccion) {
    const foto=p.proyeccion==='FOTO VELOZ'
    banderola(g,W*(foto?.535:.286),4.946,p.proyeccion,foto?'amarillo':'rojo',false,foto?2.712:3.58)
  }
  if(p.bandera){
    box(W*.56,4.715,.281,.049,2.718,.049,0x4d483f)
    g.flag(W*.56,5.632,.306,.981,.623,[0xbd292f,0xeab323,0x198051])
  }
  if(!p.sinPlaca && p.izquierda && W>2.73)placa(g,.896,p.calle)
  if(!p.sinPlaca && p.derecha && W>2.73)placa(g,W-.896,p.calle)
}

export function calleCentro(g,detalle) {
  const {p,H,band}=g
  const especial=singulares[p.estilo]
  if(!detalle) muro(g)
  if(especial)especial(g,detalle)
  else {
    const base=p.base || Math.min(H-.31, H<6.2?3.692:antiguo.has(p.estilo)?3.826:3.511)
    if(p.locales.length)plantaBaja(g,detalle,p.locales,base)
    else if(!p.ciego&&!['tapial','galpon'].includes(p.estilo))plantaCasa(g,detalle,base)
    if(H-base>1.8 && !['tapial','galpon','taller'].includes(p.estilo)){
      if(albañileria.has(p.estilo))cintas(g,detalle,base)
      else casas(g,detalle,base)
    }
    if(antiguo.has(p.estilo))alero(g,detalle,p.estilo==='adobe'?0x785742:p.moldura||0xd4c8b3)
    else if(!detalle)band(H-.106,.161,.154,p.alero||p.color)
  }
  senalesFlores(g,detalle)
  if(p.garajeFronton)frontonFlores.portonFronton(g,detalle)
  if(detalle)accesorios(g)
}
