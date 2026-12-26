import {indexable} from '../lib/site-config';
export function GET(){
 const audit=indexable;
 return new Response(audit?'User-agent: *\nAllow: /\nSitemap: https://www.callpreferredplumbing.com/sitemap.xml\n':'User-agent: *\nAllow: /\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
