from app.services.inference import predictor


def test_predictor_returns_expected_fields():
    result = predictor.predict("Water leakage near market since three days")

    assert result["category"] in {"Water", "Road", "Sanitation", "Electricity", "Other"}
    assert result["severity"] in {"Low", "Medium", "High", "Critical"}
    assert "department" in result
    assert "predictedResolutionDays" in result

