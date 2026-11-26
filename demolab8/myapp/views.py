from django.shortcuts import render, HttpResponse


def home(request):
    return render(request, "./html/home.html");
    # return HttpResponse("hello world");

def loadingscreen(request):
    return render(request, "./html/loading.html");

def universities(request):
    return render(request, "html/universities.html")

def chatbot(request):
    return render(request, "html/chatbot.html")

def galerie(request):
    return render(request, "html/galerie.html")

def login_view(request):
    return render(request, "html/login.html")

def register_view(request):
    return render(request, "html/register.html")

def pokemon_view(request):
    return render(request, "html/pokeapi.html")