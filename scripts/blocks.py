"""Rebuild with Python 3 and Shapely 2. Source data © OpenStreetMap contributors, ODbL."""
from pathlib import Path
from shapely.geometry import LineString, Polygon, Point, box
from shapely.ops import unary_union, substring
from shapely.geometry.polygon import orient
import json, math

data=Path('src')
geo=json.loads((data/'route-data.json').read_text('utf-8'))
def project(lat,lng):
    return ((lng+67.10514)*105770,(-17.95875-lat)*111195)
def decode(p):
    return project(math.degrees(math.atan(math.sinh(math.pi*(1-p[1]/67108864)))),p[0]/134217728*360-180)
def pack(path):
    return [[round(a,2),round(b,2)] for a,b in path]
route=LineString([project(*p) for s in geo for p in [[s['lat'],s['lng']],*s.get('via',[])]])
area=route.buffer(460)
sections=json.loads((data/'world'/'sections.json').read_text('utf-8'))
# World Z points south. Positive Shapely offsets therefore sit to the
# walker’s right. Profile widths to the kerb exclude the 1.50 m pavement.
def reserve(start,end,left,right):
    path=substring(route,start,end)
    return [path.buffer(d,single_sided=True,join_style=2,mitre_limit=1.15) for d in (-left,right)]
cut=[]
for a,b in zip(sections,sections[1:]+[{'from':route.length}]):
    cut.extend(reserve(a['from'],b['from'],a['left'],a['right']))
cut.extend(reserve(2852,2937,43,1))
# Open railway station forecourt south of the Bolívar intersection.
x0,z0=route.coords[18]
cut.append(LineString([(x0,z0),(x0-13.1,z0+48)]).buffer(10.3,cap_style='flat'))
squares=[]
roads=[]
for kind,name,pts in json.loads((data/'streets.json').read_text('utf-8')):
    pts=[decode(p) for p in pts]
    if kind==1 and len(pts)>=4:
        poly=Polygon(pts).buffer(0)
        if poly.area>350 and poly.intersects(area):
            cut.append(poly.buffer(.7))
            if poly.distance(Point(project(-17.96957,-67.11473)))>10 and poly.geom_type=='Polygon':
                squares.append(pack(poly.simplify(.8).exterior.coords[:-1]))
    if kind<4:continue
    line=LineString(pts).simplify(.35)
    if line.length<.1 or not line.intersects(area):continue
    if kind==4 and line.length<24: continue
    if kind>=5:roads.append([name,kind,pack(line.coords)])
    radius={'Bolívar':2.95,'Av. 6 de Agosto':4.5,'Av. Héroes del Chaco':5,
            'Petot':3.25,'Adolfo Mier':3.45,'Junín':3.85,'Presidente Montes':4.3,
            'La Plata':4.1}.get(name,[0,0,0,0,2.25,3.8,6.4][kind])
    cut.append(line.buffer(radius,quad_segs=2,join_style=2,mitre_limit=1.25))
x,z=route.coords[-1]
cut.extend([box(x-66,z-33,x+52,z+32),Point(project(-17.96724,-67.11815)).buffer(20)])
# The cloister returns along the north edge of the sanctuary frontage.
ox,oz=project(-17.967477,-67.118897)
def cloister(x,z):
    return ox+x*math.cos(1.813)+z*math.sin(1.813),oz-x*math.sin(1.813)+z*math.cos(1.813)
cut.append(Polygon([cloister(x,z) for x,z in [(21,-28),(56,-28),(56,37),(21,37)]]))
# No generic blocks on the steep flank above the pilgrimage plaza.
slope=Polygon([(-1486,615),(-1486,891),(-1512,946),(-1595,987),(-1870,1040),(-2050,580)])
cut.append(slope)
blocks=[]
for p in area.difference(unary_union(cut)).geoms:
    if p.area<55: continue
    for region in [p,p.buffer(-1.5,join_style=2,mitre_limit=1.25)]:
        for part in getattr(region,'geoms',[region]):
            if part.area<40:continue
            part=orient(part.simplify(.55),sign=1)
            blocks.append([int(region is not p),pack(part.exterior.coords[:-1]),*[pack(h.coords[:-1]) for h in part.interiors]])
print(len(blocks),'polygons',len(roads),'street segments',len(squares),'parks')
(data/'world'/'city.json').write_text(json.dumps(dict(blocks=blocks,roads=roads,parks=squares),ensure_ascii=False,separators=(',',':')),'utf-8')

