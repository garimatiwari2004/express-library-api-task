from django.http import JsonResponse
from django.urls import include, path

from books import views


def not_found(request, exception=None):
    return JsonResponse({"message": "Route not found"}, status=404)


urlpatterns = [
    path("", views.home),
    path("books", include("books.urls")),
    # The first include supports Express-style /books and /books/1 URLs.
    # This include also accepts /books/ as the collection endpoint.
    path("books/", include("books.urls")),
    path("about.html", views.about_page),
    path("crash", views.crash),
]

handler404 = not_found
