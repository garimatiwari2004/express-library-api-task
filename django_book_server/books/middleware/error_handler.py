from django.http import JsonResponse


class JsonErrorHandlerMiddleware:
    """Convert uncaught view exceptions to the task's JSON error response."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        return self.get_response(request)

    def process_exception(self, request, exception):
        status = getattr(exception, "status", 500)
        message = str(exception) or "Internal server error"
        return JsonResponse({"message": message}, status=status)
