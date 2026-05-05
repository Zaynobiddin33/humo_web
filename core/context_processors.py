from django.utils.translation import get_language
from .translations import TRANSLATIONS


def translations_context(request):
    lang = get_language() or "en"
    if lang not in TRANSLATIONS:
        lang = "en"
    t = TRANSLATIONS[lang]
    return {
        "t": t,
        "current_lang": lang,
        "languages": [("en", "EN"), ("uz", "UZ"), ("ru", "RU")],
    }
