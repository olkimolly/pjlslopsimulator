// Tempelan untuk HP entry level di atas versi ringan resmi. Setiap potongan harus cocok persis, kalau tidak server berhenti.
export function ringan(kode, potong = true) {
  const ganti = (lama, baru, kali = 1) => {
    const n = kode.split(lama).length - 1
    if (n !== kali) throw Error(`tempelan tidak cocok (${n}, seharusnya ${kali}): ${lama}`)
    kode = kode.replaceAll(lama, () => baru)
  }
  // 1. Bahan polos memakai satu bahan putih; warna, kekasaran, dan kadar logamnya pindah ke titik model, jadi bendanya bisa digabung.
  //    Sidik mencakup kode shader dan uniform-nya, supaya bahan yang perilakunya beda tidak ikut tergabung.
  ganti('async function b4(e,t){', `var __K=new Map,__N=new WeakMap,__U=new Map,__I=e=>(__U.has(e)||__U.set(e,__U.size),__U.get(e)),__S=e=>{
let t=__N.get(e);if(t!==void 0)return t;t=null;
if(e.type==='MeshStandardMaterial'&&!e.transparent&&!(e.alphaTest>0)&&e.emissive.getHex()===0&&!p4(e)&&!Object.keys(e).some(t=>e[t]?.isTexture)){
let s=Object.keys(hh).map(e=>'#include <'+e+'>').join('\\n'),n={uniforms:{},vertexShader:s,fragmentShader:s},ok=!0;try{e.onBeforeCompile(n,_q)}catch{ok=!1}
if(ok){let k=[e.envMapIntensity,e.side,e.shadowSide,e.flatShading,e.depthWrite,e.depthTest,e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits,e.blending,e.fog,e.wireframe,e.opacity,e.toneMapped,JSON.stringify(e.defines),e.customProgramCacheKey(),Object.entries(n.uniforms).map(([e,t])=>e+__I(t)).join(),n.vertexShader,n.fragmentShader].join('|');
t=__K.get(k);t||(t=Object.create(e),t.color=new U(1,1,1),t.vertexColors=!0,t.customProgramCacheKey=()=>e.customProgramCacheKey()+'|rm',t.onBeforeCompile=(t,n)=>{e.onBeforeCompile(t,n);let r=(e,n,r)=>{if(!t[e].includes(n))throw Error('shader: '+n);t[e]=t[e].replace(n,()=>n+r)};r('vertexShader','#include <common>','\\nattribute vec4 aRM;varying vec2 vRM;'),r('vertexShader','#include <begin_vertex>','\\nvRM=aRM.xy;'),r('fragmentShader','#include <common>','\\nvarying vec2 vRM;'),r('fragmentShader','#include <roughnessmap_fragment>','\\nroughnessFactor=vRM.x;'),r('fragmentShader','#include <metalnessmap_fragment>','\\nmetalnessFactor=vRM.y;')},__K.set(k,t))}}
__N.set(e,t);return t},__C=(e,t)=>t?[t[0]*e.color.r,t[1]*e.color.g,t[2]*e.color.b]:[e.color.r,e.color.g,e.color.b];async function b4(e,t){`)
  ganti('let s=e.geometry,c=d4(e.material),l=c.vertexColors&&s.attributes.color?.itemSize||0,u=l||(r?3:0);', 'let s=e.geometry,c0=d4(e.material),kn=__S(c0),c=kn||c0,l=c0.vertexColors&&s.attributes.color?.itemSize||0,u=l||(r||kn?3:0);')
  ganti('Object.keys(s.attributes).filter(e=>e!==`color`).sort()', 'Object.keys(s.attributes).filter(e=>e!==`color`&&!(kn&&/^uv/.test(e))).sort()')
  ganti('h.push({o:e,g:s,e:t,c:r,pakai:!!l})', 'h.push({o:e,g:s,e:t,c:kn?__C(c0,r):r,rm:kn&&[c0.roughness,c0.metalness],pakai:!!l})')
  // Petak lebih lebar: isi yang di luar layar tetap dibuang per benda oleh game.
  ganti('p=a?`d`:Math.floor(i.x/48+.5)+`_`+Math.floor(i.z/48+.5)', 'pt=48,p=a?`d`:Math.floor(i.x/pt+.5)+`_`+Math.floor(i.z/pt+.5)')
  ganti('t&&(u.color=new mi(', 'e[0].rm&&(u.aRM=new mi(new Uint8Array(r*4),4,!0)),t&&(u.color=new mi(')
  ganti('for(let{g:t,e:n,c:r,pakai:i}of e){', 'for(let{g:t,e:n,c:r,rm:q,pakai:i}of e){')
  ganti('for(let c in u){if(c===`aAsal`){', 'for(let c in u){if(c===`aRM`){for(let t=0;t<e;t++)u[c].array.set([q[0]*255+.5,q[1]*255+.5],(p+t)*4);continue}if(c===`aAsal`){')
  // Kalau game mengganti warna suatu benda, benda itu dilepas dari gabungan.
  ganti('u.push({o:e,M:f,b:p,m:e.material,', 'u.push({o:e,M:f,b:p,m:e.material,w:e.material.color.getHex(),')
  ganti('i=e.o.material!==e.m||', 'i=e.o.material!==e.m||e.m.color.getHex()!==e.w||')
  // Bangunan jauh.
  ganti('let o=d4(i.material),s=i.userData.w??r[o.name],', 'let o0=d4(i.material),kn=__S(o0),o=kn||o0,s=i.userData.w??r[o0.name],')
  ganti('u=o.vertexColors&&c.attributes.color?.itemSize||0,d=u||(l?3:0)', 'u=o0.vertexColors&&c.attributes.color?.itemSize||0,d=u||(l||kn?3:0)')
  ganti('i.renderOrder,Object.keys(c.attributes).filter(e=>e!==`color`).sort()', 'i.renderOrder,Object.keys(c.attributes).filter(e=>e!==`color`&&!(kn&&/^uv/.test(e))).sort()')
  ganti('c:l?[l.r,l.g,l.b]:null,pakai:!!u', 'c:kn?__C(o0,l&&[l.r,l.g,l.b]):l?[l.r,l.g,l.b]:null,rm:kn&&[o0.roughness,o0.metalness],pakai:!!u')
  // Warna gelap butuh lebih dari 8 bit supaya tidak bergeser.
  ganti('new Uint8Array(r*t),t,!0', 'new Uint16Array(r*t),t,!0')
  ganti('Math.round(Math.min(1,n)*255)', 'Math.round(Math.min(1,n)*65535)')

  // 2. Pantulan langit: satu hitungan, bukan dua kali hamburan ganda. Permukaan kusam memakai cahaya sekitar yang sudah dihitung.
  const a = kode.indexOf('\tvec3 singleScatteringDielectric = vec3( 0.0 );', kode.indexOf('void RE_IndirectSpecular_Physical(')), z = 'vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );'
  ganti(kode.slice(a, kode.indexOf(z, a) + z.length), '\tvec3 indirectSpecular = radiance * ( material.specularColorBlended * material.dfg.x + material.specularF90 * material.dfg.y );')
  ganti('irradiance += getIBLIrradiance( geometryNormal );', 'vec3 iblSekitar = getIBLIrradiance( geometryNormal ); irradiance += iblSekitar;')
  ganti('vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );', `vec3 iblRadiance;
		#ifdef MURAH3
		iblRadiance = iblSekitar * RECIPROCAL_PI;
		#else
		#ifdef STANDARD
		if ( material.roughness > .75 ) iblRadiance = iblSekitar * RECIPROCAL_PI; else
		#endif
		iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif`)
  ganti('material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;', '\n#ifdef MURAH3\nmaterial.dfg = vec2( .8, .03 );\n#else\nmaterial.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;\n#endif\n')
  // 4. Tingkat bahan murah, dinyalakan lewat define pada bahan: MURAH = kilau matahari versi ringan, MURAH2 = juga tanpa tekstur tonjolan, MURAH3 = juga tanpa kilau (semua benda kusam).
  ganti(',common:`', ',common:`#ifdef MURAH2\n#undef USE_NORMALMAP\n#undef USE_NORMALMAP_TANGENTSPACE\n#endif\n')
  ganti('vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );', `
	#ifdef MURAH3
		vec3 specularBRDF = vec3( 0. );
	#elif defined( MURAH )
		vec3 hMurah = normalize( directLight.direction + geometryViewDir );
		float nhMurah = saturate( dot( geometryNormal, hMurah ) ), lhMurah = saturate( dot( directLight.direction, hMurah ) );
		float aMurah = pow2( pow2( material.roughness ) ), dMurah = nhMurah * nhMurah * ( aMurah - 1. ) + 1.00001;
		vec3 specularBRDF = material.specularColorBlended * ( RECIPROCAL_PI * aMurah / ( dMurah * dMurah * max( .1, lhMurah * lhMurah ) * ( material.roughness * 4. + 2. ) ) );
	#else
		vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#endif`)

  // 5. FPS rata: dikunci 30, atau 20 (dengan bahan kusam mulai pembukaan berikutnya) kalau mutu otomatis sudah mentok dan tetap di bawah 25.
  //    Tingkat mutu yang cocok disimpan per pilihan mutu, anti-aliasing, dan batas FPS (b = perlu bahan kusam). Kalau pilihannya diganti
  //    saat main, resolusi kembali penuh lalu dicari lagi.
  ganti('var gq=()=>{', 'var __P=()=>Q.mutu+`/`+Q.aa+`/`+Q.cap,gq=()=>{')
  ganti('_q.toneMapping=0,', "Q.tangga?.b&&Q.tangga.m===__P()&&(hh.common='#define MURAH\\n#define MURAH2\\n#define MURAH3\\n'+hh.common),_q.toneMapping=0,")
  ganti('function ee(e){', 'var __M=0,__W=0,__T=33,__R=0,__C,__V=()=>({20:50,30:33,60:16})[Q.cap]||33;function ee(e){')
  ganti('if(e>.8){E=D=0;return}if(E+=e,', 'if(!__M){__M=1;__C=__P();let e=Q.tangga;__T=__V();if(e&&e.m===__C){for(;k<Math.min(e.k,w.length);){let e=w[k++];e>1?P():lY=e}__T=e.T;__R=e.b;uY()}}if(__C!==__P()){__C=__P();__T=__V();__R=__W=E=D=j=k=0;lY=1;uY()}if((__W+=e)<6)return;if(e>.8){E=D=0;return}if(E+=e,')
  ganti('lY=Math.min(1,lY+.06));n!==lY&&uY()}}', 'lY=Math.min(1,lY+.06));n!==lY&&uY()}j===3&&t<(Q.cap===20?18.5:25)&&(__R=1,Q.cap||(__T=50));let r=Q.tangga;(!r||r.k!==k||r.T!==__T||r.m!==__C||r.b!==__R)&&(Q.tangga={k,T:__T,m:__C,b:__R},gq())}')
  // Batas 20 pilihan pemain bukan tanda HP lambat, jadi mutu baru turun di bawah 18,5. Benda yang sudah disembunyikan (P) tidak diulang.
  ganti('if(t<28&&k>=w.length&&!j)', 'let __G=Q.cap===20?18.5:28;if(t<__G&&k>=w.length&&!j)')
  ganti('if(t<28)for(let e=t<14?2:1;e--;){let e=w[k];e&&(k++,e>1?P():lY=e)}', 'if(t<__G)for(let e=t<14?2:1;e--;){let e=w[k];e&&(k++,e>1?O<2&&P():lY=e)}')
  ganti('function ie(e){requestAnimationFrame(ie);', 'function ie(e){requestAnimationFrame(ie);if(e-l<(K?__T:Q.cap?__V():0)*.9)return;window.__B?.push(e);')
  // Di bawah 20 FPS waktu game tidak melambat: sisa waktunya dihitung dalam dua langkah.
  ganti('K&&ee(t),h(n),', 'K&&ee(t),h(n),t>.05&&h(Math.min(.05,t-.05)),')
  // 6. Pilihan batas FPS dan anti-aliasing (MSAA) di Pengaturan, di bawah Tampilkan FPS. Bawaannya 4x, sama seperti versi resmi.
  ganti('Q=Object.assign({mutu:K?0:2,', 'Q=Object.assign({aa:4,cap:0,mutu:K?0:2,')
  ganti('${iW(`Tampilkan FPS`,cW(`fps`,e.fps))}', '${iW(`Tampilkan FPS`,cW(`fps`,e.fps))}${iW(`Batas FPS`,aW(`k`,`cap`,e.cap,[[0,`Otomatis`],[20,`20`],[30,`30`],[60,`60`]]),`Otomatis: 30, atau 20 kalau perangkat tidak kuat`)}${iW(`Anti-aliasing`,aW(`k`,`aa`,e.aa,[[0,`Mati`],[2,`2x`],[4,`4x`]]),`Menghaluskan tepi benda. Mati paling ringan`)}')
  ganti('t===`mutu`&&uY()', '(t===`mutu`||t===`aa`)&&uY()')
  ganti('let r=Math.floor(e*n),i=Math.floor(t*n);this.rt.setSize(r,i);', 'let r=Math.floor(e*n),i=Math.floor(t*n);this.rt.samples!==Q.aa&&(this.rt.samples=Q.aa,this.rt.dispose());this.rt.setSize(r,i);')
  if (!potong) return kode

  // 3. Ujung jalan raya (sumbu z) ditutup kabut 44-62 m; yang lebih jauh dari 64 m tidak digambar. Arah rel (sumbu x) tidak disentuh,
  //    supaya kereta tetap terlihat dari jauh. Kabut tidak muncul di dekat kamera.
  ganti('varying float vFogDepth;', 'varying float vFogDepth; varying float vFogZ;', 2)
  ganti('vFogDepth = - mvPosition.z;', 'vFogDepth = - mvPosition.z; vFogZ = dot( viewMatrix[ 2 ].xyz, mvPosition.xyz - viewMatrix[ 3 ].xyz );')
  ganti('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );', `float kabutUjung = smoothstep( 44., 62., abs( vFogZ ) ) * smoothstep( 8., 30., vFogDepth );
	#ifdef OPAQUE
		fogFactor = max( fogFactor, kabutUjung );
	#else
		gl_FragColor.a *= 1. - kabutUjung;
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
	#ifdef KACA
		gl_FragColor.rgb *= 1. - kabutUjung;
	#endif`)
  ganti('`#include <opaque_fragment>`,`{ vec3 rfl=', '`#include <opaque_fragment>`,`\n#define KACA\n{ vec3 rfl=')
  // Benda utuh (kendaraan, orang, gabungan) di balik kabut.
  ganti('s.copy(t).applyMatrix4(this.matrixWorld);let a=s.center.distanceTo(o);', 's.copy(t).applyMatrix4(this.matrixWorld);if(Math.abs(s.center.z)-s.radius>64)return!1;let a=s.center.distanceTo(o);')
  // Isi gabungan dan bangunan jauh: bagian di balik kabut tidak ikut dibuat.
  ganti('i.copy(s.boundingSphere.center).applyMatrix4(o.fromArray(t));', 'i.copy(s.boundingSphere.center).applyMatrix4(o.fromArray(t));if(Math.abs(i.z)-s.boundingSphere.radius*o.getMaxScaleOnAxis()>64)return e.isInstancedMesh||(e.layers.mask=0);')
  ganti('c.index&&e.D.forEach((e,r)=>{', 'c.index&&e.D.forEach((e,r)=>{if(Math.abs(e.m.elements[14])>68)return;')
  // Cahaya toko di trotoar aslinya kebal kabut, jadi tampak sebagai garis putih di ujung jalan pada malam hari.
  ganti('polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!1}', 'polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}', 2)
  // Jalur kendaraan dibiarkan seperti aslinya: yang di balik kabut sudah tidak digambar, jadi memendekkannya tidak menghemat gambar.
  // Pemain berhenti sebelum kabut; kampung di sisi timur (x di atas 43) tetap bisa didatangi.
  ganti('(Math.abs(e)>60||Math.abs(n)>60)&&', 'Math.abs(n)>38&&e<43||(Math.abs(e)>60||Math.abs(n)>60)&&')
  return kode
}
