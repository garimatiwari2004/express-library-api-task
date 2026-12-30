from pathlib import Path

from django.conf import settings
from django.http import FileResponse, HttpResponse, JsonResponse
from django.views.decorators.csrf import csrf_exempt

from books.data.books import books
from books.middleware.validate_book import require_valid_book


def home(request):
    if request.method != "GET":
        return JsonResponse({"message": "Method not allowed"}, status=405)
    return HttpResponse("Welcome to the Book Server")


def about_page(request):
    if request.method != "GET":
        return JsonResponse({"message": "Method not allowed"}, status=405)
    file_path = Path(settings.BASE_DIR) / "public" / "about.html"
    return FileResponse(file_path.open("rb"), content_type="text/html; charset=utf-8")


def crash(request):
    if request.method != "GET":
        return JsonResponse({"message": "Method not allowed"}, status=405)
    raise RuntimeError("Server crashed intentionally!")


@csrf_exempt
def books_collection(request):
    if request.method == "GET":
        author = request.GET.get("author", "").casefold()
        result = [book for book in books if author in book["author"].casefold()]
        return JsonResponse(result, safe=False)

    if request.method == "POST":
        return create_book(request)

    return JsonResponse({"message": "Method not allowed"}, status=405)


@csrf_exempt
def create_book(request):
    return _create_book_validated(request)


@require_valid_book
def _create_book_validated(request):
    body = request.book_body
    new_id = max((book["id"] for book in books), default=0) + 1
    book = {
        "id": new_id,
        "title": body["title"],
        "author": body["author"],
        "year": body["year"],
    }
    books.append(book)
    return JsonResponse(book, status=201)


@csrf_exempt
def book_detail(request, book_id):
    book = next((item for item in books if item["id"] == book_id), None)
    if book is None:
        return JsonResponse({"message": "Book not found"}, status=404)

    if request.method == "GET":
        return JsonResponse(book)
    if request.method == "PUT":
        return update_book(request, book)
    if request.method == "DELETE":
        books.remove(book)
        return JsonResponse({"message": "Book deleted"})
    return JsonResponse({"message": "Method not allowed"}, status=405)


def update_book(request, book):
    return _update_book_validated(request, book)


@require_valid_book
def _update_book_validated(request, book):
    body = request.book_body
    book.update(title=body["title"], author=body["author"], year=body["year"])
    return JsonResponse(book)
