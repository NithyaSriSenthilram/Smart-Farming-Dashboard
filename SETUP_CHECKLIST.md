# ✅ Setup Checklist - Fertilizer & Pesticide Advisors

Follow these steps in order to get your new features running:

## Prerequisites
- [ ] MongoDB is installed and running
- [ ] Node.js is installed
- [ ] Project dependencies are installed (`npm install` in both server and client)

---

## Step 1: Seed the Database

```bash
cd server
npm run seed-advisors
```

**Expected Output:**
```
✅ MongoDB connected for seeding
🗑️  Cleared existing advisor data
✅ Inserted 6 fertilizer advice records
✅ Inserted 8 pesticide advice records
🎉 Seeding completed successfully!
```

- [ ] Seed script ran successfully
- [ ] No errors in console

---

## Step 2: Start Backend Server

**Terminal 1:**
```bash
cd server
npm start
```

**Expected Output:**
```
🚀 Server is listening on port 5001
✅ MongoDB connected successfully!
```

- [ ] Server started on port 5001
- [ ] MongoDB connected
- [ ] No errors in console

---

## Step 3: Start Frontend Client

**Terminal 2:**
```bash
cd client
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

- [ ] Client started on port 5173
- [ ] No compilation errors

---

## Step 4: Test Fertilizer Advisor

1. **Login to Dashboard**
   - [ ] Navigate to http://localhost:5173
   - [ ] Login with your credentials

2. **Access Fertilizer Advisor**
   - [ ] Click "Fertilizer Advisor" in sidebar
   - [ ] Page loads with purple gradient header
   - [ ] Form displays with 3 fields

3. **Test Case 1: Success**
   - [ ] Enter Crop: `Rice`
   - [ ] Select Soil Type: `Clay`
   - [ ] Select Season: `Monsoon`
   - [ ] Click "Get Recommendation"
   - [ ] Result card appears with Urea recommendation
   - [ ] Dosage, application method, and tips are displayed

4. **Test Case 2: Not Found**
   - [ ] Enter Crop: `Banana`
   - [ ] Select Soil Type: `Clay`
   - [ ] Click "Get Recommendation"
   - [ ] Error message appears: "Sorry, we don't have advice..."

---

## Step 5: Test Pesticide Advisor

1. **Access Pesticide Advisor**
   - [ ] Click "Pesticide Advisor" in sidebar
   - [ ] Page loads with pink gradient header
   - [ ] Form displays with 4 fields

2. **Test Case 1: Success**
   - [ ] Enter Crop: `Rice`
   - [ ] Select Soil Type: `Clay`
   - [ ] Select Problem: `Pest Infection`
   - [ ] Select Season: `Monsoon`
   - [ ] Click "Get Recommendation"
   - [ ] Result card appears with Chlorpyrifos recommendation
   - [ ] Dosage, application method, and tips are displayed

3. **Test Case 2: Not Found**
   - [ ] Enter Crop: `Mango`
   - [ ] Select Soil Type: `Loam`
   - [ ] Select Problem: `Pest Infection`
   - [ ] Click "Get Recommendation"
   - [ ] Error message appears: "Sorry, we don't have advice..."

---

## Step 6: Verify All Features

### Fertilizer Advisor
- [ ] Form validation works (required fields)
- [ ] Loading state shows while fetching
- [ ] Multiple results display correctly
- [ ] Cards have hover animation
- [ ] Tips box is highlighted in yellow
- [ ] Responsive on mobile/tablet

### Pesticide Advisor
- [ ] Form validation works (required fields)
- [ ] Loading state shows while fetching
- [ ] Multiple results display correctly
- [ ] Cards have hover animation
- [ ] Tips box is highlighted in yellow
- [ ] Responsive on mobile/tablet

### Navigation
- [ ] Sidebar shows both new menu items
- [ ] Active section highlights correctly
- [ ] Can navigate between all sections
- [ ] URLs update correctly

---

## Step 7: Test Additional Crops

Try these combinations to verify data:

### Fertilizer Tests:
- [ ] Wheat + Loam + Winter → DAP
- [ ] Corn + Loam + Summer → Urea + DAP
- [ ] Tomato + Sandy Loam + All Season → NPK 19:19:19
- [ ] Cotton + Black Soil + Kharif → Potash

### Pesticide Tests:
- [ ] Wheat + Loam + Pest Infection → Neem Oil
- [ ] Tomato + Sandy Loam + Fungal Disease → Mancozeb
- [ ] Cotton + Black Soil + Bollworm → Emamectin Benzoate
- [ ] Corn + Loam + Fall Armyworm → Chlorantraniliprole

---

## Troubleshooting

### Issue: Seed script fails
**Solution:**
- [ ] Check MongoDB is running: `mongosh` or `mongo`
- [ ] Verify connection string in server/index.js
- [ ] Check for port conflicts

### Issue: "Token is not valid" error
**Solution:**
- [ ] Logout and login again
- [ ] Check token in localStorage (browser dev tools)
- [ ] Verify authMiddleware is working

### Issue: "Cannot find module" error
**Solution:**
- [ ] Run `npm install` in server directory
- [ ] Check all new files are created
- [ ] Restart server

### Issue: Frontend not showing new menu items
**Solution:**
- [ ] Clear browser cache
- [ ] Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- [ ] Check Dashboard.jsx imports
- [ ] Restart dev server

### Issue: No results found for valid crops
**Solution:**
- [ ] Verify seed script ran successfully
- [ ] Check MongoDB collections exist
- [ ] Verify crop name spelling matches exactly
- [ ] Check case-insensitive search is working

---

## Verification Commands

### Check MongoDB Collections:
```bash
mongosh
use iot_dashboard
db.fertilizeradvices.countDocuments()  # Should return 6
db.pesticideadvices.countDocuments()   # Should return 8
```

### Check Sample Data:
```bash
db.fertilizeradvices.findOne({ crop: "Rice" })
db.pesticideadvices.findOne({ crop: "Rice" })
```

---

## Success Criteria

✅ All checkboxes above are checked
✅ Both advisors load without errors
✅ Sample data returns correct recommendations
✅ Error messages display for unknown crops
✅ UI is responsive and looks good
✅ Navigation works smoothly
✅ No console errors in browser or terminal

---

## Next Steps After Setup

1. **Add More Data**
   - Add crops specific to your region
   - Include local fertilizer/pesticide brands
   - Add seasonal variations

2. **Customize UI**
   - Adjust colors to match your brand
   - Add your logo
   - Modify card layouts

3. **Enhance Features**
   - Add images of products
   - Include pricing information
   - Add supplier contact details
   - Implement favorites/history

4. **Deploy**
   - Set up production database
   - Configure environment variables
   - Deploy to hosting service

---

## Support Files Created

- [ ] ADVISOR_FEATURES.md - Complete documentation
- [ ] QUICK_START_ADVISORS.md - Quick start guide
- [ ] IMPLEMENTATION_SUMMARY.md - Technical summary
- [ ] FEATURE_FLOW.md - Flow diagrams
- [ ] SETUP_CHECKLIST.md - This file

---

**Status:** Ready for testing! 🚀

If all checkboxes are marked, your Fertilizer & Pesticide Advisors are fully functional!
