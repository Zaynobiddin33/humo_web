import re
from django import template

register = template.Library()


@register.simple_tag(takes_context=True)
def switch_lang_url(context, lang_code):
    request = context.get("request")
    if not request:
        return f"/{lang_code}/"
    path = request.path
    # Replace the current language prefix with the new one
    new_path = re.sub(r"^/[a-z]{2}/", f"/{lang_code}/", path)
    return new_path
