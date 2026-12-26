/** Deterministic build output optimization. No content or interactive controls
 * are hidden or removed; only impossible class selectors and unused Tailwind
 * custom properties are omitted from route-level stylesheets.
 */
import {readFile,writeFile,readdir,access} from 'node:fs/promises';
import {join,relative,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import * as cssTree from 'css-tree';
import {runtimeSelectorClasses} from './runtime-selector-classes.mjs';
const root=process.argv[2]||'dist-release';
const fonts=JSON.parse(await readFile(new URL('../config/font-variants.json',import.meta.url),'utf8'));
const scan=async p=>(await Promise.all((await readdir(p,{withFileTypes:true})).map(e=>e.isDirectory()?scan(join(p,e.name)):join(p,e.name)))).flat();
const files=await scan(root);
const index=await readFile(join(root,'index.html'),'utf8');
const cssLink=index.match(/<link\b[^>]*rel="stylesheet"[^>]*href="(\/_astro\/Site\.[^"]+\.css)"[^>]*>/);
if(!cssLink)throw Error('Missing compiled Astro stylesheet');
const sourceUrl=cssLink[1],original=await readFile(join(root,sourceUrl.slice(1)),'utf8');
const mapping=new Map();
const splitFonts=original.replace(/@font-face\s*\{[^}]+\}/g,face=>{
 const variant=fonts.find(f=>face.includes('/_astro/'+f.prefix+'.'));
 if(!variant)return face;
 const source=face.match(/url\((\/_astro\/[^)]+\.woff2)\)/)?.[1];
 if(!source||!face.includes('unicode-range:'))throw Error('Unexpected original font face');
 mapping.set(source,variant.path);
 return face.replace(/unicode-range:[^;}]+/,'unicode-range:'+variant.fallbackRange)+
  face.replace(source,variant.path).replace(/unicode-range:[^;}]+/,'unicode-range:'+variant.subsetRange);
});
if(mapping.size!==fonts.length)throw Error('Font split incomplete');
for(const asset of mapping.values())await access(join(root,asset.slice(1)));
const ast=cssTree.parse(splitFonts);
const scripts=await Promise.all(files.filter(p=>p.endsWith('.js')||p.endsWith('.mjs')).filter(p=>!p.includes('/assets/')).map(async path=>({path,source:await readFile(path,'utf8')})));
const allJs=scripts.map(x=>x.source).join('\n');
const dynamic=runtimeSelectorClasses(scripts);
const possibleRuntimeIds=new Set(allJs.match(/[\w-]+/g)||[]);
const present=new Set();
const stats={pages:0,cssVariants:0,originalBytes:Buffer.byteLength(original),maxRouteBytes:0,leadPreloads:0};
const targetRoutes=new Set(['/services/water-heaters/','/services/new-construction/rathdrum-id/','/locations/rathdrum-id/','/about/']);
const attr=(tag,key)=>tag.match(new RegExp('\\b'+key+'="([^"]+)"'))?.[1];
function leadPreload(html,route){
 if(!targetRoutes.has(route))return html;
 const img=html.match(/<img\b[^>]*class="[^"]*\blead-img\b[^"]*"[^>]*>/);
 if(!img||!img[0].includes('loading="eager"'))throw Error('Lead image changed: '+route);
 const prior=html.slice(Math.max(0,img.index-1800),img.index);
 const picture=prior.match(/<picture[^>]*>((?:\s*<source[^>]*>(?:<\/source>)?)+)\s*$/);
 const sources=picture?[...picture[1].matchAll(/<source[^>]*>/g)].map(m=>m[0]):[];
 function link(tag,mediaOverride){
  const ss=attr(tag,'srcset'),sz=attr(tag,'sizes'),type=attr(tag,'type'),media=mediaOverride??attr(tag,'media');
  const base='<link rel="preload" as="image" '+(type?'type="'+type+'" ':'')+(media?'media="'+media+'" ':'');
  if(ss&&sz)return base+'imagesrcset="'+ss+'" imagesizes="'+sz+'" fetchpriority="high">';
  const src=attr(tag,'src');if(!src)throw Error('Lead img has no source: '+route);return base+'href="'+src+'" fetchpriority="high">';
 }
 let tags='';
 if(sources.length>1||(sources.length===1&&attr(sources[0],'media'))){
  if(attr(sources[0],'media')!=='(max-width:700px)'||sources.length>2)throw Error('Review lead breakpoint: '+route);
  tags=link(sources[0])+link(sources[1]||img[0],'(min-width:701px)');
 } else tags=link(sources[0]||img[0]);
 stats.leadPreloads++;
 return html.replace('<link rel="preload" href=',tags+'<link rel="preload" href=',1);
}
for(const file of files.filter(f=>f.endsWith('.html'))){
 let html=await readFile(file,'utf8');if(!html.includes(sourceUrl))continue;
 const classes=new Set(dynamic);
 for(const m of html.matchAll(/\bclass=(?:"([^"]*)"|'([^']*)')/g))for(const c of (m[1]||m[2]||'').split(/\s+/))classes.add(c);
 const ids=new Set(possibleRuntimeIds);
 for(const m of html.matchAll(/\bid=(?:"([^"]*)"|'([^']*)')/g))ids.add(m[1]||m[2]||'');
 // Positive :is/:where/:has alternatives are impossible only when all of their
 // branches require a class/id absent from both source DOM and runtime states.
 // Negations, escaped tokens and unsupported expressions remain untouched.
 function possible(selector){
  return !selector.children.toArray().some(x=>{
   if(x.type==='ClassSelector')return !x.name.includes('\\')&&!classes.has(x.name);
   if(x.type==='IdSelector')return !x.name.includes('\\')&&!ids.has(x.name);
   if(x.type==='PseudoClassSelector'&&['is','where','has','matches','any'].includes(x.name)){
    const list=x.children?.toArray().find(y=>y.type==='SelectorList');
    return !!list&&!list.children.toArray().some(possible);
   }
   return false;
  });
 }
 const tree=cssTree.clone(ast);
 cssTree.walk(tree,{visit:'Rule',enter(node,item,list){
  if(node.prelude.type!=='SelectorList'||!list)return;
  node.prelude.children.forEach((selector,si,sl)=>{
   // Selector feasibility is conservative; dynamic UI classes are parsed above.
   if(!possible(selector))sl.remove(si);
  });
  if(node.prelude.children.isEmpty)list.remove(item);
 }});
 const refs=new Set([...cssTree.generate(tree).matchAll(/(?:var\(\s*|style\(\s*)(--tw-[\w-]+)/g)].map(x=>x[1]));
 const unused=name=>name.startsWith('--tw-')&&!refs.has(name)&&!html.includes(name)&&!allJs.includes(name);
 cssTree.walk(tree,{visit:'Declaration',enter(node,item,list){if(list&&unused(node.property))list.remove(item);}});
 cssTree.walk(tree,{visit:'Atrule',enter(node,item,list){if(list&&node.name==='property'&&node.prelude&&unused(cssTree.generate(node.prelude)))list.remove(item);}});
 const output=cssTree.generate(tree),name='route-'+createHash('sha256').update(output).digest('hex').slice(0,16)+'.css';
 if(!present.has(name)){await writeFile(join(root,'_astro',name),output);present.add(name)}
 html=html.replaceAll(sourceUrl,'/_astro/'+name);
 for(const [old,newPath] of mapping)html=html.replaceAll(old,newPath);
 const style=html.match(/<link[^>]+rel="stylesheet"[^>]*href="\/_astro\/route-[^"]+"[^>]*>/);
 if(style)html=html.replace(style[0],'').replace(/(<meta name="viewport"[^>]*>)/,'$1'+style[0]);
 let route='/'+relative(root,dirname(file)).replaceAll('\\','/')+'/';if(route==='//')route='/';
 html=leadPreload(html,route);
 await writeFile(file,html);
 stats.pages++;stats.maxRouteBytes=Math.max(stats.maxRouteBytes,Buffer.byteLength(output));
}
stats.cssVariants=present.size;
if(stats.pages!==104)throw Error('Unexpected HTML output count: '+stats.pages);
console.log(JSON.stringify(stats,null,2));
