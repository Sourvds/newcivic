from contextlib import asynccontextmanager

from fastapi import FastAPI
from pydantic import BaseModel, Field

from .services.inference import predictor
from .services.training import train_models


class AnalyzeRequest(BaseModel):
    text: str = Field(min_length=5)
    locationContext: str | None = None
    hasImage: bool = False


@asynccontextmanager
async def lifespan(_: FastAPI):
    train_models()
    predictor.load()
    yield


app = FastAPI(title="LocalPulse AI Engine", version="1.0.0", lifespan=lifespan)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/analyze")
def analyze(payload: AnalyzeRequest):
    combined_text = payload.text
    if payload.locationContext:
        combined_text = f"{combined_text}. near {payload.locationContext}"

    result = predictor.predict(combined_text)

    if payload.hasImage and result["severity"] == "High":
        result["severity"] = "Critical"
        result["predictedResolutionDays"] = max(result["predictedResolutionDays"] - 1, 1)

    return result

