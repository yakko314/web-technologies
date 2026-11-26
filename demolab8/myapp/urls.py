from django.urls import path
from . import views

from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('', views.loadingscreen, name='loadingscreen'),
    # path('login/', views.login, name='login'),
    path('home/', views.home, name='home'),
    path("universities/", views.universities, name="universities"),
    path("chatbot/", views.chatbot, name="chatbot"),
    path("galerie/", views.galerie, name="galerie"),
    path("login/", views.login_view, name="login"),
    path("register/", views.register_view, name="register"),
    path("pokemon/", views.pokemon_view, name="pokemon"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)