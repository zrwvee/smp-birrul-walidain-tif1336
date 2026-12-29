# Pembaruan frontend SMP Birrul Walidain

Paket ini menggunakan React, React Router, Tailwind CSS, Vite, ikon Lucide dan font Plus Jakarta Sans lokal. Frontend memanggil API Django yang sudah berjalan. Tidak ada perubahan database.

## Pemasangan di Windows

1. Ekstrak ZIP ke folder sementara. Simpan perubahan lokal lebih dahulu. Bandingkan dengan versi Git jika ada perubahan setelah ZIP proyek pertama dibuat.
2. Salin folder frontend ke dalam smp-birrul-walidain sehingga isinya bergabung dengan frontend lama. Pilih Replace untuk file yang diperbarui. Pastikan tidak ada frontend/frontend. Pertahankan .env lokal, backend, dan .git.
3. Dari terminal PowerShell di folder utama proyek, jalankan perintah berikut. Gunakan Node.js 22.12 atau lebih baru.

```powershell
cd frontend
npm ci
npm run build
npm run dev
```

Buka alamat yang dicetak Vite. Untuk uji lokal, jalankan Django lokal sesuai .env. Untuk memakai API Render dari komputer lokal, origin lokal juga harus diizinkan dalam CORS Django. Jangan memasukkan kredensial database ke Vercel atau ke dalam variabel VITE_.

## Publikasi

Hentikan server lokal dengan Ctrl+C. Dari folder frontend jalankan perintah berikut.

```powershell
git add src public/sekolah index.html package.json package-lock.json vercel.json SUMBER-FOTO.md
git diff --cached --stat
git commit -m "Refresh school frontend and add photo gallery"
git push
```

Vercel menggunakan Root Directory frontend, Build Command npm run build, dan Output Directory dist. Pertahankan VITE_API_URL=https://smp-birrul-walidain-backend.onrender.com/api di Production. Jika deployment otomatis tidak aktif, deploy commit terbaru di Vercel. Periksa /galeri, /profil, dan /layanan dengan memuat ulang halaman.

## Perawatan

- Sumber tiap aset tercatat di frontend/SUMBER-FOTO.md. Pastikan izin publikasi mencakup foto siswa dan logo. Galeri bersifat statis. Untuk menambah foto, simpan file di public/sekolah dan ubah list pada src/pages/Galeri.jsx.
- Banner beranda ada di src/pages/HomePage.jsx. Tiga kelas unggulan dikenali melalui nama atau kode TCP, ICP, ITCP di src/components/Program.jsx. Entri lain dikelompokkan sebagai ekstrakurikuler. Jika menambah jenis layanan baru, sesuaikan kategori tersebut.
- Foto program dari API diutamakan bila tersedia. Berita hanya menggunakan sampul dari API agar foto kegiatan lain tidak disalahartikan sebagai dokumentasi berita.
- Supabase dan Render tetap memakai konfigurasi lama. Import data tidak perlu dijalankan lagi.
