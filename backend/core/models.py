from django.db import models
from accounts.models import User

class Property(models.Model):
    CATEGORY_CHOICES = [
        ("RESIDENTIAL", "Residential"),
        ("COMMERCIAL", "Commercial"),
        ("RENTAL", "Rental"),
        ("SALE", "Sale"),
    ]

    STATUS_CHOICES = [
        ("AVAILABLE", "Available"),
        ("UNDER_CONTRACT", "Under Contract"),
        ("SOLD", "Sold"),
        ("RENTED", "Rented"),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=12, decimal_places=2)
    city = models.CharField(max_length=100)
    agent = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, 
        limit_choices_to={'role': 'AGENT'}
    )
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="RESIDENTIAL")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="AVAILABLE")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title


class Client(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"

class Lead(models.Model):
    STATUS_CHOICES = [
        ("NEW", "New"),
        ("CONTACTED", "Contacted"),
        ("IN_PROGRESS", "In Progress"),
        ("CONVERTED", "Converted"),
        ("LOST", "Lost"),
    ]

    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name="leads")
    property = models.ForeignKey(Property, on_delete=models.SET_NULL, null=True)
    agent = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, limit_choices_to={'role':'AGENT'})
    budget = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="NEW")
    pipeline_stage = models.CharField(max_length=50, default="Lead")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Lead: {self.client} for {self.property}"

class Agent(User):
    class Meta:
        proxy = True
        verbose_name = "Agent"
        verbose_name_plural = "Agents"

class CommunicationLog(models.Model):
    TYPE_CHOICES = [
        ("CALL", "Call"),
        ("EMAIL", "Email"),
        ("MEETING", "Meeting"),
    ]

    lead = models.ForeignKey(Lead, on_delete=models.CASCADE, related_name="communications")
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name="communications", null=True, blank=True)
    agent = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, limit_choices_to={'role':'AGENT'})
    communication_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    notes = models.TextField(blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.communication_type} - {self.lead}"

class Document(models.Model):
    file = models.FileField(upload_to="documents/")
    name = models.CharField(max_length=255)
    property = models.ForeignKey("Property", on_delete=models.CASCADE, null=True, blank=True, related_name="documents")
    client = models.ForeignKey("Client", on_delete=models.CASCADE, null=True, blank=True, related_name="documents")
    uploaded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    category = models.CharField(max_length=50, default="General")  # e.g., Contract, Lease, Report
    version = models.IntegerField(default=1)
    is_signed = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class DocumentVersion(models.Model):
    document = models.ForeignKey(Document, on_delete=models.CASCADE, related_name="versions")
    file = models.FileField(upload_to="documents/versions/")
    version_number = models.IntegerField()
    uploaded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    change_notes = models.TextField(blank=True)

    def __str__(self):
        return f"{self.document.name} - v{self.version_number}"

class ContractTemplate(models.Model):
    name = models.CharField(max_length=255)
    template_file = models.FileField(upload_to="contract_templates/")
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class SignedDocument(models.Model):
    document = models.ForeignKey(Document, on_delete=models.CASCADE)
    signed_by = models.ForeignKey(User, on_delete=models.CASCADE)
    signature_file = models.FileField(upload_to="signed_documents/")
    signed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.document.name} signed by {self.signed_by.username}"
    
class PropertyPhoto(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name="photos")
    image = models.ImageField(upload_to="property_photos/")
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Photo for {self.property.title}"
