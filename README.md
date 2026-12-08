# Web Ulang Tahun Spesial — Audy Crista Pramesti

Website ucapan ulang tahun interaktif yang dilengkapi:
- **Halaman Index (`Beranda`)** dengan **Tombol Love** bertuliskan **Audy Crista Pramesti**.
- **Navigasi Selanjutnya (`Galeri Foto`)** dengan foto-foto yang otomatis berubah-ubah (*Fade & Zoom*, *Slide Halus*, *Kartu Polaroid*), lengkap dengan tombol Next/Prev, grid Polaroid, dan tampilan layar penuh.
- **Fitur Musik** yang langsung aktif dengan melodi *Music Box* ulang tahun bawaan, serta dukungan untuk memilih file lagu `.mp3` / `.wav` / `.m4a` sendiri.
- **Halaman `Ucapan`** berisi surat ucapan dan lilin kue ulang tahun interaktif yang bisa ditiup.

## Cara Menggunakan
1. Buka `index.html` langsung di browser (Chrome/Edge/Firefox).
2. Klik **Tombol Love ("Audy Crista Pramesti")** untuk memutar musik dan masuk ke galeri foto yang berubah-ubah otomatis.

## Cara Mengganti Foto & Lagu
- **Lagu di Pemutar Musik**: Klik tombol **Pilih Lagu** di pemutar musik bagian bawah untuk memilih file `.mp3` / `.wav` / `.m4a` dari perangkat.
- **Foto & Ucapan di Folder**:
  1. Taruh foto-fotomu di dalam folder `assets/photos/`.
  2. Ubah daftar `DEFAULT_PHOTOS` (untuk slideshow) dan `POLAROID_PHOTOS` (untuk polaroid tersendiri) di bagian paling atas file `app.js`.
  3. Untuk mengganti surat ucapan, edit teks di dalam `<div class="letter-body">` pada file `index.html`.
