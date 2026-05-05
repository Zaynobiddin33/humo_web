from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("mission/", views.mission, name="mission"),
    path("about/", views.about, name="about"),
    path("olympiad/", views.olympiad, name="olympiad"),
    path("contact/", views.contact, name="contact"),
    path("legal/privacy/", views.privacy, name="privacy"),
    path("legal/terms/", views.terms, name="terms"),
]
