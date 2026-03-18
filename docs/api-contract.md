# API Contract

## Backend
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/complaints`
- `GET /api/complaints/me`
- `GET /api/complaints/:id`
- `GET /api/complaints/public/map`
- `GET /api/admin/complaints`
- `PATCH /api/admin/complaints/:id/status`
- `GET /api/admin/analytics/summary`

## AI Service
- `GET /health`
- `POST /analyze`

### Analyze Request
```json
{
  "text": "Water leakage near main road since three days",
  "locationContext": "MG Road, Mumbai",
  "hasImage": true
}
```

### Analyze Response
```json
{
  "category": "Water",
  "severity": "Critical",
  "department": "Water Supply Department",
  "predictedResolutionDays": 2,
  "confidence": {
    "category": 0.93,
    "severity": 0.88
  },
  "modelVersion": "hybrid-tfidf-v1"
}
```

