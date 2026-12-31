# Uji main: batas pemain, kampung timur, kereta lewat, tanpa error. Butuh: PORT=8361 node server.js
import sys
from playwright.sync_api import sync_playwright
UA='Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
JS="""async()=>{const U=UJI,L=[],cek=(n,b,x='')=>L.push((b?'LULUS ':'GAGAL ')+n+' '+x);U.tahan=true;await U.mulaiShift(0);U.maju(2);
const jalan=(x,z,yaw)=>{U.pemain.p.set(x,U.pemain.p.y,z);U.pemain.yaw=yaw;U.pemain.dalam=false;dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}));U.maju(12);dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'}));return [U.pemain.p.x,U.pemain.p.z].map(v=>+v.toFixed(1))};
let a=jalan(3,30,Math.PI);cek('berhenti di ujung jalan (+z)',a[1]>36&&a[1]<=38.1,a);a=jalan(-3,-30,0);cek('berhenti di ujung jalan (-z)',a[1]<-36&&a[1]>=-38.1,a);
a=jalan(55.75,-38,0);cek('kampung timur tetap bisa didatangi',a[1]<-42,a);
U.pemain.p.set(3,U.pemain.p.y,9);let dekat=1e9,n=0;for(let i=0;i<150;i++){U.maju(1);U.bingkai();n=Math.max(n,U.lalin.k.length);for(let r of U.game.R||[])r.k&&(dekat=Math.min(dekat,Math.abs(r.k.d)))}
cek('kereta sampai di perlintasan',dekat<30,dekat.toFixed(0)+' m');cek('ada kendaraan',n>3,n);return L}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':820,'height':375},device_scale_factor=1,has_touch=True,is_mobile=True,user_agent=UA)
    g=c.new_page(); E=[]; g.on('pageerror',lambda x:E.append(str(x)[:300])); g.on('console',lambda m:m.type=='error' and E.append(m.text[:300]))
    g.goto('http://localhost:8361/',wait_until='commit'); g.wait_for_function('window.UJI&&!document.querySelector("#muat")',timeout=45000)
    print(*g.evaluate(JS),sep='\n'); g.evaluate('UJI.tahan=false'); g.wait_for_timeout(1500); g.screenshot(path=sys.argv[1]+'/main.png')
    print('LULUS tanpa error' if not E else 'GAGAL error',E[:4]); b.close()
