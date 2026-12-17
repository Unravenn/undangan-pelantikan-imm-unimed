# Riwayat Pembuatan & Perubahan Website Undangan Pelantikan

**Acara:** Pelantikan PK IMM K.H. Ahmad Dahlan FMIPA UNIMED (Periode Amaliyah 2026–2027)  
**Repository:** `https://github.com/Unravenn/undangan-pelantikan-imm-unimed` (`main`)

---

## 1. Kondisi Awal Proyek
- Proyek awalnya berada di dalam subfolder `undangan-imm-unimed/` (bukan di root), sehingga belum siap langsung di-deploy ke Vercel/Netlify tanpa pengaturan Root Directory.
- Tampilan awal masih berupa template statis sederhana (font bawaan sistem, warna merah-kuning standar, tanpa galeri foto, tanpa logo, dan tanpa audio).
- Jadwal awal masih tertulis Sabtu, 19 Desember 2026 pukul 08.30 WIB di Aula Gedung FMIPA UNIMED.
- Backend RSVP sudah disiapkan lewat `google-apps-script.js` dan `daftar-tamu.csv` (47 instansi tamu undangan), dengan `apiUrl` masih placeholder.

---

## 2. Tahap Awal Pengembangan & Push Perdana (`7a70230` — 29 Nov 2026, 16:49)
- **Penataan Root & Git**:
  - Memindahkan seluruh isi `undangan-imm-unimed/` ke folder root agar langsung terbaca oleh Vercel/Netlify.
  - Menambahkan `.gitignore` dan menginisialisasi repository Git pada branch `main`.
- **Perombakan Desain & Tipografi**:
  - Mengubah tampilan ke tema maroon tua, emas antik, dan ivory dengan font **Cormorant Garamond** & **Plus Jakarta Sans**.
  - Menambahkan motif latar belakang **Batik Kawung** berbasis SVG ringan di `style.css`.
  - Memusatkan posisi konten sampul agar seimbang secara vertikal.
- **Logo & Aset Media**:
  - Memasang 3 logo sejajar (UNIMED di kiri, IMM di tengah, PK IMM K.H. Ahmad Dahlan di kanan) pada sampul depan maupun bagian atas kartu sambutan.
  - Memasukkan 4 foto dokumentasi kegiatan (`galeri-1.jpeg` s.d. `galeri-4.jpg`) dengan galeri interaktif (*swipe*, thumbnail 4 kolom, rotasi otomatis, dan pratinjau *lightbox*).
  - Memasang audio latar awal (*Hymne IMM*) dengan tombol kontrol mengambang serta dukungan putar otomatis dari halaman sampul.
- **Konten, Jadwal & Personalisasi**:
  - Memperbarui jadwal ke **Ahad, 6 Desember 2026 pukul 09.00 WIB – Selesai** beserta tombol **Buka Maps**, **Salin Alamat**, dan **Simpan Kalender**.
  - Memasukkan susunan **19 pengurus BPH P.A. 2026–2027** (Kelompok Ketua, Sekretaris, dan Bendahara) sesuai urutan lampiran SK.
  - Membuat kalimat sambutan berubah otomatis sesuai kategori penerima pada parameter link `?to=...` (PC IMM, Senior/Alumni, Komisariat IMM, atau Ormawa/HMJ/UKM).

---

## 3. Optimasi Performa (`5476489` — 29 Nov 2026, 16:59)
- Menghapus `background-attachment: fixed` dan `backdrop-filter: blur(...)` dari kartu agar proses *scroll* jauh lebih ringan di HP maupun laptop.
- Mengompresi ukuran gambar aset:
  - `logo-komisariat.png`: `629 KB` → `46 KB`
  - `logo-unimed.png`: `260 KB` → `61 KB`
  - `logo-imm.png`: `77 KB` → `25 KB`
  - Keempat foto galeri dikonversi ke *progressive JPEG* (`150–198 KB`).
- Mengubah audio menjadi `preload="metadata"` supaya halaman terbuka lebih cepat.

---

## 4. Generator Link Custom Panitia (`36f297a` — 29 Nov 2026, 17:05)
- Menambahkan halaman khusus panitia di `buat-link.html` (terpisah dari `index.html`).
- Fitur: deteksi domain otomatis, input nama penerima bebas atau pilih dari 47 daftar tamu, pratinjau link `?to=...`, format pesan WhatsApp siap kirim, tombol **Salin Link**, **Salin Pesan + Link**, **Kirim via WhatsApp**, dan **Salin Semua Link**.

---

## 5. Pergantian Audio ke Mars Muhammadiyah (`8819e8a` & `b6a7cc1` — 29 Nov 2026, 18:57–18:58)
- Mengganti file audio latar menjadi instrumen **Mars Muhammadiyah** (`assets/musik.mp3`).
- Memperbarui label tombol musik menjadi **Mars** / **Putar Mars**.
- Menambahkan parameter `?v=2` pada `<audio src="assets/musik.mp3?v=2">` untuk menghindari cache audio lama di browser.

---

## 6. Animasi Scroll 3D & Koreksi Judul BPH (`8aa38ad` & `f8492c2` — 30 Nov 2026)
- **`8aa38ad` (01:34)**: Menambahkan garis progres scroll emas di bagian atas layar, tombol **Kembali ke Atas**, serta animasi masuk 3D (*perspective tilt*) dan *stagger* saat halaman digulir.
- **`f8492c2` (16:50)**: Memperbaiki judul bagian susunan kepengurusan di `index.html` menjadi **Badan Pimpinan Harian PK IMM K.H. Ahmad Dahlan Universitas Negeri Medan P.A. 2026–2027**.

---

## 7. Pembaruan Lokasi ke Aula Disporasu & Penambahan BPO (`6bf15c9` – `3f56f79` — 02 Des 2026)
- **`6bf15c9` (07:05)**: Memindahkan lokasi acara dari Aula BPSDM Sumut ke **Aula Disporasu** pada `index.html`, `script.js`, dan `buat-link.html`.
- **`2c38521` & `d1f2a99` (07:17–07:21)**: Memperbarui detail alamat menjadi `Jl. Williem Iskandar No. 9, Kenangan Baru, Kab. Deli Serdang` dan tautan Google Maps ke `https://share.google/zyBsB3GfYquEoN7w5`.
- **`3f56f79` (19:44)**: Menambahkan 5 pengurus **BPO** (Organisasi, Kader, IMMawati, Ekowir, Medkom) ke dalam `BPH_GROUPS` di `script.js`.
