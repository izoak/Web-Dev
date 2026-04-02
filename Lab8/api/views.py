from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from .models import Book

def book_list(request):
    books = list(Book.objects.all().values('id', 'title', 'author', 'pages', 'is_available'))
    return JsonResponse(books, safe=False)

def book_detail(request, pk):
    book = get_object_or_404(Book, pk=pk)
    data = {
        "id": book.id,
        "title": book.title,
        "author": book.author,
        "pages": book.pages,
        "is_available": book.is_available,
    }
    return JsonResponse(data)

def book_seen(request, pk):
    book = get_object_or_404(Book, pk=pk)
    book.seen += 1
    book.save()
    data = {
        "id": book.id,
        "title": book.title,
        "author": book.author,
        "pages": book.pages,
        "is_available": book.is_available,
        "seen": book.seen,
    }
    return JsonResponse(data)