import { pagadorEste, pagadorOeste } from './noreste/colas'
import { cuadra, acera, predio as casa } from './predios'

const calle='PAGADOR', soto='SOTOMAYOR', avenida='SARGENTO FLORES'
const libre={plainRoof:true,customBlock:true,muroHasta:0,sinPlaca:true}
const frente=(b,estilo,h,color,extra)=>casa(b,estilo,h,color,[],{plainRoof:true,...extra})
const tapia=(b,color,tipo,h=4.53)=>frente(b,'tapiaPagadorNorte',h,color,{tipo,roof:['tejas','verde','estrecha'].includes(tipo)?'tile':'zinc'})
const patio=(ancho,tipo,alto=3.44)=>frente(ancho,'patioPagadorNorte',alto,'marfil',{...libre,tipo,retiro:2.24})
export function policlinicaSotomayor(ancho=1) {
  return frente(ancho,'policlinicaSotomayor',8.12,0xf1eeea,{...libre,retiro:3.2})
}

// Los metros a lo largo del eje aumentan hacia el sur, aun en el lado
// de los jardines donde la entrada de cada casa se ve al revés.
export const pagadorSotomayor=[
  ...cuadra(calle,soto,avenida,
    acera(-186.81,-154.83,[
      frente(4.93,'astaSotomayor',6.01,0xc7b99d,{sinPlaca:true}),
      tapia(4.65,0xd0bea6,'pareja',3.61),
      tapia(6.81,0xcfc8bd,'roja'),
      tapia(1.72,0xc3af8f,'estrecha',3.95),
      tapia(8.52,0xc6a584,'tierra'),
      tapia(9.54,0xb7afa2,'gris'),
      tapia(5.59,0xd1baa0,'tienda'),
      tapia(7.4,0xd8c6ad,'porton'),
      tapia(7.9,0xdfd1b8,'damero'),
      frente(10.4,'miradoresPagadorNorte',6.62,0xd0a08c),
      tapia(10.38,0xb7a07b,'desgaste',4.86),
      frente(13.28,'azulejoPagadorNorte',6.93,0xeae4d4),
      tapia(7.3,0xdccbb1,'tejas',3.49),
      tapia(10.9,0x99bba5,'verde',4.18),
      frente(10.75,'portonesPagadorNorte',6.84,0xe7d8b8),
      frente(9.14,'portonesPagadorNorte',6.91,0xdcb36b,{ocre:true}),
      frente(10.42,'tallerPagadorNorte',7.75,0xbeb8ad,{roof:'zinc'}),
      tapia(15.24,0xe2d5bf,'vieja',6.21),
    ],{postes:[5.83,18.76,41.51,84.37,116.53],aparcar:[5.73,15.73,22.39,63.28,90.47,134.29,141.28,148.31]}),
    acera(-163.26,-302.3,[
      frente(20.35,'muroSotomayor',3.41,0xe2b69e,libre),
      patio(10.57,'blanca'),
      frente(10.69,'obraPagadorNorte',15.48,0xbdafa4,{...libre,fondo:12.37}),
      patio(10.57,'seto'),
      patio(10.02,'ladrillo',6.81),
      patio(10.22,'gris',6.86),
      patio(17.87,'hastiales',6.53),
      patio(9.67,'taller'),
      frente(10.34,'obraPagadorNorte',9.827,'ladrillo',{...libre,cruda:true,fondo:10.42}),
      policlinicaSotomayor(28.28),
    ],{postes:[12.31,54.54,98.78,137.36],arboles:[128.38,132.59],poda:true,aparcar:[22.71,37.21,102.76]})),
  // El giro de la calzada de Sargento Flores separa los números 4577 y 4593.
  ...cuadra(calle,avenida,'OBLITAS',
    acera(-198.35,-119.46,[
      frente(10.47,'kioscosPagadorNorte',3.84,0xeeeae7,{roof:'zinc',customRoof:true,sinPlaca:true}),
      frente(6.08,'almacenPagadorNorte',5.76,0xeddccc),
      frente(5.19,'farmaciaBelen',9.57,0xc78a78,{ladrilloVisto:true}),
      frente(10.63,'galeriaPagadorNorte',6.49,0xecd19e),
      frente(3.11,'cocheraSargento',4.26,0xb2a091,{roof:'zinc'}),
    ],{sinFin:true,aparcar:[13.44],postes:[9.99]})),
  // La cuadra larga que continúa al norte se ve desde la esquina y sigue
  // cerrada al paso en Sotomayor. Su tramo lejano está en noreste/colas.js.
  ...cuadra(calle,'SANTA CRUZ',soto,
    acera(-151.59,-305.64,[
      ...pagadorEste,
      tapia(8.171,0xdbbfb5,'rosada',4.35),
      frente(5.728,'ventanasEnPunta',9.56,'ladrillo',{ladrilloVisto:true}),
      tapia(9.653,0xc6b59e,'tres'),
    ],{sinInicio:true,sinEje:true}),
    acera(-130.45,-427.97,[
      ...pagadorOeste,
      frente(6.659,'galeriaSotomayor',8.88,0xdbcab3),
      frente(3.498,'galeriaSotomayor',4.01,0xaeb9b9,{azul:true}),
      frente(3.349,'galeriaSotomayor',6.78,0x913e37,{granate:true}),
      tapia(8.71,0xcaba9d,'esquina',4.56),
    ],{sinInicio:true,sinEje:true})),
]
