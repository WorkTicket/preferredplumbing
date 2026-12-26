"""Check route, DOM, asset and form invariants on the exact built artifact."""
from pathlib import Path
from collections import Counter
from urllib.parse import urlsplit, unquote, urljoin
from lxml import html
import json, sys
root=Path(sys.argv[1]); production=sys.argv[2]=='production'; errors=[]; forms=0; total=0
pages=json.loads(Path('src/data/pages.json').read_text()); routes={p['route']:p for p in pages}
from functools import lru_cache
@lru_cache(maxsize=None)
def fragments(file):
    d=html.parse(str(file))
    return set(d.xpath('//@id')) | set(d.xpath('//a/@name'))
for file in sorted(root.rglob('*.html')):
    total+=1
    path='/' + str(file.relative_to(root)).removesuffix('index.html')
    doc=html.parse(str(file)); tree=doc.getroot(); is404=path=='/404.html'
    def fail(msg):errors.append([path,msg])
    if len(doc.xpath('//h1'))!=1:fail('Expected exactly one H1')
    ids=Counter(doc.xpath('//@id'))
    for ident,n in ids.items():
        if n>1:fail('Duplicate ID: '+ident)
    robots=doc.xpath('//meta[@name="robots"]/@content')
    if len(robots)!=1 or ('noindex' in robots[0])!=(not production or is404):fail('Wrong robots meta')
    if tree.get('data-release')!=('production' if production else 'preview'):fail('Wrong release mode')
    if not is404 and path not in routes:fail('Unrecognized route')
    for f in doc.xpath('//form'):
        forms+=1
        if f.get('action')!=('/api/contact' if production else '#'):fail('Unexpected form action '+str(f.get('action')))
        if f.get('method','').lower()!='post':fail('Expected POST')
        if f.xpath('.//button[@type="submit" and not(@disabled)]'):fail('Submit enabled before listener')
    for node in doc.xpath('//*[@src or @poster or @srcset]'):
        values=[node.get(a) for a in ['src','poster'] if node.get(a)]
        if node.get('srcset'):values.extend(x.strip().split()[0] for x in node.get('srcset').split(',') if x.strip())
        for value in values:
            u=urlsplit(value)
            if u.scheme or u.netloc or not u.path:continue
            asset=root/unquote(urlsplit(urljoin(path,value)).path).lstrip('/')
            if not asset.is_file():fail('Missing asset '+value)
    for link in doc.xpath('//link[@rel="preload" and @as="image"]'):
        values=[link.get('href')] if link.get('href') else []
        values.extend(x.strip().split()[0] for x in (link.get('imagesrcset') or '').split(',') if x.strip())
        for value in values:
            u=urlsplit(value)
            if not u.scheme and not u.netloc and not (root/unquote(u.path).lstrip('/')).is_file():fail('Missing preload asset '+value)
    for node in doc.xpath('//a[@href]'):
        value=node.get('href'); u=urlsplit(value)
        if not value or (u.scheme and u.scheme not in ('http','https')):continue
        if u.netloc and u.hostname not in ('www.callpreferredplumbing.com','callpreferredplumbing.com'):continue
        local=urlsplit(urljoin(path,value));target=root/unquote(local.path).lstrip('/')
        if not target.is_file():target=target/'index.html'
        if not target.is_file():fail('Broken local link '+value);continue
        if local.fragment and target.suffix=='.html' and unquote(local.fragment) not in fragments(target):fail('Broken local fragment '+value)
result={'pages':total,'forms':forms,'mode':sys.argv[2],'issues':errors};print(json.dumps(result,indent=2));sys.exit(bool(errors))
