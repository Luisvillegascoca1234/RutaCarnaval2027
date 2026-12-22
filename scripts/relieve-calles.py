"""Nivela de acera a acera las calles del oeste que cruzan la ladera.

Las otras capas llevan el suelo a la cota real, pero entre dos nudos separados
14 m la calzada queda tan ladeada como el cerro: hasta un 42 %. Esta busca, por
mínimos cuadrados, los nudos que dejan esas calles casi a nivel de lado a lado sin
cambiar su pendiente a lo largo ni las calles vecinas. El desnivel pasa al
interior de las manzanas, que es donde la ciudad lo salva con muros.

    node scripts/rasante-calles.mjs calles.json
    node scripts/rasante-ladera.mjs suelo.json
    python scripts/relieve-calles.py calles.json suelo.json

Se ejecuta después de las demás capas. Instalar numpy, scipy y shapely.
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.sparse import coo_matrix, diags, vstack
from scipy.sparse.linalg import lsqr
from shapely import intersects, points
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union

RAIZ = Path(__file__).resolve().parents[1]
A, B, K, H = .958, .287, .958 ** 2 + .287 ** 2, 14
S0, T0, C, F = -560, -1148, 116, 160
S, T = np.meshgrid(S0 + H * np.arange(C), T0 + H * np.arange(F))
X, Z = -1040 + (-A * S - B * T) / K, 1131 + (-B * S + A * T) / K

# Lo que tiene perfil propio: el Santuario y la Cívica, las gradas del Faro y de
# Presidente Montes, la manzana del hospital y la Virgen.
fijo = unary_union([
    Polygon([(-1512, 1012), (-1512, 945), (-1494, 872), (-1456, 868), (-1426, 798), (-1300, 798), (-1300, 1012)]).buffer(14),
    box(-1440, 940, -700, 1290), box(-915, 622, -700, 850), 
    Polygon([(-968, 1795), (-858, 1812), (-835, 1935), (-845, 1992), (-900, 1992), (-1002, 1962)]).buffer(20), box(-1760, 1690, -1500, 1950),
])
libre = ~intersects(fijo, points(X, Z)) & (X < -835)

# El final de la Panamericana baja 10 m donde la calle sube: cotas de cámara.
FINAL = [(-1752, 1375, 76), (-1755, 1386, 76.4), (-1760, 1397, 76.7), (-1766, 1407, 76.8), (-1773, 1415, 76.8), (-1781, 1422, 76.6), (-1789, 1427, 76.3)]

from cuestas_laplata import CUESTAS_LA_PLATA

# Calles cuya cuesta no era la real: cota en unos puntos del eje, a nivel de lado a lado.
CUESTAS = [
    # Presidente Montes al sur de Ballivián: subía al 35 % y hacía joroba hacia el oeste.
    [(-1212, 1662, 25.2), (-1215.8, 1675, 26.7), (-1220.7, 1689, 28.9), (-1223.5, 1697, 30.1), (-1236, 1733, 36.9), (-1236, 1742, 38.3)],
    # San Felipe, de Soria a 6 de Octubre: toda la subida estaba en la mitad de arriba.
    [(-1055, 1777, 18.8), (-977, 1789.3, 10.9)],
    *CUESTAS_LA_PLATA,
]

# Las cotas absolutas mandan sobre las calles vecinas donde se cruzan con ellas.
PESO = 2

filas, columnas, pesos, busca = [], [], [], []


def ecuacion(x, z, y, w):
    a = (-A * (x + 1040) - B * (z - 1131) - S0) / H
    b = (-B * (x + 1040) + A * (z - 1131) - T0) / H
    if not (0 < a < C - 1 and 0 < b < F - 1):
        return
    i, j = int(a), int(b)
    f, g, n = a - i, b - j, i + j * C
    q = [(n, 1 - f - g), (n + 1, f), (n + C, g)] if f + g <= 1 else [(n + C + 1, f + g - 1), (n + 1, 1 - g), (n + C, 1 - f)]
    for k, v in q:
        filas.append(len(busca)), columnas.append(k), pesos.append(v * w)
    busca.append(y * w)


lineas = unary_union([LineString([p[:2] for p in c]) for c in CUESTAS]).buffer(9)
secciones = [s for s in json.load(open(sys.argv[1])) if not lineas.contains(Point(s['p'][2][:2]))]
for s in secciones:
    p, ancho = s['p'], 2 * s['mitad']
    ladeo = (p[3][2] - p[1][2]) / s['mitad']
    # Por debajo del 12 % no se toca; de ahí arriba queda en un 5 %.
    k = np.clip((abs(ladeo) - .12) / .06, 0, 1)
    for i, (x, z, y) in enumerate(p):
        meta = p[2][2] + np.sign(ladeo) * .05 * (i - 2) * s['mitad'] / 2
        ecuacion(x, z, k * (meta - y), 1.5 if i == 2 else 1)
n = C * F
M = coo_matrix((pesos, (filas, columnas)), (len(busca), n)).tocsr()
usa = np.zeros(n, bool)
usa[np.unique(M.indices)] = True
if len(sys.argv) > 2:  # rasante de rasante-ladera.mjs, para las cotas absolutas
    suelo = np.array(json.load(open(sys.argv[2]))['total'])
    base = len(busca)
    puntos = list(FINAL)
    for c in CUESTAS:
        for (x, z, y), (a, b, h) in zip(c, c[1:]):
            L = np.hypot(a - x, b - z)
            for t in np.arange(0, 1, 4 / L):
                for w in (-4.5, 0, 4.5):
                    puntos.append((x + (a - x) * t - (b - z) / L * w, z + (b - z) * t + (a - x) / L * w, y + (h - y) * t))
    for x, z, y in puntos:
        ecuacion(x, z, 0, PESO)
    M = coo_matrix((pesos, (filas, columnas)), (len(busca), n)).tocsr()
    for q, (x, z, y) in enumerate(puntos):
        busca[base + q] = PESO * y - (M[base + q] @ suelo)[0]
L = libre.ravel()
D1 = (diags([1., -1.], [0, 1], (n, n))).tocsr()
D2 = (diags([1., -1.], [0, C], (n, n))).tocsr()
G = vstack([M, .12 * D1, .12 * D2, .06 * diags(np.ones(n))]).tocsr()[:, L]
d = np.zeros(n)
d[L] = lsqr(G, np.concatenate([busca, np.zeros(3 * n)]), atol=1e-9, btol=1e-9, iter_lim=4000)[0]
d = d.reshape(F, C)
d[np.abs(d) < .05] = 0

q = np.rint(d * 50).astype(int)
j0, j1 = np.where(q.any(1))[0][[0, -1]]
i0, i1 = np.where(q.any(0))[0][[0, -1]]
print('nudos', (q != 0).sum(), 'filas', j0, j1, 'columnas', i0, i1, 'máxima', d.max().round(2), 'mínima', d.min().round(2))
CIFRAS = '0123456789abcdefghijklmnopqrstuvwxyz'
par = lambda v: CIFRAS[(v + 648) // 36] + CIFRAS[(v + 648) % 36]
with open(RAIZ / 'src/world/relieveCalles.js', 'w') as f:
    f.write('// Generado por scripts/relieve-calles.py. No editar a mano.\n')
    f.write('// Nivela las calles del oeste de acera a acera. filas suma pasos de 2 cm a la\n')
    f.write('// rasante desde el nudo (columna, fila): dos cifras en base 36, i0 es cero.\n')
    f.write(f'export default {{\n  columna: {i0},\n  fila: {j0},\n  filas: `\n')
    f.write(''.join(''.join(map(par, r)) + '\n' for r in q[j0:j1 + 1, i0:i1 + 1]))
    f.write('`.trim().split(\'\\n\'),\n}\n')
