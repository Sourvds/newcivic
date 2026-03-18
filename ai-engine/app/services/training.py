from __future__ import annotations

import json
from pathlib import Path

import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

from .preprocessing import normalize_text

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_PATH = BASE_DIR / "data" / "complaints.csv"
MODEL_DIR = BASE_DIR / "models"


def _build_pipeline() -> Pipeline:
    return Pipeline(
        steps=[
          ("vectorizer", TfidfVectorizer(preprocessor=normalize_text, ngram_range=(1, 2))),
          ("classifier", LogisticRegression(max_iter=1000))
        ]
    )


def train_models() -> None:
    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    df = pd.read_csv(DATA_PATH)
    category_pipeline = _build_pipeline()
    severity_pipeline = _build_pipeline()

    category_pipeline.fit(df["text"], df["category"])
    severity_pipeline.fit(df["text"], df["severity"])

    joblib.dump(category_pipeline, MODEL_DIR / "category_model.joblib")
    joblib.dump(severity_pipeline, MODEL_DIR / "severity_model.joblib")

    eta_lookup = (
        df.groupby(["category", "severity"])["resolution_days"]
        .mean()
        .round()
        .astype(int)
        .to_dict()
    )

    metadata = {
        "modelVersion": "hybrid-tfidf-v1",
        "categories": sorted(df["category"].unique().tolist()),
        "severityLevels": sorted(df["severity"].unique().tolist()),
        "etaLookup": {f"{key[0]}::{key[1]}": value for key, value in eta_lookup.items()}
    }

    (MODEL_DIR / "metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

