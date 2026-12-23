import { encalado } from './encalado'
import { plataLeon } from './plataLeon'
import { plataAvaroa } from './plataAvaroa'
import { prediosPresidente } from './prediosPresidente'
import { frenteExplanada } from './frenteExplanada'
import { soriaHerrera } from './soriaHerrera'
import { frentesDiagonal } from './diagonal'
import { plataMontesinos } from './plataMontesinos'
import { gradasMontesinos } from './gradasMontesinos'
import { soriaCaro } from './soriaCaro'
import { soriaRancheria } from './soriaRancheria'
import { ballivian } from './ballivian'
import { surAldana } from './surAldana'
import { callejonTupiza } from './callejonTupiza'
import { laPaz } from './laPaz'
import { acerasUnion } from './parqueUnion'
import { comercioNoviembre } from './comercioNoviembre'
import { aldana } from './aldana'
import { octubreSur } from './octubreSur'
import { octubreNorte } from './octubreNorte'
import { potosiNorte } from './potosiNorte'
import { montesinos } from './montesinos'
import { potosiComercial } from './potosiComercial'
import { octubreComercial } from './octubreComercial'
import { plataSur } from './plataSur'
import { soria } from './soria'
import { ayacucho } from './ayacucho'
import { velascoNorte } from './velascoNorte'
import { herrera } from './herrera'
import { velasco } from './velascoCentro'
import { primeroNoviembre } from './primeroNoviembre'
import { aroma } from './aroma'
import { rodriguez } from './rodriguez'
import { leon } from './leon'
import { villarroel } from './villarroelCentro'
import { oblitas } from './oblitas'
import { floresOeste } from './floresOeste'
import { sotomayor } from './sotomayor'
import { barrientos } from './barrientosCuadra'
import { paseoPotosi } from './paseoPotosiCuadra'
import { sargentoFlores } from './sargentoFlores'
import { murguia } from './murguia'
import { sucre } from './sucre'
import { adolfoMier } from './adolfoMier'
import { junin } from './junin'
import { transversalesNorte } from './transversalesNorte'
import { pagadorSur } from './pagadorSur'
import { pagadorNorte } from './pagadorNorte'
import { potosi } from './potosi'
import { ochavas } from './ochavas'
import { plazaPlots } from './frentePlaza'
import { nearest } from './path'
import { limitesLote } from './fondoManzana'
import { fondoLibre } from './medianeras'
import { originalRing } from './lineaMunicipal'
import { splitFrontage } from './frontage'
import { octubre } from './octubre'
import { washington } from './washington'
import { cochabambaOeste } from './cochabambaOeste'
import { colegiosOeste } from './colegiosOeste'
import { bolivarEste } from './bolivarEste'
import { bolivarOeste } from './bolivarOeste'
import { sucreMontes } from './sucreMontes'
import { enlaceSocavon } from './enlaceSocavon'
import { mierPetot } from './mierPetot'
import { sucreColegios } from './sucreColegios'
import { linaresColegios } from './linaresColegios'
import { transversalesSucre } from './transversalesSucre'
import { mercadoLopez } from './mercadoLopez'
import { washingtonNorte } from './washingtonNorte'
import { ayacuchoMercado } from './ayacuchoMercado'
import { cochabambaMercado } from './cochabambaMercado'
import { juninMercado } from './juninMercado'
import { montesMercado } from './montesMercado'
import { mercadoBordes } from './mercadoBordes'
import { caroSur } from './caroSur'
import { hospitalSur } from './hospitalSur'
import { alSur, medianerasSur } from './bordeSur'
import { camachoMercado } from './camachoMercado'
import { caroCochabambaOeste } from './caroCochabambaOeste'
import { plataMercado } from './plataMercado'
import { linaresMercado } from './linaresMercado'
import { petotMercado } from './petotMercado'
import { ayacuchoJuninOeste } from './ayacuchoJuninOeste'
import { arceSur } from './arceSur'
import { sanFelipe } from './sanFelipe'
import { ballivianSur } from './ballivianSur'
import { murguiaSur } from './murguiaSur'
import { caroOeste } from './caroOeste'
import { cochabambaLinares } from './cochabambaLinares'
import { ayacuchoRampa } from './ayacuchoRampa'
import { petotSur } from './petotSur'
import { acerasNoreste } from './noreste/aceras'
import { acerasEste } from './este/aceras'
import { acerasSureste } from './sureste/aceras'
import { acerasOeste } from './oeste/aceras'
import { medianerasZonas } from './zonas'
import { rellenoCinturon } from './cinturon'

export const aceras = [...ballivian,...floresOeste,...sotomayor,...barrientos,...paseoPotosi,...acerasUnion,...laPaz,...callejonTupiza,...soriaRancheria,...soriaHerrera,...soriaCaro,...frentesDiagonal,...gradasMontesinos,...prediosPresidente,...frenteExplanada,...plataMontesinos,...plataAvaroa,...plataLeon,...surAldana,...comercioNoviembre,...aldana,...potosiNorte,...octubreSur,...octubreNorte,...octubre,...potosi,...pagadorNorte,...pagadorSur,...transversalesNorte,...junin,...adolfoMier,...sucre,...murguia,...sargentoFlores,...oblitas,...villarroel,...aroma,...rodriguez,...leon,...primeroNoviembre,...herrera,...velasco,...velascoNorte,...ayacucho,...soria,...plataSur,...octubreComercial,...potosiComercial,...montesinos,...washington,...cochabambaOeste,...colegiosOeste,...sucreColegios,...linaresColegios,...bolivarEste,...bolivarOeste,...sucreMontes,...enlaceSocavon,...mierPetot,...transversalesSucre,...mercadoLopez,...washingtonNorte,...ayacuchoMercado,...cochabambaMercado,...juninMercado,...montesMercado,...camachoMercado,...caroCochabambaOeste,...plataMercado,...ayacuchoJuninOeste,...linaresMercado,...petotMercado,...mercadoBordes,...caroSur,...hospitalSur,...ballivianSur,...murguiaSur,...caroOeste,...cochabambaLinares,...ayacuchoRampa,...petotSur,...arceSur,...sanFelipe,
  ...acerasNoreste,...acerasEste,...acerasSureste,...acerasOeste]
// Lo declarado por las zonas sustituye al relleno del cinturón.
export const frentes = new Map([...rellenoCinturon(),...aceras].map(a=>[[a.x,a.z].join(),a]))

// Mantener las divisiones y abscisas originales para las cuatro esquinas
// pintadas de Bolívar, incluso donde varió el ancho de la bocacalle.
// Sólo el lote extremo crece hasta la nueva esquina de la transversal.
export function parcelar(ring, i) {
  const j=(i+1)%ring.length
  const source=originalRing(ring)
  const [x,z]=ring[i], [a,b]=ring[j]
  const d=Math.hypot(a-x,b-z)
  if(d<.05)return
  const u=(a-x)/d, v=(b-z)/d
  if(source===ring) return {x,z,u,v,d,edges:splitFrontage(x,z,u,v,d)}
  const [X,Z]=source[i], [A,B]=source[j]
  if(source[i]===source[j]){
    const frente=ochavas.get(source[i].join()).frente
    return {x,z,u,v,d,edges:[0,d],ochava:frente}
  }
  const D=Math.hypot(A-X,B-Z)
  const U=(A-X)/D,V=(B-Z)/D
  const old=splitFrontage(X,Z,U,V,D)
  const offset=u*(X-x)+v*(Z-z)
  const edges=old.map((q,k)=>k===0 ? 0 : k===old.length-1 ? d : q+offset)
  const original=(k)=>{
    const t=(old[k]+old[k+1])/2
    return {x:X+t*U,z:Z+t*V}
  }
  return {x,z,u,v,d,edges,original}
}

// La subdivisión antigua sigue dando la semilla de la manzana. Cambiar el
// ancho de un predio no debe cambiar los techos de otra calle. El alzado
// dibuja de izquierda a derecha mirando desde la calzada.
const huecoAnglo=new Set(['-1530.61,1166.46','-1529.28,1168.42','-1503.79,1176.45','-1502.15,1176.3',
  '-1501.14,1175.22','-1495.9,1158.92','-1496.34,1157.08'])
export function surveyedLots(ring,i,edge,seed) {
  const source=originalRing(ring)
  // Las manzanas prolongadas hasta San Felipe comparten medianera.
  if(medianerasSur.has(source[i].join()) || medianerasZonas.has(source[i].join()))
    return {lots:[],keep:()=>false}
  // No hay locales mirando a la medianera de los dos pabellones.
  if(source[i][0]===-565.83 && source[i][1]===272.14 && source[0][0]===-696.4)
    return {lots:[],keep:()=>false}
  // La malla de origen sigue el césped del colegio. El cerramiento
  // hacia Murguía es recto y abarca ambas alas y la escalinata.
  if(i>1 && i<15 && source[1][0]===-1128.49 && source[1][1]===1425.61)
    return {lots:[],keep:()=>false}
  // La cancha techada del Anglo Americano ocupa el hueco de la manzana
  // abierto a Baptista. Un muro con portón la cierra hacia la calle.
  if(huecoAnglo.has(source[i].join()))
    return {lots:[],keep:()=>false}
  // El acceso al andén es un hueco de la manzana ferroviaria. El hastial
  // y las verjas de la estación reemplazan los lotes de ambos costados.
  if(i>=10 && i<=15 && source[10][0]===-525.11 && source[10][1]===1708.73)
    return {lots:[],keep:()=>false}
  const { x,z,edges }=edge
  let {u,v,d}=edge
  const a=edge.ochava?{predios:[edge.ochava],calle:edge.ochava.calle}:frentes.get(originalRing(ring)[i].join())
  if(a?.hastaEsquina) {
    const [X,Z]=a.hastaEsquina
    d=Math.hypot(X-x,Z-z)
    u=(X-x)/d
    v=(Z-z)/d
  }
  const row=a?.predios || plazaPlots(...source[i])
  if(!row?.length)return
  const invert=a && (Math.abs(v)>Math.abs(u)?v>0:u>0)
  const desde=a?.sinInicio?null:a?.desde, hasta=a?.sinFin?null:a?.hasta
  const left=invert?hasta:desde
  const right=invert?desde:hasta
  const keepStart=a?.retorno && (a.retorno==='inicio')===!!invert
  const keepEnd=a?.retorno && !keepStart
  const n=a?.conservar||1
  const min=keepStart ? edges[n] : 0
  let end=keepEnd ? edges.at(-1-n) : d
  const scale=(end-min)/row.reduce((sum,item)=>sum+item.width,0)
  const lots=(invert?[...row].reverse():row).map((f,k)=>{
    const width=f.width*scale
    const t=end-width/2
    end-=width
    const X=x+u*t,Z=z+v*t,n=nearest(X,Z)
    const first=k===0 && !keepEnd, last=k===row.length-1 && !keepStart
    const front=a ? {...f,calle:a.calle,izquierda:first&&left,derecha:last&&right} : f
    // En una esquina aguda la medianera puede atravesar el frente vecino
    // incluso con un retranqueo fijo, y en una manzana estrecha la casa
    // entera asomaría en la calle de atrás. El volumen, la cubierta y los
    // costados propios de cada estilo leen el mismo fondo.
    const limites=limitesLote(ring,i,end,end+width), cabe=fondoLibre(limites,width)
    if(a && cabe<(f.fondo??Math.min(7.5,width*.8)))front.fondo=cabe
    return {
      x:X,z:Z,u,v,width,front,h:front.h,plainRoof:front.plainRoof,
      start:last,end:first,
      limites,
      m:n.meter,dist:n.dist,seed:(seed+14633*k)>>>0,
    }
  })
  if(a) for(const w of lots) if(alSur(w)) w.front.color=encalado(w.front.color)
  return {lots,keep:j=>!!(keepStart && j<n || keepEnd && j>=edges.length-1-n)}
}
