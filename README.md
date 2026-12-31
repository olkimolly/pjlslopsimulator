# PJL Slop Simulator: optimasi HP

Eksperimen supaya [PJL Slop Simulator](https://olkimolly.github.io/pjlslopsimulator/) buatan **olkimolly** lebih stabil di HP kelas bawah. Bukan versi resmi.

- `hp-ringan/`: tempelan untuk paket ringan resmi. Isinya kabut di ujung jalan, bahan lebih murah, serta pilihan Batas FPS dan Anti-aliasing di Pengaturan.
- `PRD.md`: target, hasil ukur di HP asli, dan langkah berikutnya. Bagian 9 khusus HP; bagian lain mencatat versi PC, yang kodenya tidak ada di sini.

## Menjalankan

Aset dan kode asli game **tidak disertakan**, karena game ini tidak mencantumkan lisensi. `hp-ringan/` memerlukan salinan paket ringan resmi di `hp-ringan/asal/` dengan berkas `assets/index-DgpOG44F.js`. Versi lain ditolak karena tempelannya harus cocok persis.

```
cd hp-ringan
npm run hp
```

Buka alamat Wi-Fi yang tampil dari HP. Tambahkan `?ukur` untuk mengukur FPS.
