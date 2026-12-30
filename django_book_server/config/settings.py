from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
SECRET_KEY = "local-development-only-book-server-key"
DEBUG = False
ALLOWED_HOSTS = ["localhost", "127.0.0.1", "testserver"]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"
ASGI_APPLICATION = "config.asgi.application"

# This exercise stores its books in a Python list and does not use a database.
INSTALLED_APPS = ["books"]
MIDDLEWARE = [
    "books.middleware.logger.RequestLoggerMiddleware",
    "books.middleware.error_handler.JsonErrorHandlerMiddleware",
]

TEMPLATES = []
APPEND_SLASH = False
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
