"""Ladera del oeste fuera de las manzanas: las faldas y las cumbres de hill.js que
no llegaban a su cota o la pasaban.

relieveOeste.js corrige la rasante donde hay manzanas. Esta capa se suma encima y
vale cero en todas ellas, en sus calles, en el Santuario y en la corona de la
Virgen, así que no mueve nada construido. A partir de ahí lleva el suelo a la
cota de Copernicus GLO-30 con una pendiente máxima. El cerro sigue siendo el de
hill.js: cambia la forma, no la roca.

    node scripts/rasante-ladera.mjs ladera.json
    python scripts/relieve-ladera.py cop.tif ladera.json

cop.tif es la tesela que cita relieve.py. Instalar numpy, scipy, shapely y rasterio.
"""
import json
import sys
from pathlib import Path

import numpy as np
import rasterio
from scipy.ndimage import gaussian_filter, map_coordinates
from shapely import distance, points
from shapely.geometry import Polygon
from shapely.ops import unary_union

RAIZ = Path(__file__).resolve().parents[1]
A, B, K = .958, .287, .958 ** 2 + .287 ** 2
v = json.load(open(sys.argv[2]))
s0, t0, H, C, F = (v[k] for k in ('s0', 't0', 'paso', 'columnas', 'filas'))
suelo, cerro = (np.array(v[k]).reshape(F, C) for k in ('suelo', 'cerro'))
S, T = np.meshgrid(s0 + H * np.arange(C), t0 + H * np.arange(F))
X, Z = -1040 + (-A * S - B * T) / K, 1131 + (-B * S + A * T) / K
P = points(X, Z)

with rasterio.open(sys.argv[1]) as r:
    datos, inversa = gaussian_filter(r.read(1).astype(float), .5), ~r.transform


def dem(x, z):
    c, f = inversa * (x / 105770 - 67.10514, -17.95875 - z / 111195)
    return map_coordinates(datos, [np.ravel(f) - .5, np.ravel(c) - .5], order=1).reshape(np.shape(x))


llano = np.median(dem(*np.meshgrid(np.arange(-640., -340, 20), np.arange(300., 900, 20))))
real = dem(X, Z) - llano

# Lo que no se mueve: manzanas y plazas con sus calles, el Santuario y la Virgen.
hecho = unary_union([Polygon(q).buffer(0) for q in v['hechas']]).buffer(9)
santuario = Polygon([(-1512, 1012), (-1512, 945), (-1494, 872), (-1456, 868), (-1426, 798), (-1300, 798), (-1300, 1012)])
corona = Polygon([(-1760, 1690), (-1500, 1690), (-1500, 1950), (-1760, 1950)])
fijo = unary_union([hecho, santuario, corona])
# Una celda entera de margen: ni un triángulo que toque lo hecho cambia de cota.
d = distance(P, fijo) - H * 1.45
# La capa termina antes del borde de la malla y de las otras zonas de la ciudad.
i, j = np.arange(C)[None, :], np.arange(F)[:, None]
este = np.where(Z > 1640, -1262, -915) - X
d = np.clip(np.minimum.reduce([d, (C - 3 - i) * H + 0 * X, (F - 3 - j) * H + 0 * X, Z - 40, 2010 - Z, este]), 0, None)

# La forma se corrige; la rugosidad de la roca se deja.
D = gaussian_filter(real - suelo - cerro, 1.2)
for _ in range(12):
    D = np.clip(D, -.55 * d, .7 * d)
    D = np.where(d > 0, .5 * D + .5 * gaussian_filter(D, .8), 0)
# Dos cifras en base 36 llegan a 64 m.
D = np.clip(np.clip(D, -.55 * d, .7 * d), -60, 60)

dm = np.rint(D * 10).astype(int)
usa = dm != 0
j0, j1 = np.where(usa.any(1))[0][[0, -1]]
i0, i1 = np.where(usa.any(0))[0][[0, -1]]
print('nudos', usa.sum(), 'filas', j0, j1, 'columnas', i0, i1, 'máxima', dm.max() / 10, 'mínima', dm.min() / 10)
if len(sys.argv) > 3:
    np.savez(sys.argv[3], D=D, real=real, X=X, Z=Z, suelo=suelo, cerro=cerro, d=d)
CIFRAS = '0123456789abcdefghijklmnopqrstuvwxyz'
par = lambda n: CIFRAS[(n + 648) // 36] + CIFRAS[(n + 648) % 36]
with open(RAIZ / 'src/world/relieveLadera.js', 'w') as f:
    f.write('// Generado por scripts/relieve-ladera.py. No editar a mano.\n')
    f.write('// Ladera del oeste fuera de las manzanas. filas suma decímetros a la rasante\n')
    f.write('// desde el nudo (columna, fila): dos cifras en base 36 por nudo, i0 es cero.\n')
    f.write('// Contiene datos modificados de Copernicus DEM GLO-30 (© DLR e.V.\n')
    f.write('// 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, facilitados por la UE\n')
    f.write('// y la ESA).\n')
    f.write(f'export default {{\n  columna: {i0},\n  fila: {j0},\n  filas: `\n')
    f.write(''.join(''.join(map(par, q)) + '\n' for q in dm[j0:j1 + 1, i0:i1 + 1]))
    f.write('`.trim().split(\'\\n\'),\n}\n')
