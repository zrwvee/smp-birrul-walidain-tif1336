# SMP Birrul Walidain Muhammadiyah Sragen

Tugas 2 Pemrograman Web Berbasis Framework (TIF1336). Proyek kuliah ini memperkenalkan Amal Usaha Muhammadiyah bidang pendidikan di Kecamatan Sragen, Kabupaten Sragen, Jawa Tengah. Organisasi induknya Muhammadiyah. Situs resmi sekolah berada di [smpbirrulwalidainsragen.sch.id](https://smpbirrulwalidainsragen.sch.id/).

[Website proyek](https://smpbwmsragen.zwr.web.id/) · [Dashboard](https://smpbwmsragen.zwr.web.id/kelola) · [API](https://smp-birrul-walidain-backend.onrender.com/api/) · [Swagger](https://smp-birrul-walidain-backend.onrender.com/api/docs/) · [Admin Django](https://smp-birrul-walidain-backend.onrender.com/admin/)

## Tim dan kontribusi

| Nama | NIM | Kontribusi |
|---|---|---|
| Azwar Dipo Astuko | L200240173 | Mengurus izin dan sumber data sekolah, mengelola GitHub, memasang frontend di Vercel dan backend di Render, mengatur koneksi Supabase serta domain, dan menguji integrasi tampilan dengan API. |
| Gibran Alghifari Maulana Masli | L200240172 | | Mendesain dan membuat frontend dan menjalankan awal dengan local sebelum dideploy. |

Kode dasar berasal dari proyek SMP Birrul Walidain milik tim. Pemakaian ulang kode Tugas 1 dan sumbernya masih perlu dikonfirmasi. Tim menggunakan bantuan ChatGPT/Codex untuk pengembangan kode, penyiapan data, pengujian lokal dan dokumentasi. Kredensial akun demo staf disampaikan langsung kepada dosen secara terpisah.

## Data dan izin

Kepala sekolah, Ustad Jamil, memberikan izin tertulis untuk penggunaan logo sekolah dan publikasi foto siswa yang wajahnya dapat dikenali. Lembar izin bertanda tangan diserahkan terpisah melalui Google Classroom. Daftar pengurus, periode jabatan dan jam layanan belum diperoleh. Halaman profil menunggu data pengurus dari sekolah.

Impor awal memuat satu profil, tiga kelas unggulan, 12 ekstrakurikuler, enam berita dan 12 kegiatan yang sudah berlangsung. Tujuh kegiatan olahraga dan bela diri merupakan bagian dari 12 ekstrakurikuler. Tanggal agenda mengikuti keterangan pelaksanaan dalam artikel. Untuk pendaftaran, tanggal yang muncul adalah awal pendaftaran. Jika jam tidak disebutkan, API menyimpan penanda 00.00 WIB dan antarmuka menyembunyikannya. Jadwal mendatang dapat ditambah di admin setelah dikonfirmasi sekolah.

| Data | Sumber | Diambil |
|---|---|---|
| Profil, alamat, kontak, program dan angka hasil penghitungan daftar program | [Beranda sekolah](https://smpbirrulwalidainsragen.sch.id/) | 28 Desember 2026 |
| Riwayat sekolah, visi dan misi | [Visi dan misi](https://smpbirrulwalidainsragen.sch.id/visi-misi) | 28 Desember 2026 |
| Foto, ilustrasi kelas dan logo sekolah | [Daftar sumber per foto](frontend/SUMBER-FOTO.md) | 28 Desember 2026 |
| Logo Muhammadiyah | [K. H. Siradj Dahlan, vektor oleh Hibensis, Wikimedia Commons, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg) | 28 Desember 2026 |
| Tautan organisasi | [PP Muhammadiyah](https://muhammadiyah.or.id/), [PDM Sragen di direktori PWM](https://muhammadiyahjateng.or.id/pimpinan-daerah-muhammadiyah-kabupaten-sragen/) dan [Majelis Tabligh PDM Sragen](https://tablighmu.id/) | 28 Desember 2026 |
| Arsip kegiatan | [Kategori Kegiatan](https://smpbirrulwalidainsragen.sch.id/category/kegiatan) | 28 Desember 2026 |
| Berita · Birrul Hafidz Project membahas qalqalah dan idgham | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/birrul-hafidz-project-%E2%9C%A8-3) | 28 Desember 2026 |
| Berita · Pelajar Muhammadiyah Sragen bermusyawarah di Masaran | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/musyda-xxv-pd-ipm-sragen-muda-bergerak-masa-depan-gemilang-bersama-generasi-berkarakter) | 28 Desember 2026 |
| Berita · Gebyar Generasi Genius 2026 menghadirkan tujuh cabang lomba | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/gebyar-generasi-genius-2026-saatnya-tunjukkan-potensi-dan-raih-prestasi-bersama-smp-birrul-walidain-muhammadiyah-sragen) | 28 Desember 2026 |
| Berita · Tiga penghargaan di Festival Tunas Bahasa Ibu 2026 | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/borong-juara-ftbi-2026-smp-birrul-walidain-muhammadiyah-buktikan-kualitas-sekolah-terbaik-di-sragen) | 28 Desember 2026 |
| Berita · Siswa kelas ITCP meraih juara kedua matematika OMI 2026 | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/birrul-champion-siswa-smp-birrul-walidain-muhammadiyah-sragen-raih-juara-2-matematika-omi-2026) | 28 Desember 2026 |
| Berita · Siswa kelas tahfidz meraih juara ketiga dalam kejuaraan panahan nasional | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/birrul-champion-siswa-bwm-sragen-raih-juara-nasional-archery-pada-ajang-merdeka-archery-shootout) | 28 Desember 2026 |
| 2026-09-21 · Upacara bendera dan pembiasaan disiplin | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/small-habits-big-impact-cara-sekolah-terbaik-di-sragen-membentuk-karakter-unggul-siswa) | 28 Desember 2026 |
| 2026-09-12 · Tes dan wawancara SPMB 2027/2028 | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/langkah-awal-menuju-generasi-unggul-spmb-smp-birrul-walidain-muhammadiyah-sragen-2026) | 28 Desember 2026 |
| 2026-09-03 · Pendaftaran Gebyar Generasi Genius | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/gebyar-generasi-genius-2026-saatnya-tunjukkan-potensi-dan-raih-prestasi-bersama-smp-birrul-walidain-muhammadiyah-sragen) | 28 Desember 2026 |
| 2026-08-29 · Bakti sosial Kemah Persahabatan dan Diklat Dewan | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/birrul-science-action-air-keruh-jadi-bersih-yuk-buktikan-dengan-sains-%f0%9f%a7%a9%f0%9f%94%ac) | 28 Desember 2026 |
| 2026-08-17 · Upacara HUT ke-81 Kemerdekaan RI | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/khidmat-semangat-kemerdekaan-hut-ri-ke-81) | 28 Desember 2026 |
| 2026-08-10 · Apel pagi tentang empat keterampilan siswa | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/4-essential-skills-bekal-generasi-unggul-smp-birrul-walidain-muhammadiyah-sragen-di-era-digital) | 28 Desember 2026 |
| 2026-07-26 · Pendaftaran Paskibra BIWAMSA | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/open-recruitment-%f0%9f%93%a2paskibra-biwamsa-2026) | 28 Desember 2026 |
| 2026-07-15 · Jalan sehat awal tahun ajaran | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/jalan-sehat-awal-tahun-ajaran-2026-2027-semangat-sehat-dan-peduli-lingkungan-di-smp-birrul-walidain-sragen) | 28 Desember 2026 |
| 2026-05-10 · Pertemuan rutin wali santri | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/sekolah-smp-terbaik-di-sragen-perkuat-sinergi-dengan-wali-santri-melalui-pertemuan-rutin-orang-tua) | 28 Desember 2026 |
| 2026-05-08 · Kajian keputrian | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/kajian-keputrian-kisah-muslimah-tangguh-yang-bisa-dijadikan-role-model-para-muslimah-zaman-now) | 28 Desember 2026 |
| 2025-10-26 · ICP Camp kelas VIII | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/journey-to-jogja-icp-camp-class-8) | 28 Desember 2026 |
| 2025-08-24 · Outbound wali santri kelas IX | [Artikel sekolah](https://smpbirrulwalidainsragen.sch.id/outbond-wali-santri-kelas-9-di-taman-harmoni-sragen) | 28 Desember 2026 |

## Arsitektur dan DNS

```mermaid
flowchart LR
 A[Browser] --> B["React dan Vite di Vercel<br/>smpbwmsragen.zwr.web.id"]
 B -->|HTTPS + JSON| C["Django REST Framework di Render<br/>smp-birrul-walidain-backend.onrender.com"]
 C -->|SQL melalui TLS| D["Supabase PostgreSQL"]
 C -->|S3| E["Supabase Storage"]
 A -->|URL gambar sementara| E
```

Vercel menyediakan build Vite dan domain HTTPS. Render menjalankan Python 3 dan Gunicorn dari folder backend. Supabase menyediakan PostgreSQL untuk konten dan pesan. Integrasi Storage memakai API S3 untuk memisahkan gambar dari disk sementara Render. Ketahanan gambar perlu dibuktikan setelah redeploy.

Registrar IDCloudHost, domain pribadi `zwr.web.id`. Konfigurasi subdomain proyek berdasarkan pengecekan DNS pada 28 Desember 2026.

| Host | Jenis | Tujuan | TTL |
|---|---|---|---|
| smpbwmsragen | CNAME | 3ed5e5c2d0e91bef.vercel-dns-017.com | 3600 detik |

## Menjalankan di Windows

Gunakan Python 3.12 dengan uv, Node.js 22 LTS dan dua terminal PowerShell di root repo. Untuk instalasi baru, jalankan perintah berikut. Jika sudah ada file .env, pertahankan isinya dan sesuaikan konfigurasi lokal. Pastikan DATABASE_URL lokal kosong sehingga pengujian memakai SQLite.

```powershell
cd backend
uv sync --locked
if (!(Test-Path .env)) { Copy-Item .env.example .env }
uv run python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Tempel hasilnya di SECRET_KEY dalam backend/.env dengan tanda kutip tunggal agar karakter khusus terbaca. Jalankan di terminal backend yang sama.

```powershell
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py test
uv run python manage.py runserver
```

Di terminal kedua jalankan frontend. Tidak perlu mengaktifkan environment Python di sini.

```powershell
cd frontend
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm.cmd ci
npm.cmd run dev
```

Buka [frontend lokal](http://localhost:3000), [Swagger lokal](http://localhost:8000/api/docs/) dan [admin lokal](http://localhost:8000/admin/). Untuk pengujian build gunakan `npm.cmd run build`. Perintah `seed_data --simulasi` membatalkan transaksi tanpa mengunggah gambar. Impor biasa melewati entri yang sudah ada dan mengisi gambar yang kosong. Opsi `--perbarui-profil` menimpa bidang profil dari sumber awal. Perintah lama `impor_sekolah` tetap tersedia.

## Docker lokal

Dari root bersih dengan Docker Compose v2.24+ dan port 3000 serta 8000 kosong, jalankan `docker compose up --build`. Buka terminal kedua di root.

```powershell
docker compose exec api uv run python manage.py seed_data
docker compose exec api uv run python manage.py createsuperuser
docker compose exec api uv run python manage.py test
```

API menunggu PostgreSQL 17 sehat sebelum menjalankan migrasi. Gunicorn berjalan sebagai pengguna non-root. Nginx menyajikan hasil build dan mendukung refresh di rute React. Database, kata sandi lokal otomatis dan media berada di volume terpisah. Periksa foto setelah `docker compose down` lalu `docker compose up -d`. Hindari opsi `-v` yang menghapus volume. Gunakan hanya .env lokal di laptop. Workflow GitHub Actions memeriksa migrasi, tes API, OpenAPI, build dan persistensi saat push.

## Konfigurasi produksi

Rujuk [backend/.env.example](backend/.env.example) dan [frontend/.env.example](frontend/.env.example). Simpan rahasia hanya di pengaturan backend.

| Variabel | Pengaturan |
|---|---|
| VITE_API_URL | Di Vercel, gunakan `https://smp-birrul-walidain-backend.onrender.com/api`. Jalankan build ulang setelah mengubahnya. |
| APP_ENV, DEBUG | `production` dan `False`. RENDER=true juga mengaktifkan mode produksi. |
| PYTHON_VERSION | Python 3.12.x dengan patch lengkap yang tersedia di Render. |
| SECRET_KEY | Kunci Django acak, tetap dan rahasia. |
| ALLOWED_HOSTS | `smp-birrul-walidain-backend.onrender.com` |
| CORS_ALLOWED_ORIGINS | `https://smpbwmsragen.zwr.web.id` |
| CSRF_TRUSTED_ORIGINS | `https://smp-birrul-walidain-backend.onrender.com,https://smpbwmsragen.zwr.web.id` |
| DATABASE_URL, DB_SSL | URI PostgreSQL Supabase, `true`. Di produksi SSL selalu aktif. Pakai URI koneksi yang sudah berjalan. Enkode karakter khusus kata sandi, hilangkan tanda kurung siku placeholder. |
| USE_S3, AWS_STORAGE_BUCKET_NAME | `true` dan nama bucket privat yang dibuat di Storage, misalnya `media-sekolah`. |
| AWS_S3_ENDPOINT_URL, AWS_S3_REGION_NAME | Salin endpoint S3 dan region dari pengaturan Storage proyek Supabase. |
| AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY | Pasangan kredensial akses S3 khusus backend. Jangan gunakan kunci anon frontend. |
| RUN_SEED_DATA | `true` sekali saat impor, lalu `false` agar konten yang dihapus tidak dibuat kembali. |
| PORT, LOCAL_DB_KEY | PORT diberikan Render. LOCAL_DB_KEY khusus Docker lokal, diisi otomatis. |

### Render dan Vercel

1. Cadangkan database dan media lama. Siapkan bucket privat di [Supabase Storage](https://supabase.com/docs/guides/storage/s3/authentication), aktifkan koneksi S3, lalu buat kunci S3. Jika pernah mengunggah gambar di disk lokal, pindahkan salinannya ke direktori `sekolah/` dalam bucket dengan jalur relatif yang sama atau unggah ulang melalui admin.
2. Pada Web Service Render pilih **Python 3**, root `backend`. Isi Environment sesuai tabel. Atur Build Command dan Start Command berikut pada versi kode yang sudah memuat start.sh.

```sh
uv sync --locked --no-dev --no-install-project && .venv/bin/python manage.py collectstatic --noinput
```

```sh
sh start.sh
```

3. Saat import pertama pastikan USE_S3=true dan RUN_SEED_DATA=true. Periksa log migrasi, jumlah agenda baru dan [respons arsip](https://smp-birrul-walidain-backend.onrender.com/api/agenda/?waktu=selesai). Setelah berhasil ubah RUN_SEED_DATA=false. Jika memakai cek kesehatan pilih `/api/layanan/`.
4. Pada Vercel pilih root `frontend`, framework Vite dan output `dist`. Jalankan deploy setelah VITE_API_URL terisi. Buka langsung `/agenda`, lalu refresh.
5. Uji publikasi berita dengan foto, kirim pesan, tandai dibaca dan deploy ulang. Muat ulang berita untuk memperoleh URL gambar baru. URL bertanda tangan berlaku satu jam. Periksa juga CSS admin saat DEBUG=False.

## Autentikasi dan kontak

JWT akses (2 jam) dan refresh (7 hari) tersimpan di localStorage. Skrip berbahaya yang berjalan pada origin yang sama dapat mencurinya melalui XSS. React menampilkan isi berita sebagai teks. Aplikasi hanya mengirim Bearer ke endpoint kelola. Saat menerima 401 atau 403 di dashboard, aplikasi menghapus token dan kembali ke halaman masuk. Tidak ada refresh otomatis. Keluar menghapus token dari browser. Gunakan akun staf tersendiri untuk demo dan nonaktifkan sesudah penilaian.

Pengunjung mengirim POST /api/pesan/. Django memvalidasi minimal 20 karakter dan membatasi lima percobaan per jam per IP. Pesan tersimpan di database. Dashboard memuat ulang kotak masuk setiap 30 detik saat aktif dan saat tab dibuka kembali. Staf hanya dapat mengubah status baca. Admin Django menampilkan pesan dalam mode baca-saja. Tidak ada pengiriman otomatis ke email atau telepon.

Lihat [panduan demo dan pengumpulan](docs/DEMO.md).
