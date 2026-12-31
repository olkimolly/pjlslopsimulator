# Main 3 dinas (pagi, malam, hujan) sambil melihat ke segala arah; gambar tidak boleh hitam sebelum game sendiri menggelapkan layar di akhir dinas. Argumen: nomor dinas.
import sys,os
from playwright.sync_api import sync_playwright
UA='Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
JS="""async i=>{const U=UJI;U.tahan=true;await U.mulaiShift(i);U.hemat.ambang=3;U.pasca.ukur(820,375,.86);let c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),n=0,akhir=null,buruk=[],min=999;c.width=c.height=8;
for(let s=0;s<60;s++){U.maju(2);U.bingkai();if(U.pasca.mF.uniforms.gelap.value>.05){akhir=[s*2+' dtk',U.game.akhir??U.game.jalan];break}for(let y of [0,1.57,3.14,4.71]){U.cam.position.set(s%2?1.5:U.cam.position.x,1.7,s%3?-9:20);U.cam.rotation.set(0,y,0);U.cam.updateMatrixWorld(true);U.bingkai();x.drawImage(U.r.domElement,0,0,8,8);let d=x.getImageData(0,0,8,8).data,t=0;for(let i=0;i<256;i+=4)t+=d[i]+d[i+1]+d[i+2];t/=192;min=Math.min(min,t);n++;t<1.5&&buruk.push([s,y,+t.toFixed(1)])}await new Promise(r=>setTimeout(r))}
return{gambar:n,gelapAkhirDinas:akhir,tergelap:+min.toFixed(1),hitam:buruk.length,contoh:buruk.slice(0,4)}}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':820,'height':375},has_touch=True,is_mobile=True,user_agent=UA); g=c.new_page(); E=[]; g.on('pageerror',lambda x:E.append(str(x)[:200])); g.on('console',lambda m:m.type=='error' and E.append(m.text[:200]))
    g.goto('http://localhost:8361/'+os.environ.get('VERSI',''),wait_until='commit'); g.wait_for_function('window.UJI&&!document.querySelector("#muat")',timeout=50000)
    for i in map(int,sys.argv[1:]): r=g.evaluate(JS,i); print('LULUS' if not r['hitam'] else 'GAGAL','dinas',i,r)
    print('error',E[:3]); b.close()
