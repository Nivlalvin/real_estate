from django.contrib import admin
from .models import Property, Lead, Client, Document, Agent, CommunicationLog

@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = ("title", "price", "city", "agent", "created_at")
    list_filter = ("city", "agent")
    search_fields = ("title", "city", "address")

@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ("first_name", "last_name", "email", "phone", "created_at")
    search_fields = ("first_name", "last_name", "email", "phone")

@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ("client", "property", "agent", "status", "pipeline_stage", "created_at")
    list_filter = ("status", "pipeline_stage", "agent")
    search_fields = ("client__first_name", "client__last_name", "property__title")

@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ("name", "property", "client", "uploaded_at")
    list_filter = ("property", "client")
    search_fields = ("name",)

@admin.register(Agent)
class AgentAdmin(admin.ModelAdmin):
    list_display = ("username", "email", "first_name", "last_name", "is_active")
    search_fields = ("username", "email", "first_name", "last_name")
    list_filter = ("is_active",)

@admin.register(CommunicationLog)
class CommunicationLogAdmin(admin.ModelAdmin):
    list_display = ("lead", "client", "agent", "communication_type", "timestamp")
    list_filter = ("communication_type", "agent")
    search_fields = ("lead__client__first_name", "lead__client__last_name", "notes")
