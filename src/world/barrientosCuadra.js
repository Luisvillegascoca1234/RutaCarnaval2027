import { acera, cuadra, predio as casa, puerta, porton, cortina } from './predios'

const reja={customBlock:true,muroHasta:0,sinPlaca:true}
const roja={plainRoof:true,ejes:3,marco:0x75352e,zocalo:0x9f493f}
export const barrientos=[
  ...cuadra('PJE. BARRIENTOS','POTOSÍ','ARCILIA ORTUÑO',
    acera(-220.73,-265.92,[
      casa(3.051,'verjaBarrientos',1.827,0xc7ad90,[],reja),
      casa(11.75,'muralBarrientos',3.264,0xb8a28e,[],{roof:'zinc',fondo:3.62}),
      casa(5.8,'tapial',3.467,'taupe',[porton(0xa43b35)]),
      casa(7.32,'tapial',3.273,'marfil',[],{plainRoof:true,roof:'zinc'}),
      casa(13.155,'casitasSotomayor',3.747,0xe4d4b9,[],reja),
      casa(3.196,'vecindad',6.383,'cal',[porton(0xad5138)],{ejes:1,marco:0x583f32}),
      casa(11.482,'jardin',6.537,'arena',[],{marco:0x8c4434}),
      casa(10.64,'miradorBarrientos',6.632,0xdad6bc,[],{...reja,marco:0x266652}),
      casa(11.32,'miradorBarrientos',6.662,0xe5dec7,[],{...reja,marco:0x9c9887}),
      casa(7.338,'casitasSotomayor',3.748,0xe9cd93,[],reja),
      casa(12.556,'torreBarrientos',13.518,0xbd3346,[],{plainRoof:true}),
    ],{adoquin:true,postes:[1.34,48.49,91.18],arboles:[83.57],aparcar:[]}),
    acera(-322.63,-266.52,[
      casa(19.921,'portonBarrientos',3.746,0xb69b7f,[],{customBlock:true,muroHasta:0,sinPlaca:true}),
      casa(31.764,'verjaAzulBarrientos',4.496,0xe6e5df,[],reja),
      casa(10.984,'tapial',3.009,'cemento',[],{roof:'zinc'}),
      casa(13.645,'adobe',4.32,0x997966,[porton(0x9c5142),puerta()],{roof:'zinc'}),
      casa(6.7,'galpon',4.029,0xb29380,[porton(0x99443b)],{roof:'zinc'}),
      casa(14.17,'ladrillo',6.935,'ladrillo',[puerta('metal'),cortina(0x994a3e)],{...roja,ladrilloVisto:true,fondo:3.81}),
    ],{adoquin:true,ensanche:1.35,postes:[18.071,45.292,93.14],arboles:[23.66,49.964,54.745,62.49,70.04,76.7,83.21,89],poda:true,aparcar:[]})),
]
