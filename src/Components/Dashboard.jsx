import React, { useState, useEffect } from 'react';

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({ date: '', doctor: 'Dr. Meena' });

  // 1. FETCH ALL DATA FROM MYSQL
  const fetchAppointments = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/appointments');
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setAppointments(data);
    } catch (err) {
      console.error("Error loading appointments:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // 2. BOOK NEW APPOINTMENT
  const bookAppointment = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Appointment Saved!");
        fetchAppointments(); // Refresh to ensure we get the new DB 'id'
        setFormData({ ...formData, date: '' });
      } else {
        alert("Server error. Is the backend running?");
      }
    } catch (error) {
      console.error("Connection failed!", error);
    }
  };

  // 3. DELETE INDIVIDUAL APPOINTMENT (The fix for your issue)
  const deleteAppointment = async (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/appointments/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          // Instantly update UI by filtering out the ID that matches MySQL
          setAppointments(appointments.filter(app => app.id !== id));
        } else {
          alert("Failed to delete from database. Check if backend route exists.");
        }
      } catch (error) {
        console.error("Delete error:", error);
      }
    }
  };

  // 4. CLEAR ALL APPOINTMENTS
  const clearAllAppointments = async () => {
    if (window.confirm("Danger: This will delete ALL appointments. Proceed?")) {
      try {
        const response = await fetch('http://localhost:5000/api/appointments', {
          method: 'DELETE',
        });
        if (response.ok) {
          setAppointments([]);
          alert("All records cleared!");
        }
      } catch (error) {
        console.error("Clear all error:", error);
      }
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1100px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: '2rem', color: '#1e293b' }}>Patient Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '2rem' }}>
        
        {/* LEFT: Booking Section */}
        <section className="portal-card" style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
          <h3>Book an Appointment</h3>
          <form onSubmit={bookAppointment} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '1rem' }}>
            <label>Select Doctor</label>
            <select 
              value={formData.doctor} 
              onChange={(e) => setFormData({...formData, doctor: e.target.value})}
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              <option value="Dr. Meena">Dr. Meena (General)</option>
              <option value="Dr. Sarah">Dr. Sarah (Cardiology)</option>
              <option value="Dr. Padma">Dr. Padma (Dermatology)</option>
              <option value="Dr. Rao">Dr. Rao (Pediatrics)</option>
              <option value="Dr. Kumar">Dr. Kumar (Orthopedics)</option>
            </select>
            
            <label>Select Date</label>
            <input 
              type="date" 
              required 
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
            
            <button type="submit" style={{ padding: '12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
              Confirm Booking
            </button>
          </form>
        </section>

        {/* RIGHT: Appointment List Section */}
        <section className="portal-card" style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0 }}>Upcoming Visits</h3>
            {appointments.length > 0 && (
              <button 
                onClick={clearAllAppointments} 
                style={{ background: '#fee2e2', color: '#dc2626', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem' }}
              >
                Clear All
              </button>
            )}
          </div>

          {appointments.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#64748b', marginTop: '20px' }}>No bookings found.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {appointments.map((app) => (
                <li key={app.id} style={{ 
                  padding: '12px', 
                  borderBottom: '1px solid #eee', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center' 
                }}>
                  <div>
                    <strong style={{ color: '#2563eb' }}>{app.doctor}</strong> <br />
                    <small style={{ color: '#64748b' }}>📅 {app.date}</small>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#10b981', background: '#ecfdf5', padding: '4px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                      Confirmed
                    </span>

                    {/* THE INDIVIDUAL CANCEL BUTTON */}
                    <button 
                      onClick={() => deleteAppointment(app.id)}
                      style={{
                        background: '#fff',
                        color: '#ef4444',
                        border: '1px solid #fecaca',
                        padding: '5px 10px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}