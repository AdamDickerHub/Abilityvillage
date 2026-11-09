import { mkdirSync, readFileSync } from "node:fs";
import { chromium, type Browser, type BrowserContext, type Page } from "playwright-core";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { VETERANS_ACADEMY_MODULES, VETERANS_ACADEMY_PATH, VETERANS_ACADEMY_PROGRESS_KEY, academyModuleHref, ACADEMY_SCENARIOS } from "../shared/veteransAcademy";
import { getVeteransAcademyMetadata } from "../shared/veteransAcademyMetadata";
const baseURL = process.env.TEST_BASE_URL || "http://localhost:3000";
const live = process.env.LIVE_VETERANS_ACADEMY === "1";
const alias = "https://veterans.abilityvillage.com";
const reportDir = "/home/ubuntu/reports/veterans-academy";
let browser: Browser;
beforeAll(async()=>{ browser=await chromium.launch({executablePath:"/usr/bin/chromium", headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]}); mkdirSync(reportDir,{recursive:true}); },30000);
afterAll(async()=>{await browser?.close();});
async function journey(width:number, aliasHost:boolean, run:(page:Page,ctx:BrowserContext,requests:string[])=>Promise<void>){
 const origin=aliasHost?alias:baseURL;
 const ctx=await browser.newContext({baseURL:origin,viewport:{width,height:900},reducedMotion:"reduce",serviceWorkers:"block",acceptDownloads:true});
 let closing=false; const failures:string[]=[]; const requests:string[]=[];
 await ctx.addInitScript(()=>{
  const w=window as Window & {__academyCopy?:string;__academyPrint?:boolean};
  Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async(text:string)=>{w.__academyCopy=text;}}});
  window.print=()=>{w.__academyPrint=true;};
 });
 await ctx.route("**/*",async route=>{
  const r=route.request();const u=new URL(r.url()); requests.push(r.url()+" "+(r.postData()||""));
  if(u.pathname.startsWith("/__manus__/")||u.pathname.includes("pageInterest.record")||/\/(umami|collect)(\/|$)/.test(u.pathname)||/(google-analytics|googletagmanager|doubleclick|googlesyndication)\.(com|net)$/.test(u.hostname))return route.abort();
  if(u.pathname.startsWith("/api/")&&!["GET","HEAD"].includes(r.method()))return route.abort();
  if(!live&&aliasHost&&u.hostname==="veterans.abilityvillage.com"){
   const target=new URL(u.pathname+u.search,baseURL);const headers={...r.headers(),host:new URL(baseURL).host,"x-original-host":"veterans.abilityvillage.com","x-forwarded-host":"veterans.abilityvillage.com"};
   try{const response=await route.fetch({url:target.href,headers,timeout:45000,maxRetries:1,maxRedirects:r.isNavigationRequest()?0:20});return await route.fulfill({response});}catch(e){if(!closing)failures.push(String(e));return route.abort().catch(()=>undefined);}
  }
  if(!live&&u.hostname==="abilityvillage.com")return route.abort();
  return route.continue();
 });
 const page=await ctx.newPage(); page.setDefaultTimeout(20000);page.setDefaultNavigationTimeout(45000);
 try{await run(page,ctx,requests);expect(failures).toEqual([]);}finally{closing=true;await ctx.unrouteAll({behavior:"ignoreErrors"});await ctx.close();}
}
async function overview(page:Page){await page.goto(VETERANS_ACADEMY_PATH,{waitUntil:"domcontentloaded"});await page.getByRole("heading",{level:1,name:"VET-AI Academy",exact:true}).waitFor();}
async function lesson(page:Page,id:number){await page.goto(academyModuleHref(id),{waitUntil:"domcontentloaded"});await page.getByRole("heading",{level:1,name:VETERANS_ACADEMY_MODULES[id-1].title,exact:true}).waitFor();}
async function fits(page:Page){expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(()=>document.documentElement.clientWidth));}
const progressKey=VETERANS_ACADEMY_PROGRESS_KEY;
describe("Native Academy real read-only browser journeys",()=>{
 for(const aliasHost of [false,true])for(const width of [1280,390]){
  it(`${aliasHost?"Veterans alias":"Main site"} ${width}px: all eight lessons, optional marks, keyboard checks and current-edit exports`,async()=>journey(width,aliasHost,async(page,ctx,requests)=>{
   await overview(page);expect(await page.locator("h1").count()).toBe(1);await fits(page);
   expect(await page.evaluate(key=>localStorage.getItem(key),progressKey)).toBeNull();
   expect(await page.getByRole("checkbox",{name:"Enable optional progress (off by default)",exact:true}).isChecked()).toBe(false);
   for(const m of VETERANS_ACADEMY_MODULES)expect(await page.locator(`a[href="${academyModuleHref(m.id)}"]`).count()).toBeGreaterThan(0);
   await page.screenshot({path:`${reportDir}/${live?"production":"preview"}-${aliasHost?"alias":"main"}-${width}-overview.png`});
   await page.evaluate(()=>localStorage.setItem("academy-unrelated-sentinel","keep"));
   const enable=page.getByRole("checkbox",{name:"Enable optional progress (off by default)",exact:true});await enable.focus();await page.keyboard.press("Space");
   await expect.poll(()=>page.evaluate(key=>localStorage.getItem(key),progressKey)).toBe("[]");
   for(const m of VETERANS_ACADEMY_MODULES){
    await lesson(page,m.id);expect(new URL(page.url()).hostname).toBe(new URL(aliasHost?alias:baseURL).hostname);await fits(page);
    await expect.poll(()=>page.title()).toBe(`${getVeteransAcademyMetadata(academyModuleHref(m.id))!.title} | Ability Village`);
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`https://abilityvillage.com${academyModuleHref(m.id)}`);
    expect(await page.locator('#lesson-sources time').count()).toBe(m.sources.length);
    expect(await page.getByRole("radio").count()).toBe(6);
    const radio=page.getByRole("radio").first();await radio.focus();await page.keyboard.press("ArrowRight");
    expect(await page.getByRole("radio").nth(1).isChecked()).toBe(true);
    await page.getByRole("button",{name:/Show learning feedback/}).click();
    expect(await page.getByTestId("academy-check-feedback").textContent()).toContain("no score");
    expect(await page.getByTestId("academy-check-feedback").textContent()).toContain(m.checks[0].explanation);
    await page.getByRole("button",{name:"Clear / reset questions",exact:true}).click();
    expect(await page.getByRole("radio").evaluateAll(els=>els.some(el=>(el as HTMLInputElement).checked))).toBe(false);
    await page.getByRole("button",{name:`Mark module ${m.id} explored`,exact:true}).click();
    await expect.poll(async()=>JSON.parse((await page.evaluate(key=>localStorage.getItem(key),progressKey))||"null")).toEqual(Array.from({length:m.id},(_,i)=>i+1));
    if(m.id<8){const next=page.getByRole("navigation",{name:"Lesson navigation",exact:true}).locator(`a[href="${academyModuleHref(m.id+1)}"]`);await next.focus();await page.keyboard.press("Enter");await page.getByRole("heading",{level:1,name:VETERANS_ACADEMY_MODULES[m.id].title,exact:true}).waitFor();}
   }
   await overview(page);expect(await page.getByRole("link",{name:"Review module 1",exact:true}).count()).toBe(1);
   await page.getByRole("button",{name:"Reset explored marks",exact:true}).click();
   expect(await page.evaluate(key=>localStorage.getItem(key),progressKey)).toBeNull();expect(await page.evaluate(()=>localStorage.getItem("academy-unrelated-sentinel"))).toBe("keep");
   await lesson(page,7);
   for(const scenario of ACADEMY_SCENARIOS){await page.getByLabel("Practice scenario",{exact:true}).selectOption(scenario.id);expect(await page.getByTestId("prompt-preview").inputValue()).toContain(scenario.context);}
   await page.getByTestId("prompt-preview").fill("ACADEMY_SYNTHETIC_PRIVATE_DRAFT: fictional reading practice");
   await page.getByRole("button",{name:"Copy practice prompt",exact:true}).click();
   expect(await page.evaluate(()=>(window as Window & {__academyCopy?:string}).__academyCopy)).toContain("ACADEMY_SYNTHETIC_PRIVATE_DRAFT");
   await page.getByRole("button",{name:"Reset to scenario",exact:true}).click();expect(await page.getByTestId("prompt-preview").inputValue()).not.toContain("ACADEMY_SYNTHETIC_PRIVATE_DRAFT");
   await lesson(page,8);await page.getByLabel("Your main focus",{exact:true}).selectOption("Civilian career");
   await page.getByLabel("My learning goal",{exact:true}).fill("ACADEMY_SYNTHETIC_PRIVATE_PLAN: practice a fictional role");
   await page.getByLabel("One manageable next step",{exact:true}).fill("Read one official profile");
   await page.getByLabel("Original source to check",{exact:true}).fill("DOL official profile");
   await page.getByLabel("Question for a trusted supporter",{exact:true}).fill("What should I verify?");
   await page.getByLabel("When I will review this",{exact:true}).fill("Next week");
   await page.getByRole("button",{name:"Copy plan",exact:true}).click();expect(await page.evaluate(()=>(window as Window & {__academyCopy?:string}).__academyCopy)).toContain("Next week");
   const downloadPromise=page.waitForEvent("download");await page.getByRole("button",{name:"Download text plan",exact:true}).click();const download=await downloadPromise;
   expect(download.suggestedFilename()).toBe("veterans-academy-next-step-plan.txt");const file=await download.path();expect(readFileSync(file!,"utf8")).toContain("ACADEMY_SYNTHETIC_PRIVATE_PLAN");
   await page.getByRole("button",{name:"Print plan",exact:true}).click();expect(await page.evaluate(()=>(window as Window & {__academyPrint?:boolean}).__academyPrint)).toBe(true);
   await page.emulateMedia({media:"print"});
   expect(await page.locator('.academy-plan-print-sheet[data-print-active="true"]').evaluate(el=>getComputedStyle(el).display)).toBe("block");
   expect(await page.locator("#root").evaluate(el=>getComputedStyle(el).display)).toBe("none");
   expect(await page.locator(".academy-plan-print-sheet pre").textContent()).toContain("ACADEMY_SYNTHETIC_PRIVATE_PLAN");
   await page.emulateMedia({media:"screen"});await page.evaluate(()=>window.dispatchEvent(new Event("afterprint")));
   await page.getByLabel("My learning goal",{exact:true}).scrollIntoViewIfNeeded();
   await page.screenshot({path:`${reportDir}/${live?"production":"preview"}-${aliasHost?"alias":"main"}-${width}-plan.png`});
   await page.getByRole("button",{name:"Clear plan",exact:true}).click();expect(await page.getByLabel("My learning goal",{exact:true}).inputValue()).toBe("");
   await page.getByLabel("My learning goal",{exact:true}).fill("ACADEMY_SYNTHETIC_PRIVATE_RELOAD");await page.reload({waitUntil:"domcontentloaded"});await page.getByLabel("My learning goal",{exact:true}).waitFor();expect(await page.getByLabel("My learning goal",{exact:true}).inputValue()).toBe("");
   const storage=await page.evaluate(()=>Object.entries(localStorage));expect(JSON.stringify(storage)).not.toContain("ACADEMY_SYNTHETIC_PRIVATE");
   expect(requests.join("\n")).not.toContain("ACADEMY_SYNTHETIC_PRIVATE");await fits(page);
   expect(await page.getByRole("link",{name:"Get help now",exact:true}).getAttribute("href")).toBe("/veterans/everyday-support/need-help-now");
  }),300000);
 }
 it("blocked/corrupt storage, clipboard fallback and invalid lessons do not trap visitors",async()=>journey(390,false,async(page,ctx)=>{
  await ctx.addInitScript(()=>{localStorage.setItem("abilityvillage-vet-ai-explored-v1",'{"answer":"not-a-progress-array"}');Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw new Error("blocked");}}});});
  await overview(page);expect(await page.getByRole("checkbox",{name:"Enable optional progress (off by default)",exact:true}).isChecked()).toBe(false);expect(await page.getByTestId("academy-progress").textContent()).toContain("ignored");
  await page.evaluate(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==="abilityvillage-vet-ai-explored-v1")throw new Error("blocked");original.call(this,k,v);};});
  await page.getByRole("checkbox",{name:"Enable optional progress (off by default)",exact:true}).check();expect(await page.getByTestId("academy-progress").textContent()).toContain("This-session-only");
  await lesson(page,8);await page.getByLabel("My learning goal",{exact:true}).fill("Fictional fallback practice");await page.getByRole("button",{name:"Copy plan",exact:true}).click();await page.getByRole("button",{name:"Select plan for manual copy",exact:true}).waitFor();
  expect(await page.getByTestId("academy-plan-preview").evaluate(el=>document.activeElement===el)).toBe(true);
  await page.goto(`${VETERANS_ACADEMY_PATH}/9`,{waitUntil:"domcontentloaded"});await page.getByRole("heading",{level:1,name:"This Academy lesson could not be found",exact:true}).waitFor();expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
  await page.getByRole("link",{name:"Back to Academy overview",exact:true}).click();await page.getByRole("heading",{level:1,name:"VET-AI Academy",exact:true}).waitFor();await fits(page);
 }),180000);
 it("loaded hero image, actual text size, direct lesson focus and hub discovery work on desktop and phone",async()=>{
  for(const aliasHost of [false,true])for(const width of [1280,390])await journey(width,aliasHost,async(page)=>{
   await overview(page);
   await expect.poll(()=>page.locator('main img').first().evaluate(el=>(el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth>0),{timeout:30000}).toBe(true);
   expect(await page.locator('main p').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
   await page.screenshot({path:`${reportDir}/${live?"production":"preview"}-${aliasHost?"alias":"main"}-${width}-overview.png`});
   await lesson(page,7);
   await expect.poll(()=>page.locator('#lesson-heading').evaluate(el=>document.activeElement===el)).toBe(true);
   const headingTop=await page.locator('#lesson-heading').evaluate(el=>el.getBoundingClientRect().top);
   const headerBottom=await page.locator('header').first().evaluate(el=>el.getBoundingClientRect().bottom);
   expect(headingTop).toBeGreaterThanOrEqual(headerBottom-1);
   expect(await page.getByTestId('prompt-preview').evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
   await page.getByLabel('Practice scenario',{exact:true}).scrollIntoViewIfNeeded();await page.screenshot({path:`${reportDir}/${live?"production":"preview"}-${aliasHost?"alias":"main"}-${width}-practice.png`});
   await page.goto(aliasHost?"/":"/veterans",{waitUntil:"domcontentloaded"});await page.getByRole('link',{name:'Open the 8-module Academy',exact:true}).click();await page.getByRole('heading',{level:1,name:'VET-AI Academy',exact:true}).waitFor();
   expect(new URL(page.url()).hostname).toBe(new URL(aliasHost?alias:baseURL).hostname);await fits(page);
  });
 },240000);
});
