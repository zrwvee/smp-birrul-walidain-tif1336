"""Impor non-destruktif. Sumber dan tanggal pengambilan tercantum di README."""
import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from django.core.files import File
from core.models import Agenda
CORE = Path(__file__).resolve().parents[2]
from datetime import date

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils.text import slugify

from core.models import Berita, Layanan, Profil, TautanTerkait

WEB = "https://smpbirrulwalidainsragen.sch.id/"
VISI = WEB + "visi-misi"
# Profil, kontak, kelas dan ekstrakurikuler mengacu pada WEB.
# Visi, misi dan catatan perkembangan mengacu pada VISI.
# Angka di bawah adalah hitungan dari daftar, bukan statistik jumlah siswa.
KELAS = [
    ("Tahfidz Class Program (TCP)",
     "Siswa menghafal dan mempelajari makna Al-Qur’an dalam jam pelajaran.",
     "Kegiatan tahfidz masuk dalam kurikulum sekolah. Siswa mempelajari bacaan dan makna ayat yang mereka hafalkan sebagai bagian dari kegiatan belajar sehari-hari."),
    ("International Class Program (ICP)",
     "Kelas sehari penuh yang memadukan pendidikan Islam dan latihan berbahasa Inggris.",
     "Program ini memadukan kurikulum Dinas Pendidikan dengan pendidikan Islam terpadu. Sekolah memperkenalkan pengalaman belajar bahasa Inggris di Kampung Inggris, Pare, serta kunjungan belajar ke luar negeri."),
    ("Information Technology Class Program (ITCP)",
     "Siswa menggunakan komputer dan internet untuk mempelajari beragam mata pelajaran.",
     "Dalam kelas sehari penuh ini, siswa memakai perangkat digital untuk mencari bahan belajar dan mengerjakan proyek. Salah satu kegiatan yang diperkenalkan sekolah adalah merancang objek tiga dimensi dan belajar pemrograman menggunakan Tinkercad."),
]

EKSKUL = [
    ("Panjat Tebing", "Siswa berlatih memanjat, bergerak menyamping, dan turun di lintasan panjat."),
    ("Desain Grafis", "Siswa mempelajari teknik menyusun desain dengan CorelDRAW, Photoshop, dan Illustrator."),
    ("Basket", "Siswa belajar bekerja sama dalam tim untuk memasukkan bola ke keranjang lawan."),
    ("Tari Saman", "Siswa mempelajari tari tradisional Aceh dengan melatih keselarasan gerak dalam kelompok."),
    ("Robotik", "Siswa mengenal cara kerja robot dan mengembangkan keterampilan di bidang robotika."),
    ("Anggar", "Latihan menggabungkan teknik dasar anggar dengan pembinaan kebugaran fisik."),
    ("Badminton", "Siswa yang menyukai bulu tangkis dapat mengembangkan teknik bermain melalui latihan."),
    ("Cooking Club", "Siswa berlatih memasak dan mempelajari keterampilan yang bisa diterapkan di rumah."),
    ("Editing Video", "Siswa berlatih menyunting gambar bergerak dan menyusun cerita secara visual."),
    ("Futsal", "Siswa mempelajari cara bertahan dan membangun serangan bersama rekan setim."),
    ("Panahan", "Siswa berlatih membidik sasaran dan mengasah ketepatan dalam memanah."),
    ("Tapak Suci", "Siswa mengenal seni bela diri melalui Tapak Suci, organisasi otonom Muhammadiyah."),
]

PROFIL = dict(
    nama="SMP Birrul Walidain Muhammadiyah Sragen",
    nama_singkat="SMP Birrul Walidain",
    jenis="AUM pendidikan",
    organisasi_induk="Muhammadiyah",
    tagline="Modern, Islami, Berprestasi",
    tentang="Di SMP Birrul Walidain Muhammadiyah Sragen, siswa belajar di lingkungan yang memadukan pendidikan Islam, ilmu pengetahuan, dan teknologi. Guru mencontohkan kebiasaan baik dalam keseharian siswa. Melalui tiga kelas unggulan, siswa dapat mendalami Al-Qur’an, bahasa Inggris, atau teknologi informasi.",
    sejarah="Dalam catatan perjalanan sembilan tahun yang dimuat di halaman Visi dan Misi, sekolah menyoroti perkembangan prestasi akademik dan nonakademik. Pada 2026, siswa meraih penghargaan dalam bidang matematika, bahasa Jawa, dan panahan.",
    visi="Unggul, Modern, Islami",
    misi="Membentuk karakter siswa yang modern, islami, dan berprestasi.",
    alamat="Jalan Tuntang No. 5, Cantel Wetan, Sragen Tengah, Jawa Tengah",
    telepon="(0271) 8823600",
    email="smpbirrulwalidainsragen@gmail.com",
    angka_1_label="Program unggulan", angka_1_nilai=str(len(KELAS)),
    angka_2_label="Ekstrakurikuler", angka_2_nilai=str(len(EKSKUL)),
    angka_3_label="Olahraga & bela diri", angka_3_nilai="7",
)

SUMBER = {
    1: "https://smpbirrulwalidainsragen.sch.id/birrul-hafidz-project-%E2%9C%A8-3",
    3: "https://smpbirrulwalidainsragen.sch.id/musyda-xxv-pd-ipm-sragen-muda-bergerak-masa-depan-gemilang-bersama-generasi-berkarakter",
    7: "https://smpbirrulwalidainsragen.sch.id/gebyar-generasi-genius-2026-saatnya-tunjukkan-potensi-dan-raih-prestasi-bersama-smp-birrul-walidain-muhammadiyah-sragen",
    8: "https://smpbirrulwalidainsragen.sch.id/borong-juara-ftbi-2026-smp-birrul-walidain-muhammadiyah-buktikan-kualitas-sekolah-terbaik-di-sragen",
    10: "https://smpbirrulwalidainsragen.sch.id/birrul-champion-siswa-smp-birrul-walidain-muhammadiyah-sragen-raih-juara-2-matematika-omi-2026",
    12: "https://smpbirrulwalidainsragen.sch.id/birrul-champion-siswa-bwm-sragen-raih-juara-nasional-archery-pada-ajang-merdeka-archery-shootout",
}

# Tanggal publikasi artikel, bukan tanggal pelaksanaan kegiatan.
BERITA = [
    (1, "2026-09-27", "Birrul Hafidz Project membahas qalqalah dan idgham",
     "Siswa mempelajari kapan bunyi huruf dipantulkan dan kapan bunyinya melebur ke huruf berikutnya.",
     "Dalam materi tajwid ini, siswa diajak memperhatikan huruf yang mengikuti huruf bersukun. Pada bacaan tertentu, dua huruf bertemu dan dibaca melebur. Latihan ini membantu siswa memperbaiki pelafalan saat mengulang hafalan."),
    (3, "2026-09-26", "Pelajar Muhammadiyah Sragen bermusyawarah di Masaran",
     "Musyawarah Daerah XXV IPM Sragen berlangsung pada 4–6 September 2026 di SMP Muhammadiyah 2 Masaran.",
     "Para pelajar bertukar gagasan tentang arah kegiatan organisasi. Dalam forum tersebut mereka berlatih menyampaikan pendapat, menimbang usulan peserta lain, dan mengambil tanggung jawab bersama."),
    (7, "2026-09-26", "Gebyar Generasi Genius 2026 menghadirkan tujuh cabang lomba",
     "SMP Birrul Walidain membuka lomba bagi siswa SD, MI, dan sederajat di Kabupaten Sragen.",
     "Pendaftaran berlangsung pada 3 September hingga 3 Oktober 2026. Peserta dapat memilih bidang bahasa Indonesia, matematika, pidato bahasa Inggris, sains, desain Canva, geguritan, atau pengetahuan Al-Qur’an dan keislaman."),
    (8, "2026-09-24", "Tiga penghargaan di Festival Tunas Bahasa Ibu 2026",
     "Siswa SMP Birrul Walidain meraih penghargaan di tiga cabang lomba bahasa Jawa tingkat kabupaten.",
     "Pada cabang menulis cerkak, siswa sekolah ini meraih juara pertama. Dua penghargaan lain diraih melalui cabang membaca geguritan dan mendongeng, masing-masing sebagai juara ketiga."),
    (10, "2026-09-24", "Siswa kelas ITCP meraih juara kedua matematika OMI 2026",
     "Siswa kelas IX dari program ITCP meraih peringkat kedua di bidang matematika.",
     "Sekolah mengumumkan capaian tersebut dalam liputan Olimpiade Madrasah Indonesia 2026. Dalam laporannya, sekolah juga mengulas peran pembelajaran terstruktur di kelas ITCP dalam mendukung prestasi akademik siswa."),
    (12, "2026-09-17", "Siswa kelas tahfidz meraih juara ketiga dalam kejuaraan panahan nasional",
     "Siswa kelas IX TCP naik podium pada Merdeka Archery Shootout.",
     "Penghargaan diraih dalam kategori National Standard Bow U-18. Sekolah mengangkat pengalaman siswa kelas tahfidz ini sebagai contoh pengembangan bakat olahraga di samping kegiatan belajar di kelas."),
]

TAUTAN = [
    ("PP Muhammadiyah","https://muhammadiyah.or.id/"),
    ("PDM Kabupaten Sragen", "https://muhammadiyahsragen.or.id/"),
    ("Profil PDM di PWM Jawa Tengah", "https://muhammadiyahjateng.or.id/pimpinan-daerah-muhammadiyah-kabupaten-sragen/"),
    ("Majelis Tabligh PDM Sragen","https://tablighmu.id/"),
    ("Arsip kegiatan",WEB+"category/kegiatan"),
    ("Situs resmi sekolah", WEB),
    ("Visi dan misi", VISI),
    ("Sambutan kepala sekolah", WEB + "sambutan-kepala-sekolah"),
]


class Command(BaseCommand):
    help = "Mengisi profil, program, berita, dan tautan dari situs SMP Birrul Walidain."

    def add_arguments(self, parser):
        parser.add_argument("--simulasi", action="store_true", help="Batalkan transaksi setelah pemeriksaan.")
        parser.add_argument("--perbarui-profil", action="store_true", help="Perbarui juga profil yang sudah ada.")

    @transaction.atomic
    def handle(self, *args, **options):
        if Profil.objects.count() > 1:
            raise CommandError("Ada beberapa profil. Periksa data sebelum mengimpor.")
        profil = Profil.objects.first()
        if profil is None or options["perbarui_profil"]:
            baru = profil is None
            profil = profil or Profil()
            for k, v in PROFIL.items():
                setattr(profil, k, v)
            profil.full_clean()
            profil.save()
            self.stdout.write("Profil baru." if baru else "Profil diperbarui.")
        else:
            self.stdout.write("Profil lama dipertahankan.")

        def tambah(model, query, **data):
            if model.objects.filter(query).exists():
                return 0
            obj = model(**data)
            obj.full_clean()
            obj.save()
            return 1

        from django.db.models import Q
        jml = 0
        program = KELAS + [(nama, teks, "Ekstrakurikuler " + nama + "\n\n" + teks)
                           for nama, teks in EKSKUL]
        for i, (nama, ringkasan, isi) in enumerate(program, 1):
            slug = slugify(nama)
            jml += tambah(Layanan, Q(slug=slug) | Q(nama__iexact=nama),
                          nama=nama, slug=slug, ringkasan=ringkasan, deskripsi=isi, urutan=i)

        artikel = 0
        for kode, tanggal, judul, ringkasan, isi in BERITA:
            slug = slugify(judul)
            artikel += tambah(Berita, Q(slug=slug) | Q(judul__iexact=judul),
                              judul=judul, slug=slug, ringkasan=ringkasan,
                              isi=f"{ringkasan}\n\n{isi}\n\nSumber sekolah: {SUMBER[kode]}",
                              tanggal_terbit=date.fromisoformat(tanggal), status="terbit")
        tautan = 0
        for i, (nama, url) in enumerate(TAUTAN, 1):
            tautan += tambah(TautanTerkait, Q(url__in=[url.rstrip("/"), url.rstrip("/") + "/"]),
                             nama=nama, url=url, urutan=i)
        count = 0
        for event in json.loads((CORE/"agenda.json").read_text(encoding="utf-8")):
            start = datetime.fromisoformat(event.pop("tanggal")).replace(tzinfo=ZoneInfo("Asia/Jakarta"))
            count += tambah(Agenda, Q(sumber=event["sumber"]) | Q(nama_kegiatan=event["nama_kegiatan"], waktu_mulai=start),
                            waktu_mulai=start, jam_diketahui=False, **event)
        self.stdout.write(f"Agenda baru: {count}")
        if not options["simulasi"]:
            def gambar(obj, field, filename):
                if not obj or getattr(obj,field):
                    return
                with (CORE/"seed_assets"/filename).open("rb") as fd:
                    getattr(obj,field).save(filename,File(fd),save=False)
                obj.save(update_fields=[field])
            gambar(profil,"gambar_utama","birrul.png")
            for row,filename in zip(KELAS,["tahfidz.png","internasional.jpg","teknologi.jpeg"]):
                gambar(Layanan.objects.filter(slug=slugify(row[0])).first(),"gambar",filename)
            gambar(Layanan.objects.filter(slug="tapak-suci").first(),"gambar","tapak.png")
        self.stdout.write(f"Tambahan: {jml} program/ekskul, {artikel} berita, {tautan} tautan.")
        if options["simulasi"]:
            transaction.set_rollback(True)
            self.stdout.write("Simulasi selesai. Perubahan dibatalkan.")
        else:
            self.stdout.write("Impor sekolah selesai.")

