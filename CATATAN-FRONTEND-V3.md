# Catatan perubahan frontend v3

Hanya tampilan yang diubah. API, database, dan logika bisnis tidak disentuh. Palet warna tidak berubah.

## File baru
- `src/components/Ikon.jsx` : ikon garis kecil (warna mengikuti teks sekitarnya).

## File yang diubah
- `src/app/globals.css` : lapisan "v3" ditambahkan di bagian paling bawah (file lama tidak dihapus).
- `src/components/Shell.jsx` : dock navigasi bawah untuk HP.
- `src/components/Motion.jsx` : label sel tabel otomatis, tab yang diketuk bergeser ke tengah.
- `src/components/Pesanan.jsx` : pelacak tahap pesanan di tiap kartu pesanan.
- `src/app/admin/page.jsx` : kepala dashboard, ringkasan yang bisa diketuk, tab ber-ikon, pratinjau gambar tanpa gaya inline.
- `src/app/mitra/page.jsx` : kepala dashboard, ringkasan, tab ber-ikon.

## Cara mencoba
`npm run demo`, lalu login sebagai admin / mitra / pembeli (lihat README) dan buka lewat HP atau lebar layar < 700px.

## Putaran animasi (v4)
- `src/app/layout.jsx` : tirai tenda saat pertama masuk (sekali per sesi, dilewati bila "kurangi gerakan" aktif).
- `src/components/Motion.jsx` : tilt 3D kartu produk dan percikan warna saat produk masuk keranjang.
- `src/app/globals.css` : lapisan "v4" di paling bawah (gerak pegas, tenda yang bergerak, cincin warna pada pencarian, parallax scroll, napas pada keranjang).

## Putaran "canggih" (v5)
- Garis belang tenda di hero dan kepala dashboard kembali diam (tidak bergeser).
- Indikator meluncur dengan pegas antar tab dashboard dan antar menu dock HP.
- Penunjuk kursor halus yang membesar di atas tombol dan kartu (hanya mouse/trackpad).
- Cincin warna berputar di tepi kartu produk saat disorot; kilau sekali lewat di judul hero.

## Putaran "lapak buka" (v6): lebih hidup, jauh lebih ringan
- Beranda punya satu adegan pembuka: tirai naik, tenda tergulung turun, papan berayun, dagangan ditata di meja. Hanya sekali per kunjungan; kembali ke katalog tidak mengulangnya.
- Sesudah itu gerak hanya menjawab tindakan: foto produk terbang ke keranjang, angka jumlah bergulir naik/turun, kartu bergeser saat katalog disaring, garis pelacak pesanan mengalir dari kiri, denah membidik tenant yang dicari.
- Peragaan di hero: tiap ada yang terjual, satu jeruk melompat. Peragaan dan teks berjalan berhenti saat hero di luar layar.
- Dihapus karena berat: sekitar 30 animasi tanpa henti di beranda, blur saat foto muncul, cincin warna yang berputar terus, denyut box-shadow, dan backdrop-filter pada label kategori, kartu pencarian, latar modal, serta header/dock HP.
- Aturan untuk animasi baru: utamakan transform/opacity, jangan memakai `infinite` untuk hiasan, dan taruh di dalam `prefers-reduced-motion:no-preference`.

## Putaran "jalan bazar" (v7)
- `src/components/Bazar.jsx` (baru): hero berisi deretan lapak, satu per kategori (5 kategori dengan produk terbanyak). Mengetuk lapak menyaring katalog. Pembeli berjalan ke lapak yang disorot atau dipilih.
- Gambar dagangan dipilih dari nama kategori di `DAGANGAN`; kategori yang tidak dikenal memakai gambar umum.
- Peragaan stok dan rekap pindah dari hero ke ajakan mitra.
- Harga memakai bentuk label gantung (`.tag`), kartu lapak menonjolkan nomor tenant, cara belanja menjadi satu rute di samping denah, dan denah memakai palet LapaKWU.
- Denah di beranda menandai tenant dari lapak yang sedang dipilih.
- Dihapus: teks berjalan, gradasi dan butiran di hero, angka ringkasan, cincin warna pada kartu, kilau judul.
