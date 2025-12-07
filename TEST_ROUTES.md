# 🔧 Fix for 404 Error

## Problem
The server was started BEFORE the new route files were created, so it doesn't know about them.

## Solution: Restart the Server

### Step 1: Stop the Current Server
In the terminal where the server is running, press:
```
Ctrl + C
```

### Step 2: Restart the Server
```bash
cd server
npm start
```

### Step 3: Verify Routes are Loaded
You should see in the console:
```
✅ MongoDB connected successfully!
🚀 Server is listening on port 5001
```

### Step 4: Test Again
1. Refresh your browser (http://localhost:5173)
2. Go to Fertilizer Advisor
3. Try: Crop = `Rice`, Soil = `Clay`, Season = `Monsoon`
4. Should work now! ✅

---

## Alternative: Check if Server is Running on Correct Port

Make sure:
- Backend is on port **5001** (not 5000)
- Frontend is on port **5173**

If you see the error still, check the browser console for the exact URL being called.

---

## Verify Routes are Registered

After restarting, you can test the endpoint directly:

### Test with curl (after logging in):
```bash
# First login to get token
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"your_username","password":"your_password"}'

# Then test fertilizer endpoint (replace YOUR_TOKEN)
curl -X POST http://localhost:5001/api/fertilizer-advice/recommend \
  -H "Content-Type: application/json" \
  -H "x-auth-token: YOUR_TOKEN" \
  -d '{"crop":"Rice","soilType":"Clay","season":"Monsoon"}'
```

---

## Common Issues

### Issue 1: Port Conflict
**Symptom:** Server won't start
**Fix:** Kill process on port 5001
```bash
lsof -ti:5001 | xargs kill -9
```

### Issue 2: MongoDB Not Running
**Symptom:** "MongoDB connection error"
**Fix:** Start MongoDB
```bash
# Check if MongoDB is running
mongosh

# If not, start it (depends on your installation)
brew services start mongodb-community
# OR
sudo systemctl start mongod
```

### Issue 3: Missing Dependencies
**Symptom:** "Cannot find module"
**Fix:** Reinstall dependencies
```bash
cd server
npm install
```

---

## Quick Verification Checklist

- [ ] MongoDB is running
- [ ] Server restarted after creating new files
- [ ] Server shows "listening on port 5001"
- [ ] No error messages in server console
- [ ] Frontend is on port 5173
- [ ] You're logged in (have valid token)
- [ ] Browser console shows the correct URL

---

## Expected Behavior After Fix

✅ Form submits without errors
✅ Results appear in cards below form
✅ No 404 errors in browser console
✅ Server logs show the API request

---

**TL;DR: Just restart your server! The routes were added after it started.**
