# Pengunci FPS dan ingatan mutu: HP lambat tiruan (tiap frame ditambah 62 ms) harus berakhir di 20 FPS dan diingat; HP cepat rata di 30.
from playwright.sync_api import sync_playwright
import sys
UA='Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
UKUR="""async ms=>{window.__B=[];let j=UJI.game.t;await new Promise(r=>setTimeout(r,ms));let b=__B,d=b.slice(1).map((x,i)=>x-b[i]).sort((a,c)=>a-c);window.__B=null;return{fps:+(d.length*1000/(b.at(-1)-b[0])).toFixed(1),tengah:+d[d.length>>1].toFixed(1),p95:+d[Math.floor(d.length*.95)].toFixed(1),waktuGame:+((UJI.game.t-j)*1000/ms).toFixed(2),tangga:UJI.A.tangga??null,gambar:UJI.pasca.rt.width+'x'+UJI.pasca.rt.height}}"""
def cek(n,b,x): print('LULUS' if b else 'GAGAL',n,x)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':820,'height':375},device_scale_factor=1.75,has_touch=True,is_mobile=True,user_agent=UA)
    g=c.new_page(); E=[]; g.on('pageerror',lambda x:E.append(str(x)[:300])); g.on('console',lambda m:m.type=='error' and E.append(m.text[:300]))
    def buka(): g.goto('http://localhost:8361/',wait_until='commit'); g.wait_for_function('window.UJI&&!document.querySelector("#muat")',timeout=45000); g.evaluate('UJI.mulaiShift(0)')
    buka(); g.wait_for_timeout(8000); r=g.evaluate(UKUR,4000); cek('HP cepat rata 30',28<r['fps']<32 and r['p95']<40,r)
    g.evaluate("(()=>{let P=UJI.pasca,a=P.gambar;P.gambar=function(...x){let t=performance.now();while(performance.now()-t<62);return a.apply(this,x)}})()")
    g.wait_for_timeout(24000); r=g.evaluate(UKUR,3000); cek('HP lambat: mutu mentok, kunci 20',(r['tangga'] or {}).get('T')==50 and r['tangga']['k']==6,r); cek('waktu game tidak melambat',r['waktuGame']>.9,r['waktuGame'])
    buka(); g.wait_for_timeout(8000); r=g.evaluate(UKUR,3000); cek('pembukaan kedua langsung 20 rata',19<r['fps']<21 and r['p95']<57,r)
    g.screenshot(path=sys.argv[1]+'/kusam20.png'); print('LULUS tanpa error' if not E else 'GAGAL error',E[:3]); b.close()
