import os,re,shutil,hashlib,json
A='/home/user/word-obby/';O=A+'site/'
shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
for d in('fonts','tex','v'):shutil.copytree(A+d,O+d)
os.makedirs(O+'pic')
for f in os.listdir(A+'pic'):
    if f.endswith('.webp') and f not in('drop.webp','mdrop.webp','island.webp'):shutil.copy(A+'pic/'+f,O+'pic/')
for f in('engine.js','q.js','voice2.json'):shutil.copy(A+f,O+f)
s=open(A+'index.html').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
V=hashlib.sha1(b''.join(open(A+f,'rb').read() for f in('index.html','engine.js','q.js','voice2.json'))+open(__file__,'rb').read()).hexdigest()[:8]
s=re.sub(r'<meta name="claude:search"[^>]*>\n','''<meta name="description" content="A reading and math game for kids.">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#1f8fff">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Block Party">
<link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-180.png">
''',s,count=1)
r('src="q.js"',f'src="q.js?v={V}"')
r("import('./engine.js'+(i?'?try='+i:''))",f"import('./engine.js?v={V}'+(i?'&try='+i:''))")
r("get('voice2.json'",f"get('voice2.json?v={V}'")
r("later(load3);","later(load3);later(()=>{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})});")
open(O+'index.html','w').write(s)
json.dump({"name":"Block Party","short_name":"Block Party","start_url":"./","scope":"./","display":"standalone","background_color":"#1f8fff","theme_color":"#1f8fff","icons":[{"src":"icon-180.png","sizes":"180x180","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]},open(O+'manifest.json','w'))
core=['./',f'q.js?v={V}',f'engine.js?v={V}',f'voice2.json?v={V}','manifest.json','icon-180.png']+[d+'/'+f for d in('fonts','tex','pic') for f in sorted(os.listdir(O+d))]
open(O+'sw.js','w').write(f"const V='bp-{V}',VOICE='bp-voice-1',CORE={json.dumps(core)};\n"+"""/* keeps the game on the device so it opens fast and works offline */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bp-')&&x!==V&&x!==VOICE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  /* the page itself: newest copy if the internet answers within 4 seconds, else the saved one */
  if(q.mode==='navigate'){e.respondWith((async()=>{const saved=await caches.match('./');const net=fetch(q);net.catch(()=>{});if(!saved)return net;try{const r=await Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]);return r.ok?r:saved}catch(x){return saved}})());return}
  u.searchParams.delete('try');const voice=u.pathname.includes('/v/');
  e.respondWith((async()=>{const hit=await caches.match(u.href);if(hit)return hit;const r=await fetch(q);if(r.status===200){const c=r.clone();e.waitUntil(caches.open(voice?VOICE:V).then(x=>x.put(u.href,c)).catch(()=>{}))}return r})())});
""")
open(O+'.nojekyll','w').write('')
open(O+'README.md','w').write('# Block Party\n\nA reading and math game for kids. Open `index.html` through a web host to play.\n')
for f in os.listdir(A+'icons'):shutil.copy(A+'icons/'+f,O+f)
print(V,len(core))
