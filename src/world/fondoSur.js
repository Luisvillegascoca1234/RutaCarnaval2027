import { desdeEjes, manzanaFondo, cubiertasFondo } from './fondoCalles'

// Cruces de San Felipe y Arce en la proyección local de OpenStreetMap.
// Tarija y Potosí tienen sendos quiebres sobre San Felipe. Al mirar al
// sur desde Potosí se ve la manzana enfrentada, no una avenida recta.
const sanFelipe=[
  [-1057.44,1775.23],[-963.87,1791.41],[-859.03,1810.57],
  [-805.69,1819.94],[-695.13,1838.31],[-612.09,1854.59],[-516,1882.62],
]
const arce=[
  [-1080.78,1885.18],[-989.12,1901.51],[-880.44,1925.78],
  [-819.93,1933.18],[-722.83,1947.39],[-639.53,1964.32],[-549.51,1984.27],
]
const sur=[
  [-1109,1990],[-1008.77,2010.53],[-899.31,2039.93],
  [-842.8,2049.86],[-752.43,2068.92],[-669.87,2085.84],[-576.95,2104.11],
]
const anchos=[6.29,6.534,5.156,5.342,5.374,7.415,4.972]

// El borde del plano corta estas cuatro manzanas antes de San Felipe.
// Se conservan las fachadas y el bordillo existentes en los extremos
// norte, añadiendo sólo el tramo de transición hasta cada cruce.
const remates=[
  [[-1033.26,1725.64],[-953.827,1750.446],[-969.168,1783.349],[-1049.604,1769.429]],
  [[-944.922,1753.241],[-929.789,1757.986],[-938.923,1789.34],[-953.715,1786.645]],
  [[-920.05,1760.98],[-826.62,1789.18],[-826.725,1808.889],[-928.085,1791.128]],
  [[-816.09,1792.13],[-721.043,1818.881],[-723.112,1826.183],[-816.173,1810.623]],
]

export function fondoSur(cell){
  for(const [i,vertices] of remates.entries()){
    manzanaFondo(cell,vertices,{ocultar:[0],plantas:i===3?1.2:2,postes:true})
    if(!i)cubiertasFondo(cell,vertices)
  }
  for(let i=0;i<arce.length-1;i++){
    const inicio=i===5?4.71:7.113
    const parcela=(norte,sur,d)=>desdeEjes(
      [norte[i],norte[i+1],sur[i+1],sur[i]],
      [d,anchos[i+1],6.04,anchos[i]])
    const cerca=parcela(sanFelipe,arce,inicio),lejos=parcela(arce,sur,6.04)
    manzanaFondo(cell,cerca,{
      plantas:[2.267,2.873,1.826,2.472,2.631,1.467][i],postes:true,
    })
    manzanaFondo(cell,lejos,{plantas:i===5?1.6:2.986,lejos:true})
    cubiertasFondo(cell,cerca)
    cubiertasFondo(cell,lejos,true)
  }
}

// Los vehículos de la primera manzana del fondo siguen el interruptor
// de tráfico normal. Se miden desde San Felipe, pasada la zona jugable.
export function estacionarFondoSur(aparcado){
  const blanco=0xeeeae2
  for(const [i,s,lado,tipo,color] of [
    [1,22,-1,'micro',blanco],[1,29,-1,'hatch',0x486452],[1,54,1,'wagon',0xa7a7a4],
    [2,31,1,'compact',0xa55345],[3,21,-1,'hatch',0x4f646f],[3,47,-1,'jeep',blanco],
    [4,17,1,'sedan',0x395878],[4,24,1,'micro',blanco],[4,49,-1,'wagon',0x892e2c],
    [5,18,-1,'wagon',0x37394f],[5,25,-1,'sedan',blanco],[5,47,1,'pickup',0xb1a795],
  ]){
    const [x,z]=sanFelipe[i],[a,b]=arce[i]
    const L=Math.hypot(a-x,b-z),u=(a-x)/L,v=(b-z)/L
    const d=lado*(anchos[i]-2.738),yaw=Math.atan2(u,v)+(lado>0?Math.PI:0)
    aparcado(x+s*u+d*v,z+s*v-d*u,yaw,tipo,color,0x256693,410+i*4+Math.floor(s/19))
  }
}
