# 🔧 Fix 404 Error - Restart Required

## Problem
You're getting a 404 error because the backend server was started BEFORE the new route files were created/updated.

## Solution: Restart the Backend Server

### Step 1: Stop the Current Server
Go to the terminal where your backend is running and press:
```
Ctrl + C
```

### Step 2: Restart the Server
```bash
cd server
npm start
```

You should see:
```
✅ MongoDB connected successfully!
🚀 Server is listening on port 5001
```

### Step 3: Seed the Database (if not done yet)
```bash
cd server
npm run seed-pesticides
```

Expected output:
```
✅ MongoDB connected for seeding
🗑️  Cleared existing pesticide advice data
✅ Inserted 59 pesticide advice records
🎉 Pesticide data seeding completed successfully!
```

### Step 4: Test Again
1. Refresh your browser (http://localhost:5173)
2. Go to Pesticide Advisor
3. Fill in:
   - Crop: `rice`
   - Soil: `Loamy`
   - Problem: (optional)
4. Click "Get Recommendation"
5. Should work now! ✅

---

## Quick Verification

### Test the API directly:
```bash
# First, get your auth token by logging in through the browser
# Then test the endpoint:

curl -X POST http://localhost:5001/api/pesticide-advice/recommend \
  -H "Content-Type: application/json" \
  -H "x-auth-token: YOUR_TOKEN_HERE" \
  -d '{"crop":"rice","soilType":"Loamy"}'
```

If this returns data, the backend is working!

---

## Common Issues

### Issue 1: Port Already in Use
**Error:** "Port 5001 is already in use"

**Fix:**
```bash
# Kill the process on port 5001
lsof -ti:5001 | xargs kill -9

# Then restart
npm start
```

### Issue 2: MongoDB Not Running
**Error:** "MongoDB connection error"

**Fix:**
```bash
# Start MongoDB
brew services start mongodb-community
# OR
sudo systemctl start mongod
```

### Issue 3: Module Not Found
**Error:** "Cannot find module './routes/pesticideAdvice'"

**Fix:**
```bash
# Make sure you're in the server directory
cd server

# Verify the file exists
ls -la routes/pesticideAdvice.js

# If it exists, restart the server
npm start
```

---

## Checklist

- [ ] Stop the old server (Ctrl+C)
- [ ] Restart with `npm start`
- [ ] See "Server is listening on port 5001"
- [ ] Seed database with `npm run seed-pesticides`
- [ ] Refresh browser
- [ ] Test Pesticide Advisor
- [ ] Should work! ✅

---

## Still Not Working?

If you still get 404 after restarting:

1. **Check server console** for any error messages
2. **Check browser console** for the exact URL being called
3. **Verify MongoDB is running**: `mongosh`
4. **Check if data exists**: 
   ```bash
   mongosh
   use iot_dashboard
   db.pesticideadvices.countDocuments()
   ```

---

**TL;DR: Just restart your backend server!**

The routes were added after the server started, so it doesn't know about them yet. A simple restart will fix it.
