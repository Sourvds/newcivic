# AI Pipeline Notes

## Hybrid MVP
- Text normalization removes punctuation, lowercases, and strips common stop words.
- TF-IDF + Logistic Regression predicts `category` and `severity`.
- Rule-based routing maps category to department.
- ETA uses seeded historical averages adjusted by severity multipliers.

## Why This Approach
- Performs well on small labeled datasets.
- Keeps the logic explainable during viva.
- Preserves the microservice interface for a future DistilBERT upgrade.

