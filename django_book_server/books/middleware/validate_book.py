from django.http import JsonResponse


def validate_book(body):
    """Return a helpful error string, or None when a book body is valid."""
    if not isinstance(body, dict):
        return "Request body must be a JSON object"

    if not body.get("title") or not body.get("author") or "year" not in body:
        return "title, author, and year are all required"

    year = body["year"]
    if isinstance(year, bool) or not isinstance(year, (int, float)):
        return "year must be a number"

    return None


def require_valid_book(view_func):
    """Validate JSON bodies for the POST and PUT endpoints."""
    def wrapped(request, *args, **kwargs):
        import json

        try:
            body = json.loads(request.body)
        except (json.JSONDecodeError, UnicodeDecodeError):
            return JsonResponse({"message": "Invalid JSON body"}, status=400)

        error = validate_book(body)
        if error:
            return JsonResponse({"message": error}, status=400)

        request.book_body = body
        return view_func(request, *args, **kwargs)

    return wrapped
