"""Cuestas de Aldana, La Plata, Montes y Soria Galvarro, y su bajada al hospital.

relieve.py termina en el llano 490 m al sur de su origen y relieve-sur.py cuenta
desde ahí, así que la loma entre Washington y San Felipe quedaba hasta 20 m por
debajo. Esta capa se suma a las dos y lleva cada calle a su cota.

    node scripts/rasante-ladera.mjs suelo.json
    python scripts/relieve-cuestas.py cop.tif suelo.json

Después se rehace la ladera, que se apoya en ella: ver relieve-ladera.py.
cop.tif es la tesela que cita relieve.py. relieve-cuestas.csv son cotas de cámara
de Street View en metros sobre el llano, y corrigen el modelo, que incluye el alto
de las casas. Instalar numpy, scipy, shapely y rasterio.
"""
import csv
import json
import sys
from pathlib import Path

import numpy as np
import rasterio
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates
from shapely import distance, points
from shapely.geometry import Polygon

RAIZ = Path(__file__).resolve().parents[1]
A, B, K = .958, .287, .958 ** 2 + .287 ** 2
v = json.load(open(sys.argv[2]))
s0, t0, H, C, F = (v[k] for k in ('s0', 't0', 'paso', 'columnas', 'filas'))
S, T = np.meshgrid(s0 + H * np.arange(C), t0 + H * np.arange(F))
X, Z = -1040 + (-A * S - B * T) / K, 1131 + (-B * S + A * T) / K
suelo = (np.array(v['suelo']) - np.array(v['cuestas'])).reshape(F, C)

with rasterio.open(sys.argv[1]) as r:
    datos, inversa = gaussian_filter(r.read(1).astype(float), .8), ~r.transform


def dem(x, z):
    c, f = inversa * (x / 105770 - 67.10514, -17.95875 - z / 111195)
    return map_coordinates(datos, [np.ravel(f) - .5, np.ravel(c) - .5], order=1).reshape(np.shape(x))


with open(RAIZ / 'scripts/relieve-cuestas.csv') as f:
    x, z, cota = np.array([[float(q) for q in fila.values()] for fila in csv.DictReader(f)]).T
ajuste = RBFInterpolator(np.column_stack([x, z]), cota - dem(x, z), neighbors=40, kernel='linear', smoothing=6)
zona = (X > -1420) & (X < -600) & (Z > 1300) & (Z < 2160)
falta = np.zeros(X.shape)
falta[zona] = dem(X[zona], Z[zona]) + ajuste(np.column_stack([X[zona], Z[zona]])) - suelo[zona]

suave = lambda v, a, b: (lambda q: q * q * (3 - 2 * q))(np.clip((v - a) / (b - a), 0, 1))
# Detrás del hospital la ladera sigue rebajada, como en relieve-sur.py.
tope = 22 - 13 * suave(Z, 1780, 1900)
sube = np.clip(falta, 0, None)
sube = np.where(sube > tope - 3, tope - 3 * np.exp(-(np.maximum(sube, tope - 3) - tope + 3) / 3), sube)
# El norte y los barrios del cerro ya tienen su rasante, y la malla acaba al este.
sube *= suave(S, s0, s0 + 84) * suave(Z, 1325, 1385) * suave(X, -1400, -1240) * (1 - suave(X, -720, -625)) * (1 - suave(Z, 1990, 2140))
sube = gaussian_filter(sube, .7) * suave(S, s0, s0 + 28)
# El hospital y las casas niveladas de Arce y Tarija tienen cotas absolutas: su
# suelo sube en bloque lo que allí falta de media y ellas suben lo mismo.
HOSPITAL = 6.8
manzana = Polygon([(-968, 1795), (-858, 1812), (-880, 1928), (-835, 1935), (-845, 1992), (-900, 1992), (-1002, 1962)])
lejos = np.clip((distance(points(X, Z), manzana) - H * 1.45) / 82, 0, 1)
sube = HOSPITAL + (sube - HOSPITAL) * lejos

# Una cifra doble en base 36 por nudo, en pasos de 2 cm.
n = np.rint(sube * 50).astype(int)
usa = n > 1
j0, j1 = np.where(usa.any(1))[0][[0, -1]]
i0, i1 = np.where(usa.any(0))[0][[0, -1]]
n = np.where(usa, n, 0)[j0:j1 + 1, i0:i1 + 1]
print('filas', j0, j1, 'columnas', i0, i1, 'máxima', n.max() / 50)
CIFRAS = '0123456789abcdefghijklmnopqrstuvwxyz'
with open(RAIZ / 'src/world/relieveCuestas.js', 'w') as f:
    f.write('// Generado por scripts/relieve-cuestas.py. No editar a mano.\n')
    f.write('// Loma entre Washington y San Felipe. filas suma pasos de 2 cm a la rasante\n')
    f.write('// desde el nudo (columna, fila): dos cifras en base 36 por nudo. hospital es\n')
    f.write('// lo que sube entera la manzana del hospital.\n')
    f.write('// Contiene datos modificados de Copernicus DEM GLO-30 (© DLR e.V.\n')
    f.write('// 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, facilitados por la UE\n')
    f.write('// y la ESA).\n')
    f.write(f'export default {{\n  columna: {i0},\n  fila: {j0},\n  hospital: {HOSPITAL},\n  filas: `\n')
    f.write(''.join(''.join(CIFRAS[q // 36] + CIFRAS[q % 36] for q in fila) + '\n' for fila in n))
    f.write('`.trim().split(\'\\n\'),\n}\n')
