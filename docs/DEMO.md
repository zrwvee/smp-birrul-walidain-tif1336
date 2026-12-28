# Panduan demo dan pengumpulan

## Sebelum push dari Windows

Paket ini disusun dari salinan proyek yang tersedia. Bandingkan dengan commit terakhir, terutama migrasi dan pengaturan produksi. Simpan cadangan database. Gunakan cabang kerja agar deployment utama tetap berjalan selama pengujian.

1. Di root repo jalankan `git status`. Simpan pekerjaan yang belum di-commit. Dari main yang sudah sinkron jalankan `git switch -c perbaikan-tugas-2`.
2. Salin isi paket ke root yang berisi backend dan frontend, termasuk .github dan file tersembunyi. Jangan menyalin ke dalam folder backend saja. Pertahankan .git, .env dan migrasi lama. Jika 0001_initial sudah ada, gunakan berkas lama dan bandingkan strukturnya. Bila sudah ada migrasi 0002 lain, sesuaikan dependensi migrasi baru dahulu.
3. Jalankan pemeriksaan lokal sesuai README. Jika ada docker-compose.yml lama, pastikan hanya satu definisi Compose yang akan dipakai. Periksa `git status --short` dan tinjau isi berkas yang akan masuk GitHub. Jangan sertakan .env, database, foto di luar izin, kredensial, atau lembar izin.
4. Dari root jalankan perintah berikut setelah melengkapi README.

```powershell
git add .github .gitattributes .gitignore README.md compose.yaml backend frontend docs
git diff --cached --stat
git diff --cached --check
git commit -m "Lengkapi arsip agenda sekolah, penyimpanan media, pengujian dan dokumentasi"
git push -u origin perbaikan-tugas-2
```

Buka tab Actions dan periksa job verify. Gabungkan cabang setelah lulus. Sinkronkan perubahan Build Command, Start Command dan Environment Render dengan commit baru. Pastikan log menunjukkan migrasi dan impor berhasil. Jangan menghapus service lama. Periksa halaman agenda di domain sendiri sesudah deploy.

## Video 7 menit

Gunakan data nyata yang sudah boleh dipublikasikan. Siapkan tab sebelum merekam. Tutupi kata sandi, kredensial, token, URI database, dan identitas pengirim asli. Gunakan alamat contoh untuk pesan uji.

| Menit | Rekaman |
|---|---|
| 0.00–1.15 | Buka domain HTTPS. Tampilkan slide, tiga angka, profil, daftar dan detail program, galeri, berita, pencarian, pagination dan detail berita. |
| 1.15–2.00 | Perlihatkan tampilan HP, menu, tema gelap dan arsip kegiatan. Bandingkan satu tanggal dengan sumber. |
| 2.00–2.40 | Buka /api/docs/. Pilih GET /api/agenda/, Try it out, waktu selesai, Execute. Tunjukkan respons 200, sumber dan jam_diketahui. |
| 2.40–4.00 | Buka /kelola tanpa login. Masuk sebagai staf. Tambahkan berita bergambar dengan tanggal hari ini, pilih Terbit dan periksa beranda. Tunjukkan perubahan draf lalu keluarkan akun. |
| 4.00–5.00 | Di Kontak, masukkan pesan pendek dan perlihatkan validasi. Kirim pesan minimal 20 karakter. Masuk kembali dan tandai pesan uji sudah dibaca. |
| 5.00–6.15 | Di clone bersih, jalankan docker compose up --build. Perlihatkan tiga service, seed_data dan halaman lokal. Uji ulang gambar setelah down dan up. |
| 6.15–7.00 | Perlihatkan CNAME, nama variabel Vercel dan Render dengan nilai tertutup, serta gambar yang tetap bisa dibuka setelah redeploy. |

## Presentasi kelas 5 menit

- Azwar, 0.00–1.15. Kenalkan objek AUM, tujuan situs, izin tertulis Ustad Jamil dan cara memeriksa tanggal kegiatan pada artikel. Tunjukkan satu contoh di halaman agenda.
- Gibran, 1.15–3.15. Demonstrasikan pencarian, login staf, berita bergambar serta perubahan status pesan di domain proyek. Siapkan pesan uji sebelumnya agar data pengunjung lain tidak terlihat.
- Azwar, 3.15–4.15. Jelaskan peran domain, Vercel, Render, PostgreSQL dan bucket privat. Tunjukkan Swagger dan satu permintaan GET.
- Gibran, 4.15–5.00. Jelaskan masalah lokasi dependensi, format koneksi database dan perbedaan data kosong dengan permintaan yang gagal. Sampaikan hasil pengujian terbaru yang benar-benar sudah dilakukan.

Pembagian bicara ini usulan latihan. Keduanya perlu memahami kode dan hadir pada 29 Desember 2026. Siapkan lima menit tambahan untuk tanya jawab.

## Google Classroom

Kirim tautan repo yang bisa diakses dosen, URL produksi aktif, video 5–10 menit melalui Drive atau YouTube unlisted, slide PDF, dan lembar izin bertanda tangan secara terpisah. Berikan akun demo staf lewat jalur privat. Lengkapi kontribusi Gibran dan catatan penggunaan kode Tugas 1 sebelum mengumpulkan.
