import { policlinicaSotomayor } from './pagadorSotomayor'
import { cuadra, acera, predio as casa, local, puerta, cortina, porton } from './predios'

const calle='SARGENTO FLORES',pag='PAGADOR',vel='VELASCO GALVARRO',prol='PROL. VELASCO'
// Al pie de Pagador la calzada se bifurca. El límite oriental sigue el
// quiebre de la acera hasta la plazuela triangular del Periodista.
export const sargentoFlores=[
  ...cuadra(calle,pag,prol,
    acera(-187.87,-106.83,[
      casa(7.62,'medianeraGomeria',4.866,0xb47859,[],{plainRoof:true,sinBajante:true}),
      casa(7.19,'gomeraEsquina',5.797,0xa58e71,[],{plainRoof:true,sinBajante:true,ocupacion:[[.287,.86,.561]]}),
    ],{sinFin:true,aparcar:[],postes:[3.24]}),
    acera(-166.98,-76.32,[
      casa(7.47,'revoqueGastado',3.549,0xb29b83,[],{
        vanos:[[.141,.957,'madera',2.426],[.347,1.116,'reja',1.414],[.891,1.078,'tabla',2.196]],
        customRoof:true,metal:1,flecha:.862,altoBase:.341,antepecho:1.833,grieta:.59,
      }),
      casa(9.844,'adobeRemendado',3.107,0x967257,[],{roof:'zinc',sinBajante:true,ocupacion:[[.376,.474,.802]]}),
      casa(6.156,'salienteCrudo',7.561,0x988369,[],{plainRoof:true,sinBajante:true}),
      casa(13.498,'naranjaFlores',6.591,0xce7041,[],{customBlock:true,muroHasta:0,sinPlaca:true,plainRoof:true}),
    ],{sinInicio:true,postes:[18.476,33.107],aparcar:[12.034,28.219]}),
    acera(-207.39,-87.25,[
      casa(17.771,'ladrilloMalva',6.87,0x936776,[],{plainRoof:true,sinBajante:true,ladrilloVisto:true}),
      casa(15.53,'casaBlancaFlores',6.47,0xe4dfd3,[],{plainRoof:true,sinBajante:true,customRoof:true}),
      casa(10.701,'tapiaViajeros',3.111,0xb27755,[],{sinBajante:true}),
      casa(4.667,'viajerosFlores',3.946,0xccb697,[],{customRoof:true,sinBajante:true}),
      casa(6.402,'tapiaEsmeralda',3.859,0x6bac94,[],{primera:true,sinBajante:true}),
    ],{sinFin:true,aparcar:[33.6,40.111,49.649],arboles:[13.54,21.342,27.062,31.439,44.871],
       postes:[8.82,23.04,54.227],poda:true})),
  ...cuadra(calle,prol,vel,
    acera(-175.84,-42.14,[
      casa(8.76,'tapiaEsmeralda',3.858,0x6bac94,[],{sinBajante:true}),
      casa(9.351,'muroHuari',6.366,0x9d7860,[],{plainRoof:true}),
      casa(13.059,'tiendaPomelo',7.241,0x9b8566,[],{plainRoof:true}),
    ],{sinInicio:true,sinFin:true,arboles:[4.042,13.162],postes:[1.778,18.47],poda:true,aparcar:[6.104,15.346,27.866]}),
    acera(-126.85,-12.01,[
      casa(25.68,'carreteras',14.93,'ladrillo',[],{plainRoof:true}),
      casa(17.648,'muroCarreteras',3.422,0xadad9c,[],{sinBajante:true}),
      casa(18.62,'columnasFlores',9.457,0xeae3d2,[],{plainRoof:true,ladrilloVisto:true,ocupacion:[[.385,.749,1.183]]}),
    ],{sinFin:true,postes:[15.227,43.49],macetas:[50.456],aparcar:[8.7,15.5,21.21,39.9,53.1]}),
    acera(-106.04,29.05,[
      casa(16.931,'saciFlores',10.901,0xba7255,[],{ladrilloVisto:true,plainRoof:true}),
      casa(29.17,'naveBlanca',6.181,0xeeeee4,[],{customBlock:true,muroHasta:0,sinPlaca:true,plainRoof:true}),
    ],{sinInicio:true,sinFin:true,postes:[25.267],macetas:[3.411,17.138,27.44,37.867],aparcar:[11.6,36.4]})),
  ...cuadra('PROLONGACIÓN VELASCO GALVARRO','SOTOMAYOR',calle,
    acera(-133.49,-197.33,[
      casa(16.4,'cinta',8.11,'rosa'),
      casa(22.3,'adobe',4.37,'crema'),
      casa(17.3,'ladrillo',11.56,'ladrillo',[porton(),puerta('porton')]),
      casa(23.5,'taller',4.81,'humo',[porton(),puerta(),porton()]),
      casa(18.2,'adobe',4.53,'damasco'),
      casa(16.4,'tapial',4.41,'ocre',[puerta('porton'),porton()]),
      casa(12.4,'naranjaFlores',6.591,0xce7041,[],{customBlock:true,muroHasta:0,plainRoof:true,sinPlaca:true}),
    ],{aparcar:[64.1,79.2,93.6,100.2,107],bolardos:[120.316,121.422,122.528,123.634,124.74]}),
    acera(-159.14,-64.88,[
      casa(18.5,'galpon',5.24,'gris',[porton(),puerta()]),
      casa(22.3,'tapial',4.42,'humo',[porton(),puerta('porton')]),
      casa(11.6,'adobe',4.38,'arena'),
      casa(14.7,'oficinas',10.67,'salmon',[porton(0x987360),puerta()]),
      casa(10.3,'ladrillo',14.11,'ladrillo',[puerta(),porton()]),
      casa(19.6,'prolongacion',11.53,'maiz',[],{marco:0x9f4e30,plainRoof:true}),
      casa(20.3,'prolongacion',17.65,'blanco',[],{marco:0xe3e1d9,plainRoof:true}),
      casa(11.8,'carreteras',14.93,'ladrillo',[],{plainRoof:true}),
    ],{aparcar:[56.4,68.3,94]})),
  // Retornos que se alcanzan a ver desde el parque Achával.
  ...cuadra(calle,'LIRA',pag,
    acera(-195.99,-162.11,[
      policlinicaSotomayor(36.9),
    ],{eje:'',sinInicio:true,arboles:[7.43,15.72],postes:[3.968,27.981],aparcar:[8.3,14.8,22.5,28.85]})),
]
