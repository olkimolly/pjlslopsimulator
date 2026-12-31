# Mobil, motor, dan bus diletakkan makin jauh ke kabut; hasilnya harus memudar bertahap. Butuh server; argumen: folder keluaran, alamat.
import sys,base64,io
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright
UA='Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
Z=[-36,-42,-46,-50,-54,-58,-62,-66,-70]
JS="""async Z=>{const U=UJI,c=U.cam,o=[];U.tahan=true;await U.mulaiShift(0);U.maju(2);U.hemat.ambang=3;U.pasca.ukur(820,375,1);
const J={};for(let i=0;i<200&&Object.keys(J).length<3;i++){for(let n in J)U.lalin.k.some(k=>k.g===J[n])||delete J[n];if(!U.game.jalan){await U.mulaiShift(0);for(let n in J)delete J[n]}U.maju(1);for(let k of U.lalin.k)(k.j=='motor'||k.t.hl>3.5||(k.t.hl>1.9&&k.t.hl<2.6))&&(J[k.j=='motor'?'motor':k.t.hl>3.5?'besar':'mobil']??=k.g)}
for(let k of U.lalin.k)k.g.visible=false;U.scene.traverse(m=>{if(m.isSkinnedMesh){let y=m;while(y&&!Object.values(J).includes(y))y=y.parent;y||(m.layers.mask=0)}});
c.position.set(1.5,1.7,-9);c.rotation.set(0,0,0);c.fov=14;c.updateProjectionMatrix();c.updateMatrixWorld(true);U.r.shadowMap.autoUpdate=false;
const f=()=>{for(let i=0;i<2;i++)U.bingkai();return U.r.domElement.toDataURL()};
for(let [n,g] of Object.entries(J)){for(let z of Z){g.visible=false;let k=f();g.visible=true;g.position.set(2,0,z);g.updateMatrixWorld(true);o.push([n,z,k,f()])}g.visible=false}return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':820,'height':375},device_scale_factor=1,has_touch=True,is_mobile=True,user_agent=UA)
    g=c.new_page(); g.goto(sys.argv[2],wait_until='commit'); g.wait_for_function('window.UJI&&!document.querySelector("#muat")',timeout=50000)
    R=g.evaluate(JS,Z); b.close()
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
N=list(dict.fromkeys(r[0] for r in R)); w,h=im(R[0][3]).size; o=Image.new('RGB',(200*len(Z),200*len(N)))
for n in N:
    K=[]
    for _,z,a,x in [r for r in R if r[0]==n]:
        A,X=im(a),im(x); d=ImageChops.difference(A,X); K.append(round(sum(ImageStat.Stat(d).mean),2))
        bb=d.convert('L').point(lambda v:255*(v>6)).getbbox() or (w//2-60,h//2-60,w//2+60,h//2+60); q=max(bb[2]-bb[0],bb[3]-bb[1])//2+12; cx,cy=(bb[0]+bb[2])//2,(bb[1]+bb[3])//2
        o.paste(X.crop((cx-q,cy-q,cx+q,cy+q)).resize((200,200)),(200*Z.index(z),200*N.index(n)))
    print(n,dict(zip(Z,K)))
o.save(sys.argv[1]+'/kendaraan.png')
