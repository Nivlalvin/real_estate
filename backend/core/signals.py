from django.db.models.signals import post_save
from django.dispatch import receiver
from django.core.mail import send_mail
from django.conf import settings
from .models import Lead
from .utils import assign_lead_to_agent

def send_email_safe(subject, message, recipient_list):
    """
    Sends an email to the provided list of recipients.
    This function no longer skips email sending during tests.
    """
    if recipient_list:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=recipient_list,
            fail_silently=True,
        )

@receiver(post_save, sender=Lead)
def handle_lead_signals(sender, instance, created, **kwargs):
    # A new lead has been created
    if created:
        agent = assign_lead_to_agent(instance)

        # Notify client
        send_email_safe(
            subject="Thank you for your interest",
            message=f"Hi {instance.client.first_name}, "
                    f"thank you for submitting your inquiry about {instance.property.title if instance.property else 'our properties'}.",
            recipient_list=[instance.client.email],
        )

        # Notify assigned agent
        if agent:
            send_email_safe(
                subject="New Lead Assigned",
                message=f"Hi {agent.username}, a new lead ({instance.client.first_name} {instance.client.last_name}) "
                        f"has been assigned to you.",
                recipient_list=[agent.email],
            )

    # An existing lead has been converted
    if not created and instance.status == "CONVERTED" and instance.agent:
        client = instance.client
        client.save()

        # Notify agent
        send_email_safe(
            subject="Deal Closed",
            message=f"Congratulations! Lead {client.first_name} {client.last_name} "
                    f"has been converted to a client.",
            recipient_list=[instance.agent.email],
        )