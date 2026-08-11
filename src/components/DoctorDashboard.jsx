import React, { useState, useEffect } from 'react';
import { Stethoscope, CheckCircle, LogOut, Play } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, query, where, onSnapshot, updateDoc, doc, serverTimestamp, getDocs } from 'firebase/firestore';
import Navbar from './Navbar';

export default function DoctorDashboard({ user, onLogout }) {
  const [appointments, setAppointments] = useState([]);
  const [currentServing, setCurrentServing] = useState(null);
  const [prescriptionNotes, setPrescriptionNotes] = useState('');
  const [showNotesForm, setShowNotesForm] = useState(false);
  const [selectedApptId, setSelectedApptId] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'appointments'),
      (snapshot) => {
        const appts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })).sort((a, b) => (a.tokenNumber || 0) - (b.tokenNumber || 0));
        
        setAppointments(appts);
        
        // Get current serving
        const serving = appts.find(a => a.status === 'serving');
        setCurrentServing(serving);
      }
    );
    return unsubscribe;
  }, []);

  const startServing = async (appointmentId) => {
    setLoading(true);
    try {
      // If there's a currently serving patient, mark them as completed
      if (currentServing && currentServing.id !== appointmentId) {
        await updateDoc(doc(db, 'appointments', currentServing.id), {
          status: 'completed',
          completedAt: serverTimestamp()
        });
      }

      // Mark the new appointment as serving
      await updateDoc(doc(db, 'appointments', appointmentId), {
        status: 'serving',
        startedAt: serverTimestamp()
      });
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const completePatient = async (appointmentId) => {
    setLoading(true);
    try {
      await updateDoc(doc(db, 'appointments', appointmentId), {
        status: 'completed',
        completedAt: serverTimestamp(),
        notes: prescriptionNotes
      });

      setPrescriptionNotes('');
      setShowNotesForm(false);
      setSelectedApptId('');
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getWaitingAppointments = () => {
    return appointments.filter(a => a.status === 'waiting').slice(0, 5);
  };

  const waitingCount = appointments.filter(a => a.status !== 'completed').length;
  const completedCount = appointments.filter(a => a.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar onLogout={onLogout} userRole="doctor" />

      <div className="max-w-6xl mx-auto p-4 md:p-6 pt-24">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Doctor Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome, Dr. {auth.currentUser?.email?.split('@')[0]}</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="card">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Patients Waiting</p>
            <p className="text-3xl font-bold text-sky-600">{waitingCount}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Completed Today</p>
            <p className="text-3xl font-bold text-green-600">{completedCount}</p>
          </div>
          <div className="card md:col-span-2">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Currently Serving</p>
            {currentServing ? (
              <div>
                <p className="text-2xl font-bold text-sky-600">{currentServing.token}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{currentServing.patientName}</p>
              </div>
            ) : (
              <p className="text-2xl font-bold text-gray-400">No one</p>
            )}
          </div>
        </div>

        {/* Current Serving Section */}
        {currentServing && (
          <div className="card mb-8 border-2 border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Currently Serving</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Token</p>
                <p className="text-4xl font-bold text-yellow-600 mb-4">{currentServing.token}</p>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-600 dark:text-gray-400">Patient:</span> <span className="font-semibold text-gray-900 dark:text-white">{currentServing.patientName}</span></p>
                  <p><span className="text-gray-600 dark:text-gray-400">Time:</span> <span className="font-semibold text-gray-900 dark:text-white">{currentServing.time}</span></p>
                </div>
              </div>

              {/* Add Notes */}
              <div>
                {!showNotesForm ? (
                  <button
                    onClick={() => {
                      setShowNotesForm(true);
                      setSelectedApptId(currentServing.id);
                    }}
                    className="btn-primary w-full"
                  >
                    Add Prescription Notes
                  </button>
                ) : (
                  <div className="space-y-2">
                    <textarea
                      className="input-field h-24 resize-none"
                      placeholder="Enter prescription details..."
                      value={prescriptionNotes}
                      onChange={(e) => setPrescriptionNotes(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => completePatient(currentServing.id)}
                        disabled={loading}
                        className="btn-primary flex-1 disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Complete & Next
                      </button>
                      <button
                        onClick={() => {
                          setShowNotesForm(false);
                          setPrescriptionNotes('');
                        }}
                        className="btn-secondary flex-1"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Queue Section */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Patient Queue</h2>

          {appointments.length === 0 ? (
            <div className="text-center py-12">
              <Stethoscope className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No appointments scheduled</p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Serving */}
              {currentServing && (
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-300 dark:border-yellow-600 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0">
                        <span className="text-2xl font-bold text-yellow-600 bg-yellow-100 dark:bg-yellow-900 w-12 h-12 rounded-full flex items-center justify-center">
                          {currentServing.tokenNumber - 100}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{currentServing.token} - {currentServing.patientName}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">🟢 Currently Serving</p>
                      </div>
                    </div>
                    <span className="badge-warning">Serving</span>
                  </div>
                </div>
              )}

              {/* Completed */}
              {appointments.filter(a => a.status === 'completed').length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Completed</h3>
                  <div className="space-y-2">
                    {appointments
                      .filter(a => a.status === 'completed')
                      .slice(0, 3)
                      .map(appt => (
                        <div key={appt.id} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{appt.token} - {appt.patientName}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Waiting */}
              {getWaitingAppointments().length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Waiting ({appointments.filter(a => a.status === 'waiting').length})</h3>
                  <div className="space-y-2">
                    {getWaitingAppointments().map((appt) => (
                      <div key={appt.id} className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">
                              <span className="text-xl font-bold text-blue-600 bg-blue-100 dark:bg-blue-900 w-10 h-10 rounded-full flex items-center justify-center">
                                {appt.tokenNumber - 100}
                              </span>
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 dark:text-white">{appt.token} - {appt.patientName}</p>
                              <p className="text-xs text-gray-600 dark:text-gray-400">{appt.time}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => startServing(appt.id)}
                            disabled={loading}
                            className="btn-primary flex items-center gap-2 disabled:opacity-50"
                          >
                            <Play className="w-4 h-4" />
                            Serve
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
