"""Verify migration route coverage and exact redirect rules against the preserved GSC inventory."""
from pathlib import Path
import csv,json,sys
from lxml import html
root=Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
pages=json.loads(Path('src/data/pages.json').read_text())
routes={p['route'] for p in pages}; failures=[]
rules={}
for line in (root/'_redirects').read_text().splitlines():
 if not line.strip() or line.startswith('#'):continue
 old,new,code=line.split()
 if old in rules or code!='301' or old in routes or new not in routes or old==new:
  failures.append([old,new,'invalid route or duplicate'])
 rules[old]=new
for old,new in rules.items():
 if new in rules:failures.append([old,new,'chain or loop'])
 f=root/new.lstrip('/')/'index.html'
 if not f.exists():failures.append([new,'missing target'])
 elif html.parse(str(f)).xpath('//link[@rel="canonical"]/@href') != ['https://www.callpreferredplumbing.com'+new]:
  failures.append([new,'wrong target canonical'])
with open('checks/legacy-url-inventory.csv') as f: inventory=list(csv.DictReader(f))
stats={}
for row in inventory:
 path=row['path'];status=row['resolution'];dest=row['destination']
 stats[status]=stats.get(status,0)+1
 if status=='200 canonical' and path not in routes:failures.append([path,'canonical missing'])
 elif status=='301' and rules.get(path)!=dest:failures.append([path,'redirect missing or changed'])
 elif status=='200 asset' and not (root/path.lstrip('/')).is_file():failures.append([path,'asset missing'])
 elif 'retain 404' in status and (path in routes or path in rules):failures.append([path,'invalid retired URL became a live page'])
 elif status=='unresolved':failures.append([path,'unresolved'])
print(json.dumps({'canonical_pages':len(routes),'exact_redirect_rules':len(rules),'inventoried_paths':len(inventory),'resolutions':stats,'failures':failures},indent=2))
sys.exit(bool(failures))
