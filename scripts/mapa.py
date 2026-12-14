import sys, json, math
from xml.etree import ElementTree
from pathlib import Path

# Extract only street geometry and public landmarks, in projected Web Mercator pixels at zoom 19.
root = ElementTree.parse(sys.argv[1]).getroot()
def point(node):
    lat, lng = float(node.get('lat')), float(node.get('lon'))
    return round((lng+180)/360*2**27), round((1-math.asinh(math.tan(math.radians(lat)))/math.pi)*2**26)
nodes = {node.get("id"):point(node) for node in root.findall("node")}
lines=[]
for way in root.findall("way"):
    tag={t.get("k"):t.get("v") for t in way.findall("tag")}
    pts=[nodes[n.get("ref")] for n in way.findall("nd")]
    if len(pts)<2: continue
    road = tag.get("highway")
    name=tag.get("name","")
    if road:
        kind = 6 if road in ("primary","secondary","tertiary","primary_link") else 4 if road in ("footway","steps","path","service","track") else 5
        name=name.replace("Avenida ","Av. ").replace("Calle ","")
    elif tag.get("leisure") in ("park","pitch","garden","playground") or tag.get("landuse") in ("grass","forest"): kind=1
    elif "building" in tag: kind=2
    elif tag.get("railway")=="rail": kind=3
    elif "landuse" in tag: kind=0
    else: continue
    lines.append([kind,name if kind in (1,5,6) else "",pts])
Path("src/streets.json").write_text(json.dumps(sorted(lines),ensure_ascii=False,separators=(",",":")),encoding="utf8")

