"""Validate generated HTML, canonical metadata, schema and local references."""
from pathlib import Path
from lxml import html
from urllib.parse import urlsplit
import json,sys,collections
root=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
audit='--indexable-audit' in sys.argv
pages=json.loads(Path('src/data/pages.json').read_text()); issues=[];titles=[];descs=[];counts=collections.Counter();existing={p['route'] for p in pages}
for p in pages:
 path=p['route'];f=root/path.lstrip('/')/'index.html'
 if not f.is_file():issues.append([path,'missing output']);continue
 d=html.parse(str(f))
 for k,x in [('title',d.xpath('//title/text()')),('description',d.xpath('//meta[@name="description"]/@content')),('canonical',d.xpath('//link[@rel="canonical"]/@href')),('h1',d.xpath('//h1')),('og:url',d.xpath('//meta[@property="og:url"]/@content')),('og:image',d.xpath('//meta[@property="og:image"]/@content'))]:
  if len(x)!=1 or isinstance(x[0],str) and not x[0].strip():issues.append([path,k,'missing/duplicate'])
  else:counts[k]+=1
 title=d.xpath('//title/text()');desc=d.xpath('//meta[@name="description"]/@content');titles+=title;descs+=desc
 if d.xpath('//link[@rel="canonical"]/@href')!=[p['canonical']]:issues.append([path,'canonical wrong'])
 if d.xpath('//meta[@property="og:url"]/@content')!=[p['canonical']]:issues.append([path,'og url wrong'])
 expected='index,follow,max-image-preview:large' if audit else 'noindex,nofollow'
 if d.xpath('//meta[@name="robots"]/@content')!=[expected]:issues.append([path,'robots wrong'])
 for node in d.xpath('//script[@type="application/ld+json"]/text()'):
  try:
   x=json.loads(node)
   for g in x['@graph']:
    counts['schema '+g['@type']]+=1
  except Exception as e:issues.append([path,'invalid schema',str(e)])
 for attr,tag in [('src','img'),('href','a')]:
  for e in d.xpath(f'//{tag}[@{attr}]'):
   v=e.get(attr);u=urlsplit(v)
   if u.scheme or not u.path:continue
   if u.path.startswith('/'):
    check=root/u.path.lstrip('/')
    if not (check.exists() or (check/'index.html').exists()):issues.append([path,'broken local reference',v])
   if attr=='src':
    if e.get('alt') is None:issues.append([path,'missing alt',v])
 for img in d.xpath('//meta[@property="og:image"]/@content'):
  if not (root/urlsplit(img).path.lstrip('/')).is_file():issues.append([path,'missing OG image',img])
for name,arr in [('title',titles),('description',descs)]:
 for val,n in collections.Counter(arr).items():
  if n>1:issues.append([name,'duplicate',val])
if audit:
 import xml.etree.ElementTree as E
 files=list(root.glob('sitemap-*.xml')); emitted=set()
 for f in files:
  if f.name=='sitemap-index.xml':continue
  for loc in E.parse(f).getroot().iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc'):emitted.add(urlsplit(loc.text).path)
 if existing!=emitted:issues.append(['sitemap','missing',list(existing-emitted),'extra',list(emitted-existing)])
else:
 if list(root.glob('sitemap-*.xml')):issues.append(['staging','unexpected sitemap'])
 if 'noindex' not in (root/'_headers').read_text():issues.append(['staging','missing response x-robots-tag'])
result={'pages':len(pages),'mode':'indexable audit only' if audit else 'review noindex','counts':dict(counts),'issues':issues}
print(json.dumps(result,indent=2))
sys.exit(bool(issues))
