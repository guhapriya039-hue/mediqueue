import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAIIUXphVw6a569z0KJouIf6MLiDlg_V-o",
  authDomain: "mediqueue-ab905.firebaseapp.com",
  projectId: "mediqueue-ab905",
  storageBucket: "mediqueue-ab905.firebasestorage.app",
  messagingSenderId: "197782427091",
  appId: "1:197782427091:web:3512f6a17b83442e3d0b26",
  measurementId: "G-FQ9FGELW87"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Enable persistence
setPersistence(auth, browserLocalPersistence).catch(() => {});

export default app;
