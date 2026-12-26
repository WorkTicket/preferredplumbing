import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import pages from './src/data/pages.json' with { type: 'json' };
const release=process.env.PREFERRED_RELEASE==='1';
const indexable=release || process.env.ASTRO_SEO_AUDIT==='1';
const legacySitemap = {
 name:'preferred-preserve-sitemap',
 hooks:{'astro:build:done':async ({dir})=>{
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'<url><loc>'+p.canonical.replaceAll('&','&amp;')+'</loc></url>').join('\n')+'\n</urlset>\n';
  await fs.writeFile(fileURLToPath(new URL('sitemap.xml',dir)),xml);
  if(release) await fs.copyFile(fileURLToPath(new URL('./config/production-headers.txt',import.meta.url)),fileURLToPath(new URL('_headers',dir)));
 }}
};
export default defineConfig({
 site:'https://www.callpreferredplumbing.com',output:'static',trailingSlash:'always',build:{format:'directory'},
 vite:{plugins:[tailwindcss()],build:{assetsInlineLimit:0}},
 integrations:indexable?[sitemap({filter:(page)=>!page.endsWith('/404/')}),legacySitemap]:[]
});
