'use client';

import React, { useState } from 'react';
import { useUserStore } from '@/store/useUserStore';
import { User, Bell, Shield, Palette, Target, Save, Check } from 'lucide-react';

export default function SettingsPage() {
  const user = useUserStore(state => state.user);
  const logout = useUserStore(state => state.logout);

  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [calorieGoal, setCalorieGoal] = useState('2400');
  const [proteinGoal, setProteinGoal] = useState('160');
  const [carbsGoal, setCarbsGoal] = useState('240');
  const [fatsGoal, setFatsGoal] = useState('70');
  const [notifications, setNotifications] = useState({ meals: true, hydration: true, sleep: true, weekly: false });
  const [theme, setTheme] = useState('light');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px' }}>
      {/* Header */}
      <div>
        <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>SETTINGS</p>
        <h1>Preferences</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Manage your profile, goals, and notification preferences.</p>
      </div>

      {/* Profile Section */}
      <div className="card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}><User size={18} /> Profile Information</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Display Name</label>
            <input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Email Address</label>
            <input value={email} disabled style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)' }} />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>Email cannot be changed after registration.</p>
          </div>
        </div>
      </div>

      {/* Goals Section */}
      <div className="card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}><Target size={18} /> Daily Goals</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Calorie Goal (kcal)</label>
            <input type="number" value={calorieGoal} onChange={e => setCalorieGoal(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Protein Goal (g)</label>
            <input type="number" value={proteinGoal} onChange={e => setProteinGoal(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Carbs Goal (g)</label>
            <input type="number" value={carbsGoal} onChange={e => setCarbsGoal(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Fats Goal (g)</label>
            <input type="number" value={fatsGoal} onChange={e => setFatsGoal(e.target.value)} style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}><Bell size={18} /> Notifications</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { key: 'meals' as const, label: 'Meal Reminders', desc: 'Get notified when it\'s time to log meals' },
            { key: 'hydration' as const, label: 'Hydration Alerts', desc: 'Hourly reminders to stay hydrated' },
            { key: 'sleep' as const, label: 'Bedtime Reminder', desc: 'Notification 30 minutes before target bedtime' },
            { key: 'weekly' as const, label: 'Weekly Summary', desc: 'Receive a weekly health report via email' },
          ].map(item => (
            <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)' }}>
              <div>
                <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{item.label}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
              <button
                onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                style={{
                  width: '48px', height: '26px', borderRadius: '13px', border: 'none', cursor: 'pointer',
                  backgroundColor: notifications[item.key] ? 'var(--color-primary)' : 'var(--border-light)',
                  position: 'relative', transition: 'background-color 0.2s'
                }}
              >
                <div style={{
                  width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'white',
                  position: 'absolute', top: '3px',
                  left: notifications[item.key] ? '25px' : '3px', transition: 'left 0.2s'
                }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Appearance */}
      <div className="card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}><Palette size={18} /> Appearance</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {['light', 'dark', 'system'].map(t => (
            <button key={t} onClick={() => setTheme(t)} style={{
              flex: 1, padding: '1rem', borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'center', fontWeight: 600, textTransform: 'capitalize',
              border: theme === t ? '2px solid var(--color-primary)' : '1px solid var(--border-light)',
              backgroundColor: theme === t ? 'var(--bg-main)' : 'transparent',
              color: theme === t ? 'var(--color-primary)' : 'var(--text-secondary)'
            }}>{t}</button>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}><Shield size={18} /> Security</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button style={{ padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', background: 'none', cursor: 'pointer', fontWeight: 600, textAlign: 'left' }}>
            Change Password
          </button>
          <button style={{ padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', background: 'none', cursor: 'pointer', fontWeight: 600, textAlign: 'left' }}>
            Export My Data
          </button>
          <button onClick={() => logout()} style={{ padding: '0.8rem', borderRadius: 'var(--radius-md)', border: '1px solid #ef4444', background: 'none', cursor: 'pointer', fontWeight: 600, textAlign: 'left', color: '#ef4444' }}>
            Sign Out of All Devices
          </button>
        </div>
      </div>

      {/* Save Button */}
      <button onClick={handleSave} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
        padding: '1rem', borderRadius: 'var(--radius-xl)',
        backgroundColor: saved ? '#22c55e' : 'var(--color-primary)',
        color: 'white', fontWeight: 600, border: 'none', cursor: 'pointer', fontSize: '1rem',
        transition: 'background-color 0.3s'
      }}>
        {saved ? <><Check size={18} /> Saved Successfully</> : <><Save size={18} /> Save Changes</>}
      </button>
    </div>
  );
}
