from django.db import models
from django.utils import timezone


class BeritaTerbitManager(models.Manager):
    """Custom manager untuk berita yang sudah terbit dan tanggalnya <= hari ini."""

    def get_queryset(self):
        return (
            super()
            .get_queryset()
            .filter(status="terbit", tanggal_terbit__lte=timezone.localdate())
        )