from rest_framework import viewsets
from .models import Property, Lead, Client, Document, DocumentVersion, ContractTemplate, PropertyPhoto, SignedDocument
from accounts.models import User
from .serializers import PropertyPhotoSerializer, PropertySerializer, LeadSerializer, ClientSerializer, DocumentSerializer, AgentSerializer, DocumentVersionSerializer, ContractTemplateSerializer, SignedDocumentSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from django.utils.timezone import now, timedelta
import pandas as pd
from django.http import HttpResponse
from .permissions import IsAdmin, IsManager, IsAgent, IsAgentLeadOwner
from .utils import haversine_distance

class PropertyViewSet(viewsets.ModelViewSet):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    permission_classes = [IsAuthenticated]   

class PropertyPhotoViewSet(viewsets.ModelViewSet):
    queryset = PropertyPhoto.objects.all()
    serializer_class = PropertyPhotoSerializer
    permission_classes = [IsAuthenticated]


class LeadViewSet(viewsets.ModelViewSet):
    queryset = Lead.objects.all()
    serializer_class = LeadSerializer
    permission_classes = [IsAuthenticated, IsAgentLeadOwner]

class ClientViewSet(viewsets.ModelViewSet):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer
    permission_classes = [IsAuthenticated, IsAgentLeadOwner]

class AgentViewSet(viewsets.ModelViewSet):
    queryset = User.objects.filter(role="AGENT")
    serializer_class = AgentSerializer
    permission_classes = [IsAuthenticated, IsAdmin]  

@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdmin])
def properties_radius(request):
    try:
        lat = float(request.query_params.get("lat"))
        lon = float(request.query_params.get("lon"))
        radius_km = float(request.query_params.get("radius_km", 5))
    except (TypeError, ValueError):
        return Response({"error": "Invalid or missing parameters"}, status=400)

    # filter properties
    results = []
    for prop in Property.objects.exclude(latitude__isnull=True).exclude(longitude__isnull=True):
        distance = haversine_distance(lat, lon, prop.latitude, prop.longitude)
        if distance <= radius_km:
            results.append(prop)

    serializer = PropertySerializer(results, many=True)
    return Response(serializer.data, status=200)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def property_analytics(request):
    data = []
    for prop in Property.objects.all():
        total_leads = Lead.objects.filter(property=prop).count()
        # Time on market (days since creation)
        days_on_market = (now() - prop.created_at).days
        data.append({
            "id": prop.id,
            "title": prop.title,
            "total_leads": total_leads,
            "days_on_market": days_on_market,
        })
    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def agent_analytics(request):
    data = []
    agents = User.objects.filter(role="AGENT")
    for agent in agents:
        deals_closed = Lead.objects.filter(agent=agent, status="CONVERTED").count()
        total_leads = Lead.objects.filter(agent=agent).count()
        data.append({
            "agent_id": agent.id,
            "agent_name": agent.username,
            "total_leads": total_leads,
            "deals_closed": deals_closed,
        })
    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def sales_report(request):
    period = request.GET.get("period", "monthly")  # monthly or quarterly
    today = now()
    if period == "monthly":
        start_date = today - timedelta(days=30)
    else:  # quarterly
        start_date = today - timedelta(days=90)
    
    leads = Lead.objects.filter(status="CONVERTED", updated_at__gte=start_date)
    total_sales = sum([lead.property.price for lead in leads if lead.property])
    report_data = {
        "period": period,
        "total_converted_leads": leads.count(),
        "total_sales": total_sales,
    }
    return Response(report_data)

@api_view(['GET'])
def export_properties_csv(request):
    queryset = Property.objects.all()
    data = []
    for prop in queryset:
        data.append({
            "title": prop.title,
            "price": prop.price,
            "city": prop.city,
            "agent": prop.agent.username if prop.agent else None,
        })
    df = pd.DataFrame(data)
    response = HttpResponse(content_type="text/csv")
    response['Content-Disposition'] = 'attachment; filename="properties.csv"'
    df.to_csv(path_or_buf=response, index=False)
    return response

@api_view(['GET'])
def export_properties_excel(request):
    queryset = Property.objects.all()
    data = []
    for prop in queryset:
        data.append({
            "title": prop.title,
            "price": prop.price,
            "city": prop.city,
            "agent": prop.agent.username if prop.agent else None,
        })
    df = pd.DataFrame(data)
    response = HttpResponse(content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
    response['Content-Disposition'] = 'attachment; filename="properties.xlsx"'
    df.to_excel(response, index=False)
    return response

class DocumentViewSet(viewsets.ModelViewSet):
    queryset = Document.objects.all()
    serializer_class = DocumentSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=True, methods=['post'])
    def upload_version(self, request, pk=None):
        document = self.get_object()
        file = request.FILES.get('file')
        notes = request.data.get('change_notes', '')
        if not file:
            return Response({"error": "File required"}, status=status.HTTP_400_BAD_REQUEST)
        version_number = document.version + 1
        DocumentVersion.objects.create(
            document=document,
            file=file,
            version_number=version_number,
            uploaded_by=request.user,
            change_notes=notes
        )
        document.version = version_number
        document.save()
        return Response({"message": f"Version {version_number} uploaded successfully."})

class ContractTemplateViewSet(viewsets.ModelViewSet):
    queryset = ContractTemplate.objects.all()
    serializer_class = ContractTemplateSerializer
    permission_classes = [IsAuthenticated]

class SignedDocumentViewSet(viewsets.ModelViewSet):
    queryset = SignedDocument.objects.all()
    serializer_class = SignedDocumentSerializer
    permission_classes = [IsAuthenticated]