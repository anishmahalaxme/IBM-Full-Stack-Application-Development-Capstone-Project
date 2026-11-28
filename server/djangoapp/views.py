import json
import logging

from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import CarMake
from .restapis import analyze_review_sentiments, get_request, post_review

logger = logging.getLogger(__name__)


@csrf_exempt
def login_user(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST required"}, status=405)
    try:
        data = json.loads(request.body or b"{}")
        username = data.get("userName") or data.get("username")
        password = data.get("password")
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    user = authenticate(request, username=username, password=password)
    if user is None:
        return JsonResponse({"userName": username, "error": "Invalid credentials"}, status=401)
    login(request, user)
    return JsonResponse({"userName": username, "status": "Authenticated"})


@csrf_exempt
def logout_request(request):
    logout(request)
    return JsonResponse({"status": "Logged out"})


@csrf_exempt
def registration(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST required"}, status=405)
    try:
        data = json.loads(request.body or b"{}")
        username = data["userName"]
        password = data["password"]
        email = data.get("email", "")
        first_name = data.get("firstName", "")
        last_name = data.get("lastName", "")
    except (KeyError, json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"error": "userName and password are required"}, status=400)

    if User.objects.filter(username=username).exists():
        return JsonResponse({"error": "Username already exists"}, status=409)
    user = User.objects.create_user(
        username=username,
        password=password,
        email=email,
        first_name=first_name,
        last_name=last_name,
    )
    return JsonResponse({"userName": user.username, "status": "Registered"}, status=201)


def get_dealers(request):
    try:
        return JsonResponse({"status": 200, "dealers": get_request("fetchDealers")})
    except Exception as exc:
        logger.exception("Unable to retrieve dealers")
        return JsonResponse({"status": 502, "error": str(exc)}, status=502)


def get_dealers_by_state(request, state):
    try:
        return JsonResponse({"status": 200, "dealers": get_request(f"fetchDealers/{state}")})
    except Exception as exc:
        logger.exception("Unable to retrieve dealers by state")
        return JsonResponse({"status": 502, "error": str(exc)}, status=502)


def get_dealer_details(request, dealer_id):
    try:
        return JsonResponse({"status": 200, "dealer": get_request(f"fetchDealer/{dealer_id}")})
    except Exception as exc:
        logger.exception("Unable to retrieve dealer")
        return JsonResponse({"status": 502, "error": str(exc)}, status=502)


def get_dealer_reviews(request, dealer_id):
    try:
        return JsonResponse({"status": 200, "reviews": get_request(f"fetchReviews/dealer/{dealer_id}")})
    except Exception as exc:
        logger.exception("Unable to retrieve reviews")
        return JsonResponse({"status": 502, "error": str(exc)}, status=502)


def get_cars(request):
    try:
        rows = []
        for make in CarMake.objects.prefetch_related("models").all():
            for model in make.models.all():
                rows.append({"CarMake": make.name, "CarModel": model.name})
        return JsonResponse({"CarModels": rows, "status": 200})
    except Exception as exc:
        logger.exception("Unable to retrieve cars")
        return JsonResponse({"status": 500, "error": str(exc)}, status=500)


@csrf_exempt
def add_review(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST required"}, status=405)
    try:
        data = json.loads(request.body or b"{}")
        sentiment = analyze_review_sentiments(data["review"])
        data["sentiment"] = sentiment.get("sentiment", sentiment)
        return JsonResponse({"status": 200, "review": post_review(data)})
    except (KeyError, json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"error": "Review payload is incomplete"}, status=400)
    except Exception as exc:
        logger.exception("Unable to post review")
        return JsonResponse({"status": 502, "error": str(exc)}, status=502)
