from django.urls import path

from books import views

urlpatterns = [
    path("", views.books_collection),
    path("<int:book_id>", views.book_detail),
]
