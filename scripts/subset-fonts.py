"""Generate Latin first-paint subsets, retaining fallback faces and OFL metadata."""
from fontTools.ttLib import TTFont
from fontTools import subset
from pathlib import Path
import json,hashlib
text=''.join(p.read_text() for p in Path('src/data').glob('*.json'))+''.join(p.read_text() for p in Path('public').glob('*.js'))
chars=set(ord(c) for c in text if ord(c)>=32);chars.update(range(32,127))
chars.update([0xa0,0xa3,0xa9,0xae,0xb0,0xb7,0x2013,0x2014,0x2018,0x2019,0x201c,0x201d,0x2022,0x2026,0x2122,0x2212])
def rng(xs):return ','.join('U+%X'%x for x in sorted(xs))
configs=[]
for family in ('archivo','manrope'):
 p=Path(f'node_modules/@fontsource-variable/{family}/files/{family}-latin-wght-normal.woff2')
 f=TTFont(p);cmap=set(f.getBestCmap());use=cmap&chars;other=cmap-use
 opts=subset.Options();opts.flavor='woff2';opts.layout_features=['*'];opts.name_IDs=['*'];opts.name_legacy=True;opts.name_languages=['*'];opts.recalc_bounds=True
 s=subset.Subsetter(options=opts);s.populate(unicodes=use);s.subset(f);f.flavor='woff2'
 temp=Path('public/assets/fonts')/(family+'-latin-ui.woff2');f.save(temp)
 name=family+'-latin-ui-'+hashlib.sha256(temp.read_bytes()).hexdigest()[:12]+'.woff2';new=temp.with_name(name);temp.rename(new)
 configs.append({'prefix':family+'-latin-wght-normal','path':'/assets/fonts/'+name,'subsetRange':rng(use),'fallbackRange':rng(other)})
 print(family,p.stat().st_size,new.stat().st_size)
Path('config/font-variants.json').write_text(json.dumps(configs,indent=2)+'\n')
