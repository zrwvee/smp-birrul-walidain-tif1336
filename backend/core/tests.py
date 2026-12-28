from datetime import timedelta

from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Agenda, Berita, Layanan, Pengurus, Profil, TautanTerkait

User = get_user_model()


class APITests(APITestCase):
    def setUp(self):
        self.profil = Profil.objects.create(
            nama="SMP Birrul Walidain Muhammadiyah Sragen",
            nama_singkat="SMP Birrul Walidain",
            jenis="AUM pendidikan",
            organisasi_induk="PDM Sragen",
            tagline="Unggul dan Islami",
            tentang="Tentang sekolah",
            sejarah="Sejarah sekolah",
            visi="Visi sekolah",
            misi="Misi 1\nMisi 2",
            alamat="Sragen",
            telepon="0271-000000",
            email="info@example.com",
        )
        self.layanan = Layanan.objects.create(nama="Tahfidz", ringkasan="Ringkas", deskripsi="Lengkap")
        self.pengurus = Pengurus.objects.create(nama="Pengurus A", jabatan="Kepala Sekolah", periode="2024-2028")
        self.tautan = TautanTerkait.objects.create(nama="PP Muhammadiyah", url="https://muhammadiyah.or.id")
        self.agenda = Agenda.objects.create(
            nama_kegiatan="Rapat", waktu_mulai=timezone.now() + timedelta(days=2), tempat="Aula"
        )
        self.berita_terbit = Berita.objects.create(
            judul="Berita Terbit",
            ringkasan="Ringkasan",
            isi="Isi berita terbit",
            tanggal_terbit=timezone.localdate(),
            status="terbit",
        )
        self.berita_draf = Berita.objects.create(
            judul="Berita Draf",
            ringkasan="Ringkasan",
            isi="Isi draf",
            tanggal_terbit=timezone.localdate(),
            status="draf",
        )
        self.berita_future = Berita.objects.create(
            judul="Berita Masa Depan",
            ringkasan="Ringkasan",
            isi="Isi masa depan",
            tanggal_terbit=timezone.localdate() + timedelta(days=5),
            status="terbit",
        )
        self.staff = User.objects.create_user(username="staff", password="password123", is_staff=True)
        self.regular = User.objects.create_user(username="user", password="password123", is_staff=False)

    def test_public_endpoints_return_200(self):
        for url in [
            "/api/profil/",
            "/api/pengurus/",
            "/api/layanan/",
            f"/api/layanan/{self.layanan.slug}/",
            "/api/berita/",
            f"/api/berita/{self.berita_terbit.slug}/",
            "/api/agenda/?waktu=akan-datang",
            "/api/tautan/",
        ]:
            res = self.client.get(url)
            self.assertEqual(res.status_code, status.HTTP_200_OK, f"Gagal pada {url}")

    def test_draft_and_future_berita_hidden(self):
        res_list = self.client.get("/api/berita/")
        titles = [item["judul"] for item in res_list.data["results"]]
        self.assertIn("Berita Terbit", titles)
        self.assertNotIn("Berita Draf", titles)
        self.assertNotIn("Berita Masa Depan", titles)
        self.assertEqual(self.client.get(f"/api/berita/{self.berita_draf.slug}/").status_code, 404)
        self.assertEqual(self.client.get(f"/api/berita/{self.berita_future.slug}/").status_code, 404)

    def test_post_pesan_valid_returns_201(self):
        res = self.client.post(
            "/api/pesan/",
            {
                "nama": "Budi",
                "email": "budi@example.com",
                "subjek": "Tanya PPDB",
                "pesan": "Assalamualaikum, saya ingin menanyakan jadwal pendaftaran siswa baru.",
            },
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)

    def test_post_pesan_invalid_returns_400(self):
        res = self.client.post(
            "/api/pesan/",
            {"nama": "Budi", "email": "salah", "subjek": "Tes", "pesan": "Pendek"},
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("pesan", res.data)

    def test_kelola_berita_without_token_returns_401(self):
        res = self.client.get("/api/kelola/berita/")
        self.assertEqual(res.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_kelola_berita_permissions_staff_and_non_staff(self):
        # Non-staff -> 403
        token_user = self.client.post(
            "/api/auth/token/", {"username": "user", "password": "password123"}, format="json"
        ).data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token_user}")
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, status.HTTP_403_FORBIDDEN)

        # Staff -> 201
        token_staff = self.client.post(
            "/api/auth/token/", {"username": "staff", "password": "password123"}, format="json"
        ).data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token_staff}")
        res = self.client.post(
            "/api/kelola/berita/",
            {
                "judul": "Berita Baru dari Staf",
                "ringkasan": "Ringkasan berita baru",
                "isi": "Isi lengkap berita baru.",
                "tanggal_terbit": str(timezone.localdate()),
                "status": "draf",
            },
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)

class IntegrationTests(APITestCase):
    def setUp(self):
        from tempfile import TemporaryDirectory
        from django.test import override_settings
        folder = TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.enterContext(override_settings(MEDIA_ROOT=folder.name, STORAGES={
            "default":{"BACKEND":"django.core.files.storage.FileSystemStorage"},
            "staticfiles":{"BACKEND":"django.contrib.staticfiles.storage.StaticFilesStorage"},
        }))

    def test_import_repeat(self):
        from django.core.management import call_command
        from io import StringIO
        for i in range(2):
            call_command("seed_data",stdout=StringIO())
        self.assertEqual((Profil.objects.count(), Layanan.objects.count(), Berita.objects.count(),
                          Agenda.objects.count(), Pengurus.objects.count()),(1,15,6,12,0))
        self.assertTrue(self.client.get("/api/profil/").data["gambar_utama"].startswith("http://testserver/media/"))
        self.assertFalse(Agenda.objects.filter(jam_diketahui=True).exists())
        self.assertEqual(Agenda.objects.filter(sumber__startswith="https://smpbirrulwalidainsragen.sch.id/").count(),12)

    def test_simulation(self):
        from django.core.management import call_command
        from io import StringIO
        call_command("seed_data",simulasi=True,stdout=StringIO())
        self.assertFalse(Profil.objects.exists())
        self.assertFalse(Agenda.objects.exists())

    def test_pesan_edit(self):
        from .models import PesanMasuk
        p=PesanMasuk.objects.create(nama="Uji",email="uji@example.com",subjek="Uji",pesan="Pesan asli dari pengunjung.")
        url=f"/api/kelola/pesan/{p.pk}/"
        self.assertEqual(self.client.get(url).status_code,401)
        self.client.force_authenticate(User.objects.create_user(username="operator",is_staff=True))
        self.assertEqual(self.client.patch(url,{"pesan":"ditimpa","sudah_dibaca":True},format="json").status_code,200)
        p.refresh_from_db()
        self.assertTrue(p.sudah_dibaca)
        self.assertEqual(p.pesan,"Pesan asli dari pengunjung.")
        self.assertEqual(self.client.delete(url).status_code,405)

    def test_upload_search_and_slug(self):
        from pathlib import Path
        self.client.force_authenticate(User.objects.create_user(username="operator",is_staff=True))
        data=dict(judul="Kunjungan",ringkasan="Kabar",isi="Kegiatan kelas",tanggal_terbit=str(timezone.localdate()),status="terbit")
        with (Path(__file__).parent/"seed_assets"/"birrul.png").open("rb") as foto:
            res=self.client.post("/api/kelola/berita/",dict(**data,gambar_sampul=foto),format="multipart")
        self.assertEqual(res.status_code,201,res.data)
        self.assertTrue(res.data["gambar_sampul"].startswith("http://testserver/media/"))
        for i in range(6):
            Berita.objects.create(**data)
        self.assertEqual(Berita.objects.values("slug").distinct().order_by().count(),7)
        self.assertEqual(len(self.client.get("/api/berita/?search=Kunjungan&page=2").data["results"]),1)
        self.assertEqual(self.client.get("/api/berita/?search=xyzabc").data["count"],0)
