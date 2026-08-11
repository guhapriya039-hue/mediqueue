# MediQueue - Smart Patient Queue & Medicine Reminder System

A complete hackathon project built with React, Vite, Firebase, and Tailwind CSS. MediQueue helps manage patient queues in healthcare settings with real-time token generation, appointment booking, and medicine reminders.

## 🎯 Features

### Patient Features
- ✅ Book appointments with doctors
- ✅ Get digital tokens (Q-101, Q-102, etc.)
- ✅ See queue position and estimated wait time
- ✅ View current patient being served
- ✅ Add medicine reminders with time notifications
- ✅ Responsive mobile UI

### Doctor Features
- ✅ View today's patient queue in real-time
- ✅ Start serving patients
- ✅ Add prescription notes
- ✅ Mark patients as completed
- ✅ See queue statistics

### Technical Features
- ✅ Real-time updates with Firebase Firestore
- ✅ Firebase Authentication (Email/Password)
- ✅ Dark mode toggle
- ✅ Responsive design (Mobile & Desktop)
- ✅ Clean healthcare theme (Blue & White)

---

## 🏗️ Project Structure

```
mediqueue/
├── public/                    # Static files
├── src/
│   ├── components/
│   │   ├── Login.jsx         # Login page
│   │   ├── PatientDashboard.jsx
│   │   ├── DoctorDashboard.jsx
│   │   └── Navbar.jsx        # Navigation component
│   ├── firebase.js           # Firebase config
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles + Tailwind
├── index.html                # HTML entry point
├── package.json              # Dependencies
├── vite.config.js            # Vite config
├── tailwind.config.js        # Tailwind config
├── postcss.config.js         # PostCSS config
└── README.md                 # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Firebase account (free tier works)
- Modern web browser

### Installation

1. **Clone/Download Project**
   ```bash
   cd mediqueue
   npm install
   ```

2. **Setup Firebase Project**
   - Go to https://console.firebase.google.com
   - Create a new project
   - Enable Authentication → Email/Password
   - Enable Firestore Database → Start in test mode
   - Copy your Firebase config

3. **Update Firebase Config**
   Edit `src/firebase.js` and replace the config:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open http://localhost:5173

---

## 📝 Demo Credentials

Use these to test the application:

### Patient Account
- **Email:** patient@demo.com
- **Password:** password123
- **Role:** Patient

### Doctor Account
- **Email:** doctor@demo.com
- **Password:** password123
- **Role:** Doctor

*These accounts are created automatically on first login*

---

## 🗄️ Firestore Schema

### Collections

#### `users`
```json
{
  "uid": {
    "email": "patient@demo.com",
    "role": "patient|doctor",
    "name": "John Doe",
    "createdAt": Timestamp
  }
}
```

#### `appointments`
```json
{
  "appointmentId": {
    "patientId": "uid",
    "patientName": "John Doe",
    "doctor": "Dr. Rajesh Kumar",
    "date": "2024-01-15",
    "time": "09:30",
    "tokenNumber": 101,
    "token": "Q-101",
    "status": "waiting|serving|completed",
    "notes": "Prescription details",
    "createdAt": Timestamp,
    "startedAt": Timestamp,
    "completedAt": Timestamp
  }
}
```

#### `reminders`
```json
{
  "reminderId": {
    "patientId": "uid",
    "patientName": "John Doe",
    "medicineName": "Aspirin",
    "medicineTime": "09:00",
    "createdAt": Timestamp
  }
}
```

### Firestore Rules (Test Mode)
For **testing only**, use these rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write;
    }
  }
}
```

**⚠️ Important:** Update these rules before production!

---

## 💻 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📱 Features Walkthrough

### Patient Flow
1. Login with email/password
2. Click "New Appointment"
3. Select doctor, date, and time
4. Get digital token (e.g., Q-101)
5. See queue position and wait time
6. Add medicine reminders

### Doctor Flow
1. Login with email/password
2. View waiting queue
3. Click "Serve" on a patient
4. Add prescription notes
5. Click "Complete & Next"
6. View statistics

---

## 🎬 5-Minute Hackathon Demo Script

### Setup (1 min)
1. Open two browser windows/tabs
2. One for Patient, one for Doctor
3. Navigate to http://localhost:5173

### Demo Scenario (4 mins)

**Part 1: Patient Booking (1 min)**
- Login as patient@demo.com
- Show: Patient dashboard
- Click "New Appointment"
- Select: Dr. Rajesh Kumar, tomorrow, 10:00
- Confirm: Token Q-101 generated ✅

**Part 2: Queue Management (1 min)**
- Switch to doctor tab
- Login as doctor@demo.com
- Show: Queue with Q-101 waiting
- Click "Serve" on Q-101
- Highlight: Token now "Currently Serving" ✅

**Part 3: Medicine Reminder (1 min)**
- Switch back to patient
- Show: Queue position update
- Click "Add Medicine"
- Add: "Aspirin, 09:00"
- Show: Medicine reminder added ✅

**Part 4: Completion (1 min)**
- Switch to doctor
- Add note: "Take medication twice daily"
- Click "Complete & Next"
- Show: Q-101 completed, statistics updated ✅

**Highlight Features:**
- Real-time updates ⚡
- Dark mode toggle 🌙
- Responsive design 📱
- Queue automation ✅

---

## 🚢 Deployment to Vercel

### Step 1: Prepare Project
```bash
npm run build
```

### Step 2: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mediqueue.git
git push -u origin main
```

### Step 3: Deploy on Vercel
1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Framework: **Vite**
5. Environment Variables:
   ```
   VITE_FIREBASE_API_KEY=YOUR_API_KEY
   VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
   VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
   VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
   VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
   VITE_FIREBASE_APP_ID=YOUR_APP_ID
   ```
6. Click "Deploy"

### Step 4: Update Firebase Config
Update `src/firebase.js` to use environment variables:
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

Your app will be live at `https://your-app.vercel.app` 🎉

---

## 🔐 Security Notes

### Firebase Rules (Production)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - read own, write own
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Appointments - read own
    match /appointments/{appointmentId} {
      allow read: if request.auth.uid == resource.data.patientId;
      allow create: if request.auth.uid != null;
      allow update: if request.auth.uid != null;
    }
    
    // Reminders - read own
    match /reminders/{reminderId} {
      allow read, write: if request.auth.uid == resource.data.patientId;
    }
  }
}
```

---

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  medical: {
    600: '#0284c7',  // Change primary color
  }
}
```

### Add More Doctors
In `PatientDashboard.jsx`:
```javascript
const [doctorList] = useState([
  'Dr. Rajesh Kumar',
  'Dr. Priya Singh',
  'Dr. Amit Patel',
  // Add more doctors here
]);
```

---

## 🐛 Troubleshooting

### "Auth/Configuration not found"
- Update Firebase config in `src/firebase.js`
- Verify Firestore is enabled in Firebase Console

### Appointments not showing
- Check Firestore rules allow read/write
- Verify user is logged in

### Real-time updates not working
- Check browser console for errors
- Verify Firestore connection

---

## 📚 Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS
- **Backend:** Firebase (Auth + Firestore)
- **Icons:** Lucide React
- **Deployment:** Vercel
- **Package Manager:** npm

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🎓 Learning Outcomes

This project demonstrates:
- Real-time database with Firestore
- Firebase Authentication
- React Hooks & State Management
- Responsive UI Design
- Role-based Access Control
- Vercel Deployment

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review Firebase Console for errors
3. Check browser console (F12)

---

## 🎉 Happy Hacking!

Built with ❤️ for the hackathon. Good luck! 🚀

---

**Last Updated:** January 2024
**Version:** 1.0.0
