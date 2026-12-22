// Ochavas de Junín, Adolfo Mier y Bolívar con Tejerina y Tarapacá.
import { corteMercado, esquinaMercado } from './mercadoBolivar'
import { c } from './notacion'

export const ochavasCentro = [
  // Junín y Tejerina: esquina blanca de ventanas corridas.
  [-23.39, 1378.49, -21.55, 1377.49, 2.6, 'JUNÍN', c(0, 3.7, 14.2, 0xf1efe8, `#0,3.7,3.7,13.9:cfe0cf =0,3.7,13.8,14.2,.5:efeee6 F1.85,3.6,1.7,5:e9e9e2^2+3.2!c =0,3.7,3.3,3.7,.5:e6e6dc #0,3.7,.1,3.3:93b09a T1.85,2.6,2.6!a ~.1,3.6,2.8,.85:e9e2d8!r`, { lad: 1 })],
  // Junín y Tejerina: edificio gris de balcones curvos.
  [-10.3, 1371.29, -12.16, 1372.31, 2.6, 'JUNÍN', c(0, 3.7, 17.4, 0xa3947f, `U.1,3.6,3.9,17.2,.7:a3947f =0,3.7,16.8,17.4,1:8d7f6b H1.85,3.2,1.9,5:4a4238^3+3.25 =.2,3.5,7,7.35,.8:93856f^2+3.25 #0,3.7,.1,3.8:eceae4 #0,3.7,1.4,1.5:8f96a0 T1.85,2.7,2.8!a K1.85,2.7,.4,3.3`)],
  // Junín y Tarapacá: obra de balcones curvos.
  [86.87, 1411.45, 88.76, 1410.45, 2.4, 'JUNÍN', c(0, 3.4, 25.4, 0xa89583, `#0,3.4,3.9,25:3d342d =0,3.4,3.6,3.9,1:b0aa9c =0,3.4,6.7,7,.9:b0aa9c^6+3 =0,.25,3.9,25,.3:b0aa9c =3.15,3.4,3.9,25,.3:b0aa9c =0,3.4,4.1,4.3,.95:8a7a66^6+3 =0,3.4,4.8,4.95,.95:8a7a66^6+3 =0,3.4,24.9,25.4,1.1:b0aa9c #0,3.4,.1,3.6:e2ddd2 C1.7,2.3,2.9:5a3a32`)],
  // Mercado Bolívar: las cuatro torres de esquina.
  [-30.76, 1443.61, -31.78, 1441.74, corteMercado, 'ADOLFO MIER', esquinaMercado()],
  [67.74, 1473.19, 69.6, 1472.18, corteMercado, 'ADOLFO MIER', esquinaMercado()],
  [-56.26, 1532.25, -58.11, 1533.24, corteMercado, 'BOLÍVAR', esquinaMercado()],
  [41.72, 1563.37, 42.73, 1565.26, corteMercado, 'BOLÍVAR', esquinaMercado()],
]
