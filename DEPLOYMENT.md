# 🚀 MediQueue - Vercel Deployment Guide

Deploy your MediQueue application to Vercel in 5 minutes!

---

## Prerequisites

Before deploying, make sure you have:
- ✅ GitHub account
- ✅ Vercel account (free tier)
- ✅ Firebase project with config ready
- ✅ Git installed locally

---

## Step-by-Step Deployment

### Step 1: Create GitHub Repository (2 minutes)

#### 1.1 Initialize Git
```bash
cd mediqueue
git init
```

#### 1.2 Create .gitignore (already done, but verify)
File should contain:
```
node_modules/
dist/
.env
.env.local
.DS_Store
```

#### 1.3 Commit Project
```bash
git add .
git commit -m "Initial commit: MediQueue hackathon project"
```

#### 1.4 Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `mediqueue`
3. Description: "Smart Patient Queue & Medicine Reminder System"
4. Click "Create repository"

#### 1.5 Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mediqueue.git
git push -u origin main
```

✅ Your code is now on GitHub!

---

### Step 2: Deploy on Vercel (3 minutes)

#### 2.1 Go to Vercel
Visit https://vercel.com

#### 2.2 Sign In or Sign Up
- Click "Sign Up" if you don't have an account
- Connect with GitHub (recommended)

#### 2.3 Import Project
1. Click "New Project"
2. Click "Import Git Repository"
3. Find and select `mediqueue` repository
4. Click "Import"

#### 2.4 Configure Project
**Framework Preset:** Vite ✅ (should auto-detect)

**Build Command:**
```
npm run build
```

**Output Directory:**
```
dist
```

**Install Command:**
```
npm install
```

**Development Command:**
```
npm run dev
```

#### 2.5 Add Environment Variables
Click "Environment Variables" and add your Firebase credentials:

```
VITE_FIREBASE_API_KEY=AIzaSyDxvLZ8K_9c7...
VITE_FIREBASE_AUTH_DOMAIN=mediqueue-demo.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mediqueue-demo
VITE_FIREBASE_STORAGE_BUCKET=mediqueue-demo.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789000
VITE_FIREBASE_APP_ID=1:123456789000:web:abc...
```

**⚠️ Get these from Firebase Console:**
1. Firebase Console → Your Project → Project Settings
2. Copy the config object
3. Paste each value into Vercel env vars

#### 2.6 Click Deploy
Click the "Deploy" button and wait 2-3 minutes...

✅ Your app is live!

---

### Step 3: Update Firebase Config (Important!)

#### 3.1 Update src/firebase.js
**Change from hardcoded config:**
```javascript
// ❌ OLD - Hardcoded (for development only)
const firebaseConfig = {
  apiKey: "AIzaSyDxvLZ8K_9c7Q-9Q-9Q-9Q-9Q-9Q-9Q-9Q",
  authDomain: "mediqueue-demo.firebaseapp.com",
  // ...
};
```

**To environment variables:**
```javascript
// ✅ NEW - Uses environment variables (for production)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

#### 3.2 Commit and Push
```bash
git add src/firebase.js
git commit -m "Update Firebase config to use environment variables"
git push origin main
```

✅ Vercel will automatically redeploy!

---

### Step 4: Configure Firebase Firestore Rules (Security)

#### 4.1 Update Firestore Rules in Firebase Console

1. Firebase Console → Your Project → Firestore Database → Rules
2. Replace with this ruleset:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Appointments collection
    match /appointments/{appointmentId} {
      allow read: if request.auth.uid == resource.data.patientId || 
                     resource.data.doctor == request.auth.token.email;
      allow create: if request.auth.uid != null;
      allow update: if request.auth.uid != null;
    }
    
    // Reminders collection
    match /reminders/{reminderId} {
      allow read, write: if request.auth.uid == resource.data.patientId;
    }
    
  }
}
```

3. Click "Publish"

#### 4.2 Configure Authentication

1. Firebase Console → Authentication → Settings
2. Authorized domains: Add your Vercel domain
   ```
   your-app.vercel.app
   ```

✅ Your app is now secure!

---

## Your Live App

### 🎉 Deployment Complete!

Your app is now live at: `https://your-app.vercel.app`

**Share this link with:**
- Hackathon judges
- Team members
- Friends to test

---

## Post-Deployment Testing

### Test Checklist
- [ ] App loads without errors
- [ ] Can login as patient
- [ ] Can login as doctor
- [ ] Can book appointment
- [ ] Token generates correctly
- [ ] Real-time updates work
- [ ] Can add medicine reminder
- [ ] Dark mode toggle works
- [ ] Mobile view is responsive

### If Something Breaks

#### Check Vercel Logs
1. Vercel Dashboard → Your Project → Deployments
2. Click latest deployment
3. Click "View Function Logs"
4. Look for errors

#### Common Issues

**Error: "Firebase config not found"**
- Verify environment variables are set in Vercel
- Check spelling: `VITE_FIREBASE_*`
- Redeploy after adding variables

**Error: "Permission denied" on Firestore**
- Check Firestore rules
- Verify domain is authorized in Firebase Console
- Try logging in again

**Error: "Module not found"**
- Check all imports in components
- Verify `npm install` runs successfully
- Check build command is correct

---

## Continuous Deployment

### Auto-Deploy on Push
Vercel automatically deploys when you push to `main` branch!

**Workflow:**
```bash
# Make changes locally
git add .
git commit -m "Add new feature"
git push origin main

# ✅ Vercel automatically builds and deploys
# Check Vercel dashboard for deployment status
```

### Preview Deployments
Every pull request gets a preview URL:
1. Push changes to a new branch
2. Create Pull Request on GitHub
3. Vercel creates a preview URL automatically
4. Share preview with team before merging

---

## Custom Domain (Optional)

### Add Your Own Domain

1. Vercel Dashboard → Project Settings → Domains
2. Click "Add Domain"
3. Enter your domain: `mediqueue.com`
4. Follow DNS configuration steps
5. Wait 24-48 hours for propagation

### Use Vercel's Free Subdomain
Your app gets a free Vercel domain automatically:
- Format: `project-name.vercel.app`
- Example: `mediqueue-demo.vercel.app`

---

## Monitoring & Analytics

### View Performance
1. Vercel Dashboard → Analytics
2. See page load times
3. Monitor errors
4. Check traffic

### View Deployments
1. Vercel Dashboard → Deployments
2. See deployment history
3. Rollback if needed (click "..."  menu)
4. View deployment details

---

## Environment Variables Reference

### Required Variables
```
VITE_FIREBASE_API_KEY          # Firebase API Key
VITE_FIREBASE_AUTH_DOMAIN      # Firebase Auth Domain
VITE_FIREBASE_PROJECT_ID       # Firebase Project ID
VITE_FIREBASE_STORAGE_BUCKET   # Firebase Storage Bucket
VITE_FIREBASE_MESSAGING_SENDER_ID  # Firebase Sender ID
VITE_FIREBASE_APP_ID           # Firebase App ID
```

### Where to Find Them
1. Go to https://console.firebase.google.com
2. Select your project
3. Click ⚙️ (Settings icon)
4. Click "Project Settings"
5. Copy the config object
6. Extract each value into Vercel env vars

### Verify Variables in Vercel
1. Vercel Dashboard → Project Settings → Environment Variables
2. Should see all 6 variables listed
3. ✅ means variable is set

---

## Troubleshooting Deployment

### "Build Failed" Error
```
npm ERR! code ERESOLVE
```
Solution:
- Check Node version (should be 16+)
- Delete `package-lock.json`
- Redeploy

### "Cannot find module 'react'"
Solution:
- Check `package.json` has all dependencies
- Verify `npm install` runs without errors
- Check build command is correct

### "Firestore connection failed"
Solution:
- Verify Firebase config is correct
- Check environment variables are set
- Verify Firebase project is active
- Check Firestore database exists

### App Loads But No Data Shows
Solution:
1. Open browser console (F12)
2. Check for Firestore errors
3. Verify user is authenticated
4. Check Firestore rules allow access

---

## Rollback Previous Deployment

If something breaks:

1. Vercel Dashboard → Deployments
2. Find the previous working deployment
3. Click "..." (three dots) menu
4. Click "Promote to Production"

✅ You're back to the previous version!

---

## Update Your App

### Deploy New Features

```bash
# Make changes locally
git add .
git commit -m "Add new feature: X"
git push origin main

# Wait for Vercel to build and deploy (2-3 min)
# Check Vercel dashboard for status

# Once deployed, visit: https://your-app.vercel.app
```

---

## Performance Optimization (Optional)

### Enable Caching
Already enabled by default on Vercel ✅

### Image Optimization
Vercel automatically optimizes images ✅

### Code Splitting
Vite handles this automatically ✅

### Monitor Core Web Vitals
Vercel Dashboard → Analytics → See performance metrics

---

## Security Best Practices

### ✅ DO
- Use environment variables for secrets
- Enable Firestore security rules
- Add domain to Firebase authorized list
- Keep dependencies updated: `npm update`
- Review Firebase Console for suspicious activity

### ❌ DON'T
- Commit API keys to GitHub
- Use test mode rules in production
- Share Firebase credentials
- Use hardcoded sensitive values

---

## Next Steps

### After Deployment
1. ✅ Test all features on live URL
2. ✅ Share with team/judges
3. ✅ Monitor Vercel analytics
4. ✅ Gather user feedback
5. ✅ Plan improvements

### Scale for Production
1. Upgrade Firestore (if needed)
2. Add more security rules
3. Implement error tracking (Sentry)
4. Add analytics (Google Analytics)
5. Set up CI/CD pipeline

---

## Support

### Vercel Help
- Documentation: https://vercel.com/docs
- Discord: https://vercel.com/support
- Email: support@vercel.com

### Firebase Help
- Documentation: https://firebase.google.com/docs
- Console: https://console.firebase.google.com

### React/Vite Help
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev

---

## Deployment Checklist

Before considering deployment complete:

- [ ] App loads without errors
- [ ] All features work
- [ ] Real-time updates function
- [ ] Firebase is connected
- [ ] Environment variables are set
- [ ] Security rules are updated
- [ ] Domain is authorized in Firebase
- [ ] Can create new accounts
- [ ] Can login as patient
- [ ] Can login as doctor
- [ ] Mobile view works
- [ ] Dark mode works
- [ ] No console errors

---

## 🎉 Congratulations!

Your MediQueue app is now live on Vercel! Share the URL with everyone:

```
https://your-app.vercel.app
```

**Happy deploying! 🚀**

---

**Last Updated:** January 2024
**Version:** 1.0.0
