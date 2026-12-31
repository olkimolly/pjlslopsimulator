# PRD: PJL Slop Simulator versi ringan dan mobile

Status: sedang dikerjakan, status terakhir di bagian 9.2 (HP) dan 8 (PC). Keputusan: tetap web. Tanggal: 31 Desember 2026. Dasar: v1.3 (`PJLSlopSimulator-v1.3.html`).

## 1. Tujuan

Game bisa dimainkan dengan lancar di HP kelas menengah lewat browser, dengan kontrol sentuh, tanpa menurunkan mutu versi PC.

**Perangkat acuan:** Android RAM 6 GB (Chrome) dan iPhone 12 ke atas (Safari), posisi mendatar.

## 2. Kondisi sekarang

Diukur di RTX 3050 Laptop dengan Chrome headless. Belum pernah diuji di HP.

| Hal | Hasil ukur v1.3 |
|---|---|
| Ukuran file | 291 MB, satu HTML |
| Waktu muat | 23,5 detik |
| Memori JavaScript | sekitar 1,8 GB |
| Segitiga per frame | 9 sampai 10 juta di semua mutu |
| Draw call per frame | sekitar 1.500 |
| Memori tekstur GPU | sekitar 880 MB (perkiraan: RGBA + mipmap) |
| Waktu CPU per frame | gambar 21 ms, simulasi 0,2 ms |
| Kontrol sentuh | tidak aktif: teksnya ada, tetapi penanda `sentuh` selalu `false` |

Kesimpulan:

- Beban ada di **penggambaran dan aset**, bukan di logika permainan. Logika tidak perlu ditulis ulang.
- Mutu "Ringan" hanya menurunkan resolusi dan efek. Jumlah segitiganya hampir tetap.
- Dengan memori sebesar ini, tab browser di HP kemungkinan besar ditutup paksa oleh sistem.

## 3. Target

| Hal | v1.3 | Target HP | Target PC |
|---|---|---|---|
| Unduhan awal | 291 MB | maks. 40 MB | maks. 100 MB |
| Siap dimainkan (Wi-Fi 50 Mbps) | - | maks. 20 detik | maks. 15 detik |
| Memori JavaScript | 1,8 GB | maks. 400 MB | maks. 900 MB |
| Memori tekstur GPU | 880 MB | maks. 200 MB | maks. 880 MB |
| Segitiga per frame | 10 juta | maks. 800 ribu | maks. 5 juta |
| Draw call | 1.500 | maks. 300 | maks. 1.000 |
| FPS | 53 di RTX 3050 | stabil 30 | stabil 60 di RTX 3050 |

Target ini adalah sasaran, bukan hasil. Angka HP disesuaikan setelah uji pertama di perangkat asli.

## 4. Yang dioptimalkan

### P0: wajib

**A1. Aset dipisah dari HTML.** Model, tekstur, dan suara menjadi file biasa yang diunduh sesuai kebutuhan. Data base64 menambah ukuran sekitar 33% dan ikut memenuhi memori.

**A2. Model dikompresi dan disederhanakan.** Uji coba pada 6 model (2 bangunan, 2 kereta, 1 orang, 1 mobil):

| Perlakuan | Ukuran | Segitiga |
|---|---|---|
| Asli | 30,2 MB | 1.439 ribu |
| Kompresi Meshopt saja (untuk PC) | 9,3 MB (31%) | tetap |
| Disederhanakan + Meshopt (untuk HP) | 4,7 MB (16%) | 478 ribu (33%) |

Bila rasionya sama untuk semua model, 188 MB menjadi sekitar 58 MB (PC) dan 30 MB (HP). Tampilan model hasil penyederhanaan belum diperiksa. Penyederhanaan ini saja belum mencapai target 800 ribu, jadi A3 dan A4 tetap wajib.

**A3. Kurangi benda berulang.** Sumber beban yang terukur:

- Dua kelompok benda berulang masing-masing 200 buah: 602 ribu dan 227 ribu segitiga
- Warung 224 ribu dan gerobak 187 ribu segitiga, masing-masing untuk satu bagian model
- Tanaman 1.764 sampai 12.902 segitiga per buah, dengan puluhan salinan

Untuk HP: versi sederhana untuk benda jauh, dan jumlah rumput serta batu dikurangi.

**A4. Mutu "HP" yang benar-benar ringan.**

- Bayangan 1024, diperbarui lebih jarang
- Pantulan genangan, AO, dan cahaya volumetrik dimatikan
- MSAA dimatikan atau 2x (sekarang selalu 4x)
- Resolusi menyesuaikan otomatis agar FPS tetap stabil
- Lampu dinamis dikurangi dari 11

**A5. Tekstur diperkecil.** Maksimal 1024 px untuk HP (sekarang ada yang 4096 dan 6144). KTX2 hanya dipakai bila target 200 MB belum tercapai.

**A6. Kereta dimuat saat dibutuhkan.** Sekarang semua jenis kereta disiapkan di awal. Untuk HP, muat hanya kereta yang ada di dinas terpilih.

**B1. Kontrol sentuh.** Mengikuti teks bantuan yang sudah ada di game:

| Aksi | Kontrol |
|---|---|
| Berjalan, berlari | geser jari di sisi kiri |
| Melihat | geser jari di sisi kanan |
| Tombol panel, telepon, buku, pintu | ketuk bendanya |
| Henti darurat | sentuh dan tahan HT |
| Mendorong, semboyan, karet gelang | tombol di layar, muncul saat relevan |
| Angkat atau turunkan palang per sisi (numpad) | tombol tahan di dalam pos |
| Jadwal, jeda | tombol di pojok layar |

**B2. Tampilan HP.** Posisi mendatar, tombol minimal 44 px, aman dari poni layar, dan ada pesan "putar HP" saat tegak.

**B3. Siklus hidup browser HP.** Jeda otomatis saat pindah aplikasi, suara aktif setelah sentuhan pertama, dan muncul pesan bila konteks WebGL hilang.

**C1. Perbaikan bug.**

1. Data simpanan rusak tidak lagi membuat game macet di layar muat.
2. Menghentikan kereta saat ada kendaraan terjebak di rel tidak lagi dihukum.
3. Permintaan ke folder `rekaman/` yang tidak ada dihapus.
4. Pesan gagal muat yang usang diperbaiki.

### P1: setelah P0 stabil

- Bisa dipasang ke layar utama dan dimainkan offline (PWA)
- Pilihan mutu otomatis saat pertama dibuka
- Hukuman Dinas penuh ditinjau: kereta lewat saat palang terbuka hanya memotong sekitar 6 poin

### Tidak dikerjakan

Aplikasi Play Store/App Store, multiplayer, level atau kereta baru, dan penggantian mesin Three.js.

## 5. Syarat lulus

- [ ] Dinas Hari 1 Pagi selesai di kedua HP acuan hanya dengan sentuhan
- [ ] Bermain 20 menit di HP tanpa tab tertutup, FPS rata-rata minimal 30
- [ ] Semua target di bagian 3 diukur dan dicatat, termasuk yang tidak tercapai
- [ ] Data simpanan v1.3 di alamat yang sama tetap terbaca
- [ ] Versi PC dibandingkan lewat screenshot: siang, malam, hujan, kereta lewat
- [ ] Keempat bug di C1 punya uji otomatis

## 6. Tahapan

1. **(Selesai)** **Ekstrak aset dan skrip build.** Hasil: game yang sama, tetapi asetnya terpisah.
2. **(Selesai)** **Kompresi model dan tekstur.** Hasil: tabel ukuran dan perbandingan gambar.
3. **Mutu HP** (A3 sampai A6). **Sedang di sini.**
4. **Kontrol sentuh dan tampilan HP** (B1 sampai B3).
5. **Perbaikan bug, lalu uji di HP asli.**

Setelah tahap 3, coba dulu di HP sebelum lanjut. Bila masih jauh dari target, cakupan dibahas ulang.

## 7. Risiko dan keputusan

| Hal | Dampak |
|---|---|
| **Kode sumber.** Yang ada hanya hasil build yang dipadatkan | Tanpa sumber, perubahan ditempel ke kode padat: lebih rapuh dan sulit dirawat |
| **Izin.** Kredit menyebut olkimolly sebagai pencetus game; izin mengubah game tidak saya temukan di Kredit | Bila bukan milik sendiri, minta izin sebelum menyebarkan |
| **Lisensi suara.** Suara petugas CC BY-NC, rekaman hewan CC BY-SA | Game tidak boleh dijual, dan halaman Kredit harus tetap ada |
| **Cara membuka.** File terpisah tidak bisa dibuka dengan klik dua kali | Game perlu di-hosting. Simpanan v1.3 dari file lokal tidak ikut pindah |
| **Memori iPhone.** Batas tab Safari ketat | Target memori bisa perlu diturunkan lagi |

Yang perlu diputuskan:

1. Apakah kode sumber asli tersedia?
2. Apakah versi HP boleh di-hosting, atau harus tetap satu file offline?

## 8. Status dan cara melanjutkan (31 Desember 2026)

> Bagian ini tentang `build-ulang/` dan kini hanya berlaku untuk versi PC. Pekerjaan HP pindah ke `hp-ringan/`, lihat bagian 9.

| Bagian | Status |
|---|---|
| A1 aset dipisah | Selesai: `build-ulang/`, `npm run build` lalu `npm run dev` |
| A2 kompresi model | Selesai: 188,5 MB menjadi 31,9 MB (PC) dan 24,2 MB (HP) |
| A5 tekstur HP | Selesai: 20,8 MB menjadi 4,7 MB. Memori GPU belum diukur ulang |
| A3 benda jauh disederhanakan (LOD) | Selesai: `lod.js`, `lod-kerja.js`, `sederhana.js` |
| A4 mutu ringan | Sebagian: MSAA 2x dan bayangan tiap dua frame di mutu Ringan |
| A6 kereta sesuai kebutuhan | Belum |
| B1, B2 sentuh dan tampilan HP | Selesai di HP tiruan (`uji/sentuh.py`), belum di HP asli. Palang per sisi (numpad) belum ada tombolnya |
| B3 siklus hidup browser | Jeda otomatis sudah ada; pesan saat konteks WebGL hilang belum |
| C1 bug | Nomor 4 selesai, nomor 1 sampai 3 belum |

**FPS nyata** (Dinas Hari 1 Pagi, di dalam pos, Chrome headless 1536x730, 4 detik per ukuran):

| Perangkat dan profil | Ringan sebelum | Ringan sesudah | Tinggi sebelum | Tinggi sesudah |
|---|---|---|---|---|
| Intel UHD, PC | 21,8 | 30,3 | 14,8 | 17,3 |
| Intel UHD, HP | 24,8 | 34,0 | 16,8 | 18,3 |
| RTX 3050, PC | 72,0 | 78,3 | 66,3 | 84,8 |

Segitiga per frame di mutu Ringan profil PC: 8,1 juta menjadi 2,0 juta. Gambar dibandingkan dengan LOD mati dan nyala di 24 sudut (siang dan malam) dan saat KRL lewat: setara.

Belum tercapai: target HP 800 ribu segitiga dan 300 draw call (sekarang sekitar 1.250), memori JavaScript 400 MB. Belum diuji di HP asli.

**Urutan saat lanjut:**

1. Coba di HP asli lewat Wi-Fi: `npm run hp`, lalu buka alamat yang tampil.
2. Gabungkan draw call. Ini beban terbesar berikutnya.
3. A6, lalu sisa B1 dan B3.
4. Bug C1 nomor 1 sampai 3.

Skrip uji ada di `build-ulang/uji/`. Ukur FPS satu per satu, jangan paralel. Versi sebelum LOD disimpan di `build-ulang/dist-teruji/`.

## 9. Perubahan arah (31 Desember 2026)

- `PJLSlopSimulator-v1.3.html` adalah versi kualitas penuh untuk PC. Versi web resmi (`pjlslopsimulator.pages.dev`) punya paket ringan 34 MB untuk HP. Pekerjaan HP sekarang memakai paket ringan itu, di `hp-ringan/`. `build-ulang/hp.html` tidak dilanjutkan.
- Target: HP entry level (itel milik pengguna, sekarang belasan FPS) stabil 25-30 FPS dengan gambar tetap jelas. Diperbarui di 9.2: FPS rata lebih penting, 20 FPS stabil diterima sebagai cadangan.
- Izin: game ini tidak mencantumkan lisensi. MIT di halaman Kredit hanya untuk Three.js; suara petugas CC BY-NC. `hp-ringan/` hanya salinan lokal, jangan dibagikan sebelum ada izin olkimolly.
- vivo X70 Pro (Mali-G77), `build-ulang/hp.html`: 36,8 FPS selama 5 detik, lalu waktu per frame naik dari 74,8 ke 166,2 ms dalam sekitar satu menit. Versi resmi ringan sekitar 40 FPS menurut pengguna.
- Adegan sama di GPU Intel, HP kita dibanding resmi ringan: 648x294 tanpa MSAA dan 1.008 perintah gambar, dibanding 1322x600 MSAA 4x dan 660 perintah; waktu per frame sama (21,7 dan 21,3 ms).
- Versi resmi sudah menurunkan mutu otomatis di bawah 28 FPS (resolusi sampai 54%, `UJI.hemat.ambang` sampai 3).
- (Sudah dilakukan, hasil di 9.1) `cd hp-ringan && npm run hp`, buka `/?ukur` di itel dan vivo, baca `hp-ringan/hasil/*.json`, lalu pilih pangkasan berdasarkan `hematPersen`.

### 9.1 Hasil ukur HP asli dan tempelan pertama (`hp-ringan/ringan.js`)

- itel (Mali-G52 MC2), kode resmi: 12-17 FPS dengan mutu otomatis sudah mentok (709x324, ambang 3). Penghematan per percobaan: tanpa benda biasa 49%, bahan polos 42%, segitiga hampir nol 32%, resolusi setengah 23%, MSAA mati 16%, tanpa salinan 11%, bayangan tidak diperbarui 7%, pendar 2%.
- vivo X70 Pro (Mali-G77), kode resmi: 35-39 FPS; uji per pangkasannya terlalu berisik untuk dipakai.
- Tempelan: (1) bahan polos digabung lewat warna, kekasaran, dan logam per titik; (2) pantulan langit disederhanakan; (3) ujung jalan raya berkabut 50-74 m, benda di atas 76 m tidak digambar, pemain berhenti di z = 38 m. Arah rel tidak dipotong.
- Tanpa lalu lintas, dari pos: perintah gambar 481 menjadi 374, bahan 268 menjadi 183. Efeknya di HP asli belum diukur.
- Alamat: `/` tempelan, `/?panjang` tanpa potongan jalan, `/?asli` kode resmi; tambahkan `&ukur` untuk mengukur. Uji: `uji-gambar.py`, `uji-main.py` (jalankan satu per satu).
- Hasil itel dengan tempelan (31 Des, 23.09): perintah gambar sekitar 550 menjadi 400, tetapi FPS tetap 14-15 (kode resmi 12-17). Batasnya GPU, bukan jumlah perintah gambar.
- Koreksi: uji "bahan polos" (42-45%) menyesatkan karena kaca ikut jadi buram dan menutupi benda di luar.
- `ukur.js` sekarang menguji kelompok benda (batu rel, pohon, bangunan jauh, gabungan, kendaraan, benda tembus) dan bahan murah (`MURAH`, `MURAH2`, `MURAH3` di `ringan.js`). Pemakaiannya di game ada di 9.2. `&lengkap` menambahkan uji lama.

### 9.2 FPS stabil dan kabut (31 Desember 2026, malam)

- Arah pengguna: FPS stabil lebih penting daripada FPS tinggi.
- itel dengan tempelan, ukuran terakhir: 14,1 sampai 19,7 FPS (sebelum perubahan di bawah ini).
- Kabut ujung jalan sekarang 44-62 m, benda di atas 64 m tidak digambar (menggantikan angka di 9.1). Kaca, lampu, dan cahaya toko di trotoar ikut memudar.
- Kendaraan di balik kabut tidak digambar. Jalurnya dibiarkan seperti asli: memendekkannya tidak menghemat gambar. Dugaan bahwa jalur pendek menambah kecelakaan tidak terbukti (contoh terlalu sedikit).
- FPS dikunci 30; turun ke 20 bila mutu sudah mentok dan tetap di bawah 25 FPS. Mutu dan kunci terakhir disimpan (`Q.tangga`), jadi pembukaan kedua langsung memakainya.
- Bila kuncinya 20, pembukaan berikutnya memakai bahan kusam (`MURAH` sampai `MURAH3`): benda kehilangan kilau. Di itel uji ini menghemat sekitar 10% waktu per frame.
- Menu Pengaturan punya pilihan Anti-aliasing (Mati, 2x, 4x) di bawah Tampilkan FPS. Bawaannya 4x seperti versi resmi. Uji: `uji-aa.py`.
- Batas FPS juga bisa dipilih (Otomatis, 20, 30, 60; bawaan Otomatis). Mengganti mutu, batas FPS, atau anti-aliasing saat main mengembalikan resolusi penuh dan mengulang pencarian mutu tanpa muat ulang. Yang masih perlu muat ulang: bahan kusam dan benda kecil yang sudah disembunyikan. Di layar 144 Hz batas 60 menjadi 48, supaya jarak antar-frame rata.
- Memuat ulang di tab yang sama bisa kehabisan memori grafis di laptop pengguna; versi resmi juga begitu. Dugaan: drive C penuh sehingga pagefile tidak bisa membesar.
- Lulus di laptop: `uji-main.py`, `uji-kabut.py`, `uji-hitam.py`, `uji-fps.py`, `uji-gambar.py` (malam). **Belum diuji di HP asli.**
- Uji butuh ruang: drive C laptop hampir penuh dan sempat membuat game gagal dimuat ("Failed to fetch"). Setel `TEMP` dan `TMP` ke `D:\pjlsimulator\uji-sementara\temp` sebelum menjalankan uji.

**Urutan saat lanjut:**

1. Main di itel lewat `http://<alamat laptop>:8360/`, tutup, buka lagi, lalu jalankan `/?ukur` dan baca `hp-ringan/hasil/*.json`. Ulangi di vivo.
2. Bila itel belum rata di 20 FPS, pilih pangkasan berikutnya dari `hematPersen` HP asli.
3. Cek apakah bahan kusam masih cukup bagus menurut pengguna.
4. Minta izin olkimolly sebelum `hp-ringan/` dibagikan.
