# Bandingkan kode resmi (?asli) dan tempelan: gambar, perintah gambar, error. Butuh: PORT=8361 node server.js
import sys, io
from PIL import Image, ImageChops, ImageFilter, ImageStat
from playwright.sync_api import sync_playwright
KELUAR, SHIFT = sys.argv[1], int(sys.argv[2])
BENIH="(()=>{let s=1234567;Math.random=()=>(s=s*16807%2147483647)/2147483647})()"
MULAI="""async i=>{const U=UJI;U.tahan=true;await U.mulaiShift(i);U.maju(12);for(let k of U.lalin.k)k.g.visible=false;U.scene.traverse(o=>{o.isSkinnedMesh&&(o.layers.mask=0)});U.hemat.ambang=1;U.pasca.ukur(820,375,1.6);U.r.shadowMap.autoUpdate=true;for(let i=0;i<80;i++){U.bingkai();await new Promise(r=>setTimeout(r,3))}}"""
LIHAT="""([x,y,z,b,m])=>{const U=UJI,c=U.cam;c.position.set(x,y,z);c.rotation.set(m,b,0);c.updateMatrixWorld(true);for(let i=0;i<3;i++)U.bingkai();let r=U.r,D=[],a=r.renderBufferDirect;r.renderBufferDirect=function(q,s,g,m){D.push(m);return a.apply(r,arguments)};U.bingkai();r.renderBufferDirect=a;
let P=new Set(D.map(m=>r.properties.get(m).currentProgram));return{perintah:r.info.render.calls,ribuSegitiga:Math.round(r.info.render.triangles/1e3),bahan:new Set(D).size,program:P.size,gambar:r.domElement.toDataURL('image/png')}}"""
import base64
UA='Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
SUDUT={'pos':None,'jalan':(3,1.7,9,.3,0),'rel':(-6,1.7,3,-1.5,0),'jauh':(0,1.7,-16,0,0),'atas':(20,9,20,.8,-.3),'ujung':(2,1.7,-36,0,0),'ujung2':(-2,1.7,20,3.14,0)}
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'])
    H={}
    for v in ('?asli',''):
        c=b.new_context(viewport={'width':820,'height':375},device_scale_factor=1.6,has_touch=True,is_mobile=True,user_agent=UA); c.add_init_script(BENIH)
        g=c.new_page(); E=[]; g.on('pageerror',lambda x:E.append(str(x)[:300])); g.on('console',lambda m:m.type in('error','warning') and E.append(m.text[:300]))
        g.goto('http://localhost:8361/'+v,wait_until='commit'); g.wait_for_function('window.UJI&&!document.querySelector("#muat")',timeout=45000)
        g.evaluate(MULAI,SHIFT); awal=g.evaluate("[...UJI.cam.position.toArray(),UJI.cam.rotation.y,UJI.cam.rotation.x]")
        H[v]={n:g.evaluate(LIHAT,list(s or awal)) for n,s in SUDUT.items()}; print(v or 'tempelan','error:',E[:4]); c.close()
    b.close()
for n in SUDUT:
    A,B=[Image.open(io.BytesIO(base64.b64decode(H[v][n].pop('gambar').split(',')[1]))).convert('RGB') for v in ('?asli','')]
    d=ImageChops.difference(*[x.filter(ImageFilter.GaussianBlur(3)) for x in (A,B)])
    print(n,H['?asli'][n],'->',H[''][n],'beda rata2 %.2f/255'%(sum(ImageStat.Stat(d).mean)/3))
    o=Image.new('RGB',(A.width,A.height*2)); o.paste(A,(0,0)); o.paste(B,(0,A.height)); o.save(f'{KELUAR}/g{SHIFT}_{n}.png')
