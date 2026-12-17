from django.shortcuts import render, HttpResponse, redirect, get_object_or_404
from .models import Review, Post
from .forms import ReviewForm

def home(request):
    posts = Post.objects.all()
    reviews = Review.objects.all().order_by('-date')
    return render(request, 'html/home.html', {'posts': posts, 'reviews': reviews})
    # return render(request, "./html/home.html");
    # return HttpResponse("hello world");

def submit_review(request):
    if request.method == 'POST':
        form = ReviewForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('home')
    else:
        form = ReviewForm()
    return render(request, 'html/submit_review.html', {'form': form})

def update_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)
    if request.method == 'POST':
        form = ReviewForm(request.POST, instance=review)
        if form.is_valid():
            form.save()
        return redirect('home')
    else:
        form = ReviewForm(instance=review)
    return render(request, 'html/update_review.html', {'form': form})

def delete_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)
    if request.method == 'POST':
        review.delete_review()
        return redirect('home')
    return render(request, 'html/delete_review.html', {'review': review})

def post_detail(request, post_id):
    post = get_object_or_404(Post, pk=post_id)
    return render(request, './html/post_detail.html', {'post': post})
    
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