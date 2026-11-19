from pathlib import Path
from concurrent.futures import ThreadPoolExecutor,as_completed
import subprocess,json,re,time,hashlib
project=Path('/home/ubuntu/abilityhub')
report=Path('/home/ubuntu/reports/hub-ollies-2026-11-19')
expected=re.search(r'assets/index-[^\"]+\.js',(project/'dist/public/index.html').read_text()).group(0)
def fetch(url,path):
 run=subprocess.run(['curl','--silent','--show-error','--fail','--location','--max-time','90','--retry','2','--retry-delay','1',url,'--output',str(path)],capture_output=True,text=True,timeout=300)
 if run.returncode:raise RuntimeError(url+': '+run.stderr)
 return path.read_bytes()
for attempt in range(30):
 page=fetch('https://abilityvillage.com/',report/'latest-public-index.html').decode()
 current=re.search(r'assets/index-[^\"]+\.js',page)
 if current and current.group(0)==expected:break
 print('Waiting for labelled Ollie release',attempt+1,'expected',expected,'current',current.group(0) if current else 'missing',flush=True);time.sleep(10)
else:raise RuntimeError('Fresh expected public bundle not observed')
print('Fresh labelled Ollie release:',expected,flush=True)
hubs=json.loads((report/'canonical-hubs.json').read_text())
pages=[h['path'] for h in hubs]+['/veterans/entrepreneurship','/veterans/ai-transition']
def check_page(path):
 local=report/('public-card-'+path.strip('/').replace('/','-')+'.html')
 html=fetch('https://abilityvillage.com'+path,local).decode()
 canonical=re.search(r'<link[^>]*rel="canonical"[^>]*href="([^"]+)"',html)
 assert canonical and canonical.group(1)=='https://abilityvillage.com'+path,path
 assert not re.search(r'name="robots"[^>]*content="[^"]*noindex',html),path
 assert len(re.findall(r'property="og:title"',html))==1,path
 print('Verified public card:',path,flush=True)
 return {'path':path,'canonical':canonical.group(1),'passed':True}
checked_pages=[]
with ThreadPoolExecutor(max_workers=4) as pool:
 for result in as_completed([pool.submit(check_page,path) for path in pages]):checked_pages.append(result.result())
manifest=json.loads((report/'public-manifest.json').read_text());assets=[]
for item in manifest['assets']:
 for variant in item['variants'].values():assets.append(variant)
def check_asset(item):
 local=report/('public-'+item['filename']);data=fetch('https://abilityvillage.com'+item['publicPath'],local)
 assert hashlib.sha256(data).hexdigest()==item['sha256'],item['filename']
 assert len(data)==item['bytes'] and data[:4]==b'RIFF' and data[8:12]==b'WEBP',item['filename']
 print('Verified exact artwork:',item['filename'],flush=True)
 return {'publicPath':item['publicPath'],'sha256':item['sha256'],'bytes':len(data),'passed':True}
checked_assets=[]
with ThreadPoolExecutor(max_workers=4) as pool:
 for result in as_completed([pool.submit(check_asset,item) for item in assets]):checked_assets.append(result.result())
(report/'production-http-verification.json').write_text(json.dumps({'build':expected,'pages':checked_pages,'assets':checked_assets,'missingHubs':manifest['missingHubs']},indent=2)+'\n')
print('Trusted public verification complete:',len(checked_pages),'cards and',len(checked_assets),'exact assets.',flush=True)
