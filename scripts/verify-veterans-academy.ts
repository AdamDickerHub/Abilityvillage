import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { VETERANS_ACADEMY_PATH, VETERANS_ACADEMY_MODULES, academyModuleHref } from "../shared/veteransAcademy";
import { getVeteransAcademyMetadata } from "../shared/veteransAcademyMetadata";
import { hubWebsiteContent } from "../shared/hubWebsiteContent";
const origins = ["https://abilityvillage.com", "https://veterans.abilityvillage.com"];
const paths = [VETERANS_ACADEMY_PATH, ...VETERANS_ACADEMY_MODULES.map(m => academyModuleHref(m.id))];
const escape = (text:string) => text.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const rows: { url:string; ok:boolean; title?:string; canonical?:string; error?:string }[] = [];
const tasks = origins.flatMap(origin => paths.map(path => ({origin,path})));
for (let start=0;start<tasks.length;start+=4) {
 await Promise.all(tasks.slice(start,start+4).map(async ({origin,path}) => {
  const url=origin+path;
  try {
   const response=await fetch(url,{headers:{"user-agent":"facebookexternalhit/1.1 (Ability Village authorised release verification)"},signal:AbortSignal.timeout(25000)});
   assert(response.ok,`HTTP ${response.status}`);assert.equal(response.url,url,"Same-host path must remain direct");
   const text=await response.text();const meta=getVeteransAcademyMetadata(path)!;
   assert(text.includes(`<title>${escape(meta.title)} | Ability Village</title>`),"Exact initial crawler title");
   assert(text.includes(`<link rel="canonical" href="https://abilityvillage.com${path}" />`),"Exact main-site canonical");
   assert(text.includes(`https://abilityvillage.com${hubWebsiteContent.veterans.image}`),"Veterans managed image");
   assert(text.includes(`property="og:description" content="${escape(meta.description)}"`),"Lesson summary in share card");
   assert.equal((text.match(/property="og:title"/g)||[]).length,1,"No duplicate OG title");
   assert(!text.includes('content="noindex, nofollow"'),"Public lesson indexability");
   rows.push({url,ok:true,title:meta.title,canonical:`https://abilityvillage.com${path}`});console.log("PASS",url);
  }catch(e){rows.push({url,ok:false,error:String(e)});console.log("FAIL",url,String(e));}
 }));
}
let imageOk=false;
try{const response=await fetch(`https://abilityvillage.com${hubWebsiteContent.veterans.image}`,{signal:AbortSignal.timeout(25000)});assert(response.ok);assert((response.headers.get("content-type")||"").startsWith("image/"));await response.arrayBuffer();imageOk=true;}catch(e){console.log("Image failure",String(e));}
const directory="/home/ubuntu/reports/veterans-academy";await mkdir(directory,{recursive:true});
const report={checkedAt:new Date().toISOString(),normalTlsValidation:true,htmlOnlyNotBrowserParity:true,imageOk,rows};
await writeFile(`${directory}/production-metadata.json`,JSON.stringify(report,null,2)+"\n");
console.log(`Passed ${rows.filter(r=>r.ok).length}/${rows.length} initial HTML cards; image=${imageOk}`);
if(rows.some(r=>!r.ok)||!imageOk)process.exitCode=1;
