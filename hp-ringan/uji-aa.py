# Pilihan batas FPS dan anti-aliasing: tampil di menu, benar-benar dipakai GPU, tersimpan, dan mengulang pencarian FPS. Argumen: folder keluaran.
import sys,os,json
from playwright.sync_api import sync_playwright
UA='Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
def cek(n,ok,x=''): print('LULUS' if ok else 'GAGAL',n,x)
# Jumlah sampel dibaca dari WebGL, bukan dari pengaturan.
JS="""()=>{const U=UJI,g=U.r.getContext(),a=g.renderbufferStorageMultisample;let s=[];g.renderbufferStorageMultisample=function(t,n,...r){s.push(n);return a.call(this,t,n,...r)};
const h=[...document.querySelectorAll('[data-k=aa]')];window.__s=s;return h.map(e=>e.value+(e.checked?'*':''))}"""
with sync_playwright() as p:
    E=[]; b=g=None
    # Tiap pembukaan memakai browser baru dengan simpanan yang sama: memuat ulang di tab yang sama menghabiskan memori laptop.
    def buka(ubah=lambda q:q):
        global b,g
        s=ubah(json.loads(g.evaluate('localStorage.pjl352'))) if g else None
        if b: b.close()
        b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'])
        c=b.new_context(viewport={'width':820,'height':375},device_scale_factor=2,has_touch=True,is_mobile=True,user_agent=UA)
        if s: c.add_init_script(f"localStorage.pjl352||(localStorage.pjl352={json.dumps(json.dumps(s))})")
        g=c.new_page(); g.on('pageerror',lambda x:E.append(str(x)[:200])); g.on('console',lambda m:m.type=='error' and E.append(m.text[:200]))
        g.goto(os.environ.get('ALAMAT','http://localhost:8361/'),wait_until='commit'); 
        try: g.wait_for_function('window.UJI&&!document.querySelector("#muat")',timeout=30000)
        except Exception: raise SystemExit(f"GAGAL memuat: {g.evaluate('document.querySelector(`#muat`)?.textContent')} {E[:3]}")
    def atur():
        g.evaluate("[...document.querySelectorAll('button')].find(b=>/Pengaturan/.test(b.textContent)).click()"); g.wait_for_selector('[data-k=aa]',state='attached'); return g.evaluate(JS)
    buka(); m=atur(); cek('menu ada, bawaan 4x',m==['0','2','4*'],m); m=g.evaluate("[...document.querySelectorAll('[data-k=cap]')].map(e=>e.value+(e.checked?'*':''))"); cek('batas FPS ada, bawaan otomatis',m==['0*','20','30','60'],m)
    g.locator('[data-k=aa]').first.evaluate("e=>e.closest('.baris').scrollIntoView({block:'center'})"); g.screenshot(path=sys.argv[1]+'/menu-aa.png')
    for v in ('2','0','4'):
        g.evaluate("__s.length=0"); g.locator(f'[data-k=aa][value="{v}"]').tap(); g.wait_for_timeout(300); g.evaluate("UJI.tahan=true;UJI.bingkai()")
        s=g.evaluate("[...new Set(__s)]"); cek(f'pilih {v}x dipakai GPU',s==([] if v=='0' else [int(v)]) and g.evaluate("UJI.pasca.rt.samples")==int(v),s)
    g.locator('[data-k=aa][value="0"]').tap(); buka(); m=atur(); cek('tersimpan setelah dibuka lagi',m[0]=='0*' and g.evaluate("UJI.pasca.rt.samples")==0,m)
    # Terkunci 20, lalu pilihan diganti saat main: kuncinya harus lepas dan yang tersimpan tidak tertimpa hasil sementara.
    buka(lambda q:{**q,'aa':4,'tangga':{'k':6,'T':50,'b':1,'m':f"{q['mutu']}/4/0"}})
    FPS="async()=>{window.__B=[];await new Promise(r=>setTimeout(r,2500));let b=__B;window.__B=null;return Math.round((b.length-1)*1000/(b.at(-1)-b[0]))}"
    g.evaluate("async()=>{await UJI.mulaiShift(0)}"); g.wait_for_timeout(1500); a=g.evaluate(FPS)
    L="UJI.r.domElement.width"; w0=g.evaluate(L)
    g.evaluate("UJI.A.aa=0"); g.wait_for_timeout(1000); z=g.evaluate(FPS); w1=g.evaluate(L)
    cek('ganti saat main: kunci 20 lepas, resolusi kembali penuh',a<=21 and z>=27 and w1>w0*1.5,[a,z,w0,w1])
    for n,lo,hi in ((20,18,21),(60,40,62),(30,27,31)):
        g.evaluate(f"UJI.A.cap={n}"); g.wait_for_timeout(9000 if n==20 else 1000); f=g.evaluate(FPS); s=g.evaluate("UJI.A.tangga")
        cek(f'batas {n} FPS',lo<=f<=hi and (n!=20 or (s['k']==0 and not s['b'])),[f,s])
    cek('tanpa error',not E,E[:3]); b.close()
