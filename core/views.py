from django.shortcuts import render


def home(request):
    return render(request, "pages/home.html")


def mission(request):
    return render(request, "pages/mission.html")


def about(request):
    return render(request, "pages/about.html")


def olympiad(request):
    return render(request, "pages/olympiad.html")


def contact(request):
    return render(request, "pages/contact.html")


def privacy(request):
    return render(request, "pages/privacy.html")


def terms(request):
    return render(request, "pages/terms.html")
