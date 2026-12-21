import { predio as casa,acera,cuadra } from './predios'

const liso={plainRoof:true,sinPlaca:true,sinBajante:true}
// Los alzados interiores son estimaciones entre las casas de Soria y
// el desembarco en La Plata. La cota de cada entrada sigue las gradas.
const vivienda=(b,h,c,base,vanos,altos,otros)=>casa(b,'casaDeGradas',h,c,[],{
  ...liso,roof:'zinc',base,vanos,altos,...otros,
})
export const gradasMontesinos=[
  ...cuadra('MONTESINOS','LA PLATA','SORIA GALVARRO',
    acera(-716.49,771.78,[
      vivienda(10.54,10.371,0xd0b696,.82,[[.163,1.222,2.473,'madera'],[.455,1.915,1.465],[.807,1.381,1.469]],
        [[[.182,2.043,1.491],[.571,3.33,1.711]],[[.26,2.271,1.427],[.728,2.624,1.414]]],
        {tubo:true,visor:true,piedra:0xad8b75}),
      vivienda(8.77,4.861,0xc4ac9a,.719,[[.242,1.311,1.647],[.674,2.459,2.684,'porton']],[],
        {garabato:.314,teja:0x607076,medidor:.878}),
      vivienda(11.651,10.269,0xe2b99c,1.064,[[.165,1.362,2.772,'madera'],[.511,2.078,1.617],[.796,1.517,1.614]],
        [[[.214,2.781,1.422],[.611,1.93,1.422],[.827,2.016,1.422]],[[.357,4.213,1.43],[.756,2.279,1.431]]],
        {ladrillo:true,tubo:true,teja:0xaa8968}),
      vivienda(10.185,5.478,0xb4a97f,1.367,[[.158,1.511,1.329],[.53,1.234,2.821,'madera'],[.818,1.313,1.307]],[],
        {piedra:0x91836e,medidor:.39,cartel:true}),
      vivienda(7.037,8.72,0xd2c4af,1.831,[[.334,2.564,2.538,'porton'],[.788,1.28,1.442]],
        [[[.241,1.691,1.467],[.692,2.154,1.467]]],{visor:true,marco:0x5d5950}),
      vivienda(9.366,5.631,0xb09979,2.134,[[.264,1.245,1.72],[.627,1.552,2.669,'madera']],[],
        {tubo:true,teja:0x836340,garabato:.779}),
      vivienda(10.631,8.297,0xd5bb8b,2.038,[[.163,1.534,2.452,'madera'],[.515,1.188,1.497],[.815,1.181,1.49]],
        [[[.19,1.57,1.366],[.466,1.502,1.366],[.825,1.551,1.366]]],{alero:.663,medidor:.289}),
      casa(9.472,'casaLetreros',8.143,0x88a58e,[],{...liso,roof:'zinc'}),
    ],{sinEje:true}),
    acera(-798.26,774.11,[
      vivienda(10.571,7.671,0xb47b74,.972,[[.21,1.352,1.428],[.531,1.176,2.747,'madera'],[.806,1.664,1.438]],
        [[[.241,1.842,1.524],[.682,2.219,1.524]]],{tubo:true}),
      vivienda(9.248,4.79,0xd7c8a7,.833,[[.22,1.473,2.698,'madera'],[.747,2.912,2.611,'cochera']],[],
        {visor:true,marco:0x715045,medidor:.496}),
      vivienda(10.518,8.217,0xdbc69d,1.043,[[.177,1.287,1.526],[.474,1.361,1.526],[.718,1.394,2.478,'madera']],
        [[[.216,2.338,1.462],[.505,1.624,1.466],[.821,2.064,1.465]]],{cartel:true}),
      vivienda(11.17,10.877,0xdb9f83,1.576,[[.137,1.217,2.49,'madera'],[.457,1.887,1.318],[.806,2.612,2.674,'porton']],
        [[[.224,2.29,1.649],[.688,3.52,1.649]],[[.186,2.089,1.311],[.49,1.942,1.321],[.798,2.018,1.325]]],
        {ladrillo:true,garabato:.238,tubo:true}),
      vivienda(9.131,5.864,0xb8a782,1.616,[[.249,1.368,1.682],[.692,1.461,2.831,'madera']],[],
        {garabato:.422,medidor:.893,visor:true}),
      vivienda(10.294,10.814,0xddac8a,2.067,[[.284,2.681,2.995,'cochera'],[.751,1.682,1.471]],
        [[[.23,2.27,1.48],[.669,2.757,1.485]],[[.314,3.01,1.333],[.812,1.667,1.335]]],
        {marco:0x76423b,ladrillo:true,teja:0x7b7366}),
      vivienda(8.047,7.868,0xdcd0bc,1.69,[[.221,1.581,1.296],[.731,1.416,2.549,'madera']],
        [[[.284,1.723,1.543],[.623,1.316,1.543]]],{piedra:0x615c58,tubo:true}),
      casa(9.274,'padreSharbel',7.601,0xbe8878,[],liso),
    ],{sinEje:true})),
]
