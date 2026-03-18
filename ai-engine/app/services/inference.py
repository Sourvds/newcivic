from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import joblib

from .training import MODEL_DIR, train_models

DEPARTMENT_MAP = {
    "Road": "Road & Infrastructure",
    "Water": "Water Supply Department",
    "Sanitation": "Sanitation Department",
    "Electricity": "Electricity Department",
    "Other": "Manual Review"
}

SEVERITY_MULTIPLIER = {
    "Low": 1.2,
    "Medium": 1.0,
    "High": 0.85,
    "Critical": 0.6
}


class Predictor:
    def __init__(self) -> None:
        self._category_model = None
        self._severity_model = None
        self._metadata: dict[str, Any] | None = None

    def load(self) -> None:
        if not (MODEL_DIR / "category_model.joblib").exists():
          train_models()

        self._category_model = joblib.load(MODEL_DIR / "category_model.joblib")
        self._severity_model = joblib.load(MODEL_DIR / "severity_model.joblib")
        self._metadata = json.loads((MODEL_DIR / "metadata.json").read_text(encoding="utf-8"))

    def predict(self, text: str) -> dict[str, Any]:
        if self._category_model is None or self._severity_model is None or self._metadata is None:
            self.load()

        assert self._category_model is not None
        assert self._severity_model is not None
        assert self._metadata is not None

        category = self._category_model.predict([text])[0]
        severity = self._severity_model.predict([text])[0]

        category_proba = max(self._category_model.predict_proba([text])[0])
        severity_proba = max(self._severity_model.predict_proba([text])[0])

        eta_lookup = self._metadata["etaLookup"]
        base_eta = eta_lookup.get(f"{category}::{severity}", 5)
        adjusted_eta = max(round(base_eta * SEVERITY_MULTIPLIER.get(severity, 1.0)), 1)

        return {
            "category": category,
            "severity": severity,
            "department": DEPARTMENT_MAP.get(category, "Manual Review"),
            "predictedResolutionDays": adjusted_eta,
            "confidence": {
                "category": round(float(category_proba), 3),
                "severity": round(float(severity_proba), 3)
            },
            "modelVersion": self._metadata["modelVersion"]
        }


predictor = Predictor()

