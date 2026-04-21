'use client';

import React, { useState } from 'react';
import { Calendar, Clock, User, Stethoscope, CheckCircle2, Send } from 'lucide-react';

const DOCTORS = [
  { name: 'Dr. Sarah Mitchell', specialty: 'Nutritionist', available: 'Mon, Wed, Fri', avatar: '👩‍⚕️' },
  { name: 'Dr. James Carter', specialty: 'Sports Medicine', available: 'Tue, Thu', avatar: '👨‍⚕️' },
  { name: 'Dr. Priya Sharma', specialty: 'Sleep Specialist', available: 'Mon–Fri', avatar: '👩‍⚕️' },
];

const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '04:00 PM'];

export default function ConsultationPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [concern, setConcern] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor || !selectedDate || !selectedTime) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '1.5rem', textAlign: 'center' }}>
        <CheckCircle2 size={64} color="var(--color-primary)" />
        <h1>Appointment Booked!</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '480px' }}>
          Your consultation with <strong>{selectedDoctor}</strong> is confirmed for <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>You&apos;ll receive a confirmation email with video call details shortly.</p>
        <button onClick={() => { setSubmitted(false); setSelectedDoctor(null); setSelectedDate(''); setSelectedTime(''); setConcern(''); }} style={{ marginTop: '1rem', padding: '0.8rem 2rem', borderRadius: 'var(--radius-xl)', backgroundColor: 'var(--color-primary)', color: 'white', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
          Book Another
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div>
        <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>CONSULTATION</p>
        <h1>Book a Consultation</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Connect with certified health professionals for personalized guidance.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Left: Booking Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Select Doctor */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Stethoscope size={18} /> Choose a Specialist</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {DOCTORS.map(doc => (
                <button type="button" key={doc.name} onClick={() => setSelectedDoctor(doc.name)} style={{
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: 'var(--radius-md)',
                  border: selectedDoctor === doc.name ? '2px solid var(--color-primary)' : '1px solid var(--border-light)',
                  background: selectedDoctor === doc.name ? 'var(--bg-main)' : 'transparent', cursor: 'pointer', textAlign: 'left'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>{doc.avatar}</span>
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{doc.name}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{doc.specialty} • Available {doc.available}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={18} /> Select Date</h3>
            <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} required style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', fontSize: '0.95rem' }} />
          </div>

          {/* Time Slot */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={18} /> Select Time Slot</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem' }}>
              {TIME_SLOTS.map(slot => (
                <button type="button" key={slot} onClick={() => setSelectedTime(slot)} style={{
                  padding: '0.6rem', borderRadius: 'var(--radius-sm)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
                  border: selectedTime === slot ? '2px solid var(--color-primary)' : '1px solid var(--border-light)',
                  backgroundColor: selectedTime === slot ? 'var(--color-primary)' : 'transparent',
                  color: selectedTime === slot ? 'white' : 'var(--text-main)'
                }}>{slot}</button>
              ))}
            </div>
          </div>

          {/* Concern */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={18} /> Describe Your Concern</h3>
            <textarea value={concern} onChange={e => setConcern(e.target.value)} rows={4} placeholder="Briefly describe what you'd like to discuss..." style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', resize: 'vertical', fontFamily: 'inherit' }} />
          </div>

          <button type="submit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '1rem', borderRadius: 'var(--radius-xl)', backgroundColor: 'var(--color-primary)', color: 'white', fontWeight: 600, border: 'none', cursor: 'pointer', fontSize: '1rem' }}>
            <Send size={18} /> Confirm Booking
          </button>
        </form>

        {/* Right: Info Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}>
            <h3 style={{ marginBottom: '1rem' }}>Why Consult?</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                'Get a personalized meal plan based on your biometrics',
                'Understand your sleep data and optimize recovery',
                'Receive expert workout recommendations',
                'Address specific dietary restrictions or allergies'
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  <CheckCircle2 size={16} style={{ marginTop: '3px', flexShrink: 0 }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>What to Expect</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { step: '1', title: 'Book', desc: 'Select your specialist and preferred time' },
                { step: '2', title: 'Prepare', desc: 'We\'ll share your health data with the specialist' },
                { step: '3', title: 'Connect', desc: '30-min video consultation at your scheduled time' },
                { step: '4', title: 'Follow Up', desc: 'Receive a personalized action plan within 24 hours' },
              ].map(s => (
                <div key={s.step} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-primary)', flexShrink: 0 }}>{s.step}</div>
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{s.title}</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
