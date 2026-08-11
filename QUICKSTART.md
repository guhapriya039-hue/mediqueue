# ⚡ MediQueue - Quick Start Guide (10 Minutes)

Get MediQueue running locally in under 10 minutes!

---

## 🚀 Fastest Path to Running

### 1️⃣ Install Dependencies (2 minutes)

```bash
cd mediqueue
npm install
```

Wait for npm to finish... ☕

---

### 2️⃣ Configure Firebase (5 minutes)

#### Option A: Use Demo Config (Easiest - For Testing)
**File:** `src/firebase.js` is already configured with demo values.
This works for testing if Firebase emulator is set up, or skip to next option.

#### Option B: Use Your Firebase Project (Recommended)

1. Go to https://console.firebase.google.com
2. Click "Add project"
3. Name: "MediQueue"
4. Create project
5. Wait 1-2 minutes...

**Enable Authentication:**
- Left menu → "Build" → "Authentication"
- Click "Get started"
- Click "Email/Password"
- Enable toggle
- Save

**Enable Firestore:**
- Left menu → "Build" → "Firestore Database"
- Click "Create database"
- Select region (pick closest to you)
- "Start in test mode"
- Create

**Get Your Config:**
- Click ⚙️ (Settings) at top right
- Click "Project settings"
- Scroll to "Your apps"
- Click "</>" to add Web app if needed
- Copy the config object

**Update Your Code:**
Edit `src/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET",
  messagingSenderId: "PASTE_YOUR_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};
```

---

### 3️⃣ Start the App (1 minute)

```bash
npm run dev
```

**Output should show:**
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:5173/
```

Open http://localhost:5173 in your browser! 🎉

---

## 🔐 Demo Login Credentials

Use these to test immediately:

**Patient Account:**
- Email: `patient@demo.com`
- Password: `password123`

**Doctor Account:**
- Email: `doctor@demo.com`
- Password: `password123`

These accounts are created automatically on first login!

---

## ✅ What You Can Do Now

### Patient Features
✅ Book an appointment  
✅ Get a digital token (Q-101, Q-102...)  
✅ See your queue position  
✅ Check estimated wait time  
✅ Add medicine reminders  

### Doctor Features
✅ View patient queue  
✅ Start serving patients  
✅ Add prescription notes  
✅ Mark patients as completed  

---

## 🎯 5-Minute Demo Flow

1. **Open TWO browser tabs**
   - Tab 1: Patient side
   - Tab 2: Doctor side

2. **Tab 1 - Login as Patient:**
   - Email: `patient@demo.com`
   - Password: `password123`
   - Click "Patient"

3. **Tab 1 - Book Appointment:**
   - Click "New Appointment"
   - Doctor: "Dr. Rajesh Kumar"
   - Date: Tomorrow
   - Time: 10:00
   - Confirm → See token Q-101 ✅

4. **Tab 2 - Login as Doctor:**
   - Email: `doctor@demo.com`
   - Password: `password123`
   - Click "Doctor"

5. **Tab 2 - Serve Patient:**
   - Click "Serve" on Q-101
   - See it move to "Currently Serving" ✅

6. **Tab 2 - Complete:**
   - Add note: "Take medication twice daily"
   - Click "Complete & Next"
   - Watch it move to completed ✅

7. **Tab 1 - Add Reminder:**
   - Scroll to "Medicine Reminders"
   - Click "Add Medicine"
   - Medicine: "Aspirin"
   - Time: "09:00"
   - See reminder appear ✅

**Total Demo Time: ~5 minutes** ⏱️

---

## 🌙 Dark Mode

Toggle dark mode:
- Click "🌙 Dark Mode" on login page
- Or click moon icon in navbar

---

## 📱 Mobile View

Test responsive design:
1. Press `F12` to open DevTools
2. Click device icon (mobile toggle)
3. Select iPhone/Android
4. See it reflow perfectly ✅

---

## 🐛 Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| "Firebase config not found" | Update `src/firebase.js` with your config |
| "Cannot find module" | Run `npm install` again |
| App won't load | Check `npm run dev` is running, visit `localhost:5173` |
| Can't login | Check email/password, try creating new account |
| Real-time updates not working | Check Firestore rules allow read/write in test mode |
| Port 5173 in use | Run `npm run dev -- --port 5174` |

---

## 📂 Project Structure (Quick Reference)

```
mediqueue/
├── src/
│   ├── components/
│   │   ├── Login.jsx              ← Login page
│   │   ├── PatientDashboard.jsx   ← Patient features
│   │   ├── DoctorDashboard.jsx    ← Doctor features
│   │   └── Navbar.jsx             ← Top nav
│   ├── firebase.js                ← Firebase config
│   ├── App.jsx                    ← Main app routing
│   ├── main.jsx                   ← Entry point
│   └── index.css                  ← Global styles
├── index.html                      ← HTML template
├── package.json                    ← Dependencies
├── vite.config.js                 ← Vite config
└── tailwind.config.js             ← Tailwind config
```

---

## 🔄 Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Stop server
Ctrl + C

# Update dependencies
npm update
```

---

## 📚 Next Steps

### 1. Explore the Code
- Read `src/App.jsx` to understand routing
- Check `PatientDashboard.jsx` for patient logic
- Review `DoctorDashboard.jsx` for doctor logic

### 2. Customize
- Change colors in `tailwind.config.js`
- Add more doctors in `PatientDashboard.jsx`
- Modify appointment times in component state

### 3. Deploy
- See `DEPLOYMENT.md` for Vercel deployment
- It takes ~5 minutes once code is ready

### 4. Learn More
- Read `README.md` for full documentation
- Check `FIREBASE_SETUP.md` for Firebase details
- See `DEMO_SCRIPT.md` for presentation tips

---

## 🎬 Video Walkthrough

1. **Login page** - Two role-based buttons
2. **Patient dashboard** - Book, token, queue, reminders
3. **Doctor dashboard** - Queue management, service flow
4. **Real-time sync** - Changes appear across all sessions
5. **Dark mode** - Toggle anytime
6. **Mobile** - Fully responsive

---

## 💡 Tips

✅ **Keep browser DevTools open** to see Firestore operations  
✅ **Test with 2 browser windows** to see real-time updates  
✅ **Check mobile view** to see responsive design  
✅ **Add multiple appointments** to test queue logic  
✅ **Try edge cases** like long patient names  

---

## ✨ Features At a Glance

| Feature | Status | Where to See |
|---------|--------|--------------|
| Real-time queue | ✅ | Both dashboards update instantly |
| Digital tokens | ✅ | Patient sees Q-101, Q-102, etc. |
| Queue position | ✅ | Patient sees rank and wait time |
| Medicine reminders | ✅ | Patient can add and view |
| Doctor controls | ✅ | Doctor can serve and complete |
| Prescription notes | ✅ | Doctor adds notes per patient |
| Dark mode | ✅ | Toggle on navbar |
| Responsive design | ✅ | Works on mobile/tablet/desktop |
| Real-time sync | ✅ | Two browser tabs show live updates |

---

## 🎓 Learning Path

1. **Beginner:** Just run and play with the app
2. **Intermediate:** Read the code, understand the flow
3. **Advanced:** Customize features, deploy to Vercel
4. **Expert:** Add new features, improve architecture

---

## 🎯 What's NOT Included (Future Features)

- SMS/Push notifications for reminders
- Analytics dashboard
- Admin controls
- Doctor availability calendar
- Patient history/records
- Video consultation
- Payment integration

---

## 🚀 Ready to Deploy?

```bash
# 1. Build the app
npm run build

# 2. Push to GitHub
git add .
git commit -m "Initial commit"
git push

# 3. Deploy on Vercel
# Go to vercel.com, import GitHub repo
# Add environment variables (Firebase config)
# Click Deploy ✅

# Your app is live in 2-3 minutes!
```

See `DEPLOYMENT.md` for detailed steps.

---

## 📞 Quick Help

**Q: How do I change doctors?**  
A: Edit `PatientDashboard.jsx`, find `doctorList` array, add more names.

**Q: How do I change colors?**  
A: Edit `tailwind.config.js`, change medical colors or use any Tailwind color.

**Q: How do I add more time slots?**  
A: Edit `PatientDashboard.jsx`, modify `times` array.

**Q: Can I use this in production?**  
A: Yes! Deploy to Vercel, update Firebase rules, you're good to go!

**Q: How do I backup data?**  
A: Firebase automatically backs up. Export from console if needed.

---

## 🎉 You're All Set!

Your MediQueue app is ready to rock! 🚀

**Next:** Open http://localhost:5173 and start building! ✨

---

## 📖 Documentation Files

Read these for more details:

1. **README.md** - Complete documentation
2. **FIREBASE_SETUP.md** - Firebase configuration
3. **DEPLOYMENT.md** - Vercel deployment
4. **DEMO_SCRIPT.md** - 5-minute demo guide
5. **QUICKSTART.md** - This file!

---

**Happy hacking! 💻🏥✨**

Start building something amazing!
