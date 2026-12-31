// npm run hp: menyajikan salinan lokal versi ringan di jaringan WiFi. ?ukur menyalakan pengukur, ?asli memakai kode resmi tanpa tempelan, ?panjang tanpa potongan jalan.
import { createServer } from 'node:http'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { networkInterfaces } from 'node:os'
import { join, extname, sep } from 'node:path'
import { ringan } from './ringan.js'
const SINI = import.meta.dirname, ASAL = join(SINI, 'asal'), PORT = +process.env.PORT || 8360
const JENIS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' }
const KODE = '/assets/index-DgpOG44F.js', ISI = await readFile(join(ASAL, KODE), 'utf8'), VERSI = { asli: ISI, panjang: ringan(ISI, false), '': ringan(ISI) }
createServer(async (q, r) => {
  try {
    const u = new URL(q.url, 'http://x'), jalur = decodeURIComponent(u.pathname)
    if (q.method === 'POST' && jalur === '/hasil-ukur') {
      let isi = ''
      for await (const b of q) if ((isi += b).length > 30000) throw 0
      JSON.parse(isi)
      const nama = `${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}.json`
      await mkdir(join(SINI, 'hasil'), { recursive: true })
      await writeFile(join(SINI, 'hasil', nama), isi)
      console.log('Hasil ukur diterima: hasil/' + nama)
      return r.end('ok')
    }
    const f = jalur === '/ukur.js' ? join(SINI, 'ukur.js') : join(ASAL, jalur === '/' ? 'index.html' : jalur)
    if (jalur !== '/ukur.js' && !f.startsWith(ASAL + sep)) throw 0
    let b = await readFile(f)
    // Statistik pengunjung pemilik situs tidak ikut dijalankan dari salinan lokal.
    if (jalur === '/') b = String(b).replace(/<script defer src='https:\/\/static\.cloudflareinsights[^>]*><\/script>/, '').replace('</body>', u.searchParams.has('ukur') ? '<script type="module" src="ukur.js"></script></body>' : '</body>')
    const versi = ['asli', 'panjang'].find(v => u.searchParams.has(v)) ?? ''
    if (jalur === '/' && versi) b = b.replace('.' + KODE, `.${KODE}?${versi}`)
    if (jalur === KODE) b = VERSI[versi]
    r.writeHead(200, { 'content-type': JENIS[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(b)
  } catch { r.writeHead(404).end('tidak ada') }
}).listen(PORT, '0.0.0.0', () => {
  for (const a of Object.values(networkInterfaces()).flat()) if (a.family === 'IPv4' && !a.internal) console.log(`http://${a.address}:${PORT}/?ukur`)
})
