import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { HUB_ARCHITECTURE } from '../shared/hubArchitecture';
import { hubWebsiteContent } from '../shared/hubWebsiteContent';
import { HUB_BADGES } from '../shared/hubBadges';
import { getHubPageTitles } from '../shared/hubTitles';

const base='https://abilityvillage.com';
const output='/home/ubuntu/reports/hub-badges-2026-11-16/production-network.json';
const rows:Record<string,unknown>[]=[];
function tag(html:string,name:string,attribute='property'){const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const tag=html.match(new RegExp(`<meta\\s+[^>]*${attribute}=["']${escaped}["'][^>]*>`,'i'))?.[0];return tag?.match(/content=["']([^"']*)["']/i)?.[1]?.replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"');}
async function pageCheck(id:string,rootPath:string){
 const url=base+rootPath;
 try{
  const r=await fetch(url,{headers:{'User-Agent':'facebookexternalhit/1.1'},signal:AbortSignal.timeout(45000)});assert.equal(r.status,200);assert.equal(r.url,url);const html=await r.text();const title=getHubPageTitles(rootPath)!;const website=hubWebsiteContent[id];
  assert.equal(tag(html,'og:title'),title.seoTitle);assert.equal(tag(html,'og:image'),base+website.image);assert.equal(tag(html,'og:description'),website.description);
  assert.ok(html.includes(`href="${url}"`));assert.ok(!/noindex/i.test(tag(html,'robots','name')||''));
  if(HUB_BADGES[id]&& !['parents','caregivers','self-advocates','foster-care','veterans','education','funding','advocates','dentistry','womens-health','mens-health','medical-tourism','housing','technology','volunteers','new-roots','gardening'].includes(id)){
   assert.equal(tag(html,'og:image:width'),String(HUB_BADGES[id].width));assert.equal(tag(html,'og:image:height'),String(HUB_BADGES[id].height));
  }
  rows.push({kind:'page',id,url,ok:true,title:title.seoTitle});console.log('PASS hub',id);
 }catch(error){rows.push({kind:'page',id,url,ok:false,error:String(error)});console.log('FAIL hub',id,String(error));}
}
async function badgeCheck(id:string,src:string,width:number){
 try{const r=await fetch(base+src,{signal:AbortSignal.timeout(45000)});assert.equal(r.status,200);const bytes=Buffer.from(await r.arrayBuffer());assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');rows.push({kind:'badge',id,ok:true,src,width,bytes:bytes.length});console.log('PASS badge',id);}catch(error){rows.push({kind:'badge',id,ok:false,error:String(error)});console.log('FAIL badge',id,String(error));}
}
for(let i=0;i<HUB_ARCHITECTURE.length;i+=4)await Promise.all(HUB_ARCHITECTURE.slice(i,i+4).map(h=>pageCheck(h.id,h.rootPath)));
const badges=Object.values(HUB_BADGES);for(let i=0;i<badges.length;i+=4)await Promise.all(badges.slice(i,i+4).map(b=>badgeCheck(b.id,b.src,b.width)));
try{const r=await fetch(base+'/sitemap-pages.xml',{signal:AbortSignal.timeout(45000)});assert.equal(r.status,200);const text=await r.text();for(const hub of HUB_ARCHITECTURE)assert.ok(text.includes(`${base}${hub.rootPath}</loc>`),hub.id);rows.push({kind:'sitemap',ok:true,hubCount:HUB_ARCHITECTURE.length});console.log('PASS pages sitemap');}catch(error){rows.push({kind:'sitemap',ok:false,error:String(error)});console.log('FAIL sitemap',String(error));}
await fs.mkdir('/home/ubuntu/reports/hub-badges-2026-11-16',{recursive:true});await fs.writeFile(output,JSON.stringify({checkedAt:new Date().toISOString(),rows},null,2)+'\n');assert.ok(rows.every(row=>row.ok));console.log('Verified',rows.length,'trusted public checks');
