# Undangan Pelantikan Digital - PK IMM K.H. Ahmad Dahlan FMIPA UNIMED

## Isi Paket File
1. `index.html` — Halaman utama undangan (ubah tanggal, jam, lokasi, dan link Google Maps di sini).
2. `style.css` — Tampilan visual maroon & emas.
3. `script.js` — Logika nama tamu, countdown, dan koneksi Google Sheets.
4. `google-apps-script.js` — Kode API yang ditempelkan di **Extensions -> Apps Script** pada Google Sheets.
5. `daftar-tamu.csv` — Daftar 47 undangan sementara siap impor ke tab `Daftar_Tamu` di Google Sheets.
6. `assets/` — Folder tempat menaruh `logo-imm.png` dan `musik.mp3`.

## Langkah Cepat Eksekusi
1. **Google Sheets:** Buat spreadsheet baru dengan 2 tab: `Daftar_Tamu` (impor `daftar-tamu.csv`) dan `Konfirmasi` (kolom: `Waktu`, `Instansi`, `Nama_Perwakilan`, `Status`).
2. **Apps Script:** Buka **Extensions -> Apps Script**, tempel isi file `google-apps-script.js`, lalu **Deploy -> New deployment -> Web app** (`Execute as: Me`, `Who has access: Anyone`). Salin URL `/exec`.
3. **Edit `script.js`:** Ganti `TEMPEL_URL_WEB_APP_DI_SINI` pada baris pertama dengan URL Web App Anda, lalu sesuaikan `targetWaktu` dengan jadwal pelantikan.
4. **Deploy ke Vercel:** Upload folder proyek ini ke GitHub, lalu impor repositorinya di `vercel.com` dan klik **Deploy**.
