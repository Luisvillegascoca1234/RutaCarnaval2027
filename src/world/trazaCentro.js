import data from './city.json'

// La extracción inicial se cortaba en diagonal al oeste de 6 de Octubre.
// Prolongaciones de los mismos ejes, en la proyección local, hasta el
// siguiente cruce real (OSM 1144933807, 1144046238, 336000644, 1139011813).
// En la prolongación de Potosí el mapa separa las dos calzadas, sin
// rótulo. Ambas conservan el nombre al pasar Sargento Flores.
function rotular(via) {
  const [nombre,tipo,p]=via
  if(!nombre && [p[0],p.at(-1)].some(([x,z])=>x===-354.47 && z===-173.28))
    return ['Potosí',tipo,p]
  if(!nombre && p[0][0]===-216.31 && p[0][1]===-260.1)return ['Pje. Barrientos',tipo,p]
  if(!nombre && p[0][0]===-239.29 && p[0][1]===-162.21)return ['Pje. Arcilia Ortuño',tipo,p]
  return via
}

export default {
  ...data,
  roads:[...data.roads.map(rotular),
    ['La Paz',6,[[-704.02,270.93],[-693.21,378.83],[-680.44,511.32],[-679.55,519.22],[-673.07,568.35]]],
    ['Callejón Tupiza',2,[[-671.08,578],[-638.12,573.9],[-615.94,573.72]]],
    ['6 de Octubre',6,[[-457.17,-124.2],[-448.66,-170.73],[-445.82,-185.76],[-421.2,-342.4]]],
    ['Lira',5,[[-592.9,-124.9],[-457.17,-124.2]]],
    ['Av. Sargento Flores',6,[[-590.7,-193.2],[-448.66,-170.73]]],
    ['Av. Sargento Flores',6,[[-445.82,-185.76],[-590,-206.4]]],
  ]
}
