from rest_framework import routers
from .views import ContractTemplateViewSet, PropertyPhotoViewSet, PropertyViewSet, ClientViewSet, LeadViewSet, DocumentViewSet, AgentViewSet, ContractTemplateViewSet, SignedDocumentViewSet
from .views import properties_radius, property_analytics, agent_analytics, sales_report, export_properties_csv, export_properties_excel
from django.urls import path, include

router = routers.DefaultRouter()
router.register(r"properties", PropertyViewSet)
router.register(r"clients", ClientViewSet)
router.register(r"leads", LeadViewSet)
router.register(r"documents", DocumentViewSet)
router.register(r"agents", AgentViewSet)
router.register(r'contract-templates', ContractTemplateViewSet)
router.register(r'signed-documents', SignedDocumentViewSet)
router.register(r"property-photos", PropertyPhotoViewSet)

urlpatterns = [
    path("properties/radius/", properties_radius, name="properties-radius"),
    path("", include(router.urls)),
    path("analytics/properties/", property_analytics, name="property-analytics"),
    path("analytics/agents/", agent_analytics, name="agent-analytics"),
    path("reports/sales/", sales_report, name="sales-report"),
    path("export/properties/csv/", export_properties_csv, name="export-properties-csv"),
    path("export/properties/excel/", export_properties_excel, name="export-properties-excel"),
]
