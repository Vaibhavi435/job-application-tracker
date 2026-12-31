from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView
from jobs.views import JobViewSet
from jobs.views import JobViewSet, RegisterView 
router = DefaultRouter()
router.register("jobs", JobViewSet, basename="job")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/login/", TokenObtainPairView.as_view()),
    path("api/", include(router.urls)),
    path("api/register/", RegisterView.as_view()),
]