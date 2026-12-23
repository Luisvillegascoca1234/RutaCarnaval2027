import { acera, cuadra, predio as casa } from './predios'

const liso={plainRoof:true}
const abierto={...liso,customBlock:true,muroHasta:0,customRoof:true,sinPlaca:true}
const zinc={...liso,roof:'zinc'}
const calle='SARGENTO FLORES', seis='6 DE OCTUBRE'

// De la curva del colegio hasta la fábrica, y enfrente el frontón. La
// vereda, el ingreso y el alambrado del Royal quedan dentro de su predio.
export const floresOeste=[
  ...cuadra(calle,seis,'POTOSÍ',
    acera(-361.51,-182.21,[
      casa(8.51,'importLiraNorte',5.767,0xe8e3d5,[],zinc),
      casa(9.224,'oculosVenecia',4.616,0xddd8c8,[],{...liso}),
      casa(7.649,'veneciaFlores',5.683,0xcbb797,[],liso),
      casa(4.948,'dovelasFlores',5.733,0xead5a7,[],liso),
      casa(5.527,'fajaFlores',12.147,0xb56348,[],{...liso,ladrilloVisto:true,bandera:true}),
      casa(9.946,'entradaFronton',3.847,0xf1e9d7,[],abierto),
      casa(10.194,'tapialEntel',3.199,0xe9e8df,[],{...liso,customRoof:true,fondo:.57}),
      casa(17.82,'tapialEntel',3.199,0xe9e8df,[],{...liso,customRoof:true,fondo:.671,garajeFronton:true,alturaPlaca:2.86}),
    ],{eje:9.7,postes:[1.07,33.31,71.32],aparcar:[4.137,12.186,55.718,66.751]}),
    acera(-442.18,-162.03,[
      casa(7.852,'casonaLiraNorte',5.981,0xeae1cf,[],liso),
      casa(19.542,'tapiaHarasic',5.62,0xe6e1d7,[],{...zinc,oeste:true}),
      casa(23.194,'harasic',5.583,0xf2e7d4,[],{...liso,sinBajante:true}),
      casa(27.616,'tapiaHarasic',5.535,0xf3eee0,[],zinc),
    ],{eje:11.4,postes:[4.5,53.356],aparcar:[8.18,14.54,22.36,48.329,61.18],arboles:[2.403],poda:true})),
  ...cuadra(calle,'VÁSQUEZ',seis,
    acera(-452.41,-194.68,[
      casa(17.109,'viviendaPotosi',4.845,0xc7c4ad,[],{...zinc,vanos:[[.226,1.282,'madera'],[.827,.997,'madera']],restos:true,altoBase:.514,fondo:5.82}),
      casa(14.072,'viviendaPotosi',6.958,0xdea762,[],{...liso,marco:0x9b6238,vanos:[[.117,1.937,'reja'],[.331,1.248,'metal',2.784,0xbbbcc2],[.575,1.882,'reja'],[.855,2.915,'metal',2.971,0xceccc5]],altos:[[.179,3.234],[.515,3.354],[.822,3.093]],fondo:3.462}),
      casa(63.381,'entelRoyal',3.852,0xf0eade,[],{...liso,customRoof:true,fondo:.641,sinBajante:true}),
      casa(3.978,'portonRoyal',3.075,0x5c5140,[],abierto),
      casa(7.221,'kioscoRoyal',3.49,0x2c6792,[],{...abierto,ocupacion:[[.061,.296,1.111],[.961,.983,1.151]]}),
      casa(8.754,'sanitariosRoyal',3.446,0xe5e3d8,[],{...abierto,ocupacion:[[0,1,1.002]]}),
      casa(7.18,'verjaRoyal',2.613,0x6e6c68,[],abierto),
      casa(7.8,'parqueoBNBNorte',3.24,0xd1c5ae,[],{...abierto,ocupacion:[[.086,.903,1.023]]}),
    ],{eje:11.0,postes:[8.09,47.44,113.09],aparcar:[10.32,24.36,37.097,43.774,59.195,76.862,83.189,108.157,115.495]}),
    acera(-585.68,-184.41,[
      casa(18.55,'azulFlores',3.986,0x4493bd,[],{...liso,fondo:.656,customRoof:true,alturaPlaca:3.285,ocupacion:[[.299,.366,1.167],[.652,.716,1.167]]}),
      casa(9.916,'viviendaPotosi',7.324,0xeae1cc,[],{...zinc,vanos:[[.234,1.497,'reja'],[.739,2.878,'porton']],altos:[[.238,1.641],[.539,1.196],[.795,1.576]],marco:0x725c48}),
      casa(11.426,'viviendaPotosi',6.982,0xe9e2d5,[],{...zinc,vanos:[[.104,.937,'reja'],[.537,3.118,'metal',2.859,0x967369],[.872,.899,'madera']],altos:[[.187,1.457,1.034,4.628],[.508,1.293,1.058,4.628],[.816,1.401,1.046,4.628]],altoBase:3.574,zocalo:0xad8659}),
      casa(17.333,'placasFlores',7.688,0xeeefe9,[],liso),
      casa(11.058,'arceTestero',11.782,0xe3c6a7,[],liso),
      casa(52.935,'arceNorte',11.782,0xe3c6a7,[],{...liso,fondo:12.45,cartelFlores:true}),
    ],{eje:11.4,postes:[39.408,96.591],arboles:[15.287,25.559],poda:true,aparcar:[30.349,43.752,81.995,89.255]})),
]
