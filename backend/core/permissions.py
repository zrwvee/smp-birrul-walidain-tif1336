from rest_framework.permissions import BasePermission


class IsStaffMember(BasePermission):
    """Custom permission: hanya user yang sudah login dan is_staff=True."""

    message = "Akses ditolak. Hanya pengurus staf yang diizinkan."

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)