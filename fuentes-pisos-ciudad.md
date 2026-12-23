# Pisos del centro, norte, este y sur

Qué se ve en el suelo de cada cuadra y en qué foto. Es la base de `src/world/pisos/ciudad.js`,
`ciudadAceras.js` y `ciudadMarcas.js`. El recorrido del Carnaval va aparte, en `rutaEste.js` y `rutaOeste.js`.

- **Foto**: identificador de la panorámica oficial de Google, mirada en su visor. Con `aérea` no hay
  foto a pie de calle: el piso se estima por el color en la vista de satélite, y las aceras no se saben.
- **Lados**: izquierda y derecha mirando de la primera calle a la segunda.
- **Punto**: mitad de la cuadra en metros del juego (x al este, z al sur).
- La mayoría de las panorámicas son de 2015 a 2025; una calle puede haberse asfaltado después.

## 1 de Noviembre

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Soria Galvarro → La Paz | -695, 646 | asfalto | cemento | loseta | r9089F8cyp5r3lgpRZwbkQ |
| La Paz → 6 de Octubre | -617, 638 | asfalto | cemento | cemento | jdB2TD-Gew7vEQpRJERmIQ |
| 6 de Octubre → Potosí | -516, 632 | asfalto | cemento | cemento | OqDIOlhfX86Mpz3BO6gMYw |
| Potosí → Pagador | -426, 637 | asfalto | cemento | loseta | kNrUeEg8tkrNwSGH5J1JtA |
| Pagador → Velasco Galvarro | -340, 643 | asfalto | cemento | cemento | qz_9eTVlxPcGptDvSqUitg |
| Velasco Galvarro → Av. 6 de Agosto | -236, 647 | asfalto | sin acera hecha | cemento | A-XWGc7bexg8F-73wO2Z7w |
| Av. 6 de Agosto → Raika Bakovic | -117, 667 | hexagonal | cemento | cemento | gXOs_HVbTdO_ZqL8uxTVZg |
| Raika Bakovic → Av. Brasil | -14, 693 | asfalto | sin acera hecha | cemento | KdkW9T-fr4_3qLceeHHZgg |
| Av. Brasil → … | 133, 730 | asfalto | sin acera hecha | sin acera hecha | oR2hC6N6hPUJFBe4nal3xw |

## 21 de Enero

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Aroma | 304, 454 | asfalto | cemento | cemento | BoNNsgOXEFfm2XnzN2wkWg |

## 6 de Octubre

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| San Felipe → Aldana | -927, 1692 | asfalto (estimado) | — | — | aérea |
| Aldana → Murguía | -874, 1546 | asfalto | cemento | cemento | visor por coordenadas |
| Murguía → Sucre | -841, 1455 | asfalto | cemento | cemento | jXkNZuCs4hKDT9vpTowsCA |
| Sucre → Adolfo Mier | -790, 1320 | asfalto | cemento | cemento | EKoAOm8D_NhyPIORMSLJwg |
| Adolfo Mier → Junín | -743, 1188 | asfalto | cemento | cemento | 1eZ2_lZ1dCC4iRb_Qwro-A |
| Junín → Ayacucho | -712, 1099 | asfalto | cemento | cemento | YSTeAJ-KeFXLXlnipTYNAA |
| Ayacucho → Cochabamba | -678, 1006 | asfalto | cemento | cemento | L1vhIqbl4noXXSiKJ-tFkQ |
| Cochabamba → Caro | -645, 916 | asfalto | cemento y paños rojos | cemento | IGp5MGEcjHlR9x8tpCp_cg |
| Caro → Montesinos | -615, 833 | asfalto | cemento y paños rojos | cemento | WqGSflDuGCG4QDKuDrAGjQ |
| Montesinos → Herrera | -591, 748 | asfalto | cemento y paños rojos | cemento | t3ceX7ec1al5NuWn78Js8Q |
| Herrera → 1 de Noviembre | -575, 667 | asfalto | cemento y paños rojos | cemento | L4ZKjfxGzFyzIi5-TN1YZg |
| 1 de Noviembre → León | -560, 564 | asfalto | cemento y paños rojos | cemento | tmUwpOvKYz48FsYWhaFVCg |
| León → Rodriguez | -540, 437 | asfalto | cemento y paños rojos | cemento y paños rojos | awrzqs_mBSsqf3226lwOvA |
| Rodriguez → Aroma | -522, 321 | asfalto | cemento | adoquín rojizo | GZEuPdwgoW1-jXe3k-c74Q |
| Aroma → Av. Villarroel | -504, 202 | asfalto | cemento | cemento y paños rojos | FVxhVeB8wpfZmKkUuncdhQ |
| Av. Villarroel → Oblitas | -485, 71 | asfalto | cemento y paños rojos | cemento | A4tn7uu1_AKKiyJIPzdq_w |
| Oblitas → Lira | -468, -51 | asfalto | cemento | cemento | R76G9xgJDrn_aNOGrCKUMg |
| Lira → Av. Sargento Flores | -453, -147 | asfalto | cemento y paños rojos | cemento | WSjrlM0NJsi1OiQwEOZJPQ |
| Av. Sargento Flores → Sotomayor | -435, -263 | asfalto | cemento | cemento | vFQoFSTXwFOe1DgRcCtyFA |
| San Felipe → Arce | -976, 1847 | asfalto (estimado) | — | — | aérea |
| Arce → Santa Bárbara | -1002, 1960 | asfalto (estimado) | — | — | aérea |
| Sotomayor → … | -415, -399 | asfalto | cemento | cemento | J4JWFILiw7ysiUZNSM2sCA |

## Acceso al Hospital

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Tarija | -948, 1972 | asfalto (estimado) | — | — | aérea |

## Adolfo Mier

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Baptista | -1500, 996 | asfalto | cemento | cemento | visor por coordenadas |
| Tejerina → Av. Brasil | -90, 1421 | hexagonal | cemento | cemento | HCmv4gxGHcL9lqjHMexpCA |
| Tarapaca → Tejerina | 20, 1455 | hexagonal | cemento | cemento | jg0svrOu6aQJfc7bof0Zrw |
| … → Tarapaca | 129, 1486 | asfalto | cemento | cemento | 6BHmWkBdFfe3TBArBQP58w |
| Camacho → Petot | -1266, 1074 | asfalto | cemento | cemento | JkcOGPUvbjeQu_20Zg15bg |
| Petot → Av. Civica | -1343, 1048 | asfalto | cemento | cemento | Vx4NjXmM2ejnLdSSjm0x1A |
| Presidente Montes → Washington | -1083, 1132 | asfalto | cemento | cemento | l-FX5JEnAKgrLAZp6A7wQw |
| Washington → Camacho | -1173, 1103 | asfalto | cemento | cemento | vqF2F1W2qHaFrF_m4OPV0Q |
| 6 de Octubre → Soria Galvarro | -805, 1215 | asfalto | cemento | cemento | I9ihzH15s0dexTRY8oYRmg |
| Pagador → 6 de Octubre | -655, 1259 | asfalto | cemento | cemento | adbZJwJRHeGk8qM12QENlQ |
| Velasco Galvarro → Pagador | -513, 1299 | asfalto | cemento | cemento | exYp5G9xFKrh3HXA7ssVag |

## Aldana

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| 6 de Octubre → Soria Galvarro | -936, 1577 | asfalto | cemento | cemento | 1E6js2hp8DpHGO-qUsw40w |
| Soria Galvarro → La Plata | -1027, 1550 | asfalto | no se ve | cemento | q8liaqYHoAaF1ilcWW64AA |
| Pagador → Potosí | -723, 1647 | asfalto | cemento | cemento | QlxH-O0WWGGsnZjE20Ennw |
| Potosí → 6 de Octubre | -842, 1608 | asfalto | cemento | cemento | WirQBTN5nLBuaK3Pvnj7Eg |
| Velasco Galvarro → Pagador | -612, 1683 | asfalto | cemento | cemento | 6u55w_-2wRBwtnwnMpVVtQ |
| … → Av. Brasil | -330, 1806 | asfalto (estimado) | — | — | aérea |
| Av. Brasil → Tejerina | -206, 1834 | asfalto (estimado) | — | — | aérea |

## Arce

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → 6 de Octubre | -1036, 1893 | asfalto (estimado) | — | — | aérea |
| Tarija → Potosí | -848, 1930 | asfalto | cemento | cemento | _pWMhLfAG1ESPstMpia7WQ |

## Aroma

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| 6 de Octubre → La Paz | -608, 268 | asfalto | cemento | cemento | p7fF6C7dW_5m7ksiI-HMrg |
| Potosí → 6 de Octubre | -463, 266 | asfalto | cemento | cemento | 20m0c5ixmqZGewtP_lZd1A |
| Pagador → Potosí | -357, 270 | asfalto | adoquín rosado | cemento | 3CrEAvVBSt0if_m81ihAZg |
| Pagador → … | -282, 273 | asfalto | cemento | cemento | YIMwcojsvp7EMuU6ZYpHjQ |
| … → … | -227, 276 | asfalto | cemento | cemento | __dE-q1hTQj4CB3Im5RJrQ |
| … → Av. 6 de Agosto | -141, 280 | asfalto (estimado) | — | — | aérea |
| Av. 6 de Agosto → … | -21, 295 | asfalto (estimado) | — | — | aérea |
| Av. Brasil → Raika Bakovic | 64, 388 | asfalto (estimado) | — | — | aérea |
| Soria Galvarro → La Paz | -733, 271 | hexagonal | cemento | cemento | vuM-uQ5zGTWPucE9kNmlkA |

## Aroma A

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Tejerina | 216, 328 | asfalto | cemento | cemento | bGbHfNSQATnA2PnsMfpong |
| Tejerina → … | 323, 356 | asfalto | cemento | loseta | X3zbhPagjFqneMChRs3UGA |

## Aroma B

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Av. Brasil → … | 284, 397 | asfalto | cemento | cemento | KhSxKtL4BSxBF2jg-DoGgg |

## Av. Brasil

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Aldana | -301, 1988 | hexagonal | cemento | no se ve | -cUoLgoKbXUnvnwkfyDXqA |
| Aldana → Murguía | -243, 1769 | hexagonal | cemento | no se ve | nfJzsPVb2DkgWzGhQ5U7HQ |
| Murguía → … | -293, 1934 | hexagonal | no se ve | cemento | dVzTiJYvLbQvRuYYntVQtg |
| Murguía → Sucre | -217, 1666 | hexagonal | cemento | no se ve | LSxe-RXAiy8hdVPRLwoZzw |
| Sucre → Adolfo Mier | -175, 1509 | hexagonal | no se ve | cemento | QD1BYhblhAsaOoGsqe6P0A |
| Adolfo Mier → Murguía | -196, 1557 | hexagonal | no se ve | cemento | F7hKBW2JpxNMCIx3g5hK2Q |
| Adolfo Mier → Junín | -138, 1372 | asfalto | no se ve | cemento | tUORHMDaMkl9YREzCvmzww |
| Junín → Adolfo Mier | -145, 1370 | asfalto | no se ve | cemento | wO0Tv5GKi1tYNgbLRUFeMA |
| Junín → Ayacucho | -118, 1297 | asfalto | no se ve | cemento | 5UR4GgUjeyLZrBQyh7UCWA |
| Ayacucho → Junín | -124, 1295 | asfalto | no se ve | cemento | aduxJzyUmSWtl0Ku1uVO7g |
| Ayacucho → Av. del Ejército | -88, 1185 | asfalto | cemento | no se ve | TwRe4Qjj4n3NJ3IR0T-HeA |
| Av. del Ejército → Ayacucho | -96, 1183 | asfalto | no se ve | cemento | TwRe4Qjj4n3NJ3IR0T-HeA |
| Av. del Ejército → Caro | -59, 1083 | asfalto | cemento | no se ve | rdXdaXKSJczDHRTC_VWEvw |
| Caro → Av. del Ejército | -67, 1081 | asfalto | no se ve | cemento | rdXdaXKSJczDHRTC_VWEvw |
| Caro → … | -33, 991 | asfalto | cemento | no se ve | l8Uf9ZtLrOKw1S-vZJJemQ |
| … → Caro | -41, 989 | asfalto | no se ve | cemento | X5sGVa4fGc2Sk5MfW0OcCA |
| … → Herrera | 2, 864 | asfalto | no se ve | cemento | oBczqCTwPaCvgeWNdNhT-g |
| Herrera → … | -9, 863 | asfalto | no se ve | cemento | 7oEk8jRjV_L2hVasIvy5Mw |
| Herrera → 1 de Noviembre | 15, 759 | asfalto | cemento | cemento | H1KyRPXbXFCKYPj2dvWXng |
| 1 de Noviembre → León | 46, 644 | asfalto | cemento | cemento | JODxJc3sPQKseO2vwQhA_Q |
| León → Rodriguez | 78, 519 | asfalto | cemento | cemento | E8Te3kwEmFqjetIpJMXoGQ |
| Rodriguez → Aroma | 102, 427 | asfalto | cemento | cemento | e_UEoJrpLGjNzeigWw8JJQ |
| 21 de Enero → Aroma B | 147, 387 | asfalto | franjas rojas y blancas | cemento | vuSpH1ZafbdE8566nQ0VyA |
| Aroma B → Av. Villarroel | 167, 307 | asfalto | franjas rojas y blancas | cemento | CeBK__nuBCwZdgn-MlnGjQ |
| Rotonda Ex-Terminal → Aroma | 148, 325 | asfalto | franjas rojas y blancas | cemento | HHxA5FcboI7lHBFchB9Kkg |

## Av. del Ejército

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Av. 6 de Agosto → Raika Bakovic | -228, 1079 | asfalto | cemento | no se ve | XiMGK_wi1ym_0cb-_ZAIJw |
| Raika Bakovic → Av. Brasil | -126, 1103 | asfalto | no se ve | cemento | zDF5YEYK3ke9U21YT5t2Qg |
| Raika Bakovic → Av. 6 de Agosto | -225, 1066 | asfalto | no se ve | cemento | XiMGK_wi1ym_0cb-_ZAIJw |
| Av. Brasil → Raika Bakovic | -122, 1093 | asfalto | no se ve | cemento | lRvHSc2F_TLo8coQ8BmJWQ |
| Av. Brasil → Tejerina | -11, 1133 | asfalto | cemento | no se ve | ArZQPpNZGqt88EFKoWvn1A |
| Tejerina → Tarapaca | 107, 1161 | asfalto | cemento | no se ve | a--cbXbJGNqDlzT0bWtIKw |
| Tejerina → Av. Brasil | -7, 1121 | asfalto | no se ve | cemento | ArZQPpNZGqt88EFKoWvn1A |
| … → Tejerina | 110, 1149 | asfalto | no se ve | cemento | wy8UpYknyPckhDSA_HqgXA |

## Av. del Minero

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Av. Panorámica | -1671, 577 | asfalto (estimado) | — | — | aérea |
| Baptista → Pasaje Baptista 2 | -1398, 754 | asfalto (estimado) | — | — | aérea |
| Pasaje Baptista 2 → … | -1499, 644 | asfalto (estimado) | — | — | aérea |
| … → … | -1633, 598 | asfalto (estimado) | — | — | aérea |

## Av. Héroes del Chaco

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | 39, -242 | asfalto | no se ve | cemento | DrtF5Og4uWnaCkr14jK6Hg |
| Av. 6 de Agosto → … | -30, 110 | asfalto | sin acera hecha | cemento | L3zBXG91xlewP163-H7GOg |
| … → … | 4, -17 | asfalto | sin acera hecha | sin acera hecha | 3oC6V7dqDkrO4BYg7t54PA |
| … → … | 29, -101 | asfalto | sin acera hecha | sin acera hecha | ewaUUI1JRLhvixRye-MLNQ |
| … → … | 41, -149 | asfalto | sin acera hecha | sin acera hecha | s3bvi378j_5exI89eXJdDA |
| … → … | 67, -252 | asfalto | sin acera hecha | sin acera hecha | 2ZOpshUf4K_gXdjgWO-hqA |
| … → … | 78, -426 | asfalto | sin acera hecha | cemento | G_GIFP_SP0Y0J3ElfJ6XVA |
| … → Raika Bakovic | 91, -356 | asfalto | sin acera hecha | sin acera hecha | Ate1TKwdCngGgGsJzoMHCA |
| Raika Bakovic → … | 97, -449 | asfalto | sin acera hecha | cemento | Ck5_BU8xwOZF_AtnLuX-lg |

## Av. Panamericana

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -1645, 1096 | asfalto | no se ve | no se ve | Q7lBvamFC9aHqRWrjSRPSQ |
| … → … | -1719, 1257 | asfalto | no se ve | no se ve | _BflWS8000ob0J9SbLKmrQ |
| … → … | -1434, 1576 | asfalto | no se ve | no se ve | lJRvNYSXyWBEDJ5QDkeBLw |

## Av. Panorámica

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -1321, 551 | hexagonal | cemento | cemento | visor por coordenadas |
| … → Av. del Minero | -1674, 546 | hexagonal (estimado) | — | — | aérea |

## Av. Sargento Flores

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| 6 de Octubre → Potosí | -404, -166 | asfalto | adoquín rosado | cemento | 9kYRyRHGi2omXkjrPMxG6A |
| Potosí → Lira | -293, -152 | asfalto | no se ve | cemento | DiXlAGcgBSUfLRIoFO4Xzw |
| Potosí → 6 de Octubre | -400, -180 | asfalto | adoquín rosado | cemento | A_RNVq-ljaDjFiWLgxMvuw |
| Lira → Pagador | -221, -112 | asfalto | adoquín rosado | cemento | 22smJLnaBYH9ml5jk9EB4w |
| Pagador → Prolongación Velasco Galvarro | -190, -74 | asfalto | adoquín rosado | cemento | oU-4YKNpNp9M0kX823XQSQ |
| Prolongación Velasco Galvarro → Velasco Galvarro | -152, -16 | asfalto | adoquín rosado | cemento | UqjEWba23CVaiNSM2_bVgA |
| Pagador → … | -252, -147 | asfalto | no se ve | cemento | lO6f46zZxah8LdmHdhmyvw |
| … → Potosí | -329, -171 | asfalto | no se ve | cemento | OcGVZ2qsxPWtRElLiZX3ag |
| Velasco Galvarro → … | -106, 85 | asfalto | no se ve | no se ve | 0uWw0n_KgZmSA-rA5WggIQ |
| … → Prolongación Velasco Galvarro | -133, -5 | asfalto | cemento | adoquín rosado | RhGdXkiFd57ViyrjOjw7pQ |
| Prolongación Velasco Galvarro → Pagador | -186, -88 | asfalto | no se ve | cemento | 69Y7Y-5lY8ZVJsyCKTOGtg |
| … → … | -100, 74 | asfalto | cemento | cemento | visor por coordenadas |
| Av. Villarroel → … | -86, 133 | hexagonal | sin acera hecha | no se ve | visor por coordenadas |
| … → 6 de Octubre | -520, -181 | asfalto | adoquín rosado | cemento | 2GtKxniiRJjHkgcnNDL3yQ |
| 6 de Octubre → … | -518, -196 | asfalto (estimado) | — | — | aérea |
| … → … | -671, -199 | asfalto | adoquín rosado | cemento | wOqTqF9gx2OMrrEx3fTcuQ |
| … → … | -669, -210 | asfalto | cemento | adoquín rosado | ln9hNB2223uGRNgsn80tww |
| … → … | -806, -216 | asfalto | adoquín rosado | cemento | fMCinYRuD_O28sbqF3es_Q |
| La Paz → … | -807, -241 | asfalto (estimado) | — | — | aérea |

## Av. Villarroel

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| 6 de Octubre → Potosí | -446, 142 | asfalto | cemento | adoquín rosado | visor por coordenadas |
| Potosí → … | -314, 153 | asfalto (estimado) | — | — | aérea |
| … → Velasco Galvarro | -200, 164 | asfalto (estimado) | — | — | aérea |
| Pagador → 6 de Octubre | -379, 127 | asfalto | adoquín rosado | cemento | VO8KFQpHRORDqQxJsWE_oQ |
| Velasco Galvarro → … | -190, 147 | asfalto | adoquín rosado | cemento | 03KhpSyMsTP0l5dTI-3LdQ |
| … → Pagador | -242, 140 | asfalto | adoquín rosado | cemento | iqbkt4DBwxHdBniuiSp2QQ |
| … → … | -135, 167 | hexagonal | adoquín rosado | sin acera hecha | e9qVFN9imUNHQ2ICVS8apw |
| … → … | -66, 180 | asfalto | cemento | sin acera hecha | 4ttsQ0wXykOfbR8lRMYGrg |
| … → … | -135, 158 | hexagonal | adoquín rosado | cemento | D2Hrk0Oh45EhRVjGI7oYHQ |
| Av. Sargento Flores → … | -94, 165 | hexagonal | adoquín rosado | cemento | gSgHAlu0s87-o7eMr_u_pg |
| … → … | 4, 198 | hexagonal | adoquín rosado | cemento | CJW3JPqImuxF5-ltfG4P1g |
| … → Av. Sargento Flores | -47, 176 | hexagonal | no se ve | cemento | SeNl-_hCVu3ihWZEx9xdkA |
| … → Raika Bakovic | 44, 208 | asfalto (estimado) | — | — | aérea |
| … → … | 6, 190 | hexagonal | adoquín rosado | cemento | IE3ziakyU4UrwZNGGbgCcw |
| Raika Bakovic → Rotonda Ex-Terminal | 110, 229 | asfalto | adoquín rosado | cemento | uMkKfeXCqO_3kdh36e_JVQ |
| Raika Bakovic → Av. 6 de Agosto | 9, 185 | hexagonal | adoquín rosado | cemento | IE3ziakyU4UrwZNGGbgCcw |
| Raika Bakovic → … | 46, 200 | asfalto (estimado) | — | — | aérea |
| Rotonda Ex-Terminal → Raika Bakovic | 114, 213 | asfalto (estimado) | — | — | aérea |
| Av. Brasil → Sargento Tejerina | 224, 261 | asfalto | adoquín rosado | cemento | hT3j5RB-CVEzRg6lJscZGQ |
| Sargento Tejerina → … | 329, 288 | asfalto | adoquín rosado | cemento | uCnEBGnGkEaYeAR9LAZ1cg |
| … → … | 448, 320 | asfalto (estimado) | — | — | aérea |
| … → Sargento Tejerina | 394, 287 | asfalto | adoquín rosado | sin acera hecha | -57rPW-AxfiWL7LDjAmp6Q |
| Sargento Tejerina → Rotonda Ex-Terminal | 227, 244 | asfalto | adoquín rosado | no se ve | aT0ry0F4d8WtLm8X8yy3eA |

## Ayacucho

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Linares → Baptista | -1370, 821 | hexagonal | cemento | cemento | visor por coordenadas |
| Av. Petot → Linares | -1297, 847 | hexagonal | cemento | cemento | visor por coordenadas |
| Camacho → Av. Petot | -1203, 881 | asfalto | cemento | cemento | K_P4zSfK_ptoAs4HfJiTyw |
| Presidente Montes → Camacho | -1063, 930 | asfalto | cemento | cemento | i_jvZg6Ll6d5xM7eYQ5CgA |
| Soria Galvarro → Presidente Montes | -882, 990 | asfalto | cemento | cemento | SeVQ4rrOJOUYseV4qWMMGQ |
| 6 de Octubre → Soria Galvarro | -742, 1036 | asfalto | cemento | cemento | eKVA1uPzipAvtn7HZ5B_dw |
| Potosí → 6 de Octubre | -652, 1068 | asfalto | cemento | cemento | 8CkrkHqQiIP_iGKBPs_uYQ |
| Pagador → Potosí | -561, 1101 | asfalto | cemento y paños rojos | cemento | LjBxISFHfam4SVOjzT6kIQ |
| Velasco Galvarro → Pagador | -469, 1131 | asfalto | cemento | cemento | BzNWAXbrlXyrARsR_irY8g |
| Raika Bakovic → Av. 6 de Agosto | -258, 1201 | hexagonal | cemento | cemento | ETijQgAy-uHWzns0Lr7EMw |
| Av. Brasil → Raika Bakovic | -159, 1234 | hexagonal | cemento | cemento | kPWzl5a2y_HKrfJY0sTd-w |
| Tejerina → Av. Brasil | -49, 1271 | hexagonal | cemento | cemento | N-QMIjfnRymh66lpfM9sYg |
| Tarapaca → Tejerina | 63, 1308 | hexagonal | cemento | cemento | 4R_HTzvI5lpWTCL65mopLw |
| … → Tarapaca | 172, 1343 | asfalto | cemento | cemento | I3U6P6ReJI_50eg0KRODiA |
| Av. 6 de Agosto → Velasco Galvarro | -375, 1161 | asfalto | cemento | cemento | k8zGpZm83wvp0m46SsDraQ |

## Ballivián

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Presidente Montes → La Plata | -1171, 1685 | asfalto | cemento | cemento | 1tpvoOXGDg2HkPC_dpzusQ |
| … → Pagador | -630, 1753 | asfalto (estimado) | — | — | aérea |
| Pagador → Potosí | -746, 1743 | asfalto (estimado) | — | — | aérea |
| Potosí → Tarija | -869, 1735 | asfalto (estimado) | — | — | aérea |

## Baptista

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Sucre → … | -1545, 1248 | asfalto (estimado) | — | — | aérea |
| … → … | -1602, 1342 | asfalto (estimado) | — | — | aérea |
| … → … | -1730, 1436 | asfalto | no se ve | no se ve | visor por coordenadas |
| Bolívar → Sucre | -1530, 1149 | asfalto | cemento | cemento | _eMXsbH-sU_ESNU09v2QoQ |
| … → Av. del Minero | -1377, 689 | hexagonal | cemento | cemento | kZmxNlwhIPdUg_y3H_EXBQ |
| Adolfo Mier → Bolívar | -1493, 1054 | asfalto | cemento | cemento | TALSBt6hGGSioNR7yGZ1hw |
| Ayacucho → Junín | -1410, 881 | asfalto (estimado) | — | — | aérea |
| Av. del Minero → Ayacucho | -1396, 800 | asfalto (estimado) | — | — | aérea |

## Belzu

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → 6 de Octubre | -604, 127 | asfalto | cemento | cemento | ENAnsYW12vJdVX5F_kcriw |

## Callejón Tupiza

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| La Paz → … | -644, 575 | asfalto (estimado) | — | — | aérea |

## Camacho

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Murguía → … | -1327, 1405 | asfalto | cemento | cemento | visor por coordenadas |
| Bolívar → Sucre | -1268, 1227 | asfalto | cemento | cemento | visor por coordenadas |
| Sucre → Murguía | -1298, 1317 | asfalto | cemento | cemento | visor por coordenadas |
| Adolfo Mier → Bolívar | -1235, 1136 | asfalto | cemento | cemento | visor por coordenadas |
| Ayacucho → Junín | -1170, 945 | asfalto | cemento | cemento | visor por coordenadas |
| Junín → Adolfo Mier | -1202, 1041 | asfalto | cemento | cemento | visor por coordenadas |
| Caro → Cochabamba | -1106, 758 | asfalto (estimado) | — | — | aérea |
| Cochabamba → Ayacucho | -1137, 853 | asfalto | cemento | cemento | visor por coordenadas |

## Caro

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Camacho → Linares | -1192, 674 | hexagonal | cemento | cemento | ejGtwZU3-mMuF_8BTNiTbA |
| Linares → … | -1379, 612 | hexagonal | cemento | cemento | L0DVRz7BRPok7NQ3v43HCQ |
| La Plata → Presidente Montes | -863, 789 | hexagonal | cemento | cemento | D1hHdc5hBJu29tkGFVxylg |
| Presidente Montes → Washington | -958, 757 | hexagonal | cemento | laja | GMHa_9BL568bEk9EEAYKzQ |
| Washington → Camacho | -1048, 725 | hexagonal | cemento | cemento | x6LyNen7BjTtrE3hbc7Rbg |
| Soria Galvarro → La Plata | -769, 821 | hexagonal | cemento | cemento | 0rmcbJYRInxagK3olX2axQ |
| 6 de Octubre → Soria Galvarro | -676, 854 | asfalto | cemento | cemento | T_eR5z8_cxxBDcdO-V7B9A |
| Potosí → 6 de Octubre | -595, 882 | asfalto | cemento | cemento | 71XDYJS5o6c1BIRyNl29VQ |
| Pagador → Potosí | -514, 908 | asfalto | cemento | cemento | NVIJJY8pGwCIAOByAAslSQ |
| Av. 6 de Agosto → Pagador | -370, 956 | asfalto | cemento | cemento | SW9v91Vn32fEtj_Mgk5aNA |
| Raika Bakovic → Av. 6 de Agosto | -210, 1009 | asfalto | no se ve | cemento | visor por coordenadas |
| Av. Brasil → Raika Bakovic | -107, 1042 | asfalto (estimado) | — | — | aérea |
| … → Tejerina | 175, 1125 | asfalto | cemento | cemento | kERwRqlogOA-VXhitiEdtA |
| Tejerina → Av. Brasil | 7, 1077 | asfalto (estimado) | — | — | aérea |

## Cochabamba

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Linares | -1347, 729 | asfalto (estimado) | — | — | aérea |
| Linares → Av. Petot | -1268, 757 | hexagonal | cemento | cemento | 3OCwiOSbq8RjfVX8zEQvNg |
| Av. Petot → Camacho | -1172, 790 | asfalto | cemento | cemento | EtGqPSPN2IY5UB44AcQ8nw |
| Camacho → Presidente Montes | -1031, 837 | asfalto | cemento | cemento | 2Xdy7xeF5W7H2Pk-spkMVg |
| Presidente Montes → La Plata | -895, 883 | asfalto | cemento | cemento | SJYF-574Yx9PIxKRfL-kMQ |
| La Plata → Soria Galvarro | -803, 914 | asfalto | loseta amarilla y parda | cemento | DX8pOvocA-44Tyq1RWmSJA |
| Soria Galvarro → 6 de Octubre | -710, 945 | asfalto | cemento | cemento | u1QMhOb4kKhcdWIde4FbQw |
| 6 de Octubre → Potosí | -622, 974 | asfalto | cemento | cemento | uVByVUNBqnlpiQ0iAhvHQA |
| Potosí → Pagador | -533, 1000 | asfalto | cemento | cemento | ID9eRIiQWk5V06XejHhYOA |
| Pagador → Velasco Galvarro | -441, 1023 | asfalto | loseta amarilla y parda | cemento | bxV5PK_bv2OmCc3ejKW9Ew |
| Velasco Galvarro → Av. 6 de Agosto | -344, 1049 | asfalto | loseta amarilla y parda | cemento | ZOqGg5p2uqJd_70BfzdErw |

## Diagonal

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Herrera → Montesinos | -682, 739 | asfalto | cemento | cemento | 6HEtcJe7xPY_lnrAWRHI-Q |

## Herrera

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Diagonal → … | -741, 710 | hexagonal | cemento | cemento | 2hlnVpeN8lzWe_af7kXdSw |
| 6 de Octubre → Diagonal | -618, 702 | asfalto | cemento | cemento | 6BzH42mJ7JLpeK0-4PBuQA |
| Av. 6 de Agosto → … | -122, 781 | asfalto | cemento | cemento | QOHTizU2TC-V3XcDKH9upg |
| … → Av. Brasil | -20, 809 | asfalto | cemento | cemento | zmI6B6IM_QALbbolagcMVA |
| Av. 6 de Agosto → Velasco Galvarro | -253, 722 | asfalto | cemento | cemento | bJaUJZ9VKlNFE3HeTvWLkw |
| Velasco Galvarro → Pagador | -362, 714 | asfalto | cemento | cemento | UcAuwmiVekqWpcrpOaQ1pw |
| Pagador → 6 de Octubre | -496, 706 | asfalto | cemento y paños rojos | cemento | Xdx8_QqfXOXAlO5_dKCC3A |
| Av. Brasil → … | 105, 843 | asfalto | cemento | cemento | HqfuupABBqamp6Sk5VYMeg |
| … → … | 437, 928 | asfalto | cemento | cemento | tWfZhq--NqioPdWGl98hlA |

## Junín

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Av. Petot → Camacho | -1234, 974 | asfalto | cemento | cemento | iMdxhxJpKbUJOeYdzDCDxA |
| Camacho → Washington | -1141, 1006 | asfalto | cemento | cemento | D0-2gIT84rs0dug4vv-3sQ |
| Washington → Presidente Montes | -1051, 1037 | asfalto | cemento | cemento | 4oHsMCjqdk2KC19_RK6-qQ |
| Presidente Montes → La Plata | -960, 1068 | asfalto | cemento | cemento | fmN7SknFjcY9sGJGo4DDhA |
| La Plata → Soria Galvarro | -869, 1098 | asfalto | cemento | cemento | KnhHJLzq8NC34ZuGqXuM1w |
| Soria Galvarro → 6 de Octubre | -777, 1129 | asfalto | cemento | cemento | 5f3Du7SAAg_ivSaJzOwg4w |
| 6 de Octubre → Potosí | -686, 1160 | asfalto | cemento | cemento | bkDD6nJ-QkUW8Z-Cu1pwYQ |
| Potosí → Pagador | -589, 1191 | asfalto | adoquín rosado | cemento | XKqboB2xXGT-IzuPpD38ug |
| Pagador → Velasco Galvarro | -494, 1224 | asfalto | cemento | cemento | visor por coordenadas |
| Velasco Galvarro → Av. 6 de Agosto | -400, 1254 | asfalto | cemento | cemento | J5Vfng0i3EuqRI_AHd_wFQ |
| Av. 6 de Agosto → Raika Bakovic | -284, 1292 | asfalto (estimado) | — | — | aérea |
| Raika Bakovic → Av. Brasil | -183, 1324 | hexagonal | cemento | cemento | 0JbtBfbFJ66ptLmNQkbylA |
| Av. Brasil → Tejerina | -73, 1358 | hexagonal | cemento | cemento | QKt26WwMGSLlg4rUcatPeQ |
| Tejerina → … | 477, 1525 | asfalto | cemento | cemento | WCeF3iunwOydMts0bbTGug |

## La Paz

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Callejón Tupiza → 1 de Noviembre | -667, 611 | asfalto | loseta | cemento | 9pPuz8K2wsGKS3UKVX4WiQ |
| 1 de Noviembre → Herrera | -659, 673 | asfalto | cemento | cemento | rId_uqgNOl0vtZnbweFsbw |
| Herrera → Montesinos | -653, 744 | asfalto | cemento | cemento | N0D_uCypIxuYlXEhymS-XQ |
| Aroma → Rodriguez | -697, 325 | asfalto | cemento | cemento | sP8rnVnHeKYDELYdXzfwiA |
| Rodriguez → León | -683, 445 | asfalto | cemento | cemento | GrwYMcEGKoKvhyHozmxrrw |
| León → Tupiza | -677, 544 | asfalto | cemento | cemento | J4j77578erZCLG5aBGn-XA |
| … → Aroma | -707, 200 | asfalto | cemento | loseta | E1vVIFgnOWMtcyyc2pbfFQ |
| Oblitas → … | -717, 74 | asfalto | cemento | cemento | _Qb6F6kZQn_pXdcQgefjvQ |
| Lira → Oblitas | -729, -53 | asfalto | cemento | cemento | aYL1O9VdnVyulii7qkK92w |
| … → Lira | -739, -166 | asfalto | no se ve | cemento | hL41ckXyMtVixQyFDGBRaQ |
| … → … | -759, -381 | asfalto | cemento | no se ve | C0YV6EJzhDmlewkpKJWaAQ |
| … → Av. Sargento Flores | -767, -398 | asfalto | no se ve | cemento | GLAtK6DdCgBr-ydvk6uSMQ |

## La Plata

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Ballivián → … | -1113, 1656 | asfalto | cemento | cemento | JJS36VCKaW-ajHsJr1xfUw |
| … → Aldana | -1085, 1574 | asfalto | cemento | cemento | Y3rwJdE3Ypu4O3qwS97Xcg |
| Aldana → Murguía | -1058, 1492 | asfalto | cemento | cemento | KvRfY77fhfGGXxbCnF8Sng |
| Murguía → Sucre | -1026, 1400 | asfalto | cemento | cemento | aLqtM91_vwVoXqEZcEWGrQ |
| Sucre → Bolívar | -993, 1308 | asfalto | cemento | cemento | SKU6hXkqmtGlpRwggX4kWw |
| Bolívar → … | -974, 1246 | asfalto | no se ve | cemento | KVQDfcGnZ_6Wg1WDHXyrIQ |
| … → Adolfo Mier | -957, 1201 | asfalto | no se ve | cemento | G9dqLcnscGdQ3LhADDwbxQ |
| Adolfo Mier → Junín | -930, 1128 | asfalto | loseta | cemento | G8crp6diM8ISpD14IYLzSA |
| Junín → Cochabamba | -881, 991 | asfalto | no se ve | no se ve | Sl-wA1HJ1rVM53EhhxszyQ |
| Cochabamba → Caro | -831, 851 | asfalto | cemento | cemento | iRjHNVAo1f-ZgvdZYO0mpw |
| Caro → Montesinos | -809, 787 | asfalto | cemento | cemento | visor por coordenadas |
| Montesinos → Tupiza | -809, 682 | asfalto | cemento | cemento | visor por coordenadas |
| … → Rodriguez | -792, 331 | asfalto (estimado) | — | — | aérea |
| Rodriguez → León | -795, 460 | hexagonal | sin acera hecha | cemento | dSq5bxj8q2_1kUVUO19SZw |
| León → Tupiza | -803, 559 | hexagonal | cemento | cemento | f812UrjA18pt_13CRH8HfA |

## León

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| 6 de Octubre → La Paz | -613, 504 | asfalto (estimado) | — | — | aérea |
| Pagador → Potosí | -399, 495 | asfalto | cemento | cemento | visor por coordenadas |
| Potosí → 6 de Octubre | -494, 494 | asfalto (estimado) | — | — | aérea |
| Av. 6 de Agosto → Velasco Galvarro | -206, 527 | asfalto | cemento | cemento | visor por coordenadas |
| Velasco Galvarro → Pagador | -308, 508 | asfalto (estimado) | — | — | aérea |
| Av. 6 de Agosto → Raika Bakovic | -87, 553 | asfalto (estimado) | — | — | aérea |
| Raika Bakovic → Av. 6 de Agosto | -86, 546 | asfalto (estimado) | — | — | aérea |
| … → … | 245, 631 | asfalto (estimado) | — | — | aérea |
| … → … | 203, 621 | asfalto | cemento | cemento | T00EDs5csBuSz-URbi3pKA |
| … → … | 164, 611 | asfalto | cemento | cemento | IQUP_nIbAyGzNOvaWP4aug |
| … → Av. Brasil | 103, 595 | asfalto | cemento | cemento | gg7tdpwESCgfYYVxDi-jTQ |
| Av. Brasil → … | 39, 578 | asfalto (estimado) | — | — | aérea |
| … → Raika Bakovic | -7, 566 | asfalto (estimado) | — | — | aérea |
| Washington → Presidente Montes | -870, 529 | asfalto (estimado) | — | — | aérea |
| Presidente Montes → La Plata | -824, 530 | asfalto (estimado) | — | — | aérea |
| La Plata → Soria Galvarro | -768, 528 | asfalto (estimado) | — | — | aérea |
| Soria Galvarro → La Paz | -708, 522 | asfalto (estimado) | — | — | aérea |

## Linares

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -1528, 1410 | asfalto (estimado) | — | — | aérea |
| … → … | -1489, 1294 | asfalto | cemento | cemento | gMYknHH3C0roBqtV-QTbFQ |
| … → Bolívar | -1450, 1173 | asfalto | cemento | cemento | qxouuIbf0w5U5CzhswWgXQ |
| Ayacucho → Cochabamba | -1323, 788 | hexagonal | cemento | cemento | W-M9Lbav9o48NpCBYkOzyg |
| Cochabamba → Caro | -1305, 690 | hexagonal | cemento | cemento | Zv5fa-PV2Ob6qr3IngefmA |
| Caro → … | -1291, 618 | asfalto (estimado) | — | — | aérea |

## Lira

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| 6 de Octubre → Potosí | -411, -122 | hexagonal | cemento | cemento | TOilwig3koO5XFXAW9rMcg |
| Potosí → Av. Sargento Flores | -300, -122 | hexagonal | cemento | cemento | bIH3fM7G489dumX2qbEd7g |
| Vásquez → 6 de Octubre | -523, -123 | hexagonal | cemento | cemento | iSN15BSZwwg3fQTyGRD2Fw |
| La Paz → Vásquez | -662, -124 | hexagonal | cemento | cemento | z_uGiYZx-2lUbZDHdZi7NQ |
| … → La Paz | -790, -125 | hexagonal | cemento | cemento | 7k7MMP2Lq-hi8f9rzZiOkg |

## Montesinos

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Presidente Montes → La Plata | -852, 751 | asfalto (estimado) | — | — | aérea |
| Diagonal → La Paz | -680, 780 | asfalto | cemento | cemento | F6BuUawq_TcP-ApNe32ZCA |
| 6 de Octubre → Potosí | -564, 801 | asfalto | cemento y paños rojos | cemento | DxHz1Mhf9P6-iWGKLmWGaw |
| Potosí → Velasco Galvarro | -436, 827 | asfalto | cemento | cemento | Ykowv1T0rmwlQ4Imja0QDA |
| Velasco Galvarro → Av. 6 de Agosto | -294, 856 | asfalto | cemento | cemento | F4JamRbmn-6k1vePfxcHlA |
| Av. 6 de Agosto → Raika Bakovic | -174, 882 | asfalto | cemento | cemento | visor por coordenadas |
| Raika Bakovic → … | -69, 903 | asfalto | cemento | cemento | visor por coordenadas |
| La Paz → 6 de Octubre | -626, 790 | asfalto | cemento | cemento | priLjACKwLNw0IKiiFfQow |
| … → … | 155, 967 | asfalto (estimado) | — | — | aérea |
| … → … | 160, 950 | asfalto | cemento | cemento | elipzuopke9RedtFXo6_sQ |
| La Plata → Diagonal | -757, 773 | asfalto (estimado) | — | — | aérea |

## Murguía

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -1450, 1324 | hexagonal | cemento | cemento | PDVnWIRB1nWVpZ-1om4aCQ |
| … → Camacho | -1358, 1349 | asfalto | cemento | cemento | OfL9ER1AN8ubue8KOUU5qA |
| Camacho → Washington | -1268, 1376 | asfalto | cemento | cemento | 5tBEevH7S_cBRT0ckAJDSQ |
| Washington → Presidente Montes | -1178, 1404 | asfalto | cemento | cemento | XO0lWZ9Oe8PPs6davb8zng |
| Presidente Montes → La Plata | -1088, 1433 | asfalto | cemento | cemento | ywwaohcGbSGLhyIcjia04A |
| La Plata → Soria Galvarro | -996, 1460 | asfalto | cemento | cemento | f7Z-MRr974--nvULXmEvzA |
| Soria Galvarro → 6 de Octubre | -903, 1487 | asfalto | cemento | cemento | IvFwtMyKP8MOeB5vPs7IpA |
| 6 de Octubre → Potosí | -810, 1515 | asfalto | cemento | cemento | rEP74MaOcMr8vDifXd2aEw |
| Potosí → Velasco Galvarro | -653, 1561 | asfalto | cemento | cemento | 1J0qVd-qsGl5aK7BUkcrFQ |
| Tejerina → Av. Brasil | -178, 1729 | asfalto (estimado) | — | — | aérea |
| … → Tejerina | 499, 1904 | asfalto (estimado) | — | — | aérea |

## Oblitas

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| La Paz → 6 de Octubre | -600, 19 | hexagonal | cemento | cemento | NmPczKF8sMZepshz0rW29Q |
| 6 de Octubre → Potosí | -431, 20 | hexagonal | cemento | cemento | FTwHSbjo1lUIriTO7Qgplg |
| Potosí → … | -287, 26 | hexagonal | cemento | cemento | LaT-ECYg4SYICjYFnrPkKg |
| … → Velasco Galvarro | -162, 29 | hexagonal | cemento | cemento | visor por coordenadas |
| … → La Paz | -774, 20 | hexagonal | cemento | cemento | yGIMIjqSzhIj_Na6Ac9XAQ |

## Pagador

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| San Felipe → Ballivián | -683, 1793 | asfalto | ajedrez amarillo y rojo | cemento | 9IaowbpIpHBqzAwKAP-F1w |
| Ballivián → Aldana | -661, 1709 | asfalto | loseta | cemento | zYuaPJyzX1w_EJT5VqfmXA |
| Aldana → Sucre | -627, 1572 | asfalto | cemento | cemento | SP0P_NBJzmgVKqTUSEfi1w |
| Sucre → Bolívar | -592, 1428 | asfalto | loseta | cemento | s5pA4ZP_5ndHLLTHRDKKKA |
| Bolívar → Adolfo Mier | -568, 1334 | asfalto | loseta | cemento | s92VHkR-wY_CCPNf5Pr9Vg |
| Cochabamba → Caro | -476, 968 | asfalto | loseta amarilla y parda | cemento | ryiWxEY6voHkhc7z9RqRxw |
| Caro → Herrera | -439, 817 | asfalto | cemento | cemento | iCFw0oh6s2t3cVx_ZrkbpQ |
| Herrera → 1 de Noviembre | -401, 675 | asfalto | loseta | cemento | UuGwR6R7nJ376ORKP6CbKw |
| 1 de Noviembre → León | -374, 570 | asfalto | cemento | cemento | htM0UVzJdvV_CXvNMq9sig |
| León → Aroma | -331, 386 | asfalto | cemento | cemento | OaKrGZWj9NZakcg4u_16aw |
| Aroma → … | -287, 215 | asfalto | cemento | cemento | qXFpx__NYvyTqc2SEKa6cQ |
| Av. Villarroel → Av. Sargento Flores | -237, 18 | hexagonal | cemento | cemento | EbvOBzrCXmkDn5-Xoy2khw |
| Av. Sargento Flores → … | -200, -135 | asfalto | loseta | cemento | visor por coordenadas |
| … → Sotomayor | -175, -231 | asfalto | cemento | cemento | D5klXkvd_w7xKx-KSS-Ygw |
| Sotomayor → Santa Cruz | -140, -369 | asfalto | cemento | cemento | fk_H7JeMO4_8ANHS0vxcyA |
| Santa Cruz → … | -86, -579 | asfalto | sin acera hecha | cemento | GRowXT5eaAs4IJEx0Fb-3A |
| Adolfo Mier → Junín | -546, 1249 | asfalto | loseta | cemento | NlLLVpaR434E7C1Hy9etrg |
| Junín → Ayacucho | -524, 1164 | asfalto | loseta | cemento | iuL_8DbEismIRaqBYo8ElA |
| Ayacucho → Cochabamba | -499, 1065 | asfalto | cemento | cemento | po0rV54jRTwZyHhEotcLDg |

## Pasaje A

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -1355, 1070 | asfalto (estimado) | — | — | aérea |

## Pasaje B

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Petot → … | -1359, 1086 | asfalto (estimado) | — | — | aérea |

## Pasaje Baptista 2

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Av. del Minero → … | -1421, 655 | hexagonal (estimado) | — | — | aérea |

## Pasaje Brasil

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | 218, -186 | asfalto | sin acera hecha | sin acera hecha | visor por coordenadas |
| … → … | 233, -251 | tierra (estimado) | — | — | aérea |

## Pasaje Calvimontes

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Bolívar | -1397, 1083 | asfalto (estimado) | — | — | aérea |

## Paso a Desnivel Av. Del Ejército

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -371, 1041 | asfalto | loseta amarilla y parda | cemento | bguC_BAZjV6ZLnv4bzNsVw |
| … → … | -266, 1064 | asfalto | cemento | no se ve | Ba_gmokclPEpWJxQqB4fGQ |
| … → Av. 6 de Agosto | -258, 1061 | asfalto | no se ve | cemento | Ba_gmokclPEpWJxQqB4fGQ |
| … → … | -207, 1073 | asfalto | no se ve | cemento | kbCILxk3dzBcV-cPqsJl-w |
| … → … | -133, 1094 | asfalto | no se ve | cemento | lRvHSc2F_TLo8coQ8BmJWQ |
| … → … | -66, 1111 | asfalto | no se ve | no se ve | iTfUyk-jsLsC_3RXsANNPw |
| … → … | 141, 1161 | asfalto | no se ve | cemento | o0t_12OFWRUtyTCDl_itGw |

## Pje. Arcilia Ortuño

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Sotomayor | -223, -237 | hexagonal | cemento | cemento | cLrv0_iCPXODQmdssp9eTw |

## Pje. Barrientos

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Potosí | -272, -264 | hexagonal | cemento | cemento | aMEYLZa-YuJ2Hv12xod2DA |

## Potosí

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Av. Sargento Flores → Pje. Barrientos | -337, -221 | hexagonal | cemento | adoquín rosado | rYcctOmddTlRx6lXDkP1FQ |
| Pje. Barrientos → Sotomayor | -318, -297 | hexagonal | cemento | adoquín rosado | YcBO-lNNC9PnqkunJNh5qw |
| Sotomayor → Santa Cruz | -295, -390 | hexagonal | cemento | adoquín rosado | v7JpTJqz7ZDplkKolYZy8g |
| … → Sotomayor | -302, -392 | hexagonal | adoquín rosado | cemento | mv_Sq2fcYYdaHOOQ5OWcOA |
| Sotomayor → Pje. Barrientos | -327, -298 | hexagonal | adoquín rosado | cemento | YcBO-lNNC9PnqkunJNh5qw |
| Pje. Barrientos → Av. Sargento Flores | -346, -223 | hexagonal | adoquín rosado | cemento | rYcctOmddTlRx6lXDkP1FQ |
| Murguía → Aldana | -778, 1576 | asfalto | cemento | cemento | cOdLS0PVn5jRbyCzYkh8qg |
| Aldana → Ballivián | -811, 1680 | asfalto | cemento | cemento | Nq5pajTDpNx4M5GkkvPntw |
| Ballivián → … | -820, 1777 | asfalto | cemento | cemento | btGViZ7ruQBxf1fN3rkxxA |
| Sucre → Murguía | -748, 1483 | asfalto | cemento | cemento | Knu-sUMxcxn_0xJB0gmTig |
| Junín → Bolívar | -673, 1260 | asfalto | cemento | cemento | pLVI4OjMF6BHJlaMYTGhoA |
| Bolívar → Sucre | -719, 1393 | asfalto | cemento | cemento | Nnkaub4LbJ8TWiU_3llj0Q |
| Ayacucho → Junín | -627, 1129 | asfalto | cemento | cemento | ulM_y3Cicj6j2oCVDSx5Mg |
| Cochabamba → Ayacucho | -596, 1036 | asfalto | cemento | cemento | OAmc2hn6nZ-O3LcxTf8ycA |
| Caro → Cochabamba | -572, 940 | asfalto | cemento | cemento | ZEwIG0xmiCsI7nQXRYiZeA |
| Montesinos → Caro | -544, 850 | asfalto | cemento | cemento | xVT2Oc-ll1XaVDTPdN-e1g |
| 1 de Noviembre → Montesinos | -492, 721 | asfalto | cemento | cemento | PXYFkesOtRiGGJwpUiT6wg |
| Aroma → Rodriguez | -418, 323 | asfalto | cemento | cemento | IS3UTqyyJTHnnfx4KP-GFQ |
| Rodriguez → León | -431, 435 | asfalto | cemento | cemento | shVXPUXE87x1oGRnsuyF2A |
| León → 1 de Noviembre | -450, 562 | asfalto | cemento | cemento | pUdpdH3r9w7wQYpvCEYbsA |
| Av. Villarroel → Aroma | -404, 206 | asfalto | cemento | cemento | SoosUBkl4wVecRSPMGVEMg |
| Lira → Oblitas | -375, -49 | hexagonal | cemento | cemento | aACF6159X0kQ9YhesjOmLQ |
| Oblitas → Av. Villarroel | -391, 84 | hexagonal | cemento | cemento | zgGIG1VR8aUwHU7OSvRnWg |
| Av. Sargento Flores → Lira | -362, -142 | hexagonal | cemento | cemento | UxCSZiOqTBIAYSO3OYCmzA |
| San Felipe → Arce | -812, 1877 | asfalto | cemento | cemento | 1PApCqVLWLndR_MM3kmyAA |
| Arce → Santa Bárbara | -831, 1993 | asfalto | cemento | cemento | eyyx9Fx4PJhg99NM5M3pIg |

## Presidente Montes

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Ballivián → … | -1226, 1705 | asfalto | cemento | cemento | visor por coordenadas |
| Murguía → … | -1158, 1498 | asfalto | cemento | cemento | To4-IIzsXNIPZQiqA8Pkng |
| … → Ballivián | -1199, 1623 | asfalto | cemento | cemento | vl3AqsJBMAf-egPX4hl1rg |
| Sucre → Murguía | -1115, 1373 | asfalto | cemento | cemento | PpzG4UQl-dG0_YVH0IgNYw |
| Bolívar → Sucre | -1083, 1283 | asfalto | cemento | cemento | 9mWJQcGghkS7XeqZ6yghcg |
| Ayacucho → Junín | -990, 1007 | asfalto | cemento | cemento | HLYL_aFmygB9iAjdbaxGpA |
| Caro → Cochabamba | -926, 821 | asfalto | cemento | cemento | AXtBW5zhkaLXNVHuE6Fz2w |
| Cochabamba → Ayacucho | -957, 915 | asfalto | cemento | cemento | grLYuMPCa1dlz1aRxfcaUg |
| Montesinos → Washington | -895, 711 | asfalto (estimado) | — | — | aérea |
| Washington → Tupiza | -878, 640 | asfalto (estimado) | — | — | aérea |
| … → Rodriguez | -843, 333 | asfalto (estimado) | — | — | aérea |
| Rodriguez → León | -845, 460 | asfalto (estimado) | — | — | aérea |
| León → Tupiza | -858, 563 | hexagonal (estimado) | — | — | aérea |
| Caro → Montesinos | -906, 756 | asfalto (estimado) | — | — | aérea |

## Prolongación Velasco Galvarro

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -58, -461 | hexagonal | cemento | cemento | 3PCNO0xOsH-hVEXaluMqhA |
| … → … | -108, -285 | hexagonal | cemento | cemento | rdLPujHrUOJUaRXpD_yz2A |
| … → Av. Sargento Flores | -148, -128 | hexagonal | cemento | cemento | JEDTWWXy-QulhvI79VI9ew |

## Raika Bakovic

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Murguía → … | -403, 1969 | hexagonal | cemento | sin acera hecha | hxzSBxbAUBV-j1JT8c_9wQ |
| Sucre → Murguía | -316, 1636 | hexagonal | cemento | cemento | Zfk2hdyEyFva9ebup1RqYw |
| Bolívar → Sucre | -287, 1528 | hexagonal | cemento | cemento | oMl0Jgjt__8_0-G285ekeQ |
| Junín → Adolfo Mier | -239, 1339 | hexagonal | cemento | cemento | BbVETelSrfyZFruGNGutig |
| Adolfo Mier → Bolívar | -260, 1421 | hexagonal | cemento | cemento | gBclxj7ybgZx6y4niwetsg |
| Ayacucho → Junín | -217, 1264 | hexagonal | cemento | cemento | YpKJ_SppuzU2fE24Pb1gwg |
| Av. del Ejército → Ayacucho | -189, 1155 | asfalto (estimado) | — | — | aérea |
| León → 1 de Noviembre | -45, 622 | hexagonal | cemento | cemento | Ep5c8YndsmALz_o9V3hJSw |
| 1 de Noviembre → … | -78, 755 | hexagonal | cemento | cemento | NaBUzngyiLgg1j47B7anpg |
| … → … | -101, 842 | hexagonal | cemento | cemento | visor por coordenadas |
| … → Montesinos | -110, 875 | asfalto (estimado) | — | — | aérea |
| Montesinos → Caro | -135, 960 | asfalto (estimado) | — | — | aérea |
| Caro → Av. del Ejército | -163, 1054 | asfalto (estimado) | — | — | aérea |
| Rodriguez → León | -13, 495 | asfalto | loseta | cemento | 3LI5WKpjkGI2r8PTAFa7dg |
| Aroma → Rodriguez | 12, 402 | asfalto | cemento | cemento | rF0nTfcx0NIYx-8RQ_Eu2w |
| … → … | 42, 284 | asfalto | cemento | cemento | vf6GnRh4gD6sQLsPIsu1bA |
| Av. Villarroel → … | 71, 177 | asfalto | cemento | cemento | 54ZHIame1mOoK8boew5H6A |
| … → … | 93, 97 | asfalto | cemento | cemento | cabeVUTqh36C0TXUe8RhwA |
| … → … | 116, 10 | asfalto | cemento | cemento | RoKUuvTBrJzzDvcb8Y22mQ |
| … → … | 128, -37 | asfalto | cemento | cemento | wsAtMiZAvSAXVZy6PNRYDg |
| … → … | 136, -72 | asfalto | cemento | cemento | 6oHyVgIA1VUb815AVvq_Bg |
| … → … | 144, -104 | asfalto | cemento | cemento | Hs3mKKLsYfiw-3JogViNLQ |
| … → … | 153, -134 | asfalto | cemento | cemento | fhWQqTNv1J-D3Oo6cKsRAQ |
| … → … | 167, -189 | asfalto | cemento | cemento | U9Xq36CSDZTpHOjJ4WELAg |
| … → … | 171, -221 | asfalto | sin acera hecha | cemento | visor por coordenadas |
| … → … | 152, -276 | asfalto | adoquín rosado | cemento | OL4p7s80gxdfeawjx6UUwg |
| … → Av. Héroes del Chaco | 121, -345 | asfalto | sin acera hecha | cemento | uvq1mW3ehMafnCCClb4vUQ |

## Rodriguez

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| La Plata → Soria Galvarro | -773, 389 | hexagonal | cemento | cemento | ffXFmtBZCqLFS5xTyNkn4w |
| Soria Galvarro → La Paz | -721, 384 | hexagonal | cemento | cemento | QEZ6uJmGIQ_qqJ6ULkb4ng |
| La Paz → 6 de Octubre | -608, 377 | asfalto | cemento | cemento | v2raQEACZhnRay3Cm4zYGg |
| 6 de Octubre → Potosí | -477, 378 | asfalto | adoquín rosado | cemento | visor por coordenadas |
| Potosí → Velasco Galvarro | -324, 384 | asfalto | cemento | cemento | uciwVTTaR_A9ImZ--XvsFw |
| Velasco Galvarro → Av. 6 de Agosto | -170, 394 | asfalto | cemento | cemento | visor por coordenadas |
| Av. 6 de Agosto → Raika Bakovic | -50, 415 | asfalto | cemento | cemento | visor por coordenadas |
| Raika Bakovic → Av. Brasil | 50, 441 | asfalto | cemento | cemento | visor por coordenadas |
| Av. Brasil → … | 274, 499 | asfalto | cemento | cemento | yWuGCDag1XO-raA-PNuIYQ |
| … → Presidente Montes | -868, 390 | asfalto (estimado) | — | — | aérea |
| Presidente Montes → La Plata | -817, 390 | asfalto (estimado) | — | — | aérea |

## San Felipe

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → 6 de Octubre | -1011, 1784 | asfalto | cemento | cemento | 7b4JXRQR9XuJtyZeawsm3A |
| 6 de Octubre → Tarija | -911, 1802 | asfalto | cemento | cemento | UtFjmpch9g0hLEmsoZpxhA |
| Tarija → Potosí | -832, 1816 | asfalto | cemento | cemento | AAMo5-2l-YoBErI7od-QBw |
| Potosí → Pagador | -750, 1829 | asfalto | ajedrez amarillo y rojo | cemento | kBPQuwXg66v0ftOvkGszKw |

## Santa Bárbara

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Soria Galvarro | -1167, 1987 | asfalto (estimado) | — | — | aérea |
| Soria Galvarro → 6 de Octubre | -1064, 2008 | asfalto (estimado) | — | — | aérea |
| 6 de Octubre → Potosí | -926, 2031 | asfalto (estimado) | — | — | aérea |
| Potosí → … | -797, 2060 | asfalto (estimado) | — | — | aérea |

## Santa Cruz

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Potosí → Pagador | -201, -444 | asfalto (estimado) | — | — | aérea |

## Sargento Tejerina

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | 409, -265 | asfalto (estimado) | — | — | aérea |
| … → … | 365, -88 | asfalto (estimado) | — | — | aérea |
| … → … | 350, -39 | asfalto (estimado) | — | — | aérea |
| … → … | 336, 11 | asfalto (estimado) | — | — | aérea |
| … → … | 323, 65 | asfalto (estimado) | — | — | aérea |
| … → … | 302, 143 | asfalto (estimado) | — | — | aérea |
| … → Av. Villarroel | 281, 224 | asfalto (estimado) | — | — | aérea |

## Sin nombre en el plano

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -1597, 932 | tierra (estimado) | — | — | aérea |
| … → … | -1696, 1010 | asfalto (estimado) | — | — | aérea |
| … → Sucre | -1822, 1043 | tierra (estimado) | — | — | aérea |
| … → … | -1772, 1333 | hexagonal (estimado) | — | — | aérea |
| Sucre → … | -1759, 1164 | hexagonal (estimado) | — | — | aérea |
| … → Av. Panamericana | -1752, 1331 | asfalto | no se ve | no se ve | qzC-BcX3CmuIjhu_Gn6LFQ |
| … → … | -1747, 1138 | hexagonal (estimado) | — | — | aérea |
| … → … | -1726, 1061 | asfalto (estimado) | — | — | aérea |
| Baptista → … | -1506, 1480 | asfalto | no se ve | no se ve | visor por coordenadas |
| … → … | -1703, 1046 | asfalto | no se ve | no se ve | visor por coordenadas |
| … → Linares | -1636, 1429 | asfalto (estimado) | — | — | aérea |
| Av. Panamericana → … | -1693, 1107 | asfalto | no se ve | no se ve | visor por coordenadas |
| Av. Panamericana → … | -1652, 1054 | asfalto | no se ve | no se ve | visor por coordenadas |
| Av. Panorámica → … | -1580, 581 | hexagonal | cemento | cemento | visor por coordenadas |
| Baptista → Linares | -1586, 1374 | asfalto (estimado) | — | — | aérea |
| Av. Panamericana → … | -1601, 1044 | asfalto | no se ve | no se ve | visor por coordenadas |
| … → Caro | -1538, 562 | hexagonal | cemento | cemento | visor por coordenadas |
| … → Linares | -1441, 546 | hexagonal | cemento | cemento | VVSqZZwdzQtDKofzULDcKg |
| Linares → Av. Petot | -1227, 596 | hexagonal | cemento | cemento | ePMeivJRFrcDRQYihiP7JA |
| … → … | -1583, 563 | hexagonal | cemento | cemento | visor por coordenadas |
| Baptista → … | -1529, 1309 | hexagonal | cemento | cemento | visor por coordenadas |
| … → … | -1508, 672 | hexagonal (estimado) | — | — | aérea |
| Linares → Petot | -1478, 1412 | asfalto (estimado) | — | — | aérea |
| … → … | -1489, 709 | hexagonal (estimado) | — | — | aérea |
| … → Caro | -1486, 553 | hexagonal | cemento | no se ve | 6hM1zfHm_GD7avGmCRBUuA |
| … → … | -1474, 792 | hexagonal (estimado) | — | — | aérea |
| … → … | -1397, 440 | hexagonal (estimado) | — | — | aérea |
| … → … | -1430, 996 | asfalto | no se ve | no se ve | visor por coordenadas |
| … → … | -1427, 783 | hexagonal (estimado) | — | — | aérea |
| … → … | -1358, 1037 | asfalto | cemento | cemento | KEWPm9oOtz_cKdR3hq5esw |
| … → Washington | -1219, 1506 | asfalto | cemento | cemento | d8rVuwX4tiJLkV8v1JIXNQ |
| La Plata → Presidente Montes | -1140, 1594 | asfalto | cemento | cemento | pcgzLUWmX1PTtHc1iLljOg |
| Presidente Montes → … | -1198, 1572 | asfalto | cemento | cemento | gWMIeMEJ3UHXd6be7zIHug |
| … → … | -888, 1641 | asfalto (estimado) | — | — | aérea |
| … → … | -809, 771 | asfalto (estimado) | — | — | aérea |
| … → Aldana | -416, 1832 | tierra (estimado) | — | — | aérea |
| … → Sucre | -362, 1623 | hexagonal | cemento | cemento | visor por coordenadas |
| Sucre → … | -337, 1520 | hexagonal (estimado) | — | — | aérea |
| Aroma → Av. Villarroel | -246, 217 | asfalto | cemento | cemento | visor por coordenadas |
| Av. Villarroel → Oblitas | -203, 85 | hexagonal | cemento | cemento | visor por coordenadas |
| Pagador → Pje. Arcilia Ortuño | -216, -159 | asfalto | loseta | no se ve | Mo_LpXf0p1C0AHxjVSI0aw |
| Pje. Arcilia Ortuño → Av. Sargento Flores | -271, -165 | asfalto | no se ve | cemento | lO6f46zZxah8LdmHdhmyvw |
| … → Av. 6 de Agosto | -199, 816 | asfalto (estimado) | — | — | aérea |
| … → Raika Bakovic | -137, 849 | asfalto (estimado) | — | — | aérea |
| Prolongación Velasco Galvarro → … | -80, -182 | asfalto | no se ve | cemento | 9b8DIfFN5TqXrjU53w5qzw |
| Raika Bakovic → … | -129, 818 | asfalto (estimado) | — | — | aérea |
| Prolongación Velasco Galvarro → Av. Héroes del Chaco | -6, -349 | hexagonal | cemento | cemento | UNb8u7fX7psvNzAOsn60Lg |
| … → … | -24, -319 | asfalto | loseta | cemento | kM3XY_9vkpyfwZXbYsN7Jw |
| … → … | -45, -184 | asfalto | no se ve | cemento | yRR9s7-hp8IjYtPBQTdtcg |
| … → … | 4, -361 | hexagonal | cemento | no se ve | mytpaifgqlzJmaZfN7R21Q |
| Av. Héroes del Chaco → Raika Bakovic | 77, -69 | asfalto (estimado) | — | — | aérea |
| Raika Bakovic → Av. 6 de Agosto | -31, 339 | asfalto (estimado) | — | — | aérea |
| … → … | 22, -310 | asfalto | cemento | cemento | HllI5vGQkLmaPQ2k0a7ZoA |
| Av. Héroes del Chaco → Raika Bakovic | 87, -105 | asfalto (estimado) | — | — | aérea |
| Av. Héroes del Chaco → Raika Bakovic | 102, -165 | asfalto | cemento | cemento | 9D0D0t_wNpxpMHmAVA3hMA |
| … → Raika Bakovic | 34, 346 | asfalto | cemento | cemento | zfzKriwU3ac5ht_Cz7-hyw |
| Raika Bakovic → … | 121, 377 | asfalto (estimado) | — | — | aérea |
| … → León | 32, 507 | asfalto | cemento | cemento | visor por coordenadas |
| León → Herrera | -12, 688 | asfalto | cemento | cemento | XVSbsBsS_62cTNCEoqleZw |
| … → Raika Bakovic | 116, -224 | asfalto | cemento | cemento | _5syDBTNZ3aEsOJUH6r3cA |
| Raika Bakovic → Av. Héroes del Chaco | 35, 99 | hexagonal | cemento | cemento | q8EVUIghIIodTnCsWrj2_Q |
| … → … | 78, -43 | asfalto | cemento | cemento | visor por coordenadas |
| … → … | 530, 207 | asfalto | sin acera hecha | cemento | h6xkriER5k9KoitaxOXU5A |
| Raika Bakovic → Sargento Tejerina | 212, 68 | asfalto (estimado) | — | — | aérea |
| Raika Bakovic → Sargento Tejerina | 226, 10 | asfalto (estimado) | — | — | aérea |
| … → … | 190, -52 | asfalto (estimado) | — | — | aérea |
| … → … | 122, 530 | asfalto | cemento | cemento | visor por coordenadas |
| Raika Bakovic → … | 133, -280 | asfalto | cemento | cemento | visor por coordenadas |
| Raika Bakovic → Sargento Tejerina | 253, -90 | asfalto (estimado) | — | — | aérea |
| Raika Bakovic → Pasaje Brasil | 186, -162 | asfalto (estimado) | — | — | aérea |
| Pasaje Brasil → Sargento Tejerina | 291, -135 | asfalto (estimado) | — | — | aérea |
| Sargento Tejerina → … | 446, -94 | asfalto (estimado) | — | — | aérea |
| Raika Bakovic → … | 117, -259 | asfalto | cemento | cemento | visor por coordenadas |
| … → … | 168, 233 | asfalto | no se ve | no se ve | visor por coordenadas |
| Rotonda Ex-Terminal → … | 239, -23 | asfalto (estimado) | — | — | aérea |
| … → León | 161, 541 | hexagonal (estimado) | — | — | aérea |
| … → … | 202, 683 | asfalto | cemento | cemento | iZAU06A1va7EwwY1wjCRnA |
| … → Sargento Tejerina | 238, 179 | asfalto (estimado) | — | — | aérea |
| Sargento Tejerina → … | 348, 209 | asfalto (estimado) | — | — | aérea |
| … → León | 200, 551 | hexagonal (estimado) | — | — | aérea |
| Pasaje Brasil → Raika Bakovic | 197, -224 | asfalto | sin acera hecha | sin acera hecha | visor por coordenadas |
| … → … | 276, 780 | adoquín rectangular | no se ve | cemento | tFTmI_Q1Ppzwv_YuZXP_QA |
| Pasaje Brasil → … | 621, -224 | asfalto | sin acera hecha | sin acera hecha | xUJsLRybwihZ7W9krKeHtg |
| … → León | 239, 560 | hexagonal | cemento | cemento | visor por coordenadas |
| … → … | 309, 659 | asfalto | cemento | cemento | gUJeyMGMcai2BpGQC1UYYw |
| … → … | 295, -26 | asfalto (estimado) | — | — | aérea |
| … → León | 284, 572 | hexagonal | loseta | cemento | CL5gOpJrgNygsfXAgmtGFA |
| León → 1 de Noviembre | 253, 697 | hexagonal | cemento | sin acera hecha | 5SR-wIMuKgwbX4OP_1w1Rg |
| 1 de Noviembre → Herrera | 221, 813 | hexagonal | cemento | cemento | otMsX4aFmtY2fvDBJasAuw |
| … → … | 341, -192 | asfalto (estimado) | — | — | aérea |
| … → … | 283, 755 | asfalto | no se ve | cemento | L5pOa7wQ-OHfMuzy58NgLw |
| … → … | 314, 636 | asfalto | no se ve | cemento | D1qvFM88GFhyDFxeViYQWQ |
| … → … | 414, -35 | asfalto (estimado) | — | — | aérea |
| Av. Villarroel → … | 420, 185 | asfalto (estimado) | — | — | aérea |
| … → … | 499, -28 | asfalto (estimado) | — | — | aérea |
| … → Sargento Tejerina | 429, 8 | asfalto (estimado) | — | — | aérea |
| … → … | -1872, 733 | tierra (estimado) | — | — | aérea |
| Av. del Minero → … | -1576, 627 | hexagonal (estimado) | — | — | aérea |
| … → … | -1521, 684 | hexagonal (estimado) | — | — | aérea |
| … → Av. del Minero | -1618, 458 | hexagonal (estimado) | — | — | aérea |
| Velasco Galvarro → Av. 6 de Agosto | -126, 173 | hexagonal | adoquín rosado | sin acera hecha | e9qVFN9imUNHQ2ICVS8apw |
| Av. 6 de Agosto → Velasco Galvarro | -126, 154 | hexagonal | adoquín rosado | cemento | f2bbqjVFERC_XWdA8qzvGQ |
| Av. 6 de Agosto → Raika Bakovic | 4, 202 | hexagonal | adoquín rosado | cemento | CJW3JPqImuxF5-ltfG4P1g |
| Sargento Tejerina → … | 452, 67 | asfalto (estimado) | — | — | aérea |

## Soria Galvarro

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Murguía → Aldana | -966, 1517 | hexagonal | cemento | cemento | 0qFAF7CSBxYE27sVOmnhSQ |
| Aldana → … | -1018, 1670 | asfalto (estimado) | — | — | aérea |
| Bolívar → Sucre | -904, 1336 | asfalto | adoquín rosado | cemento | sqCC_pbh0lCRCAydF5Y31w |
| Sucre → Murguía | -934, 1428 | asfalto | cemento | cemento | k7VwDBZnKK8jFfu0WzCumg |
| … → Bolívar | -885, 1274 | asfalto | adoquín rosado | cemento | lGujNJ21XJCkt8knDzUTuQ |
| Junín → Adolfo Mier | -839, 1156 | asfalto | cemento | cemento | HEwNJQvGhJ2twyA0E0aAiA |
| Ayacucho → Junín | -808, 1066 | asfalto | cemento | cemento | JXX_4EynpDv0tgWG5IFrng |
| Caro → Cochabamba | -740, 884 | asfalto | cemento | cemento | 0cW5V7K2aWdmFB_fjR3gpQ |
| Cochabamba → Ayacucho | -774, 975 | asfalto | cemento | cemento | gRAr-nxIjrOlM21W0ww2Ww |
| Montesinos → Caro | -716, 807 | asfalto | cemento | cemento | cDxRkXyXaWYrM0FmCHNrUA |
| Aroma → Rodriguez | -759, 330 | hexagonal | cemento | cemento | XRP4QWXrIYMeyVYxzzSTGA |
| Rodriguez → León | -746, 457 | hexagonal | cemento | cemento | FON8txAPmKPciiIV_JQVfQ |
| León → Tupiza | -735, 551 | asfalto | cemento | cemento | 3LLlugkSQD8mOhopU_1lqA |
| Tupiza → 1 de Noviembre | -729, 612 | asfalto | cemento | cemento | 2hVAam4mZms6up19yZn3UQ |
| 1 de Noviembre → Montesinos | -721, 713 | asfalto (estimado) | — | — | aérea |
| … → Santa Bárbara | -1081, 1889 | asfalto (estimado) | — | — | aérea |

## Sotomayor

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Potosí → 6 de Octubre | -371, -333 | hexagonal | cemento | cemento | o9icbhyYTkif4_PWuZXUUA |
| 6 de Octubre → Vásquez | -499, -351 | hexagonal | cemento | cemento | sl_525wr3B0mS9R4sDt8AQ |
| Vásquez → … | -668, -374 | hexagonal | cemento | cemento | rc8cYnZNnpvp-GdSBNmPBQ |
| Pagador → Pje. Arcilia Ortuño | -183, -309 | hexagonal | cemento | cemento | visor por coordenadas |
| Pje. Arcilia Ortuño → Potosí | -260, -318 | hexagonal | loseta | cemento | Bq9aH4YV3ZsRJV9gdhhDqw |

## Sucre

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | -1782, 1104 | tierra (estimado) | — | — | aérea |
| Baptista → … | -1585, 1182 | asfalto | cemento | cemento | visor por coordenadas |
| Washington → Camacho | -1237, 1286 | asfalto | cemento | cemento | Sy6c_FOafuy1GEyqYWAmMw |
| Camacho → Baptista | -1415, 1233 | asfalto | cemento | cemento | ndJjSF4N3frcvg_Dgajipw |
| Presidente Montes → Washington | -1144, 1313 | asfalto | cemento | cemento | 6skVqfCG0vgN5Os2NBRflg |
| La Plata → Presidente Montes | -1054, 1340 | asfalto | cemento | adoquín rosado | 7A_2X-B9ct4dcfbmlqIC9w |
| 6 de Octubre → Soria Galvarro | -872, 1396 | asfalto | cemento | cemento | fIqElQtlbB8GingDwdenjw |
| Soria Galvarro → La Plata | -964, 1368 | asfalto | cemento | cemento | cv3s_P7xBOoYaTk9epFImQ |
| Potosí → 6 de Octubre | -779, 1424 | asfalto | cemento | cemento | zHsFjF_riAZlHLMAIHX7Ug |
| Pagador → Potosí | -669, 1456 | asfalto | cemento | cemento | kqRVvut6HsX83YAXxjS5AQ |
| Velasco Galvarro → Pagador | -562, 1486 | asfalto | cemento | cemento | 0eVV0Z1y34zzsonuj3ZS3g |
| … → … | -375, 1563 | asfalto (estimado) | — | — | aérea |
| … → … | -334, 1574 | hexagonal | cemento | cemento | visor por coordenadas |
| Raika Bakovic → Av. Brasil | -253, 1600 | hexagonal | cemento | cemento | visor por coordenadas |
| Av. Brasil → Tejerina | -152, 1631 | asfalto (estimado) | — | — | aérea |
| Tejerina → … | 122, 1712 | asfalto | cemento | cemento | maS2ACHz_K6EmCNkI7HRtA |
| … → … | -1697, 1146 | asfalto | no se ve | cemento | bZZZqpNMIdihgOr7hIHeOg |

## Tarapaca

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Bolívar | -31, 1826 | asfalto (estimado) | — | — | aérea |
| Bolívar → Adolfo Mier | 60, 1520 | hexagonal | cemento | cemento | visor por coordenadas |
| Adolfo Mier → Ayacucho | 96, 1398 | hexagonal | cemento | cemento | Pen_BcTMUKziW8Fkj_2XiA |
| Ayacucho → Av. del Ejército | 142, 1250 | asfalto (estimado) | — | — | aérea |

## Tarapaca 1

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → … | 315, 483 | asfalto | cemento | cemento | visor por coordenadas |

## Tarija

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Ballivián | -902, 1688 | asfalto (estimado) | — | — | aérea |
| Ballivián → … | -927, 1765 | asfalto | cemento | cemento | visor por coordenadas |
| San Felipe → Arce | -868, 1868 | asfalto | cemento | cemento | APnZ92k6HHP74uI3huuctA |
| Acceso al Hospital → … | -898, 2010 | asfalto (estimado) | — | — | aérea |

## Tejerina

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Aldana → Murguía | -140, 1794 | asfalto (estimado) | — | — | aérea |
| Murguía → Sucre | -112, 1694 | asfalto (estimado) | — | — | aérea |
| Sucre → Bolívar | -80, 1591 | asfalto (estimado) | — | — | aérea |
| Bolívar → Adolfo Mier | -48, 1487 | hexagonal | cemento | cemento | visor por coordenadas |
| Adolfo Mier → Junín | -26, 1407 | hexagonal | cemento | cemento | visor por coordenadas |
| Junín → Ayacucho | -5, 1333 | asfalto (estimado) | — | — | aérea |
| Ayacucho → Av. del Ejército | 28, 1219 | asfalto (estimado) | — | — | aérea |
| Av. del Ejército → Caro | 59, 1115 | asfalto | cemento | cemento | visor por coordenadas |
| Caro → … | 99, 972 | asfalto | sin acera hecha | cemento | q1KD96XwaWgrq43mktMWqQ |
| … → Aroma A | 276, 308 | asfalto | cemento | cemento | 6M6ZAUVtAHTkRDUHpordCQ |
| Aroma A → … | 247, 414 | asfalto | cemento | cemento | dhq8tMRT6Btcm6htGT_MgQ |

## Tupiza

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Washington → Presidente Montes | -897, 596 | hexagonal | sin acera hecha | no se ve | apR6NntXJpE4t9c4EwePrA |
| Presidente Montes → La Plata | -837, 592 | asfalto (estimado) | — | — | aérea |
| La Plata → Soria Galvarro | -769, 582 | asfalto (estimado) | — | — | aérea |
| Soria Galvarro → La Paz | -703, 572 | asfalto (estimado) | — | — | aérea |

## Vásquez

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| Lira → Sotomayor | -582, -242 | asfalto | cemento | cemento | 1qLVrzw1IhajDjkIhSBulQ |
| Sotomayor → … | -572, -429 | asfalto (estimado) | — | — | aérea |

## Velasco Galvarro

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| 1 de Noviembre → Herrera | -301, 681 | asfalto | cemento | cemento | XcWkcaiBI2_rU76ZQX-TdQ |
| Herrera → Montesinos | -328, 781 | asfalto | cemento | cemento | kZdqezjjVJV-jYvddf9wzw |
| Montesinos → Cochabamba | -369, 939 | asfalto | cemento | cemento | DE8r5-nDaOXAILQKkuz8BA |
| Rodriguez → León | -241, 453 | asfalto | cemento | cemento | M5MNYNzZ9Xr0MdRO_bCRkA |
| León → 1 de Noviembre | -274, 581 | asfalto | cemento | cemento | UVI29kQDmaUj-RpIv3JNdg |
| … → Rodriguez | -196, 278 | asfalto | cemento | cemento | HdqrLCXeozb8BRQ_UPUbZQ |
| Oblitas → … | -148, 91 | asfalto | cemento | cemento | zPC143Qi6u_vjXeyoBqowQ |
| Aldana → … | -592, 1775 | asfalto | cemento | cemento | uT70lgv_k3JSiFahtROKsw |
| Murguía → Aldana | -558, 1645 | asfalto | loseta amarilla y parda | cemento | v2Bj41flMSs6bUz5Yjtn8g |
| Sucre → Murguía | -532, 1546 | asfalto | cemento | cemento | NUDE86VOn0-Xd8jwYDySHg |
| Bolívar → Sucre | -509, 1452 | asfalto | cemento | cemento | owOt3-bG8sMe9qcW97DftQ |
| Adolfo Mier → Bolívar | -484, 1358 | asfalto (estimado) | — | — | aérea |
| Junín → Adolfo Mier | -462, 1274 | asfalto | cemento | cemento y paños rojos | su0cOWOCOGWmk2PfriTqNg |
| Ayacucho → Junín | -439, 1191 | asfalto | cemento | cemento | n45qeiUpHSoNoUI2sAToOA |
| Cochabamba → Ayacucho | -411, 1089 | asfalto | loseta amarilla y parda | cemento | nZbprYySEVAeXxhqx7Lhig |

## Washington

| Cuadra | Punto | Calzada | Izquierda | Derecha | Foto |
|---|---|---|---|---|---|
| … → Murguía | -1234, 1419 | asfalto | cemento | cemento | blrMrZfRPlCNsoyEDHf8Mw |
| Murguía → Sucre | -1206, 1345 | asfalto | cemento | cemento | visor por coordenadas |
| Sucre → Adolfo Mier | -1159, 1208 | asfalto | cemento | cemento | dNUeIlTSaq6RD0gpYrmKxA |
| Adolfo Mier → Junín | -1112, 1069 | asfalto | cemento | cemento | ZOSE0TuJmZ0ROVeuF4bzag |
| Junín → Caro | -1051, 880 | asfalto | loseta | cemento | cUNd7so2NmlDJBgKc9zzEQ |
| … → … | -1073, 634 | hexagonal | no se ve | sin acera hecha | vFGsp7tiZN1IrL3T7sx3Uw |
| … → León | -878, 478 | hexagonal | cemento | cemento | visor por coordenadas |
| León → Tupiza | -909, 564 | hexagonal | sin acera hecha | cemento | apR6NntXJpE4t9c4EwePrA |
| Tupiza → … | -953, 637 | hexagonal | cemento | cemento | uaI-gmsBDtIG1UhvC8ZCbw |
| Presidente Montes → Caro | -967, 685 | hexagonal | cemento | cemento | visor por coordenadas |
