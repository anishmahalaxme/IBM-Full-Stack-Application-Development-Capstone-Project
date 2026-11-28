import os
import requests
from dotenv import load_dotenv

load_dotenv()
backend_url = os.getenv("backend_url", "http://localhost:3030").rstrip("/")
sentiment_analyzer_url = os.getenv("sentiment_analyzer_url", "").rstrip("/")


def get_request(endpoint, **kwargs):
    response = requests.get(f"{backend_url}/{endpoint.lstrip('/')}", params=kwargs, timeout=10)
    response.raise_for_status()
    return response.json()


def analyze_review_sentiments(text):
    # Use the configured course sentiment service when present. The local keyword
    # fallback keeps the demo usable when that external service is not configured.
    if sentiment_analyzer_url:
        try:
            response = requests.get(
                f"{sentiment_analyzer_url}/analyze/{requests.utils.quote(text, safe='')}",
                timeout=5,
            )
            response.raise_for_status()
            result = response.json()
            return result if isinstance(result, dict) else {"sentiment": str(result)}
        except requests.RequestException:
            pass
    positive = {"good", "great", "excellent", "helpful", "friendly", "fast", "love", "best", "happy"}
    negative = {"bad", "poor", "worst", "rude", "slow", "broken", "expensive", "terrible", "hate"}
    words = {word.strip(".,!?;:").lower() for word in text.split()}
    score = len(words & positive) - len(words & negative)
    label = "positive" if score > 0 else "negative" if score < 0 else "neutral"
    return {"sentiment": label}


def post_review(data_dict):
    response = requests.post(f"{backend_url}/insert_review", json=data_dict, timeout=10)
    response.raise_for_status()
    return response.json()
