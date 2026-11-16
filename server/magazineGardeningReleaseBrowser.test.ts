import { chromium, type Browser } from "playwright-core";
import { beforeAll, afterAll, describe, it, expect } from "vitest";
import { MAGAZINE_COVER } from "../shared/magazinePreview";
import { FOOTER_HUBS } from "../shared/footerHubs";
const BASE=(process.env.TEST_BASE_URL||"http://localhost:3000").replace(/\/$/,"");
let browser: Browser;
const production=BASE.startsWith('https://abilityvillage.com');
beforeAll(async()=>{browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});});
afterAll(async()=>{await browser.close();});

describe('Magazine preview and public Accessible Gardening hub browser release',()=>{
 for(const width of [1280,390]) it(`${width}px preserves the whole new cover, finds Gardening through the menu and uses its retained checklist`,async()=>{
  const context=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',acceptDownloads:false});
  await context.route('**/*',route=>{
   const req=route.request(),u=new URL(req.url());
   if(!['GET','HEAD'].includes(req.method())||req.resourceType()==='media'||u.pathname.startsWith('/__manus__/')||/(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|googlesyndication\.com|doubleclick\.net)$/.test(u.hostname)||/(?:^|\/)(?:umami|collect)(?:\/|$)/.test(u.pathname)||(u.pathname.startsWith('/api/trpc/')&&/pageInterest\.record/.test(u.pathname)))return route.abort();
   return route.continue();
  });
  const page=await context.newPage();
  try{
   const response=await page.goto(`${BASE}/magazine`,{waitUntil:'domcontentloaded',timeout:45000});
   expect(response?.status()).toBe(200);
   await page.getByRole('heading',{name:'Stories that lead to practical next steps.'}).waitFor({timeout:45000});
   const cover=page.getByTestId('magazine-cover-artwork');
   await cover.scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>{const i=document.querySelector<HTMLImageElement>('[data-testid="magazine-cover-artwork"]');return i?.complete&&i.naturalWidth>0;},{},{timeout:45000});
   expect(await cover.getAttribute('src')).toBe(MAGAZINE_COVER);
   const image=await cover.evaluate((i:HTMLImageElement)=>({w:i.naturalWidth,h:i.naturalHeight,fit:getComputedStyle(i).objectFit,ratio:i.getBoundingClientRect().width/i.getBoundingClientRect().height}));
   expect(image.w).toBe(1086);expect(image.h).toBe(1448);expect(image.fit).toBe('contain');expect(image.ratio).toBeCloseTo(0.75,2);
   expect(await page.getByRole('link',{name:'Open the founding issue cover preview at full size'}).getAttribute('href')).toBe(MAGAZINE_COVER);
   expect(await page.locator('meta[property="og:image"]').getAttribute('content')).toBe(`https://abilityvillage.com${MAGAZINE_COVER}`);
   expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe('https://abilityvillage.com/magazine');
   expect(await page.getByText('We are not accepting public Magazine submissions yet.',{exact:false}).count()).toBe(1);
   expect(await page.locator('main input[type="file"],main a[href*="/editors/"],main a[href="/magazine/submit"]').count()).toBe(0);
   await page.screenshot({path:`/home/ubuntu/reports/magazine-gardening/${production?'production':'preview'}-${width}-cover.png`});
   if(width===390){
    await page.getByRole('button',{name:'Open main menu',exact:true}).click();
    const menu=page.getByRole('dialog',{name:'Main menu',exact:true});
    await menu.locator('summary').filter({hasText:'Browse hubs by life area'}).click();
    await menu.getByRole('link',{name:'Accessible Gardening',exact:true}).waitFor();
    expect(await menu.getByRole('link',{name:'Accessible Gardening',exact:true}).getAttribute('href')).toBe('/gardening');
    await menu.getByRole('button',{name:'Close main menu',exact:true}).click();
   }else{
    await page.getByRole('button',{name:'Open Explore Our Hubs menu',exact:true}).click();
    const panel=page.locator('#header-hubs-panel');
    await panel.getByRole('link',{name:'Accessible Gardening',exact:true}).waitFor();
    expect(await panel.getByRole('link',{name:'Accessible Gardening',exact:true}).getAttribute('href')).toBe('/gardening');
    await page.keyboard.press('Escape');
   }
   await page.goto(`${BASE}/hubs`,{waitUntil:'domcontentloaded',timeout:45000});
   const search=page.getByRole('textbox',{name:'Search hubs',exact:true});await search.waitFor({timeout:45000});
   await search.fill('gardening');
   const entry=page.locator('main a[href="/gardening"]').first();await entry.waitFor();
   expect(await page.locator('main a[href="/parents"]').count()).toBe(0);
   await entry.focus();await page.keyboard.press('Enter');
   await page.getByRole('heading',{name:'Accessible Gardening',exact:true}).waitFor({timeout:45000});
   expect(new URL(page.url()).pathname).toBe('/gardening');
   expect(await page.getByTestId('hub-website-footer').getByTestId('footer-hub-navigation').locator('a').count()).toBe(18);
   for(const hub of FOOTER_HUBS) expect(await page.getByTestId('hub-website-footer').getByTestId('footer-hub-navigation').getByRole('link',{name:hub.name,exact:true}).count()).toBe(1);
   expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe('https://abilityvillage.com/gardening');
   for(const [label,id] of [['Start here','gardening-start'],['Checklist','pop-up-garden-checklist'],['Garden tools','watch-and-learn'],['Community','gardening-community']]){
    if(width===390) await page.getByRole('button',{name:'Open Accessible Gardening navigation',exact:true}).click();
    const menu=page.getByRole('navigation',{name:width===390?'Accessible Gardening mobile navigation':'Accessible Gardening primary navigation',exact:true});
    const link=menu.getByRole('link',{name:label,exact:true});await link.focus();await page.keyboard.press('Enter');
    await expect.poll(async()=>page.evaluate(()=>document.activeElement?.id)).toBe(id);
    expect(new URL(page.url()).hash).toBe(`#${id}`);
    await expect.poll(async()=>page.locator(`#${id}`).evaluate(el=>{const top=el.getBoundingClientRect().top;return top>=88&&top<300;}),{timeout:5000}).toBe(true);
   }
   const community=page.getByRole('link',{name:'Visit Gardens4Us Community Hub',exact:false});
   expect(await community.first().getAttribute('href')).toBe('https://www.gardens4us.net/');
   expect(await page.locator('a[href*="1GT2ThOc_Ol06eT6HxId29TW4y3X_f5e9"]').count()).toBe(1);
   expect(await page.locator('a[href*="16xckcdfg6q837NrIuf3HNM_pT5NPaq67"]').count()).toBe(1);
   const start=page.getByRole('link',{name:'Start a small garden',exact:true});await start.focus();await page.keyboard.press('Enter');
   const first=page.getByRole('button',{name:/Choose one small growing space/i});await first.scrollIntoViewIfNeeded();
   expect(await first.getAttribute('aria-pressed')).toBe('false');await first.focus();await page.keyboard.press('Space');expect(await first.getAttribute('aria-pressed')).toBe('true');
   await page.reload({waitUntil:'domcontentloaded',timeout:45000});await first.waitFor({timeout:45000});
   await expect.poll(async()=>first.getAttribute('aria-pressed')).toBe('true');
   await page.getByRole('button',{name:'Clear my checklist',exact:true}).click();expect(await first.getAttribute('aria-pressed')).toBe('false');
   expect(await page.getByRole('link',{name:'Urgent support',exact:true}).first().getAttribute('href')).toBe('/crisis-support');
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   await page.getByRole('heading',{name:'Accessible Gardening',exact:true}).scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>{const image=document.querySelector<HTMLImageElement>('main img[src="/manus-storage/patrice_b89ac5c3.jpg"]');return image?.complete&&image.naturalWidth>0;},{},{timeout:45000});
   expect(await page.locator('main img[src="/manus-storage/patrice_b89ac5c3.jpg"]').evaluate((image:HTMLImageElement)=>[image.naturalWidth,image.naturalHeight])).toEqual([936,781]);
   await page.screenshot({path:`/home/ubuntu/reports/magazine-gardening/${production?'production':'preview'}-${width}-gardening.png`});
  }finally{await context.unrouteAll({behavior:'ignoreErrors'});await context.close();}
 },240000);
});
