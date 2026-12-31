from django.db import models
from django.contrib.auth.models import User

class Job(models.Model):
    STATUS = [(s, s) for s in ["Applied", "Interview", "Offer", "Rejected"]]
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    company = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=STATUS, default="Applied")
    applied_date = models.DateField()
    interview_date = models.DateField(null=True, blank=True)