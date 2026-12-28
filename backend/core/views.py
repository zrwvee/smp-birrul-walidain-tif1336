from django.utils import timezone
from drf_spectacular.utils import extend_schema, OpenApiParameter
from rest_framework import filters, mixins, status, viewsets
from rest_framework.pagination import PageNumberPagination
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from .models import Agenda, Berita, Layanan, Pengurus, PesanMasuk, Profil, TautanTerkait
from .permissions import IsStaffMember
from .serializers import (
    AgendaSerializer,
    BeritaSerializer,
    LayananSerializer,
    PengurusSerializer,
    PesanMasukSerializer,
    PesanStatusSerializer,
    ProfilSerializer,
    TautanTerkaitSerializer,
)


class BeritaPagination(PageNumberPagination):
    page_size = 6
    page_size_query_param = None


class PesanThrottle(AnonRateThrottle):
    scope = "pesan_kontak"


class ProfilView(APIView):
    serializer_class = ProfilSerializer
    permission_classes = [AllowAny]

    def get(self, request):
        profil = Profil.objects.first()
        if not profil:
            return Response({"detail": "Profil belum tersedia."}, status=status.HTTP_404_NOT_FOUND)
        serializer = ProfilSerializer(profil, context={"request": request})
        return Response(serializer.data)


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"


class BeritaPublikViewSet(viewsets.ReadOnlyModelViewSet):
    def get_queryset(self):
        return Berita.terbit.all()
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]
    pagination_class = BeritaPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]
    lookup_field = "slug"


class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    @extend_schema(parameters=[OpenApiParameter("waktu", str, enum=["akan-datang","selesai"])])
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = Agenda.objects.all()
        waktu = self.request.query_params.get("waktu")
        now = timezone.now()
        if waktu == "akan-datang":
            return qs.filter(waktu_mulai__gte=now).order_by("waktu_mulai")
        if waktu == "selesai":
            return qs.filter(waktu_mulai__lt=now).order_by("-waktu_mulai")
        return qs.order_by("waktu_mulai")


class TautanTerkaitViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanTerkaitSerializer
    permission_classes = [AllowAny]


class PesanMasukCreateView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [PesanThrottle]

    @extend_schema(request=PesanMasukSerializer, responses={201: PesanMasukSerializer, 400: dict, 429:dict})
    def post(self, request):
        serializer = PesanMasukSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# --- Endpoint Kelola (Khusus Staf) ---


class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all()
    serializer_class = BeritaSerializer
    permission_classes = [IsStaffMember]
    parser_classes = [MultiPartParser, FormParser, JSONParser]


class KelolaPesanViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    queryset = PesanMasuk.objects.all().order_by("-waktu_kirim")
    serializer_class = PesanStatusSerializer
    permission_classes = [IsStaffMember]