// ?ukur: main 45 detik (FPS nyata), lalu uji tiap calon pangkasan berselang-seling dengan kondisi normal.
const tunggu = ms => new Promise(r => setTimeout(r, ms)), bulat = x => +x.toFixed(1)
const tengah = a => { const b = [...a].sort((x, y) => x - y); return b[b.length >> 1] }
const layar = Object.assign(document.createElement('pre'), { id: 'ukur' })
layar.style.cssText = 'position:fixed;inset:0;z-index:99;margin:0;padding:12px;overflow:auto;background:#000c;color:#fff;font:13px/1.35 monospace;white-space:pre-wrap'

async function ukur() {
  const U = window.UJI, P = U.pasca, gl = U.r.getContext(), px = new Uint8Array(4), I = U.r.info.render, hasil = { versi: location.search, tersembunyi: false }
  document.addEventListener('visibilitychange', () => { hasil.tersembunyi = true })
  const e = gl.getExtension('WEBGL_debug_renderer_info')
  hasil.gpu = gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)
  hasil.hp = { ua: navigator.userAgent, layar: innerWidth + 'x' + innerHeight, rapat: devicePixelRatio, inti: navigator.hardwareConcurrency, ram: navigator.deviceMemory, mutu: U.A.mutu, paket: U.A.dipakai }
  await U.mulaiShift(0)
  layar.style.cssText += ';inset:auto auto 0 0;background:#0008;pointer-events:none'
  layar.textContent = 'Mengukur FPS, jangan sentuh layar'
  let hitung = true
  const asli = new URLSearchParams(location.search).has('asli'), tangga = U.A.tangga
  hasil.tanggaAwal = tangga && { ...tangga }
  const f = e => { asli && window.__B?.push(e); hitung && requestAnimationFrame(f) }
  requestAnimationFrame(f)
  hasil.main = []
  for (let i = 0; i < 9; i++) {
    const B = window.__B = [], t = performance.now(); await tunggu(5000)
    const jeda = B.slice(1).map((x, i) => x - B[i]).sort((x, y) => x - y)
    hasil.main.push({ fps: bulat(B.length * 1000 / (performance.now() - t)), jedaTengah: bulat(tengah(jeda)), jeda95: bulat(jeda[Math.floor(jeda.length * .95)] ?? 0), kendaraan: U.lalin.k.length, gambar: P.rt.width + 'x' + P.rt.height, ambang: U.hemat.ambang, perintah: I.calls, ribuSegitiga: Math.round(I.triangles / 1e3) })
  }
  hitung = false
  window.__B = null
  hasil.tanggaAkhir = U.A.tangga
  U.tahan = true
  layar.textContent = 'Mencari beban terberat, sekitar 1 menit'
  await tunggu(300)
  let t = performance.now(); U.maju(1); hasil.simulasiMs = bulat((performance.now() - t) / 30)

  const bingkai = () => {
    const a = performance.now(); U.bingkai(); const c = performance.now() - a
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px)
    return [performance.now() - a, c, I.calls, I.triangles]
  }
  const semua = []
  U.scene.traverse(m => (m.isMesh || m.isPoints || m.isLine) && semua.push(m))
  const geo = [...new Set(semua.map(m => m.geometry))]
  const sembunyi = f => { let L; return [() => { L = semua.filter(f).map(m => [m, m.layers.mask]); L.forEach(([m]) => { m.layers.mask = 0 }) }, () => L.forEach(([m, k]) => { m.layers.mask = k })] }
  const ganti = (o, k, v) => { let a; return [() => { a = o[k]; o[k] = v }, () => { o[k] = a }] }
  const msaa = v => { const a = P.rt.samples; return [() => { P.rt.samples = v; P.rt.dispose() }, () => { P.rt.samples = a; P.rt.dispose() }] }
  const r0 = U.r.getPixelRatio(), rasio = r => P.ukur(innerWidth, innerHeight, r)
  const Polos = [...new Set(semua.flatMap(m => m.material))].find(m => m.type === 'MeshBasicMaterial')?.constructor
  let jarak
  const uji = {
    'tanpa pendar': ganti(P, 'bl', []),
    'penghalus tepi 2x': msaa(2),
    'penghalus tepi mati': msaa(0),
    'bayangan tidak diperbarui': ganti(U.r.shadowMap, 'autoUpdate', false),
    'posisi benda tidak dihitung ulang': ganti(U.scene, 'matrixWorldAutoUpdate', false),
    'resolusi setengah': [() => rasio(r0 / 2), () => rasio(r0)],
    'bahan polos': Polos && ganti(U.scene, 'overrideMaterial', new Polos()),
    'segitiga hampir nol': [() => { jarak = geo.map(g => g.drawRange.count); geo.forEach(g => { g.drawRange.count = 3 }) }, () => geo.forEach((g, i) => { g.drawRange.count = jarak[i] })],
    'tanpa orang': sembunyi(m => m.isSkinnedMesh),
    'tanpa salinan (pohon, batu, bangunan)': sembunyi(m => m.isInstancedMesh),
    'tanpa benda biasa': sembunyi(m => !m.isInstancedMesh && !m.isSkinnedMesh),
  }
  const murah = v => { const L = [...new Set(semua.flatMap(m => m.material))].filter(m => m.isMeshStandardMaterial), A = L.map(m => m.defines)
    const atur = f => L.forEach((m, i) => { m.defines = f(A[i]); m.version++ })
    return [() => atur(d => ({ ...d, MURAH: '', ...(v > 1 && { MURAH2: '' }), ...(v > 2 && { MURAH3: '' }) })), () => atur(d => d)] }
  const gabung = (...p) => [() => p.forEach(x => x[0]()), () => p.forEach(x => x[1]())]
  const kasar = n => ganti(U.hemat, 'bentuk', U.hemat.bentuk * n), tepi0 = msaa(0)
  if (!new URLSearchParams(location.search).has('lengkap')) for (const k of Object.keys(uji)) if (!['penghalus tepi mati', 'resolusi setengah'].includes(k)) delete uji[k]
  if (!new URLSearchParams(location.search).has('asli')) Object.assign(uji, {
    'bahan murah tanpa tonjolan': murah(2),
    'bahan kusam': murah(3),
    'tanpa batu rel': sembunyi(m => m.userData.rapat !== undefined),
    'tanpa pohon dan rumput': sembunyi(m => m.isInstancedMesh && /^al_/.test(m.material.name)),
    'tanpa bangunan jauh': sembunyi(m => m.name === 'jauh'),
    'tanpa benda gabungan': sembunyi(m => m.name === 'gabungan'),
    'tanpa kendaraan': sembunyi(m => { for (let y = m; y; y = y.parent) if (U.lalin.k.some(k => k.g === y)) return true }),
    'tanpa kaca dan benda tembus': sembunyi(m => m.material.transparent),
    'gabungan C: kusam + kasar + tepi mati': gabung(murah(3), kasar(2.5), tepi0),
  })
  const auto = U.r.shadowMap.autoUpdate
  U.r.shadowMap.autoUpdate = true
  for (let i = 0; i < 4; i++) bingkai()
  hasil.uji = {}
  for (const [nama, pasang] of Object.entries(uji)) {
    if (!pasang) continue
    layar.textContent = 'Menguji: ' + nama + '. Gambar boleh berubah sebentar.'
    await tunggu(50)
    const N = [], X = []
    pasang[0](); bingkai(); if (window.__potret) await window.__potret(nama); pasang[1](); bingkai()
    // Tiga pasangan normal-uji; dua frame pertama sesudah tiap pergantian dibuang.
    for (let k = 0; k < 3; k++) {
      bingkai(); bingkai(); N.push(bingkai(), bingkai())
      pasang[0](); bingkai(); bingkai(); X.push(bingkai(), bingkai()); pasang[1]()
      await tunggu(30)
    }
    const r = (a, i) => tengah(a.map(x => x[i]))
    hasil.uji[nama] = { normalMs: bulat(r(N, 0)), ms: bulat(r(X, 0)), hematPersen: Math.round(100 - 100 * r(X, 0) / r(N, 0)), cpuNormal: bulat(r(N, 1)), cpu: bulat(r(X, 1)), perintah: r(X, 2), ribuSegitiga: Math.round(r(X, 3) / 1e3) }
  }
  U.r.shadowMap.autoUpdate = auto
  U.tahan = false
  return hasil
}

document.body.append(layar)
layar.textContent = 'Memuat'
while (!window.UJI || document.querySelector('#muat')) await tunggu(200)
const Q = new URLSearchParams(location.search), VERSI = Q.has('asli') ? 'RESMI (asli)' : Q.has('panjang') ? 'BARU, jalan panjang' : 'BARU'
layar.textContent = 'Versi: ' + VERSI + '\n\nPosisikan HP mendatar, lalu ketuk layar untuk mulai mengukur (sekitar 2 menit).'
await new Promise(r => layar.addEventListener('click', r, { once: true }))
let hasil
try { hasil = await ukur() } catch (e) { hasil = { galat: String(e.stack || e) } }
const teks = JSON.stringify(hasil, null, 1)
const kirim = await fetch('hasil-ukur', { method: 'POST', body: teks }).then(r => r.ok, () => false)
layar.style.cssText += ';inset:0;background:#000c;pointer-events:auto'
layar.textContent = 'Versi: ' + VERSI + '\n' + (kirim ? 'Selesai. Hasil sudah terkirim ke laptop.' : 'Selesai, tapi gagal terkirim. Kirim tangkapan layar ini.') + '\n' + teks.replace(/[{}",]/g, '')
