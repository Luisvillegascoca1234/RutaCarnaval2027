import { cuadra, acera, predio as casa, local, puerta, porton, pasaje, cortina } from './predios'

const calle='ADOLFO MIER', seis='6 DE OCTUBRE', pot='POTOSÍ', pag='PAGADOR'
const joyas=(nombre,tinta='oro',extra)=>local(nombre,'cristal',tinta,extra)

// Frente de Campero al mirar hacia el sur. La lista avanza de Velasco
// a Pagador dentro de cada paño. La caída está medida sobre la acera.
const azul=0x345f9c,blanco=0xe4dfcf,celeste=0x8fadb0
function puestos(ancho,chapa,lista){
  const n=lista.length
  const ocupacion=lista.flatMap(([tipo],i)=>{
    if(tipo==='paso'||tipo==='cerrado')return []
    const d=tipo==='envuelto'?1.313:tipo==='carro'?1.131:tipo==='perchero'?.892:1.061
    return [[(i+.04)/n,(i+.965)/n,d]]
  })
  return casa(ancho,'camperoMier',3.45,'arena',[],{
    puestos:lista,chapa,ocupacion,customRoof:true,sinBajante:true,sinPlaca:true,
  })
}

export const adolfoMier=[
  ...cuadra(calle,'SORIA GALVARRO',seis,
    acera(-762.01,1224.34,[
      casa(25.5,'casaReal',10.12,0xc46054,[puerta(),puerta('porton'),local('CASA REAL','abarrotes','negro',{bandera:'CASA REAL'}),local('CAMPOS DE SOLANA','abarrotes','oro'),puerta(),puerta()],{bandera:true,ejes:6,roof:'zinc'}),
      casa(10.5,'cinta',7.91,0xe29788,[local('','cortinaMetal','rosa'),porton(0x9e524b),local('DANIELA','cortinaMetal','rosa')],{marco:0xe5e0d4,bandera:true}),
      casa(18.9,'granRex',12.66,0xd87c5d,[],{plainRoof:true}),
      casa(16.2,'balconCorrido',8.21,0xd43530,[local('PRENDAMÁS','oficina','azul',{bandera:'PRENDAMÁS'}),local('LABORATORIO','oficina','verde',{bandera:'ANÁLISIS CLÍNICO'}),pasaje(),local('CIDRE','oficina','blanco')],{alero:0xf5f1ea,azulejos:true,zocalo:0xd43530}),
      casa(16.8,'balcones',8.54,'marfil',[puerta(),joyas('JOYERÍA','gris'),puerta('porton'),local('FOTOCOPIAS','libros','verde',{vertical:'COPIAS'})],{marco:0x813a3c,roof:'flat'}),
    ],{aparcar:[12.3,34.3,57.5,65.6],postes:[3.59,27.6,81.2],escolar:65.7,discontinua:true}),
    acera(-848.38,1208.48,[
      casa(22.8,'arcosMier',14.33,0xcc6856,[],{plainRoof:true}),
      casa(42.6,'comibol',8.63,'blanco',[],{plainRoof:true}),
      casa(9.3,'vecindad',7.46,'cemento',[puerta(),local('','abarrotes'),puerta()]),
      casa(15.1,'casaReal',9.48,'humo',[puerta(),local('','malla'),local('','ropa'),puerta(),local('','optica')],{marco:0x54473a,ejes:4,roof:'flat'}),
    ],{aparcar:[],semaforo:'fin',colegio:true,postes:[9.5,57.9,78],baranda:[38.3,48.1],barandaAmarilla:true,sombrillas:[32.24] })),
  ...cuadra(calle,seis,pot,
    acera(-674.88,1248.61,[
      casa(27.7,'clubMier',9.91,'granate',[],{plainRoof:true}),
      casa(17.1,'joyerias',8.73,'cemento',[joyas('SEIKO','blanco'),puerta(),joyas('JOYAS','blanco'),puerta(),joyas('RELOJERÍA','verde')],{bandera:true,roof:'zinc'}),
      casa(11.7,'joyerias',8.38,'arena',[puerta(),joyas('ROSSDER','gris'),joyas('SELECT','verde',{bandera:'JOYERÍA SELECT'})],{roof:'tile'}),
      casa(11.2,'joyerias',8.88,'teja',[puerta('porton'),joyas('JOYERÍA','azul'),joyas('LÓPEZ','marino',{bandera:'JOYERÍA LÓPEZ'})],{bandera:true,roof:'tile'}),
      casa(10.1,'sillaresParis',13.264,0xb5a28c,[],{plainRoof:true,sinBajante:true,sinPlaca:true}),
    ],{aparcar:[17.2,59.1],baldosas:true}),
    acera(-750.03,1238.13,[
      casa(13.3,'vecindad',7.94,'cal',[cortina(0x994b53),puerta(),local('VIVA','celulares','viva'),puerta()]),
      casa(13.5,'casona',8.65,'arena',[joyas('','oro'),puerta('porton'),joyas('FÉNIX','negro')],{marco:0x914830}),
      casa(10.2,'vecindad',7.67,'cal',[puerta(),local('FARMACIA BRASIL','botica','verde',{bandera:'FARMACIA BRASIL'})]),
      casa(15.4,'listones',17.65,'blanco',[local('TIGO','celulares','tigo'),puerta(),local('','oficina')],{marco:0x254774,alero:0x244566}),
      casa(22.9,'adobe',4.61,'crema',[puerta('porton'),joyas('ROYAL','verde'),puerta(),joyas('LONDRES','blanco',{vertical:'JOYERÍA'}),puerta()],{zocalo:0x5c453f}),
    ],{aparcar:[],semaforo:'inicio'})),
  ...cuadra(calle,pot,pag,
    acera(-562.03,1279.78,[
      casa(12.7,'ladrilloMier',17.42,'ladrillo',[puerta(),local('Coca-Cola','abarrotes','rojo'),cortina()],{plainRoof:true}),
      casa(9.7,'listones',14.18,'marfil',[local('','malla'),puerta(),local('','oficina')],{marco:0xbf634b,zocalo:0xbb6b5d}),
      casa(11.5,'ladrillo',14.66,'ladrillo',[local('VILLA IMPERIAL','gastronomia','rojo',{bandera:'VILLA IMPERIAL'}),cortina(),puerta()]),
      casa(14.1,'mirador',7.55,'arena',[puerta(),local('FOTOS','afiches','verde'),local('MUEBLERÍA MARÍA','malla','oro')],{marco:0x604838}),
      casa(10.7,'adobe',4.57,'gris',[puerta(),joyas('JOYERÍA','blanco'),puerta()]),
      casa(10.1,'taller',4.81,'marfil',[cortina(),local('FOTO VELOZ','afiches','amarillo'),puerta()],{proyeccion:'FOTO VELOZ'}),
      casa(11.8,'galeria',14.41,'ocre',[puerta(),local('FOTOGRAFÍA','afiches','verde'),local('','ropa')]),
      casa(15.2,'mirador',13.39,'rosa',[local('SOCCER','ropa','agua'),puerta(),cortina(),local('EMPORIO SPORT','ropa','marino')],{marco:0xbf5655,alero:0xbe5854}),
      casa(10.4,'sofiaMier',4.72,0xb85a50,[],{roof:'zinc',sinBajante:true}),
    ],{aparcar:[10.8,37.5,71.1],baldosas:true,semaforo:'fin'}),
    acera(-667.95,1260.8,[
      casa(15.8,'jeanCarloPotosi',4.66,0xdecfb0,[],{plainRoof:true,sinBajante:true,sinPlaca:true}),
      casa(14.2,'farmaciaJose',21.67,'cal',[pasaje(),local('FARMACIA SAN JOSÉ','botica','blanco',{bandera:'SAN JOSÉ'}),puerta()],{plainRoof:true}),
      casa(15.9,'mirador',8.03,'rosa',[puerta(),local('','abarrotes'),porton(0xd0b88f),cortina()]),
      casa(7.5,'tapial',4.22,'cemento',[puerta('porton'),puerta()]),
      casa(10.7,'pintados',4.31,'humo',[puerta(),local('MEGA COLOR','afiches','rojo'),puerta()],{proyeccion:'MEGA COLOR',zocalo:0x973b39}),
      casa(18.1,'cornisa',4.68,'salmon',[puerta(),puerta(),local('FOTOCOPIAS','libros','marino',{bandera:'FOTOCOPIAS'}),puerta()],{zocalo:0x80765e,roof:'zinc'}),
      casa(10.1,'adobe',4.3,'cal',[puerta(),local('PELUQUERÍA','cristal','oro',{vertical:'UNISEX'}),puerta()],{zocalo:0x903735}),
      casa(17.1,'modernaMier',4.57,'cal',[],{customRoof:true,sinBajante:true,sinPlaca:true,ocupacion:[[.032,.114,.697],[.654,.71,.412]]}),
    ],{aparcar:[],baldosas:true})),
  ...cuadra(calle,pag,'VELASCO GALVARRO',
    acera(-478.49,1303.83,[
      casa(20.4,'comerciosEspecial',8.34,0xe1c3af,[],{plainRoof:true,sinBajante:true,sinPlaca:true,ocupacion:[[.027,.114,.79],[.447,.515,.755]]}),
      casa(4.76,'fullJeansMier',8.46,'ladrillo',[],{ladrilloVisto:true,sinBajante:true}),
      casa(3.32,'tapiaKiosco',5.21,0xcca799,[],{roof:'zinc',ocupacion:[[.546,.981,.771]]}),
      casa(11.72,'agenciaMier',7.51,0xd2965c,[],{plainRoof:true,sinBajante:true,ocupacion:[[.525,.652,.762]]}),
      casa(5.89,'torreMier',16.672,0xc1542e,[],{ladrilloVisto:true,plainRoof:true,sinBajante:true,ocupacion:[[.269,.962,.813]]}),
      casa(4.71,'frialCampero',4.313,'humo',[],{sinBajante:true}),
      casa(18.24,'comercialFortaleza',5.79,0xe2c89c,[],{plainRoof:true,sinBajante:true,sinPlaca:true,ocupacion:[
        [.039,.181,.677],[.235,.377,.687],[.441,.581,.694],[.628,.761,.681],[.819,.994,.759],
      ]}),
    ],{aparcar:[8.8],conos:true}),
    acera(-551.16,1293.13,[
      puestos(23.5,0xc65248,[
        ['envuelto',azul,.41],['envuelto',0xb3aaa0,.43],['estructura',celeste,1.66],
        ['envuelto',celeste,.428],['envuelto',0x6d8b95,.437],['envuelto',0x696788,.501],
        ['envuelto',0xc45b38,.379],['cerrado'],
      ]),
      puestos(24.4,0xa14b3a,[
        ['ropa',blanco,1.566],['ropa',blanco,1.308],['paso'],['perchero'],
        ['perchero'],['envuelto',0xb9b7aa,.371],['carro',0xbec2ac,2.74],['estructura',0x92a3b6,2.78],
      ]),
      puestos(25.4,0xbe5548,[
        ['ropa',celeste,2.278],['perchero'],['perchero'],['ropa',celeste,1.492],
        ['ropa',0x3e5b8c,1.563],['ropa',blanco,1.416],['ropa',azul,1.387],['ropa',azul,1.462],
      ]),
    ],{mercado:true,aparcar:[14.7,21.4,28.4,35.4,41.1,47.3,53.7]})),
]
