import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase';
import { setDoc, doc, getDoc } from 'firebase/firestore';
import { Heart, Stethoscope } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const handleLogin = async (role) => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Try to sign in
      let userCredential;
      try {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } catch (err) {
        // If user doesn't exist, create new account
        if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
          userCredential = await createUserWithEmailAndPassword(auth, email, password);
          
          // Store user role in Firestore
          await setDoc(doc(db, 'users', userCredential.user.uid), {
            email: userCredential.user.email,
            role: role,
            createdAt: new Date(),
            name: email.split('@')[0]
          });
        } else {
          throw err;
        }
      }

      // Verify/set user role
      const userRef = doc(db, 'users', userCredential.user.uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          email: userCredential.user.email,
          role: role,
          createdAt: new Date(),
          name: email.split('@')[0]
        });
      }

      onLogin(userCredential.user.uid, role);
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const loginAsPatient = () => handleLogin('patient');
  const loginAsDoctor = () => handleLogin('doctor');

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="w-10 h-10 text-red-500" />
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">MediQueue</h1>
            </div>
            <p className="text-gray-600 dark:text-gray-300">Smart Patient Queue & Medicine Reminder System</p>
          </div>

          {/* Demo Credentials Card */}
          <div className="card mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
              <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">Demo Credentials:</p>
              <div className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
                <p><strong>Patient:</strong> patient@demo.com / password123</p>
                <p><strong>Doctor:</strong> doctor@demo.com / password123</p>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* Password Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                className="input-field"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                onKeyPress={(e) => e.key === 'Enter' && loginAsPatient()}
              />
            </div>

            {/* Login Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={loginAsPatient}
                disabled={loading}
                className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Heart className="w-5 h-5" />
                Patient
              </button>
              <button
                onClick={loginAsDoctor}
                disabled={loading}
                className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Stethoscope className="w-5 h-5" />
                Doctor
              </button>
            </div>

            {loading && (
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-sky-600"></div>
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <div className="text-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
