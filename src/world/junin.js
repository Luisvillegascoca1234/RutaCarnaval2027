import { cuadra, acera, predio as casa, local, cortina, porton, puerta, pasaje } from './predios'

const calle='JUNÍN', seis='6 DE OCTUBRE', pot='POTOSÍ', pag='PAGADOR', vel='VELASCO GALVARRO'
const cartel=(t,c='blanco')=>local(t,'afiches',c,{bandera:t})

export const junin=[
  ...cuadra(calle,'SORIA GALVARRO',seis,
    acera(-735.35,1138.6,[
      casa(13.1,'balcones',8.91,'marfil',[puerta(),local('SASTRERÍA LUIS','ropa','agua'),puerta(),cortina()],{marco:0x624433,roof:'zinc'}),
      casa(7.3,'tapial',4.18,'arena',[porton(),puerta()]),
      casa(21.4,'encofrado',9.38,'cemento',[],{plainRoof:true}),
      casa(11.2,'tapial',5.73,'rosaViejo',[puerta(),puerta('porton')]),
      casa(8.4,'cinta',9.42,'cal',[puerta(),cartel('SEGURIDAD','azul')],{marco:0x527767}),
      casa(14.1,'listones',8.34,'maiz',[puerta(),local('','libros'),puerta('porton'),cortina()],{marco:0xa05b4c,pisos:1}),
      casa(12.4,'gestores',11.84,'arena',[puerta(),local('','oficina'),puerta()],{plainRoof:true}),
    ],{aparcar:[],semaforo:'fin'}),
    acera(-818.8,1120.23,[
      casa(19.7,'cercoJunin',2.644,'gris',[],{customBlock:true}),
      casa(13.6,'torreVerde',29.41,'blanco',[puerta(),local('','oficina'),puerta('porton')],{plainRoof:true}),
      casa(10.3,'vecindad',8.14,'rosa',[local('ÓPTICA','optica','rojo',{vertical:'ÓPTICA'}),puerta(),cortina()]),
      casa(7.8,'patio',4.65,'arena',[porton(0x45739e),puerta()]),
      casa(10.1,'mirador',23.97,'cal',[local('GOVINDA','gastronomia','azul',{bandera:'GOVINDA'}),puerta('porton')],{plainRoof:true}),
      casa(14.2,'vecindad',10.73,'rosa',[puerta(),local('SASTRERÍA','ropa','oro',{bandera:'SASTRERÍA'}),puerta(),puerta()],{marco:0x803e31}),
      casa(17.1,'vecindad',13.16,'cal',[local('INTERNET','malla','blanco',{reja:true}),puerta(),local('','malla'),local('GARABATOS','malla','oro')],{marco:0x675443,zocalo:0x705956,azulejos:true,pisos:3}),
    ],{aparcar:[26.6,44.2,62.4]})),
  ...cuadra(calle,seis,pot,
    acera(-645.67,1166.34,[
      casa(11.9,'gata',8.15,'arena',[local('','afiches'),puerta('porton'),local('AMERICAN','ropa','marino')],{roof:'tile'}),
      casa(12.7,'balcones',8.36,'azul',[puerta('porton'),cortina(0xb3a090),local('SAKURA','gastronomia','amarillo',{vertical:'SAKURA'})],{marco:0xdcd9c7,moldura:0xc8bda8}),
      casa(7.7,'mirador',7.12,'agua',[porton(0x19645a),puerta()]),
      casa(17.6,'sillares',7.8,'arena',[local('','oficina'),puerta(),porton(0x277160),puerta()],{marco:0x266655}),
      casa(13.3,'cinta',20.64,'damasco',[puerta(),pasaje('EDIF. JUNÍN','negro'),local('','oficina')],{marco:0x733b2d,alero:0x9d5346,bandera:true}),
      casa(10.013,'sastreJunin',4.271,0xbca987,[],{plainRoof:true,sinBajante:true}),
      casa(3.164,'ormojJunin',4.501,0xc6b499,[],{lateral:true,customRoof:true,sinPlaca:true,sinBajante:true}),
    ],{aparcar:[],semaforo:'fin'}),
    acera(-723.82,1153.68,[
      casa(11.2,'cornisa',8.18,'cal',[cortina(0x50685d),puerta(),cortina()],{roof:'flat',marco:0x395a41}),
      casa(12.7,'cornisa',5.16,'crema',[puerta('porton'),puerta(),puerta()],{roof:'flat'}),
      casa(8.2,'adobe',4.48,'humo',[puerta(),local('','ropa')]),
      casa(11.2,'ladrillo',14.11,'ladrillo',[local('','abarrotes'),pasaje(),cortina()]),
      casa(11.6,'cinta',7.16,'arena',[local('ÓPTICA','optica','blanco'),puerta(),cortina()],{marco:0x425567}),
      casa(11.1,'casona',8.37,'gris',[puerta(),local('','libros'),puerta()]),
      casa(12.7,'casaPiedra',9.18,'marfil',[],{plainRoof:true}),
    ],{aparcar:[42.5],semaforo:'inicio'})),
  // El pequeño cambio de dirección de la calle queda al oeste del Liceo.
  ...cuadra(calle,pot,pag,
    acera(-600.06,1181.79,[
      casa(15.9,'upo',26.78,'ladrillo',[local('','oficina','gris',{reja:true}),local('','oficina','gris',{reja:true}),pasaje()],{plainRoof:true}),
      casa(17.9,'tapial',4.92,'tierra',[puerta(),puerta(),puerta()]),
    ],{aparcar:[],baldosas:true,semaforo:'inicio',sinFin:true,sombrillas:[5.11]}),
    acera(-639.2,1179.69,[
      casa(20.6,'proveedora',25.21,'ladrillo',[puerta('porton'),local('','abarrotes'),local('','abarrotes'),local('','abarrotes'),local('','abarrotes')],{plainRoof:true}),
      casa(7.9,'adobe',4.31,'damasco',[puerta(),local('ENTEL','celulares','celeste',{bandera:'INTERNET'})]),
      casa(7.1,'adobe',4.43,'cal',[puerta(),cartel('IMPRESIÓN','verde')]),
    ],{aparcar:[],sinFin:true}),
    acera(-542.7,1202.99,[
      casa(9.2,'cornisa',5.36,'arena',[puerta('porton'),puerta()]),
      casa(12.3,'adobe',4.33,'marfil',[puerta(),local('SOY BELLA','cristal','rosa'),local('ENTEL','celulares','celeste',{vertical:'FOTOCOPIAS'})]),
      casa(21.6,'liceo',7.44,'crema',[],{plainRoof:true}),
      casa(16.34,'lanaJunin',8.12,0xe9d2a6,[],{roof:'tile',plainRoof:true,sinBajante:true,sinPlaca:true}),
    ],{aparcar:[],sinInicio:true,colegio:true,baranda:[26.3,36.2],escolar:16.7}),
    acera(-603.65,1191.87,[
      casa(14.8,'adobe',4.21,'cal',[puerta(),porton(0x434744),puerta()]),
      casa(31.3,'ignacioLeon',8.65,'cal',[],{retiro:2.94,plainRoof:true}),
      casa(6.4,'tapial',4.24,'cal',[puerta(),puerta('porton')]),
      casa(11.6,'adobe',4.12,'marfil',[cortina(0x788b6c),puerta(),cartel('FOTOCOPIAS','verde')],{roof:'zinc'}),
    ],{aparcar:[24.7],sinInicio:true,colegio:true,sombrillas:[45.2]})),
  ...cuadra(calle,pag,vel,
    acera(-458.21,1229.8,[
      casa(16.3,'vidrieriaJhoana',8.56,0xe5decb,[],{plainRoof:true,sinBajante:true}),
      casa(8.7,'tapial',4.48,'marfil',[porton(0x8d5745)]),
      casa(12.7,'vecindad',8.04,'cal',[cortina(),puerta(),local('','abarrotes')]),
      casa(8.3,'ladrillo',10.58,'ladrillo',[puerta(),cortina()]),
      casa(25.6,'esquinaVerde',4.57,'crema',[],{roof:'tile'}),
    ],{aparcar:[],semaforo:'inicio'}),
    acera(-530.36,1218.5,[
      casa(10.3,'cornisa',5.18,'cal',[puerta(),local('','libros')],{roof:'zinc'}),
      casa(12.4,'pintados',4.14,'rosa',[cortina(),cartel('IMPRENTA','blanco'),puerta()]),
      casa(11.6,'adobe',4.27,'cal',[local('IMPRENTA','libros','azul'),puerta(),puerta()]),
      casa(10.3,'cinta',14.46,'crema',[cortina(),puerta(),porton()]),
      casa(14.3,'talleresHerrera',17.26,'ladrillo',[puerta(),local('','ferreteria'),cortina()]),
      casa(14.2,'obraJunin',14.079,'ladrillo',[],{customBlock:true,muroHasta:0,customRoof:true,sinBajante:true,sinPlaca:true}),
    ],{aparcar:[14.7,28.1,45.3],baldosas:true})),
]
