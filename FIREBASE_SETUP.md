# Firebase Setup Guide for MediQueue

Complete step-by-step guide to set up Firebase for MediQueue.

---

## Prerequisites

- Google account
- Modern web browser
- Text editor (VS Code recommended)

---

## Step 1: Create Firebase Project

### 1.1 Go to Firebase Console
Visit: https://console.firebase.google.com

### 1.2 Create New Project
1. Click "Add project"
2. Project name: `MediQueue` (or your choice)
3. Analytics: Disable for now (optional)
4. Click "Create project"

**Wait 1-2 minutes** for project to be created...

✅ Firebase project is ready!

---

## Step 2: Enable Firebase Authentication

### 2.1 Go to Authentication
1. Left sidebar → "Build" → "Authentication"
2. Click "Get started"

### 2.2 Enable Email/Password
1. Click "Email/Password" provider
2. Enable the toggle
3. Keep "Email/link (passwordless)" disabled
4. Click "Save"

✅ Email/Password authentication is enabled!

### 2.3 Create Demo Users (Optional)

You can create demo users manually:

1. Go to "Users" tab
2. Click "Add user"
3. Email: `patient@demo.com`
4. Password: `password123`
5. Click "Add user"

Repeat for:
- Email: `doctor@demo.com`
- Password: `password123`

Or let the app create them automatically on first login (recommended).

---

## Step 3: Enable Firestore Database

### 3.1 Go to Firestore
1. Left sidebar → "Build" → "Firestore Database"
2. Click "Create database"

### 3.2 Configure Database
1. **Location:** Select your region (closest to your users)
2. **Security Rules:** Select "Start in test mode"
3. Click "Create"

**Wait 1-2 minutes** for database to initialize...

✅ Firestore is ready!

---

## Step 4: Get Firebase Config

### 4.1 Go to Project Settings
1. Click ⚙️ (Settings icon) at top
2. Click "Project settings"

### 4.2 Find Your Config
Scroll down to "Your apps" section.

Click the `</> icon to add a web app if not already present:
1. App name: `MediQueue Web`
2. Check "Also set up Firebase Hosting"
3. Click "Register app"

### 4.3 Copy Config
You'll see your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDxvLZ8K_9c7Q-9Q-9Q-9Q-9Q-9Q-9Q-9Q",
  authDomain: "mediqueue-demo.firebaseapp.com",
  projectId: "mediqueue-demo",
  storageBucket: "mediqueue-demo.appspot.com",
  messagingSenderId: "123456789000",
  appId: "1:123456789000:web:abcdefghijklmnop"
};
```

✅ Save this! You'll need it next.

---

## Step 5: Add Config to Your Project

### 5.1 Update src/firebase.js

Replace the config in `src/firebase.js`:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",           // 👈 Paste from Firebase
  authDomain: "YOUR_AUTH_DOMAIN_HERE",   // 👈 Paste from Firebase
  projectId: "YOUR_PROJECT_ID_HERE",     // 👈 Paste from Firebase
  storageBucket: "YOUR_STORAGE_BUCKET_HERE",  // 👈 Paste from Firebase
  messagingSenderId: "YOUR_SENDER_ID_HERE",   // 👈 Paste from Firebase
  appId: "YOUR_APP_ID_HERE"               // 👈 Paste from Firebase
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence).catch(() => {});

export default app;
```

### 5.2 Verify It Works

1. Save the file
2. Start dev server: `npm run dev`
3. Open http://localhost:5173
4. You should see the login page

If you see errors, check:
- All values are correctly copied
- No extra quotes or spaces
- Network tab shows Firebase requests

✅ Firebase is connected!

---

## Step 6: Configure Firestore Security Rules

### 6.1 Go to Firestore Rules

1. Firestore Database → Rules tab

### 6.2 Copy These Rules

For **development/testing**, use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write;
    }
  }
}
```

⚠️ **This allows everyone to read/write!** Only for testing!

### 6.3 For Production, Use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection - only user can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Appointments - patients can read their own, doctors can read all
    match /appointments/{appointmentId} {
      allow read: if request.auth != null && 
        (request.auth.uid == resource.data.patientId || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'doctor');
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
    
    // Reminders - only patient can read/write their own
    match /reminders/{reminderId} {
      allow read, write: if request.auth.uid == resource.data.patientId;
    }
    
  }
}
```

### 6.4 Click "Publish"

✅ Rules are updated!

---

## Step 7: Firestore Database Schema

### Create Collections

Collections are auto-created when you write data, but here's the structure:

#### Collection: `users`

```
users/
├── {userId}/
│   ├── email: string
│   ├── role: string (patient | doctor)
│   ├── name: string
│   └── createdAt: timestamp
```

**Example Document:**
```json
{
  "email": "patient@demo.com",
  "role": "patient",
  "name": "patient",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

#### Collection: `appointments`

```
appointments/
├── {appointmentId}/
│   ├── patientId: string (userId)
│   ├── patientName: string
│   ├── doctor: string
│   ├── date: string (YYYY-MM-DD)
│   ├── time: string (HH:MM)
│   ├── tokenNumber: number
│   ├── token: string
│   ├── status: string (waiting | serving | completed)
│   ├── notes: string
│   ├── createdAt: timestamp
│   ├── startedAt: timestamp (optional)
│   └── completedAt: timestamp (optional)
```

**Example Document:**
```json
{
  "patientId": "uid123",
  "patientName": "John Doe",
  "doctor": "Dr. Rajesh Kumar",
  "date": "2024-01-16",
  "time": "10:00",
  "tokenNumber": 101,
  "token": "Q-101",
  "status": "waiting",
  "notes": "",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

#### Collection: `reminders`

```
reminders/
├── {reminderId}/
│   ├── patientId: string (userId)
│   ├── patientName: string
│   ├── medicineName: string
│   ├── medicineTime: string (HH:MM)
│   └── createdAt: timestamp
```

**Example Document:**
```json
{
  "patientId": "uid123",
  "patientName": "John Doe",
  "medicineName": "Aspirin",
  "medicineTime": "09:00",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

---

## Step 8: Seed Demo Data (Optional)

### Option A: Manual Creation

1. Firestore Console → "appointments" collection (or click + to create)
2. Click "Add document"
3. Document ID: auto-generated or custom
4. Add fields as per schema above
5. Click "Save"

### Option B: Let App Create It

Just login and use the app:
1. Patient books appointment → appointment created
2. Doctor marks serving → status updated
3. Patient adds reminder → reminder created

**Recommended approach for hackathons!**

---

## Step 9: Authorize Your Domain

### For Local Development
No action needed! Localhost is automatically authorized.

### For Production (Vercel)
1. Go to Firebase Console
2. Authentication → Settings
3. Scroll to "Authorized domains"
4. Click "Add domain"
5. Add: `your-app.vercel.app`
6. Click "Save"

---

## Step 10: Test Firebase Connection

### 1. Start the app
```bash
npm run dev
```

### 2. Open browser console (F12)

### 3. Try to login
- Email: `testuser@example.com`
- Password: `test123456`
- Click "Patient"

### 4. Check console for errors
- Network tab: should show Firebase API calls
- Console: should not show "connection" errors

### 5. Verify data in Firestore
- Firestore Console → "users" collection
- Should see your new user document
- Role should be "patient"

✅ Everything working!

---

## Firestore Query Examples (for reference)

These are used in the app, but here's how they work:

### Get User's Appointments
```javascript
const q = query(
  collection(db, 'appointments'),
  where('patientId', '==', userId)
);
const snapshot = await getDocs(q);
```

### Get All Appointments (for doctor)
```javascript
const snapshot = await getDocs(collection(db, 'appointments'));
```

### Get Reminders
```javascript
const q = query(
  collection(db, 'reminders'),
  where('patientId', '==', userId)
);
const snapshot = await getDocs(q);
```

### Real-time Updates
```javascript
onSnapshot(query, (snapshot) => {
  const data = snapshot.docs.map(doc => doc.data());
});
```

---

## Common Firebase Issues

### Issue: "Permission denied" Error

**Solution:**
1. Check Firestore rules (should allow read/write in test mode)
2. Verify user is authenticated
3. Check browser console for exact error
4. Try clearing browser cache and login again

### Issue: Firebase Config Not Found

**Solution:**
1. Copy config from Firebase Console again
2. Paste into `src/firebase.js`
3. Verify all values are correct
4. Restart dev server: `npm run dev`

### Issue: Authentication Fails

**Solution:**
1. Check Firebase Authentication is enabled
2. Email/password provider should be enabled
3. Try creating user manually in Firebase Console
4. Check browser console for error details

### Issue: Real-time Updates Not Working

**Solution:**
1. Verify Firestore database exists and is initialized
2. Check Firestore rules allow read access
3. Open browser console and check for Firestore errors
4. Verify subscription is active (onSnapshot listener)

### Issue: Data Not Persisting

**Solution:**
1. Check Firestore rules allow write
2. Verify no JavaScript errors in console
3. Check Firestore Console to see if document exists
4. Verify network request shows success (200)

---

## Firebase Pricing

### Free Tier (Spark Plan)
- ✅ 25,000 read operations/day
- ✅ 20,000 write operations/day
- ✅ 1 GB storage
- ✅ Great for hackathons and small apps

### Upgrade (Blaze Plan)
- Pay-as-you-go after free quota
- Recommended for production

**For a hackathon:** Free tier is perfect!

---

## Firebase Best Practices

### Security
- ✅ Always use authentication
- ✅ Set proper Firestore rules
- ✅ Never expose API keys in client code (use env vars)
- ✅ Validate data on server side

### Performance
- ✅ Use indexes for queries
- ✅ Limit query results
- ✅ Cache data locally when possible
- ✅ Use pagination for large datasets

### Development
- ✅ Use Firebase emulator for local testing
- ✅ Use browser DevTools to monitor requests
- ✅ Enable Firestore logging in console
- ✅ Test with different user roles

---

## Firebase Emulator (Advanced)

For offline development, use Firebase Emulator:

### Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Login
```bash
firebase login
```

### Start Emulator
```bash
firebase emulators:start
```

### Update firebase.js
```javascript
if (process.env.NODE_ENV === 'development') {
  connectAuthEmulator(auth, 'http://localhost:9099');
  connectFirestoreEmulator(db, 'localhost', 8080);
}
```

Great for testing without using Firebase quota!

---

## Debugging Firebase Issues

### Enable Debug Logging
```javascript
// In src/main.jsx
import { getLogLevel, setLogLevel } from 'firebase/app';
setLogLevel('debug');
```

### Monitor Firestore Activity
1. Open Firestore Console
2. Click "Indexes" to see query optimization
3. Click "Usage" to see quota usage
4. Check "Rules" for any issues

### Check Network Requests
1. Browser DevTools → Network tab
2. Filter: `firebaseio.com`
3. Check request/response for errors

---

## Next Steps

### After Setup
1. ✅ Verify app runs locally
2. ✅ Test login (create account)
3. ✅ Book an appointment
4. ✅ Add a medicine reminder
5. ✅ Check Firestore Console for data

### Deploy to Vercel
See `DEPLOYMENT.md` for step-by-step guide.

### Scale to Production
1. Upgrade to Blaze plan
2. Implement better Firestore rules
3. Add error tracking
4. Monitor performance
5. Set up backups

---

## Firebase Resources

- **Firebase Console:** https://console.firebase.google.com
- **Firebase Docs:** https://firebase.google.com/docs
- **Firebase SDK Docs:** https://firebase.google.com/docs/reference/js/v9
- **Firestore Docs:** https://firebase.google.com/docs/firestore
- **Authentication Docs:** https://firebase.google.com/docs/auth

---

## Support

### Get Help
- Check Firebase Documentation first
- Read error messages carefully
- Check Firestore rules
- Enable debug logging
- Check browser console

### Common Resources
- Stack Overflow (tag: firebase)
- Firebase Discord community
- GitHub Issues
- Firebase support email

---

## Checklist

Before moving forward:

- [ ] Firebase project created
- [ ] Authentication enabled (Email/Password)
- [ ] Firestore database created
- [ ] Firebase config copied
- [ ] `src/firebase.js` updated
- [ ] Firestore rules published
- [ ] Dev server running
- [ ] App loads without errors
- [ ] Can create account and login
- [ ] Data shows in Firestore Console

✅ You're ready to use MediQueue!

---

**Last Updated:** January 2024
**Version:** 1.0.0
