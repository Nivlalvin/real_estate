from rest_framework import permissions

class IsAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.role == "ADMIN"

class IsManager(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.role in ["ADMIN", "MANAGER"]

class IsAgent(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.role in ["ADMIN", "MANAGER", "AGENT"]

class IsAgentLeadOwner(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.user.role in ["ADMIN", "MANAGER"]:
            return True
        return obj.agent == request.user
