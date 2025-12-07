# 🔄 Feature Flow Diagram

## Fertilizer Advisor Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERACTION                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  1. User clicks "Fertilizer Advisor" in sidebar             │
│     → Navigates to /dashboard/fertilizer-advisor            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  2. User fills form:                                         │
│     • Crop Type: "Rice" (text input)                        │
│     • Soil Type: "Clay" (dropdown)                          │
│     • Season: "Monsoon" (optional dropdown)                 │
│     • Clicks "Get Recommendation" button                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Frontend sends POST request:                            │
│     URL: /api/fertilizer-advice/recommend                   │
│     Headers: { x-auth-token: JWT_TOKEN }                    │
│     Body: { crop: "Rice", soilType: "Clay",                │
│             season: "Monsoon" }                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  4. Backend processes request:                              │
│     • Validates authentication (JWT)                        │
│     • Validates required fields                             │
│     • Searches MongoDB with case-insensitive regex          │
│     • Query: { crop: /^Rice$/i, soilType: /^Clay$/i,       │
│                season: /^Monsoon$/i }                       │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    ┌───────┴───────┐
                    │               │
                    ▼               ▼
        ┌──────────────┐   ┌──────────────┐
        │  FOUND       │   │  NOT FOUND   │
        └──────────────┘   └──────────────┘
                │                   │
                ▼                   ▼
┌─────────────────────────┐  ┌──────────────────────────┐
│ 5a. Return array of     │  │ 5b. Return 404 error:    │
│     matching records:   │  │     { message: "Sorry,   │
│     [{                  │  │       we don't have      │
│       fertilizer: "...",│  │       advice for Rice    │
│       dosage: "...",    │  │       in Clay soil..."   │
│       tips: "..."       │  │     }                    │
│     }]                  │  │                          │
└─────────────────────────┘  └──────────────────────────┘
                │                   │
                ▼                   ▼
┌─────────────────────────────────────────────────────────────┐
│  6. Frontend displays results:                              │
│                                                              │
│  SUCCESS:                        ERROR:                     │
│  ┌────────────────────────┐     ┌──────────────────────┐  │
│  │ ✅ Recommended (1)     │     │ ❌ Error Message     │  │
│  │                        │     │                      │  │
│  │ 🌾 Crop: Rice         │     │ Sorry, we don't have │  │
│  │ 🪴 Soil: Clay         │     │ advice for this crop │  │
│  │ 🌤️ Season: Monsoon    │     │ yet. Please try      │  │
│  │                        │     │ another crop...      │  │
│  │ ✅ Urea (46% N)       │     └──────────────────────┘  │
│  │ 📊 120 kg/hectare     │                               │
│  │ 💡 Tip: Maintain...   │                               │
│  └────────────────────────┘                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Pesticide Advisor Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERACTION                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  1. User clicks "Pesticide Advisor" in sidebar              │
│     → Navigates to /dashboard/pesticide-advisor             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  2. User fills form:                                         │
│     • Crop Type: "Tomato" (text input)                      │
│     • Soil Type: "Sandy Loam" (dropdown)                    │
│     • Problem: "Fungal Disease" (dropdown)                  │
│     • Season: "All Season" (optional dropdown)              │
│     • Clicks "Get Recommendation" button                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Frontend sends POST request:                            │
│     URL: /api/pesticide-advice/recommend                    │
│     Headers: { x-auth-token: JWT_TOKEN }                    │
│     Body: { crop: "Tomato", soilType: "Sandy Loam",        │
│             problem: "Fungal Disease",                      │
│             season: "All Season" }                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  4. Backend processes request:                              │
│     • Validates authentication (JWT)                        │
│     • Validates required fields (crop, soil, problem)       │
│     • Searches MongoDB with case-insensitive regex          │
│     • Query: { crop: /^Tomato$/i,                          │
│                soilType: /^Sandy Loam$/i,                   │
│                problem: /^Fungal Disease$/i,                │
│                season: /^All Season$/i }                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
                    ┌───────┴───────┐
                    │               │
                    ▼               ▼
        ┌──────────────┐   ┌──────────────┐
        │  FOUND       │   │  NOT FOUND   │
        └──────────────┘   └──────────────┘
                │                   │
                ▼                   ▼
┌─────────────────────────┐  ┌──────────────────────────┐
│ 5a. Return array of     │  │ 5b. Return 404 error:    │
│     matching records:   │  │     { message: "Sorry,   │
│     [{                  │  │       we don't have      │
│       pesticide: "...", │  │       pesticide advice   │
│       dosage: "...",    │  │       for Tomato with    │
│       tips: "..."       │  │       Fungal Disease..." │
│     }]                  │  │     }                    │
└─────────────────────────┘  └──────────────────────────┘
                │                   │
                ▼                   ▼
┌─────────────────────────────────────────────────────────────┐
│  6. Frontend displays results:                              │
│                                                              │
│  SUCCESS:                        ERROR:                     │
│  ┌────────────────────────┐     ┌──────────────────────┐  │
│  │ ✅ Recommended (1)     │     │ ❌ Error Message     │  │
│  │                        │     │                      │  │
│  │ 🌾 Crop: Tomato       │     │ Sorry, we don't have │  │
│  │ 🪴 Soil: Sandy Loam   │     │ pesticide advice for │  │
│  │ 🐛 Problem: Fungal    │     │ this crop with this  │  │
│  │ 🌤️ Season: All Season │     │ problem yet...       │  │
│  │                        │     └──────────────────────┘  │
│  │ ✅ Mancozeb 75% WP    │                               │
│  │ 📊 2 g/liter          │                               │
│  │ 💡 Tip: Effective...  │                               │
│  └────────────────────────┘                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Database Collections Structure

```
MongoDB: iot_dashboard
│
├── fertilizeradvices (Collection)
│   ├── Document 1: { crop: "Rice", soilType: "Clay", ... }
│   ├── Document 2: { crop: "Wheat", soilType: "Loam", ... }
│   ├── Document 3: { crop: "Corn", soilType: "Loam", ... }
│   ├── Document 4: { crop: "Tomato", soilType: "Sandy Loam", ... }
│   ├── Document 5: { crop: "Cotton", soilType: "Black Soil", ... }
│   └── Document 6: { crop: "Wheat", soilType: "Sandy", ... }
│
└── pesticideadvices (Collection)
    ├── Document 1: { crop: "Rice", problem: "Pest Infection", ... }
    ├── Document 2: { crop: "Rice", problem: "Fungal Disease", ... }
    ├── Document 3: { crop: "Wheat", problem: "Pest Infection", ... }
    ├── Document 4: { crop: "Wheat", problem: "Aphids", ... }
    ├── Document 5: { crop: "Tomato", problem: "Fungal Disease", ... }
    ├── Document 6: { crop: "Tomato", problem: "Pest Infection", ... }
    ├── Document 7: { crop: "Cotton", problem: "Bollworm", ... }
    └── Document 8: { crop: "Corn", problem: "Fall Armyworm", ... }
```

---

## Navigation Structure

```
Dashboard Sidebar
│
├── 📊 Overview
├── 🌾 Farms
├── 🌱 Crops
├── 📈 Analytics
├── 🌾 Fertilizer Advisor  ← NEW
└── 🐛 Pesticide Advisor   ← NEW
```

---

## Authentication Flow

```
Every API Request
│
├── 1. Frontend gets token from localStorage
│      token = localStorage.getItem('token')
│
├── 2. Includes token in request headers
│      headers: { 'x-auth-token': token }
│
├── 3. Backend middleware validates token
│      authMiddleware checks JWT validity
│
└── 4. If valid → Process request
       If invalid → Return 401 Unauthorized
```

---

## Error Handling

```
User Input → Validation → Database Query → Response

Possible Errors:
│
├── Missing required fields
│   → 400 Bad Request
│   → "Crop and soil type are required"
│
├── Invalid/expired token
│   → 401 Unauthorized
│   → "Token is not valid"
│
├── No matching records
│   → 404 Not Found
│   → "Sorry, we don't have advice for..."
│
└── Server/database error
    → 500 Internal Server Error
    → "Error fetching recommendations"
```
