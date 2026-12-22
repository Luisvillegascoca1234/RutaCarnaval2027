"""Manzanas que rodean la ciudad modelada: se ven desde el límite del paseo, no se pisan.

python scripts/cinturon.py volcado.json calles.osm.json salida.json [ancho=250]
volcado.json (scripts/cinturon-datos.mjs): contornos finales, ejes y rejilla de relieve y paseo del juego. calles.osm.json: respuesta de
Overpass con geometría. Requiere Shapely 2. Datos © OpenStreetMap contributors, ODbL.
"""
import json, math, sys
import numpy as np, shapely
from shapely.geometry import LineString, Polygon, Point, box
from shapely.ops import unary_union
from shapely.geometry.polygon import orient

vol, osm, out = sys.argv[1:4]
ANCHO = float(sys.argv[4]) if len(sys.argv) > 4 else 250
d = json.load(open(vol)); o = json.load(open(osm))
proj = lambda p: ((p['lon'] + 67.10514) * 105770, (-17.95875 - p['lat']) * 111195)
def zona(x, z):
    v = z - .27 * x
    if x < -1180 or (x < -640 and 560 < z < 800): return 'oeste'
    if x < -330 and z < 560: return 'noreste'
    return 'noreste' if v < -78 else 'este' if v < 845 else 'sureste'
partes = lambda g: [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']
bordillos = [Polygon(r[0], r[1:]).buffer(0) for t, *r in d['blocks'] if t == 0]
muros = [Polygon(r[0], r[1:]).buffer(0) for t, *r in d['blocks'] if t == 1]
hecho = unary_union(bordillos + muros)
verdes = [Polygon(p).buffer(0) for p in d['parks']]
g = d['grid']; P = g['P']
celda = lambda k: (g['X0'] + k % g['NX'] * P, g['Z0'] + k // g['NX'] * P)
cerro = unary_union([box(x - P / 2 - 2, z - P / 2 - 2, x + P / 2 + 2, z + P / 2 + 2) for k, h in enumerate(g['hill']) if h > .4 for x, z in [celda(k)]])
anda = np.array([celda(k) for k, a in enumerate(g['anda']) if a])
pisable = unary_union([box(x - P / 2, z - P / 2, x + P / 2, z + P / 2) for x, z in anda])

RADIO = {'primary': 6.4, 'secondary': 6.4, 'tertiary': 6.4, 'primary_link': 5, 'residential': 3.8, 'unclassified': 3.8, 'living_street': 3.8,
         'pedestrian': 3.5, 'service': 3, 'track': 3, 'path': 2.25, 'steps': 2.25, 'footway': 2.25}
corte, calles, usos = [], [], []
region = hecho.buffer(ANCHO).intersection(pisable.buffer(ANCHO + 50))
# Parterres, plazas y patios del interior no son borde.
dentro = unary_union([Polygon(p.exterior) for p in partes(hecho.buffer(13).buffer(-13.5))])
# Junto al recorrido no se pone nada: el Santuario, la Cívica y el Colegio Socavón se dibujan aparte
# y aquí parecerían solares. Se filtra al final para no mover los vértices de las demás.
punto = lambda p: proj(dict(lat=p[0], lon=p[1]))
ruta = LineString([punto(p) for t in json.load(open('src/route-data.json')) for p in [[t['lat'], t['lng']], *t.get('via', [])]])
for e in o['elements']:
    t = e.get('tags', {}); pts = [proj(p) for p in e.get('geometry') or []]
    if e['type'] != 'way' or len(pts) < 2: continue
    k = t.get('highway'); l = LineString(pts)
    if k in RADIO and l.intersects(region):
        if t.get('footway') in ('sidewalk', 'crossing') or (RADIO[k] < 3 and l.length < 24): continue
        corte.append(l.simplify(.35).buffer(RADIO[k], quad_segs=2, join_style=2, mitre_limit=1.25))
        if t.get('name') and RADIO[k] >= 3: calles.append((l, t['name'].replace('Avenida ', 'Av. ').replace('Calle ', '')))
    elif t.get('railway') == 'rail': corte.append(l.buffer(2.6))
    elif len(pts) > 3 and pts[0] == pts[-1]:
        u = next((f'{c}={t[c]}' for c in ('landuse', 'leisure', 'amenity', 'military', 'natural') if c in t), None)
        if u: usos.append((Polygon(pts).buffer(0), u + (' «%s»' % t['name'] if 'name' in t else '')))
# Las calles abiertas del juego mandan sobre el eje del mapa.
for n, k, p in d['roads']: corte.append(LineString(p).buffer(6.4 if k == 6 else 3.8 if k == 5 else 2.25, join_style=2, mitre_limit=1.25))
libre = region.difference(unary_union([hecho.buffer(.05), unary_union(corte), cerro, dentro.difference(hecho)]))
abrir = lambda q, r: q.buffer(-r, join_style=2, mitre_limit=1.5).buffer(r, join_style=2, mitre_limit=1.5)
bloques, medianeras, viejas, filas, recintos, tapan = [], [], set(), [], [], []
arbolM = shapely.STRtree(muros); arbolB = shapely.STRtree(bordillos)
pack = lambda r: [[round(a, 2), round(b, 2)] for a, b in r.coords[:-1]]
claves = {','.join(map(str, p)) for t, *rs in d['blocks'] for r in rs for p in r}
num = lambda v: str(int(v)) if v == int(v) else repr(v)
clave = lambda p: num(p[0]) + ',' + num(p[1])
nuevos = []
# Una fachada ya levantada no puede quedar tapada por una manzana nueva pegada a ella.
declaradas = set(d['declaradas']); caras = []
for (t, *rs), orig in zip(d['blocks'], d['orig']):
    for r, s in zip(rs, orig):
        if t == 1 and len(r) == len(s): caras += [LineString([a, r[(i + 1) % len(r)]]) for i, a in enumerate(r) if clave(s[i]) in declaradas]
caras = unary_union(caras)
# Delante de ella queda al menos el ancho de una calle.
cerca = [p for p in partes(abrir(libre, 6)) if caras.intersection(p.buffer(3.2)).length > 6]
libre = libre.difference(unary_union([caras.buffer(8.5, cap_style='flat').intersection(p) for p in cerca]))
for pieza in partes(abrir(libre, 6)):
    if pieza.area < 600 or pieza.distance(ruta) < 240: continue
    pieza = Polygon(pieza.exterior, [h for h in pieza.interiors if Polygon(h).area > 60]).simplify(.55)
    if caras.intersection(pieza.buffer(3.2)).length > 6: tapan.append(pieza); continue
    # Manzana cortada por la extracción: el resto comparte medianera con lo hecho.
    ve = [bordillos[i] for i in arbolB.query(pieza.buffer(.6)) if bordillos[i].distance(pieza) < .6 and bordillos[i].buffer(.7).intersection(pieza.exterior).length > 7]
    junto = unary_union([pieza.buffer(.35, join_style=2)] + ve).buffer(0)
    casa = junto.buffer(-1.5 - .35 * (not ve), join_style=2, mitre_limit=1.25)
    vm = [muros[i] for i in arbolM.query(pieza.buffer(4)) if muros[i].distance(pieza) < 4]
    casa = casa.difference(unary_union([*vm, *[v.difference(unary_union(vm).buffer(1.6)) for v in ve]])) if vm else casa.intersection(pieza)
    casa = casa.intersection(pieza.buffer(2.2))
    # Las plazas, los patios y los baldíos ya dibujados no llevan casas encima.
    verde = unary_union([p for p in verdes if p.intersection(pieza).area > 5])
    if verde.intersection(casa).area > .4 * casa.area: continue
    if not verde.is_empty:
        casa = casa.difference(verde.buffer(.4, join_style=2))
        resto = partes(abrir(pieza.difference(verde), 1.6))
        if not resto: continue
        pieza = max(resto, key=lambda p: p.area).simplify(.55); casa = casa.intersection(pieza.buffer(2.2))
    casas = [q for q in partes(abrir(casa, 1.6)) if q.area > 160]
    if not casas: continue
    nuevos.append((orient(pieza, 1), [orient(q.simplify(.55), 1) for q in casas]))
nuevas = unary_union([q for _, qs in nuevos for q in qs])
opaco = unary_union(muros + [nuevas]).buffer(-.6); shapely.prepare(opaco)
borde = nuevas.buffer(230)
ojos = np.array([q for q in anda if (q[0] // P + q[1] // P) % 2 == 0 and borde.contains(Point(q)) and not opaco.contains(Point(q))])
muroHecho = unary_union([m.boundary for m in muros])
linderos = unary_union([p.boundary for p in verdes if nuevas.buffer(1).intersects(p)])
n = 0
for pieza, casas in nuevos:
    bloques.append([0, pack(pieza.exterior), *[pack(h) for h in pieza.interiors]])
    for q in casas:
        n += 1; anillos = [pack(q.exterior), *[pack(h) for h in q.interiors]]
        for r in anillos:
            for p in r:
                while clave(p) in claves: p[0] = round(p[0] + .01, 2)
                claves.add(clave(p))
        bloques.append([1, *anillos]); c = q.representative_point()
        if q.area > 24000: recintos.append(clave(anillos[0][0]))
        z = zona(c.x, c.y)
        uso = sorted({u for a, u in usos if a.intersection(q).area > .35 * q.area})
        for r in anillos:
            for i, a in enumerate(r):
                b = r[(i + 1) % len(r)]; L = math.dist(a, b)
                if L < .3: continue
                m = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
                if L > 1 and linderos.distance(Point(m)) < 1.2: medianeras.append(clave(a)); continue
                if L > 1 and muroHecho.distance(Point(m)) < 1.9 and all(muroHecho.distance(Point(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)) < 2.4 for f in (.15, .85)):
                    medianeras.append(clave(a)); continue
                u = ((b[0] - a[0]) / L, (b[1] - a[1]) / L); nx, nz = u[1], -u[0]  # hacia la calle
                puntos = [(a[0] + (b[0] - a[0]) * f + nx * 1.2, a[1] + (b[1] - a[1]) * f + nz * 1.2) for f in (.1, .5, .9)]
                visto, cerca = 0, 9999
                if len(ojos):
                    v = ojos - np.array(m); D = np.hypot(v[:, 0], v[:, 1]); cerca = float(D.min())
                    ok = np.where((D < 230) & ((v[:, 0] * nx + v[:, 1] * nz) > .8))[0]; ok = ok[np.argsort(D[ok])][:260]
                    if len(ok):
                        for f, pt in enumerate(puntos):
                            ls = shapely.linestrings([[pt, tuple(ojos[k])] for k in ok]); h = ~shapely.intersects(opaco, ls)
                            if h.any(): visto += 1; cerca = min(cerca, float(D[ok][h].min()))
                calle = min(((l.distance(Point(m[0] + nx * 5, m[1] + nz * 5)), c) for l, c in calles), default=(99, ''))
                filas.append(dict(calle=calle[1] if calle[0] < 9 else '', m=n, zona=z, a=clave(a), b=clave(b), L=round(L, 1), rumbo=round(math.degrees(math.atan2(nx, -nz))) % 360, visto=visto, dist=round(cerca), uso=uso))
# Cortes de la extracción que ahora son medianera con el cinturón.
nb = unary_union([Polygon(q.exterior).boundary for _, qs in nuevos for q in qs])
for (t, *rs), orig in zip(d['blocks'], d['orig']):
    if t != 1: continue
    for r, s in zip(rs, orig):
        if len(r) != len(s): continue
        for i, a in enumerate(r):
            b = r[(i + 1) % len(r)]; L = math.dist(a, b)
            if clave(s[i]) not in declaradas and L > 6 and all(nb.distance(Point(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)) < 2.2 for f in (.12, .5, .88)): viejas.add(clave(s[i]))
json.dump(dict(blocks=bloques, medianeras=medianeras, cortes=sorted(viejas), recintos=recintos), open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(filas, open(out.replace('.json', '-aristas.json'), 'w'), ensure_ascii=False)
from collections import Counter
print('descartadas por tapar fachadas:', [(round(p.centroid.x), round(p.centroid.y), round(p.area)) for p in tapan])
print(len(nuevos), 'manzanas', n, 'cuerpos', len(filas), 'fachadas', round(sum(f['L'] for f in filas)), 'm · medianeras', len(medianeras), '+', len(viejas))
for z in ('noreste', 'este', 'sureste', 'oeste'):
    F = [f for f in filas if f['zona'] == z]; print(z, len({f['m'] for f in F}), 'manzanas', round(sum(f['L'] for f in F)), 'm · se ven', round(sum(f['L'] for f in F if f['visto'])), 'm · a menos de 60 m', round(sum(f['L'] for f in F if f['visto'] and f['dist'] < 60)), 'm')
