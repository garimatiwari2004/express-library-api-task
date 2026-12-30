class RequestLoggerMiddleware:
    """Print one concise log line for every request."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        print(f"{request.method} {request.get_full_path()}")
        return self.get_response(request)
