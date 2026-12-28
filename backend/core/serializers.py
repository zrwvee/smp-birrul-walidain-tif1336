from rest_framework import serializers
from drf_spectacular.utils import extend_schema_field

from .models import Agenda, Berita, Layanan, Pengurus, PesanMasuk, Profil, TautanTerkait


class ProfilSerializer(serializers.ModelSerializer):
    gambar_utama = serializers.ImageField(use_url=True, read_only=True)
    misi_list = serializers.SerializerMethodField()
    angka_penting = serializers.SerializerMethodField()

    class Meta:
        model = Profil
        fields = [
            "nama",
            "nama_singkat",
            "jenis",
            "organisasi_induk",
            "tagline",
            "tentang",
            "sejarah",
            "visi",
            "misi",
            "misi_list",
            "alamat",
            "telepon",
            "email",
            "jam_layanan",
            "gambar_utama",
            "angka_penting",
        ]

    def get_misi_list(self, obj) -> list[str]:
        return [line.strip() for line in obj.misi.splitlines() if line.strip()]

    @extend_schema_field({"type":"array","items":{"type":"object","properties":{"label":{"type":"string"},"nilai":{"type":"string"}}}})
    def get_angka_penting(self, obj):
        return [
            {"label": obj.angka_1_label, "nilai": obj.angka_1_nilai},
            {"label": obj.angka_2_label, "nilai": obj.angka_2_nilai},
            {"label": obj.angka_3_label, "nilai": obj.angka_3_nilai},
        ]


class PengurusSerializer(serializers.ModelSerializer):
    foto = serializers.ImageField(use_url=True, read_only=True)

    class Meta:
        model = Pengurus
        fields = ["id", "nama", "jabatan", "periode", "foto", "urutan"]


class LayananSerializer(serializers.ModelSerializer):
    gambar = serializers.ImageField(use_url=True, read_only=True)

    class Meta:
        model = Layanan
        fields = ["id", "nama", "slug", "ringkasan", "deskripsi", "gambar", "urutan"]


class BeritaSerializer(serializers.ModelSerializer):
    gambar_sampul = serializers.ImageField(use_url=True, required=False, allow_null=True)

    class Meta:
        model = Berita
        fields = [
            "id",
            "judul",
            "slug",
            "ringkasan",
            "isi",
            "gambar_sampul",
            "tanggal_terbit",
            "status",
            "dibuat_pada",
        ]
        read_only_fields = ["id", "slug", "dibuat_pada"]


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ["id", "nama_kegiatan", "waktu_mulai", "tempat", "keterangan", "jam_diketahui", "sumber"]


class PesanMasukSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = ["id", "waktu_kirim", "sudah_dibaca"]

    def validate_pesan(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError("Isi pesan minimal 20 karakter.")
        return value.strip()


class PesanStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim", "sudah_dibaca"]
        read_only_fields = ["id", "nama", "email", "subjek", "pesan", "waktu_kirim"]


class TautanTerkaitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = ["id", "nama", "url", "urutan"]