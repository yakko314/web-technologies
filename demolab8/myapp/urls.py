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
    path('submit-review/', views.submit_review, name="submit_review"),
    path('update-review/<int:review_id>/', views.update_review, name='update_review'),
    path('delete-review/<int:review_id>/', views.delete_review, name='delete_review'),
    path('post/<int:post_id>/', views.post_detail, name='post_detail'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)