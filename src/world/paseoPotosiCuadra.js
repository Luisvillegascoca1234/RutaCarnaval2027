import { acera, cuadra, predio as casa } from './predios'

const lisa={plainRoof:true}
const adoquin={adoquin:true,sinFin:true}
const predio=(n,h,c,vanos,opciones={})=>casa(n,'viviendaPotosi',h,c,[],{...lisa,vanos,...opciones})
const mediaAgua=(n,color,teja=false)=>casa(n,'casitasSotomayor',3.778,color,[],{
  muroHasta:0,customBlock:true,customRoof:true,teja,sinPlaca:true,
})

// El lado de las casas bajas y el de los muros de piedra se reconocen
// por separado, al otro lado de la jardinera de Potosí.
export const paseoPotosi=[
  ...cuadra('POTOSÍ','SOTOMAYOR','SARGENTO FLORES',
    acera(-326.34,-321.34,[
      casa(12.13,'dintelSotomayor',5.453,0xcdbda6,[],{...lisa,roof:'zinc'}),
      casa(9.57,'obraSotomayor',6.849,0xb4806a,[],{...lisa,ladrilloVisto:true}),
      casa(9.72,'adobeSotomayor',4.412,0xbe907a,[],{...lisa,roof:'zinc'}),
      predio(4.97,5.282,0xd0bd9f,[[.158,.846,'madera',2.327],[.604,1.239,'madera',2.818]],{restos:true,roof:'zinc'}),
      predio(4.664,4.099,0xb9b8aa,[[.336,1.227,'madera'],[.822,.972,'madera',2.336]],{marco:0x79a598,roof:'tile',moldura:0x69a698}),
      predio(5.41,4.834,0xac4f49,[[.56,1.223,'reja',1.179]],{marco:0xdaaa74,faja:3.312,moldura:0xe5ba7d,altoBase:.62}),
    ],{...adoquin,aparcar:[6.47,12.223],postes:[1.57,35.491],poda:true,arboles:[18.6,28.22,44.08]}),
    acera(-340.58,-275.1,[
      predio(6.26,4.834,0xac4f49,[[.484,.991,'malla'],[.791,2.288,'porton']],{marco:0xdaaa74,faja:3.312,moldura:0xe5ba7d,altoBase:.62}),
      casa(11.445,'azulSotomayor',6.004,0x3587b1,[],{...lisa,roof:'zinc'}),
      casa(14.84,'piedraSotomayor',7.107,0x8c8271,[],{...lisa,bandera:true}),
      casa(7.336,'cenefaSotomayor',6.177,0xa24742,[],lisa),
      predio(5.87,5.93,0xbca790,[[.11,.957,'madera',2.758],[.568,2.63,'metal',2.728,0x8b4435]],{marco:0xb9a28a,roof:'zinc',restos:true}),
      casa(12.537,'portadaSotomayor',5.321,0xdcd8cd,[],{...lisa,roof:'zinc'}),
      casa(11.44,'miradorSotomayor',6.983,0xe8d7bd,[],lisa),
      casa(23.558,'tapialEntel',3.199,0xe9e8df,[],{...lisa,customRoof:true,alturaPlaca:2.79}),
    ],{...adoquin,sinInicio:true,aparcar:[29.51,65.5],arboles:[3.218,19.88,42.424,56.65,78.134,88.79],postes:[6.53,53.48],poda:true}),
    acera(-361.87,-184.19,[casa(2,'tapialEntel',3.199,0xe9e8df,[],{...lisa,customRoof:true})],{sinInicio:true,sinFin:true,sinEje:true}),
    acera(-319.78,-276.87,[
      mediaAgua(11.29,0xf1ebe2,true),
      mediaAgua(10.685,0xece5d2),
      predio(2.799,3.078,0xb25a55,[[.5,2.377,'metal',2.687,0xb39d98]]),
      mediaAgua(9.814,0xc45868),
      {...mediaAgua(10.124,0xeee3cf),esquinaSur:true},
    ],{...adoquin,aparcar:[],arboles:[13.003,27.81,36.184],postes:[1.437,26.551]})),
]
