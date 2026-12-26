"""Static public-domain TIGERweb map; NAD83/UTM11N, uniformly scaled at 150m/unit."""
from pathlib import Path
from html import escape
import json
R=Path(__file__).resolve().parent
def read(n):return json.loads((R/'map-data'/n).read_text())
X,Y=470000,5360000;S=1/150
def xy(p):return (round((p[0]-X)*S,1),round((Y-p[1])*S,1))
def path(points,closed=False):
 if len(points)<2:return ''
 return 'M'+'L'.join(f'{x:g} {y:g}' for x,y in map(xy,points))+('Z' if closed else '')
def rings(g):return ''.join(path(p,True) for p in g.get('rings',[]))
def lines(g):return ''.join(path(p) for p in g.get('paths',[]))
def zone(r):return abs(sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(r,r[1:]+r[:1])))/2
o=['<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" role="img" aria-labelledby="title desc"><title id="title">North Idaho and nearby Eastern Washington</title><desc id="desc">Geographically scaled map of Spirit Lake, Athol, Rathdrum, Hayden, Coeur d’Alene, Post Falls, Sandpoint and Newport with lakes and roads. Ten-mile scale bar.</desc><defs><clipPath id="frame"><rect width="600" height="600" rx="8"/></clipPath><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="#29445a" stroke-width=".6"/></pattern><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#142e44"/><stop offset="1" stop-color="#081b2e"/></linearGradient></defs><g clip-path="url(#frame)"><rect width="600" height="600" fill="url(#bg)"/><rect width="600" height="600" fill="url(#grid)" opacity=".5"/><g fill="#233f54" stroke="#6f91a8" stroke-width="1" fill-rule="evenodd">']
for f in read('pp-cities.json')['features']:o.append(f'<path d="{rings(f["geometry"])}"/>')
o.append('</g><g stroke="#26536a" fill="none" stroke-width=".7" stroke-linecap="round">')
for f in read('pp-river.json')['features']:
 n=f['attributes'].get('NAME','')
 if n and (' Riv' in n or n in ['Blanchard Crk','Spirit Crk','Sand Crk']):o.append(f'<path d="{lines(f["geometry"])}"/>')
o.append('</g><g fill="#306c8c" stroke="#3f829f" stroke-width=".65" fill-rule="evenodd">')
for f in read('pp-water.json')['features']:
 g=f['geometry'];a=sum(zone(r) for r in g['rings']);n=f['attributes'].get('NAME','')
 if a>200000 or n in ['Lk Pend Oreille','Coeur D Alene Lk','Pend Oreille Riv','Spokane Riv','Spirit Lk']:o.append(f'<path d="{rings(g)}"/>')
o.append('</g>')
road=[];seen=set()
for n in ['pp-secondary.json','pp-primary.json']:
 for f in read(n)['features']:
  d=lines(f['geometry'])
  if d and d not in seen:road.append(d);seen.add(d)
for color,width in [('#0c2234',4),('#7c98aa',1.6)]:
 o.append(f'<g fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round">')
 for d in road:o.append(f'<path d="{d}"/>')
 o.append('</g>')
# Coordinates are exact Census internal points; label text is offset for legibility.
offset={'Spirit Lake':(-14,-9,'end'),'Newport':(-12,-10,'end'),'Sandpoint':(13,-8,'start'),'Athol':(13,5,'start'),'Rathdrum':(-12,-10,'end'),'Hayden':(13,-8,'start'),'Post Falls':(-12,-6,'end'),"Coeur d'Alene":(13,13,'start')}
for f in read('pp-centers-utm.geojson')['features']:
 n=f['properties']['town'];x,y=xy(f['geometry']['coordinates']);dx,dy,anchor=offset[n];rr=6.6 if n=='Spirit Lake' else 4.8
 o.append(f'<g transform="translate({x} {y})"><circle r="{rr+3}" fill="#79d9fa" fill-opacity=".20" stroke="#79d9fa" stroke-width="1"/><circle r="{rr}" fill="#8ee8ff" stroke="#f3faff" stroke-width="1.5"/><text x="{dx}" y="{dy}" text-anchor="{anchor}" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#f3f9ff" stroke="#10263b" stroke-width="4" paint-order="stroke" stroke-linejoin="round">{escape(n)}</text></g>')
# Lake names and state boundary are labels rather than depiction of service zones.
o.append('<text x="452" y="163" font-size="13" font-family="Arial,sans-serif" fill="#b4dcea" font-weight="bold" transform="rotate(28 452 163)" stroke="#16374d" stroke-width="2" paint-order="stroke">LAKE PEND OREILLE</text><text x="356" y="558" font-size="12" font-family="Arial,sans-serif" fill="#b4dcea" font-weight="bold" stroke="#16374d" stroke-width="2" paint-order="stroke">LAKE COEUR D’ALENE</text></g>')
o.append('<g font-family="Arial,sans-serif"><rect x="16" y="15" width="185" height="58" rx="5" fill="#091d2e" fill-opacity=".94" stroke="#587b93"/><text x="28" y="36" font-size="12" font-weight="bold" fill="#8ee8ff" letter-spacing="1.5">LOCAL SERVICE</text><text x="28" y="57" font-size="21" font-weight="bold" fill="#f0f8ff">North Idaho</text><g transform="translate(570 28)"><text y="0" font-size="13" text-anchor="middle" font-weight="bold" fill="#f2f6fa">N</text><path d="M0 10l-7 17 7-4 7 4z" fill="#dbeaf6"/><path d="M0 23v18" stroke="#dbeaf6" stroke-width="2"/></g>')
w=10*1609.344*S
o.append(f'<g transform="translate(24 560)"><rect x="-8" y="-18" width="{w+25:.1f}" height="43" rx="4" fill="#091d2e" fill-opacity=".94"/><path d="M0 1v8h{w:.2f}V1M{w/2:.2f} 1v8" stroke="#f2f6fa" stroke-width="1.7" fill="none"/><text x="0" y="21" fill="#f2f6fa" font-size="11">0</text><text x="{w:.2f}" y="21" text-anchor="end" fill="#f2f6fa" font-size="11">10 mi</text></g></g></svg>')
(R.parent/'public/assets/graphics/north-idaho-service-map.svg').write_text(''.join(o)+'\n')
