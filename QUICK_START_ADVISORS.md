# 🚀 Quick Start Guide - Fertilizer & Pesticide Advisors

## Step 1: Seed the Database

```bash
cd server
node scripts/seedAdvisorData.js
```

Expected output:
```
✅ MongoDB connected for seeding
🗑️  Cleared existing advisor data
✅ Inserted 6 fertilizer advice records
✅ Inserted 8 pesticide advice records
🎉 Seeding completed successfully!
```

## Step 2: Start Your Servers

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

## Step 3: Test the Features

### Test Fertilizer Advisor:

1. Login to dashboard
2. Click **"Fertilizer Advisor"** in sidebar
3. Try these test cases:

**Test Case 1:**
- Crop: `Rice`
- Soil Type: `Clay`
- Season: `Monsoon`
- Expected: Urea (46% Nitrogen)

**Test Case 2:**
- Crop: `Wheat`
- Soil Type: `Loam`
- Season: `Winter`
- Expected: DAP (Di-Ammonium Phosphate)

**Test Case 3 (Not Found):**
- Crop: `Banana`
- Soil Type: `Clay`
- Expected: Error message

---

### Test Pesticide Advisor:

1. Click **"Pesticide Advisor"** in sidebar
2. Try these test cases:

**Test Case 1:**
- Crop: `Rice`
- Soil Type: `Clay`
- Problem: `Pest Infection`
- Season: `Monsoon`
- Expected: Chlorpyrifos 20% EC

**Test Case 2:**
- Crop: `Tomato`
- Soil Type: `Sandy Loam`
- Problem: `Fungal Disease`
- Expected: Mancozeb 75% WP

**Test Case 3 (Not Found):**
- Crop: `Mango`
- Soil Type: `Loam`
- Problem: `Pest Infection`
- Expected: Error message

---

## What You'll See

### Fertilizer Advisor Page:
- 🌾 Purple gradient header
- Form with 3 fields (Crop, Soil Type, Season)
- Beautiful result cards with:
  - Crop and soil details
  - Recommended fertilizer (highlighted)
  - Dosage information
  - Application method
  - Yellow tip box

### Pesticide Advisor Page:
- 🐛 Pink gradient header
- Form with 4 fields (Crop, Soil Type, Problem, Season)
- Beautiful result cards with:
  - Crop, soil, and problem details
  - Recommended pesticide (highlighted)
  - Dosage information
  - Application method
  - Yellow safety tip box

---

## Available Sample Data

### Crops with Fertilizer Data:
- Rice, Wheat, Corn, Tomato, Cotton

### Crops with Pesticide Data:
- Rice, Wheat, Tomato, Cotton, Corn

### Soil Types:
- Clay, Loam, Sandy, Sandy Loam, Black Soil

### Problems:
- Pest Infection, Fungal Disease, Aphids, Bollworm, Fall Armyworm

---

## Troubleshooting

**Problem:** "Sorry, we don't have advice for..."
**Solution:** Make sure you've run the seed script and the crop name matches exactly (case-insensitive)

**Problem:** Authentication error
**Solution:** Make sure you're logged in. Token is required for all API calls.

**Problem:** Server not connecting
**Solution:** Ensure MongoDB is running on `mongodb://localhost:27017`

---

## Adding More Data

You can add more recommendations via API:

**Add Fertilizer Advice:**
```bash
POST http://localhost:5001/api/fertilizer-advice
Headers: x-auth-token: YOUR_TOKEN
Body: {
  "crop": "Potato",
  "soilType": "Loam",
  "season": "Winter",
  "fertilizer": "NPK 10:26:26",
  "dosage": "150 kg/hectare",
  "applicationMethod": "Apply at planting",
  "tips": "Ensure proper drainage"
}
```

**Add Pesticide Advice:**
```bash
POST http://localhost:5001/api/pesticide-advice
Headers: x-auth-token: YOUR_TOKEN
Body: {
  "crop": "Potato",
  "soilType": "Loam",
  "problem": "Late Blight",
  "season": "Winter",
  "pesticide": "Metalaxyl + Mancozeb",
  "dosage": "2.5 g/liter",
  "applicationMethod": "Foliar spray",
  "tips": "Spray before disease appears"
}
```
