from accounts.models import User
from .models import Lead
import random
import math

def assign_lead_to_agent(lead):
    agent = User.objects.filter(role="AGENT").first()
    if agent:
        lead.agent = agent
        lead.save(update_fields=["agent"])
    return agent

def haversine_distance(lat1, lon1, lat2, lon2):
    R = 6371 
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lambda = math.radians(lon2 - lon1)

    a = math.sin(d_phi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(d_lambda / 2) ** 2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return R * c
