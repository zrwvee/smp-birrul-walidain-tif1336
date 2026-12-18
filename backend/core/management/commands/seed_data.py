from datetime import date, timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from core.models import Agenda, Berita, Layanan, Pengurus, Profil, TautanTerkait


class Command(BaseCommand):
    help = "Mengisi data awal SMP Birrul Walidain Muhammadiyah Sragen."

    def handle(self, *args, **options):
        if not Profil.objects.exists():
            Profil.objects.create(
                nama="SMP Birrul Walidain Muhammadiyah Sragen",
                nama_singkat="SMP Birrul Walidain",
                jenis="AUM pendidikan",
                organisasi_induk="PDM Kabupaten Sragen",
                tagline="Unggul dalam Prestasi, Islami dalam Karakter, Berwawasan Global",
                tentang=(
                    "SMP Birrul Walidain Muhammadiyah Sragen merupakan Amal Usaha Muhammadiyah "
                    "di bidang pendidikan menengah pertama di Kabupaten Sragen yang memadukan "
                    "kurikulum nasional dengan pembinaan nilai-nilai Al-Islam dan Kemuhammadiyahan."
                ),
                sejarah=(
                    "Data sejarah lengkap dapat diperbarui sesuai arsip resmi dari "
                    "https://smpbirrulwalidainsragen.sch.id/ atau keterangan pengurus sekolah."
                ),
                visi="Mewujudkan generasi muslim yang berakhlak mulia, berprestasi, dan berwawasan global.",
                misi=(
                    "Menyelenggarakan pendidikan berbasis nilai-nilai Al-Islam dan Kemuhammadiyahan.\n"
                    "Mengembangkan potensi akademik dan non-akademik siswa secara optimal.\n"
                    "Membiasakan budaya literasi, disiplin, dan kepedulian sosial."
                ),
                alamat="Sragen, Jawa Tengah (sesuaikan alamat lengkap dari website resmi)",
                telepon="Belum tersedia",
                email="info@smpbirrulwalidainsragen.sch.id",
                jam_layanan="Senin–Jumat, 07.00–15.00 WIB",
                angka_1_label="Siswa Aktif",
                angka_1_nilai="Belum tersedia",
                angka_2_label="Program Unggulan",
                angka_2_nilai="3+",
                angka_3_label="Status Akreditasi",
                angka_3_nilai="Belum tersedia",
            )

        if not Pengurus.objects.exists():
            Pengurus.objects.bulk_create([
                Pengurus(nama="Belum tersedia", jabatan="Kepala Sekolah", periode="2024–2028", urutan=1),
                Pengurus(nama="Belum tersedia", jabatan="Wakil Kepala Kurikulum", periode="2024–2028", urutan=2),
                Pengurus(nama="Belum tersedia", jabatan="Wakil Kepala Kesiswaan", periode="2024–2028", urutan=3),
            ])

        if not Layanan.objects.exists():
            layanan_data = [
                ("Program Tahfidz Al-Qur'an", "Pembinaan hafalan Al-Qur'an terstruktur setiap hari.", "Program unggulan pembinaan tahsin dan tahfidz Al-Qur'an untuk membentuk generasi Qur'ani."),
                ("Kelas Bilingual & Literasi", "Penguatan bahasa asing dan budaya literasi siswa.", "Pembelajaran aktif yang mendukung kemampuan komunikasi bahasa Inggris, Arab, dan literasi digital."),
                ("Ekstrakurikuler & Kepanduan", "Pengembangan bakat melalui HW, Tapak Suci, dan IPM.", "Beragam kegiatan ekstrakurikuler termasuk Hizbul Wathan, Tapak Suci, olahraga, dan sains."),
            ]
            for i, (nama, ringkasan, deskripsi) in enumerate(layanan_data, start=1):
                Layanan.objects.create(nama=nama, ringkasan=ringkasan, deskripsi=deskripsi, urutan=i)

        if not Berita.objects.exists():
            today = timezone.localdate()
            berita_data = [
                ("Pembukaan Penerimaan Peserta Didik Baru (PPDB)", "Informasi jadwal dan alur PPDB SMP Birrul Walidain Sragen.", today - timedelta(days=2), "terbit"),
                ("Kegiatan Pembinaan Karakter & Al-Islam", "Rangkaian kegiatan pembinaan ibadah dan akhlak siswa.", today - timedelta(days=7), "terbit"),
                ("Prestasi Siswa dalam Ajang Kompetisi Daerah", "Apresiasi atas capaian siswa pada lomba akademik dan non-akademik.", today - timedelta(days=14), "terbit"),
                ("Draf Pengumuman Internal", "Berita draf ini tidak boleh tampil di endpoint publik.", today, "draf"),
            ]
            for judul, ringkasan, tgl, status in berita_data:
                Berita.objects.create(
                    judul=judul,
                    ringkasan=ringkasan,
                    isi=f"{ringkasan}\n\nSilakan perbarui isi berita dengan artikel resmi dari smpbirrulwalidainsragen.sch.id.",
                    tanggal_terbit=tgl,
                    status=status,
                )

        if not Agenda.objects.exists():
            now = timezone.now()
            Agenda.objects.bulk_create([
                Agenda(nama_kegiatan="Sosialisasi Program Sekolah", waktu_mulai=now + timedelta(days=7), tempat="Aula SMP Birrul Walidain", keterangan="Sosialisasi agenda semester baru."),
                Agenda(nama_kegiatan="Kajian Rutin Orang Tua & Guru", waktu_mulai=now + timedelta(days=14), tempat="Masjid Sekolah", keterangan="Silaturahmi dan kajian bulanan."),
                Agenda(nama_kegiatan="Penilaian Akhir Semester", waktu_mulai=now - timedelta(days=10), tempat="Ruang Kelas", keterangan="Telah terlaksana dengan lancar."),
            ])

        if not TautanTerkait.objects.exists():
            TautanTerkait.objects.bulk_create([
                TautanTerkait(nama="PP Muhammadiyah", url="https://muhammadiyah.or.id", urutan=1),
                TautanTerkait(nama="Muhammadiyah (English)", url="https://en.muhammadiyah.or.id", urutan=2),
                TautanTerkait(nama="Website Resmi Sekolah", url="https://smpbirrulwalidainsragen.sch.id", urutan=3),
            ])

        self.stdout.write(self.style.SUCCESS("Seed data berhasil dijalankan."))