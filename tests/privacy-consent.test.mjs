import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import vm from 'node:vm';
import {createAnalytics} from '../public/pps-analytics-runtime-v3.mjs';
const source=readFileSync(new URL('../public/pps-analytics.js',import.meta.url),'utf8');
assert.equal(source.split('import(url)').length,2);
const code=source.replace('import(url)','optionalImport(url)');
const key='pps_analytics_consent_v1';
const settle=()=>new Promise(r=>setImmediate(r));
function fixture({stored=null,gpc=false,dnt='0',host='www.callpreferredplumbing.com',release='production',internal=false,blocked=false,hold=false}={}){
 const map=new Map(stored?[[key,stored]]:[]),session=new Map([['pps_attr','{"utm_source":"stale"}']]);
 if(internal)map.set('pps_internal','1');
 const storage=m=>({getItem(k){if(blocked)throw Error('blocked');return m.get(k)||null},setItem(k,v){if(blocked)throw Error('blocked');m.set(k,v)},removeItem(k){m.delete(k)}});
 const node=()=>({hidden:true,dataset:{},disabled:false,events:{},focus(){this.focused=true},addEventListener(k,v){this.events[k]=v},click(){this.events.click?.({})}});
 const banner=node(),opener=node(),accept=node(),reject=node(),signal=node(),scripts=[],imports=[],cookies=[],windowEvents={},listeners=new Map();banner.hidden=false;
 banner.querySelector=s=>({'[data-pps-accept]':accept,'[data-pps-reject]':reject,'[data-pps-privacy-signal]':signal})[s];
 const doc={documentElement:{dataset:{release}},referrer:'https://example.com/source',head:{appendChild:e=>scripts.push(e)},createElement:()=>({}),querySelector:s=>({'[data-pps-consent]':banner,'[data-pps-consent-settings]':opener})[s],addEventListener(k,v){listeners.set(k,v)},removeEventListener(k,v){if(listeners.get(k)===v)listeners.delete(k)},get cookie(){return '_ga=sample; _ga_ABC=sample; other=1'},set cookie(v){cookies.push(v)}};
 let resolve;const optional=hold?new Promise(r=>resolve=r):Promise.resolve({createAnalytics});
 const context={document:doc,localStorage:storage(map),sessionStorage:storage(session),location:{protocol:'https:',hostname:host,origin:'https://'+host,pathname:'/contact/',search:'?utm_source=example'},navigator:{globalPrivacyControl:gpc,doNotTrack:dnt},URL,URLSearchParams,console,addEventListener(k,v){windowEvents[k]=v},optionalImport(url){imports.push(url);return optional}};
 context.window=context;vm.runInNewContext(code,context);
 return {context,map,session,banner,opener,accept,reject,signal,scripts,imports,cookies,windowEvents,listeners,releaseImport:()=>resolve?.({createAnalytics}),events:()=>Array.from(context.dataLayer||[],e=>Array.from(e))};
}
test('default off and reject: no optional import, no queue, no analytics/attribution',async()=>{
 const f=fixture();assert.equal(f.banner.hidden,false);assert.equal(f.opener.hidden,false);assert.equal(f.imports.length,0);assert.equal(f.listeners.size,0);assert.equal(f.events().length,0);assert.deepEqual(Object.keys(f.context.ppsAttribution()),[]);assert.equal(f.context.ppsTrack('phone_click',{}),false);
 f.reject.click();await settle();assert.equal(f.map.get(key),'rejected');assert.equal(f.banner.hidden,true);assert.equal(f.scripts.length,0);assert.ok(!f.session.has('pps_attr'));
});
test('accepted events during optional module load are delivered exactly once; revoke removes listeners and disables',async()=>{
 const f=fixture({hold:true});f.accept.click();assert.equal(f.map.get(key),'accepted');assert.equal(f.imports.length,1);assert.equal(f.listeners.size,3);assert.equal(f.scripts.length,0);assert.equal(f.context.ppsAttribution().utm_source,'example');assert.equal(f.context.ppsTrack('generate_lead',{form_id:'quote'}),true);
 f.releaseImport();await settle();assert.equal(f.scripts.length,1);assert.equal(f.scripts[0].src,'https://www.googletagmanager.com/gtag/js?id=G-13HBCP9RZB');const defaultConsent=f.events().find(e=>e[0]==='consent'&&e[1]==='default')[2];assert.equal(defaultConsent.analytics_storage,'granted');assert.equal(defaultConsent.ad_storage,'denied');assert.equal(f.events().filter(e=>e[0]==='event'&&e[1]==='generate_lead').length,1);
 f.opener.click();assert.equal(f.banner.hidden,false);assert.equal(f.reject.focused,true);f.reject.click();assert.equal(f.opener.focused,true);assert.equal(f.context['ga-disable-G-13HBCP9RZB'],true);assert.equal(f.context.ppsTrack('phone_click',{}),false);assert.deepEqual(Object.keys(f.context.ppsAttribution()),[]);assert.equal(f.listeners.size,0);assert.ok(f.cookies.some(x=>x.startsWith('_ga=;')));
});
test('revocation while optional module loads drops queued events and never initiates Google',async()=>{
 const f=fixture({hold:true});f.accept.click();f.context.ppsTrack('phone_click',{});f.opener.click();f.reject.click();f.releaseImport();await settle();assert.equal(f.scripts.length,0);assert.equal(f.events().length,0);assert.equal(f.context.ppsTrack('generate_lead',{}),false);
});
test('stored choice, GPC/DNT, preview host and internal-device policy',async()=>{
 const f=fixture({stored:'accepted'});await settle();assert.equal(f.scripts.length,1);assert.equal(f.banner.hidden,true);
 for(const opts of [{gpc:true},{dnt:'1'}]){const f=fixture({stored:'accepted',...opts});await settle();assert.equal(f.imports.length,0);assert.equal(f.banner.hidden,true);f.opener.click();assert.equal(f.accept.disabled,true);assert.equal(f.signal.hidden,false);f.accept.click();assert.equal(f.imports.length,0);}
 for(const opts of [{release:'preview'},{host:'example.com'},{internal:true}]){const f=fixture({stored:'accepted',...opts});await settle();assert.equal(f.imports.length,0);}
});
test('cross-tab rejection and blocked storage are safe',async()=>{
 const f=fixture({stored:'accepted'});await settle();f.map.set(key,'rejected');f.windowEvents.storage({key});assert.equal(f.context.ppsTrack('phone_click',{}),false);assert.equal(f.listeners.size,0);
 const blocked=fixture({blocked:true});assert.equal(blocked.imports.length,0);blocked.accept.click();await settle();assert.equal(blocked.scripts.length,1);blocked.opener.click();blocked.reject.click();assert.equal(blocked.context.ppsTrack('phone_click',{}),false);
});
