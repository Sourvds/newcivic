import re
from functools import lru_cache

from sklearn.feature_extraction.text import ENGLISH_STOP_WORDS


@lru_cache(maxsize=1)
def stop_words() -> set[str]:
    return set(ENGLISH_STOP_WORDS)


def normalize_text(text: str) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9\s]", " ", text.lower())
    tokens = [token for token in cleaned.split() if token and token not in stop_words()]
    return " ".join(tokens)

