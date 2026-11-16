import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { MAGAZINE_COVER, MAGAZINE_COVER_WIDTH, MAGAZINE_COVER_HEIGHT } from "../shared/magazinePreview";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
const origin="https://abilityvillage.com";
const get=(url:string)=>execFileSync('curl',['--fail','--silent','--show-error','--location','--max-time','30',url],{encoding:'utf8',maxBuffer:2000000});
const escape=(v:string)=>v.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const results=[];
for(const path of ['/magazine','/gardening']){
 const html=get(`${origin}${path}`);
 const image=path==='/magazine'?MAGAZINE_COVER:hubWebsiteContent.gardening.image;
 const title=path==='/magazine'?'Ability Village Magazine | Ability Village':hubWebsiteContent.gardening.seoTitle;
 assert.ok(html.includes(`<title>${escape(title)}</title>`),`${path}: exact crawler title`);
 assert.ok(html.includes(`<link rel="canonical" href="${origin}${path}"`),`${path}: canonical`);
 assert.ok(html.includes(`<meta property="og:image" content="${origin}${image}"`),`${path}: initial Open Graph image`);
 assert.ok(html.includes(`<meta name="twitter:image" content="${origin}${image}"`),`${path}: initial Twitter image`);
 assert.equal((html.match(/property="og:image"/g)||[]).length,1);
 assert.equal((html.match(/name="twitter:image"/g)||[]).length,1);
 assert.ok(!html.includes('noindex'),`${path}: public indexable page`);
 if(path==='/magazine'){
  assert.ok(html.includes(`<meta property="og:image:width" content="${MAGAZINE_COVER_WIDTH}"`));
  assert.ok(html.includes(`<meta property="og:image:height" content="${MAGAZINE_COVER_HEIGHT}"`));
 }else{
  assert.ok(html.includes('<meta property="og:image:width" content="936"'));
  assert.ok(html.includes('<meta property="og:image:height" content="781"'));
 }
 results.push({path,title,canonical:`${origin}${path}`,image:`${origin}${image}`,passed:true});
 console.log(`Public crawler metadata passed: ${path}`);
}
const sitemap=get(`${origin}/sitemap-pages.xml`);
for(const path of ['/magazine','/gardening'])assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`),`${path}: public sitemap`);
const privateHtml=get(`${origin}/editors/magazine-intake`);
assert.ok(privateHtml.includes('noindex, nofollow'),'Private Magazine workspace remains noindexed');
const output='/home/ubuntu/reports/magazine-gardening/production-metadata.json';
await fs.mkdir('/home/ubuntu/reports/magazine-gardening',{recursive:true});
await fs.writeFile(output,JSON.stringify({checkedAt:new Date().toISOString(),results,sitemapPassed:true,privateNoindexPassed:true},null,2)+'\n');
console.log('Both public sitemap entries and retained private-workspace noindex passed.');
