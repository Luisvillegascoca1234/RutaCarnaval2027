import { policlinicaSotomayor } from './pagadorSotomayor'
import { cuadra, acera, predio as casa, local, puerta, cortina, porton } from './predios'

const calle='SARGENTO FLORES',pag='PAGADOR',vel='VELASCO GALVARRO',prol='PROL. VELASCO'
// Al pie de Pagador la calzada se bifurca. El límite oriental sigue el
// quiebre de la acera hasta la plazuela triangular del Periodista.
export const sargentoFlores=[
  ...cuadra(calle,pag,prol,
    acera(-187.87,-106.83,[
      casa(8.7,'tapial',4.32,'ladrillo',[puerta('porton')]),
      casa(7.6,'adobe',3.68,'tierra',[puerta(),local('VULCANIZADORA','repuestos','gris')],{roof:'zinc'}),
    ],{sinFin:true,aparcar:[]}),
    acera(-166.98,-76.32,[
      casa(8.4,'adobe',4.02,'piedra',[puerta(),puerta('malla')],{roof:'zinc'}),
      casa(8.1,'taller',3.79,'ladrillo',[puerta('porton'),porton(0x894133)]),
      casa(9.5,'tapial',3.98,'tierra',[porton(0x43735b),puerta()]),
      casa(10.5,'vecindad',7.41,'piedra',[],{ejes:3,marco:0x794336}),
    ],{sinInicio:true,aparcar:[9,27.2]}),
    acera(-207.39,-87.25,[
      casa(13.1,'ladrillo',7.41,'ladrillo',[porton(0x704b38),puerta(),puerta('malla')],{marco:0x5b3c2e,zocalo:0x845764,azulejos:true}),
      casa(8.1,'cinta',7.55,'humo',[puerta(),porton(0x534034)]),
      casa(8.6,'tapial',3.29,'tierra',[puerta('porton')]),
      casa(5.4,'adobe',4.21,'crema',[local('VIAJEROS DEL TIEMPO','madera','blanco')]),
      casa(19.6,'tapial',3.71,'agua',[porton(0x824633),puerta(),porton(0x8a4637)]),
    ],{sinFin:true,aparcar:[26.5,33.1,39.3,46.2],arboles:[18.1,31,48.2],poda:true})),
  ...cuadra(calle,prol,vel,
    acera(-175.84,-42.14,[
      casa(12.7,'tapial',3.93,'esmeralda',[porton(0x753735)]),
      casa(11.8,'mirador',7.48,'cal',[porton(0x7c5548),local('','malla'),puerta()]),
      casa(6.6,'taller',4.27,'perla',[puerta('malla'),puerta()]),
    ],{sinInicio:true,sinFin:true,arboles:[4.7,18.3],poda:true,aparcar:[7.43,14.4,20.8]}),
    acera(-126.85,-12.01,[
      casa(25.6,'carreteras',14.93,'ladrillo',[],{plainRoof:true}),
      casa(11.9,'cinta',7.31,'humo',[puerta('porton'),puerta('malla'),puerta()],{marco:0x895148}),
      casa(14.8,'ladrillo',11.52,'ladrillo',[cortina(0x938f88),puerta(),cortina(),puerta()],{marco:0x8b7362}),
      casa(9.3,'ladrillo',11.37,'ladrillo',[porton(0x925e45),puerta()]),
    ],{sinFin:true,aparcar:[8.7,15.5,39.9,53.1]}),
    acera(-106.04,29.05,[
      casa(11.4,'cinta',7.53,'blanco',[porton(0x8c584f),puerta('porton'),puerta('malla')]),
      casa(33.9,'galpon',4.11,'cal',[porton(0xb6b8b4),puerta() ],{zocalo:0xa94a40}),
    ],{sinInicio:true,sinFin:true,aparcar:[11.6,36.4]})),
  ...cuadra('PROLONGACIÓN VELASCO GALVARRO','SOTOMAYOR',calle,
    acera(-133.49,-197.33,[
      casa(16.4,'cinta',8.11,'rosa'),
      casa(22.3,'adobe',4.37,'crema'),
      casa(17.3,'ladrillo',11.56,'ladrillo',[porton(),puerta('porton')]),
      casa(23.5,'taller',4.81,'humo',[porton(),puerta(),porton()]),
      casa(18.2,'adobe',4.53,'damasco'),
      casa(16.4,'tapial',4.41,'ocre',[puerta('porton'),porton()]),
      casa(12.4,'vecindad',7.41,'piedra'),
    ],{aparcar:[64.1,79.2,93.6,100.2,107,115.2]}),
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
