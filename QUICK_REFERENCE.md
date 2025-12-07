# 🚀 Quick Reference Card

## Start Your Advisors in 3 Steps

### 1️⃣ Seed Database
```bash
cd server
npm run seed-advisors
```
Expected: "✅ Inserted 6 fertilizer advice records" + "✅ Inserted 8 pesticide advice records"

### 2️⃣ Start Backend
```bash
cd server
npm start
```
Expected: "🚀 Server is listening on port 5001"

### 3️⃣ Start Frontend
```bash
cd client
npm run dev
```
Expected: "Local: http://localhost:5173/"

---

## Test Cases

### Fertilizer Advisor ✅
| Crop | Soil | Season | Expected Result |
|------|------|--------|----------------|
| Rice | Clay | Monsoon | Urea (46% Nitrogen) |
| Wheat | Loam | Winter | DAP |
| Corn | Loam | Summer | Urea + DAP |
| Tomato | Sandy Loam | All Season | NPK 19:19:19 |

### Pesticide Advisor ✅
| Crop | Soil | Problem | Expected Result |
|------|------|---------|----------------|
| Rice | Clay | Pest Infection | Chlorpyrifos 20% EC |
| Wheat | Loam | Pest Infection | Neem Oil Spray |
| Tomato | Sandy Loam | Fungal Disease | Mancozeb 75% WP |
| Cotton | Black Soil | Bollworm | Emamectin Benzoate |

---

## API Endpoints

### Fertilizer
```
POST /api/fertilizer-advice/recommend
Body: { crop, soilType, season }
Headers: { x-auth-token: JWT }
```

### Pesticide
```
POST /api/pesticide-advice/recommend
Body: { crop, soilType, problem, season }
Headers: { x-auth-token: JWT }
```

---

## File Locations

### Backend
- Models: `server/models/FertilizerAdvice.js` & `PesticideAdvice.js`
- Routes: `server/routes/fertilizerAdvice.js` & `pesticideAdvice.js`
- Seed: `server/scripts/seedAdvisorData.js`

### Frontend
- Components: `client/src/components/FertilizerAdvisor.jsx` & `PesticideAdvisor.jsx`

---

## MongoDB Collections

```javascript
// Check data
mongosh
use iot_dashboard
db.fertilizeradvices.countDocuments()  // Should be 6
db.pesticideadvices.countDocuments()   // Should be 8
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Seed fails | Check MongoDB is running |
| Token error | Logout and login again |
| No results | Run seed script |
| Menu missing | Clear cache, hard refresh |

---

## Documentation Files

- 📖 **README_ADVISORS.md** - Start here
- ✅ **SETUP_CHECKLIST.md** - Step-by-step guide
- ⚡ **QUICK_START_ADVISORS.md** - Quick start
- 📊 **FEATURE_FLOW.md** - Flow diagrams
- 🎨 **UI_PREVIEW.md** - UI mockups
- 📝 **IMPLEMENTATION_SUMMARY.md** - Technical details
- 🌾 **ADVISOR_FEATURES.md** - Complete features

---

## Navigation

Dashboard Sidebar:
- 📊 Overview
- 🌾 Farms
- 🌱 Crops
- 📈 Analytics
- 🌾 **Fertilizer Advisor** ← NEW
- 🐛 **Pesticide Advisor** ← NEW

---

## Status: ✅ READY TO USE

All files created, no errors, production-ready!
