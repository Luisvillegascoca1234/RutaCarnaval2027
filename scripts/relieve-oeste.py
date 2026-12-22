"""Relieve de los barrios del oeste: Baptista, el Minero, Panamericana, el alto
de Adolfo Mier, Bolívar y Sucre, y las cuadras detrás del Anglo y del coliseo.

La malla de relieve.js acaba donde empieza el cerro. Aquí se ensancha hacia el
oeste y se guarda, en cada nudo, lo que falta para llegar a la cota real de la
calle. La corrección vale cero en las aceras ya levantadas, el Socavón, la
Cívica, el Tobogán y el monumento a la Virgen, y crece con la distancia a ellos.
La máscara dice qué parte del cerro dibujado en hill.js sobra porque ahí hay
manzanas (9 = todo).

    python scripts/relieve-oeste.py cop.tif rasante.json fijos.json

cop.tif es la tesela de Copernicus GLO-30 que cita relieve.py. rasante.json trae
la rasante anterior en los nudos y los contornos de las manzanas; fijos.json, las
aristas con fachada propia. Los dos salen de scripts/rasante-oeste.mjs. Los
puntos de relieve-oeste.csv son cotas de calle en metros sobre el llano.
Instalar numpy, scipy, shapely y rasterio.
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
from shapely.geometry import LineString, MultiLineString, Polygon
from shapely.ops import unary_union

RAIZ = Path(__file__).resolve().parents[1]
A, B, K = .958, .287, .958 ** 2 + .287 ** 2
v = json.load(open(sys.argv[2]))
s0, t0, H, C, F = (v[k] for k in ('s0', 't0', 'paso', 'columnas', 'filas'))
alt = np.array(v['rasante'])
S, T = np.meshgrid(s0 + H * np.arange(C), t0 + H * np.arange(F))
X, Z = -1040 + (-A * S - B * T) / K, 1131 + (-B * S + A * T) / K
P = points(X, Z)

with rasterio.open(sys.argv[1]) as r:
    datos, inversa = gaussian_filter(r.read(1).astype(float), .5), ~r.transform


def dem(x, z):
    c, f = inversa * (x / 105770 - 67.10514, -17.95875 - z / 111195)
    return map_coordinates(datos, [np.ravel(f) - .5, np.ravel(c) - .5], order=1).reshape(np.shape(x))


llano = np.median(dem(*np.meshgrid(np.arange(-640., -340, 20), np.arange(300., 900, 20))))
with open(RAIZ / 'scripts/relieve-oeste.csv') as f:
    control = np.array([[float(q) for q in fila.values()] for fila in csv.DictReader(f)])
resto = control[:, 2] - (dem(control[:, 0], control[:, 1]) - llano)
ajuste = RBFInterpolator(control[:, :2], resto, neighbors=40, kernel='linear', smoothing=4)
cerca = np.min(
    np.hypot(X.ravel()[:, None] - control[None, :, 0], Z.ravel()[:, None] - control[None, :, 1]), 1).reshape(X.shape)
peso = np.clip(1.5 - cerca / 60, 0, 1)
real = dem(X, Z) - llano + peso * ajuste(np.column_stack([X.ravel(), Z.ravel()])).reshape(X.shape)
meta = real - alt

# Lo ya construido no se mueve.
hechas = MultiLineString([LineString(q) for q in json.load(open(sys.argv[3]))])
santuario = Polygon([(-1512, 1012), (-1512, 945), (-1494, 872), (-1456, 868), (-1426, 798), (-1300, 798), (-1300, 1012)])
corona = Polygon([(-1760, 1690), (-1500, 1690), (-1500, 1950), (-1760, 1950)])
d = np.minimum(distance(P, hechas) - 20, np.minimum(distance(P, santuario) - 6, distance(P, corona)))
# Desde aquí hacia el este la rasante de relieve.js ya sigue la ladera.
d = np.clip(d, 0, np.maximum(0, -950 - X))

# Manzanas y calles de la zona. Fuera de ellas vuelve el cerro de hill.js.
barrio = unary_union([Polygon(q).buffer(0) for q in v['barrio'] if max(p[0] for p in q) < -930]).buffer(9).buffer(-1)
fuera = distance(P, barrio)
m = np.clip(1 - fuera / 100, 0, 1)
m = m * m * (3 - 2 * m)
# Junto al santuario y a la Virgen manda el cerro, que no cambia.
m = np.where(fuera > 0, m * np.clip(np.minimum(distance(P, santuario), distance(P, corona)) / 40, 0, 1), m)
hecho = unary_union([Polygon(q).buffer(0) for q in v['hechas']]).buffer(4)
propio = distance(P, hecho) > 0

D = np.clip(meta, -.06 * d, .46 * d)
D[(fuera > 110) | ((fuera > 0) & ~propio)] = 0
# Las cuestas de Petot tienen perfil propio, tomado de las panorámicas.
fijo = d <= 0
for nudo, cota in v['perfiles']:
    j, i = divmod(nudo, C)
    D[j, i], fijo[j, i] = cota, True
tope = np.abs(D - meta) > .4
for _ in range(60):
    q = np.pad(D, 1, mode='edge')
    media = (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:]) / 4
    D = np.where(fijo, D, np.where(tope, .4 * D + .6 * media, .8 * D + .2 * media))
D *= m
D = np.where(fijo | (fuera < 12), D, gaussian_filter(D, .8))
D[np.abs(D) < .03] = 0

cm, tapa = np.rint(D * 100).astype(int), np.rint(m * 9).astype(int)
usa = (cm != 0) | (tapa != 0)
j0, j1 = np.where(usa.any(1))[0][[0, -1]]
i0, i1 = np.where(usa.any(0))[0][[0, -1]]
print('nudos', usa.sum(), 'filas', j0, j1, 'columnas', i0, i1, 'máxima', cm.max(), 'mínima', cm.min())
if len(sys.argv) > 4:
    np.savez(sys.argv[4], D=D, m=m, meta=meta, X=X, Z=Z, alt=alt)
with open(RAIZ / 'src/world/relieveOeste.js', 'w') as f:
    f.write('// Generado por scripts/relieve-oeste.py. No editar a mano.\n')
    f.write('// Ensancha la malla de relieve.js hacia el cerro. filas suma centímetros a la\n')
    f.write('// rasante desde el nudo (columna, fila); manzanas dice, de 0 a 9, cuánto cerro\n')
    f.write('// de hill.js sobra en cada nudo. Contiene datos modificados de Copernicus DEM\n')
    f.write('// GLO-30 (© DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018,\n')
    f.write('// facilitados por la UE y la ESA).\n')
    f.write(f'export default {{\n  columnas: {C},\n  columna: {i0},\n  fila: {j0},\n  filas: [\n')
    f.write(''.join('    [' + ','.join(map(str, q)) + '],\n' for q in cm[j0:j1 + 1, i0:i1 + 1]))
    f.write('  ],\n  manzanas: [\n')
    f.write(''.join("    '" + ''.join(map(str, q)) + "',\n" for q in tapa[j0:j1 + 1, i0:i1 + 1]))
    f.write('  ],\n}\n')
