import React, { useState, useEffect } from 'react';
import { Clock, Plus, Pill, LogOut, AlertCircle } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, addDoc, query, where, getDocs, serverTimestamp, onSnapshot, Timestamp } from 'firebase/firestore';
import Navbar from './Navbar';

export default function PatientDashboard({ user, onLogout }) {
  const [appointments, setAppointments] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [doctorList] = useState(['Dr. Rajesh Kumar', 'Dr. Priya Singh', 'Dr. Amit Patel']);
  const [dates] = useState(generateNextDates());
  const [times] = useState(['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00']);
  const [currentServing, setCurrentServing] = useState(null);
  const [allAppointments, setAllAppointments] = useState([]);

  // Form states
  const [showBookForm, setShowBookForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [loading, setLoading] = useState(false);

  const [showMedicineForm, setShowMedicineForm] = useState(false);
  const [medicineName, setMedicineName] = useState('');
  const [medicineTime, setMedicineTime] = useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(
      query(collection(db, 'appointments'), where('patientId', '==', user)),
      (snapshot) => {
        const appts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setAppointments(appts);
      }
    );
    return unsubscribe;
  }, [user]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'appointments'),
      (snapshot) => {
        const appts = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })).sort((a, b) => (a.tokenNumber || 0) - (b.tokenNumber || 0));
        setAllAppointments(appts);
        
        // Find current serving
        const serving = appts.find(a => a.status === 'serving');
        setCurrentServing(serving);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      query(collection(db, 'reminders'), where('patientId', '==', user)),
      (snapshot) => {
        const rems = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setReminders(rems);
      }
    );
    return unsubscribe;
  }, [user]);

  function generateNextDates() {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  }

  const bookAppointment = async () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const tokenNumber = allAppointments.length + 101;
      
      await addDoc(collection(db, 'appointments'), {
        patientId: user,
        patientName: auth.currentUser?.email?.split('@')[0] || 'Patient',
        doctor: selectedDoctor,
        date: selectedDate,
        time: selectedTime,
        tokenNumber: tokenNumber,
        token: `Q-${tokenNumber}`,
        status: 'waiting',
        createdAt: serverTimestamp(),
        notes: ''
      });

      setSelectedDoctor('');
      setSelectedDate('');
      setSelectedTime('');
      setShowBookForm(false);
    } catch (error) {
      alert('Error booking appointment: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const addReminder = async () => {
    if (!medicineName || !medicineTime) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'reminders'), {
        patientId: user,
        patientName: auth.currentUser?.email?.split('@')[0] || 'Patient',
        medicineName: medicineName,
        medicineTime: medicineTime,
        createdAt: serverTimestamp()
      });

      setMedicineName('');
      setMedicineTime('');
      setShowMedicineForm(false);
    } catch (error) {
      alert('Error adding reminder: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getQueuePosition = () => {
    const userAppointment = allAppointments.find(a => a.patientId === user && a.status !== 'completed');
    if (!userAppointment) return null;
    
    const position = allAppointments.filter(
      a => a.status !== 'completed' && a.tokenNumber <= userAppointment.tokenNumber
    ).length;
    
    return { position, appointment: userAppointment };
  };

  const queueInfo = getQueuePosition();
  const estimatedWait = queueInfo ? (queueInfo.position - 1) * 15 : 0; // 15 mins per patient

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar onLogout={onLogout} userRole="patient" />

      <div className="max-w-6xl mx-auto p-4 md:p-6 pt-24">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Patient Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome, {auth.currentUser?.email?.split('@')[0]}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Current Queue Info */}
          <div className="card md:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-sky-600" />
              Queue Status
            </h3>
            {currentServing ? (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Currently Serving:</p>
                <p className="text-3xl font-bold text-sky-600 mb-4">{currentServing.token}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Dr. {currentServing.doctor?.split(' ').pop()}</p>
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">No one being served</p>
            )}
          </div>

          {/* Your Queue Position */}
          {queueInfo && (
            <div className="card md:col-span-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Position</h3>
              <p className="text-3xl font-bold text-green-600 mb-4">{queueInfo.appointment.token}</p>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600 dark:text-gray-400">Queue Position: <span className="font-semibold text-gray-900 dark:text-white">{queueInfo.position}</span></p>
                <p className="text-gray-600 dark:text-gray-400">Dr. {queueInfo.appointment.doctor}</p>
              </div>
            </div>
          )}

          {/* Estimated Wait Time */}
          {queueInfo && (
            <div className="card md:col-span-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-500" />
                Est. Wait Time
              </h3>
              <p className="text-3xl font-bold text-orange-600 mb-4">{estimatedWait} min</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Based on 15 min/patient</p>
            </div>
          )}
        </div>

        {/* Book Appointment Section */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Book Appointment</h2>
            {!showBookForm && (
              <button onClick={() => setShowBookForm(true)} className="btn-primary flex items-center gap-2">
                <Plus className="w-5 h-5" />
                New Appointment
              </button>
            )}
          </div>

          {showBookForm && (
            <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Doctor</label>
                <select className="input-field" value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)}>
                  <option value="">Choose a doctor...</option>
                  {doctorList.map(doc => (
                    <option key={doc} value={doc}>{doc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Date</label>
                <select className="input-field" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}>
                  <option value="">Choose a date...</option>
                  {dates.map(date => (
                    <option key={date} value={date}>{new Date(date).toLocaleDateString()}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Time</label>
                <select className="input-field" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
                  <option value="">Choose a time...</option>
                  {times.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <button onClick={bookAppointment} disabled={loading} className="btn-primary flex-1 disabled:opacity-50">
                  {loading ? 'Booking...' : 'Confirm Appointment'}
                </button>
                <button onClick={() => setShowBookForm(false)} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Appointments List */}
          {appointments.length > 0 && (
            <div className="space-y-3">
              {appointments.map(appt => (
                <div key={appt.id} className="flex items-center justify-between p-4 bg-sky-50 dark:bg-sky-900/20 rounded-lg border border-sky-200 dark:border-sky-800">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-sky-600">{appt.token}</span>
                      <span className={`badge-${appt.status === 'completed' ? 'success' : appt.status === 'serving' ? 'warning' : 'primary'}`}>
                        {appt.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{appt.doctor} • {appt.date} {appt.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Medicine Reminders Section */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Pill className="w-6 h-6 text-red-500" />
              Medicine Reminders
            </h2>
            {!showMedicineForm && (
              <button onClick={() => setShowMedicineForm(true)} className="btn-primary flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Medicine
              </button>
            )}
          </div>

          {showMedicineForm && (
            <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Medicine Name</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g., Aspirin, Paracetamol"
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Time</label>
                <input
                  type="time"
                  className="input-field"
                  value={medicineTime}
                  onChange={(e) => setMedicineTime(e.target.value)}
                />
              </div>

              <div className="flex gap-2">
                <button onClick={addReminder} disabled={loading} className="btn-primary flex-1 disabled:opacity-50">
                  {loading ? 'Adding...' : 'Add Reminder'}
                </button>
                <button onClick={() => setShowMedicineForm(false)} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Reminders List */}
          {reminders.length > 0 ? (
            <div className="space-y-3">
              {reminders.map(reminder => (
                <div key={reminder.id} className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex items-center gap-3">
                    <Pill className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{reminder.medicineName}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Take at {reminder.medicineTime}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-center py-8">No reminders yet. Add one to get started!</p>
          )}
        </div>
      </div>
    </div>
  );
}
