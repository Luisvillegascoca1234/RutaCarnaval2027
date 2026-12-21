"""Relieve del centro, la Ranchería, el parque Avaroa y Conchupata.

Combina tres modelos de elevación abiertos, los puntos de control de
relieve-control.csv y los perfiles de las calles. Escribe src/world/relieve.js,
una malla girada con las calles de la ruta que guarda, en centímetros, lo que
hay que sumar a la rasante de grade.js. Instalar numpy, scipy y rasterio.

    python scripts/relieve.py carpeta-de-modelos

La carpeta contiene las teselas S18 W068 en GeoTIFF:
    cop.tif     Copernicus DEM GLO-30
                https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_S18_00_W068_00_DEM/Copernicus_DSM_COG_10_S18_00_W068_00_DEM.tif
    alos.tif    ALOS World 3D-30m v3.2 (colección alos-dem de Planetary Computer)
    nasa.tif    NASADEM HGT (colección nasadem de Planetary Computer)

Todas las cotas son metros sobre el llano de la 6 de Octubre.
"""
import csv
import json
import math
import subprocess
import sys
from pathlib import Path

import numpy as np
import rasterio
import scipy.sparse as sp
import scipy.sparse.linalg as sl
from scipy.ndimage import gaussian_filter, map_coordinates

RAIZ = Path(__file__).resolve().parents[1]
MODELOS = Path(sys.argv[1] if len(sys.argv) > 1 else 'dem')
SALIDA = Path(sys.argv[2]) if len(sys.argv) > 2 else RAIZ / 'src/world/relieve.js'

# --- modelos de elevación, cada uno referido a su mediana en el llano
rejas = {}
for nombre in ('cop', 'alos', 'nasa'):
    with rasterio.open(MODELOS / f'{nombre}.tif') as r:
        rejas[nombre] = r.read(1).astype(float), ~r.transform


def dem(nombre, x, z):
    x, z = np.asarray(x, float), np.asarray(z, float)
    datos, inversa = rejas[nombre]
    c, f = inversa * (x / 105770 - 67.10514, -17.95875 - z / 111195)
    return map_coordinates(datos, [np.ravel(f) - .5, np.ravel(c) - .5], order=1).reshape(x.shape)


llano = np.meshgrid(np.arange(-640, -340, 20), np.arange(300, 900, 20))
base = {k: np.median(dem(k, *llano)) for k in rejas}

# --- malla girada: s crece cuesta arriba y t hacia el sur, como uphill()
A, Bz = .958, .287
H = 14
S0, S1, T0, T1 = -560, 350, -1148, 490
ns, nt = (S1 - S0) // H + 1, (T1 - T0) // H + 1


def st(x, z):
    x, z = np.asarray(x, float), np.asarray(z, float)
    return -A * (x + 1040) - Bz * (z - 1131), -Bz * (x + 1040) + A * (z - 1131)


def xz(s, t):
    k = A * A + Bz * Bz
    return -1040 + (-A * s - Bz * t) / k, 1131 + (-Bz * s + A * t) / k


def rampa(s):
    return np.clip(s, 0, 368) * .066


def suave(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


# La malla del cerro (kaluyo en hill.js) va encima del terreno. Se descuenta.
PIE = [(0, -850), (200, -862), (385, -866), (402, -899), (520, -899), (560, -926), (596, -950), (625, -985), (690, -1010)]


def kaluyo(x, z):
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    h = np.maximum.reduce([
        138 - np.hypot((x + 1343) * .44, (z - 414) * .46),
        124 - np.hypot((x + 1162) * .543, (z - 325) * .514),
        103 - np.hypot((x + 1557) * .426, (z - 331) * .39)])
    h = np.minimum(h, (690 - z) * .52)
    pie = np.interp(z, [p[0] for p in PIE], [p[1] for p in PIE])
    e = np.minimum.reduce([(pie - x) * .62, (pie - x) * .3 + 8,
                           (604 - z) * .47 + np.maximum(0, -1010 - x) * -.35, np.full(x.shape, 64.)])
    return np.maximum(0, np.maximum(h, e))


# El promedio de los tres se suaviza más en el llano que en la ladera, donde
# el ruido de casas y copas (dos o tres metros) importa menos.
g = 10
X, Z = np.meshgrid(np.arange(-1700, -200, g), np.arange(-250, 1950, g))
media = sum(dem(k, X, Z) - base[k] for k in ('cop', 'alos', 'nasa')) / 3
fino, medio, grueso = (gaussian_filter(media, r) for r in (1.4, 4.5, 8))
w = suave(9, 18, medio)
real = grueso * (1 - suave(3, 8, medio)) + medio * suave(3, 8, medio)
real = real * (1 - w) + fino * w


def objetivo(x, z):
    return map_coordinates(real, [(np.ravel(z) + 250) / g, (np.ravel(x) + 1700) / g],
                           order=1, mode='nearest').reshape(np.shape(x))


# Al este de esta línea la ciudad es llana. Hacia la Cívica, el Socavón y
# Santa Bárbara manda la rasante calibrada de grade.js.
ESTE = [(150, -545), (400, -545), (497, -560), (631, -575), (795, -606), (900, -600), (1000, -560),
        (1100, -540), (1300, -560), (1382, -581), (1500, -600), (1600, -640)]


def peso(x, z):
    s, t = st(x, z)
    e = np.interp(z, [p[0] for p in ESTE], [p[1] for p in ESTE])
    oeste = 1 - suave(150, 292, s) * suave(-250, -150, t)
    oeste = oeste * (1 - suave(270, 346, s))
    so = 1 - suave(1330, 1430, z) * suave(1090, 1190, -x)
    return suave(0, 70, e - x) * suave(-1130, -935, t) * (1 - suave(110, 476, t)) * oeste * so


# --- perfiles de las calles (x, z, cota). La sección transversal va a nivel.
calles = {}


def calle(nombre, puntos, ancho=9, w=1.):
    calles[nombre] = puntos, ancho, w


calle('La Plata', [
    (-795.72, 272.64, 17), (-796.41, 385.69, 18), (-798.09, 441.81, 15.7), (-801.96, 527.85, 12.3),
    (-806.69, 588.49, 10.15), (-807.8, 634, 9.9), (-808.39, 667.65, 9.95), (-807.8, 685.24, 10.05),
    (-803, 697, 10.1), (-794.2, 714.46, 10.2), (-792.8, 720, 10.55), (-793.35, 727.23, 11.6),
    (-796.5, 745, 14.5), (-802.72, 770.07, 15.6), (-815.2, 802.98, 13.2), (-832, 850, 10.2),
    (-849.24, 898.3, 7.85),
])
calle('La Plata alta', [
    (-794.6, 734, 12.8), (-796.5, 745, 14.5), (-802.72, 770.07, 15.6), (-815.2, 802.98, 13.2),
], 11, 2.6)
calle('PMontes', [
    (-856.14, 277.18, 27), (-848.68, 295.99, 27.6), (-841.75, 337.27, 29), (-841.46, 387.13, 29.5),
    (-844, 450, 28.2), (-847.49, 520.17, 26.6), (-849.41, 527.93, 26.2), (-867.4, 596.72, 18.9),
    (-878, 640, 20), (-889.24, 682.68, 20.8), (-896, 712, 20.95), (-901.73, 738.29, 20.85),
])
calle('PMontes gradas', [
    (-901.73, 738.29, 20.85), (-903.1, 745, 20.7), (-915.9, 767.5, 16.75), (-918.18, 771.48, 16.6),
], 8)
calle('PMontes S', [
    (-918.18, 771.48, 16.6), (-948.54, 865.67, 11.7), (-980.03, 959.01, 9.95),
])
calle('Soria', [
    (-764.96, 271.91, 12.3), (-755.62, 385.36, 9.8), (-746, 455, 6.8), (-737.32, 523.92, 4),
    (-731.64, 576.76, 3.15), (-725.27, 647.79, 2.8), (-720.45, 708.68, 2.55), (-716.13, 755.29, 2.05),
    (-708.81, 776.02, 1.9), (-723, 836.45, 2.35), (-757.04, 930.08, 3.2), (-791.08, 1019.44, 3.8),
])
calle('La Paz', [
    (-704.02, 270.93, 4.7), (-693.21, 378.83, 3.2), (-687, 445, 2.1), (-680.44, 511.32, 1.2),
    (-673.07, 568.35, .95), (-661.15, 644.38, .45), (-656.04, 702.54, .75), (-651.79, 784.54, .25),
], 11)
calle('Leon', [
    (-550.79, 496.86, 0), (-620, 504, .5), (-680.44, 511.32, 1.2), (-737.32, 523.92, 4),
    (-801.96, 527.85, 12.3),
])
calle('Leon gradas', [
    (-801.96, 527.85, 12.3), (-849.41, 527.93, 26.2), (-890.93, 527.96, 40),
], 7)
calle('Rodriguez', [
    (-529.8, 376.28, 0), (-616.89, 375.99, .8), (-693.21, 378.83, 3.2), (-755.62, 385.36, 9.8),
    (-796.47, 385.64, 18),
])
calle('Rodriguez gradas', [
    (-796.47, 385.64, 18), (-841.46, 387.13, 29.5), (-894.23, 390.31, 44.5),
], 7)
calle('Tupiza', [
    (-673.07, 568.35, .95), (-731.64, 576.76, 3.15), (-806.69, 588.49, 10.15), (-867.4, 596.72, 18.9),
])
calle('Tupiza gradas', [
    (-867.4, 596.72, 18.9), (-895.58, 595.64, 29), (-926.59, 600.25, 39.5),
], 7)
calle('Callejon', [
    (-671.08, 578, .9), (-638.12, 573.9, .4), (-615.94, 573.72, .15),
], 5)
calle('Novi', [
    (-571.22, 631.33, 0), (-661.15, 644.38, .45), (-725.27, 647.79, 2.8),
])
calle('Herrera', [
    (-580.01, 701.13, 0), (-656.04, 702.54, .75), (-720.45, 708.68, 2.55), (-740, 710.7, 4.5),
    (-775.48, 714.18, 9.2), (-782.29, 713.32, 10), (-787.68, 709.64, 10.1), (-803, 687, 10.05),
], 8)
calle('Diagonal', [
    (-656.04, 702.54, .75), (-672.21, 726.66, .9), (-708.81, 776.02, 1.9),
])
calle('Montesinos', [
    (-602.71, 795.03, 0), (-651.79, 784.54, .25), (-708.81, 776.02, 1.9),
], 10)
calle('Montesinos gradas', [
    (-708.81, 776.02, 1.9), (-717.8, 775.45, 2.1), (-796.43, 770.47, 15.45), (-802.72, 770.07, 15.6),
], 8, 2)
calle('Caro', [
    (-561.86, 892.06, 0), (-627.67, 869.93, .55), (-723, 836.45, 2.35), (-815.2, 802.98, 13.2),
    (-918.18, 771.48, 16.6), (-1008.96, 738.01, 17.6), (-1090.1, 709.92, 22),
])
calle('Cochabamba', [
    (-581, 987, .1), (-663.14, 960.72, 1.95), (-757.04, 930.08, 3.2), (-849.24, 898.3, 7.85),
    (-948.54, 865.67, 11.65), (-1036, 836, 14.9), (-1121.31, 806.38, 18.2), (-1221, 773, 21),
])
calle('Washington', [
    (-890.66, 427.91, 46), (-883.29, 444.94, 45.2), (-877.89, 475.58, 43.6), (-883, 509.05, 41.2),
    (-890.94, 528.06, 40), (-908, 563, 39.6), (-926.69, 600.13, 39.5), (-947.97, 630.48, 38.5),
    (-976.05, 656.3, 35), (-983.15, 672.75, 32),
], 8, .8)
calle('Washington E', [
    (-889.24, 682.68, 20.8), (-937.76, 682.12, 26.5), (-991.37, 688.07, 29), (-1008.96, 738.01, 17.6),
    (-1042.16, 833.62, 14.9),
], 8, .8)

# --- superficies: explanada del Faro, terraza del parque, plaza y teatro
cf, sf = math.cos(.393), math.sin(.393)


def faro(s, d):
    return -831.37 + cf * s - sf * d, 734.89 + sf * s + cf * d


EXPLANADA, PIE_BAJADA, ESCENA = 21.2, 16.35, 12.6


def suelo_faro(s, d):
    if d < 14.016 or s < 4:
        return EXPLANADA
    return EXPLANADA - (EXPLANADA - PIE_BAJADA) * min(1, max(0, (s - 4) / 29))


superficies = []  # x, z, cota, peso
topes = []  # x, z, cota máxima del terreno junto a los muros de contención
for s in np.arange(-59, 33, 3):
    for d in np.arange(-16, 26, 3):
        lim = -18.417 + .152 * max(s, -18)
        if d < lim + 1:
            continue
        borde = min((s + 61.17) / 9.2, (26. - .022 * s - d) / 6.2, 1)
        p = (*faro(s, d), suelo_faro(s, d) - .14 - .5 * max(0, min(1, borde)))
        if d < 14 and (d < lim + 15 or s > 12):
            topes.append(p)
        else:
            superficies.append((*p, 1.2))
for s in np.arange(-24, 24, 3.):
    for d in np.arange(-37, 40, 3.):
        if s < -21 or (d > 26 and s < -6):
            continue
        cota = 10.05 if s > -3 else 10.05 + (-3 - s) * .262
        superficies.append((-840 + s, 640 + d, min(cota, 20.6), 1.))
for a in np.arange(0, 1.01, .1):
    for b in np.arange(0, 1.01, .1):
        x = (-730 + 52 * a) * (1 - b) + (-726 + 50 * a) * b
        z = (526 - 7 * a) * (1 - b) + (572 - 6 * a) * b
        superficies.append((x, z, 3.75 - 2.75 * a - .75 * b + .45 * a * b, .7))
CURVA = [(-10.54, -12.35), (-16.72, -9.41), (-27.16, -6.21), (-39.17, -6.21), (-51.24, -10.26), (-59.8, -16.68),
         (-66.13, -25.37), (-68.694, -36.41), (-71, -49.32)]
SILLA = [(-25.33, -43.02), (-27.32, -40.784), (-30.72, -39.38), (-34.56, -38.23), (-39.45, -39.15), (-42.08, -40.681),
         (-43.96, -42.94), (-45.33, -46.23), (-45.52, -48.85)]
for j in np.arange(0, 8.01, .5):
    dentro, fuera = ([np.interp(j, range(9), [p[k] for p in L]) for k in (0, 1)] for L in (SILLA, CURVA))
    for u in np.arange(0, 1.01, .1):
        topes.append((*faro(*(dentro[k] + (fuera[k] - dentro[k]) * u for k in (0, 1))),
                      ESCENA + 1.146 + max(0, u * 27 - 1) * .311 - .45))
    for u in (.2, .5, .8):
        topes.append((*faro(-35.4 + (dentro[0] + 35.4) * u, -47.3 + (dentro[1] + 47.3) * u), ESCENA - .3))
for s, d in [(-41.5, -54.9), (-36.7, -56.9), (-32.4, -56.3), (-45.8, -51.8), (-27.5, -52.8), (-35.4, -47.3), (-38, -52)]:
    topes.append((*faro(s, d), ESCENA - .3))

# --- puntos de control en las esquinas
with open(RAIZ / 'scripts/relieve-control.csv') as f:
    control = [(float(r['x']), float(r['z']), float(r['cota'])) for r in csv.DictReader(f)]

# --- sistema lineal por mínimos cuadrados
N = ns * nt
I, J, V, Y = [], [], [], []
k = 0


def fila(terminos, y, w):
    global k
    for n, c in terminos:
        I.append(k)
        J.append(n)
        V.append(c * w)
    Y.append(y * w)
    k += 1


def idx(i, j):
    return i + j * ns


def interp(x, z):
    s, t = st(x, z)
    u, v = (s - S0) / H, (t - T0) / H
    if not (0 <= u < ns - 1 and 0 <= v < nt - 1):
        return None
    i, j = int(u), int(v)
    a, b = u - i, v - j
    if a + b <= 1:
        return [(idx(i, j), 1 - a - b), (idx(i + 1, j), a), (idx(i, j + 1), b)]
    return [(idx(i + 1, j + 1), a + b - 1), (idx(i + 1, j), 1 - b), (idx(i, j + 1), 1 - a)]


SS, TT = np.meshgrid(S0 + H * np.arange(ns), T0 + H * np.arange(nt))
XX, ZZ = xz(SS, TT)
PE, RA, KA = peso(XX, ZZ), rampa(SS), kaluyo(XX, ZZ)
OB = objetivo(XX, ZZ) - KA
OB = np.where(KA > 0, np.maximum(OB, RA), OB)
OB = PE * OB + (1 - PE) * RA
fijo = PE < .004
fijo[0] = fijo[-1] = True
fijo[:, 0] = fijo[:, -1] = True
for j in range(nt):
    for i in range(ns):
        n = idx(i, j)
        if fijo[j, i]:
            fila([(n, 1)], RA[j, i], 1000)
            continue
        fila([(n, 1)], OB[j, i], .33)
        if 0 < i < ns - 1:
            y = RA[j, i - 1] - 2 * RA[j, i] + RA[j, i + 1] if PE[j, i] < .5 else 0
            fila([(idx(i - 1, j), 1), (n, -2), (idx(i + 1, j), 1)], y, 1.)
        if 0 < j < nt - 1:
            fila([(idx(i, j - 1), 1), (n, -2), (idx(i, j + 1), 1)], 0, 1.)
        if i < ns - 1 and j < nt - 1:
            fila([(n, 1), (idx(i + 1, j), -1), (idx(i, j + 1), -1), (idx(i + 1, j + 1), 1)], 0, 1.)
for p, ancho, wc in calles.values():
    for (x, z, a), (x1, z1, b) in zip(p, p[1:]):
        largo = math.hypot(x1 - x, z1 - z)
        m = max(1, round(largo / 4))
        nx, nz = -(z1 - z) / largo, (x1 - x) / largo
        for q in range(m):
            f = (q + .5) / m
            for e, we in ((0, 1.), (-ancho / 2, .8), (ancho / 2, .8)):
                r = interp(x + (x1 - x) * f + nx * e, z + (z1 - z) * f + nz * e)
                if r:
                    fila(r, a + (b - a) * f, 2.2 * we * wc)
for x, z, v, w in superficies:
    r = interp(x, z)
    if r:
        fila(r, v, 1.5 * w)
for x, z, v in control:
    r = interp(x, z)
    if r:
        fila(r, max(0, v), 2.4)
# En las demás calles del plano sólo se pide que no se inclinen a un lado.
lectura = '''
import { createServer } from 'vite'
const app = await createServer({ server: { middlewareMode: true }, logLevel: 'error', appType: 'custom' })
const { default: plano } = await app.ssrLoadModule('/src/world/startBlocks.js')
await new Promise((listo) => process.stdout.write(JSON.stringify(plano.roads), listo))
await app.close()
process.exit(0)
'''
vias = json.loads(subprocess.run(['node', '--input-type=module', '-e', lectura], cwd=RAIZ, check=True,
                                 capture_output=True, text=True).stdout)
for _, _, p in vias:
    for (x, z), (x1, z1) in zip(p, p[1:]):
        largo = math.hypot(x1 - x, z1 - z)
        if largo < 3:
            continue
        nx, nz = -(z1 - z) / largo, (x1 - x) / largo
        m = max(1, round(largo / 7))
        for q in range(m):
            f = (q + .5) / m
            c = x + (x1 - x) * f, z + (z1 - z) * f
            a, b = (interp(c[0] + i * nx * 6.5, c[1] + i * nz * 6.5) for i in (1, -1))
            if a and b:
                fila(a + [(n, -v) for n, v in b], 0, .9)
# Los topes sólo entran en el sistema si la solución los rebasa.
activos = set()
for _ in range(12):
    M = sp.csr_matrix((V, (I, J)), shape=(k, N))
    sol = sl.spsolve((M.T @ M).tocsc(), M.T @ np.array(Y))
    nuevos = [(q, interp(x, z), v) for q, (x, z, v) in enumerate(topes)
              if q not in activos and sum(sol[n] * c for n, c in interp(x, z)) > v]
    if not nuevos:
        break
    for q, r, v in nuevos:
        activos.add(q)
        fila(r, v - .1, 3)
D = np.round((sol.reshape(nt, ns) - RA) * 100).astype(int)
D[fijo] = 0

cotas = (RA + D / 100).ravel()
error = [sum(cotas[n] * c for n, c in interp(x, z)) - v for x, z, v in control]
print(f'{N} nudos, {int((D != 0).sum())} con corrección. '
      f'Control: {len(control)} puntos, error medio cuadrático {np.sqrt(np.mean(np.square(error))):.2f} m')
with open(SALIDA, 'w') as f:
    f.write('''// Generado por scripts/relieve.py. No editar a mano.
// Centímetros que se suman a la rasante de grade.js en cada nudo. Los ejes
// siguen a uphill() y a su perpendicular, en metros desde el mismo origen.
// Contiene datos modificados de Copernicus DEM GLO-30 (© DLR e.V. 2010-2014 y
// © Airbus Defence and Space GmbH 2014-2018, facilitados por la UE y la ESA),
// de ALOS World 3D-30m (© JAXA) y de NASADEM (NASA/JPL), y cotas del
// levantamiento de drenaje de scripts/relieve-control.csv.
export default {
''')
    f.write(f'  paso: {H},\n  s0: {S0},\n  t0: {T0},\n  columnas: {ns},\n  filas: [\n')
    for r in D.tolist():
        f.write('    [' + ','.join(map(str, r)) + '],\n')
    f.write('  ],\n}\n')
