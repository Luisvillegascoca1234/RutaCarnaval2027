"""Relieve al sur de la plaza Ingavi: Ballivián, San Felipe y el hospital.

relieve.py termina 490 m al sur del origen de su malla, donde la corrección es
cero. Aquí se añaden filas a esa misma malla. Cada nudo guarda lo que sube la
calle real desde ese borde: así se conservan las pendientes verdaderas sin
crear un escalón contra las cuadras del norte, que siguen en el llano.

    python scripts/relieve-sur.py cop.tif

cop.tif es la tesela de Copernicus GLO-30 que cita relieve.py. Los puntos de
relieve-sur.csv son cotas de calle, en metros sobre el llano, y corrigen el
modelo, que incluye el alto de las casas. Instalar numpy, scipy y rasterio.
"""
import csv
import sys
from pathlib import Path

import numpy as np
import rasterio
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates

RAIZ = Path(__file__).resolve().parents[1]
A, B, H = .958, .287, 14
S0, COLUMNAS, T1 = -560, 66, 490
FILAS = 42

with rasterio.open(sys.argv[1]) as r:
    datos, inversa = gaussian_filter(r.read(1).astype(float), .8), ~r.transform


def dem(x, z):
    c, f = inversa * (x / 105770 - 67.10514, -17.95875 - z / 111195)
    return map_coordinates(datos, [np.ravel(f) - .5, np.ravel(c) - .5], order=1).reshape(x.shape)


with open(RAIZ / 'scripts/relieve-sur.csv') as f:
    control = np.array([[float(v) for v in fila.values()] for fila in csv.DictReader(f)])
resto = control[:, 2] - dem(control[:, 0], control[:, 1])
ajuste = RBFInterpolator(control[:, :2], resto, neighbors=40, kernel='linear', smoothing=6)


def calle(s, t):
    x, z = -1040 - A * s - B * t, 1131 - B * s + A * t
    # Lejos de los puntos de control la corrección vuelve a su media.
    d = np.min(np.hypot(x.ravel()[:, None] - control[None, :, 0], z.ravel()[:, None] - control[None, :, 1]), 1).reshape(x.shape)
    k = np.clip(1.6 - d / 90, 0, 1)
    y = ajuste(np.column_stack([x.ravel(), z.ravel()])).reshape(x.shape)
    return dem(x, z) + k * y + (1 - k) * np.median(resto)


s, t = np.meshgrid(S0 + H * np.arange(COLUMNAS), T1 + H * np.arange(1, FILAS + 1))
suave = lambda v, a, b: (lambda q: q * q * (3 - 2 * q))(np.clip((v - a) / (b - a), 0, 1))
# En el borde toda la calle está en el llano. Hasta San Felipe se recupera
# además la mitad del desnivel transversal, que sube hacia Soria Galvarro.
borde = calle(s[:1], np.full_like(s[:1], T1))
sube = calle(s, t) - borde - suave(t, T1 + 6, T1 + 112) * .5 * (6 - borde)
sube = gaussian_filter(np.vstack([np.zeros((3, COLUMNAS)), sube]), .7)[3:]
fin = T1 + H * FILAS
# La ladera de Santa Bárbara, detrás del hospital, se rebaja un cuarto.
sube = np.clip(sube, 0, 32)
sube = np.minimum(sube, 9 + .75 * (sube - 9))
sube *= suave(s, -560, -476) * (1 - suave(s, 40, 290)) * (1 - suave(t, fin - 190, fin))
cm = np.rint(sube * 100).astype(int)
with open(RAIZ / 'src/world/relieveSur.js', 'w') as f:
    f.write('// Generado por scripts/relieve-sur.py. No editar a mano.\n')
    f.write('// Filas que continúan la malla de relieve.js hacia el sur, en centímetros.\n')
    f.write('// Contiene datos modificados de Copernicus DEM GLO-30 (© DLR e.V. 2010-2014 y\n')
    f.write('// © Airbus Defence and Space GmbH 2014-2018, facilitados por la UE y la ESA).\n')
    f.write('export default [\n' + ''.join('  [' + ','.join(map(str, q)) + '],\n' for q in cm) + ']\n')
