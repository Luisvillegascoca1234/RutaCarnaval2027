"""Perfil longitudinal medido de la calle La Plata (Murguía → Aldana → Ballivián → San Felipe).

Procede de las cotas de cámara de Street View (relieve-cuestas.csv) y de la
pendiente comprobada en las panorámicas (6–8 % en el primer tramo del muro de
piedra desde Aldana, acelerando con suavidad a 10–11 % al final del muro y en la
cuadra siguiente, ~7,2 % hasta Ballivián y ~8 % hacia San Felipe), nivelada de
acera a acera para quitar la depresión de ~1,2 m que dejaba el tope de
relieveCuestas y el ladeo lateral de hasta el 12 %.
"""

CUESTAS_LA_PLATA = [
    [
        (-1053.6, 1481.7, 10.90),
        (-1062.8, 1510.3, 12.40),
        (-1072.05, 1539.01, 13.92),
        (-1076.7, 1553.2, 14.88),
        (-1081.4, 1567.5, 15.96),
        (-1086.1, 1581.7, 17.20),
        (-1090.8, 1596.0, 18.60),
        (-1095.3, 1609.75, 20.12),
        (-1100.5, 1624.3, 21.78),
        (-1105.6, 1638.4, 23.16),
        (-1112.4, 1657.3, 24.66),
        (-1120.8, 1680.8, 26.46),
        (-1128.33, 1701.69, 28.05),
        (-1132.0, 1713.4, 29.02),
        (-1135.8, 1725.5, 29.96),
        (-1141.8, 1744.6, 30.88),
        (-1145.0, 1755.0, 31.18),
    ],
]
